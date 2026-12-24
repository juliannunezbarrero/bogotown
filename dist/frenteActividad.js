// Calle 93A entre la Avenida Carrera 15 y la Carrera 14A.
// Caras de Catastro. Local de El Corral situado con OSM (153.4, −154.1).
// Acabados y voladizos observados en fotos de calle, feb. 2025.
const negro=0x272726,cafe=0x50423b,crema=0xcec6b5

function corral({L,P,box,face,b,sign,ang,mobile}){
 const c=L/2,postres=L*.28,entrada=L*.71
 const yCubierta=3.76,vuelo=4.13
 const paño=(m,color,a,d,y,h,o,rep=1)=>face(m,color,a,y,d-a,h,o,rep)
 const tapa=(color,a,d,y,o,e,mat='solid')=>b.face(mat,[P(a,y,o),P(d,y,o),P(d,y,e),P(a,y,e)],color)
 const barra=(color,a,d,y,o,e,grosor)=>box(color,(a+d)/2,y,(o+e)/2,d-a,grosor,e-o)

 // La plataforma sale del retranqueo de Catastro y tiene tres peldaños.
 for(let i=0;i<3;i++){
  const alto=.11*(i+1),fondo=3.26-i*.29
  box(0x5b463b,c,.21+alto/2,fondo/2,L+.44,alto,fondo,'cement')
  box(0x877261,entrada,.21+alto,fondo-.014,1.29,.031,.093)
 }
 paño('cement',0x2b2927,0,L,.52,3.22,.065,4.1)
 for(const s of [.85,L-.85]){
  box(cafe,s,2.02,1.19,1.18,2.97,2.38,'clay')
  box(0x695047,s,2.02,2.41,1.21,2.97,.12,'cement')
 }
 // Pórtico en panel café, vano pasante y retorno hacia la cubierta.
 barra(cafe,.18,L-.18,5.395,.27,2.54,2.31)
 paño('cement',0x57504b,.12,L-.12,4.25,2.32,2.573,6.91)
 tapa(0x4b423d,.12,L-.12,6.57,.22,2.6)
 for(let i=1;i<5;i++)box(0x47403d,L*i/5,5.41,2.59,.024,2.29,.024)
 for(const y of [5.02,5.8])box(0x48403b,c,y,2.595,L-.26,.021,.027)
 sign('EL CORRAL','#51433b','#e78859',...P(L*.43,5.64,2.622),L*.54,1.08,ang+Math.PI,'900',.67)
 // El emblema circular queda separado del nombre, a su izquierda.
 const icono=L*.808
 const n=mobile?8:14
 const radio=.57
 for(let i=0;i<n;i++){
  const a=2*Math.PI*i/n,d=2*Math.PI*(i+1)/n
  b.face('solid',[P(icono,5.66,2.642),P(icono+radio*Math.cos(d),5.66+radio*Math.sin(d),2.642),P(icono+radio*Math.cos(a),5.66+radio*Math.sin(a),2.642)],0x292622)
 }
 for(const [y,w,h,color] of [[5.46,.71,.089,0xd79c48],[5.59,.85,.072,0x8f3a2b],[5.695,.81,.063,0xd0a45c],[5.807,.764,.114,0xe4af59],[5.88,.52,.049,0xe9bc6f]])box(color,icono,y,2.654,w,h,.026)

 // Marcos de la marquesina, travesaños y paneles de vidrio ahumado.
 barra(negro,-.43,L+.43,yCubierta,vuelo-.13,vuelo+.035,.159)
 barra(negro,-.39,L+.39,yCubierta,2.14,2.24,.126)
 barra(0x474645,-.28,L+.28,yCubierta+.023,3.15,3.205,.056)
 const modulos=mobile?6:10,paso=(L+.76)/modulos
 for(let i=0;i<modulos;i++){
  const a=i*paso-.38,d=a+paso
  tapa(i%2?0x475457:0x4c5b5d,a+.047,d-.016,yCubierta+.044,2.25,vuelo-.09,'steel')
  barra(negro,a-.016,a+.04,yCubierta,2.19,vuelo,.077)
 }
 barra(negro,L+.34,L+.4,yCubierta,2.19,vuelo,.077)
 for(const s of [L*.09,L*.38,L*.64,L*.92])b.rod('steel',0x555553,P(s,4.35,2.51),P(s,yCubierta+.03,3.77),.021,.021,4)

 // Entradas de vidrio, tiradores y módulo de postres abierto a la calle.
 paño('glass',0x3a4647,entrada-1.2,entrada+1.24,.61,2.71,.74)
 for(const s of [entrada-1.2,entrada,entrada+1.24])box(negro,s,1.97,.773,.05,2.78,.068)
 for(const s of [entrada-.11,entrada+.11])box(0x9b9589,s,1.6,.822,.028,.49,.046,'steel')
 box(0x3f403f,entrada,3.26,.812,2.49,.09,.164)
 box(0x443e37,postres,1.65,1.79,3.42,2.26,1.04)
 paño('glass',0x596366,postres-1.57,postres+1.57,1.24,1.24,2.332)
 box(crema,postres,.813,2.281,3.34,.49,.132,'cement')
 box(0x9a8f7a,postres,1.08,2.321,3.38,.064,.199)
 box(0xc8bba4,postres,2.865,2.36,3.41,.62,.294,'cement')
 sign('POSTRES','#c8bba4','#362b25',...P(postres,2.876,2.521),2.84,.44,ang+Math.PI,'900',.64)
 for(let i=0;i<12;i++)box([0xb48a5e,0xd9d5bb,0x4b7067][i%3],postres+(i-5.5)*.266,2.497,2.455,.258,.188,.398)
 for(const s of [postres-1.51,postres+.08,postres+1.52])box(negro,s,1.886,2.355,.051,1.29,.064)
 if(!mobile)for(let i=0;i<5;i++)box(0xe2bd86,postres+(i-2)*.575,2.41,2.39,.24,.027,.087,'warm')
}

