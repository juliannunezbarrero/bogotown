// Parque de la 93 y sus cuatro costados. Posiciones en el plano local.
// La sombra de los árboles, la terraza continua y los balcones se ven desde la Calle 93A.
import {T,mats,addMat} from './render.js'
import {reflejar} from './metal.js'
// El sendero entre la esquina y la señal queda libre. El inventario y las ramas comparten origen.
const bordeVerde=[[393.9,-153.28,1.24],[398.2,-151.96,1.27]]
// Los cambios se aplican sobre el inventario antes de calcular las colisiones.
// Algunos troncos del muestreo lineal coincidían con bancas, vitrinas o toldos.
const ajustes=[
 [515.4,-186,513.35,-186], // fuera del sendero oriental junto a los juegos
 [501.5,-180,501.5,-183.4],[393.5,-172.4,391.6,-172.4],
 [395.6,-132.5,393.23,-132.5],[402.4,-146.2,400.46,-146.2],
 [463,-146.2,462.05,-146.2],[493,-146.2,490.92,-146.2],
 [416.2,-132.6,416.2,-132.44],[441.2,-144.7,441.2,-145.28],
 [413.7,-235,407.46,-235.24],[435.2,-234.9,435.2,-234.76]
]
// Ejes visibles del prado central en la ortoimagen 2025 SDP/SIGLA, IDECA.
// Ajustar también las diagonales que terminan en el anillo antes de generar
// los senderos y el mobiliario. Conservar el trazado OSM bajo las copas.
export function ajustarArbolesParque(arboles,zonas=[]){
 for(const [t,r] of zonas)if(t===6)for(const p of r){
  const [x,z]=p
  if(x===516.5&&z===-197.2)p[1]=-192.35
  if(x===394.9&&z===-198.2)p[1]=-192.8
  if(x===394.5&&z===-172.4)p[1]=-173.8
  if(x===516.2&&z===-171.4)p[1]=-174.1
 }
 for(const [x,z,u,v] of ajustes){
  const arbol=arboles.find(a=>a[0]===x&&a[1]===z)
  if(arbol){arbol[0]=u;arbol[1]=v}
 }
 for(const [x,z] of bordeVerde){
  const arbol=arboles.find(a=>a[0]===x&&Math.abs(a[1]+146)<.2)
  if(arbol)arbol[1]=z
 }
}
// Apoyos entre dos superficies. Sus tapas quedan ocultas bajo el asiento,
// cielo o repisa. Conservar las cuatro caras y sus normales independientes.
export function apoyo(b,x,y,z,w,h,d,c,a=0,m='solid',posterior=true){
 const u=Math.cos(a),v=Math.sin(a)
 const p=(i,j,k)=>[x+(u*i*w-v*k*d)*.5,y+j*h*.5,z+(v*i*w+u*k*d)*.5]
 const A=p(-1,-1,1),B=p(1,-1,1),C=p(1,1,1),D=p(-1,1,1)
 const E=p(-1,-1,-1),F=p(1,-1,-1),G=p(1,1,-1),H=p(-1,1,-1)
 if(posterior)b.face(m,[A,B,C,D],c)
 b.face(m,[F,E,H,G],c);b.face(m,[B,F,G,C],c);b.face(m,[E,A,D,H],c)
}
// Hojas secas y brotes en el borde del alcorque. El tinte y la orientación
// dependen del árbol para conservar el patrón al descargar y recargar la zona.
export function hojarasca(b,x,z,y,r,cantidad){
 const ocres=[0x9b7442,0x877237,0xc0975b,0x736138,0xb48139,0x685b35]
 for(let i=0;i<cantidad;i++){
  const a=x*.39+2.39996*i,d=r*(.68+.29*Math.cos(7*i+x)),u=x+d*Math.cos(a),v=z+d*Math.sin(a)
  const l=.042+.013*Math.sin(i*11+z),e=l*Math.cos(9*a),f=l*Math.sin(9*a)
  const color=ocres[(i+Math.floor(x))%6]
  b.face('solid',[[u-e,y,v-f],[u-f*.44,y+.005,v+e*.44],[u+e,y+.001,v+f],[u+f*.4,y+.007,v-e*.4]],
    [0x635030,color,color,0xb99758])
 }
}
// Compartido entre las tres celdas. Cada una puede entrar primero al moverse.
export function cristalesParque(){
 if(!mats.vitrina93)reflejar(addMat('vitrina93',null,{
  envMap:mats.env,combine:T.MixOperation,reflectivity:.51,transparent:true,
  specular:0x474e54,shininess:78,opacity:.364,depthWrite:false
 }),mats.sonda)
}
function senales(){
 if(mats.parque93)return
 // Medir la huella antes del salto de media pieza entre hileras.
 addMat('adoquin93','concrete_wall_004',{},`
   vec2 p=vW.xz/vec2(.176,.096);
   vec2 huella=fwidth(p);
   float detalle=1.-smoothstep(.20,.5,max(huella.x,huella.y));
   p.x+=.5*mod(floor(p.y),2.);
   vec2 f=abs(fract(p)-.5);
   float tono=mix(.5,fract(sin(dot(floor(p),vec2(24.2,17.51)))*4621.3),detalle);
   // Al ensanchar la junta subpíxel, reducir en proporción su contraste.
   vec2 mitad=vec2(.0295,.0425),aa=max(vec2(.0215,.0355),.5*huella);
   vec2 radio=max(mitad,aa);
   vec2 juntas=smoothstep(.5-radio-aa,.5-radio+aa,f)*(mitad/radio);
   float junta=mix(.138,max(juntas.x,juntas.y),detalle);
   float cerca=1.-smoothstep(5.,17.,distance(vW,cameraPosition));
   float gris=dot(outgoingLight,vec3(.29,.59,.12));
   outgoingLight=mix(outgoingLight,vec3(gris),.82)*vec3(1.04,1.03,1.01)*mix(.955,1.122,tono)*(1.-.568*junta*cerca);
 `)
 addMat('banca93',null,{specular:0x111111},`
   vec2 patrones=vW.xy/vec2(.046,.052);
   vec2 huella=fwidth(patrones),puntos=fract(patrones)-.5;
   float detalle=1.-smoothstep(.18,.5,max(huella.x,huella.y));
   float cerca=1.-smoothstep(10.,13.,distance(vW,cameraPosition));
   // El área perforada cubre el 18,86 % de cada celda.
   if(dot(puntos,puntos)<.060025*detalle*cerca)discard;
   outgoingLight*=1.-.1886*(1.-detalle)*cerca;
 `)
 cristalesParque()
 const c=document.createElement('canvas');c.width=1024;c.height=512
 const g=c.getContext('2d')
 g.textAlign='center';g.textBaseline='middle'
 function local(t,x,y,fondo,letra,fuente){
  g.fillStyle=fondo;g.fillRect(x,y,512,96);g.fillStyle=letra
  g.font=fuente;g.fillText(t,x+256,y+51,485)
 }
 // Rótulos pequeños y trama de los paneles en el mismo atlas de los locales.
 g.fillStyle='#bb202e';g.fillRect(0,0,96,96)
 g.fillStyle='#fff6ed';g.font='bold 32px Arial';g.fillText('MINI',48,25);g.fillText('SO',48,58)
 g.lineWidth=3;g.strokeStyle='#fff6ed';g.beginPath();g.arc(51,68,18,.26,2.88);g.stroke()
 g.fillStyle='#e1e1df';g.fillRect(96,0,320,96)
 g.lineWidth=1;g.strokeStyle='#a4a4a1'
 for(let i=0;i<16;i++){
  const u=96+40*(i%8),v=i<8?0:48
  g.strokeRect(u,v,40,48)
  g.fillStyle='#85878a';g.font='bold 16px Arial'
  g.fillText(['♥','♧','●','✦','⌂','♦','◀','✿'][(i*5+Math.floor(i/8))%8],u+20,v+25)
 }
 // La ilustración lateral recibe más resolución que la marca pequeña.
 g.save();g.translate(512,96);g.scale(1.5,.75)
 const disco=(x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()}
 g.fillStyle='#df5545';g.fillRect(0,0,256,128)
 g.strokeStyle='#fff6e6';g.lineWidth=8;g.lineCap='round'
 g.beginPath();g.arc(55,49,34,.11,Math.PI-.1);g.stroke()
 disco(29,29,6,'#fff6e6');g.fillStyle='#fff6e6';g.fillRect(62,25,48,8)
 g.font='900 20px Arial';g.fillText('MINISO',167,28)
 disco(182,114,51,'#91aab2');disco(174,112,36,'#faf3e4')
 disco(165,87,2.8,'#35434a');disco(182,87,2.8,'#35434a')
 disco(174,95,5,'#f0b838');disco(215,92,9,'#f9f3e1')
 g.font='bold 9px Arial';g.fillText('Life is for fun.',62,109)
 g.restore()
 // Medallón del local y placa al costado de la entrada.
 disco(959,144,46,'#34425d')
 g.strokeStyle='#ccd1c7';g.lineWidth=1;g.beginPath();g.arc(959,144,42,0,7);g.stroke()
 g.fillStyle='#f7f1e3';g.font='bold 17px Georgia';g.fillText('BRERA',959,144)
 g.fillStyle='#242b28';g.fillRect(416,0,96,96)
 g.fillStyle='#efe7d7';g.font='bold 21px Georgia';g.fillText('BRERA',464,48,88)
 // Atril, menú y mural del café en el margen inferior del atlas.
 g.fillStyle='#c43640';g.fillRect(0,468,96,44)
 g.fillStyle='#fff5d1';g.font='bold 11px Arial';g.fillText('MINISO',48,478)
 for(let i=0;i<7;i++)disco(11+12*i,498,7,i%2?'#f2b99f':'#fff3da')
 g.fillStyle='#efc6bd';g.fillRect(98,468,96,44)
 for(let j=0;j<5;j++)disco(112+j*16,485+8*Math.sin(j*4),11,j%2?'#d195b2':'#83b3ad')
 g.fillStyle='#c43852';g.strokeStyle='#552b37';g.lineWidth=1.8
 g.beginPath();g.moveTo(109,489);g.bezierCurveTo(122,475,135,476,145,478);g.bezierCurveTo(160,475,174,478,183,489);g.bezierCurveTo(173,512,122,510,109,489);g.fill();g.stroke()
 g.fillStyle='#fff0dd';g.beginPath();g.moveTo(111,489);g.quadraticCurveTo(147,481,181,489);g.quadraticCurveTo(146,500,111,489);g.fill();g.stroke()
 g.fillStyle='#f9ecd9';g.fillRect(196,468,254,44)
 g.fillStyle='#674338';g.font='bold 24px Arial';g.fillText('Life is for fun.',323,491)
 // Dos dinteles en la franja libre bajo las señales de tránsito.
 g.fillStyle='#f4f2e9';g.fillRect(454,468,296,44)
 g.fillStyle='#244976';g.font='bold 22px Georgia';g.fillText('PESQUERA JARAMILLO',620,491,244)
 g.strokeStyle='#244976';g.lineWidth=2.6;g.lineJoin='round'
 g.beginPath();g.moveTo(463,498);g.quadraticCurveTo(478,474,494,489)
 g.quadraticCurveTo(481,505,463,482);g.closePath();g.stroke()
 disco(487,489,1.8,'#244976')
 g.fillStyle='#211c1b';g.fillRect(754,468,270,44)
 g.fillStyle='#f1dcba';g.font='bold 24px Georgia';g.fillText('G A T O   N E G R O',907,491,206)
 disco(780,490,18,'#be8e58');disco(780,493,12,'#241f1b')
 g.beginPath();g.moveTo(769,491);g.lineTo(769,477);g.lineTo(781,486);g.lineTo(791,477);g.lineTo(791,491);g.fill()
 for(let k of [-1,1])disco(780+k*5,492,1.8,'#f4d486')
 local('“AY MI AMOR”',512,0,'#f6f3ef','#c31f2e','900 52px Arial')
 g.fillStyle='#b6232c';g.fillRect(681,84,174,8)
 local('5&QUINCE',0,96,'#282623','#f2d487','bold 50px Arial')
 for(let i=0;i<4;i++){
   g.save();g.translate(i*256+128,336)
   if(i===0){
    g.fillStyle='#efeee6';g.beginPath();g.arc(0,-47,77,0,7);g.fill()
    g.lineWidth=13;g.strokeStyle='#be1e27';g.stroke()
    g.font='bold 100px Arial';g.fillStyle='#181a1d';g.fillText('P',0,-40)
    g.beginPath();g.moveTo(-52,-102);g.lineTo(55,9);g.stroke()
    g.fillStyle='#efeee6';g.fillRect(-93,45,186,78);g.fillStyle='#171719';g.font='bold 32px Arial'
    g.fillText('EN ESTE',0,65);g.fillText('COSTADO',0,100)
   }else if(i===1){
    g.fillStyle='#17559a';g.fillRect(-90,-110,180,220);g.lineWidth=8;g.strokeStyle='white';g.strokeRect(-85,-105,170,210)
    g.fillStyle='#ffffff';g.font='bold 160px Arial';g.fillText('P',0,-21);g.font='bold 21px Arial';g.fillText('ZONA PAGA',0,77)
   }else{
    g.rotate(Math.PI/4);g.fillStyle='#f1be19';g.fillRect(-87,-87,174,174);g.strokeStyle='#392e1a';g.lineWidth=5;g.strokeRect(-82,-82,164,164)
    g.rotate(-Math.PI/4);g.fillStyle='#141718'
    if(i===2){
     g.lineWidth=12;g.strokeStyle='#141718';g.lineCap='round'
     g.beginPath();g.arc(10,-53,14,0,7);g.fill()
     for(let l of [[6,-30,-7,11],[-30,-1,6,-30],[6,-30,31,2],[-7,11,22,51],[-7,11,-38,46],[-55,61,55,61]]){
      g.beginPath();g.moveTo(l[0],l[1]);g.lineTo(l[2],l[3]);g.stroke()
     }
    }else for(let k=-1;k<=1;k++){g.beginPath();g.arc(k*41,19,21,Math.PI,2*Math.PI);g.fill()}
   }
   g.restore()
 }
 const t=new T.CanvasTexture(c);t.anisotropy=4;t.colorSpace=T.SRGBColorSpace
 mats.parque93=new T.MeshPhongMaterial({map:t,alphaTest:.35,emissiveMap:t,emissive:0x454547,side:T.DoubleSide})
}
export function parque(b,nivel,diferir=false,d){
 const pasos=fasesParque(b,nivel,d)
 if(diferir)return pasos
 for(const _ of pasos){}
}
function* fasesParque(b,nivel,d){
 if(!nivel)return
 senales()
 // Un predio dibujado desde fotos ya no viene en el sector y trae su propio frente.
 const amano=id=>!d||d[1].some(p=>p[0]===id)
 const pie=apoyo.bind(null,b)
 const caja=(x,y,z,w,h,d,c,m='solid',ang=0)=>b.box(m,c,x,y,z,w,h,d,ang)
 const lamina=(m,x,y,z,w,h,c,rep=3.3)=>b.face(m,[[x-w/2,y,z],[x-w/2,y+h,z],[x+w/2,y+h,z],[x+w/2,y,z]],c,[0,0,0,h/rep,w/rep,h/rep,w/rep,0])
 function piso(m,c,x,z,w,d,y,rep=3.25){
  b.face(m,[[x-w/2,y,z+d/2],[x+w/2,y,z+d/2],[x+w/2,y,z-d/2],[x-w/2,y,z-d/2]],c,[0,0,w/rep,0,w/rep,d/rep,0,d/rep])
 }
 function aviso(k,x,y,z,w,h,a,u,v,s,t){
   const p=(i,j)=>[x+Math.cos(a)*w*i,y+j*h,z+Math.sin(a)*i*w]
   b.face('parque93',[p(-.5,-.5),p(.5,-.5),p(.5,.5),p(-.5,.5)],0xffffff,[u,1-v-t,u+s,1-v-t,u+s,1-v,u,1-v])
 }
 const senal=(k,x,z,y=2.38,w=.94)=>{
  const a=Math.PI*.48
  if(k!==3)b.rod('solid',0xb5b4aa,[x,.23,z],[x,y+.31,z],.029,.023,7)
  aviso(k,x-.04,y,z,w,w,a,(k%4)*.25+.001,.398,.248,.50)
 }
 if(nivel===2)yield* recorridos93(b,d,piso,caja,pie)
 yield
 piso('adoquin93',0xc9c8c2,454,-147,166,5.28,.311,1.9)
 piso('adoquin93',0x817f79,454,-147.91,166,.322,.321,1.8)
 for(let lado of [-1,1])piso('solid',0x77776f,454,-147.91+lado*.169,166,.018,.325)
 piso('paving',0xd2cdbf,454,-144.53,166,.24,.32,1.8)
 piso('old',0xb5aba1,405.467,-146.269,10.041,1.914,.329,2.37)
 for(let x of [400.72,404.66,407.08,409.401]){
  piso('solid',0x989084,x,-144.782,1.619,.721,.327)
  piso('paving',0xbab3a2,x,-144.782,1.579,.683,.328,1.6)
 }
 piso('adoquin93',0xd2cfc3,412.8,-131.74,76.4,4.83,.313,2.4)
 yield
 for(let x=374;x<535;x+=2.16)piso('solid',0x858680,x,-147,.013,5.13,.317)
 if(nivel===2){
  // Nuevas horquillas en los troncos del inventario. Las ramas cercanas tienen copas más bajas.
  for(const [x,z,r] of [...bordeVerde,[400.46,-146.2,1.25],[406.4,-147.9,1.42],[393.23,-132.5,.98],[416.2,-132.44,1.07],[427,-145.6,1.25]]){
  yield
   const comercio=z>-140
   for(let i=0;i<6;i++){
    const a=x*3+i*2.4,u=Math.cos(a),v=Math.sin(a),h=comercio?1.26:2.39
    const base=[x,h+i*.137,z],y=h+.43+r*(1.2+.29*(i%3))
    const brazo=[x+r*.81*u,h+.43+.16*i,z+r*.81*v]
    const extremo=[x+r*1.48*u,y,z+r*1.48*v]
    b.rod('trunk',0x96897c,base,brazo,.148*r,.092*r,5)
    b.rod('trunk',0x998f7f,brazo,extremo,.098*r,.035*r,5)
    for(let k of [-1,1]){
     const fin=[extremo[0]+.86*v*k,y+.7,extremo[2]-.86*u*k]
     b.rod('trunk',0x998877,brazo,fin,.048*r,.021,4)
     const pt=(t,b)=>[fin[0]+r*(u*t+v*b*.42),fin[1]+b*r,fin[2]+r*(v*t-u*b*.42)]
     b.face('oak',[pt(-1.45,-.86),pt(1.45,-.86),pt(1.35,1.1),pt(-1.35,1.1)],comercio?0x63805a:0x88a569,[0,0,1,0,1,1,0,1])
    }
    b.rod('trunk',0x8e8272,[x,.831,z],[x+r*.35*u,z< -150?.155:.335,z+r*.35*v],.135,.069,5)
   }
  }
  yield
  // Alcorques con borde de concreto, tierra, base de raíces y cubiertas partidas.
  for(const [x,z] of [[400.46,-146.2],[406.4,-147.9],[393.23,-132.5],[416.2,-132.44],[427,-145.6],
    [410.5,-146.2],[418.9,-146.2],[434.2,-146.2],[450,-145.6],[462.05,-146.2],[475.4,-146.2],
    [490.92,-146.2],[502,-146.2],[510.4,-145.2],[516.3,-148.1],[514,-148.5],[527.3,-145.7],
    [522.1,-132],[498.9,-132.3],[475,-132.2],[441.2,-145.28],[472,-149]]){
   const sur=z>-140,l=sur?1.19:1.35,d=sur?1.07:1.21
   piso('solid',0x887b68,x,z,l+.154,d+.148,.333)
   piso('old',0x645243,x,z,l,d,.335,1.2)
   hojarasca(b,x,z,sur?.344:.338,sur?.529:.572,8)
   if(sur)for(const k of [-1,1]){
    piso('solid',0x393833,x+k*.41,z,.321,.921,.339)
    for(let i=-4;i<=4;i++)piso('solid',0x685e55,x+k*.41,z+i*.093,.285,.031,.342)
   }
  }
  yield
  // Tapas de servicio, desgaste en los alcorques y delimitación baja del césped.
  for(let x of [390.7,397.2,410.9,418.2]){
   piso('solid',0x656566,x,-148.8,1.3,.71,.333)
   piso('old',0xaeaaa4,x,-148.8,1.242,.654,.335,1.43)
   for(let d of [-.51,.51])piso('solid',0x666663,x+d,-148.8,.044,.145,.338)
  }
  for(let x=386;x<418;x+=4){
   b.rod('solid',0x6d5f52,[x,.14,-151],[x,.754,-151],.019,.019,4)
   caja(x+2,.678,-151,4,.053,.016,0xd1bc74)
  }
 }
 yield
 for(let x=384;x<538;x+=6.35){
  piso('paint',0xc8c5b4,x,-140.69,1.92,.157,.211)
  piso('paint',0xc8c5b4,x,-137.64,3,.118,.212)
  if(x<450){
   piso('paint',0xbbbcb0,x,-136.24,5.45,.091,.209)
   piso('paint',0xc6c4b3,x+2.27,-135.18,.096,2.11,.208)
  }
 }
 yield
 const peaton=(x,z,r)=>{
  const tinta=0x555954
  const trazo=(dx,dz,X,Z,w)=>{
   const l=Math.hypot(X-dx,Z-dz),u=(X-dx)*w/l,v=(Z-dz)*w/l
   const p=(a,b,k)=>[x+(a-v*k)*r,.222,z+(b+u*k)*r]
   b.face('paint',[p(dx,dz,1),p(X,Z,1),p(X,Z,-1),p(dx,dz,-1)],tinta)
  }
  trazo(.341,-.077,-.118,.048,.097)
  trazo(-.087,.046,-.767,-.244,.061)
  trazo(-.067,.043,-.307,.257,.067)
  trazo(-.307,.257,-.73,.229,.056)
  trazo(.273,-.073,.136,-.281,.051)
  trazo(.136,-.281,-.058,-.303,.047)
  trazo(.264,.013,.108,.196,.055)
  trazo(.108,.196,.193,.341,.05)
  const cabeza=i=>[x+r*(.549+.129*Math.cos(i*.7854)),.225,z+r*(-.114+.102*Math.sin(i*.7854))]
  for(let i=1;i<7;i++)b.face('paint',[cabeza(0),cabeza(i+1),cabeza(i)],tinta)
 }
 for(const z of [-142.19,-139.23]){
   b.face('paint',[[411.65,.211,z],[413.1,.211,z+1.12],[414.65,.211,z],[413.1,.211,z-1.12]],0xb7a264)
   peaton(413.18,z,.964)
 }
 yield
 for(let x of [404.5,422.8,438.1,466,495,516,528]){
  yield
  for(let j=-1;j<2;j++){
   let a=x+j*2.31
   caja(a,.771,-146.644,2.03,.084,.519,0x3d3935)
   caja(a,1.044,-146.353,2.026,.55,.054,0x343231,'banca93')
   caja(a,1.321,-146.352,2.044,.041,.071,0x302f2d)
   for(const s of [-1,1]){
    pie(a+s*.83,.56,-146.64,.13,.48,.53,0x343636)
    pie(a+s*.83,1,-146.325,.07,.583,.071,0x373936)
    caja(a+s*.83,.969,-146.622,.055,.038,.561,0x383836)
   }
  }
  b.rod('solid',0x343d38,[x+3.8,.31,-146.8],[x+3.8,1.13,-146.8],.244,.27,11)
  caja(x+3.8,1.15,-146.8,.6,.08,.54,0x313836)
 }
 for(let x of [388.2,400.6,415.6,432,443.2,461.3,480,512,521]){
   b.rod('steel',0xbbb9ae,[x,.28,-149.17],[x,5.91,-149.17],.046,.036,8)
   b.rod('solid',0x353c3d,[x,5.9,-149.17],[x,6.06,-149.17],.24,.26,10)
 }
 senal(0,398.37,-145.32,2.46,1.04)
 senal(1,403.1,-133.65,2.577,.88)
 senal(1,435.38,-133.82,2.57,1.04)
 senal(1,485.73,-133.53,2.57,1.04)
 yield
 // Acera con casetones y vitrinas, interrumpida por el cruce de la carrera.
 piso('adoquin93',0xc8c7bf,500.88,-131.716,68.76,4.891,.313,2.38)
 for(let [x,w,z,n] of [[446.615,7.39,-129.185,2],[492,17.96,-129.123,4]]){
  const d=w/n,marco=x>502?0x6f583e:0x363e3c
  caja(x,1.847,z,w,3.088,.875,0x463d38)
  caja(x,3.585,z-.944,w,.264,2.35,0xd6d0be)
  caja(x,3.383,z-2.101,w,.222,.071,marco)
  for(let i=0;i<n;i++){
   const a=x+(i+.5-n*.5)*d,puerta=i===n-2
   caja(a,2.992,z-.596,d-.031,.611,.326,puerta?0x894f3c:marco)
   pie(a-d/2,1.891,z-1.658,.251,3.215,.321,0xd8d4c7)
   caja(a-d/2,.516,z-1.658,.292,.42,.389,0x575755)
   caja(a,1.583,z-.521,d-.19,2.136,.136,puerta?0x242827:i%2?0x8d6b4f:0xa28b67)
   if(nivel===2){
    for(let k of [-1,0,1]){
     if(!puerta)caja(a,1.493+.466*k,z-.673,d-.288,.074,.24,0x634f42)
     pie(a+.269*d*k,1.59,z-.836,.061,2.28,.094,marco)
    }
    caja(a,2.582,z-.758,d*.727,.059,.108,0xffe3a3,'warm')
    lamina('vitrina93',a,.433,z-.848,d-.11,2.24,0x718494)
    if(!puerta)caja(a,.736,z-.963,d-.22,.548,.51,i%2?0xa35537:0x796044)
   }
  }
  caja(x-w/2+.185,3.971,z-1.294,.127,1.703,1.423,marco)
  for(let j of [-1,1])caja(x-w/2+.099,3.96+.224*j,z-1.294,.036,.148,.783,0xe9b459)
 }

 // Calle 93A. Se conserva la huella de cada predio y el acceso medido
 // en el inventario. El detalle interior y el mobiliario son aproximaciones.
 const comedor=(x,mar)=>{
  const madera=mar?0x9a795a:0x73452e,silla=mar?0xe0ded1:0x845740
  const base=mar?.624:.38,z=mar?-130.419:-130.194,barra=0x34312f
  caja(x,base+.751,z,.926,.057,.705,madera)
  pie(x,base+.371,z,.073,.742,.079,barra)
  piso('solid',barra,x,z,.46,.424,base+.014)
  for(const k of [-1,1]){
   const X=x+k*.636,Z=z+.044
   caja(X,base+.448,Z,.379,.061,.405,silla)
   caja(X+.171*k,base+.673,Z,.051,.425,.404,silla)
   for(let q of [-1,1])pie(X,base+.213,Z+.146*q,.04,.422,.037,barra)
  }
  if(mar){
   b.rod('steel',0xb8afa5,[x+.192,base+.779,z],[x+.192,base+.954,z],.076,.109,7)
   piso('solid',0x4a4943,x+.192,z,.121,.119,base+.95)
   caja(x-.19,base+.866,z,.137,.163,.047,0x403b38)
   lamina('solid',x-.19,base+.823,z-.028,.093,.088,0xe4dfd0)
  }else{
   caja(x,base+.824,z,.232,.096,.136,0xd1a655)
   lamina('warm',x,base+.817,z-.071,.16,.042,0xffdc88)
  }
 }
 const acceso=(x,y,z,w,h,madera,laton)=>{
  const perfil=laton?0xad9779:0x675041
  lamina('solid',x,y,z,w,h,madera)
  lamina('vitrina93',x,y+.158,z-.08,w-.078,h-.247,0x718290)
  for(const q of [-1,1]){
   const a=x+q*w*.249
   for(const s of [-1,1])pie(a+s*(w*.249-.025),y+h*.5,z-.091,.046,h,.073,perfil)
   lamina('solid',a,y,z-.132,w*.493,.228,perfil)
   lamina('solid',a,y+h-.102,z-.132,w*.493,.097,perfil)
   caja(x+q*.131,y+1.108,z-.176,.031,.532,.065,laton?0xb49d6d:0x8e847a,'steel')
   for(let j=0;j<3;j++)lamina('solid',a,y+1.321-j*.054,z-.102,w*.374,.016,laton?0xe6dcc0:0xb29c82)
  }
  lamina('warm',x,y+h-.147,z-.099,w*.78,.031,0xffd689)
 }
 yield
 // Pesquera Jaramillo. Volumen blanco, lona azul tensada, comedor
 // acristalado, jardineras en madera y escalones en el vano de entrada.
 if(amano(1329717899)){
  const x=509.905,w=17.792,entrada=508.3
  caja(x,2.201,-128.981,w,3.816,.182,0x4c433b)
  caja(x,3.773,-129.217,w,.984,.782,0xebeae2)
  caja(x,4.185,-129.228,w+.054,.111,.848,0xddd9d1)
  aviso(0,x,3.836,-129.62,4.883,.667,Math.PI,.446,.917,.283,.079)
  caja(x,.469,-130.178,w,.302,2.421,0xcfc6ac)
  for(let i=0;i<2;i++)caja(entrada,.368+i*.104,-131.888+i*.332,2.16,.115,.355,0xdcd3bf)
  const azul=0x204e87
  const lona=(e,h,z)=>[x+e*w*.5,h,z]
  const tela=[lona(-1,3.025,-131.67),lona(-1,3.493,-129.344),lona(1,3.493,-129.344),lona(1,3.025,-131.67)]
  b.face('solid',tela,azul);b.face('solid',tela.slice().reverse(),0x3a5f7e)
  caja(x,2.923,-131.65,w,.216,.088,azul)
  lamina('solid',x,2.834,-131.702,w,.017,0xc4c6bf)
  for(const k of [-1,1])caja(x+8.738*k,1.854,-130.24,.303,3.116,2.62,0xdeddd5)
  for(const [a,e] of [[501.288,507.222],[509.378,518.525]]){
   const n=Math.round((e-a)/1.512),d=(e-a)/n
   for(let i=0;i<=n;i++)pie(a+i*d,1.774,-131.406,.055,2.38,.071,0xb3b4aa)
   lamina(nivel===2?'vitrina93':'glass',(a+e)*.5,.624,-131.411,e-a,2.284,0x8cabb6)
   caja((a+e)*.5,.671,-131.449,e-a,.104,.089,0xa6a89e)
   if(nivel===2){
    for(let i=0;i<n;i++){
     const m=a+(i+.5)*d
     lamina('solid',m,.717,-129.118,d-.038,2.495,i%3?0x775b43:0x93846d)
     lamina('solid',m,1.766,-129.165,d-.112,.081,0xb09b78)
     lamina('warm',m,2.802,-129.201,.677,.035,0xffdda0)
    }
    for(let i=a+1.06;i<e-.838;i+=2.04)comedor(i,true)
   }
  }
  for(const a of [502.26,506.23,510.396,517.417]){
   caja(a,.641,-131.783,1.667,.666,.468,0x76503a)
   if(nivel===2){
    for(let i=-2;i<=2;i++)lamina('solid',a,.612+i*.106,-132.022,1.636,.081,0x9f7050)
    for(let i=-1;i<=1;i++)lamina('ash',a+i*.505,.786,-131.934,.854,.833+.123*Math.cos(a+i),0x7f9557,1.012)
   }
  }
  caja(entrada,1.804,-129.309,2.171,2.48,.211,0x28231d)
  for(const k of [-1,1])caja(entrada+k*.782,1.831,-129.453,.132,2.469,.22,0x92694d)
  if(nivel===2)acceso(entrada,.625,-129.45,1.44,2.354,0x534538,true)
  if(nivel===2)for(let i=-7;i<=7;i++){
   const X=x+i*1.239
   b.rod('solid',0x97a3ac,[X,3.019,-131.649],[X,3.486,-129.418],.023,.023,4)
  }
 }
 yield
 // Gato Negro. Patio abierto en ladrillo, bar azul bajo una pérgola
 // de madera, mesas oscuras y dos calefactores de pie sobre el borde.
 {
  const x=527.056,w=16.155,negro=0x2d2825
  caja(x,1.956,-128.936,w,3.328,.25,0x47352b)
  piso('adoquin93',0xc68c69,x,-130.376,w,2.861,.383,1.69)
  lamina('solid',x,.309,-131.818,w,.077,0x7c5745)
  caja(x,3.282,-130.237,w,.247,2.648,negro)
  caja(x,3.077,-131.48,w,.214,.248,0x5c4330)
  for(const u of [519.18,522.406,524.434,528.261,531.646,534.91]){
   pie(u,1.785,-131.446,.152,2.931,.147,negro)
   caja(u,.618,-131.446,.212,.518,.218,0x675445)
  }
  caja(523.43,3.199,-131.678,3.264,.576,.16,negro)
  aviso(0,523.43,3.199,-131.767,3.187,.504,Math.PI,.739,.917,.258,.08)
  for(const [a,e] of [[519.1,522.49],[524.298,534.982]]){
   const m=(a+e)*.5,d=e-a
   lamina(nivel===2?'vitrina93':'glass',m,.393,-129.684,d,2.616,0x657f8c)
   if(nivel===2){
    pie(m,.884,-129.302,d,.986,.421,0x69422e)
    caja(m,1.41,-129.313,d+.041,.089,.477,0xb38c61)
    for(let h=0;h<2;h++){
     const y=1.699+h*.467
     caja(m,y,-129.211,d,.054,.245,0x59402d)
     lamina('solid',m,y-.027,-129.337,d,.031,0x4c74cd)
     for(let i=a+.145;i<e-.112;i+=.216){
      const v=y+.035,H=.153+.057*Math.cos(i*14+h)
      lamina('solid',i,v,-129.226,.112,H,i%1>.5?0x976039:0x676e54)
      lamina('solid',i,v+H,-129.221,.049,.068,0x94724a)
     }
    }
    for(let i=a+.08;i<e;i+=1.407)pie(i,1.72,-129.694,.063,2.681,.094,negro)
   }
  }
  if(nivel===2){
   acceso(523.396,.387,-129.639,1.815,2.513,0x34302b,false)
   for(let i=0;i<15;i++)caja(519.331+i*1.105,3.089,-130.147,.098,.18,2.677,0x876146)
   for(const a of [520.754,525.818,528.206,530.599,533.291])comedor(a,false)
   for(const X of [520.217,529.607]){
    const Z=-131.119
    b.rod('steel',0x787473,[X,.381,Z],[X,1.087,Z],.227,.173,8)
    b.rod('steel',0x97928a,[X,1.077,Z],[X,2.517,Z],.053,.052,6)
    b.rod('solid',0xd9a069,[X,2.142,Z],[X,2.49,Z],.119,.128,8)
    b.rod('steel',0xc4baad,[X,2.49,Z],[X,2.625,Z],.467,.072,10)
   }
  }
 }
 for(let z of [-145.12,-133.683]){senal(2,410.28,z,3.526);senal(3,410.28,z,2.646)}
 yield
 // La entrada de Miniso tiene un vano central abierto, estantes en segundo plano y un atril.
 {
  const x=399.12
  caja(396.09,2.28,-129.27,14.42,3.79,.195,0xe4e4dc)
  for(let i=0;i<3;i++){
   caja(396.1,.354+i*.131,-129.977,14.4,.15,3.441-i*.496,0xcac4b6)
   caja(396.1,.381+i*.131,-131.708+i*.248,14.4,.079,.048,0x4b4944)
  }
  caja(x,2.067,-129.398,6.32,2.812,.123,0x52382e)
  caja(x,3.782,-129.934,8.3,1.016,1.296,0xe2e4e3)
  for(let j of [-1,1]){
   const a=x+j*3.634
   pie(a,2.01,-129.972,1.005,2.746,1.237,0xe6e5df)
   pie(x+j*3.112,2.021,-129.978,.052,2.69,1.177,0x868277)
   aviso(0,x+j*2.256,3.778,-130.604,3.713,.962,Math.PI,.095,.002,.309,.182)
   if(nivel===2)for(let k=0;k<3;k++)aviso(0,a,1.154+.868*k,-130.609,.98,.863,Math.PI,.095,.002,.077,.18)
  }
  aviso(0,x,3.781,-130.622,.717,.767,Math.PI,.001,.002,.09,.181)
  caja(392.99,2.51,-129.456,3.777,1.74,.146,0x953f34)
  aviso(0,392.99,2.51,-129.545,3.761,1.733,Math.PI,.502,.192,.371,.179)
  for(let j of [-1,1]){
   const a=x+j*1.954
   caja(a,1.423,-129.55,2.112,1.489,.175,0x926748)
   for(let k=0;k<4;k++){
    const h=.84+.312*k
    caja(a,h,-129.673,2.126,.045,.225,0xe1bc92)
    if(nivel===2)for(let i=0;i<8;i++){
     const m=(i*5+k*3+j+1)%7
     const P=a+(i-3.5)*.256,H=.126+m*.018,C=[0xb18c6b,0xca7562,0x8d7871,0xe7d7b5,0xf4ce8f,0xc7353e,0xa38573][m]
     pie(P,h+.0225+H*.5,-129.662,.191,H,.161,C,0,'solid',false)
     piso('solid',C,P,-129.662,.191,.161,h+.0225+H)
     if(m===2||m===5)lamina('solid',P,h+.088,-129.746,.129,.039,0xefdfc3)
    }
   }
   lamina('vitrina93',x+2.334*j,.719,-130.416,1.569,2.526,0x899da9)
   pie(x+j*1.556,2.018,-130.421,.041,2.658,.041,0x90948f)
   pie(x+j*1.339,1.106,-130.005,1.056,.797,.513,0xc89f81)
   caja(x+j*1.339,1.535,-130.02,1.101,.067,.546,0xf2ddbf)
  }
  if(nivel===2){
   // Cajas y muestras en dos alturas. Los objetos se apoyan en el tablero,
   // sin atravesar las puertas antihurto ni las hojas laterales.
   for(const lado of [-1,1]){
    const a=x+1.34*lado
    caja(a,1.615,-130.125,.81,.077,.199,0xf5efdf)
    for(let i=0;i<4;i++){
     const u=a+(i-1.5)*.183
     if(lado>0){
      caja(u,1.746,-130.126,.114,.186,.129,[0xae3840,0xd7d2a7,0xb1928b,0x93777c][i])
      caja(u,1.857,-130.126,.081,.035,.096,0xe6ded3)
     }else{
      b.rod('solid',i%2?0xbbb0a1:0xaa7372,[u,1.653,-130.131],[u,1.823,-130.131],.061,.072,7)
      caja(u+.068,1.742,-130.131,.049,.086,.024,0xf0ead9)
     }
    }
    caja(a,1.175,-130.266,.878,.495,.012,0xb68c6a)
    for(let n=-4;n<=4;n++)lamina('solid',a+n*.096,.942,-130.276,.014,.468,0xd4af8c)
    caja(x+lado*1.536,2.408,-130.461,.031,.597,.061,0xb4b5b0,'steel')
    caja(x+lado*2.317,2.965,-130.439,1.51,.029,.053,0x939393)
    for(let i=0;i<3;i++)lamina('solid',x+lado*(1.892+i*.45),1.486,-130.432,.103,.054,0xe4dfca)
   }
   // Encuentro entre el cielorraso y las guías de la fachada.
   caja(x,3.288,-129.913,6.238,.077,1.272,0xe7dcc6)
   caja(x,3.245,-130.494,6.251,.073,.13,0x8a8380)
   for(let i=0;i<4;i++){
    const h=1.133+i*.296
    caja(x,h,-129.523,1.599,.044,.119,0xae7a50)
    for(let j=-3;j<=3;j++){
     const P=x+.212*j,C=[0xa26a50,0xd9b488,0xca7c63,0x975b4b][(i+j+4)%4]
     pie(P,h+.122,-129.526,.158,.201,.078,C,0,'solid',false)
     piso('solid',C,P,-129.526,.158,.078,h+.2225)
    }
   }
   caja(x,2.32,-129.55,1.61,.221,.137,0xdabc85)
   aviso(0,x,2.32,-129.628,1.604,.217,Math.PI,.193,.917,.245,.08)
   for(let lado of [-1,1]){
    const a=x+lado*1.54
    pie(a,1.32,-130.319,.097,1.204,.232,0xe1dfd6)
    caja(a,1.875,-130.319,.112,.048,.236,0xacb1af)
   }
   caja(x+2.78,2.196,-130.334,.409,.801,.088,0x393d80)
   for(let i=0;i<4;i++)caja(x+2.78,2.391-i*.101,-130.389,.256-i*.022,.036,.02,0xffe392,'warm')
  }
  for(let i=0;i<4;i++)caja(x,3.217-i*.174,-130.404+i*.278,5.843-i*.94,.032,.105,0xffe0ac,'warm')
  if(nivel===2){
   caja(x-.83,1.267,-130.888,.542,.793,.065,0xfbf0dd)
   aviso(0,x-.83,1.268,-130.938,.492,.731,Math.PI,.002,.917,.09,.08)
   for(let j of [-1,1])b.rod('solid',0xf9f4e9,[x-.83+j*.282,.71,-130.995],[x-.83+j*.251,1.664,-130.859],.023,.021,5)
  }
 }
 yield
 for(let [x,w,k] of [[406.2,5.8,1],[414.35,10.48,2],[436.35,12.44,3]]){
   const y=k<2?3.73:3.86
   caja(x,.497,-130.013,w,.399,3.311,0x6e6256)
   caja(x,2.29,-129.48,w,3.46,.23,0x453f39)
   const n=Math.ceil(w/1.85)
   for(let i=0;i<n;i++){
    const X=x-w/2+(i+.5)*w/n,ancho=w/n
    const puerta=k===1?i===1:k===2?i===4:i===0
    const marco=k===1?0xdbcaba:0x343532
    const cara=k===1?-130.219:-130.296
    pie(X-ancho/2,2.1,cara,.064,2.91,.117,marco)
    if(nivel===2){
     // Tres interiores distintos con vidrio transparente a escala de la terraza.
     // Los perfiles laterales envuelven el espacio hasta la cara posterior.
     const f=k===1?0xb7837d:k===2?0x684531:0x49382e
     lamina('solid',X,.72,-129.604,ancho,2.62,puerta?0x242621:f)
     if(i===0||i===n-1)pie(X+(i?.5:-.5)*ancho,2.025,-129.932,.089,2.652,.691,marco)
     if(puerta){
      pie(X,1.916,cara-.046,.044,2.403,.068,marco)
      for(let j of [-1,1])caja(X+j*.094,1.88,cara-.115,.032,.518,.057,0xb1a592,'steel')
      caja(X,2.952,cara-.029,ancho,.042,.063,marco)
     }else{
      const Y=1.588,estante=k===1?0xe7c7ae:k===2?0x8b5c38:0x65422e
      pie(X,1.114,-129.832,ancho-.07,.842,.407,estante)
      caja(X,Y,-129.859,ancho-.031,.084,.466,0xd0b493)
      if(k===1){
       for(let h=0;h<3;h++)lamina('warm',X,3.006-.119*h,-129.657,ancho*(.6-h*.14),.039,0xffd58c)
       for(let j=-2;j<=2;j++){
        const a=X+j*.205
        pie(a,1.769,-129.867,.129,.275,.125,j%2?0xe0bd8d:0x964344)
        caja(a,1.911,-129.867,.141,.019,.132,0xe8e1d2)
       }
      }else{
       // Estantes de barra en madera y tiras cálidas en el borde de los nichos.
       for(let h=0;h<2;h++){
        const y=1.96+.478*h
        caja(X,y,-129.768,ancho-.106,.055,.235,estante)
        lamina('warm',X,y-.026,-129.89,ancho-.183,.014,0xfdd397)
        for(let m=-4;m<=4;m++){
         const a=X+.153*m,t=.176+.045*Math.cos(m+i+h)
         const c=k===2?[0xb0763d,0x634031,0xb09666,0xc7aa73]:[0x4e5946,0x977443,0xa05335,0x544435]
         const color=c[(m+4+i*2+h)%4]
         lamina('solid',a,y+.031,-129.784,.096,t,color)
         lamina('solid',a,y+.029+t,-129.783,.039,.085,color)
         lamina('solid',a,y+.081,-129.791,.089,.061,0xd6bc8b)
        }
       }
      }
     }
     lamina('vitrina93',X,.721,cara,ancho-.054,2.76,0x99aeb3)
    }else lamina('glass',X,.72,cara,ancho-.061,2.76,0x494f4e)
   }
   caja(x,y,-129.91,w,.91,.96,k<2?0xe4e4de:0x363638)
   if(k===1)aviso(k,x,y+.095,-130.405,5,.697,Math.PI,.502,.006,.495,.17)
   if(k===1){
    caja(409.016,1.997,-130.798,.078,2.588,2.204,0x94b4a5)
    aviso(1,408.968,1.988,-130.798,2.201,2.441,-Math.PI*.5,.098,.917,.089,.078)
    for(let a of [403.404,408.963])pie(a,1.972,-131.587,.082,2.612,.082,0xf0eadd)
    for(let i=0;i<8;i++)caja(403.596+i*.741,3.137,-131.625,.072,.178,.211,0xd3c6b9)
   }
   if(k===1||k===3){
    if(nivel===2){
     for(const a of k===1?[404.23,407.323]:[434.17,436.35,438.53]){
      caja(a,1.412,-130.758,.977,.078,.527,0x8e5342)
      pie(a,1.058,-130.758,.073,.725,.068,0x333332)
      caja(a,.724,-130.758,.376,.054,.314,0x343332)
      caja(a+.18,1.526,-130.71,.138,.147,.077,0xe3ceb0)
      b.rod('solid',k===1?0xe2d8c8:0xa89361,[a-.163,1.452,-130.814],[a-.163,1.597,-130.814],.055,.043,6)
      for(let l of [-1,1]){
       const m=a+.627*l
       caja(m,1.16,-130.758,.387,.056,.385,0xb34945)
       caja(m+l*.166,1.44,-130.758,.052,.468,.385,0xad483c)
       for(let d of [-1,1])pie(m,.926,-130.758+.149*d,.037,.466,.035,0x363331)
      }
     }
    }
    caja(x,3.15,-130.77,w-.1,.09,1.63,0x47433f)
    for(const s of [-1,1])pie(x+s*(w/2-.21),1.89,-131.5,.075,2.53,.075,0x343d3d)
    const tramos=k===1?[[403.383,405.091],[406.387,409.02]]:[[431.863,442.46]]
    for(const [l,r] of tramos){
     const n=Math.ceil((r-l)/1.07)
     caja((l+r)*.5,1.49,-131.51,r-l+.034,.054,.056,0x393534)
     for(let a=0;a<=n;a++)pie(l+a*(r-l)/n,1.07,-131.5,.032,.84,.032,0x393534)
    }
   }
 }
 yield
 // La baranda y las jardineras se abren frente a los tres accesos.
 for(const [a,w] of [[405.738,1.355],[417.749,1.459],[430.89,1.794]]){
  for(let i=0;i<2;i++){
   const h=.371+i*.127,z=-132.098+i*.279
   caja(a,h,z,w,.14,.29,0x86776a)
   lamina('solid',a,h+.048,z-.151,w-.018,.021,0xd1c3aa)
  }
 }
 yield
 // Salvio. Ventanales con bombillos de 5&Quince, atrio y medallón de Brera.
 const madera=(m,w)=>{
  caja(m,5.789,-131.41,w,3.49,.272,0x694c41)
  for(let i=.08;i<w;i+=.149)pie(m-w/2+i,5.789,-131.582,.091,3.49,.086,0xa57a61,0,'solid',false)
 }
 madera(417.63,2.035);madera(430.81,2.511)
 for(let m of [413.25,415.512]){
  caja(m,5.657,-131.399,2.225,3.041,.215,0x232523,'glass')
  aviso(2,m,5.71,-131.552,2.144,.43,Math.PI,.002,.193,.495,.175)
  if(nivel===2)for(let k of [-1,1])for(let i=0;i<11;i++){
   lamina('warm',m+k*1.052,4.261+i*.268,-131.57,.049,.049,0xffd99b)
   lamina('warm',m-.933+i*.184,5.624+k*1.372,-131.57,.049,.049,0xffd99b)
  }
 }
 if(nivel===2){
  // La escalera se ve a través de un muro cortina continuo. Se modelan
  // las huellas, el descanso, el pasamanos y la recepción a la izquierda.
  const X=424.091
  lamina('solid',X,.318,-129.477,10.635,7.001,0x463e37)
  caja(X,.366,-130.19,10.366,.111,1.41,0x9e9d95)
  caja(X,6.944,-130.23,10.338,.13,1.431,0xd3cbb9)
  for(let m of [-1,1])caja(X+5.02*m,3.55,-130.217,.119,6.523,1.437,0x806953)
  for(let i=0;i<6;i++){
   const a=419.885+i*1.66
   caja(a,6.728,-130.12,.856,.043,.11,0xffd797,'warm')
   if(i<2)for(let j=-3;j<=3;j++)lamina('solid',a+j*.188,1.433,-129.606,.074,4.939,0x8b6243)
  }
  pie(421.114,.965,-129.942,2.654,1.109,.688,0x815235)
  caja(421.114,1.542,-129.953,2.756,.081,.738,0xd8c9ae)
  lamina('warm',421.114,1.408,-130.3,2.488,.036,0xffdb9e)
  for(let i=0;i<16;i++){
   const u=422.737+.271*i,v=.488+.1817*i
   caja(u,v,-129.998,.287,.194,.852,0x908b80)
   if(i%3===0)pie(u,v+.523,-130.433,.031,.926,.034,0x383736)
  }
  b.rod('steel',0x8d8176,[422.602,1.449,-130.435],[426.93,4.351,-130.435],.037,.037,6)
  caja(427.87,3.238,-130.023,1.979,.203,.969,0xe0d3b8)
  for(let j=0;j<3;j++)lamina('warm',427.83,1.282+j*.357,-129.82,1.414,.034,0xf8e9cb)
  lamina('vitrina93',X,.427,-130.876,10.266,6.672,0x526874)
  for(let j of [-1,1])caja(X+.118*j,1.699,-131.057,.043,.82,.112,0x9b958e,'steel')
 }else caja(424.091,3.936,-130.732,10.986,7.177,.303,0x232a2f,'glass')
 for(let m of [418.822,429.361])caja(m,3.918,-131.343,.586,7.119,1.371,0xbab9b4,'cement')
 caja(424.091,7.244,-131.345,10.982,.541,1.373,0xbab9b4,'cement')
 for(let i=-3;i<=3;i++)pie(424.091+i*1.578,3.712,-130.971,.067,6.544,.126,0x252a2c)
 for(let y of [3.452,5.224])caja(424.091,y,-130.969,10.042,.08,.127,0x272c2e)
 aviso(3,430.809,5.878,-131.675,.983,.983,Math.PI,.890,.186,.093,.186)
 caja(413.56,3.772,-131.183,8.751,.139,1.947,0xb9b5a8)
 for(let i=0;i<4;i++){
  const e=i===3?.654:0,m=410.28+i*2.107-e*.5
  caja(m,.734,-131.789,2.093-e,.844,.561,0x2f3233)
  for(const s of [-1,0,1])lamina('ash',m+s*(.626-e*.292),1.102,-132.092,.794,1.18+.13*Math.sin(m*2+s),0x638454,1.126)
  pie(m-1+e*.5,2.288,-132.091,.061,2.974,.061,0x212528)
 }
 yield
 // Terraza de Brera y atrio de doble altura.
 for(let x of [433.18,435.35,437.52,439.69,441.86]){
  caja(x,.667,-131.822,2.117,.713,.665,0x414440)
  caja(x,1.059,-131.822,2.113,.237,.687,0x3e513c)
  for(let j of [-1,0,1])lamina('ash',x+j*.677,.918,-132.201,.893,1.326+.317*Math.cos(x*3+j),0x699054,1.2)
 }
 // Pérgola ligera, vegetación superior y lámparas de la terraza.
 for(let j=0;j<9;j++){
  const a=431.22+1.225*j
  caja(a,3.311,-131.088,.086,.164,2.102,0x303732)
  caja(a,3.762,-131.729,1.212,.306,.59,0x4a503b)
  lamina('ash',a,3.539,-132.045,1.415,.791+.211*Math.sin(j*4),0x628458,1.21)
  if(j%2===0){
   pie(a,2.862,-131.022,.023,.737,.023,0x212326)
   b.rod('warm',0xecc282,[a,2.514,-131.022],[a,2.686,-131.022],.111,.061,6)
  }
 }
 caja(436.688,3.334,-132.105,12.21,.158,.093,0x343833)
 // Menú por delante de la jamba de Brera, en el mismo lado del medallón.
 caja(429.419,1.43,-132.091,.812,2.241,.157,0x282e2e)
 aviso(3,429.419,2.192,-132.181,.726,.247,Math.PI,.41,.06,.085,.058)
 lamina('solid',429.419,1.985,-132.178,.55,.016,0xc0a371)
 for(let i=0;i<5;i++){
  const t=1.836-.237*i
  lamina('solid',429.494,t,-132.179,.324+(i%3)*.072,.025,0xd5cdbb)
  lamina('solid',429.164,t,-132.179,.072,.025,0xdbbd85)
  lamina('solid',429.47,t-.067,-132.179,.413,.012,0x98988b)
 }
 yield
 // Esquina achaflanada del restaurante al cruzar la carrera 12.
 if(amano(34219099)){
  const a=-Math.PI/4,c=Math.cos(a),q=Math.sin(a),x=469.39,z=-126.548
  const chaflan=(y,h,d,color,m='solid')=>caja(x,y,z,7.267,h,d,color,m,a)
  // El volumen interior se retranquea para no interrumpir la diagonal.
  caja(475.194,5.906,-122.015,13.246,11.381,6.221,0x94979a,'cement')
  caja(476.832,5.906,-128.163,9.864,11.381,1.874,0x838686,'glass')
  caja(467.081,5.906,-117.63,.955,11.381,12.673,0x626d71,'glass')
  caja(466.896,5.91,-113.416,1.137,11.446,5.285,0xc3c4c4,'cement')
  // La modulación de la cara larga continúa detrás del emblema exterior.
  if(nivel===2)for(let i=0;i<8;i++){
   const a=472.126+1.353*i
   pie(a,4.099,-129.137,.064,7.56,.087,0x363a3d)
   if(i<7){
    lamina('solid',a+.677,.326,-129.166,1.295,.507,0x534032)
    lamina('solid',a+.677,2.829,-129.174,1.295,.069,0x292e30)
   }
  }
  for(let i=0;i<7;i++)caja(466.596,4.25,-123.97+i*1.285,.125,7.898,.089,0x44484a)
  if(nivel===2){
   // Los extremos del ochavo se apoyan en la terraza y el bloque lateral.
   // El mostrador y las pantallas se ven detrás del cristal en el centro.
   const p=(s,y,d)=>[x+s*c+q*d,y,z+s*q-c*d]
   const paño=(s,y,d,w,h,color,m='solid')=>{
    const u=s-w*.5,v=s+w*.5
    b.face(m,[p(u,y,d),p(u,y+h,d),p(v,y+h,d),p(v,y,d)],color)
   }
   const bloque=(s,y,d,w,h,f,color,m='solid')=>caja(...p(s,y,d),w,h,f,color,m,a)
   paño(0,.294,.219,7.253,3.734,0x85979a,'vitrina93')
   paño(0,.273,-1.471,7.31,3.818,0x4a3a2d)
   bloque(0,.31,-.644,7.275,.116,1.706,0xaca090)
   bloque(0,3.873,-.694,7.27,.241,1.985,0x6a5645)
   for(let k of [-1,1]){
    bloque(k*3.571,2.141,-.563,.128,3.792,1.766,0x323434)
    bloque(k*2.38,2.126,.127,1.632,3.69,.103,0x513c2a)
    for(let i=-4;i<=4;i++)paño(k*2.38+i*.177,.331,.199,.118,3.573,0x9e6e42)
    bloque(k*.654,1.576,.308,.034,.728,.068,0xb5b4aa,'steel')
    bloque(k*.771,1.644,.238,.045,2.552,.074,0x424448)
   }
   bloque(0,2.946,.246,7.255,.086,.097,0x47484c)
   bloque(0,.92,-.953,3.013,1.084,.587,0x935e37)
   bloque(0,1.468,-.976,3.138,.104,.693,0xc4b9ab)
   paño(0,1.339,-.645,2.998,.034,0xffc270,'warm')
   for(let k=-1;k<=1;k++){
    const u=k*.922
    bloque(u,2.466,-1.02,.876,.682,.088,0x262627)
    paño(u,2.193,-.966,.786,.55,k?0xd0ae75:0x973828)
    for(let j=0;j<3;j++)paño(u-.189,2.356+j*.072,-.962,.213-j*.026,.023,0xe6dcbf)
    for(let j=0;j<4;j++)paño(u+.156,2.291+j*.074,-.954,.248-.012*j,.063,[0xc18a3f,0x593222,0x668034,0xc38e4b][j])
    paño(u,3.642,-.086,.699,.044,0xffdd9a,'warm')
   }
   // Celosía en la cara hacia la carrera, con zócalo continuo.
   for(let j=0;j<6;j++){
    const t=-123.706+j*1.213
    caja(466.522,1.124,t,.115,1.108,1.179,0x795438)
    caja(466.492,2.623,t,.033,1.898,1.165,0x4f4339)
    for(let k of [-1,0,1])caja(466.446,2.473,t+k*.335,.018,1.156,.062,0xbd9e6e)
    caja(466.395,3.512,t,.047,.054,1.189,0xffd98b,'warm')
    caja(466.373,2.455,t,.047,2.214,1.186,0x7a909b,'vitrina93')
   }
  }else chaflan(2.16,3.77,.244,0x30383d,'glass')
  chaflan(5.863,3.861,.446,0xabb0b5,'cement')
  chaflan(9.61,3.744,.316,0x53616a,'glass')
  yield
  for(let y of [4.026,7.777,11.433]){
   caja(476.833,y,-128.323,9.848,.477,1.959,0xd6d6d5)
   caja(467.143,y,-119.364,1.194,.477,9.247,0xd6d6d5)
   if(y>6)chaflan(y,.519,.65,0xe0e0dc)
  }
  caja(466.706,5.918,-124.688,.626,11.524,1.753,0x777b7c,'cement')
  caja(465.481,.429,-119.648,2.921,.269,8.995,0xb5b3a8,'cement')
  for(let i=-3;i<=3;i++){
   caja(x+i*c+q*.19,2.076,z+i*q-c*.19,.056,3.535,.158,0x34383c,'solid',a)
  }
  if(nivel===2)for(let i=-17;i<=17;i++){
   const t=i*.196
   const p=(s,y)=>[x+s*c+q*.231,y,z+s*q-c*.231]
   b.face('solid',[p(t-.011,4.135),p(t-.011,7.61),p(t+.011,7.61),p(t+.011,4.135)],0x88898a)
  }
  yield
  // Perfil continuo de las dos bóvedas. Se cortan en el eje común para
  // que el pie central sea una sola pieza y no haya juntas entre segmentos.
  const arcos=(x,y,z,a,r,h,w,f,exento)=>{
   const u=Math.cos(a),v=Math.sin(a),n=nivel===2?18:10,color=0xf7bb28
   for(const k of [-1,1]){
    const corte=i=>{
     const t=i*Math.PI/n,A=Math.cos(t),B=Math.sin(t),l=Math.hypot(h*A,r*B)
     const nx=h*A/l,ny=r*B/l,s=r*(A+k)
     const punto=(lado,d)=>{
      const p=k*Math.max(0,(s+w*lado*nx)*k)
      return [x+u*p+v*f*d,y+h*B+w*lado*ny,z+v*p-u*f*d]
     }
     return {a:punto(1,1),b:punto(-1,1),c:punto(1,-1),d:punto(-1,-1),
      normal:[u*nx,ny,v*nx],inversa:[-u*nx,-ny,-v*nx],union:(s+w*nx)*k<0}
    }
    let p=corte(0)
    for(let i=1;i<=n;i++){
     const t=corte(i)
     b.face('solid',[p.a,p.b,t.b,t.a],color)
     if(exento)b.face('solid',[p.c,t.c,t.d,p.d],0xe3a526)
     if(!p.union||!t.union)b.face('solid',[p.a,t.a,t.c,p.c],color,undefined,[p.normal,t.normal,t.normal,p.normal])
     b.face('solid',[p.b,p.d,t.d,t.b],0xdaa024,undefined,[p.inversa,p.inversa,t.inversa,t.inversa])
     if(!exento&&(i===1||i===n)){
      const e=i===1?p:t
      b.face('solid',i===1?[e.a,e.c,e.d,e.b]:[e.a,e.b,e.d,e.c],0xc2871a)
     }
     p=t
    }
   }
  }
  arcos(x+q*.337,4.826,z-c*.337,a,.637,2.045,.14,.128,false)
  arcos(470.838,.813,-131.808,Math.PI*.395,.721,2.356,.147,.161,true)
  caja(470.839,.574,-131.81,2.441,.519,3.133,0xb6b1a5,'cement')
  yield
  for(let i=0;i<3;i++)caja(472.715,.339+i*.107,-130.647,2.177,.125,3.029-i*.691,0xd2cdbf)
  for(let j=0;j<4;j++){
   // Las sombrillas se alinean sobre la carrera, frente a la terraza lateral.
   const m=-122.931+j*1.993
   caja(464.552,.749,m,.787,.852,1.981,0xc1beb3,'cement')
   caja(464.557,1.328,m,.754,.507,1.974,0x476340)
   b.face('ash',[[464.143,1.147,m-.998],[464.143,1.147,m+.998],[464.177,1.732,m+.998],[464.177,1.732,m-.998]],0x719158)
   b.rod('solid',0x343831,[465.64,.38,m],[465.64,2.893,m],.048,.043,6)
   b.rod('solid',0x565957,[465.64,2.743,m],[465.64,3.143,m],1.123,.053,8)
   caja(465.64,1.308,m,1.019,.082,1.144,0xab805b)
   caja(466.444,7.966,m,.389,.328,1.987,0x83905d)
   caja(466.413,8.576,m,.044,.819,1.968,0x626b72,'vitrina93')
   caja(466.357,8.989,m,.047,.055,1.986,0xc9cac6)
  }
 }
 yield
 // Tachas, pictogramas y flechas en la aproximación al cruce.
 for(let x of [424.6,431.37])for(let i=0;i<3;i++)for(let j=0;j<18;j++)piso('paint',0xe7e7dc,x+i*.287,-143.602+j*.336,.083,.087,.217)
 for(let z of [-142.258,-139.19]){
  piso('paint',0xdad9cf,435.624,z,2.611,.168,.213)
  b.face('paint',[[436.679,.211,z+.523],[437.721,.211,z],[436.679,.211,z-.523]],0xdad9cf)
 }
 for(let x of [446.44,450.13])piso('paint',0xe4ded3,x,-139.239,.246,9.575,.219)
 for(let z of [-142.21,-139.178,-136.166]){
  piso('paint',0xc6ad6d,448.295,z,2.147,1.177,.215)
  peaton(448.295,z,1.019)
 }
 for(let j=0;j<8;j++){
   const y=4.42+j*3.14
   // El acceso de Salvio ocupa dos alturas. El primer balcón termina en sus jambas.
   const tramos=j===0?[[413.58,9.1],[434.24,8.51],[444.34,11.22]]:[[416.62,15.2],[431.5,14.2],[444.34,11.22]]
   for(const [x,w] of tramos){
    const esquina=x===416.62
    const d=esquina?(j%3===0?1.87:2.09):(j%3===0?1.54:1.29)
    caja(x,y,-129.22-d/2,w,.206,d,0xe0dacf)
    const abierto=esquina&&j>=2&&j!==4
    const borde=abierto?(j%2?5.92:7.65):0
    lamina('clay',x+borde*.5,y+.033,-129.24-d,w-.15-borde,.86,0xc69478,1.72)
    if(abierto){
     const inicio=x-w*.5,medio=inicio+borde*.5
     // Frente blanco en L con retorno profundo, ventanal al fondo y sombra del dintel.
     caja(medio,y+.176,-129.61-d,borde,.405,.927,0xf4f1e7)
     caja(inicio+.018,y+.176,-129.37-d*.5,.316,.409,d+.926,0xe6e1d5)
     caja(medio,y+1.615,-129.586,borde-.22,2.414,.089,0x454e51)
     for(let m=1;m<5;m++)pie(inicio+m*borde/5,y+1.606,-129.67,.075,2.415,.114,0xb8b2aa)
     for(let m of [inicio+.34,inicio+borde-.32]){
      caja(m,y+1.531,-129.717,.152,2.893,.49,0xe1ddd5)
      pie(m,y+.785,-129.986-d,.047,.79,.053,0x656662)
     }
     caja(medio,y+1.214,-129.961-d,borde,.043,.054,0x464646)
     caja(inicio+.061,y+1.214,-129.773-d*.5,.054,.043,d+.43,0x4d5052)
     lamina('vitrina93',medio,y+.351,-129.952-d,borde,.82,0x71949d)
     caja(x-w*.5+borde*.5,y+2.941,-129.53-d,borde,.39,.82,0xf2ede1)
     caja(x-w*.5+borde,y+1.52,-129.43-d,.259,3.11,.65,0xeadfcc)
     if(nivel===2){
      caja(inicio+1.17,y+.692,-129.179-d,1.026,.554,.559,0x836044)
      lamina('ash',inicio+1.1,y+.826,-129.304-d,1.378,.847,0x90ac62,1.1)
     }
    }
    if(nivel===2&&j<3)for(let i=0;i<Math.floor(w);i++){
     const tx=x-w/2+.56+i
     lamina('ash',tx,y+.779,-129.166-d,1.25,.51+.285*Math.sin(tx*3+j),0x83a156,1)
    }
    caja(x+borde*.5,y+.96,-129.15-d,w-.23-borde,.071,.16,0x433738)
    // El antepecho ya cierra el fondo de cada listón. Se conservan las
    // tres caras visibles, con cantos más oscuros en las juntas.
    if(nivel===2)for(let i=borde;i<w-.28;i+=.28){
     const U=x-w/2+.18+i,Z=-129.2945-d
     const tira=(a,e,c,f,t)=>b.face('solid',[[a,y+.13,c],[a,y+.95,c],[e,y+.95,f],[e,y+.13,f]],t)
     tira(U-.0135,U+.0135,Z,Z,0xa5694f)
     tira(U-.0135,U-.0135,Z+.055,Z,0x74432e)
     tira(U+.0135,U+.0135,Z,Z+.055,0x87523e)
    }
    if(j%2===0)pie(x-w/2+.21,y+1.58,-129.55,.42,3.15,.78,0xb8826a,0,'clay')
   }
 }
}

