// Las fracciones OSM se midieron desde cada cruce de calzada. Entre
// cruces de un mismo vano pueden bajar y volver a subir sin que exista
// un acceso. Unificar la meseta y compartir los nudos con cada ramal.
// Cuarto valor de un punto: 0 lo fija a su propia fracción; el id de una
// estación lo lleva a la cota de su andén (pisoTM.js), para entrar a ras.
import {datosPasarelas} from './pasarelasDatos.js'
import {cotaPiso,estacionesTM,olvidarRasante} from './pisoTM.js'
import {revisionRelieve} from './relieve.js'

const perfiles=new WeakMap()
for(const [,aRas,,piezas] of datosPasarelas){
 if(aRas)continue
 const nodos=new Map()
 for(const [,,eje] of piezas)for(const p of eje){
  const clave=p.join(',')
  let nodo=nodos.get(clave)
  if(!nodo)nodos.set(clave,nodo={p,f:p[2],usos:0})
  nodo.usos++
  perfiles.set(p,nodo)
 }
 for(const [,,eje] of piezas){
  let inicio=-1
  for(let i=0;i<eje.length;i++){
   const f=eje[i][2]
   if(f<.55)inicio=-1
   if(f!==1)continue
   if(inicio>=0)for(let j=inicio+1;j<i;j++)perfiles.get(eje[j]).f=1
   inicio=i
  }
 }
 // Los extremos, cruces de ramales y descansos fijan la rasante. Las
 // estaciones interiores de una misma rampa interpolan cotas absolutas.
 for(const [,,eje] of piezas){
  let inicio=0
  for(let i=1;i<eje.length;i++){
   const a=eje[i-1],b=eje[i],n=perfiles.get(b)
   if(i<eje.length-1&&n.usos===1&&n.f>0&&n.f<1&&b.length<4){
    const antes=perfiles.get(a).f,despues=perfiles.get(eje[i+1]).f
    if((n.f-antes)*(despues-n.f)>0)continue
   }
   for(let j=inicio+1;j<i;j++){
    const m=perfiles.get(eje[j])
    m.a=perfiles.get(eje[inicio]);m.b=n
    // Conservar el acuerdo de entrada de las rampas diseñadas a mano.
    m.t=(m.f-m.a.f)/(m.b.f-m.a.f)
   }
   inicio=i
  }
 }
}

// Estación, pieza y boca más próxima de cada punta que entra a un andén.
const bocas=new Map()
let relieve=-1
export function bocaTM(p){
 let r=bocas.get(p)
 if(!r){
  const [x,z,,id]=p,e=estacionesTM.find(e=>e.id===id)
  const q=e.entradas.reduce((a,b)=>Math.hypot(b[0]-x,b[1]-z)<Math.hypot(a[0]-x,a[1]-z)?b:a)
  bocas.set(p,r=[e,e.piezas[q[5]],q])
 }
 return r
}
function ancla({p,f},alto,acceso,altura){
 if(p[3]){
  // La rasante guardada pudo medirse antes de que llegara una página del MDT.
  if(relieve!==revisionRelieve){relieve=revisionRelieve;estacionesTM.forEach(olvidarRasante)}
  const [e,pieza]=bocaTM(p)
  return cotaPiso(e,pieza,p[0],p[1],altura)
 }
 const y=altura(p[0],p[1])+acceso
 return y+Math.max(0,alto-y)*f
}
export function nivelPasarela(p,alto,acceso,altura){
 const m=perfiles.get(p)
 if(!m)return altura(p[0],p[1])+acceso
 if(!m.a)return ancla(m,alto,acceso,altura)
 const y=ancla(m.a,alto,acceso,altura)
 return Math.max(altura(p[0],p[1])+acceso,y+(ancla(m.b,alto,acceso,altura)-y)*m.t)
}
