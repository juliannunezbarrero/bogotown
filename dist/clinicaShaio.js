// Fundación Clínica Shaio, Diagonal 115A # 70C-75. En el marco propio, s corre por la Diagonal de oriente a occidente
// desde la esquina de urgencias y d sale hacia la calle.
import {planta,rect,bloque,ventanas,ventanal,trazo,suave,escribe,romana,arco,lad,con,sol,vid,met,negro} from './clinicasPiezas.js'
const q=planta([-3048.8,-1084.6],[-3142.6,-1000.6]),en=p=>p.map(([s,d])=>q(s,d))
const LAD=0x946656,LAD2=0x855a4c,GRIS=0x5a5d60,OSC=0x3a3d40,TECHO=0xa9a9a4,LETRA=0xd3d6d8
const H1=14.3,H2=7.4,HT=21.5
const cuerpo=[[125.9,0],[0,0],[.1,-12.8],[13.8,-12.7],[13.8,-15.3],[3.8,-15.4],[4.3,-41.9],[7.7,-48.4],[40.2,-63.2],[88.8,-77.8],[94.4,-78],[118.2,-76],[118,-64],[121.9,-63.9],[123.1,-13],[126,-13]]
const servicio=[[126.6,-.1],[137.2,-.1],[138.9,-90.1],[94.4,-80.3],[118.2,-76.2],[127.8,-73.8],[127.2,-39.5]]
const consulta=[[-5,-.1],[-28.9,-.1],[-34.6,-7.4],[-46.4,-1.3],[-50.2,-3.5],[-55.5,-.1],[-83.7,-.1],[-31.1,-31.4],[-3.8,-48.6],[-3.8,-40.7],[-4.4,-27.8],[-8.7,-25.5],[-5,-20]]
// Emblema: las letras f, c y s que cierran un corazón, calcadas del aviso de la entrada.
const tr=p=>suave(p.map(([x,y])=>[(x-70)/425,(570-y)/425]),3)
const emblema=[tr([[190,310],[150,308],[118,325],[100,365],[106,410],[135,455],[185,502],[272,568]]),tr([[70,446],[198,446]]),
 tr([[248,325],[205,322],[168,335],[157,370],[175,405],[230,435],[300,457],[368,466]]),
 tr([[495,311],[400,292],[320,285],[278,307],[273,342],[310,374],[380,393],[435,415],[450,450],[430,485],[385,522],[322,570]])]
