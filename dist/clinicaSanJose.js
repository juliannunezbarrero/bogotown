// Hospital de San José, Calle 10 # 18-75, sobre la Plaza España: pabellones de 1925 en peine, blancos con molduras
// ocres y teja roja, unidos por una galería. En el marco propio, s corre por la plaza hacia el oriente y d hacia el sur.
import {planta,rect,bloque,cara,tapa,ventanas,ventanal,teja,escribe,con,sol,vid} from './clinicasPiezas.js'
const q=planta([356.2,8878.6],[496.9,8892.6])
const BLANCO=0xe9e7df,OCRE=0xd9b878,OCRE2=0xc7a566,TEJA=0x8f4a40,TEJA2=0xa8766a,NEGRO=0x23272a,GRIS=0x9b9c98
const {round,max,min,PI,cos,sin}=Math
// Ventana en arco: marco ocre, vidrio oscuro con barrotes y abanico arriba.
function ventanaArco(k,x,y,w,h){
 const r=w/2,Y=y+h-r,N=5
 k.pa(sol,OCRE,x-r-.28,y-.12,w+.56,Y-y+.12,.03)
 for(let i=0;i<N;i++){
  const a=i*PI/N,b=(i+1)*PI/N,p=(R,t,d)=>k.P(x+R*cos(t),Y+R*sin(t),d)
  k.cara3(OCRE,[p(r,a,.03),p(r+.28,a,.03),p(r+.28,b,.03),p(r,b,.03)])
  k.li(vid,0x475157,[[x,Y,.05],[x+r*cos(a),Y+r*sin(a),.05],[x+r*cos(b),Y+r*sin(b),.05]])
 }
 k.pa(vid,0x475157,x-r,y,w,Y-y,.05)
 for(const [a,b,c,e] of [[x-.04,y,.08,h],[x-r,Y-.04,w,.08]])k.pa(sol,NEGRO,a,b,c,e,.07)
 k.pa(sol,OCRE2,x-r-.4,y-.26,w+.8,.16,.1)
}
const ventanaRecta=(k,x,y,w,h,barra=true)=>{k.pa(sol,OCRE,x-w/2-.24,y-.24,w+.48,h+.48,.03);k.pa(vid,0x475157,x-w/2,y,w,h,.05);if(barra)k.pa(sol,NEGRO,x-.04,y,.08,h,.07)}
// Cara de un pabellón: zócalo, bajos rectangulares, piso noble en arco y, si lo hay, tercero de ventanas pequeñas.
function noble(k,H,{tres=false,arco:conArco=true,paso=3,puerta=false}={}){
 const {n,L}=k,alta=H>11&&!tres,y2=alta?5.3:4.9,h2=tres?2.7:alta?3.9:3,N=max(1,round((L-1.6)/paso)),e=(L-1.6)/N
 if(L<2)return
 if(!n){k.pa(vid,0x848a89,1.2,y2+.2,L-2.4,2.2,.04);k.pa(vid,0x848a89,1.2,1.6,L-2.4,1.7,.04);return}
 k.cu(con,OCRE,0,4,L,.42,0,.12);k.cu(con,OCRE,0,H-.75,L,.5,0,.14)
 for(const x of [0,L-.75])k.pa(con,OCRE,x,0,.75,H-.5,.05)
 k.pa(con,0x8d867a,0,-.1,L,.6,.07)
 if(n<2){ // fajas de vidrio y un solo machón por entrepaño, de abajo arriba
  const F=[[1.35,2],[y2,h2],...tres?[[y2+3.75,1.35]]:[]],Y=F.at(-1)
  for(const [y,h] of F)k.pa(vid,0x59646a,.8,y,L-1.6,h,.03)
  for(let i=0;i<=N;i++)k.pa(con,BLANCO,max(.75,.8+i*e-(e-1.3)/2),1.3,min(e-1.3,i%N?9:(e-1.3)/2),Y[0]+Y[1]-1.2,.05)
  return}
 for(let i=0;i<N;i++){
  const x=.8+(i+.5)*e
  if(!(puerta&&i===N>>1))ventanaRecta(k,x,1.35,1.25,2,conArco)
  conArco?ventanaArco(k,x,y2,1.3,h2):ventanaRecta(k,x,y2,1.25,2.2,false)
  if(tres)ventanaRecta(k,x,y2+3.75,1,1.35,false)
 }
 if(puerta){const x=.8+((N>>1)+.5)*e;k.cu(con,OCRE,x-1.7,0,3.4,3.9,0,.3);k.pa(sol,0x3b2f2a,x-1.15,.05,2.3,3.2,.32);k.pa(sol,OCRE2,x-.04,.05,.08,3.2,.34);for(let i=0;i<3;i++)k.bo(con,0xb5b1a7,x-2-i*.3,-.1,4+i*.6,.5-i*.16,.3,.75+i*.35)}
 // Bajantes negras entre ventanas.
 if(!puerta)for(let i=3;i<N;i+=4)k.pa(sol,NEGRO,.8+i*e-.06,.3,.12,H-.4,.1)
}
function* pabellon(C,s0,d0,s1,d1,H,R,o={}){
 bloque(C,rect(q,s0,d0,s1,d1),-.3,H,[con,BLANCO],0,(k,i)=>{const f=o.caras?.[i];if(f!==null)noble(k,H,{tres:o.tres,arco:false,...f})},o.ocultas);yield
 teja(C,q,s0,d0,s1,d1,H,R,o.teja??TEJA,.95);yield
}
// Pabellones ovalados: dos testeros redondos y cubierta que baja desde el caballete.
function* ovalado(C,s,d0,d1,r,H,R){
 const {b,n,base,altura}=C,M=n===2?8:4,p=[]
 for(let i=0;i<=M;i++)p.push([s+r*cos(PI+i*PI/M),d0+r+r*sin(PI+i*PI/M)])
 for(let i=0;i<=M;i++)p.push([s+r*cos(i*PI/M),d1-r+r*sin(i*PI/M)])
 bloque(C,p.map(v=>q(...v)),-.3,H,[con,BLANCO],0,k=>{
  if(k.L>8)return noble(k,H,{paso:3})
  if(n){k.pa(con,OCRE,0,4,k.L,.42,.08);k.pa(con,OCRE,0,H-.75,k.L,.5,.09);if(n===2&&k.L>2){ventanaRecta(k,k.L/2,1.35,1,2);ventanaArco(k,k.L/2,4.9,1.05,2.7)}}
 });yield
 const alto=([u,v],y)=>{const [x,z]=q(u,v);return [x,y+base-altura(x,z),z]},cima=v=>[s,max(d0+r,min(d1-r,v[1]))]
 p.forEach((v,i)=>{
  const w=p[(i+1)%p.length],f=t=>{const c=cima(t),l=Math.hypot(t[0]-c[0],t[1]-c[1])||1;return [c[0]+(t[0]-c[0])*(l+.9)/l,c[1]+(t[1]-c[1])*(l+.9)/l]}
  const A=alto(f(v),H),B=alto(f(w),H),D=alto(cima(w),H+R),E=alto(cima(v),H+R)
  let c=Math.hypot(D[0]-E[0],D[2]-E[2])<.05?[A,B,D]:[A,B,D,E]
  const ny=(c[1][2]-c[0][2])*(c[2][0]-c[0][0])-(c[1][0]-c[0][0])*(c[2][2]-c[0][2]);if(ny<0)c=c.reverse()
  b.face(con,c,i%2?TEJA:TEJA-0x080402,[0,0,1,0,1,2,0,2].slice(0,c.length*2))
  if(n){const k=cara(C,q(...f(w)),q(...f(v)));k.pa(sol,0x2c2a29,0,H-.14,k.L,.15,.01)}
 });yield
}
const arcos={arco:true}
function* dibujar(C){
 const {n}=C,B=(s0,d0,s1,d1,H,m,t,f,o)=>bloque(C,rect(q,s0,d0,s1,d1),-.3,H,m,t,f,o),W=[con,BLANCO]
 // Peine de la plaza, de occidente a oriente. Las caras hacia la plaza y las calles llevan el piso noble en arco.
 yield* pabellon(C,0,.2,10.3,35,9.8,2.6,{caras:{0:arcos,3:arcos}})
 yield* pabellon(C,24,.4,33.9,35,9.8,2.6,{caras:{0:arcos}})
 yield* pabellon(C,43.2,.6,54.6,17.4,9.4,2.8,{caras:{0:arcos}})
 yield* pabellon(C,86.9,.6,98,17.6,9.4,2.8,{caras:{0:arcos}})
 yield* pabellon(C,108.4,.4,117.9,41,9.8,2.6,{caras:{0:arcos},teja:TEJA2})
 yield* pabellon(C,131.9,.2,141.6,36,9.8,2.6,{caras:{0:arcos,1:arcos}})
 // Cuerpo central: la entrada hacia la plaza y la nave larga hasta el fondo.
 yield* pabellon(C,62.4,-4.2,78.8,9.8,11.4,3.4,{caras:{0:{arco:true,puerta:true},1:arcos,3:arcos,2:null}})
 yield* pabellon(C,64,9.8,77.8,92,9.8,2.9,{caras:{0:null,2:null}})
 yield* pabellon(C,64,92,77.6,136,9.2,2.6,{caras:{0:null},teja:0x6f4a42})
 for(const d of [30,52,70,84]){bloque(C,rect(q,69.6,d-1.2,72.2,d+1.2),11,14,W,0xd9d6cc,k=>n===2&&k.pa(sol,0x6b7275,.5,1.6+10.4,1.5,1,.03))}
 yield
 yield* ovalado(C,49.2,36.5,68,6.1,9.2,2.8)
 yield* ovalado(C,93.1,40.5,86,6,9.2,2.8)
 // Colas bajas de los pabellones, cobertizos y galerías que los unen.
 for(const [a,b,c,d,H,t] of [[.2,35,10.4,53.5,6.4,GRIS],[24.2,35,34,46.2,6.4,GRIS],[108.6,41,118,47,6,GRIS],[132,36,141.7,53.5,6.4,GRIS],[78,18,87,41,4.6,TEJA],[97.9,19,106.3,40,4.6,TEJA2],[119.9,.6,130.2,47,5,GRIS]])B(a,b,c,d,H,W,t,(k,i)=>{if(n&&i!==0&&i!==2)ventanas(k,{y:1.4,pisos:H>6?2:1,h:2.9,paso:3.4,w:1.5,alto:1.4,hojas:1,marco:OCRE,muro:W})},[0])
 yield
 yield* pabellon(C,1.6,46.4,43,56.6,7.2,1.9,{teja:TEJA2})
 B(99.2,46.6,129.2,54.4,6,W,0x8fa09c,(k,i)=>{if(n)ventanas(k,{y:1.3,pisos:2,h:2.6,paso:3.2,w:1.7,alto:1.3,hojas:1,marco:OCRE,muro:W})});yield
 // Portal de la Carrera 19: tres calles entre pilastras, reja forjada y arcos arriba.
 B(-4,53.3,1.6,66.8,10.6,W,GRIS,(k,i)=>{
  if(i!==3)return
  const {L}=k
  k.cu(con,OCRE,0,5.1,L,.5,0,.16);k.cu(con,OCRE,-.3,10,L+.6,.62,0,.6);for(const x of [0,3.9,8.75,L-.75])k.pa(con,OCRE,x,0,.75,10,.06)
  if(!n)return
  for(const [x,w,h] of [[2.35,1.6,3.3],[6.72,2,3.6],[11.1,1.3,3]]){ventanaArco(k,x,5.9,w,h);if(w<2){k.pa(con,OCRE,x-1.1,4.2,2.2,.55,.04);k.pa(con,0xdedbd1,x-1.05,1,2.1,2.8,.03)}}
  k.cu(con,OCRE,4.95,0,3.55,4.6,0,.12);k.pa(sol,0x17191b,5.25,.05,2.95,4.2,.14);if(n===2)for(let x=5.45;x<8.1;x+=.3)k.pa(sol,0x4a4f52,x,.1,.05,4,.16)
 });yield
 // Pabellones de tres pisos de las dos carreras.
 yield* pabellon(C,-2.2,67,13.5,121,12.6,3,{tres:true,caras:{0:arcos,2:arcos,3:arcos}})
 yield* pabellon(C,129.1,75.3,145.2,121.2,12.6,3,{tres:true,caras:{1:arcos,2:arcos}})
 // Bloque nuevo, blanco y plano, y su remate.
 B(20.6,71.8,58.3,128,13,W,0xc9cac6,(k,i)=>{if(n)ventanas(k,{y:1.6,pisos:3,h:3.9,paso:4,w:2.8,alto:1.6,hojas:1,marco:0xcfd2d0,muro:W})});B(29,96,37,120,15.4,W,0xe2e2dd);B(44.1,128,58.3,138.6,8,W,0xb4b5b0);yield
 B(109,66.5,117.3,99.9,7,W,GRIS,k=>{if(n)ventanas(k,{y:1.4,pisos:2,h:3,paso:3.4,w:1.6,alto:1.4,hojas:1,marco:OCRE,muro:W})});B(121.8,131.4,145.3,144.4,7.4,W,GRIS,(k,i)=>{if(n)ventanas(k,{y:1.4,pisos:2,h:3,paso:3.6,w:2,alto:1.4,hojas:1,marco:OCRE,muro:W})});yield
 // Costado de la Calle 8A: el edificio blanco de franjas ocres y los talleres bajos.
 B(-6.3,156.1,27.6,173.4,11.4,W,0xe4e3dd,(k,i)=>{
  if(!n){for(const y of [1.6,5,8.4])k.pa(vid,0x848a89,1,y,k.L-2,1.5,.04);return}
  for(let j=0;j<3;j++)for(let x=1.4,q=0;x+4.6<k.L;x+=5.6,q++){k.pa(sol,OCRE,x-.7,1.5+j*3.4,.6,1.75,.04);ventanal(k,x,1.6+j*3.4,4.6,1.5,.05,0x66727a,1.55,1.5,0xe2e2dc)}
  k.pa(con,OCRE,0,10.9,k.L,.45,.04)});yield
 for(const [a,b,c,d,H,t] of [[27.6,164.6,49,176.8,4.2,GRIS],[49,171.4,131.1,176.8,3.8,GRIS],[77.1,145.5,92,171.4,5,0xc9cac6],[-6,136.2,.8,148.2,4,TEJA]])B(a,b,c,d,H,W,t,(k,i)=>{if(n&&k.L>8)ventanas(k,{y:1.5,pisos:1,h:3,paso:5,w:1.8,alto:1.2,hojas:1,marco:OCRE,muro:W})})
 yield
 // Tanque blanco del patio y portales de los dos parqueaderos.
 const M=n===2?14:8;bloque(C,Array.from({length:M},(_,i)=>q(18.6+1.5*cos(i*2*PI/M),140+1.5*sin(i*2*PI/M))),-.3,10,[sol,0xe4e4e0],0xdcdcd8);yield
 if(!n)return
 {const f=cara(C,q(-4.4,125),q(-4.4,132.8)),L=f.L // visto desde la Carrera 19
  for(const x of [0,L-.45])f.bo(con,0x7c7a73,x,0,.45,4.5,-.45,0);f.bo(con,0x6b6963,-.5,4.4,L+1,.4,-1,.5)
  const v=cara(C,q(-4.4,125),q(-4.4,132.8));for(const [x,w] of [[-3.7,3.6],[L+.1,2.4]]){v.bo(sol,0x24473a,x,.1,w,3,-.1,.1);if(n===2)for(let a=x+.3;a<x+w;a+=.3)v.pa(sol,0x1d3a30,a,.1,.05,3,.11)}
  v.pa(sol,0xe0b02c,-2.9,1.5,2.2,1.05,.13);escribe(v,'PARQUEADERO',-2.75,2.08,1.9,.3,.06,0x1d1f20,.14);escribe(v,'PUBLICO',-2.35,1.64,1.1,.3,.06,0x1d1f20,.14)
  const o=cara(C,q(145.4,131.4),q(145.4,124.4));for(const x of [0,o.L-.5]){o.bo(con,0xe0b02c,x,0,.5,3.2,-.5,0);if(n===2)for(let y=.2;y<3;y+=.8)o.pa(sol,0x1d1f20,x,y,.5,.38,.01)}
 }
 // Jardín de la fuente, entre el pabellón pequeño y el oval.
 const A=n===2?20:10,d=[53.4,26.4],disco=(r,y,m,c,h)=>{const p=Array.from({length:A},(_,i)=>q(d[0]+r*cos(i*2*PI/A),d[1]+r*sin(i*2*PI/A)));h?bloque(C,p,-.1,h,[con,c],c):tapa(C,p,y,m,c)}
 disco(7.2,.21,'grass',0xffffff);disco(2.4,.23,'paving',0xb9b2a4);disco(1.6,0,0,0xb7b2a6,.65);disco(.35,0,0,0xc7c3b8,1.7)
 yield
}
export const sanJose={nombre:'Hospital de San José',predios:[2219251200,2219251201,2219255296,2219255297,2218919424],celda:'2_35',celdas:['2_36','1_36'],centro:q(70,70),alto:[13,17],vuelo:15,dibujar,
 muros:[[q(-4.6,125.2),.6],[q(-4.6,132.6),.6],[q(145.7,131.1),.6],[q(145.7,124.7),.6],[q(18.6,140),3],[q(53.4,26.4),3]].map(([p,w])=>[...p,w,w,q.giro])}
