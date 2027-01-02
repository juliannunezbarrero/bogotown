// Claudia Altos Estilos, junto a Socoda en la Calle 72. El predio catastral
// conserva su huella física; este módulo sustituye su dibujo genérico.
import {anchoLetras,trazar} from './letrasCalle.js'
const CELDA='-24_4',ID=2208204417,ALTO=4.75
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
  cara(0,L,0,ALTO,0xe0eef2,0)
  if(n){
   // Filo de cubierta de teja; los laterales también se ven desde la calle.
   cara(0,L,ALTO-.15,.15,0x9c4c3d,.015)
   if(i===3||i===4){
    // Local de planta baja, en vidrio oscuro entre columnas negras.
    cara(.06,L-.06,.07,2.37,0x202526,.018)
    if(n===2&&L>.5){
     const v=Math.max(.13,L-.13)
     b.face('glass',[P(v,.15,.03),P(.13,.15,.03),P(.13,2.34,.03),P(v,2.34,.03)],0x718689,[2,-1024,0,-1024,0,-1023,2,-1023])
     for(let u=.12;u<L;u+=1.15)cara(u,Math.min(L,u+.09),.07,2.36,0x171b1b,.045)
    }
    if(i===3){
     const u=Math.max(.08,(L-2.3)/2),v=Math.min(L-.08,u+2.3)
     cara(u,v,3.62,.55,0x1e2528,.025)
     if(n===2){
      const texto='CLAUDIA',h=.25,ancho=anchoLetras(texto,.12)*h,ini=(L-ancho)/2
      for(const forma of trazar(texto,h,{grueso:.12,sep:.12,pasos:6})){
       const pts=forma.map(([x,y])=>P(L-ini-x,3.77+y,.04))
       const [A,B,C]=pts,Nx=(B[1]-A[1])*(C[2]-A[2])-(B[2]-A[2])*(C[1]-A[1]),Nz=(B[0]-A[0])*(C[1]-A[1])-(B[1]-A[1])*(C[0]-A[0])
       if(Nx*nx+Nz*nz<0)pts.reverse()
       b.face('solid',pts,0xe4e7e5)
      }
     }
    }
   }
   if(n===2&&(i===5||i===0)){
    // Ventanas altas rematadas en arco sobre el muro blanco.
    const centro=i===5?L*.48:L*.82,ancho=i===5?1.1:1.2,y=.75,h=1.15,radio=ancho/2
    cara(centro-radio,centro+radio,y,h,0x252b2b,.023)
    for(let k=0;k<8;k++){
     const t0=Math.PI*k/8,t1=Math.PI*(k+1)/8
     b.face('solid',[P(centro,y+h,.023),P(centro+radio*Math.cos(t1),y+h+radio*Math.sin(t1),.023),P(centro+radio*Math.cos(t0),y+h+radio*Math.sin(t0),.023)],0x252b2b)
    }
    cara(centro-.025,centro+.025,y,h+.42,0x8a8f8b,.03)
   }
  }
  yield
 }
 for(const tri of T.ShapeUtils.triangulateShape(r.map(([x,z])=>new T.Vector2(x,z)),[])){
  const p=tri.map(i=>r[i]),[a,c,e]=p
  if((c[0]-a[0])*(e[1]-a[1])-(c[1]-a[1])*(e[0]-a[0])>0)p.reverse()
  b.face('solid',p.map(([x,z])=>punto(x,ALTO,z)),0x9c5a4b)
 }
}
