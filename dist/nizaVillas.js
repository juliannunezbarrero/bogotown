// Niza / Las Villas, al oriente de la Av. Las Villas (Carrera 58) entre la
// Av. Calle 127 y la Calle 131. Cada fachada se apoya en la huella catastral
// del predio, que conserva su colisión. Colores, pisos, avisos y modulación
// según fotos de calle (feb. 2025, jun. 2025 y mar. 2024) para lo fiel y lo aproximado.
const {hypot,atan2,floor,ceil,min,max,round,PI,cos,sin}=Math

const conjunto=new Set([2213074478,2213074479,2213074480,2213074481,2213074482,2213074483,2213074484,2213074485])
const bavaria=1312521987,colpatria=1463694010,torreNorte=1967052317,terpel=2213070378
const reemplazos={
 '-14_-11':[2213074447,2213074448,2213074449,2213074450,2213074451,2213074452,2213074453,2213074454,2213074455,...conjunto],
 '-14_-12':[2213070402,2213070403,2213070404,2213070405,2213070406,2213070407,2213070408,2213070409,2213070433,2213070434,2213070435,2213070436,2213070437,terpel],
 '-10_-10':[bavaria,colpatria,torreNorte]
}
export const celdasNizaVillas=['-14_-11','-14_-12','-10_-10','-12_-14','-12_-13']
export function sustituye(id,sector){return reemplazos[sector]?.includes(id)??false}

// Geometría local: u a lo largo del borde, v hacia afuera de la huella.
const cruz=([x,z],[a,b],[c,d])=>(a-x)*(d-z)-(b-z)*(c-x)
const area=q=>q.reduce((s,r,i)=>s+cruz(q[0],r,q[(i+1)%q.length]),0)
const media=q=>q.reduce(([x,z],r)=>[x+r[0]/q.length,z+r[1]/q.length],[0,0])
function eje(a,b){const l=hypot(b[0]-a[0],b[1]-a[1]);return {a,l,dx:(b[0]-a[0])/l,dz:(b[1]-a[1])/l}}
const p=(e,u,v=0)=>[e.a[0]+e.dx*u+e.dz*v,e.a[1]+e.dz*u-e.dx*v]
const orienta=q=>area(q)>0?q:[...q].reverse()
const lados=q=>orienta(q).map((a,i,r)=>eje(a,r[(i+1)%r.length])).filter(e=>e.l>.05)
const sector=q=>floor((q[0]+128)/256)+'_'+floor((q[1]+243)/256)
// Borde más largo cuya normal exterior mira hacia (tx,tz).
function frente(q,tx,tz,bordes=lados(q)){
 let mejor=null,puntaje=-Infinity
 for(const e of bordes){
  const s=(e.dz*tx-e.dx*tz)*min(e.l,12)
  if(s>puntaje){puntaje=s;mejor=e}
 }
 return mejor
}
function util(b,h){
 const pos=([x,z],y)=>[x,y-h(x,z),z]
 const piso=(q,y=0)=>h(...q)+y
 // Triangulación en abanico: las plantas usadas aquí son convexas o casi.
 function plano(q,cota,c,m='solid'){
  const r=area(q)>0?[...q].reverse():q
  for(let i=1;i+1<r.length;i++){
   const t=[r[0],r[i],r[i+1]]
   b.face(m,t.map(s=>pos(s,cota(s))),c,t.flatMap(([x,z])=>[x*.25,z*.25]))
  }
 }
 function cara(e,q,v,c,m='solid',s=.4){
  const t=area(q)>0?[...q].reverse():q
  b.face(m,t.map(([u,y])=>pos(p(e,u,v),y)),c,t.flatMap(([u,y])=>[u*s,y*s]))
 }
 function franja(e,u,w,y,alto,v,c,m,s){
  if(w>.015&&alto>.015)cara(e,[[u,y],[u+w,y],[u+w,y+alto],[u,y+alto]],v,c,m,s)
 }
 function bloque(e,u,v,y,w,d,alto,c,m='solid'){
  const [x,z]=p(e,u,v)
  b.box(m,c,x,y+alto/2-h(x,z),z,w,alto,d,atan2(e.dz,e.dx))
 }
 function barra(a,c,ya,yb,r,color,s=r){if(hypot(a[0]-c[0],a[1]-c[1],ya-yb)>1e-4)b.rod('solid',color,pos(a,ya),pos(c,yb),r,s,5)}
 function cuerpo(q,y,c,azotea,m='solid',s=.4){
  for(const e of lados(q)){
   const pasos=ceil(e.l/5)
   for(let i=0;i<pasos;i++){
    const a=p(e,e.l*i/pasos),z=p(e,e.l*(i+1)/pasos),u0=e.l*i/pasos,u1=e.l*(i+1)/pasos
    b.face(m,[pos(z,piso(z,-.35)),pos(a,piso(a,-.35)),pos(a,y),pos(z,y)],c,[u1*s,0,u0*s,0,u0*s,y*s*.1,u1*s,y*s*.1])
   }
  }
  plano(q,()=>y,azotea)
 }
 return {b,pos,piso,plano,cara,franja,bloque,barra,cuerpo }
}

