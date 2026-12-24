import {grafica} from './frentes.js'

// Calle 93B. Aristas y retranqueos de barrio.json (Catastro). La ortofoto
// urbana 2025 permite distinguir cubiertas y volúmenes bajos. Los acabados
// mantienen el ritmo de los costados ya modelados. Las plantas bajas sin
// referencia frontal son interpretaciones sin rótulos ni usos comerciales.
const marco=0x303537, sombra=0x26282b, piedra=0xc4b9a5
const tonos=[0x354852,0x3d505b,0x48535a,0x2e3d47]
const frentes=new Set([11002,11003,12023,13013,13014,13024])

export function detalleNorte({id,lo,hi,L,ang,midX,midZ,Y,P,box,face,b,sign},mobile){
 const orientacion=Math.cos(ang)
 if(!frentes.has(id)||L<7||Math.abs(orientacion)<.992)return false
 if(orientacion<0?midZ< -242||midZ> -238:midZ< -218||midZ> -214)return false
 const c=L/2,H=Y(hi)
 const placa=(s,y,w,h,color,o=.125,mat='solid')=>face(mat,color,s-w/2,y,w,h,o)
 const linea=(y,h,color,o=.17,s=c,w=L-.012)=>placa(s,y-h/2,w,h,color,o)
 const vidrio=(s,y,w,h,tinte,o=.14)=>placa(s,y,w,h,tonos[tinte%4],o,'glass')
 // Los tramos entre machones conservan las tres caras expuestas. El
 // fondo y los extremos entran en los paños y en los pilares existentes.
 const banda=(s,y,w,h,o,color)=>{
  const a=s-w/2,d=s+w/2,arriba=y+h/2,abajo=y-h/2
  placa(s,abajo,w,h,color,o)
  b.face('solid',[P(a,arriba,o),P(a,arriba,.06),P(d,arriba,.06),P(d,arriba,o)],color)
  b.face('solid',[P(a,abajo,.06),P(a,abajo,o),P(d,abajo,o),P(d,abajo,.06)],color)
 }
 const rotulo=(text,s,y,o,w,h,bg,fg)=>sign(text,bg,fg,...P(s,y,o),w,h,ang+Math.PI)
 const umbral=(s,w,vuelo,alto=.38)=>{
  const a=s-w*.5,d=s+w*.5
  b.face('paving',[P(d,alto,.01),P(d,.327,vuelo),P(a,.327,vuelo),P(a,alto,.01)],0xc5beb1,[w*.5,0,w*.5,1,0,1,0,0])
  for(const t of [.24,.61]){
   const o=vuelo*t,y=alto+(.327-alto)*t+.007
   b.face('solid',[P(d,y,o),P(d,y-.001,o+.018),P(a,y-.001,o+.018),P(a,y,o)],0x99958b)
  }
 }
 const puerta=(s,w,alto,o)=>{
  // Un fondo oscuro y dos retornos hacen visible el espesor desde el andén.
  box(sombra,s,(alto+.36)/2,o-.12,w+.26,alto-.31,.25)
  for(const k of [-1,1]){
   vidrio(s+k*w*.245,.39,w*.46,alto-.53,0,o+.023)
   box(marco,s+k*(w*.5+.06),(alto+.35)/2,o+.05,.101,alto-.32,.178)
   box(0x8b918d,s+k*.126,1.427,o+.107,.031,.59,.062,'steel')
  }
  placa(s,.39,.053,alto-.53,marco,o+.07)
  box(0x555653,s,alto-.035,o+.095,w+.21,.09,.29)
 }
 const luz=(s,y,o,w=.55)=>{
  box(0x3c3a37,s,y,o,w+.1,.061,.131)
  placa(s,y-.043,w,.03,0xffdca4,o+.07,'warm')
 }
 if(id===11003||id===11002){
  if(lo)return false
  const torre=id===11003
  if(torre?midX<5||midX>8:midX<19||midX>22)return false
  // Los dos cuerpos son contiguos en planta. Sobre 93B se leen por separado:
  // bandas corridas en el más próximo a la 16 y balcones entre machones al este.
  const borde=.32,vuelo=torre?.52:.79,n=torre?4:5,paso=(L-2*borde)/n
  const enchape=torre?0xbead97:0xcab69e
  face(torre?'cement':'clay',torre?0xaf9e8c:0xded7c6,0,.17,L,H-.17,.044,torre?3.5:2.42)
  const vano=torre?1:3
  for(let j=0;j<n;j++){
   const s=borde+(j+.5)*paso,w=paso-.37
   if(j===vano){
    puerta(s,w-.42,3.23,.251)
    box(enchape,s,3.36,.475,w+.2,.162,.962)
    luz(s,3.254,.8,.89)
    umbral(s,w+.28,1.5)
   }else if(!torre&&j===4){
    placa(s,.345,w,2.64,0x2a2c2c,.211)
    for(let k=0;k<12;k++)linea(.44+k*.207,.036,0x5c5750,.226,s,w-.043)
    box(0xa79882,s,3.052,.275,w+.185,.21,.493)
    umbral(s,w+.064,1.23)
   }else{
    vidrio(s,.594,w,2.435,j,.193)
    placa(s,.594,.058,2.435,marco,.212)
    box(0x867b6b,s,.49,.19,w+.107,.273,.372)
    linea(2.68,.052,marco,.212,s,w)
    if(!mobile)linea(1.16,.036,0x8b8d85,.214,s,w-.11)
   }
  }
  box(enchape,c,3.65,.279,L,.376,.556)
  box(0x807b73,c,.284,.088,L,.245,.185)
  for(let j=0;j<=n;j++){
   const s=borde+j*paso
   box(enchape,s,(H+.34)/2,.306,torre?.46:.41,H-.34,.573)
  }
  for(let f=1;f<hi;f++){
   const y=Y(f),dy=Y(f+1)-y
   const antepecho=torre?.33:.67,alto=dy-antepecho-.36
   for(let j=0;j<n;j++){
    const s=borde+(j+.5)*paso,w=paso-(torre?.49:.47)
    placa(s,y+antepecho-.04,w+.07,alto+.075,sombra,.102)
    vidrio(s,y+antepecho,w,alto,j+f,.157)
    placa(s,y+antepecho,.054,alto,marco,.19)
    if(!mobile&&j%2===0)linea(y+antepecho+alto*.74,.046,marco,.199,s,w)
    if(!torre){
     banda(s,y+.327,w+.008,.54,.755,0xb5a084)
     linea(y+.59,.062,0xd2bea6,vuelo,s,w+.049)
    }
   }
   banda(c,y+.16,L,.289,vuelo,enchape)
   linea(y+.034,.042,0x766e61,vuelo)
  }
  box(0xc0b39e,c,H+.112,.24,L,.243,.52)
  // Las unidades de cubierta se apoyan dentro del rectángulo catastral;
  // su posición sigue los dos recintos visibles en la toma superior.
  box(0x827e75,c,H+.572,-5.1,L*.58,1.15,3.22)
  box(0xa6a094,c,H+1.158,-5.1,L*.61,.177,3.42)
  for(const k of [-1,1])placa(c+k*L*.137,H+.33,1.59,.624,0x4e514f,-3.469)
  return true
 }
 if(id===13024&&midX>15&&midX<20){
  const n=lo?4:5,paso=L/n
  const compacto=0xc2bfb4
  if(!lo){
   // El tramo junto a la 16 queda fuera del portal que mira a la carrera.
   const s=L*.69,w=L*.354
   face('cement',0xb7b1a5,0,.16,L,H-.16,.047,2.9)
   placa(s,.34,w,2.69,0x343738,.116)
   for(let j=0;j<15;j++)linea(.413+j*.161,.043,0x56595a,.141,s,w-.104)
   umbral(s,w,1.28)
   vidrio(L*.271,.45,L*.389,2.51,1,.189)
   for(const x of [L*.155,L*.27,L*.385])placa(x,.45,.056,2.51,marco,.227)
   puerta(L*.25,1.75,2.86,.248)
   luz(L*.25,3.123,.393)
   for(const x of [L*.052,L*.461,L*.909])box(compacto,x,1.732,.264,.43,3.12,.52)
   box(0xb2aea5,c,3.396,.409,L,.343,.854)
   return true
  }
  for(let f=lo;f<hi;f++){
   const y=Y(f),h=Y(f+1)-y
   vidrio(c,y+.91,L-.31,h-1.01,f,.167)
   for(let j=0;j<n;j++){
    const s=paso*(j+.5)
    placa(s,y+.91,paso*.86,.23,0x525b61,.188)
    placa(paso*j+.16,y+.88,.055,h-.92,marco,.217)
    if(!mobile)placa(s,y+1.14,.033,h-1.26,0x414747,.206)
   }
   banda(c,y+.461,L,.925,.571,compacto)
   linea(y+.905,.061,0xe0dcd1,.598)
  }
  for(const s of [.212,L-.212])box(0xbbb7ac,s,(H+Y(lo))*.5,.294,.436,H-Y(lo),.63)
  box(0xd8d3c7,c,H+.09,.288,L,.21,.654)
  return true
 }
 if(id===13013||id===13014){
  if(lo||hi!==1||midX<29||midX>58)return false
  const verja=id===13014,perros=L<10
  const zocalo=verja?0x78766f:perros?0x7ca598:0x80776c
  const pared=verja?0xd5d0c4:perros?0xa1c8b7:0xaaa196
  face(verja||perros?'cement':'clay',pared,0,.16,L,H-.16,.041,verja?3.5:2.34)
  const n=perros?2:verja?4:3,paso=L/n
  for(let j=0;j<n;j++){
   const s=paso*(j+.5),w=paso-.33
   if(verja&&j===0){
    // El garaje de persiana oscura queda primero al este de los locales.
    placa(s,.349,w,2.76,0x25262a,.146)
    for(let k=0;k<16;k++)linea(.408+k*.167,.029,0x414247,.167,s,w-.065)
    for(const k of [-1,1])box(0xe2ded5,s+k*w*.496,1.72,.185,.107,2.79,.243)
    box(0xb9b5ad,s,3.15,.201,w+.261,.154,.307)
    placa(s,.453,.039,2.34,0x343437,.193)
    grafica(rotulo('GARAJE NO PARQUEAR',s,2.721,.205,1.35,.141,'#262628','#f0efec'),null,(g,w,t)=>
     t('GARAJE NO PARQUEAR',w/2,57,68,'#e9e7df'))
    umbral(s,w+.04,1.41)
   }else if((verja&&j===2)||(!verja&&j===1)){
    puerta(s,Math.min(w-.38,2.1),2.91,.274)
    umbral(s,Math.min(w-.21,2.28),1.13)
    luz(s,3.041,.43)
   }else if(verja){
    placa(s,.37,w,2.587,0x2d3030,.134)
    for(let k=0;k<12;k++)placa(s+w*((k+.5)/12-.5),.41,.049,2.49,0x55544f,.201)
    for(const y of [.474,1.11,2.834])linea(y,.055,0x68665d,.229,s,w)
   }else if(perros){
    placa(s,.425,w,2.455,0xd0d0c6,.181)
    for(let j=0;j<14;j++)linea(.477+j*.168,.024,0xf1eee4,.207,s,w-.063)
    box(0xe4e6dd,s,.371,.188,w,.084,.133)
   }else{
    vidrio(s,.566,w,2.31,j,.185)
    for(const k of [-1,0,1])placa(s+k*(w*.5-.022),.551,.055,2.321,marco,.215)
    box(zocalo,s,.448,.178,w+.07,.225,.359)
    linea(2.557,.057,marco,.231,s,w)
   }
  }
  for(let j=0;j<=n;j++){
   const s=Math.max(.135,Math.min(L-.135,paso*j))
   box(verja?0xa29b8c:perros?0xa1bfb3:0x8d8175,s,1.803,.148,.255,2.91,.28)
  }
  box(zocalo,c,.3,.092,L,.297,.196)
  if(verja){
   box(0x62605b,c,3.224,.257,L,.164,.553)
   box(0xa29b8b,c,H-.166,.166,L,.332,.363)
  }else if(perros){
   const y=3.453
   box(0x81a99c,c,y,.178,L,.665,.331)
   grafica(rotulo('SHOW DOGS',c,y,.354,3.15,.578,'#81a99c','#d7b477'),null,(g,w,t)=>{
    t('SHOW DOGS',w/2,42,61,'#e2bf7d',w*.91,'bold','Georgia,serif')
    t('BOUTIQUE & SPA',w/2,82,26,'#e8c992',w*.58)
   })
   box(0xb1cbbd,c,H-.042,.185,L,.102,.385)
  }else{
   // Toldo rayado del local de hamburguesas en la vista de marzo de 2025.
   const q=mobile?14:20,a=.36,d=L-.36,alto=3.175,borde=2.811,vuelo=.92
   const color=[0xddd3c1,0x393532]
   for(let j=0;j<q;j++){
    const s=a+(d-a)*j/q,t=a+(d-a)*(j+1)/q,c=color[j%2]
    b.face('solid',[P(s,borde,vuelo),P(s,alto,.256),P(t,alto,.256),P(t,borde,vuelo)],c)
    face('solid',c,s,borde-.118,t-s,.118,vuelo+.004)
   }
   for(const s of [a,d])b.rod('solid',0x514a43,P(s,alto,.253),P(s,borde,vuelo),.031,.024,5)
   box(0x242423,c,3.502,.178,L-.29,.497,.308)
   grafica(rotulo('Burger',c,3.502,.346,2.531,.427,'#242423','#fff9ef'),null,(g,w,t,d)=>{
    const x=w*.198
    d(x,50,42,'#2e6957')
    g.fillStyle='#fff9ef'
    g.beginPath();g.ellipse(x,46,23,14,0,Math.PI,2*Math.PI);g.fill()
    g.fillRect(x-22,51,44,6);g.fillRect(x-18,61,36,5)
    t('Burger',w*.631,54,90,'#fff9ef',w*.6)
   })
   box(0x686057,c,H-.025,.187,L,.113,.415)
   luz(c,2.956,.583,.88)
  }
  return true
 }
 // Acceso de la torre de vidrio al oeste. El zócalo sigue la tira de
 // adoquín y el acceso bajo marquesina 06/06b. El nivel alto usa antepechos
 // oscuros, como el retorno de occidente.js.
 if(id===12023&&midX> -66&&midX< -55){
  if(!lo)return false
  const n=Math.round(L/1.426),paso=L/n
  for(let f=lo;f<hi;f++){
   const y=Y(f),h=Y(f+1)-y
   for(let j=0;j<n;j++){
    const s=paso*(j+.5)
    vidrio(s,y+.583,paso-.069,h-.674,(f+j)%4,.145)
    placa(s,y+.077,paso-.038,.488,0x2a3b4c,.149,'steel')
    placa(s-paso/2+.029,y+.045,j%4?.045:.068,h-.071,marco,.201)
    if(!mobile&&j%4===1)linea(y+2.655,.034,0x454f56,.172,s,paso-.085)
   }
   banda(c,y+.069,L,.133,.282,0x283540)
   linea(y+.538,.034,0x53616a,.203)
  }
  box(0x343b41,c,H+.092,.146,L,.192,.315)
  return true
 }
 return false
}

