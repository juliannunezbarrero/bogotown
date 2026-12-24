// Avenida 15. La modulación sigue la longitud de los linderos catastrales.
// Las pantallas de color, la piedra de Centro 93 y el pabellón de la 93
// se modelan en metros, sin fotografías de las fachadas.
import {T,mats,addMat} from './render.js'
import {reflejar} from './metal.js'

const acero=0x888b8b, negro=0x222a32
// Los elementos que sobresalen del predio se registran junto con el andén.
const salientes=[]
// Un único atlas vectorial para las dos aceras de la 15. Todos los carteles entran al mismo lote.
const anuncios={}
function letreros15(){
 if(mats.letrero15)return
 const c=document.createElement('canvas');c.width=1024;c.height=768
 const g=c.getContext('2d'),blanco='#fffaf0',oro='#d8b758',azul='#163562'
 const placa=(k,x,y,w,h,f)=>{
  anuncios[k]=[(x+1)/1024,1-(y+h-1)/768,(x+w-1)/1024,1-(y+1)/768]
  g.restore();g.save();g.translate(x,y);g.beginPath();g.rect(0,0,w,h);g.clip()
  g.fillStyle=f;g.fillRect(0,0,w,h);g.textAlign='center';g.textBaseline='middle'
 }
 const t=(texto,x,y,size,max,color=blanco,font='bold',fam='Arial')=>{
  g.fillStyle=color;g.font=font+' '+size+'px '+fam;g.fillText(texto,x,y,max)
 }
 const disco=(x,y,r,f)=>{g.fillStyle=f;g.beginPath();g.arc(x,y,r,0,7);g.fill()}
 const rect=(x,y,w,h,f)=>{g.fillStyle=f;g.fillRect(x,y,w,h)}
 g.save()
 placa('centro',0,0,512,144,'#155e55')
 for(let i=0;i<512;i+=5)rect(i,0,1,144,'#165a54')
 g.shadowColor='#0c292a';g.shadowOffsetX=3;g.shadowOffsetY=4
 t('Centro93',291,75,61,283,blanco,'italic bold')
 disco(82,74,41,blanco);g.shadowColor='transparent'
 g.strokeStyle='#155e55';g.lineWidth=6;g.lineCap='round'
 g.beginPath();g.moveTo(82,118);g.lineTo(82,74)
 g.moveTo(73,84);g.bezierCurveTo(36,84,50,48,73,63)
 g.bezierCurveTo(72,39,110,42,96,66);g.bezierCurveTo(119,62,117,87,92,84);g.stroke()
 placa('gringa',512,0,512,144,'#7b5042')
 for(let i=0;i<512;i+=4)rect(i,0,1,144,'#55362c')
 g.shadowColor='#2d1c13';g.shadowOffsetX=4;g.shadowOffsetY=4
 t('Gringa',205,74,91,277,oro,'italic','Georgia');t('93',399,76,81,103,blanco,'italic bold','Georgia')
 t('Vallenato & Cantina House',257,125,21,344,blanco,'bold','Georgia')
 t('❧   ♛   ❧',249,23,32,196,oro)
 placa('pan',0,144,352,64,'#161718')
 disco(31,32,23,'#cc8837');disco(31,32,13,'#f0d782')
 t('LA FÁBRICA DEL',202,16,21,258,'#f15c3e');t('PAN DE BONO',203,45,34,267)
 placa('cigar',352,144,352,64,'#98ac45')
 t('CIGARRERÍA',176,17,27,218,'#8e381e','italic bold')
 t('LICORES Y CERVEZAS',176,36,14,210,'#173f25');t('CAFETERÍA',176,52,17,207,'#8b271e')
 for(let j of [0,306])for(let i=0;i<4;i++)rect(j+4+i*10,19+i%3*7,7,41,i%2?'#675032':'#1e472c')
 placa('emp',704,144,320,64,'#eab23a');rect(6,5,88,54,'#f2e4ce')
 disco(48,28,18,'#d88623');t('empanadas',204,18,26,207,'#7f2724','italic bold')
 t('de pipián',204,45,29,191,'#6f1e1c','italic bold')
 placa('boom',0,208,320,220,'#191920')
 t('BOOM',160,105,83,290);t('S T A N D - U P   B A R',160,165,18,268)
 disco(188,105,33,'#deded5');disco(188,105,26,'#aeb0ad')
 for(let i=0;i<6;i++)rect(168,90+i*6,41,2,blanco)
 t('☁',186,47,42,65)
 placa('fest',320,208,192,220,'#ee927a')
 for(let j=0;j<14;j++)rect(j*15,182-j%5*6,12,58,'#8a5382')
 disco(96,77,60,'#6744a4');t('free',98,47,37,124,'#ffde4a')
 t('COMEDY',98,80,30,167);t('FEST 2025',98,105,19,131,'#ffd65b')
 rect(22,148,148,22,'#64358e');t('30 DE ABRIL',96,160,17,138,'#ffe788')
 placa('ico',512,208,160,220,'#eeefed')
 g.strokeStyle=azul;g.lineWidth=4;g.strokeRect(50,21,56,55)
 rect(61,39,67,29,'#eeefed');t('i Co',89,51,28,77,azul)
 t('m e d i o s',80,89,11,75,azul);rect(9,105,142,34,azul)
 t('Creamos momentos',80,115,12,132);t('que conectan',80,129,11,129)
 rect(8,175,144,36,'#60a2d0');g.beginPath();g.arc(80,175,31,0,Math.PI);g.stroke()
 placa('wu',672,208,352,64,'#ffd226')
 for(let i=0;i<3;i++)rect(18+8*i,11,5,43,'#161711')
 t('Western Union',194,33,36,288,'#141616')
 placa('banco',672,272,352,64,'#17161a')
 for(let j=0;j<3;j++){
  g.save();g.translate(39+j*4,18+j*13);g.rotate(-.181);rect(-21,0,41-j*4,7,blanco);g.restore()
 }
 t('Bancolombia',204,36,41,256,blanco,'normal')
 placa('gmo',672,336,352,64,'#211e21');t('GMO',175,34,46,156,blanco,'normal')
 placa('entradaA',672,400,352,28,'#47605c');t('E N T R A D A   A',176,15,21,242)
 placa('vinilo',0,428,512,96,'#97a59f')
 g.lineWidth=13;g.lineCap='round'
 for(let i=0;i<11;i++){
  const x=8+i*46,h=46+20*Math.sin(i*1.31)
  g.strokeStyle=['#f59442','#82b2df','#92bf65','#fade61','#d0a6bf','#916fa8'][i%6]
  g.beginPath();g.moveTo(x,h);g.lineTo(x+53,h+15*Math.cos(i));g.stroke()
 }
 placa('valla',512,428,512,96,'#4d9fd6')
 for(let j=0;j<8;j++){g.strokeStyle='#5ab1df';g.lineWidth=2;g.beginPath();g.arc(62,100,j*15,0,7);g.stroke()}
 t('2025',151,46,67,160,blanco,'italic','Georgia');t('cada día',315,44,35,150,blanco,'italic','Georgia')
 disco(447,45,25,blanco);disco(437,40,12,'#4d9fd6')
 placa('g',0,524,512,128,'#282421')
 for(let i=0;i<7;i++){
  const tono=['#b75324','#cc7536','#e49a38','#995321','#25518a','#285c91','#a73423'][i]
  rect(0,2+i*18,368,15,tono)
  for(let j=0;j<41;j++){
   const x=1+j*9,y=2+i*18
   rect(x+7,y,2,15,'rgba(34,29,31,.59)')
   rect(x+2,y,3,3,'#ec833e');rect(x+1,y+3,5,2,tono)
   rect(x+1,y+5,1,9,'rgba(252,236,208,.45)')
   rect(x,y+7,7,4,'rgba(33,33,39,.48)');rect(x+2,y+8,3,2,'#bcab89')
  }
 }
 g.shadowColor='#e37516';g.shadowBlur=7;t('G',187,66,93,101,'#ffe6ac','italic bold')
 t('ϟ',197,61,80,58,'#ff922e','italic bold');t('G',415,99,32,41)
 for(let j=0;j<8;j++)rect(391+j*16,12,2,31+(j%3)*9,'#d7a966')
 placa('city',512,524,256,58,'#2869a1');rect(12,9,39,39,'#e7edf0');t('P',31,29,34,32,'#25629e')
 t('CITY PARKING',149,29,24,168,blanco,'italic bold')
 for(let i=0;i<3;i++)rect(210+i*11,44,7,9,oro)
 placa('giro',768,524,256,58,'#a53732')
 t('Giros y Finanzas',128,29,25,241,blanco,'italic bold')
 // Expositores y placas de local en el mismo atlas de la avenida.
 placa('lentes',512,582,352,70,'#e2dacc')
 anuncios.lentes3=[601/1024,anuncios.lentes[1],anuncios.lentes[2],anuncios.lentes[3]]
 for(let i=0;i<4;i++){
  const x=44+i*88
  g.strokeStyle=['#302b28','#794231','#474343','#201c20'][i]
  g.lineWidth=3
  for(const k of [-1,1]){
   g.fillStyle=i%2?'#f8efd6':i?'#303039':'#674632'
   g.beginPath();g.ellipse(x+19*k,34,16,i===1?16:12,.09*k,0,Math.PI*2);g.fill();g.stroke()
   rect(x+35*k-3,26,6,4,g.strokeStyle)
  }
  rect(x-4,29,8,3,g.strokeStyle);rect(x-19,56,38,2,'#b8aa96')
 }
 for(const [j,num] of ['103','117'].entries()){
  placa(num,864,582+j*35,72,35,'#343032');t(num,36,18,24,54)
 }
 placa('atm',936,582,88,70,'#342f32')
 rect(6,6,76,58,'#96b6bb');rect(6,6,76,12,'#43636d')
 for(let j=0;j<4;j++)rect(15,25+j*9,j===3?18:40,4,'#d7e3dd')
 rect(53,52,20,7,'#f7cc59')
 placa('dhl',0,652,320,116,'#ffcc17');t('DHL',158,59,89,208,'#ce1924','italic 900')
 for(let j=0;j<3;j++)for(let x of [0,243])rect(x,59+9*j,76,5,'#ce1924')
 placa('marquesina',320,652,320,116,'#dfded8')
 for(let j=0;j<6;j++)rect(0,14+18*j,320,1,'#484543')
 t('HOY',160,32,28,87,'#252423');t('SET   CORTO',160,76,26,196,'#252423')
 for(const y of [6,109])for(let x=8;x<320;x+=12){
  disco(x,y,3.4,'#b58b57');disco(x,y,2.3,'#fff1c5')
 }
 placa('oferta',640,652,140,116,'#a83130');t('50%',70,49,46,127);t('GMO',70,94,21,78)
 placa('corral',780,652,244,116,'#292420');disco(120,60,52,'#b23e22');disco(120,60,47,'#d39645')
 t('El Corral',121,61,38,220,'#ffe5bb','italic bold','Georgia')
 g.restore()
 const textura=new T.CanvasTexture(c);textura.colorSpace=T.SRGBColorSpace;textura.anisotropy=4
 mats.letrero15=new T.MeshPhongMaterial({map:textura,emissiveMap:textura,emissive:0x555555,side:T.DoubleSide})
}
function imprimir15(b,k,p){
 const [a,d,u,v]=anuncios[k]
 b.face('letrero15',p,0xffffff,[a,d,u,d,u,v,a,v])
}
function materiales(){
 if(mats.vidrio15)return
 letreros15()
 const reflejo={envMap:mats.env,combine:T.MixOperation,specular:0x414348,shininess:72}
 addMat('vidrio15',null,{...reflejo,reflectivity:.52,transparent:true,depthWrite:false,opacity:.33},`
  float coseno=abs(dot(normal,normalize(vViewPosition)));
  diffuseColor.a+=.38*pow(1.-coseno,2.);
  outgoingLight*=vec3(.76,.91,.95);
 `)
 addMat('ventana15',null,{...reflejo,reflectivity:.22},`
  float borde=1.-smoothstep(.0,.18,fract(vW.y/3.25));
  outgoingLight*=vec3(.78,.94,1.02)*(1.-.26*borde);
 `)
 addMat('ahumado93',null,{...reflejo,reflectivity:.27,transparent:true,opacity:.53,depthWrite:false},`
  vec3 vista=normalize(vW-cameraPosition);
  float rasante=1.-abs(dot(normal,normalize(vViewPosition)));
  float altura=.25*vW.y+.24*vista.y;
  float franja=smoothstep(.39,.49,altura)*(1.-smoothstep(.55,.66,altura));
  float brillo=.5+.5*cos((vW.x+vista.x*4.)*.72);
  outgoingLight=outgoingLight*.56+vec3(.015,.024,.034)*(.49+altura+franja*.47+.16*brillo+rasante*1.44);
 `)
 for(const vidrio of [mats.vidrio15,mats.ventana15,mats.ahumado93])reflejar(vidrio,mats.sonda)
 addMat('perforado15',null,{specular:0x25272b},`
  vec2 uvMalla=vec2(vW.x+vW.z,vW.y)/.084;
  vec2 huella=fwidth(uvMalla);
  float detalle=1.-smoothstep(.18,.5,max(huella.x,huella.y));
  float radio=length(fract(uvMalla)-.5);
  float calado=1.-smoothstep(.17,.32,radio);
  float cerca=1.-smoothstep(12.,31.,distance(vW,cameraPosition));
  // Al reducirse la abertura, conservar el promedio del perfil circular.
  if(calado*cerca>.88&&radio*radio<.042*detalle)discard;
  calado=mix(.1921,calado,detalle);
  outgoingLight*=.996-.84*calado*cerca+.028*sin(vW.y*3.1+vW.z*.76);
 `)
}
function piedra(){
 if(mats.travertino)return
 // Despiece de losas de travertino con vetas verticales. Reutiliza el mapa de concreto.
 addMat('travertino','concrete_wall_004',{specular:0x181513},`
  vec2 tramo=vec2(vW.x+vW.z,vW.y);
  vec2 uvPieza=tramo/vec2(.63,1.43);
  vec2 baldosa=floor(uvPieza);
  float veta=fract(sin(dot(baldosa,vec2(13.37,51.43)))*3274.1);
  // Filtrar cada frecuencia antes de añadir el desfase aleatorio por losa.
  float t=tramo.x+.018*sin(3.*tramo.y+7.*tramo.x);
  vec3 ancho=vec3(61.*fwidth(t),fwidth(t*20.+tramo.y),121.*fwidth(t));
  vec3 amplitud=vec3(.048,.05,.024)*(1.-smoothstep(1.25,3.14159,ancho));
  t+=veta;
  vec2 huella=fwidth(uvPieza);
  float detalle=1.-smoothstep(.20,.5,max(huella.x,huella.y));
  float textura=.975+.075*mix(.5,veta,detalle)+dot(amplitud,sin(vec3(t*61.,t*20.+tramo.y,t*121.)));
  vec2 f=abs(fract(uvPieza)-.5);
  vec2 aa=max(vec2(.008),.5*huella),radio=max(vec2(.009),aa);
  vec2 borde=smoothstep(.5-radio-aa,.5-radio+aa,f)*(.009/radio);
  outgoingLight*=textura*(1.-.105*mix(.0357,max(borde.x,borde.y),detalle));
 `)
}

