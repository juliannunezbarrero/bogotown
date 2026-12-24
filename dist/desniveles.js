import {nivelVialTitan} from './titanVial.js'
import {conRecorte,anticiparRecortes} from './recortes.js'
import {nivelVialPortalNorte} from './portalVial.js'
import {nivelAccesos} from './accesosViales.js'
import {cargaVial,geometriaVial} from './cargaVial.js'
import {altura as terreno} from './relieve.js'
import {bordillosCiudad,bordillosDeZonas,celdasHundidas,deprimidosCiudad,despejarZonas,ejesHistoricos,excavacionesAjenasTM,excavacionesCiudad,nivelesCiudad,pasosAjenosTM,pasosInferiores} from './crucesZonas.js'
import {excavacionesTM as huecosTM,pasosTM} from './estructurasTM.js'

const {abs,ceil,cos,floor,hypot,max,min,sin}=Math
const celda=16,clave=(x,z)=>x*65536+z
const rejilla=new Map()
const mezclar=(a,b,t)=>a+(b-a)*t
// Sección transversal plana: a partir de 1,5 m de profundidad la calzada
// tiene en todo su ancho la cota del eje, y=altura(eje)+h. En la boca sigue
// el terreno (empalma con la calle a ras) y la transición es gradual. Antes
// la calzada era altura(x,z)+h en cada punto y heredaba la pendiente lateral
// del terreno: en la ladera de El Refugio el carro se ladeaba 35-40°.
const PLANO=1.5
export function plano(h){
 const t=max(0,min(1,-h/PLANO))
 return t*t*(3-2*t)
}
// Desnivel de la calzada respecto al terreno de un punto de la sección, dado
// el desnivel h del eje y las cotas del terreno en el eje y en el punto. En
// ladera fuerte, junto a la boca, el lado bajo no sube por encima del
// terreno (quedaría flotando y el suelo del jugador lo ignora): ahí la
// sección sigue inclinada hasta que la zanja es más honda.
export function desnivelSeccion(h,eje,suelo){
 const d=eje-suelo,o=h+plano(h)*d
 return d>0?min(o,max(h,-.02)):o
}
function indexar(nombre,rutas,local=false,recto=false){
 const caja=[Infinity,Infinity,-Infinity,-Infinity]
 for(const [ancho,,bus,entrada,salida,eje,cerrado,peatonal] of rutas){
  for(let i=1;i<eje.length;i++){
   // El quinto dato de una estación es su semiancho, donde la calzada se angosta.
   const [x,z,h,,p=ancho,,techada]=eje[i-1],[X,Z,H,,q=ancho,,techo]=eje[i],du=X-x,dv=Z-z,L=hypot(du,dv)
   if(L<.003)continue
   // El margen cubre el pretil y el cuerpo de quien se acerca (excavado).
   const a=min(x,X),b=min(z,Z),c=max(x,X),d=max(z,Z),w=max(p,q)+1.4
   caja[0]=min(caja[0],a);caja[1]=min(caja[1],b);caja[2]=max(caja[2],c);caja[3]=max(caja[3],d)
   const s={x,z,h,H,L,u:du/L,v:dv/L,ancho:p,mas:(q-p)/L,bus,nombre,cerrado,peatonal,local,recto,cubierto:i>entrada&&i<=salida||!!techada&&!!techo}
   for(let j=floor((b-w)/celda);j<=floor((d+w)/celda);j++)for(let k=floor((a-w)/celda);k<=floor((c+w)/celda);k++){
    const k2=clave(k,j)
    if(!rejilla.has(k2))rejilla.set(k2,[])
    rejilla.get(k2).push(s)
   }
  }
 }
 return caja
}
const excavacionesTM=excavacionesAjenasTM(huecosTM,pasosTM)
const obras=[...pasosInferiores,...pasosAjenosTM(pasosTM)].map(([nombre,rutas])=>({nombre,rutas,caja:indexar(nombre,rutas)}))
// Pasos de módulos locales (p. ej. cierreBavaria.js). Comparten la rasante,
// el nivel de las vías y la máscara del suelo con los de desniveles.py, pero
// dibujan su propia estructura: no entran en las obras de esta malla.
const nivelesLocales={},excavacionesLocales={},registrados=new Set()
// `recto`: rampa corta y empinada. Cada tramo manda sólo entre sus extremos; con los remates redondos de los demás
// pasos, junto al muro se seguía pisando la cota del tramo anterior.
export function registrarPaso(nombre,rutas,{celda,niveles,excavacion,recto}={}){
 if(registrados.has(nombre))return
 registrados.add(nombre)
 // Dibujan su propia malla sobre altura(x,z)+h: conservan esa sección.
 indexar(nombre,rutas,true,recto)
 if(celda&&niveles)nivelesLocales[celda]={...nivelesLocales[celda],...niveles}
 if(celda&&excavacion)excavacionesLocales[celda]=excavacion
}

