// Carrera 17, costado oriental, y primer tramo de la 93. Metros en el plano del barrio.
import {T,mats} from './render.js'
import {reflejar} from './metal.js'
const oscuro=0x252a2e,aluminio=0x7a8589,marfil=0xe3e1dc
// Ambas cuadras comparten los mismos dos materiales translúcidos y la sonda de calle.
export function vidrios17(){
 mats.vestibulo17??=reflejar(new T.MeshPhongMaterial({vertexColors:true,envMap:mats.env,reflectivity:.29,combine:T.MixOperation,transparent:true,depthWrite:false,opacity:.54,shininess:82,side:T.DoubleSide}),mats.sonda)
 mats.baranda17??=reflejar(new T.MeshPhongMaterial({vertexColors:true,envMap:mats.env,reflectivity:.32,combine:T.MixOperation,transparent:true,depthWrite:false,opacity:.36,shininess:94,side:T.DoubleSide}),mats.sonda)
}
const frente17=(id,L,midX)=>[12011,12023,12025].includes(id)&&midX< -76&&L>11
export function occidente({id,lo,hi,L,ang,midX,midZ,Y,P,box,face,b,sign}){
 const obra=id===9024&&midX> -108&&Math.sin(ang)>.97&&L>11
 const costado=id===12023&&Math.cos(ang)<-.96&&L>24
 const retorno=id===12011&&Math.cos(ang)<-.96
 if(!frente17(id,L,midX)&&!obra&&!retorno&&!costado)return false
 const c=L/2,H=Y(hi),A=Y(lo)
 const pilar=(s,a,h,w,d,o,color)=>box(color,s,a+h/2,o,w,h,d)
 const metal=(s,y,o,w,h,d,color=oscuro)=>box(color,s,y,o,w,h,d,'steel')
 const luz=(s,y,o)=>box(0xffdfab,s,y,o,.185,.036,.105,'warm')
 vidrios17()
 // La cortina va detrás del cristal. Se corta el paño a la altura de la tela
 // para conservar el reflejo sin dibujar dos vidrios uno encima del otro.
 const ventana=(s,y,w,h,o,tela,color)=>{
  const borde=y+h-tela
  face('glass',color,s,y,w,h-tela,o)
  face('solid',[0xc6beb0,0x777775,0x817f7b,0xd2cabc],s,borde,w,tela,o-.068)
  face('solid',0x625d55,s,borde,w,.031,o-.058)
  face('vestibulo17',0x65747c,s,borde,w,tela,o)
 }
 const mataB=(s,y,o,w,h)=>{
  for(let j=0;j<4;j++){
   const t=j*1.18,dx=w*Math.cos(t)*.49,dz=w*Math.sin(t)*.49
   b.face('ash',[P(s-dx,y,o-dz),P(s+dx,y,o+dz),P(s+dx*.69,y+h,o+dz*.69),P(s-dx*.69,y+h,o-dz*.69)],j%2?0x82a460:0xb8c68e)
  }
 }
 if(obra){
  // Enfrente de la portería, el bloque aún en obra conserva la estructura expuesta.
  const n=Math.round(L/3.4),paso=L/n
  for(let j=0;j<=n;j++)pilar(j*paso,.28,H-.28,j===n||!j?.67:.27,.97,.58,0xb5afa7)
  for(let k=0;k<hi;k++){
   const y=Y(k),h=Y(k+1)-y
   box(0xb6b1ac,c,y+h-.19,.631,L+.56,.38,1.16)
   for(let j=0;j<n;j++){
    const s=paso*j
    face('solid',k<3?0x413c3a:0x5b5653,s,y,paso,h,.108)
    face('glass',0x353838,s+.17,y+.23,paso-.34,h-.75,.14)
    metal(s+.5*paso,y+h*.43,.22,paso-.12,.06,.13,0x77736f)
    if(k<3)metal(s+paso*.5,y+h*.5,1.241,.06,h,.06,0x81898d)
   }
  }
  if(midX>-103){
   for(let j=0;j<n;j++){
    const s=paso*j
    b.rod('steel',0xaeb0ac,P(s,1.87,1.37),P(s+paso,3.67,1.37),.036,.036,5)
    b.rod('steel',0xaeb0ac,P(s,3.67,1.37),P(s+paso,1.87,1.37),.036,.036,5)
    const fin=Math.min(L,s+paso)
    if(j<n-1)b.face('solid',[P(s,5.39,1.41),P(s,6.86,1.28),P(fin,6.77,1.28),P(fin,5.18,1.46)],[0x448b87,0x6db5b8,0x76babc,0x3a8986])
   }
  }
  return true
 }
 if(retorno){
  // Retorno sur. La planta alta se retranquea 3,3 m respecto del primer piso.
  const E=L-8.56
  if(!lo){
   face('cement',0xd7d5cd,0,.21,L,H-.21,.07,3.08)
   face('steel',0x1c2730,E,.42,8.61,3.28,.11)
   for(let j=0;j<7;j++){
    const s=E+j*1.22
    face('glass',0x37494d,s+.063,.53,1.144,2.85,.19)
    metal(s,1.96,.24,.077,3.39,.176)
   }
   for(let j=0;j<14;j++)pilar(L-.16-j*.194,.43,3.27,.067,.316,.347,oscuro)
   for(const s of [E,E+3.73,L-.03])pilar(s,.2,3.7,.46,.62,.236,marfil)
   box(marfil,L-4.28,3.72,.236,9.04,.389,.8)
   for(let j=0;j<12;j++)pilar(E-1.7-j*1.52,.2,3.66,.028,.057,.093,0x8a8985)
   return true
  }
  face('cement',0xe2e0d9,0,A,L,H-A,.072,3.1)
  for(let k=lo;k<hi;k++){
   const y=Y(k),dy=Y(k+1)-y
   box(0xeeeef0,L-4.15,y+.417,.24,9.38,.836,.63)
   face('steel',0x1d292f,E,y+.82,8.65,dy-.83,.211)
   for(let j=0;j<7;j++){
    const s=E+j*1.22
    face('glass',j===3?0x718888:0x34434c,s+.035,y+.84,1.15,dy-.92,.236)
    metal(s,y+dy/2+.41,.297,.066,dy-.84,.101)
    if(j===4||j===6)box(0xdddcd4,s+.57,y+1.9,.328,1.145,1.94,.042)
    if(j===5||j===6)metal(s+.56,y+1.25,.422,1.23,.042,.075)
   }
   metal(L-4.19,y+dy-.045,.29,8.75,.09,.143)
   for(let j=0;j<4;j++)face('glass',0x415466,E-3.26-j*3.96,y+1.04,1.4,1.45,.121)
  }
  for(const s of [E,L-.12])pilar(s,A,H-A,.86,.76,.21,marfil)
  box(marfil,L-4.15,H-.064,.233,9.35,.27,.69)
  // Pérgola sobre el vestíbulo. Los parales se unen con la banda de las terrazas.
  box(oscuro,L-.264,A+.23,1.561,.332,.38,3.47)
  for(let j=0;j<14;j++)pilar(L-.12,A+.4,1.67,.122,.07,.375+j*.219,oscuro)
  for(let j=0;j<9;j++)mataB(L-.22-j*.33,A+.15,.43,.61,.54+.17*Math.cos(j*3.6))
  box(oscuro,L-.12,A+2.11,1.785,.147,.11,3.067)
  return true
 }
 if(id===12023){
  // El frente y el retorno comparten el ritmo y el mismo vértice de esquina:
  // x = -79.16 tanto en el retranqueo superior como en la base de la torre.
  const d=costado?(lo?2.78:.14):(lo?1.49:.29)
  const W=costado?15.864:(lo?L+4.05:L+2.76)
  const inicio=costado?L+1.49-W:(lo?-2.85:-2.76)
  const n=costado?12:Math.round(W/1.427),paso=W/n
  const tonos=[0x4168af,0x436bac,0x426bae,0x4062a7,0x456aa7,0x4168af,0x496fae]
  for(let k=lo;k<hi;k++){
   const y=Y(k),dy=Y(k+1)-y
   for(let j=0;j<n;j++){
    const s=inicio+j*paso
    face('solid',0x131c25,s,y,paso,dy,d)
    if(k>0){
     // Antepecho opaco sobre la losa y cristal remetido entre perfiles extruidos.
     face('steel',[0x1a293a,0x27394d,0x27394d,0x1a293a],s+.025,y+.08,paso-.05,.458,d+.032)
     face('glass',tonos[(j+3*k+Math.floor(j/4))%7],s+.025,y+.584,paso-.05,dy-.639,d+.027)
     face('solid',0x526073,s,y+.547,paso,.023,d+.055)
    }else{
     face('solid',[0x242a31,0x59534b,0x59534b,0x242a31],s+.029,.51,paso-.058,2.84,d+.018)
     if(j%3===1)face('solid',0x8a795e,s+.19,1.19,.43,1.47,d+.035)
     face('vestibulo17',0x32495c,s+.025,.43,paso-.05,3.24,d+.165)
     face('glass',0x395696,s+.025,3.695,paso-.05,.39,d+.16)
     face('steel',0x252d38,s,2.93,paso,.052,d+.19)
    }
    metal(s,y+.5*dy,d+(k?.079:.145),j%4?.05:.083,dy,k?.126:.178,0x212e38)
   }
   // Acotar los tramos horizontales para que sigan el MDT sin cruzar los paños.
   for(let j=0;j<n;j+=3){
    const w=Math.min(3,n-j)*paso,s=inicio+j*paso+w*.5
    box(0x1a2430,s,y+(k?.02:.174),d+(k?.061:.143),w,k?.108:.349,k?.155:.31)
    if(!k)metal(s,3.659,d+.161,w,.092,.134)
    if(k===hi-1)box(0x22292f,s,H,d/2,w,.168,d+.25)
   }
   metal(inicio+W,y+dy*.5,d+.067,.143,dy,.195)
   if(!costado&&k===0){
    for(let s=1.8;s<L;s+=4.37)if(Math.abs(s-c)>2.35)metal(s,1.94,d+.235,.161,3.6,.22,0x3b4346)
    for(let s of [c-1.8,c-.6,c+.6,c+1.8]){
     face('glass',0x414649,s-.578,.402,1.156,2.88,d+.382)
     metal(s+.6,1.84,d+.412,.052,2.89,.087)
     face('steel',0x788483,s-.58,1.35,1.16,.059,d+.408)
    }
    for(const signo of [-1,1]){
     metal(c+signo*.118,1.686,d+.523,.043,1.044,.048,0xada592)
     for(const y of [1.34,2.03])metal(c+signo*.118,y,d+.45,.04,.04,.154,0x978e81)
     metal(c+signo*2.46,1.84,d+.367,.116,2.9,.22)
    }
    box(oscuro,c,3.34,d+1.08,7.41,.12,2.17)
    for(let m=-5;m<=5;m++)box(m%2?0x745638:0x806343,c+m*.636,3.265,d+1.15,.622,.044,1.91)
    metal(c,3.38,d+2.14,7.48,.235,.118,0x3a4652)
    for(let m=-3;m<=3;m++)luz(c+m,3.231,d+1.81)
    for(let j=0;j<2;j++){
     const f=2.785-j*.35,h=.34+j*.079,fin=j?.671:2.425
     box(0x918c84,c,h-.06,1.21,7.55,.12,3.15-j*.7)
     face('solid',0x5b5954,c-3.772,h-.059,7.544,.025,f+.009)
     // Piedras del umbral. El borde de cada pieza sigue la cota local.
     for(let t=0;t<8;t++){
      const a=c-3.775+t*.94375,s=a+.935
      const p=(x,z)=>P(x,h+.008,z)
      const largoUV=(f-fin)*.5
      b.face('paving',[p(a,f),p(a,fin),p(s,fin),p(s,f)],t%3?0xd5cec2:0xc1bcb3,[0,0,0,largoUV,.468,largoUV,.468,0])
      for(const u of [.061,.108]){
       const v=(x,z)=>P(x,h+.011,z)
       b.face('solid',[v(a,f-u),v(a,f-u-.021),v(s,f-u-.021),v(s,f-u)],0x746e68)
      }
     }
    }
   }
  }
  return true
 }
 if(id===12011){
  // La reja ocupa el extremo sur. El acceso queda en sombra, detrás del antejardín de piedra.
  const gris=0x939fae,blanco=0xe1e5eb
  if(!lo){
   face('solid',[0x778392,0xb5bdc8,0xaab7c6,0x7f8b9a],0,.16,L,H-.16,.098)
   box(0x666d73,c,.433,.14,L,.32,.14)
   for(const s of [2.08,4.16]){
    box(blanco,s,1.98,.17,1.55,1.64,.18)
    face('solid',[0x252e32,0x544e44,0x665643,0x292e30],s-.635,1.29,1.27,1.39,.274)
    face('vestibulo17',0x39414a,s-.635,1.29,1.27,1.39,.325)
    for(let i=-5;i<=5;i++)box(oscuro,s+i*.108,1.97,.366,.021,1.4,.031)
    box(0xbcc3c6,s,1.185,.29,1.67,.105,.39)
   }
   face('solid',[0x191c1d,0x534536,0x433a2e,0x17191d],5.35,.31,3.83,3.4,.125)
   face('vestibulo17',0x464947,5.35,.31,3.83,3.4,.159)
   for(let j=0;j<23;j++)metal(5.42+j*.167,1.97,.28,.072,3.22,.17)
   for(let s of [5.277,9.27])box(0x54606b,s,2.01,.222,.142,3.42,.336)
   box(0x3b4348,7.27,3.62,.544,4.14,.12,1.06)
   for(const s of [6.18,7.25,8.32])luz(s,3.55,.806)
   for(let j=0;j<3;j++){
    let s=10.55+1.28*j
    box(blanco,s,2.49,.157,1.17,1.07,.15)
    face('solid',0x343735,s-.495,2.05,.99,.89,.245)
    face('vestibulo17',0x364351,s-.495,2.05,.99,.89,.302)
    box(0xdddad0,s,2.32,.321,.77,.35,.035)
    box(j===1?0xbe413d:0x834539,s,2.565,.321,.77,.093,.035)
   }
   face('glass',0x34414e,14.8,.31,5.15,3.54,.162)
   for(let s of [14.8,16.09,17.38,18.67,19.95])metal(s,2,.24,.083,3.5,.124)
   metal(17.38,2.87,.22,5.15,.068,.122)
   for(let t of [-1,1])metal(17.38+t*.144,1.49,.312,.038,.818,.093,0xb2b4ae)
   // Lamas metálicas finas sobre hiedra con retorno hasta el portón contiguo.
   box(0x252b32,3.02,4.01,1.51,5.97,.17,3.04)
   box(0x435937,2.98,3.998,2.89,5.91,.92,.259)
   for(let j=0;j<37;j++){
    const s=.11+j*.16
    mataB(s,3.49+.11*Math.cos(j*3.28),3.134,.53,1+.15*Math.sin(j*1.79))
    mataB(s,3.51+.086*Math.cos(j*1.28),3.17,.485,.518+.18*Math.cos(j*2.59))
   }
   for(let j=0;j<21;j++)pilar(.13+j*.289,4.39,3.07,.057,.094,2.966,0x92999f)
   for(let y of [4.47,5.25,7.36])metal(3,y,2.892,5.98,.063,.096,0x727b88)
   for(let j=0;j<15;j++)metal(.09+j*.4,7.27,1.48,.101,.094,3.03)
   for(let j=0;j<13;j++)pilar(.093,4.25,3.14,.071,.084,.12+j*.23,oscuro)
   for(let y of [4.25,7.31])metal(.09,y,1.5,.123,.144,3.03)
   return true
  }
  // El frente claro mantiene el marco gris, los dos paneles mostaza y las terrazas abiertas.
  const F=L+3.03
  for(let k=lo;k<hi;k++){
   const y=Y(k),dy=Y(k+1)-y
   face('solid',0xe0e1e3,L-.06,y,3.1,dy,.043)
   for(let [s,w] of [[.13,3.23],[3.36,7.53],[10.89,F-10.89]]){
    box(s>3.3?blanco:gris,s+w/2,y+.28,.97,w,.683,1.99)
    face('solid',s>3.3?0xa9adb1:0x777e88,s,y-.06,w,.067,1.973)
    face('solid',0xc6c8c7,s,y+.54,w,.026,1.973)
    const n=Math.ceil(w/1.37),paso=w/n
    for(let j=0;j<n;j++){
     const a=s+j*paso
     if((j+2*k)%5===0)ventana(a,y+.621,paso,dy-.65,.163,.67,0x48565d)
     else face('glass',j%2?0x4e5c72:0x46576b,a,y+.621,paso,dy-.65,.163)
     metal(a+.025,y+1.788,.181,.054,2.342,.109)
    }
    if(s<3.3||s>10.8)continue
    box(0xc29954,4.61,y+1.75,.21,2.44,2.42,.242)
    box(gris,6.07,y+1.75,.37,.73,2.47,.68)
    box(0xe2b96e,8.65,y+1.75,.33,.89,2.42,.15)
    for(let e of [3.38,6.024]){
     for(let h of [.87,1.18,1.56])metal(e,y+h,1.06,.045,.043,1.74)
    }
   }
   for(let [s,w] of [[3.35,2.84],[11.58,4.64]]){
    for(let h of [.87,1.18,1.56])metal(s+w*.5,y+h,1.914,w,.043,.044)
    for(let j=0;j<=2;j++)metal(s+j*w*.5,y+1.091,1.914,.05,.951,.045)
    if(s>4)for(let h of [.87,1.18,1.56])metal(s,y+h,1.06,.045,.043,1.74)
    if(k>1)luz(s+w*.5,y-.069,1.42)
    if(k===3||k===2&&s>4){
     box(0x756453,s+1,y+.842,1.38,.83,.44,.51)
     mataB(s+1,y+1,1.38,.94,.72)
    }
   }
  }
  pilar(10.98,A,H-A,.918,2.13,1.061,gris)
  pilar(F-.58,A,H-A,1.16,2.12,.95,blanco)
  pilar(.29,A,H-A,.583,1.78,.887,blanco)
  box(blanco,F/2,H-.167,1.015,F,.49,2.04)
  box(gris,8.81,H-.27,1.067,5.283,1.025,2.19)
  // Faldón vegetal que asoma sobre los dos extremos de la cubierta.
  for(let [a,d] of [[.14,6.05],[11.58,F-.13]]){
   box(0x536244,(a+d)*.5,H+.19,1.76,d-a,.42,.37)
   for(let j=a+.14;j<d;j+=.245)mataB(j,H-.11+.095*Math.sin(j*8),1.97,.54,.77+.122*Math.cos(j*13))
  }
  return true
 }
 // Módulos de ladrillo arena, bandas gruesas de concreto y baranda transparente.
 if(!mats.arena17){
  const m=mats.arena17=mats.clay.clone()
  m.customProgramCacheKey=()=> 'ladrillo-arena-17'
  m.onBeforeCompile=shader=>{
   shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',
    '#include <map_fragment>\n diffuseColor.rgb=vec3(1.0,.685,.454)*clamp(dot(diffuseColor.rgb, vec3(.69,.72,.28))+.075,.105,.86);')
  }
 }
 const ladrillo=0xd9ab83,gris=0xa3a39d
 face('arena17',0xffffff,0,A,L,H-A,.054,2.8)
 const bays=[.54,5.92,10.27,13.71,16.66,20.02,L-.56]
 for(let k=0;k<hi;k++){
  const y=k?Y(k):.3,dy=Y(k+1)-y
  for(let i=0;i<6;i++){
   const x=bays[i],w=bays[i+1]-x,s=x+w*.5,balcon=i===1||i===2||i===4
   if(!k)continue
   const bajo=!balcon?.525:.14,h=dy-bajo-.26
   if(i===3){
    box(ladrillo,s,y+dy/2,.839,w+.016,dy,1.594)
    face('arena17',0xffffff,x,y,w,dy,1.641,2.48)
    box(0x26282a,s,y+1.659,1.688,w-.61,1.976,.112)
    ventana(x+.367,y+.752,w-.734,1.823,1.827,[.81,1.43,1.22,.52][k%4],0x657789)
    metal(s,y+.992,1.842,w-.674,.054,.055)
    metal(s,y+1.659,1.842,.048,1.873,.054)
    metal(s,y+.703,1.817,w-.591,.07,.236)
    if(k>1){
     box(gris,s,y+.105,.87,w+.05,.48,1.77)
     face('cement',0xc6c6c4,x,y-.13,w,.47,1.771,1.91)
     face('solid',0x686a66,x,y-.099,w,.042,1.784)
     face('solid',0xdbdad2,x,y+.284,w,.049,1.784)
    }
    continue
   }
   if(!balcon){
    // Vanos encajados en marcos oscuros. Las persianas se leen desde la acera opuesta.
    const ventanas=i===5?[[1.23,1.17],[4.37,2.79]]:[[1.466,1.91],[4.017,1.74]]
    for(let [offset,ancho] of ventanas){
     const q=x+offset
     box(0x292c2d,q,y+bajo+h*.5,.187,ancho,h+.09,.226)
     const sh=h*[.16,.5,.32,.68,.25][(i+k+Math.round(offset))%5]
     ventana(q-ancho/2+.085,y+bajo,ancho-.17,h,.388,sh,0x434c54)
     metal(q,y+bajo+.294,.411,ancho-.12,.061,.056)
     if(ancho>1.8)metal(q+ancho*.171,y+bajo+h*.5,.412,.05,h,.057)
     metal(q,y+bajo,.363,ancho+.07,.084,.284)
     for(let j of [-1,1])metal(q+j*(ancho-.054)*.5,y+bajo+h/2,.36,.075,h,.218)
    }
    continue
   }
   face('glass',i===1?0x6a7577:0x405865,x+.18,y+bajo,w-.32,h,.17)
   for(let j of [.19,w-.16,w/2])metal(x+j,y+bajo+h/2,.226,.083,h,.11)
   for(let dh of [bajo,bajo+.3,bajo+h])metal(s,y+dh,.219,w-.29,.069,.085)
   if(balcon){
    // El primer voladizo comparte losa con la marquesina de la portería.
    // Un goterón y un canto de remate sustituyen seis listones casi coplanares.
    if(k>1){
     box(gris,s,y+.105,.87,w+.05,.48,1.77)
     face('cement',0xc6c6c4,x,y-.13,w,.47,1.771,1.91)
     face('solid',0x686a66,x,y-.099,w,.042,1.784)
     face('solid',0xdbdad2,x,y+.284,w,.049,1.784)
     if(k<5)luz(s,y-.15,1.04)
    }
    const base=k===1?.197:.345
    face('baranda17',0x769ba6,x+.265,y+base,w-.53,1.33-base,1.65)
    metal(s,y+1.35,1.65,w,.047,.057,aluminio)
    for(let j=1;j<3;j++)metal(x+j*w/3,y+(1.35+base)/2,1.65,.039,1.35-base,.034,aluminio)
    if((i+k)%4===1||i===4&&k===1){
     box(0x51483e,s+.27,y+base+.24,1.08,1.17,.48,.53)
     for(let j=0;j<6;j++){
      const q=s-.3+j*.21
      mataB(q,y+base+.4,1.092,.58,.76+.23*Math.sin(j*1.85))
     }
    }
   }
  }
 }
 for(let s of bays){
  const ancho=s<1||s>L-1?1.13:s===10.27||s===16.66?.61:.535
  if(s>5.5&&s<20.2){
   box(ladrillo,s,(H+4.13)*.5,.841,ancho,H-4.13,1.591)
   face('arena17',0xffffff,s-ancho*.5,4.13,ancho,H-4.13,1.647,2.6)
  }
  box(ladrillo,s,H/2,.244,ancho,H,.483)
  face('arena17',0xffffff,s-ancho*.5,.12,ancho,H-.12,.497,2.6)
 }
 // El vano mide unos 3 m entre jambas. El paño de ladrillo completa los
 // 5,38 m entre predios. Alineación comprobada desde las dos vistas de la 17.
 const puerta=L+3.85,ancho=3.04
 box(0x292829,puerta,1.851,.137,ancho+.15,3.07,.67)
 // Lamas de dos caras con canto inclinado. Alternar la normal produce un
 // reflejo largo en el labio superior y mantiene oscura la cara vertical.
 for(let j=0;j<23;j++){
  const y=.48+j*.128,a=puerta-ancho*.5,d=puerta+ancho*.5
  face('steel',0x20232a,a,y-.047,ancho,.075,.595)
  b.face('steel',[P(a,y+.028,.595),P(a,y+.068,.521),P(d,y+.068,.521),P(d,y+.028,.595)],0x50545a)
 }
 for(const s of [puerta-ancho/2,puerta+ancho/2])metal(s,1.886,.611,.092,3.045,.15,0x16191f)
 box(ladrillo,L+1.149,1.955,.42,2.326,3.42,1.018)
 face('arena17',0xf7f3ef,L-.016,.25,2.33,3.43,.938,2.8)
 box(0x51493d,L+2.32,1.92,.715,.048,3.26,.441)
 box(0x272828,L+2.70,3.424,.545,5.42,.15,1.087)
 box(0x8a8981,L+2.695,3.727,.672,5.426,.589,.769)
 face('cement',0xc1bfb4,L-.011,3.435,5.402,.58,1.064,2.12)
 for(let j=0;j<32;j++)metal(L+.061+j*.168,4.78,.86,.064,1.61,.14)
 for(const h of [4.04,5.53])metal(L+2.70,h,.774,5.39,.079,.08)
 for(let j=0;j<9;j++)metal(L+2.53+j*.343,5.51,-.227,.052,.072,2.26)
 box(0xbbad38,puerta,1.871,.618,.53,.357,.036)
 box(oscuro,puerta,1.86,.638,.256,.067,.018)
 // Persiana en el extremo del paño lateral.
 for(let j=0;j<12;j++)metal(24.39,4.886+j*.151,.523,2.62,.091,.153,0x909599)
 for(let j=0;j<4;j++){
  const s=puerta-.906+j*.57
  for(let i=0;i<12;i++){
   const q=k=>P(s+.131*Math.cos(k*Math.PI/6),3.718+.131*Math.sin(k*Math.PI/6),1.086)
   b.rod('solid',0x31363a,q(i),q(i+1),.018,.018,4)
  }
  metal(s,3.715,1.086,j%2?.134:.032,j%2?.037:.149,.021)
 }
 // Zócalo continuo sobre la recepción con vidrios ahumados y jambas de ladrillo.
 box(gris,c,3.923,.868,L,.368,1.826)
 face('cement',0xbcbdbc,0,3.74,L,.374,1.796,2.67)
 face('solid',0x60605d,0,3.764,L,.047,1.809)
 face('solid',0xd5cabc,0,4.038,L,.066,1.809)
 for(const s of bays)face('solid',0x858786,s,3.819,.022,.214,1.809)
 for(const [x1,x2] of [[.37,4.22],[4.22,7.41],[7.41,12.72],[12.72,16.74],[16.74,21.04],[21.04,L-.4]]){
  const w=x2-x1,s=(x1+x2)*.5
  face('solid',[0x252321,0x655a4b,0x52483b,0x221e1c],x1,.29,w,3.44,.104)
  for(let j=0;j<3;j++){
   const q=x1+.11+j*w/3
   face('solid',j===1?0x605648:0x4b4842,q,.67,w/3-.22,2.01,.165)
   face('solid',0x997e5f,q,2.69,w/3-.22,.045,.179)
  }
  const n=Math.max(2,Math.round(w/1.65))
  for(let j=0;j<n;j++){
   let q=x1+j*w/n
   face('vestibulo17',0x324040,q+.057,.399,w/n-.056,3.25,.38)
   metal(q+.045,2.03,.415,.081,3.34,.129,0x1b2526)
  }
  for(let y of [.42,3.03,3.66])metal(s,y,.412,w,.07,.113,0x171e21)
 }
 // Portería y placa sobre el machón inmediatamente al norte del acceso.
 // Dos puertas de 98 cm y un fijo frente al mesón, con medio metro entre
 // la celosía posterior y la cara de los tiradores.
 box(0x332c25,13.09,1.981,.492,4.35,3.31,.119)
 face('solid',[0x32221c,0x997554,0xb08c61,0x483227],11.07,.45,4.1,3.04,.564)
 for(let j=0;j<19;j++)box(j%3?0x724b30:0x826047,11.17+j*.21,1.98,.604,.094,2.99,.073)
 box(0x665643,14.04,.903,.736,1.73,.735,.172)
 face('cement',0xf2d7ae,13.18,.641,1.721,.59,.83,1.24)
 box(0xb49b77,14.04,1.28,.741,1.84,.067,.213)
 box(0x222222,13.93,1.513,.723,.501,.278,.067)
 box(0x2f3331,13.93,1.346,.724,.078,.075,.055)
 for(let s of [12.078,13.058,14.038]){
  face('vestibulo17',0x404345,s-.479,.52,.959,2.86,.925)
  metal(s-.49,1.957,.928,.048,2.91,.098)
  face('steel',0x656a6d,s-.461,.554,.922,.131,.939)
 }
 metal(13.09,3.4,.935,3.52,.089,.135)
 for(let s of [12.431,12.705]){
  box(0xac8152,s,1.753,1.047,.048,1.121,.057,'steel')
  for(const y of [1.327,2.18])box(0x966e42,s,y,.991,.044,.048,.134,'steel')
 }
 // Citófono empotrado en el machón opuesto a la nomenclatura.
 box(0x242321,11.03,1.828,1.002,.223,.393,.069)
 face('steel',0x837c6c,10.941,1.65,.178,.353,1.042)
 face('solid',0x25292a,10.962,1.862,.136,.097,1.052)
 for(let i=0;i<4;i++)face('solid',0x302f2d,10.968,1.692+.026*i,.124,.011,1.052)
 for(let s of [11.03,15.14]){
  pilar(s,.34,3.44,.646,.849,.538,ladrillo)
  face('arena17',0xffffff,s-.324,.34,.647,3.46,.973,2.65)
 }
 for(let j=0;j<3;j++){
  const z=1.27+(2.45-j*.63)/2
  box(0x949690,13.09,.329+j*.078,1.27,3.77,.1,2.45-j*.63)
  face('solid',0x565957,11.215,.318+j*.078,3.75,.035,z+.014)
  box(0xbfbdb3,13.09,.37+j*.078,z,3.8,.026,.069)
  for(let t of [.061,.109])b.face('solid',[P(11.23,.385+j*.078,z-t),P(11.23,.385+j*.078,z-t-.018),P(14.95,.385+j*.078,z-t-.018),P(14.95,.385+j*.078,z-t)],0x626662)
 }
 for(const s of [11.47,14.73]){
  metal(s,1.979,.989,.045,2.87,.093)
  box(0x403a30,s,3.372,.979,.28,.085,.132)
 }
 for(let j=0;j<11;j++)if(j<4||j>6)luz(.94+2.36*j,3.723,1.22)
 for(let j=0;j<8;j++)box(j%3?0x8a6140:0x765435,13.09,3.712,.653+j*.141,4.98,.061,.132)
 for(let j=0;j<5;j++)luz(11.57+j*.744,3.669,1.497)
 // Insignia circular y nomenclatura de la portería.
 for(let k=0;k<14;k++){
  const q=i=>P(15.14+.142*Math.cos(i*Math.PI/7),2.61+.142*Math.sin(i*Math.PI/7),1.001)
  b.rod('solid',0x312f2a,q(k),q(k+1),.028,.028,4)
 }
 b.rod('solid',0x4f4c46,P(15.14,2.61,.996),P(15.14,2.61,1.026),.056,.056,8)
 sign('Cra. 17','#c7a784','#282425',...P(15.14,2.197,.999),.57,.21,ang+Math.PI,'bold',.62)
 sign('93 A  •  44','#c7a784','#282425',...P(15.14,1.972,.999),.612,.202,ang+Math.PI,'bold',.53)
 return true
}

