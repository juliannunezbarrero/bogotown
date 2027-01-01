// Cancha de tejo por dentro, según las fotos públicas de Tejo La Embajada: muro negro de bloque con ladrillo blanco
// encima, helechos colgados, malla entre canchas, piso a rayas rojas y grises, tableros redondos y sillas rojas.
// Es un interior como el de las casas (casaInterior.js), con la luz por vértice de casaObra.js.
// Lo que cambia en cada tiro (greda, tejo, mechas y humo) se dibuja aparte, en escena(); la gente, en tejoGente.js.
// Ejes locales: u hacia el oriente, v hacia el sur, y desde el piso. Se lanza hacia el norte.
import {ACABADO as A} from './casaObra.js'
import {BLANCO,CAJA,FRENTE,ATRAS,TABLERO,BOCIN,TEJO,MECHAS,greda,tope} from './tejoPartido.js'
const {PI,cos,sin,hypot,min,max,abs,sqrt,exp,random}=Math
const ANCHO=10.6,FONDO=24.6,ALTO=5.2,EJE=4.4,VECINA=1.5
// Dónde queda la línea de lanzamiento (z=0 de tejoPartido.js).
export const LINEA=20.6
export const local=(x,y,z,o)=>o.set(EJE+x,y,LINEA-z)
const C={bloque:0x25282b,blanco:0xc9c5bb,cemento:0x77746e,raya:0x7c3a34,rayaGris:0x6b6a68,concreto:0x9a9389,madera:0x6b4a30,tablero:0x5a2026,canto:0x35363a,
 zinc:0x7d8588,viga:0x1d1f21,rojo:0xa8242a,cromo:0xb9bdc0,amarillo:0xe8b21f,negro:0x17181a,vidrio:0x4a2a12,greda:0x82604a,bombillo:0xffe2b0,neon:0xff5a50}
// Mesas redondas [u,v] y los puestos de cada una: hacia dónde queda la silla.
export const MESAS=[{u:7.7,v:6.6,sillas:[[1,0],[-1,0],[0,1]]},{u:9.1,v:10.2,sillas:[[1,0],[-1,0],[0,-1]]},{u:7.6,v:13.6,sillas:[[1,0],[0,-1],[0,1]]}]
export const SILLA=.66,ASIENTO=.45
const BARRA={u0:8.95,u1:9.5,v0:16.4,v1:20.2}
const LAMPARAS=[
 {p:[EJE,3.5,LINEA-BLANCO+1.2],c:[1,.84,.64],i:6.4},
 {p:[EJE,3.7,LINEA-9],c:[1,.82,.6],i:4.6},
 {p:[EJE,3.5,LINEA+.3],c:[1,.84,.62],i:4.6},
 {p:[VECINA,3.5,5.4],c:[1,.82,.6],i:3.4},
 {p:[7.8,2.7,7.2],c:[1,.72,.5],i:2.9},
 {p:[8.2,2.7,13.2],c:[1,.72,.5],i:2.9},
 {p:[9.3,2.5,18.3],c:[1,.62,.4],i:2.4},
 {p:[10.1,2.3,10],c:[1,.16,.13],i:1.7}
]
const norte=LINEA-BLANCO,sur=LINEA+1.45
const OCLUSORES=[[EJE-.5,0,norte-.56,EJE+.5,TABLERO,norte-.5],[EJE-.5,0,sur+.5,EJE+.5,TABLERO,sur+.56],[BARRA.u0,0,BARRA.v0,BARRA.u1,1.05,BARRA.v1],
 ...MESAS.map(m=>[m.u-.38,.71,m.v-.38,m.u+.38,.75,m.v+.38])]

export const cancha={
 nombre:'Tejo La Embajada',piso:'San Felipe',
 ancho:ANCHO,fondo:FONDO,alto:ALTO,ventana:{u:ANCHO+.1,v0:4.4,v1:15.6,y0:3.9,y1:4.9,lado:1},
 // Sobre el predio de la carrera 24 con calle 76, por encima de los techos: solo se ve estando adentro.
 sitio:{x:-638,z:1628,sobre:34},
 lamparas:LAMPARAS,ambiente:[.15,.13,.115],oclusores:OCLUSORES,
 solidos:[...[EJE,VECINA].flatMap(e=>[[e-.6,norte-.6,e+.6,norte+.55,TABLERO],[e-.6,sur-.55,e+.6,sur+.6,TABLERO]]),
  [2.9,1.5,3,17,2.7],[5.8,1.5,5.9,9,2.7],[BARRA.u0,BARRA.v0,ANCHO,BARRA.v1,1.05],
  ...MESAS.flatMap(m=>[[m.u-.4,m.v-.4,m.u+.4,m.v+.4,.75],...m.sillas.map(([a,b])=>[m.u+a*SILLA-.22,m.v+b*SILLA-.22,m.u+a*SILLA+.22,m.v+b*SILLA+.22,1.3])])],
 entrada:{u:5.6,v:21.4,a:-.1},
 usos:[{id:'lanzar',u:EJE,v:LINEA,r:1.6,etiqueta:'Lanzar tejo'},{id:'puerta',u:9.9,v:22.4,r:1.3,etiqueta:'Salir a la calle'}],
 dibujar,construir
}

