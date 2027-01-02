// Tres frentes de la Calle 72 junto a la Serviteca. Se conservan las huellas catastrales.
import {anchoLetras,trazar} from './letrasCalle.js'
const CELDA='-23_4'
const edificios=[
 {id:2208691956,alto:10.4,color:0x713c30,frentes:[3],tipo:'serviteca'},
 {id:2208691955,alto:10.4,color:0xd48a35,frentes:[6],tipo:'restaurante'},
 {id:2208691954,alto:5.5,color:0x295b35,frentes:[2,3],tipo:'casa'}
]
export const sustituye=(id,celda)=>celda===CELDA&&edificios.some(e=>e.id===id)
export function* dibujar(b,t,n,d,altura,T){
 if(t.id!==CELDA)return
 for(const e of edificios){
  const predio=d[1].find(p=>p[0]===e.id)
  if(!predio)continue
  const r=predio[3],base=r.reduce((s,[x,z])=>s+altura(x,z),0)/r.length
  const punto=(x,y,z)=>[x,base+y-altura(x,z),z]
  for(let i=0;i<r.length;i++){
   const a=r[i],c=r[(i+1)%r.length],dx=c[0]-a[0],dz=c[1]-a[1],L=Math.hypot(dx,dz)
   if(L<.05)continue
   const nx=dz/L,nz=-dx/L,P=(u,y,s=0)=>punto(a[0]+dx*u/L+nx*s,y,a[1]+dz*u/L+nz*s)
   const cara=(u,v,y,h,color,s=.012)=>b.face('solid',[P(v,y,s),P(u,y,s),P(u,y+h,s),P(v,y+h,s)],color)
   const aviso=(texto,y,h,color)=>{
    h=Math.min(h,(L-.3)/anchoLetras(texto,.12))
    const ini=(L-anchoLetras(texto,.12)*h)/2
    for(const forma of trazar(texto,h,{grueso:.12,sep:.12,pasos:5})){
     const pts=forma.map(([x,z])=>P(L-ini-x,y+z,.055))
     const [A,B,C]=pts,Nx=(B[1]-A[1])*(C[2]-A[2])-(B[2]-A[2])*(C[1]-A[1]),Nz=(B[0]-A[0])*(C[1]-A[1])-(B[1]-A[1])*(C[0]-A[0])
     if(Nx*nx+Nz*nz<0)pts.reverse()
     b.face('solid',pts,color)
    }
   }
   if((e.tipo==='restaurante'||e.tipo==='serviteca')&&e.frentes.includes(i)&&n){
    // Abrir el local sin taparlo con el muro de la fachada.
    cara(0,L,2.8,e.alto-2.8,e.color,0)
    cara(0,.18,0,2.8,0xd8d9d0,0)
    cara(L-.18,L,0,2.8,0xd8d9d0,0)
   }else cara(0,L,0,e.alto,e.color,0)
   if(e.frentes.includes(i)&&n){
    if(e.tipo==='serviteca'){
     // Ladrillo, bandas oscuras, ventanales y local bajo una marquesina azul.
     for(const y of [3.25,5.55,8.1,10.1])cara(0,L,y,.14,0x283532)
     for(const [y,h] of [[3.4,2],[5.7,2.15],[8.25,1.65]]){
      cara(.3,L-.3,y,h,0x253b3c,.02)
      if(n===2){
       b.face('glass',[P(L-.3,y,.025),P(.3,y,.025),P(.3,y+h,.025),P(L-.3,y+h,.025)],0x819596,[2,-1024,0,-1024,0,-1023,2,-1023])
       for(let u=.9;u<L-.3;u+=1.2)cara(u,u+.055,y,h,0x8b9690,.03)
       if(y===3.4)for(let u=.45;u<L-.3;u+=.25)cara(u,u+.025,y,h,0xa7aaa2,.035)
      }
     }
     // El lote es oblicuo: seguir sus medianeras evita que el fondo o el
     // piso atraviesen la pared del predio vecino.
     const fondo=4.6,retroceder=(origen,vecino,u)=>{
      const vx=vecino[0]-origen[0],vz=vecino[1]-origen[1],dist=-(vx*nx+vz*nz)
      return u+(vx*dx/L+vz*dz/L)*Math.min(1,fondo/Math.max(.01,dist))
     }
     const iz=retroceder(a,r[(i+r.length-1)%r.length],0)+.03
     const de=retroceder(c,r[(i+2)%r.length],L)-.03
     cara(iz,de,.05,2.75,0x50514a,-fondo)
     b.face('solid',[P(iz,.05,-fondo),P(de,.05,-fondo),P(L-.05,.05,-.03),P(.05,.05,-.03)],0x77766d)
     b.face('solid',[P(.03,.05,0),P(iz,.05,-fondo),P(iz,2.8,-fondo),P(.03,2.8,0)],0x77756b)
     b.face('solid',[P(de,.05,-fondo),P(L-.03,.05,0),P(L-.03,2.8,0),P(de,2.8,-fondo)],0x77756b)
     cara(0,L,2.72,.32,0x12528a,.03)
     cara(.35,L-.35,2.2,.49,0x20271d,.04)
     if(n===2){
      aviso('SERVITECA',2.31,.25,0xc7c74e)
      // Carro de taller dentro del local, con frente, capó y parabrisas.
      const u=L*.52,frente=-.8,atras=-3.7
      cara(u-.88,u+.88,.24,.58,0x495f65,frente)
      cara(u-.8,u+.8,.32,.16,0x253438,frente+.01)
      cara(u-.75,u-.48,.62,.13,0xd9d7ba,frente+.02)
      cara(u+.48,u+.75,.62,.13,0xd9d7ba,frente+.02)
      b.face('solid',[P(u-.88,.82,atras),P(u+.88,.82,atras),P(u+.88,.82,frente),P(u-.88,.82,frente)],0x596f75)
      b.face('solid',[P(u-.72,.83,-2.35),P(u+.72,.83,-2.35),P(u+.62,1.36,-2.95),P(u-.62,1.36,-2.95)],0x263d43)
      b.face('solid',[P(u-.62,1.36,-3.55),P(u+.62,1.36,-3.55),P(u+.62,1.36,-2.95),P(u-.62,1.36,-2.95)],0x596f75)
      for(const x of [u-.87,u+.65])cara(x,x+.22,.1,.32,0x171c1c,-1.08)
     }
    }else if(e.tipo==='restaurante'){
     // Enlucido naranja, comedor abierto y baranda de la terraza.
     cara(0,L,3.15,.16,0xf1e6d1)
     cara(0,L,6.25,.13,0xf1e6d1)
     cara(0,L,9.3,.15,0xf1e6d1)
     for(const [u,v] of [[.08,.48],[.54,.93]])for(const [y,h] of [[3.4,2.5],[6.55,2.25]]){
      cara(L*u,L*v,y,h,0xd6d5c9,.02)
      cara(L*u+.1,L*v-.1,y+.1,h-.2,0x454b49,.03)
      if(n===2){
       cara((L*u+L*v)/2,(L*u+L*v)/2+.045,y+.1,h-.2,0xb7b9ad,.04)
       if(y>6)for(let j=0;j<9;j++)cara(L*u+.1,L*v-.1,y+.18+j*.19,.025,0x87877a,.04)
      }
     }
     // Interior remetido, iluminado y visible desde la calle.
     cara(.18,L-.18,.05,2.75,0xd8c2a2,-2.4)
     b.face('solid',[P(.18,.05,-2.4),P(L-.18,.05,-2.4),P(L-.18,.05,0),P(.18,.05,0)],0xa99b86)
     cara(.15,L-.15,2.84,.48,0xf2dfb8,.04)
     if(n===2){
      // Puerta blanca conservada y paño de vidrio a su izquierda.
      cara(L*.05,L*.29,.12,2.43,0xe0e2db,.04)
      b.face('glass',[P(L*.27,.9,.05),P(L*.07,.9,.05),P(L*.07,2.4,.05),P(L*.27,2.4,.05)],0x849594,[2,-1024,0,-1024,0,-1023,2,-1023])
      cara(L*.17,L*.17+.045,.9,1.5,0xd5dad4,.06)
      b.face('glass',[P(L*.96,.12,.045),P(L*.30,.12,.045),P(L*.30,2.43,.045),P(L*.96,2.43,.045)],0x96a9a7,[2,-1024,0,-1024,0,-1023,2,-1023])
      cara(L*.30,L*.30+.05,.12,2.43,0xd5dad4,.06)
      cara(L*.96-.05,L*.96,.12,2.43,0xd5dad4,.06)
      for(const u of [.52,.74])cara(L*u,L*u+.045,.12,2.43,0xd5dad4,.06)
      // Cristales del comedor superior y perfiles claros.
      for(const [u,v] of [[.08,.48],[.54,.93]]){
       b.face('glass',[P(L*v-.1,3.5,.04),P(L*u+.1,3.5,.04),P(L*u+.1,5.8,.04),P(L*v-.1,5.8,.04)],0x87999a,[2,-1024,0,-1024,0,-1023,2,-1023])
       for(let x=L*u+.9;x<L*v-.1;x+=1.05)cara(x,x+.045,3.5,2.3,0xc3c7bf,.05)
       cara(L*u+.1,L*v-.1,5.17,.045,0xc3c7bf,.05)
      }
      aviso('XILINMEN',2.94,.27,0xa83c30)
      cara(.1,L-.1,9.45,.08,0x6e7773,.03)
      for(let u=.25;u<L;u+=.36)cara(u,Math.min(u+.035,L),9.45,.8,0x78817b,.03)
      cara(.1,L-.1,10.2,.07,0x78817b,.03)
     }
    }else{
     // Casa verde: zócalo, ventanas blancas y alero de teja roja.
     cara(0,L,2.5,.22,0x9d4937,.025)
     cara(0,L,5.25,.2,0x575751,.02)
     for(const u of [.16,.6]){
      const v=Math.min(.94,u+.22)
      cara(L*u,L*v,3.15,1.65,0xe1e4d9,.02)
      cara(L*u+.08,L*v-.08,3.23,1.49,0x778b83,.03)
      if(n===2)cara(L*(u+v)/2,L*(u+v)/2+.045,3.23,1.49,0xe2e5dd,.04)
     }
     cara(L*.12,L*.4,.5,1.35,0xd8e3d7,.02)
     if(n===2)for(let u=L*.14;u<L*.4;u+=.22)cara(u,u+.025,.5,1.35,0x73877a,.03)
    }
   }
   yield
  }
  for(const tri of T.ShapeUtils.triangulateShape(r.map(([x,z])=>new T.Vector2(x,z)),[])){
   const p=tri.map(i=>r[i]),[a,c,f]=p
   if((c[0]-a[0])*(f[1]-a[1])-(c[1]-a[1])*(f[0]-a[0])>0)p.reverse()
   b.face('solid',p.map(([x,z])=>punto(x,e.alto,z)),e.tipo==='casa'?0x686a61:0x747773)
  }
 }
}