function ladrillo({lo,hi,Y,L,face,box,b,P,mobile}){
 const y=Y(lo),h=Y(hi)-y
 face('brick',0xbe826a,0,y,L,h,.061,4.44)
 if(!lo){
  // Reja de barrotes en el antejardín, delante del muro bajo y del ladrillo.
  face('cement',0xaca291,0,.21,L,.37,1.44,4.75)
  for(const y of [.56,1.69])box(negro,L*.5,y,1.473,L,.068,.073)
  const paso=mobile?.33:.165
  for(let x=.12;x<L-.016;x+=paso){
   const p=[P(x-.017,.519,1.472),P(x-.017,1.691,1.472),P(x+.017,1.691,1.472),P(x+.017,.519,1.472)]
   b.face('solid',p,negro)
   b.face('solid',p.slice().reverse(),negro)
  }
  for(let x=.12;x<L;x+=3.66)box(0x282927,x,1.13,1.476,.096,1.33,.091)
  face('cement',0xbcb19f,.04,.57,L*.32,2.72,.074,4.6)
  return
 }
 for(let i=0;i<4;i++){
  const s=L*(i+.52)/4,w=L*.165
  face('cement',0xd5c6ad,s-w/2-.129,y+.58,w+.258,1.8,.089,3.53)
  face('glass',0x3b4546,s-w/2,y+.72,w,1.56,.117)
  box(0xbead93,s,y+.696,.187,w+.09,.12,.252,'cement')
 }
 box(0x925744,L*.5,Y(hi)-.25,.091,L,.36,.17,'brick')
}

