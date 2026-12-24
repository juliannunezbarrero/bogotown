// Calle 93, de la 17 a la 15. Se usan los vértices y cambios de piso de
// barrio.json. Los usos de Avante y el paseo de la 16 Bis proceden
// del extracto OSM. Volúmenes, materiales y locales cotejados con las vistas
// de calle de febrero de 2025. Dimensiones de vanos e interiores estimadas.
// La torre de espejo y Carey se construyen aparte en esquinaSur.
import {grafica} from './frentes.js'

const norte=new Set([12004,12003,12002,12001,13004,13003])
const sur=new Set([10010,10011,14009,14010,14011])
const tinta=0x23272b,acero=0x696e70,blanco=0xdddcd4,bronce=0x896949
const azul=0x405267,arena=0xc6b6a1,grafito=0x3c4146

export function detalleSur(ctx,rnd,walls){
 const {id,lo,hi,L,midZ,ang}=ctx
 if(norte.has(id)){
  if(midZ< -22.5||midZ> -7||Math.cos(ang)>-.55)return false
 }else if(sur.has(id)){
  if(midZ<7.9||midZ>20||Math.cos(ang)<.98)return false
 }else return false
 // Conservar el estado del generador de árboles y vehículos. Solo las
 // caras que no tenían perfil usaban una muestra por ventana genérica.
 const muestras=id===10010?9:id===13003?(L>=1.45?hi-lo:0):
  id===12004?(L<5?1:L>10?3:0):L<5.6?1:0
 for(let i=0;i<muestras;i++)rnd()
 const taller=elementos(ctx,walls)
 switch(id){
  case 12004:casa(taller);break
  case 12003:plata(taller);break
  case 12002:escalonado(taller);break
  case 12001:aletas(taller);break
  case 13004:bastidor(taller);break
  case 13003:quiebre(taller);break
  case 10010:patio(taller);break
  case 10011:reticula(taller);break
  case 14009:apartamentos(taller);break
  case 14010:avante(taller);break
  case 14011:tienda(taller);break
 }
 return true
}

function elementos(ctx,walls){
 const {lo,hi,Y,box,face,P,b,sign,ang,L,mobile}=ctx
 const A=Y(lo),H=Y(hi),c=L/2
 const muro=(color,mat='cement')=>face(mat,color,0,A,L,H-A,.018,mat==='clay'?1.96:3.18)
 const paño=(color,x,y,w,h,o,mat='solid')=>face(mat,color,x-w/2,y,w,h,o)
 // Dos jambas y el frente, sin tapas ocultas por las placas de piso.
 function pilar(x,y,w,h,d,color,origen=.015){
  const a=x-w/2,e=x+w/2
  paño(color,x,y,w,h,d)
  // En móvil los montantes delgados de las plantas altas conservan
  // la arista frontal sin las dos caras laterales de cinco centímetros.
  if(mobile&&y>3.7&&w<.069&&d-origen<.096)return
  b.face('solid',[P(a,y,origen),P(a,y+h,origen),P(a,y+h,d),P(a,y,d)],color)
  b.face('solid',[P(e,y,d),P(e,y+h,d),P(e,y+h,origen),P(e,y,origen)],color)
  if(y<1.7&&d>.24){
   const [X,,Z]=P(a,0,d),[U,,V]=P(e,0,d)
   walls.push([X,Z,U,V,w])
  }
 }
 // Un grupo de cristales comparte el plano de reflexión. Variar el tinte
 // permite que el material de vidrio abra o cierre las persianas por crujía.
 function ventana(x,y,w,h,n,tono=azul,d=.086,perfil=tinta){
  paño(perfil,x,y-.049,w+.106,h+.098,d-.014)
  for(let j=0;j<n;j++){
   const u=x+w*((j+.5)/n-.5)
   paño(tono+((j*7+Math.floor(y))%5)*0x030201,u,y,w/n-.045,h,d,'glass')
   if(j)pilar(u-w/(2*n),y,.052,h,d+.063,perfil,d-.015)
  }
 }
 function entrada(x,w,color,d=.42){
  ventana(x,.37,w,2.45,2,0x3b4546,.103)
  for(const k of [-1,1]){
   pilar(x+k*(w*.5+.11),.28,.21,2.69,d,color)
   const m=x+k*.114
   box(0xc7b8a2,m,1.52,.212,.033,.77,.045,'steel')
   for(const h of [1.17,1.87]){
    paño(acero,m,h,.087,.082,.126)
    if(!mobile)pilar(m,h+.021,.032,.036,.196,acero,.108)
   }
   for(const h of [1.295,1.354])paño(0xa8a89d,x+k*w*.25,h,w*.47,.026,.116)
  }
  box(color,x,2.93,d*.5,w+.43,.198,d)
  box(acero,x,.34,d*.5,w+.24,.065,d+.15)
  const p=x+w*.5+.11
  paño(tinta,p,1.297,.141,.332,d+.012)
  paño(0x76a388,p,1.547,.093,.031,d+.02)
  for(let j=0;j<4;j++)paño(acero,p,1.347+j*.038,.077,.017,d+.02)
 }
 function alero(x,y,w,d,color){
  box(color,x,y,d*.5,w,.181,d)
  paño(acero,x,y-.052,w,.036,d+.008)
  for(const k of [-1,1])box(blanco,x+k*w*.31,y-.101,d*.72,.363,.03,.092,'warm')
 }
 // Lamas inclinadas con su propia sombra. El eje queda detrás de la guía.
 function celosia(x,y,w,h,color,d=.14){
  paño(tinta,x,y,w,h,d-.071)
  const n=Math.round(h/.133),s=h/n
  for(let k=0;k<n;k++){
   const v=y+k*s
   b.face('solid',[P(x-w/2,v,d),P(x-w/2,v+s*.78,d-.054),P(x+w/2,v+s*.78,d-.054),P(x+w/2,v,d)],color)
  }
  for(let k of [-1,1])pilar(x+k*w*.5,y,.09,h,d+.05,tinta)
 }
 function nombre(t,x,y,d,w,h,fondo,color,letras){
  box(tinta,x,y,d-.067,w+.06,h+.056,.112)
  grafica(sign(t,fondo,color,...P(x,y,d),w,h,ang+Math.PI),fondo,letras)
 }
 return {...ctx,walls,c,H,A,muro,paño,pilar,ventana,entrada,alero,celosia,nombre}
}

