import {grafica} from './frentes.js'
import {T,mats,mobile} from './render.js'
import {detalleNorte,portonNorte} from './detalleNorte.js'
import {reflejar} from './metal.js'
// Calle 93B. Perfil de las fachadas sobre los contornos de Catastro.
// Coordenadas locales de arista, s crece hacia la izquierda vista desde la calle.
const tinta=0x22252a, marfil=0xe4ddce, cobre=0xb78f6b, metal=0x8a8b8a, verde=0x275033
const ladrillo93=new T.Color(1.35,1.89,2.32)
function cerveceria(m){
 grafica(m,'#191818',(g,w,t)=>{
  t('BBC',w/2,40,92,'#fff9eb',w*.88,'900','Arial Black, Arial')
  g.fillStyle='#f4e7d2';g.fillRect(w*.14,75,w*.72,19)
  t('BODEGA CERVECERA',w/2,85,16,'#201e1e',w*.68)
 })
}
export function norte(ctx){
 if(detalleNorte(ctx,mobile))return true
 const {id,lo,hi,L,ang,midX,midZ,Y,P,box,face,sign,b}=ctx
 if(![11001,11002,11004,11005,11006,11007,12023,12024].includes(id))return false
 const frente=Math.cos(ang),centro=L*.5,H=Y(hi)
 const panel=(s,y,w,h,o=.1,color=0x384552)=>face('glass',color,s-w*.5,y,w,h,o)
 const rotulo=(t,s,y,o,w,h,f,g,size=.65)=>sign(t,f,g,...P(s,y,o),w,h,ang+Math.PI,'bold',size)
 // Los detalles pintados o en bajorrelieve se agrupan como un solo plano.
 // Reservamos el volumen para los herrajes que sí se ven de perfil.
 const lamina=(c,s,y,o,w,h)=>face('solid',c,s-w/2,y-h/2,w,h,o)
 function botella(s,y,o,h,i){
  // Cuello y hombros con un único perfil. La etiqueta se apoya en el vidrio.
  const r=h*.145,c=[0x744224,0x284939,0x784729,0x483122][i%4]
  const tira=(a,e,z,q,color)=>b.face('solid',[
   P(s-a,y+z,o),P(s-e,y+q,o),P(s+e,y+q,o),P(s+a,y+z,o)
  ],color)
  tira(r,r,0,h*.62,[c,c,0x89613c,c])
  tira(r,r*.42,h*.62,h*.76,c)
  tira(r*.42,r*.42,h*.76,h,c)
  lamina([0xcaa566,0xd5c99e,0xa14f39][i%3],s,y+h*.361,o+.008,r*1.83,h*.282)
  lamina(0xe0c589,s,y+h,o+.008,r,.021)
 }
 function acceso(s,w,d,techo){
  const a=s-w/2,q=s+w/2,f=.102
  const quad=(v,c)=>b.face('solid',v.map(p=>P(...p)),c)
  // El fondo cae en sombra. Los retornos y la huella dan paralaje al pasar.
  face('solid',[0x313035,0x101318,0x101318,0x313035],a,.28,w,techo-.28,f)
  quad([[a,.336,f],[q,.336,f],[q,.354,d],[a,.354,d]],[0x2c2b2a,0x2c2b2a,0x888076,0x888076])
  for(let k of [-1,1]){
   const x=s+k*w*.5
   const lado=(t,y,h,c1,c2)=>{
    const p=[[t,y,f],[t,y,d],[t,y+h,d],[t,y+h,f]]
    quad(k>0?p.reverse():p,[c1,c2,c2,c1])
   }
   lado(x,.34,techo-.34,0x1d1c20,0xa8a194)
   lado(x-k*.009,.85,.19,0x563a21,0xd9a354)
   box(0x414247,x,techo*.5+.17,d,.095,techo-.34,.128)
   for(let i=0;i<4;i++)lamina(0xd8a546,x,.56+.195*i,d+.074,.086,.093)
   box(tinta,s+k*w*.32,techo-.087,d*.72,.53,.131,.229)
   box(0xffd99d,s+k*w*.32,techo-.161,d*.72,.407,.025,.147,'warm')
  }
  box(0x2c2b30,s,techo-.05,.53*d,w,.09,d)
  lamina(0x47423e,s,.504,.117,w*.89,.037)
  lamina(0x303334,s,techo-.42,.117,w*.85,.11)
  for(const k of [-1,1])lamina(0xb1a38a,s+k*w*.211,techo-.48,.131,w*.122,.034)
 }
 if(!lo&&[11004,11005,11007].includes(id))
  mats.vidrioPub??=reflejar(new T.MeshPhongMaterial({vertexColors:true,envMap:mats.env,combine:T.MixOperation,reflectivity:.35,transparent:true,opacity:.22,depthWrite:false,shininess:85}),mats.sonda)
 function grilla(y,h,n,o=.13,c=metal,bar=.075){
  panel(centro,y,L,h,o)
  for(let j=0;j<=n;j++)box(c,j*L/n,y+h*.5,o+.035,bar,h,.097)
  for(let yy of [y,y+h])box(c,centro,yy,o+.05,L,.1,.125)
 }
 function local(s,w){
  for(let [y,h] of [[.39,2.52],[3.93,2.21]]){
   box(marfil,s,y+h*.5,.26,w+.63,h+.23,.46)
   box(0xa4a5a1,s,y+h*.5,.506,w,h,.022)
   for(let i=1;i<12;i++)lamina(0x3e4042,s,y+i*h/12,.548,w,.016)
   for(let x=s-w/2;x<=s+w/2+.01;x+=w/15)box(tinta,x,y+h*.5,.56,.033,h,.038)
   for(let yy of [y,y+h*.5,y+h])box(tinta,s,yy,.56,w,.069,.058)
   for(let k=0;k<4;k++){
    const x=s+(k-1.5)*w*.227
    box(tinta,x,y+h*.5,.59,.135,.15,.053)
    lamina(0x847c65,x,y+h*.5,.623,.046,.054)
   }
   for(let k of [-1,1]){
    let x=s+k*(w*.5+.27)
    box(marfil,x,y+h*.5,.39,.49,h+.33,.58)
    for(let j=0;j<10;j++)lamina(0xaaa696,x,y+h*j/10,.687,.47,.014)
   }
  }
  box(verde,s,3.412,.52,w+1.24,.91,.54)
  box(0x343330,s,.435,.601,w,.141,.122)
  box(0xb9ad99,s,.363,.783,w+.22,.091,.54)
  for(const k of [-1,1]){
   const x=s+.115*k
   box(0xa2874b,x,1.493,.693,.041,.505,.039,'steel')
   for(const y of [1.258,1.728])box(0x6e5b39,x,y,.641,.034,.039,.116)
   for(const y of [.72,2.61])box(0x464449,s+k*(w/2-.048),y,.611,.085,.14,.056)
  }
  box(0x3c403a,s-w*.5-.231,1.731,.702,.201,.346,.056)
  for(let j=0;j<5;j++)lamina(0x98948a,s-w*.5-.231,1.751+.019*j,.738,.118,.009)
  lamina(0xe5be82,s-w*.5-.231,1.647,.738,.061,.032)
 }
 if(id===11001){
  if(midZ< -260||midX<32||midX>80||midZ> -239)return false
  if(!lo&&frente<-.97&&midX<46){
   // La medianera llega en ladrillo hasta el quiebre. La vitrina y el aviso
   // comparten un único plano al fondo del retranqueo.
   face('clay',0x9bb6c4,0,.16,L,H-.16,.055,1.94)
   box(0x84634f,centro,H+.05,.075,L,.11,.34)
   box(0x896658,3.97,2.66,.08,7.94,.044,.11)
   box(0xd0b9a7,1.47,1.88,.117,.27,.15,.049)
   for(let y of [.39,3.93]){
    box(marfil,.295,y+1.18,.34,.56,2.45,.71)
    box(0xbdb8b4,.31,y+2.37,.42,.72,.27,.96)
    for(let j=1;j<15;j++)lamina(0xb4afa7,.294,y+j*.15,.708,.54,.012)
   }
   box(verde,.31,3.412,.45,.68,.91,.83)
   box(0xb59353,.303,3.41,.88,.177,.29,.052)
   // A la izquierda del portón hay un local más bajo y una terraza en malla.
   const garaje=5.79,ancho=3.47,localX=(L+garaje+ancho)/2,w=L-garaje-ancho
   box(0x19191b,garaje+ancho/2,1.48,.107,ancho,2.36,.09)
   for(let j=0;j<12;j++)box(0x393a3d,garaje+.11+j*.291,1.48,.18,.045,2.31,.057)
   for(const y of [.404,1.36,2.571])box(0x363537,garaje+ancho*.5,y,.217,ancho,.059,.052)
   for(const k of [-1,1]){
    box(0x454445,garaje+ancho*.5+k*.049,1.503,.231,.066,2.326,.056)
    box(0xb8ad99,garaje+ancho*.5+k*.137,1.487,.269,.031,.295,.064,'steel')
   }
   box(0x4c4640,garaje+ancho/2,2.68,.19,ancho,.073,.24)
   for(let j=0;j<2;j++){
    const s=garaje+.42+.5*j
    box(0x355d8f,s,.76,.48,.46,.88,.47)
    box(0x2b426c,s,1.211,.48,.497,.077,.503)
    box(0x1e3555,s,1.143,.734,.216,.045,.045)
    for(let k of [-1,1])lamina(0x294e78,s+k*.139,.791,.724,.027,.547)
   }
   box(0x232326,localX,1.52,.34,w,2.4,.62)
   panel(localX,1.29,w-.27,1.26,.661,0x332d2b)
   for(let i=0;i<4;i++)box(0x47433f,localX+w*(i/3-.5),1.53,.723,.09,2.4,.133)
   box(0x3d3530,localX,2.77,.78,w+.17,.135,1.59)
   for(let i=0;i<3;i++){
    const s=localX+w*(i-1)/3
    box(0x655140,s,1.261,.894,w/3-.096,.091,.451)
    box(0xffe4b7,s,2.689,1.271,.551,.031,.14,'warm')
    for(let j=0;j<6;j++)lamina(j%2?0x3d3331:0x423633,s+w*(j-2.5)/18,.794,.661,w/19,.787)
   }
   box(0x292626,localX,3.94,.11,w,1.64,.14)
   // Pantalla de metal y remate de la extracción sobre el local bajo.
   box(0x393737,localX+.31,5.72,.13,w-.62,2.07,.15)
   box(0x504943,localX,4.86,.28,w+.04,.17,.57)
   box(0x82827d,localX+.26,5.93,.47,.31,2.29,.32)
   for(let k=0;k<4;k++)box(0xb0aea8,localX+.26,6.77+k*.12,.47,.42,.058,.41)
   for(let j=0;j<=24;j++)box(j%6?tinta:0x45413f,localX+w*(j/24-.5),3.95,.23,j%6?.023:.105,1.67,.08)
   for(let y of [3.19,4.76])box(tinta,localX,y,.23,w,.085,.12)
   return true
  }
  if(!lo&&midX<49&&midX>47.7&&L<2.4){
   for(let y of [.39,3.93]){
    panel(centro,y,L,2.35,.085,0x252c30)
    for(let j=0;j<=9;j++)box(tinta,L*j/9,y+1.175,.15,.042,2.35,.082)
    for(let h of [0,1.18,2.35])box(tinta,centro,y+h,.162,L,.068,.064)
    box(marfil,centro,y+2.435,.27,L+.3,.17,.63)
   }
   box(verde,centro,3.412,.34,L+.77,.91,.57)
   return true
  }
  if(!lo&&midX>48&&midX<51&&midZ< -241&&frente<-.97){
   face('clay',0xbcd6da,0,.18,L,H-.18,.081,1.94)
   for(const y of [.38,3.83]){
    panel(.59,y,.84,2.49,.17,0x252c30)
    for(let q of [.16,.99])box(tinta,q,y+1.24,.22,.051,2.51,.081)
    box(marfil,.58,y+2.65,.27,1.02,.25,.61)
   }
   local(2.64,2.04)
   // El retorno izquierdo sobresale 62 cm. El texto queda íntegramente
   // entre esa arista y la placa dorada de la esquina derecha.
   box(verde,2.1,3.41,.72,2.92,.91,.24)
   grafica(rotulo('NOTARÍA 25',2.10,3.408,.857,2.78,.778,'#1d442c','#f9edd3'),null,(g,w,t)=>{
    g.shadowColor='#132d20';g.shadowOffsetY=2;g.shadowOffsetX=1
    t('N O T A R Í A',w*.368,54,54,'#f6eace',w*.668,'bold','Georgia,serif')
    t('25',w*.865,53,81,'#eec472',w*.23,'italic bold','Georgia,serif')
   })
   box(verde,.355,3.41,.51,.74,.89,.55)
   box(0xa0834e,.359,3.43,.81,.24,.316,.052)
   b.rod('solid',0xe0b764,P(.359,3.475,.838),P(.359,3.475,.857),.089,.08,10)
   for(let i of [-1,0,1])box(0xfbdb88,.359+i*.049,3.366,.856,.032,.083,.023)
   return true
  }
  if(!lo&&midX>48&&midZ< -241){
   // Galería comercial en U, balcón de circulación con doble pasamanos.
   const n=Math.max(1,Math.round(L/3.45))
   for(let y of [.36,3.77]){
    grilla(y,2.67,n*3,.076,0x333238,.058)
    for(let j=0;j<=n;j++)box(midX>66?0x936859:0xc4baac,L*j/n,y+1.52,.27,.26,3,.56)
    box(midX>66?0xa87666:0xc9bba9,centro,y+2.96,.37,L+.05,.45,.78)
    for(let j=0;j<n;j++){
     const celda=(j+Math.round(midX)+(y>1?1:0))%4,s=L*(j+.5)/n,w=L/n-.31
     const lona=[0x49353c,0x387778,0x3e4140,0x86694d][celda]
     // Las telas vuelan sobre la entrada de cada local, sin glifos ficticios.
     const iz=s-w/2,der=s+w/2
     b.face('solid',[P(iz,y+2.45,.738),P(iz,y+2.655,.13),P(der,y+2.655,.13),P(der,y+2.45,.738)],lona)
     b.face('solid',[P(iz,y+2.45,.738),P(der,y+2.45,.738),P(der,y+2.655,.13),P(iz,y+2.655,.13)],0x4f443d)
     lamina(lona,s,y+2.337,.739,w,.226)
     lamina(celda%2?0xb5aa95:0x957964,s,y+2.256,.747,w,.021)
     for(const k of [-1,1]){
      lamina(0x262826,s+k*.095,y+1.163,.161,.053,.596)
      face('steel',0xb4ab9e,s+k*.095-.017,y+.873,.034,.58,.194)
      lamina(0x948877,s+k*w*.33,y+.221,.134,w*.306,.413)
     }
     box(tinta,s,y+2.571,.414,.579,.046,.161)
     box(0xf6d69a,s,y+2.533,.414,.537,.025,.127,'warm')
    }
   }
   if(midX>=52){
    const depth=Math.min(1.47,L*.35)
    box(0xccc3b2,centro,3.55,depth/2,L+.19,.32,depth)
    if(midX>66||midZ> -247){
     for(let y of [3.87,4.25,4.76])box(tinta,centro,y,depth-.07,L+.18,.055,.055)
     for(let i=0;i<=n*3;i++)box(tinta,L*i/(n*3),4.24,depth-.07,.041,1.09,.043)
    }
   }
   return true
  }
  if(lo===2&&frente<-.94&&midZ> -246){grilla(Y(2)+.49,1.69,7);return true}
  return false
 }
 // El costado oriental del edificio vecino enmarca el acceso a la notaría.
 // Paños en ladrillo claro, con balcones remetidos y una medianera ciega.
 if(id===11002&&!lo&&midX>27&&Math.sin(ang)>.95){
  face('clay',0xe6ece5,0,.2,L,H-.2,.061,2.55)
  const mod=(L-4.2)/7
  for(let j=0;j<7;j++){
   const s=(j+.5)*mod
   for(let i=1;i<hi;i++){
    const y=Y(i)+.32,h=Y(i+1)-y-.31
    panel(s,y,mod-.38,h,.132,0x27323e)
    box(0xd1bca3,s,y-.19,.35,mod,.38,.59)
    box(0x524d42,s,y+.48,.575,.048,.97,.055)
    box(tinta,s,y+.95,.571,mod-.28,.052,.051)
   }
   box(0xd7bda1,s-mod*.5,(H+Y(1))*.5,.35,.43,H-Y(1),.62)
  }
  box(0xd8c1a8,L-4.2,H*.5,.34,.5,H,.62)
  box(0xd3b99d,L-2.02,H*.5,.29,4.09,H,.53)
  for(let j=0;j<hi;j++)box(0x564941,L-1.14,Y(j)+1.67,.576,.106,2.23,.031)
  return true
 }
 if(id===11005&&midZ> -241){
  // Los toldos de la terraza y la placa en primer plano están en tramos.js.
  const lateral=frente>-.96,n=Math.ceil(L/(lateral?1.89:1.27))
  box(0x292321,centro,1.47,.024,L,2.39,.04)
  for(let k=0;k<n;k++){
   const x=(k+.5)*L/n,w=L/n
   for(let y of [1.04,1.43,1.83]){
    box(0x7c5a42,x,y,.082,w,.042,.1)
    if(k%3!==1&&(!lateral||k===1))for(let i=0;i<6;i++){
     const h=.18+.054*((i+k)%3)
     botella(x+(i-2.5)*w/7,y+.022,.13,h,i+k)
    }
   }
   if(!lateral||k===0)face('vidrioPub',0x9caca8,k*w,.35,w,2.29,.161)
   box(tinta,k*w,1.475,.18,.055,2.36,.062)
  }
  for(let y of [.33,.934,2.17,2.655])box(tinta,centro,y,.183,L,.058,.076)
  box(0x302f2f,centro,2.94,.093,L,.53,.19)
  box(0x424245,centro,3.58,.073,L,.72,.158)
  box(tinta,centro,3.975,.11,L,.095,.24)
  if(frente<-.96){
   // La viga oscura queda detrás del aviso exterior del toldo.
   for(const s of [.57,centro,L-.57]){
    box(tinta,s,3.753,.296,.043,.051,.324)
    box(0x353535,s,3.695,.432,.205,.098,.163)
    box(0xffd492,s,3.641,.432,.144,.022,.117,'warm')
   }
   box(0x6d4d39,centro,.62,.122,L,.64,.08)
   for(let j=0;j<11;j++)lamina(0xdbb96a,.38+j*.61,2.29,.098,.082,.146)
   for(let j=0;j<3;j++){
    const x=L*(j+.5)/3
    box(0x292420,x,2.598,.458,.024,.911,.025)
    box(tinta,x,3.018,.312,.053,.062,.417)
    b.rod('solid',0x392f27,P(x,2.048,.458),P(x,2.224,.458),.159,.066,8)
    box(0xffce7b,x,2.049,.458,.177,.031,.164,'warm')
   }
  }
  return true
 }
 if(id===11004&&frente<-.96&&midZ> -244){
  // De oriente a occidente, entrada a sótano, salón, papelería y zapatería.
  if(!lo){
   const salon=8.04,papel=12.65,taller=(L+14.1)/2
   box(0x201f23,centro,3.14,.206,L,.49,.42)
   box(0x111217,centro,2.882,.234,L,.074,.477)
   acceso(2.51,4.054,.456,2.851)
   for(const s of [.29,4.74])box(0xb3b0a8,s,1.542,.235,.302,2.68,.461)
   box(0x282727,2.51,.356,.497,4.1,.054,.115)
   box(0x5c4a3e,salon,1.61,.053,6.38,2.54,.094)
   for(const s of [5.72,7.19,9.24,10.61]){
    box(0xb39b7b,s,1.659,.124,1.16,2.31,.037)
    face('steel',0x49423a,s-.418,1.356,.836,1.25,.154)
    for(const k of [-1,1])lamina(0xf1dab8,s+.444*k,1.988,.165,.024,1.254)
    box(0xffcf95,s,2.709,.15,.74,.031,.059,'warm')
    box(0x8f745b,s,1.355,.221,.948,.051,.141)
    for(let j=0;j<6;j++){
     const x=s+(j-2.5)*.116
     lamina([0xa0344f,0xde958d,0xccada3,0xa98288,0x824e55,0xb76a5a][j],x,1.419,.25,.072,.077)
     lamina(0x282322,x,1.493,.25,.039,.079)
    }
   }
   for(const s of [6.14,9.86]){
    box(0x899b88,s,1.068,.188,.709,.527,.107)
    box(0xa1ad97,s,.799,.256,.712,.173,.232)
    box(0x514236,s,.532,.194,.33,.396,.137)
    for(const k of [-1,1])box(0x8c9f8b,s+k*.354,.923,.284,.09,.208,.158)
    box(0xbeb5a1,s,.406,.256,.573,.057,.179,'steel')
   }
   box(0x262533,papel,1.581,.072,2.817,2.573,.134)
   for(let j=0;j<9;j++){
    const x=11.52+j*.285
    const c=[0xb95560,0xfabc72,0x58a4a3,0x815a95][j%4]
    lamina(c,x,2.398,.179,.09,.48+.144*(j%3))
    if(j%3!==1)lamina(j%2?0xc7b9a5:0xe0ded1,x,1.473+.123*(j%4),.199,.239,.35)
    lamina(c,x,.857,.197,.208,.383)
    lamina(0xe1d6c6,x,.917,.212,.169,.127)
    lamina(0x322827,x,.736,.212,.054,.056)
   }
   for(let j=0;j<18;j++)box(tinta,11.35+j*.154,1.586,.3,.027,2.59,.031)
   for(let y of [.63,1.21,1.97,2.61])box(tinta,papel,y,.323,2.82,.041,.043)
   box(0x382a24,taller,1.59,.055,L-14.1,2.604,.09)
   for(let j=0;j<3;j++){
    const y=.927+j*.436
    box(0x986c48,15.33,y,.166,2.19,.043,.227)
    for(let k=0;k<4;k++){
     const x=14.536+k*.519,c=[0x986448,0x2b2628,0xb4a793][(j+k)%3]
     const h=(j+k)%3===0?.235:.153
     b.face('solid',[P(x-.175,y+.052,.241),P(x-.16,y+.106,.241),P(x-.015,y+.128,.241),P(x+.045,y+.052,.241)],c)
     b.face('solid',[P(x-.047,y+.052,.248),P(x+.033,y+h,.248),P(x+.149,y+h-.015,.248),P(x+.156,y+.052,.248)],c)
     lamina(0xc1a588,x,y+.039,.257,.346,.032)
     lamina(0xe3cbae,x+.02,y+.111,.257,.078,.014)
    }
   }
   for(const [s,w] of [[4.87,6.37],[11.29,2.76],[14.12,L-14.13]])face('vidrioPub',0x799191,s,.336,w,2.517,.376)
   for(const x of [4.858,6.172,7.239,salon,8.867,10.07,11.277,14.088,15.162,16.594,17.71,L-.032])
    box(0x222328,x,1.593,.382,.054,2.556,.088)
   for(let k of [-1,1]){
    box(0xb4aea5,salon+.117*k,1.521,.478,.037,.857,.056,'steel')
    box(0xaa927d,17.71+k*.091,1.436,.469,.028,.566,.052,'steel')
   }
   box(0x575154,centro+2.4,.365,.412,L-4.92,.096,.199)
   grafica(rotulo('HOLA GUAPA',salon,3.138,.439,6.208,.449,'#201f23','#faf4ed'),null,(g,w,t,d)=>{
    d(98,50,44,'#e7b5bd');t('HG',98,53,40,'#65444f',73,'italic','Georgia,serif')
    t('HOLA GUAPA  NAILS AND SPA',w*.54,55,78,'#fff9ed',w*.827,'bold','Georgia,serif')
   })
   grafica(rotulo('Papelería',papel,3.14,.439,2.758,.437,'#39253c','#ffebb9'),'#39253c',(g,w,t)=>{
    t('Papelería',w*.5,54,79,'#fbe4c3',w*.83,'italic bold','Georgia,serif')
   })
   grafica(rotulo('LABORATORIO DE CALZADO',taller,3.138,.439,L-14.22,.443,'#201f23','#dfd8cd'),null,(g,w,t)=>{
    t('LABORATORIO  DE  CALZADO',w/2,54,66,'#f8f0e7',w*.975,'bold','Georgia,serif')
   })
   grafica(rotulo('ZAPATERO',17.729,2.137,.441,2.037,.297,'#222222','#fff2e8'),null,(g,w,t)=>t('ZAPATERO',w/2,52,85,'#fff7e9'))
  }
  for(let f=Math.max(1,lo);f<hi;f++){
   const y=Y(f)-(lo?0:.51),h=Y(f+1)-y-.51
   grilla(y,h-.098,Math.ceil(L/2.52),.16,0x333539,.059)
   box(0x34363b,centro,y+h-.04,.21,L,.17,.31)
   for(let k=0;k<3;k++){
    // Ventanas proyectantes. La normal cambia con el ángulo de apertura,
    // por lo que reflejan un sector distinto al del paño vertical fijo.
    const s=L-1.83-5.94*k,d=.367+.088*((k+f)%3)
    box(tinta,s,y+.69,d,1.25,.071,.099)
    b.face('glass',[P(s-.62,y+.722,d),P(s-.62,y+1.651,.201),P(s+.62,y+1.651,.201),P(s+.62,y+.722,d)],0x31363b)
    for(let j of [-1,1]){
     const a=s+j*.62,t=[P(a,y+.704,d),P(a,y+.704,.173),P(a,y+1.661,.193)]
     b.face('solid',j===1?t.reverse():t,tinta)
    }
    lamina(0x252528,s,y+1.67,.207,1.26,.053)
   }
  }
  box(0x242427,centro,H-.23,.195,L,.51,.41)
  return true
 }
 if(id===11006&&frente<-.97&&midZ> -241){
  // Calle 93B 16-58. Una franja continua de paneles cubre los tres vanos.
  const inicio=3.88,ancho=L-inicio-.55,m=inicio+ancho/2
  const gris=0x9c9da2
  box(gris,m,1.45,.081,ancho,2.51,.14)
  box(0x9d9fa2,m,3.61,.189,ancho,2.026,.362)
  box(0x646360,m,4.644,.18,ancho+.046,.062,.414)
  for(let j=1;j<=5;j++)box(0xa5a5a3,inicio+ancho*j/6,3.61,.378,.019,2.023,.025)
  for(let [s,w,y,h] of [[6.13,2.42,.39,2.18],[10.05,3.05,.674,1.86],[13.87,2.36,1.08,1.18]]){
   box(0x514f4d,s,y+h/2,.178,w+.087,h+.084,.061)
   face('steel',0x13161a,s-w*.5,y,w,h,.218)
   if(s>9){
    const z=y+h*.277
    for(let j=0;j<3;j++)box(0x5b625d,s,z+.062*j,.246,w-.08,.027,.012)
   }
   box(tinta,s,y+h/2,.245,.049,h,.076)
   box(0xd9d8d3,s,y,.255,w+.08,.055,.21)
  }
  // Cortina metálica, instalaciones y focos con brazo.
  for(let j=0;j<21;j++)box(0x444548,6.13,.45+.101*j,.292,2.43,.021,.042)
  for(let i=0;i<2;i++)box(0x908d82,10.06,.38+.13*i,.65-.17*i,3.19,.148,.93)
  box(0x62625f,11.87,4.26,.394,.033,.94,.037)
  box(0x696862,10.35,4.28,.401,5.26,.042,.039)
  for(let s of [8.12,12.96]){
   box(0x464441,s,4.266,.55,.046,.063,.39)
   box(0x373737,s,4.207,.76,.24,.121,.16)
   box(0xe0d9c1,s,4.153,.78,.187,.024,.14)
  }
  grafica(rotulo('16  58',11.67,2.548,.396,.711,.212,'#bcbcb9','#191924'),null,(g,w,t)=>t('16 58',w/2,52,93,'#131a2e'))
  grafica(rotulo('ARRIENDO',9.642,1.94,.31,.834,.624,'#cbc9ba','#813635'),'#dbd6c8',(g,w,t)=>{
   t('INMOBILIARIA',w*.5,18,12,'#554740')
   t('ARRIENDO',w*.5,47,22,'#924238')
   g.fillStyle='#625f59'
   for(let i=0;i<3;i++)g.fillRect(12,69+i*7,w-24-17*i,2.6)
  })
  // La placa metálica conserva marcas de tornillos y pintura sobre el paño ciego.
  for(let j=0;j<6;j++)box(0x68656a,4.53+j*.89,3.72,.39,.042,.096,.047)
  grafica(rotulo('16-58/pintura',4.369,1.428,.232,.943,.974,'#ccc','#222'),null,(g,w,t,d)=>{
   g.strokeStyle='#202125';g.lineWidth=3.7
   g.beginPath();g.arc(45,45,32,.13,6.18);g.stroke()
   d(32,41,4,'#313238');d(58,39,5,'#313238')
   g.beginPath();g.arc(43,45,19,.12,2.428);g.stroke()
   g.beginPath();g.moveTo(67,72);g.lineTo(90,66);g.lineTo(67,82);g.lineTo(91,76);g.stroke()
  })
  // Pasamanos tubular del acceso de servicio junto a la vitrina.
  for(let o of [.62,2.91])box(0x282727,12.678,.693,o,.064,.721,.081)
  box(0x282727,12.678,1.061,1.772,.106,.067,2.739)
  // El acceso contiguo queda en sombra, bajo una lona y dos banderas de parqueo.
  acceso(1.94,3.456,1.392,2.953)
  // El vano bajo se marca con guías y con las juntas del umbral.
  for(const s of [.46,3.41]){
   box(0x606266,s,1.574,1.443,.079,2.447,.096)
   b.face('warm',[P(s-.021,2.691,1.509),P(s-.021,2.734,1.509),P(s+.021,2.734,1.509),P(s+.021,2.691,1.509)],0xffe1a5)
  }
  for(let j=0;j<4;j++){
   const o=.432+j*.249,y=.36-j*.007
   b.face('solid',[P(.364,y,o+.024),P(.364,y,o),P(3.499,y,o),P(3.499,y,o+.024)],0x49484c)
  }
  box(0x26262b,1.94,3.406,.05,3.88,.912,.085)
  box(0x4d4e53,1.94,3.05,.74,3.89,.17,1.59)
  box(0x383945,1.94,3.326,1.412,3.84,.63,.18)
  for(const s of [.244,3.64]){
   grafica(rotulo('P',s,3.36,1.537,.44,.524,'#354173','#e5e5dc',.78),'#2a4077',(g,w,t)=>{
    g.strokeStyle='#f5efe7';g.lineWidth=3;g.strokeRect(3,3,w-6,94)
    t('P',w/2,56,84,'#fffdf4',w*.77,'bold')
   })
  }
  grafica(rotulo('PRESTIGE PARKING',1.94,3.31,1.534,2.866,.513,'#2d2d3b','#e4e2da'),null,(g,w,t)=>{
   g.shadowColor='#161421';g.shadowOffsetY=1
   const resto='RESTIGE  PARKING'
   g.font='normal 48px Arial'
   const ancho=Math.min(w*.895,g.measureText(resto).width),inicio=(w-ancho-45)/2
   t('P',inicio+20,52,76,'#f9f1e5',45,'normal','Georgia,serif')
   t(resto,inicio+45+ancho/2,57,48,'#f3eee7',ancho,'normal')
  })
  box(0x34333a,3.26,.558,1.014,.91,.468,1.326)
  box(0x9e4a36,3.26,1.086,1.014,.91,.644,1.326)
  box(0x562f2b,3.26,1.429,1.017,.96,.075,1.379)
  box(0x973d2b,3.26,1.494,1.017,.94,.059,1.345)
  box(0x312d2a,3.28,1.124,1.69,.31,.363,.064)
  lamina(0x80927e,3.28,1.207,1.731,.197,.054)
  lamina(0xe3d7bb,3.28,1.097,1.731,.217,.029)
  for(let i=0;i<5;i++)lamina(0x241f20,3.26,.444+i*.052,1.683,.559,.021)
  for(let i=0;i<3;i++)box(0x696662,6.13,.431+i*.722,.324,2.461,.039,.046)
  for(let i=0;i<2;i++){
   const s=6.13+(i-.5)*2.465
   box(0x3c393b,s,1.493,.308,.073,2.22,.114)
   for(let j=0;j<3;j++)lamina(0xa5a196,s,.693+.845*j,.372,.034,.036)
  }
  box(0x343235,6.128,.456,.371,.281,.104,.053)
  return true
 }
 if(id===11007&&midZ> -256&&(frente<-.95||Math.sin(ang)>.97)){
  face('clay',ladrillo93,0,Y(lo),L,H-Y(lo),.051,2.23)
  // Paños de ladrillo con ventanas continuas en la esquina.
  if(lo){
   for(let f=lo;f<hi;f++){
    const y=Y(f)+.81
    const grupos=frente<-.95?[[1.17,2.26],[7.53,8.02]]:[[4.86,9.45],[17.37,9.86],[27.55,3.782]]
    for(const [s,w] of grupos){
     if(s+w/2>L+.03)continue
     box(0x513e31,s,y+.812,.081,w+.12,1.768,.084)
     panel(s,y,w,1.614,.153,0x343134)
     const n=Math.ceil(w/2.41)
     for(let j=1;j<n;j++)box(tinta,s-w*.5+w*j/n,y+.809,.18,.048,1.624,.057)
     box(0x805942,s,y+1.76,.171,w+.29,.149,.333)
     box(0x76543e,s,y-.046,.133,w+.12,.093,.313)
    }
   }
   if(frente<-.95)for(let j=0;j<6;j++)box(0xad7d5f,2.477+j*.171,(H+Y(lo))*.5,.125,.084,H-Y(lo),.203)
   return true
  }
  if(frente<-.95&&L>3){
   if(midX> -66){
    // Caffa. Una barra continua, tres taburetes y los colgantes
    // se ven por detrás del vidrio. La puerta al oeste llega al piso.
    const disco=m=>grafica(m,null,(g,w,t,d)=>{
     d(50,50,49,'#f9f4e8');d(50,50,41,'#6f4531');d(50,50,39,'#fff9ef')
     g.translate(50,50);g.rotate(-.11)
     t('Caffa',0,0,44,'#3f1a15',76,'italic bold','Georgia,serif')
     d(-27,-34,1.7,'#603324');d(-24,-37,1,'#603324')
    })
    box(0x251e1d,centro,1.546,.098,L-.137,2.43,.063)
    for(const s of [.42,1.13,1.836]){
     box(0x6c4432,s,1.25,.206,.715,.233,.153)
     box(0x24211e,s,.734,.252,.059,.761,.076)
     box(0xa97e50,s,1.029,.292,.346,.081,.151)
     box(0x292221,s,2.504,.192,.019,.396,.024)
     b.rod('warm',0xffc576,P(s,2.184,.187),P(s,2.329,.187),.057,.029,7)
    }
    box(0xbb8859,1.131,1.372,.24,2.161,.067,.19)
    // Por encima de la barra se distinguen el molino y la cafetera.
    box(0x39332e,.48,1.606,.183,.49,.386,.089)
    lamina(0xad9e8f,.48,1.704,.238,.461,.162)
    for(let x of [.386,.568]){
     lamina(0x312922,x,1.719,.246,.058,.054)
     lamina(0xe6ded1,x,1.478,.253,.127,.126)
    }
    box(0x625348,.929,1.558,.239,.179,.306,.139)
    b.rod('solid',0x382d28,P(.929,1.712,.231),P(.929,1.914,.231),.051,.118,8)
    for(let x of [1.36,1.803]){
     box(0xe1d6c1,x,1.473,.265,.142,.137,.122)
     lamina(0x523928,x,1.524,.338,.139,.034)
    }
    box(0x836344,1.127,2.064,.217,2.128,.05,.162)
    for(let j=0;j<10;j++){
     const x=.189+j*.206,h=.137+.041*(j%3)
     lamina([0xa06746,0xe0bd8a,0x866449,0x446360][j%4],x,2.091+h*.5,.184,.143,h)
     lamina(0xd5c9b1,x,2.176,.193,.084,.05)
    }
    for(let i=0;i<9;i++)box(0x9d6e4e,2.377+i*.074,.951,.213,.046,1.016,.084)
    face('vidrioPub',0xabb8bc,.06,.415,L-.12,2.316,.391)
    for(let x of [.059,1.157,2.251,L-.053])box(0x24211e,x,1.551,.399,.044,2.423,.057)
    for(let y of [.636,2.744])box(0x24211e,1.154,y,.405,2.228,.057,.079)
    box(0xa16d51,1.148,.489,.24,2.216,.283,.37)
    box(0xafa69b,L-.214,1.436,.462,.023,.547,.046,'steel')
    b.rod('solid',0x452e24,P(centro,3.288,.086),P(centro,3.288,.28),.558,.561,28)
    disco(rotulo('Caffa',centro,3.288,.291,1.154,1.154,'#fff8ef','#46251b'))
    box(tinta,.2,3.232,.49,.072,.072,.91)
    b.rod('solid',tinta,P(.11,3.232,.836),P(.28,3.232,.836),.249,.249,18)
    for(const k of [-1,1])disco(sign('Caffa','#fff8ef','#46251b',...P(.195+k*.096,3.232,.836),.486,.486,ang+Math.PI+k*Math.PI/2))
    b.rod('solid',0xba795a,P(2.099,.343,.756),P(2.099,.748,.756),.147,.186,10)
    b.rod('solid',0x594b35,P(2.099,.734,.756),P(2.098,1.484,.756),.024,.019,5)
    for(let k=0;k<4;k++){
     const x=.304*Math.cos(k*.785),z=.304*Math.sin(k*.785)
     b.face('ash',[P(2.099-x,1.061,.756-z),P(2.099+x,1.061,.756+z),P(2.099+x,1.849,.756+z),P(2.099-x,1.849,.756-z)],0x9bb472)
    }
   }else if(midX> -77){
    // Bruselas. La cartelera en el paño fijo deja libre el acceso a la derecha.
    box(0x222025,2.978,1.571,.126,5.605,2.506,.115)
    box(0x161619,1.218,1.494,.209,2.027,2.32,.063)
    box(0x2d2022,3.932,1.588,.244,3.365,2.084,.136)
    box(0x78221c,2.967,2.882,.188,5.662,.523,.34)
    grafica(rotulo('Bruselas',2.967,2.882,.369,5.603,.49,'#751d20','#fff4cb'),'#721c20',(g,w,t)=>{
     t('Bruselas',w*.53,54,106,'#fff3d9',w*.507,'900','Georgia,serif')
     for(const [x,a,q] of [[.134,'Delikatessen','Bebidas · Snacks'],[.894,'Licores','Café']]){
      t(a,w*x,27,37,'#ffe17a',w*.226,'bold','Georgia,serif')
      t(q,w*x,74,38,'#ffe17a',w*.23,'bold','Georgia,serif')
     }
    })
    grafica(rotulo('ELIGE UN AÑO EXTRA',3.933,1.596,.322,3.189,1.935,'#541917','#ede9e0'),'#2d1918',(g,w,t,d)=>{
     d(w*.689,46,42,'#ac312b')
     for(let i=0;i<3;i++)t(['ELIGE','UN AÑO','EXTRA'][i],w*.692,25+i*16,15,'#fff5e8',w*.428,'900')
     for(const [x,y,s] of [[26,89,.84],[51,84,1.03]]){
      g.save();g.translate(x,y);g.scale(s,s)
      g.fillStyle='#d49b47';g.fillRect(-4,-77,8,27);d(0,-47,13,'#ce9147')
      g.fillRect(-13,-48,26,48);g.fillStyle='#862f27';g.fillRect(-10,-41,20,28);g.fillRect(-5,-80,10,9)
      d(0,-29,7,'#eac167');g.restore()
     }
     g.fillStyle='#efdbb8';g.fillRect(5,93,w-10,1.5)
    })
    face('vidrioPub',0xc1b09c,2.31,.634,3.258,1.94,.354)
    for(let j=0;j<3;j++){
     const y=1.398+j*.365
     box(0x674a32,1.273,y,.281,1.817,.038,.085)
     for(let i=0;i<9;i++){
      const x=.487+i*.188
      if(i===6&&j===2)continue
      botella(x,y+.021,.303,.224+.042*((i+j)%3),i+2*j)
     }
    }
    face('vidrioPub',0xbfb3aa,.278,.423,1.941,2.154,.336)
    for(let s of [.267,1.219,2.213])box(tinta,s,1.493,.344,.049,2.236,.071)
    box(0xb5aa9e,1.384,1.356,.394,.033,.578,.049,'steel')
    box(0xffe2b5,1.251,2.498,.306,1.578,.057,.038,'warm')
    box(0xba2824,.721,.832,.44,.787,.96,.553)
    box(0xf5ede0,.721,.928,.724,.759,.547,.022)
    grafica(rotulo('Crem Helado',.721,.93,.743,.592,.496,'#fff3e7','#a32731'),'#f5ede0',(g,w,t,d)=>{
     d(w*.5,50,47,'#b32e35')
     for(const [j,l] of ['Crem','Helado'].entries())t(l,w/2,34+33*j,35,'#ffedda',88,'italic bold','Georgia,serif')
    })
    for(let j=0;j<3;j++)box(0x6f1b21,.719,.397+.076*j,.734,.67,.032,.018)
    box(0xb8a492,9.046,1.594,.13,2.534,2.601,.226)
    panel(9.046,.352,2.01,2.156,.263,0x242626)
    for(const s of [8.04,9.046,10.052])box(tinta,s,1.441,.296,.048,2.194,.086)
    for(let k of [-1,1])box(0xafaba1,9.046+k*.12,1.468,.38,.034,.628,.074,'steel')
    grafica(rotulo('93B 16-66',8.52,2.688,.262,1.096,.231,'#b8a492','#312a26'),null,(g,w,t)=>t('93ᴮ  16-66',w/2,54,81,'#352e29'))
   }else{
    box(0x14171b,centro,1.608,.139,L-.49,2.561,.12)
    for(let i=0;i<22;i++)box(0x403937,.287+i*(L-.574)/21,1.614,.241,.063,2.547,.126)
    for(let y of [.46,1.35,2.787])box(0x544843,centro,y,.311,L-.394,.067,.054)
    box(0x514641,centro,1.604,.327,.084,2.548,.065)
    for(let k of [-1,1])box(0x82766a,centro+k*.159,1.506,.384,.043,.334,.085,'steel')
   }
   return true
  }
  if(frente<-.95)return true
 }
 if(id===12024&&!lo&&frente>.95&&midZ< -214){
  // La crujía oriental está retranqueada tras una jardinera. El pórtico
  // principal ocupa 24 m de la huella, con cuatro columnas color arena.
  const fin=L-5.74,puerta=fin*.59
  const reticula=(y,h,n,o,marco,espesor)=>{
   panel(fin*.5,y,fin,h,o,0x273035)
   for(let j=0;j<=n;j++)box(marco,j*fin/n,y+h*.5,o+.055,espesor,h,.103)
   for(const yy of [y,y+h])box(marco,fin*.5,yy,o+.061,fin,.095,.13)
  }
  reticula(.53,5.88,15,.14,0xbabaab,.09)
  // La planta de acceso es más oscura que los pisos de oficinas.
  face('steel',0x151b21,0,.56,fin,5.82,.164)
  box(0xb5b6b3,fin*.5,3.42,.248,fin,.105,.16)
  for(let k=1;k<=4;k++){
   const x=fin*k/5
   box(0xd3a377,x,3.36,.39,.61,6.32,.82)
   for(let j=1;j<6;j++)lamina(0x877560,x,.36+j*.9,.815,.611,.022)
   box(0x887662,x,.669,.425,.679,.192,.863)
   box(0x816952,x,6.434,.425,.682,.104,.861)
  }
  for(let s of [puerta-1.48,puerta+1.48]){
   panel(s,.59,2.91,2.68,.297,0x141c20)
   for(let k of [-1,0,1])box(0x959c9f,s+k*1.439,1.94,.364,.065,2.75,.083)
   for(let k of [-1,1]){
    box(0xb4aba0,s+.16*k,1.6,.44,.038,1.17,.08,'steel')
    for(let y of [1.089,2.108])box(0x979594,s+.16*k,y,.378,.043,.047,.127)
    for(let y of [.677,3.173])box(0xa4a297,s+k*.748,y,.363,1.38,.081,.087)
   }
   for(let k=0;k<10;k++)lamina(0xacb3b0,s+(k-4.5)*.284,1.735,.315,.186,.055)
   box(0x787973,s,3.32,.378,2.934,.136,.269)
   box(0xffdb9a,s,3.248,.446,1.234,.024,.094,'warm')
  }
  // La pared de sombra del edificio contiguo se lee a través de la separación.
  face('steel',0x1c2126,fin,.29,L-fin,H-.31,.15)
  for(let y=3.72;y<H;y+=3.25)box(0x6c7070,(fin+L)/2,y,.192,L-fin,.235,.213)
  box(0xddd7ca,fin,3.9,.39,.47,7.29,.85)
  box(0xd4c8b5,fin*.5,.39,.54,fin,.32,1.14)
  for(let j=0;j<3;j++){
   const altura=.386+j*.081
   box(0xb5b1a6,centro,altura-.046,2.76-j*.55,11.52,.094,1.46)
   box(0x786f62,centro,altura-.045,3.496-j*.55,11.52,.042,.023)
   for(let i=1;i<8;i++)box(0x908778,centro-5.76+i*1.44,altura+.004,2.76-j*.55,.015,.013,1.46)
  }
  for(let side of [-1,1]){
   box(0xd4ccbc,centro+side*6,.46,2.19,.43,.37,2.71)
   box(0x827f75,centro+side*6,.677,2.19,.43,.056,2.71)
  }
  for(let f=2;f<hi;f++){
   const y=Y(f),a=f===2?6.35:y-.81
   reticula(a+.83,y+2.43-a-.84,17,.175,0xa6a5a1,.062)
   box(0x6e7376,fin*.5,a+.4,.27,fin,.83,.48)
   for(let i=0;i<6;i++)lamina(i%2?0xa9adad:0x969d9f,fin*.5,a+.07+.133*i,.521,fin,.052)
  }
  box(0xf0eae0,fin*.5,H-.35,.36,fin+.3,.74,.83)
  for(let s of [.36,fin-.36])box(marfil,s,(H+5.76)*.5,.41,.91,H-5.76,.99)
  return true
 }
 if(id===12023&&frente>.96&&midZ< -215){
  for(let k=lo;k<hi;k++){
   let y=Y(k),h=Y(k+1)-y
   grilla(y+.08,h-.13,Math.round(L/1.43),.155,0x393d42,.064)
   box(tinta,centro,y+.08,.209,L,.16,.23)
   box(0x46505b,centro,y+h-.65,.218,L,.062,.1)
  }
  if(!lo&&L>8){
   // Aluminio, listones bajo la marquesina y remate de las dos hojas.
   const ancho=7.52,vuelo=1.98
   b.face('paving',[
    P(centro+ancho/2,.438,.24),P(centro+ancho/2,.329,vuelo),
    P(centro-ancho/2,.329,vuelo),P(centro-ancho/2,.438,.24)
   ],0xc1bcb0,[4,0,4,1,0,1,0,0])
   for(let j=1;j<8;j++){
    const s=centro-ancho/2+j*ancho/8
    b.face('solid',[P(s+.019,.441,.24),P(s+.019,.332,vuelo),P(s,.332,vuelo),P(s,.441,.24)],0x817e74)
   }
   for(let j=0;j<5;j++)box(j%2?0x796653:0x6a5844,centro+(j-2)*1.48,3.134,1.008,1.403,.023,1.954)
   box(0x222e38,centro,3.21,1.04,8.4,.14,2.32)
   box(0x566167,centro,3.288,1.04,8.441,.052,2.344)
   for(let k of [-1,1]){
    const x=centro+k*3.69
    box(0x2f383b,x,1.739,2.012,.119,2.874,.131)
    box(0x7d827e,x,.531,2.012,.173,.452,.192)
    b.rod('solid',0x928a7e,P(x,3.323,2.077),P(x,4.657,.23),.019,.019,5)
    const s=centro+k*1.038
    panel(s,.389,2.063,2.718,.284,0x243437)
    box(0x5a6264,s,3.096,.334,2.073,.098,.139)
    box(0x9a9088,s,1.466,.381,.042,.841,.097,'steel')
    box(0xffd498,s,3.123,1.58,.714,.033,.17,'warm')
    for(const j of [-1,0,1])box(tinta,s+j*1.014,1.719,.334,.046,2.731,.149)
   }
  }
  return true
 }
 return false
}

