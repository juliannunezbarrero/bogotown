// ATRIO Torre Norte, Caracas y calle 28. Huellas en metros de catastro y OSM.
import {estilos,moduloU} from './muroCortina.js'
const torre=2220111371
const pabellones={
 '5_27':[
  {planta:[[1168.5,6897.1],[1177.5,6888.1],[1191.5,6888],[1195.4,6891.8],[1195.4,6906.1],[1168.5,6933]],pilares:[[1172,6901],[1189,6893],[1173,6924],[1190,6905]]}
 ],
 '5_28':[
  {planta:[[1217.7,6932.2],[1244.3,6932.2],[1244.3,6940.7],[1231.4,6945.9]],pilares:[[1223,6934.1],[1239,6934.1],[1231,6942]]},
  {planta:[[1216.3,6980.3],[1235.9,6960.7],[1244.1,6968.9],[1244.2,6990.2],[1226.2,6990.2]],pilares:[[1221,6980],[1236,6966],[1241,6986],[1227,6986]]},
  {planta:[[1168.4,6978.1],[1188.3,6997.9],[1178.5,7007.7],[1168.4,7007.7]],pilares:[[1171,6985],[1171,7004],[1183,6998]]}
 ]
}
const reemplazos={
 '5_27':[2220107264],
 '5_28':[torre,2220111370,2220111372,2220111373]
}
export const sustituye=(id,sector)=>reemplazos[sector]?.includes(id)??false

const gris='#b8b9b4', aluminio='#d0d4d1', blanco='#e4e5da', oscuro='#242e36'
const naranja='#d45126', naranjaOscuro='#ad3d1d', sombra='#3d4b53', madera='#967350'
const vidrio=['#176499','#17649e','#19679f','#1967a1'],perfil='#aeb6ba'
const origen=[1194.8,6952.6]
const [ox,oz]=origen
const lados=p=>p.map((a,i)=>[a,p[(i+1)%p.length]])
const interp=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t)
const delta=(a,b)=>a.map((v,i)=>v-b[i])
const punto=([x,z],y)=>[x,y,z]
const columnasTorre=[[1175.8,6941.4],[1176,6964.2],[1214.4,6941.8],[1214.4,6964.1]]
export function murosInstitucionales(id,rect){
 for(const {pilares} of pabellones[id]??[])
  for(const [x,z] of pilares)rect(x,z,.58,.58)
 if(id==='5_28')for(const [x,z] of columnasTorre)rect(x,z,1.8,1.8)
}

function geometria(b,altura,T){
 function cara(m,c,p,uv){
  b.face(m,p.map(([x,y,z])=>[x,y-altura(x,z),z]),c,
   uv??p.flatMap(([x,y,z])=>[(x*.75+z*.25)*.4,(y*.7+z*.3)*.42]))
 }
 function plano(p,nivel,m,c){
  const tris=T.ShapeUtils.triangulateShape(p.map(([x,z])=>new T.Vector2(x,z)),[])
  for(const ix of tris){
   let [a,f,g]=ix.map(i=>p[i])
   if((f[0]-a[0])*(g[1]-a[1])>(f[1]-a[1])*(g[0]-a[0]))[f,g]=[g,f]
   cara(m,c,[a,f,g].map(q=>punto(q,typeof nivel==='function'?nivel(...q):nivel)))
  }
 }
 function volumen(p,y,h,m,c){
  for(const [a,f] of lados(p))cara(m,c,[punto(f,y),punto(a,y),punto(a,h),punto(f,h)])
  plano(p,h,m,c)
 }
 function barra(a,b,w,m,c,seccion=4){
  const eje=new T.Vector3(...delta(b,a)).normalize()
  const u=new T.Vector3(Math.abs(eje.y)>.93?1:0,Math.abs(eje.y)>.93?0:1,0).cross(eje).normalize()
  const v=new T.Vector3().crossVectors(eje,u)
  const offsets=Array.from({length:seccion},(_,i)=>{
   const g=(i+(seccion===4?.5:0))*2*Math.PI/seccion,r=seccion===4?w*Math.SQRT1_2:w/2
   return u.clone().multiplyScalar(Math.cos(g)*r).addScaledVector(v,Math.sin(g)*r).toArray()
  })
  const sumar=(p,q)=>p.map((x,i)=>x+q[i])
  for(const [l,r] of lados(offsets))cara(m,c,[sumar(a,l),sumar(a,r),sumar(b,r),sumar(b,l)])
 }
 return {cara,plano,volumen,barra}
}