// La casa al fondo del jardín tiene dos cuerpos a distinta profundidad.
// El color de la teja y la diferencia de aleros se leen en la ortofoto.
function casa({lo,L,c,A,H,muro,ventana,box,pilar,entrada,paño}){
 muro(0xe5d3ba)
 if(!lo&&L<5&&c>2.27)entrada(c,1.84,0x744431)
 else{
  const n=L>7?3:L>5?2:1
  for(let i=0;i<n;i++){
   const x=(i+.5)*L/n,w=L/n*.71,y=lo?A+.71:.92
   ventana(x,y,w,1.84,3,0x495354,.081,0x503b33)
   box(0xaa8167,x,y-.088,.15,w+.294,.162,.33)
   paño(0x594238,x,y+1.344,w,.075,.119)
  }
 }
 if(!lo)paño(0x8f634f,c,.25,L,.31,.051)
 for(const x of [.149,L-.149])pilar(x,A,.23,H-A,.21,0xb47558)
 box(0x654134,c,H-.124,.297,L,.213,.653)
 box(0xa65941,c,H+.023,.331,L+.073,.132,.796)
}

// Costado norte, entre cipreses. La torre se retira cuatro metros
// lateralmente sobre la vitrina del primer piso.
function plata({lo,c,A,H,L,Y,hi,muro,pilar,entrada,ventana,alero,box,paño}){
 muro(0xb2b4af)
 if(!lo){
  ventana(1.987,.569,3.49,2.518,2,0x53554a)
  ventana(4.489,.503,.771,2.649,1)
  entrada(6.728,2.37,grafito)
  ventana(11.284,.503,5.348,2.649,4)
  for(const x of [.177,3.95,5.133,8.313,L-.177])pilar(x,.27,.339,3.25,.378,blanco)
  box(0xd0d1cd,c,3.583,.379,L,.59,.775)
  alero(6.728,3.144,4.68,1.396,tinta)
  return
 }
 for(let i=lo;i<hi;i++){
  const y=Y(i)
  ventana(c+.277,y+.59,L-3.452,Y(i+1)-y-.721,4,0x616d6a,.102,0x999d95)
  paño(0xa2a696,c+.277,y+1.703,L-3.452,.044,.199)
  paño(0x626962,c+.277,y+1.789,L-3.452,.068,.187)
  box(blanco,c,y+.23,.277,L,.564,.594)
  for(let k=0;k<3;k++)paño(0x9c9f9f,c,y+.071+k*.156,L,.031,.59)
 }
 pilar(.519,A,1.027,H-A,.614,0x29313a)
 pilar(1.529,A,.778,H-A,.347,0xd9cfb8)
 pilar(L-.711,A,1.407,H-A,.622,blanco)
 box(0xb9c0c1,c,H,.298,L,.214,.676)
}

function escalonado({lo,L,c,Y,H,hi,muro,ventana,pilar,paño,box,entrada,midX}){
 muro(0xdab69e,'clay')
 if(!lo){
  if(midX> -29){entrada(c,2.18,0x604b41,.251);return}
  if(L<5){ventana(c,.681,L-.39,2.078,1,0x3a312d);return}
  for(let k of [-1,1])ventana(c+k*2.398,.614,2.902,2.168,2,0x3a312d)
  box(0xa7a79d,c,3.366,.19,L,.99,.403)
  return
 }
 for(let i=lo;i<hi;i++){
  const y=Y(i)
  ventana(c,y+.384,L-1.766,2.588,7,0x645447,.349,0x55493e)
  paño(0x372d28,c,y-.097,L-1.744,.461,.359,'steel')
  if(i===lo)box(0xb7b7ac,c,y+.104,.68,L-1.362,.573,1.412)
 }
 for(let k of [-1,1]){
  pilar(c+k*.218,Y(lo),.091,H-Y(lo),.519,bronce)
  pilar(c+k*(c-.426),Y(lo),.839,H-Y(lo),.466,0xa96643)
 }
 box(0xb5b4a9,c,H-.242,.241,L-1.339,.591,.55)
}

