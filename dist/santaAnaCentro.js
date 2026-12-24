// Centro Comercial Santa Ana, Avenida Carrera 9 con Calle 110.
// Predio catastral 219231264. El edificio se emite una vez en 3_-8 junto con
// los frentes de la Calle 110 y la Avenida 9. La terraza oriental, la torre de
// acceso y el borde frente al barrio Santa Ana se dibujan en 4_-8.
// Referencias: fotos de calle de febrero de 2025 por los cuatro costados,
// vista satelital y la huella OSM 39743294 (cuatro niveles).
import {altura} from './relieve.js'
const celdaEdificio='3_-8',celdaOriente='4_-8'
export const celdasSantaAna=[celdaEdificio,celdaOriente]
export const predioSantaAna=219231264
export const sustituye=(id,sector)=>id===predioSantaAna&&sector===celdaEdificio

// Cota del primer piso comercial, igual a la rasante del costado oriental.
const PISO=10.1
const Y_SUR=PISO+14.2,Y_NORTE=PISO+12.4,Y_ALTO=PISO+15.4,Y_PUNTA=PISO+17.2
const Y_TORRE=PISO+20,Y_JUMBO=PISO+15.2

// Huella catastral en el orden del archivo, con área positiva. La normal a la
// derecha de cada lado apunta hacia la calle.
export const ANILLO=[[888.3,-2220.7],[907.5,-2252.3],[921.3,-2250.4],[902.8,-2123.7],[901.6,-2123.9],
 [893.3,-2066],[815.2,-2077.6],[855.1,-2138.8],[866.4,-2163.1],[879.6,-2200.1]]
const V=i=>ANILLO[i%ANILLO.length]

const beige='#c6bba3',beigeClaro='#d5cbb5',junta='#9c927d',crema='#ddd5c4',cremaJunta='#b8ae9c'
const cafe='#5a4434',bronce='#6e4b37',grafito='#4b4f4f',rejilla='#5c6162',acero='#9ea2a0'
const blanco='#efeee8',verdeDamero='#2e4a3f',rosa='#b48a84',rojo='#b52a31',rojoOscuro='#7e2127'
const vidrioCalle='#7e9aa6',vidrioOscuro='#3c4a50',vidrioAzul='#5b7f9c',cubierta='#e1e0da'
const losa='#a8a49b',losaClara='#b9b3a8',ladrilloAnden='#a8604a',
 // Tinte claro sobre la textura red_brick_pavers (ya roja): evita el doble tinte
 // saturado en la escalera de la esquina y el andén de la torre.
 ladrilloPavers='#d6b7ae',hierba='#61753f',hoja='#6f8a4a'
const anuncios=['#3f6b59','#d9c7a5','#34343f','#8c6a4c','#6d8794','#c8b8a2','#2d4b46','#a8a39a']

const area=q=>q.reduce((s,p,i)=>s+p[0]*q[(i+1)%q.length][1]-p[1]*q[(i+1)%q.length][0],0)
const orienta=q=>area(q)>0?q:[...q].reverse()
function eje(a,b){
 const l=Math.hypot(b[0]-a[0],b[1]-a[1])
 return {a,l,dx:(b[0]-a[0])/l,dz:(b[1]-a[1])/l}
}
const punto=(e,u,v=0)=>[e.a[0]+e.dx*u+e.dz*v,e.a[1]+e.dz*u-e.dx*v]
// Inversa de punto: coordenadas de fachada (u, v) de un punto de planta.
const coord=(e,[x,z])=>{const dx=x-e.a[0],dz=z-e.a[1];return [dx*e.dx+dz*e.dz,dx*e.dz-dz*e.dx]}
const rect=(e,u,l,v,d)=>[punto(e,u,v),punto(e,u+l,v),punto(e,u+l,v+d),punto(e,u,v+d)]
const lado=i=>eje(V(i),V(i+1))

// Volúmenes compuestos. La punta norte y la torre oriental salen de la huella
// OSM; el cuerpo alto conserva 1,8 m de retranqueo respecto a las fachadas.
const SUR=[V(4),V(5),V(6),V(7)]
const PA=[897.64,-2236.07],PB=[918.70,-2232.59]
const PUNTA=[PA,V(1),V(2),PB]
const NORTE=[V(7),V(8),V(9),V(0),PA,PB,V(3),V(4)]
const ALTO=[[903.05,-2137.85],[894.92,-2139.03],[897.24,-2154.88],[905.36,-2153.7],[916.13,-2227.47],
 [894.75,-2227.84],[889.91,-2219.88],[881.28,-2199.45],[868.07,-2162.42],[857.59,-2139.89],[901.3,-2125.89]]
const E2=lado(2),E4=lado(4),E5=lado(5)
const TORRE={u0:98,u1:114,fondo:-10,frente:1.5}
const JA=punto(E4,43.5),JC=punto(E5,15)
const JUMBO=[JA,V(5),JC,[JA[0]+JC[0]-V(5)[0],JA[1]+JC[1]-V(5)[1]]]

function taller(b,altura,T,n){
 const pos=([x,z],y)=>[x,y-altura(x,z),z]
 const ras=(q,y=0)=>altura(q[0],q[1])+y
 function cara(e,q,v,color,m='solid',escala=.23){
  const orden=area(q)>0?[...q].reverse():q
  b.face(m,orden.map(([u,y])=>pos(punto(e,u,v),y)),color,orden.flatMap(([u,y])=>[u*escala,y*escala]))
 }
 function franja(e,u,l,y,h,v,c,m){
  if(l<.005||h<.005)return
  cara(e,[[u,y],[u+l,y],[u+l,y+h],[u,y+h]],v,c,m)
 }
 // Cuadrilátero libre en coordenadas de fachada (u, y, v).
 function cuadro(e,p,c,m='solid'){
  b.face(m,p.map(([u,y,v])=>pos(punto(e,u,v),y)),c,p.flatMap(([u,y])=>[u*.25,y*.25]))
 }
 function plano(q,y,c,m='solid',escala=.33){
  const cota=typeof y==='function'?y:()=>y
  for(const ids of T.ShapeUtils.triangulateShape(q.map(p=>new T.Vector2(...p)),[])){
   const t=ids.map(i=>q[i])
   if(Math.abs(area(t))<1e-6)continue
   if(area(t)>0)t.reverse()
   b.face(m,t.map(p=>pos(p,cota(p))),c,t.flatMap(([x,z])=>[x*escala,z*escala]))
  }
 }
 function planoHueco(q,huecos,y,c,m='solid'){
  const todos=[...q,...huecos.flat()]
  const vec=r=>r.map(p=>new T.Vector2(...p))
  for(const ids of T.ShapeUtils.triangulateShape(vec(q),huecos.map(vec))){
   const t=ids.map(i=>todos[i])
   if(Math.abs(area(t))<1e-6)continue
   if(area(t)>0)t.reverse()
   b.face(m,t.map(p=>pos(p,y)),c,t.flatMap(([x,z])=>[x*.33,z*.33]))
  }
 }
 // Bloque de caras verticales con base y en cota absoluta.
 function bloque(e,u,v,y,l,h,d,c,m='solid'){
  if(l<=0||h<=0||d<=0)return
  const [x,z]=punto(e,u,v)
  b.box(m,c,x,y+h/2-altura(x,z),z,l,h,d,Math.atan2(e.dz,e.dx))
 }
 function tubo(p,q,y0,y1,r,c,N=6,r2=r){
  const A=pos(p,y0),B=pos(q,y1)
  if(Math.hypot(A[0]-B[0],A[1]-B[1],A[2]-B[2])<.002)return
  b.rod('solid',c,A,B,r,r2,N)
 }
 // Prisma sobre la huella q, de y0 a y1, con muros desde la rasante si suelo.
 function prisma(q,y0,y1,c,techo=c,suelo=false){
  const r=orienta(q)
  for(let i=0;i<r.length;i++){
   const e=eje(r[i],r[(i+1)%r.length])
   const a=suelo?ras(r[i],-.5):y0,z=suelo?ras(r[(i+1)%r.length],-.5):y0
   cara(e,[[0,a],[e.l,z],[e.l,y1],[0,y1]],0,c)
  }
  plano(r,y1,techo)
 }
 // Muro desde la rasante hasta y en un tramo de fachada.
 function muro(e,u0,u1,y,c,v=0,m='solid'){
  cara(e,[[u0,ras(punto(e,u0,v),-.6)],[u1,ras(punto(e,u1,v),-.6)],[u1,y],[u0,y]],v,c,m)
 }
 function voladizo(e,u0,u1,y0,y1,v,c){
  franja(e,u0,u1-u0,y0,y1-y0,v,c)
  plano(rect(e,u0,u1-u0,0,v),y1,c)
  const s=rect(e,u0,u1-u0,0,v).reverse()
  b.face('solid',s.map(p=>pos(p,y0)),c,Array(8).fill(0))
 }
 return {b,n,pos,ras,cara,franja,cuadro,plano,planoHueco,bloque,tubo,prisma,muro,voladizo,altura}
}

// Rótulos. El atlas SVG se carga con la primera malla de detalle. La abscisa
// de fachada crece hacia la izquierda mirando desde la calle: la primera
// esquina es la inferior izquierda vista desde fuera.
const ZONAS={
 banda:[0,.75,1,1],placa:[0,.25,.5,.75],jumbo:[.5,.25,1,.75],entrada:[0,.125,.5,.25],
 tarifa:[0,0,.5,.125],parqueo:[.5,0,1,.25]
}
function prepararMarca(T,mats){
 if(mats.marcaSantaAna)return
 const map=typeof globalThis.document?.createElementNS==='function'?
  new T.TextureLoader().load(new URL('./marcaSantaAna.svg',import.meta.url).href):new T.Texture()
 map.colorSpace=T.SRGBColorSpace
 map.anisotropy=4
 mats.marcaSantaAna=new T.MeshPhongMaterial({map,alphaTest:.3,vertexColors:true,specular:0x090909})
}
function rotulo(k,e,s,y,w,h,v,zona,inclinar=0){
 const [u0,v0,u1,v1]=ZONAS[zona]
 const p=(u,yy,d)=>k.pos(punto(e,u,d),yy)
 k.b.face('marcaSantaAna',[p(s+w/2,y,v),p(s-w/2,y,v),p(s-w/2,y+h,v+inclinar),p(s+w/2,y+h,v+inclinar)],'#ffffff',
  [u0,v0,u1,v0,u1,v1,u0,v1])
}