function entrada1437({L,lo,hi,Y,midX,midZ,P,ang,box,face,b,sign,mobile}){
 const y=Y(lo),h=Y(hi)-y,c=L/2
 const piedra=0xd1b994,marco=0x252829
 if(midZ< -116){
  if(lo){
   const frente=2.97
   face('travertino',piedra,0,y,L,h,frente,4.4)
   b.face('travertino',[P(0,y,0),P(0,y+h,0),P(0,y+h,frente),P(0,y,frente)],0xbba27f)
   b.face('travertino',[P(L,y,frente),P(L,y+h,frente),P(L,y+h,0),P(L,y,0)],0xc7ae8c)
   const paños=lo===1?[[y+.22,1.29],[y+1.57,1.21]]:[[y+.18,1.09]]
   for(const [bajo,alto] of paños){
    face('solid',0xe2e0d6,c-.94,bajo-.061,1.88,alto+.122,frente+.021)
    face('glass',0x303940,c-.88,bajo,1.76,alto,frente+.032)
   }
   if(lo===2){
    b.face('cement',[P(0,y+h,0),P(L,y+h,0),P(L,y+h,frente),P(0,y+h,frente)],0x9e8c71)
    const alto=Y(hi)-.88,ancho=L*.79
    box(0x24374e,c,alto,frente+.118,ancho,1.46,.235)
    face('steel',0x264d83,c-ancho/2+.051,alto-.675,ancho-.102,1.35,frente+.247)
    face('solid',0x5580ad,c-ancho/2+.051,alto-.61,ancho-.102,.052,frente+.256)
   }
   return
  }
  if(midZ> -119.7){
   box(piedra,c,y+(h+.014)/2,1.502,L,h-.014,2.98,'travertino')
   face('cement',0x9d9180,0,.49,L,.31,3.01,3.7)
   return
  }
  // Los retornos de piedra enmarcan el vestíbulo por delante del vidrio.
  face('solid',0x282827,0,y,L,h,.047)
  face('glass',0x273237,.15,.52,L-.3,2.52,.073)
  for(const s of [.14,L*.255,c,L*.745,L-.14])face('solid',marco,s-.025,.52,.05,2.56,.086)
  for(const alto of [.54,2.5,3.055])face('solid',0x3b3a36,.14,alto,L-.28,.065,.091)
  for(const s of [c-.127,c+.1])face('steel',0x979586,s,1.44,.027,.42,.105)
  const boca=1.095
  box(0xb5a084,c,(Y(hi)+3.4)/2,boca/2,L,Y(hi)-3.4,boca,'travertino')
  b.face('solid',[P(0,3.398,boca),P(L,3.398,boca),P(L,3.398,.051),P(0,3.398,.051)],0x383633)
  sign('14-37','#282827','#f0efea',...P(c,3.68,boca+.013),.99,.252,ang+Math.PI,'bold',.78)
  const piso=(mat,color,a,d,atras,adelante,alto)=>b.face(mat,[P(a,alto,atras),P(d,alto,atras),P(d,alto,adelante),P(a,alto,adelante)],color,
   [a/2.3,atras/2.3,d/2.3,atras/2.3,d/2.3,adelante/2.3,a/2.3,adelante/2.3])
  piso('paving',0xc0ab95,0,L,.058,2.92,.496)
  for(const o of [.71,1.36,2.011,2.66])piso('solid',0x988574,0,L,o,o+.016,.499)
  for(const s of [L*.23,L*.5,L*.77])piso('solid',0x988574,s,s+.016,.06,2.92,.5)
  return
 }
 // El local, mirando a la derecha desde la 93A, conserva el zócalo de piedra.
 face('travertino',piedra,0,y,L,h,.082,4.4)
 const a=.42,w=Math.min(L-.83,6.47),bajo=lo?(lo===1?y+.61:y+.47):.59
 const alto=lo?(lo===1?1.08:.95):2.72
 face('solid',marco,a-.061,bajo-.061,w+.122,alto+.122,.106)
 face('glass',lo?0x374046:0x36403e,a,bajo,w,alto,.124)
 const paneles=mobile?4:6
 for(let j=1;j<paneles;j++)face('solid',marco,a+w*j/paneles-.021,bajo,.042,alto,.135)
 if(lo)return
 face('solid',marco,a,2.65,w,.051,.136)
 for(const s of [1.65,4.35]){
  const o=9.72,k=s-.58,d=s+.58
  box(0x918e85,s,.68,o,1.16,.38,.52,'cement')
  b.face('solid',[P(k+.045,.877,o-.21),P(d-.045,.877,o-.21),P(d-.045,.877,o+.21),P(k+.045,.877,o+.21)],0x625f4a)
  const canales=mobile?5:9
  for(let j=0;j<canales;j++)face('solid',0x6d6c65,k+(j+.5)*1.16/canales,.503,.033,.334,o+.264)
 }
 const farol=a+w+.43
 box(marco,farol,2.54,.186,.23,.39,.202)
 face('solid',0xe6d4aa,farol-.071,2.392,.142,.196,.291)
}

