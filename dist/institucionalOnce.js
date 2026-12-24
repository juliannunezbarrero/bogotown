// Carrera 11, calles 100–106. Exterior urbano. Las fachadas se ajustan a
// las huellas del mapa y el perfil de la pasarela a la vista de noviembre de 2025.
import {T} from './render.js'
import {arbustoOnce} from './arborizacion.js'
import {entrepiso} from './edificios.js'
const {cos,sin,hypot,ceil,max,atan2}=Math
export const reemplazosInstitucionales=new Set([1666242611,2064918887,341363250,
 1608453461,1441369097,586078641,1900259779,684478714,1454074160,969143509,
 487763439,1583343500,814069399,1694318601,476776200,826166248])
const caja=(b,c,x,y,z,w,h,d,a=0,m='solid')=>b.box(m,c,x,y,z,w,h,d,a)
const izq=z=>634.8+.016*(z+1167)
const der=z=>z> -1309?646.37+.014*(z+1309):646.37+.025*(z+1309)
const eje=(z,lado)=>lado<0?izq(z)-12.65:der(z)+10.1
const intervalo={'-4':[-1043,-1267],'-5':[-1267,-1523],'-6':[-1523,-1624]}
function* modulos(id){
 const [i,j]=id.split('_'),lado=i==='2'?-1:1
 if(!intervalo[j])return
 const [a,e]=intervalo[j],n=ceil((a-e)/4.8)
 for(let k=0;k<n;k++){
  const z=a+(e-a)*(k+.5)/n,l=(a-e)/n,x=eje(z,lado)
  const ang=atan2(l,eje(z+l/2,lado)-eje(z-l/2,lado))
  yield {x,z,l,lado,ang,k}
 }
}
export function murosInstitucionales(id,rect){
 for(const {x,z,l,ang} of modulos(id))rect(x,z,l,.29,ang)
}
export function arboladoOnce(id,d){
 const [i,j]=id.split('_'),[a,e]=intervalo[j]
 const plantar=(x,z,h,t)=>{
  if(!d[3].some(([u,v])=>(u-x)**2+(v-z)**2<11))d[3].push([x,z,h,t,0])
 }
 for(let k=0,z=a-9;z>e+3;k++,z-=11.7){
  const lado=i==='2'?-1:1
  if(Math.abs(z+1405)<10)continue
  if(lado>0){
   const x=(izq(z)+der(z)+1.58)/2
   plantar(x,z,5.8+1.1*sin(k*1.18),k%3===0?1:0)
  }
  plantar(eje(z,lado)-lado*5.2,z,3.4+(k*3%5)*.75,1)
  if(k%3!==0)plantar(eje(z,lado)+lado*(3.4+k%3),z-2.1,6.5+3*cos(k),0)
 }
}
function* borde(b,t,n){
 for(const {x,z,l,lado,ang,k} of modulos(t.id)){
  const X=(s,d)=>x+s*cos(ang)-d*sin(ang)*lado,Z=(s,d)=>z+s*sin(ang)+d*cos(ang)*lado
  const pieza=(m,c,s,d,y,w,h,f)=>caja(b,c,X(s,d),y,Z(s,d),w,h,f,ang,m)
  // Frente a la Militar los machones enmarcan reja abierta (nov-2025).
  const opaco=lado>0&&(z> -1350&&z< -1230||z< -1496)
  pieza('brick',0xc6886e,0,0,.29,l,.51,.31)
  pieza('brick',0xc48871,-l/2+.15,0,1.65,.32,3.16,.4)
  pieza('brick',0xbf8268,0,0,3.12,l,.29,.34)
  pieza('cement',0xb4a08c,0,0,3.305,l,.092,.42)
  if(opaco)pieza('brick',0xba826a,0,0,1.74,l,2.52,.23)
  else{
   pieza('solid',0x212925,0,-.12,1.74,l-.23,2.49,.068)
   pieza('steel',0x44423c,0,.05,.56,l,.073,.09)
   if(n===2)for(let j=1;j<21;j++){
    const s=-l/2+j*l/21
    const p=h=>[X(s,.058),h,Z(s,.058)]
    b.face('solid',[p(.57),p(2.98),[X(s+.028,.058),2.98,Z(s+.028,.058)],[X(s+.028,.058),.57,Z(s+.028,.058)]],0x44403b)
   }
  }
  if(n===2){
   // Andén bicolor en paños cortos. Los alcorques quedan del lado vial.
   for(const [d,w,c] of [[.77,1.21,0xaf9883],[2.49,2.24,0xc27d6a],[4.07,.91,0xb7a394]]){
    const verts=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,q])=>[X(a*l/2,d+q*w/2),.297,Z(a*l/2,d+q*w/2)])
    if(lado>0)verts.reverse()
    b.face('pavers',verts,c,[0,0,l/2,0,l/2,w/2,0,w/2])
   }
   if(k%3!==1)for(let j=-2;j<=2;j++)arbustoOnce(b,X(j*.85,-.8),Z(j*.85,-.8),1.28+.39*cos(j+k),.17)
  }
  if(k%4===0)yield
 }
}

