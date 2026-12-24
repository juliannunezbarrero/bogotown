// Corredor de la Av. Suba (Transversal 60) entre la Av. Calle 127 y la Calle 129, Niza.
// Centro Comercial Niza con Carulla, Smart Fit, Kokoriko, Movistar/Cruz Verde de la
// Calle 128A y la esquina de Ara en la Av. 127. Cada edificio ocupa su predio
// catastral y conserva su huella de colisión; la referencia es fotos de calle (2018-2026).
export const ccNiza=165200092,smartFit=2212619790,kokoriko=2212619789,cruzVerde=2212619795
export const araNiza=[23515834,397812904]
const huellas={'-15_-9':[ccNiza],'-15_-10':[smartFit,kokoriko,cruzVerde],'-14_-8':araNiza}
export const celdasNizaSuba=Object.keys(huellas)
export function sustituye(id,sector){return huellas[sector]?.includes(id)??false}
import {volumen} from './frentes85.js'

const cruz=([x,z],[a,b],[c,d])=>(a-x)*(d-z)-(b-z)*(c-x)
const area=p=>p.reduce((ac,q,i)=>ac+cruz(p[0],q,p[(i+1)%p.length]),0)
const media=p=>p.reduce(([x,z],q)=>[x+q[0]/p.length,z+q[1]/p.length],[0,0])
const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])
function eje(a,b){
 const l=dist(a,b)
 return {a,l,dx:(b[0]-a[0])/l,dz:(b[1]-a[1])/l}
}
// v>0 apunta hacia afuera del predio (misma convención que suba.js).
export const p=(e,u,v=0)=>[e.a[0]+e.dx*u+e.dz*v,e.a[1]+e.dz*u-e.dx*v]
const orienta=q=>area(q)>0?q:[...q].reverse()
export function lados(q){return orienta(q).map((a,i,r)=>eje(a,r[(i+1)%r.length])).filter(e=>e.l>.05)}
const proyecta=(e,[x,z])=>(x-e.a[0])*e.dx+(z-e.a[1])*e.dz
const caja=(e,a,b,i,j)=>[p(e,a,i),p(e,b,i),p(e,b,j),p(e,a,j)]
// Normal exterior de un lado, para saber a qué calle da.
const normal=e=>[e.dz,-e.dx]
const mira=(e,[x,z])=>e.dz*x-e.dx*z

// Direcciones de las vías en el juego: hacia afuera, al oeste de la Av. Suba
// (lado oriental de la calzada) y al norte/sur de la Av. Calle 127.
const haciaSubaOeste=[-.755,.656],haciaSubaEste=[.755,-.656]
const haciaCalle127Sur=[.617,.787],haciaCalle127Norte=[-.617,-.787]

function util(b,h,T){
 const pos=([x,z],y)=>[x,y-h(x,z),z]
 const piso=(q,y=0)=>h(...q)+y
 function plano(q,cota,c,m='solid'){
  for(const ijk of T.ShapeUtils.triangulateShape(q.map(([x,z])=>new T.Vector2(x,z)),[])){
   const t=ijk.map(i=>q[i])
   if(area(t)>0)t.reverse()
   b.face(m,t.map(r=>pos(r,cota(r))),c,t.flatMap(([x,z])=>[x*.25,z*.25]))
  }
 }
 function cara(e,q,v,c,m='solid',escala=.4){
  const t=area(q)>0?[...q].reverse():q
  b.face(m,t.map(([u,y])=>pos(p(e,u,v),y)),c,t.flatMap(([u,y])=>[u*escala,y*escala]))
 }
 function franja(e,u,w,y,h0,v,c,m,escala){
  if(w>.015&&h0>.015)cara(e,[[u,y],[u+w,y],[u+w,y+h0],[u,y+h0]],v,c,m,escala)
 }
 function bloque(e,u,v,y,w,d,altura,c,m='solid'){
  const [x,z]=p(e,u,v)
  b.box(m,c,x,y+altura/2-h(x,z),z,w,altura,d,Math.atan2(e.dz,e.dx))
 }
 function barra(a,b0,ya,yb,r,c,s=r,m='solid'){
  b.rod(m,c,pos(a,ya),pos(b0,yb),r,s,5)
 }
 function muro(e,y0,y,c,m='solid',escala){
  const pasos=Math.ceil(e.l/5)
  for(let i=0;i<pasos;i++)franja(e,e.l*i/pasos,e.l/pasos,y0,y-y0,0,c,m,escala)
 }
 // Cuerpo prismático sobre la huella: muros desde bajo el terreno y cubierta plana.
 function cuerpo(q,y0,y,c,azotea=c,m='solid',escala){
  for(const e of lados(q))muro(e,y0-.4,y,c,m,escala)
  plano(q,()=>y,azotea)
 }
 return {b,pos,piso,plano,cara,franja,bloque,barra,cuerpo}
}
const baseDe=(k,q)=>Math.min(...q.map(r=>k.piso(r)))

