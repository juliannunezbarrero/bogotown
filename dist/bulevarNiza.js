import {letrero,medirLetrero} from './letrasTrazo.js'
// Centro Comercial Bulevar Niza, Av. Suba (Transversal 60) con Av. Calle 127.
// Predio catastral 1239784888 de la celda -14_-9. La huella y sus colisiones
// son las del catastro; aquí se visten sus costados, la cubierta y el espacio
// público inmediato. Referencias: fotos de calle (2025-2026), fotos de Wikimedia
// Commons y ortofoto.
const D2=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])
export function eje(a,b){const l=D2(a,b);return {a,l,dx:(b[0]-a[0])/l,dz:(b[1]-a[1])/l}}
export const P=(e,u,v=0)=>[e.a[0]+e.dx*u+e.dz*v,e.a[1]+e.dz*u-e.dx*v]
const enEje=(e,q)=>{const x=q[0]-e.a[0],z=q[1]-e.a[1];return [x*e.dx+z*e.dz,x*e.dz-z*e.dx]}

// Esquina suroccidental y bordes de referencia, en el sentido de la huella.
// v positivo sale del edificio hacia la calle.
export const ESQUINA=[-3641.9,-2400.8]
export const frenteSuba=eje(ESQUINA,[-3683.2,-2442.8])     // Av. Suba, tambor y marquesina
export const frente127=eje([-3621.9,-2423.2],ESQUINA)      // ochava hacia la Calle 127, acceso principal
export const calle127=eje([-3567,-2438.8],[-3613.4,-2419.6]) // Calle 127, Jumbo y volumen naranja
export const nicho=eje([-3681.3,-2447.5],[-3695.8,-2488.6])  // Av. Suba norte, volumen del logo
export const entradaParqueo=eje([-3560,-2539],[-3552,-2519.2]) // Cra. 58, entrada 2
export const salidaParqueo=eje([-3553.1,-2502.6],[-3559,-2488.2])
const bisectriz=(()=>{
 const a=[frenteSuba.dz,-frenteSuba.dx],b=[frente127.dz,-frente127.dx],l=Math.hypot(a[0]+b[0],a[1]+b[1])
 return [(a[0]+b[0])/l,(a[1]+b[1])/l]
})()
const sobreEsquina=d=>[ESQUINA[0]+bisectriz[0]*d,ESQUINA[1]+bisectriz[1]*d]

const crema='#d9d0bb',cremaJunta='#b8ae98',zocalo='#8f8c84',blanco='#ecebe5',gris='#a7a59d'
const rojo='#8c1626',naranja='#e0582a',verde='#3f9a49',oscuro='#2c363b',metal='#8d9597',acero='#c3c8c6'
const vidrioTambor='#637c79',vidrioVitrina='#4d6466',blancoMarquesina='#ecece6'

// Atlas de rótulos. Fuentes del sistema dibujadas una vez en un canvas.
const W=1024,H=1024
const R={
 logo:[0,0,640,512],jumbo:[640,0,1024,384],d1:[640,384,832,576],p:[832,384,1024,576],
 entrada:[0,512,512,576],salida:[0,576,512,640],tarifa:[512,576,832,768],
 cine1:[0,640,160,896],cine2:[160,640,320,896],optica:[320,640,640,768],lentes:[320,768,640,896],
 taxi:[832,576,1024,672],mupi:[832,672,1024,960],comida:[320,896,640,1024],promo:[640,768,832,1024],
 marca:[0,896,320,1024]
}
const RESPALDO={logo:'#2a6cb6',jumbo:'#3aaa35',d1:'#e3191c',p:'#1c4f9c',entrada:'#173f8a',salida:'#173f8a',
 tarifa:'#f2f1ec',cine1:'#3b2a4a',cine2:'#28465e',optica:'#f4f4f2',lentes:'#2a73c4',taxi:'#ffd400',mupi:'#e8571e',
 comida:'#c8242b',promo:'#1d5fb0',marca:'#f3f1ea'}
export const CLAVE='rotulosBulevar'
export function atlasBulevar(T,mats){
 if(!mats||!T?.CanvasTexture||typeof document==='undefined')return null
 if(mats[CLAVE])return CLAVE
 const c=document.createElement('canvas');c.width=W;c.height=H
 const g=c.getContext('2d')
 const texto=(t,x,y,font,color,ancho,alinear='center')=>{
  g.save();g.font=font;g.fillStyle=color;g.textAlign=alinear;g.textBaseline='middle'
  const w=medirLetrero(g,t);g.translate(x,y);if(ancho&&w>ancho)g.scale(ancho/w,1)
  letrero(g,t,0,0);g.restore()
 }
 const rect=([x0,y0,x1,y1],color)=>{g.fillStyle=color;g.fillRect(x0,y0,x1-x0,y1-y0)}
 // Logo: tres anillos superpuestos (amarillo, verde y azul) sobre la palabra
 // «bulevar» en minúscula y la leyenda CENTRO COMERCIAL. Fondo transparente.
 const anillo=(x,y,rx,ry,rot,color,brillo)=>{
  g.save();g.translate(x,y);g.rotate(rot)
  g.lineWidth=34;g.strokeStyle=color;g.beginPath();g.ellipse(0,0,rx,ry,0,0,2*Math.PI);g.stroke()
  g.lineWidth=9;g.strokeStyle=brillo;g.beginPath();g.ellipse(0,-7,rx-4,ry-5,0,Math.PI*1.08,Math.PI*1.92);g.stroke()
  g.restore()
 }
 anillo(320,262,150,58,-.1,'#f2c418','#fbe68a')
 anillo(318,196,162,64,-.1,'#45a83d','#9fd68a')
 anillo(322,128,126,54,-.1,'#1f63b4','#7fb2e8')
 g.fillStyle='rgba(255,255,255,.0)'
 texto('bulevar',320,388,'900 150px "Arial Rounded MT Bold","Helvetica Neue",Arial,sans-serif','#1f63b4',560)
 texto('CENTRO  COMERCIAL',320,468,'700 42px "Helvetica Neue",Arial,sans-serif','#1f63b4',400)
 // Jumbo: círculo verde con letras blancas.
 g.beginPath();g.arc(832,192,182,0,2*Math.PI);g.fillStyle='#3aaa35';g.fill()
 g.lineWidth=5;g.strokeStyle='#e9f5e6';g.beginPath();g.arc(832,192,168,0,2*Math.PI);g.stroke()
 texto('JUMBO',832,180,'900 100px "Arial Black",Arial,sans-serif','#ffffff',290)
 texto('Cencosud',832,262,'600 32px Arial,sans-serif','#e9f5e6',150)
 rect(R.d1,'#e3191c');texto('D1',736,482,'900 130px "Arial Black",Arial,sans-serif','#ffffff',160)
 rect(R.p,'#1c4f9c');g.strokeStyle='#fff';g.lineWidth=8;g.strokeRect(844,396,168,168)
 texto('P',928,486,'900 150px Arial,sans-serif','#ffffff')
 // Señales del parqueadero (Cra. 58).
 rect(R.entrada,'#173f8a');texto('ENTRADA  2',200,545,'700 42px Arial,sans-serif','#ffffff',330)
 g.fillStyle='#fff';g.beginPath();g.moveTo(400,530);g.lineTo(450,530);g.lineTo(450,516);g.lineTo(484,545);g.lineTo(450,574);g.lineTo(450,560);g.lineTo(400,560);g.fill()
 rect(R.salida,'#173f8a');texto('SALIDA',180,609,'700 42px Arial,sans-serif','#ffffff',260)
 g.beginPath();g.arc(430,608,24,0,2*Math.PI);g.fillStyle='#d8252b';g.fill();g.fillStyle='#fff';g.fillRect(414,603,32,10)
 rect(R.tarifa,'#f2f1ec');g.strokeStyle='#7c1d26';g.lineWidth=10;g.strokeRect(517,581,310,182)
 texto('PARQUEADERO',672,615,'800 40px Arial,sans-serif','#173f8a',270)
 texto('VEHÍCULOS',672,668,'700 30px Arial,sans-serif','#333',240)
 texto('MOTOS  ·  BICICLETAS',672,712,'700 28px Arial,sans-serif','#333',260)
 // Carteleras de cine y avisos de vitrina, genéricos.
 const afiche=([x0,y0,x1,y1],a,b,frase)=>{
  const gr=g.createLinearGradient(0,y0,0,y1);gr.addColorStop(0,a);gr.addColorStop(1,b);g.fillStyle=gr;g.fillRect(x0,y0,x1-x0,y1-y0)
  g.fillStyle='rgba(255,215,150,.55)';g.beginPath();g.arc((x0+x1)/2,y0+95,42,0,2*Math.PI);g.fill()
  g.fillStyle='rgba(20,15,25,.75)';g.fillRect(x0+38,y0+130,x1-x0-76,70)
  texto(frase,(x0+x1)/2,y1-26,'800 22px Arial,sans-serif','#f7efe0',(x1-x0)-24)
 }
 afiche(R.cine1,'#5b3a6e','#1b1320','EN CINES');afiche(R.cine2,'#3a7fb0','#14222f','ESTRENO')
 rect(R.optica,'#f4f4f2');rect([320,740,640,768],'#1d5fb0');texto('ÓPTICA',480,698,'800 70px Arial,sans-serif','#d4232b',280)
 rect(R.lentes,'#2a73c4');texto('NUEVOS LENTES',480,812,'800 40px Arial,sans-serif','#ffffff',290)
 g.beginPath();g.arc(590,862,24,0,2*Math.PI);g.fillStyle='#fff';g.fill()
 rect(R.taxi,'#ffd400');texto('TAXI',928,624,'900 68px Arial,sans-serif','#111',160)
 const gm=g.createLinearGradient(0,672,0,960);gm.addColorStop(0,'#f08a2c');gm.addColorStop(1,'#d23e17')
 g.fillStyle=gm;g.fillRect(832,672,192,288)
 g.fillStyle='rgba(255,255,255,.85)';g.beginPath();g.arc(928,790,54,0,2*Math.PI);g.fill()
 texto('BULEVAR',928,912,'800 30px Arial,sans-serif','#fff',150)
 rect(R.comida,'#c8242b');g.fillStyle='#f6b23a';g.beginPath();g.ellipse(560,950,58,26,0,Math.PI,0);g.fill()
 g.fillStyle='#6b3a1f';g.fillRect(502,952,116,14);g.fillStyle='#f6b23a';g.fillRect(502,966,116,12)
 texto('PLAZOLETA DE COMIDAS',420,960,'800 26px Arial,sans-serif','#fff',170)
 rect(R.promo,'#1d5fb0');g.fillStyle='#ffd12b';g.fillRect(652,900,168,64)
 texto('NUEVA',736,846,'800 40px Arial,sans-serif','#fff',160);texto('COLECCIÓN',736,932,'800 30px Arial,sans-serif','#1d5fb0',150)
 // Placa del tótem: logo reducido sobre fondo claro.
 rect(R.marca,'#f3f1ea')
 g.fillStyle='#1f63b4';g.fillRect(0,1004,320,20)
 texto('BULEVAR NIZA',160,950,'800 58px "Helvetica Neue",Arial,sans-serif','#1f63b4',290)
 const map=new T.CanvasTexture(c)
 map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 mats[CLAVE]=new T.MeshPhongMaterial({map,alphaTest:.4,side:T.DoubleSide,specular:0x161616,shininess:14,emissive:0x0d0d0d})
 return CLAVE
}

