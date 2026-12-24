import {nivelPasarela} from './perfilPasarela.js'
import {altura} from './relieve.js'
import {chocaBarrera} from './desniveles.js'
import {apoyosViaducto,cotaApoyoViaducto,terraplenesViaducto} from './viaductos.js'
import {accesoPasarela,cotaPasarela,datosPasarelas} from './pasarelasDatos.js'

const {abs,floor,max,min}=Math
const celda=32,rejilla=new Map(),clave=(x,z)=>x+','+z
const alturaCarro=1.4

function indexar(apoyo,ancho,fondo){
 const {x,z}=apoyo
 for(let i=floor((x-ancho)/celda);i<=floor((x+ancho)/celda);i++){
  for(let j=floor((z-fondo)/celda);j<=floor((z+fondo)/celda);j++){
   const k=clave(i,j)
   if(!rejilla.has(k))rejilla.set(k,[])
   rejilla.get(k).push(apoyo)
  }
 }
}

// Las posiciones y tamaños siguen las cajas de viaductos.js y pasarelas.js.
// La cota se consulta en el momento del choque porque el MDT llega por páginas.
for(const apoyo of apoyosViaducto)indexar(apoyo,.91,.92)
// Los terraplenes de acceso se indexan por su caja con el ancho del muro.
for(const t of terraplenesViaducto){
 const r=max(t.A,t.B)
 for(let i=floor((min(t.x,t.x+t.dx)-r)/celda);i<=floor((max(t.x,t.x+t.dx)+r)/celda);i++){
  for(let j=floor((min(t.z,t.z+t.dz)-r)/celda);j<=floor((max(t.z,t.z+t.dz)+r)/celda);j++){
   const k=clave(i,j)
   if(!rejilla.has(k))rejilla.set(k,[])
   rejilla.get(k).push({terraplen:t})
  }
 }
}
// Choca quien está a ras junto al muro; quien va por una losa pasa encima.
function chocaTerraplen(t,x,z,radio,piso,nivel){
 if(nivel>.3)return false
 const l2=t.dx*t.dx+t.dz*t.dz,avance=((x-t.x)*t.dx+(z-t.z)*t.dz)/l2,f=max(0,min(1,avance))
 // A lo largo el muro acaba con el tramo. Medido en redondo sobresalía de la
 // boca medio ancho de calzada y tapaba la subida antes de tomar el nivel.
 if(abs(avance-f)*Math.sqrt(l2)>radio)return false
 const d=Math.hypot(x-t.x-t.dx*f,z-t.z-t.dz*f),h=t.ha+(t.hb-t.ha)*f
 if(h<.7||d>t.A+(t.B-t.A)*f+radio)return false
 return piso<altura(t.x+t.dx*f,t.z+t.dz*f)+h+.186-.6
}
for(const [,aRas,referencias,piezas,patas=[]] of datosPasarelas){
 const acceso=accesoPasarela(referencias)
 // Patas de un mástil, por fuera del tablero.
 for(const [x,z] of patas)indexar({x,z,punto:piezas[0][2][0],referencias,aRas,acceso},.57,.55)
 for(const [,,puntos,pilares] of piezas){
  for(const i of pilares){
   const [x,z]=puntos[i]
   indexar({x,z,punto:puntos[i],referencias,aRas,acceso},.57,.55)
  }
 }
}

function toca(dx,dz,radio2,ancho,fondo){
 return max(0,dx-ancho)**2+max(0,dz-fondo)**2<=radio2
}

function chocaApoyo(apoyo,dx,dz,radio2,piso){
 const techoCarro=piso+alturaCarro
 const tocaCaja=(ancho,fondo,base,cima)=>
  base<cima&&piso<cima&&techoCarro>base&&toca(dx,dz,radio2,ancho,fondo)
 if(!apoyo.referencias){
  if(!toca(dx,dz,radio2,.91,.92))return false
  const {base,cima}=cotaApoyoViaducto(apoyo)
  if(cima-base<1.35)return false
  return tocaCaja(.61,.72,base,cima)||tocaCaja(.91,.92,cima-.28,cima+.11)
 }

 if(!toca(dx,dz,radio2,.57,.55))return false
 const suelo=altura(apoyo.x,apoyo.z)
 if(tocaCaja(.57,.55,suelo-.06,suelo+.28))return true
 const alto=apoyo.aRas?0:cotaPasarela(apoyo.referencias,altura)
 const cima=nivelPasarela(apoyo.punto,alto,apoyo.acceso,altura)+.008-.33
 return tocaCaja(.34,.34,suelo+.23,cima)||tocaCaja(.49,.47,cima-.22,cima)
}

export function chocaPilar(x,z,radio,nivel=0){
 if(nivel<-.5&&chocaBarrera(x,z,radio,nivel))return true
 const radio2=radio*radio
 let piso
 for(let i=floor((x-radio)/celda);i<=floor((x+radio)/celda);i++){
  for(let j=floor((z-radio)/celda);j<=floor((z+radio)/celda);j++){
   const apoyos=rejilla.get(clave(i,j))
   if(!apoyos)continue
   piso??=altura(x,z)+nivel
   for(const apoyo of apoyos){
    if(apoyo.terraplen){if(chocaTerraplen(apoyo.terraplen,x,z,radio,piso,nivel))return true;continue}
    if(chocaApoyo(apoyo,abs(x-apoyo.x),abs(z-apoyo.z),radio2,piso))return true
   }
  }
 }
 return false
}