// Capa de fachada sobre un lado del predio con las utilidades de la Calle 85
// (placa, caja, vidrio, acceso, jardín). s recorre el lado, d sale hacia la
// calle y la altura y se mide desde la base del edificio.
function capa(k,e,y0,n){
 const b={face:(m,pts,c,uv)=>k.b.face(m,pts.map(([x,y,z])=>[x,y0+y-k.piso([x,z]),z]),c,uv)}
 const f=volumen(b,n,e.a[0],e.a[1],e.dx,e.dz,e.l,0)
 f.aviso=(clave,s,y,an,al,d)=>{
  const [a,h]=filas[clave],t=a+2,u=a+h-2
  f.placa(s-an/2,s+an/2,y,y+al,d,0xffffff,'rotulosNiza',[.997,1-u/ALTO,.997,1-t/ALTO,.003,1-t/ALTO,.003,1-u/ALTO])
 }
 // Paños de vidrio con montantes; en lejanos un solo paño.
 // Las coordenadas v en [-1024,-1023] activan el interior con profundidad del
 // material 'glass' (una sala por paño); el rojo del color fija su luz.
 let semilla=Math.round(Math.abs(e.a[0]*7+e.a[1]*3))
 f.vitrina=(a,c,y,h,d,ancho=1.6,tono=0x6d8088)=>{
  const N=Math.max(1,Math.round((c-a)/ancho)),m=(c-a)/N,u0=(semilla++%97)*3
  if(!f.cerca||N===1){f.placa(a,c,y,h,d,tono,'glass',[u0,-1024,u0,-1023,u0+N,-1023,u0+N,-1024]);if(N===1)return}
  if(!f.cerca)return
  for(let j=0;j<N;j++){
   const s=a+j*m
   f.placa(s,s+m,y,h,d,tono+0x050302*((j*5+u0)%4),'glass',[u0+j,-1024,u0+j,-1023,u0+j+1,-1023,u0+j+1,-1024])
   if(j)f.caja(s-.03,s+.03,y,h,d+.06,d-.01,metal,'steel')
  }
  f.caja(a,c,y-.03,y+.04,d+.06,d-.01,metal,'steel')
 }
 f.e=e
 return f
}