// Portón o muro al fondo de una rampa: detiene a quien está a esa profundidad y no estorba a quien pasa por encima.
const barreras=[]
export const registrarBarrera=(a,b,desde,hasta)=>void barreras.push({x:a[0],z:a[1],dx:b[0]-a[0],dz:b[1]-a[1],desde,hasta})
export const chocaBarrera=(x,z,radio,nivel)=>barreras.some(q=>{
 if(nivel<q.desde||nivel>q.hasta)return false
 const f=max(0,min(1,((x-q.x)*q.dx+(z-q.z)*q.dz)/(q.dx*q.dx+q.dz*q.dz)))
 return hypot(x-q.x-q.dx*f,z-q.z-q.dz*f)<radio
})

function buscar(x,z,a,previo,bus,forzado=false,peatonal=false){
 const lista=rejilla.get(clave(floor(x/celda),floor(z/celda)))
 if(!lista)return 0
 const u=sin(a),v=-cos(a),ras=previo>=-.28
 let mejor=Infinity,cota=0,suelo
 for(const s of lista){
  if(s.cerrado||s.bus!==bus||s.peatonal&&!peatonal)continue
  const dx=x-s.x,dz=z-s.z
  const avance=dx*s.u+dz*s.v,t=max(0,min(s.L,avance))
  if(s.recto&&abs(avance-t)>.005)continue
  const d=hypot(dx-t*s.u,dz-t*s.v)
  if(d>s.ancho+s.mas*t-.12)continue
  const angulo=abs(u*s.u+v*s.v)
  if((ras||forzado)&&angulo<.53)continue
  const r=mezclar(s.h,s.H,t/s.L),f=s.local?0:plano(r)
  // Desnivel respecto al terreno del punto pedido sobre la sección plana:
  // el mismo que dibuja construir(), así jugador y tráfico pisan la malla.
  if(f>0&&suelo===undefined)suelo=terreno(x,z)
  const h=f>0?desnivelSeccion(r,mezclar(terreno(s.x,s.z),terreno(s.x+s.u*s.L,s.z+s.v*s.L),t/s.L),suelo):r
  // Los pasos cortos tienen pendiente al pie de su portal. La rasante
  // previa sigue identificando la calzada aun al girar dentro del túnel.
  if(!forzado&&abs(h-previo)>(ras?.32:.96))continue
  const peso=d+(1-angulo)*.56+(forzado?0:abs(h-previo)*.43)
  if(peso>=mejor)continue
  mejor=peso;cota=h
 }
 return cota
}

export const offsetPaso=(x,z,a,previo=0,peatonal=false)=>buscar(x,z,a,previo,false,false,peatonal)
export const pasoDeRuta=(x,z,a,bus=false)=>buscar(x,z,a,0,bus,true)
// Con memoria: un bus a ras que cruza en diagonal sobre un paso de la troncal
// no cae al fondo. `previo` -Infinity es un bus que aparece ya bajo tierra.
export const offsetPasoBus=(x,z,a,previo=0)=>previo===-Infinity?buscar(x,z,a,0,true,true):buscar(x,z,a,previo||0,true)