function dibujar(g){
 const R=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)}
 const letra=(t,x,y,tam,c,f='800')=>{g.font=f+' '+tam+'px "Arial Narrow",Arial';g.textAlign='center';g.fillStyle=c;g.fillText(t,x,y)}
 // 1. Letrero pintado sobre el muro negro (0,0,1024,230)
 R(0,0,1024,230,'#1c1f22');g.strokeStyle='#e8a51f';g.lineWidth=5
 for(const s of [-1,1]){g.beginPath();g.moveTo(512+s*470,150);g.lineTo(512+s*470,40);g.lineTo(512,14);g.stroke()}
 letra('LA EMBAJADA',512,128,112,'#eda91f','900');letra('CANCHAS  DE  TEJO',512,192,46,'#eda91f')
 // 2. Pizarra de tiza (0,240,620,400)
 R(0,240,620,400,'#3a2c22');R(14,254,592,372,'#1f2624')
 g.globalAlpha=.9;letra('LO QUE VALE',310,312,46,'#f3efe2');letra('MANO  ·  1',310,384,42,'#f3efe2');letra('MECHA  ·  3',310,444,42,'#f5cf66');letra('EMBOCINADA  ·  6',310,504,42,'#8fd0b4');letra('MOÑONA  ·  9',310,572,50,'#f08a76');g.globalAlpha=1
 for(let i=0;i<260;i++){g.fillStyle='rgba(240,240,230,.05)';g.fillRect(14+(i*97)%592,254+(i*53)%372,40,2)}
 // 3. Aviso (640,240,384,200)
 R(640,240,384,200,'#f2c530');R(650,250,364,180,'#1b1c1d');R(658,258,348,164,'#f2c530')
 letra('OJO',832,318,58,'#1b1c1d','900');letra('NO CRUCE LA CANCHA',832,362,31,'#1b1c1d');letra('CUANDO LANZAN',832,398,31,'#1b1c1d')
 // 4. Sol de las mesas (640,460,300,300)
 R(640,460,300,300,'#17181a');g.save();g.translate(790,610)
 g.fillStyle='#e8b21f';for(let i=0;i<16;i++){g.rotate(PI/8);g.beginPath();g.moveTo(-19,-62);g.lineTo(0,i%2?-112:-140);g.lineTo(19,-62);g.fill()}
 g.beginPath();g.arc(0,0,58,0,2*PI);g.fill();g.fillStyle='#17181a';g.beginPath();g.arc(0,0,26,0,2*PI);g.fill();g.restore()
 // 5. Puerta metálica (0,660,300,360)
 R(0,660,300,360,'#7d1f22');for(let i=0;i<10;i++)R(0,660+i*36,300,4,'#611619');R(250,830,22,40,'#c7cbc9')
 // 6. Estante de botellas del bar (320,660,300,180)
 R(320,660,300,180,'#141516');for(let f=0;f<2;f++){R(320,742+f*90,300,7,'#4b3424')
  for(let i=0;i<15;i++){const x=332+i*19,c=['#4a2411','#173d22','#7a1f1c','#8b6a2a','#2a3550'][(i*7+f*3)%5];R(x,700+f*90,12,42,c);R(x+4,684+f*90,4,18,c);R(x,714+f*90,12,14,i%2?'#c9b98f':'#b5322b')}}
}