// Atlas de rótulos con tipografía del sistema. Cada fila guarda la proporción
// del logo real para no deformarlo al mapearlo.
const ALTO=2048
const logos=[
 ['carulla',300,(g,W,H)=>{
  g.fillStyle='#d9e7b3';g.beginPath();g.ellipse(W/2,H/2,W/2-4,H/2-4,0,0,7);g.fill()
  g.fillStyle='#3f8a2e';g.beginPath();g.ellipse(W/2,H/2,W/2-22,H/2-20,0,0,7);g.fill()
  texto(g,'carulla','italic 800 170px Georgia','#ffffff',W/2,H/2+8,W*.72)
 }],
 ['smart',200,(g,W,H)=>{
  g.fillStyle='#161717';g.fillRect(0,0,W,H)
  g.font='900 150px Arial'
  const a=g.measureText('smart').width,b=g.measureText('fit').width,esc=Math.min(1,W*.86/(a+b+40))
  g.save();g.translate(W/2-(a+b+40)*esc/2,H/2-8);g.scale(esc,esc)
  g.textBaseline='middle';g.textAlign='left'
  g.fillStyle='#f6f4ee';g.fillText('smart',0,0)
  g.fillStyle='#ffb81c';g.fillText('fit',a+40,-6)
  g.strokeStyle='#ffb81c';g.lineWidth=13;g.beginPath();g.arc(a+40+b*.55,-10,b*.85,.25*Math.PI,.8*Math.PI);g.stroke()
  g.restore()
 }],
 ['kokoriko',150,(g,W,H)=>{
  g.fillStyle='#d4261f';g.fillRect(0,0,W,H)
  g.fillStyle='#f3c623';g.fillRect(0,H-14,W,8)
  texto(g,'Kokoriko','italic 900 112px Arial','#ffffff',W/2,H/2-4,W*.78)
 }],
 ['ara',260,(g,W,H)=>{
  g.fillStyle='#ffffff';g.fillRect(0,0,W,H)
  texto(g,'ara','900 230px Arial','#e1251b',W*.44,H/2+6,W*.42)
  g.fillStyle='#7ab929';g.beginPath();g.ellipse(W*.72,H*.3,70,34,-.6,0,7);g.fill()
  g.fillStyle='#f39200';g.beginPath();g.arc(W*.7,H*.62,44,0,7);g.fill()
 }],
 ['bbva',130,(g,W,H)=>{
  g.fillStyle='#072146';g.fillRect(0,0,W,H)
  texto(g,'BBVA','italic 900 104px Arial','#ffffff',W/2,H/2+2,W*.36)
 }],
 ['movistar',150,(g,W,H)=>{
  g.fillStyle='#019df4';g.fillRect(0,0,W,H)
  g.strokeStyle='#ffffff';g.lineWidth=16
  for(const x of [92,152]){g.beginPath();g.arc(x,H/2+30,40,Math.PI*1.05,Math.PI*1.95);g.stroke()}
  texto(g,'movistar','700 110px Arial','#ffffff',W*.58,H/2,W*.66)
 }],
 ['cruzverde',150,(g,W,H)=>{
  g.fillStyle='#00873e';g.fillRect(0,0,W,H)
  texto(g,'Cruz Verde','700 104px Arial','#ffffff',W*.43,H/2+2,W*.7)
  g.fillStyle='#ffffff';g.fillRect(W-170,10,150,H-20)
  g.fillStyle='#62b22f';g.fillRect(W-115,24,40,H-48);g.fillRect(W-152,H/2-20,114,40)
 }],
 ['niza',220,(g,W,H)=>{
  g.clearRect(0,0,W,H)
  g.save();g.translate(W*.22,H*.42)
  for(let j=0;j<12;j++){
   g.rotate(Math.PI/6);g.fillStyle=j%2?'#f08a24':'#e2492b'
   g.beginPath();g.moveTo(0,-8);g.lineTo(78,0);g.lineTo(0,8);g.fill()
  }
  g.restore()
  texto(g,'Niza','italic 800 150px Georgia','#f8f5ec',W*.58,H*.4,W*.5)
  texto(g,'CENTRO COMERCIAL','600 42px Arial','#f8f5ec',W*.58,H*.82,W*.5)
 }],
 ['billares',110,(g,W,H)=>{
  g.fillStyle='#141414';g.fillRect(0,0,W,H)
  texto(g,'BILLARES  CLUB','900 80px Arial','#f1d24a',W/2,H/2+2,W*.82)
 }],
 ['parqueadero',110,(g,W,H)=>{
  g.fillStyle='#f2c230';g.fillRect(0,0,W,H)
  texto(g,'PARQUEADERO','900 80px Arial','#1b1b1b',W/2,H/2+2,W*.82)
 }]
]
const filas={}
{let y=0;for(const [clave,h] of logos){filas[clave]=[y,h];y+=h+8}}
function texto(g,t,fuente,color,x,y,ancho){
 g.save();g.font=fuente;g.fillStyle=color;g.textAlign='center';g.textBaseline='middle'
 const w=g.measureText(t).width;g.translate(x,y);g.scale(Math.min(1.25,ancho/Math.max(1,w)),1)
 g.fillText(t,0,0);g.restore()
}
function atlasNiza(T,mats){
 if(!mats||mats.rotulosNiza||typeof document==='undefined')return
 const canvas=document.createElement('canvas')
 canvas.width=1024;canvas.height=ALTO
 const g=canvas.getContext('2d')
 for(const [clave,h,dibujo] of logos){
  const [y]=filas[clave]
  g.save();g.translate(0,y);g.beginPath();g.rect(0,0,1024,h);g.clip();dibujo(g,1024,h);g.restore()
 }
 const map=new T.CanvasTexture(canvas)
 map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 mats.rotulosNiza=new T.MeshPhongMaterial({map,alphaTest:.43,specular:0x121416,emissive:0x0b0c0c})
}

const negro=0x23282c,metal=0x4b545a,claro=0xc5c9c5
const dist2=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])
const ladoMasCerca=(q,punto,minimo=10)=>lados(q).filter(e=>e.l>minimo).sort((a,b)=>dist2(p(a,a.l/2),punto)-dist2(p(b,b.l/2),punto))[0]
const queDa=(e,dir)=>e.dz*dir[0]-e.dx*dir[1]
function adoquin(k,e,n,a,c,d0,d1){
 const paso=n===2?2:n?4:Math.max(1,c-a)
 for(let s=a;s<c-.01;s+=paso)k.plano(caja(e,s,Math.min(c,s+paso),d0,d1),r=>k.piso(r,.2),0xdea38f,'pavers')
}
function bicicletero(f,s,d){
 for(let j=0;j<4;j++){
  const a=s+j*.8
  f.caja(a-.03,a+.03,.2,.95,d+.03,d-.03,metal,'steel');f.caja(a+.57,a+.63,.2,.95,d+.03,d-.03,metal,'steel')
  f.caja(a-.03,a+.63,.92,.98,d+.03,d-.03,metal,'steel')
 }
}