// Kit de fachada: alturas absolutas, v hacia la calle, como en frentes85.
function kit(k,e,clave){
 const V=(u,y,v)=>k.pos(P(e,u,v),y)
 const cara=(q,c,m='solid',uv)=>k.b.face(m,q,c,uv)
 function placa(a,b,y,h,v,c,m='solid',uv){
  if(b-a<.01||h-y<.01)return
  cara([V(a,y,v),V(a,h,v),V(b,h,v),V(b,y,v)],c,m,uv??[a*.3,y*.3,a*.3,h*.3,b*.3,h*.3,b*.3,y*.3])
 }
 function caja(a,b,y,h,v0,v1,c,m='solid'){
  if(b-a<.005||h-y<.005||v1-v0<.005)return
  const A=V(a,y,v1),B=V(a,h,v1),C=V(b,h,v1),Dd=V(b,y,v1),E=V(a,y,v0),F=V(a,h,v0),G=V(b,h,v0),Hh=V(b,y,v0)
  cara([A,B,C,Dd],c,m);cara([Hh,G,F,E],c,m);cara([B,F,G,C],c,m)
  cara([E,A,Dd,Hh],c,m);cara([E,F,B,A],c,m);cara([Dd,C,G,Hh],c,m)
 }
 // Listón: frente y cantos visibles, sin tapas ocultas contra el muro.
 function liston(a,b,y,h,v0,v1,c,m='solid'){
  if(b-a<.005||h-y<.005)return
  const A=V(a,y,v1),B=V(a,h,v1),C=V(b,h,v1),Dd=V(b,y,v1),E=V(a,y,v0),Fp=V(a,h,v0),G=V(b,h,v0),Hh=V(b,y,v0)
  cara([A,B,C,Dd],c,m)
  if(h-y>b-a){cara([E,Fp,B,A],c,m);cara([Dd,C,G,Hh],c,m)}
  else{cara([B,Fp,G,C],c,m);cara([E,A,Dd,Hh],c,m)}
 }
 // Rótulo del atlas; sin canvas (pruebas, servidor) queda un plano del color de fondo.
 function aviso(nombre,u,y,w,h,v){
  const [x0,y0,x1,y1]=R[nombre]
  if(!clave)return placa(u-w/2,u+w/2,y,y+h,v,RESPALDO[nombre])
  cara([V(u-w/2,y,v),V(u-w/2,y+h,v),V(u+w/2,y+h,v),V(u+w/2,y,v)],'#ffffff',clave,
   [(x1-.5)/W,1-(y1-.5)/H,(x1-.5)/W,1-(y0+.5)/H,(x0+.5)/W,1-(y0+.5)/H,(x0+.5)/W,1-(y1-.5)/H])
 }
 // Paño acristalado con tono variable; interior con profundidad si se pide.
 function vidrio(a,b,y,h,v,n,c=vidrioVitrina,interior=false,montante=0){
  n=Math.max(1,n)
  const m=(b-a)/n,base=parseInt(c.slice(1),16)
  for(let j=0;j<n;j++){
   const s=a+j*m,t=(j*7+Math.round(a*3))%5
   const tono='#'+Math.min(0xffffff,base+t*0x030302).toString(16).padStart(6,'0')
   placa(s,s+m,y,h,v,tono,'glass',interior?[1,-1024,1,-1023,0,-1023,0,-1024]:undefined)
   if(montante&&j)liston(s-montante,s+montante,y,h,v,v+.11,metal,'steel')
  }
 }
 return {e,V,cara,placa,caja,liston,aviso,vidrio,l:e.l}
}
const dentroPoligono=(q,[x,z])=>{
 let c=false
 for(let i=0,j=q.length-1;i<q.length;j=i++){
  const [xi,zi]=q[i],[xj,zj]=q[j]
  if((zi>z)!==(zj>z)&&x<(xj-xi)*(z-zi)/(zj-zi)+xi)c=!c
 }
 return c
}
const holgado=(q,p,r)=>dentroPoligono(q,p)&&[0,1,2,3,4,5,6,7].every(i=>dentroPoligono(q,[p[0]+r*Math.cos(i*.785),p[1]+r*Math.sin(i*.785)]))