// Atlas de rótulos: tipografía del sistema y logotipos trazados a mano según
// Fotos de calle. Cada aviso conserva su proporción física (asp = ancho/alto).
const texto=(g,t,x,y,fuente,color,ancho,alinear='center')=>{
 g.font=fuente;g.fillStyle=color;g.textAlign=alinear;g.textBaseline='middle'
 const m=g.measureText(t).width||1,s=ancho&&m>ancho?ancho/m:1
 g.save();g.translate(x,y);g.scale(s,1);g.fillText(t,0,0);g.restore()
}
const marco=(g,w,h,c,lw)=>{g.strokeStyle=c;g.lineWidth=lw;g.strokeRect(lw/2,lw/2,w-lw,h-lw)}
const fondo=(g,w,h,c)=>{g.fillStyle=c;g.fillRect(0,0,w,h)}
const disco=(g,x,y,r,c)=>{g.beginPath();g.arc(x,y,r,0,2*PI);g.fillStyle=c;g.fill()}
const anillo=(g,x,y,r,c,lw)=>{g.beginPath();g.arc(x,y,r,0,2*PI);g.strokeStyle=c;g.lineWidth=lw;g.stroke()}
const carteles={
 quei:[5.4,(g,w,h)=>{
  texto(g,'Da Quei Matti',w/2,h*.36,`900 ${h*.52}px "Arial Rounded MT Bold","Trebuchet MS",Arial`,'#f6f1e8',w*.97)
  texto(g,'FORNO  A  LEGNA',w*.66,h*.82,`800 ${h*.2}px Arial`,'#f1ebdf',w*.5)
 }],
 dqm:[.62,(g,w,h)=>{
  const c='#f3eee4';anillo(g,w/2,w*.5,w*.36,c,w*.06)
  texto(g,'DQM',w/2,w*.52,`900 ${w*.3}px "Arial Rounded MT Bold",Arial`,c,w*.6)
  g.fillStyle=c;g.fillRect(w*.04,w*.9,w*.92,w*.035)
  for(const [x,r] of [[.36,.07],[.5,.09],[.64,.07]]){g.fillRect(w*x-w*.02,w*.93,w*.04,h-w*1.15);disco(g,w*x,h-w*.16,w*r,c)}
 }],
 universal:[1,(g,w,h)=>{
  disco(g,w/2,h/2,w*.49,'#f8f4ef');anillo(g,w/2,h/2,w*.4,'#c99c3d',w*.025)
  for(let i=0;i<14;i++){const a=-1.1+i*.17;disco(g,w/2+w*.44*cos(a),h/2+w*.44*sin(a),w*(.008+.006*(i%3)),'#c99c3d')}
  texto(g,'Universal',w/2,h*.48,`italic 600 ${w*.2}px "Snell Roundhand","Brush Script MT",Georgia`,'#b98a2e',w*.72)
  texto(g,'BEAUTY  CENTER',w/2,h*.64,`600 ${w*.045}px Arial`,'#b98a2e',w*.4)
 }],
 sashimi:[4.6,(g,w,h)=>{
  fondo(g,w,h,'#1f4a3a');marco(g,w,h,'#c9b98a',h*.04)
  texto(g,'WOK · SUSHI · TEPPANYAKI',w*.2,h*.16,`700 ${h*.11}px Arial`,'#e9dfc4',w*.3,'left')
  texto(g,'SASHIMI',w*.43,h*.55,`900 ${h*.42}px Arial`,'#f8f4ea',w*.46,'right')
  texto(g,'ROLL',w*.57,h*.55,`900 ${h*.42}px Arial`,'#f8f4ea',w*.3,'left')
  disco(g,w*.5,h*.55,h*.25,'#2b2420');anillo(g,w*.5,h*.55,h*.2,'#b8863f',h*.06);disco(g,w*.5,h*.55,h*.08,'#e8d9b8')
  texto(g,'ORIENTAL FOOD DELIVERY',w*.78,h*.87,`700 ${h*.1}px Arial`,'#e9dfc4',w*.3)
  texto(g,'Sujo',w*.9,h*.2,`italic 700 ${h*.16}px Georgia`,'#d0303a',w*.1)
 }],
 sashimiLogo:[1,(g,w,h)=>{
  disco(g,w/2,h/2,w*.49,'#151515');anillo(g,w/2,h/2,w*.43,'#f2f2f2',w*.03)
  g.beginPath();g.ellipse(w/2,h*.46,w*.2,w*.13,0,0,2*PI);g.fillStyle='#f4f1ea';g.fill()
  disco(g,w*.43,h*.45,w*.03,'#151515');disco(g,w*.57,h*.45,w*.03,'#151515');disco(g,w/2,h*.36,w*.035,'#d0303a')
  texto(g,'SASHIMI',w/2,h*.7,`800 ${w*.1}px Arial`,'#f4f1ea',w*.5)
 }],
 barberia:[5.2,(g,w,h)=>{
  const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#5a3a26');gr.addColorStop(1,'#3b2518')
  g.fillStyle=gr;g.fillRect(0,0,w,h);marco(g,w,h,'#d8c79d',h*.07);marco(g,w,h,'#3b2518',h*.03)
  texto(g,'1ª BARBERÍA',w/2,h*.55,`900 ${h*.62}px Georgia`,'#efe2bf',w*.86)
 }],
 barberman:[.8,(g,w,h)=>{
  fondo(g,w,h,'#f2f0e6')
  for(let i=0;i<24;i++){g.beginPath();g.moveTo(w/2,h/2);g.arc(w/2,h/2,h,i*PI/12,i*PI/12+PI/24);g.fillStyle='#2f8a45';g.fill()}
  disco(g,w/2,h*.47,w*.38,'#1f2a24');anillo(g,w/2,h*.47,w*.34,'#e8d9a8',w*.02)
  g.beginPath();g.ellipse(w/2,h*.4,w*.13,w*.16,0,0,2*PI);g.fillStyle='#e8c9a6';g.fill()
  g.fillStyle='#2b1d14';g.fillRect(w*.37,h*.26,w*.26,w*.08)
  texto(g,'BARBERMAN',w/2,h*.62,`900 ${w*.12}px Georgia`,'#e8d9a8',w*.62)
 }],
 cerveza:[9,(g,w,h)=>{
  fondo(g,w,h,'#2a221c')
  for(const [t,x] of [['BEER',.16],['SNACKS',.5],['COCKTAILS',.84]])texto(g,t,w*x,h*.55,`italic 900 ${h*.62}px Arial`,'#efe2bf',w*.28)
 }],
 servientrega:[5,(g,w,h)=>{
  fondo(g,w,h,'#178a42');g.fillStyle='#f5f8f3';g.fillRect(0,h*.86,w,h*.14)
  anillo(g,h*.6,h*.45,h*.28,'#f5f8f3',h*.08)
  texto(g,'SERVIENTREGA',w*.6,h*.45,`italic 900 ${h*.5}px Arial`,'#f5f8f3',w*.64)
 }],
 juguetes:[2.6,(g,w,h)=>{
  fondo(g,w,h,'#c71f2a');marco(g,w,h,'#e8b738',h*.05)
  texto(g,'JUGUETERÍA',w*.4,h*.24,`900 ${h*.26}px Arial`,'#ffd43b',w*.62)
  texto(g,'Mejor Calidad',w*.4,h*.53,`italic 800 ${h*.16}px Arial`,'#ffffff',w*.6)
  texto(g,'Mejores Precios',w*.4,h*.78,`italic 800 ${h*.16}px Arial`,'#ffd43b',w*.62)
  const col=['#2f7de1','#ffd43b','#34b04a','#f08a24']
  for(let i=0;i<6;i++){g.fillStyle=col[i%4];g.fillRect(w*(.76+(i%2)*.1),h*(.14+floor(i/2)*.26),w*.08,h*.2)}
 }],
 ajoo:[9.5,(g,w,h)=>{
  texto(g,'COCINA',w*.27,h*.58,`800 ${h*.5}px Arial`,'#2c241d',w*.3)
  texto(g,'OCAÑERA',w*.75,h*.58,`800 ${h*.5}px Arial`,'#2c241d',w*.36)
  g.beginPath();g.moveTo(w*.5,h*.04);g.bezierCurveTo(w*.54,h*.3,w*.57,h*.45,w*.56,h*.7);g.bezierCurveTo(w*.555,h*.98,w*.445,h*.98,w*.44,h*.7)
  g.bezierCurveTo(w*.43,h*.45,w*.46,h*.3,w*.5,h*.04);g.fillStyle='#fbfaf6';g.fill();g.strokeStyle='#2c241d';g.lineWidth=h*.04;g.stroke()
  texto(g,'AJOO',w*.5,h*.56,`900 ${h*.17}px Arial`,'#2c241d',w*.09);texto(g,'LINDO',w*.5,h*.76,`900 ${h*.17}px Arial`,'#2c241d',w*.09)
 }],
 glam:[3.3,(g,w,h)=>{
  fondo(g,w,h,'#0f6a59');marco(g,w,h,'#d6b25d',h*.035)
  const gr=g.createLinearGradient(0,h*.2,0,h*.8);gr.addColorStop(0,'#f2d88f');gr.addColorStop(1,'#b8862f')
  texto(g,'Glam Hair',w*.55,h*.53,`italic 700 ${h*.6}px "Snell Roundhand","Brush Script MT",Georgia`,gr,w*.72)
  for(const x of [.1])g.strokeStyle='#d6b25d',g.lineWidth=h*.03,g.strokeRect(w*x-h*.14,h*.36,h*.28,h*.28)
 }],
 arriendo:[.85,(g,w,h)=>{
  fondo(g,w,h,'#f5d22e');marco(g,w,h,'#c0272d',w*.03)
  texto(g,'SE',w/2,h*.13,`900 ${h*.13}px Arial`,'#c0272d',w*.8);texto(g,'ARRIENDA',w/2,h*.28,`900 ${h*.13}px Arial`,'#c0272d',w*.9)
  texto(g,'310',w/2,h*.5,`900 ${h*.2}px Arial`,'#7c1b1f',w*.8);texto(g,'320',w/2,h*.7,`900 ${h*.2}px Arial`,'#7c1b1f',w*.8)
  texto(g,'4424',w/2,h*.88,`900 ${h*.16}px Arial`,'#7c1b1f',w*.8)
 }],
 dentisalud:[4.4,(g,w,h)=>{
  fondo(g,w,h,'#f8f8f6')
  g.beginPath();g.moveTo(w*.03,h*.62);g.quadraticCurveTo(w*.1,h*.2,w*.2,h*.42);g.quadraticCurveTo(w*.1,h*.36,w*.03,h*.62);g.fillStyle='#2b5fa8';g.fill()
  texto(g,'Denti',w*.4,h*.48,`800 ${h*.46}px Arial`,'#5f6266',w*.3,'right');texto(g,'Salud',w*.41,h*.48,`800 ${h*.46}px Arial`,'#2b5fa8',w*.4,'left')
 }],
 bubec:[3.6,(g,w,h)=>{
  fondo(g,w,h,'#f4b9d0')
  texto(g,'C O S M É T I C O S',w/2,h*.2,`600 ${h*.17}px Arial`,'#2c2c2c',w*.62)
  texto(g,'BuBec',w/2,h*.64,`900 ${h*.54}px Arial`,'#232323',w*.75)
 }],
 market:[3.4,(g,w,h)=>{
  fondo(g,w,h,'#fafaf8');marco(g,w,h,'#d9d9d6',h*.03)
  g.strokeStyle='#d0262b';g.lineWidth=h*.05;g.beginPath();g.moveTo(w*.03,h*.25);g.lineTo(w*.07,h*.25);g.lineTo(w*.1,h*.62);g.lineTo(w*.22,h*.62);g.lineTo(w*.24,h*.34);g.lineTo(w*.08,h*.34);g.stroke()
  disco(g,w*.12,h*.75,h*.06,'#d0262b');disco(g,w*.2,h*.75,h*.06,'#d0262b')
  for(const [x,c] of [[.12,'#2f7de1'],[.16,'#ffd43b'],[.2,'#34b04a']]){g.fillStyle=c;g.fillRect(w*x-h*.06,h*.16,h*.12,h*.18)}
  texto(g,'Market',w*.52,h*.48,`italic 900 ${h*.48}px Arial`,'#1f63c6',w*.32)
  texto(g,'VILLAS',w*.84,h*.5,`italic 900 ${h*.34}px Arial`,'#d0262b',w*.24)
  texto(g,'DOMICILIOS · RECIBIMOS TODAS LAS TARJETAS',w*.6,h*.86,`700 ${h*.1}px Arial`,'#555',w*.7)
 }],
 taekwondo:[4.2,(g,w,h)=>{
  fondo(g,w,h,'#fbfbfa');marco(g,w,h,'#c9c9c6',h*.03)
  disco(g,h*.55,h*.5,h*.4,'#fdfdfd');anillo(g,h*.55,h*.5,h*.38,'#1f3f8f',h*.06);disco(g,h*.55,h*.5,h*.16,'#c62a2f')
  texto(g,'TAEKWON-DO ITF',w*.56,h*.28,`900 ${h*.24}px Arial`,'#c62a2f',w*.62)
  texto(g,'Tel: 310 244 4044',w*.56,h*.58,`700 ${h*.22}px Arial`,'#1f3f8f',w*.6)
  texto(g,'@dBaekdu',w*.56,h*.84,`600 ${h*.12}px Arial`,'#333',w*.3)
 }],
 villapress:[4.6,(g,w,h)=>{
  fondo(g,w,h,'#f2f2f0');marco(g,w,h,'#cfcfcb',h*.04)
  texto(g,'VILLA',w*.52,h*.55,`900 ${h*.52}px Arial`,'#686868',w*.4,'right');texto(g,'press',w*.53,h*.55,`600 ${h*.52}px Arial`,'#8a8a8a',w*.4,'left')
 }],
 opticas:[6,(g,w,h)=>{
  fondo(g,w,h,'#1f3f8f');g.fillStyle='#e8ecf4';g.fillRect(0,h*.88,w,h*.12)
  texto(g,'ÓPTICAS ABC',w*.44,h*.47,`900 ${h*.58}px Arial`,'#ffffff',w*.66)
  texto(g,'VISION STORE',w*.88,h*.47,`700 ${h*.18}px Arial`,'#ffffff',w*.18)
 }],
 laura:[4,(g,w,h)=>{
  fondo(g,w,h,'#fbf7f8')
  texto(g,'MAKEUP',w*.2,h*.22,`700 ${h*.16}px Arial`,'#4c3d43',w*.2)
  texto(g,'Laura Joya',w*.55,h*.6,`italic 600 ${h*.5}px "Snell Roundhand","Brush Script MT",Georgia`,'#4c3d43',w*.8)
 }],
 animal:[6.5,(g,w,h)=>{
  fondo(g,w,h,'#c63136')
  g.fillStyle='#fff';g.fillRect(w*.02,h*.18,h*.64,h*.64);disco(g,w*.02+h*.32,h*.5,h*.18,'#c63136')
  texto(g,'AnimalWorld - LA ESTANCIA',w*.48,h*.38,`900 ${h*.36}px Arial`,'#ffffff',w*.68)
  texto(g,'643 3648 · 314 282 2728',w*.48,h*.76,`700 ${h*.2}px Arial`,'#ffffff',w*.5)
  disco(g,w*.92,h*.5,h*.4,'#ffffff');texto(g,'24h',w*.92,h*.4,`900 ${h*.26}px Arial`,'#c63136',h*.6);texto(g,'CLÍNICA',w*.92,h*.68,`800 ${h*.13}px Arial`,'#c63136',h*.66)
 }],
 detox:[1.7,(g,w,h)=>{
  fondo(g,w,h,'#1f2a2c')
  const l=[['LIMPIEZA FACIAL',.1,.09],['MASAJE',.22,.1],['DEPILACIÓN',.34,.08],['Detox',.5,.2],['MICROBLADING',.66,.08],['TRATAMIENTOS',.78,.08],['CORPORALES',.89,.07]]
  for(const [t,y,s] of l)texto(g,t,w*.55,h*y,`${t==='Detox'?'italic 700':'800'} ${h*s}px Arial`,'#f1f1ee',w*.7)
  for(let i=0;i<5;i++){g.beginPath();g.ellipse(w*.14,h*.72,w*.03,h*.14,(i-2)*.45,0,2*PI);g.fillStyle=i%2?'#5f8fd0':'#7fb0e8';g.fill()}
 }],
 sonria:[5,(g,w,h)=>{fondo(g,w,h,'#1d2a54');texto(g,'Sonría',w/2,h*.52,`800 ${h*.6}px Arial`,'#ffffff',w*.7)}],
 bavaria:[5.6,(g,w,h)=>texto(g,'BAVARIA',w/2,h*.54,`900 ${h*.8}px Arial`,'#d22f3a',w*.96)],
 bavariaB:[.78,(g,w,h)=>{
  g.fillStyle='#d22f3a'
  g.fillRect(w*.2,h*.02,w*.6,h*.07);g.fillRect(w*.3,h*.09,w*.4,h*.05);g.fillRect(w*.44,h*.14,w*.12,h*.08)
  texto(g,'B',w*.5,h*.62,`900 ${h*.8}px Georgia`,'#d22f3a',w*.95)
 }],
 terpel:[3.2,(g,w,h)=>{
  fondo(g,w,h,'#d71f26')
  texto(g,'terpel',w*.5,h*.52,`italic 900 ${h*.66}px Arial`,'#ffffff',w*.84)
  g.fillStyle='#f4c118';g.fillRect(0,h*.86,w,h*.14)
 }]
}
// Empaque en filas: los avisos alargados ocupan el ancho y los logotipos
// cuadrados comparten fila. uv: [u0,v0,u1,v1] con v hacia arriba.
const atlasVillas=(()=>{
 const W=1024,H=3072,lugar={}
 let x=0,y=0,alto=0
 for(const [clave,[asp]] of Object.entries(carteles).sort((x,y)=>(y[1][0]>=2.5)-(x[1][0]>=2.5))){
  let w=asp>=2.5?W:min(W,round(200*asp)),h=asp>=2.5?min(128,round(W/asp)):200
  if(x+w>W){x=0;y+=alto+4;alto=0}
  lugar[clave]={x,y,w,h,uv:[x/W+.002,1-(y+h)/H+.002,(x+w)/W-.002,1-y/H-.002]}
  x+=w+4;alto=max(alto,h)
 }
 if(y+alto>H)throw Error('Atlas de Niza / Las Villas desbordado')
 return {W,H,lugar}
})()
function prepararRotulos(T,mats){
 if(!mats||!T||mats.rotulosNizaVillas||typeof document==='undefined')return
 const canvas=document.createElement('canvas');canvas.width=atlasVillas.W;canvas.height=atlasVillas.H
 const g=canvas.getContext('2d')
 if(!g)return
 for(const [clave,[asp,dibujo]] of Object.entries(carteles)){
  const {x,y,w,h}=atlasVillas.lugar[clave]
  // Coordenadas virtuales con la proporción física del aviso.
  const vw=h*asp
  g.save();g.beginPath();g.rect(x,y,w,h);g.clip();g.translate(x,y);g.scale(w/vw,1)
  dibujo(g,vw,h);g.restore()
 }
 const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
 mats.rotulosNizaVillas=new T.MeshPhongMaterial({map,alphaTest:.43,specular:0x121416,emissive:0x0b0c0c,side:T.DoubleSide})
}