// Las alas cierran en punta al norte y al sur. Los pequeños testeros
// occidentales y orientales conservan la espina de servicios de la planta.
function anillo(ala,punta,espina){
 return [[-4,-punta],[4,-punta],[ala,-14],[espina,-12],[espina,12],[ala,14],
  [4,punta],[-4,punta],[-ala,14],[-espina,11],[-espina,-11],[-ala,-14]]
  .map(([x,z])=>[ox+x,oz+z])
}

// Vidrio corrido de piso a cubierta. Los módulos de 1,5 m y las plantas de
// 4,2 m se alinean entre tramos porque se miden desde el eje de la torre.
function* muroCortina(k,a,b,y0,y1,n,cota){
 for(let i=0;i<a.length;i++){
  const j=(i+1)%a.length,A=punto(a[i],y0),B=punto(a[j],y0),C=punto(b[i],y1),D=punto(b[j],y1)
  const L=Math.hypot(...delta(a[j],a[i])),ux=(B[0]-A[0])/L,uz=(B[2]-A[2])/L
  const panel=(u,v,m,c)=>{
   const p=[interp(A,B,v),interp(A,B,u),interp(C,D,u),interp(C,D,v)]
   k.cara(m,c,p,m==='glass'?p.flatMap(([x,y,z])=>[moduloU(estilos.liso,((x-ox)*ux+(z-oz)*uz)/1.5),(y-cota)/4.2]):undefined)
  }
  // Los testeros llevan la espina de servicios entre dos hojas de aluminio.
  const espina=i===3||i===9
  if(espina){panel(0,.22,'solid',aluminio);panel(.78,1,'solid',aluminio)}
  panel(espina?.22:0,espina?.78:1,'glass',perfil)
  if(n===2&&espina){
   for(const [l,r] of [[0,.22],[.78,1]])for(let q=1;q<9;q++){
    const u=l+q*(r-l)/9
    k.barra(interp(A,B,u),interp(C,D,u),.036,'solid','#a7afae')
   }
  }
  yield
 }
}

function* edificio(k,y,n){
 const base=anillo(19.7,38.5,25.9)
 const alas=anillo(20.4,38.5,15.8)
 const pisos=[
  [y+1.05,anillo(17.8,34.5,25.3)],
  [y+12,base],[y+88,base],[y+118,alas],[y+163,alas],[y+187,anillo(13.1,14,14.5)]
 ]
 k.volumen(pisos[0][1],y-6,y+1.05,'solid',oscuro)
 for(let i=1;i<pisos.length;i++){
  const [a,p]=pisos[i-1],[b,q]=pisos[i]
  yield* muroCortina(k,p,q,a,b,n,y+1.05)
 }
 k.plano(pisos.at(-1)[1],y+187,'solid',sombra)
 // La planta técnica y los peldaños de las terrazas dejan ver sus forjados.
 const nucleo=[[ox-12,oz-8],[ox+12,oz-8],[ox+12,oz+8],[ox-12,oz+8]]
 k.volumen(nucleo,y+186.9,y+192.6,'solid','#596166')
 for(const lado of [-1,1]){
  for(let i=0;i<6;i++){
   const h=y+89+5.12*i,x=ox+lado*(27-.87*i),l=6+i*2.1
   const contorno=[[x-lado*7,oz-l],[x,oz-l],[x,oz+l],[x-lado*7,oz+l]]
   if(lado<0)contorno.reverse()
   k.volumen(contorno,h-.53,h,'solid',madera)
   k.barra([x,h+.98,oz-l],[x,h+.98,oz+l],.095,'solid',aluminio)
   if(n>0)for(let j=-l;j<=l;j+=2.6)k.barra([x,h,oz+j],[x,h+.98,oz+j],.063,'solid',aluminio)
  }
  const centro=(h,d)=>[ox+lado*d,y+h,oz]
  for(const dir of [-1,1]){
   const posicion=(h,d,z)=>[ox+lado*d,y+h,oz+dir*z]
   const nodos=[[.8,26,11],[32,16,27],[88,26,11],[118,16,26],[145,17,11],[164,20,14],[187,15,5],[201,3,0]]
   for(let i=1;i<nodos.length;i++){
    const a=posicion(...nodos[i-1]),b=posicion(...nodos[i])
    k.barra(a,b,i<5?.62:.43,'solid',naranja)
    if(i<nodos.length-1)k.barra([b[0],b[1]-.9,b[2]],[b[0],b[1]+.9,b[2]],.91,'solid',naranjaOscuro)
   }
  }
  k.barra(centro(187,12),centro(201,3),.47,'solid',naranja)
 }
 k.barra([ox-3,y+201,oz],[ox+3,y+201,oz],.45,'solid',aluminio)
 for(const [x,z] of columnasTorre){
  k.barra([x,y-4,z],[x,y+34,z],1.82,'solid',gris,n===2?10:6)
  k.barra([x,y+12,z],[x,y+17,z],1.91,'solid',naranja,n===2?10:6)
 }
}