// La planta y los ejes siguen las dos celdas de la cartografía local.
// Plazoleta occidental, piso de caucho y terraza oriental según la descripción
// del parque en el estudio de Amelica 3951695002. Mobiliario interpretado.
const jardines93=[
 ...[[400,-222.16,8.4],[423.4,-222.1,7.2],[445,-221.86,6.9],[473.2,-221.7,6.2],[492.9,-221.46,7.6],[517,-221.37,5.2]].map(([x,z,l])=>[x,z,l,false,.282]),
 [531.47,-192,10,true,.162],[531.47,-175,10,true,.162],
 [349.37,-169.9,2.46,true],[349.37,-163.3,2.46,true],[480.21,-236.46,2.54],[489.09,-236.46,2.54],
 ...[[-159.8,3.35],[-173.88,4.64],[-189.85,4.16],[-202.2,3.41],[-219,3.2]].map(([z,l])=>[551.93,z,l,true])
]
const mesas93=[-186.1,-181.3],bancas93=[[402,-187.9],[402.2,-183.5],[398.5,-179.5],[408.3,-176.4]]
export function obstaculosParque(rectangulo){
 for(const [x,z,l,v] of jardines93)rectangulo(x,z,v?.83:l,v?l:.83)
 for(const z of mesas93)rectangulo(508.85,z,2.34,1.56)
 for(const [x,z] of bancas93)rectangulo(x,z,.544,2.36)
 // Locales y vitrinas del costado sur, y la escalera que se ve tras el muro cortina: su frente queda varios
 // metros delante del edificio del catastro.
 for(const [x,z,w,d] of [[406.2,-129.8,5.8,1.1],[414.35,-129.8,10.48,1.1],[424.09,-129.9,10.64,1.1],[436.35,-129.8,12.44,1.1],[446.62,-129.4,7.39,1.3],[492,-129.4,17.96,1.3],[526.85,-129.3,15.5,.8]])rectangulo(x,z,w,d,0,0,false)
 for(const x of [523.35,528.65])rectangulo(x,-193,.155,2.89)
 for(const x of [524.85,527.15])rectangulo(x,-193,.76,.398)
 rectangulo(525.8,-174,4.54,4.42)
}
function* recorridos93(b,d,piso,caja,pie){
 const adoquin='adoquin93',piedra=0xc9c3b7,franja=0x857e70
 // Dejar libres bordillos, vados y guía táctil. Las bandas se abren desde el
 // respaldo del andén hasta el anillo, con transición a la cota de los senderos.
 const banda=(x,z,X,Z,w,Y,H,c)=>{
  const l=Math.hypot(X-x,Z-z),a=w*(z-Z)/l,e=w*(X-x)/l
  b.face(adoquin,[[x+a,H,z+e],[X+a,H,Z+e],[X,Y,Z],[x,Y,z]],c,[0,0,l/2,0,l/2,w/2,0,w/2])
 }
 banda(391,-223.76,538.4,-222.68,5.74,.31,.169,piedra)
 banda(368.34,-225.3,391,-223.76,5.74,.31,.169,piedra)
 yield
 banda(365.02,-149.5,368.23,-219.7,6.15,.309,.164,piedra)
 banda(539.95,-218.16,539.46,-149.64,3.21,.311,.164,piedra)
 banda(549.29,-148.1,549.79,-222.85,6.15,.306,.315,0xc5b8a3)
 yield
 // Las dos plazoletas flanquean el prado central. En la oriental la
 // ortoimagen muestra un jardín central y una banda de piso azul en torno.
 piso(adoquin,0xc7a78b,402.6,-183.3,15.8,19,.214,2.1)
 for(const z of [-189.3,-181.4])piso(adoquin,0xa68a72,402.6,z,15.8,.36,.229)
 piso(adoquin,0xd5bd97,502,-183.2,21.4,18.44,.207,2.1)
 const radio=(i,r,h)=>[501.5+Math.cos(i*Math.PI/4)*r,h,-183.4+Math.sin(i*Math.PI/4)*r]
 for(let i=0;i<8;i++){
  b.face('old',[radio(i,3.22,.223),radio(i+1,3.22,.223),radio(i+1,6.22,.223),radio(i,6.22,.223)],i%2?0x63889a:0x567b8c)
  b.face('old',[radio(i,0,.223),radio(i+1,3.22,.223),radio(i,3.22,.223)],0x53613b)
 }
 yield
 // El anillo y sus cuatro entradas mantienen la huella de los caminos
 // cartográficos. Pasar por la plazoleta y el caucho al llegar a cada extremo.
 for(const [t,p] of d?.[2]||[]){
  if(t!==6)continue
  for(let k=1;k<p.length;k++){
   const [x,z]=p[k-1]
   let [X,Z]=p[k]
   if(Math.min(x,X)<384||Math.max(x,X)>538.4||Math.min(z,Z)<-219.7||Math.max(z,Z)>-145.4)continue
   if(Math.min(z,Z)>-149||Math.min(x,X)>535)continue
   // El corte de la tesela occidental cae en medio de las diagonales.
   if(X===384&&Z===-208.9){X=369.7;Z=-223.1}
   if(X===384&&Z===-160.9){X=371.6;Z=-147.4}
   const l=Math.hypot(X-x,Z-z),u=(X-x)/l,v=(Z-z)/l,y=(Math.abs(v)>.9?.249:Math.abs(v)<.1?.235:.211)
   banda(x+v*.92,z-u*.92,X+v*.92,Z-u*.92,1.84,y,y,0xc4b196)
   for(const a of [-1.11,.92])banda(x-v*a,z+u*a,X-v*a,Z+u*a,.19,a<0?.146:y,a<0?y:.146,franja)
   yield
  }
 }
 const puntos=[[-219,.224],[-214,.256],[-154,.256],[-149.6,.303]]
 for(let i=1;i<puntos.length;i++){
  const [z,y]=puntos[i-1],[Z,Y]=puntos[i],e=t=>457.82-(t+219)*.0055
  const p=(u,v)=>[e(z)-u,v,z],q=(u,v)=>[e(Z)-u,v,Z]
  b.face(adoquin,[p(2.35,y),q(2.35,Y),q(0,Y),p(0,y)],0xd1c2a6,[0,0,(Z-z)/2,0,(Z-z)/2,1,0,1])
  b.face(adoquin,[p(0,y),q(0,Y),q(-.18,.141),p(-.18,.141)],franja)
  b.face(adoquin,[p(2.53,.141),q(2.53,.141),q(2.35,Y),p(2.35,y)],franja)
 }
 yield
 // Alcorques en la prolongación de los andenes. Las raíces y el mobiliario
 // usan el mismo inventario que el índice de colisión.
 const alcorque=(x,z,h,r)=>{
  pie(x,h-.103,z,r+.25,.206,r+.25,0x968d81)
  piso('paving',0xa69f91,x,z,r+.25,r+.25,h)
  piso('old',0x554535,x,z,r,r,h+.018,1.2)
  for(let k=0;k<4;k++){
   const a=k*2.4+x,u=Math.cos(a),v=Math.sin(a)
   const p=(s,t,y)=>[x+s*u-t*v,h+y,z+s*v+t*u]
   const A=p(0,0,.305),B=p(.47,0,.024)
   for(const t of [-1,1]){
    const C=p(.14,.084*t,.015)
    b.face('trunk',t>0?[A,C,B]:[A,B,C],0x827968)
   }
  }
  hojarasca(b,x,z,h+.025,r*.485,6)
 }
 for(const [x,z] of [[493.8,-187.6],[504.7,-176.8],[506.1,-190.8],[371.9,-198.2],[371.9,-156.7]])alcorque(x,z,.255,1.56)
 yield
 let n=0
 for(const [x,z] of d?.[3]||[]){
  if(x>=387&&x<539&&z>=-225.5&&z< -217.15||x>=536&&x<=541.2&&z>=-217.15&&z< -152||
     x>=548&&x<550&&z< -149&&z> -220||x===400.3&&z===-235.1||x===495.7&&z===-234.2){
   alcorque(x,z,x<536&&z> -220?.274:.331,1.16)
   if(++n%4===0)yield
  }
 }
 yield
 // Esquinas de la zona de juegos (OSM leisure=playground). Se conserva el
 // brazo que toca el camino en T y la dirección oblicua del costado oriental.
 const filas=[[-198.2,521.1],[-189,521],[-178.4,521],[-168.8,520.9]]
 for(let k=0;k<3;k++){
  const [z,x]=filas[k],[Z,X]=filas[k+1],borde=t=>530.9-(t+198.2)*.3/29.4
  b.face('old',[[X,.214,Z],[borde(Z),.214,Z],[borde(z),.214,z],[x,.214,z]],
   [0x679eb9,0x84b0c7,0x507fa5][k],[0,0,4,0,4,4,0,4])
 }
 piso('old',0x598cad,516.3,-183.7,9.4,10.6,.214,2.5)
 piso('old',0xc8ae8d,526.32,-183.64,6.25,7.84,.226)
 alcorque(525.1,-183.4,.248,1.85)
 alcorque(513.35,-186,.248,1.42)
 // Pórtico con dos columpios y un trepador tensado.
 const tubo=(a,c,r=.048,t=0x415358)=>b.rod('solid',t,a,c,r,r,5)
 for(const x of [523.35,528.65])for(const k of [-1,1])tubo([x,.19,-193+k*1.43],[x,3.04,-193],.075)
 tubo([523.16,3.04,-193],[528.84,3.04,-193],.089,0xe4a233)
 for(const x of [524.85,527.15]){
  for(const a of [-1,1])tubo([x+a*.468,3.03,-193],[x+a*.313,.728,-193],.017,0x8e948a)
  caja(x,.707,-193,.76,.082,.398,0xb34427)
 }
 yield
 tubo([525.8,.203,-174],[525.8,3.42,-174],.092,0xb05432)
 const red=(k,h)=>[525.8+h*Math.sin(k*Math.PI/3),3.33-h*1.183,-174+h*Math.cos(k*Math.PI/3)]
 for(let k=0;k<6;k++){
  tubo(red(k,0),red(k,2.65),.033,0x384d58)
  for(const h of [.97,1.64,2.19])tubo(red(k,h),red(k+1,h),.029,0xe3a340)
 }
 yield
 // Terraza de listones junto al césped central, con la circulación al oriente.
 pie(508.9,.181,-183.7,5.207,.13,9.66,0x734830)
 for(let j=0;j<21;j++)piso('old',j%3===0?0xa5764f:0xaf805c,506.42+j*.248,-183.7,.247,9.66,.246,1.8)
 for(const z of mesas93){
  pie(508.85,.632,z,.122,.79,.122,0x363836)
  caja(508.85,1.016,z,1.02,.067,1.56,0xd8cfb6)
  for(const k of [-1,1])for(const s of [-1,1]){
   const x=508.85+k*.919,Z=z+s*.467
   caja(x,.682,Z,.489,.093,.546,0x955736)
   caja(x+k*.217,.934,Z,.062,.438,.546,0x7f4e35)
   for(const dir of [-1,1])pie(x,.437,Z+dir*.19,.408,.402,.045,0x41413c)
  }
  yield
 }
 yield* frentes93(b,caja,pie,piso)
}