// Solo la vuelta lateral de los dos edificios de la 16.
function aletas({lo,L,c,Y,A,H,hi,muro,ventana,nombre,entrada,paño,alero,pilar,box}){
 muro(grafito)
 if(!lo){
  ventana(3.191,.45,5.593,2.837,4)
  entrada(7.854,2.359,tinta)
  // El dintel oscuro continúa sobre dos bandejas de vidrio del pórtico.
  alero(5.136,3.02,10.196,.52,0x4a5051)
  for(const x of [3.224,7.048]){
   box(0x42484a,x,3.043,.766,3.75,.058,.601,'steel')
   box(0x8b9690,x,3.081,.766,3.66,.039,.546,'glass')
  }
  for(const x of [1.325,5.136,8.947])box(0x33383b,x,3.032,.777,.073,.10,.688,'steel')
  ventana(10.472,.45,1.939,2.837,2)
  ventana(13.683,.396,3.917,2.68,3,0x353b3c)
  box(tinta,c,3.627,.21,L,.51,.493)
  for(const x of [.146,6.21,9.45,11.554,L-.145])pilar(x,.27,.241,3.12,.324,acero)
  nombre('MISTU · NAILS & WELLNESS',5.105,3.53,.501,8.385,.801,'#292929','#eee9dd',(g,w,t)=>{
   t('M I S T U',w*.24,53,74,'#e2ddd6',w*.421)
   t('NAILS & WELLNESS',w*.728,51,31,'#eee9d8',w*.485)
  })
  nombre('POWER',10.97,2.037,.167,.869,.996,'#292f31','#e5e5e4',(g,w,t)=>{
   t('POWER',w/2,35,18,'#f2f2ed')
   for(let j=0;j<3;j++){g.fillStyle='#999996';g.fillRect(16,58+j*7,w-32,2)}
  })
  return
 }
 const n=lo===1?9:6
 for(let j=lo;j<hi;j++){
  const y=Y(j)
  ventana(c,y+.257,L-.29,2.596,n,0x3a5062,.127)
  box(grafito,c,y+.05,.126,L,.28,.29)
 }
 for(let j=1;j<n;j+=3){
  const x=.145+(j+.5)*(L-.29)/n
  box(0xc5ac43,x,(A+H)/2,.386,.363,H-A,.543)
  paño(0x84722f,x-.118,A,.033,H-A,.666)
 }
 box(grafito,c,H,.169,L,.222,.367)
}

function bastidor({lo,L,A,H,hi,Y,muro,ventana,pilar,box,paño,celosia,c,b,P}){
 if(!lo){
  muro(0xd4c9bc)
  for(let j=0;j<4;j++){
   const s=(j+.5)*L/4
   celosia(s,.661,3.141,1.715,0xb4b5b5)
   celosia(s,2.895,3.141,.831,0x908e88)
  }
  for(let j=1;j<=5;j++)paño(0x8b8982,c,.366+j*.451,L,.017,.034)
  return
 }
 muro(0x32373d)
 for(let i=lo;i<hi;i++){
  const y=Y(i)
  ventana(c,y+.24,6.694,2.656,5,0x494f59,.134,0x9c9d99)
  box(0xe1dace,c,y+.095,.716,7.178,.583,1.467)
  for(let h of [.576,.793,1.011,1.22])paño(0xb7bdba,c,y+h,7.051,.034,1.414)
  box(acero,c,y+1.247,1.408,7.096,.049,.058,'steel')
  for(let j=-3;j<=3;j++)pilar(c+j*1.127,y+.38,.048,.859,1.423,acero,1.37)
  for(let k of [-1,1]){
   const x=c+2.463*k
   box(0x815941,x,y+.557,.844,.436,.347,.434)
   const p=(d,h)=>P(x+d,y+h,.844)
   b.face('ash',[p(-.492,.663),p(.492,.663),p(.375,1.394),p(-.375,1.394)],0xb2bf75)
  }
 }
 for(let x of [1.092,L-1.092]){
  pilar(x,A,2.181,H-A,1.209,0x343b45)
  for(let y=A+.411;y<H;y+=.488)paño(0x262d33,x,y,2.172,.017,1.219)
 }
 box(0x313337,c,H-.116,.629,L,.331,1.312)
}