function centro({L,lo,hi,Y,midX,midZ,P,ang,box,face,b,sign,mobile}){
 const y=Y(lo),h=Y(hi)-y
 face('cement',0x9f8a73,0,y,L,h,.058,4.65)
 // Placas de piedra con juntas retranqueadas y un despiece bajo en el acceso.
 const n=Math.ceil(L/(mobile?1.35:.71)),paso=L/n
 const tonos=[0xc8b08f,0xc1a98a,0xcfb695,0xbfa789,0xcab395]
 for(let i=0;i<n;i++){
  const inicio=i*paso+(i?.05*Math.sin(i*2.3+midX):0)
  const fin=(i+1)*paso+(i+1<n?.05*Math.sin((i+1)*2.3+midX):0)
  const ancho=fin-inicio-.025,color=tonos[(i*13+lo)%5],saliente=.079+(i%3)*.006
  const junta=(lo||mobile) ? .014 : .72+.23*((i+1)%3)
  face('cement',color,inicio+.012,y+junta,ancho,h-junta-.012,saliente,3.35)
  if(!lo&&!mobile)face('cement',color,inicio+.012,y+.012,ancho,junta-.036,saliente,3.35)
 }
 if(lo>=3){
  for(let k=lo;k<hi;k++){
   const a=Y(k)
   for(const s of [.05,L-Math.min(1.07,L*.16)-.05]){
    const w=Math.min(1.07,L*.16)
    face('cement',0xd4d1c5,s,a,w,1.55,.104,4.47)
    face('glass',0x303b41,s,a+1.55,w,1.46,.117)
    box(0x55595a,s+w*.5,a+2.197,.126,.037,1.29,.057)
   }
  }
  return
 }
 if(lo)return
 if(midZ< -119.7){
  // Alero alto de la torre, con tirantes y luces sobre piedra maciza.
  box(0x9f8c73,L*.5,3.43,1.06,L-.13,.116,2.13,'cement')
  box(0x705c48,L*.5,3.402,2.13,L-.13,.086,.071)
  for(const s of [L*.24,L*.73]){
   b.rod('steel',0x655e51,P(s,4.07,.08),P(s,3.45,1.99),.023,.023,4)
   box(0x2b2826,s,4.11,.152,.36,.129,.139)
  }
  return
 }
 if(midX>160&&midZ> -113){
  const w=L*.42,izquierda=.24,derecha=izquierda+w,c=(izquierda+derecha)/2
  const suelo=.318,peldaños=6,subida=.135,nivel=suelo+peldaños*subida
  face('solid',0x413932,izquierda-.07,nivel,w+.14,2.44,.102)
  face('glass',0x394347,izquierda,nivel+.04,w,2.275,.115)
  for(const [s,grosor] of [[izquierda,.07],[c-w*.23,.05],[c,.055],[c+w*.23,.05],[derecha,.07]]){
   face('solid',0x514943,s-grosor/2,nivel+.04,grosor,2.275,.137)
  }
  box(0x4b443a,c,3.56,.89,w+.13,.151,1.85)
  for(let i=0;i<peldaños;i++){
   const frente=2.9-i*.36,fondo=i===peldaños-1?.1:frente-.36
   const bajo=suelo+i*subida,alto=bajo+subida
   face('cement',0x887462,izquierda,bajo,w,subida,frente,3.35)
   b.face('cement',[P(derecha,alto,frente),P(izquierda,alto,frente),P(izquierda,alto,fondo),P(derecha,alto,fondo)],
    [0xa59380,0xa59380,0x92816e,0x92816e],[0,0,w/3.35,0,w/3.35,(frente-fondo)/3.35,0,(frente-fondo)/3.35])
   b.face('cement',[P(izquierda,suelo,fondo),P(izquierda,alto,fondo),P(izquierda,alto,frente),P(izquierda,suelo,frente)],0x887662)
   b.face('cement',[P(derecha,suelo,frente),P(derecha,alto,frente),P(derecha,alto,fondo),P(derecha,suelo,fondo)],0x887662)
  }
  for(const s of [izquierda+.12,derecha-.12]){
   b.rod('steel',0x7d7568,P(s,1.27,2.78),P(s,1.945,.93),.029,.029,4)
   for(const [h,o] of [[.453,2.75],[.858,1.45]])b.rod('steel',0x746e64,P(s,h,o),P(s,1.27+(2.78-o)*.675/1.85,o),.022,.022,4)
  }
  return
 }
 if(midX>139&&midX<150&&midZ<-117){
  for(const [a,w] of [[.18,L*.43],[L*.625,L*.35]]){
   face('glass',0x415154,a,.272,w,1.52,.209)
   face('solid',0x69716c,a,1.04,w,.136,.229)
   for(let j=0;j<3;j++)box(0x424947,a+w*j/3,.97,.231,.046,1.42,.077)
   box(0x68625c,a+w*.5,.285,.12,w,.094,.21)
  }
  box(0xa53938,L*.5,1.92,.178,L-.11,.251,.322)
  sign('Scotiabank COLPATRIA','#a53938','#e6dbca',...P(L*.5,1.922,.35),L*.64,.215,ang+Math.PI,'bold',.64)
  return
 }
 if(L>6){
  const w=L*.53,s=L*.24
  face('glass',0x303b3c,s,.34,w,2.61,.132)
  for(let i=0;i<4;i++)box(0x53524b,s+w*i/3,1.645,.153,.059,2.608,.068)
  box(0x6a5f50,s+w*.5,2.941,.18,w,.118,.196)
 }
}