function* construir(o,R){
 const X=ANCHO,Z=FONDO,Y=ALTO,c=(...a)=>o.caja(...a),r=(...a)=>o.rect('muro',...a)
 const lad={acabado:A.ladrillo},cem={acabado:A.piedra},mad={acabado:A.madera},met={acabado:A.metal},pin={acabado:A.pintura},lam={acabado:A.laminado},luz={acabado:A.luminoso}
 o.paso=.7
 r('y',0,0,0,X,Z,1,C.cemento,cem);yield
 // Muros: bloque negro hasta 2,9 m y ladrillo blanco encima. La claraboya corre por lo alto del costado oriental.
 const BL=2.9
 for(const [eje,cota,a,s] of [['u',0,Z,1],['u',X,Z,-1],['v',0,X,1],['v',Z,X,-1]]){
  r(eje,cota,0,0,a,BL,s,C.bloque,pin)
  // Juntas del bloque, apenas más claras.
  for(let y=.4;y<BL-.1;y+=.4){const d=cota+s*.004;r(eje,d,0,y-.006,a,y+.006,s,0x33373a,pin)}
  if(eje==='u'&&cota===X){const W=cancha.ventana;r(eje,cota,0,BL,a,W.y0,s,C.blanco,lad);r(eje,cota,0,W.y1,a,Y,s,C.blanco,lad);r(eje,cota,0,W.y0,W.v0,W.y1,s,C.blanco,lad);r(eje,cota,W.v1,W.y0,a,W.y1,s,C.blanco,lad)
   o.rect('vidrio','u',X+.06,W.v0,W.y0,W.v1,W.y1,-1,0xffffff)
   for(let i=0;i<=8;i++){const v=W.v0+(W.v1-W.v0)*i/8;c(X-.02,W.y0,v-.025,X+.06,W.y1,v+.025,C.viga,met)}
  }else r(eje,cota,0,BL,a,Y,s,C.blanco,lad)
  yield
 }
 // Cubierta de zinc con cerchas negras.
 r('y',Y,0,0,X,Z,-1,C.zinc,met)
 for(let v=2;v<Z;v+=3.4){c(0,Y-.34,v-.05,X,Y-.24,v+.05,C.viga,met,'t');for(let u=.3;u<X-.4;u+=1.2){o.barra([u,Y-.26,v],[u+.6,Y,v],.018,C.viga,met,4);o.barra([u+.6,Y,v],[u+1.2,Y-.26,v],.018,C.viga,met,4)}yield}
 // Dos canchas con el piso a rayas.
 for(const e of [EJE,VECINA]){
  for(const [a,b,col] of [[-1.3,-.78,C.raya],[-.78,-.26,C.rayaGris],[-.26,.26,C.raya],[.26,.78,C.rayaGris],[.78,1.3,C.raya]])r('y',.004,e+a,norte+.6,e+b,sur-.6,1,col,cem)
  r('y',.008,e-1.3,LINEA-.46,e+1.3,LINEA-.38,1,C.amarillo,pin)
  yield
  for(const [v,s] of [[norte,-1],[sur,1]]){
   const q=(a,b,y0,y1,u0,u1,col)=>c(e+u0,y0,min(v+s*a,v+s*b),e+u1,y1,max(v+s*a,v+s*b),col,mad)
   // Tablero redondo: la misma silueta contra la que choca el tejo.
   const k=14,V=v+s*.5,W=v+s*.56,n=[0,0,-s]
   for(let i=0;i<k;i++){
    const a=-.5+i/k,b=a+1/k,ya=tope(a),yb=tope(b)
    o.cara('muro',[[e+a,0,V],[e+b,0,V],[e+b,yb,V],[e+a,ya,V]],n,C.tablero,mad)
    o.cara('muro',[[e+a,0,W],[e+b,0,W],[e+b,yb,W],[e+a,ya,W]],[0,0,s],C.canto,mad)
    o.cara('muro',[[e+a,ya,V],[e+b,yb,V],[e+b,yb,W],[e+a,ya,W]],[(a+b)/2,.5,0],C.canto,mad)
   }
   for(const u of [-.5,.5])r('u',e+u,V,0,W,tope(u),Math.sign(u),C.canto,mad)
   q(-.55,-.5,0,FRENTE+.01,-.56,.56,C.madera)
   // Costados en escalones: siguen la pendiente de la greda.
   for(const u of [-.56,.5])for(let i=0;i<5;i++)q(-.5+i*.2,-.3+i*.2,0,FRENTE+(ATRAS-FRENTE)*(i+1)/5+.015,u,u+.06,C.madera)
   yield
   // La greda del blanco la pone escena(); las demás quedan quietas.
   if(e!==EJE||s>0){const s0=v-s*.5,s1=v+s*.5;o.cara('muro',[[e-.5,FRENTE,s0],[e+.5,FRENTE,s0],[e+.5,ATRAS,s1],[e-.5,ATRAS,s1]],[0,1,-.3*s],C.greda,{acabado:A.cuero});o.cilindro(e,v,.075,greda(BLANCO)-.02,greda(BLANCO)+.02,0x9a9c9c,met,16)}
  }
 }
 // Marcos de la malla (la malla la pone escena()).
 for(const [u,v0,v1] of MALLAS){for(let i=0,n=Math.round((v1-v0)/2.6);i<=n;i++){const v=v0+(v1-v0)*i/n;c(u-.03,0,v-.03,u+.03,2.7,v+.03,C.viga,met)}for(const y of [.06,2.66])c(u-.025,y,v0,u+.025,y+.05,v1,C.viga,met);yield}
 // Bombillos con cable y pantalla; el último es el reflejo del neón.
 for(const {p:[u,y,v]} of LAMPARAS.slice(0,-1)){o.barra([u,y+.2,v],[u,Y-.02,v],.008,C.negro,pin,4);o.cilindro(u,v,.2,y+.1,y+.22,C.viga,met,14,.05);o.cilindro(u,v,.05,y,y+.1,C.bombillo,luz,10)}
 for(const y of [2,2.14,2.28]){const b=X-.06,v0=5-(y-2)*2,v1=15.4+(y-2)*2;o.barra([b,y,v0],[b,y,v1],.013,C.neon,luz,5);o.barra([b,y,v0],[b,y+1.3,v0-.9],.013,C.neon,luz,5)}
 yield
 const botella=(u,v,y)=>{o.cilindro(u,v,.031,y,y+.15,C.vidrio,lam,9);o.cilindro(u,v,.0325,y+.04,y+.11,C.rojo,pin,9);o.cilindro(u,v,.031,y+.15,y+.21,C.vidrio,lam,9,.013);o.cilindro(u,v,.014,y+.21,y+.25,C.rojo,met,7)}
 for(const m of MESAS){
  o.cilindro(m.u,m.v,.42,.72,.75,C.negro,lam,26);o.cilindro(m.u,m.v,.035,.02,.72,C.negro,met,8);o.cilindro(m.u,m.v,.25,0,.03,C.negro,met,18)
  {const [x0,y0,x1,y1]=R.recorte(640,460,300,300);o.rect('rotulo','y',.752,m.u-.28,m.v-.28,m.u+.28,m.v+.28,1,0xffffff,{uv:[x0,y0,x1,y0,x1,y1,x0,y1]})}
  for(const [a,b] of [[.1,-.12],[-.16,.1],[.2,.16]])botella(m.u+a,m.v+b,.753)
  o.cilindro(m.u-.05,m.v-.2,.03,.753,.86,0xc9a04a,lam,10)
  // Silla de tablillas rojas y patas cromadas. (a,b) apunta de la mesa a la silla.
  for(const [a,b] of m.sillas){
   const su=m.u+a*SILLA,sv=m.v+b*SILLA,P=(f,l,y)=>[su+a*f-b*l,y,sv+b*f+a*l]
   const t=(f0,f1,y0,y1)=>{const A0=P(f0,-.2,y0),B0=P(f1,.2,y1);c(min(A0[0],B0[0]),y0,min(A0[2],B0[2]),max(A0[0],B0[0]),y1,max(A0[2],B0[2]),C.rojo,lam,'')}
   for(let i=0;i<4;i++)t(-.2+i*.1,-.11+i*.1,.425,.45)
   for(let i=0;i<4;i++)t(.215,.235,.58+i*.075,.64+i*.075)
   for(const l of [-.19,.19]){o.barra(P(-.2,l,0),P(-.17,l,.43),.012,C.cromo,met,5);o.barra(P(.24,l,0),P(.19,l,.43),.012,C.cromo,met,5);o.barra(P(.19,l,.43),P(.245,l,.88),.012,C.cromo,met,5)}
  }
  yield
 }
 // Barra con estante y botellas.
 {const B=BARRA;c(B.u0,0,B.v0,B.u1,1,B.v1,C.negro,mad);c(B.u0-.06,1,B.v0-.06,B.u1+.04,1.05,B.v1+.06,C.madera,mad)
  for(let i=0;i<6;i++)botella(B.u0+.14+.05*(i%2),B.v0+.3+i*.11,1.05)
  for(const v of [B.v0+1.9,B.v0+2.1,B.v0+2.3]){o.cilindro(B.u1-.15,v,.018,1.05,1.36,C.cromo,met,8);c(B.u1-.25,1.3,v-.012,B.u1-.13,1.33,v+.012,C.cromo,met)}
  o.lamina('u',X-.02,B.v0+.2,1.25,B.v1-.2,2.5,-1,R.recorte(320,660,300,180));yield}
 // Banderines de lado a lado, sobre las mesas.
 for(const v of [4.6,8.6,12.4]){const k=15,y=s=>3.5-.5*(1-(2*s-1)**2);for(let i=0;i<k;i++){const a=6.1+i*.29,s=(i+.5)/k,h=y(s);for(const n of [1,-1])o.cuadro('muro',[[a,y(i/k),v],[a+.24,y((i+.85)/k),v],[a+.12,h-.26,v]],[0,0,n],[C.rojo,C.amarillo,0x2d4f9a][i%3],{acabado:A.tela});o.barra([a,y(i/k),v],[a+.29,y((i+1)/k),v],.004,C.negro,pin,3)}yield}
 // Jardinera de los helechos y letreros.
 c(0,BL-.02,0,X,BL+.06,.26,C.viga,met,'');c(0,BL-.02,0,.26,BL+.06,17,C.viga,met,'')
 o.lamina('v',.03,EJE-2,1.6,EJE+2,2.5,1,R.recorte(0,0,1024,230))
 o.lamina('u',.02,8.2,.95,10.6,2.5,1,R.recorte(0,240,620,400))
 o.lamina('u',X-.02,3,1.5,4.3,2.2,-1,R.recorte(640,240,384,200))
 o.lamina('u',X-.02,21.8,.01,23,2.15,-1,R.recorte(0,660,300,360))
 yield
}
// Mallas entre canchas: u, desde v, hasta v.
const MALLAS=[[2.95,1.5,17],[5.85,1.5,9]]
// Malla de alambre y helechos: dos láminas con transparencia, una llamada cada una.
function adornos(T){
 const lienzo=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;return t}
 const unir=cuadros=>{const p=[],uv=[],i=[];for(const [q,w,h] of cuadros){const b=p.length/3;for(const e of q)p.push(...e);uv.push(0,0,w,0,w,h,0,h);i.push(b,b+1,b+2,b,b+2,b+3)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(i);g.computeBoundingSphere();return g}
 const alambre=lienzo(64,64,g=>{g.strokeStyle='#33373a';g.lineWidth=5;for(const k of [-64,0,64])for(const s of [1,-1]){g.beginPath();g.moveTo(s>0?k:k+64,0);g.lineTo(s>0?k+64:k,64);g.stroke()}})
 const malla=new T.Mesh(unir(MALLAS.map(([u,a,b])=>[[[u,.08,a],[u,.08,b],[u,2.68,b],[u,2.68,a]],(b-a)/.085,2.6/.085])),new T.MeshBasicMaterial({map:alambre,transparent:true,depthWrite:false,side:T.DoubleSide}))
 malla.name='Malla';malla.renderOrder=4
 const hoja=lienzo(512,256,g=>{
  let s=7;const az=()=>(s=(s*16807)%2147483647)/2147483647
  for(let k=0;k<46;k++){
   const x=az()*512,l=90+az()*150,dx=(az()-.5)*190,t=az()
   for(const ox of [-512,0,512]){g.strokeStyle=g.fillStyle=`rgb(${34+t*34|0},${52+t*42|0},${26+t*20|0})`;g.lineWidth=2
    for(let i=0;i<26;i++){const f=i/26,X=x+ox+dx*f*(1.6-.6*f),Y=6+l*f*f*.8+l*.2*f,w=(1-f)*20+4;for(const e of [-1,1]){g.beginPath();g.ellipse(X+e*w*.5,Y+3,w*.55,2.6,e*.5,0,2*PI);g.fill()}}}
  }})
 const f=[];for(const [d,y,caida] of [[.14,3.3,.8],[.3,3.2,.62]]){f.push([[[0,y-caida,d+.16],[ANCHO,y-caida,d+.16],[ANCHO,y,d],[0,y,d]],ANCHO/1.7,1],[[[d+.16,y-caida,17],[d+.16,y-caida,0],[d,y,0],[d,y,17]],17/1.7,1])}
 const helechos=new T.Mesh(unir(f),new T.MeshBasicMaterial({map:hoja,alphaTest:.45,side:T.DoubleSide}));helechos.name='Helechos'
 return [malla,helechos]
}

