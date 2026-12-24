// Sitios de justicia: complejo judicial de Paloquemao. Sólo exteriores, lo que se ve desde la calle.
// Trazado en justiciaDatos.js; piezas de clinicasPiezas.js.
import {rect,cara,tapa,dentroDe,ventanal,trazo,escribe,seco,arco,lad,con,sol,vid} from './clinicasPiezas.js'
import {instanciarAutos} from './autosQuietos.js'
import {autoReal} from './autosReales.js'
import {explanada} from './predioPolicia.js'
import {tools} from './parquesSalitre.js'
import {cupo} from './cupos.js'
import {prepararCelda} from './cerramientos.js'
import {pq,paloquemao,huellasPq,carrosPq,pilaresPq,cercosPq,cercosServicios,murosDe,filasPq,pisosPq,mo,modelo,huellasMo,cercosMo,pilaresMo,pi,picota,huellasPi,acceso,oficinas,patio,reja,gajos,pilaresPi,cercosPi} from './justiciaDatos.js'
const {PI,max,min,round,hypot}=Math
const letras={...seco,J:[.56,[[.46,1],[.46,.28],...arco(.27,.26,.19,.26,0,-170,6)]]}
const PANEL=0xb4b2a8
// Cara con las ventanas del sombreador de fachadas (edificios.js): dos triángulos.
function piel(k,y,H,c,acabado,e=3.6){
 const P=max(1,min(15,round((H-max(0,y))/e))),u=2*1024+256+128,v=P*512+(8+acabado)*16+.25,B=max(1,round(k.L/3.2))
 k.b.face('urbano',[k.P(0,y,0),k.P(k.L,y,0),k.P(k.L,H,0),k.P(0,H,0)],c,[u,v,u+B,v,u+B,v+P,u,v+P])
}
// Volumen rectangular. caras, una letra por lado (d0, s1, d1, s0): f fina hacia la calle, F fina sobre muro ciego,
// v ventanas de una pieza, c ciega, - tapada. Lejos de la cámara nada es fino.
function masa(C,q,[s0,d0,s1,d1],y,H,[m,c],techo,caras,f){
 const r=rect(q,s0,d0,s1,d1)
 for(let i=0;i<4;i++){
  const t=caras[i];if(t==='-')continue
  const k=cara(C,r[(i+1)%4],r[i]);k.b=C.b
  if(t==='v'||t==='f'&&C.n<2){piel(k,y,H,c,m===lad?0:2);continue}
  k.pa(m,c,0,y,k.L,H-y)
  if(C.n===2&&(t==='f'||t==='F'))f?.(k,i)
 }
 if(techo)tapa(C,r,H-.02,con,techo)
}
// Pilar o parteluz visto de frente: frente y dos costados.
function aleta(k,m,c,x,y,w,h,d){
 k.pa(m,c,x,y,w,h,d)
 k.li(m,c,[[x,y,0],[x,y,d],[x,y+h,d],[x,y+h,0]]);k.li(m,c,[[x+w,y,d],[x+w,y,0],[x+w,y+h,0],[x+w,y+h,d]])
}
const cinta=(k,x,y,w,h,px=1.8,c=0x66757b,perfil=0xa7aba8)=>ventanal(k,x,y,w,h,.05,c,px,h,perfil)

// Cerramiento con el material calculado de cerramientos.js («cerca»): barrotes 0, malla 1, riel 2, concertina 6 y poste 8.
// Se dibuja aquí y no por datos para que a media distancia y de lejos sea un paño por tramo. Con id, sólo lo de esa celda:
// los tramos de 40 m se reparten igual en los tres niveles.
function* cerco({b,n},q,lista,id){
 const velo=(tipo,c,A,B,L,y0,y1)=>{const v=tipo*16;b.face('cerca',[[A[0],y0,A[1]],[B[0],y0,B[1]],[B[0],y1,B[1]],[A[0],y1,A[1]]],c,[32,v,32+L,v,32+L,v+y1-y0,32,v+y1-y0])}
 for(const [tipo,h,z,c,cz,...r] of lista)for(let i=1;i<r.length;i++){
  const muro=tipo.startsWith('muro'),a=q(...r[i-1]),e=q(...r[i]),L=hypot(e[0]-a[0],e[1]-a[1]),u=(e[0]-a[0])/L,w=(e[1]-a[1])/L,N=Math.ceil(L/40),l0=L/N
  for(let t=0;t<N;t++){
   if(id&&deCelda(a[0]+u*l0*(t+.5),a[1]+w*l0*(t+.5))!==id)continue
   const M=Math.ceil(l0/[40,20,7.5][n]),l=l0/M,alto=muro?h:z,co=muro?c:cz,mat=muro?con:sol,gr=.1
   for(let j=0;j<M;j++){
    const s=t*l0+j*l,A=[a[0]+u*s,a[1]+w*s],B=[A[0]+u*l,A[1]+w*l]
    // Zócalo o muro: de lejos una lámina; de cerca, cuerpo con tapa.
    const lado=(f,c,y0,y1,m,g=gr)=>{const P=[A[0]-w*g*f,A[1]+u*g*f],Q=[B[0]-w*g*f,B[1]+u*g*f],[x,y]=f>0?[P,Q]:[Q,P];b.face(m,[[x[0],y0,x[1]],[y[0],y0,y[1]],[y[0],y1,y[1]],[x[0],y1,x[1]]],c,[0,y0/3,l/3,y0/3,l/3,y1/3,0,y1/3])}
    if(n||muro)for(const f of [-1,1])lado(f,co,-.4,alto,mat)
    if(n===2){const P=(p,f)=>[p[0]-w*gr*f,alto,p[1]+u*gr*f];b.face(mat,[P(A,1),P(B,1),P(B,-1),P(A,-1)],co,[0,0,l/3,0,l/3,.1,0,.1])}
    if(muro){
     if(n&&z)for(const f of [-1,1])lado(f,cz,-.4,z,sol,.12)
     if(n&&tipo==='muroPuas')velo(6,0xb9bdbd,A,B,l,h-.02,h+.5)
     if(n===2&&tipo==='muro')for(let k=0;k<3;k++){const v=(k+.5)*l/3;b.box(con,0xc9c8c0,A[0]+u*v,(h-.2)/2,A[1]+w*v,.26,h+.3,.26,Math.atan2(w,u))}
     continue
    }
    velo(tipo==='malla'?1:0,c,A,B,l,n?z:-.1,h)
    if(n===2){velo(2,c,A,B,l,h-.3,h-.05);velo(2,c,A,B,l,z,z+.25)
     for(let k=0;k<3;k++){const v=k*l/3,x=A[0]+u*v,y=A[1]+w*v;b.face('cerca',[[x-.22*u,0,y-.22*w],[x+.22*u,0,y+.22*w],[x+.22*u,h+.05,y+.22*w],[x-.22*u,h+.05,y-.22*w]],c,[5.28,128,5.72,128,5.72,128+h,5.28,128+h])}}
   }
   yield
  }
 }
}
// Piso pavimentado sobre el terreno, en cuadros grandes.
function* losa({b,altura,T,n},q,[s0,d0,s1,d1],h,c,m,paso=0){
 const t=tools(b,altura,T,n)
 if(n===2&&!paso){yield* explanada(t,rect(q,s0,d0,s1,d1),h,c,m);return}
 const p=n===2?paso:22,N=max(1,round((s1-s0)/p)),M=max(1,round((d1-d0)/p)),e=(s1-s0)/N,f=(d1-d0)/M
 for(let i=0;i<N;i++)for(let j=0;j<M;j++)b.face(m,rect(q,s0+i*e,d0+j*f,s0+(i+1)*e,d0+(j+1)*f).reverse().map(p=>[p[0],h+t.cota(p),p[1]]),c,[0,0,e/2,0,e/2,f/2,0,f/2])
 yield
}