// ---------------- Costados ----------------
// Juntas de enchape solo en el nivel cercano. Las bandas se ven en todos.
function enchape(F,a,b,y,h,v,c,junta,n,paso=2.4,alto=1.2){
 F.placa(a,b,y,h,v,c,'solid')
 if(n<2)return
 for(let t=y+alto;t<h-.1;t+=alto)F.placa(a,b,t-.015,t+.015,v+.006,junta)
 for(let s=a+paso;s<b-.1;s+=paso)F.placa(s-.015,s+.015,y,h,v+.006,junta)
}
function vitrinas(F,a,b,y,n,modulo=4.2,alto=3.9){
 const cantidad=Math.max(1,Math.round((b-a)/modulo)),w=(b-a)/cantidad
 F.placa(a,b,y-.05,y+alto+.75,.02,'#454d50')
 for(let i=0;i<cantidad;i++){
  const s=a+i*w
  // Dos franjas: vidriera con interior y montante superior.
  F.vidrio(s+.18,s+w-.18,y+.35,y+alto*.74,.09,n===2?2:1,vidrioVitrina,true)
  F.vidrio(s+.18,s+w-.18,y+alto*.74+.1,y+alto,.08,1,'#5f777a')
  if(n){
   F.liston(s+.06,s+.2,y+.1,y+alto+.05,.02,.22,acero,'steel')
   F.liston(s+.18,s+w-.18,y+alto*.74-.02,y+alto*.74+.1,.04,.2,acero,'steel')
   F.liston(s+.18,s+w-.18,y+.12,y+.35,.02,.18,'#3c4245')
  }
 }
 if(n)F.liston(b-.2,b-.06,y+.1,y+alto+.05,.02,.22,acero,'steel')
 F.caja(a,b,y+alto+.05,y+alto+.75,.02,.3,'#3e4649')
}
function corona(F,a,b,top,c=crema){
 F.caja(a,b,top-.95,top-.62,-.05,.3,'#c9c0ab')
 F.caja(a,b,top-.62,top+.55,-.25,.14,c)
 F.caja(a-.02,b+.02,top+.55,top+.66,-.3,.2,'#bdb5a2')
}
const ESTILOS={
 crema(F,a,b,g,y,top,n){
  F.placa(a,b,g-.4,y+.2,.07,zocalo,'cement')
  enchape(F,a,b,y+.2,top-.9,.04,crema,cremaJunta,n)
  if(n)F.caja(a,b,y+4.4,y+4.75,.04,.32,'#cbc2ad')
  corona(F,a,b,top)
 },
 comercial(F,a,b,g,y,top,n){
  F.placa(a,b,g-.4,y+.1,.07,zocalo,'cement')
  vitrinas(F,a,b,y,n)
  enchape(F,a,b,y+4.65,top-.9,.04,crema,cremaJunta,n)
  corona(F,a,b,top)
 },
 rojo(F,a,b,g,y,top,n){
  F.placa(a,b,g-.4,y+.1,.07,zocalo,'cement')
  vitrinas(F,a,b,y,n)
  // Paños rojos vidriados con retícula de perfiles claros.
  F.placa(a,b,y+4.65,top-.6,.05,rojo)
  const paso=1.25
  for(let s=a+paso;s<b-.1;s+=paso){
   const mayor=Math.round((s-a)/paso)%2===0
   if(n===2||mayor&&n)F.liston(s-.03,s+.03,y+4.65,top-.6,.05,mayor?.17:.1,'#d9d4d2','steel')
  }
  for(let t=y+4.65+paso;t<top-.7;t+=paso)if(n)F.liston(a,b,t-.025,t+.025,.05,.12,'#d9d4d2','steel')
  F.caja(a,b,top-.6,top+.55,-.25,.16,'#7d1723')
 },
 naranja(F,a,b,g,y,top,n){
  F.placa(a,b,g-.4,y+.1,.07,zocalo,'cement')
  vitrinas(F,a,b,y,n,5)
  F.placa(a,b,y+4.65,top-.6,.05,naranja,'solid')
  if(n)for(let s=a+3;s<b-.2;s+=3)F.liston(s-.04,s+.04,y+4.65,top-.6,.05,.1,'#b9441f')
  if(n)for(let t=y+7.6;t<top-.8;t+=3)F.placa(a,b,t-.03,t+.03,.07,'#b9441f')
  F.caja(a,b,top-.6,top+.55,-.25,.12,'#c94c22')
 },
 verde(F,a,b,g,y,top,n){
  F.placa(a,b,g-.4,y+.3,.07,zocalo,'cement')
  F.placa(a,b,y+.3,top-4,.05,verde,'steel')
  if(n)for(let s=a+1.6;s<b-.1;s+=1.6)F.liston(s-.025,s+.025,y+.3,top-4,.05,.11,'#cfe0cf','steel')
  if(n)for(let t=y+1.9;t<top-4;t+=1.6)F.placa(a,b,t-.02,t+.02,.07,'#cfe0cf')
  enchape(F,a,b,top-4,top-.9,.04,crema,cremaJunta,n)
  const ventanas=Math.max(1,Math.round((b-a)/3.2))
  for(let i=0;i<ventanas;i++){
   const s=a+(i+.5)*(b-a)/ventanas
   F.caja(s-1.05,s+1.05,top-3.35,top-1.5,.04,.14,'#e8e4da')
   F.vidrio(s-.92,s+.92,top-3.22,top-1.63,.15,n===2?2:1,'#56696d')
  }
  corona(F,a,b,top)
 },
 oscuro(F,a,b,g,y,top,n){
  F.placa(a,b,g-.4,y+.25,.07,'#4b5357','cement')
  const piso=4.2
  for(let t=y+.25;t<top-1;t+=piso){
   const h=Math.min(top-.7,t+piso)
   F.vidrio(a,b,t,h-.45,.08,Math.round((b-a)/1.55),'#33434b',false,n===2?.035:0)
   F.placa(a,b,h-.45,h,.07,'#20282c')
  }
  if(n)for(let s=a;s<=b+.01;s+=(b-a)/Math.max(1,Math.round((b-a)/4.65)))F.liston(s-.05,s+.05,y+.25,top-.6,.06,.22,'#5d676b','steel')
  F.caja(a,b,top-.7,top+.5,-.2,.2,'#262e32')
 },
 blanco(F,a,b,g,y,top,n){
  F.placa(a,b,g-.4,y+.6,.07,gris,'cement')
  F.placa(a,b,y+.6,top-.7,.04,blanco)
  if(n)F.caja(a,b,y+4.35,y+4.6,.04,.24,'#dcdad3')
  const filas=[y+5.6,y+9.4]
  const cantidad=Math.floor((b-a-1)/3.6)
  for(const t of filas)for(let i=0;i<cantidad;i++){
   const s=a+(i+.5)*(b-a)/cantidad
   F.liston(s-.62,s+.62,t,t+1.5,.04,.12,'#d6d4cc')
   F.vidrio(s-.5,s+.5,t+.12,t+1.38,.13,1,'#4f6064')
  }
  if(n)for(let p=a+7.5;p<b-1;p+=7.5)F.liston(p-.3,p+.3,y+.6,top-.7,.04,.26,'#f2f1ec')
  F.caja(a,b,top-.7,top+.45,-.2,.12,'#e2e0d9')
 },
 servicio(F,a,b,g,y,top,n){
  F.placa(a,b,g-.4,top-.6,.04,gris)
  if(n)for(let t=y+3;t<top-1;t+=3)F.placa(a,b,t-.02,t+.02,.05,'#8f8d86')
  F.caja(a,b,top-.6,top+.4,-.2,.1,'#9b9992')
 }
}
// Puertas de vidrio con manijas, marco, umbral, marquesina y escalinata.
// v0 adelanta todo el conjunto sobre las vitrinas del costado.
function puerta(F,u,w,y,g,n,{alto=3.1,vuelo=1.6,marco='#e6e5df',escalones=true,v0=.12}={}){
 const a=u-w/2,b=u+w/2
 F.caja(a-.45,b+.45,y-.06,y+.04,v0-.2,v0+.5,'#9a978f')
 F.placa(a,b,y,y+alto,v0,'#1c2224')
 const hojas=Math.max(2,Math.round(w/1.2))
 F.vidrio(a+.08,b-.08,y+.05,y+alto-.55,v0+.04,hojas,'#3f5659',true)
 F.vidrio(a+.08,b-.08,y+alto-.48,y+alto-.08,v0+.04,1,'#536a6c')
 F.caja(a-.12,a+.08,y,y+alto,v0,v0+.16,'#3c4346','steel');F.caja(b-.08,b+.12,y,y+alto,v0,v0+.16,'#3c4346','steel')
 F.caja(a,b,y+alto-.55,y+alto-.47,v0,v0+.12,'#3c4346','steel')
 if(n){
  for(let i=1;i<hojas;i++){
   const s=a+.08+i*(w-.16)/hojas
   F.caja(s-.03,s+.03,y+.05,y+alto-.55,v0+.04,v0+.1,'#3c4346','steel')
   for(const d of [-.14,.14])F.caja(s+d-.018,s+d+.018,y+.85,y+1.95,v0+.13,v0+.19,acero,'steel')
  }
 }
 // Marquesina con canto y filete.
 F.caja(a-.6,b+.6,y+alto+.05,y+alto+.38,v0-.1,v0+vuelo,marco)
 F.caja(a-.6,b+.6,y+alto+.38,y+alto+.45,v0+vuelo-.08,v0+vuelo+.02,'#b8b7b1')
 if(n)F.placa(a-.5,b+.5,y+alto+.04,y+alto+.05,v0+vuelo-.1,'#fff6d8','warm')
 if(escalones&&y-g>.08){
  const pasos=Math.min(6,Math.ceil((y-g)/.16)),alzada=(y-g)/pasos
  for(let i=1;i<=pasos;i++)F.caja(a-.6,b+.6,g-.25,y-i*alzada+.02,v0+.5,v0+.5+i*.34,'#aaa69c','cement')
 }
}
// Vano de una puerta dentro de un costado: zócalo, marco oscuro y paño superior
// del mismo acabado que el resto del costado.
const SUPERIOR={rojo:[rojo,'solid'],naranja:[naranja,'solid'],blanco:[blanco,'solid'],vidrioBajo:[blanco,'solid'],oscuro:['#2a3438','glass'],verde:[verde,'steel']}
function dintel(F,a,b,g,y,top,estilo){
 const [c,m]=SUPERIOR[estilo]??[crema,'solid']
 F.placa(a,b,g-.4,y+.1,.07,zocalo,'cement')
 F.placa(a,b,y+.1,y+3.6,.05,'#3b4144','cement')
 F.placa(a,b,y+3.6,top-.6,.05,c,m)
 F.caja(a,b,top-.6,top+.55,-.25,.14,'#c9c0ab')
}

