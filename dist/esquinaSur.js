import {T,addMat,mats} from './render.js'
import {reflejar} from './metal.js'
import {grafica} from './frentes.js'
import {retiros93} from './detalleSur.js'

// Carrera 16 y calle 93. El paño continuo y las ventanas de Carey reflejan
// la escena. Cada módulo conserva su tinte, su junta y su luz interior.
function espejo(){
 if(mats.espejoSur)return
 const vidrio=addMat('espejoSur',null,{envMap:mats.env,combine:T.MixOperation,reflectivity:.85,specular:0x253242,shininess:79},`
  vec2 juntas=vec2((vW.x-1.67)/1.44333,(vW.y-3.56)/1.642);
  float n=fract(sin(dot(floor(juntas),vec2(5.73,1.307)))*43758.);
  vec3 fondo=outgoingLight*vec3(.51,.69,.86)*(.92+.125*n);
  vec2 linea=abs(fract(juntas+.5)-.5)/max(fwidth(juntas),vec2(.0001));
  // Sólo la torre lleva la retícula continua. En Carey hay vanos sueltos.
  if(vW.x<2.)fondo*=mix(.44,1.,smoothstep(.05,.85,min(linea.x,linea.y)));
  fondo*=mix(.48,1.,smoothstep(2.5,9.4,vW.y));
  float lit=step(.855,n)*step(.91,fract(vW.y/3.3));
  outgoingLight=fondo+vec3(.42,.29,.17)*lit*timeOfDay;
 `)
 reflejar(vidrio,mats.sonda)
}

