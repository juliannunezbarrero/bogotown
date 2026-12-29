// Canal San Francisco. La sección sigue la de la Avenida La Esperanza con Carrera 50: talud de
// pasto, revestimiento de concreto en trapecio y, en cada calle, una losa con pretil y baranda.
// Los datos salen de source/canal_san_francisco.py; el agua va en cota absoluta, siempre hundida.
import {tramosSanFrancisco as datos} from './canalSanFranciscoDatos.js'
import {cortarFranja} from './recortes.js'

const {min,max,hypot,floor,ceil,atan2}=Math
const LOSA=.62,PRETIL=.24

// Medias secciones a partir del semiancho y la hondura: fondo, corona del concreto y pasto.
export function seccion(semi,hondo){
 const fondo=max(1.5,min(3.4,semi*.46)),alto=min(1.35,hondo-.7)
 return {fondo,corona:min(fondo+alto+.32,semi-.62),alto}
}

// Cada tramo corta el suelo de todas las celdas que toca, no sólo el de la que lo dibuja.
export function cortesDe(datos){
 const cortes={}
 for(const {abierto,perfiles} of Object.values(datos).flat())if(abierto)for(let k=1;k<perfiles.length;k++){
  const a=perfiles[k-1],b=perfiles[k],esquinas=[a,b].flatMap(p=>[-p[4],p[5]].map(w=>[p[0]+w*p[2],p[1]+w*p[3]]))
  const xs=esquinas.map(p=>p[0]),zs=esquinas.map(p=>p[1])
  for(let i=floor((min(...xs)+128)/256);i<=floor((max(...xs)+128)/256);i++)
  for(let j=floor((min(...zs)+243)/256);j<=floor((max(...zs)+243)/256);j++)(cortes[i+'_'+j]??=[]).push({a,b})
 }
 return cortes
}
export const cortes=cortesDe(datos)
export const cortar127=cortarFranja(cortes,
 // El corte queda 30 cm dentro del borde de pasto que lo remata.
 p=>[max(1,p[4]-.3),max(1,p[5]-.3)])