export function portonNorte(b,circle){
 const pieza=(c,...args)=>b.box('solid',c,...args)
 // Portón del retiro entre el edificio oscuro y el de bandas claras.
 // El plano de calle de marzo de 2025 muestra el portón blanco al fondo
 // del adoquín y los retornos de piedra. Se deja libre el vado delantero.
 const xGaraje=-41.025,zGaraje=-214.941,anchoGaraje=4.86
 const aGaraje=xGaraje-anchoGaraje/2,dGaraje=xGaraje+anchoGaraje/2
 const retroceso=6.22
 const adoquin=(x,t)=>[x,.362-.034*t,zGaraje-retroceso*t]
 for(let j=0;j<4;j++){
  const a=aGaraje+.12+j*1.15,d=a+1.146
  b.face('paving',[adoquin(a,1),adoquin(a,0),adoquin(d,0),adoquin(d,1)],0xc9c6bf,[0,0,0,3,.57,3,.57,0])
 }
 pieza(0x555653,xGaraje,1.515,zGaraje+.048,4.55,2.29,.164)
 for(let j=0;j<28;j++){
  const x=xGaraje+(j-13.5)*.159
  b.face('solid',[
   [x+.057,.401,zGaraje-.068],[x-.057,.401,zGaraje-.068],
   [x-.057,2.621,zGaraje-.068],[x+.057,2.621,zGaraje-.068]
  ],j%4?0xe0ded4:0xc5c3ba)
 }
 for(const y of [.418,1.237,2.64])pieza(0xe5e2d8,xGaraje,y,zGaraje-.083,4.547,.064,.08)
 pieza(0xe5e3da,xGaraje,1.54,zGaraje-.093,.078,2.218,.085)
 for(let k of [-1,1]){
  const x=xGaraje+k*2.351
  pieza(0xcac4b7,x,1.653,zGaraje-.263,.276,2.599,.603)
  pieza(0xd5cbb9,x,1.641,zGaraje-1.32,.187,2.571,1.951)
  pieza(0xe1d7c6,x,2.968,zGaraje-1.32,.242,.094,2.007)
  for(let j=0;j<5;j++)pieza(0xa9a299,x-k*.094,.49+j*.472,zGaraje-1.32,.016,.023,1.937)
 }
 for(let x=aGaraje+.19;x<dGaraje;x+=.38)circle(x,zGaraje-.119,.229)
}