// Jardines de lluvia al costado de la 93B y franjas cortas frente a las
// vitrinas. Los vacíos dan acceso a los locales y a los cruces del anillo.
function* frentes93(b,caja,pie,piso){
 const macizo=(x,z,l,vertical=false,h=.335)=>{
  const w=vertical?.83:l,d=vertical?l:.83
  caja(x,h+.12,z,w,.28,d,0xa49b87,'old')
  piso('old',0x524438,x,z,w-.12,d-.12,h+.27)
  const n=Math.ceil(l/.49)
  for(let i=0;i<n;i++){
   const a=(i+.5)*l/n-l*.5,u=x+(vertical?0:a),v=z+(vertical?a:0)
   const giro=i*2.39+x,H=.58+.15*Math.cos(giro*5)
   for(let j=0;j<2;j++){
    const t=giro+j*Math.PI*.5,U=.52*Math.cos(t),V=.52*Math.sin(t)
    const p=(s,r)=>[u+s*U,h+.22+r*H,v+s*V]
    b.face('ash',[p(-1,0),p(1,0),p(1,1),p(-1,1)],i%3?0x688448:0x8f9e5d)
   }
   if(i%3)continue
   const c=i%2?0xd58c3d:0xbb7893,y=h+.089+H
   b.face('solid',[[u-.089,y,v],[u,y+.051,v+.082],[u+.08,y,v],[u,y+.039,v-.088]],c)
  }
 }
 for(const jardin of jardines93){
  macizo(...jardin)
  yield
 }
 // El centro queda libre entre las cuatro bancas de la plazoleta.
 for(const [x,z] of bancas93){
  caja(x,.433,z,.544,.444,2.36,0xbfb5a0,'old')
  for(const a of [-1,0,1])caja(x+a*.19,.686,z,.178,.062,2.44,0x855132)
 }
 yield
 // Dos aleros independientes del costado occidental y acceso central al norte.
 piso('adoquin93',0xbbb6aa,350.37,-159.63,5.77,25.54,.309)
 piso('adoquin93',0xbeb5a2,484.72,-236.88,13.57,3.14,.308)
 for(const z of [-158.7,-150.3]){
  caja(348.41,3.598,z,1.44,.139,5.2,0x374042)
  for(let i=-2;i<=2;i++)caja(348.42,3.464,z+.868*i,1.411,.141,.082,0x726958)
 }
 caja(484.7,3.64,-237.035,11.87,.239,1.74,0xb6a991)
 for(const x of [479.18,490.24])pie(x,2.10,-236.69,.148,2.96,.148,0x3b4645)
 yield
 // Carrera 11A. Las cuatro fachadas conservan sus ventanas, puertas y vidrios
 // del predio. Las marquesinas y quiebrasoles varían según el ancho del frente.
 for(const [x,z,l,col,s] of [[554.75,-164.15,30.65,0x9d6749,3.65],[555.85,-189.2,18.68,0x393c39,3.54],
   [554.95,-208.2,18.67,0xb7ae9c,3.54],[555,-225.7,15.6,0x746559,3.54]]){
  const madera=s===3.65,metal=x>555
  caja(x-.65,s+.09,z,1.65,.23,l,col)
  caja(x-1.36,s-.048,z,.155,.063,l,0x443e36)
  const n=madera?9:metal?5:x===555?6:4
  for(let k=0;k<=n;k++){
   const p=z+l*(k/n-.5)
   pie(x-.257,1.99*s+.19,p,.749,2*s,.171,col)
   if(metal||madera)pie(x-.254,1.99*s+.19,p-.245,.744,2*s,.074,col)
  }
  if(!metal)caja(x-.33,3*s+.13,z,.944,.239,l,col)
  if(madera||metal)for(let a=0;a<4;a++)caja(x-.777,2*s+.11+.19*a,z,.735,.062,l,metal?0x666355:0xc29569)
  yield
 }
}