const letras={
 A:[[[0,0],[.5,1],[1,0]],[[.22,.43],[.78,.43]]],
 T:[[[0,1],[1,1]],[[.5,1],[.5,0]]],
 R:[[[0,0],[0,1],[.8,1],[1,.83],[1,.68],[.8,.51],[0,.51]],[[.47,.51],[1,0]]],
 I:[[[.5,0],[.5,1]]],
 O:[[[.18,0],[0,.2],[0,.8],[.18,1],[.82,1],[1,.8],[1,.2],[.82,0],[.18,0]]]
}

function rotulo(k,x,y,z,n){
 const alto=.79,ancho=.66,paso=.91
 // Letras corpóreas del acceso hacia la plaza; las caras miran al sur.
 k.cara('solid',oscuro,[[x-3.2,y-.23,z],[x+3.2,y-.23,z],[x+3.2,y+1.09,z],[x-3.2,y+1.09,z]])
 if(n===0)return
 for(const [i,l] of [...'ATRIO'].entries()){
  const u=x-2.14+i*paso
  for(const cadena of letras[l]){
   const puntoLetra=([h,v])=>[u+h*ancho,y+v*alto,z+.029]
   for(let j=1;j<cadena.length;j++)
    k.barra(puntoLetra(cadena[j-1]),puntoLetra(cadena[j]),.089,'solid',blanco)
  }
 }
}

function* marquesina(k,planta,pilares,altura,n){
 const y=Math.max(...pilares.map(p=>altura(...p)))+5.8
 // Frente de acero blanco, malla de vigas cruzada y paños fotovoltaicos oscuros.
 for(const [a,b] of lados(planta))k.barra(punto(a,y),punto(b,y),.32,'solid',blanco)
 for(const p of pilares)k.barra(punto(p,altura(...p)-.025),punto(p,y),.59,'solid',blanco)
 const zs=planta.map(p=>p[1]),min=Math.min(...zs),max=Math.max(...zs)
 const paso=n===0?5.2:n===1?3.05:1.95
 const borde=z=>lados(planta).filter(([a,b])=>(a[1]<=z&&b[1]>z)||(b[1]<=z&&a[1]>z))
  .map(([a,b])=>interp(a,b,(z-a[1])/(b[1]-a[1]))[0]).sort((a,b)=>a-b)
 for(let z=min+.19;z+paso<max;z+=paso){
  const [a,b]=borde(z),[c,d]=borde(z+paso-.13)
  k.barra([a,y-.29,z],[b,y-.29,z],.15,'solid',blanco)
  if(n===0)k.plano([[a,z],[b,z],[d,z+paso*.7],[c,z+paso*.7]],y+.09,'solid','#647b83')
  if(n>0&&b-a>2&&d-c>2){
   const filas=Math.max(2,Math.ceil(Math.max(b-a,d-c)/3.1))
   for(let i=0;i<filas;i++){
    const f=i/filas,g=(i+1)/filas
    const x=a+(b-a)*f,x1=a+(b-a)*g,x2=c+(d-c)*g,x3=c+(d-c)*f
    const arr=[x,y-.29,z],fin=[x3,y-.29,z+paso-.13]
    k.barra(arr,fin,.12,'solid',blanco)
    if(n===2&&(i+Math.round((z-min)/paso))%2===0)
     k.barra([x1,y-.29,z],fin,.068,'solid',blanco)
    if(i%3!==2&&x1-x>.4&&x2-x3>.4)
     k.plano([[x+.19,z+.12],[x1-.19,z+.12],[x2-.19,z+paso-.21],[x3+.19,z+paso-.21]],y+.11,'solid','#4b606a')
   }
  }
  yield
 }
 if(n>0)for(const p of pilares)for(const [dx,dz] of [[.9,.6],[-.9,.6],[.9,-.6],[-.9,-.6]])
  k.barra(punto(p,y-1.28),[p[0]+dx,y-.24,p[1]+dz],.22,'solid',blanco)
}

