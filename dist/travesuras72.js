// Jardín infantil de la Transversal 83 Bis, junto al número 72-35.
// Se conserva la huella catastral y no se colocan personajes en la vía.
import {anchoLetras,trazar} from './letrasCalle.js'
const CELDA='-24_4',ID=2208204434,ALTO=10.1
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
  cara(0,L,0,ALTO,i===2?0xe8c54d:0xd3b76d,0)
  if(i===2){
   // El castillo amarillo tiene tres torres azules sobre la cubierta.
   cara(0,L,9.38,.72,0x3f4386,.02)
   for(const u of [L*.11,L*.5,L*.89]){
    const w=Math.min(.76,L*.11)
    cara(u-w/2,u+w/2,4.7,5.5,0xe9c74e,.065)
    b.face('solid',[P(u+w/2,10.15,.07),P(u-w/2,10.15,.07),P(u,11.32,.07)],0x425ca4)
    if(n){
     cara(u-w*.27,u+w*.27,8.05,1.2,0x43517b,.075)
     if(n===2)cara(u-.025,u+.025,8.05,1.2,0xd4b961,.08)
    }
   }
   if(n){
    cara(.08,L-.08,.05,2.48,0x41307e,.02)
    cara(.12,L*.43,.1,2.25,0x674f99,.03)
    cara(L*.55,L-.12,.1,2.25,0xd3b952,.03)
    cara(.1,L-.1,2.52,1.12,0xf0d357,.02)
    for(const [y,h] of [[3.8,2.03],[6.6,2.05]]){
     cara(.12,L-.12,y,h,0x514180,.02)
     cara(.26,L-.26,y+.13,h-.26,0x718698,.03)
     if(n===2){
      b.face('glass',[P(L-.26,y+.13,.04),P(.26,y+.13,.04),P(.26,y+h-.13,.04),P(L-.26,y+h-.13,.04)],0x879ba8,[2,-1024,0,-1024,0,-1023,2,-1023])
      for(let u=L*.22;u<L-.25;u+=L*.19)cara(u,u+.045,y+.13,h-.26,0x514180,.05)
     }
    }
    if(n===2){
     for(let u=.2;u<L-.1;u+=.23)cara(u,u+.035,.12,2.1,0xdfd05d,.04)
     for(let u=.3;u<L-.2;u+=.55)cara(u,u+.23,9.95,.32,0x455095,.04)
     const texto='TRAVESURAS KIDS',h=Math.min(.28,(L-.4)/anchoLetras(texto,.12)),ini=(L-anchoLetras(texto,.12)*h)/2
     for(const forma of trazar(texto,h,{grueso:.12,sep:.12,pasos:5})){
      const pts=forma.map(([x,y])=>P(L-ini-x,2.95+y,.05)),[A,B,C]=pts
      const X=(B[1]-A[1])*(C[2]-A[2])-(B[2]-A[2])*(C[1]-A[1]),Z=(B[0]-A[0])*(C[1]-A[1])-(B[1]-A[1])*(C[0]-A[0])
      if(X*nx+Z*nz<0)pts.reverse()
      b.face('solid',pts,0x534181)
     }
    }
   }
  }
  yield
 }
 for(const tri of T.ShapeUtils.triangulateShape(r.map(([x,z])=>new T.Vector2(x,z)),[])){
  const p=tri.map(i=>r[i]),[a,c,e]=p
  if((c[0]-a[0])*(e[1]-a[1])-(c[1]-a[1])*(e[0]-a[0])>0)p.reverse()
  b.face('solid',p.map(([x,z])=>punto(x,ALTO,z)),0x777b88)
 }
}