export function* dibujar(b,{id},n,d,altura,T,mats){yield* trazarCanal(b,datos[id],n,altura,mats,seccion)}
// También dibuja el Canal Comuneros (calle6.js), que trae su propia sección.
// Con `labio`, el talud remata en una pestaña de pasto que tapa el corte del suelo, que va en escalones de 25 cm.
export function* trazarCanal(b,tramos,n,altura,mats,seccion,labio=false){
 for(const {fase:origen,abierto,puentes,topes,perfiles} of tramos??[]){
  // En planta (x,z); y es la altura sobre el terreno, A la cota absoluta.
  const P=([x,z,nx,nz],w,y)=>[x+w*nx,y,z+w*nz]
  const A=(p,w,Y)=>{const q=P(p,w,0);q[1]=Y-altura(q[0],q[2]);return q}
  let fase=origen
  for(let k=1;k<perfiles.length;k++){
   const a=perfiles[k-1],c=perfiles[k],l=hypot(c[0]-a[0],c[1]-a[1])
   const S=[a,c].map(p=>[4,5].map(j=>seccion(p[j],altura(p[0],p[1])-p[6],p)))
   const e=S.map(s=>s.map(q=>q.fondo+.3))
   const agua=(m,y,color,uv)=>b.face(m,[A(a,e[0][1],a[6]+y),A(c,e[1][1],c[6]+y),A(c,-e[1][0],c[6]+y),A(a,-e[0][0],a[6]+y)],color,uv)
   agua(mats.corriente?'corriente':'solid',0,mats.corriente?0xffffff:0x6b6a55,mats.corriente?[fase,1,fase+l,1,fase+l,-1,fase,-1]:undefined)
   // El material de corriente es translúcido: el lecho tapa el cielo.
   agua('solid',-.05,0x3f3e30)
   fase+=l
   for(const r of [-1,1]){
    const j=r>0?1:0,p=S[0][j],q=S[1][j],bordeA=a[4+j],bordeC=c[4+j]
    // De adentro (w,y) hacia afuera (W,Y), con cotas propias en cada extremo.
    const banda=(m,color,[A0,C0],[A1,C1],rep=4)=>{
     const f=[A1,C1,C0,A0]
     if(r<0)f.reverse()
     b.face(m,f,color,f.flatMap(([x,,z])=>[x/rep,z/rep]))
    }
    const pie=[A(a,r*p.fondo,a[6]-.3),A(c,r*q.fondo,c[6]-.3)]
    const corona=[A(a,r*p.corona,a[6]+p.alto),A(c,r*q.corona,c[6]+q.alto)]
    banda('cement',0xa9a69c,pie,corona)
    if(abierto){
     const repisa=[A(a,r*(p.corona+.22),a[6]+p.alto),A(c,r*(q.corona+.22),c[6]+q.alto)]
     banda('cement',0xc2c0b8,corona,repisa)
     // El pasto común se descarta dentro del corte: el talud usa el suelo suelto teñido.
     const fila=(w,y)=>[P(a,r*(bordeA+w),y),P(c,r*(bordeC+w),y)]
     if(labio){
      banda('old',0x86a35e,repisa,fila(-.75,.2),5.3);banda('old',0x86a35e,fila(-.75,.2),fila(.25,.235),5.3);banda('old',0x86a35e,fila(.25,.235),fila(.6,.09),5.3)
     }else banda('old',0x86a35e,repisa,fila(.08,.195),5.3)
    }else banda('cement',0x7d7b74,corona,[P(a,r*bordeA,-LOSA),P(c,r*bordeC,-LOSA)])
   }
   // Cara inferior de la losa: se ve desde la orilla al mirar por debajo del puente.
   if(!abierto)b.face('cement',[P(a,-a[4],-LOSA),P(c,-c[4],-LOSA),P(c,c[5],-LOSA),P(a,a[5],-LOSA)],0x6f6d67)
   if(k%5===0)yield
  }
  for(const [k,p,sentido] of [[0,perfiles[0],-1],[1,perfiles.at(-1),1]]){
   if(topes[k]){
    const f=[A(p,-p[4],altura(p[0],p[1])+.12),A(p,p[5],altura(p[0],p[1])+.12),A(p,p[5],p[6]-.4),A(p,-p[4],p[6]-.4)]
    b.face('cement',k?f:f.reverse(),0x9b988f)
   }
   if(puentes[k])puente(p,sentido)
  }
  function puente(p,sentido){
   const [x,z,nx,nz,izq,der]=p,ancho=izq+der+.5,medio=(der-izq)/2,giro=atan2(nz,nx)
   // Tangente que apunta hacia la calle, fuera del tramo abierto.
   const tx=nz*sentido,tz=-nx*sentido
   const E=(w,f)=>[x+w*nx+f*tx,z+w*nz+f*tz]
   // Canto de la losa y pretil, partidos para seguir la pendiente del terreno.
   const partes=n?ceil(ancho/4):1
   for(let i=0;i<partes;i++){
    const [X,Z]=E(medio-ancho/2+ancho*(i+.5)/partes,PRETIL/2)
    b.box('cement',0xc4c2ba,X,(.72-LOSA)/2,Z,ancho/partes+.01,.72+LOSA,PRETIL,giro)
   }
   if(n<2)return
   const postes=ceil(ancho/1.9)
   for(let i=0;i<=postes;i++){
    const w=medio-ancho/2+.1+(ancho-.2)*i/postes,[X,Z]=E(w,PRETIL/2)
    b.box('steel',0x59605f,X,.93,Z,.05,.44,.07,giro)
    if(!i)continue
    const [U,V]=E(w-(ancho-.2)/postes,PRETIL/2)
    for(const y of [.9,1.14])b.rod('steel',0x59605f,[U,y,V],[X,y,Z],.026,.026,6)
   }
  }
 }
}