// ---------------- Tambor, acceso y marquesina de la esquina ----------------
// Tambor acristalado sobre la Av. Suba: arco rebajado de u=6 a u=42 que sale
// 2,6 m de la línea catastral. La esquina y la ochava siguen sus mismas bandas.
export const TAMBOR={desde:6,hasta:42,flecha:1.9}
export function arcoTambor(segmentos=20){
 const {desde,hasta,flecha}=TAMBOR,c=(hasta-desde)/2,R=(c*c+flecha*flecha)/(2*flecha),m=(desde+hasta)/2
 return Array.from({length:segmentos+1},(_,i)=>{
  const u=desde+(hasta-desde)*i/segmentos
  return P(frenteSuba,u,flecha-R+Math.sqrt(Math.max(0,R*R-(u-m)*(u-m))))
 })
}
// Bandas del tambor: vitrina con interior, montante, faja metálica, vidrio
// superior y corona de aros. Se usan en el arco y en los tramos rectos.
function bandas(k,F,a,b,y,g,n,i,clave){
 F.placa(a,b,g-.4,y+.3,0,'#5b6366','cement')
 F.vidrio(a+.05,b-.05,y+.3,y+3.3,.02,n===2?Math.max(1,Math.round((b-a)/1.6)):1,vidrioVitrina,true)
 if(n&&[2,7,13].includes(i)){
  const nombre=['optica','lentes','promo'][[2,7,13].indexOf(i)],u=(a+b)/2
  F.aviso(nombre,u,y+.55,Math.min(2.4,b-a-.4),2.4,.09)
 }
 F.vidrio(a+.05,b-.05,y+3.4,y+4.25,.02,1,'#5c7476')
 F.caja(a,b,y+4.25,y+5.05,-.05,.28,'#9aa3a4','steel')
 if(n)for(const t of [4.45,4.75])F.placa(a,b,y+t,y+t+.05,.3,'#d5dad9','steel')
 F.vidrio(a,b,y+5.05,y+9.45,.01,1,vidrioTambor)
 if(n)F.placa(a,b,y+7.2,y+7.27,.05,'#a8b0b0','steel')
 F.caja(a,b,y+9.45,y+10.3,-.05,.4,'#aeb6b7','steel')
 if(n)for(const t of [9.65,9.95])F.placa(a,b,y+t,y+t+.06,.42,'#e1e5e3','steel')
 F.liston(a-.06,a+.06,y+.3,y+9.45,0,n===2?.2:.12,'#7f8789','steel')
 void clave
}
function* tambor(k,y,n,clave){
 const puntos=arcoTambor(n===2?20:n?12:6)
 for(let i=1;i<puntos.length;i++){
  const e=eje(puntos[i-1],puntos[i]),F=kit(k,e,clave)
  bandas(k,F,0,e.l,y,k.piso(puntos[i]),n,i,clave)
  if(i===10&&n)F.aviso('d1',e.l/2,y+5.7,1.9,1.9,.42)
  if(i%4===0)yield
 }
 // Esquina y ochava con las mismas bandas, en paños rectos.
 const S=kit(k,frenteSuba,clave),O=kit(k,frente127,clave)
 bandas(k,S,0,TAMBOR.desde,y,k.piso(ESQUINA),n,0,clave)
 bandas(k,O,17.6,frente127.l,y,k.piso(ESQUINA),n,4,clave)
 // Tapa del tambor bajo la marquesina.
 k.plano(puntos,()=>y+10.3,'#b6bcbc')
}
// Marquesina en punta sobre la esquina: lados paralelos a la Av. Suba y a
// la ochava, proa levantada. Intradós blanco con luminarias y retícula.
export function marquesinaPlanta(){
 return [sobreEsquina(9.5),P(frenteSuba,46,6.3),P(frenteSuba,46,-9),P(frente127,6,-9),P(frente127,6,6.3)]
}
const alturaMarquesina=(y,q)=>y+12.4+2*Math.max(0,1-D2(q,sobreEsquina(9.5))/42)
function* marquesina(k,y,n){
 const q=marquesinaPlanta(),espesor=.75,blancura=blancoMarquesina
 const alto=p=>alturaMarquesina(y,p)
 // Cara superior (normal hacia arriba) e intradós (normal hacia abajo).
 k.plano(q,p=>alto(p)+espesor,'#d9d9d3')
 for(let i=1;i<q.length-1;i++){
  const t=[q[0],q[i],q[i+1]]
  const cara=t.map(p=>k.pos(p,alto(p)))
  const [a,b,c]=cara,ny=(b[2]-a[2])*(c[0]-a[0])-(b[0]-a[0])*(c[2]-a[2])
  k.b.face('solid',ny<0?cara:[a,c,b],blancura)
 }
 // Cantos perimetrales con filete inferior.
 const cx=q.reduce((t,p)=>t+p[0],0)/q.length,cz=q.reduce((t,p)=>t+p[1],0)/q.length
 const centro=k.pos([cx,cz],alto([cx,cz]))
 for(let i=0;i<q.length;i++){
  if(i===2)continue
  const a=q[i],b=q[(i+1)%q.length],ya=alto(a),yb=alto(b)
  caraHacia(k,'solid',[k.pos(a,ya),k.pos(a,ya+espesor),k.pos(b,yb+espesor),k.pos(b,yb)],'#f1f1ec',centro)
  if(n){
   const e=eje(a,b),af=P(e,0,0),bf=P(e,e.l,0)
   caraHacia(k,'solid',[k.pos(af,ya-.12),k.pos(af,ya+.02),k.pos(bf,yb+.02),k.pos(bf,yb-.12)],'#c3c4be',centro)
  }
 }
 yield
 if(!n)return
 // Lucernario reticulado sobre el tambor: vigas de acero bajo el intradós.
 const ejeL=eje(P(frenteSuba,6,-1),P(frenteSuba,38,-1))
 for(let s=0;s<=ejeL.l;s+=n===2?1.6:3.2){
  const a=P(ejeL,s,-6),b=P(ejeL,s,3.5)
  k.barra(a,b,alto(a)-.12,alto(b)-.12,.06,'#8c8f8a')
 }
 for(let t=-6;t<=3.5;t+=n===2?1.9:4.75){
  const a=P(ejeL,0,t),b=P(ejeL,ejeL.l,t)
  k.barra(a,b,alto(a)-.2,alto(b)-.2,.09,'#7c807b')
 }
 if(n<2)return
 // Luminarias empotradas.
 for(let s=-2;s<44;s+=4.5)for(const t of [1.5,4.5]){
  const p=P(frenteSuba,s,t)
  if(!dentroPoligono(q,p))continue
  const h=alto(p)-.01,r=.22
  const cara=[[-r,-r],[r,-r],[r,r],[-r,r]].map(([a,b])=>k.pos([p[0]+a,p[1]+b],h))
  k.b.face('warm',cara,'#fff3d6')
 }
 yield
}
// Columnas blancas en abanico, cónicas, desde un dado común.
const ABANICOS=()=>[
 [sobreEsquina(4.4),[sobreEsquina(8.2),P(frenteSuba,7,4.6),P(frente127,23,4.6)]],
 [P(frenteSuba,22,4.3),[P(frenteSuba,14,5.6),P(frenteSuba,30,5.6)]],
 [P(frenteSuba,41,2.9),[P(frenteSuba,35,5.2),P(frenteSuba,45,5.4)]],
 [P(frente127,3.5,3.8),[P(frente127,.5,5.6),P(frente127,8.5,5.6)]]
]
function columnas(k,y,n){
 for(const [base,cabezas] of ABANICOS()){
  const g=k.piso(base)
  k.b.box('solid','#dedcd5',base[0],.25,base[1],.95,.5,.95,Math.atan2(frenteSuba.dz,frenteSuba.dx))
  for(const c of cabezas)k.barra(base,c,g+.45,alturaMarquesina(y,c),.34,'#efefea',.2)
  if(n===2)k.barra(base,base,g-.1,g+.62,.52,'#cfcdc6',.5)
 }
}
function* accesoPrincipal(k,y,n){
 const F=kit(k,frente127),g=Math.min(k.piso(P(frente127,9)),k.piso(P(frente127,17)))
 // Pórtico blanco profundo con puertas de vidrio retranqueadas.
 F.caja(8.4,17.6,y+4.55,y+5.75,-.2,2.4,'#f2f1ec')
 for(const s of [8.4,16.8])F.caja(s,s+.8,g-.2,y+4.55,-.2,2.4,'#f2f1ec')
 F.placa(9.2,16.8,y+4.45,y+4.55,2.2,'#fff3d6','warm')
 F.placa(8.4,17.6,y+3.5,y+4.55,.04,'#2a3134')
 F.placa(8.4,17.6,y-.3,y+3.5,.03,'#2a3134')
 puerta(F,13,6.4,y,g,n,{alto:3.45,vuelo:.2,escalones:false,v0:.1})
 // Escalinata ancha hacia la plazoleta.
 const pasos=Math.max(3,Math.min(8,Math.round((y-g+.5)/.15)))
 for(let i=0;i<pasos;i++){
  const h=y-(i+1)*(y-g+.35)/pasos
  F.caja(4.5,21.5,g-.3,h+.02,2.4,2.4+(i+1)*.36,i%2?'#b3aea3':'#aca79b','cement')
 }
 if(n){
  // Barandas centrales de acero.
  for(const s of [10.5,15.5]){
   const a=P(frente127,s,2.5),b=P(frente127,s,2.4+pasos*.36)
   k.barra(a,b,y+1,k.piso(b)+.95,.03,acero,.03,'steel')
   for(const p of [a,b])k.barra(p,p,k.piso(p),k.piso(p)+1,.025,acero,.025,'steel')
  }
 }
 yield
 // Rampa con baranda en el tramo del volumen rojo.
 F.caja(.4,8,g-.3,y-.02,.4,2.1,'#aaa59a','cement')
 if(n)for(const v of [.45,2.05]){
  k.barra(P(frente127,.4,v),P(frente127,8,v),g+.95,y+.95,.035,acero,.035,'steel')
  for(let s=.4;s<=8.01;s+=1.9)k.barra(P(frente127,s,v),P(frente127,s,v),k.piso(P(frente127,s,v)),k.piso(P(frente127,s,v))+.95,.025,acero,.025,'steel')
 }
}