export function frenteActividad(ctx){
 const {id,lo,L,ang,midX,midZ,box,face,Y}=ctx
 if(L<1.4)return false
 const lateral=Math.cos(ang)
 if(id===17001&&lateral>.95&&midX>112&&midX<175&&midZ< -110.15&&midZ> -122){
  if((midX>117&&midX<127&&midZ< -117)||(midX<126&&midZ> -113))entrada1437(ctx)
  else centro(ctx)
  return true
 }
 if(lateral>-.95||midZ< -155||midZ> -149)return false
 if(id===16001){
  ladrillo(ctx)
  return true
 }
 if(id!==16002&&id!==16003)return false
 if(id===16002&&!lo&&midZ< -153.5&&L>8){
  corral(ctx)
  return true
 }
 // Alas blancas y zócalo oscuro. El rótulo pertenece al vano central.
 const y=Y(lo),h=Y(ctx.hi)-y
 face('cement',0xd2cdc1,0,y,L,h,.068,4.3)
 if(L>3){
  face('solid',0x4d4540,.32,.53,L-.64,2.83,.091)
  face('glass',0x414646,.62,.6,Math.min(2.85,L-.97),2.19,.127)
  box(crema,L*.5,3.27,.425,L,.61,.83,'cement')
  if(id===16002)box(0x57544c,L*.5,.613,.204,L,.29,.38,'cement')
 }
 return true
}