// Capas de fachada sobre un borde: s a lo largo (u), y sobre el piso del
// local, d hacia la calle. Patrón de volumen() en frentes85.js.
function capas(k,e,y0,n,mats){
 const cerca=n===2,P=(s,y,d)=>k.pos(p(e,s,d),y0+y)
 function placa(a,b,y,h,d,c,m='solid',uv){
  if(b-a<.005||h-y<.005)return
  k.b.face(m,[P(a,h,d),P(b,h,d),P(b,y,d),P(a,y,d)],c,uv??[a*.4,h*.4,b*.4,h*.4,b*.4,y*.4,a*.4,y*.4])
 }
 function caja(a,b,y,h,d,f,c,m='solid'){
  if(b-a<.005||h-y<.005||d-f<.005)return
  k.bloque(e,(a+b)/2,(d+f)/2,y0+y,b-a,d-f,h-y,c,m)
 }
 // Cara inclinada visible por ambos lados (toldos, faldones, sombrillas).
 function lamina(pts,c,m='solid'){
  const q=pts.map(([s,y,d])=>P(s,y,d))
  k.b.face(m,q,c);k.b.face(m,[...q].reverse(),c)
 }
 // Paños de vidrio con variación de tono y montantes con relieve.
 function vidrio(a,b,y,h,d,cuantos,tono=0x56717d,montante=0x3d454b){
  const m=(b-a)/max(1,cuantos)
  if(!n){placa(a,b,y,h,d,tono,'glass');return}
  for(let j=0;j<cuantos;j++){
   const s=a+j*m,c=floor(j*9+y*21)%7
   placa(s,s+m,y,h,d,tono+0x030302*c,'glass')
   if(cerca){
    // Solo la tapa y los dos cantos expuestos del montante.
    placa(s-.03,s+.03,y,h,d+.07,montante)
    for(const u of [s-.03,s+.03])k.b.face('solid',[P(u,y,d),P(u,h,d),P(u,h,d+.07),P(u,y,d+.07)],montante,[0,0,0,1,1,1,1,0])
   }
   else placa(s-.025,s+.025,y,h,d+.02,montante)
  }
  if(cerca)caja(b-.03,b+.03,y,h,d+.07,d-.01,montante)
  caja(a-.05,b+.05,y-.06,y,d+.09,d-.02,montante)
  caja(a-.05,b+.05,h,h+.06,d+.09,d-.02,montante)
 }
 // Vitrina en dos franjas: paño bajo y montante superior, sobre zócalo.
 function vitrina(a,b,h,d,cuantos,tono,montante,zocalo=0x55524d){
  caja(a-.05,b+.05,-.3,.32,d+.05,d-.15,zocalo)
  vidrio(a,b,.32,h*.74,d,cuantos,tono,montante)
  vidrio(a,b,h*.74+.06,h,d,cuantos,tono+0x050505,montante)
 }
 // Acceso: marco, dos hojas de vidrio con manijas, umbral y marquesina.
 function acceso(s,w,h,d,c=0x2b2f33,marquesina=null){
  const a=s-w/2,b=s+w/2
  caja(a-.12,a,0,h+.12,d+.12,d-.1,c);caja(b,b+.12,0,h+.12,d+.12,d-.1,c);caja(a-.12,b+.12,h,h+.14,d+.12,d-.1,c)
  vidrio(a,b,.08,h,d-.04,2,0x4a6470,c)
  if(n)for(const i of [-1,1])caja(s+i*.14-.022,s+i*.14+.022,.95,1.85,d+.09,d-.02,0xcfd3d4,'steel')
  caja(a-.25,b+.25,-.2,.08,d+.45,d-.1,0x8c8a84)
  if(marquesina!=null){
   caja(a-.5,b+.5,h+.3,h+.46,d+1.3,d,marquesina)
   if(n)placa(a-.5,b+.5,h+.3,h+.46,d+1.302,0xd8d6cf)
  }
 }
 // Toldo con volumen: faldón inclinado, faldilla y costados.
 function toldo(a,b,y,d,c,borde=c){
  const hacia=y-.55
  lamina([[a,y,.05],[b,y,.05],[b,hacia,d],[a,hacia,d]],c)
  caja(a,b,hacia-.28,hacia,d+.03,d-.02,borde)
  for(const s of [a,b])lamina([[s,y,.05],[s,hacia,d],[s,hacia-.28,d],[s,hacia-.28,d-.1]],c)
 }
 function aviso(clave,s,y,an,al,d,respaldo=null,canto=.08){
  if(respaldo!=null)caja(s-an/2-.06,s+an/2+.06,y-.06,y+al+.06,d-.01,d-canto-.01,respaldo)
  const r=mats?.rotulosNizaVillas&&atlasVillas.lugar[clave]
  if(!r||!n)return false
  const [u0,v0,u1,v1]=r.uv
  k.b.face('rotulosNizaVillas',[P(s+an/2,y,d),P(s-an/2,y,d),P(s-an/2,y+al,d),P(s+an/2,y+al,d)],0xffffff,[u0,v0,u1,v0,u1,v1,u0,v1])
  return true
 }
 function cornisa(a,b,y,h,d,c){caja(a,b,y,h,d,-.05,c)}
 function baranda(a,b,y,d,c=0x2e3236){
  caja(a,b,y+.98,y+1.04,d+.03,d-.03,c,'steel')
  // Dos caras a doble lado mantienen el perfil de 24 mm también desde el costado.
  if(n)for(let s=a;s<=b+.01;s+=cerca?.12:.5){
   placa(s-.012,s+.012,y,y+.98,d,c)
   if(cerca)k.b.face('solid',[P(s,y,d-.012),P(s,y+.98,d-.012),P(s,y+.98,d+.012),P(s,y,d+.012)],c,[0,0,0,1,1,1,1,0])
  }
 }
 function matera(s,d,w=.7,alto=.55,planta=0x48743a){
  caja(s-w/2,s+w/2,0,alto,d+w/2,d-w/2,0x8c877d)
  caja(s-w/2+.05,s+w/2-.05,alto,alto+.08,d+w/2-.05,d-w/2+.05,0x4a3a2c)
  caja(s-w/2+.08,s+w/2-.08,alto+.05,alto+.3,d+w/2-.08,d-w/2+.08,planta)
  if(cerca)for(let i=0;i<6;i++){
   const a=s-w*.38+i*w*.15,t=d+.12*(i%2?1:-1)
   lamina([[a,alto+.1,t],[a+.05,alto+.6+.18*sin(i*3),t+.04],[a+.12,alto+.1,t]],i%2?planta:planta+0x0c1406)
  }
 }
 function mesa(s,d,sombrilla=null){
  caja(s-.04,s+.04,0,.72,d+.04,d-.04,0x3a3a3a)
  caja(s-.38,s+.38,.72,.76,d+.38,d-.38,0xd9d4c9)
  for(const i of [-1,1])caja(s+i*.6-.2,s+i*.6+.2,0,.45,d+.2,d-.2,0x6b5845),caja(s+i*.6+(i>0?.14:-.2),s+i*.6+(i>0?.2:-.14),.45,.9,d+.2,d-.2,0x6b5845)
  if(sombrilla!=null){
   caja(s-.025,s+.025,.76,2.35,d+.025,d-.025,0xcfcfcf)
   const r=1.25,N=cerca?8:4
   for(let i=0;i<N;i++){
    const a=i*2*PI/N,b=(i+1)*2*PI/N
    lamina([[s,2.6,d],[s+r*cos(a),2.15,d+r*sin(a)],[s+r*cos(b),2.15,d+r*sin(b)]],sombrilla)
   }
  }
 }
 function bolardo(s,d){caja(s-.09,s+.09,0,.85,d+.09,d-.09,0x5d6063);if(cerca)caja(s-.1,s+.1,.6,.66,d+.1,d-.1,0xd8b23a)}
 function tablero(s,d){
  lamina([[s-.32,1.05,d+.02],[s+.32,1.05,d+.02],[s+.32,0,d+.3],[s-.32,0,d+.3]],0x232323)
  lamina([[s-.32,1.05,d-.02],[s+.32,1.05,d-.02],[s+.32,0,d-.3],[s-.32,0,d-.3]],0x232323)
  if(cerca)lamina([[s-.25,.95,d+.05],[s+.25,.95,d+.05],[s+.25,.2,d+.26],[s-.25,.2,d+.26]],0xe9e4d6)
 }
 // Faldón de teja con canto, tapa y cumbrera hacia el interior del lote.
 function teja(a,b,y,vuelo=.7,fondo=-4.2,alto=1.6,c=0xa5523a){
  lamina([[a-.15,y-.1,vuelo],[b+.15,y-.1,vuelo],[b+.15,y+alto,fondo],[a-.15,y+alto,fondo]],c,'clay')
  caja(a-.15,b+.15,y-.24,y-.08,vuelo+.04,vuelo-.25,0xe9e2d4)
  if(n)caja(a-.15,b+.15,y+alto-.04,y+alto+.12,fondo+.18,fondo-.18,0x8a4331)
  if(cerca)for(let s=a+.2;s<b;s+=.52)lamina([[s-.06,y-.06,vuelo],[s+.06,y-.06,vuelo],[s+.06,y+alto+.02,fondo],[s-.06,y+alto+.02,fondo]],0x8a4331,'clay')
  for(const s of [a-.15,b+.15])lamina([[s,y-.1,vuelo],[s,y+alto,fondo],[s,y-.1,fondo]],0xd9d2c4)
 }
 function ventana(s,y,w,h,d,marcoC=0xe8e4dc,tono=0x4b5d63,hojas=2,reja=null){
  caja(s-w/2-.1,s+w/2+.1,y-.1,y+h+.1,d+.06,d-.02,marcoC)
  vidrio(s-w/2,s+w/2,y,y+h,d+.02,hojas,tono,marcoC)
  caja(s-w/2-.15,s+w/2+.15,y-.18,y-.08,d+.18,d-.02,marcoC)
  if(reja!=null&&n)for(let t=s-w/2+.12;t<s+w/2;t+=cerca?.16:.4)caja(t-.012,t+.012,y,y+h,d+.12,d+.09,reja)
 }
 function persiana(a,b,y,h,d,c=0x8b8e8f){
  placa(a,b,y,h,d,c)
  if(n)for(let t=y+.1;t<h;t+=cerca?.12:.36)placa(a,b,t,t+.03,d+.012,c-0x101010)
 }
 // Andén frente al local en adoquín de arcilla.
 function adoquin(a,b,d0,d1){
  const N=max(1,ceil((b-a)/2.2))
  for(let i=0;i<N;i++){
   const s=a+(b-a)*i/N,t=a+(b-a)*(i+1)/N
   const q=[p(e,s,d0),p(e,t,d0),p(e,t,d1),p(e,s,d1)]
   k.b.face('pavers',q.map(r=>k.pos(r,k.piso(r,.235))),0xdea38f,[s/3,d0/3,t/3,d0/3,t/3,d1/3,s/3,d1/3])
  }
 }
 return {n,P,placa,caja,lamina,vidrio,vitrina,acceso,toldo,aviso,cornisa,baranda,matera,mesa,bolardo,tablero,teja,ventana,persiana,adoquin,cerca,L:e.l}
}