// ---------------- Cubierta ----------------
const DOMO=[-3615,-2490],EJE_LUCERNARIO=[.953,.305]
function caraHacia(k,m,q,c,centro,afuera=true){
 const [a,b,d]=q,ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],vx=d[0]-a[0],vy=d[1]-a[1],vz=d[2]-a[2]
 const nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx
 const mx=q.reduce((s,p)=>s+p[0],0)/q.length-centro[0],my=q.reduce((s,p)=>s+p[1],0)/q.length-centro[1],mz=q.reduce((s,p)=>s+p[2],0)/q.length-centro[2]
 const fuera=nx*mx+ny*my+nz*mz>0
 k.b.face(m,fuera===afuera?q:[...q].reverse(),c)
}
// Cúpula de vidrio de meridianos y paralelos sobre un anillo, más de media
// esfera, como en las fotos del techo. Radio aproximado por la ortofoto.
function* cupula(k,base,n){
 const R=10.5,anillo=1.5,y0=base+anillo,inicio=-.33
 const yc=y0-R*Math.sin(inicio)
 const segmentos=n===2?28:n?18:12,bandas=n===2?9:n?6:4
 const [x,z]=DOMO,centro=k.pos(DOMO,yc)
 const pt=(t,f)=>[x+R*Math.cos(t)*Math.cos(f),z+R*Math.cos(t)*Math.sin(f)]
 // Anillo de base y su cornisa.
 for(let i=0;i<segmentos;i++){
  const f0=2*Math.PI*i/segmentos,f1=2*Math.PI*(i+1)/segmentos,r=R*Math.cos(inicio)+.35
  const a=[x+r*Math.cos(f0),z+r*Math.sin(f0)],b=[x+r*Math.cos(f1),z+r*Math.sin(f1)]
  caraHacia(k,'cement',[k.pos(a,base-.2),k.pos(b,base-.2),k.pos(b,y0),k.pos(a,y0)],'#c5c0b3',k.pos(DOMO,y0))
  caraHacia(k,'solid',[k.pos(a,y0),k.pos(b,y0),k.pos(DOMO,y0+.02)],'#9fa39e',k.pos(DOMO,y0-5))
 }
 for(let j=0;j<bandas;j++){
  const t0=inicio+(Math.PI/2-inicio)*j/bandas,t1=inicio+(Math.PI/2-inicio)*(j+1)/bandas
  for(let i=0;i<segmentos;i++){
   const f0=2*Math.PI*i/segmentos,f1=2*Math.PI*(i+1)/segmentos
   const h=t=>yc+R*Math.sin(t)
   const q=[k.pos(pt(t0,f0),h(t0)),k.pos(pt(t0,f1),h(t0)),k.pos(pt(t1,f1),h(t1))]
   if(j<bandas-1)q.push(k.pos(pt(t1,f0),h(t1)))
   caraHacia(k,'glass',q,(i+j)%3?'#7d97a1':'#8aa2aa',centro)
   if(n){
    // Meridiano y paralelo como platinas sobre el vidrio.
    const r=R+.07,ancho=.07
    const P3=(t,f,d=0)=>{const ff=f+d/(r*Math.max(.15,Math.cos(t)));return k.pos([x+r*Math.cos(t)*Math.cos(ff),z+r*Math.cos(t)*Math.sin(ff)],yc+r*Math.sin(t))}
    caraHacia(k,'steel',[P3(t0,f0,-ancho),P3(t0,f0,ancho),P3(t1,f0,ancho),P3(t1,f0,-ancho)],'#dfe3e2',centro)
    const tt=t0,dt=ancho/r
    caraHacia(k,'steel',[P3(tt-dt,f0),P3(tt-dt,f1),P3(tt+dt,f1),P3(tt+dt,f0)],'#dfe3e2',centro)
   }
  }
  if(j%2)yield
 }
 // Linterna de remate.
 const tope=yc+R
 k.barra(DOMO,DOMO,tope-.1,tope+.9,.55,'#d4d8d6',.35,'steel')
 if(n)k.barra(DOMO,DOMO,tope+.9,tope+2.3,.05,'#555',.03)
 yield
}
// Bóveda de cañón vidriada con costillas, recortada a la huella.
function* lucernario(k,q,base,a,b,n,ancho=6.5,flecha=2.4){
 const e=eje(a,b),N=n===2?8:n?5:3,F=kit(k,e)
 const yb=base+.75
 F.caja(0,e.l,base-.1,yb,-ancho/2-.3,-ancho/2,'#b9b4a8','cement')
 F.caja(0,e.l,base-.1,yb,ancho/2,ancho/2+.3,'#b9b4a8','cement')
 const seccion=Array.from({length:N+1},(_,i)=>{const t=Math.PI*i/N;return [ancho/2*Math.cos(t),yb+flecha*Math.sin(t)]})
 for(let i=0;i<N;i++){
  const [v0,h0]=seccion[i],[v1,h1]=seccion[i+1]
  const cara=[k.pos(P(e,0,v0),h0),k.pos(P(e,e.l,v0),h0),k.pos(P(e,e.l,v1),h1),k.pos(P(e,0,v1),h1)]
  caraHacia(k,'glass',cara,i%2?'#7f989f':'#87a0a6',k.pos(P(e,e.l/2,0),yb-1))
 }
 for(const u of [0,e.l]){
  for(let i=0;i<N;i++){
   const [v0,h0]=seccion[i],[v1,h1]=seccion[i+1]
   caraHacia(k,'glass',[k.pos(P(e,u,v0),h0),k.pos(P(e,u,v1),h1),k.pos(P(e,u,0),yb)],'#8aa2a8',k.pos(P(e,e.l/2,0),yb+1))
  }
 }
 yield
 // Costillas como platinas sobre el vidrio, cumbrera tubular.
 if(n){
  const cuantas=Math.max(2,Math.round(e.l/(n===2?3:6)))
  for(let j=0;j<=cuantas;j++){
   const u=e.l*j/cuantas
   for(let i=0;i<N;i++){
    const [v0,h0]=seccion[i],[v1,h1]=seccion[i+1],r=1.02
    caraHacia(k,'steel',[k.pos(P(e,u-.06,v0*r),h0+.04),k.pos(P(e,u+.06,v0*r),h0+.04),k.pos(P(e,u+.06,v1*r),h1+.04),k.pos(P(e,u-.06,v1*r),h1+.04)],'#d6d9d4',k.pos(P(e,u,0),yb-1))
   }
  }
 }
 k.barra(P(e,0,0),P(e,e.l,0),yb+flecha+.05,yb+flecha+.05,.09,'#d6d9d4')
 void q
}
// Tramo continuo más largo del eje que cabe holgado dentro de la huella.
function tramoDentro(q,origen,dir,desde,hasta,margen){
 let mejor=null,ini=null
 for(let s=desde;s<=hasta+.01;s+=1){
  const ok=holgado(q,[origen[0]+dir[0]*s,origen[1]+dir[1]*s],margen)
  if(ok&&ini===null)ini=s
  if((!ok||s+1>hasta+.01)&&ini!==null){
   const fin=ok?s:s-1
   if(fin-ini>6&&(!mejor||fin-ini>mejor[1]-mejor[0]))mejor=[ini,fin]
   ini=null
  }
 }
 return mejor&&mejor.map(s=>[origen[0]+dir[0]*s,origen[1]+dir[1]*s])
}
export function canchas(){
 // Canchas sintéticas con malla: una sobre el volumen del logo (se ve desde
 // la Av. Suba, como en la foto) y otra en la cubierta general a su oriente.
 const e=frenteSuba,m=nicho
 return [[[P(m,1,-1),P(m,23,-1),P(m,23,-15),P(m,1,-15)],4.55],
  [[P(e,28,-17),P(e,53,-17),P(e,53,-31),P(e,28,-31)],0]]
}
function* cubierta(k,q,y,top,n){
 const base=top
 yield* cupula(k,base,n)
 // Lucernarios: eje noroeste-sureste por la cúpula y uno paralelo al nororiente.
 const d=EJE_LUCERNARIO,perp=[d[1],-d[0]]
 for(const [desplazado,desde,hasta] of [[0,12.5,64],[0,-64,-12.5],[-26,-50,50]]){
  const o=[DOMO[0]+perp[0]*desplazado,DOMO[1]+perp[1]*desplazado]
  const tramo=tramoDentro(q,o,d,desde,hasta,4.2)
  if(tramo)yield* lucernario(k,q,base,...tramo,n)
 }
 // Canchas de microfútbol con malla perimetral y reflectores.
 for(const [c,sobre] of canchas()){
  if(!c.every(p=>dentroPoligono(q,p)))continue
  const base=top+sobre
  k.plano(c,()=>base+.06,'#3f7d3a')
  const e=eje(c[0],c[1]),f=eje(c[1],c[2])
  if(n){
   const lineas=[[0,e.l,-.08,-.02],[0,e.l,-f.l+.02,-f.l+.08],[e.l/2-.03,e.l/2+.03,-f.l,0]]
   for(const [a,b,v0,v1] of lineas)k.plano([P(e,a,v0),P(e,b,v0),P(e,b,v1),P(e,a,v1)],()=>base+.08,'#e9ece6')
  }
  const postes=n===2?4:n?2:1
  for(const [a,b] of [[c[0],c[1]],[c[1],c[2]],[c[2],c[3]],[c[3],c[0]]]){
   const g=eje(a,b)
   for(let i=0;i<=postes;i++){
    const p=P(g,g.l*i/postes)
    k.barra(p,p,base,base+6.5,.06,'#2f5d3a',.05)
   }
   // Malla: hilos horizontales entre postes.
   if(n)for(const t of n===2?[1.6,3.2,4.8,6.45]:[6.45])k.barra(a,b,base+t,base+t,.018,'#2f5d3a')
  }
  for(const p of [c[0],c[2]]){
   k.barra(p,p,base,base+9,.09,'#56605c',.07)
   if(n)k.b.box('steel','#c9cfcc',p[0],base+9.1-k.piso(p),p[1],1.2,.5,.3,0)
  }
  yield
 }
 // Membrana roja junto a la cúpula, como en las fotos de la cubierta.
 const ejeL=eje(DOMO,[DOMO[0]+d[0],DOMO[1]+d[1]])
 for(const [a,b,c,e2] of [[-34,-13,-12,-3],[13,30,3,12]]){
  const zona=[P(ejeL,a,c),P(ejeL,b,c),P(ejeL,b,e2),P(ejeL,a,e2)]
  if(zona.every(p=>holgado(q,p,1)))k.plano(zona,()=>base+.04,'#a8433b')
 }
 yield
 // Campos de paneles solares en filas paralelas al eje de los lucernarios
 // (sureste y noroeste en la ortofoto). Equipos de aire en el resto.
 const lasCanchas=canchas(),planta=marquesinaPlanta()
 const libres=p=>holgado(q,p,3.2)&&D2(p,DOMO)>15&&!lasCanchas.some(([c])=>dentroPoligono(c,p))&&!dentroPoligono(planta,p)
 const fueraLucernario=p=>{const x=p[0]-DOMO[0],z=p[1]-DOMO[1],w=x*d[1]-z*d[0];return Math.abs(w)>6.5&&Math.abs(w+26)>6.5}
 const campos=[[[-3625,-2574],8,6],[[-3705,-2522],5,5],[[-3580,-2542],6,4]]
 let cuenta=0
 for(const [o,filas,columnas] of campos){
  const e=eje(o,[o[0]+d[0],o[1]+d[1]])
  for(let i=0;i<filas;i++)for(let j=0;j<columnas;j++){
   const u=j*6.4,v=-i*2.6,p=P(e,u+3,v)
   if(!libres(p)||!fueraLucernario(p))continue
   if(n){
    const cara=[k.pos(P(e,u,v-.9),base+.3),k.pos(P(e,u,v+.9),base+1),k.pos(P(e,u+6,v+.9),base+1),k.pos(P(e,u+6,v-.9),base+.3)]
    caraHacia(k,'steel',cara,(i+j)%3?'#23324a':'#2a3a52',k.pos(p,base-3))
   }else k.plano([P(e,u,v-.9),P(e,u+6,v-.9),P(e,u+6,v+.9),P(e,u,v+.9)],()=>base+.5,'#25344c')
  }
  yield
 }
 for(let gx=-3712;gx<-3526;gx+=n===2?12:18)for(let gz=-2595;gz<-2405;gz+=n===2?12:18){
  const p=[gx+5,gz+5]
  if(!libres(p)||!fueraLucernario(p)||campos.some(([o])=>D2(o,p)<30))continue
  if(Math.abs((gx/6+gz/6)|0)%3!==1)continue
  k.b.box('steel','#b7bbb8',p[0],base+.8-k.piso(p),p[1],3.2,1.6,2.1,.31)
  if(n===2)k.b.box('solid','#5d6361',p[0],base+1.66-k.piso(p),p[1],2.4,.12,1.4,.31)
  if(++cuenta%8===0)yield
 }
}