function aviso(k,x,y,W){
 escribe(k,'FUNDACION',x,y+1.4*W,W*.94,.125*W,.03*W,LETRA,.05,romana,.12);trazo(k,[[x+.725*W,y+1.545*W],[x+.765*W,y+1.585*W]],.016*W,LETRA,.05)
 escribe(k,'CLINICA',x,y+1.175*W,W*.96,.165*W,.036*W,LETRA,.05,romana,.12)
 escribe(k,'SHAIO',x+.01*W,y+.87*W,W*.98,.235*W,.046*W,LETRA,.05,romana,.12)
 for(const t of emblema)trazo(k,t.map(([u,v])=>[x+(.03+u*.97)*W,y+v*W]),.05*W,LETRA,.05)
}
// Edificio de los parteluces: ventanas de tres pisos entre aletas de ladrillo y una fila apaisada arriba.
function parteluces(k){
 const {n}=k,x0=3.4,x1=62.4,N=34,e=(x1-x0)/N
 if(!n){k.pa(vid,0x59625f,x0,1.2,x1-x0,8.8,.05);k.pa(vid,0x6a7473,x0,11,x1-x0,1.6,.05);return}
 k.pa(vid,0x4f5a5e,x0,1.15,x1-x0,8.9,.02)
 if(n===2)for(const y of [4,7])k.pa(sol,OSC,x0,y,x1-x0,.45,.035)
 for(let i=0;i<=N;i++)n===2?k.cu(lad,LAD,x0+i*e-.36,.7,.72,9.75,0,.34):i%2||k.pa(lad,LAD,x0+i*e-.7,.7,1.4,9.75,.1)
 k.cu(lad,LAD,x0-.36,10.05,x1-x0+.72,.5,0,.34)
 for(let i=0;i<10;i++){const x=x0+.5+i*(x1-x0-.4)/10;ventanal(k,x,10.95,5,1.65,.03,0x6b7678,1.25,1.65,negro);if(n===2)k.cu(lad,LAD2,x-.15,10.78,5.3,.17,0,.12)}
 k.cu(lad,LAD2,0,H1-.25,66,.27,-.05,.08)
 if(n<2)return
 for(const y of [5.2,8.6])k.pa(vid,0x4a5458,1.3,y,.9,.5,.04)
 k.pa(sol,0xb9bdbf,58.1,0,1.5,2.5,.36);k.pa(vid,0x59666b,58.2,.05,1.3,2.35,.38)
 k.pa(con,0x8b8a85,0,-.1,66,.55,.05)
}
function entrada(k){ // k arranca en s=66
 const {n}=k
 ventanal(k,.3,.25,4,HT-1,.06,0x475d63,4,2.55,0xaeb6b9)
 k.cu(con,GRIS,4.5,0,6.4,HT+.6,0,.55)
 if(n===2)for(let y=2.7;y<HT;y+=2.7)k.pa(sol,OSC,4.5,y,6.4,.035,.56)
 if(n===2)k.pa(sol,OSC,7.7,0,.035,HT,.56)
 if(n)aviso({...k,P:(x,y,d)=>k.P(x,y,d+.55)},5.55,3.9,4.2)
 // Puertas bajo el paño oscuro y la fila de rejillas.
 k.pa(con,OSC,11,0,9,8.6,.02)
 ventanal(k,11.4,.2,8.2,7,.05,0x3f4a50,2.7,1.75,0xaeb6b9)
 if(n===2){for(let i=0;i<5;i++)k.pa(sol,0x8a8f92,11.2,7.45+i*.2,8.6,.09,.08);k.pa(sol,0xc7cbcc,14.2,.15,3,2.5,.07);for(const x of [14.3,15.75])k.pa(vid,0x6b7a80,x,.2,1.35,2.35,.09);k.cu(con,OSC,13.2,2.8,5,.22,0,1.1)}
}
function ala(k){ // de la entrada hacia la Carrera 70D, s=86
 const {n,L}=k
 k.cu(lad,LAD2,0,H2-.22,L,.24,-.05,.07)
 if(!n){k.pa(vid,0x59625f,1,2.1,L-2,.95,.04);k.pa(vid,0x59625f,1,4.5,L-2,1.7,.04);return}
 for(const [x,w] of [[1,1.4],[3.2,3.4],[7.2,4.4],[12.4,3.6],[17,7],[24.8,9.2],[35,4]]){ventanal(k,x,2.05,w,.95,.03,0x4d585c,1.6,1,negro);if(n===2)k.cu(lad,LAD2,x-.1,1.9,w+.2,.15,0,.08)}
 for(const [x,w] of [[4.2,1.6],[8.6,2.2],[18.2,2.8],[26,4.6],[33.4,4.4]])ventanal(k,x,4.45,w,1.75,.03,0x5b676b,1.35,1.8,negro)
 if(n===2)for(const x of [6.4,7.4,21.6,23.4])k.pa(vid,0x4d585c,x,5.1,.8,.75,.04)
 for(const [x,w] of [[.2,3.6],[11.4,5.2],[32.6,6]])k.cu(con,OSC,x,6.35,w,1.35,0,1.05)
}
// Fachada abierta de las rampas: antepechos de concreto y vacío oscuro.
function rampas(k){
 for(const j of [1,2,3]){k.pa(sol,0x1f2224,.35,j*3.35+.75,k.L-.7,1.95,.03);k.n?k.cu(con,0xaaa79d,.2,j*3.35-.45,k.L-.4,1.2,0,.18):k.pa(con,0xaaa79d,.2,j*3.35-.45,k.L-.4,1.2,.05)
  if(k.n===2&&j===3)for(let x=1.6;x<k.L-1;x+=1.7)k.pa(sol,0x35393b,x,j*3.35+.75,.07,1.95,.05)}
}
function caraConsulta(k,i){
 const {n,L}=k
 if(i<6)k.pa(con,0x9b9a94,0,-.1,L,.5,.04)
 if(i===1||i===2){rampas(k);k.pa(sol,0x1f2224,.3,.1,L-.6,2.7,.03)
  if(i===2&&n){k.cu(sol,0xd8c73a,.4,2.25,L-.8,.75,.1,.24);escribe(k,'PARQUEADERO',1,2.62,3.7,.24,.055,0x23272a,.25);escribe(k,'PRIVADO',1.5,2.33,2.6,.22,.055,0x23272a,.25)}}
 if(i===3||i===4){
  if(i===4)rampas(k)
  k.pa(con,OSC,0,0,L,3.9,.06)
  if(i===4){ventanal(k,.3,.1,L-.6,2.7,.09,0x8fa0a2,1.55,2.7,negro);if(n===2){k.pa(sol,0xd9dad6,1.6,2.95,2.5,.8,.1);k.pa(vid,0x2d363a,2.1,.1,1.5,2.3,.12)}}
 }
 // Consulta externa: ladrillo con tres vitrinas esmeriladas.
 if(i===5)for(const x of [3.4,9.2,15,20.8])ventanal(k,x,.75,3.6,2.5,.04,0xaebcbf,3.6,2.5,negro)
 if(i===5&&n)ventanas(k,{y:5,pisos:3,h:3.3,paso:5.8,w:2.4,alto:1.5,marco:negro,muro:[lad,LAD]})
}
function* dibujar(C){
 const {n}=C,B=(r,H,m,t,f,o)=>bloque(C,r,-.3,H,m,t,f,o)
 // Cuerpo bajo de ladrillo que ocupa el lote y, encima o delante, cada edificio.
 B(en(cuerpo),H2,[lad,LAD],TECHO,(k,i)=>{if(i>7&&n)ventanas(k,{y:1.3,pisos:2,h:3.3,paso:4,w:2,marco:negro,muro:[lad,LAD]})},[0]);yield
 B(en(servicio),3.9,[con,0xb3b0a6],0x9c9a92);yield
 B(rect(q,0,-14,66,0),H1,[lad,LAD],TECHO,(k,i)=>{
  if(i===2)parteluces(k)
  if(i===3&&n){ // costado de urgencias; x corre desde el patio hacia la Diagonal o al revés según el marco
   const hacia=k.xz(0),f=q.inv(...hacia)[1]>-7?x=>x:x=>k.L-x
   for(const [y,w] of [[4.2,1.2],[7.4,1.4],[10.8,1.6]])k.pa(vid,0x59666a,f(6.2)-w/2,y,w,1.25,.04)
   const x=f(2.1),A=(g,h,d)=>k.P(x+.27-h,4.75+g,d)
   k.cu(sol,0x6d6f70,x-.6,4,1.2,6.4,0,.3)
   trazo(k,arco(x,9.6,.26,.26,0,360,14),.24,0xc22a24,.31)
   for(const v of [[[x-.22,9.6],[x+.22,9.6]],[[x,9.38],[x,9.82]]])trazo(k,v,.11,0xf2f2ef,.32)
   escribe({...k,P:A},'URGENCIAS',0,0,4.2,.54,.12,0xf2f2ef,.31);k.pa(sol,0xc22a24,x-.3,4.2,.6,.3,.31)
  }
  if(i===0&&n)ventanas(k,{y:1.2,pisos:4,h:3.4,paso:4,w:2,marco:negro,muro:[lad,LAD]})
 });yield
 // Entrada de vidrio y panel oscuro con el nombre.
 B(rect(q,66,-9,77,0),HT,[con,GRIS],0x8c8e8f,(k,i)=>{if(i===2)entrada(k);else if(n)ventanas(k,{y:H2+1.3,pisos:4,h:3.3,x0:1,x1:k.L-1,paso:3,w:2,marco:OSC,muro:[con,GRIS]})});yield
 B(rect(q,77,-9,86,0),8.6,[con,OSC],0x8c8e8f);yield
 B(rect(q,86,-15,125.9,0),H2,[lad,LAD],TECHO,(k,i)=>{if(i===2)ala(k)},[0]);yield
 // Torre de hospitalización, retirada, con cornisa oscura; al lado, los demás volúmenes que se ven en la aérea.
 B(rect(q,74,-64,90,-9),19.5,[con,0xc9c9c4],0x9a9c9d,(k,i)=>{k.cu(con,GRIS,0,18.2,k.L,1.3,-.05,.5);ventanas(k,{y:H2+1.1,pisos:3,h:3.5,paso:3,w:2.3,alto:1.7,marco:OSC,muro:[con,0xc9c9c4]})});yield
 B(rect(q,55,-33,72,-15),12.6,[con,0xdcdcd6],0xe4e4df);yield
 B(rect(q,7.6,-47,20,-17),12.8,[lad,LAD],TECHO,k=>ventanas(k,{y:H2+1,pisos:2,h:2.7,paso:3.4,w:1.8,alto:1.3,marco:negro,muro:[lad,LAD]}));yield
 B(rect(q,24,-45,50,-17),10.2,[lad,LAD],0x8f908d);yield
 B(rect(q,107,-74,117.6,-17),10.4,[lad,LAD],TECHO,k=>ventanas(k,{y:H2+.8,pisos:1,h:3,paso:3.6,w:2.2,alto:1.3,marco:negro,muro:[lad,LAD]}));yield
 const N=n===2?20:10;B(Array.from({length:N},(_,i)=>q(57+11*Math.cos(i*2*Math.PI/N),-48.5+11*Math.sin(i*2*Math.PI/N))),10.8,[lad,LAD],0x9d9d98);yield
 B(en(consulta),14,[lad,LAD],TECHO,caraConsulta);yield
 B(rect(q,-26,-29,-10,-6),15.6,[vid,0x7d8b8d],0x8d9795);yield
 if(n)for(const [s,d,w,l,h] of [[80,-30,6,14,2.2],[84,-52,5,6,1.8],[62,-24,5,4,1.2],[30,-30,7,8,1.6],[20,-7,4,3,1.3],[44,-7,5,3,1.3],[-36,-20,6,5,1.8]]){
  const y=s>73&&s<91?19.5:s>54&&s<73?12.6:s>23&&s<51&&d<-16?10.2:s<0?14:H1;bloque(C,rect(q,s-w/2,d-l/2,s+w/2,d+l/2),y,y+h,[met,0xb4b8b8],0xa4a8a8)}
}
export const shaio={nombre:'Clínica Shaio',predios:[797847844],celda:'-12_-4',centro:q(60,0),alto:[19,24],dibujar,
 // En la calle no hay árboles sobre el andén de la clínica: están en el de enfrente.
 libre(x,z){const [s,d]=q.inv(x,z);return s>-84&&s<128&&d>-1&&d<7},
 ambulancias:[[...q(-2.6,-9),q.giro+Math.PI,0x1f4e9e],[...q(-2.6,-17),q.giro+Math.PI,0xd9741f]]}