export function nombrePaso(x,z){
 const lista=rejilla.get(clave(floor(x/celda),floor(z/celda)))
 if(!lista)return ''
 let cerca=Infinity,nombre=''
 for(const s of lista){
  const dx=x-s.x,dz=z-s.z,t=max(0,min(s.L,dx*s.u+dz*s.v))
  const d=hypot(dx-t*s.u,dz-t*s.v)
  if(d>=cerca||d>s.ancho+s.mas*t+.6)continue
  cerca=d;nombre=s.nombre
 }
 return nombre
}

// Con margen (radio de quien se acerca) la franja incluye el pretil de la
// coronación (0,18 m tras el muro) desde la cota en que se dibuja (-0,08 m).
export function excavado(x,z,margen=0,umbral=.30){
 const lista=rejilla.get(clave(floor(x/celda),floor(z/celda)))
 if(!lista)return false
 for(const s of lista){
  if(s.cubierto)continue
  const dx=x-s.x,dz=z-s.z,t=dx*s.u+dz*s.v
  const lateral=abs(dx*s.v-dz*s.u)
  if(t<0||t>s.L)continue
  const ancho=s.ancho+s.mas*t
  if(lateral>=ancho+.11+margen)continue
  if(mezclar(s.h,s.H,t/s.L)< -umbral||margen>0&&lateral>ancho-.12&&min(s.h,s.H)<=-.08)return true
 }
 return false
}

// El peatón (radio 0,29 m) se detiene ante la cara exterior del pretil.
export function permitePaso(x,z,a,previo,peatonal=false,margen=peatonal?.48:0){
 const piso=offsetPaso(x,z,a,previo,peatonal)
 return piso<0||previo>=-.28&&!excavado(x,z,margen)
}

// Los tramos que también incluyen una aproximación a ras mantienen el
// pavimento base (1). Los demás se dibujan sólo en los viaductos (2).
const nivelesRincon={
 '-43230,-18934,-43940,-19509':2,
 '-43966,-19358,-43256,-18815':2,
 '-43810,-18645,-43575,-17790':2,
 '-43112,-17790,-42653,-18324':2,
 '-43256,-18815,-42240,-18981':2,
 '-43190,-19408,-43230,-18934':2,
 '-43256,-18815,-43219,-18055':2,
 '-42653,-18324,-42529,-18571':2,
 '-42240,-19182,-42331,-19112':1,
 '-42331,-19112,-43230,-18934':2,
 '-43636,-19459,-43810,-18645':1,
 '-43940,-19509,-44294,-19952':2,
 '-44800,-20212,-43966,-19358':1,
 '-43575,-17790,-43112,-17790':2,
 '-42240,-18981,-42234,-18986':2,
}
export function asignarNiveles(vias,id){
 nivelVialTitan(vias,id)
 nivelVialPortalNorte(vias,id)
 nivelAccesos(vias,id)
 despejarZonas(vias,id)
 const niveles=nivelesLocales[id]?{...nivelesCiudad[id],...nivelesLocales[id]}:nivelesCiudad[id]
 if(id==='-37_10'||id==='-38_10'||id==='-38_11'){
  for(const via of vias)if(via[2]==='Salidas')via[6]=1
 }
 if(niveles)for(const via of vias){
  const [w,k,n,p]=via
  const [x,z]=p[0],[X,Z]=p.at(-1)
  const nivel=niveles[`${w}/${k}/${n}/${x},${z},${X},${Z}`]
  if(nivel)via[6]=nivel
 }
 if(id==='-17_-7'||id==='-17_-6'||id==='-16_-7'){
  for(const via of vias){
   const p=via[3]
   const nivel=nivelesRincon[`${p[0]},${p.at(-1)}`]
   if(nivel)via[6]=nivel
  }
 }
 for(const via of ejesHistoricos[id]||[])vias.push(via.map((v,i)=>i===3?v.map(p=>p.slice()):v))
 if(celdasHundidas.has(id)){
  // Las reemplazadas salen aquí mismo: si las quitara ciudad.js, la lista nueva perdería bajoTablero.
  for(let k=vias.length-1;k>=0;k--)if(vias[k][6]===3)vias.splice(k,1)
  const antes=vias.bajoTablero
  vias.bajoTablero=(x,z,m)=>excavado(x,z,.35)||!!antes?.(x,z,m)
 }
}