// ---------------- Mobiliario a pie de calle ----------------
function banca(k,e,u,v){
 const y=k.piso(P(e,u,v))
 k.bloque(e,u,v,y+.42,1.8,.55,.08,'#7a5a3e')
 k.bloque(e,u,v-.24,y+.5,1.8,.08,.42,'#6e5138')
 for(const d of [-.7,.7])k.bloque(e,u+d,v,y,.1,.5,.42,'#3c4244')
}
function luminaria(k,e,u,v,h=6){
 const q=P(e,u,v),y=k.piso(q),c=P(e,u,v+.9)
 k.barra(q,q,y,y+h,.07,'#4f5557',.05)
 k.barra(q,c,y+h-.05,y+h+.1,.04,'#4f5557')
 k.bloque(e,u,v+.95,y+h,.32,.75,.14,'#3b4042')
 k.bloque(e,u,v+.95,y+h-.02,.24,.6,.03,'#fff1cf','warm')
}
function bolardo(k,e,u,v){
 const q=P(e,u,v),y=k.piso(q)
 k.barra(q,q,y,y+.85,.11,'#5a6062',.1)
 k.barra(q,q,y+.68,y+.74,.115,'#e8e2c9',.115)
}
function bicicletero(k,e,u,v){
 const y=k.piso(P(e,u,v))
 for(let i=0;i<4;i++){
  const s=u+i*.85,a=P(e,s,v-.35),b=P(e,s,v+.35)
  k.barra(a,a,y,y+.75,.025,acero,.025,'steel');k.barra(b,b,y,y+.75,.025,acero,.025,'steel')
  k.barra(a,b,y+.75,y+.75,.025,acero,.025,'steel')
 }
}
function matera(k,e,u,v,w,d,n){
 const y=k.piso(P(e,u,v))
 k.bloque(e,u,v,y-.1,w,d,.65,'#8d8a82','cement')
 k.bloque(e,u,v,y+.55,w-.16,d-.16,.06,'#4b3a2b')
 if(n===2)for(let i=0;i<Math.max(3,w*2.2);i++){
  const s=u-w/2+.25+i*(w-.5)/Math.max(2,w*2.2-1),q0=P(e,s,v-d/4),q1=P(e,s+.35,v+d/4)
  const h=.9+.35*Math.sin(i*2.1)
  k.b.face('ash',[k.pos(q0,y+.6),k.pos(q1,y+.6),k.pos(q1,y+.6+h),k.pos(q0,y+.6+h)],i%2?'#6f9a4a':'#5c8a3e',[0,0,1,0,1,1,0,1])
 }
}
function palma(k,q,h,n){
 const y=k.piso(q)
 k.barra(q,q,y,y+h,.2,'#8c8577',.15,'trunk')
 k.barra(q,q,y+h-.2,y+h+.5,.24,'#6f7d4a',.18)
 if(!n)return
 const hojas=n===2?12:7
 for(let i=0;i<hojas;i++){
  const a=i*2*Math.PI/hojas+(i%2)*.2,c=Math.cos(a),s=Math.sin(a),lado=[-s*.42,c*.42]
  const r1=1.6,r2=3.6,y0=y+h+.35,y1=y0+.55-(i%3)*.2,y2=y0-1.3
  const m=[q[0]+c*r1,q[1]+s*r1],f=[q[0]+c*r2,q[1]+s*r2]
  const ml=[m[0]+lado[0],m[1]+lado[1]],mr=[m[0]-lado[0],m[1]-lado[1]]
  k.b.face('ash',[k.pos(q,y0),k.pos(ml,y1),k.pos(m,y1+.05),k.pos(mr,y1)],'#557f36',[.5,0,0,.5,.5,.5,1,.5])
  k.b.face('ash',[k.pos(ml,y1),k.pos(f,y2),k.pos(mr,y1),k.pos(m,y1+.05)],'#4d7832',[0,.5,.5,1,1,.5,.5,.5])
 }
}
function totem(F,u,v,g,n){
 F.caja(u-.8,u+.8,g-.1,g+4.6,v-.35,v+.35,'#e9e7e0')
 F.aviso('marca',u,g+3,1.45,.58,v+.36)
 F.aviso('logo',u,g+1.1,1.45,1.16,v+.36)
 if(n)F.caja(u-.85,u+.85,g+4.6,g+4.75,v-.4,v+.4,'#b8b5ad')
}
function mupi(F,u,v,g){
 F.caja(u-.65,u+.65,g,g+2.3,v-.18,v+.18,'#3a3f41')
 F.aviso('mupi',u,g+.4,1.15,1.72,v+.19)
}
// Losa de piso con textura a escala real y normal hacia arriba.
function suelo(k,q,sobre,c,m,escala){
 const p=q.map(r=>k.pos(r,k.piso(r,sobre))),[a,b,d]=p
 const ny=(b[2]-a[2])*(d[0]-a[0])-(b[0]-a[0])*(d[2]-a[2])
 const uv=q.flatMap(([x,z])=>[x*escala,z*escala])
 if(ny>0)k.b.face(m,p,c,uv)
 else k.b.face(m,[...p].reverse(),c,q.slice().reverse().flatMap(([x,z])=>[x*escala,z*escala]))
}
function* pieDeCalle(k,y,n){
 const s=frenteSuba,o=frente127,c=calle127
 // Plazoleta de adoquín frente a la esquina y bajo la marquesina, en losas
 // pequeñas para que sigan el terreno.
 const plaza=[P(o,0,.4),P(o,30,.4),P(s,6,.3),P(s,42,.3),P(s,42,3.8),sobreEsquina(6.8),P(o,0,12)]
 for(let u=-2;u<42;u+=2.5)for(let v=-4;v<14;v+=2.5){
  if(!dentroPoligono(plaza,P(o,u+1.25,v+1.25)))continue
  const celda=[P(o,u,v),P(o,u+2.5,v),P(o,u+2.5,v+2.5),P(o,u,v+2.5)]
  suelo(k,celda,.315,(Math.round(u*4+v*3))%5<1?'#ddd0c8':'#e9ddd5','pavers',.9)
 }
 yield
 for(const [u,v] of [[44.5,3.4],[57.5,3]])banca(k,s,u,v)
 for(const [u,v] of [[10,5],[30,4.6],[52,3.9]])luminaria(k,s,u,v,6.5)
 for(const u of [1,3.5,6,26,29,32,35])bolardo(k,s,u,Math.max(3.3,6-.065*u))
 for(const [u,v] of [[25,9],[29,15]])luminaria(k,o,u,v,6.5)
 bicicletero(k,c,22,5.5);bicicletero(k,c,26,5.5)
 for(const [u,v,w,d] of [[8,3.2,5,1.4],[17,3.2,5,1.4],[40,8,6,2]])matera(k,c,u,v,w,d,n)
 for(const [u,v] of [[0,14],[16,11]])banca(k,o,u,v)
 yield
 // Palmas junto a la escalinata, como en las fotos de la esquina.
 for(const [u,v,h] of [[2,9,9],[5.5,12,11],[23,10.5,10]])palma(k,P(o,u,v),h,n)
 // Paradero de taxis sobre el conector y tótem del centro comercial.
 const F=kit(k,o,k.clave),taxi=P(o,27,17.5),gt=k.piso(taxi)
 k.barra(taxi,taxi,gt,gt+3,.05,'#4f5557')
 F.aviso('taxi',27,gt+2.4,.95,.5,17.55)
 F.caja(24.2,26.6,gt+2.55,gt+2.65,16.6,18.2,'#5e6668','steel')
 for(const u of [24.4,26.4])k.barra(P(o,u,17.9),P(o,u,17.9),gt,gt+2.55,.04,'#5e6668')
 totem(F,21,6,k.piso(P(o,21,6)),n)
 mupi(F,6,7,k.piso(P(o,6,7)))
 yield
 // Jardín frente al muro de contención de la Av. Suba norte.
 const J=kit(k,nicho,k.clave),gj=k.piso(P(nicho,12))
 J.caja(1,30,gj-.2,gj+.55,.1,1.3,'#8c8982','cement')
 if(n===2)for(let u=1.4;u<29.6;u+=.6){
  const a=P(nicho,u,.4),b=P(nicho,u+.5,1.1),h=1+.5*Math.sin(u*3.1)
  k.b.face('ash',[k.pos(a,gj+.55),k.pos(b,gj+.55),k.pos(b,gj+.55+h),k.pos(a,gj+.55+h)],u%1.2<.6?'#6f9443':'#86a84f',[0,0,1,0,1,1,0,1])
 }
 yield
}