// Tablero de sección variable y celosías laterales. Todo el puente se
// genera una sola vez, incluso cuando están cargados los dos costados.
function* pasarela(b,n){
 const crema=0xe4e2da,gris=0x8a8d8b,acero=0xcdd0cc,oscuro=0x656c70
 const P=(x,y,d=0)=>[x,y,-1404-.017*(x-638)+d]
 const h=x=>6.86-.00395*(x-640)**2
 const barra=(a,c,r,color=crema)=>b.rod('solid',color,a,c,r,r,6)
 const piezas=36,paso=64/piezas
 for(let k=0;k<piezas;k++){
  const x=608+k*paso,X=x+paso,a=h(x),e=h(X)
  const q=[P(x,a,-1.6),P(x,a,1.6),P(X,e,1.6),P(X,e,-1.6)]
  b.face('solid',q,0xa5a09a)
  b.face('solid',q.map(([u,y,v])=>[u,y-.29,v]).reverse(),0x696965)
  for(const d of [-1.58,1.58]){
   barra(P(x,a-.13,d),P(X,e-.13,d),.166,crema)
   barra(P(x,a+1.16,d),P(X,e+1.16,d),.102)
   barra(P(x,a,d),P(x,a+1.16,d),.067)
   barra(P(x,a+.04,d),P(X,e+1.14,d),.058)
   barra(P(x,a+1.14,d),P(X,e+.04,d),.058)
   if(n===2)barra(P(x,a+.56,d),P(X,e+.56,d),.024,acero)
  }
  if(n===2){
   barra(P(x,a-.28,-1.61),P(x,a-.28,1.61),.082,gris)
   barra(P(x,a-.29,-1.5),P(X,e-.29,1.5),.055,gris)
  }
  if(k%5===0)yield
 }
 for(const x of [608,672])caja(b,gris,x,h(x)/2-.12,P(x,0)[2],1.24,h(x)-.23,3.95)
 // El pilón se inclina al oriente. El abanico se abre en dos planos.
 const mast=(y,d)=>P(658+y*.294,y,d)
 for(const lado of [-1,1]){
  const d=lado*2.18
  b.rod('cement',0xbcb9ad,mast(.12,d),mast(22,d),1.08,.61,8)
  for(let k=0;k<7;k++){
   const x=616+k*5.4
   const a=mast(21.26-k*1.12,d),e=P(x,h(x)+1.16,lado*1.58)
   barra(a,e,.053,acero)
   barra(a,P(678+k*.74,.59,d),.048,gris)
   barra(e,P(x,h(x)+.82,lado*1.58),.103,oscuro)
  }
 }
 barra(mast(21.63,-2.18),mast(21.63,2.18),.49,0xbebdb4)
 yield
}
function* pabellon(b,[id,pisos,uso,ring]){
 const pol=ring.map(p=>new T.Vector2(...p)),signo=T.ShapeUtils.area(pol)>0?1:-1
 const paso=entrepiso(id,uso),h=pisos*paso+.36
 const tono=id===1666242611?0xe4dfd0:pisos>2?0xc7b69e:id%2?0xe8e3d4:0xd4c5b2
 for(const tri of T.ShapeUtils.triangulateShape(pol,[]))
  b.face('solid',tri.reverse().map(i=>[ring[i][0],h,ring[i][1]]),0xaaa798)
 for(let i=0;i<ring.length;i++){
  const [x,z]=ring[i],[X,Z]=ring[(i+1)%ring.length],L=hypot(X-x,Z-z)
  if(L<.01)continue
  const u=(X-x)/L,v=(Z-z)/L
  const p=(s,y,d)=>[x+s*u+signo*v*d,y,z+s*v-signo*u*d]
  const cara=(a,e,y,Y,o,c,m='solid')=>{
   const q=[p(a,y,o),p(e,y,o),p(e,Y,o),p(a,Y,o)]
   b.face(m,signo>0?q.reverse():q,c)
  }
  cara(0,L,-.46,h,0,tono,'cement')
  cara(0,L,.15,.64,.022,0x8c897e)
  cara(0,L,h-.23,h,.12,0xcdc7b6)
  if(L<2.65)continue
  const count=max(1,Math.round(L/3.42)),w=L/count
  for(let j=0;j<count;j++){
   const s=(j+.5)*w
   for(let k=0;k<pisos;k++){
    const y=.85+k*paso,a=s-w*.36,e=s+w*.36
    cara(a-.07,e+.07,y,y+1.87,.062,0x3b4140)
    cara(a,e,y+.08,y+1.79,.085,0x5e7177,'glass')
    cara(s-.027,s+.027,y,y+1.87,.11,0x27393f)
    cara(a,e,y+1.39,y+1.46,.122,0x445353)
    cara(a-.12,e+.12,y-.08,y+.06,.17,0xc9c6b6)
   }
   if(j%7===6)yield
  }
  yield
 }
}
export function* institucionalOnce(b,t,n,d){
 if(t.id==='2_-5')yield* pasarela(b,n)
 if(n)yield* borde(b,t,n)
 if(n===2)for(const predio of d[1])if(reemplazosInstitucionales.has(predio[0]))yield* pabellon(b,predio)
}