export function bordillosEnSuperficie(bordes,id,jardines){
 const datos=bordillosCiudad[id]
 if(!datos)return bordillosDeZonas(bordes,id)
 const [ajustes,huerfanos]=datos
 if(jardines)for(let k=huerfanos.length-1;k>=0;k--)jardines.splice(huerfanos[k],1)
 return bordes.flatMap((borde,i)=>{
  const cortes=ajustes[i]
  if(!cortes)return [borde]
  const piezas=[]
  let desde=0
  for(const hasta of cortes){
   if(hasta-desde>1)piezas.push(borde.slice(desde,hasta))
   desde=hasta
  }
  if(borde.length-desde>1)piezas.push(borde.slice(desde))
  return piezas
 })
}

// El código del programa es común a todos los recortes del suelo (recortes.js).
// La máscara y los límites de cada sector se asignan sólo al material que va
// a dibujarse: uv=(x-x0, z-z0)/(ancho, alto).
function materialExcavacion(T,original,corte){
 const [x,z,w,h]=[corte.limites.x,corte.limites.y,corte.limites.z,corte.limites.w]
 return conRecorte(T,original,{tipo:'vial',textura:corte.textura,mapa:new T.Vector4(x,z,1/w,1/h)})
}
// Enlazar durante la carga el programa de recortes de todos los suelos que
// pueden recibirlos (paso 94, carril de TransMilenio, Virrey, excavaciones).
export function anticiparExcavacion(mats,T){
 return anticiparRecortes(T,['solid','steel','cement','road','grass','old','paint','paving','pavers','trunk','oak','ash','ladrilloVirrey'].map(k=>mats[k]))
}

// Una textura de recorte por sector, compartida por los materiales del piso.
// El vano solo retira superficie en la aproximación abierta al portal.
export function recorteDesniveles(T,mats){
 const superficies=new Set(['solid','steel','cement','road','grass','old','paint','paving','pavers','trunk','oak','ash'].map(k=>mats[k]))
 const cortes=new Map()
 return (g,i,j)=>{
  const id=`${i}_${j}`,datos=[excavacionesCiudad[id]??excavacionesLocales[id],excavacionesTM[id]].filter(Boolean)
  if(!datos.length)return
  // La rampa norte de la Novena cruza x=128. Los triángulos de andén
  // y calzada pueden rebasar la celda a la que pertenece su centro.
  // Ambas mitades comparten una máscara y un solo muestreo por fragmento.
  const novena=j===-4&&(i===0||i===1)
  const clave=novena?'novena':id
  let corte=cortes.get(clave)
  if(!corte){
   const partes=novena?[excavacionesCiudad['0_-4'],excavacionesCiudad['1_-4']]:datos
   const x=min(...partes.map(p=>p[0])),z=min(...partes.map(p=>p[1]))
   const w=max(...partes.map(p=>4*(p[0]-x)+p[2])),h=max(...partes.map(p=>4*(p[1]-z)+p[3]))
   const pixeles=new Uint8Array(w*h)
   for(const [X,Z,ancho,,tiras] of partes){
    const origen=4*((Z-z)*w+X-x)
    for(let k=0;k<tiras.length;k+=2){
     const inicio=origen+tiras[k]+floor(tiras[k]/ancho)*(w-ancho)
     pixeles.fill(255,inicio,inicio+tiras[k+1])
    }
   }
   const textura=new T.DataTexture(pixeles,w,h,T.RedFormat)
   textura.minFilter=textura.magFilter=T.NearestFilter
   textura.needsUpdate=true
   corte={textura,limites:new T.Vector4(x,z,w*.25,h*.25),variantes:new WeakMap()}
   cortes.set(clave,corte)
  }
 const objetos=g.children.filter(o=>o.material&&superficies.has(o.material))
 return ()=>{
 for(const o of objetos){
   const original=o.material
   let m=corte.variantes.get(original)
   if(!m){
    m=materialExcavacion(T,original,corte)
    corte.variantes.set(original,m)
   }
   o.material=m
  }
 }
 }
}

