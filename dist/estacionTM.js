import {telefono} from './telefono.js'
// Dibujo de las estaciones troncales a partir de la planta real. Cada estación
// son cuatro mallas: obra y vidrio, que se ven de lejos, y detalle y letreros,
// que se apagan a más de 130 m. La cota de cada vértice sale de pisoTM.js.
//
//   const crear=fabricaEstacionTM(T,mats)   // dibuja el atlas: llamarla al cargar
//   const {grupo,detalle,asentar,abrir,liberar,triangulos}=crear(e)
//   asentar(altura)                         // al crear y cuando cambie el MDT
//   abrir(i,t)                              // hoja i de puertasEstacion(e), t de 0 a 1
//   for(const paso of crear.pasos(e));      // lo mismo por tandas de una pieza
import {puertasBus} from './articulado.js'
import {rutasEstacion,rutasVagon} from './rutasVagonTM.js'
import {P as enPortal,sinMuebles} from './portalNortePlano.js'
import {ANDEN,contiene,cotaGrupo,cotaPiso,estacionesTM,olvidarRasante,sueloDe,huecosTechoVigentes} from './pisoTM.js'
const {abs,atan2,ceil,cos,floor,hypot,max,min,PI,round,sin}=Math
const limitar=(v,a,b)=>v<a?a:v>b?b:v

// Color sRGB y opacidad empaquetados en lineal, listos para el atributo.
const lineal=Uint8Array.from({length:256},(_,i)=>{
 const v=i/255
 return round(255*(v<=.04045?v/12.92:((v+.055)/1.055)**2.4))
})
const tinta=(h,a=1)=>(round(a*255)<<24|lineal[h&255]<<16|lineal[h>>8&255]<<8|lineal[h>>16&255])>>>0
const tono=(h,k)=>min(255,round((h>>16)*k))<<16|min(255,round((h>>8&255)*k))<<8|min(255,round((h&255)*k))

// Zonas del sistema: la letra manda el color de tableros y puertas.
const zonas={
 A:[0x1f4f9e,'Caracas'],B:[0x5fa832,'Autonorte'],C:[0xf2b61b,'Suba'],D:[0x6b3f93,'Calle 80'],
 E:[0x8d5b32,'NQS Central'],F:[0xcf2230,'Américas'],G:[0x2f9fd6,'NQS Sur'],H:[0xe8752a,'Caracas Sur'],
 J:[0xd9578f,'Eje Ambiental'],K:[0xb99a5f,'Calle 26'],L:[0x159a94,'Carrera 10'],M:[0x1f7f86,'Carrera 7'],
 P:[0x8d2f8a,'Carrera 68'],S:[0x2f6fb0,'Soacha'],Z:[0xb8232f,'Av. Cali'],
}
const zonaTroncal={TZ001:'A',TZ002:'B',TZ003:'C',TZ005:'D',TZ007:'G',TZ008:'E',TZ009:'F',TZ010:'G',
 TZ012:'H',TZ013:'H',TZ014:'H',TZ015:'J',TZ016:'K',TZ018:'L',TZ022:'Z',TZ023:'P'}
export const zonaTM=e=>zonaTroncal[e.troncal]??'A'

// Perfil de cubierta: [fracción del medio ancho, alto sobre el alero].
const estilos={
 clasica:{alto:3.28,alero:.55,perfil:[[-1,0],[-.2,.3],[.2,.3],[1,0]],luz:[1],
  techo:0x979ea0,marco:0x757f84,lama:0x8d9598,ritmo:2,puerta:0xabb1b3,viga:0x4b545a},
 fase3:{alto:3.42,alero:.72,perfil:[[-1,.08],[-.74,.27],[-.18,.37],[.18,.37],[.74,.27],[1,.08]],luz:[2],
  techo:0xbfc3c1,marco:0xa4abad,lama:0x687277,ritmo:2,puerta:0xaab1b3,viga:0x59636a},
 nueva:{alto:3.85,alero:.95,perfil:[[-1,.62],[-.3,.36],[-.1,.28],[1,-.12]],luz:[1],
  techo:0xc6cac9,marco:0x353e44,lama:0x565f64,ritmo:2,puerta:0x465056,viga:0x2d353a},
}
const estiloDe=e=>['TZ001','TZ022','TZ023'].includes(e.troncal)?estilos.nueva
 :['TZ016','TZ018'].includes(e.troncal)?estilos.fase3:estilos.clasica

const concreto=0xa3a198,sombra=0x55564f,piso=0x969690,junta=0x64645f,amarillo=0xf0b61e
const rojo=0xc01f2d,inox=0xb7bdc0,carbon=0x22282c,negro=0x15191c
const cristal=tinta(0xc3d8db,.17),alta=tinta(0xa9bdc1,.27),luzCenital=tinta(0xeaf3f5,.5)
const PASO=6 // quiebres de la rasante de pisoTM.js
// Lo que mira hacia abajo solo recibe el rebote cálido del suelo: tono frío para que se lea gris.
const cieloRaso=tinta(0xc6def8)
const NIVEL=1,CALLE=2 // cota: 0 piso con rampa, 1 rasante del grupo, 2 MDT

// ---- Puertas -------------------------------------------------------------
// Los buses de Bogotá abren por la izquierda. Con el interior a la izquierda
// del borde orientado (n=(-tz,tx)), el bus avanza en contra de t.
const orientar=(p,[,x,z,X,Z])=>{
 const l=hypot(X-x,Z-z)||1,tx=(X-x)/l,tz=(Z-z)/l
 for(const d of [.12,.5,1.4])for(const f of [.5,.3,.7]){
  const u=x+(X-x)*f,v=z+(Z-z)*f,a=contiene(p.puntos,u-tz*d,v+tx*d),b=contiene(p.puntos,u+tz*d,v-tx*d)
  if(a!==b)return a?[x,z,tx,tz,l]:[X,Z,-tx,-tz,l]
 }
 return [x,z,tx,tz,l]
}
const centros=(tipo,l)=>{
 const n=tipo===5?max(1,floor(l/30)):l>40?2:1
 return Array.from({length:n},(_,i)=>l*(i+.5)/n)
}
// Puntos donde se detiene el origen del articulado: x, z y rumbo del bus.
export function gruposPuertas(e){
 const r=[]
 if(e.abierta)for(const p of e.piezas)p.bordes.forEach((b,borde)=>{
  if(b[0]!==2)return
  const [x,z,tx,tz,l]=orientar(p,b)
  for(const s of centros(p.tipo,l))r.push({x:x+tx*s,z:z+tz*s,a:atan2(-tx,tz),pieza:p.i,borde,s,l})
 })
 return r
}
// Vanos de puerta: x, z sobre el borde y `a`, rumbo hacia afuera (hacia el bus).
const vanos=new WeakMap()
export function puertasEstacion(e){
 if(vanos.has(e))return vanos.get(e)
 const r=[]
 gruposPuertas(e).forEach((g,grupo)=>{
  const tx=-sin(g.a),tz=cos(g.a)
  for(const d of puertasBus){
   const s=g.s+d
   if(s<.85||s>g.l-.85)continue
   r.push({x:g.x+tx*d,z:g.z+tz*d,a:atan2(tz,tx),pieza:g.pieza,grupo,borde:g.borde,s})
  }
 })
 vanos.set(e,r)
 return r
}

// ---- Atlas de letreros ---------------------------------------------------
const LADO=2048,regiones=new Map()
let bajo=0
{
 let x=0,y=0,fila=0
 const poner=(k,w,h)=>{
  if(x+w>LADO){x=0;y+=fila;fila=0}
  regiones.set(k,[x,y,w,h]);x+=w;fila=max(fila,h);bajo=y+fila
 }
 for(const e of estacionesTM)poner('n'+e.id,512,40)
 x=0;y+=fila;fila=0
 for(const c of [...new Set(estacionesTM.flatMap(rutasEstacion))].sort())poner('r'+c,c.length>4?136:88,40)
 for(const k in zonas)poner('z'+k,40,40)
 for(let i=1;i<10;i++)poner('v'+i,128,40)
 for(let i=1;i<6;i++)poner('p'+i,176,40)
 poner('flecha',40,40);poner('salida',160,40);poner('taquilla',192,40);poner('bienvenidos',400,40)
 poner('puertas',96,40);poner('silla',40,40);poner('extintor',40,40);poner('blanco',16,40);poner('franja',256,40)
 x=0;y+=fila;fila=0
 poner('mapa',300,200);poner('cerrada',620,200);poner('logo',150,200);poner('lector',100,200)
 for(let i=0;i<4;i++)poner('afiche'+i,140,200)
}
const uvs=new Map([...regiones].map(([k,[x,y,w,h]])=>[k,[(x+1)/LADO,1-(y+h-1)/LADO,(x+w-1)/LADO,1-(y+1)/LADO,w/h]]))
const blanco=(u=>[(u[0]+u[2])/2,(u[1]+u[3])/2,(u[0]+u[2])/2,(u[1]+u[3])/2])(uvs.get('blanco'))
const css=h=>'#'+h.toString(16).padStart(6,'0')