// ---------- Paloquemao ----------
const OCRE=0xa08a66,GRIS=0xb3aea0,PARDO=0x927c62,CLARO=0xc6c1b3,BLANCO=0xe6e8e6,PIEDRA=0xcdb283,ROJO=0xb4583f,CUBIERTA=0x8b8d8b,PLOMO=0x55707c
// Barra de dos pisos sobre arcada: piso alto en voladizo, columnas con cartela y mezanine de ventanas.
function* barra(C,[s0,d0,s1,d1]){
 const H=8.7,Y=4.4,v=2.7
 if(C.n<2){masa(C,pq,[s0,d0,s1,d1],-.4,H,[con,OCRE],CUBIERTA,'cvvv');return}
 masa(C,pq,[s0,d0,s1,d1-v],-.4,Y,[con,OCRE],null,'cFFF',(k,i)=>{
  if(i!==2){cinta(k,2,2.9,k.L-4,1,2.6);return}
  k.pa(con,0x8f7a58,0,-.1,k.L,.95,.03);cinta(k,.4,2.95,k.L-.8,1.05,2.3,0x5c6a6e,0x8d8a7c)
  k.pa(sol,0x3a352e,k.L*.52,-.1,2.6,2.9,.06)
 });yield
 masa(C,pq,[s0,d0,s1,d1],Y,H,[con,OCRE],CUBIERTA,'cFFF',(k,i)=>{
  if(i!==2){cinta(k,1.2,6.4,k.L-2.4,1.35,2.2);return}
  const N=round(k.L/6.8),e=k.L/N
  k.li(con,0x7c6a4d,[[0,Y,-v],[k.L,Y,-v],[k.L,Y,0],[0,Y,0]])
  for(let j=0;j<N;j++){
   cinta(k,j*e+.5,6.35,e-1,1.4,1.9,0x84949a,0xd4d6d2)
  }
  for(let j=0;j<=N;j++){
   const x=max(0,min(k.L-.5,j*e-.25));aleta(k,con,0x937e5b,x,-.4,.5,H+.4,.12)
   k.li(con,0x7c6a4d,[[x+.5,-.4,-.55],[x,-.4,-.55],[x,Y,-.55],[x+.5,Y,-.55]])
   k.li(con,0x857150,[[x,-.4,-.55],[x,-.4,0],[x,Y,0],[x,Y,-.55]]);k.li(con,0x857150,[[x+.5,-.4,0],[x+.5,-.4,-.55],[x+.5,Y,-.55],[x+.5,Y,0]])
   if(j)k.li(con,0x937e5b,[[x,Y-1.1,0],[x,Y,0],[x-1.1,Y,0]]);if(j<N)k.li(con,0x937e5b,[[x+.5,Y-1.1,0],[x+1.6,Y,0],[x+.5,Y,0]])
  }
 });yield
}
function* torre(C){
 const H=37.6,n=C.n,[s0,d0,s1,d1]=paloquemao.torre
 // Caras largas: antepechos, cinta de vidrio por piso y parteluces de arriba abajo.
 if(n<2){masa(C,pq,paloquemao.torre,-.4,H,[con,GRIS],CUBIERTA,'cvcv');masa(C,pq,[89.7,-38,97,-27],-.4,36,[con,CLARO],CUBIERTA,'cc-c');masa(C,pq,[97,-38,101.5,-27],-.4,31.5,[con,CLARO],CUBIERTA,'cc--')
  masa(C,pq,[89.7,-9,100.2,0],-.4,35.5,[con,CLARO],CUBIERTA,'cccc');masa(C,pq,[89.7,0,100.2,18.2],-.4,8.7,[con,OCRE],CUBIERTA,'cvc-');return}
 masa(C,pq,paloquemao.torre,-.4,H,[con,GRIS],CUBIERTA,'FFFF',(k,i)=>{
  if(i%2){
   // Lado norte (3) y sur (1): el sur queda tapado en parte por los fosos.
   for(const [x0,x1] of i===1?[[1.4,17.6],[27.4,44.6]]:[[1.4,k.L-1.4]]){
   const N=round((x1-x0)/1.5),e=(x1-x0)/N
   k.pa(sol,0x373a3a,x0,.1,x1-x0,3.6,.03);cinta(k,x0,5,x1-x0,2,2.9,0x71838a,0xc9c9c2)
   for(let j=0;j<9;j++){const y=9.4+j*3;k.pa(vid,j%3?0x6b7a80:0x8b999d,x0,y,x1-x0,1.55,.05)}
   for(let j=0;j<=N;j++)aleta(k,con,0xc1baa9,x0+j*e-.1,8.4,.2,H-9.6,.42)
   }
   aleta(k,con,CLARO,0,-.4,1.3,H+.4,.5);aleta(k,con,CLARO,k.L-1.3,-.4,1.3,H+.4,.5);k.cu(con,CLARO,1.3,H-1.2,k.L-2.6,1.2,0,.5)
  }else{
   // Testeros: paño pardo entre dos machones claros y, al centro, la ranura de parteluces.
   k.pa(con,PARDO,.9,-.4,k.L-1.8,H-.6,.02);const a=k.L*.36,w=k.L*.28
   for(let j=0;j<9;j++)k.pa(vid,0x5f6d73,a,9.4+j*3,w,1.5,.05);k.pa(sol,0x5d5243,a,8.8,w,27.4,.035)
   for(let j=0;j<=8;j++)aleta(k,con,0xb7a78c,a+j*w/8-.07,8.4,.14,H-10,.4)
   cinta(k,a-.6,5.2,w+1.2,1.2,1.2,0xb4c2c6);if(!i)cinta(k,a-.6,.5,w+1.2,2.3,1.9,0x8c9ea6)
   for(const y of [13,19.6,26.2,32.8])k.pa(sol,0xc5b9a4,1,y,k.L-2,.05,.045)
  }
 });yield
 // Fosos de escaleras y ascensores: concreto claro con ventanas apaisadas por piso.
 const foso=(k,i)=>{if(i)return
  for(let j=0;j<8;j++)k.pa(vid,0x5d6b70,k.L*.3,4.6+j*3.55,k.L*.5,1.05,.04)
 }
 masa(C,pq,[89.7,-38,97,-27],-.4,36,[con,CLARO],CUBIERTA,'Fc-c',(k,i)=>{foso(k,i);for(const y of [32.2,34.3])for(let j=0;j<5;j++)k.pa(sol,0x4a4c4a,2+j*.75,y-.4,.3,.9,.03)})
 masa(C,pq,[97,-38,101.5,-27],-.4,31.5,[con,CLARO],CUBIERTA,'ccc-')
 masa(C,pq,[89.7,-9,100.2,0],-.4,35.5,[con,CLARO],CUBIERTA,'cFcc',k=>{for(let j=0;j<7;j++)k.pa(vid,0x5d6b70,1.2,9+j*3.55,1.1,1.6,.04)});yield
 masa(C,pq,[89.7,-27,96.4,-9],-.4,4.6,[con,GRIS],CUBIERTA,'cv--');masa(C,pq,[89.7,0,100.2,18.2],-.4,8.7,[con,OCRE],CUBIERTA,'-cF-',k=>cinta(k,.8,6.35,k.L-1.6,1.4,1.9));yield
 // Antenas de la cubierta.
 {const k=cara(C,pq(s0+3,d0),pq(s0+3,d1));for(const [x,h] of [[6,7],[24,5],[43,8]])k.va(0x8d9294,[x,H,0],[x,H+h,0],.05,4)}
 // Pérgola de la entrada: cubierta parda sobre perfiles negros, detrás de la reja.
 const f=cara(C,pq(56,22.6),pq(75.4,22.6))
 f.li(sol,0x6b5648,[[0,3.7,0],[19.4,3.7,0],[19.4,4,-14.5],[0,4,-14.5]]) // «solid» se ve por las dos caras
 f.pa(sol,0x26282a,0,3.5,19.4,.28,.02);for(let x=.2;x<19.4;x+=4.75){for(const d of [-.1,-7.3])f.va(0x26282a,[x,0,d],[x,3.7,d],.06,4);f.va(0x26282a,[x,3.62,-.1],[x,3.9,-14.4],.05,4)}
 yield
}
function* paloquemaoOriente(C0){
 const {b,n,altura,T,mats}=C0,C={...C0,base:altura(...pq(80,-5))},c=paloquemao,M=(r,y,H,m,t,v,f)=>masa(C,pq,r,y,H,m,t,v,f)
 yield* barra({...C0,base:altura(...pq(30,20))},c.barraNorte);yield* barra({...C0,base:altura(...pq(136,20))},c.barraSur);yield* torre(C)
 M([-4,.2,67.2,7.4],-.4,4.6,[con,OCRE],PLOMO,'fc-c',k=>cinta(k,1,.9,k.L-2,2.2,3.4))
 // Bloque blanco de cuatro pisos y el pasillo techado de su patio.
 M(c.blanco,-.4,14.2,[con,BLANCO],PLOMO,'Fvvv',k=>{
  k.pa(sol,0x44494b,.3,-.1,k.L-.6,1.9,.03)
  for(const y of [3.6,7.1,10.6]){cinta(k,.6,y,k.L-1.2,1.35,3.2,0x5c696e,0xd0d3d1);k.cu(con,BLANCO,0,y-.75,k.L,.5,0,.35)}
 });M([104.6,-2.2,157.1,-.2],-.4,3.2,[con,BLANCO],PLOMO,'cccc');yield
 // Portería de la Carrera 27: caseta de concreto que se abre hacia arriba, con su tablero azul.
 M([16.8,-39.9,21.3,-36.4],-.4,3.4,[con,OCRE],null,'FcFc',(k,i)=>{k.pa(sol,0x2b2c2c,i?1.4:.5,0,1.1,2.2,.03)})
 M([16.2,-40.1,21.9,-35.8],3.4,5.9,[con,0xa9936f],CUBIERTA,'FFFF',(k,i)=>{k.pa(vid,0x3f4c52,.8,4.2,k.L-1.6,1,.03);if(!i)k.li(con,0x7c6a4d,[[0,3.4,-4.3],[k.L,3.4,-4.3],[k.L,3.4,0],[0,3.4,0]])})
 if(n){const k=cara(C,pq(16.4,-39.5),pq(21.6,-39.5));k.bo(sol,0x33507f,.4,5.9,4.4,.95,0,.12);const g=cara(C,pq(21.6,-39.5),pq(16.4,-39.5));g.pa(sol,0x33507f,.4,5.9,4.4,.95,.13)}
 M([173.7,9.4,176.6,18.3],-.4,2.8,[con,CLARO],CUBIERTA,'cccc');M([172.1,-38,176.4,-34.5],-.4,2.8,[con,BLANCO],CUBIERTA,'cccc')
 M([59.7,47.7,66.2,51.7],-.2,2.7,[sol,0xc9cdcd],0xd2d5d5,'FcFF',k=>{if(n===2)for(let x=1.2;x<k.L;x+=1.2)k.pa(sol,0xa5abab,x,0,.05,2.6,.02)});M([103.6,99.4,107.7,105.2],-.4,2.8,[con,PIEDRA],CUBIERTA,'cccc');yield
 // Edificio de piedra amarilla de la Carrera 28.
 const D={...C0,base:altura(...pq(110,58))},K=(r,H,v,f)=>masa(D,pq,r,-.4,H,[con,PIEDRA],CUBIERTA,v,f),marcos=(k,x0,x1,w,paso,pisos)=>{for(let j=0;j<pisos;j++)for(let x=x0;x+w<=x1+.01;x+=paso){k.pa(sol,0x50493c,x-.06,1.1+j*3.5,w+.12,1.75,.03);k.pa(vid,0x59666a,x,1.16+j*3.5,w,1.6,.05)}}
 K(c.piedra[0],7.4,'fv-f',(k,i)=>{const y=[.9,4.3];for(const v of y){k.pa(sol,0x4a473f,.6,v,k.L-1.2,1.9,.03);cinta(k,.6,v,k.L-1.2,1.9,1.25,0x4f5c61,0xe0d3b4)}k.cu(sol,0xe9ebea,-.3,7.1,k.L+.6,.28,0,.8)})
 K(c.piedra[1],14.2,'f-vc',k=>marcos(k,.9,k.L-.8,2.2,2.8,4));K(c.piedra[2],14.2,'-vcf',k=>marcos(k,1,k.L-1,2.2,3.6,4));yield
 K(c.piedra[3],17.8,'FFcF',(k,i)=>{if(i){marcos(k,1.4,k.L-1,1.6,3,5);return}marcos(k,1.6,7,2.2,2.9,4);marcos(k,9.6,k.L-1,2.4,3,5);k.pa(sol,0x3c3528,7.6,.2,1.2,16.6,.03)});yield
 // Plazoleta de baldosa naranja con su retícula y el círculo de la mitad.
 const t=tools(b,altura,T,n)
 if(n){yield* losa(C0,pq,[5,-37.5,66.8,0],.2,0xc48a70,'pavers');for(const p of pisosPq)yield* losa(C0,pq,p,.19,0xb3b3b7,'road')}
 yield* cerco(C0,pq,cercosPq)
 if(n===2)for(const [i,q] of cajones.entries()){t.strip(...q.raya,.1,.215,0xdcd9cf,'solid',true);if(i%12===11)yield}
 if(n===2){
  for(let s=12;s<66;s+=7.7){t.strip(pq(s,-37.3),pq(s,-.2),.16,.225,0x7d5a4c,'solid',true)}for(let d=-30;d<-2;d+=7.4)t.strip(pq(5.2,d),pq(66.6,d),.16,.225,0x7d5a4c,'solid',true)
  const o=pq(22,-20);t.ground(Array.from({length:14},(_,i)=>[o[0]+2.4*Math.cos(i*PI/7),o[1]+2.4*Math.sin(i*PI/7)]),.24,0x5a4b45,'solid',true);yield
 }
 // Vallas de la Fiscalía: tablero azul con la pieza amarilla, sobre burros amarillos y negros.
 if(n===2)for(let i=0;i<9;i++){
  const s=1+i*4.6,a=pq(s,29.6),e=pq(s+1.3,29.6),z={...C0,base:altura(...a)}
  for(const k of [cara(z,a,e),cara(z,e,a)]){
   k.pa(sol,0x1f4f9c,.08,.35,1.14,.8,.03);k.pa(sol,0xf2c21c,.36,.63,.58,.24,.04);k.pa(sol,0xf2c21c,.53,.46,.24,.58,.042)
  }
  const k=cara(z,a,e);for(const x of [0,1.3]){k.va(0xe0b41f,[x,0,-.35],[x,1.25,0],.025,3);k.va(0x26282a,[x,0,.35],[x,1.25,0],.025,3)}k.va(0x26282a,[0,1.25,0],[1.3,1.25,0],.025,3)
 }
 if(n===2&&b.g){const l=cuposPq.filter(q=>autoReal(q.modelo,false)).map(q=>[q.x,q.z,q.a,.2,q.modelo,q.color,0,q]);if(l.length)yield* instanciarAutos(b,T,mats,altura,l,n,null,'Justicia')}
}
// Centro de Servicios Judiciales: ladrillo de cinco pisos con sus refuerzos negros en K y el ala de la Calle 17A.
function* paloquemaoOccidente(C0){
 const {n,altura}=C0,C={...C0,base:altura(...pq(10,150))},c=paloquemao.ladrillo,M=(r,H,v,f)=>masa(C,pq,r,-.4,H,[lad,ROJO],0x74777a,v,f)
 const hueco=(k,x,y,w,h,px=1.6)=>{ventanal(k,x,y,w,h,.05,0x8ea1a8,px,h,0x2b2d2f);k.pa(sol,0x3a302b,x-.05,y-.16,w+.1,.14,.06)}
 const refuerzo=(k,x,w,H)=>{
  for(const u of [x,x+w])k.cu(sol,0x232527,u-.17,0,.34,H,.1,.42)
  for(let j=0;j<4;j++){const y=1.9+j*3.5,m=x+w/2;k.cu(sol,0x232527,x,y+1.4,w,.34,.12,.4);trazo(k,[[x+.1,y-1.8],[m,y+1.35]],.32,0x2b2d30,.38);trazo(k,[[x+w-.1,y-1.8],[m,y+1.35]],.32,0x2b2d30,.38)}
 }
 M(c[0],17.4,'fF-v',(k,i)=>{
  if(i===1){for(let j=0;j<4;j++)hueco(k,1.6,4.6+j*3.35,k.L-3,1.35);refuerzo(k,4.6,4.6,14.6);return}
  // De izquierda a derecha: machón, puerta, ventanas, ventanal de la escalera y machón saliente.
  k.cu(lad,ROJO,0,-.4,2,17.8,0,.35)
  for(let j=0;j<5;j++)for(let q=0;q<5;q++){if(!j&&!q)continue;hueco(k,2.5+q*5.1,(j?1.2:1)+j*3.35,4.6,j?1.35:1.6,1.15)}
  k.pa(sol,0x2c2d2e,2.4,0,4.6,2.6,.04);ventanal(k,2.7,.05,4,2.4,.06,0x5b6a6e,1.3,2.4,0x8b9092)
  k.bo(sol,0xc3c6c6,3.4,2.95,3.1,.95,.02,.12);escribe(k,'Centro',3.6,3.4,1.9,.36,.075,0x2f5f95,.14,letras);escribe(k,'de Servicios Judiciales',3.6,3.1,2.7,.16,.03,0x4d5a63,.14,letras)
  refuerzo(k,7.6,4.9,14.6);refuerzo(k,20.6,4.9,14.6)
  ventanal(k,28.4,2.2,5.2,13.2,.08,0x8c9ca6,1.3,1.65,0x33383b);k.cu(lad,ROJO,34,-.4,2.6,17.9,0,.7);for(let j=1;j<5;j++)hueco(k,38,1.2+j*3.35,2.4,1.35,1.2)
  for(let j=0;j<4;j++)k.bo(con,0xb9b5aa,2.2,-.2,5.4,.14*(4-j)+.2,0,.3*(j+1))
 });yield
 M(c[1],8.6,'-fvv',k=>{
  const N=9,e=k.L/N
  for(let j=0;j<N;j++){const x=j*e;if(j%3===2){k.cu(lad,0xa04e38,x,-.4,2.4,9,0,.25);k.pa(sol,0x292a2b,x+3.2,.1,2.4,2.9,.05);hueco(k,x+3,5.6,e-3.6,1.5);continue}hueco(k,x+.5,1.4,e-1,1.9,2.2);hueco(k,x+.5,5.6,e-1,1.5,2.2)}
  k.cu(con,0xd8d3c6,0,4.15,k.L,.3,0,.18);k.cu(con,0xb8b2a4,0,8.35,k.L,.28,0,.14)
 });M(c[2],7.6,'-c-v');M(c[3],7.6,'--vv');M(c[4],7.2,'fvvv',k=>{for(const y of [1.3,4.7])for(let x=.8;x+3<k.L;x+=4.3)hueco(k,x,y,3.4,1.5);k.cu(con,0xb8b2a4,0,6.95,k.L,.28,0,.14)});M(c[5],7.2,'c--v');M(c[6],7.2,'v-vc');yield
 yield* cerco(C0,pq,cercosServicios)
}

