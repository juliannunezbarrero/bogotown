// Edificio de esquina junto a Santa Cecilia. Conserva la huella catastral.
const CELDA='-23_4',ID=2208691958,ALTO=9.1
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
  const frente=i===5||i===6||i===7||i===8
  cara(0,L,0,ALTO,0xe1e3de,0)
  if(frente){
   // La huella de varios segmentos conserva la esquina curva del edificio.
   cara(0,L,0,2.5,0x262b2a,.012)
   cara(0,L,2.5,.78,0xc7473d,.018)
   cara(0,L,3.28,2.35,0x245681,.015)
   cara(0,L,5.63,.55,0xdde0db,.018)
   cara(0,L,6.18,2.15,0xa5b9bb,.015)
   cara(0,L,8.33,.77,0xe1e3de,.018)
   if(n){
    // En el segundo piso se ven cristales azules; arriba son más claros.
    if(n===2){
     const vidrio=(y,h,color)=>b.face('glass',[P(L,y,.025),P(0,y,.025),P(0,y+h,.025),P(L,y+h,.025)],color,[2,-1024,0,-1024,0,-1023,2,-1023])
     vidrio(3.3,2.3,0x406f96)
     vidrio(6.2,2.1,0xb4c6c5)
     for(let u=.12;u<L;u+=1.25){
      cara(u,Math.min(L,u+.055),3.3,2.3,0xc4ceca,.035)
      cara(u,Math.min(L,u+.055),6.2,2.1,0xc4ceca,.035)
     }
     cara(0,L,5.56,.07,0xaeb8b4,.035)
     cara(0,L,8.23,.07,0xaeb8b4,.035)
    }
    // Vitrinas y columnas del local inferior; una persiana clara.
    cara(.12,L-.12,.12,2.25,0x202627,.02)
    for(let u=.1;u<L;u+=2.1)cara(u,Math.min(L,u+.14),.08,2.4,0xd6d9d4,.04)
    if(i===6&&L>3)cara(.35,1.65,.12,2.08,0xc4c9c5,.045)
    if(i===6&&L>4){
     // Toldo oscuro inclinado sobre el local, con borde visible desde abajo.
     const u=2,v=L-.2
     b.face('solid',[P(u,2.65,.04),P(v,2.65,.04),P(v,2.25,.7),P(u,2.25,.7)],0x292c2c)
     b.face('solid',[P(v,2.19,.7),P(u,2.19,.7),P(u,2.25,.7),P(v,2.25,.7)],0x1c2020)
    }
    if(n===2&&i===6&&L>4){
     cara(2,L-.2,.35,.12,0xd06b37,.05)
     cara(2,L-.2,.58,.12,0xd06b37,.05)
    }
   }
  }
  yield
 }
 for(const tri of T.ShapeUtils.triangulateShape(r.map(([x,z])=>new T.Vector2(x,z)),[])){
  const p=tri.map(i=>r[i]),[a,c,e]=p
  if((c[0]-a[0])*(e[1]-a[1])-(c[1]-a[1])*(e[0]-a[0])>0)p.reverse()
  b.face('solid',p.map(([x,z])=>punto(x,ALTO,z)),0xa9afaa)
 }
}