// --- Lo que se mueve ---------------------------------------------------------------
const LADO=84,HUMO=16,FUEGO=12,CHISPAS=54,DURA=5.5
export function escena(T,grupo){
 const luz={value:new T.Vector3()},destello={value:0},pos=new T.Vector3(),c=new T.Color()
 // Un solo programa para greda, metal y papel: el bombillo de encima, el ambiente y el fogonazo.
 function material(rug,metal,humedo=0){
  const m=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide})
  const propio={value:new T.Vector3(rug,metal,humedo)}
  m.customProgramCacheKey=()=>'tejo-1'
  m.onBeforeCompile=s=>{
   Object.assign(s.uniforms,{bombillo:luz,destello,acabado:propio})
   s.vertexShader='varying vec3 vM;varying vec3 vO;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vM=(modelMatrix*vec4(position,1.)).xyz;vO=normalize(mat3(modelMatrix)*normal);')
   s.fragmentShader=`varying vec3 vM;varying vec3 vO;uniform vec3 bombillo,acabado;uniform float destello;
    float aza(vec2 p){p=fract(p*vec2(.1031,.1130));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
    float rui(vec2 p){vec2 i=floor(p),f=fract(p);f*=f*(3.-2.*f);return mix(mix(aza(i),aza(i+vec2(1.,0.)),f.x),mix(aza(i+vec2(0.,1.)),aza(i+1.),f.x),f.y);}
    `+s.fragmentShader.replace('#include <opaque_fragment>',`
    {vec3 n=normalize(vO),v=normalize(cameraPosition-vM),l=bombillo-vM;if(dot(n,v)<0.)n=-n;
     float d2=dot(l,l);l/=sqrt(d2);
     vec2 q=(vM.xz-bombillo.xz);
     if(acabado.z>0.){float g=rui(q*55.)+.5*rui(q*160.);n=normalize(n+acabado.z*vec3(g-.75,0.,rui(q*70.+9.)-.5));diffuseColor.rgb*=.78+.3*g;}
     float e=5.2*max(0.,dot(n,l))/(d2+.25);
     vec3 h=normalize(l+v);float s=pow(max(0.,dot(n,h)),mix(90.,8.,acabado.x))*(1.-acabado.x*.75);
     vec3 tono=vec3(1.,.82,.58),base=diffuseColor.rgb;
     outgoingLight=base*(1.-.55*acabado.y)*(vec3(.17,.145,.115)+e*tono)+mix(vec3(.10),base,acabado.y)*(s*e*3.2+acabado.y*(.10+.16*max(0.,n.y)))*tono+base*destello*vec3(3.,1.7,.8);}
    #include <opaque_fragment>`)
  }
  return m
 }
 const barro=material(.72,0,.34),hierro=material(.3,1),papel=material(.95,0)
 const pintar=(g,f)=>{const n=g.attributes.position.count,a=new Float32Array(n*3);for(let i=0;i<n;i++){c.setHex(f(i));a.set([c.r,c.g,c.b],i*3)}g.setAttribute('color',new T.BufferAttribute(a,3));return g}

 // Greda: una malla de alturas que se hunde con cada golpe.
 const n=LADO+1,alturas=new Float32Array(n*n),G=new T.PlaneGeometry(1,1,LADO,LADO)
 const P=G.attributes.position,NN=G.attributes.normal,paso=1/LADO
 pintar(G,()=>C.greda);P.setUsage(T.DynamicDrawUsage);NN.setUsage(T.DynamicDrawUsage)
 const X=i=>-CAJA+i*paso,Zc=j=>BLANCO-CAJA+j*paso
 function lisa(){
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){
   const x=X(i),z=Zc(j),d=hypot(x,(z-BLANCO)*1.044)
   // Amasada a mano: ondas suaves, y el hueco del bocín.
   alturas[j*n+i]=greda(z)+.004*sin(x*21+z*9)+.003*sin(z*37-x*13)+.002*(random()-.5)-(d<.064?.12:0)
  }
  subir(0,n-1,0,n-1)
 }
 function subir(i0,i1,j0,j1){
  i0=max(0,i0);j0=max(0,j0);i1=min(n-1,i1);j1=min(n-1,j1)
  for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const k=j*n+i;P.setXYZ(k,EJE+X(i),alturas[k],LINEA-Zc(j))}
  for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){
   const k=j*n+i,a=alturas[j*n+min(n-1,i+1)]-alturas[j*n+max(0,i-1)],b=alturas[min(n-1,j+1)*n+i]-alturas[max(0,j-1)*n+i],l=hypot(a,b,2*paso)
   NN.setXYZ(k,-a/l,2*paso/l,b/l)
  }
  P.needsUpdate=NN.needsUpdate=true
 }
 // Huella de un tejo que entró en (x0,z0) y resbaló hasta (x1,z1).
 function hundir(x0,z0,x1,z1,hondo=.024){
  const r=.05,borde=.085,dx=x1-x0,dz=z1-z0,l2=dx*dx+dz*dz||1e-9
  const i0=Math.floor((min(x0,x1)-borde+CAJA)/paso),i1=Math.ceil((max(x0,x1)+borde+CAJA)/paso),j0=Math.floor((min(z0,z1)-borde-BLANCO+CAJA)/paso),j1=Math.ceil((max(z0,z1)+borde-BLANCO+CAJA)/paso)
  for(let j=max(0,j0);j<=min(n-1,j1);j++)for(let i=max(0,i0);i<=min(n-1,i1);i++){
   const x=X(i),z=Zc(j),t=max(0,min(1,((x-x0)*dx+(z-z0)*dz)/l2)),d=hypot(x-x0-dx*t,z-z0-dz*t)
   if(d>borde||hypot(x,(z-BLANCO)*1.044)<.085)continue
   // Se hunde en el centro y levanta un labio alrededor, más alto hacia adelante.
   alturas[j*n+i]+=d<r?-hondo*(1-.35*(d/r)**4)*(.45+.55*t):.013*(1-abs(d-.064)/.021)*(d>.043?1:0)*(.5+.8*t)
  }
  subir(i0-1,i1+1,j0-1,j1+1)
 }
 G.computeBoundingSphere();lisa();G.boundingSphere.set(local(0,.2,BLANCO,new T.Vector3()),.9)
 const masa=new T.Mesh(G,barro);masa.name='Greda'

 // Bocín: aro de hierro hundido en la greda, inclinado como ella.
 const torno=(puntos,k=32)=>new T.LatheGeometry(puntos.map(p=>new T.Vector2(...p)),k)
 const {dentro:a,fuera:b}=BOCIN,aro=new T.Mesh(pintar(torno([[a,-.1],[a,.008],[a+.004,.012],[b-.004,.012],[b,.008],[b,-.04]],40),i=>0xa3a6a6),hierro)
 const fondo=new T.Mesh(pintar(new T.CircleGeometry(a,24).rotateX(-PI/2).translate(0,-.085,0),()=>0x3a2116),barro)
 const blanco=new T.Group();blanco.add(aro,fondo)
 blanco.position.set(EJE,greda(BLANCO),norte);blanco.rotation.x=Math.atan(ATRAS-FRENTE)
 // Mechas: triángulos de papel de 6 cm, sobre el aro.
 const forma=new T.Shape();for(let i=0;i<3;i++)forma[i?'lineTo':'moveTo'](.0346*cos(i*2*PI/3+PI/2),.0346*sin(i*2*PI/3+PI/2));forma.closePath()
 const gM=pintar(new T.ExtrudeGeometry(forma,{depth:.006,bevelEnabled:true,bevelSize:.002,bevelThickness:.002,bevelSegments:1}).rotateX(-PI/2),()=>0xd9487a)
 const mechas=MECHAS.map(q=>{const m=new T.Mesh(gM,papel);m.position.set(q.x,.016,-q.b);m.rotation.y=q.giro;blanco.add(m);return m})
 // Tejo de hierro: cono truncado con los bordes gastados.
 const {base,arriba,alto}=TEJO,h=alto/2
 const gT=pintar(torno([[0,-h],[base-.004,-h],[base,-h+.004],[base-.001,-h+.009],[arriba+.002,h-.004],[arriba-.002,h],[0,h]],36),()=>0x8d9193)
 const tejo=new T.Mesh(gT,hierro);tejo.visible=false;tejo.name='Tejo'
 const clavados=Array.from({length:3},()=>{const m=new T.Mesh(gT,hierro);m.visible=false;return m})

 // Mecha que revienta: fogonazo, chispas, papelitos y humo, en una sola llamada. Todo sale del tiempo.
 const N=HUMO+FUEGO+CHISPAS,rumbo=new Float32Array(N*3),azares=new Float32Array(N*4)
 for(let i=0;i<N;i++){
  const tipo=i<HUMO?0:i<HUMO+FUEGO?1:2,w=random()*2*PI,y=tipo===2?.25+random()*.75:random()*.9,s=sqrt(max(0,1-y*y))
  rumbo.set([cos(w)*s,y,sin(w)*s],i*3);azares.set([tipo,random(),random(),random()],i*4)
 }
 const gF=new T.InstancedBufferGeometry(),cuadro=new T.PlaneGeometry(1,1)
 gF.setIndex(cuadro.index);gF.setAttribute('position',cuadro.attributes.position)
 gF.setAttribute('rumbo',new T.InstancedBufferAttribute(rumbo,3));gF.setAttribute('azar',new T.InstancedBufferAttribute(azares,4));gF.instanceCount=N
 const u={t:{value:-1},centro:{value:new T.Vector3()},tipo:{value:1}}
 const mF=new T.ShaderMaterial({uniforms:u,transparent:true,depthWrite:false,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,
  vertexShader:`attribute vec3 rumbo;attribute vec4 azar;uniform float t,tipo;uniform vec3 centro;varying vec2 p;varying vec4 q;
   void main(){
    float k=azar.x,vida=k<.5?2.6+azar.z*2.6:k<1.5?.09+azar.z*.15:.35+azar.z*.75,a=t/vida;
    p=position.xy*2.;q=vec4(k,a,azar.yw);
    if(a<0.||a>1.||(tipo<.5&&(k<1.5||azar.y>.45))){gl_Position=vec4(2.,2.,2.,1.);return;}
    vec3 c=centro;float l;
    if(k<.5){c+=rumbo*vec3(.34,.5,.34)*(1.-exp(-3.2*t))+vec3(.05*sin(t*1.3+azar.w*6.),.30*t*(1.-.09*t),.07*t);l=.10+.62*sqrt(a)*(.6+.6*azar.w);}
    else if(k<1.5){c+=rumbo*.20*(1.-exp(-22.*t));l=(.16+.34*azar.w)*(.5+.5*a);}
    else{float v=tipo<.5?1.1+1.6*azar.w:2.2+4.2*azar.w;c+=rumbo*v*(1.-exp(-2.4*t))/2.4-vec3(0.,(azar.y<.45?4.2:1.5)*t*t,0.);l=(azar.y<.45?.016:.008)+.012*azar.z;}
    float w=azar.y*6.28+(k>1.5?t*(9.+14.*azar.w):t*.4),s=sin(w),o=cos(w);
    vec4 v=viewMatrix*vec4(c,1.);v.xy+=mat2(o,s,-s,o)*position.xy*l;gl_Position=projectionMatrix*v;}`,
  fragmentShader:`uniform float tipo;varying vec2 p;varying vec4 q;
   float h(vec2 v){return fract(sin(dot(v,vec2(127.1,311.7)))*43758.55);}
   float r(vec2 v){vec2 i=floor(v),f=fract(v);f*=f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+1.),f.x),f.y);}
   void main(){
    float a=q.y,d=length(p);
    if(q.x>1.5){
     float f=(1.-smoothstep(.7,1.,a))*step(max(abs(p.x),abs(p.y)),1.);
     vec3 c=tipo<.5?vec3(.16,.075,.04):q.z<.45?mix(vec3(.75,.16,.32),vec3(.85,.78,.66),step(.5,q.w)):vec3(7.,2.6,.5)*(1.-a);
     gl_FragColor=vec4(c*f,f);return;}
    vec2 s=p*1.9+q.zw*31.;float n=r(s-vec2(0.,a*1.4))*.6+r(s*2.4)*.28+r(s*5.)*.12,m=smoothstep(1.,.2,d+(n-.5)*1.1);
    if(q.x<.5){float f=m*smoothstep(0.,.05,a)*pow(1.-a,1.6)*.5;gl_FragColor=vec4(mix(vec3(.16,.14,.12),vec3(.44,.40,.35),n)*f,f);}
    else{float f=m*(1.-a);vec3 c=mix(vec3(3.,.7,.1),vec3(11.,7.5,3.6),smoothstep(.3,.9,m*(1.2-a)));gl_FragColor=vec4(c*f,f*.4);}
   }`})
 const nube=new T.Mesh(gF,mF);nube.name='Mecha';nube.frustumCulled=false;nube.renderOrder=31;nube.visible=false
 // Blanco que se cierra y punto al que se apunta.
 const marca=new T.Mesh(new T.RingGeometry(.9,1,56).rotateX(-PI/2),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.9,depthTest:false,depthWrite:false,toneMapped:false}))
 const punto=new T.Mesh(new T.CircleGeometry(.018,20).rotateX(-PI/2),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.95,depthTest:false,depthWrite:false,toneMapped:false}))
 marca.renderOrder=40;punto.renderOrder=41;marca.rotation.x=punto.rotation.x=blanco.rotation.x
 const todo=new T.Group();todo.name='Tejo en juego';todo.add(masa,blanco,tejo,...clavados,nube,marca,punto);grupo.add(todo,...adornos(T))
 let vez=0
 return {
  tejo,marca,punto,grupo:todo,lisa,hundir,
  // Después de colocar el grupo en el mundo.
  situar(){todo.updateWorldMatrix(true,true);luz.value.set(...LAMPARAS[0].p);todo.localToWorld(luz.value)},
  reponer(){for(const m of mechas)m.visible=true},
  quitar(i){mechas[i].visible=false},
  clavar(m){const q=clavados[vez++%clavados.length];q.position.copy(m.position);q.quaternion.copy(m.quaternion);q.visible=true},
  despejar(){for(const q of clavados)q.visible=false;vez=0},
  // tipo 1: mecha; 0: salpicadura de greda.
  reventar(x,y,z,tipo){todo.localToWorld(local(x,y+.02,z,pos));u.centro.value.copy(pos);u.tipo.value=tipo;u.t.value=0;nube.visible=true;if(tipo)destello.value=1},
  get destello(){return destello.value},
  actualizar(dt){
   destello.value*=exp(-dt*13);if(destello.value<.002)destello.value=0
   if(nube.visible){u.t.value+=dt;if(u.t.value>DURA)nube.visible=false}
  }
 }
}