// ---------- Fachadas ----------
function zocalo(k,e,u0,u1,{rejas=true,tope=PISO+.45}={}){
 // Rejilla de ventilación del sótano y banda crema bajo los paños.
 const {n}=k
 k.muro(e,u0,u1,tope,beigeClaro,.012)
 if(!rejas)return
 const a=k.ras(punto(e,u0)),b=k.ras(punto(e,u1)),base=Math.min(a,b)+.1
 if(tope-.55-base<.3)return
 k.franja(e,u0+.05,u1-u0-.1,base,tope-.55-base,.03,rejilla)
 if(n===2)for(let y=base+.18;y<tope-.6;y+=.16)k.franja(e,u0+.05,u1-u0-.1,y,.035,.06,'#7b8080')
}
function juntasPanel(k,e,u0,u1,y0,y1,{h=2.3,w=3.4,v=.02,c=junta}={}){
 if(!k.n)return
 for(let y=y0+h;y<y1-.2;y+=h)k.franja(e,u0,u1-u0,y,.035,v,c)
 if(k.n<2)return
 for(let u=u0+w;u<u1-.2;u+=w)k.franja(e,u,.035,y0,y1-y0,v,c)
}
function remate(k,e,u0,u1,y,alto=.7,vuelo=.28,c=cafe){
 k.voladizo(e,u0,u1,y-alto,y,vuelo,c)
}
function damero(k,e,u0,u1,y0,alto,{filas=2,ancho=3.3,v=.04}={}){
 // Dos hiladas desfasadas de paneles blancos y verde oscuro con filete rosa.
 const N=Math.max(1,Math.round((u1-u0)/ancho)),w=(u1-u0)/N
 for(let f=0;f<filas;f++){
  const y=y0+f*(alto+.3)
  for(let i=0;i<N;i++){
   const claro=(i+f)%2===0
   k.franja(e,u0+i*w,w,y,alto,v+(claro&&k.n===2?.07:0),claro?blanco:verdeDamero)
  }
  if(f<filas-1)k.franja(e,u0,u1-u0,y+alto,.3,v+.1,rosa)
 }
}
function muroCortina(k,e,u0,u1,y0,y1,{paso=1.6,transom=1.45,v=.04,franjas=[]}={}){
 const {n}=k
 k.franja(e,u0,u1-u0,y0,y1-y0,v,vidrioCalle,'glass')
 if(n)for(let u=u0;u<=u1+.01;u+=n===2?paso:paso*2)k.franja(e,u-.04,.08,y0,y1-y0,v+.07,'#c5c9c8')
 if(n===2)for(let y=y0+transom;y<y1-.3;y+=transom)k.franja(e,u0,u1-u0,y,.05,v+.05,'#aeb4b4')
 for(const [y,h] of franjas){
  k.franja(e,u0,u1-u0,y,h,v+.1,'#a2a7a6')
  if(n===2)for(let s=y+.12;s<y+h-.05;s+=.14)k.franja(e,u0,u1-u0,s,.04,v+.16,'#7d8384')
 }
}

function vidrioEnRasante(k,e,u0,u1,top){
 // El arranque del paño acompaña la pendiente de la calle: rejilla baja,
 // banda crema y vidrio desde 1,45 m sobre el andén.
 const {n}=k,g=u=>k.ras(punto(e,u)),yb=u=>g(u)+1.45
 k.cara(e,[[u0,g(u0)-.6],[u1,g(u1)-.6],[u1,yb(u1)],[u0,yb(u0)]],.012,beigeClaro)
 k.cara(e,[[u0,g(u0)+.12],[u1,g(u1)+.12],[u1,g(u1)+.82],[u0,g(u0)+.82]],.03,rejilla)
 if(n===2)for(let h=.22;h<.8;h+=.15)k.cara(e,[[u0,g(u0)+h],[u1,g(u1)+h],[u1,g(u1)+h+.035],[u0,g(u0)+h+.035]],.06,'#7b8080')
 k.cara(e,[[u0,yb(u0)],[u1,yb(u1)],[u1,top],[u0,top]],.04,vidrioCalle,'glass')
 if(n)for(let u=u0;u<=u1+.01;u+=n===2?1.6:3.2){
  const y=yb(Math.min(u1,u))
  k.franja(e,u-.04,.08,y,top-y,.11,'#c5c9c8')
 }
 const alto=Math.max(yb(u0),yb(u1))
 if(n===2)for(let y=alto+1.2;y<top-.3;y+=1.45)k.franja(e,u0,u1-u0,y,.05,.09,'#aeb4b4')
 k.cara(e,[[u0,yb(u0)-.06],[u1,yb(u1)-.06],[u1,yb(u1)+.08],[u0,yb(u0)+.08]],.1,'#c5c9c8')
 for(const y of [PISO+5,PISO+9.4]){
  k.franja(e,u0,u1-u0,y,.75,.14,'#a2a7a6')
  if(n===2)for(let s=y+.12;s<y+.7;s+=.14)k.franja(e,u0,u1-u0,s,.04,.2,'#7d8384')
 }
}
function* calle110(k){
 // Paño de vidrio en tres alturas con dos bandas de rejilla y remate de bronce.
 const e=E5,u0=15,u1=e.l
 vidrioEnRasante(k,e,u0,u1,Y_SUR-.9)
 remate(k,e,u0-.2,u1+.4,Y_SUR,.95,.5,bronce)
 yield
 // La esquina de la Avenida 9 continúa en vidrio doce metros.
 const o=lado(6)
 vidrioEnRasante(k,o,0,12,Y_SUR-.9)
 remate(k,o,-.4,12,Y_SUR,.95,.5,bronce)
 yield
}

function* bloqueJumbo(k){
 const {n}=k
 // Caja crema sobre la esquina con Carrera 8, con ménsula plegada sobre la Calle 110.
 const r=orienta(JUMBO)
 for(let i=0;i<r.length;i++){
  const e=eje(r[i],r[(i+1)%r.length])
  const exterior=Math.hypot(r[i][0]-V(5)[0],r[i][1]-V(5)[1])<.1||Math.hypot(r[(i+1)%r.length][0]-V(5)[0],r[(i+1)%r.length][1]-V(5)[1])<.1
  if(exterior)k.muro(e,0,e.l,Y_JUMBO,crema)
  else k.franja(e,0,e.l,Y_SUR-.3,Y_JUMBO-Y_SUR+.3,0,crema)
  juntasPanel(k,e,0,e.l,exterior?PISO:Y_SUR,Y_JUMBO,{h:3.1,w:2.6,c:cremaJunta})
  k.franja(e,0,e.l,Y_JUMBO-.35,.35,.06,'#cfc6b5')
 }
 k.plano(r,Y_JUMBO,'#b7b3a8')
 yield
 // Frente de la Calle 110 bajo la ménsula: muro crema con dos ventanas y una
 // ventana corrida (810 Cl. 110). La puerta de Jumbo está en el rellano de la rampa.
 const e=E5
 for(const [a,z] of [[6.4,7.8],[8.6,9.8]]){
  k.franja(e,a,z-a,PISO+.45,1.25,.04,vidrioOscuro,'glass')
  if(n)k.franja(e,a-.06,z-a+.12,PISO+.39,.06,.07,grafito)
 }
 k.franja(e,1,8.8,PISO+2.3,.75,.04,vidrioOscuro,'glass')
 if(n)for(let u=1;u<=9.81;u+=n===2?1.1:2.2)k.franja(e,u-.04,.08,PISO+2.3,.75,.07,grafito)
 // Ménsula: cara frontal, intradós casi horizontal, tapa y testeros. En
 // foto (810 Cl. 110, feb. 2025, rumbo 30) el intradós queda justo encima de la
 // ventana corrida y la ménsula cubre también la puerta del rellano: arranca
 // a PISO+3,4 en el muro y a PISO+3,9 en el canto (antes 5,2 y 8,6, hasta u 14,2).
 const u0=1.2,u1=19.6,f=2.4,yb=PISO+3.4,yf=PISO+3.9,yt=PISO+12.8
 k.cuadro(e,[[u0,yf,f],[u1,yf,f],[u1,yt,f],[u0,yt,f]].reverse(),crema)
 k.cuadro(e,[[u0,yf,f],[u1,yf,f],[u1,yb,0],[u0,yb,0]],'#cbc2b0')
 k.cuadro(e,[[u1,yt,0],[u1,yt,f],[u0,yt,f],[u0,yt,0]],'#bdb6a8')
 for(const [u,s] of [[u0,1],[u1,-1]]){
  const q=[[u,yb,0],[u,yf,f],[u,yt,f],[u,yt,0]]
  k.cuadro(e,s>0?[...q].reverse():q,'#d2cab9')
 }
 k.franja(e,u0+.8,u1-u0-1.6,PISO+10.1,1.5,f+.03,grafito)
 if(n)for(let y=PISO+10.2;y<PISO+11.5;y+=n===2?.18:.36)k.franja(e,u0+.8,u1-u0-1.6,y,.05,f+.08,'#8d9293')
 yield
 // Disco de Jumbo en la cara de la Carrera 8.
 if(n){
  const c=E4,s=51.2,y=PISO+8.1,d=6.6
  rotulo(k,c,s,y,d,d,.14,'jumbo')
 }
}

function* avenida9(k){
 const {n}=k
 // Costado sur: paneles beige grandes sobre el damero.
 let e=lado(6)
 zocalo(k,e,12,e.l)
 k.franja(e,12,e.l-12,PISO+.45,Y_SUR-PISO-.45,0,beige)
 damero(k,e,12,e.l,PISO+.6,1.75)
 juntasPanel(k,e,12,e.l,PISO+4.7,Y_SUR-.7)
 remate(k,e,12,e.l+.3,Y_SUR,.7,.32)
 yield
 // Portada principal con celosía roja inclinada.
 e=lado(7)
 const s=13.4,W=15.2,g=k.ras(punto(e,s)),y0=g+4.2,y1=PISO+19.6
 zocalo(k,e,0,s-W/2)
 zocalo(k,e,s+W/2,e.l)
 k.franja(e,0,s-W/2,PISO+.45,Y_NORTE-PISO-.45,0,beige)
 k.franja(e,s+W/2,e.l-s-W/2,PISO+.45,Y_NORTE-PISO-.45,0,beige)
 damero(k,e,0,s-W/2,PISO+.6,1.75)
 damero(k,e,s+W/2,e.l,PISO+.6,1.75)
 remate(k,e,0,s-W/2,Y_NORTE,.7,.32)
 remate(k,e,s+W/2,e.l,Y_NORTE,.7,.32)
 // Fondo oscuro, puertas y marquesina.
 // Las puertas arrancan en el rellano de la explanada (peldaño alto).
 k.franja(e,s-W/2,W,g+.2,y1-g-.2,.02,vidrioOscuro,'glass')
 k.franja(e,s-4.6,9.2,g+.68,3.22,.1,'#41545a','glass')
 if(n)for(let u=s-4.6;u<=s+4.61;u+=n===2?1.15:2.3)k.franja(e,u-.05,.1,g+.68,3.22,.16,grafito)
 k.voladizo(e,s-W/2,s+W/2,g+3.95,y0,3.6,'#3b3332')
 const fondo=y=>3.6+.8*(y-y0)/(y1-y0)
 // Celosía: montantes y travesaños sobre un plano que se adelanta al subir.
 const paso=n===2?.62:n?1.24:W/2
 for(let u=s-W/2;u<=s+W/2+.01;u+=paso){
  const a=u-.05,z=u+.05,v0=fondo(y0),v1=fondo(y1)
  k.cuadro(e,[[z,y0,v0],[a,y0,v0],[a,y1,v1],[z,y1,v1]],rojo)
  if(n){
   k.cuadro(e,[[a,y0,v0],[a,y0,v0-.5],[a,y1,v1-.5],[a,y1,v1]],rojoOscuro)
   k.cuadro(e,[[z,y0,v0-.5],[z,y0,v0],[z,y1,v1],[z,y1,v1-.5]],rojoOscuro)
  }
 }
 for(let y=y0;y<=y1+.01;y+=n===2?1.55:3.1){
  const v=fondo(y)
  k.cuadro(e,[[s+W/2,y,v],[s-W/2,y,v],[s-W/2,y+.12,v],[s+W/2,y+.12,v]],rojo)
  if(n)k.cuadro(e,[[s-W/2,y+.12,v],[s-W/2,y+.12,0],[s+W/2,y+.12,0],[s+W/2,y+.12,v]],rojoOscuro)
 }
 // Costados de la celosía y tapa.
 for(const [u,sg] of [[s-W/2,1],[s+W/2,-1]]){
  const q=[[u,y0,0],[u,y0,fondo(y0)],[u,y1,fondo(y1)],[u,y1,0]]
  k.cuadro(e,sg>0?[...q].reverse():q,'#8f262c')
 }
 k.cuadro(e,[[s+W/2,y1,0],[s+W/2,y1,fondo(y1)],[s-W/2,y1,fondo(y1)],[s-W/2,y1,0]],'#8a2a2f')
 // Banda roja con el nombre en cursiva.
 const yb=PISO+7.4,hb=3.6
 if(n){
  const vb=fondo(yb)+.06,vt=fondo(yb+hb)+.06
  k.cuadro(e,[[s+W/2,yb-.15,vb-.04],[s-W/2,yb-.15,vb-.04],[s-W/2,yb+hb+.15,vt-.04],[s+W/2,yb+hb+.15,vt-.04]],'#a4232b')
  rotulo(k,e,s,yb,W-.4,hb,vb,'banda',vt-vb)
 }else k.cuadro(e,[[s+W/2,yb,fondo(yb)+.05],[s-W/2,yb,fondo(yb)+.05],[s-W/2,yb+hb,fondo(yb+hb)+.05],[s+W/2,yb+hb,fondo(yb+hb)+.05]],rojo)
 yield
 // Costado norte: anuncios en dos alturas y ventanal corrido bajo el remate.
 for(const i of [8,9,0]){
  e=lado(i)
  const u1=i===0?18:e.l
  zocalo(k,e,0,u1)
  k.franja(e,0,u1,PISO+.45,Y_NORTE-PISO-.45,0,beige)
  muroCortina(k,e,0,u1,PISO+8,PISO+11.3,{paso:1.8,transom:9})
  juntasPanel(k,e,0,u1,PISO+.45,PISO+7.9)
  let u=.6,j=i*3
  while(u<u1-2.5){
   const w=Math.min(u1-.6-u,[6.2,8.4,5.6,9.1][j%4])
   for(const [y,h] of [[PISO+.9,3.1],[PISO+4.35,3.2]]){
    const c=anuncios[(j+(y>PISO+2?3:0))%anuncios.length]
    k.franja(e,u,w,y,h,.12,c)
    if(n===2){
     k.franja(e,u+w*.1,w*.5,y+h*.55,h*.12,.14,(j%3)?'#f2ede2':'#2b2b2b')
     k.franja(e,u+w*.1,w*.32,y+h*.36,h*.08,.14,(j%3)?'#e3dccf':'#4b4b4b')
    }
   }
   u+=w+.35;j++
  }
  remate(k,e,0,u1,Y_NORTE,.7,.32)
  yield
 }
}