// ---------- Cárcel La Modelo: exterior visto desde la Carrera 56 ----------
function* modeloMuros(C,id){yield* cerco(C,mo,cercosMo,id)}
function* modeloVolumenes(C0){
 const C={...C0,base:C0.altura(...mo(130,100))}
 for(const v of modelo.volumenes)masa(C,mo,v.slice(0,4),-.4,v[4],[con,0xc9c8c0],0x8a8b88,C.n?'vvvv':'cccc')
 // Prado entre el muro y los volúmenes, en cuadros grandes: como zona de la cuadra pesaba ocho veces más.
 if(C.n)yield* losa(C0,mo,[7,46,258.5,221],.17,0x99d49d,'grass',12)
 yield
}
// Cubierta a dos aguas con la cumbrera a lo largo de d; los hastiales quedan en los lados d0 y d1.
function dosAguas(C,q,[s0,d0,s1,d1],H,R,m,c,techo){
 const m0=(s0+s1)/2
 for(const [a,e] of [[s1,d0],[s0,d1]]){const k=cara(C,q(a,e),q(a===s1?s0:s1,e)),L=k.L;k.li(m,c,[[0,H,0],[L,H,0],[L/2,H+R,0]])}
 for(const s of [s0,s1]){const k=s===s1?cara(C,q(s1,d1),q(s1,d0)):cara(C,q(s0,d0),q(s0,d1)),l=(s1-s0)/2;k.li(con,techo,[[-.4,H,.3],[k.L+.4,H,.3],[k.L+.4,H+R,-l],[-.4,H+R,-l]])}
 return m0
}
function* modeloFrente(C0){
 const {n,altura}=C0,C={...C0,base:altura(...mo(172,1))},A={...C0,base:altura(...mo(210,15))},F=1
 // Portería: dos cuerpos de piedra gris con junta oscura, portón negro y cercha de tubos encima.
 for(const [i,r] of modelo.piedra.entries())masa(C,mo,r,-.3,i?3.5:3.9,[con,0x8f8c90],0x77787a,'FcFc',(k,l)=>{
  if(l)return
  k.pa(sol,0x2c2d30,0,-.2,k.L,.75,.02);k.pa(sol,0x3a3b3e,0,1.75,k.L,.09,.02);for(let x=1.4;x<k.L-.3;x+=1.4)k.pa(sol,0x7d7b80,x,.55,.03,3,.015)
  if(!i){k.pa(sol,0x2b3034,3.6,1.15,1,1.3,.03);k.pa(sol,0xe5e7e6,1.2,1.05,.75,1.1,.03)}
 })
 // Vista desde la calle, x crece hacia el norte (menor s).
 const f=cara(C,mo(176,F),mo(171,F))
 f.bo(sol,0x1f2123,0,-.1,5,3.7,-.5,-.35);if(n<2)return
 for(let x=.8;x<5;x+=.8)f.pa(sol,0x2f3235,x,0,.05,3.5,-.33)
 f.pa(sol,0xe9ebea,2.2,2.1,.42,.6,-.32);trazo(f,arco(2.41,2.48,.13,.13,0,360,10),.035,0xc02a2e,-.3)
 {const g=cara(C,mo(181.4,F),mo(168,F)),t=(a,b,r=.05)=>g.va(0x202224,a,b,r,4)
  for(const d of [.2,-1])for(const y of [4.15,4.75])t([0,y,d],[13.4,y,d]);for(let x=0;x<13.4;x+=1.68)t([x,4.15,.2],[x+1.68,4.75,.2],.03);for(const x of [.1,5.2,10.6,13.3]){t([x,3.4,-.4],[x,4.15,.2]);t([x,4.75,.2],[x,4.75,-1])}}
 // Banderas: Bogotá, Colombia y la azul de la institución.
 for(const [s,b] of [[177.4,[[.5,0xf0c419],[.5,0xc22a2e]]],[174.6,[[.5,0xf0c419],[.25,0x24479b],[.25,0xc22a2e]]],[171.6,[[1,0x27356b]]]]){
  const g=cara(C,mo(s,F+2.2),mo(s-1.7,F+2.2));g.va(0xc9cccc,[0,3.4,0],[0,6.7,0],.03,5);let y=6.6;for(const [h,c] of b){g.li(sol,c,[[.03,y-h,0],[1.5,y-h-.12,.12],[1.5,y-.12,.12],[.03,y,0]]);y-=h}}
 yield
 // Ventanilla de encomiendas con su visera azul de lámina.
 {const k=cara(A,mo(276.8,F-.12),mo(274,F-.12));k.pa(sol,0x8f9290,0,0,2.8,2.7,.01);k.pa(sol,0x24282a,.55,1,1.6,.9,.02);k.cu(con,0xd9d9d3,.4,.86,1.9,.1,0,.3)
 k.li(sol,0x63b7dc,[[-.1,2.35,.75],[2.9,2.35,.75],[2.9,3.05,0],[-.1,3.05,0]]);for(let x=.3;x<2.9;x+=.45)k.pa(sol,0x4c9cc2,x,2.27,.05,.1,.76)}
 yield
}
function* modeloAsoma(C0){
 const {n,altura}=C0,A={...C0,base:altura(...mo(215,15))}
 masa(A,mo,modelo.bodega,-.4,6,[lad,0xa8614a],null,n?'FcFc':'cccc',k=>{for(let x=0;x<=k.L;x+=k.L/4)k.pa(con,0xb9b4a8,max(0,x-.15),-.2,.3,6.2,.03)});dosAguas(A,mo,modelo.bodega,6,1.5,lad,0xa8614a,0x6b5148)
 masa(A,mo,modelo.gris,-.4,9.6,[con,0xb7bab4],null,n?'FFcF':'cccc',(k,i)=>{for(const y of i?[4.9,7.4]:[7.4])for(let x=.8;x+1.5<k.L;x+=2.05){k.pa(sol,0x3f4a4e,x,y,1.5,1.35,.03);k.pa(sol,0xc9ccc7,x+.72,y,.07,1.35,.04)}});dosAguas(A,mo,modelo.gris,9.6,1.5,con,0xb7bab4,0x8d8f8c);yield
}