export function espacioOccidente({b,circle,pad}){
 let semilla=21201
 const rnd=()=>((semilla=Math.imul(semilla,1664525)+1013904223>>>0)/4294967296)
 const bloque=(c,x,y,z,w,h,d)=>b.box('solid',c,x,y,z,w,h,d)
 const normal=[0,1,0],normales=[normal,normal,normal,normal]
 // Arbustos podados. Las caras de hojas dejan ver el borde de ladrillo entre las plantas.
 const mata=(x,y,z,r,h,c,n=9)=>{
  const u=[0,0,1,0,1,1,0,1]
  for(let j=0;j<n;j++){
   const a=j*2.4,cs=Math.cos(a),sn=Math.sin(a),t=rnd()*.66
   const l=r*(1.06-t*.58),alto=h*(1-t*t*.69)*(.93+rnd()*.19)
   const X=x+t*r*sn,Z=z-t*r*cs,dx=l*cs,dz=l*sn
   const puntos=[[X-dx,y,Z-dz],[X+dx,y,Z+dz],[X+dx*.59,y+alto,Z+dz*.59],[X-dx*.59,y+alto,Z-dz*.59]]
   b.face(j%3?'ash':'oak',puntos,[0x3a5331,0x405731,c,c],u,normales)
  }
 }
 const borde=(x,z,w,d,H,c,ladrillo=false)=>{
  bloque(c,x,(H+.24)/2,z,w,H-.24,d)
  bloque(ladrillo?0x946d53:0x777e87,x,H,z,w+.08,.064,d+.08)
  bloque(0x514734,x,H+.048,z,w-.19,.063,d-.19)
  if(ladrillo){
   const X=x-w*.5-.013
   b.face('brick',[[X,.28,z+d/2],[X,H,z+d/2],[X,H,z-d/2],[X,.28,z-d/2]],0xf1d6b9,[0,0,0,.14,d/3.68,.14,d/3.68,0])
  }
  for(let i=-w*.5+.33;i<w/2;i+=.63)for(let j=-d*.5+.35;j<d*.5;j+=.68)circle(x+i,z+j,.327)
 }
 // Calle 93. Jardines de piedra negra y setos de borde frente a los ventanales.
 // El borde de calle sigue la pendiente en planta de la 93.
 const extremo=x=>[x,.319,x*.0105-4.022]
 const acera93=[extremo(-73.705),extremo(-14.295),[-14.295,.319,-9.05],[-73.705,.319,-9.05]]
 b.face('paving',acera93,0xe3e0db,acera93.flatMap(([x,,z])=>[x/3.45,-z/3.45]))
 for(const [x,w,z,d] of [[-55.9,5.46,-7.68,2.02],[-47.3,4.42,-7.68,1.95],[-34.7,4.77,-6.96,1.11]]){
  borde(x,z,w,d,.463,0x242a2e)
  for(let s=.26;s<w-.16;s+=.31){
   mata(x-w/2+s,.505,z+d*.5-.28,.27,.33,0xe2e768,5)
   mata(x-w/2+s,.512,z-.15,.43,.57+rnd()*.23,0x83ac56,6)
  }
  for(let k of [-1,1]){
   bloque(0x222626,x+k*(w*.5-.28),.669,z+.17,.17,.27,.165)
   b.box('warm',0xffe3a8,x+k*(w*.5-.28),.81,z+.17,.13,.039,.129)
  }
 }
 if(!mats.losa17){
  const m=mats.losa17=mats.cement.clone()
  m.customProgramCacheKey=()=> 'losa-gris-17-v63'
  m.onBeforeCompile=shader=>{
   // Oclusión suave en la base de las jardineras y bajo la losa volada.
   // Se evalúa sobre los mismos vértices de la acera, incluso en pendientes.
   shader.vertexShader='varying vec2 suelo17;\n'+shader.vertexShader.replace('#include <begin_vertex>',
    '#include <begin_vertex>\n suelo17=position.xz;')
   shader.fragmentShader='varying vec2 suelo17;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
    #include <map_fragment>
    vec2 a17=abs(suelo17+vec2(79.52,152.91))-vec2(.96,6.84);
    vec2 b17=abs(suelo17+vec2(79.965,169.47))-vec2(1.91,3.355);
    vec2 c17=abs(suelo17+vec2(79.53,134.12))-vec2(.97,3.17);
    vec2 f17=abs(suelo17+vec2(80.42,194.51))-vec2(.73,3.9);
    vec2 g17=abs(suelo17+vec2(80.33,210.33))-vec2(.71,4.815);
    float d17=min(length(max(a17,0.)),min(length(max(b17,0.)),length(max(c17,0.))));
    d17=min(d17,min(length(max(f17,0.)),length(max(g17,0.))));
    float e17=.57+.43*smoothstep(0.,.56,d17);
    e17*=1.-.35*smoothstep(-80.65,-78.9,suelo17.x);
    // Las juntas siguen el sardinel inclinado y se atenúan por debajo de un píxel.
    float acera17=-85.67-.013*(suelo17.y+115.);
    vec2 baldosa17=vec2(5.*(suelo17.x-acera17)/(-77.66-acera17),(suelo17.y+206.38)/1.33);
    vec2 ancho17=max(fwidth(baldosa17),vec2(.001));
    vec2 linea17=abs(fract(baldosa17+.5)-.5);
    vec2 junta17=clamp((.005+ancho17*.5-linea17)/ancho17,vec2(0.),min(vec2(1.),.01/ancho17));
    e17*=1.-.39*max(junta17.x,junta17.y);
    float aa17=min(.22,length(fwidth(suelo17))*4.7);
    if(suelo17.x> -82.41&&abs(suelo17.y+161.47)<1.63){
     vec2 uv17=suelo17*vec2(4.65,6.4);
     uv17.y+=.5*mod(floor(uv17.x),2.);
     float hueco17=length(fract(uv17)-.5);
     e17*=.47+.53*smoothstep(.19-aa17,.28+aa17,hueco17);
    }
    float r17=dot(diffuseColor.rgb,vec3(.36,.62,.24));
    diffuseColor.rgb=vec3(.985,1.,1.015)*e17*clamp(r17+.051,.13,.61);
   `)
  }
 }
 // Losetas grises de concreto. Juntas de dilatación y tapas de servicios.
 const bordeVia=z=>-89.52-.013*(z+115)+3.85
 const plano=(x1,x2,z1,z2,y1,y2,c)=>{
  const p=[[x1,y1,z2],[x2,y2,z2],[x2,y2,z1],[x1,y1,z1]]
  b.face('losa17',p,c,[x1*.53,z2*.53,x2*.53,z2*.53,x2*.53,z1*.53,x1*.53,z1*.53])
 }
 for(let i=-8;i<65;i++){
  const z=-206.38+i*1.33
  const rebaje=i>=31&&i<=36
  const p=(z,j)=>[bordeVia(z)+(-77.66-bordeVia(z))*j/5,.316,z]
  for(let j=0;j<5;j++){
   if(!j&&rebaje)continue
   const c=[0xd6d6d4,0xd2d2d1,0xcacccf,0xd9d8d5][(j*41+i*13+i*j)&3]
   const puntos=[p(z+1.33,j),p(z+1.33,j+1),p(z,j+1),p(z,j)]
   b.face('losa17',puntos,c,puntos.flatMap(([x,,z])=>[x*.53,z*.53]))
  }
 }
 // Tres piezas del sardinel se sustituyen por un vado con hombros en rampa.
 const acceso=[[-164.6,.331],[-163.4,.331],[-163.05,.193],[-159.89,.193],[-159.54,.331],[-157.4,.331]]
 for(let j=1;j<acceso.length;j++){
  const [a,h]=acceso[j-1],[d,H]=acceso[j]
  const p=(z,y,t)=>[bordeVia(z)+t,y,z]
  const A=p(a,h,-.19),B=p(d,H,-.19),C=p(d,H,.016),D=p(a,h,.016)
  b.face('solid',[A,p(a,.145,-.19),p(d,.145,-.19),B],0x94918b)
  b.face('solid',[A,B,C,D],0xb8b4aa)
  b.face('losa17',[D,C,p(d,.316,1.07),p(a,.316,1.07)],0xd1d0cb,[0,0,0,(d-a)*.5,.51,(d-a)*.5,.51,0])
  const q=z=>p(z,.316,(-77.66-bordeVia(z))/5)
  const resto=[p(a,.316,1.07),p(d,.316,1.07),q(d),q(a)]
  b.face('losa17',resto,0xd2d2ce,resto.flatMap(([x,y,z])=>[x*.53,z*.53]))
 }
 for(let [a,d] of [[-165.15,-164.6],[-157.4,-157.17]]){
  const p=(z,j)=>[bordeVia(z)+(-77.66-bordeVia(z))*j/5,.316,z]
  const puntos=[p(d,0),p(d,1),p(a,1),p(a,0)]
  b.face('losa17',puntos,0xd2d2ce,puntos.flatMap(([x,,z])=>[x*.53,z*.53]))
 }
 for(let [x,z] of [[-82.9,-148.1],[-82.9,-149.0],[-83.8,-154.3],[-81.96,-172.46],[-82.68,-140.05],[-82.62,-165.24],[-82.58,-184.62],[-82.66,-197.51]]){
  bloque(0x666761,x,.319,z,.706,.017,.765)
  pad('solid',0x989b95,x,z,.647,.71,.334)
  for(let s of [-1,1])pad('solid',0x40443e,x+s*.19,z,.035,.091,.338)
  for(let j=-2;j<=2;j++)pad('solid',0x8e928f,x,z+.113*j,.247,.014,.338)
 }
 // Alcorque del cerezo del inventario. Rejilla a ras de loseta en dos mitades.
 {
  const x=-83.19,z=-150.63
  pad('solid',0x64605a,x,z,1.21,1.32,.325)
  pad('old',0x8c7150,x,z,1.105,1.217,.332,.79)
  for(const lado of [-1,1]){
   pad('solid',0x4d5150,x+lado*.436,z,.271,1.211,.338)
   pad('solid',0x4d5150,x,z+lado*.461,.602,.293,.338)
   for(let i=-5;i<=5;i++){
    pad('solid',0x272929,x+lado*.435,z+i*.105,.187,.043,.343)
    pad('solid',0x272929,x+i*.05,z+lado*.459,.026,.208,.343)
   }
  }
 }
 for(let [z,d] of [[-161.47,3.26],[-187.72,3.9]]){
  const x1=bordeVia(z)+(z>-170?1.08:.14)
  plano(x1,-82.41,z-d/2,z+d/2,.324,.332,0xbabbb9)
  const fin=.482
  const nivel=x=>.332+(fin-.332)*(x+82.41)/4.94
  plano(-82.41,-77.47,z-d/2,z+d/2,.332,fin,0xadb1b4)
  for(let x=-82.19;x< -77.52;x+=.215)bloque(0x777c7f,x,nivel(x)+.003,z,.017,.006,d)
  for(let lado of [-1,1]){
   const Z=z+lado*d/2
   plano(-82.41,-77.47,Z-.063,Z+.063,.339,fin+.007,0xcccccc)
   b.face('solid',[[-82.41,.323,Z],[-77.47,.323,Z],[-77.47,fin,Z],[-82.41,.332,Z]],0x92949a)
  }
  for(const j of [-1,1])bloque(0x8c8d88,(x1-77.7)*.5,.326,z+j*d*.5,-77.7-x1,.016,.033)
  for(let k=-d/2;k<d/2;k+=.293)bloque(0x898a86,(x1-82.41)*.5,.334,z+k,-x1-82.41,.007,.019)
 }
 // Tapa circular sobre la losa del acceso y canal al pie del portón.
 const aro=(j,r,y)=>[-83.33+r*Math.cos(j*Math.PI/10),y,-161.18-r*Math.sin(j*Math.PI/10)]
 for(let j=0;j<20;j++){
  b.face('solid',[aro(j,.302,.342),aro(j+1,.302,.342),aro(j+1,.239,.342),aro(j,.239,.342)],0x737777)
  b.face('solid',[aro(j,.239,.34),aro(j+1,.239,.34),aro(0,0,.34)],0xacaba5)
 }
 bloque(0x343535,-78.81,.451,-161.47,.124,.019,3.04)
 for(let j=0;j<32;j++)bloque(0x74746e,-78.81,.465,-162.94+j*.095,.131,.012,.036)
 // El portón queda cerrado al movimiento del personaje.
 for(let j=0;j<13;j++)circle(-78.37,-162.88+j*.432,.19)
 for(let j=0;j<4;j++)circle(-78.65,-159.79+j*.55,.19)
 for(const [x,z,w,d] of [[-79.53,-134.12,1.94,6.34],[-79.52,-152.91,1.92,13.68],[-75.45,-162.14,4.21,1.36],[-80.42,-194.51,1.46,7.8],[-80.33,-210.33,1.42,9.63]]){
  borde(x,z,w,d,.617,0xa0775b,true)
  for(let a=.46;a<d;a+=.56){
   mata(x-w*.26,.67,z-d/2+a,.59,.56+rnd()*.18,0xb2cb68,7)
   mata(x+w*.16,.67,z-d/2+a,.62,.87+rnd()*.28,0x769850,8)
  }
  for(let a=1;a<d-.49;a+=2.52){
   const radio=.75+rnd()*.243,zc=z-d/2+a,altura=.98+rnd()*.27
   // Cúpula de hojas pequeñas, con capas horizontales para que la silueta quede redondeada.
   for(let j=0;j<4;j++){
    const t=j/4
    const p=radio*Math.sqrt(1-t*t)
    mata(x,.72+t*altura,zc,p,altura*(.61-.24*t),j<2?0x8fa052:0xb4cf76,11)
   }
   for(let j=0;j<11;j++){
    const t=j*2.4
    mata(x+radio*.61*Math.cos(t),.97,zc+radio*.61*Math.sin(t),.332,.475+rnd()*.129,0x8fa752,5)
   }
  }
 }
 // Capas irregulares de hoja. Se evita un núcleo sólido visible entre las ramas.
 const copa=(x,y,z,r,h,c)=>{
  for(let j=0;j<5;j++){
   const t=j/5,a=t*5.1
   const w=r*(.89-.73*t*t)
   mata(x+r*.13*Math.sin(a),y-.62*h+t*h*1.16,z+.14*r*Math.cos(a),w,.78*h*(1-.43*t),c,10)
  }
  for(let j=0;j<9;j++){
   const a=j*2.4
   mata(x+r*.51*Math.cos(a),y-.55*h+.12*Math.sin(a),z+r*.55*Math.sin(a),r*.47,h*(.72+.25*Math.cos(a)),0x859968,5)
  }
 }
 for(const [z,d] of [[-152.91,13.61],[-134.29,6.07]]){
  for(let a=1.19;a<d-.45;a+=2.67){
   const r=.72+rnd()*.18
   copa(-79.77,1.15+rnd()*.19,z+a-d*.5,r,r*1.02,[0x859c58,0x52773d,0x869f69][Math.floor(rnd()*3)])
  }
 }
 for(const [z,t] of [[-158.5,-.27],[-155.9,-.54],[-152.89,.71],[-134.65,-.59],[-165.4,.62]]){
  const x=z===-165.4?-95.55:-79.92
  const alt=z===-165.4?4.41:6.38
  b.rod('trunk',0xdec7a1,[x,.28,z],[x-.64,alt,z+t],.106,.064,7)
  for(let j of [-1,1]){
   b.rod('trunk',0xcbb697,[x-.35,alt*.61,z+.53*t],[x-.69,alt+.13,z+t+j*.89],.051,.021,6)
   mata(x-.68,alt-.54,z+t+j*.74,1.98,1.78,0x95ac72,13)
   const q=[x-1.62,alt+.36,z+t+j*1.51]
   b.rod('trunk',0xcbb697,[x-.53,alt*.81,z+.77*t],q,.042,.016,5)
   mata(q[0],q[1]-.39,q[2],1.57,1.58,0x9cae78,12)
  }
  mata(x-.67,alt+.14,z+t,1.59,2.08,0x97b079,16)
 }
 // El jardín bajo del edificio gris combina grava, losetas y coníferas separadas.
 borde(-79.965,-169.47,3.82,6.71,.762,0x818e9e)
 pad('paving',0xc5b598,-79.97,-169.47,3.69,6.56,.869,1.32)
 for(let k=0;k<9;k++)bloque(0x84949e,-81.023+.176*Math.sin(k*.77),.894,-172.21+.69*k,.41,.048,.536)
 for(let z=-172.58;z< -166.21;z+=.37)mata(-81.58,.864,z,.206,.183+rnd()*.164,0xafbd73,4)
 for(let [x,z,r,h] of [[-79.94,-171.43,.723,1.935],[-79.49,-167.38,.419,1.256],[-78.88,-172.24,.327,.912]]){
  b.rod('trunk',0xb79363,[x,.86,z],[x,1.29,z],.054,.041,6)
  for(let j=0;j<5;j++)mata(x,.891+h*.163*j,z,r*(1-j*.164),h*.364,j>2?0x75913f:0x4d712f,9)
 }
 copa(-78.84,1.39,-169.892,.85,.827,0x819580)
 for(let k=0;k<10;k++)mata(-79.96+rnd()*.7,.872,-172.55+.588*k,.364,.49+rnd()*.25,0x849556,6)
 for(const z of [-172.94,-184.33,-188.36]){
  b.rod('solid',0x262930,[-81.721,.324,z],[-81.721,3.528,z],.054,.047,6)
  for(let i=0;i<5;i++){
   const r=j=>Math.max(.002,.17*Math.sin(j*Math.PI/5))
   b.rod('solid',0xd1d6db,[-81.721,3.472+i*.068,z],[-81.721,3.54+i*.068,z],r(i),r(i+1),9)
  }
  circle(-81.721,z,.087)
 }
 pad('paving',0xaf7966,-79.84,-178.12,4.514,10.27,.329,1.413)
 for(let z=-182.97;z< -173;z+=.346)bloque(0x926755,-79.85,.331,z,4.51,.006,.012)
 for(let j=0;j<12;j++)bloque(0x936d5b,-81.886+j*.368,.331,-178.12,.013,.006,10.18)
 for(let j=0;j<92;j++){
  const z=-172.65+6.32*rnd(),x=-80.62+2.36*rnd()
  bloque(j%4?0x9a8367:0xc5b08f,x,.875,z,.092,.046,.072)
 }
 for(let j=0;j<4;j++)copa(-78.75+.22*Math.sin(j),1.39,-170.86+.72*j,.627,.784,0x879876)


 // Cables combados, crucetas y follaje del costado en obra.
 const linea=(x,y,z,X,Y,Z,caida,r)=>{
  const p=t=>[x+t*(X-x),y+t*(Y-y)-4*t*(1-t)*caida,z+t*(Z-z)]
  for(let i=0;i<7;i++)b.rod('hilo',0x343a40,p(i/7),p((i+1)/7),r,r,4)
 }
 for(let z of [-160,-188,-216]){
  b.rod('solid',0x807d72,[-93.86,.26,z],[-93.86,9.72,z],.154,.092,7)
  circle(-93.86,z,.145)
  bloque(0x726f69,-93.21,9.62,z,2.29,.083,.113)
  for(let j=0;j<3;j++){
   let x=-94.08+.892*j
   bloque(0x454543,x,9.728,z,.097,.176,.096)
   linea(x,9.76,z,x,9.76,z+28,.524,.018)
  }
  for(let j=0;j<2;j++)linea(-93.78,6.54+.184*j,z,-93.78,6.54+.184*j,z+28,.687,.019)
 }
 for(let y of [6.4,6.57])linea(-93.9,y,-160,-80.594,y+.81,-168.904,.659,.016)
 for(let [x,z,h] of [[-95.4,-181.72,6.1],[-96.35,-187.9,5.4],[-95.52,-199.63,5.77],[-97.9,-208.9,6.752]]){
  b.rod('trunk',0xd0b991,[x,.29,z],[x-.49,h,z+.26],.17,.085,7)
  circle(x,z,.179)
  for(let i=0;i<4;i++){
   const a=i*2.4,X=x+1.33*Math.sin(a),Z=z+1.41*Math.cos(a)
   b.rod('trunk',0xc5ae98,[x-.263,h*.58,z],[X,h+.74,Z],.081,.039,6)
   copa(X,h+rnd(),Z,2.29,2.32,0x809961)
  }
 }
 // Cerramiento provisional del costado occidental y cinta entre los delineadores.
 for(let j=0;j<12;j++){
  const z=-174.43+j*2.05
  bloque(j%4?0x434a51:0x535455,-96.22,1.597,z,.084,2.58,2.058)
  bloque(0x93918c,-96.165,1.61,z-.984,.072,2.717,.08)
 }
 // Tierra expuesta junto al sardinel, con adoquines levantados y tablones de la obra.
 for(let j=0;j<12;j++){
  const z=-179.51+j*2.34,x=bordeVia(z)-8.292
  pad('old',j%3?0x927454:0xb3936f,x,z,.89,2.344,.324,.827,-.013)
  for(let k=0;k<6;k++){
   const w=.11+rnd()*.21
   b.box('solid',k%3?0x978065:0x716455,x+.64*rnd()-.32,.339,z+rnd()*2.28-1.14,w,.088*rnd()+.037,w*.75,rnd()*2.2)
  }
 }
 for(let j=0;j<3;j++)bloque(0x97846c,-95.88,.411+j*.104,-161.64,.424,.092,2.24)
 // Delimitadores temporales del andén occidental.
 for(let j=0;j<10;j++){
  const z=-179.36+j*2.75,x=bordeVia(z)-7.94-.12*Math.cos(j)
  if(j<9)for(let y of [.83,1.27])linea(x,y,z,bordeVia(z+2.75)-7.94-.12*Math.cos(j+1),y,z+2.75,.113,.012)
  bloque(0x303236,x,.351,z,.328,.108,.342)
  b.rod('solid',0xe5702e,[x,.37,z],[x,1.34,z],.055,.042,6)
  for(const y of [1,1.18])b.rod('solid',0xeee9db,[x,y,z],[x,y+.085,z],.057,.054,6)
 }
 // Seto corrido junto al sardinel, con pequeñas interrupciones para los accesos.
 for(const [z,d] of [[-151.94,11.87],[-134.73,7.1],[-195.7,7.75]]){
  const tramos=Math.ceil(d/1.4)
  for(let j=0;j<tramos;j++){
   const w=d/tramos,Z=z+(j+.5)*w-d*.5,x=bordeVia(Z)+.37
   bloque(0x544d3c,x,.322,Z,.657,.031,w+.005)
   bloque(0x92938c,x+.356,.337,Z,.067,.055,w)
  }
  for(let a=.097;a<d;a+=.141){
   const Z=z-d/2+a,x=bordeVia(Z)+.42
   mata(x+rnd()*.235-.134,.33,Z,.36,.24+rnd()*.158,0x769246,5)
  }
 }
 // Vegetación de porte bajo a lo largo del borde de ladrillo.
 for(let [start,end] of [[-159.69,-146.12],[-137,-131.28]]){
  for(let z=start;z<end;z+=.175){
   const x=z< -161?-80.56:-80.36
   mata(x,.628,z,.382,.46+rnd()*.216,0xb5c678,5)
  }
 }
 // Señal inclinada de prohibido parquear.
 const posteX=-84.157
 const Q=(u,v,d)=>[posteX+u*.901+v*.434,.346+v*.901-u*.434,-169.55+d]
 b.rod('steel',0xb0b2ac,Q(0,0,0),Q(0,2.89,0),.044,.047,7)
 circle(posteX,-169.55,.073)
 for(let k=0;k<28;k++){
  const q=(i,r)=>Q(r*Math.cos(i*Math.PI/14),2.664+r*Math.sin(i*Math.PI/14),.061)
  b.face('solid',[q(k,.393),q(k+1,.393),q(k+1,.325),q(k,.325)],0xb02124)
  b.face('solid',[q(k,.325),q(k+1,.325),q(0,0)],0xe2e1d8)
 }
 for(let [x,y,X,Y] of [[-.088,-.213,-.088,.218],[-.088,.2,.074,.2],[.074,.2,.137,.139],[.137,.139,.137,.067],[.137,.067,.068,.012],[.068,.012,-.082,.012]]){
  b.rod('solid',0x161b20,Q(x,2.664+y,.089),Q(X,2.664+Y,.089),.033,.033,6)
 }
 b.rod('solid',0xb02124,Q(-.257,2.922,.129),Q(.257,2.406,.129),.029,.03,6)
}