function* puntaNorte(k){
 const {n}=k
 // Bloque de cuatro pisos que remata el edificio hacia la calle 112.
 const r=PUNTA
 for(let i=0;i<4;i++){
  const e=eje(r[i],r[(i+1)%4])
  if(i===1){
   k.muro(e,0,2.6,Y_PUNTA,crema);k.muro(e,11,e.l,Y_PUNTA,crema)
   k.muro(e,2.6,7.4,PISO+12,crema);k.muro(e,7.4,11,PISO+3.2,crema)
   k.franja(e,2.6,8.4,PISO+15.6,Y_PUNTA-PISO-15.6,0,crema)
   k.franja(e,2.6,8.4,PISO+11.7,.3,-.2,crema)
  }
  else if(i<3)k.muro(e,0,e.l,Y_PUNTA,crema)
  else k.franja(e,0,e.l,Y_NORTE-.2,Y_PUNTA-Y_NORTE+.2,0,crema)
  juntasPanel(k,e,0,e.l,i<3?PISO:Y_NORTE,Y_PUNTA,{h:3.2,w:2.9,c:cremaJunta})
 }
 k.plano(r,Y_PUNTA,'#a9a69e')
 for(let i=0;i<4;i++){
  const e=eje(r[i],r[(i+1)%4])
  k.franja(e,0,e.l,Y_PUNTA-.3,.9,.03,'#cfc7b6')
 }
 // Cara norte: vano en L con vidrio hundido.
 const e=eje(r[1],r[2])
 k.franja(e,2.6,8.4,PISO+12,3.6,-.35,vidrioCalle,'glass')
 k.franja(e,7.4,3.6,PISO+3.2,8.8,-.35,vidrioCalle,'glass')
 if(n){
  for(const [u,y,h] of [[2.6,PISO+12,3.6],[11,PISO+12,3.6],[7.4,PISO+3.2,8.8],[11,PISO+3.2,8.8]])k.franja(e,u-.06,.12,y,h,-.25,grafito)
  for(let y=PISO+3.2;y<PISO+15.7;y+=3.2)k.franja(e,2.6,8.4,y,.1,-.22,grafito)
 }
 // Ventanal de los pisos altos hacia la Avenida 9.
 const o=eje(r[0],r[1])
 for(const [y,h] of [[PISO+8.7,2.6],[PISO+12.6,3.1]])muroCortina(k,o,1.2,o.l-1.2,y,y+h,{paso:1.5,transom:9,v:.05})
 if(n===2){
  const p=punto(e,3,-2.5)
  k.tubo(p,p,Y_PUNTA,Y_PUNTA+4.2,.05,acero)
 }
 yield
}

function* torreOriental(k){
 const {n}=k
 const e=E2,{u0,u1,fondo,frente}=TORRE
 const p0=u0,p1=u0+5,q0=u1-4.5,q1=u1
 // Pilastras crema a toda altura.
 for(const [a,z] of [[p0,p1],[q0,q1]]){
  k.muro(e,a,z,Y_TORRE,crema,frente)
  juntasPanel(k,e,a,z,PISO,Y_TORRE,{h:3.1,w:2.5,v:frente+.02,c:cremaJunta})
 }
 // Costados y fondo.
 for(const [u,sg] of [[u0,-1],[u1,1]]){
  const c=eje(punto(e,u,sg<0?fondo:frente),punto(e,u,sg<0?frente:fondo))
  const g0=k.ras(c.a),g1=k.ras(punto(c,c.l))
  k.cara(c,[[0,g0-.6],[c.l,g1-.6],[c.l,Y_TORRE],[0,Y_TORRE]],0,crema)
  muroCortina(k,c,sg<0?c.l-6:.6,sg<0?c.l-.6:6,PISO+15,Y_TORRE-1,{paso:1.4,transom:9,v:.04})
 }
 const atras=eje(punto(e,u1,fondo),punto(e,u0,fondo))
 k.franja(atras,0,atras.l,Y_NORTE-.3,Y_TORRE-Y_NORTE+.3,0,crema)
 k.plano([punto(e,u0,fondo),punto(e,u1,fondo),punto(e,u1,frente),punto(e,u0,frente)],Y_TORRE,'#aaa69c')
 k.voladizo(e,u0-.1,u1+.1,Y_TORRE-.8,Y_TORRE,frente+.25,'#d8d0bf')
 yield
 // Vano central hundido: acceso, marquesina, vidrio y banda café.
 const a=p1,z=q0,w=z-a,g=k.ras(punto(e,(a+z)/2,frente))
 for(const [u,sg] of [[a,1],[z,-1]]){
  const c=eje(punto(e,u,sg>0?frente:-1.4),punto(e,u,sg>0?-1.4:frente))
  k.cara(c,[[0,g-.4],[c.l,g-.4],[c.l,Y_TORRE-.8],[0,Y_TORRE-.8]],0,'#cfc6b4')
 }
 k.franja(e,a,w,g+.1,PISO+4.9-g-.1,-1.4,vidrioOscuro,'glass')
 if(n)for(let u=a;u<=z+.01;u+=n===2?1.3:2.6)k.franja(e,u-.05,.1,g+.1,PISO+4.9-g-.1,-1.33,grafito)
 if(n)rotulo(k,e,(a+z)/2-.4,PISO+3.2,2.6,.65,-1.28,'entrada')
 k.voladizo(e,a,z,PISO+4.9,PISO+5.45,frente,'#d6cdbb')
 if(n===2)for(let u=a+.8;u<z-.5;u+=1.3)k.franja(e,u,.3,PISO+4.88,.02,frente-.6,'#fff3d2')
 k.franja(e,a,w,PISO+5.45,5.15,.4,vidrioCalle,'glass')
 k.franja(e,a,w,PISO+10.6,.8,frente,'#d8cfbd')
 k.franja(e,a,w,PISO+11.4,1.2,.8,cafe)
 k.franja(e,a,w,PISO+12.6,6.6,.6,vidrioCalle,'glass')
 if(n){
  for(let u=a;u<=z+.01;u+=n===2?1.1:2.2)for(const [y,h] of [[PISO+5.45,5.15],[PISO+12.6,6.6]])k.franja(e,u-.05,.1,y,h,.66,'#c8cccb')
  for(const y of [PISO+8,PISO+15.9])k.franja(e,a,w,y,.08,.66,'#b6bbbb')
 }
 // Placa roja cuadrada sobre la pilastra norte.
 if(n){
  k.franja(e,p0+.2,4.6,PISO+5.9,4.6,frente+.04,'#9c2129')
  rotulo(k,e,p0+2.5,PISO+6,4.4,4.4,frente+.1,'placa')
 }else k.franja(e,p0+.2,4.6,PISO+5.9,4.6,frente+.04,rojo)
 yield
}

function* costadoOriental(k){
 // Muro beige con ventanal alto retranqueado, damero en el arranque y rejillas.
 const tramos=[[E2,18,TORRE.u0],[E2,TORRE.u1,E2.l],[lado(3),0,lado(3).l],[E4,0,43.5]]
 for(const [e,u0,u1] of tramos){
  k.muro(e,u0,u1,Y_NORTE,beige)
  const sur=e===E4
  if(u1-u0>2){
   damero(k,e,u0+.4,u1-.4,PISO+.15,1.05,{ancho:3})
   juntasPanel(k,e,u0,u1,PISO+2.7,Y_NORTE-.7,{h:2.45,w:3.1})
  }
  remate(k,e,u0,u1,sur?Y_SUR:Y_NORTE,.7,.3)
  if(sur)k.franja(e,u0,u1-u0,Y_NORTE-.1,Y_SUR-Y_NORTE-.6,0,beige)
  yield
 }
 // Cuerpo vertical de vidrio con lamas al sur de la torre.
 const e=E4
 k.franja(e,1.2,3.6,PISO+.2,Y_SUR-PISO-1.2,.18,vidrioCalle,'glass')
 if(k.n)for(let y=PISO+.6;y<Y_SUR-1.2;y+=k.n===2?.42:1.26)k.franja(e,1.2,3.6,y,.07,.26,'#a8acab')
 for(const u of [1.1,4.8])k.franja(e,u,.12,PISO+.2,Y_SUR-PISO-1.2,.24,grafito)
 // Rótulo de vitrina sobre el damero, junto a la torre.
 if(k.n===2)k.franja(e,6.5,4.2,PISO+2.75,.55,.12,'#3e4a4c')
}