// Frentes sobre la Cra 58 (de sur a norte), alineados con el paramento.
const frentesVillas={2213074447:[-3628.66,-2977.07,-3629.35,-2986.9],2213074448:[-3629.27,-2986.48,-3629.95,-2996.09],2213074449:[-3630.57,-2995.66,-3631.21,-3004.79],
 2213074450:[-3631.27,-3004.36,-3631.91,-3013.4],2213074451:[-3631.94,-3013.15,-3632.6,-3022.5],2213074452:[-3631.18,-3022.35,-3631.82,-3031.4],
 2213074453:[-3631.79,-3031.28,-3632.43,-3040.29],2213074454:[-3632.09,-3040.3,-3632.74,-3049.5],2213074455:[-3632.3,-3049.48,-3632.93,-3058.39],
 2213070402:[-3633.4,-3058.3,-3634.03,-3067.27],2213070403:[-3634.29,-3067.22,-3634.94,-3076.44],2213070404:[-3634.88,-3076.41,-3635.5,-3085.2],
 2213070405:[-3635.5,-3085.2,-3636.14,-3094.28],2213070406:[-3635.75,-3094.23,-3636.4,-3103.4],2213070407:[-3636.47,-3103.25,-3637.1,-3112.32],
 2213070408:[-3636.98,-3112.17,-3637.63,-3121.4],2213070409:[-3637.6,-3121.38,-3638.26,-3130.78],2213070433:[-3639.57,-3137.11,-3640.23,-3146.49],
 2213070434:[-3640.07,-3146.12,-3640.75,-3155.67],2213070435:[-3640.99,-3155.5,-3641.63,-3164.59],2213070436:[-3641.77,-3164.17,-3642.43,-3173.59],
 2213070437:[-3642.69,-3173.45,-3643.6,-3186.39]}
const ejeVilla=id=>{const f=frentesVillas[id];return eje([f[0],f[1]],[f[2],f[3]])}