function dibujarAtlas(){
 const lienzo=document.createElement('canvas')
 lienzo.width=lienzo.height=telefono?LADO/2:LADO
 const c=lienzo.getContext('2d');if(telefono)c.scale(.5,.5)
 const fuente=(n,t='bold')=>{c.font=t+' '+n+'px "Helvetica Neue",Arial,sans-serif'}
 const en=(k,f)=>{const [x,y,w,h]=regiones.get(k);c.save();c.translate(x,y);c.beginPath();c.rect(0,0,w,h);c.clip();f(w,h);c.restore()}
 const caja=(q,x,y,w,h,r=0)=>{c.fillStyle=q;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
 const texto=(t,x,y,q,ancho)=>{c.fillStyle=q;c.fillText(t,x,y,ancho)}
 const bus=(x,y,w,q,fondo)=>{ // frente de un bus, sin copiar la marca real
  const h=w*1.08
  caja(q,x-w/2,y-h/2,w,h*.86,w*.16);caja(q,x-w*.4,y+h*.3,w*.2,h*.2,w*.05);caja(q,x+w*.2,y+h*.3,w*.2,h*.2,w*.05)
  caja(fondo,x-w*.39,y-h*.33,w*.78,h*.36,w*.06);caja(fondo,x-w*.37,y+h*.14,w*.17,h*.1,w*.04);caja(fondo,x+w*.2,y+h*.14,w*.17,h*.1,w*.04)
 }
 c.textBaseline='middle';c.textAlign='center'
 caja('#15191c',0,0,LADO,LADO)
 for(const e of estacionesTM)en('n'+e.id,(w,h)=>{
  caja(css(rojo),0,0,w,h);fuente(27)
  // Los patrocinios van detrás del guion: se escribe solo el nombre propio.
  texto(e.nombre.split(/ [-–] /)[0],w/2,h/2+1,'#fff',w-16)
 })
 for(const [k] of regiones){
  if(k[0]==='r'&&k!=='r')en(k,(w,h)=>{
   const t=k.slice(1),z=zonas[t[0]]
   caja('#15191c',0,0,w,h);caja(z?css(z[0]):'#f2f2ee',2,3,w-4,h-6,6);fuente(27)
   texto(t,w/2,h/2+1,z?t[0]==='C'?'#15191c':'#fff':'#15191c',w-10)
  })
 }
 for(const k in zonas)en('z'+k,(w,h)=>{caja('#15191c',0,0,w,h);caja(css(zonas[k][0]),3,4,w-6,h-8,5);fuente(26);texto(k,w/2,h/2+1,k==='C'?'#15191c':'#fff')})
 for(let i=1;i<10;i++)en('v'+i,(w,h)=>{caja('#15191c',0,0,w,h);fuente(25);texto('Vagón '+i,w/2,h/2+1,'#fff')})
 for(let i=1;i<6;i++)en('p'+i,(w,h)=>{caja('#15191c',0,0,w,h);fuente(25);texto('Plataforma '+i,w/2,h/2+1,'#fff',w-6)})
 en('flecha',(w,h)=>{
  caja('#15191c',0,0,w,h);c.fillStyle='#fff';c.beginPath();c.arc(w/2,h/2,16,0,7);c.fill()
  c.strokeStyle='#15191c';c.lineWidth=4;c.beginPath();c.moveTo(w/2,h/2+10);c.lineTo(w/2,h/2-9);c.moveTo(w/2-8,h/2-1);c.lineTo(w/2,h/2-10);c.lineTo(w/2+8,h/2-1);c.stroke()
 })
 en('salida',(w,h)=>{
  caja('#12804a',0,0,w,h);fuente(26);texto('Salida',w/2+18,h/2+1,'#fff')
  c.strokeStyle='#fff';c.lineWidth=5;c.beginPath();c.moveTo(12,h/2);c.lineTo(40,h/2);c.moveTo(30,h/2-10);c.lineTo(41,h/2);c.lineTo(30,h/2+10);c.stroke()
 })
 en('taquilla',(w,h)=>{caja('#1c3f7c',0,0,w,h);fuente(23);texto('Taquilla · Recargas',w/2,h/2+1,'#fff',w-12)})
 en('bienvenidos',(w,h)=>{caja('#f4f3ee',0,0,w,h);fuente(26);texto('Bienvenidos a TransMilenio',w/2,h/2+1,'#15191c',w-14)})
 en('puertas',(w,h)=>{caja('#f2c12a',0,0,w,h,4);fuente(12);texto('No se recueste',w/2,h/2-7,'#15191c',w-8);texto('en las puertas',w/2,h/2+8,'#15191c',w-8)})
 en('silla',(w,h)=>{
  caja('#1d5fb4',0,0,w,h,4);c.strokeStyle='#fff';c.lineWidth=3;c.beginPath();c.arc(18,25,8,.2,4.6);c.moveTo(18,12);c.lineTo(19,23);c.lineTo(28,23);c.lineTo(31,32);c.stroke()
  c.fillStyle='#fff';c.beginPath();c.arc(18,8,3.4,0,7);c.fill()
 })
 en('extintor',(w,h)=>{caja('#c01f2d',0,0,w,h);caja('#fff',15,13,11,22,4);caja('#fff',17,6,7,5);c.strokeStyle='#fff';c.lineWidth=2.4;c.beginPath();c.moveTo(24,9);c.quadraticCurveTo(33,12,31,25);c.stroke()})
 en('blanco',(w,h)=>caja('#fff',0,0,w,h))
 en('franja',(w,h)=>{caja('#f2c12a',0,0,w,h);c.fillStyle='#15191c';for(let i=-1;i<9;i++){c.beginPath();c.moveTo(i*32,h);c.lineTo(i*32+16,h);c.lineTo(i*32+40,0);c.lineTo(i*32+24,0);c.fill()}})
 en('mapa',(w,h)=>{
  caja('#f6f5f0',0,0,w,h);caja(css(rojo),0,0,w,22);fuente(13);texto('Mapa del sistema',w/2,12,'#fff')
  const lineas=[['B',[[176,30],[176,72]]],['A',[[176,72],[172,128]]],['H',[[172,128],[190,160],[204,190]]],['C',[[70,40],[112,60],[176,66]]],
   ['D',[[42,74],[110,84],[174,90]]],['K',[[36,112],[110,106],[186,108]]],['F',[[44,158],[104,138],[172,122]]],['E',[[150,70],[142,112]]],
   ['G',[[142,112],[110,150],[58,186]]],['L',[[190,104],[202,140],[222,172]]],['P',[[96,132],[106,96]]],['J',[[172,122],[206,116]]]]
  c.lineJoin='round';c.lineWidth=4.5
  for(const [z,ps] of lineas){
   c.strokeStyle=css(zonas[z][0]);c.beginPath();ps.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.stroke()
   for(let i=1;i<ps.length;i++)for(let k=0;k<=4;k++){
    const x=ps[i-1][0]+(ps[i][0]-ps[i-1][0])*k/4,y=ps[i-1][1]+(ps[i][1]-ps[i-1][1])*k/4
    c.fillStyle='#fff';c.beginPath();c.arc(x,y,1.5,0,7);c.fill()
   }
  }
  fuente(9);Object.keys(zonas).slice(0,12).forEach((z,i)=>{caja(css(zonas[z][0]),240,30+i*13.6,10,10,2);c.textAlign='left';texto(zonas[z][1],254,36+i*13.6,'#33393d',44)})
  c.textAlign='center'
 })
 en('cerrada',(w,h)=>{
  caja('#f5f4ef',0,0,w,h);caja('#f2b81f',0,0,w,14);caja('#f2b81f',0,h-14,w,14)
  fuente(64);texto('Estación cerrada',w/2,72,css(rojo),w-30);fuente(38);texto('Obras del Metro de Bogotá',w/2,138,'#22282c',w-40)
 })
 en('logo',(w,h)=>{caja(css(rojo),0,0,w,h);bus(w/2,h/2,104,'#fff',css(rojo))})
 en('lector',(w,h)=>{
  caja('#f0b61e',0,0,w,h,10);caja('#15191c',12,14,76,62,6);fuente(17);texto('Acerque',50,36,'#7fe08a');texto('su tarjeta',50,56,'#7fe08a',68)
  c.strokeStyle='#15191c';c.lineWidth=6;for(const r of [12,24,36]){c.beginPath();c.arc(50,160,r,PI*1.25,PI*1.75);c.stroke()}
 })
 const afiches=[['#1c3f7c','Deje salir','antes de entrar'],['#12804a','Ceda la silla','azul'],['#8d2f8a','Cuide','el sistema'],['#d8641f','Pague su','pasaje']]
 afiches.forEach(([q,a,b],i)=>en('afiche'+i,(w,h)=>{
  caja('#f4f3ee',0,0,w,h);caja(q,7,7,w-14,h-14,4)
  c.fillStyle='rgba(255,255,255,.2)';c.beginPath();c.arc(w*.5+i*9-12,74,44,0,7);c.fill()
  bus(w/2,74,46,'#fff',q);fuente(18);texto(a,w/2,142,'#fff',w-24);texto(b,w/2,164,'#fff',w-24)
 }))
 return lienzo
}

// ---- Lote: vértices en arreglos tipados que se reutilizan entre estaciones -
const n3=new Int8Array(4),nU=new Uint32Array(n3.buffer)
class Lote{
 constructor(conUV){this.conUV=conUV;this.cap=0;this.n=this.k=0;this.crecer(8192)}
 crecer(c){
  const nuevo=(a,T,s)=>{const b=new T(c*s);if(a)b.set(a);return b}
  this.pos=nuevo(this.pos,Float32Array,3);this.alto=nuevo(this.alto,Float32Array,1)
  this.nor=nuevo(this.nor,Uint32Array,1);this.col=nuevo(this.col,Uint32Array,1)
  this.modo=nuevo(this.modo,Uint8Array,1);this.idx=nuevo(this.idx,Uint32Array,2)
  if(this.conUV)this.uv=nuevo(this.uv,Float32Array,2)
  this.cap=c
 }
 // Cuatro esquinas (x, alto, z) en orden antihorario visto de frente. Las dos
 // primeras pueden llevar otro color y otra cota: bases que siguen al terreno.
 q(ax,ah,az,bx,bh,bz,cx,ch,cz,dx,dh,dz,c,m,cb=c,mb=m){
  if(this.n+4>this.cap)this.crecer(this.cap*2)
  const ux=cx-ax,uy=ch-ah,uz=cz-az,vx=dx-bx,vy=dh-bh,vz=dz-bz
  const x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx,l=127/(Math.sqrt(x*x+y*y+z*z)||1)
  n3[0]=x*l;n3[1]=y*l;n3[2]=z*l
  const n=this.n,p=this.pos,o=n*3,h=this.alto,i=this.idx,k=this.k
  p[o]=ax;p[o+2]=az;p[o+3]=bx;p[o+5]=bz;p[o+6]=cx;p[o+8]=cz;p[o+9]=dx;p[o+11]=dz
  h[n]=ah;h[n+1]=bh;h[n+2]=ch;h[n+3]=dh
  this.nor.fill(nU[0],n,n+4)
  this.col[n]=this.col[n+1]=cb;this.col[n+2]=this.col[n+3]=c
  this.modo[n]=this.modo[n+1]=mb;this.modo[n+2]=this.modo[n+3]=m
  i[k]=n;i[k+1]=n+1;i[k+2]=n+2
  if(cx===dx&&cz===dz&&ch===dh)this.k=k+3
  else{i[k+3]=n;i[k+4]=n+2;i[k+5]=n+3;this.k=k+6}
  this.n=n+4
 }
}
const reserva=[]

// Marco local: s a lo largo de t, h hacia arriba, d hacia n=(-tz,tx).
const marco=(ox,oz,tx,tz,L,m)=>({ox,oz,tx,tz,nx:-tz,nz:tx,L,m})
const entre=(x,z,X,Z,m)=>{const l=hypot(X-x,Z-z)||1e-6;return marco(x,z,(X-x)/l,(Z-z)/l,l,m)}
const X=(F,s,d)=>F.ox+F.tx*s+F.nx*d,Z=(F,s,d)=>F.oz+F.tz*s+F.nz*d
const FRENTE=1,FONDO=2,TAPA=4,FIN=8,INICIO=16,BASE=32
function caja(L,F,s0,s1,h0,h1,d0,d1,c,caras=31,m=F.m,mb=m){
 const ax=X(F,s0,d0),az=Z(F,s0,d0),bx=X(F,s1,d0),bz=Z(F,s1,d0),cx=X(F,s1,d1),cz=Z(F,s1,d1),dx=X(F,s0,d1),dz=Z(F,s0,d1)
 if(caras&1)L.q(dx,h0,dz,cx,h0,cz,cx,h1,cz,dx,h1,dz,c,m,c,mb)
 if(caras&2)L.q(bx,h0,bz,ax,h0,az,ax,h1,az,bx,h1,bz,c,m,c,mb)
 if(caras&4)L.q(ax,h1,az,dx,h1,dz,cx,h1,cz,bx,h1,bz,c,m)
 if(caras&8)L.q(cx,h0,cz,bx,h0,bz,bx,h1,bz,cx,h1,cz,c,m,c,mb)
 if(caras&16)L.q(ax,h0,az,dx,h0,dz,dx,h1,dz,ax,h1,az,c,m,c,mb)
 if(caras&32)L.q(bx,h0,bz,cx,h0,cz,dx,h0,dz,ax,h0,az,c,mb)
}
// Un solo paño vertical, visible por ambos lados.
function pano(L,F,s0,s1,h0,h1,d,c,m=F.m,cb=c,mb=m){
 const ax=X(F,s1,d),az=Z(F,s1,d),bx=X(F,s0,d),bz=Z(F,s0,d)
 L.q(ax,h0,az,bx,h0,bz,bx,h1,bz,ax,h1,az,c,m,cb,mb)
}
// Barra de sección a×b entre dos puntos (s,h,d).
function barra(L,F,s0,h0,d0,s1,h1,d1,a,b,c,m=F.m,caras=4){
 const P=(s,h,d,i,j)=>[X(F,s+i*a/2,d+j*b/2),h,Z(F,s+i*a/2,d+j*b/2)]
 const e=[[-1,-1],[1,-1],[1,1],[-1,1]]
 for(let k=0;k<caras;k++){
  const [i,j]=e[k],[u,v]=e[(k+1)&3]
  L.q(...P(s0,h0,d0,u,v),...P(s0,h0,d0,i,j),...P(s1,h1,d1,i,j),...P(s1,h1,d1,u,v),c,m)
 }
}
function tubo(L,F,s,d,h0,h1,r,c,n=8,r1=r,m=F.m){
 for(let i=0;i<n;i++){
  const a=2*PI*i/n,b=2*PI*(i+1)/n
  L.q(X(F,s+r*cos(b),d+r*sin(b)),h0,Z(F,s+r*cos(b),d+r*sin(b)),X(F,s+r*cos(a),d+r*sin(a)),h0,Z(F,s+r*cos(a),d+r*sin(a)),
   X(F,s+r1*cos(a),d+r1*sin(a)),h1,Z(F,s+r1*cos(a),d+r1*sin(a)),X(F,s+r1*cos(b),d+r1*sin(b)),h1,Z(F,s+r1*cos(b),d+r1*sin(b)),c,m)
 }
}
function region(L,u){
 const o=(L.n-4)*2,t=L.uv
 t[o]=u[0];t[o+1]=u[1];t[o+2]=u[2];t[o+3]=u[1];t[o+4]=u[2];t[o+5]=u[3];t[o+6]=u[0];t[o+7]=u[3]
}
const papel=tinta(0xe2e2e2),brillo=tinta(0xffffff)
// Letrero sobre el plano d. lado 1 mira hacia n (adentro) y -1 hacia afuera.
function cartel(L,F,s0,s1,h0,h1,d,k,lado,c=papel,m=F.m){
 const u=uvs.get(k);if(!u)return
 const a=lado>0?s0:s1,b=lado>0?s1:s0
 L.q(X(F,a,d),h0,Z(F,a,d),X(F,b,d),h0,Z(F,b,d),X(F,b,d),h1,Z(F,b,d),X(F,a,d),h1,Z(F,a,d),c,m)
 region(L,u)
}
// Paño de color plano en la malla de letreros: rótulos retroiluminados.
function liso(L,F,s0,s1,h0,h1,d,c,lado){
 const a=lado>0?s0:s1,b=lado>0?s1:s0
 tramos(0,1,6/(s1-s0),(u,v)=>{
  const x=a+(b-a)*u,y=a+(b-a)*v
  L.q(X(F,x,d),h0,Z(F,x,d),X(F,y,d),h0,Z(F,y,d),X(F,y,d),h1,Z(F,y,d),X(F,x,d),h1,Z(F,x,d),c,F.m);region(L,blanco)
 })
}
// Difusor de luminaria: mira hacia abajo y no depende del sol.
function difusor(L,F,s0,s1,d0,d1,h){
 L.q(X(F,s1,d0),h,Z(F,s1,d0),X(F,s1,d1),h,Z(F,s1,d1),X(F,s0,d1),h,Z(F,s0,d1),X(F,s0,d0),h,Z(F,s0,d0),brillo,F.m)
 region(L,blanco)
}
// Fichas del atlas en fila y centradas, en el orden de lectura de ese lado.
function fila(L,F,s,h0,h1,d,claves,lado,ancho=1e9){
 const alto=h1-h0,sep=alto*.16
 const lista=claves.filter(k=>uvs.has(k));let w=-sep,i=0
 for(;i<lista.length;i++){const v=uvs.get(lista[i])[4]*alto+sep;if(w+v>ancho)break;w+=v}
 let x=s-lado*w/2
 for(let j=0;j<i;j++){
  const v=uvs.get(lista[j])[4]*alto
  cartel(L,F,min(x,x+lado*v),max(x,x+lado*v),h0,h1,d,lista[j],lado);x+=lado*(v+sep)
 }
}

// ---- Piezas ----------------------------------------------------------------
function recorte(ps,a,b,c){ // conserva a·x+b·z>=c
 const r=[]
 for(let i=0,j=ps.length-1;i<ps.length;j=i++){
  const p=ps[j],q=ps[i],u=a*p[0]+b*p[1]-c,v=a*q[0]+b*q[1]-c
  if(u>=0!==v>=0){const t=u/(u-v);r.push([p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t])}
  if(v>=0)r.push(q)
 }
 return r
}
function franjas(lista,a,b,c,corte=1e9){ // parte por a·x+b·z+c entero, hasta `corte`
 const r=[]
 for(const ps of lista){
  let lo=1e9,hi=-1e9
  for(const [x,z] of ps){const v=a*x+b*z+c;lo=min(lo,v);hi=max(hi,v)}
  hi=min(hi,corte+.5)
  let resto=ps
  for(let k=floor(lo+1e-7)+1;k<hi-1e-7&&k<=corte;k++){
   const q=recorte(resto,-a,-b,c-k)
   if(q.length>2)r.push(q)
   resto=recorte(resto,a,b,k-c)
   if(resto.length<3)break
  }
  if(resto.length>2)r.push(resto)
 }
 return r
}
// Trapecios del contorno entre quiebres sucesivos de la rasante (a·x+b·z+c
// entero) y vértices. Vale para cualquier polígono simple, con o sin muescas.
function trapecios(ps,[a,b,c]){
 const vs=ps.map(([x,z])=>a*x+b*z+c),lo=min(...vs),hi=max(...vs),cortes=[...vs]
 for(let k=ceil(lo+.02);k<hi-.02;k++)cortes.push(k)
 cortes.sort((x,y)=>x-y)
 const r=[]
 for(let i=1;i<cortes.length;i++){
  const u=cortes[i-1],v=cortes[i],m=(u+v)/2
  if(v-u<1e-4)continue
  const cruces=[]
  for(let k=0,j=ps.length-1;k<ps.length;j=k++){
   if(vs[j]>m===vs[k]>m)continue
   const P=ps[j],Q=ps[k],f=t=>{const g=(t-vs[j])/(vs[k]-vs[j]);return [P[0]+(Q[0]-P[0])*g,P[1]+(Q[1]-P[1])*g]},[x,z]=f(m)
   cruces.push([a*z-b*x,f(u),f(v)])
  }
  cruces.sort((x,y)=>x[0]-y[0])
  for(let k=1;k<cruces.length;k+=2)r.push([cruces[k-1][1],cruces[k][1],cruces[k][2],cruces[k-1][2]])
 }
 return r
}
// Polígonos convexos del piso, partidos donde quiebra la rasante y la rampa.
function teselas(p){
 if(p.teselas)return p.teselas
 let r=trapecios(p.ps,p.nudos)
 if(p.lomo)r=franjas(r,...p.lomo) // en diezmilésimas: el único entero es el eje
 if(p.rampa){const [x,z,a]=p.boca,k=5/p.rampa;r=franjas(r,-sin(a)*k,cos(a)*k,(x*sin(a)-z*cos(a))*k,5)}
 return p.teselas=r
}
function losa(L,p,h,c,m,abajo,otro){
 let par=0
 for(const ps of teselas(p)){
  let s=0
  for(let i=0,j=ps.length-1;i<ps.length;j=i++)s+=ps[j][0]*ps[i][1]-ps[i][0]*ps[j][1]
  if(abs(s)<1e-3)continue
  const n=ps.length,v=i=>ps[s<0!==!!abajo?i:n-1-i]
  for(let i=1;i<n-1;i+=2){
   const a=v(0),b=v(i),q=v(i+1),d=v(min(n-1,i+2))
   L.q(a[0],h,a[1],b[0],h,b[1],q[0],h,q[1],d[0],h,d[1],otro&&par&1?otro:c,m)
  }
  par++
 }
}
// Tramo transversal [d0,d1] de la pieza en la abscisa s de un marco.
function ancho(p,F,s){
 let a=1e9,b=-1e9
 const ps=p.ps
 for(let i=0,j=ps.length-1;i<ps.length;j=i++){
  const x=ps[j][0]-F.ox,z=ps[j][1]-F.oz,u=ps[i][0]-F.ox,v=ps[i][1]-F.oz
  const s0=x*F.tx+z*F.tz-s,s1=u*F.tx+v*F.tz-s
  if(s0>0===s1>0)continue
  const t=s0/(s0-s1),d=(x+(u-x)*t)*F.nx+(z+(v-z)*t)*F.nz
  a=min(a,d);b=max(b,d)
 }
 return a>b?null:[a,b]
}
function largo(p,F){
 let a=1e9,b=-1e9
 for(const [x,z] of p.ps){const s=(x-F.ox)*F.tx+(z-F.oz)*F.tz;a=min(a,s);b=max(b,s)}
 return [a,b]
}
const partes=(l,paso)=>max(1,ceil(l/paso-1e-6))
function tramos(a,b,paso,f){const n=partes(b-a,paso),k=(b-a)/n;for(let i=0;i<n;i++)f(a+k*i,a+k*(i+1),i,n)}

// Cubierta por secciones: sigue el ancho de la pieza y la rasante.
// `vuelo` puede ser [inicio, fin] y `tapas` dice qué extremos se cierran (los cortes interiores no llevan tapa). `huecos`: tramos
// [d0,d1] a lo ancho que quedan abiertos en todo el largo (donde una escalera del metro atraviesa la cubierta).
function cubierta(o,p,F,s0,s1,{alto,alero,perfil,luz,techo,canto=.17,vuelo=.35,tapas=[true,true],huecos=null},paso=6){
 const {obra,vidrio}=o,m=F.m,c=tinta(techo),borde=tinta(tono(techo,.72)),raso=cieloRaso,[l0,l1]=largo(p,F)
 const corte=s=>{
  const u=limitar(s,l0+.06,l1-.06),w=ancho(p,F,u)??[0,0]
  // El techo del andén pasa de largo sobre las muescas de los accesos a nivel.
  if(p.tipo===5)for(const v of [u-2.7,u+2.7]){const q=v>l0&&v<l1&&ancho(p,F,v);if(q){w[0]=min(w[0],q[0]);w[1]=max(w[1],q[1])}}
  const k=(w[0]+w[1])/2,r=(w[1]-w[0])/2+alero
  return perfil.map(([f])=>k+f*r)
 }
 const [va,vb]=Array.isArray(vuelo)?vuelo:[vuelo,vuelo],A=s0-va,B=s1+vb,n=partes(B-A,paso)
 // Partes [t0,t1] de un paño (de W0 a W1 a lo ancho) que quedan fuera de los huecos.
 const fuera=(W0,W1)=>{
  if(!huecos)return [[0,1]]
  let r=[[0,1]]
  for(const [d0,d1] of huecos){
   const a=(d0-W0)/(W1-W0),b=(d1-W0)/(W1-W0),t0=min(a,b),t1=max(a,b)
   r=r.flatMap(([x,y])=>t1<=x||t0>=y?[[x,y]]:[...(t0>x?[[x,t0]]:[]),...(t1<y?[[t1,y]]:[])])
  }
  return r.filter(([x,y])=>y-x>.01)
 },ancha=canto>.2,costura=tinta(tono(techo,.8)),otro=tinta(tono(techo,.95))
 let u=A,U=corte(u)
 const tapa=(s,W,signo)=>{for(let i=0;i<perfil.length-1;i++){
  const a=signo>0?i:i+1,b=signo>0?i+1:i
  obra.q(X(F,s,W[b]),alto+perfil[b][1]-canto,Z(F,s,W[b]),X(F,s,W[a]),alto+perfil[a][1]-canto,Z(F,s,W[a]),
   X(F,s,W[a]),alto+perfil[a][1],Z(F,s,W[a]),X(F,s,W[b]),alto+perfil[b][1],Z(F,s,W[b]),borde,m)
 }}
 if(tapas[0])tapa(A,U,-1)
 for(let k=1;k<=n;k++){
  const v=A+(B-A)*k/n,V=corte(v)
  for(let i=0;i<perfil.length-1;i++){
   const h=alto+perfil[i][1],g=alto+perfil[i+1][1],claro=luz.includes(i)
   for(const [t0,t1] of fuera(U[i],U[i+1])){
    const a=U[i]+(U[i+1]-U[i])*t0,b=U[i]+(U[i+1]-U[i])*t1,A2=V[i]+(V[i+1]-V[i])*t0,B2=V[i]+(V[i+1]-V[i])*t1,ha=h+(g-h)*t0,hb=h+(g-h)*t1
    ;(claro?vidrio:obra).q(X(F,u,a),ha,Z(F,u,a),X(F,u,b),hb,Z(F,u,b),X(F,v,B2),hb,Z(F,v,B2),X(F,v,A2),ha,Z(F,v,A2),claro?luzCenital:k&1?otro:c,m)
    // Canto de la lámina en el borde del hueco.
    if(t1<1)obra.q(X(F,u,b),hb-canto,Z(F,u,b),X(F,v,B2),hb-canto,Z(F,v,B2),X(F,v,B2),hb,Z(F,v,B2),X(F,u,b),hb,Z(F,u,b),borde,m)
    if(t0>0)obra.q(X(F,v,A2),ha-canto,Z(F,v,A2),X(F,u,a),ha-canto,Z(F,u,a),X(F,u,a),ha,Z(F,u,a),X(F,v,A2),ha,Z(F,v,A2),borde,m)
   }
   // Juntas engatilladas de la lámina, a través de la pendiente.
   if(!ancha&&!huecos)tramos(0,1,1.2/(v-u),(q,_,j)=>{
    const s=u+(v-u)*q+.02,A=U[i]+(V[i]-U[i])*q,D=U[i+1]+(V[i+1]-U[i+1])*q
    o.detalle.q(X(F,s,A),h+.022,Z(F,s,A),X(F,s,D),g+.022,Z(F,s,D),X(F,s+.055,D),g+.022,Z(F,s+.055,D),X(F,s+.055,A),h+.022,Z(F,s+.055,A),claro?borde:j&1?costura:borde,m)
   })
  }
  for(const i of [0,perfil.length-1]){
   const h=alto+perfil[i][1],[a,b]=i?[u,v]:[v,u],[P,Q]=i?[U[i],V[i]]:[V[i],U[i]]
   obra.q(X(F,a,P),h-canto,Z(F,a,P),X(F,b,Q),h-canto,Z(F,b,Q),X(F,b,Q),h,Z(F,b,Q),X(F,a,P),h,Z(F,a,P),borde,m)
  }
  // Cielo raso: da espesor a la lámina y es la cara que proyecta la sombra.
  for(let i=0;i<perfil.length-1;i++)if(!luz.includes(i)){
   const h=alto+perfil[i][1]-canto,g=alto+perfil[i+1][1]-canto
   for(const [t0,t1] of fuera(U[i],U[i+1])){
    const a=U[i]+(U[i+1]-U[i])*t0,b=U[i]+(U[i+1]-U[i])*t1,A2=V[i]+(V[i+1]-V[i])*t0,B2=V[i]+(V[i+1]-V[i])*t1,ha=h+(g-h)*t0,hb=h+(g-h)*t1
    o.detalle.q(X(F,v,A2),ha,Z(F,v,A2),X(F,v,B2),hb,Z(F,v,B2),X(F,u,b),hb,Z(F,u,b),X(F,u,a),ha,Z(F,u,a),raso,m)
   }
  }
  u=v;U=V
 }
 if(tapas[1])tapa(B,U,1)
}
// Cubierta plana para contornos irregulares, con antepecho.
function placa(o,p,alto,c,frente=.38){
 // La cubierta no se pisa: le bastan quiebres cada doce metros.
 const techo={teselas:trapecios(p.ps,p.nudos.map(v=>v/2))}
 losa(o.obra,techo,alto+.14,tinta(c),p.k|NIVEL,false,tinta(tono(c,.95)));losa(o.detalle,techo,alto,cieloRaso,p.k|NIVEL,true)
 for(const F of p.F)tramos(0,F.L,6,(a,b)=>pano(o.obra,F,a,b,alto-frente+.16,alto+.16,-.05,tinta(tono(c,.74)),p.k|NIVEL))
}
// Base: viga de borde metálica y zócalo de concreto retirado hasta la calle.
function zocalo(o,p,F,retiro){
 const c=tinta(concreto),s=tinta(sombra),v=tinta(0x6d7579)
 tramos(0,F.L,p.rampa?2.2:6,(a,b)=>{
  if(retiro){
   pano(o.detalle,F,a,b,-.24,-.012,0,v) // de lejos el zócalo sube hasta la losa
   o.detalle.q(X(F,b,0),-.24,Z(F,b,0),X(F,b,retiro),-.24,Z(F,b,retiro),X(F,a,retiro),-.24,Z(F,a,retiro),X(F,a,0),-.24,Z(F,a,0),s,F.m)
  }
  pano(o.obra,F,a,b,-.5,-.012,retiro,retiro?s:c,F.m,c,p.k|CALLE)
 })
}
// Costado de la losa en las juntas abiertas: evita ver por debajo del andén.
function testeros(o,p){
 p.juntas=[]
 for(const [x,z,u,v] of lados(p)){
  const l=hypot(u-x,v-z)
  const F=entre(x,z,u,v,p.k)
  pano(o.obra,F,.29,l-.29,-.5,-.03,.02,tinta(sombra),p.k,tinta(tono(concreto,.8)),p.k|CALLE)
  const m=[(x+u)/2-F.tz*.1,(z+v)/2+F.tx*.1]
  p.juntas.push(contiene(p.ps,...m)?F:entre(u,v,x,z,p.k))
 }
}
// Lados del contorno sin borde: ahí la pieza sigue en otra.
function lados(p){
 return p.ps.map(([x,z],i)=>[x,z,...p.ps[(i+1)%p.ps.length]]).filter(([x,z,u,v])=>{
  const l=hypot(u-x,v-z),a=(x+u)/2,b=(z+v)/2
  return l>.6&&!p.F.some(F=>{const s=(a-F.ox)*F.tx+(b-F.oz)*F.tz,d=(a-F.ox)*F.nx+(b-F.oz)*F.nz;return s>-.2&&s<F.L+.2&&abs(d)<.3&&abs((u-x)*F.nx+(v-z)*F.nz)<l*.3})
 })
}
// Losetas y juntas en un solo plano, sin traslapo: una junta hundida o pintada
// encima se corta en puntos a ras de ojo. El tono suave evita que titile de lejos.
function losetas(o,p,F,paso){
 const [l0,l1]=largo(p,F),n=partes(l1-l0,paso),k=(l1-l0)/n,g=paso>2.6?.02:.014,recto=p.ps.length===4,raya=tinta(tono(piso,.76))
 const claros=[.95,1,1.04,.98,1.02,.93].map(t=>tinta(tono(piso,t)))
 for(let i=0;i<n;i++){
  const a=l0+k*i+g,b=l0+k*(i+1)-g,e=b+2*g,A=ancho(p,F,max(a,l0+.02)),B=ancho(p,F,min(b,l1-.02))
  if(!A||!B)continue
  const r=max(1,round((A[1]-A[0])/paso)),d0=A[0]+.03+g,d1=A[1]-.03-g,f0=B[0]+.03+g,f1=B[1]-.03-g
  const libre=(s,d)=>recto||contiene(p.ps,X(F,s,d),Z(F,s,d))
  if(i<n-1&&[0,.2,.4,.6,.8,1].every(t=>libre(e,f0+(f1-f0)*t)))o.detalle.q(X(F,b,f0),.004,Z(F,b,f0),X(F,b,f1),.004,Z(F,b,f1),X(F,e,f1),.004,Z(F,e,f1),X(F,e,f0),.004,Z(F,e,f0),raya,p.k)
  for(let j=0;j<r;j++){
   if(j){const t=j/r,u=A[0]+.03+(A[1]-A[0]-.06)*t,v=B[0]+.03+(B[1]-B[0]-.06)*t
    if(libre(a,u)&&libre((a+b)/2,(u+v)/2)&&libre(b,v))o.detalle.q(X(F,a,u-g),.004,Z(F,a,u-g),X(F,a,u+g),.004,Z(F,a,u+g),X(F,b,v+g),.004,Z(F,b,v+g),X(F,b,v-g),.004,Z(F,b,v-g),raya,p.k)}
   const f=j/r,q=(j+1)/r,a0=A[0]+.03+(A[1]-A[0]-.06)*f+g,a1=A[0]+.03+(A[1]-A[0]-.06)*q-g,b0=B[0]+.03+(B[1]-B[0]-.06)*f+g,b1=B[0]+.03+(B[1]-B[0]-.06)*q-g
   if(!recto){ // la loseta no puede tapar una muesca del contorno
    const m=(a+b)/2,dentro=(s,d)=>contiene(p.ps,X(F,s,d),Z(F,s,d))
    if(!(dentro(a,a0)&&dentro(a,a1)&&dentro(b,b0)&&dentro(b,b1)&&dentro(m,(a0+b0)/2)&&dentro(m,(a1+b1)/2)&&dentro(m,(a0+b1)/2)&&dentro(a,(a0+a1)/2)&&dentro(b,(b0+b1)/2)))continue
   }
   o.detalle.q(X(F,a,a0),.004,Z(F,a,a0),X(F,a,a1),.004,Z(F,a,a1),X(F,b,b1),.004,Z(F,b,b1),X(F,b,b0),.004,Z(F,b,b0),claros[(i*7+j*11+(i*j)%5)%6],p.k)
  }
 }
}
function franjaPiso(L,F,s0,s1,d0,d1,h,c,paso=6){
 tramos(s0,s1,paso,(a,b)=>L.q(X(F,a,d0),h,Z(F,a,d0),X(F,a,d1),h,Z(F,a,d1),X(F,b,d1),h,Z(F,b,d1),X(F,b,d0),h,Z(F,b,d0),c,F.m))
}
// Persianas metálicas entre parales, el cierre típico del sistema.
function lamas(o,F,a,b,st,{desde=.14,hasta=2.24,mb=F.m}={}){
 if(b-a<.12)return []
 const {detalle,vidrio}=o,c=tinta(st.lama),p=tinta(st.marco),ciegos=[]
 pano(vidrio,F,a,b,2.46,st.alto-.05,.12,alta);pano(vidrio,F,a,b,desde,hasta,.115,cristal)
 const n=round((hasta-desde)/(st.ralo?.2:.117)),k=st.ralo?.12:.078
 // Alternan paños de persiana y ventanales con vista a la calle.
 tramos(a,b,2.35,(u,v,j)=>{
  if(j%st.ritmo){
   caja(detalle,F,u+.04,v-.04,1.02,1.08,.09,.14,p,7|BASE)
   return
  }
  ciegos.push([(u+v)/2,v-u])
  pano(vidrio,F,u,v,desde,hasta,.15,tinta(st.lama,.36))
  for(let i=0;i<n;i++){
   const h=desde+(hasta-desde)*i/n
   detalle.q(X(F,v,.045),h,Z(F,v,.045),X(F,u,.045),h,Z(F,u,.045),X(F,u,.1),h+k,Z(F,u,.1),X(F,v,.1),h+k,Z(F,v,.1),c,F.m)
  }
 })
 tramos(a,b,2.35,(u,v,i,k)=>{
  caja(detalle,F,u-.04,u+.04,0,st.alto,.06,.17,p,27)
  if(i===k-1)caja(detalle,F,v-.04,v+.04,0,st.alto,.06,.17,p,27)
 })
 tramos(a,b,6,(u,v)=>caja(detalle,F,u,v,0,.13,.055,.175,p,7,F.m,mb))
 return ciegos
}
// Dintel y cenefa continuos sobre los cerramientos de vagón y acceso.
function dintel(o,F,a,b,st,color){
 const c=tinta(st.marco),r=tinta(color),h=st.alto
 // De lejos basta un paño por franja; la caja del detalle lo envuelve.
 tramos(a,b,o.paso,(u,v)=>{pano(o.obra,F,u,v,2.26,2.44,.115,c);pano(o.obra,F,u,v,h-.48,h-.11,.015,r)})
 tramos(a,b,6,(u,v)=>{
  caja(o.detalle,F,u,v,2.24,2.46,.045,.185,c,3|TAPA|BASE)
  caja(o.detalle,F,u,v,h-.5,h-.09,-.02,.05,r,3|TAPA|BASE)
 })
}
function baranda(o,F,a,b,{color=0x8b9498,vidrio=false,d=.09,alto=1.08}={}){
 if(b-a<.2)return
 const c=tinta(color),L=o.detalle
 tramos(a,b,1.9,(u,v,i,k)=>{
  caja(L,F,u-.028,u+.028,-.02,alto,d-.03,d+.03,c,27)
  if(i===k-1)caja(L,F,v-.028,v+.028,-.02,alto,d-.03,d+.03,c,27)
 })
 tramos(a,b,F.m&3?6:2.4,(u,v)=>{
  caja(L,F,u,v,alto,alto+.055,d-.035,d+.035,tinta(tono(color,1.18)),7)
  for(const h of [.16,.36,.56,.76])caja(L,F,u,v,h,h+.045,d-.016,d+.016,c,7)
 })
 // De lejos solo queda el paño que da cuerpo a los travesaños.
 tramos(a,b,F.m&3?o.paso:3.7,(u,v)=>pano(o.vidrio,F,u,v,.1,alto,d+.02,vidrio?cristal:tinta(color,.24)))
}
// ---- Mobiliario --------------------------------------------------------------
function apoyo(o,F,s,l,d=.4){ // apoyo isquiático de tubo doble
 const c=tinta(inox),L=o.detalle
 for(const h of [.72,.86])caja(L,F,s-l/2,s+l/2,h,h+.055,d-.03,d+.03,c,63)
 for(const q of [-.42,.42])caja(L,F,s+q*l-.025,s+q*l+.025,0,.72,d-.02,d+.03,c,27)
}
function banca(o,F,s,d,l=1.8){
 const L=o.detalle
 for(const q of [-.17,0,.17])caja(L,F,s-l/2,s+l/2,.42,.465,d+q-.075,d+q+.075,tinta(inox),7)
 for(const q of [-.36,.36])caja(L,F,s+q*l-.04,s+q*l+.04,0,.42,d-.2,d+.2,tinta(carbon),27)
}
function basureros(o,F,s,d){
 const L=o.detalle
 ;[0xe9e9e4,0x24292c,0x2f8f4d].forEach((c,i)=>{
  const u=s+(i-1)*.42
  caja(L,F,u-.18,u+.18,.06,.8,d-.17,d+.17,tinta(c));caja(L,F,u-.19,u+.19,.8,.9,d-.18,d+.18,tinta(tono(c,.8)))
 })
}
function extintor(o,F,s){
 caja(o.detalle,F,s-.075,s+.075,.95,1.4,.2,.34,tinta(0xc31f28));caja(o.detalle,F,s-.03,s+.03,1.4,1.5,.24,.3,tinta(carbon))
 cartel(o.letreros,F,s-.13,s+.13,1.62,1.88,.196,'extintor',1)
}
function camara(o,F,s,d,h){
 caja(o.detalle,F,s-.06,s+.06,h-.1,h,d-.06,d+.06,tinta(0xe5e6e3),63);caja(o.detalle,F,s-.045,s+.045,h-.17,h-.1,d-.045,d+.045,tinta(negro),63)
}
function mural(o,F,s,k,w=1.35,h=.92,d=.23){
 const b=.05
 caja(o.detalle,F,s-w/2-b,s+w/2+b,1.02-b,1.02+h+b,d-.06,d,tinta(carbon),29|BASE)
 cartel(o.letreros,F,s-w/2,s+w/2,1.02,1.02+h,d+.016,k,1)
}
function tablero(o,F,s0,s1,h0,h1,claves,claves2,cuelga){
 const L=o.detalle
 caja(L,F,s0,s1,h0,h1,-.05,.05,tinta(negro),63)
 if(cuelga)for(const s of [s0+.25,s1-.25])caja(L,F,s-.015,s+.015,h1,cuelga,-.015,.015,tinta(inox),27)
 const g=(h1-h0)*.13,s=(s0+s1)/2,w=s1-s0-.12
 if(claves)fila(o.letreros,F,s,h0+g,h1-g,.066,claves,1,w)
 if(claves2)fila(o.letreros,F,s,h0+g,h1-g,-.066,claves2,-1,w)
}
function luminarias(o,F,p,a,b,h,paso=4.8){
 const largoLuz=1.5
 tramos(a,b,paso,(u,v)=>{
  const s=(u+v)/2,w=ancho(p,F,s);if(!w)return
  const l=w[1]-w[0],n=l>17?3:l>3.6?2:1
  for(let i=0;i<n;i++){
   const d=w[0]+l*(i+.5)/n
   caja(o.detalle,F,s-largoLuz/2-.03,s+largoLuz/2+.03,h,h+.07,d-.1,d+.1,tinta(0xd9dcda),27)
   difusor(o.letreros,F,s-largoLuz/2,s+largoLuz/2,d-.07,d+.07,h-.016)
  }
 })
}
// Tramos [s0,s1] del andén p bajo los huecos de la cubierta (pisoTM.huecosTechoVigentes), ordenados.
function huecosCubierta(e,p,F,a,b){ // F va relativo al centro de la estación (e.x, e.z); los huecos, en coordenadas del mundo
 const r=[]
 for(const h of huecosTechoVigentes()){const [X0,Z0,X1,Z1]=h
  const x0=X0-e.x,z0=Z0-e.z,x1=X1-e.x,z1=Z1-e.z,sa=(x0-F.ox)*F.tx+(z0-F.oz)*F.tz,sb=(x1-F.ox)*F.tx+(z1-F.oz)*F.tz,u=max(a,min(sa,sb)-.4),v=min(b,max(sa,sb)+.4)
  if(v-u<.5)continue
  const d=((x0+x1)/2-F.ox)*F.nx+((z0+z1)/2-F.oz)*F.nz,w=ancho(p,F,(u+v)/2),hw=h[4]??1
  if(w&&d>w[0]-.5&&d<w[1]+.5)r.push([u,v,d-hw,d+hw])
 }
 return r.sort((p,q)=>p[0]-q[0])
}
// La cubierta de a a b, partida donde la atraviesa una escalera o un ascensor del metro: en esos tramos sólo se abre el ancho del
// hueco; los cortes interiores no llevan vuelo ni tapa.
function cubiertaAbierta(o,e,p,F,a,b,st,paso){
 const hs=huecosCubierta(e,p,F,a,b)
 if(!hs.length)return cubierta(o,p,F,a,b,st,paso)
 const cortes=[...new Set([a,b,...hs.flatMap(([u,v])=>[u,v])])].filter(s=>s>=a&&s<=b).sort((x,y)=>x-y),v0=st.vuelo??.35
 for(let i=0;i+1<cortes.length;i++){
  const s0=cortes[i],s1=cortes[i+1],m=(s0+s1)/2
  if(s1-s0<.05)continue
  const huecos=hs.filter(([u,v])=>u<m&&v>m).map(([,,d0,d1])=>[d0,d1])
  cubierta(o,p,F,s0,s1,{...st,vuelo:[s0===a?v0:0,s1===b?v0:0],tapas:[s0===a,s1===b],huecos:huecos.length?huecos:null},paso)
 }
}
// ---- Tipos -----------------------------------------------------------------
function ejeDe(e,p){ // marco sobre el lado más largo, en el sentido del grupo
 let l=0,r=null
 p.ps.forEach(([x,z],i)=>{const [u,v]=p.ps[(i+1)%p.ps.length],k=hypot(u-x,v-z);if(k>l){l=k;r=[x,z,(u-x)/k,(v-z)/k]}})
 const a=e.grupos[p.grupo][2],f=r[2]*sin(a)-r[3]*cos(a)<0?-1:1
 return marco(r[0],r[1],r[2]*f,r[3]*f,l,p.k|NIVEL)
}
function transversal(p,F,s,margen=0){
 const w=ancho(p,F,s);if(!w||w[1]-w[0]<=2*margen+.4)return null
 return entre(X(F,s,w[0]+margen),Z(F,s,w[0]+margen),X(F,s,w[1]-margen),Z(F,s,w[1]-margen),F.m)
}
function vigas(o,p,F,a,b,h,color,paso=4.8){
 tramos(a,b,paso,(u,v,i,n)=>{for(const s of i===n-1?[u,v]:[u]){
  const G=transversal(p,F,limitar(s,a+.12,b-.12));if(G)caja(o.detalle,G,.05,G.L-.05,h-.17,h,-.05,.05,tinta(color),3|BASE)
 }})
}
const rutasDe=(e,p,borde)=>rutasVagon(e,p,borde).map(c=>'r'+c)

function vagon(o,e,p,st){
 const F=ejeDe(e,p),[a,b]=largo(p,F),marcoT=tinta(st.marco),zona=zonaTM(e),film=tinta(0xb7cccf,.2),franja=tinta(zonas[zona][0])
 // Con la Línea 1 en operación, la cubierta se abre donde baja a este andén una escalera o un ascensor del metro.
 cubiertaAbierta(o,e,p,F,a,b,st,o.paso*.75+1.5)
 losetas(o,p,F,1.6)
 vigas(o,p,F,a,b,st.alto-.02,st.viga)
 luminarias(o,F,p,a,b,st.alto-.27)
 const rutas=rutasDe(e,p)
 p.bordes.forEach((borde,k)=>{
  const G=p.F[k],L=G.L
  if(borde[0]===1)return
  for(const s of [.09,L-.09])caja(o.detalle,G,s-.075,s+.075,0,st.alto,.03,.2,marcoT,27)
  const puertas=borde[0]===2?o.vanos.filter(v=>v.pieza===p.i&&v.borde===k):[]
  if(borde[0]===2)franjaPiso(o.detalle,G,.05,L-.05,.36,.66,.021,tinta(amarillo))
  const grupos=[]
  for(const v of puertas){const g=grupos.find(q=>q.g===v.grupo);if(g)g.p.push(v);else grupos.push({g:v.grupo,p:[v]})}
  let s0=.17
  const cerrar=s1=>{
   if(s1-s0<.3)return
   const ciegos=lamas(o,G,s0,s1,st),l=s1-s0
   dintel(o,G,s0,s1,st,tono(st.marco,.86))
   // Mapa y afiches van sobre las persianas; los apoyos, frente al vidrio.
   ciegos.forEach(([s,w],i)=>{
    if(i===(ciegos.length>1?1:0)&&w>1.6)mural(o,G,s,'mapa')
    else if(i%2===0&&w>1)mural(o,G,s,'afiche'+(p.i+k+(i>>1))%4,.62,.9)
   })
   if(l>4)for(let s=s0+l/partes(l,2.35)*1.5;s<s1-.9;s+=9.4)apoyo(o,G,s,1.8)
   else if(l>1.7&&!ciegos.length)apoyo(o,G,(s0+s1)/2,min(1.8,l*.7))
  }
  for(const {p:ps} of grupos){
   ps.sort((x,y)=>x.s-y.s)
   const z0=max(.17,ps[0].s-1.05),z1=min(L-.17,ps.at(-1).s+1.05),c=(z0+z1)/2
   cerrar(z0);s0=z1
   dintel(o,G,z0,z1,st,rojo)
   // Nombre de la estación en la cenefa: por fuera y por dentro.
   const h=st.alto-.49,w=min(5,z1-z0-.6)
   for(const lado of [-1,1]){
    liso(o.letreros,G,z0,z1,h-.01,h+.4,lado<0?-.036:.066,tinta(tono(rojo,.847)),lado)
    cartel(o.letreros,G,c-w/2,c+w/2,h,h+w/12.8,lado<0?-.054:.084,'n'+e.id,lado,tinta(0xd8d8d8))
   }
   // Tablero interior de rutas sobre el dintel.
   caja(o.detalle,G,c-1.9,c+1.9,2.25,2.52,.2,.24,tinta(negro),63)
   fila(o.letreros,G,c,2.285,2.485,.256,['v'+min(9,p.numero),...rutasDe(e,p,k)],1,3.6)
   pano(o.vidrio,G,z0,z1,2.46,st.alto-.09,.12,alta)
   let u=z0
   for(const v of [...ps,null]){
    const fin=v?v.s-.7:z1
    if(fin-u>.1){
     tramos(u,fin,6,(x,y)=>pano(o.vidrio,G,x,y,.14,2.24,.115,cristal))
     tramos(u,fin,1.6,(x,y,i)=>{
      if(i)caja(o.detalle,G,x-.03,x+.03,0,2.24,.075,.155,marcoT,27)
     })
     caja(o.detalle,G,u,fin,0,.14,.07,.16,marcoT,7)
     if(fin-u>1.2){
      caja(o.detalle,G,u+.15,fin-.15,.93,.975,.29,.335,tinta(inox),63)
      for(const x of [u+.2,fin-.2])caja(o.detalle,G,x-.02,x+.02,0,.93,.295,.33,tinta(inox),27)
     }
    }
    if(!v)break
    for(const x of [v.s-.7,v.s+.7])caja(o.detalle,G,x-.035,x+.035,0,2.24,.06,.165,tinta(tono(st.puerta,.9)),27)
    const inicio=[o.detalle.n,o.vidrio.n],mitad=[]
    for(const q of [-1,1]){
     const x0=q<0?v.s-.655:v.s+.008,x1=x0+.647,m=tinta(st.puerta)
     for(const [i,j,f,g] of [[x0,x0+.07,.03,2.2],[x1-.07,x1,.03,2.2],[x0+.07,x1-.07,.03,.2],[x0+.07,x1-.07,1.03,1.12],[x0+.07,x1-.07,2.1,2.2]])
      caja(o.detalle,G,i,j,f,g,.175,.21,m,3)
     pano(o.vidrio,G,x0+.07,x1-.07,.2,2.1,.19,film)
     // El color de la troncal queda en una franja adhesiva angosta.
     pano(o.detalle,G,x0+.07,x1-.07,1.53,1.58,.193,franja)
     if(q<0)mitad.push(o.detalle.n,o.vidrio.n)
    }
    o.hojas[v.i]=[...inicio,...mitad,o.detalle.n,o.vidrio.n,G.tx,G.tz]
    cartel(o.letreros,G,v.s-.5,v.s-.22,1.4,1.52,.226,'puertas',1)
    // Zona de espera y de descenso pintada frente a cada puerta.
    for(const q of [-1,1])franjaPiso(o.detalle,G,v.s+q*.78-.045,v.s+q*.78+.045,.72,1.5,.021,tinta(amarillo))
    u=v.s+.7
   }
  }
  cerrar(L-.17)
 })
 // Tableros transversales: vagón, zona y servicios que paran en él.
 const l=b-a,n=l>40?3:l>20?2:1
 for(let i=0;i<n;i++){
  const G=transversal(p,F,a+l*(i+.5)/n,.55);if(!G)continue
  const c=G.L/2,w=min(G.L,3.7),claves=['flecha','v'+min(9,p.numero),'z'+zona,...rutas]
  tablero(o,G,c-w/2,c+w/2,2.55,2.85,claves,claves,st.alto-.18)
 }
 const G=transversal(p,F,a+l*.5,.4)
 if(G)camara(o,G,G.L*.5,.5,st.alto-.2)
 // Basureros y extintor contra el primer cerramiento libre de puertas.
 const k=p.bordes.findIndex(q=>q[0]===0),Q=k<0?null:p.F[k]
 if(Q&&Q.L>3.4){basureros(o,Q,Q.L*.24,.46);extintor(o,Q,Q.L*.8)}
 else{const R=p.F[0];if(R&&R.L>16){extintor(o,R,.6);basureros(o,R,1.75,.95)}}
}

function pasillo(o,e,p,st){ // transición entre vagones y conexión entre andenes
 const F=ejeDe(e,p),[a,b]=largo(p,F),h=st.alto-.42,irregular=p.ps.length>6||p.area/((b-a)*max(...[.2,.5,.8].map(f=>{const w=ancho(p,F,a+(b-a)*f);return w?w[1]-w[0]:1})))<.86
 if(irregular)placa(o,p,h,st.techo)
 else{
  const lona={...st,alto:h,alero:.28,vuelo:-.12,perfil:st.perfil.map(([f,y])=>[f,y*.45]),luz:st.luz,canto:.12}
  cubiertaAbierta(o,e,p,F,a,b,lona)
 }
 losetas(o,p,F,1.6)
 if(!irregular)vigas(o,p,F,a+.3,b-.3,h-.02,st.viga,5.2)
 luminarias(o,F,p,a,b,h-.26,7)
 for(const G of p.F){
  if(G.tipo!==0)continue
  baranda(o,G,.05,G.L-.05,{color:tono(st.marco,1.05)})
  tramos(.1,G.L-.1,2.6,(u,v,i,n)=>{
   for(const s of i===n-1?[u,v]:[u])caja(o.detalle,G,s-.045,s+.045,0,h,.03,.13,tinta(st.marco),27)
  })
  tramos(.05,G.L-.05,o.paso,(u,v)=>{pano(o.vidrio,G,u,v,1.2,2.25,.08,cristal);pano(o.obra,G,u,v,h-.22,h-.07,.08,tinta(st.viga))})
  tramos(.05,G.L-.05,6,(u,v)=>{caja(o.detalle,G,u,v,h-.24,h-.05,.02,.14,tinta(st.viga),3|BASE);caja(o.detalle,G,u,v,2.25,2.31,.05,.11,tinta(st.marco),7|BASE)})
 }
 if(b-a>14){
  const G=transversal(p,F,(a+b)/2,.4)
  if(G){const c=G.L/2,w=min(G.L,3),k=['flecha','z'+zonaTM(e),'salida'];tablero(o,G,c-w/2,c+w/2,2.36,2.62,k,k,h-.1)}
 }
}

function torniquetes(o,p,F,s,{izq=0,der=0}={}){
 const G=transversal(p,F,s,.12);if(!G)return
 const a=izq,b=G.L-der,l=b-a,g=.27,n=min(12,floor((l-g)/1.14))
 if(n<1)return
 const m=p.k,libre=n===12?.95:(l-g*(n+1))/n,L=o.detalle,total=n*libre+(n+1)*g
 // G corre de un lado al otro; d>0 mira hacia la calle o hacia adentro según el eje.
 const afuera=G.nx*F.tx+G.nz*F.tz<0?1:-1
 for(let i=0;i<=n;i++){
  const u=a+i*(libre+g),c=u+g/2
  caja(L,G,u,u+g,0,.9,-.58,.58,tinta(inox),27,m);caja(L,G,u-.012,u+g+.012,.9,.95,-.6,.6,tinta(0x4a5358),31,m)
  caja(L,G,u-.006,u+g+.006,.76,.82,-.585,.585,tinta(rojo),27,m);caja(L,G,u-.008,u+g+.008,-.01,.09,-.59,.59,tinta(carbon),27,m)
  if(i===n)break
  // Brazo del trípode en reposo, pegado al gabinete.
  const r=u+g
  caja(L,G,r,r+.05,.7,.79,-.05,.05,tinta(carbon),31|BASE,m);caja(L,G,r+.012,r+.045,.32,.7,-.018,.018,tinta(0xdfe3e4),27,m)
  // Validador sobre poste, con la pantalla hacia quien entra.
  const d=afuera*.4,x0=c-.075,x1=c+.075
  caja(L,G,c-.025,c+.025,.95,1.12,d-.025,d+.025,tinta(inox),27,m);caja(L,G,x0,x1,1.12,1.42,d-.04,d+.04,tinta(amarillo),63,m)
  cartel(o.letreros,G,x0+.008,x1-.008,1.13,1.41,d+afuera*.055,'lector',afuera,papel,m)
  if(i===n-1&&n>1)cartel(o.letreros,G,u+.03,u+g-.03,.5,.71,afuera*.595,'silla',afuera,papel,m)
 }
 // Lo que sobra a los lados se cierra con reja baja de vidrio.
 if(b-a-total>.5){const R={...G,m};baranda(o,R,a+total,b,{d:0,vidrio:true})}
}
function taquilla(o,G,s0,s1,d0,d1,m,lado){ // caseta con ventanilla hacia `lado`
 const L=o.detalle,c=tinta(0xd6d8d5),n=tinta(0x4a5358)
 caja(L,G,s0,s1,0,1.02,d0,d1,c,27,m);caja(L,G,s0-.05,s1+.05,1.02,1.08,d0-.05,d1+.05,n,31|BASE,m)
 for(const s of [s0+.03,s1-.03])for(const d of [d0+.03,d1-.03])caja(L,G,s-.03,s+.03,1.08,2.2,d-.03,d+.03,n,27,m)
 caja(L,G,s0-.04,s1+.04,2.2,2.5,d0-.04,d1+.04,n,31|BASE,m)
 const v=tinta(0xb9d2d8,.3)
 for(const d of [d0+.03,d1-.03])pano(o.vidrio,G,s0+.05,s1-.05,1.08,2.2,d,v,m)
 for(const s of [s0+.03,s1-.03])o.vidrio.q(X(G,s,d0),1.08,Z(G,s,d0),X(G,s,d1),1.08,Z(G,s,d1),X(G,s,d1),2.2,Z(G,s,d1),X(G,s,d0),2.2,Z(G,s,d0),v,m)
 // Silla, monitor y persiana interior: la caseta no se ve vacía.
 const x=(s0+s1)/2,y=(d0+d1)/2
 caja(L,G,x-.2,x+.2,1.1,1.42,y-.03,y+.03,tinta(negro),63,m);caja(L,G,x-.26,x+.26,.98,1.28,y+lado*-.42-.05,y+lado*-.42+.05,tinta(0x2b4e86),63,m)
 const w=min(s1-s0-.1,1.25),h=w/4.8,d=lado>0?d1+.056:d0-.056
 cartel(o.letreros,G,x-w/2,x+w/2,2.35-h/2,2.35+h/2,d,'taquilla',lado,papel,m)
}
// Pilón de la entrada: lámina gris de siete metros con el símbolo en rojo.
function pilon(o,e,p,F,w){
 const G=entre(X(F,.42,w[0]),Z(F,.42,w[0]),X(F,.42,w[1]),Z(F,.42,w[1]),p.k)
 const s=.08,b=s+.82,L=o.detalle,afuera=G.nx*F.tx+G.nz*F.tz<0?1:-1
 caja(o.obra,G,s,b,.2,7.2,-.13,.13,tinta(0xa7adaf),31);caja(L,G,s-.04,b+.06,-.02,.2,-.2,.2,tinta(concreto),31)
 caja(L,G,b,b+.045,.2,7.32,-.15,.15,tinta(0x6d767b),31)
 for(const q of [-1,1]){
  cartel(o.letreros,G,s+.02,b-.02,6.12,7.16,q*.148,'logo',q)
  // Nombre en vertical, leído de abajo hacia arriba.
  const u=uvs.get('n'+e.id),d=q*.148,x0=q>0?s+.18:b-.18,x1=q>0?b-.18:s+.18,h0=1.9,h1=5.85
  o.letreros.q(X(G,x1,d),h0,Z(G,x1,d),X(G,x1,d),h1,Z(G,x1,d),X(G,x0,d),h1,Z(G,x0,d),X(G,x0,d),h0,Z(G,x0,d),papel,p.k)
  region(o.letreros,u)
 }
 cartel(o.letreros,G,s+.2,b-.2,1.2,1.62,afuera*.148,'z'+zonaTM(e),afuera)
}

function acceso(o,e,p,st){
 const [bx,bz,r,,puente]=p.boca,F=marco(bx,bz,-sin(r),cos(r),0,p.k|NIVEL),[,fin]=largo(p,F)
 const cubre=p.rampa?max(0,min(p.rampa-1.5,fin-3.6)):0,ancha=p.area/fin>9.5
 const S=ancha?{...st,ralo:p.area>1000,alto:4.5,alero:.8,perfil:st.perfil.map(([f,y])=>[f,y*2])}:st
 const w=ancho(p,F,max(.1,cubre+.1))??[-2,2],W=w[1]-w[0]
 const irregular=p.ps.length>8
 // Los controles a nivel de un portal ya están bajo la cubierta del andén.
 const cobijado=e.portal&&!puente&&p.area<70
 if(irregular)placa(o,p,S.alto,st.techo)
 else if(!cobijado)cubierta(o,p,F,cubre,fin,{...S,vuelo:.35},6)
 losetas(o,p,F,p.area>400?4:p.rampa?1.38:1.6)
 if(!irregular&&!cobijado)vigas(o,p,F,cubre+.2,fin,S.alto-.02,st.viga)
 if(!cobijado)luminarias(o,F,p,cubre,fin,S.alto-.27,p.area>400?8:4.2)
 // Columnas inclinadas que cargan la visera, la silueta típica de la entrada.
 if(cobijado);else if(!ancha)for(const d of [w[0]+.13,w[1]-.13])barra(o.obra,F,cubre+1.05,-.2,d,cubre-.2,S.alto+.02,d,.2,.14,tinta(tono(st.marco,1.12)))
 else tramos(cubre+3,fin,9,(u,v)=>{const s=(u+v)/2,q=ancho(p,F,s);if(q)for(const f of [.25,.75])tubo(o.obra,F,s,q[0]+(q[1]-q[0])*f,0,S.alto+.2,.2,tinta(0xb1b4b0))})
 // Lados: baranda en la rampa y persianas bajo techo.
 p.F.forEach(G=>{
  if(G.tipo!==0)return
  const d=s=>(X(G,s,0)-F.ox)*F.tx+(Z(G,s,0)-F.oz)*F.tz,d0=d(0),d1=d(G.L)
  const corte=abs(d1-d0)<.05?(d0<cubre?G.L:0):limitar((cubre-d0)/(d1-d0),0,1)*G.L
  const [a0,a1,c0,c1]=d1>d0?[0,corte,corte,G.L]:abs(d1-d0)<.05?[0,corte,corte,G.L]:[corte,G.L,0,corte]
  const R={...G,m:p.k},C={...G,m:p.k|NIVEL}
  if(a1-a0>.2){
   baranda(o,R,a0+.04,a1-.04)
   // Segundo pasamanos, a la altura de silla de ruedas.
   if(p.rampa)tramos(a0+.05,a1-.05,2.4,(u,v)=>{for(const h of [.68,.9])caja(o.detalle,R,u,v,h,h+.045,.2,.245,tinta(inox),63)})
  }
  if(c1-c0>.3){
   lamas(o,C,c0+.04,c1-.04,{...S},{mb:p.k});dintel(o,C,c0,c1,S,tono(st.marco,.86))
   if(c1-c0>7&&!p.rampa)mural(o,C,c0+(c1-c0)*.62,'mapa')
  }
 })
 // Rampa hundida en un andén: muro de contención y baranda a cada lado.
 if(p.rampa)for(const G of p.juntas){
  const d=s=>(X(G,s,0)-F.ox)*F.tx+(Z(G,s,0)-F.oz)*F.tz,a=d(0),b=d(G.L)
  if(abs(a-b)<1||min(a,b)>p.rampa-1)continue
  const l=limitar((p.rampa-min(a,b))/abs(a-b),0,1)*G.L,[u,v]=a<b?[0,l]:[G.L-l,G.L]
  tramos(u,v,2.4,(x,y)=>pano(o.obra,G,x,y,-.1,-.005,.03,tinta(concreto),p.k|NIVEL,tinta(tono(concreto,.8)),p.k))
  const N={...G,m:p.k|NIVEL};baranda(o,N,u,v,{d:.05});tramos(u,v,2.4,(x,y)=>caja(o.detalle,{...G,m:p.k},x,y,.86,.91,.12,.165,tinta(inox),63))
 }
 // Control de acceso: siempre donde el piso ya es plano.
 const plano=fin-p.rampa,s=p.rampa?min(p.rampa+max(.9,min(2,plano*.4)),fin-.75):fin<4?fin/2:min(6.5,fin*.45)
 const t=ancho(p,F,s),l=t?t[1]-t[0]:0,G=transversal(p,F,s,.12)
 const conCaseta=l>=4.15&&fin>3.2,caseta=1.42
 if(G){
  const afuera=G.nx*F.tx+G.nz*F.tz<0?1:-1
  torniquetes(o,p,F,s,{der:conCaseta?caseta+.04:0})
  if(conCaseta){const f=min(1.05,s-.2,fin-s-.1);taquilla(o,G,G.L-caseta,G.L-.06,-f,f,p.k,afuera)}
  // Marco de bienvenida sobre los torniquetes.
  // En una rampa tallada en un pasillo bajo el aviso queda por debajo de las luminarias vecinas.
  const h=!cobijado&&p.F.length===1&&p.area<70?2.16:2.62,m=min(G.L,ancha?7:4.6),c=G.L/2,q=p.k|NIVEL,K={...G,m:q}
  caja(o.detalle,K,c-m/2,c+m/2,h,h+.52,-.07,.07,tinta(negro),63)
  for(const x of cobijado?[.06,G.L-.06]:[c-m/2+.2,c+m/2-.2])cobijado?caja(o.detalle,K,x-.05,x+.05,-.02,h,-.05,.05,tinta(st.marco),27):caja(o.detalle,K,x-.02,x+.02,h+.52,S.alto-.1,-.02,.02,tinta(inox),27)
  const b=min(m-.1,2.7)
  cartel(o.letreros,K,c-b/2,c+b/2,h+.24,h+.24+b/10.4,afuera*.086,'bienvenidos',afuera)
  fila(o.letreros,K,c,h+.03,h+.22,afuera*.086,['z'+zonaTM(e),'n'+e.id],afuera,m-.1)
  fila(o.letreros,K,c,h+.08,h+.44,-afuera*.086,['salida','z'+zonaTM(e)],-afuera,m-.1)
  const H=transversal(p,F,min(fin-.2,s+1.4),.12);if(H)camara(o,H,.5,0,S.alto-.2)
 }
 // Aviso hacia la calle en el frente de la visera.
 {
  const s=cubre-.36,h=S.alto-.62,m=min(W-.5,ancha?8.4:5),k=m/12.8+.02
  const Q=entre(X(F,s,w[0]),Z(F,s,w[0]),X(F,s,w[1]),Z(F,s,w[1]),p.k|NIVEL),afuera=Q.nx*F.tx+Q.nz*F.tz<0?1:-1
  if(m>1.6&&!cobijado){
   caja(o.obra,Q,Q.L/2-m/2-.06,Q.L/2+m/2+.06,h-.05,h+k+.04,-.07,.05,tinta(rojo),63)
   const g=k*.75
   cartel(o.letreros,Q,Q.L/2-m/2,Q.L/2+m/2,h,h+m/12.8,afuera>0?.066:-.086,'n'+e.id,afuera)
   if(!ancha&&W>4.4)for(const x of [Q.L/2-m/2-.02-g,Q.L/2+m/2+.02])if(x>.05&&x+g<Q.L)cartel(o.letreros,Q,x,x+g,h,h+k,afuera>0?.07:-.09,'logo',afuera)
  }
 }
 if(!puente&&p.rampa&&!cobijado){const q=ancho(p,F,.42);if(q&&q[1]-q[0]>=3.9)pilon(o,e,p,F,q)}
}

function edificio(o,e,p,st){ // vestíbulos y edificios sin boca propia
 const F=ejeDe(e,p),[a,b]=largo(p,F),alto=p.area>150?4.6:st.alto,S={...st,alto}
 if(p.ps.length>5||p.tipo===6)placa(o,p,alto,st.techo,.6)
 else cubierta(o,p,F,a,b,{...S,vuelo:.1})
 losetas(o,p,F,p.area>400?2.4:1.6)
 if(p.ps.length<=5)vigas(o,p,F,a,b,alto-.02,st.viga)
 luminarias(o,F,p,a,b,alto-.27,p.area>400?7:4.8)
 let mayor=null
 for(const G of p.F){
  if(G.tipo!==0)continue
  if(!mayor||G.L>mayor.L)mayor=G
  if(p.area<150){lamas(o,G,.05,G.L-.05,S);dintel(o,G,0,G.L,S,tono(st.marco,.86));continue}
  // Muro bajo de concreto, ventanal y parales a ritmo de cuatro metros.
  tramos(0,G.L,6,(u,v)=>{pano(o.obra,G,u,v,0,.93,.11,tinta(0xb5b2a7));caja(o.detalle,G,u,v,0,.95,.02,.2,tinta(0xb5b2a7),7);pano(o.vidrio,G,u,v,.95,alto-.45,.11,tinta(0xa9c2c8,.26))})
  tramos(.1,G.L-.1,4,(u,v,i,n)=>{
   for(const s of i===n-1?[u,v]:[u])caja(o.detalle,G,s-.09,s+.09,0,alto,-.01,.23,tinta(tono(st.marco,.85)),27)
   for(const h of [2.3])caja(o.detalle,G,u+.09,v-.09,h,h+.07,.07,.15,tinta(st.marco),7|BASE)
  })
 }
 if(mayor&&mayor.L>8&&p.area>90){
  const G={...mayor,m:p.k|NIVEL},c=G.L/2
  for(const q of [-1.7,0,1.7])taquilla(o,G,c+q-.8,c+q+.8,.3,1.95,G.m,1)
  mural(o,G,c-4.2>1?c-4.2:1.2,'mapa',1.35,.92,.27);if(G.L>14){basureros(o,G,c+4.3,.55);banca(o,G,c+6.2,.7);extintor(o,G,c+3.3)}
 }
}

// Portal del Norte: en el centro la cubierta sólo tapa la franja de abordaje, porque el núcleo de las escaleras la atraviesa.
function cubiertaPartida(o,e,p,F,a,b,lona,k,paso){
 const s=v=>{const [x,z]=enPortal(v,0);return (x-e.x-F.ox)*F.tx+(z-e.z-F.oz)*F.tz},[c0,c1]=e.claro.map(s),w=ancho(p,F,a+3)
 cubierta(o,p,F,a,c0-.8,lona,paso);cubierta(o,p,F,c1+.8,b,lona,paso)
 const q=ancho(p,F,(c0+s(-3))/2),afuera=abs(q[1]-w[1])<.6?1:-1,A=lona.alero,[d0,d1]=afuera>0?[q[0],q[1]+A]:[q[0]-A,q[1]]
 const ps=[[c0,d0],[c1,d0],[c1,d1],[c0,d1]].map(([u,d])=>[X(F,u,d),Z(F,u,d)])
 const perfil=[[-1,.06],[-.28,.31],[0,.4],[1,.7]].map(([f,y])=>[f*afuera,y*k]);if(afuera<0)perfil.reverse()
 cubierta(o,{...p,ps,tipo:0},F,c0,c1,{...lona,alero:0,perfil,luz:[1],vuelo:0},paso)
}

function plataforma(o,e,p,st){ // andén abierto de portal
 const F=ejeDe(e,p),[a,b]=largo(p,F),l=b-a,W=p.area/l,alto=e.techo??min(5.2,3.1+W*.2),zona=zonaTM(e)
 const arco=st===estilos.fase3,k=min(1,W/12)
 const perfil=(arco?[[-1,0],[-.72,.62],[-.3,1.05],[.3,1.05],[.72,.62],[1,0]]:[[-1,.7],[-.5,.4],[-.36,.31],[0,.06],[.36,.31],[.5,.4],[1,.7]]).map(([f,y])=>[f,y*k])
 const techo=arco?0xc9cdca:0xaab2b4,alero=min(1.7,W*.16)
 const lona={alto,alero,perfil,luz:arco?[2]:[1,4],techo,canto:.3,vuelo:.8},cada=l>120?12:8
 if(e.claro)cubiertaPartida(o,e,p,F,a,b,lona,k,cada)
 else cubierta(o,p,F,a,b,lona,cada)
 losetas(o,p,F,W>15?5:W>9?2.6:1.8)
 const alturaEn=f=>{for(let i=1;i<perfil.length;i++)if(f<=perfil[i][0]){const [u,v]=perfil[i-1],[x,y]=perfil[i];return alto+v+(y-v)*(f-u)/(x-u)}return alto+perfil.at(-1)[1]}
 const filas=W>17?[-.42,.42]:[0],acero=tinta(st.viga),claro=tinta(arco?0xd5d8d5:0x7d888d)
 let numero=0
 tramos(a,b,12,(u,v)=>{
  const s=(u+v)/2,w=ancho(p,F,s);if(!w)return
  const c=(w[0]+w[1])/2,r=(w[1]-w[0])/2,R=r+alero,i=numero++
  if(e.claro&&sinMuebles(e,X(F,s,c)+e.x,Z(F,s,c)+e.z))return
  // Cercha transversal bajo la cubierta: cordones y diagonales.
  for(const [q,cercha] of [[s-3*(v-u)/12,W>9],[s+3*(v-u)/12,false]]){
   const n=W>9?6:4
   for(let j=0;j<n;j++){
    const f=-.94+1.88*j/n,g=-.94+1.88*(j+1)/n,x=c+f*R,y=c+g*R,h=alturaEn(f)-.32*k,t=alturaEn(g)-.32*k
    barra(o.detalle,F,q,h,x,q,t,y,.1,.14,acero,F.m,3)
    if(cercha){ // celosía de ángulos: basta un paño por barra
     const B=(f+g)/2,z=c+B*R,m=min(h,t)-.5
     const angulo=(h0,d0,h1,d1,e)=>o.detalle.q(X(F,q,d0),h0,Z(F,q,d0),X(F,q,d1),h1,Z(F,q,d1),X(F,q,d1),h1+e,Z(F,q,d1),X(F,q,d0),h0+e,Z(F,q,d0),acero,F.m)
     angulo(h,x,m,z,.07);angulo(m,z,t,y,.07)
     if(j<n-1)angulo(m,z,m,c+(B+1.88/n)*R,.07)
    }
   }
  }
  for(const f of filas){
   const d=c+f*r,h=alturaEn(f*r/R)-.3
   if(![-.7,.7].every(x=>[-.7,.7].every(y=>contiene(p.ps,X(F,s+x,d+y),Z(F,s+x,d+y)))))continue
   // De lejos la columna son dos paños cruzados, metidos dentro del tubo.
   const E=marco(X(F,s,d),Z(F,s,d),F.nx,F.nz,0,F.m)
   pano(o.obra,{...F,ox:E.ox,oz:E.oz},-.12,.12,0,h-1.1*k,0,claro);pano(o.obra,E,-.12,.12,0,h-1.1*k,0,claro)
   tubo(o.detalle,F,s,d,W>8?2.4:0,h-1.1*k,.15,claro,6)
   tubo(o.detalle,F,s,d,0,2.5,W>8?.34:.22,tinta(0xb4b2a8),8,W>8?.3:.2)
   const x=min(2.6,r*.42)*k
   for(const [i,j] of [[-1,-1],[1,-1],[1,1],[-1,1]])barra(o.detalle,F,s,h-1.15*k,d,s+i*3*(v-u)/12,alturaEn(limitar((d+j*x-c)/R,-.95,.95))-.34*k,d+j*x,.11,.11,claro,F.m,3)
   if(W>7){
    // Nada de mobiliario donde el contorno tiene una muesca (accesos a nivel).
    if(![-3.3,3.3].every(x=>[-1.4,1.4].every(y=>contiene(p.ps,X(F,s+x,d+y),Z(F,s+x,d+y)))))continue
    if(i%3!==1)for(const j of i%3?[-1]:[1])banca(o,F,s,d+j*.78,2.4)
    else{
     basureros(o,F,s+2.1,d)
     const G=entre(X(F,s-3.1,d),Z(F,s-3.1,d),X(F,s-1.6,d),Z(F,s-1.6,d),F.m)
     caja(o.detalle,G,0,1.5,.75,2.2,-.06,.06,tinta(carbon));for(const x of [.12,1.38])caja(o.detalle,G,x-.04,x+.04,0,.75,-.04,.04,tinta(carbon),27)
     for(const j of [-1,1])cartel(o.letreros,G,.08,1.42,1.2,2.1,j*.076,'mapa',j)
    }
   }
  }
  luminarias(o,F,p,u,v,alto-.75*k,W>14?12:6)
 })
 p.F.forEach((G,j)=>{
  if(G.tipo===0){baranda(o,G,.05,G.L-.05);return}
  if(G.tipo!==2)return
  franjaPiso(o.detalle,G,.03,G.L-.03,.1,.5,.02,tinta(amarillo));franjaPiso(o.detalle,G,.03,G.L-.03,.56,.62,.021,tinta(0xe9e7dd))
  caja(o.detalle,G,0,G.L,-.13,-.02,-.035,.02,tinta(0x3b4246),2|TAPA|FIN|INICIO)
  // Un letrero colgante por parada, perpendicular al borde.
  o.grupos.forEach((g,i)=>{
   if(g.pieza!==p.i||g.borde!==j)return
   const d=min(3.4,W*.32),Q=entre(X(G,g.s,.9),Z(G,g.s,.9),X(G,g.s,.9+d),Z(G,g.s,.9+d),p.k|NIVEL)
   // Caben dos rutas por cara: si paran más, se reparten entre las caras y los letreros del borde.
   const r=rutasDe(e,p,j),cara=k=>['z'+zona,...new Set([0,1].map(q=>r[(i*4+k*2+q)%r.length])),'p'+limitar(p.numero,1,5)]
   tablero(o,Q,0,Q.L,2.85,3.25,cara(0),cara(1),alto-.1)
   for(const v of o.vanos)if(v.grupo===i)for(const q of W>15?[-1]:[-1,1])franjaPiso(o.detalle,G,v.s+q*.75-.05,v.s+q*.75+.05,.68,1.7,.021,tinta(amarillo))
  })
 })
}

// Contorno único por grupo: envolvente de todas las piezas con margen, tomada
// cada tres metros y simplificada, para que no queden rendijas entre anchos.
function envolvente(e,o,g){
 const piezas=o.piezas.filter(p=>p.grupo===g),[x,z,a]=e.grupos[g],F=marco(x-e.x,z-e.z,sin(a),-cos(a),0,0)
 let l0=1e9,l1=-1e9
 for(const p of piezas){const [u,v]=largo(p,F);l0=min(l0,u);l1=max(l1,v)}
 const n=partes(l1-l0,3),w=[]
 for(let i=0;i<=n;i++){
  const s=limitar(l0+(l1-l0)*i/n,l0+.05,l1-.05);let u=1e9,v=-1e9
  for(const p of piezas){const q=ancho(p,F,s);if(q){u=min(u,q[0]);v=max(v,q[1])}}
  w.push([u,v])
 }
 const M=.2,lado=k=>{
  const r=w.map((_,i)=>{
   let v=k?-1e9:1e9
   for(let j=max(0,i-3);j<=min(n,i+3);j++)v=k?max(v,w[j][1]):min(v,w[j][0])
   return [l0-M+(l1-l0+2*M)*i/n,v+(k?M:-M)]
  })
  const simple=(i,j)=>{ // Douglas-Peucker
   let peor=.15,q=-1
   for(let m=i+1;m<j;m++){const d=abs(r[i][1]+(r[j][1]-r[i][1])*(m-i)/(j-i)-r[m][1]);if(d>peor){peor=d;q=m}}
   return q<0?[r[i]]:[...simple(i,q),...simple(q,j)]
  }
  return [...simple(0,n),r[n]]
 }
 const c=[...lado(0),...lado(1).reverse()].map(([s,d])=>[X(F,s,d),Z(F,s,d)])
 return c.map((q,i)=>entre(...q,...c[(i+1)%c.length],piezas[0].k|CALLE))
}
function cerrada(o,e){ // cerramiento de obra sobre toda la huella
 const verde=0x46705a,L=o.detalle
 let metros=0
 for(let g=0;g<e.grupos.length;g++)if(o.piezas.some(p=>p.grupo===g))envolvente(e,o,g).forEach((F,cara)=>{
  const n=partes(F.L,2.4),k=F.L/n
  for(let i=0;i<n;i++){
   const a=k*i,b=a+k,j=(i*5+cara*3)%7,lamina=(floor(metros/14)&3)===3
   // Polisombra con pliegues y, cada tanto, un tramo de teleras metálicas.
   const c=lamina?tono(0xb0b4b1,.94+.02*(j%4)):tono(verde,.94+.02*j)
   pano(o.obra,F,a,(a+b)/2,-.25,2.3,.05,tinta(c),F.m,tinta(tono(c,.72)));pano(o.obra,F,(a+b)/2,b,-.25,2.3+(lamina?0:.03*(j-3)/3),.05,tinta(tono(c,.95)),F.m,tinta(tono(c,.68)))
   caja(L,F,a-.04,a+.04,-.3,2.45,.06,.14,tinta(0x6a5a45),27)
   for(const h of [.3,1.25,2.18])caja(L,F,a,b,h,h+.07,.07,.12,tinta(0x7d6b52),5|BASE)
   if(lamina)for(let q=1;q<8;q++)caja(L,F,a+k*q/8-.02,a+k*q/8+.02,-.2,2.28,.02,.05,tinta(tono(c,.86)),26)
   metros+=k
  }
  caja(L,F,F.L-.04,F.L+.04,-.3,2.45,.06,.14,tinta(0x6a5a45),27)
  if(F.L>4.4){
   const q=max(1,round(F.L/26))
   for(let i=0;i<q;i++){
    const s=F.L*(i+.5)/q
    caja(L,F,s-2.05,s+2.05,.78,2.12,-.03,.03,tinta(carbon),63);cartel(o.letreros,F,s-2,s+2,.81,2.09,-.047,'cerrada',-1)
   }
   tramos(.1,F.L-.1,2.05,(a,b)=>cartel(o.letreros,F,a,b,.06,.36,.034,'franja',-1))
  }
 })
 // Campamento: contenedor, tubería y arrumes detrás de la tela.
 const p=o.piezas.reduce((a,b)=>b.area>a.area?b:a),F=ejeDe(e,p),[a,b]=largo(p,F),w=ancho(p,F,(a+b)/2);F.m=p.k|CALLE
 if(b-a>16&&w&&w[1]-w[0]>3.6){
  const c=(w[0]+w[1])/2,s=(a+b)/2
  caja(o.obra,F,s-6.1,s-.1,.1,2.65,c-1.2,c+1.2,tinta(0x2f6fa8))
  for(let i=0;i<20;i++)for(const d of [c-1.24,c+1.2])caja(L,F,s-6+i*.3,s-5.88+i*.3,.2,2.55,d,d+.04,tinta(0x2a6296),27)
  for(let i=0;i<3;i++)for(let j=0;j<3-i;j++)tuboTendido(L,F,s+2,s+7.5,c+(j-1+i/2)*.62,.3+i*.53,.3,tinta(0xa9a69c))
  for(let i=0;i<4;i++)caja(L,F,s+9+i*.02,s+10.2-i*.03,.05+i*.28,.3+i*.28,c-.6,c+.6,tinta(i&1?0x9c7a4c:0xa88655))
 }
}
function tuboTendido(L,F,s0,s1,d,h,r,c){
 for(let i=0;i<8;i++){
  const a=PI*i/4,b=PI*(i+1)/4
  L.q(X(F,s0,d+r*cos(a)),h+r*sin(a),Z(F,s0,d+r*cos(a)),X(F,s0,d+r*cos(b)),h+r*sin(b),Z(F,s0,d+r*cos(b)),X(F,s1,d+r*cos(b)),h+r*sin(b),Z(F,s1,d+r*cos(b)),X(F,s1,d+r*cos(a)),h+r*sin(a),Z(F,s1,d+r*cos(a)),c,F.m)
 }
}

// ---- Cotas -----------------------------------------------------------------
// Se pregunta a pisoTM.js por cada vértice: así el dibujo nunca se separa del
// piso que pisan el jugador y los pasajeros. En un paño vertical las esquinas
// comparten planta de a dos, y la segunda copia el resultado.
function asentarMallas(e,mallas,altura){
 olvidarRasante(e)
 const {piezas}=e
 const cota=(x,z,m)=>{
  const k=m&3,p=piezas[m>>2]
  return k===CALLE?sueloDe(e,altura)(x,z):k===NIVEL||!p.rampa?cotaGrupo(e,p.grupo,x,z,altura)+ANDEN:cotaPiso(e,p,x,z,altura)
 }
 let lo=1e9,hi=-1e9
 for(const {pos,alto,modo} of mallas){
  const a=pos.array
  for(let i=0;i<alto.length;i+=4){
   const o=i*3
   for(let j=0;j<4;j++){
    const n=o+j*3,x=a[n],z=a[n+2],q=j===2?1:0
    const v=o+q*3
    const y=j>1&&a[v]===x&&a[v+2]===z&&modo[i+q]===modo[i+j]?a[v+1]-alto[i+q]:cota(x+e.x,z+e.z,modo[i+j])
    const h=a[n+1]=y+alto[i+j]
    if(h<lo)lo=h
    if(h>hi)hi=h
   }
  }
  // El rango completo se funde con el de una puerta que se mueva en el mismo cuadro.
  pos.clearUpdateRanges();pos.addUpdateRange(0,a.length);pos.needsUpdate=true
 }
 const [x0,z0,x1,z1]=e.caja
 for(const {esfera} of mallas){
  esfera.center.set((x0+x1)/2-e.x,(lo+hi)/2,(z0+z1)/2-e.z)
  esfera.radius=hypot(x1-x0+6,z1-z0+6,hi-lo)/2
 }
}

const perimetro=e=>e.bordes.reduce((s,[,x,z,X,Z])=>s+hypot(X-x,Z-z),0)
export function fabricaEstacionTM(T,mats={}){
 // El metal delgado se dibuja con un solo paño por cara: hace falta doble lado.
 const opaco=mats.estacionOpaco??new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,shadowSide:T.BackSide})
 const vidrio=mats.estacionVidrio??new T.MeshPhongMaterial({vertexColors:true,side:T.DoubleSide,forceSinglePass:true,
  transparent:true,depthWrite:false,specular:0x5a6468,shininess:90,envMap:mats.env??null,reflectivity:.16,combine:T.MixOperation})
 const letrero=mats.estacionLetreros??new T.MeshBasicMaterial({vertexColors:true,toneMapped:false})
 let atlas=null
 if(typeof document!=='undefined'){
  atlas=new T.CanvasTexture(dibujarAtlas());atlas.colorSpace=T.SRGBColorSpace;atlas.anisotropy=8
  letrero.map=atlas
 }
 function malla(L,material){
  const n=L.n,g=new T.BufferGeometry(),pos=new T.BufferAttribute(L.pos.slice(0,n*3),3)
  g.setAttribute('position',pos)
  g.setAttribute('normal',new T.BufferAttribute(new Int8Array(L.nor.slice(0,n).buffer),4,true))
  g.setAttribute('color',new T.BufferAttribute(new Uint8Array(L.col.slice(0,n).buffer),4,true))
  if(L.conUV)g.setAttribute('uv',new T.BufferAttribute(L.uv.slice(0,n*2),2))
  g.setIndex(new T.BufferAttribute(n<65536?Uint16Array.from(L.idx.subarray(0,L.k)):L.idx.slice(0,L.k),1))
  g.boundingSphere=new T.Sphere()
  const m=new T.Mesh(g,material)
  m.matrixAutoUpdate=false
  return {m,pos,alto:L.alto.slice(0,n),modo:L.modo.slice(0,n),esfera:g.boundingSphere,tri:L.k/3}
 }
 function *pasos(e){
  const lotes=reserva.pop()??[new Lote,new Lote,new Lote,new Lote(true)]
  for(const l of lotes)l.n=l.k=0
  const o={obra:lotes[0],vidrio:lotes[1],detalle:lotes[2],letreros:lotes[3],hojas:[],paso:perimetro(e)>420?12:6,vanos:puertasEstacion(e).map((v,i)=>({...v,i})),grupos:gruposPuertas(e)}
  const st=estiloDe(e)
  // Copia de trabajo relativa al ancla: conserva precisión en Float32.
  const piezas=o.piezas=e.piezas.map(p=>{
   const [gx,gz,ga,desde,hasta]=e.grupos[p.grupo],n=max(1,ceil((hasta-desde)/PASO)),f=n/(hasta-desde)
   const ps=p.puntos.map(([x,z])=>[x-e.x,z-e.z])
   let area=0
   for(let i=0,j=ps.length-1;i<ps.length;j=i++)area+=ps[j][0]*ps[i][1]-ps[i][0]*ps[j][1]
   // Los grupos anchos quiebran además a lo largo del eje, por el peralte.
   let w0=0,w1=0
   for(const q of e.piezas)if(q.grupo===p.grupo)for(const [x,z] of q.puntos){const w=(x-gx)*cos(ga)+(z-gz)*sin(ga);w0=min(w0,w);w1=max(w1,w)}
   return {...p,ps,k:p.i<<2,lomo:w1-w0>8&&[cos(ga),sin(ga),(e.x-gx)*cos(ga)+(e.z-gz)*sin(ga)-(w0+w1)/2].map(v=>v/1e4),area:abs(area)/2,boca:p.entrada&&[p.entrada[0]-e.x,p.entrada[1]-e.z,...p.entrada.slice(2)],
    nudos:[sin(ga)*f,-cos(ga)*f,((e.x-gx)*sin(ga)-(e.z-gz)*cos(ga)-desde)*f],
    F:p.bordes.map(b=>{const [x,z,tx,tz,l]=orientar(p,b),F=marco(x-e.x,z-e.z,tx,tz,l,p.i<<2|(p.rampa?0:NIVEL));F.tipo=b[0];return F})}
  })
  // Vagones y plataformas se numeran en el sentido del eje principal.
  const [gx,gz,ga]=e.grupos[0],avance=p=>{let s=0;for(const [x,z] of p.puntos)s+=(x-gx)*sin(ga)-(z-gz)*cos(ga);return s/p.puntos.length}
  const lateral=p=>{let s=0;for(const [x,z] of p.puntos)s+=(x-gx)*cos(ga)+(z-gz)*sin(ga);return s/p.puntos.length}
  const vs=piezas.filter(p=>p.tipo===0).sort((a,b)=>avance(a)-avance(b)||lateral(a)-lateral(b)),pl=piezas.filter(p=>p.tipo===5).sort((a,b)=>lateral(a)-lateral(b))
  vs.forEach((p,i)=>p.numero=i+1);pl.forEach((p,i)=>p.numero=i+1)
  o.vagones=max(1,vs.length)
  if(!e.abierta){cerrada(o,e);yield}
  else for(const p of piezas){
   losa(o.obra,p,-.012,tinta(p.tipo===5?0x8f8e87:junta),p.k)
   for(const F of p.F)zocalo(o,p,F,p.tipo===0||p.tipo===1?.28:0)
   testeros(o,p)
   if(p.tipo===5)plataforma(o,e,p,st)
   else if(p.tipo===0)vagon(o,e,p,st)
   else if(p.entrada&&e.sinControl); // Portal de la 80: escaleras y control los dibuja portal80Acceso.js
   else if(p.entrada)acceso(o,e,p,st)
   else if(p.tipo===1||p.tipo===2)pasillo(o,e,p,st)
   else if(p.tipo===3&&p.area<150)pasillo(o,e,p,st)
   else edificio(o,e,p,st)
   yield p.i
  }
  const grupo=new T.Group(),detalle=new T.Group(),mallas=[]
  grupo.name='Estación '+e.nombre;grupo.position.set(e.x,0,e.z)
  const poner=(L,material,padre)=>{if(!L.k)return null;const r=malla(L,material);padre.add(r.m);mallas.push(r);return r}
  const obra=poner(o.obra,opaco,grupo),cristales=poner(o.vidrio,vidrio,grupo);yield
  const fino=poner(o.detalle,opaco,detalle);poner(o.letreros,letrero,detalle)
  if(obra){obra.m.castShadow=obra.m.receiveShadow=true}
  if(fino)fino.m.castShadow=fino.m.receiveShadow=true
  if(cristales)cristales.m.renderOrder=1
  grupo.add(detalle);reserva.push(lotes)
  const lejos=(obra?.tri??0)+(cristales?.tri??0),abiertas=new Float32Array(o.hojas.length)
  return {grupo,detalle,asentar:altura=>asentarMallas(e,mallas,altura),abrir,liberar,triangulos:mallas.reduce((s,r)=>s+r.tri,0),triangulosLejos:lejos}
  function liberar(){grupo.removeFromParent();for(const r of mallas)r.m.geometry.dispose()}
  // Corre las dos hojas de un vano. Solo sube a la GPU sus vértices.
  function abrir(i,t){
   const h=o.hojas[i];if(!h)return
   const d=(limitar(t,0,1)-abiertas[i])*.63;if(abs(d)<1e-4)return
   abiertas[i]+=d/.63
   const [d0,v0,d1,v1,d2,v2,tx,tz]=h
   for(const [r,a,b,c] of [[fino,d0,d1,d2],[cristales,v0,v1,v2]]){
    const p=r.pos.array
    for(let j=a;j<c;j++){const s=j<b?-d:d;p[3*j]+=tx*s;p[3*j+2]+=tz*s}
    r.pos.addUpdateRange(a*3,(c-a)*3);r.pos.needsUpdate=true
   }
  }
 }
 function crear(e){const g=pasos(e);for(;;){const r=g.next();if(r.done)return r.value}}
 crear.pasos=pasos
 crear.materiales={opaco,vidrio,letrero}
 crear.atlas=atlas
 return crear
}
export const ocupacionAtlasTM=()=>bajo