function* cubiertas(k,n){
 // Volumen sur (Jumbo): cubierta clara de junta alzada con domos.
 k.plano(SUR,Y_SUR,cubierta,'solid',.18)
 const e=E5
 if(n===2){
  // Juntas paralelas a la Calle 110, recortadas por la huella convexa.
  for(let v=-2;v>-80;v-=1.25){
   const a=punto(e,-40,v),z=punto(e,e.l+40,v),corte=recortar(SUR,a,z)
   if(!corte)continue
   const s=eje(corte[0],corte[1])
   k.plano(rect(s,0,s.l,-.06,.12),Y_SUR+.03,'#f1f0eb')
  }
 }
 if(n)for(let u=12;u<74;u+=12.5)for(let v=-9;v>-60;v-=10.5){
  const p=punto(e,u,v)
  if(!dentro(SUR,p,2.5))continue
  k.bloque(e,u,v,Y_SUR,2.4,.85,2.4,'#d9d8d2')
  k.bloque(e,u,v,Y_SUR+.85,1.9,.12,1.9,'#9fb0b9','glass')
 }
 yield
 // Volumen norte bajo, cuerpo alto con lucernario y muros de transición.
 k.planoHueco(NORTE,[orienta(ALTO)],Y_NORTE,'#a7a59d')
 const s=eje(V(7),V(4))
 k.franja(s,0,s.l,Y_NORTE-.2,Y_SUR-Y_NORTE+.2,0,beige)
 const r=orienta(ALTO)
 for(let i=0;i<r.length;i++){
  const c=eje(r[i],r[(i+1)%r.length])
  k.franja(c,0,c.l,Y_NORTE-.1,.5,0,beige)
  muroCortina(k,c,0,c.l,Y_NORTE+.4,Y_ALTO-.6,{paso:1.7,transom:9,v:.02})
  remate(k,c,-.05,c.l+.05,Y_ALTO,.6,.25)
 }
 k.plano(r,Y_ALTO,'#aeaca5')
 yield
 // Lucernario azul a dos aguas sobre el eje del pasaje.
 const lu=eje([879,-2150],[903,-2222]),ancho=8,cumbre=1.7
 for(const sg of [-1,1]){
  const q=[[0,Y_ALTO+.25,sg*ancho/2],[lu.l,Y_ALTO+.25,sg*ancho/2],[lu.l,Y_ALTO+cumbre,0],[0,Y_ALTO+cumbre,0]]
  k.cuadro(lu,sg>0?[...q].reverse():q,vidrioAzul,'glass')
 }
 for(const [u,sg] of [[0,1],[lu.l,-1]]){
  const q=[[u,Y_ALTO+.25,-ancho/2],[u,Y_ALTO+.25,ancho/2],[u,Y_ALTO+cumbre,0]]
  k.b.face('solid',(sg>0?[...q].reverse():q).map(([uu,y,v])=>k.pos(punto(lu,uu,v),y)),'#6d7b82',[0,0,1,0,.5,1])
 }
 k.bloque(lu,lu.l/2,-ancho/2-.1,Y_ALTO,lu.l,.25,.3,'#8f8e88')
 k.bloque(lu,lu.l/2,ancho/2+.1,Y_ALTO,lu.l,.25,.3,'#8f8e88')
 if(n)for(let u=0;u<=lu.l;u+=n===2?2.4:7.2){
  for(const sg of [-1,1]){
   const a=punto(lu,u,sg*ancho/2),z=punto(lu,u,0)
   k.tubo(a,z,Y_ALTO+.27,Y_ALTO+cumbre+.02,.05,'#d6d9d9',4)
  }
 }
 k.tubo(punto(lu,0),punto(lu,lu.l),Y_ALTO+cumbre+.03,Y_ALTO+cumbre+.03,.07,'#d6d9d9',4)
 yield
 // Equipos sobre la cubierta baja.
 if(n){
  const c=eje(V(7),V(4))
  for(const [u,v,l,d,h] of [[8,-4.2,3.2,2.2,1.6],[17,-4,4.4,2.4,1.9],[27,-4.4,2.6,2,1.3],[37,-4.1,3.6,2.2,1.7]]){
   if(!dentro(SUR,punto(c,u,v),1.2))continue
   k.bloque(c,u,v,Y_SUR,l,h,d,'#9b9d99')
   if(n===2)k.bloque(c,u,v,Y_SUR+h,l*.6,.18,d*.6,'#6e7372')
  }
 }
}
function dentro(q,[x,z],margen=0){
 let c=false
 for(let i=0,j=q.length-1;i<q.length;j=i++){
  const [a,b]=q[i],[d,e]=q[j]
  if((b>z)!==(e>z)&&x<(d-a)*(z-b)/(e-b)+a)c=!c
 }
 if(!c||margen<=0)return c
 for(let i=0;i<q.length;i++){
  const A=q[i],B=q[(i+1)%q.length],dx=B[0]-A[0],dz=B[1]-A[1]
  const t=Math.max(0,Math.min(1,((x-A[0])*dx+(z-A[1])*dz)/(dx*dx+dz*dz)))
  if(Math.hypot(x-A[0]-t*dx,z-A[1]-t*dz)<margen)return false
 }
 return true
}
// Recorte de un segmento por un polígono convexo (Cyrus-Beck).
function recortar(q,a,z){
 const r=orienta(q)
 let t0=0,t1=1
 const d=[z[0]-a[0],z[1]-a[1]]
 for(let i=0;i<r.length;i++){
  const A=r[i],B=r[(i+1)%r.length]
  const nx=B[1]-A[1],nz=-(B[0]-A[0])
  const num=nx*(a[0]-A[0])+nz*(a[1]-A[1]),den=nx*d[0]+nz*d[1]
  if(Math.abs(den)<1e-9){if(num>0)return null;continue}
  const t=-num/den
  if(den>0)t1=Math.min(t1,t);else t0=Math.max(t0,t)
  if(t0>t1)return null
 }
 return [[a[0]+d[0]*t0,a[1]+d[1]*t0],[a[0]+d[0]*t1,a[1]+d[1]*t1]]
}

// ---------- Suelos y mobiliario ----------
function agave(k,p,t=1,base=0){
 const [x,z]=p,y=k.ras(p)+.2+base
 for(let i=0;i<5;i++){
  const a=i*1.257+t,l=.75*t,c=Math.cos(a),s=Math.sin(a)
  const q=[k.pos([x-s*.08,z+c*.08],y),k.pos([x+s*.08,z-c*.08],y),k.pos([x+c*l+s*.02,z+s*l-c*.02],y+.85*t),k.pos([x+c*l-s*.02,z+s*l+c*.02],y+.85*t)]
  k.b.face('solid',q,i%2?'#6f8b62':'#7d9a6c',[0,0,1,0,1,1,0,1])
  k.b.face('solid',[...q].reverse(),i%2?'#6f8b62':'#7d9a6c',[0,0,1,0,1,1,0,1])
 }
}
function topiaria(k,p,r=.9,h=1.1,base=0){
 const y=k.ras(p)+.2+base,c=y+h*.4+r
 k.tubo(p,p,y,y+h*.45,.07,'#5b4532',5)
 // Copa de arbusto podado (foto feb. 2025, Calle 110): racimo de cinco masas
 // redondeadas de tonos distintos, cada una con cuatro troncos de cono, en vez
 // de un cilindro. Los centros quedan dentro del radio original.
 const masa=(q,cy,R,col)=>{
  for(const [a,z,f0,f1] of [[-.95,-.55,.32,.82],[-.55,0,.82,1],[0,.55,1,.8],[.55,.95,.8,.3]])
   k.tubo(q,q,cy+a*R,cy+z*R,R*f0,col,9,R*f1)
 }
 masa(p,c,r*.78,'#4f6b39')
 for(const [i,[dx,dz]] of [[.42,.12],[-.38,.2],[.1,-.42],[-.15,.4]].entries())
  masa([p[0]+dx*r,p[1]+dz*r],c-r*(.18+.06*i),r*.55,['#4a6636','#587542','#55713e','#4c6a37'][i])
 masa(p,c+r*.42,r*.45,'#5c7a45')
}
// Seto podado: cuerpo y remate escalonado más claro, para que no se lea como
// una caja (mismas medidas y apoyo que el bloque anterior).
function seto(k,e,u,v,base,l,h,d,col){
 k.bloque(e,u,v,base,l,h*.74,d,col)
 k.bloque(e,u,v,base+h*.74,l-.08,h*.16,d-.1,col==='#4f6d3b'||col==='#4f6b39'?'#577441':'#62803f')
 k.bloque(e,u,v,base+h*.9,l-.22,h*.1,d-.28,'#668447')
}
function farola(k,p,dir){
 const y=k.ras(p)+.2,q=[p[0]+dir[0]*1.2,p[1]+dir[1]*1.2]
 k.tubo(p,p,y,y+8.5,.08,'#a9acac',6)
 k.tubo(p,q,y+8.5,y+8.65,.05,'#a9acac',5)
 k.tubo(q,q,y+8.45,y+8.62,.22,'#d6d7d2',6)
}
// Sin cota, el suelo sigue la rasante a la altura alto. Con cota, usa esa
// función de planta (cota absoluta).
// Cota más baja de la rasante bajo la huella l × d de un bloque: los setos
// sobre pendiente no dejan el borde de abajo en el aire.
function rasMinima(k,e,u,v,l,d){
 return Math.min(...[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>k.ras(punto(e,u+a*l/2,v+b*d/2))))
}
function franjaSuelo(k,e,u0,u1,v0,v1,c,m='paving',alto=.205,paso=4,cota=null){
 const N=Math.max(1,Math.ceil((u1-u0)/paso))
 for(let i=0;i<N;i++){
  const a=u0+(u1-u0)*i/N,z=u0+(u1-u0)*(i+1)/N
  k.plano(rect(e,a,z-a,v0,v1-v0),cota??(p=>k.ras(p,alto)),c,m)
 }
}

// Bandas de ladrillo de arcilla del andén, a ras, donde las se ven en fotos de calle
// (82 y 810 Cl. 110): a lo largo del borde del césped junto al pie de la rampa
// de Jumbo y al poniente del pozo. Antes eran bandas periódicas con la textura
// red_brick_pavers teñida de rojo (doble tinte: rojo saturado). Se usa la
// textura neutra de losetas con el tono de arcilla visto en fotos de calle.
export const BANDAS_110=[[-.5,6.5,4.1,4.8],[16.2,20.5,4.1,4.8]]
export const terracota='#c27c62'
// Tapas de concreto a ras del andén [u0, u1, v0, v1, tapa con cerco octogonal].
const TAPAS_110=[[-3.2,-2.6,7.9,8.9,false],[-3.8,-3.2,7.9,8.9,false],[-4.9,-3.9,7.6,8.6,true],
 [12.4,13.1,6.6,7.4,false],[13.1,13.8,6.6,7.4,false],[14.6,15.6,4.6,5.6,true]]