// Previsora. La V catastral queda detrás del vidrio. Las dos mitades
// llegan a la misma línea vertical en la arista para evitar rendijas.
function quiebre({lo,L,c,midX,H,muro,ventana,box,paño,celosia,b,nombre,sign,walls}){
 const rojo=0xe4ab8b
 if(midX>43){
  muro(0x826354,'clay')
  celosia(c,.31,L-.342,2.55,0x454747)
  box(0x36393b,c,2.93,.157,L-.105,.162,.31,'steel')
  for(const x of [.128,c,L-.128])box(0x34383a,x,1.62,.172,.087,2.601,.105,'steel')
  for(const x of [.199,L-.199])paño(0xcdaa55,x,.339,.076,.257,.24)
  return
 }
 if(midX<30.6){
  muro(rojo,'clay')
  if(!lo){
   ventana(c,.481,L-.49,2.284,3,0x50443d)
   box(0x9c6044,c,3.12,.27,L,.574,.56)
   box(blanco,c,3.721,1.345,L,.108,2.741)
   for(let j=0;j<=4;j++)box(acero,j*L/4,3.651,1.34,.042,.052,2.735)
  }
  return
 }
 if(midX>40.83){
  muro(rojo,'clay')
  if(!lo)nombre('15-40',c,3.219,.182,1.21,.519,'#9e6049','#312729',(_g,w,t)=>t('15-40',w/2,55,64,'#261c19'))
  return
 }
 // Se trabaja sobre las cuatro caras como unidad, sin partición artificial
 // de las vitrinas ni de la banda continua sobre el ingreso.
 if(midX<35||midX>37)return
 const x=35.73,w=10.204,Z=-8.936
 const caja=(color,X,y,z,l,h,d,m='solid')=>b.box(m,color,X,y,z,l,h,d)
 const piel=(X,y,l,h,z=Z)=>{
  const a=X-l/2,e=X+l/2
  b.face('clay',[[a,y,z],[e,y,z],[e,y+h,z],[a,y+h,z]],rojo,[0,0,l/1.98,0,l/1.98,h/1.98,0,h/1.98])
 }
 const frente=(X,y,z,l,h,color,mat='solid')=>{
  const a=X-l/2,e=X+l/2
  b.face(mat,[[a,y,z],[e,y,z],[e,y+h,z],[a,y+h,z]],color)
 }
 if(!lo){
  walls.push([x-w/2,Z+.07,x+w/2,Z+.07,w])
  piel(x,2.917,w,4.22-2.917)
  for(let k of [-1,1]){
   piel(x+4.866*k,.317,.47,2.6)
   caja(tinta,x+4.653*k,1.63,Z,.092,2.617,.151)
   caja(0xc1bfb9,x+k*.161,1.6,Z+.173,.041,.859,.046,'steel')
  }
  frente(x,.428,Z+.024,9.211,2.493,tinta)
  caja(0x696058,x,.393,Z+.144,9.2,.128,.467)
  for(let i=0;i<8;i++){
   const X=x+(i-3.5)*1.146
   frente(X,.439,Z+.054,1.127,2.449,0x4c4b4d+i*0x010101,'glass')
   for(let j=-2;j<=2;j++){
    const a=X+.193*j,q=Z+.076,s=i<4?1:-1
    for(const k of [-1,1]){
     const pts=[[a,1.563,q],[a+.055,1.563,q],[a+.055+s*.135,1.563+k*.136,q],[a+s*.135,1.563+k*.136,q]]
     b.face('solid',k<0?pts.reverse():pts,0xa29e96)
    }
   }
  }
  caja(tinta,x,2.928,Z+.082,9.32,.086,.266)
  caja(0x633b65,x,3.521,Z+.135,5.98,1.081,.196)
  grafica(sign('PREVISORA','#692f62','#faf4f9',x,3.519,Z+.252,5.948,1.067),'#692f62',(g,w,t)=>{
   for(let k of [0,1])for(let r of [27,47]){
    g.beginPath();g.arc(k?w:0,k?100:0,r,0,2*Math.PI);g.strokeStyle='#b9d336';g.lineWidth=11;g.stroke()
   }
   t('PREVISORA',w*.5,57,21,'#faf4f9',181)
   t('S E G U R O S',w*.5,75,10,'#eee9ec',86)
   for(let k of [-1,0,1]){
    g.beginPath();g.arc(w*.5+6*k,29,10,.4,5.8);g.strokeStyle='#f3eeee';g.lineWidth=2;g.stroke()
   }
  })
  return
 }
 for(let k of [-1,1])piel(x+4.668*k,4.22,.87,H-.972-4.22)
 piel(x,H-.972,w,.972)
 for(let k of [-1,1]){
  const d=4.273
  const p=(s,y,t=0)=>[x+k*s,y,Z+.594-s*.121+t]
  function placa(a,e,y,h,color,o,mat='solid'){
   const pts=[p(a,y,o),p(e,y,o),p(e,y+h,o),p(a,y+h,o)]
   b.face(mat,k>0?pts:pts.reverse(),color)
  }
  for(let j=0;j<3;j++){
   const y=4.214+j*2.853
   for(let i=0;i<3;i++)placa(i*d/3+.009,(i+1)*d/3-.009,y,1.762,0x57483e+0x020302*(j+i),0,'glass')
   if(j<2)placa(0,d,y+1.761,1.09,0x342c2a,.001,'steel')
   placa(0,d,y-.064,.071,tinta,.028)
   placa(0,d,y+1.737,.069,tinta,.025)
   if(k===1&&j===1)placa(2.61,3.754,y+1.346,.035,blanco,.032,'warm')
  }
  for(let i=0;i<=3;i++)placa(i*d/3,i*d/3+.036,4.124,7.638,tinta,.021)
  placa(0,d,11.722,.261,0x744838,-.017)
  // Tapas del vuelo: el canto de las dos mitades cierra sobre el ladrillo.
  for(const y of [4.151,11.977]){
   const tapa=[p(0,y),p(d,y),[x+k*d,y,Z-.03],[x,y,Z-.03]]
   b.face('solid',k*(y-8)>0?tapa:tapa.reverse(),grafito)
  }
  for(let i=0;i<2;i++){
   const X=x+k*(1.014+i*2.126)
   caja(tinta,X,11.993,Z+.282,.088,.075,.642)
   caja(grafito,X,11.96,Z+.629,.204,.15,.179)
  }
 }
}