// ---------------------------------------------------------------------------
// Centro Comercial Niza. Locales de un piso bajo una marquesina oliva que vuela
// sobre el andén de la Av. 127 y la Av. Suba; pasaje salmón hacia el parqueadero
// con el bloque de ladrillo y el óvalo de Carulla.
const ladoParqueo=[-3764,-2362],logoCarulla=[-3756,-2369],esquinaNiza=[-3683.3,-2353.2]
const palmas=[[12,11.5],[30,12.5],[47,11.5]]
// Vértices catastrales del retranqueo de acceso: dos exteriores y dos interiores.
const patioCarulla=[[-3805,-2328.3],[-3795.3,-2316.5],[-3781,-2328.4],[-3791,-2340.2]]
const avisosLocales=[0x2f6f3c,0xb8352b,0x20335a,0xd9a520,0x3f5f8f,0x8c2f4a,0xe7e1d2,0x2f6a6c]
function locales(f,w,{paso,pilar,alto=3.35,semilla=0,cerca}){
 const N=Math.max(1,Math.round(w/paso)),m=w/N
 f.caja(-.1,w+.1,-.4,.42,.16,-.05,0x7c776d)
 for(let i=0;i<N;i++){
  const a=i*m+.32,c=(i+1)*m-.32
  f.vitrina(a,c,.42,alto-.72,.07,1.55)
  f.caja(a,c,alto-.7,alto-.62,.16,0,negro)
  // Sobreluz y aviso de cada local.
  f.vitrina(a,c,alto-.62,alto-.12,.05,c-a)
  f.caja(a+.25,c-.25,alto-.58,alto-.16,.2,.04,avisosLocales[(i*5+semilla)%avisosLocales.length])
  if(cerca){
   f.caja((a+c)/2-.6,(a+c)/2+.6,.2,.24,.4,.07,metal)
   for(const t of [-.14,.14])f.caja((a+c)/2+t-.02,(a+c)/2+t+.02,1,1.6,.16,.09,claro,'steel')
  }
 }
 for(let i=0;i<=N;i++)f.caja(i*m-.3,i*m+.3,-.4,alto+.05,.3,-.02,pilar)
}
function* centroNiza(k,q,n,y){
 const cerca=n===2
 k.cuerpo(q,y,y+5.75,0xbdb5a7,0x8f8d86)
 yield
 for(const e of lados(q)){
  if(e.l<3)continue
  const f=capa(k,e,y,n),w=e.l
  const al127=queDa(e,[.617,.787])>.8,alSuba=queDa(e,[.755,-.656])>.8,alParqueo=queDa(e,[-.617,-.787])>.8
  if((al127||alSuba)&&w>12){
   locales(f,w,{paso:alSuba?7.1:6.4,pilar:0x2a2c29,semilla:Math.round(w),cerca})
   // Marquesina oliva con canto, filete claro y remate.
   f.caja(-.2,w+.2,3.42,5.6,1.4,-.04,0x6f7b47)
   f.placa(-.2,w+.2,3.5,3.6,1.41,0x9aa565)
   f.caja(-.3,w+.3,5.6,5.78,1.52,-.12,0x575f37)
   if(cerca)for(let s=1;s<w;s+=2.4)f.caja(s-.03,s+.03,3.3,3.42,1.3,.1,metal)
  }else if(alParqueo&&w>12){
   locales(f,w,{paso:5.6,pilar:0xb4aea3,alto:3.1,semilla:3,cerca})
   f.caja(-.3,w+.3,3.18,5.55,1.65,-.04,0xc3a08b)
   f.placa(-.3,w+.3,3.24,3.32,1.66,0x8a6d5e)
   f.caja(-.36,w+.36,5.55,5.7,1.75,-.1,0xa98877)
   // Columnas del pasaje cubierto y reflectores bajo el alero.
   for(let s=5.6;s<w-1;s+=5.6){
    f.caja(s-.2,s+.2,0,3.18,1.55,1.15,0xb4aea3)
    if(cerca)f.caja(s-.15,s+.15,3.05,3.18,1.2,.95,0xdedbd2)
   }
  }else{
   f.caja(-.05,w+.05,4.9,5.75,.12,-.02,0xb3a894)
   f.caja(-.05,w+.05,-.4,.45,.12,-.02,0x7c776d)
  }
  yield
 }
 // Bloque de ladrillo de Carulla sobre el costado del parqueadero.
 const norte=ladoMasCerca(q,ladoParqueo,15)
 if(norte){
  const u0=Math.max(2,norte.l*.08),u1=norte.l*.9
  const c=caja(norte,u0,u1,-1.4,-27)
  for(const l of lados(c))k.franja(l,0,l.l,y+5.45,4.9,0,'#d99a80','brick',.32)
  k.plano(c,()=>y+10.35,0x7d766d)
  const fr=eje(p(norte,u0,-1.4),p(norte,u1,-1.4)),g=capa(k,fr,y,n),W=fr.l
  g.caja(-.25,W+.25,10.2,10.55,.35,-.3,0x8b4c39)
  g.caja(-.25,W+.25,6.0,6.15,.18,-.05,0xb9a493)
  // Ventanas con marco y alféizar.
  const N=Math.round(W/3.4)
  const ul=Math.min(W-5,Math.max(5,proyecta(fr,logoCarulla)))
  for(let i=0;i<N;i++){
   const s=(i+.5)*W/N
   if(Math.abs(s-ul)<5.6)continue
   g.caja(s-1.05,s+1.05,7.85,9.25,.16,-.02,0x4a3b33)
   g.vitrina(s-.9,s+.9,7.95,9.15,.08,.9)
   g.caja(s-1.12,s+1.12,7.75,7.85,.26,-.02,0xc8b9a8)
  }
  g.caja(ul-4.6,ul+4.6,6.6,9.6,.12,0,0x8b4c39)
  g.aviso('carulla',ul,6.82,8.6,2.55,.15)
  yield
 }
 // Patio de acceso a Carulla: pérgola de lamas verdes sobre columnas y puertas.
 const P=patioCarulla,pg=eje(P[0],P[3]),fp=capa(k,pg,y,n)
 const prof=dist2(P[0],P[1])
 for(const s of [.3,pg.l-.3])fp.caja(s-.17,s+.17,0,4.6,.17,-.17,0x55705f)
 fp.caja(-.1,pg.l+.1,4.45,4.75,.2,-prof,0x3f5a48)
 for(let s=.6;s<pg.l-.3;s+=cerca?.55:1.65)fp.caja(s-.05,s+.05,4.75,4.95,0,-prof,0x6f8f62)
 fp.aviso('carulla',pg.l/2,5.0,3.4,1,.1)
 const fondo=eje(P[1],P[2]),ff=capa(k,fondo,y,n)
 ff.acceso(fondo.l/2,4.2,3.0,.05)
 if(cerca)for(const s of [1.2,fondo.l-1.2])ff.jardin(s,1.6,.9)
 // Rótulos «Niza» junto a la esquina y BBVA sobre la Av. Suba.
 for(const cerca127 of [[-3700,-2340],[-3700,-2374]]){
  const e=ladoMasCerca(q,cerca127,15)
  if(!e)continue
  const ue=proyecta(e,esquinaNiza),ux=ue<e.l/2?ue+7.5:ue-7.5
  capa(k,e,y,n).aviso('niza',ux,3.55,8.8,1.9,1.43)
 }
 const suba=ladoMasCerca(q,[-3700,-2374],15)
 if(suba){
  const f=capa(k,suba,y,n),ue=proyecta(suba,esquinaNiza),ub=ue<suba.l/2?ue+15:ue-15
  f.caja(ub-4.6,ub+4.6,2.66,3.3,.42,.05,0x072146)
  f.aviso('bbva',ub,2.72,3.6,.52,.43)
  if(cerca)bicicletero(f,ue<suba.l/2?ue+22:ue-25.2,3.6)
  adoquin(k,suba,n,0,suba.l,.3,8)
 }
 const sur=ladoMasCerca(q,[-3709,-2333],15)
 if(sur){
  adoquin(k,sur,n,0,sur.l,.3,10)
  for(const [u,v] of palmas)palma(k,p(sur,u,v),n,10.5+((u*7)%3))
  if(cerca){
   const f=capa(k,sur,y,n)
   for(let s=3;s<sur.l-2;s+=4.5)f.caja(s-.09,s+.09,.2,.95,9.6,9.42,0xe0b11d)
  }
 }
 yield
}
function palma(k,q,n,h){
 const y=k.piso(q)
 k.barra(q,q,y,y+h,.21,'#8d8679',.15)
 if(n===2)for(let j=1;j<h;j+=.55)k.barra(q,q,y+j,y+j+.07,.225,'#7a7468',.22)
 const hojas=n===2?12:n?7:4
 for(let i=0;i<hojas;i++){
  const a=i*2*Math.PI/hojas+.3,c=Math.cos(a),s=Math.sin(a),caida=.6+(i%3)*.35
  const tip=[q[0]+c*3.4,q[1]+s*3.4],mid=[q[0]+c*1.7,q[1]+s*1.7],ln=[-s*.5,c*.5]
  const pts=[k.pos([q[0],q[1]],y+h+.15),k.pos([mid[0]+ln[0],mid[1]+ln[1]],y+h+.5),k.pos(tip,y+h-caida-.6),k.pos([mid[0]-ln[0],mid[1]-ln[1]],y+h+.5)]
  k.b.face('solid',pts,i%2?'#4f7034':'#5d7d3b');k.b.face('solid',[...pts].reverse(),'#45622e')
 }
}