function jardinera(k,[x,z],w,d,altura,n){
 const y=altura(x,z),p=[[x-w/2,z-d/2],[x+w/2,z-d/2],[x+w/2,z+d/2],[x-w/2,z+d/2]]
 k.volumen(p,y-.48,y+.41,'solid','#b9b7af')
 k.plano(p.map(q=>interp(q,[x,z],.075)),y+.419,'grass','#516738')
 if(n===2)for(let i=0;i<Math.round(w/.73);i++){
  const px=x-w/2+.48+i*.72,pz=z+Math.sin(i*3.1)*d*.23
  k.barra([px,y+.42,pz],[px+Math.sin(i)*.21,y+.85+(i%3)*.14,pz+.13],.21,'solid',
   ['#506336','#637348','#354a32'][i%3],3)
 }
}

const sur=[[1167.12,7018.86],[1238.85,7016.92],[1237.07,7066.48],[1226.21,7067.4],[1222.46,7085.11],
 [1181.4,7070.82],[1175.24,7066.01],[1171,7059.77],[1167.55,7053.34],[1165.84,7046.03]]

function* espacioPublico(k,altura,n){
 const rasante=(x,z)=>altura(x,z)+.11
 // Piezas a rasante, con juntas longitudinales sobre la plaza.
 const plaza=[[1168.8,6934.5],[1195.5,6907],[1243,6933],[1255.6,6964],[1240,6964],
  [1238.7,7015.7],[1168.8,7017.5]]
 const norte=[[1168.8,6901],[1178.4,6882.5],[1195.5,6894],[1195.5,6907],[1168.8,6934.5]]
 for(const p of [plaza,norte])k.plano(p,rasante,'paving','#adaba4')
 for(const [x,w] of [[1170,1.6],[1191,.48],[1213,.48],[1235,1.45]])
  k.plano([[x,6985],[x+w,6985],[x+w,7015],[x,7015]],(x,z)=>rasante(x,z)+.015,'paving','#8d8b82')
 for(const dz of [-24,0,24])jardinera(k,[1170.4,6953+dz],3.4,14.4,altura,n)
 for(const x of [1203,1216,1230])jardinera(k,[x,7008.6],3,8.2,altura,n)

 // El satélite muestra un predio bajo con líneas de aparcamiento al sur.
 k.plano(sur,rasante,'paving','#747577')
 for(const [a,b] of lados(sur))k.barra(punto(a,rasante(...a)+.16),punto(b,rasante(...b)+.16),.22,'solid',gris)
 if(n>0)for(const z of [7038,7051,7064])for(let i=0;i<13;i++){
  const x=1175+i*3.15,ancho=.095
  k.plano([[x,z],[x+ancho,z],[x+ancho,z+4.75],[x,z+4.75]],
   (x,z)=>rasante(x,z)+.018,'solid','#c8c5ae')
 }
 yield
 const z=6978.7, y=rasante(1194.5,z)
 const acceso=[[1186.5,6971],[1203.5,6971],[1203.5,z],[1186.5,z]]
 k.volumen(acceso,y-.62,y+5.2,'glass',vidrio[1])
 k.volumen(acceso,y+5.2,y+5.52,'solid',oscuro)
 rotulo(k,1195,y+3.47,z+.027,n)
 for(let x=1186.5;x<=1203.5;x+=2.125)
  k.barra([x,y,z+.018],[x,y+5.2,z+.018],.077,'solid','#30363a')
}

export function* dibujar(b,{id},n,_datos,altura,T){
 if(!pabellones[id])return
 const k=geometria(b,altura,T)
 if(id==='5_28'){
  yield* edificio(k,altura(...origen)+.25,n)
  yield* espacioPublico(k,altura,n)
 }
 for(const {planta,pilares} of pabellones[id])yield* marquesina(k,planta,pilares,altura,n)
}