function* andenesCalle110(k){
 const {n}=k,e=E5,R=RAMPA_JUMBO
 // Jardinera con agaves frente al vidrio, césped frente a la rampa de Jumbo,
 // explanada al pie de la rampa y andén de losetas grises.
 franjaSuelo(k,e,R.fin+.3,e.l+1,.25,4.1,hierba,'grass',.215,6)
 franjaSuelo(k,e,R.pie,R.fin+.3,R.v1+.05,4.1,hierba,'grass',.215,6)
 franjaSuelo(k,e,-14,e.l+3,4.1,9.4,losa,'paving',.205,3.5)
 franjaSuelo(k,e,0,R.pie,.25,4.1,losaClara,'paving',.21,3.5)
 if(n){
  k.plano(rect(e,-14,e.l+17,4.0,.18),p=>k.ras(p,.29),'#9c968c','cement')
  for(const [u0,u1,v0,v1] of BANDAS_110)k.plano(rect(e,u0,u1-u0,v0,v1-v0),p=>k.ras(p,.222),terracota,'paving')
  // Más allá de v ≈ 5,6 el andén urbano queda por encima de las losetas del
  // módulo (borde de 8 cm visible en captura): allí las tapas van sobre él.
  for(const [u0,u1,v0,v1,octo] of TAPAS_110){
   const h=v0>=6?.296:.226
   k.plano(rect(e,u0-.06,u1-u0+.12,v0-.06,v1-v0+.12),p=>k.ras(p,h),'#8f8c85','cement')
   k.plano(rect(e,u0,u1-u0,v0,v1-v0),p=>k.ras(p,h+.002),octo?'#d4d3cf':'#eeedea','cement')
   if(octo&&n===2){
    const c=[(u0+u1)/2,(v0+v1)/2],r=Math.min(u1-u0,v1-v0)*.42
    const q=[...Array(8)].map((_,i)=>punto(e,c[0]+r*Math.cos(i*Math.PI/4+Math.PI/8),c[1]+r*Math.sin(i*Math.PI/4+Math.PI/8)))
    k.plano(q,p=>k.ras(p,h+.003),'#e6e5e1','cement')
   }
  }
 }
 yield
 if(n===2){
  for(let u=R.fin+1.1;u<e.l-1;u+=3.6)agave(k,punto(e,u,1.6+(u%7.2>3.6?.8:0)),.8+(u%3)*.12)
  for(let u=R.fin+1.1;u<e.l;u+=2.2)seto(k,e,u,2.9,rasMinima(k,e,u,2.9,1.6,.9)+.17,1.6,.31,.9,(u|0)%2?'#4f6d3b':'#5b7a43')
  // Arbustos podados en el césped frente a la rampa.
  for(const u of [4.5,10.5,16.5])topiaria(k,punto(e,u,3.05),.6,1.1)
  for(let u=-4;u<e.l;u+=16)topiaria(k,punto(e,u+6,8.3),.8,1.3)
  for(let u=2;u<e.l;u+=26)farola(k,punto(e,u,8.9),[e.dz,-e.dx])
 }
 yield
}

// Rampa peatonal de Jumbo en la Calle 110 (810 Cl. 110, feb. 2025): losa de
// concreto paralela a la fachada sobre postes de acero, delante de la rejilla
// del sótano. Arranca a ras del andén al poniente de la esquina de la Carrera 8
// y sube hacia el poniente, mientras la calle baja, hasta un rellano frente a la
// puerta de Jumbo en el muro cortina. Barandas blancas a los dos lados y césped
// entre la rampa y el andén. En coordenadas de E5: u a lo largo, v hacia la calle.
export const RAMPA_JUMBO={pie:1.5,rellano:15.2,fin:19.4,v0:.05,v1:1.9,puerta:[15.6,18.4],canto:.2}
// Cotas del pie (andén) y del rellano (arranque del vidrio en la puerta).
function nivelesRampaJumbo(alt){
 const R=RAMPA_JUMBO
 return {F:alt(punto(E5,R.pie,1))+.205,L:alt(punto(E5,(R.puerta[0]+R.puerta[1])/2,0))+1.45}
}
// Cota absoluta de la losa: recta del pie al rellano y plana en el rellano.
// En el primer metro y medio absorbe el bombeo del andén, así que el pie queda
// a ras en todo el ancho, y nunca queda bajo el andén.
function cotaRampaJumbo(alt,p,niv=nivelesRampaJumbo(alt)){
 const R=RAMPA_JUMBO,[u]=coord(E5,p),{F,L}=niv
 const t=Math.min(1,Math.max(0,(u-R.pie)/(R.rellano-R.pie))),s=Math.min(1,Math.max(0,(u-R.pie)/1.5))
 const g=alt(p),ejeU=s<1?alt(punto(E5,u,1)):g
 return Math.max(g+.205,F+(L-F)*t+(1-s)*(g-ejeU))
}
function* rampaJumbo(k){
 const {n}=k,e=E5,R=RAMPA_JUMBO,alt=p=>k.altura(p[0],p[1]),niv=nivelesRampaJumbo(alt)
 const cota=p=>cotaRampaJumbo(alt,p,niv),en=(u,v)=>cota(punto(e,u,v))
 const fondo=p=>Math.max(alt(p)+.03,cota(p)-R.canto)
 const cortes=[R.pie,R.pie+.75]
 for(let u=R.pie+1.5;u<R.rellano-.5;u+=2)cortes.push(u)
 cortes.push(R.rellano,R.fin)
 const blanco='#f0f0eb',concreto='#b4afa5',acero='#7f8585'
 for(let i=1;i<cortes.length;i++){
  const a=cortes[i-1],z=cortes[i],q=rect(e,a,z-a,R.v0,R.v1-R.v0)
  // Losa: cara superior, intradós y canto hacia la calle.
  k.plano(q,cota,concreto,'cement')
  k.b.face('solid',orienta(q).map(p=>k.pos(p,fondo(p))),'#8e8a82',Array(8).fill(0))
  const pa=punto(e,a,R.v1),pz=punto(e,z,R.v1)
  k.cara(e,[[a,fondo(pa)],[z,fondo(pz)],[z,cota(pz)],[a,cota(pa)]],R.v1,'#a39e94')
  // Rejilla del sótano bajo la losa, sobre el muro crema.
  if(z<=15.01){
   const ga=alt(punto(e,a))+.1,gz=alt(punto(e,z))+.1,ta=en(a,.05)-.25,tz=en(z,.05)-.25
   if(ta-ga>.15&&tz-gz>.15)k.cara(e,[[a,ga],[z,gz],[z,tz],[a,ta]],.02,rejilla)
  }
 }
 // Testero poniente del rellano.
 const c=eje(punto(e,R.fin,R.v1),punto(e,R.fin,R.v0))
 k.cara(c,[[0,fondo(c.a)],[c.l,fondo(punto(c,c.l))],[c.l,cota(punto(c,c.l))],[0,cota(c.a)]],0,'#a39e94')
 // Grava oscura bajo la losa.
 k.plano(rect(e,R.pie,R.fin+.3-R.pie,.25,R.v1-.2),p=>k.ras(p,.06),'#5d5c57','cement')
 // Postes de acero bajo la losa.
 for(let u=R.pie+3;u<=R.fin;u+=2.4)for(const v of [.35,R.v1-.3]){
  const p=punto(e,u,v),y0=alt(p),y1=fondo(p)
  if(y1-y0>.25)k.tubo(p,p,y0,y1,.05,acero,n===2?6:4)
 }
 yield
 // Puerta de Jumbo en el rellano, delante del muro cortina.
 const [d0,d1]=R.puerta,L=niv.L
 k.franja(e,d0,d1-d0,L,2.55,.07,'#2f3b40','glass')
 if(n){
  for(const u of [d0,(d0+d1)/2,d1])k.franja(e,u-.05,.1,L,2.55,.1,grafito)
  k.franja(e,d0-.05,d1-d0+.1,L+2.55,.12,.1,grafito)
 }
 // Barandas blancas: exterior con tres travesaños y pasamanos, interior junto
 // al muro y cierre poniente del rellano. Prolongación de 0,3 m en el pie.
 // La interior acaba al llegar al rellano y deja libre el frente de la puerta.
 const barras=n===2?[.3,.55,.95]:[.95]
 for(const [v,alturas,fin] of [[R.v1-.08,barras,R.fin-.05],[.2,n===2?[.45,.9]:[.9],R.rellano]]){
  for(const [a,z] of [[R.pie-.3,R.pie],[R.pie,R.rellano],[R.rellano,fin]]){
   if(z-a<.05)continue
   const pa=punto(e,a,v),pz=punto(e,z,v),ya=a<R.pie?en(R.pie,v):en(a,v),yz=en(z,v)
   for(const h of alturas)k.tubo(pa,pz,ya+h,yz+h,h>.9?.03:.02,blanco,n===2?6:4)
  }
  for(let u=R.pie;u<=fin+.01;u+=n===2?1.5:3){const p=punto(e,Math.min(u,fin),v);k.tubo(p,p,cota(p),cota(p)+.97,.025,blanco,n===2?5:4)}
 }
 const pa=punto(e,R.fin-.08,.2),pz=punto(e,R.fin-.08,R.v1-.08)
 for(const h of barras)k.tubo(pa,pz,L+h,L+h,h>.9?.03:.02,blanco,n===2?6:4)
 yield
}