export function espacioNorte({b,sign,circle,pad}){
 const pieza=(c,...args)=>b.box('solid',c,...args)
 const tubo=(a,q,d=.032)=>b.rod('solid',tinta,a,q,d,d,5)
 function rejilla(x,z,w,y){
  // Canal transversal enrasado. Cada ranura son solo dos triángulos.
  pad('solid',0x46443f,x,z,w,.173,y)
  for(let k of [-1,1])pad('solid',0x9d998e,x,z+.078*k,w,.018,y+.005)
  const n=Math.max(4,Math.floor(w/.078))
  for(let i=0;i<n;i++){
   const d=x-w/2+w*(i+.5)/n
   pad('solid',i%9?0x88877d:0x726d67,d,z,w/n*(i%9?.59:.87),.149,y+.004)
  }
 }
 function tapa(x,z,y,w=.687){
  pad('solid',0x5b554e,x,z,w,w*.784,y)
  pad('solid',0xb3ab9c,x,z,w-.039,w*.784-.039,y+.006)
  pad('old',0x948d80,x,z,w-.071,w*.784-.071,y+.012,.763)
  for(let k of [-1,1])pad('solid',0x575449,x+k*w*.29,z,.048,.081,y+.018)
 }
 // Losas de acceso, vado de concreto y adoquín roto en el 16-58.
 pad('paving',0xd5ccc0,-57.89,-236.992,34.01,7.026,.326,3.92)
 pad('paving',0xbabbb6,-59.108,-238.139,6.72,4.232,.338,4.23)
 pad('paving',0xadaea5,-61.082,-238.139,2.672,4.232,.343,2.75)
 pad('paving',0xd2d1c9,-54.31,-234.76,20.875,2.556,.349,4.2)
 // El sardinel sigue la pendiente de la 93B. Las losas anteriores salían
 // hasta la calzada y ocultaban el remate del andén visto desde el café.
 for(let j=0;j<14;j++){
  const x=-73.664+j*2.431
  pieza(j%3?0xc0baab:0xb4afa4,x,.334,-233.151+.004*x,2.416,.065,.232,.004)
 }
 pad('pavers',0xd6b7ae,-49.58,-238.218,12.43,4.36,.336,3.211)
 pad('paving',0xbab4a6,-51.62,-237.869,3.088,4.66,.345,3.77,-.123)
 rejilla(-45.618,-238.549,3.454,.347)
 tapa(-47.854,-234.323,.357,.878)
 tapa(-71.479,-234.595,.338)
 // Las cintas terminan antes de la senda que bordea el sardinel.
 for(const x of [-47.358,-43.826])pad('paving',0xbaa995,x,-237.278,.098,2.472,.342,.98)
 for(const x of [-46.121,-44.665])pad('pavers',0xb9a096,x,-237.277,.277,2.455,.343,3.211)
 for(let j=0;j<11;j++){
  const z=-239.949+.388*j
  pad('solid',0x848178,-51.62+(z+237.869)*.123,z,2.822,.021,.348,1,.068*Math.sin(j*8))
 }
 for(const [x,z] of [[-55.712,-238.391],[-55.718,-239.646],[-52.808,-238.96]]){
  for(let k=0;k<3;k++){
   const dx=.189*Math.cos(k),dz=.189*Math.sin(k)
   b.face('ash',[[x-dx,.331,z-dz],[x+dx,.331,z+dz],[x+dx,.691,z+dz],[x-dx,.691,z-dz]],0x7a9555)
  }
 }
 b.face('paving',[[-54.291,.35,-238.505],[-53.61,.35,-238.505],[-53.61,.593,-240.06],[-54.291,.593,-240.06]],0xdcd3c3)
 for(let j=0;j<20;j++)pieza(0xbec0bd,-62.53+.184*j,1.245,-240.179,.072,1.818,.082)
 pieza(0xaca99f,-60.81,.384,-240.102,3.64,.078,.141)
 for(let x of [-62.422,-59.129]){
  pieza(0x989488,x,1.264,-240.123,.126,1.874,.177)
  for(let y of [.557,1.785])pieza(0x535652,x,y,-240.007,.174,.053,.083)
 }
 pieza(0xaaa9a3,-60.773,2.234,-240.127,3.682,.276,.184)
 for(let j=0;j<17;j++)pad('solid',0x867f78,-74+j*2.016,-234.38,.018,2.074,.333)
 for(let y of [.414,2.135,2.351])pieza(0xbab9b6,-61.06,y,-240.11,2.91,.104,.12)
 for(let j=0;j<6;j++)circle(-62.51+j*.51,-240.11,.26)
 // Dorso de la señal desde la calzada.
 const posteX=-57.27,posteZ=-234.72
 b.rod('solid',0x969798,[posteX,.302,posteZ],[posteX,3.31,posteZ],.038,.033,7)
 for(const y of [2.481,3.084]){
  const r=y>3?.444:.33
  const punta=(a,h)=>[posteX+.57*a,y+h,posteZ+.821*a]
  const q=[punta(0,r),punta(r,0),punta(0,-r),punta(-r,0)]
  b.face('solid',q,0x9c9d9e)
  b.face('solid',q.slice().reverse(),0xb2b2af)
  pieza(0x838581,posteX,y,posteZ,.474,.043,.067,.96)
 }
 circle(posteX,posteZ,.06)
 // Dos mesas con sillas independientes frente al café.
 for(let x of [-66.64,-64.815]){
  const z=-238.15
  tubo([x,.348,z],[x,1.08,z],.043)
  pieza(0x574438,x,1.101,z,.666,.039,.652)
  pieza(0x35332e,x,.355,z,.375,.041,.357)
  for(let k of [-1,1]){
   const X=x+k*.172
   b.rod('solid',0xe2dbc9,[X,1.119,z],[X,1.238,z],.041,.06,7)
   pad('solid',0x452c21,X,z,.071,.075,1.234)
  }
  for(let k of [-1,1]){
   const X=x+.567*k
   pieza(tinta,X,.764,z,.369,.053,.361)
   for(let m of [-1,1])tubo([X+.123*m,.341,z],[X+.082*m,.762,z],.026)
   pieza(0x3c3b39,X+.187*k,.947,z,.048,.359,.371)
  }
  circle(x,z,.73)
 }
 // Sombrillas de la terraza entre el parqueadero y la esquina de BBC.
 for(const x of [-43.469,-41.49]){
  const z=-237.658
  tubo([x,.329,z],[x,2.461,z],.028)
  pieza(0x765443,x,1.067,z,.813,.062,.79)
  pieza(0x322f2a,x,.379,z,.463,.086,.454)
  pieza(0x423c36,x,2.488,z,.125,.113,.125)
  for(let i=0;i<12;i++){
   const punto=j=>[x+.972*Math.cos(j*Math.PI/6),2.147,z+.972*Math.sin(j*Math.PI/6)]
   const t=[x,2.482,z]
   b.face('solid',[t,punto(i+1),punto(i)],i%2?0xe6dbc4:0xd3c8b7)
   b.face('solid',[t,punto(i),punto(i+1)],0xb2a897)
   const caida=j=>{const [x,y,z]=punto(j);return [x,y-.059,z]}
   b.face('solid',[punto(i),punto(i+1),caida(i+1),caida(i)],i%2?0xb9ab94:0xc7bea9)
   if(!(i%2))tubo([x,2.283,z],punto(i),.013)
  }
  circle(x,z,.44)
 }
 // Gringo Taquería. La lona naranja gira al costado del paso de carros.
 const gx=-35.75,gz=-235.884,gw=5.29,gd=4.12,pared=gx-gw/2
 pieza(0x252126,gx,1.73,gz-gd,gw,2.818,.115)
 pieza(0x797575,pared,1.728,gz-gd/2,.086,2.826,gd)
 pieza(0x745747,gx,3.167,gz-gd*.5,gw+.245,.112,gd+.36)
 pieza(0x222026,gx,3.074,gz-gd*.5,gw+.236,.081,gd+.364)
 for(const x of [pared,gx,gx+gw/2]){
  pieza(tinta,x,1.726,gz,.091,2.849,.083)
  circle(x,gz,.085)
 }
 pieza(0x5a3930,gx,.805,gz-2.96,gw-.15,.946,.919)
 pieza(0x996441,gx,1.304,gz-2.93,gw,.081,1.003)
 for(let j=0;j<8;j++){
  const x=gx+(j-3.5)*.614
  pieza(0x9c694a,x,.85,gz-2.49,.553,.633,.049)
  if(j%2){
   const z=gz-2.118
   tubo([x,3.049,z],[x,2.478,z],.012)
   b.rod('solid',0x26201c,[x,2.291,z],[x,2.518,z],.179,.069,8)
   b.box('warm',0xffdaa4,x,2.292,z,.181,.042,.179)
  }
 }
 // Mostrador y cocina vistos al nivel del peatón. La campana, la repisa
 // y las luminarias están en planos separados bajo la lona de la taquería.
 const paredFondo=gz-gd+.07
 const fondo=(c,x,y,w,h,o)=>b.face('solid',[
  [x-w/2,y-h/2,paredFondo+o],[x+w/2,y-h/2,paredFondo+o],
  [x+w/2,y+h/2,paredFondo+o],[x-w/2,y+h/2,paredFondo+o]
 ],c)
 fondo([0x78675b,0x8b725f,0xa68f79,0x928371],gx,1.817,gw-.19,1.488,.027)
 for(let j=0;j<9;j++)fondo(0x645851,gx,1.277+j*.154,gw-.193,.014,.039)
 for(let j=0;j<15;j++)fondo(0x746356,gx+(j-7)*.339,1.817,.015,1.476,.042)
 pieza(0x484445,gx+.824,2.591,paredFondo+.385,2.576,.338,.707)
 pieza(0x87847f,gx+.824,2.392,paredFondo+.418,2.644,.099,.799)
 b.box('warm',0xffdb9a,gx+.824,2.325,paredFondo+.512,2.128,.04,.096)
 pieza(0x776960,gx,1.258,paredFondo+.376,gw-.229,.166,.648)
 pieza(0x494544,gx+.805,1.425,paredFondo+.426,2.204,.175,.56)
 for(let j=0;j<2;j++){
  const y=1.55+j*.456
  pieza(0x563725,gx-1.501,y,paredFondo+.14,1.777,.052,.34)
  for(let k=0;k<7;k++){
   const x=gx-2.2+k*.232
   fondo([0x795137,0xb4864b,0x5c6439,0xb44721][(k+j)%4],x,y+.156,.147,.25,.164)
   fondo(0x4e3929,x,y+.284,.149,.038,.17)
   fondo(0xe7cb9f,x,y+.148,.122,.102,.177)
  }
 }
 for(const x of [gx-1.7,gx+.63]){
  pieza(0x44372f,x,1.414,gz-2.724,.531,.144,.279)
  for(let k=-1;k<=1;k++){
   const d=x+k*.147
   pieza([0x833b25,0xb79a56,0x657344][k+1],d,1.547,gz-2.713,.103,.194,.104)
   pieza(0xb4a17d,d,1.676,gz-2.713,.059,.073,.068)
  }
 }
 for(let j=0;j<6;j++)pieza(0x584739,pared-.058,2.243,gz-.284-j*.705,.043,1.306,.064)
 for(let y of [1.622,2.896])pieza(0x493931,pared-.062,y,gz-gd/2,.063,.076,gd)
 for(let k of [-1,1])pieza(0x302929,gx+k*gw*.5,2.873,gz-gd/2,.121,.169,gd)
 const tacos=m=>grafica(m,'#b45b38',(g,w,t,d)=>{
  for(const x of [46,w-46]){
   d(x,50,36,'#e9c973');d(x,50,29,'#773221')
   for(let k=0;k<15;k++){
    const a=k*2.4,r=6+k*1.352
    d(x+Math.cos(a)*r,50+Math.sin(a)*r,6,['#8ca453','#e3b162','#c84421'][k%3])
   }
  }
  t('Gringo Taquería',w*.5,50,69,'#fce6c3',w-184,'italic bold','Georgia,serif')
  for(let j=1;j<9;j++)d(w*.5+(j-4.5)*19,91,3,j%2?'#ffc961':'#e7bc83')
 })
 pieza(0xae5634,gx,2.621,gz+.033,gw,.829,.063)
 tacos(sign('Gringo Taquería','#ae5634','#fce6c3',gx,2.617,gz+.073,gw-.05,.817))
 tacos(sign('Gringo Taquería','#ae5634','#fce6c3',pared-.055,1.233,gz-gd/2,gd-.073,.671,Math.PI/2))
 pieza(0x181a1d,pared-.049,.633,gz-gd/2,.055,.562,gd-.051)
 for(let j=0;j<4;j++)circle(pared,gz-.51-j,.524)
 for(let j=0;j<6;j++)circle(gx-2.194+j*.878,gz-2.941,.544)
 // Patio con comercio en dos niveles. La escalera se orienta hacia el interior de la U.
 // Un paño de adoquín con junta real en la textura sustituye miles de caras.
 const enlosado=(left,right,edge,rows,y)=>{
  const d=.21*rows
  pad('pavers',0xf1dad2,(left+right)/2,edge-d/2,right-left,d,y,2.92)
 }
 pad('paving',0xf6b399,54.3,-245.44,42.25,16.57,.331,3.49)
 enlosado(33.2,68.8,-237.21,12,.334)
 pad('paving',0xb2b6ad,54.3,-235.55,44.4,3.16,.317,3.11)
 pad('paving',0xe6dcc8,54.3,-237.08,42.25,.235,.337,2.6)
 // Estaciones con base de hormigón y andén continuo por detrás.
 function bahia(x,z,w,d,signo){
  const r=w/2,h=d/2
  pieza(0x777a78,x,.231,z,w,.104,d)
  pad('paving',0xb2b4b3,x,z,w,d,.286,3.11)
  pieza(0x949895,x,.303,z,w-.18,.034,d-.13)
  pad('paving',0xd6dad6,x,z,w-.19,d-.14,.322,3.27)
  for(let k=0;k<8;k++){
   const X=x-r+w*(k+.5)/8
   pieza(k%2?0x93958e:0x888b83,X,.334,z-signo*(h+.056),w/8-.014,.207,.148)
   pad('solid',0x939595,X,z,.017,d-.14,.324)
  }
  pad('solid',0x636861,x,z-signo*(h-.066),w-.26,.046,.324)
 }
 // Las bicicletas centrales llegan con el tramo. Dos módulos extremos
 // permanecen visibles mientras se descarga el resto de cada estación.
 function extremo(x,z,lado){
  const p=(dx,h,d)=>[x+lado*dx,h,z+lado*d]
  const barras=(a,q,c,r)=>b.rod('solid',c,p(...a),p(...q),r,r,4)
  pieza(0x4c5454,x,.354,z,2.89,.052,.33)
  for(let k=-1;k<=1;k++){
   const s=.965*k,u=s+.19,Q=(i,y,o)=>[u+i,y,o]
   const c=[0xb6434e,0x26384d,0xde792a][k+1]
   pieza(0x696e6c,...p(s,.81,0),.18,.96,.24)
   pieza(0x194a78,...p(s,1.33,0),.202,.097,.251)
   pieza(0x344948,...p(s,1.207,.129),.167,.15,.023)
   pieza(0x94c95e,...p(s,1.244,.146),.053,.023,.013)
   for(const o of [-.41,.68]){
    const aro=j=>Q(0,.654+.322*Math.sin(j*Math.PI/6),o+.322*Math.cos(j*Math.PI/6))
    for(let j=0;j<12;j++){
     barras(aro(j),aro(j+1),0x23282a,.028)
     if(j<3)barras(aro(j*2),aro(j*2+6),0x929491,.005)
    }
   }
   const pts=[[-.41,.654],[.11,.66],[.39,1.076],[.68,.654],[.19,1.261],[-.3,1.078]].map(([o,h])=>Q(0,h,o))
   for(const [a,d] of [[0,1],[1,2],[2,3],[0,5],[1,5],[5,2],[2,4]])barras(pts[a],pts[d],c,.033)
   pieza(tinta,...p(u,1.265,.19),.62,.053,.072)
   pieza(tinta,...p(u,1.115,-.31),.18,.08,.273)
   pieza(c,...p(u,.885,-.407),.13,.163,.29)
   pieza(0x3e4745,...p(u,1.01,.648),.29,.23,.29)
   circle(x+lado*u,z+lado*.14,.52)
  }
 }
 bahia(58.81,-235.94,13.37,2.25,1)
 extremo(63.47,-236.04,1)
 // La señal de prohibido parquear está fuera del paso entre los módulos.
 const sx=65.95,sz=-235.07
 tubo([sx,.29,sz],[sx,2.81,sz],.048)
 for(let [r,c,d] of [[.388,0xc6c0ae,0],[.37,0xb82925,.015],[.286,0xe5e3d4,.023]]){
  for(let j=0;j<24;j++){
   const punta=i=>[sx+r*Math.cos(i*Math.PI/12),2.78+r*Math.sin(i*Math.PI/12),sz+d]
   b.face('solid',[[sx,2.78,sz+d],punta(j),punta(j+1)],c)
  }
 }
 pieza(tinta,sx-.094,2.78,sz+.033,.057,.393,.014)
 for(let y of [2.786,2.946])pieza(tinta,sx,y,sz+.033,.19,.057,.014)
 pieza(tinta,sx+.083,2.864,sz+.033,.057,.172,.014)
 b.rod('solid',0xb82925,[sx-.237,3.017,sz+.06],[sx+.237,2.543,sz+.06],.041,.041,6)
 circle(sx,sz,.084)
 // Placa gris entre la línea de bicicletas y la calle. Juntas oblicuas
 // y poste informativo del costado de la escalera.
 pad('paving',0xb9b8b1,55.72,-234.06,21.9,1.83,.327,3.67)
 for(let j=0;j<9;j++)pad('solid',0x80817b,46.3+2.35*j,-234.06,.023,1.66,.331,1,.094)
 pieza(0x848279,51.18,1.158,-236.21,.192,1.69,.27)
 pieza(0xada99d,51.18,1.897,-236.21,.223,.44,.31)
 circle(51.18,-236.21,.13)
 // Una arista diagonal continua une el adoquín de la plazoleta y el andén.
 // Las juntas separan paños con las UV alineadas al borde de la calle.
 const arista=i=>[36.816+1.17*i,-236.841+.247*i]
 for(let i=0;i<8;i++){
  const [x,z]=arista(i),[u,v]=arista(i+1)
  const y=.373,h=.347,t=-237.285
  b.face('paving',[[x,h,z],[u,h,v],[u,y,t],[x,y,t]],i%3?0xe6b096:0xdfa88c,[0,(z-t)/2,1,(v-t)/2,1,0,0,0])
  b.face('solid',[[x,.316,z],[u,.316,v],[u,h,v],[x,h,z]],0x938980)
  pieza(0xc3bdb0,(x+u)/2,h,(z+v)/2,1.184,.045,.129,Math.atan2(v-z,u-x))
 }
 rejilla(40.182,-239.123,3.167,.351)
 tapa(49.725,-233.975,.336)
 tapa(68.302,-235.094,.329,.816)
 for(let k=0;k<11;k++){
  const x=35.1+k*2.94
  pad('old',0xaaa18c,x,-235.61,.023,2.87,.322,1.8)
 }
 pieza(0xb0ab9d,54.3,.306,-236.96,42.25,.065,.07)
 for(let x of [35.6,39.7,43.8,47.9,52,56.1,60.2,64.3]){
  pad('paving',0xdfd7c3,x,-238.43,.12,2.58,.339,1.52)
 }
 for(let i=0;i<17;i++){
  const y=.33+(i+1)*.195,z=-240.61-i*.317
  pieza(0xbeb5a2,53.75,y-.104,z,2.48,.21,.327)
  pieza(0x514b46,53.75,y-.015,z+.157,2.51,.032,.042)
  if(i%4===0)for(let x of [52.56,54.94])tubo([x,y,z],[x,y+1,z])
 }
 for(let x of [52.56,54.94]){
  for(let h of [-.234,.51,1])tubo([x,.528+h,-240.61],[x,3.644+h,-245.682],h>0?.038:.095)
 }
 pieza(0xc7bfad,53.76,3.49,-246.39,2.55,.31,1.37)
 for(let x=52.55;x<55.16;x+=.42)circle(x,-240.56,.24)
 for(let x of [57.5,60.4,63.4,66.45]){
  const z=-245.35+(x-57.5)*.25
  pieza(0x70513e,x,1.08,z,1.18,.07,.83)
  tubo([x,.33,z],[x,1.05,z],.052)
  for(let k of [-1,1]){
   pieza(tinta,x+k*.82,.77,z,.43,.067,.45)
   pieza(tinta,x+k*.99,1.05,z,.049,.57,.48)
   for(let m of [-1,1])tubo([x+k*.84,.33,z+m*.18],[x+k*.84,.74,z+m*.18])
  }
 }
 // La pasarela interior suaviza las aristas del predio. Su radio cambia al
 // girar hacia la galería oriental. Las barandas siguen la misma curva.
 const arco=t=>[60.15-6.06*Math.cos(t*Math.PI),-246.45-6.39*Math.sin(t*Math.PI)]
 // El arco comparte las secciones contiguas. Sin testas ni cajas solapadas.
 const tramo=(c,A,B,y,h,d=.055)=>{
  const seccion=([x,z])=>{
   const k=d*.5/Math.hypot(x-60.15,z+246.45)
   const u=(x-60.15)*k,v=(z+246.45)*k
   return [[x+u,y-h/2,z+v],[x-u,y-h/2,z-v],[x-u,y+h/2,z-v],[x+u,y+h/2,z+v]]
  }
  const a=seccion(A),q=seccion(B)
  for(let k=0;k<4;k++){
   const n=(k+1)%4
   b.face('solid',[a[k],q[k],q[n],a[n]],c)
  }
 }
 for(let j=0;j<24;j++){
  const A=arco(j/24),B=arco((j+1)/24)
  for(let [y,h] of [[3.54,.325],[6.924,.578]]){
   tramo(marfil,A,B,y,h,.22)
   tramo(0x837864,A,B,y-h*.5,.042,.234)
   tramo(0x73513e,A,B,y+h*.5,.084,.253)
   const borde=([x,z])=>[60.15+(x-60.15)*1.35,z-.72]
   const q=([x,z])=>[x,y+.059,z]
   b.face('solid',[q(A),q(B),q(borde(B)),q(borde(A))],0xb7ae9f)
  }
  for(let y of [3.88,4.26,4.72])tramo(tinta,A,B,y,.05)
  tubo([A[0],3.7,A[1]],[A[0],4.72,A[1]],.024)
  if(j>0&&j%5===0)pieza(0xd8ccba,A[0],5.18,A[1],.195,2.94,.195)
 }
 // Módulo bajo con persiana y alero junto a la escalera exterior.
 const puestoX=55.48,puestoZ=-240.01
 pieza(0x978975,puestoX,.49,puestoZ,2.39,.32,1.29)
 pieza(0xb7b2a8,puestoX+.57,.992,puestoZ,1.11,1.15,1.18)
 pieza(0xbab3a6,puestoX-.94,1.04,puestoZ,.314,1.1,1.17)
 for(let j=0;j<7;j++)pieza(0x756e66,puestoX+.57,.696+j*.126,puestoZ+.599,1.075,.026,.033)
 pieza(0x5b554b,puestoX,1.566,puestoZ,2.86,.081,1.81)
 pieza(0xe0cfaa,puestoX,1.717,puestoZ,2.95,.234,1.97)
 pieza(0xc9b893,puestoX,1.858,puestoZ,3.04,.073,2.08)
 for(let x of [puestoX-.97,puestoX,puestoX+.97])circle(x,puestoZ,.58)
 // Acceso al garaje y materas junto al paño ciego.
 for(let x of [34.78,35.87,36.96,38.05]){
  b.rod('solid',cobre,[x,.34,-238.59],[x,.84,-238.59],.23,.286,8)
  for(let k=0;k<3;k++){
   const dx=.338*Math.cos(k),dz=.338*Math.sin(k)
   b.face('ash',[[x-dx,.776,-238.59-dz],[x+dx,.776,-238.59+dz],[x+dx,1.367,-238.59+dz],[x-dx,1.367,-238.59-dz]],0x7d965f)
  }
  circle(x,-238.59,.22)
 }
 // Transición entre el edificio de cristal, la esquina del café y la 16.
 pad('paving',0xc4bdae,-38.35,-219.41,60,4.13,.306,3.47)
 portonNorte(b,circle)
 // Las jardineras de los locales quedan junto al escaparate. El paso
 // peatonal se mantiene por la banda exterior del andén.
 for(const x of [27.06,33.57]){
  const z=-217.28
  pieza(0x6b665d,x,.545,z,1.1,.43,.47)
  pad('solid',0x555142,x,z,1.011,.383,.768)
  for(let j=0;j<5;j++){
   const X=x+(j-2)*.214,h=1.05+.087*(j%2)
   for(const k of [-1,1])b.face('ash',[
    [X-.174,.761,z+k*.15],[X+.174,.761,z-k*.15],[X+.146,h,z-k*.14],[X-.145,h,z+k*.14]
   ],j%2?0x7ca279:0x94a669)
  }
  for(const k of [-1,0,1])circle(x+k*.325,z,.266)
 }
 for(let i=0;i<3;i++){
  const x=-44.26-i*1.41
  pieza(0x35383b,x,.58,-218.32,1.24,.56,.96)
  for(let j=0;j<7;j++){
   const X=x-.51+.17*j
   b.rod('solid',j%2?0x506533:0x718348,[X,.81,-218.32],[X,1.13+.1*(j%3),-218.32],.17,.214,5)
  }
  circle(x,-218.32,.55)
 }
 // La esquina conserva un paso de casi dos metros desde el borde de las jardineras.
 pad('paving',0xd3d0c8,-24.59,-235.46,29.44,3.92,.309,2.41)
 pad('paving',0xcdc0ad,-14.286,-239.052,17.273,3.666,.314,3.329)
 pad('paving',0xb5afa4,-8.054,-237.749,4.186,6.109,.318,3.478)
 for(let k=0;k<11;k++)pad('solid',0x766f66,-8.065,-239.986+.28*k,3.951,.023,.324)
 for(let k of [-1,1])pad('solid',0x9d978c,-8.054+k*2.07,-237.749,.053,6.109,.324)
 rejilla(-8.052,-236.738,4.182,.33)
 tapa(-16.826,-234.119,.337,.791)
 tapa(-35.569,-234.641,.334)
 for(let i=0;i<6;i++)pad('old',0x918a7c,-22.312+i*2.099,-239.072,.021,3.591,.321,1.55)
 for(let x of [-13.669,-18.358])pad('old',0x736c61,x,-239.94,1.642,.756,.322,.964)
 enlosado(-38.88,-22.49,-235.16,10,.313)
 for(let j=0;j<15;j++){
  const x=-37.93+1.91*j
  pad('paving',[0xcfcbc1,0xc2c2bb,0xc7c4b9][j%3],x,-234.44,1.89,1.73,.322,3.43)
 }
 pad('paving',0xe1dac8,-24.59,-233.404,29.46,.186,.315,2.74)
 // Franja libre de paso en hormigón y juntas de dilatación en la terraza.
 pad('paving',0xd0d1cc,-24.59,-233.875,29.46,.857,.326,2.82)
 for(let x=-38.57;x<-10;x+=1.85)pad('solid',0x948c81,x,-233.875,.018,.85,.33)
 for(let k=0;k<7;k++)pad('paving',0xd7d2c6,-37.54+4.42*k,-235.46,.127,3.93,.316,2.3)
 // Franja de acceso, rampa de piedra y losas independientes de la estación.
 // La bahía de 15 metros sustituye seis piezas de bordillo en la 93B.
 pad('road',0xb4b4b5,-23.25,-224.41,15.02,2.87,.195,6.4)
 pad('paving',0xc6c4bf,-23.25,-222.96,15.02,1.62,.319,3.05)
 for(let x of [-30.69,-15.81])pieza(0xa6a69f,x,.247,-224.65,.129,.196,1.73)
 for(let x of [-29.41,-17.8])pieza(0x969891,x,.246,-223.74,2.58,.18,.142)
 for(let k=0;k<11;k++)pad('paint',0xdcd8ca,-30.51+1.414*k,-226.23,.784,.088,.207,1,.004)
 bahia(-23.27,-224.92,9.87,2.11,-1)
 extremo(-20.38,-224.89,-1)
 tapa(-26.611,-223.135,.326,.798)
 tapa(-36.619,-221.735,.327,.692)
 rejilla(-21.893,-219.768,2.441,.328)
 for(let j=0;j<16;j++){
  const x=-36.6+1.715*j
  pad('paving',[0xd9d9d5,0xc6c6c1,0xcac9c4][j%3],x,-221.18,1.694,3.298,.318,3.38)
  pad('old',0x918f7f,x,-220.18,1.67,.046,.323,1.9)
 }
 const rampa=(x0,x1,y0,y1)=>{
  const z=-219.41
  b.face('paving',[[x0,y0,z],[x1,y1,z],[x1,y1,z-1.44],[x0,y0,z-1.44]],0xdcd6c5,[0,0,2,0,2,1,0,1])
  for(let l of [z,z-1.44]){
   b.face('solid',[[x0,.301,l],[x1,.301,l],[x1,y1,l],[x0,y0,l]],0xa6a399)
   b.rod('solid',0x99978d,[x0,y0,l],[x1,y1,l],.046,.046,5)
  }
 }
 rampa(-33.21,-29.35,.323,.544)
 rampa(-29.35,-27.89,.544,.544)
 for(let k=0;k<4;k++){
  const X=-33.18+k*1.25
  b.rod('solid',0x6c7473,[X,.33,-220.85],[X,1.16+.074*k,-220.85],.026)
 }
 b.rod('solid',0x737679,[-33.18,1.16,-220.85],[-29.43,1.382,-220.85],.035)
 // Fachada de oficinas. Jardineras lineales, poste de concreto y acometidas.
 for(let [x,len] of [[-34.92,3.79],[-13.81,6.13]]){
  pieza(0x999383,x,.454,-218.14,len,.33,1.11)
  pieza(0x685d4c,x,.628,-218.14,len-.08,.042,1.03)
  for(let j=0;j<len/.19;j++){
   const cx=x-len/2+.12+j*.19,h=.86+.115*Math.sin(j*1.84)
   // Las capas cruzadas cubren el cepellón sin coronas de cilindros abiertos.
   if(j%4===0&&cx+.546<x+len*.5)pieza(0x4b5a36,cx+.18,.679,-218.174,.683,.183,.509)
   for(let k=0;k<4;k++){
    const t=k*1.57+j*.88,dx=.31*Math.cos(t),dz=.31*Math.sin(t)
    b.face('ash',[[cx-dx,.629,-218.1-dz],[cx+dx,.629,-218.1+dz],[cx+dx,h+.35,-218.15+dz],[cx-dx,h+.35,-218.15-dz]],j%2?0x97b66e:0xa6bf65)
   }
   if(j%3===0)circle(cx,-218.14,.455)
  }
 }
 const poste=(x,z)=>{
  b.rod('solid',0x99968b,[x,.3,z],[x,9.83,z],.155,.105,10)
  for(let h of [5.11,5.24,5.46,6.54,7.25]){
   pieza(tinta,x,h,z,.241,.063,.94)
   for(let f of [-1,1])pieza(0x464543,x,h+.096,z+f*.31,.091,.16,.075)
  }
  circle(x,z,.149)
 }
 poste(-38.19,-224.36)
 for(let [init,end,za,zb] of [[-76,-38.19,-224.1,-224.36],[-38.19,-3.42,-224.36,-223.92]]){
  for(let [m,height] of [5.11,5.28,5.41,6.54,7.25].entries()){
   const at=t=>[init+(end-init)*t,height-.43*Math.sin(Math.PI*t)+.063*m,za+(zb-za)*t+(m%2?-.3:.3)]
   for(let k=0;k<10;k++)tubo(at(k/10),at((k+1)/10),m===0?.028:.016)
  }
 }
 poste(-3.42,-223.92)
 // El local de la terraza gira hacia el occidente.
 const zLocal=-237.5
 pieza(0x242629,-32.28,1.92,zLocal-2.48,1.34,3.5,4.84)
 pieza(0x64615f,-32.28,3.76,zLocal-2.48,1.38,.26,4.89)
 for(let j=0;j<4;j++)b.box('glass',0x576467,-32.98,1.84,zLocal-.55-j*1.2,.126,2.53,1.07)
 for(let z=zLocal-4.66;z<zLocal+.03;z+=.47)circle(-32.97,z,.23)
 for(let x=-32.8;x<-31.52;x+=.42)circle(x,zLocal-.04,.24)
 // Matera de piedra biselada y seto bajo entre la terraza y el laboratorio.
 const jardinX=-19.989,jardinZ=-236.556
 const faja=(w,d,y)=>[[-w,-d],[-w,d],[w,d],[w,-d]].map(([a,h])=>[jardinX+a,y,jardinZ+h])
 const pie=faja(1.325,.524,.303),corona=faja(1.16,.376,.646)
 for(let j=0;j<4;j++){
  const k=(j+1)%4
  b.face('cement',[pie[j],pie[k],corona[k],corona[j]],0xbbbcb3)
 }
 pieza(0xb8b6a9,jardinX,.644,jardinZ,2.37,.043,.762)
 pad('solid',0x605039,jardinX,jardinZ,2.175,.604,.674)
 for(let j=0;j<12;j++){
  const cx=jardinX-1.034+j*.187,h=1.069+.106*Math.sin(j*2.16)
  for(let k=0;k<4;k++){
   const t=k*1.51+j*.476,dx=.323*Math.cos(t),dz=.353*Math.sin(t)
   b.face('ash',[[cx-dx,.65,jardinZ-dz],[cx+dx,.65,jardinZ+dz],[cx+dx,h,jardinZ+dz],[cx-dx,h,jardinZ-dz]],j%2?0x91b355:0xa7bd73)
  }
  if(j%3===0)circle(cx,jardinZ,.484)
 }
 // La jardinera del costado gira hasta el local de vidrio, con follaje
 // discontinuo que deja ver el interior y el paramento detrás.
 const xc=-22.61
 pieza(0x414043,xc,.553,-238.715,.46,.49,3.17)
 pieza(0x614535,xc,1.042,-238.715,.454,.492,3.17)
 for(let j=0;j<12;j++){
  const z=-237.27-.258*j,h=1.59+.1*Math.sin(j*1.45)
  pieza(j%3?0x6d4a39:0x624433,xc+.224,1.049,z,.051,.465,.247)
  for(let k of [-1,1])b.face('ash',[[xc-.28*k,1.13,z-.34],[xc+.28*k,1.13,z+.34],[xc+.28*k,h,z+.34],[xc-.28*k,h,z-.34]],j%2?0x84a762:0x92b678)
  if(j%3===1)pieza(0xd96965,xc+.19,h-.13,z,.071,.066,.093)
  if(j%2===0)circle(xc,z,.278)
 }
 for(let z of [-237.31,-240.26])tubo([xc,.47,z],[xc,3.5,z],.042)
 tubo([xc,3.52,-237.31],[xc,3.493,-240.26],.045)
 for(let j=0;j<8;j++){
  const z=-237.31-j*.355,h=2.875-.29*Math.sin(j*Math.PI/8)
  b.face('solid',[[xc,h,z],[xc,h-.23,z-.154],[xc,h,z-.309]],j%2?0x438363:0xd69e72)
 }
 // Aviso perpendicular al toldo, visible al llegar desde la carrera 16.
 const xAviso=-23.14,zAviso=-235.22
 pieza(tinta,xAviso,3.186,zAviso,.084,.538,.812)
 pieza(tinta,xAviso,3.478,zAviso-.29,.064,.064,1.07)
 tubo([xAviso,2.82,-235.42],[xAviso,3.7,-235.48],.03)
 for(let k of [-1,1])cerveceria(sign('BBC','#222321','#f4e6be',xAviso+k*.046,3.186,zAviso,.766,.503,-k*Math.PI/2))
}
