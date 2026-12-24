// Sierras del Moral, arriba de la Séptima por la Calle 146: portería, casas de ladrillo y teja en hileras, bloques en gradas, torres,
// muros de piedra, adoquín, canchas y bosque. Las fichas salen de source/sierrasMoral/datos.py. Sólo exteriores por tipo de edificio. Las piezas comunes son de barriosLadera.js y montearroyo.js.
import * as datos from './sierrasMoralDatos.js'
import {barrio} from './barriosLadera.js'
import {cancha} from './montearroyo.js'
import {pieles} from './casasPieles.js'
import {dentro} from './pinceles.js'
const {cos,sin,min,max,round,abs,hypot}=Math,{casas,garajes,faldones,edificios,porteria,cabina,canchas,adoquines,talud,talados}=datos,b=barrio(datos),LAD='ladrilloFoto'
const celdaDe=(x,z)=>round(x/256)+'_'+round((z+115)/256),CP=celdaDe(porteria[0],porteria[1]),CC=celdaDe(cabina[0],cabina[1])
export const celdasSierrasMoral=[...new Set([...b.celdas,...[casas,garajes,canchas,adoquines].flatMap(o=>Object.keys(o)),CP,CC])]
export const {sustituye}=b
const todas=Object.values(canchas).flat()
export function arboladoOnce(id,d){
 if(d[0].sierrasMoral)return;d[0].sierrasMoral=true
 const fuera=talados[id];if(fuera)for(let i=d[3].length-1;i>=0;i--)if(fuera.some(([x,z])=>abs(x-d[3][i][0])<.06&&abs(z-d[3][i][1])<.06))d[3].splice(i,1)
 b.arboladoOnce(id,d)
 // El talud entre el andén de la Séptima y el barrio cae en una celda de piso de concreto: ahí el piso base es pasto.
 if(id==='1_-21'){const previo=d[0].sinAnden,anillo=talud.flat();d[0].sinAnden=(x,z)=>previo?.(x,z)||x>366&&[[0,0],[2,2],[-2,2],[2,-2],[-2,-2]].some(([a,e])=>dentro(anillo,x+a,z+e))}
 // Las canchas del mapa van corridas de su mesa: aquí se dibujan las propias, sin matas adentro.
 const cerca=(x,z,m)=>todas.some(([X,Z,t,w,l])=>abs((x-X)*cos(t)+(z-Z)*sin(t))<w/2+m&&abs((z-Z)*cos(t)-(x-X)*sin(t))<l/2+m)
 for(let i=d[2].length-1;i>=0;i--){const [t,r]=d[2][i];if(t===4&&cerca(r.reduce((s,p)=>s+p[0],0)/r.length,r.reduce((s,p)=>s+p[1],0)/r.length,3))d[2].splice(i,1)}
 for(let i=d[3].length-1;i>=0;i--)if(cerca(d[3][i][0],d[3][i][1],1.8))d[3].splice(i,1)
}
const en=(x,z,t,m=1)=>(s,o)=>[x+cos(t)*s-m*sin(t)*o,z+sin(t)*s+m*cos(t)*o]
// Caras en metros locales (s, alto, o), con la dirección hacia la que miran: el giro y el espejo no las voltean.
function pincel(l,altura,T,q,base){
 return (m,c,p,uv,[ns,ny,no])=>{
  const [ax,az]=q(0,0),[bx,bz]=q(ns,no),v=p.map(([s,y,o])=>{const [x,z]=q(s,o);return [x,base+y,z]})
  const [A,B,C]=v,u=[B[0]-A[0],B[1]-A[1],B[2]-A[2]],w=[C[0]-A[0],C[1]-A[1],C[2]-A[2]],N=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]]
  let r=v.map(([x,y,z])=>[x,y-altura(x,z),z]),U=uv;if(N[0]*(bx-ax)+N[1]*ny+N[2]*(bz-az)<0){r=r.reverse();U=[];for(let i=uv.length-2;i>=0;i-=2)U.push(uv[i],uv[i+1])}
  l.face(m,r,c,U)
 }
}
const PLANO=[0,0,0,1,1,1,1,0],LISO=k=>Array.from({length:k*2},(_,i)=>i%2?-2:0)
// Casa de ladrillo y teja: cuerpo largo con su cumbrera de la vista a la calle, cuerpo del salón a un lado y servicio al otro. Dos pisos sobre la
// calle; hacia la Séptima el muro baja hasta el suelo, con ventanal en cada piso que asoma.
const CUERPOS=[[0,15.75,-2.25,2.25,5.55,.62],[2.25,11.25,-6.75,-2.25,4.7,.62],[2.25,7.75,2.25,4.45,4.3,0]]
export function casa(l,n,[x,z,t,espejo],k,altura,T,mats){
 const q=en(x,z,t,espejo),base=altura(...q(15.9,0))+.12,cara=pincel(l,altura,T,q,base),c=s=>new T.Color(s),ladrillo=c(['#b4603f','#bb6845','#ad5a3b'][k%3]),teja=c(['#c9714a','#c1683f','#cf7b54'][k%3]),oscuro=c('#2b2523'),madera=c('#5a3626')
 const M=n===2?LAD:'urbano',PIEL=n===2&&mats.pielPopular?'pielPopular':n===2?LAD:'urbano',suelo=(s,o)=>altura(...q(s,o))-base
 // La piel de teja mide de a 128 columnas; las demás, tres metros por vuelta.
 const uvTeja=p=>{if(PIEL!=='pielPopular')return PIEL==='urbano'?LISO(p.length/2):p.map(v=>v/3);const [col,E]=pieles.teja;return p.map((v,i)=>i%2?v/E:col*128+64+v/E)}
 const muro=(p,N)=>{const f=p.flatMap(([s,y,o])=>[(N[0]?o:s)/3,y/3]);cara(M,ladrillo,p,n===2?f:LISO(p.length),N)}
 CUERPOS.forEach(([a,e,f,g,H,pend],i)=>{
  const F=min(suelo(a,f),suelo(e,f),suelo(a,g),suelo(e,g),0)-.5,m=(f+g)/2,C=H+pend*(g-f)/2,vuelo=.35,tapado=i?i===1?1:-1:0
  // Testeros con su hastial, y los dos costados; lo que queda pegado al cuerpo largo no se dibuja.
  for(const [s,d] of [[a,-1],[e,1]]){muro([[s,F,f],[s,H,f],[s,H,g],[s,F,g]],[d,0,0]);if(pend)muro([[s,H,f],[s,C,m],[s,H,g]],[d,0,0])}
  for(const [o,d] of [[f,-1],[g,1]])if(tapado!==d)muro([[a,F,o],[a,H,o],[e,H,o],[e,F,o]],[0,0,d])
  if(pend)for(const [o,d] of [[f,-1],[g,1]]){const O=o+d*vuelo,Y=H-pend*vuelo,w=hypot(O-m,C-Y);cara(PIEL,teja,[[a-vuelo,Y+.06,O],[a-vuelo,C+.06,m],[e+vuelo,C+.06,m],[e+vuelo,Y+.06,O]],uvTeja([0,0,0,w,e-a,w,e-a,0]),[0,1,0]);if(n===2)cara('solid',madera,[[a-vuelo,Y-.14,O],[a-vuelo,Y+.06,O],[e+vuelo,Y+.06,O],[e+vuelo,Y-.14,O]],PLANO,[0,0,d])}
  else{const O=g+vuelo;cara(PIEL,teja,[[a-.2,H-.1,O],[a-.2,H+.85,f],[e+.2,H+.85,f],[e+.2,H-.1,O]],uvTeja([0,0,0,2.7,e-a,2.7,e-a,0]),[0,1,0]);if(n===2)for(const [s,d] of [[a,-1],[e,1]])muro([[s,H,f],[s,H+.85,f],[s,H-.05,g]],[d,0,0])}
 })
 if(n<2)return
 let j=k*5;const hueco=(s,o,ancho,y,Y,N,vid=true)=>{
  // Ventana en un testero (N[0]) o en un costado (N[2]): marco oscuro y vidrio, a 2 y 4 cm del muro.
  const p=(d,A,l,h)=>N[0]?[[s+N[0]*d,l,o-A],[s+N[0]*d,h,o-A],[s+N[0]*d,h,o+A],[s+N[0]*d,l,o+A]]:[[s-A,l,o+N[2]*d],[s-A,h,o+N[2]*d],[s+A,h,o+N[2]*d],[s+A,l,o+N[2]*d]];j++
  cara('solid',vid?oscuro:madera,p(.02,ancho/2+.08,y-.08,Y+.08),PLANO,N);if(vid){cara('glass',c('#5d6f74'),p(.05,ancho/2,y,Y),[j+1,-1024,j+1,-1023,j,-1023,j,-1024],N);if(ancho>1.7)cara('solid',oscuro,p(.07,.035,y,Y),PLANO,N)}
 }
 const O=[-1,0,0],E=[1,0,0]
 // La vista: ventanal por piso en los dos cuerpos, también en los que asoman bajo la calle.
 for(const [s,o,w,H] of [[0,0,3,5.5],[2.25,-4.5,2.8,4.6]]){const F=suelo(s-.5,o);for(let y=-2.75*max(0,min(3,Math.floor((-F-.5)/2.75)));y<H-2;y+=2.75)hueco(s,o,w,y+(s?.75:.35),y+2.35,O)}
 hueco(0,0,1,5.75,6.4,O)
 // La calle: puerta de madera, ventana del segundo piso y ventana del salón.
 hueco(15.75,-1.05,1.05,.02,2.2,E,false);hueco(15.75,1,1.1,.95,2.1,E);hueco(15.75,0,2.2,3.5,4.9,E);hueco(11.25,-4.5,2.2,.9,2.2,E);hueco(11.25,-4.5,1.6,3.3,4.4,E)
 for(const s of [4.4,8.6]){hueco(s,-6.75,1.3,.85,2.1,[0,0,-1]);hueco(s,-6.75,1.3,3.1,4.2,[0,0,-1])}
 hueco(12,2.25,1.4,3.4,4.6,[0,0,1]);{const [X,Z]=q(6.2,.9);l.box(LAD,ladrillo,X,base+6.9-altura(X,Z),Z,.75,1.7,.6,t)}
}
// Garaje de placa gris al frente de cada casa, con portón hacia la calle.
export function garaje(l,n,[x,z,t,L],k,altura,T){
 const q=en(x,z,t),h=L/2,base=altura(...q(h,0))+.1,cara=pincel(l,altura,T,q,base),c=s=>new T.Color(s),lad=c(['#b4603f','#bb6845','#ad5a3b'][k%3]),M=n===2?LAD:'urbano',F=min(altura(...q(-h,-h)),altura(...q(-h,h)),altura(...q(h,h)),altura(...q(h,-h)))-base-.4,H=2.6
 for(const [s,o,N] of [[1,0,[1,0,0]],[-1,0,[-1,0,0]],[0,1,[0,0,1]],[0,-1,[0,0,-1]]])cara(M,lad,(s?[[s*h,F,-h],[s*h,H,-h],[s*h,H,h],[s*h,F,h]]:[[-h,F,o*h],[-h,H,o*h],[h,H,o*h],[h,F,o*h]]),n===2?[0,F/3,0,H/3,L/3,H/3,L/3,F/3]:LISO(4),N)
 cara(n===2?'concretoFoto':'urbano',c('#8f8b84'),[[-h,H,-h],[-h,H,h],[h,H,h],[h,H,-h]],n===2?[0,0,0,L/3,L/3,L/3,L/3,0]:LISO(4),[0,1,0])
 if(n===2)for(let i=0;i<4;i++)cara('solid',c(i%2?'#64402e':'#6b4633'),[[h+.03,.02+i*.55,-L*.4],[h+.03,.55+i*.55,-L*.4],[h+.03,.55+i*.55,L*.4],[h+.03,.02+i*.55,L*.4]],PLANO,[1,0,0])
}
// Los dos cuerpos de teja que cruzan la azotea de cada bloque en gradas.
function faldon(l,n,[i,x,z,t],id,altura,T,mats){
 const f=edificios[id][i],r=f[3];let mejor=0,piso=0
 // La misma cota de primer piso que usa barriosLadera: la calle si da a ella; si no, el suelo medio.
 for(let k=0;k<r.length;k+=2){const j=(k+2)%r.length,L=hypot(r[j]-r[k],r[j+1]-r[k+1]);if(f[4][k/2]>=10&&L>mejor){mejor=L;const u=(r[j]-r[k])/L,v=(r[j+1]-r[k+1])/L,h=[.04,.35,.65,.96].map(s=>altura(r[k]+u*L*s+v*.5,r[k+1]+v*L*s-u*.5));piso=(min(...h)+max(...h))/2+.15}}
 if(!mejor){for(let k=0;k<r.length;k+=2)piso+=altura(r[k],r[k+1])/(r.length/2);piso+=.1}
 const y=piso+f[2]*2.85,q=en(x,z,t),cara=pincel(l,altura,T,q,y),teja=new T.Color('#c86f49'),lad=new T.Color(f[1].c),P=n===2&&mats.pielPopular?'pielPopular':'urbano',[col,E]=pieles.teja,uv=(w,h)=>P==='urbano'?LISO(4):[0,0,0,h,w,h,w,0].map((v,i)=>i%2?v/E:col*128+64+v/E)
 for(const o of [-6.2,5.6]){const A=8.6,W=2.7,C=1.9
  for(const d of [-1,1])cara(P,teja,[[-A,.45,o+d*(W+.3)],[-A,C+.4,o],[A,C+.4,o],[A,.45,o+d*(W+.3)]],uv(2*A,3.4),[0,1,0])
  for(const d of [-1,1])cara(n===2?LAD:'urbano',lad,[[d*(A-.25),0,o-W],[d*(A-.25),C+.3,o],[d*(A-.25),0,o+W]],n===2?[0,0,.9,.7,1.8,0]:LISO(3),[d,0,0])}
}
// Cabina de vigilancia de piedra amarilla y vidrio, con placa blanca: `L` a lo largo de la vía, `W` a lo ancho.
function caseta(l,n,x,z,t,L,W,altura,T){
 const q=en(x,z,t),base=altura(x,z)+.15,cara=pincel(l,altura,T,q,base),c=s=>new T.Color(s),a=L/2,w=W/2,M=n===2?'concretoFoto':'urbano',U=n===2?[0,0,0,.5,1,.5,1,0]:LISO(4)
 for(const [s,o] of [[1,0],[-1,0],[0,1],[0,-1]]){const p=(y,Y,d=0)=>s?[[s*(a+d),y,-w-d],[s*(a+d),Y,-w-d],[s*(a+d),Y,w+d],[s*(a+d),y,w+d]]:[[-a-d,y,o*(w+d)],[-a-d,Y,o*(w+d)],[a+d,Y,o*(w+d)],[a+d,y,o*(w+d)]],N=[s,0,o];cara(M,c('#b49c72'),p(-1.6,n===2?1:2.6),U,N);if(n===2){cara('glass',c('#5d6f74'),p(1,2.6),[2,-1024,2,-1023,1,-1023,1,-1024],N)}cara(n?'solid':'urbano',c('#e6e4dd'),p(2.6,2.9,.45),n?PLANO:LISO(4),N)}
 for(const [y,N] of [[2.9,1],[2.6,-1]])if(N>0||n===2)cara(n?'solid':'urbano',c(N>0?'#eceae4':'#c9c6bd'),[[-a-.45,y,-w-.45],[-a-.45,y,w+.45],[a+.45,y,w+.45],[a+.45,y,-w-.45]],n?PLANO:LISO(4),[0,N,0])
}
// Portería: cubierta plana y oscura a través de la Calle 146, sobre pilares de piedra, y cabina al norte (aérea y Séptima, feb 2025).
const PILARES=porteria[4]+3,CAB=-porteria[4]-4.9
function cubierta(l,n,altura,T){
 const [x,z,t,L]=porteria,q=en(x,z,t),base=altura(x,z),cara=pincel(l,altura,T,q,base),c=s=>new T.Color(s),a=L/2,m=n?'solid':'urbano',u=n?PLANO:LISO(4),A=-PILARES-.7,B=PILARES+.7,Y=4.75
 for(const [s,o] of [[1,0],[-1,0]])cara(m,c('#3a3632'),[[s*a,Y,A],[s*a,Y+.42,A],[s*a,Y+.42,B],[s*a,Y,B]],u,[s,0,0])
 for(const [o,d] of [[A,-1],[B,1]])cara(m,c('#3a3632'),[[-a,Y,o],[-a,Y+.42,o],[a,Y+.42,o],[a,Y,o]],u,[0,0,d])
 cara(m,c('#4a4641'),[[-a,Y+.42,A],[-a,Y+.42,B],[a,Y+.42,B],[a,Y+.42,A]],u,[0,1,0]);if(n<2)return
 cara('solid',c('#7a5236'),[[-a,Y,A],[-a,Y,B],[a,Y,B],[a,Y,A]],u,[0,-1,0])
 for(let i=0;i<4;i++){const s=-a+.5+(L-1)*i/3;l.rod('solid',c('#5a3b27'),...[A,B].map(o=>{const [X,Z]=q(s,o);return [X,base+Y-.12-altura(X,Z),Z]}),.1,.1,4)}
 for(const s of [-a+.6,a-.6])for(const o of [-PILARES,PILARES]){const [X,Z]=q(s,o),y1=base+Y-altura(X,Z);l.box('concretoFoto',c('#b49c72'),X,(y1-.4)/2,Z,.6,y1+.4,.6,t)}
}
// Adoquín sobre la calzada, cinco centímetros arriba: el asfalto va en paños de hasta 5 m y en las curvas del terreno asoma cuatro.
function adoquin(l,n,[gris,w,p],T){
 const c=new T.Color(gris?'#8fb4c4':'#cf9f82'),filas=n===2?Math.ceil(w/.95):2,y=n===2?.235:.26,U=2.6
 const eje=[];for(let i=0;i<p.length;i+=2)eje.push([p[i],p[i+1]])
 // Costado de cada vértice, a bisel con el tramo siguiente.
 const lado=eje.map((q,i)=>{const a=eje[max(0,i-1)],b=eje[min(eje.length-1,i+1)],e=(A,B)=>{const L=hypot(B[0]-A[0],B[1]-A[1])||1;return [(B[0]-A[0])/L,(B[1]-A[1])/L]},[u,v]=e(a,b),[s,t]=e(i?a:q,i?q:b),k=1/max(.5,u*s+v*t);return [-v*k,u*k]})
 for(let i=1;i<eje.length;i++){const A=eje[i-1],B=eje[i],m=max(1,Math.ceil(hypot(B[0]-A[0],B[1]-A[1])/(n===2?1.75:3.5))),P=(k,q)=>{const t=k/m,o=-w+2*w*q/filas;return [A[0]+(B[0]-A[0])*t+(lado[i-1][0]*(1-t)+lado[i][0]*t)*o,y,A[1]+(B[1]-A[1])*t+(lado[i-1][1]*(1-t)+lado[i][1]*t)*o]}
  for(let k=0;k<m;k++)for(let q=0;q<filas;q++){const r=[P(k,q),P(k,q+1),P(k+1,q+1),P(k+1,q)];l.face('pavers',r,c,r.flatMap(([x,,z])=>[x/U,z/U]))}}
}
export function murosInstitucionales(id,rect){
 b.murosInstitucionales(id,rect)
 for(const [x,z,t,L] of garajes[id]??[])rect(x,z,L,L,t)
 if(id===CP){const [x,z,t,L]=porteria,q=en(x,z,t);for(const s of [-L/2+.6,L/2-.6])for(const o of [-PILARES,PILARES])rect(...q(s,o),.6,.6,t);rect(...q(0,CAB),4.2,2.8,t)}
 if(id===CC)rect(cabina[0],cabina[1],4,2.6,cabina[2])
}
export function* dibujar(l,t,n,d,altura,T,mats){
 yield* b.dibujar(l,t,n,d,altura,T,mats)
 const L=casas[t.id]??[];for(let i=0;i<L.length;i++){casa(l,n,L[i],i,altura,T,mats);if(i%5===4)yield}
 ;(garajes[t.id]??[]).forEach((g,i)=>garaje(l,n,g,i,altura,T))
 for(const f of faldones[t.id]??[])faldon(l,n,f,t.id,altura,T,mats)
 for(const c of canchas[t.id]??[])cancha(l,n,c,T)
 if(n)for(const a of adoquines[t.id]??[])adoquin(l,n,a,T)
 if(t.id===CP){cubierta(l,n,altura,T);const [x,z]=en(porteria[0],porteria[1],porteria[2])(0,CAB);caseta(l,n,x,z,porteria[2],4.2,2.8,altura,T)}
 if(t.id===CC)caseta(l,n,...cabina,4,2.6,altura,T)
}