// Corte frente a la Avenida 9, de la fachada a la calle: rampa peatonal de
// concreto con baranda en su borde exterior, talud plantado y sardinel. La
// rampa sale de la explanada de la portada a la cota del peldaño alto y baja
// hacia los dos extremos hasta la cota del andén. La punta norte y la esquina
// de vidrio de la Calle 110 son jardineras planas, sin talud.
// Alturas sobre la rasante de la explanada de la portada: rellano y peldaños.
const EXPLANADA=[.685,.525,.365,.205]
const TRAMOS_AV9=[[6,12,73.1],[7,0,5.2],[7,21.6,26.8],[8,0,39.3],[9,0,22.4]]
const PASEO={v0:.05,v1:1.8,pie:3.65,borde:3.9}
const EXTREMOS_AV9=new Set(['6:12','7:5.2','7:21.6','9:22.4'])
const LADOS=ANILLO.map((_,i)=>lado(i))
// Cota de la rampa peatonal a lo largo de cada lado. Las tres cotas de
// referencia se leen una vez por generador: cada vértice solo consulta su rasante.
function cotasPaseo(alt){
 const alto=alt(punto(LADOS[7],13.4,2.7))+.685,f6=alt(punto(LADOS[6],12,1))+.215
 const l6=LADOS[6].l,l8=LADOS[8].l,l9=LADOS[9].l,f9=alt(punto(LADOS[9],l9,1))+.215
 return (i,u)=>{
  const base=alt(punto(LADOS[i],u,1))+.215
  if(i===7)return Math.max(base,alto)
  if(i===6)return Math.max(base,f6+(alto-f6)*(u-12)/(l6-12))
  return Math.max(base,alto+(f9-alto)*((i===8?u:l8+u)/(l8+l9)))
 }
}
// Cota absoluta del corte en (u, v) del lado i.
function cotaBorde(alt,i,u,v,paseo=cotasPaseo(alt)){
 const W=paseo(i,u)
 if(v<=PASEO.v1)return W
 const r=alt(punto(LADOS[i],u,v)),s=r+Math.max(.215,Math.min(.465,W-r))
 return v>=PASEO.pie?s:W+(s-W)*(v-PASEO.v1)/(PASEO.pie-PASEO.v1)
}
function arbolMediano(k,p,h=5.5,r=1.7){
 const y=k.ras(p)+.2
 k.tubo(p,p,y,y+h*.55,.12,'#5b4532',6)
 for(const [dx,dz,a,z,f] of [[0,0,.45,.85,1],[.5,-.3,.6,.95,.7],[-.45,.35,.55,.9,.75]]){
  const q=[p[0]+dx,p[1]+dz]
  k.tubo(q,q,y+h*a,y+h*z,r*f,f<1?'#4d6b37':'#557440',9)
 }
}
function* bordeAvenida9(k){
 const {n}=k,alt=p=>k.altura(p[0],p[1]),paseo=cotasPaseo(alt)
 for(const [i,u0,u1] of TRAMOS_AV9){
  const e=LADOS[i],W=u=>paseo(i,u)
  const sobre=p=>{const [u,v]=coord(e,p);return cotaBorde(alt,i,u,v,paseo)}
  const N=Math.max(1,Math.ceil((u1-u0)/6))
  for(let j=0;j<N;j++){
   const a=u0+(u1-u0)*j/N,z=u0+(u1-u0)*(j+1)/N
   k.plano(rect(e,a,z-a,PASEO.v0,PASEO.v1-PASEO.v0),sobre,'#bab4a8','cement')
   k.plano(rect(e,a,z-a,PASEO.v1,PASEO.pie-PASEO.v1),sobre,hierba,'grass')
   k.plano(rect(e,a,z-a,PASEO.pie,PASEO.borde-PASEO.pie),sobre,'#c9c2b4','cement')
   // Cara del sardinel hacia el andén.
   const p=punto(e,a,PASEO.borde),q=punto(e,z,PASEO.borde)
   k.cara(e,[[a,k.ras(p,.1)],[z,k.ras(q,.1)],[z,sobre(q)],[a,sobre(p)]],PASEO.borde,'#b9b2a4')
  }
  // Mejillas de concreto en los extremos libres: el corte no queda abierto.
  for(const u of [u0,u1]){
   if(!EXTREMOS_AV9.has(i+':'+u))continue
   const c=u===u0?eje(punto(e,u,PASEO.v0),punto(e,u,PASEO.borde)):eje(punto(e,u,PASEO.borde),punto(e,u,PASEO.v0))
   const s=v=>u===u0?v-PASEO.v0:PASEO.borde-v
   for(const [v0,v1] of [[PASEO.v0,PASEO.v1],[PASEO.v1,PASEO.pie],[PASEO.pie,PASEO.borde]]){
    const y0=cotaBorde(alt,i,u,v0,paseo),y1=cotaBorde(alt,i,u,v1,paseo),b0=k.ras(punto(e,u,v0),-.3),b1=k.ras(punto(e,u,v1),-.3)
    k.cara(c,[[s(v0),b0],[s(v1),b1],[s(v1),y1+.02],[s(v0),y0+.02]],0,beigeClaro)
   }
  }
  if(n===2){
   // Baranda en el borde exterior de la rampa peatonal.
   const a=punto(e,u0+.1,PASEO.v1-.05),z=punto(e,u1-.1,PASEO.v1-.05)
   for(const h of [.5,1])k.tubo(a,z,W(u0+.1)+h,W(u1-.1)+h,.025,'#8f9493',4)
   for(let u=u0+.1;u<=u1-.09;u+=2.2){const p=punto(e,u,PASEO.v1-.05);k.tubo(p,p,W(u)-.05,W(u)+1.02,.025,'#8f9493',4)}
   for(let u=u0+2;u<u1-1;u+=6.4){const p=punto(e,u,2.6);agave(k,p,.8,sobre(p)-k.ras(p)-.2)}
   for(let u=u0+4.5;u<u1-1;u+=9.1){const p=punto(e,u,2.75);topiaria(k,p,.5,.8,sobre(p)-k.ras(p)-.2)}
   // Setos asentados en el punto más bajo de su huella sobre el talud.
   for(let u=u0+1;u<u1-.6;u+=1.9){
    const base=Math.min(...[[-.7,2],[.7,2],[-.7,2.6],[.7,2.6]].map(([du,v])=>sobre(punto(e,u+du,v))))-.05
    seto(k,e,u,2.3,base,1.4,.5+(u*7%3)*.08,.6,(u|0)%3?'#55733f':'#6b7f3c')
   }
  }
  yield
 }
 // Esquina de vidrio (lado 6, u 0–12): jardinera plana con agaves y setos.
 const o=lado(6)
 franjaSuelo(k,o,0,12,.25,4.1,hierba,'grass',.215,6)
 if(n===2){
  for(let u=1.6;u<11;u+=3.4)agave(k,punto(o,u,1.7),.85)
  for(let u=1.2;u<11.5;u+=2.2)seto(k,o,u,3.1,rasMinima(k,o,u,3.1,1.6,.8)+.17,1.6,.31,.8,(u|0)%2?'#4f6d3b':'#5b7a43')
  topiaria(k,punto(o,9.5,3.2),.6,1)
 }
 // Punta norte (lado 0): parterre plano con arbustos y árboles medianos, sin baranda.
 const t=lado(0)
 franjaSuelo(k,t,0,t.l,.3,3,hierba,'grass',.215,6)
 if(n){
  for(const u of [4,12.5,23,31])topiaria(k,punto(t,u,1.6),.95,1.6)
  if(n===2)for(const u of [8,27])arbolMediano(k,punto(t,u,1.7))
 }
 yield
 // Explanada de la portada: rellano a la cota del peldaño alto, del que sale
 // la rampa peatonal, y tres peldaños bajos hasta el andén.
 const e=lado(7),s=13.4,W=16.4
 franjaSuelo(k,e,s-W/2,s+W/2,0,2.4,losaClara,'paving',EXPLANADA[0],2.7)
 franjaSuelo(k,e,s-W/2,s+W/2,4.2,5.8,losaClara,'paving',.205,2.7)
 for(let i=0;i<3;i++){
  const v=2.4+i*.6,alto=.205+.16*(2-i)
  k.plano(rect(e,s-W/2,W,v,.6),p=>k.ras(p,alto+.16),'#b4ada1','paving')
  const f=eje(punto(e,s+W/2,v+.6),punto(e,s-W/2,v+.6))
  k.cara(f,[[0,k.ras(f.a,alto)],[f.l,k.ras(punto(f,f.l),alto)],[f.l,k.ras(punto(f,f.l),alto+.16)],[0,k.ras(f.a,alto+.16)]],0,'#8d877d')
 }
 if(n)for(const u of [s-W/2-1.6,s+W/2+1.6]){
  // Materas asentadas sobre el corte de la avenida.
  const y=cotaBorde(p=>k.altura(p[0],p[1]),7,u,3)-.05
  k.bloque(e,u,3,y,2.6,.6,1.6,'#b8b0a2','cement')
  k.bloque(e,u,3,y+.6,2.3,.25,1.3,hoja)
 }
 yield
}