// Lado del predio que da a la calzada oriental de la Av. Suba.
function frenteSuba(q){return lados(q).filter(e=>e.l>5&&queDa(e,[-.755,.656])>.75).sort((a,b)=>b.l-a.l)[0]}
function lateralSur(q){return lados(q).filter(e=>e.l>5&&queDa(e,[.617,.787])>.75).sort((a,b)=>b.l-a.l)[0]}
export const bolardosSmart=[1.4,4.6,8.2,11.6]

// ---------------------------------------------------------------------------
// Smart Fit: cubo negro de tres pisos, filos amarillos y ventanales hundidos.
function* gimnasio(k,q,n,y){
 const cerca=n===2,top=12.1
 k.cuerpo(q,y,y+top,0x2a2b2d,0x3a3b3c)
 yield
 const e=frenteSuba(q),lado=lateralSur(q)
 if(!e)return
 const f=capa(k,e,y,n),w=e.l
 // Planta baja: marco oscuro, persiana, vitrina y acceso con hojas amarillas.
 f.caja(-.05,w+.05,-.4,.35,.3,-.02,0x1b1c1d)
 f.caja(0,w,3.75,4.25,.55,-.02,0x1e1f20)
 f.caja(.4,4.7,.35,3.75,.12,-.02,0x5d6062)
 if(cerca)for(let h=.5;h<3.7;h+=.16)f.caja(.4,4.7,h,h+.05,.16,.1,0x4a4c4e)
 f.vitrina(9.6,w-.4,.35,3.7,.08,1.4)
 f.acceso(7.1,2.6,3.0,.1)
 for(const s of [5.25,8.95])f.caja(s-.32,s+.32,.35,3.7,.2,.02,0xf2b400)
 // Pisos 2 y 3: antepechos y pilares salientes que hunden los ventanales.
 for(const [y0,h] of [[4.25,3.1],[7.35,3.25]]){
  f.vitrina(.3,w-.3,y0+.3,y0+h-.35,.06,1.5)
  f.caja(0,w,y0,y0+.3,.4,-.02,0x202123)
  f.caja(0,w,y0+h-.35,y0+h,.4,-.02,0x202123)
  for(const s of [0,w/3,2*w/3,w])f.caja(s-.3,s+.3,y0,y0+h,.42,-.02,0x262729)
 }
 // Friso del logo y filos amarillos.
 f.caja(-.05,w+.05,10.6,top,.45,-.02,0x161717)
 f.aviso('smart',w*.54,10.68,Math.min(w-1.4,7.6),1.48,.47)
 for(const s of [0,w])f.caja(s-.16,s+.16,3.75,top+.05,.55,.05,0xf0a400)
 f.caja(-.16,w+.16,top-.06,top+.12,.55,.05,0xf0a400)
 if(lado){
  const g=capa(k,lado,y,n),W=lado.l
  const s0=dist2(p(lado,0),p(e,w/2))<dist2(p(lado,W),p(e,w/2))?2.2:W-2.2
  g.caja(s0-.12,s0+.12,4.3,top,.16,-.02,0xf0a400)
  const s=s0<W/2?s0+3.6:s0-3.6
  g.caja(s-3.1,s+3.1,9.9,11.7,.2,-.02,0x161717)
  g.aviso('smart',s,10,5.8,1.5,.22)
  for(let j=0;j<(cerca?3:1);j++)g.vitrina(s-2.6,s+2.6,5+j*1.5,5.9+j*1.5,.06,1.3)
 }
 adoquin(k,e,n,0,w,.25,4.4)
 if(n)for(const s of bolardosSmart)f.caja(s-.08,s+.08,.2,1.0,4.18,4.02,0xf0c000)
 yield
}