// Cada local: altura total, color lateral y su fachada.
const blanco=0xf1efea,teja0=0xa5523a
const villas={
 // Cosméticos BuBec (esquina, toldo rosado) y Market Villas con terraza; arriba Taekwon-Do ITF.
 2213074447:{H:6.9,lado:0xefece6,f(c){
  const {L}=c
  c.placa(0,4.3,-.3,4.4,.02,0xf3eff0);c.cornisa(0,4.3,4.2,4.45,.25,0xe7e2e3)
  c.lamina([[-.1,4.45,.3],[2.2,6.1,.3],[4.4,4.45,.3]],0xf3f1ee)
  c.vitrina(.4,3.9,2.9,.08,3,0x58707a,0x8d8a88)
  c.toldo(.2,4.1,3.2,1.3,0xb3305f,0xa52a56)
  c.aviso('bubec',2.15,3.25,3.4,.95,.12,0xf4b9d0)
  c.placa(4.3,L,-.3,6.9,.02,blanco);c.cornisa(4.3,L,3.1,3.3,.35,0xdedad2)
  c.vitrina(4.6,L-.3,2.85,.08,3,0x52707c,0x55595c)
  c.aviso('market',(4.3+L)/2,3.35,3.6,1.06,.16,0xffffff)
  c.ventana((4.3+L)/2,4.65,3.6,1.3,.05,0xe8e4dc,0x46565c,3,0x2b2b2b)
  c.aviso('taekwondo',(4.3+L)/2,6.05,3.4,.8,.1,0xffffff)
  c.teja(4.3,L,6.9,.5,-3.5,1.1)
  if(c.cerca){c.mesa(5.6,1.6,0xf1f0ea);c.mesa(8.1,1.6,0xf1f0ea);c.matera(.6,2.6,.6)}
  if(c.cerca)c.adoquin(0,L,.1,3.4)
 }},
 // Sashimi and Roll (rojo, faldón intermedio) y VILLApress.
 2213074448:{H:6.6,lado:0xb32a2a,f(c){
  const {L}=c,rojo=0xb8262a,a=3.2
  c.placa(0,a,-.3,4,.02,0xf2f0ea);c.vitrina(.3,a-.3,2.7,.08,2,0x4e6670,0x6d6a66)
  c.aviso('villapress',a/2,2.95,2.6,.56,.12,0xf2f2f0)
  c.teja(0,a,4,.6,-3,1.4)
  c.placa(a,L,-.3,6.6,.02,rojo)
  c.caja(a+.4,a+1.5,0,2.35,.06,-.05,0x231c1a);c.vitrina(a+1.8,L-.3,2.6,.08,2,0x50636a,0x2a2422)
  c.teja(a,L,3.2,.75,-.2,.6)
  for(const s of [a+1.6,L-1.4])c.ventana(s,4,1.7,1.25,.05,0xf3ece2,0x3a4448,2,0xf3ece2)
  c.teja(a,L,6.6,.6,-3.4,1.3)
  c.aviso('sashimi',(a+L)/2+.2,6.15,4.7,1.02,.72,0x1f4a3a,.1)
  c.aviso('sashimiLogo',a+.15,4.3,.9,.9,.35,0x151515,.06)
  if(c.cerca){c.tablero(a+1,1.2);c.adoquin(0,L,.1,3.4)}
 }},
 // 1ª Barbería: Servientrega abajo, ladrillo con aviso de madera y piso negro.
 2213074449:{H:9.4,lado:0xe2b49c,f(c){
  const {L}=c
  c.placa(0,L,-.3,3.2,.02,0xe9e7e2)
  c.acceso(1.3,1.6,2.45,.06,0x2b2f33)
  c.vitrina(2.6,L-.3,2.7,.08,3,0x4f6a73,0x3a3e42)
  c.aviso('servientrega',(2.5+L)/2,2.6,L-2.9,.56,.36,0x178a42)
  c.cornisa(-.05,L+.05,3.2,3.42,.3,0x8a8580)
  c.placa(0,L,3.42,6.5,.04,0xe2b49c,'brick',[0,3.42*.3,L*.3,3.42*.3,L*.3,6.5*.3,0,6.5*.3])
  c.aviso('barberia',L/2+.4,5.62,5.6,1.06,.16,0x3b2518)
  c.aviso('barberman',1.35,3.75,1.5,1.85,.1,0xf2f0e6)
  c.ventana(2.9,3.9,1.1,1.4,.06,0x2b2420,0x3d4549,1)
  c.ventana(5.9,3.9,3.6,1.4,.06,0x2b2420,0x6f7a7a,3)
  c.aviso('cerveza',5.9,3.52,3.8,.36,.4,0x2a221c)
  c.placa(0,L,6.5,9.4,.04,0x1f2022)
  for(const s of [2.3,6.5])c.ventana(s,7.15,3,1.25,.1,0xf2f0ea,0x5f6f74,3)
  c.cornisa(-.05,L+.05,9.3,9.55,.18,0x2a2b2d)
  if(c.cerca){c.caja(.3,.42,2.2,3.1,.25,.13,0xd23a3a);c.adoquin(0,L,.1,3.4)}
 }},
 // Edificio blanco de cuatro pisos: losas salientes y muro cortina por piso.
 2213074450:{H:13.2,lado:0xeceae5,f(c){ceroCortina(c,true)}},
 2213074451:{H:13.2,lado:0xeceae5,f(c){ceroCortina(c,false)}},
 // AjooLindo Cocina Ocañera: casa ocre de teja con dos locales.
 2213074452:{H:6.4,lado:0xdcb672,f(c){
  const {L}=c,ocre=0xdfbd78
  c.placa(0,L,-.3,6.4,.02,ocre);c.cornisa(-.05,L+.05,3.25,3.42,.22,0xece6d8)
  c.placa(.4,4.8,.08,2.95,.05,0x1a1714);c.vitrina(.6,4.6,2.8,.09,3,0x2d2a26,0x1a1714)
  c.aviso('ajoo',2.7,2.74,4.6,.48,.3)
  c.ventana(2.7,4.1,3.5,1.35,.05,0xf3eee2,0x47575c,3)
  c.caja(1.4,2,4.25,4.6,.35,.05,0xdedede)
  c.placa(5.2,L-.3,-.3,2.9,.05,0x26292b);c.persiana(5.8,L-.6,.1,2.75,.07,0x2a2d30)
  c.acceso(5.45,.8,2.3,.06,0x6b6256)
  c.teja(0,L,6.4,.75,-4.4,1.7)
  if(c.cerca){c.matera(1.1,1.2,.65,.7,0x3e6a2f);c.matera(4.1,1.2,.65,.7,0x3e6a2f);c.matera(5.8,.6,.5,.5,0x557a3a);c.adoquin(0,L,.1,3.4)}
 }},
 // Glam Hair (aviso verde) y casa oscura con ventanal.
 2213074453:{H:6.3,lado:0xefece6,f(c){
  const {L}=c,g=4.6
  c.placa(0,g,-.3,6.3,.02,0xf3f1ec)
  c.placa(.3,g-.3,.1,2.65,.05,0x1f2b33);for(let s=.45;s<g-.3;s+=c.cerca?.18:.5)c.caja(s-.015,s+.015,.1,2.65,.12,.08,0x2b3a54)
  c.caja(g-.85,g-.25,1.1,2.4,.08,-.04,0xd9cfba)
  c.aviso('glam',g/2-.2,3.75,3.6,1.08,.2,0x0f6a59)
  c.aviso('glam',g-.5,2.75,.9,.3,.5,0x0f6a59)
  c.placa(g,L,-.3,6.3,.02,0x34373a)
  c.vidrio(g+.4,L-.4,.1,2.55,.06,4,0x3e4f57,0x111315)
  c.ventana((g+L)/2,3.5,L-g-1.2,1.55,.05,0x1c1d1f,0x6e7b7a,2)
  if(c.cerca)c.matera((g+L)/2,4.9-3.4+.05,.5,.3,0x4f8a3c)
  c.teja(0,L,6.3,.75,-4.2,1.6)
  if(c.cerca)c.adoquin(0,L,.1,3.4)
 }},
 // Oficina gris con bahía acristalada de marco café y carteles de arriendo.
 2213074454:{H:12.6,lado:0xa9a49c,f(c){
  const {L}=c,a=L*.4
  c.placa(0,L,-.3,12.6,.02,0xaaa59e)
  c.vitrina(.4,L-.4,3.1,.08,4,0x53707b,0xe0e0dc)
  c.acceso(L-1.4,1.5,2.6,.12,0x2b2f33,0x777a7c)
  c.caja(L-a-.35,L-.25,3.4,11.8,.55,-.02,0x6c4b3d)
  for(let j=0;j<3;j++){const y=3.6+j*2.75;c.vidrio(L-a-.1,L-.5,y,y+2.4,.58,4,0x4f6871,0xc9d0cf)}
  for(let j=0;j<3;j++)c.ventana(2.3,4.4+j*2.75,2.6,1.3,.04,0xd9d6d0,0x56656a,2)
  c.aviso('arriendo',L-a/2-.3,4.5,1.05,1.24,.62)
  c.aviso('arriendo',1.6,10.2,1.2,1.4,.06)
  c.cornisa(-.05,L+.05,12.4,12.75,.2,0x9a958e)
  if(c.cerca)c.adoquin(0,L,.1,3.4)
 }},
 // Da Quei Matti: forno a legna, fachada taupe, logo DQM y terraza rosada.
 2213074455:{H:6.6,lado:0x7d6e62,f(c){
  const {L}=c,taupe=0x7f7064
  c.placa(0,L,-.3,6.6,.02,taupe)
  c.caja(-.1,L+.1,-.3,.35,.08,-.02,0x5f544b)
  c.vidrio(.4,L*.68,.3,3.05,.06,4,0x2c3133,0x1e1f1f)
  c.acceso(L*.82,1.5,2.6,.06,0x1e1f1f)
  c.cornisa(-.05,L+.05,3.15,3.35,.25,0x6a5d53)
  c.vidrio(.4,L*.66,3.55,5.25,.06,4,0x2e3436,0x262626)
  c.placa(L*.7,L-.2,3.55,6.4,.03,0x86786b)
  c.aviso('dqm',L*.84,3.6,1.1,1.78,.08)
  c.aviso('quei',L*.36,5.38,5.3,.98,.08)
  c.cornisa(-.05,L+.05,6.45,6.7,.18,0x6a5d53)
  // Terraza: murete rosado con remate, materas y mesas.
  const t0=.4,t1=L-.4,f=3.3
  c.caja(t0,t1,0,.95,f+.12,f-.12,0xd58f9a);c.caja(t0-.05,t1+.05,.95,1.03,f+.18,f-.18,0xe3a5ae)
  for(const s of [t0,t1])c.caja(s-.12,s+.12,0,.95,f,.1,0xd58f9a)
  if(n2(c))for(let s=t0+.6;s<t1;s+=1.6)c.matera(s,f,.55,.3,0x4f7a3e)
  if(c.cerca){c.mesa(1.6,1.7);c.mesa(4.2,1.7);c.adoquin(0,L,.1,3.6)}
 }},
 // Universal Beauty Center: rayas rosadas y placa circular dorada.
 2213070402:{H:6.8,lado:0xf6f1f1,f(c){
  const {L}=c
  c.placa(0,L,-.3,6.8,.02,0xf7f2f3)
  for(let s=.1;s<L;s+=.92)c.placa(s,s+.46,2.95,6.8,.035,0xe55a93)
  c.vitrina(.35,L*.48,2.5,.08,2,0x5b6c74,0xf2e6ea);c.vitrina(L*.52,L-.35,2.5,.08,2,0x5b6c74,0xf2e6ea)
  for(const [a,b] of [[.25,L*.49],[L*.51,L-.25]])c.caja(a,b,2.55,2.85,.4,.02,0xf3c3d6)
  c.caja(L*.06-.1,L*.48+.1,3.4,5.6,.12,-.02,0xf2c9da);c.placa(L*.06,L*.48,3.5,5.5,.125,0x1f2a2c)
  c.aviso('detox',L*.27,3.5,L*.42-.05,2,.13)
  c.aviso('universal',L*.72,3.15,3.3,3.3,.14,null)
  c.cornisa(-.05,L+.05,6.7,6.95,.16,0xf3c3d6)
  if(c.cerca)c.adoquin(0,L,.1,3.4)
 }},
 // DentiSalud: placa blanca con reja y banderines.
 2213070403:{H:6.6,lado:0xf3f3f1,f(c){
  const {L}=c
  c.placa(0,L,-.3,6.6,.02,0xf4f4f2)
  c.vitrina(.4,L-.4,2.6,.06,3,0x5e6d72,0xdedede)
  for(let s=.45;s<L-.4;s+=c.cerca?.14:.45)c.caja(s-.015,s+.015,.3,2.6,.2,.16,0xd8dcdf)
  c.aviso('dentisalud',L/2,3.35,L-1,1.75,.12,0xf8f8f6)
  if(c.cerca)for(let i=0;i<10;i++){const s=.6+i*(L-1.2)/10;c.lamina([[s,3.15,.3],[s+.36,3.15,.3],[s+.18,2.85,.3]],[0x7f90c9,0xb4a6d8,0x8fb8e0][i%3])}
  c.ventana(L/2,5.2,L-2,1.1,.05,0xe8e8e6,0x56656a,3)
  c.cornisa(-.05,L+.05,6.5,6.75,.15,0xe2e2df)
  if(c.cerca)c.adoquin(0,L,.1,3.4)
 }},
 // Lote en obra: estructura de ladrillo y polisombra turquesa.
 2213070404:{H:7.5,lado:0xb76b4c,obra:true,f(c){
  const {L}=c
  c.placa(0,L,-.3,7.5,-.6,0xb76b4c,'brick',[0,0,L*.3,0,L*.3,2.2,0,2.2])
  for(const y of [3,6])c.caja(-.1,L+.1,y,y+.3,-.4,-1,0xa9a59c)
  for(const s of [.2,L/2,L-.2])c.caja(s-.15,s+.15,0,7.5,-.45,-.85,0xaaa69e)
  c.lamina([[0,2.6,.5],[L,2.6,.5],[L,0,.5],[0,0,.5]],0x2fa79b)
  if(c.n)for(let s=0;s<=L;s+=2.2)c.caja(s-.04,s+.04,0,2.7,.56,.46,0x6b6f70)
  c.aviso('arriendo',L*.3,3.3,1,1.15,-.35)
 }}
}
const n2=c=>c.cerca
// Generales del costado norte: casas blancas de teja, reja azul y locales.
const generico=(spec)=>({H:3.55+(spec.p-1)*2.95+(spec.teja?0:.6),lado:spec.lado??spec.muro,f(c){
 const {L}=c,H=3.55+(spec.p-1)*2.95
 c.placa(0,L,-.3,H+(spec.teja?0:.6),.02,spec.muro,spec.mat??'solid',spec.mat==='brick'?[0,0,L*.3,0,L*.3,H*.3,0,H*.3]:undefined)
 if(spec.bajo)c.placa(0,L,-.3,3.3,.04,spec.bajo)
 if(spec.vitrina)c.vitrina(.4,L-.4,2.6,.08,3,spec.vitrina,spec.montante??0x3a3e42)
 else{c.acceso(1.2,1,2.3,.06,0x4a3c32);c.ventana(L*.62,.9,min(2.8,L*.35),1.4,.05,spec.marco??0xe6e2da,0x46565c,2,spec.rejaVentana??null)}
 if(spec.aviso)c.aviso(spec.aviso,L/2,2.8,L-.6,.7,.2,0x2e2b28)
 if(spec.reja){c.caja(.2,L-.2,0,2.4,.62,.58,spec.reja);if(c.n)for(let s=.3;s<L-.2;s+=c.cerca?.14:.42)c.caja(s-.016,s+.016,0,2.4,.66,.54,0x1b2f5c)}
 if(spec.banda){c.caja(-.1,L+.1,H-1.1,H+.6,.5,-.05,spec.banda)}
 for(let f=1;f<spec.p;f++){
  const yf=3.55+(f-1)*2.95,cuantas=max(1,floor((L-.6)/3.3)),paso=(L-.6)/cuantas
  if(spec.pilar&&f===1)c.caja(L-2.6,L,-.3,H+.6,.15,-.02,0xe7c3ad,'brick')
  for(let i=0;i<cuantas;i++)c.ventana(.3+paso*(i+.5),yf+.75,min(2.2,paso*.62),1.45,.05,spec.marco??0xe6e2da,spec.ventana??0x46565c,2)
  if(spec.balcon&&f>1)c.baranda(.3,L-.3,yf,.9)
 }
 if(spec.teja)c.teja(0,L,H,.7,-4,1.5)
 else c.cornisa(-.05,L+.05,H+.45,H+.7,.2,spec.remate??0xd7d3cb)
 if(c.cerca)c.adoquin(0,L,.1,3)
}})
Object.assign(villas,{
 2213070405:generico({p:2,muro:0xf2f0ea,teja:true,marco:0xcfc8bb}),
 2213070406:generico({p:2,muro:0xe9e7e2,reja:0x2b56a8,marco:0xcfc8bb}),
 2213070407:generico({p:2,muro:0xe6e4de,reja:0x2b56a8,teja:true,marco:0xcfc8bb}),
 2213070408:generico({p:2,muro:0xf4f2ee,teja:true,marco:0xcfc8bb,rejaVentana:0x2b2b2b}),
 2213070409:generico({p:2,muro:0xdedbd3,marco:0xcfc8bb}),
 2213070433:generico({p:2,muro:0xdfb39d,mat:'brick',banda:0x2c4f8f,aviso:'opticas',vitrina:0x34454f,remate:0x2c4f8f}),
 2213070434:generico({p:2,muro:0xf5f0f2,bajo:0xe27fb3,aviso:'laura',vitrina:0x4b4248,marco:0xe9dfe4}),
 2213070435:generico({p:2,muro:0xe4652d,aviso:'animal',vitrina:0x2f3a37,marco:0x2f7a4f}),
 2213070436:generico({p:2,muro:0xf3f1ee,vitrina:0x46545a,marco:0xd7d2c9}),
 2213070437:generico({p:5,muro:0xd4c9b3,pilar:true,aviso:'sonria',vitrina:0x3a4950,marco:0xece6d8,balcon:true})
})
// Edificio blanco: losas blancas salientes, cortina de vidrio por piso y
// planta baja con vitrinas (juguetería al sur, persianas al norte en 2025).
function ceroCortina(c,juguetes){
 const {L}=c
 c.placa(0,L,-.3,13.2,.02,0xeceae5)
 if(juguetes){c.vitrina(.3,L-.3,3.2,.08,4,0x5e7480,0xdcdcd8)}
 else{c.persiana(.3,L-.3,.05,3.2,.06,0x8e9192);c.caja(.3,L-.3,3.2,3.45,.12,0,0x7a7d7f)}
 for(let j=0;j<3;j++){
  const y=3.6+j*3.1
  c.caja(-.1,L+.1,y-.25,y+.12,.42,-.02,0xf2f1ed)
  c.vidrio(.05,L-.05,y+.12,y+2.85,.12,4,0x45585f,0x2b3034)
  if(c.cerca)for(let s=.6;s<L-.4;s+=2.4)c.caja(s,s+.6,y+2.55,y+2.68,.2,.1,0x222426)
 }
 c.caja(-.1,L+.1,12.8,13.3,.42,-.02,0xf2f1ed)
 if(juguetes)c.aviso('juguetes',L*.38,4.2,3.4,1.3,.2,null)
 c.bolardo&&c.cerca&&[1.2,3.6,6,8.4].forEach(s=>c.bolardo(s,3.6))
 if(c.cerca)c.adoquin(0,L,.1,3.8)
}
function* local(k,q,id,s,n,mats){
 const e=ejeVilla(id),y=k.piso(p(e,e.l/2),.2)
 k.cuerpo(q,y+s.H,s.lado,0x8c867c)
 yield
 s.f(capas(k,e,y,n,mats))
 yield
}