// Colisiones de lo sólido que sale de la huella.
export function colisionesBulevar(rect){
 const ang=e=>Math.atan2(e.dz,e.dx)
 const pts=arcoTambor(14)
 for(let i=1;i<pts.length;i++){
  const e=eje(pts[i-1],pts[i]),m=P(e,e.l/2,-.2)
  rect(m[0],m[1],e.l+.1,.6,ang(e))
 }
 for(const [base] of ABANICOS())rect(base[0],base[1],1,1,ang(frenteSuba))
 for(const s of [8.8,17.2])rect(...P(frente127,s,1.1),.8,2.6,ang(frente127))
 rect(...P(frente127,4.2,1.25),7.6,1.7,ang(frente127))
 const s=frenteSuba,o=frente127,c=calle127
 for(const [u,v] of [[44.5,3.4],[57.5,3]])rect(...P(s,u,v),1.8,.55,ang(s))
 for(const [u,v] of [[10,5],[30,4.6],[52,3.9]])rect(...P(s,u,v),.2,.2,ang(s))
 for(const [u,v] of [[25,9],[29,15]])rect(...P(o,u,v),.2,.2,ang(o))
 for(const [u,v] of [[0,14],[16,11]])rect(...P(o,u,v),1.8,.55,ang(o))
 for(const [u,v,w,d] of [[8,3.2,5,1.4],[17,3.2,5,1.4],[40,8,6,2]])rect(...P(c,u,v),w,d,ang(c))
 for(const [u,v] of [[2,9],[5.5,12],[23,10.5]])rect(...P(o,u,v),.45,.45,ang(o))
 rect(...P(o,21,6),1.6,.7,ang(o))
 rect(...P(o,6,7),1.3,.36,ang(o))
 rect(...P(nicho,15.5,.7),29,1.3,ang(nicho))
 // Casetas y talanqueras del parqueadero.
 for(const e of [entradaParqueo,salidaParqueo]){
  rect(...P(e,2.2,3),1.7,1.7,ang(e))
  rect(...P(e,4.6,2.4),.35,.35,ang(e))
 }
}
// Árboles: despejar la marquesina, la escalinata y el tambor.
export function arboladoBulevar(d){
 const libre=[...marquesinaPlanta()]
 const escalinata=[P(frente127,3,0),P(frente127,23,0),P(frente127,23,6.5),P(frente127,3,6.5)]
 d[3]=d[3].filter(q=>!dentroPoligono(libre,q)&&!dentroPoligono(escalinata,q)&&D2(q,sobreEsquina(1))>9)
}

// ---------------- Parqueadero ----------------
function* parqueadero(k,e,y,top,n,entrada){
 const F=kit(k,e,k.clave),g=Math.min(k.piso(P(e,1)),k.piso(P(e,e.l-1))),gy=Math.max(y,g+.1)
 const a=entrada?3.5:2.5,b=entrada?17.5:13
 ESTILOS.blanco(F,0,a,g,gy,top,n);ESTILOS.blanco(F,b,e.l,g,gy,top,n)
 // Boca vehicular: fondo oscuro, dintel, losa volada y señales.
 F.placa(a,b,g-.3,gy+3.3,.03,'#15191b')
 F.placa(a,b,gy+3.3,top-.7,.05,blanco)
 F.caja(a,b,top-.7,top+.45,-.2,.12,'#e2e0d9')
 F.caja(a-.4,b+.4,gy+3.3,gy+3.75,-.1,3.2,'#f0efe9')
 F.caja(a-.4,b+.4,gy+3.75,gy+4.4,2.95,3.25,'#173f8a')
 F.aviso(entrada?'entrada':'salida',(a+b)/2,gy+3.82,Math.min(5.6,b-a-1),.5,3.27)
 F.aviso('p',a-1.4,gy+5,1.6,1.6,.06)
 for(const s of [a+.3,b-.3]){
  F.caja(s-.22,s+.22,g-.2,gy+3.3,-.1,.4,'#e9c22b')
  if(n)for(let t=g+.2;t<gy+3.1;t+=.6)F.caja(s-.23,s+.23,t,t+.3,-.11,.41,'#1b1b1b')
 }
 if(entrada)F.aviso('tarifa',-6.5,gy+5.4,5.2,3.1,.06)
 yield
 // Talanquera con caseta y dispensador de tiquetes.
 const gc=k.piso(P(e,2.2,3))
 F.caja(1.35,3.05,gc,gc+.15,2.15,3.85,'#8f8c85')
 F.caja(1.45,2.95,gc+.15,gc+2.5,2.25,3.75,'#e7e5df')
 F.vidrio(1.5,2.9,gc+1.1,gc+2.2,3.76,1,'#4d6466')
 F.caja(1.35,3.05,gc+2.5,gc+2.75,2.1,3.9,'#173f8a')
 const poste=P(e,4.6,2.4),gp=k.piso(poste)
 k.bloque(e,4.6,2.4,gp,.3,.3,1.05,'#f0c51f')
 for(let i=0;i<8;i++){
  const p0=P(e,4.75+i*.55,2.4),p1=P(e,5.3+i*.55,2.4)
  k.barra(p0,p1,gp+.95,gp+.95,.045,i%2?'#d42a2a':'#f4f4f0')
 }
 if(n)k.bloque(e,4.2,3.4,gp,.45,.4,1.3,'#3a3f41')
 // Reductor de velocidad.
 if(n)for(let i=0;i<5;i++)F.caja(a+1+i*(b-a-2)/5,a+1+(i+1)*(b-a-2)/5,g-.05,g+.07,4.4,5,i%2?'#1c1c1c':'#e8c51e')
}

