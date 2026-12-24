// Piezas de la zona C de Ciudad Salitre (sur de La Esperanza, de la Avenida 68 a la Fiscalía): marcos de fachada
// y de portería, ventanas, balcones y letras en trazo. Sólo usan materiales que el juego ya tiene.
import {letrero} from './caiVirrey.js'
const {hypot,atan2,cos,sin,min,max,round,floor,PI}=Math
export const lad='ladrilloFoto',con='concretoFoto',sol='solid',vid='glass',met='steel'
export const negro=0x25292b,cemento=0xa3a39b
const area=r=>r.reduce((s,[x,z],i)=>{const [u,v]=r[(i+1)%r.length];return s+x*v-z*u},0)
export function horario(r){
 r=r.filter((p,i)=>{const q=r[(i+1)%r.length];return hypot(q[0]-p[0],q[1]-p[1])>.03})
 return area(r)<0?r:r.reverse()
}
export const centro=r=>[0,1].map(k=>r.reduce((s,p)=>s+p[k],0)/r.length)
export function dentroDe(x,z,r){
 let d=false
 for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[c,e]=r[j];if((b>z)!==(e>z)&&x<(c-a)*(z-b)/(e-b)+a)d=!d}
 return d
}
const media=m=>m===lad||m===con?1/3:.5
// Marco sobre un segmento: s hacia la derecha de quien mira desde afuera, d hacia afuera, y desde el piso.
// A partir de 3 m los niveles quedan horizontales aunque el terreno caiga (ciudad.js suma el relieve después).
export function marco(b,a,c,base,altura){
 const L=hypot(c[0]-a[0],c[1]-a[1]),u=(c[0]-a[0])/L,v=(c[1]-a[1])/L,giro=atan2(v,u)
 const xz=(s,d=0)=>[a[0]+u*s-v*d,a[1]+v*s+u*d]
 const P=(s,y,d=0)=>{const [x,z]=xz(s,d);return [x,y+(base-altura(x,z))*min(1,max(0,y/3)),z]}
 const k={b,L,u,v,xz,P,giro,normal:[-v,0,u],
  cara(m,c,p,uv){b.face(m,p,c,uv)},
  pa(m,c,x,y,w,h,d=0){
   if(w<.01||h<.01)return
   const e=media(m),x0=x*e,y0=y*e
   b.face(m,[P(x,y,d),P(x+w,y,d),P(x+w,y+h,d),P(x,y+h,d)],c,[x0,y0,x0+w*e,y0,x0+w*e,y0+h*e,x0,y0+h*e])
  },
  // Cuerpo desde la pared: frente, costados y tapas, sin la cara de atrás.
  cu(m,c,x,y,w,h,d0,d1,tapa=c){
   k.pa(m,c,x,y,w,h,d1)
   const e=media(m),t=(d1-d0)*e,q=h*e
   b.face(m,[P(x,y,d0),P(x,y,d1),P(x,y+h,d1),P(x,y+h,d0)],c,[0,0,t,0,t,q,0,q])
   b.face(m,[P(x+w,y,d1),P(x+w,y,d0),P(x+w,y+h,d0),P(x+w,y+h,d1)],c,[0,0,t,0,t,q,0,q])
   b.face(m,[P(x,y+h,d1),P(x+w,y+h,d1),P(x+w,y+h,d0),P(x,y+h,d0)],tapa,[0,0,w*e,0,w*e,t,0,t])
   if(y>1.7)b.face(m,[P(x,y,d0),P(x+w,y,d0),P(x+w,y,d1),P(x,y,d1)],tapa,[0,0,w*e,0,w*e,t,0,t])
  },
  // Bloque completo, con cara de atrás.
  bo(m,c,x,y,w,h,d0,d1,tapa=c){
   k.cu(m,c,x,y,w,h,d0,d1,tapa)
   const e=media(m);b.face(m,[P(x+w,y,d0),P(x,y,d0),P(x,y+h,d0),P(x+w,y+h,d0)],c,[0,0,w*e,0,w*e,h*e,0,h*e])
  },
  // Cara horizontal o inclinada vista desde arriba. q en [s,y,d], en sentido antihorario visto de arriba.
  losa(m,c,q){b.face(m,q.map(r=>P(...r)),c,q.flatMap(([s,,d])=>[s*media(m),d*media(m)]))},
  doble(m,c,q){const p=q.map(r=>P(...r)),t=q.flatMap(([s,y,d])=>[(s+d)*media(m),y*media(m)]);b.face(m,p,c,t);b.face(m,[...p].reverse(),c,q.slice().reverse().flatMap(([s,y,d])=>[(s+d)*media(m),y*media(m)]))},
  va(c,q,w,r,n=5,m=sol){b.rod(m,c,P(...q),P(...w),r,r,n)},
  texto(t,s,y,ancho,alto,g,c,d,abc=abecedario){letrero(b,t,(p,q)=>P(s+p,y+q,d),ancho,alto,g,c,k.normal,abc)}
 }
 return k
}
export function tapa(b,T,r,y,m,c,base,altura){
 for(const t of T.ShapeUtils.triangulateShape(r.map(([x,z])=>new T.Vector2(x,z)),[])){
  const p=t.map(i=>r[i]);if(area(p)>0)p.reverse()
  b.face(m,p.map(([x,z])=>[x,y+(base-altura(x,z))*min(1,y/3),z]),c,p.flatMap(([x,z])=>[x/3,z/3]))
 }
}
// Tono del vidrio de cada ventana: unas oscuras, otras con la cortina o la persiana clara que se ve en las fotos.
export const tonoVidrio=(h,claro=.42)=>{const t=(h*2654435761>>>0)/4294967296;return t<claro?[0xb9beba,0xaab1b0,0xc4c5bd][h%3]:[0x4b575d,0x566469,0x414c52,0x606e73][h%4]}
export const semilla=(id,i,j,k)=>(id%8191)*31+i*131+j*17+k*7
// Ventana con marco. n=1: sólo el vidrio.
export function ventana(k,x,y,w,h,tono,d,n,m=negro,hojas=2){
 if(n<2){k.pa(vid,tono,x,y,w,h,d+.05);return}
 k.pa(sol,m,x-.06,y-.06,w+.12,h+.12,d+.03)
 k.pa(vid,tono,x,y,w,h,d+.055)
 for(let i=1;i<hojas;i++)k.pa(sol,m,x+w*i/hojas-.025,y,.05,h,d+.075)
}
// Baranda de barrotes entre dos puntos [s,d], con pasamanos. En los balcones basta la cara de afuera.
export function baranda(k,p,y,h,n,c=negro,paso=.32,afuera=false,m=sol){
 const pon=afuera?q=>k.cara(m,c,q.map(r=>k.P(...r))):q=>k.doble(m,c,q)
 for(let i=1;i<p.length;i++){
  const [a,e]=p[i-1],[f,g]=p[i]
  if(n<2){pon([[a,y+h-.07,e],[f,y+h-.07,g],[f,y+h,g],[a,y+h,e]]);continue}
  for(const t of [.08,h-.05])pon([[a,y+t,e],[f,y+t,g],[f,y+t+.05,g],[a,y+t+.05,e]])
  const N=max(1,round(hypot(f-a,g-e)/paso)),ux=(f-a)/N,ud=(g-e)/N,l=hypot(ux,ud)
  for(let j=0;j<N;j++){
   const s=a+ux*j,q=e+ud*j,t=.026/l
   pon([[s,y+.1,q],[s+ux*t,y+.1,q+ud*t],[s+ux*t,y+h-.03,q+ud*t],[s,y+h-.03,q]])
  }
 }
}
// Antepecho de concreto de frente curvo, como las bandejas de El Refugio.
export function bandeja(k,s,y,w,h,d0,vuelo,c,n,m=con){
 const N=n===2?6:2,p=Array.from({length:N+1},(_,i)=>[s-w/2+w*i/N,d0+vuelo*(.55+.45*sin(PI*i/N))])
 for(let i=0;i<N;i++){
  const [a,e]=p[i],[f,g]=p[i+1]
  k.cara(m,c,[k.P(a,y,e),k.P(f,y,g),k.P(f,y+h,g),k.P(a,y+h,e)],[a/3,y/3,f/3,y/3,f/3,(y+h)/3,a/3,(y+h)/3])
 }
 for(const [q,r] of [[p[0],1],[p[N],-1]]){
  const v=[k.P(q[0],y,d0),k.P(q[0],y,q[1]),k.P(q[0],y+h,q[1]),k.P(q[0],y+h,d0)]
  k.cara(m,c,r>0?v:v.reverse(),[0,0,.3,0,.3,.3,0,.3])
 }
 // Fondo y tapa: un abanico basta porque la planta es convexa.
 for(const [t,alto] of [[y+h,1],[y,0]]){
  const q=[[s-w/2,d0],...p,[s+w/2,d0]]
  for(let i=1;i<q.length-1;i++){const v=[k.P(q[0][0],t,q[0][1]),k.P(q[i][0],t,q[i][1]),k.P(q[i+1][0],t,q[i+1][1])];k.cara(m,c,alto?v:v.reverse(),[0,0,.3,0,.3,.3])}
 }
}
// Seto o jardinera: bloque verde de caras achaflanadas sobre un zócalo opcional.
export function seto(k,s,w,d0,d1,y,h,n,c=0x3f5c2c,m=sol){
 const e=n===2?min(.18,h*.3):0
 k.bo(m,c,s,y,w,h-e,d0,d1)
 if(e)k.bo(m,0x4d6d35,s+e,y+h-e,w-2*e,e,d0+e,d1-e)
}
export function matera(k,s,w,d0,d1,h,c,n,m=lad){
 k.bo(m,c,s,0,w,h,d0,d1)
 seto(k,s+.18,w-.36,d0+.18,d1-.18,h,.5,n)
}
export function globo(k,s,y,d,r=.17){
 const N=6,M=4,q=(i,j)=>{const a=i*2*PI/N,t=-PI/2+j*PI/M;return k.P(s+r*cos(t)*cos(a),y+r*sin(t),d-r*cos(t)*sin(a))}
 for(let i=0;i<N;i++)for(let j=0;j<M;j++)k.cara(sol,0xf1efe4,j===0?[q(i,0),q(i+1,1),q(i,1)]:j===M-1?[q(i,j),q(i+1,j),q(i,M)]:[q(i,j),q(i+1,j),q(i+1,j+1),q(i,j+1)],j===0||j===M-1?[0,0,1,0,1,1]:undefined)
}