// Frente oriental hacia el barrio Santa Ana.
const MURO_TERRAZA=9.6
// La plataforma oriental es plana a la cota del piso comercial. Hacia la
// Calle 110 la rasante cae 1,2 m: la contienen un murete con luces y el canto
// oriental, y se sube por una escalera ancha desde el andén (82 Cl. 110).
const PLATAFORMA=PISO+.21
const ESCALERA={u0:-6,u1:-15.5,pie:2.4}
const BORDE_ORIENTE=15.6
const cotaPlataforma=(alt,p)=>Math.max(PLATAFORMA,alt(p)+.205)
function peldaños(alt){
 const {u0,u1,pie}=ESCALERA,base=alt(punto(E5,(u0+u1)/2,pie))+.205
 const N=Math.max(3,Math.round((PLATAFORMA-base)/.17))
 return {base,N,h:(PLATAFORMA-base)/N,t:pie/N}
}
function* terraza(k){
 const {n}=k,e=E4,alt=p=>k.altura(p[0],p[1]),cota=p=>cotaPlataforma(alt,p)
 // Plataforma plana: franja turquesa junto a la fachada y losetas grises.
 franjaSuelo(k,e,0,58.5,.15,2.9,'#4f8b85','paving',0,4,cota)
 franjaSuelo(k,e,0,58.5,2.9,MURO_TERRAZA,losa,'paving',0,4,cota)
 franjaSuelo(k,e,48.5,58.5,MURO_TERRAZA,BORDE_ORIENTE,losa,'paving',0,4,cota)
 // Murete y baranda del borde hacia la rampa paralela, con su cara interior.
 for(const [u0,u1] of [[9,48.5]]){
  const a=punto(e,u0,MURO_TERRAZA),z=punto(e,u1,MURO_TERRAZA)
  const f=eje(a,z),r=eje(punto(e,u1,MURO_TERRAZA-.3),punto(e,u0,MURO_TERRAZA-.3))
  k.cara(f,[[0,k.ras(a,-.4)],[f.l,k.ras(z,-.4)],[f.l,k.ras(z,1)],[0,k.ras(a,1)]],0,beigeClaro)
  k.cara(r,[[0,cota(z)-.05],[r.l,cota(a)-.05],[r.l,k.ras(a,1)],[0,k.ras(z,1)]],0,'#cdc3af')
  k.plano(rect(e,u0,u1-u0,MURO_TERRAZA-.3,.3),p=>k.ras(p,1),'#cfc6b4','cement')
  if(n===2){
   for(const h of [1.55,2])k.tubo(a,z,k.ras(a,h),k.ras(z,h),.03,acero,4)
   for(let u=u0;u<=u1;u+=1.6){const p=punto(e,u,MURO_TERRAZA-.1);k.tubo(p,p,k.ras(p,1),k.ras(p,2.02),.028,acero,4)}
   for(let u=u0+2;u<u1;u+=4.8){const p=punto(e,u,MURO_TERRAZA+.02);k.tubo(p,p,k.ras(p,.6),k.ras(p,.68),.05,'#fff0c4',5)}
  }
 }
 yield
 // Contención del desnivel: canto norte y oriental del rellano y murete sur.
 const muros=[
  [eje(punto(e,48.5,MURO_TERRAZA),punto(e,48.5,BORDE_ORIENTE)),true],
  [eje(punto(e,48.5,BORDE_ORIENTE),punto(e,58.5,BORDE_ORIENTE)),true],
  [eje(punto(E5,ESCALERA.u0,0),punto(E5,-.3,0)),false]
 ]
 for(const [f,baranda] of muros){
  const a=f.a,z=punto(f,f.l),tope=p=>cota(p)+.12
  k.cara(f,[[0,k.ras(a,-.4)],[f.l,k.ras(z,-.4)],[f.l,tope(z)],[0,tope(a)]],0,beigeClaro)
  k.plano(rect(f,0,f.l,-.25,.25),p=>cota(p)+.12,'#d3cab8','cement')
  if(n===2&&baranda){
   const p=punto(f,.1,-.12),q=punto(f,f.l-.1,-.12)
   for(const h of [.55,1])k.tubo(p,q,cota(p)+h,cota(q)+h,.03,acero,4)
   for(let u=.1;u<=f.l;u+=1.6){const s=punto(f,u,-.12);k.tubo(s,s,cota(s),cota(s)+1.02,.028,acero,4)}
  }
 }
 // Tres luces empotradas en el murete sur, frente a la Calle 110.
 if(n)for(const u of [-1.4,-2.8,-4.2])k.bloque(E5,u,.03,k.ras(punto(E5,u,0),.56),.32,.1,.04,'#fff0c4')
 yield
 // Rampa paralela a la fachada, con baranda a los dos lados.
 franjaSuelo(k,e,6,32,MURO_TERRAZA+.2,12.1,'#a7a196','paving',.215,3)
 if(n===2)for(const v of [MURO_TERRAZA+.25,12.05]){
  const a=punto(e,6,v),z=punto(e,32,v)
  for(const h of [.55,.95])k.tubo(a,z,k.ras(a,h),k.ras(z,h),.028,acero,4)
  for(let u=6;u<=32;u+=1.6){const p=punto(e,u,v);k.tubo(p,p,k.ras(p),k.ras(p,.97),.026,acero,4)}
 }
 // Escalera ancha de ladrillo desde el andén de la Calle 110 hasta la plataforma.
 const {u0,u1,pie}=ESCALERA,{base,N,h,t}=peldaños(alt),ancho=u0-u1
 for(let i=0;i<N;i++){
  const y=base+(i+1)*h,v=pie-(i+1)*t
  k.plano(rect(E5,u1,ancho,v,t),()=>y,ladrilloPavers,'pavers')
  k.franja(E5,u1,ancho,i?y-h:k.ras(punto(E5,(u0+u1)/2,v+t),.05),i?h:y-k.ras(punto(E5,(u0+u1)/2,v+t),.05),v+t,'#8f5240')
  if(n)k.plano(rect(E5,u1,ancho,v+t-.06,.06),()=>y+.005,'#d8b9a5','cement')
  // Mejillas: la poniente remata el murete; la oriental es de ladrillo,
  // escalonada y a ras de cada huella, como se ve desde la esquina.
  for(const [u,sg] of [[u0,1],[u1,-1]]){
   const c=sg>0?eje(punto(E5,u,v+t),punto(E5,u,v)):eje(punto(E5,u,v),punto(E5,u,v+t))
   const b0=k.ras(c.a,-.3),b1=k.ras(punto(c,c.l),-.3),tope=sg>0?y+.12:y
   k.cara(c,[[0,b0],[c.l,b1],[c.l,tope],[0,tope]],0,sg>0?beigeClaro:'#8f5240')
  }
 }
 if(n){
  // Materas cónicas beige en el rellano superior.
  for(const u of [u0-.9,u1+.9]){
   const p=punto(E5,u,-1.3),y=PLATAFORMA
   k.b.rod('solid','#d3c8b2',k.pos(p,y),k.pos(p,y+1.2),.32,.62,n===2?12:6)
   if(n===2)for(let j=0;j<5;j++){const a=j*1.26,q=[p[0]+Math.cos(a)*.3,p[1]+Math.sin(a)*.3];k.tubo(p,q,y+1.1,y+1.9,.07,'#7e9454',4)}
  }
 }
 if(n===2)for(const s of [1/3,2/3]){
  // Dos pasamanos centrales a tercios del ancho.
  const u=u0-ancho*s,a=punto(E5,u,pie+.25),z=punto(E5,u,-.3)
  k.tubo(a,z,base+.9,PLATAFORMA+.9,.03,acero,5)
  for(const p of [a,z])k.tubo(p,p,p===a?base:PLATAFORMA,(p===a?base:PLATAFORMA)+.92,.03,acero,5)
 }
 // Materas con gramíneas en la plataforma.
 if(n)for(let u=7;u<46;u+=6.8){
  const p=punto(e,u,1.6),y=cota(p)-.01
  k.tubo(p,p,y,y+.75,.42,'#c4b9a3',7)
  if(n===2)for(let j=0;j<5;j++){
   const a=j*1.26+u,q=[p[0]+Math.cos(a)*.22,p[1]+Math.sin(a)*.22]
   k.tubo(p,q,y+.7,y+1.65,.06,'#7e9454',4)
  }
 }
 yield
}
const TOTEM={u:95.5,v:4.6}
function* frenteTorre(k){
 const {n}=k,e=E2
 // Andén de ladrillo frente al acceso, bolardos y cebra sobre la vía de servicio.
 franjaSuelo(k,e,92,128,TORRE.frente,4.3,ladrilloPavers,'pavers',.205,3.5)
 franjaSuelo(k,e,18,92,0,1.4,losa,'paving',.205,5)
 franjaSuelo(k,e,114,128,0,TORRE.frente,losa,'paving',.205,4)
 if(n)k.plano(rect(e,92,36,4.3,.2),p=>k.ras(p,.3),'#9a958b','cement')
 const cebra=eje(punto(e,106.2,4.7),punto(e,106.2,13.5))
 for(let u=.2;u<cebra.l-.3;u+=1.0)k.plano(rect(cebra,u,.55,-2.6,5.2),p=>k.ras(p,.095),'#e8e6dd','paint')
 if(n){
  for(const sg of [-1,1])k.plano(rect(cebra,0,cebra.l,sg*2.7-(sg>0?.18:0),.18),p=>k.ras(p,.096),'#d7b33c','paint')
 }
 if(n===2)for(let u=93;u<126;u+=1.55){
  if(Math.abs(u-106.2)<3.2)continue
  const p=punto(e,u,4.2),y=k.ras(p,.2)
  k.tubo(p,p,y,y+.78,.07,'#eeeeea',6)
  k.tubo(p,p,y+.6,y+.8,.075,'#e46a2a',6)
 }
 yield
 // Tótem de tarifas frente a la torre.
 const t=eje(punto(e,TOTEM.u-.55,TOTEM.v),punto(e,TOTEM.u+.55,TOTEM.v))
 const y=k.ras(punto(t,.55),.2)
 k.bloque(t,.55,0,y,1.1,3.4,.32,rojo)
 if(n){
  // Mirado desde la calle (cara exterior) y desde la torre.
  rotulo(k,t,.55,y+2.1,.98,.98,.17,'placa')
  rotulo(k,t,.55,y+1.5,.98,.25,.17,'tarifa')
  const r=eje(punto(t,1.1),t.a)
  rotulo(k,r,.55,y+2.1,.98,.98,.17,'placa')
 }
 yield
 // Pretil oriental de la rampa del sótano, entre la rampa y el talud de la
 // Carrera 8, con topiarios. La cara interior bajo la rasante va en rampaSotano.
 const m=eje([925.93,-2166.89],[931.32,-2204.86])
 k.cara(m,[[0,k.ras(m.a,-.3)],[m.l,k.ras(punto(m,m.l),-.3)],[m.l,k.ras(punto(m,m.l),1.05)],[0,k.ras(m.a,1.05)]],0,beigeClaro)
 k.cara(eje(punto(m,m.l),m.a),[[0,k.ras(punto(m,m.l),-.3)],[m.l,k.ras(m.a,-.3)],[m.l,k.ras(m.a,1.05)],[0,k.ras(punto(m,m.l),1.05)]],.3,'#c4baa6')
 k.plano(rect(m,0,m.l,-.3,.3),p=>k.ras(p,1.05),'#d3cab8','cement')
 if(n===2)for(let u=2.5;u<m.l-1;u+=5.6)topiaria(k,punto(m,u,-2.2),.75,1)
 yield
}

// Acceso vehicular al sótano por la Carrera 8 norte: OSM 1092756352 y los
// nodos parking_entrance, con el vado, la baranda y el murete vistos en fotos de calle. La rampa corre hacia el sur entre un muro con baranda junto a la vía
// de servicio y el pretil oriental (muro m), y termina en un portal oscuro.
// El tráfico no entra al sótano: el portal es decorativo y está cerrado.
const RAMPA={u0:38,u1:74,portal:77,v0:11.8,v1:16.45,eje:14.2,caida:3}
const VADO={u0:32.5,u1:38,v1:25.4}
// Piso de la rampa: recta entre la cabeza (rasante) y el pie (rasante − 3 m).
function cotasRampa(alt){
 const a=alt(punto(E2,RAMPA.u0,RAMPA.eje))+.21,b=alt(punto(E2,RAMPA.u1,RAMPA.eje))-RAMPA.caida
 return u=>a+(b-a)*Math.min(1,Math.max(0,(u-RAMPA.u0)/(RAMPA.u1-RAMPA.u0)))
}
const enRampa=([u,v])=>u>=RAMPA.u0&&u<=RAMPA.portal&&v>=RAMPA.v0&&v<=RAMPA.v1
const altoVado=v=>v<=22?.215:.215-.12*Math.min(1,(v-22)/(VADO.v1-22))
// Recorte del suelo urbano sobre la rampa (mismo formato que museoTM.descensos).
export const descensos=(()=>{
 const [x,z]=punto(E2,RAMPA.u0,(RAMPA.v0+RAMPA.v1)/2)
 return [{id:celdaOriente,x,z,ux:E2.dx,uz:E2.dz,ancho:RAMPA.v1-RAMPA.v0,largo:RAMPA.portal-RAMPA.u0}]
})()
function* rampaSotano(k){
 const {n}=k,e=E2,{u0,u1,portal,v0,v1}=RAMPA,alt=p=>k.altura(p[0],p[1])
 const piso=cotasRampa(alt),ras=(u,v,y=0)=>k.ras(punto(e,u,v),y)
 const cortes=[u0,44,50,56,62,68,u1,portal]
 // Piso de concreto oscuro, plano en el último tramo frente al portal.
 for(let i=1;i<cortes.length;i++){
  const a=cortes[i-1],z=cortes[i]
  k.plano(rect(e,a,z-a,v0,v1-v0),p=>piso(coord(e,p)[0]),'#58595a','cement')
  if(n===2)k.plano(rect(e,a,z-a,v0+.3,.12),p=>piso(coord(e,p)[0])+.01,'#c9ad48','solid')
 }
 // Muro poniente: cara interior desde el piso, tapa y cara hacia la vía de servicio.
 const fuera=eje(punto(e,portal,v0-.2),punto(e,u0,v0-.2))
 for(let i=1;i<cortes.length;i++){
  const a=cortes[i-1],z=cortes[i]
  k.cara(e,[[a,piso(a)],[z,piso(z)],[z,ras(z,v0,.2)],[a,Math.max(ras(a,v0,.2),piso(a)+.03)]],v0,'#bcb4a2')
  k.cara(fuera,[[portal-z,ras(z,v0-.2,-.2)],[portal-a,ras(a,v0-.2,-.2)],[portal-a,ras(a,v0-.2,.2)],[portal-z,ras(z,v0-.2,.2)]],0,'#c4baa6')
  // Cara interior del pretil oriental: el muro m cubre de la rasante hacia arriba.
  const f=eje(punto(e,z,v1),punto(e,a,v1)),tope=u=>u>=43.6?ras(u,v1,1.05):Math.max(ras(u,v1,.2),piso(u)+.03)
  k.cara(f,[[0,piso(z)],[f.l,piso(a)],[f.l,tope(a)],[0,tope(z)]],0,'#b5ad9b')
 }
 k.plano(rect(e,u0,portal-u0,v0-.2,.2),p=>k.ras(p,.2),'#d0c7b5','cement')
 // Pretil corto en el arranque, donde termina el muro m.
 k.plano(rect(e,u0,43.6-u0,v1,.2),p=>k.ras(p,.2),'#d0c7b5','cement')
 // Portal: hueco oscuro de 4,65 × 2,6 m que mira al norte y dintel de concreto.
 const g=eje(punto(e,portal,v0),punto(e,portal,v1))
 k.cara(g,[[0,piso(portal)],[g.l,piso(portal)],[g.l,ras(portal,v1,-.4)],[0,ras(portal,v0,-.4)]],0,'#141516')
 k.cara(g,[[0,ras(portal,v0,-.4)],[g.l,ras(portal,v1,-.4)],[g.l,ras(portal,v1,.3)],[0,ras(portal,v0,.3)]],-.03,'#9f998e')
 k.plano(rect(e,portal-.03,.45,v0-.2,v1-v0+.4),p=>k.ras(p,.3),'#c9c1b0','cement')
 if(n===2){
  // Baranda tubular de dos tubos sobre el muro poniente.
  const a=punto(e,u0+.3,v0-.1),z=punto(e,portal,v0-.1)
  for(const h of [.7,1.2])k.tubo(a,z,k.ras(a,h),k.ras(z,h),.03,acero,4)
  for(let u=u0+.3;u<=portal;u+=1.6){const p=punto(e,u,v0-.1);k.tubo(p,p,k.ras(p,.2),k.ras(p,1.22),.028,acero,4)}
  // Luces del portal.
  for(const v of [v0+1,v1-1])k.bloque(e,portal-.08,v,ras(portal,v,-.62),.08,.12,.5,'#fff0c4')
 }
 yield
 // Vado de concreto que corta el andén de ladrillo hasta la Carrera 8.
 for(let u=VADO.u0;u<VADO.u1-.01;u+=2.75)k.plano(rect(e,u,2.75,v0,VADO.v1-v0),p=>k.ras(p,altoVado(coord(e,p)[1])),'#aaa59a','cement')
 if(n){
  // Baranda en el borde norte del vado y murete bajo al sur, entre setos.
  const a=punto(e,VADO.u0,v0+1),z=punto(e,VADO.u0,20)
  if(n===2){
   for(const h of [.55,1])k.tubo(a,z,k.ras(a,.2+h),k.ras(z,.2+h),.03,acero,4)
   for(let v=v0+1;v<=20.01;v+=1.4){const p=punto(e,VADO.u0,v);k.tubo(p,p,k.ras(p,.2),k.ras(p,1.22),.028,acero,4)}
  }
  const s=eje(punto(e,VADO.u1+.25,20.5),punto(e,VADO.u1+.25,v1+.2))
  k.cara(s,[[0,k.ras(s.a,-.1)],[s.l,k.ras(punto(s,s.l),-.1)],[s.l,k.ras(punto(s,s.l),.75)],[0,k.ras(s.a,.75)]],0,'#cfc6b4')
  k.cara(eje(punto(s,s.l),s.a),[[0,k.ras(punto(s,s.l),-.1)],[s.l,k.ras(s.a,-.1)],[s.l,k.ras(s.a,.75)],[0,k.ras(punto(s,s.l),.75)]],.25,'#cfc6b4')
  k.plano(rect(s,0,s.l,0,-.25),p=>k.ras(p,.75),'#d6cdbb','cement')
  for(const [u,v,l] of [[VADO.u0-1.6,21.3,2.6],[VADO.u0-1.3,18.8,2]])seto(k,e,u,v,rasMinima(k,e,u,v,l,.9)+.1,l,.85,.9,'#4f6b39')
  // Placa roja genérica de salida de vehículos entre los setos del costado norte, sin texto.
  const p=punto(e,VADO.u0-1.4,22.3),y=k.ras(p,.2)
  k.tubo(p,p,y,y+1.5,.035,'#8f9493',5)
  k.bloque(e,VADO.u0-1.4,22.35,y+1.05,.8,.5,.03,'#b8262d')
 }
 yield
}