// Torres del conjunto: ladrillo a la vista, ventanas en franjas y balcones.
function* torre(k,q,pisos,n){
 const y=k.piso(media(q),.1),H=pisos*2.75+.6
 k.cuerpo(q,y+H,'#e3a585','#9b8c80','brick',.28)
 for(const e of lados(q)){
  if(e.l<2.4)continue
  for(let f=0;f<pisos;f++){
   const yf=y+.95+f*2.75
   if(n)k.franja(e,0,e.l,yf-.95,.18,.03,'#c4b8a6')
   if(e.l<3.5){if(n)k.franja(e,e.l/2-.35,.7,yf,1.2,.05,'#3f4b4d','glass');continue}
   const c=max(1,floor(e.l/2.6)),w=e.l/c
   for(let i=0;i<c;i++){
    const u=(i+.5)*w
    k.franja(e,u-w*.33,w*.66,yf,1.35,.05,'#46545a','glass')
    if(n===2)k.franja(e,u-.03,.06,yf,1.35,.08,'#dcd6ca')
   }
  }
  if(n)k.franja(e,0,e.l,y+H-.3,.3,.06,'#cdbfac')
  yield
 }
}
// Cerramiento sobre la Carrera 58: pilastras de ladrillo, reja verde oscura y seto.
const cerco=[[-3627.6,-2846],[-3628.2,-2862.8],[-3630.6,-2962.2]]
const pilastras=[]
for(let i=1;i<cerco.length;i++){
 const e=eje(cerco[i-1],cerco[i]),N=ceil(e.l/3.2)
 for(let j=i===1?0:1;j<=N;j++)pilastras.push(p(e,e.l*j/N))
}
function* cerramiento(k,n){
 for(let i=1;i<pilastras.length;i++){
  const a=pilastras[i-1],c=pilastras[i],e=eje(a,c),ya=k.piso(a),yc=k.piso(c)
  k.franja(e,.22,e.l-.44,min(ya,yc)-.2,.75,0,'#b5664a','brick',.3)
  k.franja(eje(c,a),.22,e.l-.44,min(ya,yc)-.2,.75,0,'#b5664a','brick',.3)
  if(n)for(let u=.35;u<e.l-.25;u+=n===2?.14:.42){
   k.franja(e,u-.022,.044,min(ya,yc)+.55,1.5,0,'#23332c')
   if(n===2)k.franja({...e,a:p(e,u),dx:e.dz,dz:-e.dx},-.022,.044,min(ya,yc)+.55,1.5,0,'#23332c')
  }
  if(i%6===0)yield
  k.barra(p(e,.22),p(e,e.l-.22),min(ya,yc)+2.02,min(ya,yc)+2.02,.035,'#23332c')
  if(n)k.bloque(e,e.l/2,-.75,min(ya,yc),e.l-.6,.9,1.7,'#3f5f35')
 }
 for(const a of pilastras){const y=k.piso(a);k.b.box('brick',0xe0a183,a[0],.85-.2,a[1],.45,2.1,.45,0);void y}
 yield
}
// Bavaria (Av. Calle 127): alas con losas grises salientes, barandas de vidrio
// y testeros terracota; cuerpo central de celosía café enmarcado en grafito.
const frenteBavaria=eje([-2493.9,-2614.8],[-2556.7,-2600.9])
function* edificioBavaria(k,q,n,mats){
 const e=frenteBavaria,y=k.piso(p(e,e.l/2),.1),pisos=9,H=4.2+pisos*3.4
 k.cuerpo(q,y+H,0x9ea3a6,0x7f8486)
 for(const f of lados(q)){
  if(f.l<6||hypot(...p(f,f.l/2).map((v,i)=>v-p(e,e.l/2,-1)[i]))<8)continue
  const c=capas(k,f,y,n,mats)
  c.placa(0,f.l,-.3,4.2,.04,0xc8693a)
  for(let j=0;j<pisos;j++){
   const yf=4.2+j*3.4
   c.placa(.2,f.l-.2,yf,yf+.9,.05,0x8d9396)
   c.vidrio(.3,f.l-.3,yf+.9,yf+3.2,.05,max(1,round(f.l/1.6)),0x56656c,0x3c4146)
  }
  yield
 }
 const c=capas(k,e,y,n,mats),L=e.l,c0=L*.36,c1=L*.64,v=.9
 // Base naranja con acceso acristalado bajo el cuerpo central.
 c.placa(-.5,L+.5,-.35,4.2,v-.2,0xc8693a)
 c.caja(-.5,L+.5,3.95,4.25,v+.25,v-.3,0xb85e33)
 c.vidrio(c0+1,c1-1,.2,3.6,v-.15,8,0x4b6570,0x2f3439)
 c.acceso(L/2,3,3.2,v-.1,0x2f3439,0x3c4148)
 for(const [a,b] of [[0,c0-1.3],[c1+1.3,L]]){
  for(let j=0;j<pisos;j++){
   const yf=4.2+j*3.4
   c.vidrio(a+.2,b-.2,yf+.5,yf+3.05,v-.35,max(2,round((b-a)/1.6)),0x5a6a72,0x40464b)
   c.caja(a,b,yf,yf+.42,v+.9,v-.4,0xbfc3c4)
   if(n)c.baranda(a+.1,b-.1,yf+.42,v+.82,0x8c9396)
   const t=a===0?[a,a+L*.07]:[b-L*.07,b]
   c.caja(t[0],t[1],yf+.42,yf+3.4,v-.1,v-.4,0xc0673c)
  }
  yield
 }
 // Marco grafito, celosía de aletas y logotipo.
 for(const u of [c0-1.3,c1])c.caja(u,u+1.3,-.35,H+.25,v+1.1,v-.4,0x3c4148)
 c.caja(c0-1.3,c1+1.3,H-1.6,H+.25,v+1.1,v-.4,0x3c4148)
 c.caja(-.6,L+.6,H-.6,H+.3,v+.6,-.2,0x41464c)
 c.placa(c0,c1,4.25,H-1.6,v+.3,0x3d3029)
 if(n)for(let u=c0+.25;u<c1;u+=c.cerca?.5:1.2)c.caja(u-.08,u+.08,4.25,H-1.6,v+.62,v+.3,0x6b5243)
 const uc=(c0+c1)/2
 if(!c.aviso('bavariaB',uc,H-9.3,4.4,5.6,v+.7))c.placa(uc-2,uc+2,H-9.3,H-3.7,v+.7,0xd22f3a)
 if(!c.aviso('bavaria',uc,H-11.2,8.6,1.54,v+.7))c.placa(uc-4.3,uc+4.3,H-11.2,H-9.66,v+.7,0xd22f3a)
 // Reja perimetral sobre el prado de la 127.
 if(n){
  const r=eje(p(e,-4,14),p(e,L+4,14)),g=capas(k,r,y,n,mats)
  for(let u=0;u<r.l;u+=g.cerca?.18:.6)g.caja(u-.012,u+.012,-.1,1.6,.012,-.012,0x8d9395)
  for(let u=0;u<r.l;u+=6)g.caja(u-.04,u+.04,-.1,1.75,.04,-.04,0x7c8285)
  g.caja(0,r.l,1.5,1.56,.03,-.03,0x7c8285)
 }
 yield
}
// Centro Empresarial Colpatria: torres blancas con muro cortina modulado,
// antepechos claros y losas; acceso por la Calle 127A bajo columnas
// enchapadas y celosías grises hacia la Carrera 54A.
function* torreColpatria(k,q,n,mats,principal){
 const y=k.piso(media(q),.1),pisos=12,H=4.6+pisos*3.55
 k.cuerpo(q,y+H,0xe9e9e5,0xb8b9b3)
 const bordes=lados(q)
 const norte=frente(q,0,-1,bordes),oeste=principal?frente(q,-1,.35,bordes):null
 for(const e of bordes){
  if(e.l<4)continue
  const c=capas(k,e,y,n,mats),L=e.l,mod=max(1,round(L/1.5))
  c.caja(-.05,L+.05,-.35,.4,.12,-.02,0x55575a)
  if(L>8)c.vidrio(.6,L-.6,.4,4.1,.08,max(2,round(L/2.2)),0x4c616a,0x2f3438)
  c.caja(-.05,L+.05,4.1,4.6,.3,-.02,0xe4e4df)
  for(let j=0;j<pisos;j++){
   const yf=4.6+j*3.55
   c.placa(.1,L-.1,yf,yf+.95,.05,0xe2e3de)
   c.vidrio(.35,L-.35,yf+.95,yf+3.3,.08,mod,0x5b7480,0xeaebe7)
   c.caja(-.05,L+.05,yf+3.3,yf+3.55,.28,-.02,0xeeeeea)
   if(j%4===3)yield
  }
  for(const s of [0,L])c.caja(s-.35,s+.35,-.35,H+.4,.35,-.05,0xf0f0ec)
  if(e===oeste){
   for(const [a,b] of [[.12,.45],[.55,.88]]){
    c.placa(L*a,L*b,4.6+2*3.55,H-3.6,.55,0x8e928e)
    if(n)for(let h=4.6+2*3.55;h<H-3.6;h+=c.cerca?.45:1.2)c.caja(L*a,L*b,h,h+.08,.7,.5,0xa8aca7)
    for(const s of [L*a,L*b])c.caja(s-.1,s+.1,4.6+2*3.55,H-3.6,.72,0,0x7d817d)
   }
  }
  if(e===norte&&principal){
   for(const u of columnasColpatria(e)){
    c.caja(u-.48,u+.48,-.2,7,4.68,3.72,0x7a3b2b,'brick')
    if(n)for(let h=.5;h<7;h+=.92)c.caja(u-.5,u+.5,h,h+.08,4.7,3.7,0x5e2c20)
   }
   c.caja(L*.14,L*.76,6.8,7.35,6.7,-.3,0xe4e4df);c.placa(L*.14,L*.76,6.8,7.35,6.71,0xd0d0ca)
   c.acceso(L*.41,3.2,3,.1,0x2f3438)
  }
  c.caja(-.1,L+.1,H,H+.9,.15,-.15,0xe4e4df)
  yield
 }
}
// Estación Terpel Las Villas (Cra 58 con Calle 129, costado nororiental):
// marquesina roja sobre dos islas de surtidores, tienda al fondo y tótem.
// Distribución aproximada sobre la huella catastral; colores según fotos de calle.
function* estacionTerpel(k,q,n,mats){
 const e=frente(q,0,1),y=k.piso(media(q),.1),c=capas(k,e,y,n,mats),L=e.l,rojo=0xd71f26
 c.caja(L*.5,L-.4,0,4,-8.5,-14.6,0xf1efea)
 c.caja(L*.5,L-.4,3.4,4.1,-8.4,-14.7,rojo)
 c.vitrina(L*.52,L-.6,3,-8.4,4,0x4c6570,0x8a8d90)
 c.caja(.3,L*.48,0,2.6,-11,-14.6,0xd9d6cf)
 for(const s of [L*.12,L*.38])for(const d of [-3,-9.5])c.caja(s-.25,s+.25,0,5.1,d+.25,d-.25,0xe9e9e6)
 c.caja(-.2,L*.5+.2,5.1,5.95,-.9,-11.6,rojo)
 c.placa(-.2,L*.5+.2,5.1,5.3,-.895,0xf4f4f2)
 c.aviso('terpel',L*.25,5.35,2.4,.6,-.88)
 for(const s of [L*.12,L*.38]){
  c.caja(s-.6,s+.6,0,.22,-1.8,-10.7,0xb9b6ae)
  for(const d of [-4.6,-7.9]){c.caja(s-.35,s+.35,.22,1.85,d+.25,d-.25,0xf2f2ef);c.caja(s-.36,s+.36,1.55,1.85,d+.26,d-.26,rojo)}
 }
 c.caja(.3,1.1,0,8.6,-.2,-.8,rojo)
 c.aviso('terpel',.7,6.9,.8,.25,-.19)
 c.caja(.25,1.15,8.6,8.8,-.15,-.85,0xf4c118)
 yield
}
const columnasColpatria=e=>[.2,.34,.48,.62].map(t=>e.l*t)
function ejeNorteColpatria(){return frente([[-2633.4,-2702.9],[-2593,-2720.2],[-2592.4,-2719],[-2573.6,-2727.1],[-2566.9,-2693.8],[-2571.7,-2691.8],[-2570.2,-2688.4],[-2618.4,-2667.8]],0,-1)}