// Kokoriko: local de un piso con franja roja, vitrina y bóveda café translúcida.
function* pollo(k,q,n,y){
 const cerca=n===2,top=4.3
 k.cuerpo(q,y,y+top,0xebe5d9,0x9a958b)
 yield
 const e=frenteSuba(q)
 if(!e)return
 const f=capa(k,e,y,n),w=e.l
 f.caja(-.05,w+.05,-.4,.4,.2,-.02,0x8b2a25)
 f.vitrina(.3,w-.3,.4,2.85,.07,1.5)
 f.acceso(w*.7,2.2,2.8,.08)
 f.caja(-.3,w+.3,2.85,4.15,1.1,-.02,0xd4261f)
 f.placa(-.3,w+.3,2.88,2.98,1.11,0xf3c623)
 f.aviso('kokoriko',w/2,3.08,Math.min(w-.6,8),1.0,1.12)
 for(const s of [0,w])f.caja(s-.22,s+.22,0,2.85,.3,-.02,0xd8d0c2)
 if(cerca){f.jardin(1.6,2.2,1.4);bicicletero(f,w-3.4,2.6)}
 // Bóveda café sobre la cubierta, alineada con el frente de la avenida.
 const N=n===2?9:5,R=2.3,largo=Math.min(w-.8,14),u0=(w-largo)/2
 for(let j=0;j<N;j++){
  const a=Math.PI*j/N,b=Math.PI*(j+1)/N
  const v1=-1-R+R*Math.cos(a),v2=-1-R+R*Math.cos(b),h1=y+top+R*.8*Math.sin(a),h2=y+top+R*.8*Math.sin(b)
  const cara=[k.pos(p(e,u0,v2),h2),k.pos(p(e,u0+largo,v2),h2),k.pos(p(e,u0+largo,v1),h1),k.pos(p(e,u0,v1),h1)]
  k.b.face('glass',cara,'#5e4331');k.b.face('glass',[...cara].reverse(),'#5e4331')
 }
 if(n)for(let u=u0;u<=u0+largo+.01;u+=largo/(cerca?6:3))for(let j=0;j<N;j++){
  const a=Math.PI*j/N,b=Math.PI*(j+1)/N
  k.barra(p(e,u,-1-R+R*Math.cos(a)),p(e,u,-1-R+R*Math.cos(b)),y+top+R*.8*Math.sin(a),y+top+R*.8*Math.sin(b),.04,'#3b3631')
 }
 adoquin(k,e,n,0,w,.25,4.4)
 yield
}