// Costado sur, frente de ladrillo entre los dos jardines y la 16 Bis.
function patio({L,c,Y,hi,H,muro,entrada,ventana,box,face}){
 muro(0xe4b596,'clay')
 entrada(1.596,2.075,0x754933)
 ventana(6.385,.606,6.455,2.379,5,0x42433c)
 for(let j=1;j<hi;j++){
  const y=Y(j)
  ventana(c,y+.371,L-.294,1.636,7,0x384755)
  box(0x9a563c,c,y-.244,.256,L,1.152,.541)
  face('clay',0xe9b9a5,0,y-.829,L,1.184,.537,2.011)
  box(0x804632,c,y+.366,.271,L,.068,.578)
 }
 box(0x935538,c,H-.44,.257,L,.903,.537)
 face('clay',0xe9b9a5,0,H-.901,L,.917,.537,2.011)
 box(0x6d483a,c,H,.257,L,.085,.629)
}

function reticula({L,lo,hi,c,Y,H,A,muro,ventana,pilar,paño,box,alero,entrada,celosia}){
 muro(0xccc9b8)
 if(!lo){
  if(L<5){celosia(c,.38,L-.42,2.644,acero);return}
  ventana(3.51,.453,6.227,2.928,4,0x435261)
  entrada(8.295,2.352,grafito)
  ventana(12.029,.453,3.914,2.928,3)
  box(blanco,c,3.705,.432,L,.543,.901)
  for(const x of [.217,6.786,9.823,L-.213])pilar(x,.32,.387,3.14,.575,blanco)
  alero(8.295,3.147,4.125,1.873,grafito)
  return
 }
 for(let i=lo;i<hi;i++){
  const y=Y(i)
  for(let j=0;j<3;j++){
   const x=L*(j+.5)/3
   ventana(x,y+.506,L/3-.481,2.562,3,0x415164,.096,acero)
   paño(acero,x,y+2.496,L/3-.489,.061,.123)
  }
  box(blanco,c,y+.18,.212,L,.551,.45)
  paño(0x817d73,c,y+.035,L,.034,.445)
 }
 for(let i=0;i<=3;i++)pilar(.222+i*(L-.444)/3,A,.383,H-A,.526,blanco)
 box(0xadb0ad,c,H,.275,L,.18,.59)
}

// Edificio de ladrillo y frontón con óculo, sobre dos locales y droguería.
function apartamentos({L,c,Y,H,A,lo,hi,midX,muro,entrada,pilar,paño,box,nombre,ventana,b,P}){
 muro(0xf3d2bb,'clay')
 if(!lo){
  if(midX<31){ventana(c,.607,L-.52,2.089,2);return}
  if(L<5){
   entrada(.994,1.359,0x574236,.261)
   ventana(2.623,.782,1.351,1.86,2)
   box(0xb5aa98,2.623,.746,.153,1.482,.081,.278)
   paño(0x8a6f5e,c,.32,L,.293,.118,'cement')
   paño(0xa9aaa1,2.623,1.321,1.352,.046,.114)
   nombre('DROGUERÍA CRUZ AZUL',c,3.212,.399,L-.048,.855,'#cf4929','#ffffff',(g,w,t)=>{
    g.fillStyle='#203c7c';g.fillRect(0,0,w*.31,100)
    t('✚',w*.154,45,51,'white')
    t('DROGUERÍA',w*.65,32,34,'white',w*.65)
    t('CRUZ AZUL',w*.65,72,34,'white',w*.65)
   })
   return
  }
  entrada(1.523,1.917,0x6a4737)
  ventana(4.42,.777,3.143,2.003,3,0x604432)
  ventana(8.027,1.25,3.001,1.533,3,0x574332)
  nombre('FRUTERÍA',4.419,.551,.23,2.875,.348,'#394c3c','#f4edde',(_g,w,t)=>t('FRUTERÍA',w/2,53,79,'#f5eee4'))
  for(let x of [.219,2.713,6.212,9.721,L-.226])pilar(x,.29,.329,2.879,.34,0xaf7358)
  box(0x9c6043,c,3.361,.178,L,.706,.394)
  return
 }
 if(lo===4){ventana(c,A+.511,L-.88,1.869,4);box(tinta,c,H,.094,L,.144,.279);return}
 for(let i=lo;i<hi;i++){
  const y=Y(i)
  for(let j=0;j<3;j++){
   const x=(j+.5)*L/3
   ventana(x,y+.411,2.904,2.174,2,0x544d49)
   paño(0x393333,x,y+.956,2.898,.076,.132)
   box(0xada08c,x,y+.045,.086,2.948,.67,.183)
   if(i===2&&j===2)for(let k=0;k<22;k++)paño(0xa0a39c,x-1.32+k*.125,y+1.058,.064,1.474,.106)
  }
 }
 for(let i=0;i<=3;i++){
  const x=.179+i*(L-.358)/3
  pilar(x,A,.353,H-A,.279,0xab674e)
  for(let k of [-1,1])pilar(x+.169*k,A,.045,H-A,.353,0x925841)
 }
 for(let j=0;j<3;j++)box(0xa36d53,(j+.5)*L/3,H-.233,.164,3.199,.236,.387)
 const o=(a,r,d)=>P(c+r*Math.cos(a),H-.108+r*Math.sin(a),d)
 for(let k=0;k<24;k++){
  const a=k*Math.PI/12,e=(k+1)*Math.PI/12,r=k<12?1.573:.712
  const anillo=(r,R,d,color)=>b.face('solid',[o(a,r,d),o(e,r,d),o(e,R,d),o(a,R,d)],color)
  anillo(.485,r,.382,0xb8775c)
  anillo(.478,.591,.403,0x8e5137)
  if(k<12){
   anillo(1.47,r,.401,0x8f5744)
   b.face('solid',[o(a,r,.382),o(e,r,.382),o(e,r,-.047),o(a,r,-.047)],0x864d36)
  }
  b.face('solid',[o(a,.489,.361),o(e,.489,.361),o(a,0,.361)],0x352621)
 }
}