export function espacioActividad({b,pad,circle,mobile}){
 // La acera existente termina en −145.37. La loseta sigue hasta el umbral
 // y el ladrillo de la plaza se prolonga hasta el acceso de la torre.
 pad('paving',0xbeb7a8,154.64,-148.54,19.2,6.22,.313,3.25)
 for(let x=145.86;x<164.22;x+=1.46)pad('solid',0xa49d90,x,-148.54,.019,6.11,.317)
 for(let z=-151.04;z< -145.5;z+=1.19)pad('solid',0xa49d90,154.64,z,19.15,.018,.317)
 for(let x=164.26;x<178.62;x+=.46)circle(x,-148.59,.25)
 for(const [x,z,w,d] of [[163.1,-128.32,22.52,12.35],[167,-116.54,15.55,11.2],[135.95,-116.16,8.03,6.43]]){
  pad('losa93a',0xe9d6db,x,z,w,d,.318,3.62)
 }

 // Entre el parqueo y la plaza, las materas de concreto protegen el andén.
 // La abertura entre las dos hileras cae frente a los accesos del centro.
 const xs=[129.04,131.18,133.32,135.46,137.6,139.74,141.88,144.02,146.16,150.42,152.56,154.7,156.84,158.98,161.12,163.26,165.4,167.54]
 for(const [i,x] of xs.entries()){
  const X=x+[-.10,.08,.22,-.12][i%4],z=-134.03-(x-129)*.009+[.04,.13,.12,-.08][i%4],y=.32
  const alto=.35+[.01,.035,.02,0][i%4],ancho=[1.78,1.82,1.71,1.86][i%4]
  const marco=(w,d,h)=>[[X-w/2,h,z-d/2],[X+w/2,h,z-d/2],[X+w/2,h,z+d/2],[X-w/2,h,z+d/2]]
  const base=marco(ancho-.24,.57,y),borde=marco(ancho,.74,y+alto),interior=marco(ancho-.16,.58,y+alto)
  const tierra=marco(ancho-.20,.54,y+alto-.085)
  pad('solid',0x494035,X,z,ancho-.20,.54,y+alto-.085)
  for(let j=0;j<4;j++){
   const k=(j+1)%4
   const luz=[0xa8a496,0xb1ada0,0xaaa598,0xb7b0a2][i%4]
   b.face('cement',[base[j],borde[j],borde[k],base[k]],[0x89857b,luz,luz,0x89857b])
   b.face('solid',[borde[j],interior[j],interior[k],borde[k]],luz)
   b.face('solid',[interior[j],tierra[j],tierra[k],interior[k]],0x756c5a)
  }
  // Las ramas nacen dentro de la tierra y se cruzan a distintas alturas.
  const n=mobile?3:5
  for(let j=0;j<n;j++){
   const s=X+((j+.5)/n-.5)*(ancho-.32)+.055*Math.sin(i*3+j),h=.38+.27*((i+3*j)%5)/4
   const a=(i%3)*.55+j*1.94,dx=.40*Math.cos(a),dz=.40*Math.sin(a),sesgo=.08*Math.sin(i+j*2)
   const raiz=y+alto-.10,top=raiz+h
   b.face('ash',[[s-dx*.55,raiz,z-dz*.55],[s+dx*.55,raiz,z+dz*.55],[s+dx+sesgo,top,z+dz],[s-dx+sesgo,top,z-dz]],
    [0x4c5637,0x4c5637,0x738054,0x80905e],[0,.17,1,.17,1,1,0,1])
  }
  for(const offset of [-1,0,1])circle(X+offset*(ancho/2-.38),z,.38)
 }
}
