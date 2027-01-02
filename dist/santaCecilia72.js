// Santa Cecilia en la Calle 72. Se conserva la huella y colisión catastral.
import {anchoLetras,trazar} from './letrasCalle.js'
const CELDA='-23_4',ID=2208691957,ALTO=6.25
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
  const circulo=(u,y,radio)=>{
   // Ventana redonda con aro claro y radios, dibujada en el mismo plano.
   const pasos=12,interior=radio-.055
   for(let k=0;k<pasos;k++){
    const a=2*Math.PI*k/pasos,c=2*Math.PI*(k+1)/pasos
    const q=(r,t,s)=>P(u+r*Math.cos(t),y+r*Math.sin(t),s)
    b.face('solid',[P(u,y,.055),q(interior,c,.055),q(interior,a,.055)],0x263d46)
    b.face('solid',[q(radio,c,.06),q(radio,a,.06),q(interior,a,.06),q(interior,c,.06)],0xdce7e4)
    const ancho=.014,dx=Math.cos(a)*interior,dz=Math.sin(a)*interior,px=-Math.sin(a)*ancho,pz=Math.cos(a)*ancho
    b.face('solid',[P(u+px,y+pz,.065),P(u+dx+px,y+dz+pz,.065),P(u+dx-px,y+dz-pz,.065),P(u-px,y-pz,.065)],0xdce7e4)
   }
  }
  const frente=i===2||i===3
  cara(0,L,0,ALTO,frente?0xe3eceb:0xc9d6d7,0)
  if(frente){
   // Azul de la planta baja, zócalo oscuro y aviso corrido en cubierta.
   cara(0,L,0,2.75,0x1580bc,.01)
   cara(0,L,.12,.35,0x151d20,.02)
   cara(0,L,2.72,.17,0x1475aa,.02)
   cara(0,L,5.54,.71,0x54b3d2,.02)
   if(n){
    // Dos vanos separados por muro blanco: antepechos y bordes azules,
    // con cristales oscuros divididos por perfiles delgados de aluminio.
    const vanos=i===2?[[.3,L*.46],[L*.53,L-.3]]:[[.25,L*.33],[L*.59,L-.25]]
    for(const [u,v] of vanos){
     if(v-u<.5)continue
     cara(u,v,3.13,2.16,0x197fb8,.018)
     const iz=u+.15,de=v-.15
     cara(iz,de,3.72,1.4,0x293d43,.025)
     if(n===2){
      b.face('glass',[P(de,3.72,.03),P(iz,3.72,.03),P(iz,5.12,.03),P(de,5.12,.03)],0x829ba0,[2,-1024,0,-1024,0,-1023,2,-1023])
      for(let x=iz+.9;x<de-.1;x+=1.1)cara(x,x+.045,3.72,1.4,0xc6d2cf,.04)
      cara(iz,de,4.72,.045,0xc6d2cf,.04)
      // Molduras horizontales bajo la ventana, visibles en la fotografía.
      cara(u,v,3.25,.045,0xbcd4d5,.035)
      cara(u,v,3.36,.045,0xbcd4d5,.035)
     }
    }
    if(n===2){
     // Barras verticales escalonadas junto a la entrada.
     const borde=i===2?L-.95:L-.9
     for(let k=0;k<3;k++){
      const u=borde-k*.25
      cara(u,u+.12,3.2,1.05+k*.27,0x1682bd,.05)
     }
    }
    if(i===3){
     // Acceso central en piedra clara con puerta blanca y marquesina azul.
     const u=L*.36,v=Math.min(L-.1,u+2.05)
     cara(u,v,.47,5.05,0xc9c4ae,.03)
     cara(u+.42,v-.3,.47,2.05,0xe7ece9,.045)
     cara(u+.42,v-.3,1.65,.05,0xa9b6b5,.055)
     cara(u+.42,v-.3,2.52,.16,0x11579d,.07)
     cara(u+.1,v-.1,3.18,1.44,0x40a9ca,.045)
     if(n===2)for(let x=u+.5;x<v-.3;x+=.22)cara(x,x+.035,1.7,.72,0xa4b0ae,.06)
    }
    if(n===2){
     // Ventanas protegidas por rejas sencillas y un portón oscuro.
     const ventanas=i===2?[[.35,2.6],[3.0,5.0],[5.45,L-.25]]:[[.25,L*.3],[L*.65,L-.2]]
     for(const [u,v] of ventanas){
      if(v-u<.3)continue
      cara(u,v,.75,1.45,0x283f46,.03)
      for(let x=u;x<v;x+=.31)cara(x,Math.min(x+.035,v),.75,1.45,0xd6e1df,.04)
      cara(u,v,1.28,.045,0xd6e1df,.04)
     }
     if(i===2){cara(.1,Math.min(2.25,L),.35,2.12,0x1b2326,.045)}
     circulo(i===2?L*.67:L*.79,2.18,.29)
     const texto='SANTA CECILIA',h=Math.min(.4,(L-.3)/anchoLetras(texto,.12)),ancho=anchoLetras(texto,.12)*h,ini=(L-ancho)/2
     for(const forma of trazar(texto,h,{grueso:.12,sep:.12,pasos:6})){
      const pts=forma.map(([x,y])=>P(L-ini-x,5.68+y,.035))
      const [A,B,C]=pts,Nx=(B[1]-A[1])*(C[2]-A[2])-(B[2]-A[2])*(C[1]-A[1]),Nz=(B[0]-A[0])*(C[1]-A[1])-(B[1]-A[1])*(C[0]-A[0])
      if(Nx*nx+Nz*nz<0)pts.reverse()
      b.face('solid',pts,0xe3f0ed)
     }
    }
   }
  }
  yield
 }
 for(const tri of T.ShapeUtils.triangulateShape(r.map(([x,z])=>new T.Vector2(x,z)),[])){
  const p=tri.map(i=>r[i]),[a,c,e]=p
  if((c[0]-a[0])*(e[1]-a[1])-(c[1]-a[1])*(e[0]-a[0])>0)p.reverse()
  b.face('solid',p.map(([x,z])=>punto(x,ALTO,z)),0x6d7776)
 }
}