// Avante 93. Junta por panel, canto grafito y franja baja de antepecho.
function avante({L,c,Y,A,H,lo,hi,muro,ventana,entrada,pilar,paño,nombre,alero,box}){
 muro(0x2c3037)
 if(!lo){
  pilar(.521,.28,.99,3.59,.387,0x272930)
  entrada(2.778,2.854,0x303437)
  ventana(6.462,.457,4.135,2.673,4,0x818675)
  for(let h of [1.21,2.694])paño(tinta,6.462,h,4.183,.09,.127)
  pilar(8.879,.279,.527,3.39,.44,0xeeeeea)
  // Reja azul grisácea y plano oscuro del garaje detrás de los barrotes.
  const ancho=4.818,porton=12.959
  paño(0x202428,porton,.32,ancho,2.83,.126)
  for(const y of [.362,1.212,2.994])box(0x385666,porton,y,.27,ancho,.092,.085,'steel')
  for(let i=0;i<=24;i++){
   const x=porton+ancho*(i/24-.5)
   paño(i%6?0x446271:0x526c7b,x,.367,i===12?.075:.038,2.627,.316)
  }
  for(const x of [porton-ancho*.5,porton+ancho*.5])pilar(x,.32,.104,2.832,.34,0x324a57,.105)
  for(let i=0;i<3;i++)pilar(9.376+i*.377,.281,.343,3.227,.374,0xf4f4ed)
  nombre('AVANTE 93',16.551,2.436,.219,2.083,1.041,'#202227','#c2bfb2',(_g,w,t)=>{
   t('A V A N T E',w*.391,39,24,'#c5c5c0',w*.711,'italic bold')
   t('93',w*.859,51,46,'#999e9e',w*.265,'italic','Georgia')
   t('15 - 27',w*.258,73,13,'#b2b3ad')
  })
  alero(8.147,3.489,15.331,1.39,0xe9e7e3)
  box(0x393c46,c,3.786,.181,L,.341,.417)
  return
 }
 for(let i=lo;i<hi;i++){
  const y=Y(i)
  ventana(c,y+.227,L-.742,2.687,9,0x344453,.117,0x222832)
  for(let h of [.814,2.521])box(0x262936,c,y+h,.163,L-.621,.068,.122)
  box(0x242834,c,y+.017,.214,L,.341,.471)
  paño(0x94969b,c,y+.053,L,.086,.461)
 }
 for(let x of [.167,L-.167])pilar(x,A,.334,H-A,.466,0x252c3a)
 box(0x212431,c,H,.244,L,.252,.527)
}

// La ficha antigua del local decía Dunkin’. En febrero de 2025 ya se
// distingue la banda roja del segundo piso y el cerramiento de obra.
function tienda({L,c,lo,A,H,muro,pilar,ventana,entrada,alero,paño,nombre,box,celosia}){
 if(lo){
  muro(0xf0efed)
  for(let k of [-1,1]){
   const x=c+k*3.719
   ventana(x,A+.517,2.951,1.732,2,0x636661,.099,0xa2a4a2)
   box(0xa2a3a5,x,A+.454,.124,3.117,.089,.308)
  }
  box(0xb32e3e,c,H-.443,.237,L,.881,.51)
  nombre('OXXO',c,H-.443,.595,1.986,.954,'#ac2834','#fcf5e8',(g,w,t)=>{
   g.fillStyle='#e9ac39'
   for(let h of [0,88])g.fillRect(0,h,w,12)
   g.fillStyle='#fff7ec'
   for(let h of [12,81])g.fillRect(0,h,w,7)
   t('OXXO',w*.5,52,63,'#fff7ec',w*.977,'bold')
  })
  return
 }
 muro(0x9c7f66)
 if(L<5){celosia(c,.39,L-.41,2.786,0x635444);return}
 entrada(L-1.791,2.921,0xb2b2ae)
 for(let j=0;j<8;j++)paño(0x675442,.551+j*1.207,.323,.023,2.761,.029)
 for(let j=0;j<6;j++)paño(0x77736f,c,3.106+j*.149,L,.018,.029)
 alero(c,3.098,L,2.919,tinta)
 for(let x of [.115,4.478,9.664])pilar(x,.296,.075,2.793,2.799,tinta,2.719)
}

