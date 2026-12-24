// Las dos Floristerías del Virrey, entre la ciclorruta y la Calle 87. Muro de ladrillo por
// fuera, cinta de vidrio y cubierta de alas caídas al centro; los puestos se miran entre sí
// bajo el toldo verde. Calle en enero de 2026 y ortofoto de 2025.
import {materasFloristeria,locales,enLocal,mesaFlorista,floristas} from './plazasVirrey.js'
export const reemplazosSur=new Set([1427858084,239001915])
const flores=[0xd84a8c,0xf0c53a,0xf4efe2,0xe8792c,0xc62f3c,0x8e56b8,0xf09fb8,0xe9e25e,0xb7265f]
const baldes=[0x24282a,0x23272b,0xe5b92f,0xdadcd4,0x2f4f8f]
function sorteo(semilla){
 let s=semilla>>>0
 return ()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296)
}
function* local(b,n,[x,z,u,v,U,V,L,W]){
 const ang=Math.atan2(v,u),rnd=sorteo(Math.round(x*977+z*31))
 const p=(s,y,d)=>[x+s*u+d*U,y,z+s*v+d*V]
 const caja=(c,s,y,d,w,h,l,m='solid')=>{const [a,,e]=p(s,0,d);b.box(m,c,a,y,e,w,h,l,ang)}
 // Orientar cada cara hacia afuera sin depender de la mano del local.
 const cara=(q,N,c,m='solid',uv)=>{
  const [A,B,C]=q,a=B.map((t,i)=>t-A[i]),e=C.map((t,i)=>t-A[i])
  const giro=(a[1]*e[2]-a[2]*e[1])*N[0]+(a[2]*e[0]-a[0]*e[2])*N[1]+(a[0]*e[1]-a[1]*e[0])*N[2]
  b.face(m,giro<0?[q[0],q[3],q[2],q[1]]:q,c,uv&&giro<0?[uv[0],uv[1],uv[6],uv[7],uv[4],uv[5],uv[2],uv[3]]:uv)
 }
 const muro=(s0,d0,s1,d1,N,H=2.2)=>{
  const l=Math.hypot(s1-s0,d1-d0)
  cara([p(s0,-.1,d0),p(s1,-.1,d1),p(s1,H,d1),p(s0,H,d0)],N,0xd08a70,'brick',[0,0,l/2,0,l/2,1.25,0,1.25])
 }
 const fuera=[-U,0,-V],dentro=[U,0,V],este=[u,0,v],oeste=[-u,0,-v],hondo=1.15,testero=1.5
 // Zócalo, muros ciegos y testeros que voltean hacia los puestos.
 caja(0x8a5546,L/2,.1,W/2,L+.16,.3,W+.16)
 muro(0,0,L,0,fuera);muro(L,0,L,W,este);muro(0,0,0,W,oeste)
 muro(0,W,testero,W,dentro);muro(L-testero,W,L,W,dentro)
 for(const s of [testero,L-testero])muro(s,W-hondo,s,W,s<L/2?este:oeste)
 cara([p(testero,.2,W-hondo),p(L-testero,.2,W-hondo),p(L-testero,2.4,W-hondo),p(testero,2.4,W-hondo)],dentro,0x3a332c)
 // Vitrina de la esquina, en el testero que da a la 15.
 caja(0xc9c6bb,L+.03,.86,W/2,.2,.08,1.7)
 caja(0x3f5557,L+.02,1.45,W/2,.05,1.1,1.5,'glass')
 yield
 // Cinta de vidrio corrida y vigueta de remate.
 for(const [s0,d0,s1,d1,N] of [[0,0,L,0,fuera],[L,0,L,W,este],[0,0,0,W,oeste],[0,W,L,W,dentro]])
  cara([p(s0,2.2,d0),p(s1,2.2,d1),p(s1,3.32,d1),p(s0,3.32,d0)],N,0x50686b,'glass')
 for(const d of [0,W]){
  caja(0x8d5340,L/2,2.24,d,L+.06,.1,.14)
  if(n)for(let s=0,m=Math.round(L/1.7);s<=m;s++)caja(0x3a4140,L*s/m,2.78,d,.07,1.08,.1)
 }
 // Cubierta oscura en dos alas que bajan al centro.
 for(const [d,D] of [[-.75,W/2],[W+.75,W/2]]){
  const A=p(-.8,3.62,d),B=p(L+.8,3.62,d),C=p(L+.8,3.3,D),E=p(-.8,3.3,D),baja=q=>[q[0],q[1]-.17,q[2]]
  cara([A,B,C,E],[0,1,0],0x3c4042);cara([A,B,C,E].map(baja),[0,-1,0],0x5a5f5e)
  cara([A,B,baja(B),baja(A)],d<0?fuera:dentro,0x26292b)
  cara([B,C,baja(C),baja(B)],este,0x26292b);cara([A,E,baja(E),baja(A)],oeste,0x26292b)
 }
 yield
 // Seis puestos con columna de ladrillo entre uno y otro. Uno está cerrado.
 const puestos=6,w=(L-2*testero)/puestos,cerrado=x>61?3:1
 for(let i=0;i<puestos;i++){
  const s0=testero+i*w,centro=s0+w/2
  if(i)caja(0x9d5f4b,s0,1.2,W-.12,.26,2.2,.26)
  // Toldo verde inclinado, con su faldón.
  const A=p(s0+.03,2.42,W+.02),B=p(s0+w-.03,2.42,W+.02),C=p(s0+w-.03,2.06,W+1.3),E=p(s0+.03,2.06,W+1.3)
  const N=[U*.3,1,V*.3]
  cara([A,B,C,E],N,i%2?0x1c5e4a:0x1f6650);cara([A,B,C,E],N.map(t=>-t),0x174a3b)
  const c=p(s0+w-.03,1.9,W+1.31),e=p(s0+.03,1.9,W+1.31)
  cara([E,C,c,e],dentro,0x1a5644);cara([E,C,c,e],fuera,0x174a3b)
  if(n===2)for(const s of [s0+.1,s0+w-.1])b.rod('steel',0x4c5553,p(s,1.5,W),p(s,2.07,W+1.26),.016,.016,4)
  if(i===cerrado){
   caja(0x35524a,centro,1.18,W-.3,w-.3,2.1,.08)
   if(n===2)for(let k=0;k<9;k++)caja(0x2b443d,centro,.3+k*.22,W-.255,w-.32,.025,.02)
   continue
  }
  // Gradería de baldes con flor cortada.
  for(let f=0;f<3;f++){
   const y=.22+f*.33,d=W-.2-f*.34
   if(f)caja(0x6b5a47,centro,y-.06,d,w-.34,.09,.34)
   if(n<2){
    if(n)for(let k=0;k<4;k++)caja(flores[(i*5+f*3+k)%9],s0+.3+(k+.5)*(w-.6)/4,y+.46,d,(w-.6)/4-.04,.3,.3)
    continue
   }
   for(let k=0;k<7;k++){
    const s=s0+.31+(k+.5)*(w-.62)/7,balde=baldes[Math.floor(rnd()*5)],tono=flores[Math.floor(rnd()*9)],alto=.24+.14*rnd()
    b.rod('solid',balde,p(s,y,d),p(s,y+.27,d),.095,.13,6)
    b.rod('solid',[0x48683a,0x3c5a33,0x5b7a44][k%3],p(s,y+.27,d),p(s,y+.27+alto,d),.08,.17,5)
    // Corolas abiertas en varias direcciones, a distinta altura.
    for(let q=0;q<6;q++){
     const t=q*2.4+rnd(),g=q?.12+.05*rnd():0,h=y+.3+alto+.07*rnd(),a=s+g*Math.cos(t),e=d+g*Math.sin(t),r=.06+.03*rnd()
     cara([p(a-r,h,e-r),p(a+r,h-.02,e-r),p(a+r,h-.05,e+r),p(a-r,h-.03,e+r)],[0,1,0],q%4===3?flores[Math.floor(rnd()*9)]:tono)
     if(q<4)cara([p(a-r,h-.09,e+r),p(a+r,h-.09,e+r),p(a+r,h,e+r*.4),p(a-r,h,e+r*.4)],dentro,tono)
    }
   }
   if(f%2)yield
  }
  yield
 }
}
// Mesa de madera donde se arman los ramos, con papel, tallos y flor suelta.
function mesa(b,n){
 const [i,s,d]=mesaFlorista,[,,u,v,U,V]=locales[i],a=Math.atan2(v,u)
 const caja=(c,k,y,o,w,h,l)=>{const [x,z]=enLocal(i,s+k,d+o);b.box('solid',c,x,y,z,w,h,l,a)}
 caja(0x7a5a3b,0,1.0,0,1.1,.05,.5)
 for(const k of [-.48,.48])for(const o of [-.18,.18])caja(0x5f452d,k,.61,o,.06,.74,.06)
 if(n<2)return
 caja(0xd9cfb4,.3,1.03,.02,.34,.012,.3);caja(0x24282a,-.42,1.06,.1,.1,.07,.1)
 for(let k=0;k<7;k++){
  const p=(q,h,o)=>{const [x,z]=enLocal(i,s+q,d+o);return [x,h,z]},o=-.14+k*.045
  b.rod('solid',0x4b7038,p(-.3,1.04,o),p(.02,1.05,o*.6),.006,.006,3)
  b.rod('solid',flores[k*2%9],p(.02,1.05,o*.6),p(.08,1.06,o*.5),.012,.035,5)
 }
}
export function* surVirrey(b,t,n){
 for(const l of locales)yield* local(b,n,l)
 if(n)mesa(b,n)
 if(n)for(const [x,z] of materasFloristeria){
  b.rod('solid',0x8a5a46,[x,.2,z],[x,.62,z],.24,.33,8)
  b.rod('solid',0x3f5f35,[x,.6,z],[x,1.15,z],.3,.4,7)
  b.rod('solid',0x4d7040,[x,1.15,z],[x,1.55,z],.4,.12,7)
 }
}
export function murosSurVirrey(rect){
 for(const [x,z] of materasFloristeria)rect(x,z,.62,.62)
 const [i,s,d]=mesaFlorista
 rect(...enLocal(i,s,d),1.1,.5,Math.atan2(locales[i][3],locales[i][2]))
 // Cada figura ocupa su sitio también para los peatones que caminan.
 for(const q of floristas)rect(q.x,q.z,.5,.4,-q.a)
}