// ---------- La Picota: entrada de la Avenida Caracas y volúmenes generales ----------
// Volumen de planta libre: todas sus caras de una pieza, con las ventanas del sombreador.
function cuerpo(C,r,y,H,c,techo,liso=false){
 const giro=r.reduce((s,[x,z],i)=>{const [u,v]=r[(i+1)%r.length];return s+x*v-z*u},0)<0
 for(let i=0;i<r.length;i++){const a=r[i],e=r[(i+1)%r.length],k=giro?cara(C,a,e):cara(C,e,a);k.b=C.b;if(liso)k.pa(con,c,0,y,k.L,H-y);else piel(k,y,H,c,2,3.3)}
 tapa(C,r,H-.02,con,techo)
}
function* picotaPabellones(C0){
 const C={...C0,base:C0.altura(-60,15870)}
 for(const r of picota.altos){cuerpo(C,r,-.6,26.5,0xd5ccb6,0xe2e4e3);if(C.n)yield}
 cuerpo(C,picota.eje,-.6,23,0xbfb7a4,0xc9ccca);cuerpo(C,picota.vestibulo,-.6,11,0xbfb7a4,0xdfe2e1);yield
}
function* picotaEntrada(C0){
 const {n,altura,b,T}=C0,G=[con,0xbdb7a6]
 if(!n){masa({...C0,base:altura(...acceso(9,6))},acceso,[1,1,17,11.5],-.4,5,G,0xe6e8e7,'cccc');masa({...C0,base:altura(...oficinas(18,3))},oficinas,[0,0,36.6,7],-.4,3.6,G,0x9b9a93,'cccc');return}
 // Control de acceso: muro de bloque y cubierta blanca inclinada sobre cerchas.
 {const C={...C0,base:altura(...acceso(9,6))};masa(C,acceso,[1,1,17,11.5],-.4,5,G,0x9b9a93,'FFFF',(k,i)=>{for(let y=1;y<5;y+=1)k.pa(sol,0xa8a292,0,y,k.L,.03,.015);if(i===2){k.pa(sol,0x30363a,3,0,3,2.5,.03);k.pa(vid,0x55656b,8,1.1,3,1.2,.04)}})
 const k=cara(C,acceso(0,12.4),acceso(26.8,12.4)),y0=5.4,y1=7.1
 for(const [a,c,h] of [[y0,0xe9ebea,.12],[y0-.12,0x8d9190,0]])k.li(sol,c,h?[[0,a+h,0],[26.8,a+h,0],[26.8,y1+h,-12.4],[0,y1+h,-12.4]]:[[0,y1,-12.4],[26.8,y1,-12.4],[26.8,a,0],[0,a,0]])
 k.pa(sol,0xdfe2e1,0,y0-.12,26.8,.24,.01)
 if(n===2)for(let x=.4;x<26.8;x+=4.33){k.va(0x6e7473,[x,x<17?5:0,-.6],[x,y0,-.6],.07,4);k.va(0x6e7473,[x,x<17?5:0,-11.8],[x,y1,-11.8],.07,4);k.va(0x6e7473,[x,y0-.35,-.3],[x,y1-.3,-12.1],.05,4)}}
 yield
 // Oficinas bajas: losa plana volada, ventanas y puertas azules.
 {const C={...C0,base:altura(...oficinas(18,3))};masa(C,oficinas,[0,0,36.6,7],-.4,3.3,G,null,n===2?'FcFc':'cccc',k=>{for(let x=1.5;x+3<k.L;x+=5.2){k.pa(sol,0x3b5f86,x,0,1,2.2,.03);k.pa(sol,0xe4e6e3,x+1.7,1,2.3,1.2,.03);k.pa(vid,0x55666c,x+1.78,1.08,2.14,1.04,.04)}})
 masa(C,oficinas,[-.6,-.8,37.2,7.8],3.3,3.65,[con,0xcac6ba],0x9b9a93,'cccc')
 masa(C,oficinas,[-.6,-.8,37.2,7.8],3.29,3.3,[con,0x9d998d],null,'----')}
 // Hemiciclo: cuerpo curvo con pórtico de columnas hacia la plazoleta.
 {const N=n===2?8:4,C={...C0,base:altura(-155,16072)},g=gajos(N);for(const [i,[a,e,f,d]] of g.entries()){
  const fuera=cara(C,f,e),dentro=cara(C,a,d);fuera.pa(con,0xbdb7a6,0,-.4,fuera.L,6.4)
  dentro.pa(con,0xb1ab9a,0,-.4,dentro.L,6.4,-3);dentro.pa(con,0xd0cbbd,-.02,5,dentro.L+.04,1,.02);tapa(C,[a,e,f,d],6,con,0x9b9a93);dentro.li(con,0x8f8b7f,[[0,5,-3],[dentro.L,5,-3],[dentro.L,5,0],[0,5,0]])
  if(n===2){dentro.va(0xd3cfc2,[.05,0,-.3],[.05,5.05,-.3],.24,7);dentro.pa(sol,0x39444a,1,0,dentro.L-1.8,2.6,-2.97);dentro.pa(vid,0x5d6d73,1,2.9,dentro.L-1.8,1,-2.97)}
  if(!i||i===g.length-1){const k=i?cara(C,d,f):cara(C,e,a);k.pa(con,0xbdb7a6,0,-.4,k.L,6.4)}
 }yield
 // Plazoleta de adoquín rojizo dentro del arco.
 const t=tools(b,altura,T,n),h=[-166.3,16079.8];for(const [a,,,d] of g){const q=[h,a,d];b.face('pavers',(q[0][0]-q[1][0])*(q[2][1]-q[1][1])-(q[0][1]-q[1][1])*(q[2][0]-q[1][0])>0?q.map(p=>[p[0],.2+t.cota(p),p[1]]):[...q].reverse().map(p=>[p[0],.2+t.cota(p),p[1]]),0xb9897a,[0,0,4,0,4,4])}}
 // Patio de maniobras y salida hacia la vía de servicio.
 {const t=tools(b,altura,T,n);for(const [q,c,m] of [[[[-211.5,16041],[-198.8,16049.5],[-166.3,16055],[-187.5,16073.5],[-203.4,16051.5]],0xb3b3b7,'road'],[[[-187.5,16073.5],[-166.3,16055],[-166.3,16079.8],[-176,16091.5]],0xb9897a,'pavers'],[[[-211.5,16041],[-203.4,16051.5],[-207,16054],[-216,16043.5]],0xb3b3b7,'road']])t.ground(q,.185,c,m,true)}yield
 // Caseta de la entrada peatonal, por dentro de la reja.
 masa({...C0,base:altura(...reja(-4,-4))},reja,[-7.4,-6.4,-.9,-1.2],-.4,3.1,G,0x55606a,n===2?'FFFF':'cccc',(k,i)=>{k.pa(sol,0x30363a,.6,0,1.2,2.2,.03);k.pa(vid,0x55666c,2.4,1.1,k.L-3.2,1,.03)});yield
 yield* losa(C0,patio,[-1,-11.8,60,18],.19,0xb3b3b7,'road',10)
 if(n===2)for(const [i,q] of cajonesPi.entries()){tools(b,altura,T,n).strip(...q.raya,.1,.215,0xdcd9cf,'solid',true);if(i%12===11)yield}
}
const deCarro=([s,m,color])=>{const [x,z]=pq(s+1.3,26.7);return cupo(x,z,pq.giro+PI,{ocupado:true,reservado:true,modelo:m,color})}
const cuposPq=carrosPq.map(deCarro)
// Los carros de los parqueaderos los pone el sistema común (parqueados.js): aquí sólo van piso y rayas.
const cajonesDe=(q,filas)=>filas.flatMap(([s0,s1,d,f,lleno])=>Array.from({length:Math.floor((s1-s0)/2.5)},(_,i)=>{
 const s=s0+(i+.5)*2.5,[x,z]=q(s,d),h=Math.sin(x*12.9898+z*78.233)*43758.5453
 return {x,z,a:q.giro+(f>0?PI:0),ocupado:h-Math.floor(h)<lleno,raya:[q(s-1.25,d-2.3),q(s-1.25,d+2.3)]}
}))
const cajones=cajonesDe(pq,filasPq),cajonesPi=cajonesDe(patio,[[0,60,-9.2,1,.9],[6,54,.5,-1,.95],[6,54,5.5,1,.95],[0,60,15.3,-1,.9]])
const lote=(id,de,s,d)=>({id,suelo:.2,entrada:pq(s,d),cupos:cajones.filter(de).map(c=>cupo(c.x,c.z,c.a,{ocupado:c.ocupado}))}),oriental=c=>pq.inv(c.x,c.z)[1]<0
export const parqueaderos=[{id:'justicia',suelo:.2,cupos:cuposPq},lote('justicia.carrera28',c=>!oriental(c),-10,43),lote('justicia.patio',oriental,24.5,-42),{id:'justicia.picota',suelo:.2,entrada:[-207.5,16046],cupos:cajonesPi.map(c=>cupo(c.x,c.z,c.a,{ocupado:c.ocupado}))}]
export {prepararCelda}

