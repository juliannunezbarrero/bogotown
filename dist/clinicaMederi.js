// Méderi, Hospital Universitario Mayor, Calle 24 # 29-45, junto a la Carrera 30. En el marco propio, s corre hacia el
// oriente y d hacia el sur desde el extremo de la torre: torre de ladrillo de ocho pisos, basamento de ladrillo al
// occidente con su cubo del letrero, consulta externa al oriente y entradas por la Calle 24.
import {planta,rect,bloque,cara,ventanas,ventanal,escribe,trazo,suave,arco,tono,semilla,lad,con,sol,vid,met} from './clinicasPiezas.js'
const q=planta([-249.2,6886.7],[-227.2,6891.3])
const LAD=0x9c6f5e,LAD2=0x8a5f50,CONC=0xaaa79c,GRIS=0x666b6e,OSC=0x33373a,NARANJA=0xd9633a,TECHO=0xa9a9a4
const HT=31.6,P0=5.2,PISO=3.35,W=22.5,N=-118,SUR=-28
// Portería de la Calle 23 Bis, con las franjas blancas.
const porteria=[[-47.7,1.9],[-21.4,5.3],[-23.1,14.2],[-49.2,11.6]].map(([s,d])=>q(s,d))
// Emblema: dos manos en giro dentro de un círculo abierto, y el nombre en minúsculas redondas.
export function logo(k,x,y,h,d,c,c2=c){
 const r=h*.62,cx=x+r,cy=y+h*.36
 trazo(k,arco(cx,cy,r,r,35,200,12),h*.13,c2,d);trazo(k,arco(cx,cy,r,r,215,380,12),h*.13,c2,d)
 trazo(k,suave([[cx-r*.55,cy-r*.05],[cx-r*.2,cy+r*.42],[cx+r*.1,cy+r*.05],[cx+r*.55,cy-r*.28]],4),h*.15,c2,d)
 trazo(k,suave([[cx-r*.5,cy-r*.42],[cx-r*.1,cy-r*.05],[cx+r*.18,cy+r*.42],[cx+r*.55,cy+r*.12]],4),h*.12,c2,d)
 escribe(k,'méderi',x+r*2+h*.3,y-h*.05,h*3.3,h*1.02,h*.14,c,d)
}
// Costado largo: losas a la vista, paños de ladrillo y ventanas claras de a dos.
function* larga(k,balcones){
 const {n,L}=k,N=Math.round(L/6.2),e=L/N
 for(let j=0;j<7;j++){
  const y=P0+j*PISO
  if(n)k.pa(con,CONC,0,y-.2,L,.42,.1)
  if(n<2){k.pa(vid,0x77848a,1,y+.75,L-2,1.75,.05);continue}
  for(let i=0;i<N;i++){
   const x=i*e+e*.5
   k.pa(sol,0xd9dad5,x,y+.3,e*.5-.25,2.6,.03)
   for(let v=0;v<2;v++)k.pa(vid,tono(semilla(i*3+v,j,k.giro)),x+.08+v*(e*.25-.12),y+.95,e*.25-.24,1.85,.05)
   k.pa(sol,0x9b9d99,x+.08,y+.38,e*.5-.41,.48,.05)
  }
  if(j%3===2)yield
 }
 if(n===1)for(let i=0;i<N;i++)k.pa(lad,LAD,i*e,P0,e*.5,7*PISO-.3,.08)
 // Ático de ventana corrida, bajo la placa de cubierta.
 k.pa(con,GRIS,0,28.65,L,2.95,.04);ventanal(k,.5,29,L-1,1.7,.06,0x5a676c,n===2?3.1:9,1.7,0xb9bcb8);k.cu(con,CONC,0,28.45,L,.25,0,.4)
 k.pa(sol,OSC,.4,1.1,L-.8,1.7,.03)
 if(balcones&&n)for(let j=0;j<7;j++){k.cu(con,0x8f8c83,L*.32,P0+j*PISO-.15,5.2,1.15,0,1.25);if(n===2)k.pa(sol,OSC,L*.32,P0+j*PISO+1,5.2,1.9,.07)}
}
// Testeros: dos machones de ladrillo, ventanal entre ellos y el tablero gris del letrero.
function testero(k){
 const {n,L}=k
 for(let j=0;j<7;j++){const y=P0+j*PISO;if(n){k.pa(con,CONC,0,y-.2,L,.42,.06);k.pa(vid,tono(semilla(j,3,k.giro)),1.2,y+.7,1.5,1.9,.04)}ventanal(k,L*.36,y+.35,L*.42,2.65,.05,0x75858b,1.35,1.3,0x8d9394)}
 if(n)for(const x of [L*.36-.55,L*.78])k.cu(con,GRIS,x,3,.55,25.8,0,.45)
 k.cu(sol,0x969b9d,-.15,28.5,L+.3,3.3,0,.3)
 if(n)logo(k,1.5,29.6,1.5,.32,0xe9e6df,NARANJA)
}
const bajas=(k,p=2,h=3.4)=>k.n&&ventanas(k,{y:1.5,pisos:p,h,paso:4.4,w:2.3,alto:1.35,marco:OSC,muro:[lad,LAD]})
function* dibujar(C){
 const {n}=C,B=(r,H,m,t,f,o)=>bloque(C,r,-.3,H,m,t,f,o),R=(...a)=>rect(q,...a)
 B(R(0,N,W,SUR),HT,[lad,LAD],TECHO,(k,i)=>{if(i===0||i===2)testero(k)});yield
 yield* larga(cara(C,q(0,N),q(0,SUR)),true);yield
 yield* larga(cara(C,q(W,SUR),q(W,N)));yield
 bloque(C,R(4,-78,18,-62),HT,HT+3.6,[lad,LAD],TECHO);for(const [a,c] of [[-112,-92],[-54,-36]])bloque(C,R(6,a,15,c),HT,HT+1.9,[con,0xbab7ad],TECHO)
 yield
 // Basamento occidental: ladrillo ciego hacia el parqueadero de la 30, con rejillas altas.
 B(R(-69.5,-129.7,-23.5,-26.2),8,[lad,LAD],0xb7b6af,(k,i)=>{
  if(!n)return
  k.cu(lad,LAD2,0,7.75,k.L,.27,-.05,.07);k.pa(con,0x8f8c84,0,-.1,k.L,.5,.04)
  if(i===3||i===1)for(let x=5;x<k.L-4;x+=8.6)k.pa(sol,OSC,x,5.6,1.5,.75,.03)
  if(i===0)bajas(k)
 });yield
 B(R(-76.5,-96.8,-69.5,-84.2),4.6,[lad,LAD2],TECHO);B(R(-23.5,-124,0,-60),4.4,[con,0xb3b0a6],0x9c9a92,null,[1,3]);yield
 // Remate bajo al sur de la torre.
 B(R(0,SUR,W,0),8.8,[lad,LAD],TECHO,(k,i)=>{if(i===0)return;for(const y of [1.2,5]){k.pa(con,CONC,0,y+2.1,k.L,.35,.05);ventanal(k,1,y,k.L-2,1.8,.05,0x68757a,n===2?1.9:9,1.8,0xc9cbc6)}},[0]);yield
 // Cubo del letrero, al lado de la torre: se lee desde la Carrera 30.
 B(R(-20,-90,-5,-76),23,[lad,LAD],TECHO,(k,i)=>{
  if(i===3&&n){logo(k,1.7,19,2.2,.05,0xd9d5cc);if(n===2)escribe(k,'Hospital Universitario Mayor',4.7,17.9,7.4,.42,.07,0xd9d5cc,.05)}
  if(i===2&&n)for(const x of [2,4.6,7.2])k.pa(sol,OSC,x,10.4,.9,.9,.03)});yield
 // Oriente: consulta externa y servicios.
 B(R(W,-79.9,57.3,-40.2),8.6,[lad,LAD],TECHO,(k,i)=>{if(i!==3)bajas(k)},[3]);yield
 B(R(32.2,-40.2,57,-8),6,[lad,LAD2],0x7e807e,(k,i)=>bajas(k,1),[0]);B(R(32.4,-8,48.6,2.5),4.4,[lad,LAD2],0x9c9b95,k=>bajas(k,1),[0]);yield
 B(R(W,-135,33.6,-79.9),8,[con,0xa7a89f],TECHO,(k,i)=>{if(i===1)bajas(k)},[2,3]);yield
 // Cuerpo de lámina gris sobre la entrada, con su ventana corrida.
 B(R(0,-134,W+3,N),11.6,[con,GRIS],0xc0c2be,(k,i)=>{if(i===2)return;ventanal(k,.6,4.6,k.L-1.2,1.7,.05,0x6a777c,1.6,1.7,0xc4c7c4);if(n)k.pa(lad,LAD,0,-.1,k.L,4.3,.04);if(n===2)for(let y=7.4;y<11.4;y+=.65)k.pa(sol,0x5a5f62,0,y,k.L,.05,.02)},[2]);yield
 // Entradas de la Calle 24: volumen bajo de ladrillo con friso de concreto.
 B(R(0,-145,58.6,-134),4.6,[lad,LAD],0xa3a39c,(k,i)=>{
  k.pa(con,0xa9a79c,0,3.1,k.L,1.5,.05);if(!n)return
  k.cu(con,0xb1afa4,-.3,3.05,k.L+.6,.3,0,i===0?1.4:.3)
  if(i!==0)return bajas(k,1)
  ventanas(k,{y:1.1,pisos:1,h:3,x0:3,x1:k.L*.45,paso:4.2,w:2.6,alto:1.6,marco:OSC,muro:[lad,LAD]});ventanal(k,k.L*.52,.1,8,2.8,.05,0x5d6b70,1.6,2.8,OSC)
 });yield
 // Entrada de carros: caseta y viga de concreto con su tablero verde limón, sin tapar el paso.
 B(R(61.6,-144,66.2,-139.2),2.8,[con,0x9d9c94],0xa3a39c,k=>{if(n)k.pa(vid,0x55656a,.6,1.1,k.L-1.2,1.3,.04)});
 {const f=cara(C,q(74,-139.6),q(58.6,-139.6));f.bo(con,0xa9a79c,0,3.3,f.L,1.3,-3.8,0,0xa3a39c);for(const x of [.2,f.L-.2])f.va(0x8f8d84,[x,0,-1.9],[x,3.3,-1.9],.2,8)
 const g=cara(C,q(58.6,-143.4),q(74,-143.4));if(n)g.cu(sol,0x9db52f,5.6,3.4,4.2,1.1,.01,.25)}yield
 // Urgencias: cubierta blanca de ambulancias entre los dos volúmenes.
 if(n){
  const f=cara(C,q(-3,-140.5),q(-20.5,-140.5)),L=f.L
  f.bo(con,0xe6e6e0,0,3.7,L,.8,-9.5,0,0xeceae4);for(const x of [.6,L-.6])for(const d of [-.6,-8.8])f.va(0xb9bbb7,[x,0,d],[x,3.7,d],.14,6)
  f.pa(sol,0xc22a24,L*.2,3.78,L*.6,.64,.05);escribe(f,'URGENCIAS',L*.29,3.92,L*.42,.38,.085,0xf4f3ee,.07)
  const t=cara(C,q(-3,-130.9),q(-20.5,-130.9));t.pa(con,0xc9c7bf,0,-.1,L,3.8,0);ventanal(t,4,.1,8,2.7,.05,0x6d7b80,2,2.7,0xb9bdbd)
  yield
 }
 // Patio sur: cuarto de máquinas, tanque de oxígeno y portería de ladrillo con franjas blancas.
 B(R(-52,-24.8,-46,-11.3),4.4,[lad,LAD],TECHO);B(R(-45.6,-24.5,-29.4,-7),4.4,[con,0xd4d2ca],0xe9e8e3);B(R(-29,-24.9,-23.4,-4.2),4.4,[lad,LAD],TECHO);yield
 const M=n===2?14:8;B(Array.from({length:M},(_,i)=>q(-15+1.55*Math.cos(i*2*Math.PI/M),-9+1.55*Math.sin(i*2*Math.PI/M))),9,[sol,0xe9eae8],0xe3e4e1);yield
 B(porteria,5.2,[lad,LAD],0x8f8f8a,(k,i)=>{for(const y of [1.95,3.5])k.pa(sol,0xe4e2da,0,y,k.L,.42,.03);if(!n)return;ventanas(k,{y:.7,pisos:1,h:3,paso:4.6,w:1.5,alto:2,marco:0xe4e2da,muro:[lad,LAD],d:.05});k.pa(sol,0xe4e2da,0,5,k.L,.2,.05)});yield
}
export const mederi={nombre:'Méderi',predios:[2218219010,2218219011,2218219012,2218219013,2218219008,2218219014,2218219015],celda:'-1_27',centro:q(10,-70),alto:[33,37],vuelo:12,dibujar,
 ambulancias:[[...q(-8,-137),q.giro+Math.PI,0xd9741f],[...q(-14.5,-137),q.giro+Math.PI,0x1f4e9e]],
 // Árboles que taparían el patio de urgencias y la entrada de carros.
 libre(x,z){const [s,d]=q.inv(x,z);return d>-160&&d<-131&&(s>-22&&s<-2||s>57&&s<75)},
 muros:[[q(-3.6,-131.3),.3],[q(-19.9,-131.3),.3],[q(-3.6,-139.9),.3],[q(-19.9,-139.9),.3],[q(73.8,-141.5),.5]].map(([p,w])=>[...p,w,w,0]).concat([[...q(-15,-9),2.8,2.8,q.giro]])}