// Separador entre dos calzadas hundidas: de una a otra sin muro hasta la calle. Bajo una
// losa lleva la cubierta y una columna cada nueve metros. Estación: [x,z,piso,0,semiancho,cima,techada].
function* separar(e,cara,altura){
 const punto=(a,l,y)=>[a.x+l*a.semi*a.u,a.A+y+.186,a.z+l*a.semi*a.v]
 const losa=(a,l,baja=0)=>{const x=a.x+l*a.semi*a.u,z=a.z+l*a.semi*a.v;return [x,min(altura(x,z)-.18,a.A+a.cima+5.4)-baja,z]}
 const concreto=0x9a968c,lado=0x8b877d
 for(let i=1;i<e.length;i++){
  if(i%24===0)yield
  const a=e[i-1],b=e[i],pasto=!a.techada&&min(a.semi,b.semi)>.85
  cara(punto(a,-1,a.cima),punto(b,-1,b.cima),punto(b,1,b.cima),punto(a,1,a.cima),concreto)
  if(pasto)cara(punto(a,-.72,a.cima+.03),punto(b,-.72,b.cima+.03),punto(b,.72,b.cima+.03),punto(a,.72,a.cima+.03),0x5d7340)
  for(const l of [-1,1])cara(punto(a,l,a.h-.4),punto(b,l,b.h-.4),punto(b,l,b.cima),punto(a,l,a.cima),lado)
  if(i===1)cara(punto(a,-1,a.h-.4),punto(a,1,a.h-.4),punto(a,1,a.cima),punto(a,-1,a.cima),lado)
  if(i===e.length-1)cara(punto(b,-1,b.h-.4),punto(b,1,b.h-.4),punto(b,1,b.cima),punto(b,-1,b.cima),lado)
  if(!a.techada||!b.techada)continue
  cara(losa(a,-1),losa(b,-1),losa(b,1),losa(a,1),0xb3b2ad)
  for(const [q,otra] of [[a,e[i-2]],[b,e[i+1]]])if(!otra?.techada){
   const alto=l=>{const p=losa(q,l);p[1]+=1.03;return p}
   cara(losa(q,-1),losa(q,1),alto(1),alto(-1),concreto)
  }
  if(floor(a.d/9)===floor(b.d/9))continue
  const r=min(.42,a.semi)/a.semi,k=.42,p=(l,s,y)=>[a.x+l*a.semi*a.u+s*k*a.v,y,a.z+l*a.semi*a.v-s*k*a.u]
  const pie=a.A+a.cima+.186,tope=losa(a,0)[1],v=[[-r,-1],[r,-1],[r,1],[-r,1]]
  v.forEach(([l,s],n)=>{const [L,S]=v[(n+1)%4];cara(p(l,s,pie),p(L,S,pie),p(L,S,tope),p(l,s,tope),n%2?0x8f8b80:0xa19d92)})
 }
}
function* construir(T,{nombre,rutas},altura,materiales){
 // Tres grupos de la misma malla: calzada y muros con el acabado de asfalto
 // de pisos.js, la losa (concreto liso, sin la trama del asfalto que el
 // acabado pone en toda cara horizontal) y las luminarias (sin sombreado).
 const vertices=[],colores=[],caras=[],losa=[],luces=[],color=new T.Color()
 function cara(a,b,c,d,tono,lista=caras){
  const i=vertices.length/3
  color.setHex(tono)
  for(const p of [a,b,c,d]){
   vertices.push(...p)
   colores.push(color.r,color.g,color.b)
  }
  lista.push(i,i+1,i+2,i,i+2,i+3)
 }
 for(const [ancho,carriles,bus,entrada,salida,eje,cerrado,peatonal,separador] of rutas){
  let recorrido=0
  const estaciones=eje.map(([x,z,h,lados=0,semi=ancho,cima,techada],i)=>{
   const anterior=eje[max(0,i-1)],siguiente=eje[min(eje.length-1,i+1)]
   if(i)recorrido+=hypot(x-anterior[0],z-anterior[1])
   const dx=siguiente[0]-anterior[0],dz=siguiente[1]-anterior[1],L=hypot(dx,dz)||1
   return {x,z,h,u:-dz/L,v:dx/L,d:recorrido,A:altura(x,z),lados,escala:semi/ancho,semi,cima,techada}
  })
  if(separador){yield* separar(estaciones,cara,altura);continue}
  const muro=ancho+.12
  // En la Novena, cubrir el escalonado del corte de 25 cm en diagonal.
  // El error máximo de muestreo es media diagonal (17,7 cm). Se conserva
  // el borde exterior y la calzada se extiende debajo del revestimiento.
  const revestimiento=nombre==='Calle 100 · Avenida Carrera 9'||nombre.startsWith('Calle 26 · ciclorruta')?.19:deprimidosCiudad.has(nombre)?.1:0
  const detalle=nombre.startsWith('Calle 72')||nombre.startsWith('Calle 100')||nombre==='NQS · Calle 92'||nombre.startsWith('Autopista Sur')
  // En el extremo occidental de la 72 las dos huellas originales se
  // solapan hasta 2,7 m. Limitar cada cara interior a su semicalzada
  // evita que el muro contrario aparezca delante del tráfico.
  if(nombre.startsWith('Calle 72')){
   const opuesto=rutas.find(r=>r[5]!==eje)[5]
   for(const e of estaciones){
    let distancia=Infinity
    for(let j=1;j<opuesto.length;j++){
     const [x,z]=opuesto[j-1],[X,Z]=opuesto[j],dx=X-x,dz=Z-z
     const t=max(0,min(1,((e.x-x)*dx+(e.z-z)*dz)/(dx*dx+dz*dz||1)))
     distancia=min(distancia,hypot(e.x-x-t*dx,e.z-z-t*dz))
    }
    e.recorte=max(0,muro+.07-distancia*.5)
   }
  }
  // Calzada: sección plana (ver plano()). absoluto: sobre el terreno real
  // del punto (coronación de muros y pretiles, a cada lado su terreno).
  function p(e,lateral,alto=0,absoluto=false){
   if(e.recorte)lateral+=e.recorte*(muro-lateral)/(2*muro)
   lateral*=e.escala
   const x=e.x+lateral*e.u,z=e.z+lateral*e.v,suelo=altura(x,z)
   const y=absoluto?suelo+alto:suelo+desnivelSeccion(e.h,e.A,suelo)+.186+alto
   return [x,y,z]
  }
  // Cara inferior de la losa: 0,18 m bajo el terreno, pero a lo sumo 5,5 m
  // sobre la calzada (bajo una ladera lo de encima es roca y no se dibuja).
  function techo(e,lateral,baja=0){
   if(e.recorte)lateral+=e.recorte*(muro-lateral)/(2*muro)
   lateral*=e.escala
   const x=e.x+lateral*e.u,z=e.z+lateral*e.v
   return [x,min(altura(x,z)-.18,e.A+e.h+.186+5.5)-baja,z]
  }
  function banda(a,b,desde,hasta,y,tono){
   cara(p(a,desde,y),p(a,hasta,y),p(b,hasta,y),p(b,desde,y),tono)
  }
  const asfalto=peatonal?0x9e9789:bus?0x50464a:0x4b4e52,concreto=0x9a968c,colorTecho=0xb3b2ad,delineado=0xe6e4d8
  const franjas=2*ceil(muro/1.4)
  for(let i=1;i<estaciones.length;i++){
   if(i%12===0)yield
   const a=estaciones[i-1],b=estaciones[i]
   if(b.d-a.d<.003)continue
   const cubierto=i>entrada&&i<=salida
   for(let k=0;k<franjas;k++){
    const desde=muro*(2*k/franjas-1),hasta=muro*(2*(k+1)/franjas-1)
    banda(a,b,desde,hasta,0,asfalto)
    if(cubierto)cara(techo(a,desde),techo(b,desde),techo(b,hasta),techo(a,hasta),colorTecho,losa)
   }
   if(cubierto){
    // Juntas transversales de la losa cada dos estaciones (unos 5 m) y dos
    // filas de luminarias lineales colgadas 1,5 cm, con un hueco cada tres.
    if(i%2===0){
     const t=min(1,.22/(b.d-a.d)),q={...a,x:a.x+t*(b.x-a.x),z:a.z+t*(b.z-a.z)}
     cara(techo(a,-muro,.01),techo(q,-muro,.01),techo(q,muro,.01),techo(a,muro,.01),0x6a6966,losa)
    }
    if(i%3!==0&&!peatonal)for(const signo of [-1,1]){
     const d=signo*ancho*.55,t=min(.45,.3/(b.d-a.d))
     const ini={...a,x:a.x+t*(b.x-a.x),z:a.z+t*(b.z-a.z)},fin={...a,x:b.x-t*(b.x-a.x),z:b.z-t*(b.z-a.z)}
     cara(techo(ini,d-.13,.015),techo(fin,d-.13,.015),techo(fin,d+.13,.015),techo(ini,d+.13,.015),0xfff4dc,luces)
    }
   }
   for(const signo of [-1,1]){
    const limite=signo*(muro-revestimiento),berma=signo*(ancho-.30)
    if(!peatonal)banda(a,b,berma-signo*.044,berma+signo*.044,.012,delineado)
    if(min(a.h,b.h)>-.08||(a.lados|b.lados)&(signo<0?1:2))continue
    const exterior=signo*(muro+.18)
    // Del borde de la calzada al terreno de su lado (en ladera un muro queda
    // más alto que el otro) o, en el tramo cubierto, hasta la losa.
    const tope=(e,l)=>cubierto?techo(e,l):p(e,l,.31,true)
    cara(p(a,limite),p(b,limite),tope(b,limite),tope(a,limite),concreto)
    if(detalle&&max(a.h,b.h)<-.96){
     // Sobre la rasante inferior. Las juntas suben hasta la tapa del muro.
     const caraMuro=(h,H,d,c)=>cara(p(a,limite-signo*d,h),p(b,limite-signo*d,h),
       p(b,limite-signo*d,H),p(a,limite-signo*d,H),c)
     caraMuro(.02,.37,.044,0x585958)
     caraMuro(.37,.436,.046,0xd8b150)
     if(i%3===0){
      const q={...a,x:a.x+.019*(b.x-a.x),z:a.z+.019*(b.z-a.z)}
      const j=limite-signo*.019
      cara(p(a,j,.44),p(q,j,.44),tope(q,j),tope(a,j),0x696862)
     }
     if(cubierto&&i%4===1)caraMuro(.63,.76,.05,0xe4dfb9)
    }
    if(!cubierto){
     // Coronación del muro: pretil de concreto de 0,85 m sobre el andén y
     // pasamanos metálico a 1,05 m con parales cada tres estaciones.
     const pretil=.85,pasamanos=1.05,metal=0x5d6264
     cara(p(a,limite,.31,true),p(b,limite,.31,true),p(b,limite,pretil,true),p(a,limite,pretil,true),concreto)
     cara(p(a,limite,pretil,true),p(b,limite,pretil,true),p(b,exterior,pretil,true),p(a,exterior,pretil,true),concreto)
     cara(p(a,exterior,pretil,true),p(b,exterior,pretil,true),p(b,exterior,.04,true),p(a,exterior,.04,true),concreto)
     const eje=signo*(muro+.09)
     cara(p(a,eje,pasamanos-.05,true),p(b,eje,pasamanos-.05,true),p(b,eje,pasamanos,true),p(a,eje,pasamanos,true),metal)
     if(i%3===0){
      const t=min(1,.07/(b.d-a.d)),q={...a,x:a.x+t*(b.x-a.x),z:a.z+t*(b.z-a.z)}
      cara(p(a,eje,pretil,true),p(q,eje,pretil,true),p(q,eje,pasamanos,true),p(a,eje,pasamanos,true),metal)
     }
    }
   }
   if(cubierto){
    if(i===entrada+1||i===salida){
     // Viga de borde del portal: 1 m de canto hacia arriba (hasta el pretil),
     // sin bajar el gálibo, con su tapa de 0,35 m sobre la losa.
     const portal=i===salida?b:a,otro=i===salida?a:b,t=min(1,.35/(b.d-a.d))
     const atras={...portal,x:portal.x+t*(otro.x-portal.x),z:portal.z+t*(otro.z-portal.z)}
     cara(techo(portal,-muro,.01),techo(portal,muro,.01),p(portal,muro,.85,true),p(portal,-muro,.85,true),concreto)
     cara(p(portal,-muro,.85,true),p(portal,muro,.85,true),p(atras,muro,.85,true),p(atras,-muro,.85,true),concreto)
    }
   }
   if(carriles<2||floor(a.d/7)!==floor((b.d+3)/7))continue
   for(let k=1;k<carriles;k++){
    const o=(2*k/carriles-1)*ancho
    banda(a,b,o-.049,o+.049,.014,delineado)
   }
  }
  if(cerrado){
   const bocas=[estaciones.find(p=>p.h<-.32),estaciones.findLast(p=>p.h<-.32)]
   for(const portal of bocas)for(let l=-muro,k=0;l<muro;l+=.43,k++){
    const fin=min(muro,l+.43)
    cara(p(portal,l,.08),p(portal,fin,.08),p(portal,fin,.9),p(portal,l,.9),k%2?0xefe3bc:0xb16638)
   }
  }
 }
 const n=caras.length,l=losa.length
 for(const k of losa)caras.push(k)
 for(const k of luces)caras.push(k)
 const geo=yield* geometriaVial(T,vertices,colores,caras)
 geo.addGroup(0,n,0);geo.addGroup(n,l,1);geo.addGroup(n+l,luces.length,2)
 const m=new T.Mesh(geo,materiales)
 m.name=nombre;m.castShadow=m.receiveShadow=true;m.matrixAutoUpdate=false
 return m
}

export function desniveles(T,scene,altura){
 // La losa y las luminarias usan los programas comunes que prepararProgramas.js
 // ya enlaza (Lambert y Basic con color por vértice, dos caras): no hay
 // programa nuevo. El primero recibe el acabado de asfalto en pisos.js.
 const grupo=new T.Group(),material=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
 const losa=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}),luz=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide})
 grupo.name='Pasos inferiores viales';scene.add(grupo)
 return {...cargaVial(grupo,obras,altura,q=>construir(T,q,altura,[material,losa,luz]),456,20),material}
}
