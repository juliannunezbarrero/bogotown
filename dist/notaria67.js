// Notaría 67, Calle 72. La huella y la colisión siguen siendo catastrales.
import {anchoLetras,trazar} from './letrasCalle.js'
const CELDA='-23_4',ID=2208691887,ALTO=13.2
export const sustituye=(id,celda)=>id===ID&&celda===CELDA
export function* dibujar(b,t,n,d,altura,T){
 if(t.id!==CELDA)return
 const predio=d[1].find(p=>p[0]===ID)
 if(!predio)return
 const r=predio[3],base=r.reduce((s,[x,z])=>s+altura(x,z),0)/r.length
 const punto=(x,y,z)=>[x,base+y-altura(x,z),z]
 for(let i=0;i<r.length;i++){
  const a=r[i],c=r[(i+1)%r.length],dx=c[0]-a[0],dz=c[1]-a[1],L=Math.hypot(dx,dz)
  if(L<.05)continue
  const nx=dz/L,nz=-dx/L,P=(u,y,s=0)=>punto(a[0]+dx*u/L+nx*s,y,a[1]+dz*u/L+nz*s)
  const cara=(u,v,y,h,color,s=.012)=>b.face('solid',[P(v,y,s),P(u,y,s),P(u,y+h,s),P(v,y+h,s)],color)
  const texto=(palabra,y,h,color)=>{
   h=Math.min(h,(L-.8)/anchoLetras(palabra,.12))
   const ini=(L-anchoLetras(palabra,.12)*h)/2
   for(const forma of trazar(palabra,h,{grueso:.12,sep:.12,pasos:5})){
    const pts=forma.map(([x,z])=>P(L-ini-x,y+z,.085)),[A,B,C]=pts
    const X=(B[1]-A[1])*(C[2]-A[2])-(B[2]-A[2])*(C[1]-A[1]),Z=(B[0]-A[0])*(C[1]-A[1])-(B[1]-A[1])*(C[0]-A[0])
    if(X*nx+Z*nz<0)pts.reverse()
    b.face('solid',pts,color)
   }
  }
  cara(0,L,0,ALTO,0x46515a,0)
  if(i===3){
   // Cuatro plantas acristaladas, rematadas por la franja azul gris oscura.
   cara(.18,L-.18,3.05,8.45,0x85908e,.015)
   cara(0,L,11.5,1.7,0x303d4a,.02)
   if(n){
    for(let piso=0;piso<4;piso++){
     const y=3.12+piso*2.08
     cara(.3,L-.3,y,1.96,piso%2?0x788786:0x899693,.025)
     if(n===2)b.face('glass',[P(L-.3,y,.03),P(.3,y,.03),P(.3,y+1.96,.03),P(L-.3,y+1.96,.03)],0x9ca9a5,[2,-1024,0,-1024,0,-1023,2,-1023])
     cara(.2,L-.2,y+1.96,.065,0x545c59,.045)
     cara(.2,L-.2,y+.95,.045,0x7d8580,.045)
    }
    for(const u of [.03,.34,.66,.97])cara(L*u-.035,L*u+.035,3.05,8.45,0x535b58,.05)
    // Planta baja de concreto, entrada oscura, vitrina y puerta lateral.
    cara(.12,L-.12,.05,2.72,0x999f9b,.025)
    cara(L*.09,L*.42,.1,2.48,0x252b2b,.035)
    cara(L*.45,L*.75,.42,2.15,0x3d4b49,.035)
    cara(L*.79,L*.94,.12,2.55,0xa2aaa4,.035)
    if(n===2){
     b.face('glass',[P(L*.73,.5,.045),P(L*.47,.5,.045),P(L*.47,2.47,.045),P(L*.73,2.47,.045)],0x8fa29c,[2,-1024,0,-1024,0,-1023,2,-1023])
     for(let y=.42;y<2.25;y+=.22)cara(L*.81,L*.92,y,.03,0x78827d,.05)
    }
    // Toldo rojo inclinado, con frente y faldón, sólo sobre el andén.
    b.face('solid',[P(0,3.15,.04),P(L,3.15,.04),P(L,2.83,.72),P(0,2.83,.72)],0x96353d)
    b.face('solid',[P(L,2.83,.72),P(0,2.83,.72),P(0,2.69,.72),P(L,2.69,.72)],0x772b32)
    cara(L*.12,L*.88,3.18,1.08,0xe4e6df,.07)
    if(n===2)texto('NOTARIA 67',3.45,.48,0x647d90)
   }
  }else if(i===4&&n){
   // Lateral oscuro con el regreso corto del toldo de la esquina.
   cara(0,Math.min(L,3),.1,2.7,0x252d2c,.02)
   const l=Math.min(L,3)
   b.face('solid',[P(0,3.15,.03),P(l,3.15,.03),P(l,2.83,.65),P(0,2.83,.65)],0x86333a)
  }
  yield
 }
 for(const tri of T.ShapeUtils.triangulateShape(r.map(([x,z])=>new T.Vector2(x,z)),[])){
  const p=tri.map(i=>r[i]),[a,c,e]=p
  if((c[0]-a[0])*(e[1]-a[1])-(c[1]-a[1])*(e[0]-a[0])>0)p.reverse()
  b.face('solid',p.map(([x,z])=>punto(x,ALTO,z)),0x394651)
 }
}