export function esquinaSur({b,solid,rod,pad,sign,circle}){
 espejo()
 retiros93({b,pad,solid,circle,sign})
 const {PI,cos,sin}=Math,negro=0x212327,gris=0x404247,metal=0x878c8d
 // En esta fachada +X apunta a la izquierda del peatón que mira al sur.
 function plano(m,c,x,y,z,w,h,r=1){
  const a=x-w/2,d=x+w/2
  b.face(m,[[a,y,z],[a,y+h,z],[d,y+h,z],[d,y,z]],c,[a/r,y/r,a/r,(y+h)/r,d/r,(y+h)/r,d/r,y/r])
 }
 function tapa(x,y,z,r,n,color){
  const p=k=>[x+r*cos(k*2*PI/n),y,z+r*sin(k*2*PI/n)]
  for(let i=0;i<n;i++)b.face('solid',[[x,y,z],p(i+1),p(i)],color)
 }
 function luz(x,y,z,w,d){
  const a=x-w/2,c=x+w/2
  b.face('warm',[[a,y,z-d/2],[c,y,z-d/2],[c,y,z+d/2],[a,y,z+d/2]],0xe5bf89)
 }
 const paramento=(c,x,y,z,w,h,d)=>solid(c,x,y+h/2,z,w,h,d)
 const arista=1.67,ancho=25.98,H=30.15
 for(let i=0;i<18;i++){
  const w=ancho/18,x=arista-(i+.5)*w
  plano('espejoSur',0x454e5a,x,.286,11.75,w,H-.286)
  for(let j=1;j<9;j++){
   const y=3.56+j*3.284
   if((i*11+j*7)%13<2){
    solid(negro,x,y-.17,11.664,w-.082,.32,.088)
    solid(0x5b6871,x,y-.105,11.611,w-.052,.235,.043)
    solid(negro,x,y-.24,11.588,w-.047,.038,.058)
   }
  }
 }
 for(let j=0;j<17;j++){
  const y=3.56+j*1.642
  if(j===0||j===8)solid(negro,arista-ancho/2,y,11.69,ancho,.086,.038)
 }
 // Junta lateral, alero del garaje y portón negro enrollable.
 paramento(negro,1.622,.2,12.176,.095,H-.2,.863)
 paramento(0x313035,4.13,.25,11.56,4.93,4.32,.58)
 for(let i=0;i<16;i++)plano('solid',negro,1.72+i*.302,.28,11.259,.016,4.26)
 paramento(0x1b1c20,-1.41,.232,11.51,5.76,3.265,.37)
 paramento(0x101214,-2.08,.26,11.29,4.32,2.424,.073)
 // La ranura superior recibe las lamas. Guías, dintel y perfil inferior
 // se leen de cerca sin crear una caja completa para cada lama.
 solid(0x15181b,-2.08,2.79,11.159,4.487,.214,.358)
 solid(0x494d50,-2.08,2.718,10.984,4.477,.044,.077)
 solid(0x393d3f,-2.08,.361,11.185,4.26,.083,.129)
 for(let i=0;i<34;i++){
  const y=.3+i*.068
  plano('solid',[0x191d20,i%7?0x3a3d41:0x525358,i%7?0x3a3d41:0x525358,0x191d20],-2.08,y,11.23,4.267,.047)
 }
 for(const x of [-4.29,.14,1.14])paramento(gris,x,.25,11.238,.11,2.62,.178)
 for(const x of [-4.186,.038])paramento(0x636463,x,.318,11.164,.036,2.39,.079)
 paramento(0x24272a,.65,.28,11.25,.865,2.3,.062)
 for(let j=0;j<7;j++)plano('solid',0x424548,.65,1.927+j*.061,11.211,.561,.021)
 solid(0x15171a,.667,2.697,11.146,1.12,.198,.385)
 luz(.667,2.591,11.079,.51,.08)
 solid(0x606568,1.124,1.597,11.117,.154,.278,.112)
 plano('solid',negro,1.124,1.503,11.052,.115,.159)
 plano('solid',0x79b895,1.124,1.594,11.04,.065,.026)
 solid(metal,.344,1.113,11.191,.206,.036,.021)
 solid(0x777574,-.95,2.46,11.221,.233,.188,.066)
 for(const x of [-3.56,-1.02])solid(0xe3ac48,x,.34,11.21,.218,.043,.018)
 paramento(0x1a1b22,-14.34,.23,11.251,4.97,5.68,.876)
 // Vestíbulo de doble altura y dos hojas de cristal en el centro.
 plano('glass',0x536272,-14.34,2.862,10.792,4.54,2.812)
 for(const k of [-1,1]){
  plano('steel',0x434e54,-14.34+k*.594,.339,10.722,1.188,2.49)
  plano('glass',0x465965,-14.34+k*1.729,.339,10.787,1.082,2.49)
  paramento(negro,-14.34+k*1.187,.32,10.682,.058,2.537,.128)
  paramento(0x373a3b,-14.34+k*2.35,.32,10.611,.164,5.574,.542)
  plano('solid',0xa3a9a8,-14.34+k*.594,1.391,10.71,1.15,.071)
  paramento(0x323436,-14.34+k*2.326,.321,10.573,.229,.28,.587)
  luz(-14.34+k*1.53,2.718,10.287,.503,.116)
 }
 for(const x of [-16.604,-14.34,-12.076])paramento(negro,x,.32,10.682,.054,5.35,.094)
 solid(gris,-14.34,2.84,10.735,4.55,.09,.092)
 solid(negro,-14.34,2.816,10.357,4.55,.18,.846)
 solid(0x656a6c,-14.34,2.853,9.933,4.633,.044,.086)
 solid(0x676c6b,-14.34,.341,10.561,4.6,.06,.47)
 for(const x of [-14.51,-14.17]){
  b.box('steel',0xb3b9b8,x,1.57,10.611,.042,.92,.055)
  for(let y of [1.187,1.953])solid(metal,x,y,10.675,.037,.039,.107)
 }
 for(let x=-24;x<6.4;x+=.54)circle(x,11.57,.295)

 // Jardineras bajas con filodendros y palmas de fuste fino.
 function palma(x,z,h){
  const c=0x7e7055
  rod(c,[x,.39,z],[x+.058,h,z],.079,.043,8)
  // La nervadura recoge más luz que las puntas. El arco y el color
  // son continuos en cada hoja, incluso en la vista desde la calzada.
  for(let i=0;i<11;i++){
   const a=i*2.4+.73*x,u=cos(a),v=sin(a),r=.63+(i%4)*.172
   const p=(d,t,y)=>[x+.058+d*r*u-t*v,h+y,z+d*r*v+t*u]
   const final=i%3===1?.59:-.36-i%4*.14
   const f=t=>t*final+(1.935+.32*sin(i+x))*t*(1-t)
   const vena=[0x7a9043,0x536f31,0x91a858,0x697f3a][i%4]
   for(let j=0;j<4;j++){
    const d=j*.25,e=d+.25,w=.127*sin(PI*d)+.009,W=.127*sin(PI*e)+.009
    for(const k of [-1,1]){
     const borde=(t,b)=>p(t+b*.79,k*b,f(t)-b*(.84+.225*k))
     const puntos=[p(d,0,f(d)),borde(d,w),borde(e,W),p(e,0,f(e))]
     const color=[vena,0x334d2c,0x415b30,j===3?0x587336:vena]
     b.face('solid',puntos,color)
     b.face('solid',puntos.reverse(),color.reverse())
    }
   }
  }
 }
 for(const [x,w] of [[4.45,6.37],[-8.19,7.19],[-19.36,4.46]]){
  solid(0xc1beba,x,.46,9.61,w,.32,3.74)
  solid(0x73736e,x,.37,7.733,w-.07,.085,.027)
  solid(0xd0ccc2,x,.591,7.766,w+.034,.069,.139)
  for(let j=1;j<5;j++)plano('solid',0x85847b,x+w*(j/5-.5),.331,7.711,.019,.223)
  pad('grass',0x324127,x,9.61,w-.1,3.61,.625)
  for(let j=0;j<w-.45;j+=.46){
   const X=x-w/2+.24+j,Z=8.19+.38*sin(j*7.24)
   circle(X,8.04,.37)
   for(let k=0;k<5;k++){
    const a=k*2.32+j,r=.96+.37*cos(j),dx=r*cos(a),dz=r*sin(a),h=1.28+.39*sin(j*4.1+k)
    b.face('ash',[[X-dx,.57,Z-dz],[X+dx,.57,Z+dz],[X+dx*.82,h+.46,Z+dz*.82],[X-dx*.82,h+.46,Z-dz*.82]],k%2?0x829c5f:0x94ae71)
   }
  }
 }
 for(const [x,z,h] of [[4.67,8.85,3.45],[-5.61,8.82,2.73],[-8.43,9.19,3.02],[-10.43,8.89,2.67],[-19.3,9.46,3.21]])palma(x,z,h)
 // Carey. Tres hileras de vanos en la arcilla y un acceso entre pilares.
 const X=15.43,W=15.71
 paramento(0xab7257,X,3.83,10.48,W,9.16,2.44)
 plano('clay',0xf9e6d7,X,3.83,9.238,W,9.16,1.88)
 b.face('clay',[[7.56,3.83,9.25],[7.56,3.83,38],[7.56,12.98,38],[7.56,12.98,9.25]],0xf5dfd3,[0,0,15,0,15,4.81,0,4.81])
 for(let i=0;i<3;i++){
  const y=4.63+i*2.93
  for(const x of i===2?[8.98,10.56,12.14,13.72,15.3,16.88,18.46,20.04,21.62]:[9.69,13.29,15.66,19.83]){
   const w=i===2?1.07:1.66,h=i===2?1.56:1.77
   plano('solid',0x372929,x,y-.052,9.21,w+.114,h+.101)
   plano('espejoSur',0x859199,x,y,9.199,w,h)
   solid(0xc29177,x,y-.042,9.163,w+.13,.077,.129)
   if(i!==2){
    solid(0x56565a,x,y+.66,9.169,w,.042,.046)
    solid(0x56565a,x,y+.83,9.167,.044,h,.045)
    for(const y0 of [.17,.39])solid(metal,x,y+y0,9.11,w,.027,.041)
   }
  }
  for(let k=0;k<9;k++){
   const z=11.65+2.96*k
   b.face('glass',[[7.53,y,z],[7.53,y,z+1.54],[7.53,y+1.69,z+1.54],[7.53,y+1.69,z]],0x46505b)
   b.face('solid',[[7.51,y,z+.742],[7.51,y,z+.79],[7.51,y+1.69,z+.79],[7.51,y+1.69,z+.742]],negro)
   b.face('solid',[[7.499,y-.053,z-.067],[7.499,y-.053,z+1.607],[7.499,y+.028,z+1.607],[7.499,y+.028,z-.067]],0x99664c)
  }
 }
 for(let y of [3.84,10.14,12.88,13.05])solid(y<12?0x936348:gris,X,y,9.186,W,.119,.249)
 paramento(0x553d39,X,.21,9.96,W,3.62,.89)
 for(let x of [8.42,10.78,13.79,16.53,21.46])paramento(0x985b42,x,.32,9.56,.55,3.57,.97)
 for(const x of [9.59,12.25,15.16,18.96]){
  const w=x===18.96?3.58:1.91
  plano('glass',x===12.25?0x43372e:0x685f56,x,.495,9.458,w,2.89)
  for(let k of [-1,1])paramento(0x43342f,x+k*(w/2-.023),.444,9.401,.055,2.994,.126)
  solid(0x473832,x,2.703,9.41,w,.079,.123)
  solid(0x744d3f,x,.449,9.324,w,.187,.283)
 }
 // Las letras pertenecen al dintel. El umbral remata a la altura de
 // la cuarta huella y las dos manijas quedan ancladas a las hojas.
 solid(0x815744,12.24,3.099,9.216,2.391,.921,.48)
 solid(0xab7f6a,12.24,3.094,8.965,2.312,.841,.054)
 grafica(sign('Carey','#ab7f6a','#49271e',12.24,3.074,8.917,2.33,.86,PI,'italic',.73),null,(g,w,t)=>{
  g.shadowColor='#764d3e';g.shadowOffsetX=2;g.shadowOffsetY=2
  t('Carey',w*.493,50,78,'#35221f',w*.894,'italic','Georgia,serif')
 })
 paramento(0x352c28,12.25,.743,9.411,.046,1.994,.119)
 solid(0x5e493f,12.25,.766,9.372,1.931,.068,.353)
 luz(12.25,2.628,9.167,1.577,.107)
 for(const k of [-1,1]){
  const x=12.25+k*.134
  b.box('steel',0xc49e6f,x,1.702,9.294,.04,.706,.047)
  for(let y of [1.394,2.009])solid(0x987352,x,y,9.373,.033,.038,.16)
 }
 for(let i=0;i<4;i++){
  const y=.356+i*.115,z=8.04+i*.168,d=2.61-.338*i
  solid(0xb3907e,12.29,y,z,3.89,.12,d)
  solid(0x88614f,12.29,y+.028,z-d/2,3.91,.029,.044)
  pad('paving',0xe5c8ae,12.29,z,3.872,d-.04,y+.063,2.18)
 }
 for(let x=7.8;x<23;x+=.54)circle(x,9.43,.296)

 // Andenes de granito, cruces suaves y bahía accesible. No hay cebra en esta T.
 for(let j=-22;j<=23;j++)for(let k=0;k<3;k++){
  const x=j*1.05,z=5.1+k*2.59+x*.01
  if(k===0&&j>=-4&&j<=1){pad('cement',0xcccacc,x,5.94,1.049,.94,.318,3.44);continue}
  pad('cement',j>=8?0xb88873:0xcecacc,x,z,1.048,2.59,.317,2.64)
  if(k===0||j>=2||j<=-5)pad('solid',0x878686,x-.524,z,.01,2.57,.32)
 }
 for(let j=-5;j<6;j++){
  const x=j+.5
  if(x>1.5||x< -4.5)solid(0xc3c2bc,x,.249,3.92+x*.01,.989,.156,.237)
 }
 for(let x=-4.725;x<1.45;x+=1.575){
  const a=x,bx=x+1.574
  b.face('cement',[[a,.19,3.77],[a,.325,5.48],[bx,.325,5.48],[bx,.19,3.77]],0xbcbdbc)
 }
 // Canal de desagüe a ras del borde y estrías en la pendiente del vado.
 pad('solid',0x383a39,-1.575,5.589,6.3,.19,.328)
 for(let j=0;j<52;j++)pad('solid',j%4?0x777974:0x868781,1.513-j*.121,5.589,.052,.18,.335)
 for(let j=0;j<10;j++){
  const z=3.884+j*.159,y=.196+(z-3.77)*.135/1.71
  pad('solid',0x63645e,-1.575,z,6.266,.022,y)
 }
 for(let j=0;j<5;j++){
  const z=5.72+1.093*j
  pad('solid',0x777872,-1.613,z,5.734,.023,.324)
 }
 for(let x=-16;x<18;x+=2)pad('paint',0xa7a6a1,x,1.47+x*.011,1.91,.073,.201,2,.011)
 for(let x of [4.13,9.73])pad('paint',0xd6d5ce,x,2.65,.113,2.36,.207)
 pad('paint',0xb49749,6.65,2.61,1.94,1.31,.206)
 // Pictograma continuo sin el solapamiento de las piezas de pintura.
 const rueda=(a,r)=>[6.845+r*cos(a),.213,2.423+r*sin(a)]
 for(let k=0;k<17;k++){
  const a=2.94+k*.314,d=a+.314
  b.face('paint',[rueda(a,.336),rueda(d,.336),rueda(d,.413),rueda(a,.413)],0x524b40)
 }
 pad('paint',0x524b40,6.768,2.716,.103,.617,.216,1,.215)
 pad('paint',0x524b40,6.477,2.458,.593,.105,.217)
 pad('paint',0x524b40,6.584,2.715,.378,.081,.219)
 pad('paint',0x524b40,6.112,2.294,.104,.456,.219,1,-.44)
 pad('paint',0x524b40,5.954,2.103,.196,.083,.221)
 const cabeza=a=>[6.673+.117*cos(a),.222,3.072+.117*sin(a)]
 for(let k=0;k<10;k++)b.face('paint',[[6.673,.222,3.072],cabeza((k+1)*PI/5),cabeza(k*PI/5)],0x524b40)
 for(const k of [-1,1]){
  const x=k*3.52
  for(let j=0;j<4;j++)pad('paving',0xe4d4ca,x+k*2.1,-5.12-j*1.82,4.27,1.818,.326,2.76)
  for(let j=0;j<6;j++){
   const a=(j+.5)*PI/12
   solid(0xbbb6a9,k*(5.55-2.03*cos(a)),.23,-6+2.03*sin(a),.166,.195,.54,k*a)
  }
 }
 // PARE octogonal descolorido, doble papelera y armario de servicios.
 rod(metal,[-4.01,.25,-5.78],[-4.01,2.62,-5.78],.044)
 const vertice=(k,z)=>[-4.01+.425*cos(PI*(k+.5)/4),2.47+.425*sin(PI*(k+.5)/4),z]
 for(let k=0;k<8;k++){
  b.face('solid',[[-4.01,2.47,-5.82],vertice(k,-5.82),vertice(k+1,-5.82)],0x999c9b)
  b.face('solid',[vertice(k,-5.82),vertice(k,-5.852),vertice(k+1,-5.852),vertice(k+1,-5.82)],metal)
 }
 grafica(sign('PARE','#ab5949','#ead4bf',-4.01,2.47,-5.855,.858,.858,PI),null,(g,w,t)=>{
  for(const [r,color] of [[49.5,'#f3eddb'],[45.6,'#b33930']]){
   g.beginPath()
   for(let k=0;k<8;k++){
    const a=PI*(k+.5)/4
    g.lineTo(w/2+r*cos(a),50+r*sin(a))
   }
   g.closePath();g.fillStyle=color;g.fill()
  }
  t('PARE',w/2,52,28,'#fff5df',w*.771)
 })
 for(let y of [2.284,2.596])solid(0x696e6e,-4.01,y,-5.814,.286,.046,.039)
 circle(-4.01,-5.78,.062)
 for(const z of [-12.95,-12.36]){
  const x=4.03
  b.rod('steel',metal,[x,.535,z],[x,1.137,z],.239,.239,14)
  rod(0x323438,[x,1.014,z],[x,1.125,z],.244,.244,14)
  tapa(x,1.127,z,.239,14,negro)
  b.rod('steel',0xbfc1ba,[x,1.266,z],[x,1.318,z],.263,.187,14)
  tapa(x,1.318,z,.187,14,0x918f89)
  rod(metal,[x,.32,z-.257],[x,1.293,z-.257],.027)
  circle(x,z,.265)
 }
 solid(0x595c58,3.91,1.134,-8.81,.46,1.608,1.32)
 solid(0x323237,3.91,1.963,-8.81,.52,.061,1.39)
 solid(0x454944,3.91,.401,-8.81,.51,.167,1.382)
 for(let k of [-1,1]){
  const z=-8.81+k*.324
  solid(0x696e68,3.678,1.208,z,.032,1.394,.627)
  solid(0x333634,3.642,1.231,-8.81+k*.106,.051,.207,.06)
  for(let j=0;j<7;j++){
   const y=.622+j*.047
   b.face('solid',[[3.641,y,z-.215],[3.641,y,z+.215],[3.661,y+.027,z+.215],[3.661,y+.027,z-.215]],0x333736)
  }
 }
 circle(3.91,-8.81,.57)
 pad('solid',0x262627,-3.11,-7.19,.77,.67,.209)
 for(let j=0;j<7;j++)solid(0x747372,-3.43+j*.109,.216,-7.19,.047,.023,.66)
 rod(0x605e5b,[-2.18,.183,-.31],[-2.18,.207,-.31],.32,.32,15)
 rod(0x424140,[-2.18,.207,-.31],[-2.18,.211,-.31],.257,.257,15)
 tapa(-2.18,.207,-.31,.32,15,0x605e5b)
 tapa(-2.18,.211,-.31,.257,15,0x424140)
 for(const [x,z] of [[6.43,5.55],[-7.02,5.62]]){
  rod(0x91918d,[x,.29,z],[x-.214,9.47,z],.163,.096,9)
  rod(0xb6573a,[x-.053,2.48,z],[x-.056,2.612,z],.165)
  solid(gris,x-.214,9.32,z,1.29,.085,.119)
  circle(x,z,.18)
 }
 for(let k=0;k<6;k++)for(let j=0;j<8;j++){
  const p=t=>[-35+8.42*t,5.38+.34*k-.155*sin(t*2.0+k*.2),5.34+.096*k]
  rod(0x313233,p(j),p(j+1),.014,.014,4)
 }
}