// Cinemanía, sobre la Carrera 14. El perfil y el ingreso son visibles
// desde 93B-02 en el registro de junio de 2023 y septiembre de 2025.
// Este predio cruza la prolongación del eje de la calle hacia la 15.
export function cinemania(T,mats,b,id,ring,nivel){
 if(id!==147818341)return false
 const xTerraza=Math.max(...ring.map(v=>v[0])),x=xTerraza-4.65
 const zNorte=-234.67,zSur=-222.19,L=zSur-zNorte,c=L/2
 const bajo=3.26,alto=6.37
 const P=(s,y,o)=>[x+o,y,zNorte+s]
 function plano(mat,color,s,y,w,h,o,rep=1){
  const [u,v,d,f]=[s/rep,y/rep,(s+w)/rep,(y+h)/rep]
  b.face(mat,[P(s,y,o),P(s,y+h,o),P(s+w,y+h,o),P(s+w,y,o)],color,[u,v,u,f,d,f,d,v])
 }
 // Caras superior, inferior, frontal y testas. La trasera entra en el muro.
 function vuelo(mat,color,s,y,w,h,o,d){
  const a=s-w/2,q=s+w/2,v=y+h/2,u=y-h/2,A=P(a,u,o),B=P(q,u,o),C=P(q,v,o),D=P(a,v,o)
  const E=P(a,u,o-d),F=P(q,u,o-d),G=P(q,v,o-d),H=P(a,v,o-d)
  for(const pts of [[A,D,C,B],[D,H,G,C],[E,A,B,F],[A,E,H,D],[B,C,G,F]])b.face(mat,pts,color)
 }
 const linea=(s,y,w,h,o,col)=>plano('solid',col,s-w/2,y-h/2,w,h,o)
 const ladrillo=0xb78f75,gris=0xbcbdb8,perfil=0x4a504d,toldo=0x326258
 const cuerpo=ring.map(([a,z])=>[Math.min(a,x),z]).filter(([a,z],i,r)=>i===0||a!==r[i-1][0]||z!==r[i-1][1])
 const azotea=(r,y,color)=>{
  const p=r.map(v=>new T.Vector2(...v))
  for(const triangulo of T.ShapeUtils.triangulateShape(p,[]))b.face('solid',triangulo.reverse().map(i=>[r[i][0],y,r[i][1]]),color)
 }
 for(let j=0;j<cuerpo.length;j++){
  const [a,z]=cuerpo[j],[q,d]=cuerpo[(j+1)%cuerpo.length],w=Math.hypot(a-q,z-d)/2.29
  if(w<.001)continue
  b.face('clay',[[a,.166,z],[a,bajo,z],[q,bajo,d],[q,.166,d]],ladrillo,[0,0,0,bajo/2.29,w,bajo/2.29,w,0])
 }
 azotea(cuerpo,bajo,0x838683)
 const r=[[x-11,zNorte],[x,zNorte],[x,zSur],[x-11,zSur]]
 azotea(r,alto,0xa6a7a3)
 b.face('clay',[[x-11,bajo,zNorte],[x-11,alto,zNorte],[x,alto,zNorte],[x,bajo,zNorte]],ladrillo,[0,0,0,1.36,5,1.36,5,0])
 b.face('clay',[[x,bajo,zSur],[x,alto,zSur],[x-11,alto,zSur],[x-11,bajo,zSur]],ladrillo,[0,0,0,1.36,5,1.36,5,0])
 b.face('clay',[[x-11,bajo,zSur],[x-11,alto,zSur],[x-11,alto,zNorte],[x-11,bajo,zNorte]],ladrillo,[0,0,0,1.36,5,1.36,5,0])
 plano('cement',gris,0,bajo,L,alto-bajo,.032,1.46)
 vuelo('solid',0x8d9695,c,alto-.015,L+.129,.139,.132,.252)
 const ventana=6.05,ancho=5.17
 plano('glass',0x4c5a5c,ventana-ancho/2,3.588,ancho,1.486,.061)
 for(let j=0;j<=4;j++)linea(ventana-ancho/2+ancho*j/4,4.329,.074,1.54,.092,perfil)
 for(const y of [3.599,3.97,5.081])linea(ventana,y,ancho+.049,.073,.101,perfil)

 function marquesina(s,w,fondo,frente,y,h){
  const a=s-w*.5,q=s+w*.5
  const lona=[P(a,y-h,frente),P(a,y,fondo),P(q,y,fondo),P(q,y-h,frente)]
  b.face('solid',lona,toldo)
  if(nivel)b.face('solid',lona.slice().reverse(),0x305047)
  linea(s,y-h-.159,w,.318,frente+.011,0x26473d)
  linea(s,y-h+.014,w,.045,frente+.016,0x9fa4a0)
  if(nivel===2)for(let j=0;j<=6;j++){
   const a2=a+j*w/6
   b.face('solid',[P(a2,y-h+.006,frente),P(a2,y+.006,fondo),P(a2+.017,y+.006,fondo),P(a2+.017,y-h+.006,frente)],0x3b7162)
  }
 }
 marquesina(c,L+.057,.066,.86,3.31,.229)
 marquesina(7.124,8.09,.777,4.074,3.095,.528)
 // Adoquín de la terraza y murete bajo del cerramiento. El acceso
 // lateral queda libre hasta la puerta junto a la taquilla.
 const a=3.076,q=11.159,d=4.06
 b.face('pavers',[P(.15,.337,.013),P(12.03,.337,.013),P(12.03,.337,4.45),P(.15,.337,4.45)],0xc29c87,[0,0,0,5.94,2.22,5.94,2.22,0])
 plano('clay',ladrillo,a,.334,q-a,.642,d,1.6)
 vuelo('solid',0x797265,(a+q)/2,.979,q-a+.055,.101,d+.027,.222)
 if(!nivel)return true

 // La malla de acero y la taquilla se ven cerradas en septiembre de 2025.
 for(const [s,w,y,h,c] of [[2.18,2.24,.4,2.35,0x232528],[.68,.92,1.03,1.42,0x8b8d83],[6.89,2.17,.63,2.017,0x313c3c],[10.26,1.85,.64,1.898,0x3d4848]]){
  plano(c===0x232528||c===0x8b8d83?'steel':'glass',c,s-w/2,y,w,h,.087)
  for(const k of [-1,1])linea(s+k*w*.5,y+h/2,.067,h+.105,.124,0x303a38)
  for(const v of [y,y+h])linea(s,v,w+.07,.067,.133,0x303a38)
  if(s<3)for(let j=0;j<(nivel===2?14:7);j++){
   const n=nivel===2?14:7
   linea(s,y+(j+.5)*h/n,w,.016,.116,0x494a46)
  }
 }
 vuelo('solid',0x33443d,.68,.998,1.062,.158,.303,.312)
 for(const s of [4.32,9.24])plano('warm',0xffdf9e,s-.223,2.92,.447,.029,.452)
 // Carteleras con color y marcos. La gráfica de las películas se omite.
 for(const [s,w,col] of [[1.49,2.52,0x384c65],[10.52,3.16,0x665c65]]){
  plano('solid',0xd1d1c9,s-w/2-.086,3.56,w+.172,2.552,.093)
  plano('solid',col,s-w/2,3.63,w,2.422,.109)
  linea(s,3.578,w+.36,.11,.151,0x9c9e96)
 }
 if(!mats.letrasCinema&&typeof document!=='undefined'){
  const lienzo=document.createElement('canvas');lienzo.width=512;lienzo.height=126
  const dibujo=lienzo.getContext('2d')
  dibujo.textAlign='center';dibujo.textBaseline='middle';dibujo.font='italic bold 77px Georgia'
  dibujo.strokeStyle='#c8b7a2';dibujo.lineWidth=5;dibujo.strokeText('cinemanía',257,51,482)
  dibujo.fillStyle='#ce7b49';dibujo.fillText('cinemanía',257,51,482)
  dibujo.strokeStyle='#448367';dibujo.lineWidth=11
  dibujo.beginPath();dibujo.moveTo(38,108);dibujo.bezierCurveTo(151,61,305,143,474,96);dibujo.stroke()
  dibujo.strokeStyle='#c1d4ae';dibujo.lineWidth=2;dibujo.setLineDash([6,5]);dibujo.stroke()
  const mapa=new T.CanvasTexture(lienzo);mapa.colorSpace=T.SRGBColorSpace;mapa.anisotropy=4
  mats.letrasCinema=new T.MeshPhongMaterial({map:mapa,alphaTest:.45,vertexColors:true,emissive:0x181818})
 }
 if(mats.letrasCinema)b.face('letrasCinema',[
  P(3.27,5.088,.117),P(3.27,6.252,.117),P(8.76,6.252,.117),P(8.76,5.088,.117)
 ],0xffffff,[0,0,0,1,1,1,1,0])
 if(nivel<2)return true
 for(let j=0;j<=7;j++)linea(a+j*(q-a)/7,1.691,.029,1.384,d+.017,0x64736a)
 plano('glass',0x6a8177,a,1.176,q-a,1.139,d+.008)
 // El reflejo se concentra en la franja superior. Las hojas se leen por
 // delante para evitar oscurecer todo el macetero con un vidrio opaco.
 for(let j=0;j<7;j++){
  const s=a+.51+j*1.14,h=1.476+.078*Math.sin(j*2.2)
  vuelo('solid',0xa28166,s,1.114,.857,.252,d+.023,.411)
  for(const k of [-1,1])b.face('ash',[
   P(s+.462,1.195,d+.031),P(s-.477,1.195,d+.031),
   P(s-.252,h+.073*k,d+.037),P(s+.273,h-.06*k,d+.037)
  ],0x77905e)
 }
 return true
}