// ---------------- Costados de la huella ----------------
// Estilo por vértice inicial de cada arista: [desde, hasta, estilo, tope extra].
const plan=new Map([
 ['-3666.6,-2559.4',[[0,16,'rojo']]],
 ['-3637,-2571.7',[[0,14,'verde'],[14,99,'crema']]],
 ['-3604.2,-2583.6',[[0,24,'oscuro'],[24,99,'crema']]],
 ['-3570.3,-2597.6',[[0,99,'blanco']]],['-3560.2,-2572.9',[[0,99,'blanco']]],['-3571.8,-2568.2',[[0,99,'blanco']]],
 ['-3568.2,-2559.4',[[0,99,'blanco']]],['-3556.8,-2564.2',[[0,99,'blanco']]],['-3548.4,-2543.8',[[0,99,'blanco']]],
 ['-3552,-2519.2',[[0,99,'blanco']]],['-3547,-2521.2',[[0,99,'vidrioBajo']]],['-3541.5,-2507.6',[[0,99,'blanco']]],
 ['-3546.4,-2505.7',[[0,99,'blanco']]],['-3543.6,-2498.8',[[0,99,'blanco']]],['-3559,-2488.2',[[0,99,'blanco']]],
 ['-3543.4,-2481.5',[[0,99,'blanco']]],['-3544.2,-2479.6',[[0,99,'vidrioBajo']]],
 ['-3526.4,-2464.1',[[0,99,'oscuro']]],['-3548.1,-2441',[[0,99,'oscuro']]],
 ['-3559.1,-2443.2',[[0,99,'servicio']]],['-3592.2,-2456.8',[[0,99,'servicio']]],['-3594.9,-2450.2',[[0,99,'servicio']]],
 ['-3567,-2438.8',[[0,6,'oscuro'],[6,24,'naranja'],[24,36.5,'comercial'],[36.5,99,'rojo']]],
 ['-3613.4,-2419.6',[[0,99,'rojo']]],
 ['-3621.9,-2423.2',[[0,8.4,'rojo'],[8.4,17.6,'portico'],[17.6,99,'tambor']]],
 ['-3641.9,-2400.8',[[0,42,'tambor'],[42,99,'rojo']]],
 ['-3683.2,-2442.8',[[0,99,'crema']]],
 ['-3681.3,-2447.5',[[0,99,'logo']]],
 ['-3695.8,-2488.6',[[0,99,'servicio']]],['-3663,-2475.2',[[0,99,'servicio']]],['-3659.2,-2484.3',[[0,99,'servicio']]],
 ['-3700.2,-2501',[[0,99,'crema']]],['-3699.2,-2503.5',[[0,99,'verde']]],
 ['-3718,-2521.9',[[0,99,'crema']]],['-3684.6,-2539.2',[[0,99,'rojo']]],['-3669.6,-2533.2',[[0,99,'crema']]],
 ['-3663.9,-2547.2',[[0,99,'oscuro']]]
])
const clavePunto=a=>`${a[0]},${a[1]}`
// Accesos laterales: [u, ancho]. El costado deja el vano y la puerta lo ocupa.
const PUERTAS=new Map([
 ['-3567,-2438.8',[[14,3.6]]],          // Calle 127, junto al puente peatonal
 ['-3641.9,-2400.8',[[51.5,3.2]]],      // Av. Suba, al norte del tambor
 ['-3544.2,-2479.6',[[6,4.4]]],         // Cra. 58, fachada blanca con logo
 ['-3547,-2521.2',[[7.3,4.4]]],         // Cra. 58, junto a la entrada 2
 ['-3604.2,-2583.6',[[30,2.4]]]         // Calle 127D, servicio
])
function partir(segs,huecos){
 const salida=[]
 for(const [a,b,estilo] of segs){
  let t=a
  for(const [u,w] of [...huecos].sort((x,y)=>x[0]-y[0])){
   const h0=u-w/2-.65,h1=u+w/2+.65
   if(h1<=t||h0>=b)continue
   if(h0>t)salida.push([t,h0,estilo])
   salida.push([Math.max(t,h0),Math.min(b,h1),estilo,true])
   t=h1
  }
  if(t<b)salida.push([t,b,estilo])
 }
 return salida
}
function* costados(k,q,lados,y,top,n){
 for(const e of lados(q)){
  if(e.l<.5)continue
  const clave=clavePunto(e.a),huecos=PUERTAS.get(clave)??[]
  const segs=partir(plan.get(clave)??[[0,99,'crema']],huecos)
  const F=kit(k,e,k.clave)
  const g=Math.min(k.piso(e.a),k.piso(P(e,e.l)),k.piso(P(e,e.l/2)))
  const gy=Math.max(y,Math.max(k.piso(e.a),k.piso(P(e,e.l)))+.05)
  if(D2(e.a,entradaParqueo.a)<.5){yield* parqueadero(k,e,y,top,n,true);continue}
  if(D2(e.a,salidaParqueo.a)<.5){yield* parqueadero(k,e,y,top,n,false);continue}
  for(const [a0,b0,estilo,vano] of segs){
   const a=Math.max(0,a0),b=Math.min(e.l,b0)
   if(b-a<.05)continue
   if(vano){dintel(F,a,b,g,gy,top,estilo);continue}
   if(estilo==='tambor'){
    // Sobre el tambor queda la fachada sombreada bajo la marquesina.
    F.placa(a,b,y+10.3,top-.6,.03,'#5b5d5c')
    F.caja(a,b,top-.6,top+.55,-.25,.14,'#4a4c4d')
    continue
   }
   if(estilo==='portico'){
    F.placa(a,b,g-.4,y+.1,.06,zocalo,'cement')
    F.placa(a,b,y+5.75,top-.6,.04,'#5b5d5c')
    F.caja(a,b,top-.6,top+.55,-.25,.14,'#4a4c4d')
    continue
   }
   if(estilo==='vidrioBajo'){
    F.placa(a,b,g-.4,gy+.25,.07,gris,'cement')
    F.vidrio(a+.1,b-.1,gy+.3,gy+4.1,.06,Math.round((b-a)/1.6),'#43606a',true,n?.04:0)
    F.caja(a,b,gy+4.1,gy+4.7,-.05,.6,'#dad8d0')
    F.placa(a,b,gy+4.7,top-.7,.04,blanco)
    F.caja(a,b,top-.7,top+.45,-.2,.12,'#e2e0d9')
    continue
   }
   if(estilo==='logo'){yield* volumenLogo(k,F,e,a,b,g,gy,top,n);continue}
   ESTILOS[estilo](F,a,b,g,gy,top,n)
  }
  for(const [u,w] of huecos)puerta(F,u,w,gy,g,n)
  // Rótulos de cada costado.
  if(D2(e.a,calle127.a)<.5){
   F.aviso('jumbo',33.5,y+8.6,5.6,5.6,.36)
   F.aviso('logo',28.2,y+9.4,6.2,4.96,.36)
   F.aviso('comida',44,y+3.95,3.4,.75,.32)
  }
  if(D2(e.a,frenteSuba.a)<.5)F.aviso('d1',47,y+4.05,.7,.7,.32)
  if(D2(e.a,[-3544.2,-2479.6])<.5)F.aviso('logo',12,y+9.6,7.5,6,.08)
  if(D2(e.a,[-3663,-2475.2])<.5){
   // Fondo del callejón de servicio: puerta enrollable.
   F.placa(1.5,8.4,g-.2,g+4.2,.06,'#7d8385','steel')
   if(n)for(let t=g+.2;t<g+4.2;t+=.25)F.placa(1.5,8.4,t,t+.03,.08,'#5f6567')
  }
  yield
 }
}
// Volumen enchapado más alto sobre la Av. Suba norte: muro de contención,
// carteleras de cine y el logo grande. Retornos hacia la cubierta.
function* volumenLogo(k,F,e,a,b,g,gy,top,n){
 const alto=top+4,fin=Math.min(b,24),fondo=16
 F.placa(a,b,g-.4,gy+2.6,.05,'#9c998f','cement')
 if(n)for(let t=g+.4;t<gy+2.6;t+=.6)F.placa(a,b,t-.02,t+.02,.07,'#7f7c74')
 F.caja(a,b,gy+2.6,gy+2.9,-.05,.35,'#b7b2a5')
 enchape(F,a,fin,gy+2.9,alto-.9,.04,crema,cremaJunta,n,2.4,.6)
 corona(F,a,fin,alto)
 if(b>fin){enchape(F,fin,b,gy+2.9,top-.9,.04,crema,cremaJunta,n,2.4,.6);corona(F,fin,b,top)}
 for(const [p0,p1] of [[P(e,fin,0),P(e,fin,-fondo)],[P(e,fin,-fondo),P(e,a,-fondo)],[P(e,a,-fondo),P(e,a,0)]]){
  const r=eje(p0,p1)
  enchape(kit(k,r),0,r.l,top,alto,0,crema,cremaJunta,n,2.4,.6)
 }
 k.plano([P(e,a,0),P(e,fin,0),P(e,fin,-fondo),P(e,a,-fondo)],()=>alto+.55,'#a7a49b')
 yield
 F.aviso('logo',15,gy+9.6,9.5,7.6,.2)
 F.aviso('cine1',8.6,gy+7.6,3.4,5.4,.12);F.aviso('cine2',4.6,gy+7.6,3.4,5.4,.12)
 if(n)for(const s of [6.6,10.6])F.caja(s-.06,s+.06,gy+7.4,gy+13.2,.04,.18,'#5e6466','steel')
 // Ventanas de la escalera, como en la foto.
 F.caja(20.2,22.4,gy+3.6,gy+5.6,.04,.14,'#e8e4da');F.vidrio(20.35,22.25,gy+3.75,gy+5.45,.15,3,'#4f6064')
}

// Cilindro de la esquina del parqueadero, como en la foto de la Cra. 58.
function torreCilindrica(k,top,n){
 const c=P(eje([-3556.8,-2564.2],[-3548.4,-2543.8]),5,-4.5),r=3.6,N=n?16:10
 for(let i=0;i<N;i++){
  const a=2*Math.PI*i/N,b=2*Math.PI*(i+1)/N
  const A=[c[0]+r*Math.cos(a),c[1]+r*Math.sin(a)],B=[c[0]+r*Math.cos(b),c[1]+r*Math.sin(b)]
  caraHacia(k,'solid',[k.pos(A,top-.2),k.pos(B,top-.2),k.pos(B,top+4.6),k.pos(A,top+4.6)],'#eeede8',k.pos(c,top))
  caraHacia(k,'solid',[k.pos(A,top+4.6),k.pos(B,top+4.6),k.pos(c,top+4.6)],'#c9c7c0',k.pos(c,top))
  if(n&&i%4===1){
   const m=[c[0]+(r+.02)*Math.cos((a+b)/2),c[1]+(r+.02)*Math.sin((a+b)/2)],e=eje(A,B)
   kit(k,e).placa(e.l*.3,e.l*.7,top+2,top+2.8,.03,'#3f4a4d','glass')
   void m
  }
 }
}

// Entrada desde suba.js: cuerpo, costados, esquina, cubierta y calle.
export function* bulevarNiza(k,q,n,{lados},T,mats){
 k.clave=atlasBulevar(T,mats)
 const y=k.piso(P(frenteSuba,frenteSuba.l*.37),.45),top=y+14
 k.cuerpo(q,top,'#cfc7b4','#8f918b')
 yield* costados(k,q,lados,y,top,n)
 yield* tambor(k,y,n,k.clave)
 yield* accesoPrincipal(k,y,n)
 yield* marquesina(k,y,n)
 columnas(k,y,n)
 yield
 torreCilindrica(k,top,n)
 yield* cubierta(k,q,y,top,n)
 if(n===2)yield* pieDeCalle(k,y,n)
 else if(n){
  for(const [u,v] of [[10,5],[30,4.6],[52,3.9]])luminaria(k,frenteSuba,u,v,6.5)
  for(const [u,v,h] of [[2,9,9],[5.5,12,11],[23,10.5,10]])palma(k,P(frente127,u,v),h,0)
 }
 yield
}

// Viviendas de baja altura próximas al centro; alturas y plantas del catastro.
// Ladrillo a la vista, ventanas con marco y alfeizar, puerta y cornisa.
export const vecinosNiza=new Set([1046249889,1650301045,1706429290,405808529,2054533135])
export function* dibujarVecino(k,q,pisos,n,{lados,p}){
 const e=lados(q),m=q.reduce(([x,z],v)=>[x+v[0]/q.length,z+v[1]/q.length],[0,0])
 const y=k.piso(m),h=Math.max(3,Math.min(15,pisos*3.05))
 k.cuerpo(q,y+h,'#a9755d','#91867b')
 let puertaHecha=false
 for(const f of e){
  if(f.l<3)continue
  const count=Math.floor(f.l/3.4)
  k.franja(f,0,f.l,y-.3,.55,.05,'#8a7f74')
  for(let nivel=0;nivel<pisos;nivel++){
   if(n&&nivel)k.franja(f,0,f.l,y+nivel*3.05-.12,.14,.07,'#c9b9a3')
   for(let i=0;i<count;i++){
    const u=(i+.18)*f.l/count,w=f.l/count*.64
    if(!nivel&&!puertaHecha&&f.l>6&&i===count-1){
     puertaHecha=true
     k.franja(f,u+w*.2,w*.6,y,2.25,.06,'#5a3e2e')
     if(n)k.franja(f,u+w*.2-.08,w*.6+.16,y+2.25,.12,.08,'#d8cfc0')
     continue
    }
    k.franja(f,u-.07,w+.14,y+nivel*3.05+.83,1.39,.055,'#e2d9ca')
    k.franja(f,u,w,y+nivel*3.05+.9,1.25,.06,'#596d6b')
    if(n){
     k.franja(f,u+w*.48,.07,y+nivel*3.05+.9,1.25,.09,'#dbd2c2')
     k.franja(f,u-.13,w+.26,y+nivel*3.05+.76,.08,.15,'#d3c9b8')
    }
   }
  }
  if(n)k.franja(f,0,f.l,y+h-.35,.35,.1,'#c4b39c')
  yield
 }
 void p
}