// ---------- Datos de celda y colisiones ----------
function cerca(p,margen){
 if(dentro(ANILLO,p))return true
 for(let i=0;i<ANILLO.length;i++){
  const A=V(i),B=V(i+1),dx=B[0]-A[0],dz=B[1]-A[1]
  const t=Math.max(0,Math.min(1,((p[0]-A[0])*dx+(p[1]-A[1])*dz)/(dx*dx+dz*dz)))
  if(Math.hypot(p[0]-A[0]-t*dx,p[1]-A[1]-t*dz)<margen)return true
 }
 return false
}
const terrazaZona=[punto(E4,0,0),punto(E4,58.5,0),punto(E4,58.5,BORDE_ORIENTE),punto(E4,48.5,BORDE_ORIENTE),
 punto(E4,48.5,12.6),punto(E4,0,12.6)]
const escaleraZona=rect(E5,ESCALERA.u1,ESCALERA.u0-ESCALERA.u1,0,ESCALERA.pie)
const rampaJumboZona=rect(E5,RAMPA_JUMBO.pie-.5,RAMPA_JUMBO.fin-RAMPA_JUMBO.pie+1,0,RAMPA_JUMBO.v1+.6)
// Cota absoluta de los suelos propios que no siguen la rasante, o null.
function sueloPropio(alt,p){
 let [u,v]=coord(E4,p)
 if(u>=0&&u<=58.5&&v>=.15&&(v<=MURO_TERRAZA-.3||u>=48.5&&v<=BORDE_ORIENTE))return cotaPlataforma(alt,p)
 ;[u,v]=coord(E5,p)
 // Se solapa 0,3 m con la plataforma: E4 y E5 no son exactamente ortogonales.
 if(u>=ESCALERA.u1&&u<=ESCALERA.u0&&v>=-.3&&v<=ESCALERA.pie){
  const {base,N,h,t}=peldaños(alt)
  return base+Math.min(N,Math.floor((ESCALERA.pie-v)/t)+1)*h
 }
 if(u>=RAMPA_JUMBO.pie&&u<=RAMPA_JUMBO.fin&&v>=0&&v<=RAMPA_JUMBO.v1)return cotaRampaJumbo(alt,p)
 ;[u,v]=coord(E2,p)
 if(enRampa([u,v]))return cotasRampa(alt)(u)
 if(u>=VADO.u0&&u<=VADO.u1&&v>=RAMPA.v0&&v<=VADO.v1)return alt(p)+altoVado(v)
 ;[u,v]=coord(lado(7),p)
 if(u>=5.2&&u<=21.6&&v>=0&&v<=5.8)return alt(p)+EXPLANADA[Math.min(3,Math.max(0,Math.floor((v-2.4)/.6)))]
 for(const [i,u0,u1] of TRAMOS_AV9){
  ;[u,v]=coord(lado(i),p)
  if(u>=u0&&u<=u1&&v>=PASEO.v0&&v<=PASEO.borde)return cotaBorde(alt,i,u,v)
 }
 return null
}
// Altura del peatón sobre el andén de la rasante (0,205 m) en los suelos propios.
export function apoyoSantaAna(x,z){
 const alt=p=>altura(p[0],p[1]),s=sueloPropio(alt,[x,z])
 return s===null?0:s-alt([x,z])-.205
}
// Las vitrinas genéricas de la base de datos de locales quedaban como
// fachadas sueltas frente a muros ciegos. Los locales del predio son interiores.
export function arboladoOnce(celda,d){
 if(!celdasSantaAna.includes(celda))return
 if(d[6])d[6]=d[6].filter(l=>!cerca([l[0]/10,l[1]/10],5))
 d[3]=d[3].filter(([x,z])=>{
  const [u,v]=coord(E2,[x,z])
  const rampa=u>RAMPA.u0-1&&u<RAMPA.portal+1&&v>RAMPA.v0-1&&v<RAMPA.v1+.8
  const vado=u>VADO.u0-1&&u<VADO.u1+1&&v>RAMPA.v0-1&&v<VADO.v1
  return !cerca([x,z],1.2)&&!dentro(terrazaZona,[x,z])&&!dentro(escaleraZona,[x,z])&&!dentro(rampaJumboZona,[x,z])&&!rampa&&!vado
 })
}
function piezas(celda){
 const lista=[]
 if(celda===celdaEdificio){
  const e=lado(7),s=13.4,W=16.4
  for(const u of [s-W/2-1.6,s+W/2+1.6])lista.push([e,u,3,2.6,1.6])
  // Pilastras de la torre que sobresalen de la huella catastral.
  for(const [a,z] of [[TORRE.u0,TORRE.u0+5],[TORRE.u1-4.5,TORRE.u1]])lista.push([E2,(a+z)/2,TORRE.frente/2,z-a,TORRE.frente])
  // Barandas de la rampa de Jumbo: exterior, interior y cierre del rellano.
  const R=RAMPA_JUMBO
  lista.push([E5,(R.pie+R.fin)/2,R.v1-.08,R.fin-R.pie,.1])
  lista.push([E5,(R.pie+R.rellano)/2,.2,R.rellano-R.pie,.1])
  lista.push([E5,R.fin-.08,(.2+R.v1-.08)/2,.1,R.v1-.28])
 }
 if(celda===celdaOriente){
  lista.push([E4,(9+48.5)/2,MURO_TERRAZA,39.5,.3])
  // Contención de la plataforma y mejillas de la escalera de la Calle 110.
  lista.push([E5,(ESCALERA.u0-.3)/2,-.12,-.3-ESCALERA.u0,.25])
  lista.push([E4,53.5,BORDE_ORIENTE-.12,10,.25])
  lista.push([E4,48.62,(MURO_TERRAZA+BORDE_ORIENTE)/2,.25,BORDE_ORIENTE-MURO_TERRAZA])
  for(const u of [ESCALERA.u0,ESCALERA.u1])lista.push([E5,u,ESCALERA.pie/2,.2,ESCALERA.pie])
  lista.push([E2,TOTEM.u,TOTEM.v,1.1,.32])
  for(let u=7;u<46;u+=6.8)lista.push([E4,u,1.6,.84,.84])
  const m=eje([925.93,-2166.89],[931.32,-2204.86])
  lista.push([m,m.l/2,-.15,m.l,.3])
  // Muro poniente de la rampa del sótano y portal cerrado.
  lista.push([E2,(RAMPA.u0+RAMPA.portal)/2,RAMPA.v0-.1,RAMPA.portal-RAMPA.u0,.2])
  lista.push([E2,RAMPA.portal+.2,(RAMPA.v0+RAMPA.v1)/2,.4,RAMPA.v1-RAMPA.v0])
  lista.push([E2,VADO.u1+.125,(RAMPA.v1+20.7)/2,.25,20.3-RAMPA.v1])
 }
 return lista
}
export function murosInstitucionales(celda,guardar){
 for(const [e,u,v,l,w] of piezas(celda))guardar(...punto(e,u,v),l,w,Math.atan2(e.dz,e.dx))
}

export function* dibujar(b,t,n,d,altura,T,mats){
 if(!celdasSantaAna.includes(t.id))return
 if(n)prepararMarca(T,mats)
 const k=taller(b,altura,T,n)
 if(t.id===celdaEdificio){
  if(!d[1].some(([id])=>id===predioSantaAna))return
  yield* calle110(k)
  yield* bloqueJumbo(k)
  yield* avenida9(k)
  yield* puntaNorte(k)
  yield* torreOriental(k)
  yield* costadoOriental(k)
  yield* cubiertas(k,n)
  if(n){
   yield* andenesCalle110(k)
   yield* rampaJumbo(k)
   yield* bordeAvenida9(k)
  }
 }
 if(t.id===celdaOriente&&n){
  yield* terraza(k)
  yield* frenteTorre(k)
  yield* rampaSotano(k)
 }
}