// Parque Público Hacienda Iberia: bancas y faroles alrededor de la glorieta
// del sendero (trazado tomado de las sendas del propio sector).
const glorieta=[-3109,-3591],radioGlorieta=37.5
const bancasIberia=Array.from({length:10},(_,i)=>i*2*PI/10+.2)
function banca(k,c,a,n){
 const e=eje(c,[c[0]+cos(a),c[1]+sin(a)]),y=k.piso(c)
 k.bloque(e,0,0,y+.42,1.8,.5,.08,'#7a5a3e')
 k.bloque(e,0,-.22,y+.5,1.8,.08,.42,'#6d5038')
 if(n)for(const d of [-.75,.75])k.bloque(e,d,0,y,.1,.45,.42,'#3e4340')
}
function* parqueIberia(k,id,n){
 for(const a of bancasIberia){
  const c=[glorieta[0]+radioGlorieta*cos(a),glorieta[1]+radioGlorieta*sin(a)]
  if(sector(c)!==id)continue
  banca(k,c,a+PI/2,n)
  const l=[glorieta[0]+(radioGlorieta+1.2)*cos(a+.16),glorieta[1]+(radioGlorieta+1.2)*sin(a+.16)],y=k.piso(l)
  k.barra(l,l,y,y+4.2,.06,'#2f3a35',.045)
  if(n)k.b.box('solid',0xe9e4d2,l[0],4.3,l[1],.36,.32,.36,0)
 }
 yield
}
// Mobiliario a pie de calle con colisión: [lote, s, d, ancho, fondo].
const mobiliario=[
 [2213074447,5.6,1.6,1.7,.8],[2213074447,8.1,1.6,1.7,.8],[2213074447,.6,2.6,.6,.6],
 [2213074448,4.2,1.2,.7,.6],
 [2213074450,1.2,3.6,.2,.2],[2213074450,3.6,3.6,.2,.2],[2213074450,6,3.6,.2,.2],[2213074450,8.4,3.6,.2,.2],
 [2213074452,1.1,1.2,.65,.65],[2213074452,4.1,1.2,.65,.65],[2213074452,5.8,.6,.5,.5],
 [2213074455,1.6,1.7,1.7,.8],[2213074455,4.2,1.7,1.7,.8]
]
export function murosInstitucionales(id,rect){
 if(id==='-14_-11'){
  const e=ejeVilla(2213074455),a=atan2(e.dz,e.dx),t0=.4,t1=e.l-.4
  rect(...p(e,(t0+t1)/2,3.3),t1-t0,.24,a)
  for(const s of [t0,t1])rect(...p(e,s,1.7),.24,3.2,a)
  for(const [lote,s,d,w,f] of mobiliario)rect(...p(ejeVilla(lote),s,d),w,f,atan2(ejeVilla(lote).dz,ejeVilla(lote).dx))
  for(let i=0;i<pilastras.length-1;i++){
   const g=eje(pilastras[i],pilastras[i+1])
   rect(...p(g,g.l/2),g.l,.45,atan2(g.dz,g.dx))
  }
 }
 if(id==='-10_-10'){
  const e=ejeNorteColpatria(),a=atan2(e.dz,e.dx)
  for(const u of columnasColpatria(e))rect(...p(e,u,4.2),.95,.95,a)
  const f=frenteBavaria,r=eje(p(f,-4,14),p(f,f.l+4,14))
  rect(...p(r,r.l/2),r.l,.12,atan2(r.dz,r.dx))
 }
 for(const c of bancasIberia){
  const q=[glorieta[0]+radioGlorieta*cos(c),glorieta[1]+radioGlorieta*sin(c)]
  if(sector(q)===id)rect(...q,1.8,.5,c+PI/2)
 }
}
// Sin árboles del inventario sobre terrazas, mesas ni pilastras.
export function arboladoOnce(id,d){
 if(id!=='-14_-11')return
 const zonas=[2213074447,2213074448,2213074452,2213074455].map(ejeVilla)
 d[3]=d[3].filter(([x,z])=>{
  for(const e of zonas){
   const u=(x-e.a[0])*e.dx+(z-e.a[1])*e.dz,v=(x-e.a[0])*e.dz-(z-e.a[1])*e.dx
   if(u>-.5&&u<e.l+.5&&v>-.5&&v<3.9)return false
  }
  return !pilastras.some(r=>hypot(r[0]-x,r[1]-z)<.9)
 })
}

export function* dibujar(b,t,n,d,altura,T,mats){
 if(!celdasNizaVillas.includes(t.id))return
 const k=util(b,altura)
 if(n)prepararRotulos(T,mats)
 for(const [id,pisos,,q] of d[1]){
  if(!sustituye(id,t.id))continue
  if(villas[id])yield* local(k,q,id,villas[id],n,mats)
  else if(conjunto.has(id))yield* torre(k,q,max(5,pisos),n)
  else if(id===bavaria)yield* edificioBavaria(k,q,n,mats)
  else if(id===colpatria||id===torreNorte)yield* torreColpatria(k,q,n,mats,id===colpatria)
  else if(id===terpel)yield* estacionTerpel(k,q,n,mats)
 }
 if(t.id==='-14_-11')yield* cerramiento(k,n)
 if(t.id==='-12_-14'||t.id==='-12_-13')yield* parqueIberia(k,t.id,n)
}