// Letras trazadas sobre las fotos: [ancho, trazo, trazo...] en una caja de alto 1.
const cu=(x,y,r,R,a,e,n=8)=>Array.from({length:n+1},(_,i)=>{const t=(a+(e-a)*i/n)*PI/180;return [x+r*cos(t),y+R*sin(t)]})
export const abecedario={
 A:[.74,[[0,0],[.33,1],[.4,1],[.73,0]],[[.13,.32],[.6,.32]]],B:[.62,[[.06,0],[.06,1],[.32,1],...cu(.32,.76,.22,.24,80,-90,6),[.06,.52]],[[.32,.52],...cu(.33,.26,.25,.26,80,-90,6),[.06,0]]],
 C:[.68,cu(.36,.5,.3,.5,48,312,14)],D:[.7,[[.06,0],[.06,1],[.28,1],...cu(.3,.5,.34,.5,80,-80,10),[.06,0]]],
 E:[.56,[[.54,0],[.06,0],[.06,1],[.54,1]],[[.06,.52],[.46,.52]]],F:[.54,[[.06,0],[.06,1],[.52,1]],[[.06,.5],[.44,.5]]],
 K:[.64,[[.06,0],[.06,1]],[[.58,1],[.08,.42]],[[.24,.58],[.62,0]]],Y:[.68,[[0,1],[.34,.48],[.68,1]],[[.34,.48],[.34,0]]],
 G:[.74,[...cu(.38,.5,.32,.5,48,340,14),[.68,.46],[.42,.46]]],I:[.2,[[.1,0],[.1,1]]],L:[.52,[[.06,1],[.06,0],[.5,0]]],
 M:[.84,[[.06,0],[.06,1],[.42,.3],[.78,1],[.78,0]]],N:[.68,[[.06,0],[.06,1],[.62,0],[.62,1]]],O:[.76,cu(.38,.5,.33,.5,0,360,18)],
 R:[.64,[[.06,0],[.06,1],[.34,1],...cu(.34,.75,.24,.25,80,-90),[.06,.5]],[[.32,.5],[.6,0]]],
 S:[.6,[...cu(.3,.74,.24,.26,40,250,9),...cu(.3,.26,.25,.26,70,-140,9)]],T:[.62,[[0,1],[.62,1]],[[.31,1],[.31,0]]],
 U:[.68,[[.06,1],[.06,.34],...cu(.34,.32,.28,.32,190,350,8),[.62,.34],[.62,1]]],V:[.7,[[0,1],[.32,0],[.38,0],[.7,1]]],
 'Í':[.2,[[.1,0],[.1,1]],[[.06,1.14],[.22,1.34]]],'º':[.34,cu(.17,.78,.13,.16,0,360,10),[[.04,.5],[.3,.5]]],'#':[.6,[[.16,0],[.24,1]],[[.38,0],[.46,1]],[[.02,.34],[.56,.34]],[[.06,.68],[.6,.68]]],'-':[.36,[[.02,.46],[.34,.46]]],' ':[.34],
 1:[.4,[[.06,.78],[.26,1],[.26,0]]],2:[.6,[...cu(.3,.72,.24,.28,160,-30,8),[.04,0],[.58,0]]],3:[.58,[...cu(.27,.75,.22,.25,140,-80,8)],[...cu(.27,.27,.25,.27,85,-145,8)]],
 4:[.64,[[.46,0],[.46,1],[.03,.3],[.62,.3]]],5:[.58,[[.52,1],[.1,1],[.07,.55],...cu(.28,.32,.26,.32,115,-145,9)]],6:[.6,cu(.3,.3,.24,.3,0,360,14),[[.06,.3],...cu(.36,.4,.3,.6,172,98,6)]],
 9:[.6,cu(.3,.7,.24,.3,0,360,14),[[.54,.7],...cu(.24,.6,.3,.6,-8,-75,6)]],
 a:[.52,cu(.24,.3,.2,.3,0,360,12),[[.45,.6],[.45,0]]],'á':[.52,cu(.24,.3,.2,.3,0,360,12),[[.45,.6],[.45,0]],[[.2,.76],[.36,.98]]],b:[.54,[[.06,1],[.06,0]],cu(.28,.3,.21,.3,0,360,12)],
 d:[.54,cu(.25,.3,.2,.3,0,360,12),[[.47,1],[.47,0]]],e:[.52,[[.05,.32],[.47,.32],...cu(.26,.3,.21,.3,5,310,10)]],i:[.16,[[.08,0],[.08,.6]],[[.08,.76],[.08,.86]]],
 'í':[.16,[[.08,0],[.08,.6]],[[.05,.76],[.2,.98]]],l:[.16,[[.08,0],[.08,1]]],m:[.84,[[.06,0],[.06,.6]],[[.06,.38],...cu(.24,.38,.18,.22,170,0,6),[.42,0]],[[.42,.38],...cu(.6,.38,.18,.22,170,0,6),[.78,0]]],
 n:[.5,[[.06,0],[.06,.6]],[[.06,.38],...cu(.25,.38,.19,.22,170,0,6),[.44,0]]],o:[.52,cu(.26,.3,.21,.3,0,360,12)],c:[.46,cu(.26,.3,.21,.3,48,312,10)],r:[.34,[[.06,0],[.06,.6]],[[.06,.36],...cu(.24,.36,.18,.24,165,70,5)]],
 s:[.42,[...cu(.21,.44,.16,.16,40,250,7),...cu(.21,.15,.17,.15,70,-140,7)]],t:[.34,[[.14,.9],[.14,.12],...cu(.25,.12,.11,.12,190,280,4)],[[0,.6],[.32,.6]]],
 v:[.5,[[0,.6],[.23,0],[.27,0],[.5,.6]]]
}
// Versalitas con remates del aviso de los consultorios: la inicial va aparte, más alta.
export const versalitas=Object.fromEntries(Object.entries(abecedario).filter(([l])=>/[A-ZÍ ]/.test(l)).map(([l,[w,...t]])=>{
 const pies=[]
 if(!'CGOSUÍ '.includes(l))for(const r of t)for(const p of [r[0],r.at(-1)])if((p[1]===0||p[1]===1)&&!pies.some(([q])=>Math.abs(q[0]-p[0])<.1&&q[1]===p[1]))pies.push([p])
 return [l,[w,...t,...pies.map(([p])=>[[p[0]-.11,p[1]],[p[0]+.11,p[1]]])]]
}))
// A media distancia el grano del ladrillo y del concreto ya es su promedio, que es el color de la cara: en el material
// liso se ven igual y la cuadra se ahorra esas mallas. Lo mismo el acero de barandas y marcos.
export function sinGrano(b,n){
 if(n!==1||!b.chunks)return b
 const c=Object.create(b)
 c.face=(m,...r)=>b.face(m===lad||m===con||m===met?sol:m,...r)
 return c
}