export function avenida({id,lo,hi,L,ang,midX,midZ,Y,P,box,face,b,sign}){
 if(![13015,17001,13023,13020,13021,13022,16006,13024,13009,16004,16003].includes(id)||L<2)return false
 const largo=Math.abs(Math.sin(ang))>.9,c=L*.5
 materiales()
 const rotulo=(k,s,y,o,w,h)=>{
  const l=s+w*.5,r=s-w*.5,a=y-h*.5,d=y+h*.5
  imprimir15(b,k,[P(l,a,o),P(r,a,o),P(r,d,o),P(l,d,o)])
 }
 const hueco=(s,y,w,h,o=.14)=>face('steel',0x242f38,s-w/2,y,w,h,o)
 const placa=(nombre,s,y,o,w,h,bg,fg='#faf5e8',tam=.59)=>{
  box(negro,s,y,o-.059,w+.038,h+.04,.094)
  sign(nombre,bg,fg,...P(s,y,o),w,h,ang+Math.PI,'bold',tam)
 }
 const linea=(y,h,o,d,color)=>box(color,c,y,o,L,h,d)
 const limite=(s,o,w,r=.386)=>{
  const n=Math.ceil(w/(r*1.86))
  for(let j=0;j<n;j++){
   const [x,,z]=P(s+w*((j+.5)/n-.5),0,o-r)
   salientes.push([x,z,r])
  }
 }
 const cristal=(a,w,y,h,n,o=.14)=>{
  for(let i=0;i<n;i++){
   const paso=w/n,s=a+i*paso
   face('ventana15',i%3?0x34404b:0x414954,s,y,paso,h,o)
   box(negro,s,y+h/2,o+.038,.05,h,.064)
  }
  box(negro,a+w,y+h/2,o+.038,.05,h,.064)
 }
 // Entre el vidrio exterior y el fondo hay espacio para las vitrinas y las puertas.
 const vitrina=(s,w,alto,modo,o=.65)=>{
  const a=s-w*.5, puerta=modo===0, fondo=puerta?0x222829:modo===1?0x4d4338:0x373f42
  face('solid',[fondo,0x131b21,0x1e2224,fondo],a,.32,w,alto-.32,.07)
  box(0x454543,s,.39,o*.5,w,.12,o)
  box(0x2f3032,s,alto-.049,o*.5,w,.098,o)
  for(let k of [-1,1])box(0x4b4b47,s+k*(w/2-.048),(alto+.32)/2,o*.5,.086,alto-.32,o)
  if(puerta){
   const ancho=Math.min(1.94,w*.72)
   for(let k of [-1,1]){
    box(negro,s+k*ancho*.5,(alto+.41)/2,o,.063,alto-.41,.081)
    box(acero,s+k*.086,1.48,o+.083,.036,.74,.062,'steel')
    face('solid',0x80776a,s+(k<0?-1:0)*ancho*.47,alto-.47,ancho*.47,.18,.13)
   }
   box(0x778487,s,1.42,o+.014,w,.046,.022)
  }else{
   const centro=s+w*(modo===1?.099:-.088), ancho=w*.54
   box(modo===1?0x714e39:0x7a7e78,centro,.74,.27,ancho,.58,.34)
   box(0xacaa99,centro,1.04,.29,ancho+.086,.042,.38)
   for(let k=0;k<3;k++){
    const y=1.13+k*.39
    box(0x656257,centro,y,.207,ancho,.032,.208)
    for(let j=0;j<7;j++){
     const n=(j*19+k*3+modo)%11,m=centro+(j-3)*ancho*.128
     if(n===3||n===8)continue
     const h=.12+(n%4)*.046
     face('solid',[0x9c7d5a,0x747c77,0xc5bca6,0x914e3e,0x6a8491][n%5],m-.077,y+.015,.102+.032*(n%3),h,.277)
    }
   }
   const lateral=s+w*(modo===1?-.336:.332)
   face('solid',modo===1?0x806554:0x768887,lateral-.34,.85,.68,1.39,.173)
   face('solid',0xd6ccaa,lateral-.31,1.91,.62,.22,.182)
  }
  const n=puerta?2:Math.max(2,Math.round(w/1.54))
  face('vidrio15',0x283c48,a,.43,w,alto-.43,o)
  for(let i=1;i<n;i++)box(negro,a+i*w/n,(alto+.42)/2,o+.012,.047,alto-.42,.058)
  for(let k of [-1,1])box(0xffdc97,s+w*k*.236,alto-.118,o*.52,w*.148,.023,.105,'warm')
 }
 // Testeros que se ven detrás del cerramiento al subir por la avenida.
 if(id===16006&&!largo&&midZ> -210){
  // La medianera que se ve desde la 93A es ciega. Sólo asoman equipos en la cubierta.
  const y=Y(hi)
  face('cement',0xbfc3c5,0,Y(lo),L,y-Y(lo),.083,6.48)
  // Los paneles quedan a ras de la medianera. Las juntas oscuras se leen sin bandas brillantes.
  for(let i=1;i<5;i++)face('solid',0x908f8d,L*i*.2,Y(lo),.031,y-Y(lo),.096)
  for(let f=2;f<hi;f+=2)face('solid',0xa2a2a0,0,Y(f),L,.042,.097)
  linea(y+.133,.299,-.129,.453,0xb7b7b5)
  linea(y+.298,.072,-.129,.554,0x777a79)
  const salida=L*.36
  box(0xb4b7b4,salida,y+1.265,-2.157,3.38,2.53,3.69,'cement')
  box(0x858989,salida,y+2.56,-2.157,3.57,.111,3.91)
  box(0x6b716d,salida,y+1.565,-.292,1.443,.794,.104)
  for(let i=0;i<5;i++)box(0xa0a3a1,salida,y+1.24+.163*i,-.226,1.416,.053,.082)
  for(let s of [salida+1.039,salida+1.313]){
   box(0x818583,s,y+1.661,-.157,.083,3.329,.084)
   box(0x818583,s,y+3.339,-.414,.083,.083,.596)
  }
  for(let s of [1.81,2.076])box(0x8e9394,s,(y+6.1)*.5,.161,.078,y-5.62,.098)
  return true
 }
 if((id===13024&&lo>0&&midX>16&&midZ> -206)||(id===13009&&midX>36)){
  const cima=Y(hi)
  const arranque=Y(lo)
  face('cement',0xe7e2d9,0,arranque,L,cima-arranque,.072,4.25)
  for(let f=Math.max(lo,1);f<hi;f++){
   const y=Y(f),h=Y(f+1)-y,alto=h*.52,borde=Math.min(1.6,L*.12)
   hueco(c,y+h*.34,L-2*borde,alto,.096)
   const n=Math.max(1,Math.round((L-2*borde)/1.86))
   for(let i=1;i<n;i++)box(0x505556,borde+i*(L-2*borde)/n,y+.6*h,.129,.082,alto,.097)
   for(const altura of [y+h*.34,y+h*.86])linea(altura,.067,.132,.22,0xb8b5af)
  }
  if(id===13024){
   // Torre del fondo con franjas oscuras continuas y esquinas claras.
   for(let f=lo;f<hi;f++){
    const y=Y(f)
    face('ventana15',0x314856,.254,y+.526,L-.508,1.846,.197)
    for(let i=1.54;i<L-.33;i+=1.54)box(0x7e8584,i,y+1.45,.244,.078,1.89,.099)
    linea(y+2.694,.63,.214,.392,0xe5e5dc)
    linea(y+.182,.36,.159,.342,0xf0f0eb)
   }
   for(let i of [.162,L-.162])box(0xe1e1db,i,(cima+arranque)*.5,.275,.342,cima-arranque,.458)
  }
  return true
 }
 // Locales bajos y el edificio de esquina del costado norte de la 93A.
 if((id===16004||id===16003)&&midZ>-155){
  const local=id===16003,y0=Y(lo),h=Y(hi)-y0
  face(local?'clay':'cement',local?0xd1a491:0xccc5b9,0,y0,L,h,.079,local?2.9:4.3)
  const margen=Math.min(.42,L*.09),sup=lo?y0+.61:.51
  if(L>2.2)cristal(margen,L-2*margen,sup,h-(lo?1.06:1.28),Math.ceil(L/1.43),.153)
  linea(Y(hi)-.19,.34,.25,.56,local?0x79442f:0x858382)
  if(local&&!largo&&L>9){
   // Antepecho de ladrillo y ventana corrida con carpintería oscura.
   box(0x905648,c,5.16,-2.76,L,2.7,5.74)
   face('brick',0xe8a68b,0,3.84,L,2.75,.146,3.96)
   hueco(c,4.33,L-1.06,1.57,.181)
   for(let i=1;i<L-1;i+=1.29)box(negro,i,5.11,.202,.07,1.67,.053)
   linea(6.57,.106,.206,.41,0x555253)
   linea(3.41,.183,1.03,2.17,0x563c30)
   rotulo('corral',c,2.972,2.16,2.398,1.054)
  }
  if(!lo&&!local&&L>4){
   for(let s of [.16,L-.16])box(0x703b33,s,1.94,.33,.32,3.82,.62)
   linea(3.16,.14,.87,1.95,0x555755)
  }
  return true
 }
 // Locales de distintas alturas y testero de oficinas hacia el sur.
 if(id===13022){
  if(largo||midZ < -100)return false
  const alto=Y(hi)-Y(lo)
  face('cement',0xdfdfd7,0,Y(lo),L,alto,.105,5.7)
  for(let f=lo;f<hi;f++)linea(Y(f)+.16,.051,.108,.065,0xb5b6b2)
  if(!lo)for(let i=0;i<3;i++)box([0x96587e,0xd35159,0x4399ae][i],L-2.57-i*4.21,2.14,.226,4.14,3.88,.16)
  return true
 }
 if(id===13020||id===13021){
  if(!largo||midX<74||L<6)return false
  // Fondo cálido e iluminación del dintel tras el vidrio de cada acceso.
  const puertas=(s,w,fondo,frente,h,tono)=>{
   const a=s-w*.5
   limite(s,frente,w)
   face('solid',[0x272021,tono,tono,0x211b1f],a,.327,w,h-.327,fondo)
   const o=(frente+fondo)/2
   for(const k of [-1,1]){
    box(0x2c2624,s+k*(w*.5-.037),h*.5+.174,o,.074,h-.343,frente-fondo+.095)
    box(0xb59b76,s+k*.093,1.43,frente+.097,.031,.656,.073,'steel')
    box(0x382d29,s+k*.254*w,1.139,o,w*.412,.344,.073)
    face('solid',0x937859,s+k*.25*w-.155,1.612,.31,.037,frente+.017)
    box(0xffdfad,s+k*.322*w,h-.283,o,.041,.373,.054,'warm')
   }
   box(0x373538,s,h*.5+.174,frente+.02,.049,h-.343,.061)
   box(0x56493d,s,.352,o,w,.076,frente-fondo+.213)
   box(0xffdcac,s,h-.077,o,w*.625,.029,.067,'warm')
   face('vidrio15',0x373c46,a,.388,w,h-.388,frente)
  }
  // Frente de la cuadra de espectáculos, de norte a sur.
  if(id===13020){
   limite(9.107,.576,5.135)
   box(0x38373f,c,3.412,.191,L,6.313,.438)
   const puerta=3.371
   box(0x1e2026,puerta,3.892,.483,5.714,6.825,.278)
   for(let i=0;i<8;i++)box(0x46474b,puerta,3.118+i*.503,.661,5.601,.443,.197)
   box(0x16161d,puerta,5.339,.829,3.761,2.011,.378)
   rotulo('boom',puerta,5.339,1.032,3.66,1.967)
   box(0xbbbcb5,puerta,3.501,.942,5.034,1.362,.744)
   rotulo('marquesina',puerta,3.51,1.331,4.973,1.32)
   puertas(puerta,3.24,.637,.936,2.819,0x60352f)
   for(let k of [-1,1]){
    box(0x17171d,puerta+k*1.994,1.527,.796,.712,2.407,.577)
    box(0x935735,puerta+k*1.761,1.534,1.101,.058,2.407,.046)
    box(0x292931,puerta,3.51+k*.711,1.13,5.099,.067,.505)
   }
   rotulo('fest',9.107,3.028,.576,5.135,5.417)
   for(let x of [7.378,9.111,10.85])box(0x493631,x,3.027,.591,.018,5.427,.024)
   return true
  }
  const bar=L-3.603
  box(0x7b5144,c,3.698,.205,L,6.862,.621)
  // El revestimiento no recorre las caras ocultas detrás del vidrio y del aviso.
  for(let j=0;j<80;j++){
   const s=.12+j*.201
   if(s>2.068&&s<6.736||s>9.056){
    const alto=s>9.056?6.421:6.682, bajo=s>9.056?3.663:4.068
    face('solid',0x865747,s-.048,alto,.096,7.104-alto,.543)
    face('solid',0x865747,s-.048,3.558,.096,bajo-3.558,.543)
   }else box(0x815544,s,5.331,.532,.096,3.547,.038)
  }
  box(0x1e1b1b,bar,1.73,.614,7.197,2.821,.191)
  for(let j of [-1,1]){
   const m=bar+1.653*j
    box(0xb2a995,m,2.918,.931,2.226,.198,.465)
    for(let l of [-1,1])box(0x89837f,m+l*1.051,1.62,.872,.161,2.661,.347)
    puertas(m,1.957,.728,.979,2.819,0x804028)
  }
  rotulo('gringa',bar,5.045,.58,7.183,2.683)
  for(let k of [-1,1])box(0x543528,bar,5.045+k*1.384,.595,7.193,.093,.164)
  cristal(2.018,4.77,4.066,2.622,3,.628)
  for(let j=0;j<3;j++){
   const m=1.507+j*2.976
   limite(m+.292,1.322,2.033,.269)
   limite(m,2.244,1.613,.291)
   hueco(m,.333,2.926,2.659,.647)
   const tono=[0xd5943a,0x527842,0x9b582d][j]
   box(tono,m+.292,.765,1.038,1.995,.873,.489)
   box(0xc7b8a2,m+.292,1.192,1.074,2.026,.061,.562)
   for(let a=0;a<3;a++){
    const y=1.241+a*.321
    box(0x8b8173,m+.292,y,.927,1.992,.031,.378)
    for(let i=0;i<7;i++){
     const x=m-.512+i*.267
     if(j===1){
      box([0x356a43,0x893c27,0xb7752f][(i+a)%3],x,y+.127,.988,.114,.221,.109)
      face('solid',0x393328,x-.03,y+.235,.059,.071,1.026)
      box(0xf2dfba,x,y+.113,1.05,.105,.071,.02)
     }else b.rod('solid',j===2?0xdca25e:0xd4852a,P(x,y+.024,.958),P(x,y+.142,.958),.118,.063,6)
    }
   }
   for(let a of [-1,1])box(0x262629,m+a*1.441,1.632,.994,.082,2.653,.727)
   box(0xf6be76,m+.292,2.223,1.031,1.967,.058,.29,'warm')
   face('vidrio15',0x5b7778,m-.711,1.229,2.005,.976,1.223)
   for(let k of [-1,1])box(0x989792,m+.292+k*.991,1.715,1.196,.035,1.019,.106)
   box(0x4e423b,m+.292,.406,1.294,1.991,.126,.043)
   for(let k=0;k<6;k++)face('solid',0x583f30,m-.562+.338*k,.472,.024,.667,1.294)
   box(0x262221,m,3.461,.761,2.978,.883,.376)
   rotulo(['emp','cigar','pan'][j],m,3.453,.963,2.94,.768)
   b.face('solid',[P(m-1.466,3.132,.981),P(m+1.466,3.132,.981),P(m+1.466,2.629,2.669),P(m-1.466,2.629,2.669)],0x29272a)
   box(0x25262a,m,2.602,2.65,2.934,.164,.086)
   box(0xdddbcb,m,2.68,2.706,2.948,.041,.053)
   box(0xf4d9a3,m,2.877,1.682,1.653,.041,.061,'warm')
   box(0xa67b52,m,1.043,1.975,.706,.074,.676)
   box(0x272b2b,m,.683,1.975,.086,.746,.089)
   for(let k of [-1,1]){
    box(0x875e3b,m+k*.638,.727,1.977,.398,.062,.365)
    box(0x382e27,m+k*.638,.513,1.977,.128,.432,.129)
   }
  }
  b.rod('solid',0x403f3d,P(9.776,.321,2.092),P(9.776,2.482,2.092),.036)
  b.rod('solid',0xc3bbb2,P(9.776,2.317,2.092),P(9.776,2.678,2.092),1.244,.042,8)
  return true
 }
 if(id===13015){
  if(L<6||lo)return false
  if(largo&&midX<70)return false
  const columnas=Math.round(L/4.5)
  hueco(c,.29,L,3.58,.043)
  for(let i=0;i<columnas;i++){
   const w=L/columnas,s=w*(i+.5)
   vitrina(s,w-.21,3.61,i%3===1?0:2,.47)
   box(0x3c4247,s,3.18,.498,w,.057,.078)
   box(i===0?0x515764:0xaaa59a,s-w/2,2.07,.47,.38,3.81,.89)
   box(0xf5dcc3,s,3.67,.641,.74,.037,.056,'warm')
  }
  linea(.38,.18,.29,.66,0x484a4d)
  linea(3.84,.28,.45,.94,negro)
  hueco(c,3.95,L,6.36,.22)
  for(let j=0;j<2;j++){
   const y=10.18+j*3.27
   linea(y+.36,.74,.25,.59,0x9d9992)
   cristal(.25,L-.5,y+.73,2.54,Math.round(L/1.48))
   linea(y+2.79,.057,.254,.106,0x42484a)
   for(let k of [.205,L-.205])box(0x96928a,k,y+1.69,.27,.46,3.38,.6)
  }
  linea(16.74,.5,.24,.65,0xaaa79f)
  if(!largo){
   for(let k=0;k<2;k++)cristal(0,L,4.06+k*3.09,2.8,Math.ceil(L/1.46))
   return true
  }
  box(0x8c8e8c,L-.026,9.99,.37,.462,13.62,1.09,'cement')
  box(0x646a70,.035,9.99,.33,.328,13.62,.934)
  for(let j=0;j<6;j++)linea(3.96+j*1.236,.058,.347,.37,0x252b31)
  // Módulos triangulares con pequeños cambios de vuelo y aberturas.
  const n=Math.round(L/1.12),paso=L/n,alto=1.236
  const colores=[0x193979,0x244f9a,0x192f73,0xd89e33,0xe1b449,0xa33237,0x1a4383,0x26478a,0x263d77]
  for(let j=0;j<5;j++)for(let i=0;i<n;i++){
   const s=i*paso,y=3.97+j*alto
   const co=(i*1729+j*337+i*j*71+7)%101
   const a=P(s,y,.685),b1=P(s,y+alto-.024,.685),c1=P(s+paso-.019,y+alto-.024,.657),d=P(s+paso-.019,y,.657)
   const tri=co%2?[[a,b1,c1],[a,c1,d]]:[[a,b1,d],[b1,c1,d]]
   for(let k=0;k<2;k++){
    if((co+17*k)%10===2){
     for(let e=0;e<3;e++){
      const u=tri[k][e],v=tri[k][(e+1)%3]
      const atras=([x,y,z])=>[x-.329,y,z]
      b.face('solid',[u,v,atras(v),atras(u)],0x444954)
     }
     continue
    }
    const color=colores[(co+13*k+i*j*3)%colores.length]
    b.face('perforado15',tri[k],color)
   }
  }
  // Bastidor del cartel oscuro en el extremo sur.
  const centro=L-3.42
  box(0x15191f,centro,7.01,.809,5.15,4.31,.23)
  face('cement',0x292d34,centro-2.39,5.09,4.78,3.84,.963,3.31)
  for(let y of [5.39,7.36,8.6])box(0x11161c,centro,y,.978,4.77,.069,.079)
  for(let k of [-1,1])box(0x585957,centro+k*2.55,7.01,.951,.046,4.41,.054)
  return true
 }
 if(id===13023){
  if(!lo){
   // Pabellón de vidrio ahumado contiguo al parqueadero de la calle 93.
   linea(1.94,3.36,.031,.085,0x10151b)
   // Profundidad aparente de la sala, iluminación y vinilos detrás del cristal.
   if(!largo&&midZ>-12){
    for(let i=0;i<8;i++){
     const s=.61+i*1.14
     box(0x272b31,s,2.33,.114,.043,2.37,.14)
     b.rod('solid',0xf4ede7,P(s,3.38,.138),P(s+.17,3.19,.33),.026)
    }
    for(let i=0;i<3;i++){
     const t=2.77-i*.35
     for(let j=0;j<9+i;j++)face('solid',j%3?0xc3c5c6:0x77787b,L-3.24+j*.189,t,.157,.228,.214)
    }
    for(let s of [2.2,2.48,2.76])b.rod('solid',0xa1a5a5,P(s,1.14,.23),P(s-.69,2.01,.23),.019)

   }
   linea(.62,.84,.282,.61,0x232629)
   const m=Math.max(1,Math.round(L/1.91))
   for(let i=0;i<m;i++){
    const ancho=L/m,s=(i+.5)*ancho
    face('ahumado93',i%3===0?0x253340:0x171f2b,s-ancho*.5+.021,1.05,ancho-.042,2.48,.345)
    box(0x28292b,s-ancho/2,2.28,.355,.048,2.55,.052)
    box(0xe2e0c5,s,3.36,.365,.72,.022,.027)
   }
   linea(3.76,.52,.22,.53,0x575c5f)
   linea(3.475,.067,.269,.615,negro)
   linea(1.039,.064,.34,.092,0x49494a)
   linea(3.44,.078,.423,.35,0x262c2f)
   for(let k=0;k<=m;k++)box(0x646566,L*k/m,3.77,.495,.024,.484,.018)
  }
  return true
 }
 if(id===16006){
  if(!largo||L<13||midX>120)return false
  hueco(c,.21,L,3.66,.052)
  vitrina(7.94,2.87,2.99,2,.66)
  vitrina(12.16,5.04,2.99,1,.66)
  vitrina(16.74,3.52,3.68,0,.41)
  for(let s of [.18,6.21,9.5,14.93,L-.31])box(0x403e3f,s,2.15,.42,.46,4.02,.874,'cement')
  // Rampa de ingreso del garaje y locales.
  box(0x12161b,3.12,1.74,.123,5.86,3.16,.086)
  // Muros en fuga, rampa oscura y talanquera levantada junto al lector.
  const tramo=(s,y)=>P(s,y,.18)
  for(let k of [-1,1]){
   const a=3.15+2.86*k,d=3.15+1.78*k
   const lado=[tramo(a,.37),tramo(a,3.26),tramo(d,2.55),tramo(d,.86)]
   b.face('solid',k>0?lado.reverse():lado,k>0?0x414646:0x575755)
   b.rod('solid',0xb0b3ad,P(a,.66,.26),P(d,.91,.26),.037,.024,5)
   box(0x938f87,a,1.79,.66,.142,2.99,1.29,'cement')
  }
  b.face('solid',[tramo(.29,.37),tramo(1.37,.86),tramo(4.93,.86),tramo(6.01,.37)],[0x444647,0x161719,0x161719,0x484949])
  for(let i=0;i<3;i++)box(0xb8b4ac,3.53,3.08-i*.239,.22,.92-.277*i,.026,.044)
  const barrera=t=>P(.79+.79*t,1.19+2.19*t,1.06)
  for(let i=0;i<10;i++)b.rod('solid',i%2?0xb34639:0xf2f2eb,barrera(i/10),barrera((i+1)/10),.044,.044,5)
  box(0xe87534,.79,.78,1.06,.23,.96,.23)
  box(0x272c2e,.79,1.22,1.06,.236,.13,.242)
  placa('OFICINAS   15   93',3.09,3.53,.77,3.5,.43,'#282929')
  rotulo('dhl',7.94,3.19,.953,3.08,.82)
  for(let j=0;j<3;j++)for(let i=0;i<3;i++)box(0xe7e6df,13.91+.156*j,3.122+.159*i,.998,.083,.088,.052)
  for(let i=0;i<10;i++)box(i%3?0x68452e:0x7a5134,12.19,2.854+i*.091,.859,5.24,.08,.15)
  placa('Fagron',11.94,3.27,1.01,2.86,.62,'#69462f','#fff9e3',.78)
  box(0x898785,12.66,.398,1.27,12.42,.24,2.57,'cement')
  box(0xaaa9a0,12.66,.374,2.72,12.42,.138,.39)
  box(0xcabfa9,12.66,.515,2.504,12.42,.067,.123)
  linea(3.875,.349,.53,1.18,0xaaa59b)
  for(let i=0;i<11;i++)box(0xbbbbb2,6.48,.376,2.83+i*.103,.15,.176,.092)
  b.rod('solid',0x868986,P(6.48,.85,2.56),P(6.48,.56,3.91),.026)
  for(let f=1;f<hi;f++){
   let y=Y(f),h=Y(f+1)-y
   linea(y+.31,.64,.291,.57,0xaba99e)
   linea(y+.856,.076,.205,.149,0x393e43)
   for(let k=0;k<6;k++)box(0x424646,.3+k*3.32,y+.741,.222,.042,.256,.113)
   cristal(.1,L-.2,y+.61,h-.62,Math.ceil(L/1.65))
   for(let s of [.22,L-.22])box(0x535457,s,y+h*.5,.19,.45,h,.46,'cement')
  }
  return true
 }
 if(id!==17001||midX>129&&!(midZ> -23&&L>15))return false
 piedra()
 const trav=(y,h,o,tono=0xe8d1ae)=>face('travertino',tono,0,y,L,h,o,5.7)
 if(!lo){
  const n=Math.max(1,Math.round(L/5.77)),paso=L/n
  const centro=midZ< -81, acceso=midX>116&&largo, sur=midZ> -43
  const portal=acceso&&L>12&&midZ<-62&&midZ>-80
  for(let i=0;!portal&&i<n;i++){
   const s=(i+.5)*paso,entrada=acceso||i===(centro?2:1)||paso<3.5
   const frente=largo&&paso>3.5&&midX<117
   const optica=frente&&centro&&i<3, banco=frente&&sur
   if(frente){
    limite(s,entrada?.528:optica||banco?1.256:i===0?1.145:.898,paso-.2)
    limite(s-paso*.5+.167,1.845,.319,.188)
    if(entrada)limite(s+paso*.5-.24,1.83,.25,.177)
   }
   const color=entrada?0x292d32:[0x544c46,0x645d54,0x374545][i%3]
   const volado=entrada?(frente?.528:.206):.887
   hueco(s,.28,paso-.035,3.39,.042)
   if(entrada||!optica&&!banco)vitrina(s,paso-.24,2.89,entrada?0:1+(i%2),volado)
   box(0x989084,s-paso/2,1.94,.37,.221,3.36,.74,'cement')
   if(largo&&midX<116&&L>8){
    const pilar=s-paso*.5+.167
    box(0xb3ab9d,pilar,1.88,1.642,.319,3.22,.406,'cement')
    box(0x655d55,pilar,.488,1.642,.348,.342,.439)
    box(0x303539,s,3.478,1.32,paso,.111,1.372)
    if(entrada){
     for(let lado of [-1,1]){
      const t=s+lado*(paso*.5-.235)
      box(0x6c655c,t,1.85,.907,.18,3.19,1.76,'cement')
      box(0x282d30,t,1.96,1.82,.22,3.03,.087)
     }
     box(0x55514b,s,.344,.96,paso-.316,.064,1.78)
    }
    box(0xafa598,s,3.656,1.61,paso,.25,.889,'cement')
    box(0xf6dcb9,s,3.405,1.41,.49,.038,.155,'warm')
   }
   box(color,s,3.16,volado*.5,paso-.088,.616,volado+.07)
   for(let y of [2.856,3.46])box(0x878682,s,y,volado+.084,paso-.073,.044,.139,'steel')
   if(frente){
    // Esquina de la 93. Sobre los ventanales corre el vinilo de pinceladas de colores.
    if(sur){
     box(0x212226,s,3.148,1.586,paso,.621,.57)
     if(i===0||i===2)rotulo('banco',s,3.144,1.886,3.88,.59)
     if(!entrada){
      const w=paso-.33
      face('solid',[0x565a58,0x9f9984,0xc8bfa2,0x535b5b],s-w/2,.36,w,2.48,.112)
      for(const lado of [-1,1]){
       const m=s+w*.255*lado
       box(0x867b66,m,.692,.597,w*.39,.704,.528)
       box(0x302d30,m,1.213,.548,.633,.333,.083)
       box(0xf9daa2,m,2.719,.829,1.33,.046,.117,'warm')
      }
      face('solid',[0x727f79,0x9da8a2,0x9da8a2,0x727f79],s-w*.5,.371,w,.926,1.151)
      rotulo('vinilo',s,1.665,1.16,w,.767)
      box(0x434846,s,.378,.664,w,.129,1.214)
      for(let j=-2;j<=2;j++)box(0x454849,s+w*.25*j,1.602,1.245,.046,2.473,.113)
      face('vidrio15',0x769499,s-w*.5,.419,w,2.419,1.253)
     }else{
      rotulo('103',s-1.277,2.332,volado+.042,.358,.172)
      // Cajero al costado del vano, con visera y bandeja.
      const m=s+1.694
      limite(m,.896,.987)
      box(0x555859,m,1.442,.419,.982,2.139,.422)
      box(0x302e30,m,1.638,.689,.804,1.216,.167)
      box(0xf1c322,m,2.328,.702,.887,.123,.334)
      rotulo('atm',m,1.871,.782,.449,.32)
      box(0x9a9c99,m,1.422,.832,.696,.046,.243,'steel')
      face('solid',0x100f14,m-.141,1.186,.282,.069,.784)
     }
    }else if(optica){
     box(0x18161b,s,3.152,1.386,paso,.62,1.022)
     if(i!==1)rotulo('gmo',s,3.152,1.913,3.512,.56)
     if(entrada)rotulo('117',s-1.374,2.323,volado+.042,.358,.172)
     else{
      const w=paso-.328
      face('solid',[0x614d40,0x8a6651,0x745542,0x423831],s-w*.5,.358,w,2.491,.091)
      box(0x483933,s,.592,.618,w,.519,1.202)
      box(0xc6b194,s,.868,.63,w,.049,1.247)
      for(const j of [-1,1]){
       const m=s+j*w*.303
       box(0x262423,m,1.731,.276,1.612,1.698,.236)
       for(let k=0;k<5;k++){
        const y=.991+k*.29
        const tres=(i+j+3+k)%3===0
        rotulo(tres?'lentes3':'lentes',m,y+.103,.405,(tres?1.167:1.433)*(k%2?j:-j),tres?.243:.209)
        box(0xffdbb2,m,y,.506,1.487,.022,.234,'warm')
       }
      }
      for(const k of [-1,1])box(0x353337,s+k*w*.34,1.779,1.259,.044,2.036,.073)
      if(!i)rotulo('oferta',s,1.849,.72,.991,1.253)
      else{
       box(0xd1bc95,s,1.012,.958,1.161,.29,.391)
       rotulo('lentes',s,1.294,.975,1.088,.253)
      }
      box(0xffdbb2,s,2.759,.708,w-.334,.044,.131,'warm')
      face('vidrio15',0x4e5756,s-w*.5,.892,w,1.944,1.246)
     }
    }else if(!centro&&i<2){
     box(i===0?0xffc915:0x913337,s,3.128,1.612,paso,.613,.501)
     rotulo(i===0?'wu':'giro',s,3.13,1.88,paso-.163,.59)
     if(i===0){
      for(let k=.32;k<paso-.23;k+=.204)face('solid',0x777c7b,k,.45,.022,2.39,1.114)
      for(let y of [.57,1.21,1.85,2.49])box(0x636764,s,y,1.128,paso-.22,.019,.024)
     }
    }
   }
  }
  if(!largo&&midZ< -78&&midZ> -81&&L>7){
   box(0x29292a,c,7.107,1.468,L-.273,7.268,.329)
   rotulo('ico',c,7.131,1.651,L-.401,7.144)
   for(let j of [-1,1]){
    box(0x252a31,c+j*2.26,10.772,2.196,.051,.053,1.624)
    box(0x373a41,c+j*2.26,10.757,3.019,.58,.097,.35)
   }
  }
  if(!largo&&midZ> -23&&midZ< -19&&L>28){
   // Marquesina continua y locales de la cara sur de Centro 93.
   linea(3.71,.227,1.28,2.64,0xb7ab95)
   linea(3.546,.096,2.44,.296,0x574e45)
   for(let i=1;i<=n;i++){
    box(0xc4b79f,paso*i-.161,1.996,2.187,.328,3.35,.349,'cement')
    box(0x746963,paso*i-.161,.503,2.187,.366,.392,.417)
    box(0xffe5b9,paso*(i-.5),3.573,1.917,1.516,.042,.089,'warm')
   }
   rotulo('banco',L-paso*1.433,3.122,2.47,paso*1.331,.718)
  }
  if(portal){
   // El vidrio queda a 2,55 m del muro de fondo. Las hojas se retranquean
   // bajo la marquesina y dejan las vitrinas laterales en el mismo plano.
   const paso=L/8
   limite(c,2.194,2*paso)
   for(const k of [-1,1])limite(c+k*paso*2.5,2.591,paso*3)
   box(0x313938,c,4.599,2.591,L,.181,5.439)
   box(0x18574f,c,6.558,5.021,L,3.843,.642)
   rotulo('centro',c,6.566,5.357,L-.21,3.622)
   for(const y of [4.646,8.465])box(0x243d3a,c,y,5.273,L+.038,.09,.321)
   for(const o of [2.753,3.179,3.605,4.031,4.457,4.883]){
    box(0x735642,c,4.447,o,L-.439,.134,.332)
   }
   face('solid',[0x312f2a,0x8b785f,0x977d61,0x262a2b],0,.29,L,4.28,.069)
   box(0x262823,c,.259,1.298,L,.213,2.596)
   box(0x463d34,c,3.817,.229,L,1.413,.219)
   box(0x212328,c,1.663,.338,3.307,2.665,.172)
   // El pasillo al fondo se estrecha entre los dos paños de madera.
   for(const k of [-1,1]){
    const a=c+k*1.799
    box(0x986644,a,1.799,.651,.368,2.98,.658)
    box(0xb0906c,a,3.263,.626,.531,.088,.764)
    box(0x675242,c+k*4.269,.858,.71,3.383,1.037,.862)
    box(0xb6a790,c+k*4.269,1.401,.72,3.476,.074,.956)
    for(let j=0;j<3;j++){
     const t=c+k*(3.033+1.263*j)
     face('solid',[0x756249,0xcbab82,0xc09e78,0x715e4c],t-.51,1.445,1.019,1.364,.188)
     box(0x473a31,t,2.627,.52,.466,.058,.488)
     box(0xffd291,t,2.58,.527,.383,.041,.389,'warm')
    }
    box(0x745c44,c+k*1.339,1.69,.494,.146,2.687,.129)
    face('solid',0x63584d,c+k*.682-.559,.348,1.118,2.43,.441)
   }
   box(0x272f30,c,3.228,2.603,4.279,.523,.414)
   rotulo('entradaA',c,3.212,2.822,4.164,.336)
   box(0xfbe6bf,c,2.954,2.517,3.546,.034,.143,'warm')
   for(let j=0;j<8;j++){
    const a=(j+.5)*paso,m=j*paso,puerta=j===3||j===4
    box(0xffedca,a,4.361,4.457,.538,.034,.119,'warm')
    box(0xffeec7,a,3.926,1.363,1.23,.052,.083,'warm')
    if(j!==4)box(0x343e40,m,2.396,2.566,.061,4.119,.124)
    else box(0x343e40,m,3.909,2.566,.061,1.093,.124)
    face('vidrio15',0x405861,m,puerta?3.39:.411,paso,puerta?1.062:4.041,2.55)
    if(puerta){
     const k=j===3?-1:1, t=c+k*paso
     box(0x3d4744,t,1.681,2.246,.087,2.649,.734)
     box(0x283539,a,2.904,2.111,paso,.211,.342)
     face('vidrio15',0x607078,m,.397,paso,2.426,2.096)
     for(const y of [.432,2.776])box(0x767776,a,y,2.116,paso-.036,.068,.078)
     box(0xa2a6a1,c+k*.156,1.618,2.217,.042,.838,.052,'steel')
     for(const y of [1.247,1.981])box(0x686b69,c+k*.156,y,2.153,.046,.044,.121)
    }
    for(const y of [1.395,1.487])face('solid',0xb9bba9,m+.083,y,paso-.166,.038,puerta?2.123:2.573)
   }
   box(0x475051,L,2.396,2.566,.061,4.119,.124)
   box(0x41494c,c,1.608,2.114,.044,2.44,.071)
   box(0x525858,c,2.994,2.56,L,.094,.148)
   box(0x777571,c,.351,2.379,L,.111,.517)
   box(0x353636,c,.364,3.437,3.787,.066,1.685)
   for(let j=0;j<10;j++){
    const o=2.731+j*.156
    b.face('solid',[P(c-1.85,.411,o),P(c+1.85,.411,o),P(c+1.85,.411,o+.033),P(c-1.85,.411,o+.033)],0x494844)
   }
   for(const t of [.314,L-.314]){
    box(0xbcb9b0,t,2.432,4.753,.582,4.482,.607,'cement')
    box(0x343e39,t,.518,4.753,.63,.384,.653)
    for(let j=0;j<5;j++){
     const m=t+(t<1?.61:-.61),o=4.061+j*1.398
     for(const d of [-.341,.341]){
      const [x,,z]=P(m,0,o+d)
      salientes.push([x,z,.427])
     }
     box(0xafa99f,m,.578,o,.881,.557,1.332,'cement')
     box(0x443b2d,m,.875,o,.785,.055,1.244)
     for(let i=0;i<6;i++){
      const k=i%2?1:-1,x=m+k*.153,z=o-.543+i*.211,y=1.286+.087*((i*3+j)%4)
      b.face('ash',[P(x-.407,.827,z-.21*k),P(x+.407,.827,z+.21*k),P(x+.377,y,z+.25*k),P(x-.377,y,z-.25*k)],i%3?0x809c56:0xa1ad74)
     }
    }
   }
   return true
  }
  linea(3.59,.23,.55,1.28,0x7a736b)
  linea(3.79,.23,.59,1.35,0xbfb8ab)
  for(let i=0;i<n*2;i++)box(0xfff2d4,(i+.5)*paso/2,3.46,.812,.16,.014,.16,'warm')
  if(Y(hi)>3.87)trav(3.87,Y(hi)-3.87,1.18)
 }
 for(let k=Math.max(lo,1);k<hi;k++){
  const y=Y(k),h=Y(k+1)-y,w=k<3?.724:1.07,o=k<3?1.18:.41
  const bajo=k<3?1.41:.62
  if(k>=3&&largo&&midZ> -43&&midX<112&&L>12){
   // En el testero de la carrera sólo asoma la caja de escaleras.
   const a=L*.303,ancho=2.98
   trav(y,h,o+.04,0xf5d9ac)
   face('cement',0xf5efe4,a,y,ancho,h,o+.052,4.2)
   face('ventana15',0x20272c,a,y+bajo,ancho,w,o+.077)
   for(let i of [a,a+ancho])box(0xab957a,i,y+h*.5,o+.136,.143,h,.357)
   continue
  }
  face('ventana15',0x20272c,0,y+bajo-.032,L,w+.064,o-.244)
  linea(y+bajo-.07,.084,o-.24,.46,0x837e74)
  trav(y,bajo,o,k>=3?0xfff7e8:0xf1dec1)
  trav(y+bajo+w,h-bajo-w,o,k>=3?0xfff7e8:0xf1dec1)
  for(const altura of [y+bajo,y+bajo+w])linea(altura,.071,o*.5,o+.011,0x514e48)
  for(let i=0;i<L;i+=1.45)box(0x636367,i,y+bajo+w/2,o-.08,.044,w,.075)
  for(let s of [.14,L-.14])box(0xd3c4ac,s,y+h/2,o*.5,.3,h,o+.012)
  if(k===1&&largo&&midZ>-43&&midZ< -18&&L>12){
   for(let t of [-3.9,-1.3,1.3,3.9])box(negro,c+t,y+2.5,o+.265,.43,.083,.428)
  }
 }
 return true
}