// Movistar y Cruz Verde (Av. Suba con Calle 128A): dos pisos de ladrillo con
// tercer piso retrocedido y antenas.
function* drogueria(k,q,n,y){
 const cerca=n===2
 const e=frenteSuba(q)
 k.cuerpo(q,y,y+7.4,'#e0a184',0x8a8279,'brick',.3)
 yield
 if(!e)return
 const atras=caja(e,2,e.l-2,-4.5,-17)
 for(const l of lados(atras))k.franja(l,0,l.l,y+7.2,3.3,0,'#dca085','brick',.3)
 k.plano(atras,()=>y+10.5,0x8a8279)
 const fondo=eje(p(e,2,-4.5),p(e,e.l-2,-4.5)),g=capa(k,fondo,y,n),W=fondo.l
 for(let i=0,N=Math.round(W/3.3);i<N;i++){
  const s=(i+.5)*W/N
  g.caja(s-.95,s+.95,8.05,9.55,.12,-.02,0x3b3a38);g.vitrina(s-.8,s+.8,8.15,9.45,.06,.8)
 }
 g.caja(-.2,W+.2,10.4,10.65,.25,-.2,0x8b4c39)
 if(n)for(const u of [3,5.4]){const r=p(e,u,-9),z=y+10.5;k.barra(r,r,z,z+3.6,.06,'#9fa3a3');k.bloque(e,u,-9,z+2.4,.35,.25,1.1,'#d9dbd8')}
 const f=capa(k,e,y,n),w=e.l,mitad=w*.5
 locales(f,w,{paso:6.6,pilar:0x8e4c37,alto:3.4,semilla:1,cerca})
 // Avisos sobre una banda que vuela medio metro: Cruz Verde al sur y Movistar al norte.
 f.caja(-.1,w+.1,3.55,5.35,.55,-.02,0x6e3a2b)
 f.aviso('cruzverde',mitad/2,3.6,Math.min(mitad-.6,11.6),1.7,.57)
 f.aviso('movistar',mitad+mitad/2,3.6,Math.min(mitad-.6,11.6),1.7,.57)
 for(let i=0,N=Math.round(w/3.3);i<N;i++){
  const s=(i+.5)*w/N
  f.caja(s-1.05,s+1.05,5.6,7.0,.14,-.02,0x3b3a38);f.vitrina(s-.9,s+.9,5.7,6.9,.07,.9)
  f.caja(s-1.12,s+1.12,5.5,5.6,.24,-.02,0xcdbca9)
 }
 f.caja(-.2,w+.2,7.25,7.55,.3,-.2,0x8b4c39)
 adoquin(k,e,n,0,w,.25,4.4)
 yield
}