const sitios=[
 {nombre:'Complejo judicial de Paloquemao',celda:'-1_31',dibujar:paloquemaoOriente,huellas:Object.fromEntries(Object.entries(huellasPq).filter(([p])=>p!=='2217883145')),alto:[36,42],tope:[8000,480,240],pasos:{pergola:[pq(68,32),pq(68,24.6),pq(68,16)],plazoleta:[pq(24.5,-44),pq(24.5,-30),pq(60,-20),pq(73,-10)]},muros:[...pilaresPq,...murosDe(pq,cercosPq)],
  copas:[[3,-39.6,9,1],[29,-38.8,8,1],[36,-38.6,9,1],[44,-38.5,8,2],[58,-38.8,9,1],[56,29.8,8,1],[63,30.2,9,1],[92,30,10,1],[99,30.3,9,1]].map(([s,d,H,t])=>[...pq(s,d),H,t]),
  libre(x,z){const [s,d]=pq.inv(x,z);return s>-13&&s<173&&d>-37&&d<29.2||s>59&&s<127&&d>47&&d<106}},
 {nombre:'Centro de Servicios Judiciales',celda:'-2_31',dibujar:paloquemaoOccidente,huellas:{2217883145:huellasPq[2217883145]},alto:[16,20],letrero:100,tope:[2700,130,80],pasos:{puerta:[pq(28.8,128.5),pq(28.8,134.6)]},muros:murosDe(pq,cercosServicios),
  libre(x,z){const [s,d]=pq.inv(x,z);return s>-52.5&&s<34&&d>134&&d<240}},
 {nombre:'Cárcel La Modelo',celda:'-13_27',celdas:['-12_27','-12_28','-13_28'],huellas:huellasMo,alto:[8,12],tope:[3300,850,240],pasos:{ventanilla:[mo(275.4,-2.6),mo(275.4,.4)],anden:[mo(60,-1),mo(279,-1)]},muros:[...murosDe(mo,cercosMo),...pilaresMo],
  *dibujar(C,id){yield* modeloMuros(C,id);if(id==='-13_27')yield* modeloVolumenes(C);if(id==='-12_27')masa({...C,base:C.altura(...mo(47,5))},mo,modelo.caseta,-.4,3,[con,0xd9dad5],0x8a8b88,'cccc');if(id==='-12_28'){if(C.n)yield* modeloFrente(C);yield* modeloAsoma(C)}},
  libre(x,z){const [s,d]=mo.inv(x,z);return s>39&&s<281.5&&(Math.abs(d-1)<2.2||d>4&&d<28&&s>182&&s<243)||modelo.volumenes.some(([a,b,c,e])=>s>a-1&&s<c+1&&d>b-1&&d<e+1)}},
 {nombre:'La Picota',celda:'0_62',celdas:['-1_62','-1_63','-2_62','-1_64','0_64','1_62'],huellas:huellasPi,alto:[25,30],tope:[4300,1100,320],pasos:{carros:[[-214,16050],[-207.5,16046.5],[-198,16054],[-180,16072]],peatones:[[-179,16092],[-174.6,16095.2],[-170,16089]]},muros:[...murosDe(pi,cercosPi),...pilaresPi],
  *dibujar(C,id){yield* cerco(C,pi,cercosPi,id);if(id==='0_62')yield* picotaPabellones(C);if(id==='-1_62')cuerpo({...C,base:C.altura(-150,15716)},picota.bloque,-.5,15,0xb9b4a6,0x9b9a93);if(id==='-1_63')yield* picotaEntrada(C)},
  libre(x,z){const [s,d]=patio.inv(x,z),[a,e]=oficinas.inv(x,z),[u,w]=acceso.inv(x,z);return s>-3&&s<62&&d>-13&&d<19.5||a>-2&&a<39&&e>-2&&e<9||u>-1&&u<28&&w>-1&&w<14||Math.hypot(x+166.3,z-16079.8)<25&&x>-168}}
]
const deId=new Map(sitios.flatMap(c=>Object.keys(c.huellas).map(id=>[+id,c])))
export {sitios}
export const sustituye=id=>deId.has(id)
export const huellasCentro=id=>deId.get(id)?.huellas[id]
export function* dibujar(b,t,n,d,altura,T,mats,solo){
 for(const c of sitios)if((!solo||c===solo)&&(c.celda===t.id||c.celdas?.includes(t.id)))yield* c.dibujar({b,T,n,altura,mats,base:0},t.id)
}
const deCelda=(x,z)=>Math.floor((x+128)/256)+'_'+Math.floor((z+243)/256)
export function murosInstitucionales(id,poner){
 for(const c of sitios)for(const m of c.muros??[])if(deCelda(m[0],m[1])===id)poner(...m)
}
// Árboles: fuera los del censo que atraviesan lo construido y dentro los que se ven en la foto.
export function arboladoOnce(id,d){
 for(const c of sitios)if(c.celda===id||c.celdas?.includes(id)){
  d[3]=d[3].filter(([x,z])=>!c.libre?.(x,z)&&!(c.copas??[]).some(q=>hypot(q[0]-x,q[1]-z)<4))
  for(const q of c.copas??[])if(deCelda(q[0],q[1])===id)d[3].push([...q])
 }
}