export function espacioAvenida({b,sign,circle,pad,tree}){
 for(const p of salientes)circle(...p)
 salientes.length=0
 const caja=(...a)=>b.box('solid',...a)
 const poste=(x,z)=>{
  b.rod('solid',0x465050,[x,.21,z],[x,1.1,z],.083,.053,8)
  b.rod('solid',0xadb0aa,[x,.925,z],[x,.962,z],.073,.069)
  circle(x,z,.082)
 }
 // Módulos de loseta y línea táctil entre el cruce y el paradero.
 pad('paving',0xd8d5cb,85.52,-200.5,7.21,38,.311,3.55)
 for(let i=0;i<15;i++){
  const z=-218+i*2.41
  if(Math.abs(z+207)<1.75||Math.abs(z+204)<1.75||Math.abs(z+215)<1)continue
  poste(89.22,z)
 }
 for(let i=0;i<5;i++)poste(82.87+i*1.64,-219.7)
 for(let z of [-219.7,-196.2]){
  pad('paving',0xdcc681,86.01,z,6.41,.363,.324,1.41)
  for(let k=-1;k<2;k++)pad('solid',0xc4a563,86.01,z+k*.095,6.41,.04,.328)
 }
 // Papelera y banco contra el frente, fuera de la guía podotáctil.
 b.rod('solid',0x43524a,[88.33,.314,-199.05],[88.33,1.073,-199.05],.225,.259,12)
 caja(negro,88.33,1.115,-199.05,.532,.076,.532)
 circle(88.33,-199.05,.26)
 for(let i=0;i<4;i++)caja(0x735542,83.72+i*.116,.733,-211.44,.098,.073,2.14)
 for(let k of [-1,1]){
  caja(0x656460,83.887,.521,-211.44+k*.722,.424,.424,.162)
  circle(83.887,-211.44+k*.722,.228)
 }
 // Loseta gris del andén, franjas de ladrillo junto a las vitrinas.
 // Pendiente y juntas de la rampa de acceso de oficinas.
 b.face('cement',[[108.9,.45,-200.19],[112.4,.319,-200.19],[112.4,.319,-206.13],[108.9,.45,-206.13]],0x83817a)
 for(let i=0;i<11;i++)caja(0x625f5a,109.14+i*.285,.442-.0107*i,-203.16,.04,.009,5.84)
 // Centro 93, predio 17001. Dos alas claras en L rodean la cubierta
 // estriada de la galería. Cotas del modelo local de barrio.js.
 for(const [x,y,z,w,d] of [[140,26.9,-31.1,58.5,17.3],[160.07,23.65,-88.3,18.43,43.4]]){
  caja(0xd8d7d3,x,y+.125,z,w,.25,d)
  const longitudinal=w>d
  for(const k of [-1,0,1]){
   caja(0x999c9d,x+(longitudinal?0:k*w*.325),y+.314,z+(longitudinal?k*d*.325:0),
       longitudinal?w:.093,.128,longitudinal?.093:d)
  }
  for(const lado of [-1,1]){
   caja(0xdddcd6,x+w*.5*lado,y+.367,z,.158,.735,d)
   caja(0xdddcd6,x,y+.367,z+d*.5*lado,w,.735,.158)
  }
 }
 // La trama sobre el patio es visible desde las torres vecinas.
 caja(0x434b50,139.45,7.57,-76.9,20.68,.337,68.19)
 for(let i=0;i<30;i++)caja(0xa2aaaf,139.45,7.845,-109.8+i*2.265,20.68,.215,.151)
 caja(0x676c72,119.69,10.78,-96.45,16.79,.261,29.2)
 for(const j of [-1,1]){
  caja(0xabc0c5,119.69+j*4.23,11.11,-96.45,1.43,.433,13.5)
  caja(0xb7b9b4,155.83+j*2.1,24.25,-113.57,3.06,1.18,4.26)
 }
 // La franja azul recorre los dos frentes del zócalo de Centro 93.
 caja(0x307db1,107.18,5.881,-26.31,.175,1.864,12.39)
 caja(0x307db1,118.52,5.881,-19.98,22.93,1.864,.175,.031)
 imprimir15(b,'valla',[[107.061,4.991,-32.41],[107.061,4.991,-20.176],[107.061,6.782,-20.176],[107.061,6.782,-32.41]])
 for(let z of [-60.3,-50.33,-40.24,-26.11]){
  for(let x of [101.47,103.17]){
   pad('solid',0x706c63,x,z,1.233,.827,.323)
   pad('paving',0x9d9a91,x,z,1.16,.759,.327,1.39)
   for(let lado of [-1,1])pad('solid',0x565959,x+lado*.429,z,.047,.142,.33)
  }
 }
 pad('paving',0xe6e3dc,84.395,-58.92,8.89,32.64,.312,3.12)
 pad('paving',0xd69e83,81.813,-58.866,3.87,32.51,.318,2.39)
 // Juntas y cenefa de ladrillo frente a los tres mostradores y las dos entradas.
 for(let x of [80.088,83.539])pad('paving',0xb17b6a,x,-58.882,.316,32.38,.328,1.78)
 for(let z=-73.813;z<-43;z+=2.973)pad('solid',0x926e5d,81.811,z,3.14,.023,.326)
 for(let x of [83.782,85.455,87.38,101.948,103.969]){
  pad('solid',0x969789,x,-58.89,.054,32.47,.32)
 }
 // Losas de registro con tapas dobles frente a la bahía.
 for(let x of [83.423,84.525]){
  pad('solid',0x77746f,x,-4.636,1.094,.816,.331)
  pad('paving',0xb1aca1,x,-4.636,1.028,.759,.336,1.777)
  for(let l of [-1,1])pad('solid',0x615f5c,x+l*.402,-4.636,.046,.139,.339)
 }
 pad('paving',0xd5d3c7,116.954,-17.874,23.913,3.578,.316,2.86)
 pad('paving',0xd7ac91,116.954,-19.631,23.913,.553,.319,1.979)
 for(let x=107.84;x<127;x+=2.171)pad('solid',0x908b82,x,-17.874,.024,3.578,.321)
 caja(0xd9cbb5,118.52,4.878,-19.94,22.93,.166,.516,.031)
 caja(0xd9cbb5,107.14,4.878,-26.31,.528,.166,12.39)
 imprimir15(b,'valla',[[107.124,4.996,-20.205],[129.93,4.996,-19.498],[129.93,6.78,-19.498],[107.124,6.78,-20.205]])
 for(let x of [105.22,106.81,108.4])poste(x,-208.6)
 pad('paving',0xe4c471,106.77,-207.55,5.32,.343,.334,1.39)
 for(let k of [-1,0,1])pad('solid',0xd3ae61,106.77,-207.55+.091*k,5.32,.032,.339)
 pad('paving',0xe9e6db,109.43,-212.26,5.19,13.53,.314,3.01)
 pad('paving',0xf1eee4,104.34,-69.22,7.45,107,.31,3.05)
 // Completar el retiro entre la guía de la carrera y el umbral de la entrada A.
 pad('paving',0xd6cabc,113.447,-70.54,11.41,15.137,.323,3.05)
 for(const z of [-60.749,-79.635]){
  const n=z<-70?3.247:4.561
  pad('paving',0xd6cabc,113.447,z,11.41,n,.322,3.05)
 }
 for(const k of [-1,1]){
  const z=-70.54+5.982*k
  pad('paving',0xb48269,111.645,z,8.428,.553,.337,1.82)
  pad('solid',0x65594d,111.645,z-k*.341,8.428,.052,.342)
 }
 for(let j=-3;j<=3;j++)pad('solid',0x675b4e,111.448,-70.54+j*1.758,7.662,.023,.346)
 for(const x of [107.825,110.267,112.709,115.151]){
  pad('solid',0x675b4e,x,-70.54,.024,11.184,.342)
 }
 pad('solid',0x5b5b56,114.36,-70.54,.163,5.318,.353)
 for(let j=-2;j<=2;j++)pad('solid',0x363a37,114.36+j*.029,-70.54,.014,5.276,.358)
 // Ramal con baldosas de decisión y fin de guía antes del tapete.
 pad('paving',0xe8cd78,108.531,-70.54,11.161,.341,.348,1.399)
 for(const k of [-1,0,1])pad('solid',0xc8a44d,108.531,-70.54+k*.097,11.161,.034,.355)
 for(const x of [102.719,114.092]){
  pad('paving',0xe5c367,x,-70.54,.424,.424,.364,.913)
  for(let j=-2;j<=2;j++)for(let k=-2;k<=2;k++)pad('solid',0xb2954d,x+j*.079,-70.54+k*.079,.045,.045,.373)
 }
 for(let [x,z,w,d] of [[108.82,-49.4,3.17,16],[107.75,-31.9,1.61,20],[109.04,-96.6,3.37,31]]){
  pad('paving',0xd7ad99,x,z,w,d,.318,3.18)
  caja(0xada597,x-w/2,.3,z,.14,.088,d)
 }
 for(let z of [-28,-49,-56,-106]){
  pad('grass',0x718858,102,z,1.51,2.54,.333,1.78)
  for(let k of [-1,1])caja(0x8d8984,102+k*.78,.32,z,.079,.096,2.64)
 }
 b.face('paving',[[107.46,.316,-200.19],[108.9,.452,-200.19],[108.9,.452,-206.13],[107.46,.316,-206.13]],0xaba9a3)
 // Cambios de pendiente en la bahía de servicio de la 93B.
 b.rod('cement',0x989992,[89.14,.29,-209.79],[89.14,12,-209.79],.173,.105,9)
 circle(89.14,-209.79,.191)
 for(let z of [-200.19,-206.13])caja(0x958d81,109.83,.38,z,3.44,.165,.105)
 for(let z of [-38.36,-54.77,-95.1]){
  const x=104.16
  b.rod('steel',0x65736f,[x,.31,z],[x,1.095,z],.247,.303,12)
  b.rod('solid',0x26322d,[x,1.05,z],[x,1.18,z],.309,.314,12)
  caja(0x485450,x,1.196,z,.631,.056,.586)
  circle(x,z,.304)
 }
 // Jardineras de los árboles ya presentes en el inventario.
 for(const [x,z] of [[105.06,-22.14],[105.49,-34.08],[105.67,-45.17],[105.73,-56],[106.14,-77.72],[106.02,-88.68],[106.5,-110.42]]){
  const largo=z< -33&&z> -76?4.76:2.63
  pad('grass',0x74804f,x,z,1.449,largo,.359,1.858)
  for(let i=0;i<largo-.56;i+=.268){
   const m=z-largo*.5+.271+i
   b.face('ash',[[x-.65,.36,m-.181],[x+.65,.36,m+.181],[x+.62,.706,m+.144],[x-.62,.706,m-.144]],i%2<1?0x6f8659:0x5d764d)
  }
  for(let k of [-1,1]){
   caja(0x989489,x+k*.742,.369,z,.088,.154,largo+.119)
   caja(0x989489,x,.369,z+k*(largo*.5+.033),1.566,.154,.088)
  }
  pad('grass',0x58633d,x,z,1.064,1.064,.494,.89)
  for(let j=0;j<9;j++){
   const a=j*Math.PI*2/9,u=Math.cos(a),v=Math.sin(a),m=x+u*.446,n=z+v*.446
   b.face('ash',[[m-v*.39,.37,n+u*.39],[m+v*.39,.37,n-u*.39],[m+v*.39+u*.21,.79,n-u*.39+v*.21],[m-v*.39+u*.21,.79,n+u*.39+v*.21]],j%2?0x69834e:0x758c4e)
  }
 }
 for(let [x,z] of [[104.48,-36.35],[104.46,-50.74],[105.92,-80.21],[106.29,-108.14]]){
  for(let j=0;j<4;j++)caja(0x317153,x+j*.131,.736,z,.116,.07,2.13)
  for(let y of [.91,1.058,1.206])caja(0x317153,x+.459,y,z,.089,.121,2.13)
  for(let k of [-1,1]){
   caja(0xada89d,x+.194,.509,z+k*.755,.57,.412,.148)
   caja(0x2b3935,x+.49,.918,z+k*.755,.062,.692,.067)
   circle(x+.194,z+k*.755,.317)
  }
 }
 pad('paving',0xdfddd5,85.07,-10.22,6.88,11.72,.312,3.14)
 pad('paving',0xd8d4c8,80.5,-4.87,14.5,1.36,.31,3.05)
 for(let [x,z,w,d] of [[85.53,-6.53,6.51,.4],[86.14,-8.3,.4,8.15]]){
  pad('paving',0xf0d175,x,z,w,d,.327,1.23)
  for(let i=-1;i<2;i++)pad('solid',0xd4b369,x+(w<d?i*.1:0),z+(w>d?i*.1:0),w<d?.042:w,w>d?.042:d,.331)
 }
 // Brazo transversal de la señal de la esquina oriental.
 b.rod('solid',0xe3af32,[101.6,5.36,-5.96],[101.6,6.27,-5.06],.072)
 b.rod('solid',0xe3af32,[101.6,6.27,-5.06],[101.6,6.27,.58],.072,.051)
 caja(negro,101.48,6.16,.46,.232,1.236,.459)
 for(let i=-1;i<2;i++){
  const y=6.16+i*.36
  b.rod('solid',i===1?0xe4422a:0x242e27,[101.36,y,.46],[101.305,y,.46],.129,.129,10)
  caja(negro,101.293,y+.14,.46,.223,.038,.321)
 }
 // Rampa del paso occidental.
 b.face('solid',[[88.86,.336,-5.56],[89.81,.196,-5.56],[89.81,.196,-7.49],[88.86,.336,-7.49]],0xaaa89f)
 // El borde redondeado entre la calle 93 y la avenida enlaza ambos sardineles.
 const punto=(t,y)=>[85.93+2.89*Math.cos(t),y,-5.93+2.89*Math.sin(t)]
 for(let i=0;i<12;i++){
  const a=i*Math.PI/24,d=a+Math.PI/24
  const A=punto(a,.338),B=punto(d,.338)
  b.face('paving',[[85.93,.338,-5.93],B,A],0xc9c5bc,[0,0,(B[0]-85.93)/3,(B[2]+5.93)/3,(A[0]-85.93)/3,(A[2]+5.93)/3])
  b.face('solid',[A,B,punto(d,.158),punto(a,.158)],0xafa99d)
  caja(0xc8c0ad,(A[0]+B[0])/2,.312,(A[2]+B[2])/2,.391,.067,.195,(a+d)/2+Math.PI/2)
 }
 caja(0xbab5a7,88.81,.239,-7.28,.182,.21,2.69)
 pad('paving',0xe7e4df,87.22,-7.29,3.1,2.73,.313,2.85)
 // Antejardín, matera y reja de acceso al parqueadero.
 // Adoquín rojo en las juntas de la plazoleta y el acceso del parqueadero.
 if(!mats.rojo93)addMat('rojo93','concrete_wall_004',{},`
  vec2 p=vW.zx/vec2(.224,.114);
  p.x+=.5*mod(floor(p.y),2.);
  vec2 e=abs(fract(p)-.5);
  float juntas=max(smoothstep(.464,.491,e.x),smoothstep(.425,.496,e.y));
  float aleatorio=fract(sin(dot(floor(p),vec2(18.53,42.27)))*2071.41);
  float cerca=1.-smoothstep(6.,17.,distance(vW,cameraPosition));
  outgoingLight*=mix(.86,1.12,aleatorio)*(1.-.51*juntas*cerca);
 `)
 pad('rojo93',0xc18d7d,75.55,-7.313,13.365,6.617,.325,3.37)
 pad('rojo93',0xba857b,63.46,-7.313,10.82,6.617,.326,3.37)
 pad('grass',0x94cb95,75.61,-7.99,12.06,3.46,.337,3.16)
 pad('grass',0x91b67c,82.29,-12.9,1.37,6.41,.326,2.5)
 caja(0x2c3030,79.32,.588,-9.86,4.17,.585,.69)
 for(let i=0;i<24;i++){
  let x=77.34+i*.164
  const y=.93+(i%4)*.037
  b.face('ash',[[x-.28,.69,-9.58],[x+.28,.69,-9.58],[x+.28,y+.28,-9.49],[x-.28,y+.28,-9.49]],i%3?0xb9c45c:0x849944)
  if(i%2===0)circle(x,-9.86,.295)
 }
 // En la carrera, vitrina independiente de bebidas y puerta azul de acceso vehicular.
 const este=(k,x,z,y,w,h)=>imprimir15(b,k,[[x,y,z+w/2],[x,y,z-w/2],[x,y+h,z-w/2],[x,y+h,z+w/2]])
 caja(0x191a1d,79.219,1.896,-33.85,2.094,3.176,10.782)
 caja(0x222225,79.451,3.336,-33.85,2.58,.512,10.864)
 este('g',80.289,-33.85,.44,10.635,2.644)
 for(const z of [-28.513,-39.187])caja(0x191a1d,80.45,1.749,z,.397,2.759,.077)
 caja(0x27272a,80.45,.394,-33.85,.432,.129,10.693)
 for(let i=1;i<7;i++){
  const y=3.085-i*.372
  for(const [z,w] of [[-30.01,2.89],[-34.886,2.514]]){
   b.face('solid',[[80.558,y,z+w/2],[80.558,y,z-w/2],[80.558,y+.029,z-w/2],[80.558,y+.029,z+w/2]],0x797777)
  }
 }
 for(const z of [-37.319,-37.507])b.box('steel',0x919793,80.755,1.526,z,.064,.621,.031)
 for(let j=0;j<16;j++)circle(80.319,-28.87-j*.664,.37)
 b.face('vidrio15',[[80.64,.42,-28.52],[80.64,.42,-39.19],[80.64,3.09,-39.19],[80.64,3.09,-28.52]],0x807565)
 for(let i=0;i<=6;i++)caja(0x202125,80.672,1.763,-28.51-1.78*i,.105,2.73,.051)
 for(let z of [-39.8,-40.943,-42.1,-43.24,-44.38,-45.52,-27.77,-26.54,-18.18]){
  caja(0x3476ac,79.93,1.642,z,.115,2.691,.108)
  for(let y of [.46,2.81])caja(0x3476ac,79.93,y,z,.083,.118,1.17)
  for(let j=-3;j<=3;j++)caja(0x3476ac,79.93,1.631,z+.153*j,.032,2.346,.027)
 }
 for(let z of [-26.1,-18.8])caja(0x333840,79.735,2.326,z,.092,4.129,.088)
 este('city',79.805,-22.47,3.751,7.421,.968)
 b.box('clay',0xbd8264,78.652,1.567,-20.1,2.353,2.552,2.883)
 caja(0x254b76,79.865,1.516,-19.711,.153,2.433,.822)
 caja(0x31393b,79.844,1.918,-20.879,.097,.927,.95)
 caja(0x494a4b,78.642,2.911,-20.1,2.606,.177,3.182)
 pad('grass',0x685746,85.3,-39.4,2.826,3.26,.323)
 for(let z of [-32.41,-31.92]){
  b.rod('steel',0x737675,[86.172,.433,z],[86.172,1.218,z],.195,.228,10)
  caja(0x20252a,86.174,1.237,z,.413,.051,.419)
 }
 // Caseta del parqueadero detrás de la reja, con ventana de atención.
 b.box('clay',0xd89a78,65.482,1.714,-11.81,2.45,2.91,2.386)
 caja(0x646465,65.482,3.24,-11.81,2.706,.191,2.636)
 caja(0x31383d,65.482,2.071,-10.566,1.936,1.245,.146)
 caja(0x9b9690,65.482,1.449,-10.52,2.012,.116,.247)
 caja(0x838480,65.482,2.071,-10.48,.058,1.243,.06)
 const azul=0x205a96
 for(let x=56.62;x<59.5;x+=.181)caja(azul,x,1.82,-10.3,.042,2.59,.05)
 for(let y of [.71,2.91])caja(azul,58.026,y,-10.3,2.96,.106,.078)
 caja(0x242828,58.026,.453,-10.3,2.96,.42,.29)
 caja(0x242828,63.98,.453,-10.3,9.02,.42,.29)
 for(let x=59.5;x<68.44;x+=.18)caja(azul,x,1.82,-10.3,.042,2.59,.05)
 for(let y of [.71,2.91])caja(azul,63.98,y,-10.3,9.02,.106,.078)
 for(let x=59.5;x<68.6;x+=2.25)caja(azul,x,1.79,-10.3,.14,3.04,.14)
 for(let x=59.5;x<68.55;x+=.46)circle(x,-10.3,.218)
 for(let x=68.6;x<72.35;x+=.169)caja(azul,x,1.754,-10.3,.058,2.41,.064)
 for(let y of [.71,1.32,2.91])caja(azul,70.41,y,-10.3,3.89,.112,.09)
 caja(0x242828,70.41,.453,-10.3,3.89,.42,.29)
 imprimir15(b,'city',[[62.89,3.052,-10.15],[68.15,3.052,-10.15],[68.15,3.956,-10.15],[62.89,3.956,-10.15]])
 for(let x=68.6;x<72.39;x+=.46)circle(x,-10.3,.218)
 for(let x of [69.67,73.61,77.64,81.59]){
  caja(0xaca99d,x,.484,-6.74,.79,.314,.593)
  for(let j=0;j<4;j++)caja(0x878278,x,.353+j*.079,-6.74,.801,.034,.601)
  for(let j=0;j<11;j++){
   const u=x+.31*Math.sin(j*2.45),w=-6.74+.18*Math.cos(j*2.45)
   b.rod('solid',j%3?0x68713e:0x939748,[u,.639,w],[u+.13*Math.sin(j),1.061+.14*(j%4),w+.11*Math.cos(j)],.066,.007,4)
  }
  circle(x,-6.74,.38)
  b.rod('solid',negro,[x,.32,-6.32],[x,.76,-6.32],.036)
  if(x<81){
   for(let i=0;i<6;i++){
    const pt=t=>[x+.658*t,.695-.12*Math.sin(t*Math.PI/6),-6.32]
    b.rod('solid',0x6a6f69,pt(i),pt(i+1),.011)
   }
  }
 }
 // La plazoleta de la calle 93A cierra la manzana de Centro 93.
 // Adoquín a media traba de 30 x 15 cm, con juntas que se suavizan a distancia.
 if(!mats.losa93a)addMat('losa93a','concrete_floor_02',{specular:0x080706},`
  vec2 losa=vW.xz/vec2(.30,.15);
  losa.x+=.5*mod(floor(losa.y),2.);
  vec2 piezas=floor(losa);
  float azar=fract(sin(dot(piezas,vec2(11.31,71.83)))*8013.241);
  vec2 borde=abs(fract(losa)-.5);
  float junta=max(smoothstep(.483,.499,borde.x),smoothstep(.469,.499,borde.y));
  float cerca=1.-smoothstep(8.,26.,length(vW-cameraPosition));
  outgoingLight=mix(outgoingLight,vec3(dot(outgoingLight,vec3(.32,.51,.17))),.61)*mix(vec3(1.13,.912,.916),vec3(.924,.928,.975),azar)*(.98+.14*azar-.43*junta*cerca);
 `)
 // Acera sur y atrio. Al oriente el adoquín cede a tabletas, junto a los locales.
 pad('losa93a',0xe9d6db,128.86,-126.95,45.96,15.10,.331,3.62)
 pad('paving',0xd3cbbd,164.16,-129.95,24.64,9.10,.319,3.16)
 pad('losa93a',0xd2ada0,164.16,-134.11,24.64,.72,.323,2.85)
 for(let x=153.88;x<175;x+=3.01){
  pad('solid',0x928b80,x,-130.05,.025,7.31,.323)
 }
 // Los dos vados comparten el eje de las cebras y dejan la aproximación
 // a nivel de calzada. Las tabletas de alerta quedan sobre los descansos.
 const anchoCruce=2.50,xCruce=104.63
 const superficie=(m,color,x0,x1,z0,z1,y0,y1)=>b.face(m,[
  [x0,y1,z1],[x1,y1,z1],[x1,y0,z0],[x0,y0,z0]
 ],color,[x0/2.8,z1/2.8,x1/2.8,z1/2.8,x1/2.8,z0/2.8,x0/2.8,z0/2.8])
 const alerta=(x,z,w,y)=>{
  pad('paving',0xd1b76b,x,z,w,.397,y,1.35)
  for(let i=0;i<Math.floor(w/.148);i++)for(let j=-1;j<=1;j++){
   pad('solid',0xe2c984,x-w/2+.104+i*.148,z+j*.114,.05,.053,y+.006)
  }
 }
 for(const [zCalzada,zDescanso,pie,y] of [[-142.247,-144.487,-145.68,.324],[-134.993,-132.753,-131.434,.331]]){
  const x0=xCruce-anchoCruce/2,x1=xCruce+anchoCruce/2
  const norte=pie<zCalzada
  if(norte)superficie('paving',0xc1b7a7,x0,x1,zDescanso,zCalzada,y,.195)
  else superficie('paving',0xc1b7a7,x0,x1,zCalzada,zDescanso,.195,y)
  pad('paving',0xd9d2c4,xCruce,(pie+zDescanso)/2,anchoCruce,Math.abs(pie-zDescanso),y,2.86)
  alerta(xCruce,zDescanso+(norte?-.24:.24),anchoCruce-.16,y+.004)
 }
 // Las tapas y los sumideros quedan a ras y fuera de la huella de los vados.
 for(const [x,z] of [[108.18,-142.01],[149.84,-142.01],[107.77,-135.22],[168.52,-135.22]]){
  pad('solid',0x393e3b,x,z,.83,.33,.205)
  for(let i=-4;i<=4;i++)pad('solid',0x767670,x+i*.079,z,.024,.276,.208)
 }
 for(const [x,z,y] of [[115.43,-132.68,.337],[154.97,-131.29,.329],[119.36,-144.84,.326],[157.32,-144.6,.333]]){
  pad('solid',0x625e57,x,z,.83,.66,y)
  pad('paving',0xa9a297,x,z,.72,.55,y+.004,1.71)
  for(const k of [-1,1])pad('solid',0x565955,x+k*.214,z,.118,.036,y+.008)
 }
 // Hidrante en la esquina suroccidental de la plazoleta. Instalarlo junto a la guía deja el paso libre.
 {
  const x=101.39,z=-128.01,color=0xa32630
  const tubo=(h1,h2,r,s=r,c=color)=>b.rod('solid',c,[x,h1,z],[x,h2,z],r,s,10)
  tubo(.318,.43,.173,.15,0x76282a)
  tubo(.428,1.06,.115,.108)
  tubo(.956,1.033,.139,.14,0x81262e)
  tubo(1.031,1.122,.132,.047)
  tubo(1.116,1.16,.046,.039,0x722529)
  caja(0x6a2e2d,x,1.159,z,.062,.019,.062)
  for(let l of [-1,1]){
   b.rod('solid',color,[x,.739,z],[x+.204*l,.739,z],.092,.102,8)
   caja(0x74242b,x+.207*l,.739,z,.033,.126,.126)
  }
  b.rod('solid',color,[x,.739,z],[x,.739,z+.194],.102,.102,8)
  caja(0x8b3231,x,.739,z+.194,.159,.157,.027)
  circle(x,z,.179)
 }
 for(let [x,z] of [[106.71,-149.13],[85.19,-169.32],[85.19,-178.64],[87.24,-151.19],[104.12,-155.21]]){
  pad('grass',0x778457,x,z,1.26,2.142,.328,1.76)
  for(let k of [-1,1]){
   caja(0x999382,x+k*.669,.351,z,.091,.111,2.288)
   caja(0x999382,x,.351,z+k*1.098,1.419,.111,.084)
  }
 }
 // El sardinel de la esquina conserva su radio junto al vado.
 const giro=Math.acos((104.24-103.38)/3.82)
 const curva=(i,y)=>[104.24-3.82*Math.cos(i*giro/16),y,-131.01-3.82*Math.sin(i*giro/16)]
 for(let i=0;i<16;i++){
  const a=curva(i,.331),d=curva(i+1,.331)
  b.face('paving',[[103.38,.331,-131.01],d,a],0xe5e3de,[0,0,(d[0]-103.38)/3,(d[2]+131.01)/3,(a[0]-103.38)/3,(a[2]+131.01)/3])
  b.face('road',[[100.31,.196,-135.04],curva(i,.196),curva(i+1,.196)],0xbab9bc,[0,0,(a[0]-100.31)/5.9,(a[2]+135.04)/5.9,(d[0]-100.31)/5.9,(d[2]+135.04)/5.9])
  b.face('solid',[curva(i,.348),curva(i+1,.348),curva(i+1,.183),curva(i,.183)],0xa7a495)
  caja(0xc2bcad,(a[0]+d[0])*.5,.337,(a[2]+d[2])*.5,.326,.053,.177,(i+.5)*giro/16-Math.PI/2)
 }
 // Caneca negra al sur del hidrante con cuerpo acanalado y boca retranqueada.
 {
  const x=101.156,z=-125.782
  const aro=(a,h,r,c)=>b.rod('solid',c,[x,a,z],[x,a+h,z],r,r,14)
  aro(.322,.132,.227,0x292c2a)
  aro(.426,.718,.275,0x222928)
  for(let i=0;i<14;i++){
   const a=i*Math.PI/7
   caja(0x373b37,x+.272*Math.cos(a),.783,z+.272*Math.sin(a),.026,.685,.041,a)
  }
  aro(1.113,.081,.312,0x191f20)
  aro(1.191,.021,.257,0x313535)
  aro(1.212,.009,.194,0x101313)
  circle(x,z,.298)
 }
 // Pictograma de bicicleta pintado en la aproximación al cruce.
 const trazo=(a,d)=>{
  const dx=d[0]-a[0],dz=d[1]-a[1]
  pad('paint',0xf5eee0,101.672+(a[0]+d[0])*.5,-129.363+(a[1]+d[1])*.5,Math.hypot(dx,dz)+.019,.076,.345,1,Math.atan2(dz,dx))
 }
 for(let z of [-.586,.586]){
  const pt=i=>[-.163+.329*Math.cos(i*Math.PI/8),z+.339*Math.sin(i*Math.PI/8)]
  for(let i=0;i<16;i++)trazo(pt(i),pt(i+1))
 }
 const figura=[[-.163,.586],[.236,.139],[.229,-.379],[-.163,-.586],[.229,-.379],[-.204,.073],[-.163,.586],[-.204,.073],[.236,.139],[.381,.175]]
 for(let i=1;i<figura.length;i++)if(i!==4&&i!==7)trazo(figura[i-1],figura[i])
 trazo([.381,.044],[.381,.306])
 trazo([.229,-.379],[.416,-.326])
 trazo([.416,-.326],[.416,-.578])
 // Bicicleta de cuadro blanco apoyada en el poste de la plazoleta.
 const tubo=(a,d,r,c=0xe9e7dd)=>b.rod('solid',c,[106.19,a[1]+.173,-130.432+a[0]],[106.19,d[1]+.173,-130.432+d[0]],r,r,5)
 for(let k of [-.572,.572]){
  const rueda=i=>[k+.329*Math.cos(i*Math.PI/8),.662+.329*Math.sin(i*Math.PI/8)]
  for(let i=0;i<16;i++){
   tubo(rueda(i),rueda(i+1),.027,negro)
   if(i%2===0)tubo([k,.662],rueda(i),.004,acero)
  }
 }
 const cuadro=[[-.572,.662],[-.116,1.131],[.402,1.132],[.572,.662],[.402,1.132],[-.045,.572],[-.572,.662],[-.045,.572],[-.116,1.131],[-.137,1.247]]
 for(let i=1;i<cuadro.length;i++)if(i!==4&&i!==7)tubo(cuadro[i-1],cuadro[i],.025)
 tubo([.402,1.132],[.396,1.309],.019,negro)
 caja(negro,106.19,1.483,-130.036,.512,.035,.043)
 caja(negro,106.19,1.416,-130.587,.16,.061,.25)
 circle(106.19,-130.44,.292)
 pad('paving',0xe6e4df,128.84,-134.39,45.92,.9,.322,2.86)
 // Andén norte. La banda gris recorre los comercios de la esquina a la 14A.
 pad('paving',0xe0dcd3,127.37,-146.32,42.98,7.88,.318,3.37)
 pad('paving',0xd1cecb,106.34,-152.515,8.66,14.57,.313,3.76)
 pad('paving',0xd8d3c8,141.19,-144.21,70.62,3.28,.321,2.62)
 pad('paving',0xd1c7b7,162.75,-147.84,27.50,4.72,.326,3.08)
 pad('paving',0xbaab96,141.19,-142.79,70.62,.151,.324,2.5)
 for(let x=109.25;x<175.5;x+=3.21){
  pad('solid',0xa6a097,x,-144.21,.026,2.57,.326)
 }
 // El patio acristalado de El Corral se distingue de la línea libre del andén.
 pad('losa93a',0xc0a693,129.36,-149.03,6.31,2.53,.325,2.74)
 for(const x of [127.1,131.72]){
  caja(0x58483e,x,.997,-149.13,.695,.051,.655)
  b.rod('solid',0x474441,[x,.325,-149.13],[x,.974,-149.13],.054,.042,6)
  circle(x,-149.13,.34)
  for(const k of [-1,1]){
   caja(0x382d29,x,.773,-149.13+k*.566,.47,.051,.389)
   caja(0x504039,x,1.014,-149.13+k*.728,.445,.39,.042)
   for(const j of [-1,1])caja(0x343131,x+j*.165,.556,-149.13+k*.56,.037,.429,.339)
   circle(x,-149.13+k*.571,.24)
  }
 }
 for(let [x,z] of [[111.79,-127.22],[136.16,-128.42]]){
  pad('grass',0x71905a,x,z,1.54,1.62,.494,1.61)
  for(let k of [-1,1]){
   caja(0x9e978e,x+k*.8,.504,z,.088,.063,1.66)
   caja(0x9e978e,x,.504,z+k*.84,1.68,.063,.088)
  }
 }
 for(let k=0;k<2;k++){
  caja(k?0xc2bbaa:0xaba496,105.31+.321*k,.344+.092*k,-126.32,.352,.097,10.12)
  caja(0x736d65,105.141+.321*k,.318+.092*k,-126.32,.021,.038,10.1)
 }
 // Dos huellas de piedra dan a la calle. El recorte central de las huellas
 // deja un acceso continuo a la misma plataforma, entre las jardineras.
 const xPlaza=144.56,wPlaza=2.56,zPie=-132.746,zAlto=-129.61
 const oeste=xPlaza-wPlaza/2,oriente=xPlaza+wPlaza/2
 const tramosPlaza=[[105.785,oeste],[oriente,151.715]]
 pad('losa93a',0xe8d3dc,128.75,-125.436,45.93,8.348,.489,3.7)
 for(const [a,d] of tramosPlaza){
  const x=(a+d)*.5,w=d-a
  pad('losa93a',0xe8d3dc,x,-130.495,w,1.77,.489,3.7)
  caja(0xb3aa9a,x,.371,-131.58,w,.083,.396)
  caja(0xa69d8e,x,.447,-131.355,w,.083,.118)
  pad('solid',0x847c71,x,-131.733,w,.035,.416)
  pad('solid',0x847c71,x,-131.409,w,.035,.491)
 }
 superficie('losa93a',0xe4c8b2,oeste,oriente,zPie,zAlto,.331,.489)
 for(const x of [oeste,oriente]){
  b.rod('solid',0xb7a692,[x,.342,zPie],[x,.502,zAlto],.037,.037,5)
 }
 alerta(xPlaza,-133.002,wPlaza-.17,.336)
 const finGuia=xPlaza-wPlaza/2
 pad('paving',0xd1b76b,(105.89+finGuia)/2,-133.002,finGuia-105.89,.317,.336,1.44)
 for(const k of [-1,0,1])pad('solid',0xb89d57,(105.89+finGuia)/2,-133.002+k*.088,finGuia-105.89,.025,.341)
 // Las bancas se abren hacia la calle y dejan libre la llegada a los locales.
 for(const [x,z] of [[121.14,-125.17],[131.77,-125.13]]){
  for(let i=0;i<4;i++){
   caja(0x745342,x,.939,z+(i-1.5)*.115,2.11,.052,.092)
   caja(0x755a46,x,1.08+i*.11,z+.262,2.11,.083,.046)
  }
  for(const k of [-1,1]){
   caja(0x484946,x+k*.773,.709,z,.058,.429,.398)
   caja(0x484946,x+k*.773,1.114,z+.262,.051,.516,.048)
   circle(x+k*.773,z,.239)
  }
 }
 for(let x of [109,124.64,132.75,147.08])poste(x,-134.21)
 for(let [x,z,w] of [[116.1,-133.85,11.21],[134.9,-133.85,8.41],[108.7,-146.28,5.35],[116,-147.81,6.83],[145.88,-148.22,5.98]]){
  const n=Math.floor(w/1.48)
  for(let i=0;i<n;i++){
   const s=x-w/2+(i+.5)*w/n
   caja(0xa39d93,s,.559,z,w/n-.063,.49,.699)
   caja(0x414939,s,.849,z,w/n-.096,.14,.591)
   for(let j=0;j<4;j++){
    const m=s+(j-1.5)*.358
    circle(m,z,.314)
    for(let k of [-1,1])b.face('ash',[[m-.361,.73,z-.32*k],[m+.361,.73,z+.32*k],[m+.361,1.32,z+.23*k],[m-.361,1.32,z-.23*k]],(i+j)%2?0x82a956:0x729247)
   }
  }
 }
 // Identificación del parqueadero y luminarias negras de escala peatonal.
 b.rod('solid',0x606664,[127,.24,-145.76],[127,3.62,-145.76],.049)
 caja(negro,127,3.19,-145.76,1.1,1.19,.118,-.73)
 sign('P','#1863a5','#ffffff',126.948,3.19,-145.701,1.07,1.17,.73,'bold',.79)
 for(let [x,z] of [[106,-130.72],[117.5,-130.72],[129,-130.72],[140.5,-130.72],[111,-122.65],[122.5,-122.65],[134,-122.65]]){
  caja(negro,x,.49,z,.24,.37,.24)
  for(let k of [-1,1])caja(negro,x+k*.071,2.38,z,.058,4.13,.076)
  caja(negro,x,4.44,z,.42,.14,1.26)
  b.box('warm',0xffefc4,x,4.34,z,.376,.064,1.19)
  circle(x,z,.124)
 }
 for(let [x,z,h] of [[106.71,-149.13,7.9],[114.1,-145.33,6.19],[123.67,-147.31,5.89],[146.6,-145.68,6.86],[111.79,-127.22,4.25],[136.16,-128.42,5.4]])tree(x,z,h,'Roble')
 // Lonas tensadas entre los postes. La caída y el pliegue varían entre paños.
 const lona=(x,z0,z1,n,h,tono)=>{
  const paso=(z1-z0)/n
  for(let i=0;i<n;i++){
   const altura=h+.162*Math.sin(i*1.7)
   const pt=(k,v)=>{
    const t=k/8,onda=Math.sin(t*Math.PI)
    return [x+.235*onda+.079*Math.sin(i+8*t+v*.8),.421+v*altura-onda*(.072+.274*v)+.062*Math.cos(11*t+i),z0+paso*(i+t)]
   }
   caja(0x52585a,x-.091,altura*.5+.49,z0+i*paso,.058,altura+.26,.081)
   for(let k=0;k<8;k++)for(let j=0;j<2;j++){
    const color=j===0?tono[1]:tono[0]
    b.face('solid',[pt(k,j/2),pt(k,(j+1)/2),pt(k+1,(j+1)/2),pt(k+1,j/2)],color)
   }
   for(let k=0;k<8;k++)b.rod('solid',tono[1],pt(k,1),pt(k+1,1),.016,.016,4)
   for(let dz=.32;dz<paso;dz+=.47)circle(x+.096,z0+i*paso+dz,.23)
  }
 }
 lona(83.46,-214.08,-184.28,9,1.83,[0x6ebec2,0x60aaad])
 lona(80.48,-184.28,-154.47,9,2.18,[0xe4e4df,0xcfd0c9])
 lona(80.48,-154.47,-142.66,4,2.21,[0xe1e2de,0xc7ccca])
 caja(0x615a50,80.174,.513,-148.59,.339,.414,11.86)
 for(let z=-154.31;z< -142.73;z+=1.647)caja(0x434544,80.187,1.82,z,.074,3.086,.067)
 for(let y of [2.71,3.282])caja(0x4a4946,80.174,y,-148.59,.091,.071,11.86)
 // Terraza de obra, cimiento y pasamanos a la vista sobre la lona.
 caja(0x494848,80.08,.533,-169.49,.331,.426,30.85)
 for(let i=0;i<19;i++)caja(0x333838,80.134,1.856,-154.68-i*1.63,.056,3.16,.075)
 for(let y of [2.61,3.37])caja(0x4a4946,80.126,y,-169.39,.092,.071,30.01)
 // Ilustración original del corredor peatonal en una sola textura local.
 const c=document.createElement('canvas');c.width=1024;c.height=192
 const g=c.getContext('2d')
 g.fillStyle='#1c2128';g.fillRect(0,0,c.width,c.height)
 g.lineWidth=1.34;g.strokeStyle='#838d98'
 for(let i=0;i<48;i++){
  g.beginPath();g.moveTo(i*17,-20);g.lineTo(i*17-127,200);g.stroke()
  g.beginPath();g.moveTo(i*17-481,-20);g.lineTo(i*17+87,200);g.stroke()
 }
 // Pájaros en ascenso, mariposa y guirnalda de hojas.
 const ala=(x,y,r,a,marfil)=>{
  g.save();g.translate(x,y);g.rotate(a);g.scale(r,r)
  for(let k of [-1,1]){
   g.scale(-1,1);g.fillStyle=marfil?'#efefe7':'#df7066'
   g.strokeStyle='#141922';g.lineWidth=3.4
   g.beginPath();g.moveTo(0,6);g.bezierCurveTo(10,-23,58,-61,92,-57)
   g.quadraticCurveTo(70,9,20,12);g.bezierCurveTo(63,0,69,46,30,57)
   g.quadraticCurveTo(12,61,0,6);g.fill();g.stroke()
   for(let i=0;i<7;i++){
    g.beginPath();g.moveTo(0,5);g.quadraticCurveTo(42,-3-i*4,87-i*5,-55+i*7);g.stroke()
    g.beginPath();g.moveTo(0,5);g.quadraticCurveTo(37,11,27-i*4,55-i*3);g.stroke()
   }
   for(let i=0;i<12;i++){
    g.fillStyle=i%2?'#f6dba5':'#c13941';g.beginPath();g.arc(81-i*5.6,-64+i*2.7,2+i%3,0,Math.PI*2);g.fill()
   }
  }
  g.restore()
 }
 for(let i=0;i<8;i++)ala(43+i*94,112+45*Math.sin(i*1.75),.41+.09*(i%4),.43*Math.cos(i*1.77),true)
 ala(886,93,1.12,-.02,false)
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4
 addMat('mural15',null,{map:tex})
 caja(0x252931,80.52,1.987,-135.16,.155,3.38,15.0)
 b.face('mural15',[[80.607,.38,-142.66],[80.607,3.612,-142.66],[80.607,3.612,-127.66],[80.607,.38,-127.66]],0xffffff,[1,0,1,1,0,1,0,0])
 for(let z=-142.55;z< -127.66;z+=.49)circle(80.51,z,.249)
 // Muro bajo del predio al sur del garaje de oficinas.
 pad('paving',0xaaa295,118.32,-190.71,13.15,18.9,.301,5)
 b.box('cement',0x9a978f,112.1,1.54,-190.73,.222,2.47,18.69)
 b.box('clay',0xb69785,115.43,2.61,-185.15,6.42,4.77,7.84)
 for(let i=0;i<6;i++){
  const z=-199.41+i*2.98
  caja(0x817e76,111.94,1.553,z,.142,2.58,.186)
  for(let j=0;j<6;j++)circle(112.05,z+.495*j,.232)
 }
 for(let i=0;i<10;i++){
  const z=-196.69+.586*i
  caja(i%2?0x747976:0x646867,111.92,1.395,z,.105,2.21,.57)
  caja(0x49494b,111.838,1.395,z,.067,2.21,.036)
 }
 pad('grass',0x7d9555,88,-151,1.18,2.04,.328,1.39)
 for(let x of [86.77,86.9,87.03,87.16])caja(0x496250,x,.737,-136.12,.113,.091,2.46)
 for(let y of [.91,1.05,1.19])caja(0x496250,86.74,y,-136.12,.09,.11,2.46)
 for(let k of [-1,1]){
  caja(0xb2aea1,86.98,.469,-136.12+k*.86,.61,.456,.19)
  circle(86.98,-136.12+k*.86,.342)
 }
 for(let z of [-169.32,-178.64])tree(85.19,z,7.22,'Roble')
 tree(87.43,-131.55,11.38,'Roble')
 pad('grass',0x616342,87.43,-131.55,1.66,2.31,.354,2.12)
 pad('paving',0xd6d1c7,85.28,-135.48,5.64,4.976,.315,3.54)
 // Fustes de primer plano en ambos costados del cruce, con ramas extendidas sobre el andén.
 for(const [x,z,k] of [[87.43,-131.55,1],[102.61,-124.63,-1]]){
  const base=[x,.306,z],p=[x-.093*k,2.415,z+.09]
  b.rod('trunk',0x87705f,base,p,.379,.231,8)
  if(k<0){
   circle(x,z,.341)
   pad('grass',0x616c4a,x,z,1.276,1.428,.346,1.81)
  }
  for(let i=0;i<7;i++){
   const a=i*2.394+.536,u=Math.cos(a),v=Math.sin(a),f=i/7
   const m=[x+u*1.13,3.401+f,z+v*.913]
   const e=[x+u*3.72,4.707+f*2.18,z+v*3.68]
   b.rod('trunk',0x937966,p,m,.163,.099,6)
   b.rod('trunk',0x927561,m,e,.11,.024,5)
   for(let j of [-1,1]){
    const q=[e[0]+j*v*.974,e[1]+.78,e[2]-j*u*.974]
    b.rod('trunk',0x9f8269,m,q,.064,.021,4)
    for(let h of [0,1.52]){
     const s=2.448*Math.sin(a+h),c=2.448*Math.cos(a+h)
     const V=(r,t)=>[q[0]+r*c+u*t,q[1]+t,q[2]+r*s+v*t]
     b.face('oak',[V(-1,-1.072),V(1,-1.072),V(1,2.72),V(-1,2.72)],j<0?0x67815b:0x6f905e,[0,0,1,0,1,1,0,1])
    }
   }
  }
 }
 // Señalización horizontal del carril preferencial.
 const tipografia={
  B:['110','101','110','101','110'],U:['101','101','101','101','111'],
  S:['111','100','111','001','111'],O:['111','101','101','101','111'],
  L:['100','100','100','100','111']
 }
 for(let [texto,z] of [['BUS',-152.84],['SOLO',-149.79]]){
  for(let i=0;i<texto.length;i++)for(let y=0;y<5;y++)for(let x=0;x<3;x++){
   if(tipografia[texto[i]][y][x]==='1')pad('paint',0xd7d2c2,98.67+(i-(texto.length-1)*.5)*.618+(x-1)*.146,z+(y-2)*.438,.147,.44,.201)
  }
 }
 for(let z of [-177.6,-188.1]){
  for(let k of [-1,1]){
   pad('paint',0xd5cec0,98.74+1.46*k,z,.08,9,.199)
   pad('paint',0xd5cec0,98.74,z,.103,9.33,.199,1,.303*k)
  }
 }
}