// Esquina suroccidental de la Av. Suba con Av. 127: tienda Ara con zócalo
// naranja, dos pisos blancos con ventanería corrida y baranda de cerchas.
function* esquinaAra(k,q,n,y,id){
 const cerca=n===2,top=9.8
 k.cuerpo(q,y,y+top,0xecebe5,0x8f9090)
 yield
 const e=lados(q).filter(l=>l.l>5&&queDa(l,[-.617,-.787])>.7).sort((a,b)=>b.l-a.l)[0]
 if(!e)return
 const f=capa(k,e,y,n),w=e.l
 f.caja(-.05,w+.05,-.4,.35,.22,-.02,0x6b6b6b)
 f.caja(-.05,w+.05,.35,3.75,.18,-.02,0xe2622b)
 if(cerca)for(let s=1.45;s<w;s+=1.45)f.caja(s-.025,s+.025,.35,3.75,.21,.15,0xc9521f)
 f.vitrina(.9,w-.9,.45,2.75,.2,1.6)
 if(id===397812904){
  f.acceso(w*.3,2.4,2.75,.2)
  f.caja(w*.62-2.1,w*.62+2.1,2.75,3.7,.3,.18,0xffffff)
  f.aviso('ara',w*.62,2.8,3.4,.86,.31)
 }else{
  f.caja(.6,w-.6,6.0,6.95,.35,-.02,0x141414)
  f.aviso('billares',w/2,6.05,Math.min(w-1.4,8.4),.9,.36)
  f.aviso('parqueadero',w*.3,2.85,3.6,.38,.22)
 }
 f.caja(-.4,w+.4,3.75,4.0,1.2,-.02,0xf3f3ef)
 for(const y0 of [4.25,7.1]){
  f.vitrina(.4,w-.4,y0,y0+1.85,.06,1.5)
  f.caja(-.1,w+.1,y0+1.85,y0+2.1,.42,-.02,0xf3f3ef)
 }
 if(n){
  k.barra(p(e,.2,-.3),p(e,e.l-.2,-.3),y+top+1.1,y+top+1.1,.05,'#f0f0ec')
  for(let u=.2;u<e.l-.4;u+=1.4){
   k.barra(p(e,u,-.3),p(e,u+.7,-.3),y+top,y+top+1.1,.035,'#f0f0ec')
   k.barra(p(e,u+.7,-.3),p(e,u+1.4,-.3),y+top+1.1,y+top,.035,'#f0f0ec')
  }
 }
 yield
}

export function* dibujar(b,t,n,d,altura,T,mats){
 if(!huellas[t.id])return
 atlasNiza(T,mats)
 const k=util(b,altura,T)
 for(const [id,,,q] of d[1]){
  if(!sustituye(id,t.id))continue
  const y=baseDe(k,q)
  if(id===ccNiza)yield* centroNiza(k,q,n,y)
  else if(id===smartFit)yield* gimnasio(k,q,n,y)
  else if(id===kokoriko)yield* pollo(k,q,n,y)
  else if(id===cruzVerde)yield* drogueria(k,q,n,y)
  else yield* esquinaAra(k,q,n,y,id)
 }
}
export const rotulosNiza=Object.keys(filas)

// Obstáculos añadidos fuera de las huellas: palmas, bolardos y pilares.
// Las posiciones se derivan de las mismas huellas al abrir la celda.
const anillos=new Map()
export function arboladoOnce(id,d){
 if(!huellas[id])return
 for(const [pid,,,q] of d[1])if(sustituye(pid,id))anillos.set(pid,q)
 const q=anillos.get(ccNiza),s=q&&ladoMasCerca(q,[-3709,-2333],15)
 if(s)d[3]=d[3].filter(a=>!palmas.some(([u,v])=>dist2(a,p(s,u,v))<3.5))
}
export function murosInstitucionales(id,rect){
 const q=anillos.get(ccNiza)
 if(id==='-15_-9'){
  const pg=eje(patioCarulla[0],patioCarulla[3])
  for(const s of [.3,pg.l-.3])rect(...p(pg,s,0),.34,.34,Math.atan2(pg.dz,pg.dx))
 }
 if(id==='-15_-9'&&q){
  const s=ladoMasCerca(q,[-3709,-2333],15)
  if(s)for(const [u,v] of palmas)rect(...p(s,u,v),.5,.5,Math.atan2(s.dz,s.dx))
  for(const n of lados(q))if(n.l>12&&queDa(n,[-.617,-.787])>.8)
   for(let u=5.6;u<n.l-1;u+=5.6)rect(...p(n,u,1.35),.4,.4,Math.atan2(n.dz,n.dx))
  if(s)for(let u=3;u<s.l-2;u+=4.5)rect(...p(s,u,9.51),.18,.18,Math.atan2(s.dz,s.dx))
 }
 const g=anillos.get(smartFit)
 if(id==='-15_-10'&&g){
  const e=frenteSuba(g)
  if(e)for(const u of bolardosSmart)rect(...p(e,u,4.1),.16,.16,Math.atan2(e.dz,e.dx))
 }
}
