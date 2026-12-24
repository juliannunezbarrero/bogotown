// Clínica de Marly, Calle 50 # 9-67. En el marco propio, s corre por la Carrera 13 de la Calle 49 a la Calle 50 y d
// entra hacia la Carrera 9: torre de ladrillo, edificio nuevo de paneles, pabellones viejos de teja y patio de urgencias.
import {planta,rect,bloque,cara,tapa,ventanas,ventanal,teja,escribe,trazo,arco,lad,con,sol,vid,met,negro} from './clinicasPiezas.js'
const q=planta([795.9,4673.2],[770.3,4595.1]),en=p=>p.map(([s,d])=>q(s,d))
const LAD=0x997062,LAD2=0x855a4c,CONC=0xb5b1a5,GRIS=0xa7abac,TERRA=0xa37a64,CREMA=0xddd7c6,TEJA=0xa66a50,OSC=0x3a3d40
const HT=27.5,PB=7.4,PISO=3.25
const lote=[[0,4],[0,20.7],[49.7,20.8],[48.9,29],[49.5,31],[45.8,69],[45.5,79],[61,79.6],[61.2,97],[4.2,89.8],[4.2,97],[-2,96.2],[-2,53.4],[-2,49.3],[-2,4.1]]
const nuevo=[[50,31],[77.9,32.7],[73.3,72.4],[46,69]]
// Carrera 13: locales, entrepiso y seis pisos de antepecho de ladrillo entre losas de concreto.
function* carrera13(k){
 const {n,L}=k
 k.pa(con,CONC,0,0,L,PB,.03)
 if(!n){for(let j=0;j<6;j++)k.pa(vid,0x6e7a7e,0,PB+1.35+j*PISO,L,1.6,.05);k.pa(vid,0x525d62,0,.3,L,2.9,.05);k.pa(vid,0x6e7a7e,0,4.5,L,2.2,.05);return}
 ventanal(k,.6,.15,L-1.2,3,.06,0x48545a,2.6,3,0xb9bdbd);k.cu(con,0xc6c7c3,0,3.3,L,.95,0,.35)
 ventanal(k,.6,4.55,L-1.2,2.1,.06,0x707c80,1.75,2.1,OSC)
 for(let x=0;x<=L+.1;x+=L/14)if(n===2)k.cu(con,CONC,Math.min(L-.5,x-.02),0,.5,PB,0,.3)
 for(let j=0;j<6;j++){
  const y=PB+j*PISO
  k.pa(con,CONC,0,y-.05,L,.3,.16);if(j===3)yield
  ventanal(k,.3,y+1.42,L-.6,1.5,.05,0x7b878b,n===2?2.93:9,1.5,OSC)
  if(n===2)for(let i=0;i<=14;i++)k.pa(con,CONC,Math.max(0,Math.min(L-.45,i*L/14-.22)),y+1.3,.45,1.75,.12)
 }
 // Locales vistos en la calle: el de la clínica, con su franja azul, y el vecino oscuro.
 k.cu(sol,0x1d4a94,20,2.75,15,.85,.05,.42);k.cu(sol,0x202325,6,2.75,10,.85,.05,.42)
 escribe(k,'CLINICA DE MARLY',22.6,2.98,6.6,.4,.085,0xf2f2ee,.44);trazo(k,[[23.62,3.43],[23.72,3.53]],.06,0xf2f2ee,.44)
}
function* dibujar(C){
 const {n}=C,B=(r,H,m,t,f,o)=>bloque(C,r,-.3,H,m,t,f,o)
 B(en(lote),4.2,[lad,LAD],0xa3a29c,(k,i)=>{
  // Fondo del patio de urgencias.
  if(i===2&&n){k.cu(con,GRIS,.3,3.2,k.L-.6,.5,0,2.6);ventanal(k,1,.1,k.L-2,2.9,.05,0x5b6b70,1.5,2.9);k.pa(sol,0xc22a24,.6,3.24,k.L-1.2,.42,2.62);escribe(k,'URGENCIAS',2.2,3.31,k.L-4.4,.28,.065,0xf2f2ee,2.64)}
  // Zócalo de la Calle 49 con el portón de cargue.
  if(i===12&&n)k.pa(sol,0x8d9191,.4,.05,3.2,3.4,.05)
 },[0,1,4]);yield
 B(rect(q,0,0,82.2,20.7),HT,[lad,LAD],0xcfcdc5,(k,i)=>{
  if(i===0)return
  // Los demás costados: paños de ladrillo entre losas a la vista.
  if(n)for(let j=0;j<=6;j++)k.pa(con,CONC,0,PB+j*PISO-.05,k.L,.3,.06)
  if(i===1){k.pa(con,CONC,0,-.1,.55,HT,.07);if(n)k.pa(con,CONC,12.9,PB,.6,HT-PB,.07);for(let j=0;j<6;j++){k.pa(vid,0x74848b,14,PB+.5+j*PISO,5.4,2.4,.08);if(n===2){k.pa(sol,OSC,14,PB+1.6+j*PISO,5.4,.08,.1);k.pa(sol,OSC,16.6,PB+.5+j*PISO,.08,2.4,.1)}}}
  else ventanas(k,{y:PB+1.05,pisos:6,h:PISO,x0:1.5,x1:k.L-1.5,paso:3.9,w:2.4,alto:1.6,marco:OSC,muro:[lad,LAD]})
  if(i===2&&n)for(let j=0;j<2;j++)ventanas(k,{y:1.2+j*3.4,pisos:1,h:3.4,x0:1.5,x1:k.L-1.5,paso:3.9,w:2.4,alto:1.6,marco:OSC,muro:[lad,LAD]})
 });yield
 yield* carrera13(cara(C,q(82.2,0),q(0,0)));yield
 for(const [a,c,h] of [[8,30,3],[38,66,2.6]])bloque(C,rect(q,a,6,c,15),HT,HT+h,[con,0xdfddd4],0xe2e1da)
 // Edificio nuevo: marcos de panel gris, paños de terracota, ventana corrida con jardineras y cubierta verde.
 B(en(nuevo),12,[con,GRIS],0x66754c,(k,i)=>{
  if(!n){k.pa(vid,0x6e7a7e,1,8.2,k.L-2,1.5,.05);return}
  const L=k.L
  if(i===1){k.pa(con,TERRA,1.2,4.6,L*.58,5.9,.05);k.pa(sol,0x77492f,3,7,L*.3,.7,.07);if(n===2)for(let y=5.6;y<10.4;y+=1)k.pa(sol,0x8e5538,1.2,y,L*.58,.03,.07);ventanal(k,L*.62,8.1,L*.36,1.5,.06,0x6b7a7d,1.6,1.5);ventanal(k,L*.68,4.8,L*.28,2.4,.06,0x5f6d72,1.2,1.2)}
  else{k.pa(con,TERRA,1,5.1,L-2,2.4,.05);ventanal(k,1,8,L-2,1.5,.06,0x6b7a7d,1.7,1.5)}
  k.cu(sol,0x4d6b36,i===1?L*.62:1,9.7,i===1?L*.36:L-2,.55,0,.4);k.pa(sol,0x3f474a,1,.6,L-2,2.6,.04)
 });yield
 // Muro ciego de panel sobre la Calle 50, hacia la Carrera 9.
 B(rect(q,64.5,79.6,77.2,98.4),5.6,[con,GRIS],0x9fa3a4,(k,i)=>{if(n===2){for(let y=1.1;y<5.6;y+=1.1)k.pa(sol,0x868b8c,0,y,k.L,.03,.02);for(let x=2.6;x<k.L;x+=2.6)k.pa(sol,0x868b8c,x,0,.03,5.6,.02)}});yield
 // Pabellones antiguos: el claro de la Carrera 9 con su óculo, el central y el de ladrillo de la Calle 49.
 const viejo=(k,m,c,y,p,mc)=>ventanas(k,{y,pisos:p,h:3.3,paso:3.5,w:1.15,alto:1.65,marco:mc,muro:[m,c]})
 B(rect(q,40,80,63,95.5),12.4,[con,CREMA],0,k=>{viejo(k,con,CREMA,5.3,2,0xf1ede1);if(n&&k.L<17){const x=k.L/2;k.li(con,CREMA,[[x-4.2,12.3,.95],[x+4.2,12.3,.95],[x,15.8,.95]]);trazo(k,arco(x,13.2,.55,.55,0,360,12),.12,0xf1ede1,1);k.pa(vid,0x5c686d,x-.35,12.85,.7,.7,.98)}});teja(C,q,40,80,63,95.5,12.4,3.2,TEJA);yield
 B(rect(q,28,49,46,79.5),14.5,[lad,LAD],0,k=>viejo(k,lad,LAD,5.3,3,0xe2ddcf));teja(C,q,28,49,46,79.5,14.5,3.4,TEJA);yield
 B(rect(q,-2.4,54,15,90),10.6,[lad,LAD2],0,(k,i)=>{viejo(k,lad,LAD2,4.5,2,0xe8e5da);if(i===3)ventanas(k,{y:1.3,pisos:1,h:3,paso:3.5,w:1.3,alto:1.9,marco:0xe8e5da,muro:[lad,LAD2]})});teja(C,q,-2.4,54,15,90,10.6,2,0x8d5746);yield
 B(rect(q,18,80,40,94),11,[lad,LAD2],0x9b928a,k=>viejo(k,lad,LAD2,4.6,2,0xe2ddcf));yield
 B(rect(q,17,31,28,79.5),9.4,[con,0xc4c4bf],0xbcbdb9);yield
 B(rect(q,9.5,23,24,45),13.8,[lad,LAD],0xc9c6bd,k=>ventanas(k,{y:5,pisos:3,h:3,paso:4.6,w:1.6,alto:1.3,marco:OSC,muro:[lad,LAD]}))
 const N=n===2?16:8,[s0,d0]=[9.5,44];B(Array.from({length:N},(_,i)=>q(s0+3*Math.cos(i*2*Math.PI/N),d0+3*Math.sin(i*2*Math.PI/N))),13.2,[con,CONC],0xb9b6ab);yield
 // Entrada: muro de jardín con el nombre, marquesina de concreto y puertas de vidrio.
 B(rect(q,82.3,.4,86.3,13.2),4.1,[lad,LAD],0x9c9b95,(k,i)=>{if(i===1&&n){
  escribe(k,'Clínica de Marly',3.9,2.55,6.6,.78,.17,0x2b2e32,.08)
  k.cu(con,0xaaa89f,.2,-.1,k.L-.6,.62,0,1.35);k.cu(sol,0x4b7238,.4,.5,k.L-1,.55,.05,.95)}})
 B(rect(q,82.3,13.2,86.3,20.6),4.1,[lad,LAD],0x9c9b95,(k,i)=>{if(i===1){k.pa(con,CONC,0,3.15,k.L,1.2,.05);if(n){k.cu(con,0xbcbab1,-.3,3.2,k.L+.2,.4,0,2);ventanal(k,1.6,.05,4.1,3,.06,0x6d7b78,2.05,3,0xb9bdbd)}}});yield
 if(!n)return
 // Tótem de la entrada, con sus dos señales; el escudo pequeño no se alcanza a leer en la foto.
 const t=cara(C,q(87.6,22.4),q(87.6,20.9));t.bo(sol,0xe6e8e8,0,0,1.5,3,-.2,0);t.pa(sol,0x2e363c,.12,.2,1.26,1.35,.02);t.pa(sol,0xc22a24,.3,1.75,.35,.35,.02);t.pa(sol,0x1d4a94,.85,1.75,.35,.35,.02)
 // Cerramiento de la Carrera 9: muro bajo de ladrillo con la enredadera encima.
 for(const [a,c] of [[[4.5,98.2],[34,101]],[[34,101],[60,103.4]]]){
  const k=cara(C,q(...a),q(...c)),z=cara(C,q(...c),q(...a));for(const f of [k,z]){f.pa(lad,0xa98b78,0,-.2,f.L,2.5,.12);f.pa(sol,0x3e5a2c,0,2.2,f.L,1.9,.42);f.pa(sol,0x4c6b36,0,3.2,f.L,.9,.46)}
  k.li(sol,0x54753b,[[0,4.1,.46],[k.L,4.1,.46],[k.L,4.1,-.46],[0,4.1,-.46]])
 }
 yield
 // Reja blanca de barras inclinadas del jardín del edificio nuevo.
 const r=cara(C,q(79.3,66),q(80.6,35));r.cu(con,0xaeb0ad,0,-.1,r.L,.75,-.12,.12)
 if(n===2)for(let x=.2;x<r.L;x+=.45)r.li(sol,0xc4c8c9,[[x,.6,0],[x+.13,.6,0],[x+.23,1.9,0],[x+.1,1.9,0]]);r.pa(sol,0xc4c8c9,0,1.6,r.L,.06,.02)
}
export const marly={nombre:'Clínica de Marly',predios:[2219505207],celda:'3_19',centro:q(45,45),alto:[27,31.5],vuelo:9,dibujar,
 ambulancias:[[...q(58,26),q.giro+Math.PI/2,0xd9741f]],
 muros:[[[4.5,98.2],[34,101]],[[34,101],[60,103.4]],[[79.3,66],[80.6,35]],[[84.3,.4],[84.3,20.6],4]].map(([a,c,w=.6])=>{const [x,z]=q(...a),[X,Z]=q(...c);return [(x+X)/2,(z+Z)/2,Math.hypot(X-x,Z-z),w,Math.atan2(Z-z,X-x)]}),
 libre(x,z){const [s,d]=q.inv(x,z);return s>82&&s<88&&d>0&&d<23}}
