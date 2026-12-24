// Franja de retiro, ya recortada con accesos, antepechos, senderos y vados.
// Coordenadas en centímetros relativas al centro de la celda. Las dos capas
// de color usan las texturas que ya tiene la calle, incluido el atlas vegetal.
const hojas=[.504,.504,.996,.504,.996,.996,.504,.996]
const clara=[.004,.504,.496,.504,.496,.996,.004,.996]
const tallo=[.63,.006,.745,.006,.745,.037,.63,.037]
const mata=[.506,.006,.622,.006,.622,.037,.506,.037]
const luz=[[0,.98,-.18],[0,1,0],[0,1,0],[0,.98,.18]]
const calizas=[0xc7beb0,0xb8b1a3,0xbbb8af,0xbfb8a9]
const prefabricados=[0xbac7d7,0xadbaca,0xb2bfce,0xa8b5c6]
const follaje=[0xc5cb8e,0xaabc76,0x8ea77c,0x8eb585]
export function* jardines(b,d,i,j){
 const franjas=d[8]
 if(!franjas?.length)return
 const x0=i*256,z0=j*256-115
 let cuenta=0
 for(const [a,c,dx,dz,w,tipo] of franjas){
  const X=x0+a*.01,Z=z0+c*.01,L=Math.hypot(dx,dz)*.01,W=w*.1
  if(L<1.2||W<.6)continue
  const ux=dx*.01/L,uz=dz*.01/L
  const P=(s,r,h)=>[X+ux*s-uz*r,h,Z+uz*s+ux*r]
  const sem=(Math.imul(a,314159)^Math.imul(c,271831)^dx^dz)>>>0
  const jardin=tipo===2,verde=tipo===1||jardin
  const alto=verde?(jardin?.339:.266):.279
  const color=verde?[0xbec991,0xb9c68d,0xaebe85,0xb7c395][sem&3]:(tipo===3?prefabricados:calizas)[sem&3]
  const suelo=verde?'grass':'paving'
  function placa(m,col,s,e,g,f,h,rep){
   b.face(m,[P(s,f,h),P(e,f,h),P(e,g,h),P(s,g,h)],col,[s/rep,f/rep,e/rep,f/rep,e/rep,g/rep,s/rep,g/rep])
  }
  // Limitar cada placa de la ladera a dos metros para seguir la pendiente.
  const paso=i>=3?1.95:3.4,n=Math.ceil(L/paso),filas=Math.ceil(W/paso)
  const perfil=jardin?.37:.292,ancho=jardin?.112:.082
  for(let k=0;k<n;k++){
   const s=L*k/n,e=L*(k+1)/n
   for(let r=0;r<filas;r++){
    const A=ancho+(W-ancho)*r/filas,B=ancho+(W-ancho)*(r+1)/filas
    placa(suelo,color,s,e,A,B,alto,verde?4.7:tipo===3?1.86:2.9)
    if(verde&&b.chunks?.grass){
     const g=b.chunks.grass,i=g.pos.length/3-4
     const macizos=g.macizos??=[]
     macizos.push(i,i+1,i+2,i,i+2,i+3)
    }
   }
   // Un remate angosto y una cara ligeramente más oscura al canto.
   placa('paving',calizas[(sem>>3)&3],s,e,0,ancho,perfil,1.75)
   // Junta de diez centímetros con la acera. La fachada del bordillo
   // arranca a la cota de la losa, también en la pendiente oriental.
   b.face('solid',[P(s,0,.285),P(e,0,.285),P(e,-.117,.285),P(s,-.117,.285)],0x655e53)
   b.face('solid',[P(s,0,.06),P(s,0,perfil),P(e,0,perfil),P(e,0,.06)],0x827a6a)
   b.face('solid',[P(e,W,.015),P(e,W,alto),P(s,W,alto),P(s,W,.015)],0x6c6858)
   if(jardin)b.face('solid',[P(e,ancho,alto),P(e,ancho,perfil),P(s,ancho,perfil),P(s,ancho,alto)],0x8d856f)
  }
  for(const s of [0,L]){
   const A=[P(s,W,.015),P(s,W,alto),P(s,0,alto),P(s,0,.015)]
   b.face('solid',s?A.reverse():A,verde?0x716b51:0x918574)
  }
  if(verde){
   // Alternar setos compactos, islas, matas bajas y plantaciones
   // escalonadas. La semilla es del tramo, nunca de la cámara.
   const modo=jardin?(sem>>>8)%4:4
   const q=jardin?Math.min(14,Math.ceil(L/[.88,1.26,1.01,1.44][modo])):1
   for(let k=0;k<q;k++){
    const seed=(Math.imul(sem^(k+1),0x9e3779b9)>>>0)
    const azar=((seed>>>11)&255)/255,cerca=modo===0||modo===2&&k%3
    const hierba=!jardin||modo===1&&k%3!==1||modo===2&&!cerca
    const tex=hierba?(seed&1?tallo:mata):(sem&16?clara:hojas)
    const t=modo===0?.5:.36+.28*((seed>>>5)&255)/255
    const x=L*(k+t)/q,altoBase=hierba?.18:cerca?.55:.42
    const h=altoBase+azar*(hierba?.21:modo===0?.14:.39)
    const r=modo===0?.75:modo===1?.51+azar*(W-.99):modo===2?(.68+.25*(k%3)):modo===3?(k%2?.72:W-.77):Math.min(.87,W*.5)
    const y=alto-.01,R=Math.min(x,L-x,hierba?.37:modo===0?.639:.48+azar*.21,r-ancho-.01,W-r-.01)
    const tono=hierba?0xe4e6c4:follaje[((sem>>>16)+(modo===0?0:seed>>>20))&3]
    const c=[0x697245,0x656942,tono,tono]
    const ang=modo===0?.17+azar*.98:(seed&255)*.0123
    for(let m=0;m<2;m++){
     const u=R*Math.cos(ang+m*1.571),v=R*Math.sin(ang+m*1.571)
     b.face('follaje',[P(x-u,r-v,y),P(x+u,r+v,y),P(x+u*.91,r+v*.91,y+h),P(x-u*.96,r-v*.96,y+h*.96)],c,tex,luz)
    }
   }
  }
  if(++cuenta%7===0)yield
 }
}
