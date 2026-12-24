// Carrera 17 · frente residencial sur. Cada crujía se apoya en el borde catastral.
import {vidrios17} from './occidente.js'
const tinta=0x21242a,antracita=0x343740,gris=0xa4a4a2,blanco=0xd9d9d5,arcilla=0xe9b59b
export function sur17({id,lo,hi,L,ang,midX,midZ,Y,P,box,face,b,sign}){
 // Remate de la carrera frente a la casa de dos niveles al sur de la 93.
 if(id===10009&&Math.cos(ang)>.98&&midZ<14){
  const pared=0xd2d0bf,fondo=0x302d2d
  const ventana=(x,y,w,h)=>{
   box(fondo,x,y+h*.5,.275,w+.18,h+.19,.173)
   for(let j=0;j<4;j++){
    const a=x-w/2+w*j/4
    face('glass',j%2?0x464955:0x4a5053,a+.018,y,w/4-.036,h,.394)
    if(j)box(0x433c36,a,y+h*.5,.426,.054,h,.109)
   }
   for(let j of [-1,1])box(0x46403c,x+j*(w+.087)/2,y+h*.5,.421,.087,h+.092,.176)
   box(0x52463e,x,y+h*.754,.442,w,.062,.11)
   box(0xa7a699,x,y-.074,.44,w+.29,.129,.44)
   face('solid',0x766e65,x-w*.5-.145,y-.141,w+.29,.037,.676)
   box(0xb1ad9f,x,y+h+.081,.441,w+.29,.148,.46)
  }
  face('cement',pared,0,Y(lo),L,Y(hi)-Y(lo),.17,3.81)
  box(0xd5d1c2,L/2,Y(hi)-.14,.24,L+.19,.28,.72)
  box(0x716e68,L/2,Y(hi),.23,L+.28,.067,.81)
  if(lo){
   for(const s of [2.43,L-2.61])ventana(s,Y(lo)+.94,2.93,1.5)
   for(let y of [.48,1.15,1.82,2.49])face('solid',0x908c82,0,Y(lo)+y,L,.013,.19)
   for(let t of [.17,L-.17])box(0xe0dbcb,t,Y(lo)+1.37,.286,.31,2.76,.343)
  }else if(L>9){
   box(0x82786b,L/2,.421,.272,L,.278,.31)
   for(const x of [1.55,10.05])ventana(x,.69,2.78,2.25)
   box(0x433531,5.67,1.86,.281,4.19,3.11,.27)
   for(let j=0;j<4;j++){
    const x=4.23+j*.96
    box(0x824832,x,.976,.442,.929,1.29,.08)
    face('solid',[0x5b3124,0xab6850,0x9e5942,0x5e3428],x-.379,.541,.758,.922,.498)
    face('glass',0x453d32,x-.435,1.57,.87,1.48,.497)
    box(0x513429,x,1.554,.533,.933,.071,.122)
    face('glass',0x403b3b,x-.435,3.102,.87,.267,.494)
   }
   for(const x of [3.26,8.17]){
    box(0xbaa78d,x,2,.637,.416,3.51,1.15)
    face('cement',0xcfc5b0,x-.208,.335,.416,3.184,1.231,1.91)
    box(0x7b7167,x,.553,.667,.491,.45,1.216)
    box(0x423c36,x,2.38,1.302,.161,.429,.15)
    box(0xffdda6,x,2.38,1.359,.125,.303,.061,'warm')
   }
   for(const d of [-1,1])box(0xae987a,5.67+d*.111,1.669,.614,.04,.663,.097,'steel')
   box(0x827e75,5.67,.346,.882,4.32,.102,1.631)
   face('solid',0x49453d,3.51,.327,4.32,.047,1.715)
   box(0x77736c,L/2,3.58,.66,L,.13,1.43)
   for(let j=0;j<5;j++)box(0x815b42,5.672,3.498,.538+j*.178,4.382,.061,.164)
   for(let j of [-1,0,1])box(0xffdfaa,5.672+j*1.36,3.449,1.144,.169,.047,.091,'warm')
  }else ventana(L/2,.72,L-.45,2.2)
  return true
 }
 if(midZ< -105||midZ> -8||L<3||![12005,12006,12007,9020,9021,9001].includes(id))return false
 const este=Math.sin(ang)<-.96&&midX< -73&&midX> -84, oeste=Math.sin(ang)>.96&&midX> -104&&midX< -96
 const principal=este||oeste
 const lateral=Math.abs(Math.cos(ang))>.97&&L>5
 if(!principal&&!lateral)return false
 const c=L/2,H=Y(hi),A=Y(lo)
 // Los montantes están encajados en el marco. Sólo se ven el frente y
 // las dos aristas laterales, incluso en escorzo desde la esquina.
 const perfil=(x,y,w,h,o,prof,c)=>{
  const a=x-.5*w,d=x+.5*w
  face('solid',c,a,y,w,h,o)
  b.face('solid',[P(a,y,o-prof),P(a,y+h,o-prof),P(a,y+h,o),P(a,y,o)],0x161d21)
  b.face('solid',[P(d,y,o),P(d,y+h,o),P(d,y+h,o-prof),P(d,y,o-prof)],0x161d21)
 }
 const panel=(s,y,w,h,o=.21,sombra=0x424951,n=2)=>{
  box(tinta,s,y+.5*h,o-.066,w+.097,h+.11,.083)
  for(let i=0;i<n;i++){
   const x=s+w*(i/n-.5)
   face('glass',sombra+((i+Math.floor(y*3))%3)*0x010101,x+.016,y,w/n-.032,h,o)
   if(i)perfil(x,y,.054,h,o+.076,.097,tinta)
  }
  box(tinta,s,y-.04,o+.038,w+.14,.063,.129)
 }
 const muro=(m,co,d=.05)=>face(m,co,0,A,L,H-A,d,m==='clay'?2.24:4.8)
 const porton=(s,w,co=tinta)=>{
  box(0x14171a,s,1.735,.196,w,2.91,.24)
  for(let j=0;j<22;j++){
   const y=.39+j*.128,a=s-w*.5+.09,d=s+w*.5-.09
   face('solid',co,a,y-.055,w-.18,.087,.371)
   b.face('steel',[P(a,y+.032,.371),P(a,y+.059,.327),P(d,y+.059,.327),P(d,y+.032,.371)],co)
  }
  for(let j of [-1,1])box(0x2a3033,s+j*w*.46,1.74,.37,.066,2.8,.072)
 }
 const pisos=(cb)=>{for(let k=Math.max(1,lo);k<hi;k++)cb(Y(k),Y(k+1)-Y(k),k)}
 if(!principal){
  if(id===12007&&(midZ> -86||midZ< -102)){
   muro('clay',0xf7bca4)
   pisos((y,h)=>{
    for(let j=0;j<5;j++){
     const centro=(j+.5)*L/5
     panel(centro,y+.82,L/5-.72,h-1.29,.164,0x56626b,4)
    }
    for(let s of [.59,L-.61])box(0xac6850,s,y+h*.5,.14,.57,h,.21)
   })
   if(!lo){
    for(let s=.31;s<L;s+=4.6)box(0x9d5643,s,1.92,.32,.71,3.6,.68)
    box(0x783c32,c,3.49,.27,L,.39,.57)
   }
   return true
  }
  if(id===9020||id===9021){
   muro('clay',id===9020?0xc68d6b:0xd3a082)
   pisos((y,h)=>{for(let j=2.4;j<L-1.45;j+=4.6)panel(j,y+.78,2.31,h-1.16,.131,0x4d565e)})
   return true
  }
  if(id===12006||id===12005||id===9001){
   muro('cement',id===9001?0x46484c:0xb7bbc0)
   pisos((y,h)=>{panel(c,y+.73,L-.64,h-1.04,.14,0x414652,Math.ceil(L/1.46))})
   return true
  }
  return false
 }
 if(id===12006){
  muro('cement',0xdcddd7)
  // Casa baja, zócalo en piedra y antepecho blanco tras la reja del antejardín.
  if(!lo){
   porton(3.25,4.06,0x868887)
   for(let j=1;j<4;j++)panel((j+.5)*L*.25,1.34,L*.25-.54,1.69,.17,0x626974,3)
   box(0x737780,c,3.67,.29,L,.21,.65)
  }else{
   panel(c,4.58,L-.83,1.2,.19,0x82888a,4)
   box(0x60666e,c,5.98,.36,L+.17,.19,.83)
   box(0xb4b8b9,c,H-.11,.31,L+.39,.26,.94)
   for(let s of [.145,L-.145])box(0xa4a7ad,s,A+(H-A)*.5,.21,.395,H-A,.44)
  }
  return true
 }
 if(id===12005){
  vidrios17()
  muro('cement',0x484c53)
  if(!lo){
   const g=L-2.68
   porton(g,5.25,0x333640)
   for(let j=0;j<3;j++){
    box(0x222631,g,1.23+.49*j,.407,3.99,.21,.036)
    for(let k=-2;k<=2;k++)face('glass',0x424344,g+k*.783-.337,1.16+.49*j,.674,.14,.447)
   }
   const puerta=L-10.21,placa=L-6.63
   face('solid',[0x2d2721,0x886c52,0xb39772,0x292722],puerta-2.137,.35,4.274,2.81,.114)
   for(let j=0;j<17;j++)box(j%2?0x755139:0x63402e,puerta-2.039+j*.25,1.76,.189,.098,2.74,.129)
   box(0xb4987a,puerta-1.57,.783,.305,.96,.87,.168)
   box(0xe3d8be,puerta-1.57,1.248,.321,1.02,.071,.226)
   for(let j=-2;j<2;j++){
    const a=puerta+j*1.066
    face('vestibulo17',0x556268,a+.022,.352,1.021,2.73,.486)
    perfil(a,.352,.063,2.731,.555,.125,antracita)
   }
   perfil(puerta+2.131,.352,.063,2.731,.555,.125,antracita)
   box(0x6c6961,puerta,.339,.873,4.36,.06,1.21)
   box(0xd3cfc3,placa,1.714,.37,2.62,2.95,.79)
   face('solid',[0xb1a99b,0xd9d7d0,0xd4cfc5,0xbab4a8],placa-1.306,.327,2.612,2.734,.781)
   for(let j=0;j<5;j++)face('solid',0x908b83,placa-1.308,.64+j*.54,2.616,.015,.788)
   // Letras independientes sobre la placa, con relieve y sombra sobre piedra.
   const trazo=(x,y,w,h)=>box(0x302d2c,placa+1.037-x-w*.5,2.363+y+h*.5,.825,w,h,.073)
   trazo(0,.276,.257,.046);trazo(.105,0,.047,.277)
   for(let x of [.313,1.045]){
    trazo(x,0,.047,.321)
    for(let y of [0,.139,.276])trazo(x+.047,y,y===.139?.133:.163,.045)
   }
   trazo(.593,0,.048,.322)
   trazo(.731,0,.046,.322)
   for(let y of [0,.276])trazo(.777,y,.124,.046)
   for(let y of [.021,.254])trazo(.901,y,.045,.047)
   trazo(.919,.068,.046,.186)
   for(let x of [1.488,1.779]){
    for(let y of [0,.139,.276])trazo(x,y,.189,.045)
    trazo(x+.189,.011,.043,.298)
   }
   trazo(1.488,.184,.042,.092)
   sign('KR  17   93 - 50','#bcb8ad','#35363a',...P(placa,2.09,.809),1.68,.29,ang+Math.PI)
   panel(3.54,.6,6.49,2.43,.29,0x52617a,5)
   for(let dx of [-.14,.14]){
    box(0xbabdb6,puerta+dx,1.52,.645,.04,.74,.047,'steel')
    for(let y of [1.269,1.773])box(0x777872,puerta+dx,y,.564,.041,.033,.17,'steel')
   }
   box(antracita,c,3.54,.74,L,.88,1.56)
   box(0x181c20,c,3.115,1.38,L,.072,.42)
   for(let j=0;j<9;j++)box(0xffe5b3,1.2+j*2.2,3.078,1.15,.14,.028,.11,'warm')
  }
  pisos((y,h,k)=>{
   panel(c,y+.17,L-.46,h-.32,.32,0x55677b,7)
   for(let s of [.47,L*.61,L-.47])box(0xc6c9c6,s,y+h*.5,.534,.37,h,1.09)
   box(0x50545a,c,y+.13,.84,L,.3,1.81)
   face('solid',0x9d9da0,0,y+.196,L,.046,1.758)
   face('solid',0x303337,0,y+.033,L,.047,1.758)
   for(let i=0;i<8;i++)perfil(.04+(L-.08)*i/7,y+.281,.038,.981,1.691,.053,0x303740)
   face('baranda17',0x94a5a8,.04,y+.31,L-.08,.939,1.643)
   box(tinta,c,y+1.256,1.654,L,.052,.057)
   box(0x484e53,c,y+.31,1.654,L,.064,.067)
   for(let s of [.04,L-.04]){
    b.face('baranda17',[P(s,y+.316,.37),P(s,y+1.249,.37),P(s,y+1.249,1.643),P(s,y+.316,1.643)],0x94a5a8)
    box(tinta,s,y+1.256,1.007,.056,.052,1.292)
   }
   if(k<5&&k!==2){
    const s=k%2?L-2.19:2.33
    box(0x674c3c,s,y+.504,1.099,1.39,.446,.512)
    for(let j=0;j<6;j++){
     const x=s-.59+j*.236,h=.465+.109*Math.cos(j*3.4+k)
     for(let i=0;i<3;i++){
      const dx=.36*Math.cos(i*2),dz=.36*Math.sin(i*2)
      b.face('ash',[P(x-dx,y+.683,1.1-dz),P(x+dx,y+.683,1.1+dz),P(x+dx*.67,y+.683+h,1.1+dz*.67),P(x-dx*.67,y+.683+h,1.1-dz*.67)],0xaabe72)
     }
    }
   }
  })
  return true
 }
 if(id===12007){
  muro('clay',arcilla)
  if(!lo){
   for(let n=0;n<4;n++)panel((n+.5)*L/4,.49,L/4-.52,2.61,.175,0x52585b,3)
   for(let i=0;i<=4;i++)box(0xa65c42,i*L/4,1.96,.22,.32,3.57,.47)
   box(0x965438,c,3.62,.31,L,.57,.74)
   // Dintel semicircular de la portería.
   const s=c+1.95
   panel(s,.325,2.54,1.36,.721,0x4a4944,2)
   for(let j=0;j<16;j++){
    const arc=k=>P(s+1.34*Math.cos(Math.PI*k/16),1.68+1.35*Math.sin(Math.PI*k/16),.78)
    b.face('glass',[P(s,1.68,.78),arc(j+1),arc(j)],0x4a4944)
    b.rod('solid',0x6d3f31,arc(j),arc(j+1),.091,.091,6)
   }
   box(tinta,s,1.68,.793,2.61,.06,.06)
   for(let dx of [-.12,.12])box(0xaeaa9f,s+dx,1.14,.838,.038,.49,.056,'steel')
   for(let k of [-1,1])box(0x6d3f31,s+1.34*k,1,.78,.16,1.44,.17)
  }
  pisos((y,h)=>{
   for(let s of [2.12,L-2.12]){
    panel(s,y+.525,3.89,h-.89,.31,0x626568,3)
    box(0x824c39,s,y+.455,.19,3.93,.074,.47)
   }
   panel(c,y+.26,L-9.7,h-.47,.17,0x48505c,5)
   box(0xcdc3a7,c,y+.41,.61,L-9.24,.822,1.4)
   for(let s of [4.4,L-4.4])box(0xa4573c,s,y+h/2,.31,.49,h,.65)
  })
  return true
 }
 if(id===9020){
  muro('clay',0xc9977a)
  if(!lo){
   porton(3.66,5.44)
   panel(L-2.63,.53,3.43,2.51,.17,0x382d2b,3)
   box(0x724633,L-2.63,3.28,.4,4,.32,.8)
  }else{
   const s=L-2.89,r=1.32,dy=Y(1)+1.6
   panel(s,Y(1)+.18,2*r,1.46,.27,0x6c6257,1)
   for(let j=0;j<22;j++){
    const at=k=>P(s+r*Math.cos(k*Math.PI/22),dy+r*Math.sin(k*Math.PI/22),.273)
    b.face('glass',[P(s,dy,.273),at(j+1),at(j)],0x6c6257)
    b.rod('solid',tinta,at(j),at(j+1),.073,.073,5)
   }
   box(tinta,s,dy,.302,r*2,.059,.07)
   for(let t of [-.65,0,.65]){
    const h=1.42+Math.sqrt(r*r-t*t)
    box(tinta,s+t,dy-1.42+.5*h,.305,.046,h,.046)
   }
   box(0x352824,s,Y(1)+.07,.35,3.29,.17,.64)
   panel(3.29,Y(1)+.63,4.75,1.56,.25,0x516275,4)
   box(0x664331,c,H-.16,.28,L,.33,.52)
   for(let z of [-1.17,.26])box(tinta,c,H+.65,z,L,.105,.09)
   for(let j=0;j<=12;j++)box(tinta,j*L/12,H+.65,-.52,.063,.06,1.66)
   for(let j=0;j<=3;j++)box(tinta,j*L/3,H+.33,.26,.063,.67,.063)
  }
  return true
 }
 if(id===9021){
  muro('clay',0xd7ad92)
  if(!lo){
   porton(2.52,4.66)
   panel(c+.22,.39,5.21,2.92,.22,0x424545,4)
   const ingreso=L-1.82
   panel(ingreso,.325,2.86,2.875,.194,0x343d44,4)
   box(tinta,ingreso,2.72,.222,2.86,.068,.089)
   for(let dx of [-.14,.14])box(0xbeb9ac,ingreso+dx,1.47,.287,.04,.64,.078,'steel')
   box(0x4e4a43,ingreso,3.21,.62,3.31,.11,1.38)
   for(let j of [-1,1])box(0xfde2b4,ingreso+.83*j,3.142,.88,.133,.035,.133,'warm')
  }
  pisos((y,h)=>{
   panel(c,y+.27,L-1.41,h-.43,.24,0x656775,Math.ceil(L/1.68))
   box(0xb2b3ae,c,y+.12,.665,L,.31,1.49)
   for(let yy=.15;yy<.31;yy+=.077)box(0x929691,c,y+yy,1.411,L,.019,.029)
   for(let j=1;j<8;j++)box(tinta,c,y+.26+j*.133,1.32,L-.12,.034,.041)
   for(let j=0;j<=8;j++)box(tinta,.06+j*(L-.12)/8,y+.785,1.32,.043,1.03,.048)
   for(let s of [.41,L*.52,L-.41])box(0x975e4e,s,y+h*.5,.23,.66,h,.48)
  })
  return true
 }
 if(id===9001){
  muro('cement',0x3f4348)
  if(!lo){
   porton(3.02,5.51)
   panel(c+2.65,.38,L-6.32,2.77,.18,0x282b31,14)
   box(0x22262a,c,3.36,.56,L,.49,1.13)
  }
  pisos((y,h)=>{
   panel(c,y+.56,L-.3,h-.99,.16,0x31383d,Math.ceil(L/1.41))
   box(0x303338,c,y+.41,.66,L,.87,1.33)
   for(let j=.22;j<L;j+=2.47)face('solid',0x16191c,j,y-.015,.034,.85,1.343)
  })
  return true
 }
 return false
}
// Cada fila reemplaza sardineles completos. Las parejas interiores son los
// bordes reales de cada portón, incluyendo los dos accesos contiguos.
const accesos=[
 [-1,-83,-75.8,[[-82.52,-77.07]]],
 [-1,-68.6,-56.6,[[-67.86,-63.8],[-63.12,-58.61]]],
 [-1,-39.8,-30.2,[[-38.12,-32.7]]],
 [1,-68.6,-56.6,[[-68.24,-64.26],[-62.99,-57.74]]]
]
export const vado17=(lado,z)=>accesos.some(([k,a,d])=>lado===k&&a<z&&z<d)
export function espacioSur17({b,circle,pad,streetX}){
 const caja=(...a)=>b.box('solid',...a),tubo=(...a)=>b.rod('solid',...a)
 let semilla=9398
 const azar=()=>((semilla=(Math.imul(semilla,1664525)+1013904223)>>>0)/4294967296)
 const normal=[0,1,0]
 // Las puntas de estas pletinas quedan dentro de los rieles o del murete.
 // Las cuatro caras verticales mantienen el perfil visto de canto y su sombra.
 function pletina(c,x,z,y,h,w,d){
  const a=x-w/2,t=x+w/2,f=z-d/2,l=z+d/2
  const A=[a,y,f],B=[t,y,f],C=[t,y,l],D=[a,y,l]
  const E=[a,h,f],F=[t,h,f],G=[t,h,l],H=[a,h,l]
  b.face('solid',[A,E,F,B],c);b.face('solid',[B,F,G,C],c)
  b.face('solid',[C,G,H,D],c);b.face('solid',[D,H,E,A],c)
 }
 function seto(x,y,z,r,h,c,n=16){
  for(let i=0;i<n;i++){
   const a=i*2.4,t=azar()*.83,u=Math.sin(a),v=Math.cos(a)
   const X=x+t*r*u,Z=z+t*r*v,D=r*(.89-.38*t),dx=D*v,dz=-D*u
   const Y=y+h*Math.sqrt(1-.76*t*t)*(.94+.12*azar())
   const moteado=azar()<.19?0x996448:c
   b.face(i%3?'oak':'ash',[[X-dx,y,Z-dz],[X+dx,y,Z+dz],[X+.68*dx,Y,Z+.68*dz],[X-.68*dx,Y,Z-.68*dz]],[0x35442b,0x35442b,moteado,c],undefined,[normal,normal,normal,normal])
  }
 }
 function jardin(x,z,w,d,color){
  caja(0x989694,x,.419,z,w,.285,d);caja(0x454438,x,.562,z,w-.09,.042,d-.1)
  for(let t=-d*.5+.32;t<d*.5;t+=.55){
   for(let k=-w*.5+.35;k<w*.5;k+=.52)seto(x+k,.545,z+t,.454,.37+azar()*.22,color,7)
   for(let k=-w*.5+.29;k<w*.5;k+=.54)circle(x+k,z+t,.29)
  }
 }
 function reja(x,z,d,color,h){
  caja(color===blanco?0xa4a5a0:0x764c3e,x,.592,z,.25,.61,d)
  for(let y of [.93,h-.22])caja(color,x,y,z,.074,.063,d)
  for(let t=-d*.5;t<d*.5;t+=.145)pletina(color,x,z+t,.89,h-.22,.052,.047)
  for(let t=-d*.5;t<d*.5;t+=2.33)caja(color,x,(h+.29)*.5,z+t,.105,h-.28,.113)
  for(let t=-d*.5;t<d*.5;t+=.59)circle(x,z+t,.25)
 }
 for(const [k,inicio,fin,fondo] of [[1,-101.5,-37.5,-78.3],[-1,-102.3,-30.2,-101.25]]){
  const x=(z,t)=>streetX(0,z)+k*(3.65+t)
  const superficie=(m,c,p)=>{
   if(k<0)p.reverse()
   b.face(m,p,c,p.flatMap(([X,,Z])=>[X/3.32,-Z/3.32]))
  }
  function losas(a,d){
   if(d<=a)return
   superficie('paving',0xd2d3d3,[[x(d,.2),.315,d],[fondo,.315,d],[fondo,.315,a],[x(a,.2),.315,a]])
   for(let z=a+.1;z<d;z+=1.65)pad('solid',0x888883,(x(z,.22)+fondo)/2,z,Math.abs(fondo-x(z,.22)),.016,.317)
  }
  function rampa(a,d,h,H){
   const A=[x(a,0),h,a],D=[x(d,0),H,d],B=[x(a,.21),h,a],C=[x(d,.21),H,d]
   superficie('solid',0x817b72,[[x(d,0),.14,d],D,A,[x(a,0),.14,a]])
   superficie('solid',0xb9b5ac,[D,C,B,A])
   superficie('paving',0xcecec9,[C,[x(d,1),.315,d],[x(a,1),.315,a],B])
   superficie('paving',0xd6d6d3,[[x(d,1),.315,d],[fondo,.315,d],[fondo,.315,a],[x(a,1),.315,a]])
  }
  let desde=inicio
  for(const [lado,p,q,vanos] of accesos){
   if(lado!==k)continue
   losas(desde,p)
   let borde=p
   for(const [a,d] of vanos){
    rampa(borde,a-.31,.325,.325)
    rampa(a-.31,a,.325,.193)
    rampa(a,d,.193,.193)
    rampa(d,d+.31,.193,.325)
    borde=d+.31
    const centro=(a+d)/2,ancho=d-a
    const canal=x(centro,1.19)
    pad('solid',0x363839,canal,centro,.152,ancho,.321)
    for(let z=a+.055;z<d;z+=.094)pad('solid',0x858788,canal,z,.145,.035,.325)
    for(let j=0;j<=5;j++){
     const z=a+ancho*j/5
     tubo(0x93928b,[x(z,.21),.196,z],[x(z,1),.319,z],.009,.009,4)
     pad('solid',0x93928b,(fondo+x(z,1.28))/2,z,Math.abs(fondo-x(z,1.28)),.023,.318)
    }
   }
   rampa(borde,q,.325,.325)
   desde=q
  }
  losas(desde,fin)
 }
 reja(-81.04,-76.53,16.48,blanco,2.31)
 reja(-81.04,-63.98,.46,blanco,2.31)
 reja(-98.45,-90.07,15.3,tinta,2.49)
 reja(-98.45,-74.73,4.58,tinta,2.49)
 reja(-98.28,-29.62,5.96,tinta,2.3)
 // Portones en dos hojas con riel a ras del andén.
 for(const [x,z,d,c] of [[-81.04,-66.25,4.06,blanco],[-98.45,-79.72,5.4,tinta]]){
  for(let a of [-1,1]){
   const t=z+a*d*.25
   for(let y of [.43,.86,2.165])caja(c,x,y,t,.082,.069,d*.5-.03)
   for(let k=-1;k<=1;k+=2)caja(c,x,1.31,t+k*(d*.25-.041),.095,1.89,.062)
   const n=Math.floor(d/.29)
   for(let i=1;i<n;i++)pletina(c,x,t+d*(i/n-.5)*.5,.43,2.165,.056,.048)
   caja(0x737579,x,1.23,z+.09*a,.121,.21,.154)
  }
  for(let t=-d/2;t<=d/2;t+=.47)circle(x,z+t,.15)
 }
 for(let z of [-83.1,-76.6,-72.48]){
  const x=-98.45
  caja(0x8a5543,x,1.18,z,.362,1.79,.36)
  caja(0x5b5249,x,2.09,z,.431,.085,.43)
  tubo(tinta,[x,2.12,z],[x,2.34,z],.084,.084)
  for(let j=0;j<6;j++){
   const p=i=>[x,2.44-.147*Math.cos(i*Math.PI/6),z]
   const r=i=>.147*Math.sin(i*Math.PI/6)+.002
   tubo(0xeeeada,p(j),p(j+1),r(j),r(j+1),9)
  }
 }
 for(let x=-81;x< -78.5;x+=.155)caja(blanco,x,1.29,-63.71,.056,2,.054)
 caja(0x999b99,-79.77,.492,-63.71,2.6,.41,.23)
 caja(0x393d40,-79.67,2.26,-63.71,2.66,.067,.097)
 for(let x=-99;x< -95.6;x+=.26)caja(0x8c8b86,x,.322,-65.71,.026,.011,3.88)
 // Antejardín detrás de las varillas blancas y franjas de pasto junto a la vía.
 pad('grass',0xa8ba83,-79.91,-75.84,2.21,14.84,.341,2)
 for(let z=-82.52;z< -68.74;z+=.55){
  if(z> -73.9&&z< -72.25)continue
  seto(-80.43,.336,z,.51,1.04+azar()*.49,0x8ea955,10)
  if(azar()>.57)seto(-79.76,.35,z,.61,1.27+azar()*.59,0x779c4e,11)
 }
 for(const [a,d] of [[-84.15,-81.14],[-79.1,-74.66],[-72.21,-69.3],[-56.31,-54.52],[-51.69,-46.8]]){
  const z=(a+d)*.5,x=streetX(0,z)+4.23
  pad('grass',0xc4c884,x,z,.62,d-a,.332,1.45,.013)
  for(let t=a+.14;t<d-.04;t+=.21)seto(x+azar()*.32-.16,.332,t,.119,.059+azar()*.14,0x9cae56,3)
 }
 jardin(-99.04,-54.73,2.85,7.08,0x709255)
 jardin(-99.11,-70.53,2.51,4.27,0x799553)
 jardin(-80.18,-55.91,1.69,3.08,0x81984c)
 jardin(-80.18,-49.6,1.69,3.05,0x829f57)
 jardin(-80.63,-91.64,1.73,5.34,0x769554)
 for(let x of [-80.2,-80.56])for(let z of [-56.69,-55.29,-50.2]){
  for(let k=0;k<16;k++){
   const h=.84+.99*azar(),a=2.4*k,dx=.48*Math.cos(a),dz=.48*Math.sin(a)
   b.face('solid',[[x-dz*.13,.67,z+dx*.13],[x+dz*.13,.67,z-dx*.13],[x+dx*.83,h+.73,z+dz*.83]],k%2?0x59683c:0x6a8058)
  }
 }
 for(let z of [-57.19,-51.99]){
  const x=-99.5
  tubo(0x64513c,[x,.4,z],[x+.13,2.23,z],.12,.073)
  for(let k=0;k<13;k++){
   const a=k*2.4,dx=1.16*Math.cos(a),dz=1.16*Math.sin(a),h=2.54+azar()*.6
   tubo(0x758855,[x+.13,2.19,z],[x+dx*.7,h,z+dz*.7],.022,.017,4)
   const extremo=[x+dx,1.98,z+dz],medio=[x+.7*dx,h,z+.7*dz]
   tubo(0x758855,medio,extremo,.018,.006,4)
   for(let k of [-1,1]){
    const ala=[medio[0]-.29*dz*k,h-.18,medio[2]+.29*dx*k]
    b.face('ash',[[x+.13,2.15,z],ala,extremo,medio],0x97ba74)
   }
  }
 }
 for(let z of [-51.6,-56.34,-69.91]){
  let x=-94.96-.013*(z+61)
  tubo(0x564437,[x,.28,z],[x,1.91,z],.111,.068)
  seto(x,1.26,z,1.11,1.65,0x69894e,38)
  seto(x,1.57,z,.88,1.41,0x658f49,25)
  pad('grass',0x9daa6a,x,z,1.1,1.62,.328,1)
  for(let k of [-1,1]){
   caja(0x8c8c84,x+.55*k,.334,z,.057,.047,1.685)
   caja(0x8c8c84,x,.334,z+.812*k,1.1,.047,.06)
  }
  circle(x,z,.18)
 }
 // Redes aéreas de la cuadra y crucetas entre postes de concreto.
 for(let i=0;i<3;i++){
  const z=-47.31-i*27.12,x=-95.16+i*.35
  tubo(0x868789,[x,.26,z],[x,8.46,z],.154,.095,9);circle(x,z,.148)
  for(let y of [6.28,7.94]){
   caja(0x4b4d49,x,y,z,1.22,.071,.117)
   for(let s of [-.41,0,.41])caja(0x535350,x+s,y+.11,z,.092,.224,.097)
  }
  if(i===2)continue
  for(let j=0;j<6;j++){
   const p=t=>[x+.35*t+(j%3-1)*.41,6.5+Math.floor(j/3)*1.66-(.33+.08*(j%3))*Math.sin(Math.PI*t),z-27.12*t]
   for(let u=0;u<9;u++)tubo(0x282928,p(u/9),p((u+1)/9),.013,.013,4)
  }
 }

 // El seto da vuelta en la esquina en un murete de pañete y malla.
 const cerca93=(x,z,n,dx,dz)=>{
  const cx=x+dx*n/2,cz=z+dz*n/2
  caja(0xbcb7a9,cx,.625,cz,dx?n:.22,.71,dz?n:.22)
  caja(0x8f8b7e,cx,.955,cz,dx?n:.27,.064,dz?n:.27)
  caja(0x726d60,cx,.379,cz,dx?n:.242,.124,dz?n:.242)
  const modulos=Math.ceil(n/2.94)
  for(let j=0;j<modulos;j++){
   const u=x+dx*n*j/modulos,v=z+dz*n*j/modulos
   caja(0x7a776e,u,.651,v,.285,.651,.285)
   caja(0xa9a69d,u,.979,v,.322,.091,.322)
   caja(0x41473e,u,1.776,v,.088,1.55,.088)
  }
  for(let j=.06;j<n;j+=.19)pletina(0x2e3531,x+dx*j,z+dz*j,.95,2.49,.028,.028)
  for(let h of [1.21,2.49])caja(0x354139,cx,h,cz,dx?n:.052,.045,dz?n:.052)
  for(let a=.32;a<n;a+=.58){
   const X=x+dx*a+.31*dz,Z=z+dz*a-.31*dx
   const h=2.31+azar()*.71+.23*Math.cos(a*1.51)
   seto(X,.91,Z,.82,h-.16,0x557644,11)
   seto(X-.36*dz,1.02+azar()*.84,Z+.36*dx,.59,.97,0x799759,7)
   circle(x+dx*a,z+dz*a,.34)
  }
 }
 cerca93(-83.81,-27.34,20.53,0,1)
 cerca93(-83.81,-6.81,17.03,1,0)
 pad('grass',0x7f945a,-75.51,-13.69,16.37,13.28,.177,2)
 // Tramo angosto de la esquina. Se mantiene el paso continuo junto a la
 // cerca y se ensancha la franja verde sólo en la base de los yarumos.
 const borde=z=>streetX(0,z)+3.85
 const franja=(mat,c,a,d,i,j,y,rep)=>{
  const p=(z,t)=>[t===null?-83.88:borde(z)+t,y,z]
  const pts=[p(d,i),p(d,j),p(a,j),p(a,i)]
  b.face(mat,pts,c,pts.flatMap(([x,,z])=>[x/rep,-z/rep]))
 }
 for(let j=0;j<13;j++){
  const a=-28.37+j*1.65,d=a+1.65
  franja('paving',[0xadaaa4,0xb8b5ae,0xb4afa5][j%3],a,d,.604,null,.319,2.91)
  franja('solid',0x656156,a,a+.021,.604,null,.326,1)
  franja('grass',j%2?0xa4b47b:0x97ab6f,a,d,0,.568,.326,1.34)
  franja('solid',0x908a7f,a,d,.568,.63,.331,1)
  franja('solid',0x68675e,a,d,2.982,null,.323,1)
 }
 for(const [x,z] of [[-86.11,-10.81],[-86.25,-18.72]]){
  pad('old',0x8f7652,x,z,1.092,1.508,.337,.92)
  for(const lado of [-1,1]){
   caja(0x908e82,x,.339,z+lado*.744,1.122,.051,.068)
   caja(0x908e82,x+lado*.548,.339,z,.066,.051,1.51)
  }
 }
 // Al borde del murete para despejar la trayectoria peatonal en la 17.
 for(const [x,z,h] of [[-84.095,-14.7,8.57],[-83.97,-6.97,10.4]]){
  tubo(0x817e75,[x,.27,z],[x,h,z],.156,.099,9)
  for(let y of [1.06,1.26,1.46])tubo(y<1.2?0xc78653:0x5b5b58,[x,y,z],[x,y+.17,z],.16,.158,8)
  circle(x,z,.16)
 }
 for(let i=0;i<6;i++){
  const cable=t=>[-83.97-12.76*t,8.99+.124*i-.56*Math.sin(Math.PI*t),-6.97+(i-3)*.193*t]
  for(let j=0;j<7;j++)tubo(tinta,cable(j/7),cable((j+1)/7),.014,.014,4)
 }
 // Dos jardineras de ladrillo enmarcan el acceso a la casa.
 pad('paving',0xcfc5b4,-86.47,8.51,17.16,6.13,.313,2.88)
 for(const x of [-91.18,-82.74]){
  caja(0x805041,x,.61,7.19,6.4,.6,.68)
  b.face('brick',[[x-3.2,.318,6.837],[x-3.2,.916,6.837],[x+3.2,.916,6.837],[x+3.2,.318,6.837]],0xffc6a6,[0,0,0,.17,1.816,.17,1.816,0])
  caja(0xad8272,x,.934,7.19,6.49,.081,.741)
  caja(0x4f4536,x,.982,7.19,6.208,.042,.468)
  for(let i=-3;i<=3;i++)caja(0x60483f,x+i*.918,.936,6.812,.02,.078,.028)
  for(let j=-3;j<3.1;j+=.44)seto(x+j,.951,7.18,.439,.49+azar()*.24,0x728945,6)
  for(let i=-3;i<=3;i+=.55)circle(x+i,7.19,.33)
  tubo(0x5b4c3e,[x,.29,5.77],[x+.16,2.18,5.77],.084,.045,7)
  for(let k=0;k<6;k++){
   const X=x+.85*Math.cos(2.4*k),Z=5.77+.64*Math.sin(2.4*k)
   tubo(0x514b3d,[x,.94,5.77],[X,2.78,Z],.038,.014,4)
   seto(X,1.84+azar(),Z,.72,1.83,0x6a894d,6)
  }
  circle(x,5.77,.106)
 }
 for(let a=-28.15;a< -7.44;a+=.236)seto(borde(a)+.13+azar()*.314,.322,a,.132,.091+azar()*.12,0x9ba957,3)
 for(const [x,z] of [[-86.11,-10.81],[-86.25,-18.72]]){
  for(let j=0;j<16;j++)seto(x+.359*Math.cos(j*2.4),.349,z+.49*Math.sin(j*2.4),.167,.134+azar()*.15,0x8da353,4)
 }
}