// Losas entre las juntas del andén y el paramento. El frente de cada lote
// se recorta en la misma coordenada que aceraSur para no tapar sus vados.
export function retiros93({b,pad,solid,circle,sign}){
 function piso(a,d,z,t,material,color,h=.319,H=h){
  const arista=x=>t===null?.0105*x+(z<0?-6.59:x<0?6.95:x>61.4?6.9:6.92):t
  const p=[[a,H,z],[d,H,z],[d,h,arista(d)],[a,h,arista(a)]]
  if(z<arista(a))p.reverse()
  b.face(material,p,color,p.flatMap(([x,,z])=>[x/3,z/3]))
 }
 const hojas=(x,y,z,r,h,color,n=6)=>{
  if(b.porMaterial)n=Math.ceil(.65*n)
  for(let j=0;j<n;j++){
   const a=j*2.399+x,dx=r*Math.cos(a),dz=r*Math.sin(a),Y=y+h*(.83+.239*Math.sin(j*1.34+z))
   b.face(j%3?'ash':'oak',[[x-dx,y,z-dz],[x+dx,y,z+dz],[x+dx*.81,Y,z+dz*.81],[x-dx*.81,Y,z-dz*.81]],
    [0x3e512d,0x3e5029,color,color])
  }
 }
 function linea(x,z,X,Z,r){
  const n=Math.ceil(Math.hypot(x-X,z-Z)/(r*2))
  for(let j=0;j<n;j++)circle(x+(X-x)*(j+.5)/n,z+(Z-z)*(j+.5)/n,r)
 }
 function jardin(x,z,w,d,h,color,canto){
  solid(canto??tinta,x,.4,z,w,.261,d)
  pad('old',0x5c543d,x,z,w-.09,d-.09,.537)
  if(canto!==undefined){
   for(const k of [-1,1]){
    solid(0x4e4c48,x,.539,z+k*(d-.065)/2,w,.09,.093)
    solid(0x4e4c48,x+k*(w-.065)/2,.539,z,.093,.09,d-.16)
   }
  }
  for(let j=.25;j<w;j+=.57)for(let k=.25;k<d;k+=.57){
   hojas(x-w/2+j,.51,z-d/2+k,.416,h*(.85+.267*Math.cos(j+k)),color)
  }
  const filas=Math.ceil(d/.63)
  for(let j=0;j<filas;j++){
   const a=z+d*((j+.5)/filas-.5)
   linea(x-w/2,a,x+w/2,a,.315)
  }
 }
 // Costado sur. La plataforma en ladrillo llega al pie del local
 // retranqueado de la droguería y se corta en el jardín negro de Avante.
 piso(24.677,30.97,17.21,null,'pavers',0xe0b29c)
 piso(30.97,41.95,11.02,null,'pavers',0xe0b29c)
 piso(41.95,45.49,12.52,null,'pavers',0xe0b29c)
 piso(45.49,56.1,11.11,null,'paving',0xd2cfc5,.32,.354)
 piso(56.1,60.8,11.11,null,'cement',0xa5a59f,.319,.359)
 piso(60.8,61.4,11.11,null,'paving',0xd1cec5,.32,.354)
 piso(61.4,63.45,11.11,null,'paving',0xd1cec5,.32,.354)
 piso(63.45,67.33,11.99,null,'pavers',0xcfac93)
 piso(67.33,80.52,11.32,null,'paving',0xd6d3cf)
 piso(80.52,86.75,12.02,null,'pavers',0xe0b5a3)
 const bordeAvante=x=>.0105*x+6.92
 const pendienteSur=(x,z,h,H)=>h+(H-h)*(z-bordeAvante(x))/(11.11-bordeAvante(x))
 for(const x of [46.43,48.63,50.83,53.03,55.23]){
  piso(x-.009,x+.009,10.998,7.544,'solid',0x85847d,
   pendienteSur(x,7.544,.32,.354)+.002,pendienteSur(x,10.998,.32,.354)+.002)
 }
 for(const z of [8.64,9.79]){
  const h=x=>pendienteSur(x,z,.32,.354)+.002
  b.face('solid',[[45.54,h(45.54),z+.009],[56.044,h(56.044),z+.009],
   [56.044,h(56.044),z-.009],[45.54,h(45.54),z-.009]],0x8d8c83)
 }
 for(const x of [56.066,60.849])solid(0x868680,x,.36,9.23,.093,.067,3.23)
 const rejillaSur=pendienteSur(58.45,10.16,.319,.359)+.006
 pad('solid',tinta,58.45,10.16,4.66,.141,rejillaSur)
 for(let i=0;i<29;i++)pad('solid',acero,56.23+i*.158,10.16,.073,.132,rejillaSur+.004)
 jardin(45.869,9.079,.657,3.017,.548,0x9abe65,0x333638)
 jardin(62.104,9.162,1.83,3.017,.841,0x779840,0x333638)
 // Murete blanco y seto de la casa de esquina, con portilla entre pilares.
 piso(-81.44,-64,-20.89,-9,'grass',0x92ac74)
 piso(-81.44,-73.705,-9,-7.617,'paving',0xc6c0b7)
 pad('paving',0xdcd2bd,-66.319,-11.571,2.034,5.864,.325,2.11)
 for(const [a,d] of [[-81.44,-67.44],[-65.237,-63.77]]){
  solid(0xc8c1ac,(a+d)/2,.607,-9.158,d-a,.712,.324)
  solid(0xaaa394,(a+d)/2,.973,-9.158,d-a,.081,.39)
  for(let x=a+.35;x<d;x+=.551)hojas(x,.879,-9.329,.791,2.029,0x557946,8)
 }
 for(let x of [-67.381,-65.261])solid(0xb3a895,x,1.23,-9.174,.178,1.979,.283)
 for(let x=-67.16;x< -65.39;x+=.151)solid(grafito,x,1.151,-9.158,.036,1.638,.041)
 for(let y of [.433,1.857])solid(tinta,-66.32,y,-9.153,2.025,.076,.072)
 linea(-81.44,-9.155,-63.77,-9.155,.221)
 // Jardín de la casa de cuatro pisos. Se mantiene despejado el paso
 // lateral al occidente y la fila de bolardos, algo más al oriente.
 piso(-84.88,-41.65,12.128,null,'paving',0xd6ccbe)
 jardin(-68.064,9.215,7.961,2.963,.825,0xa4ba67)
 for(let x=-71.571;x< -64.44;x+=1.338)hojas(x,.496,9.628,.579,1.562,0x63935a)
 piso(-31.69,-23.627,12.74,6.532,'grass',0x7c9749)
 // El paño estrecho une la plaza de la 16 Bis con el umbral del pórtico.
 // El alcorque y sus macetas se conservan en aceraSur.
 piso(-25.54,-14.295,-8.914,-8.506,'paving',0xb9b7ae,.33,.385)
 for(let x=-25.38;x< -14.42;x+=1.52){
  piso(x,x+.018,-8.907,-8.52,'solid',0x86847e,.335,.386)
 }
 // Cerramiento temporal sobre basamento de piedra junto al paso de
 // la 16 Bis. Se conserva la altura y proyección catastral tras el cartel.
 solid(0x8b8371,-48.371,.571,8.37,14.31,.592,.276)
 solid(0x262726,-48.371,2.129,8.37,14.306,2.728,.126)
 for(let j=1;j<14;j++)solid(0x59564e,-55.526+j*1.022,.575,8.222,.027,.482,.027)
 linea(-55.526,8.37,-41.216,8.37,.168)
 grafica(sign('novaiorque','#202226','#f4e8cf',-48.371,2.127,8.289,14.279,2.692,Math.PI),'#222426',(g,w,t)=>{
  const cobre='#b4673e'
  t('novaiorque',w*.122,51,15,'#ddd8cf',w*.21,'normal')
  t('18',w*.288,51,34,cobre,w*.127,'bold','Georgia')
  t('M²',w*.346,43,12,cobre,w*.046)
  for(const [j,v] of ['VANGUARDIA','RENTABILIDAD','LIBERTAD'].entries())t(v,w*.477,34+j*15,11,j===1?'#c9c7be':cobre,w*.172,'normal','Georgia')
  for(let j=0;j<3;j++){
   g.beginPath();g.ellipse(w*.711,51,38,23,j*1.04,0,2*Math.PI);g.strokeStyle=cobre;g.lineWidth=1.36;g.stroke()
  }
  for(let j=0;j<3;j++)t('18 M²',w*.894,32+j*18,15,j===1?cobre:'#d4cabb',w*.139,'normal','Georgia')
 })
 // Base de piedra del bastidor. Losa corrida de Previsora y rampa al
 // oriente. La entrada vehicular queda encerrada por la pared de fondo.
 piso(7.76,25,-9.92,null,'paving',0xe3d8c9)
 piso(25,41.6,-12.61,-7.18,'pavers',0xdfb49d,.426)
 piso(25,41.6,-7.18,-7.01,'paving',0xc5b29f,.324,.426)
 for(const x of [26.46,28.72,30.98,33.24,35.5,37.76,40.02]){
  piso(x-.012,x+.012,-8.884,-7.209,'solid',0xa58b7b,.429)
 }
 pad('paving',0xaaa098,35.73,-8.223,3.99,.563,.476,1.2)
 solid(0x9d9183,35.73,.449,-7.966,3.99,.063,.067)
 piso(41.6,42.264,-12.6,-9,'paving',0xc6b6ae)
 piso(42.264,45.761,-11.6,-9,'cement',0xa29f98,.319,.354)
 piso(42.264,45.761,-19.06,-11.6,'cement',0x93928d,.354,.466)
 solid(0x86533e,45.811,1.398,-14.725,.233,2.264,8.671)
 linea(45.811,-19.06,45.811,-10.39,.15)
 for(let j=0;j<11;j++){
  const z=-9.294-j*.725,h=z>-11.6?.319+(-z-9)*.035/2.6:.354+(-z-11.6)*.112/7.46
  pad('solid',0x77756b,44.014,z,3.28,.026,h+.003)
 }
 // Las barras delgadas usan dos caras verticales visibles desde el vado.
 for(let j=0;j<=15;j++){
  const z=-11.24-j*.305
  if(j%5===0){solid(tinta,42.389,.8,z,.063,.92,.07);continue}
  b.face('solid',[[42.372,.34,z+.018],[42.406,.34,z+.018],
   [42.406,1.26,z+.018],[42.372,1.26,z+.018]],0x414546)
  b.face('solid',[[42.406,.34,z+.018],[42.406,.34,z-.018],
   [42.406,1.26,z-.018],[42.406,1.26,z+.018]],tinta)
 }
 for(const y of [.532,1.225])solid(grafito,42.389,y,-13.533,.071,.062,4.736)
 linea(42.391,-11.21,42.391,-15.87,.089)
}
