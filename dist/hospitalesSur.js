// Hospitales del sur: Kennedy, El Tunal, Meissen, San Blas, La Victoria y Bosa. Plantas de Catastro, OpenStreetMap y la aérea;
// fachadas y letreros, de fotos de calle. Las piezas son las de hospitalesNorte.js.
import {planta,rect,cara,dentroDe,ventanal,trazo,escribe,arco,semilla,lad,con,sol,vid} from './clinicasPiezas.js'
import {masa,llena,letras,conjunto} from './hospitalesNorte.js'
const {cos,sin,PI,max,min,round,hypot}=Math
const abc={...letras,K:[.68,[[.08,0],[.08,1]],[[.62,1],[.1,.42]],[[.26,.58],[.66,0]]],J:[.52,[[.42,1],[.42,.26],...arco(.23,.24,.19,.24,0,-170,6)]],X:[.7,[[.02,0],[.68,1]],[[.02,1],[.68,0]]]}
const rotulo=(k,t,x,y,w,h,g,c,d)=>escribe(k,t,x,y,w,h,g,c,d,abc)
const LAD=0xb0603f,GRIS=0x74787d,CLARO=0xc3c2bb,TECHO=0xb4b3ad,VENTANA=0x3e4a50,BLANCO=0xecece8
const cajas=(C,q)=>(s0,d0,s1,d1,y,H,m,caras,f,t=TECHO)=>masa(C,rect(q,s0,d0,s1,d1),y,H,m,t,caras,f)
// Fachada de machones de ladrillo con paños de color entre ellos: una faja de vidrio por piso y vano, y montantes
// sólo en los dos primeros pisos que se ven.
function machones(k,{y0=0,H,pisos,vanos,ancho=1.7,pano,vidrio=VENTANA,alto=1.35,ante=1.15,perfil=0xb9bcba,x0=0,x1=k.L,desde=0}){
 const L=x1-x0,e=(L-ancho)/vanos,h=(H-y0)/pisos
 k.pa(sol,pano,x0+ancho,y0,L-2*ancho,H-y0,.03)
 for(let i=0;i<=vanos;i++)if(i&&i<vanos)k.cu(lad,LAD,x0+i*e,y0,ancho,H-y0+.5,0,.32)
 for(let i=0;i<vanos;i++)for(let j=desde;j<pisos;j++){
  const x=x0+i*e+ancho+.12,w=e-ancho-.24,y=y0+j*h+ante
  j<desde+2?ventanal(k,x,y,w,alto,.06,vidrio,w/3+.01,alto,perfil):k.pa(vid,vidrio,x,y,w,alto,.06)
 }
}
// Cara de dos triángulos con las ventanas del sombreador `urbano`, por el camino de las fachadas genéricas (8192 en V): uso
// institucional, un vano por módulo y e metros por piso. El color rojizo sale en ladrillo y los demás en pañete.
function fondo(b,k,y,H,c,modulo,e){
 const P=max(1,round((H-y)/e)),B=max(1,round(k.L/modulo)),u=2*1024+256+128,v=8192+P*512+16*16+.25
 b.face('urbano',[k.P(0,y,0),k.P(k.L,y,0),k.P(k.L,H,0),k.P(0,H,0)],c,[u,v,u+B,v,u+B,v+P,u,v+P])
}
// Juntas de panel: hiladas y unas pocas verticales.
function paneles(k,H,y0,c,e=1.5,v=4.2){
 for(let y=y0+e;y<H-.3;y+=e)k.pa(sol,c,0,y,k.L,.04,.012)
 for(let x=v;x<k.L-.6;x+=v)k.pa(sol,c,x,y0,.04,H-y0,.013)
}
// Tanque de oxígeno: cilindro blanco con la marca del proveedor hacia (a, b) en el marco q.
function tanque(C0,q,s,d,r,H,[a,b]){
 const M=C0.n===2?12:6,K={...C0,base:C0.altura(...q(s,d))}
 masa(K,Array.from({length:M},(_,i)=>q(s+r*cos(i*2*PI/M),d+r*sin(i*2*PI/M))),-.2,H,[sol,0xe9ebea],0xdfe2e1,'c')
 if(C0.n<2)return
 const w=r*.75,k=cara(K,q(s+a*(r+.04)-b*w,d+b*(r+.04)+a*w),q(s+a*(r+.04)+b*w,d+b*(r+.04)-a*w)),z=k.P(0,0,1),o=q(s,d),p=k.P(0,0,0)
 // La cara se voltea si quedó mirando hacia el tanque.
 const f=hypot(z[0]-o[0],z[2]-o[1])>hypot(p[0]-o[0],p[2]-o[1])?k:cara(K,q(s+a*(r+.04)+b*w,d+b*(r+.04)-a*w),q(s+a*(r+.04)-b*w,d+b*(r+.04)+a*w))
 f.pa(sol,0xe9ebea,0,H-1.7,2*w,.9,0);rotulo(f,'MESSER',.1,H-1.5,2*w-.2,.42,.09,0x2b3a78,.03)
}
// Manchas de color sobre un muro pintado: recuerdan los murales sin copiarlos.
function manchas(k,x0,x1,y0,y1,cs,n,d=.05){
 for(let j=0;j<n;j++){
  const w=.7+semilla(j,x0,3)*1.5,h=(y1-y0)*(.2+semilla(j,x0,5)*.28),x=x0+w+semilla(j,x0,1)*max(.1,x1-x0-2*w),y=y0+h+semilla(j,x0,2)*(y1-y0-2*h),g=semilla(j,x0,4)*60
  llena(k,arco(x,y,w,h,g,g+300,5),cs[j%cs.length],d+j*.002)
 }
}

// ---------- Hospital de Kennedy ----------
// s al oriente por la Avenida Primero de Mayo y d hacia adentro, desde el frente de ladrillo.
const ke=planta([-6894.2,11086.7],[-6852.1,11053.3])
const urgKe=[[84.5,7],[91,9],[96,15.5],[96.5,40],[89,50.5],[85,50.5]]
const curvaKe=[[85,51],...arco(59,51,25.6,26,8,90,9),[48,77],[48,46],[85,46]]
const cajasKe=[[-6,-5,58,9],[57,-6,63,7],[-16,-1,-6,10],[-48.5,3,-20,20],[-20,4,-16,18],[-54,4,-48.5,18],[-56,-6,-17,3],[-61,-2,-54,13],[6,-17.5,58,-5],[58,-12,76,0],[63,0,85,52],[8,9,63,50],[-20,30,16,50],[-4,50,16,64],[16,50,47,73],[-14,10,8,30]]
function* kennedy(C0){
 const {n,altura}=C0,C={...C0,base:altura(...ke(30,20))},B=cajas(C,ke),L=[lad,LAD],P=[con,CLARO],G=[con,GRIS],H=22.4
 // Cuerpo de ladrillo: ocho vanos de paño gris verdoso, seis pisos, y la torre del costado con su tira de escalera.
 B(-6,-5,58,9,-.4,H,L,'fcvc',k=>machones(k,{H,pisos:6,vanos:8,pano:0x858a80,desde:1}));yield
 B(57,-6,63,7,-.4,H+1.4,L,'FFcc',(k,i)=>{
  if(i!==1)return
  k.pa(sol,0x5a3a31,6.2,6.6,3,H-6.6,.03);for(let j=0;j<5;j++)ventanal(k,6.3,7+j*3.1,2.8,1.9,.06,0x77838a,.7,1.9,0xc9ccca)
  llena(k,arco(3.1,H-1.6,1.25,1.35,30,330,5),0xe6e8e8,.06)
 });yield
 // Prisma de vidrio entre los dos cuerpos.
 masa(C,[[-6,-3],[-6,10],[-16,10],[-16,5],[-12.5,-1]].map(p=>ke(...p)),-.4,20.6,[sol,0x7d8587],0x9fa6a6,'--cFF',k=>ventanal(k,.1,4,k.L-.2,16.4,.05,0x6c7b80,1.5,1.65,0x7a5a4c));yield
 // Torre de concreto con el nombre arriba, entre dos cantos de ladrillo.
 B(-48.5,3,-20,20,-.4,H,P,'F---',k=>{
  paneles(k,H,4,0xa3a39c,1.75,7.1)
  for(let i=0;i<4;i++)for(let j=1;j<6;j++){const x=1.7+i*7.1,y=j*3.55+.95;j>3?k.pa(vid,VENTANA,x,y,4,1.5,.05):ventanal(k,x,y,4,1.5,.05,VENTANA,2,1.5,0xb9bcba)}
  rotulo(k,'HOSPITAL OCCIDENTE DE KENNEDY',3.2,H-1.35,19.5,.92,.15,0xf0f1ef,.05)
 });yield
 const tira=k=>{for(let j=1;j<6;j++)ventanal(k,1.1,j*3.4+.4,2.1,2.7,.05,0x5d6b72,1.05,2.7,0x4c5155)}
 B(-20,4,-16,18,-.4,H-1.2,L,'Fc--',tira);B(-54,4,-48.5,18,-.4,H-.6,L,'F--c',tira)
 // Costado sur, a la vista desde la Diagonal 40A Sur: el mismo orden de ventanas del frente, juntas de panel y remate.
 {const k=cara(C,ke(-48.5,20),ke(-20,20)),h=(H+.4)/6;fondo(C.b,k,-.4,H,0x9d9d95,7.1,3.8)
 if(n===2){for(let j=1;j<6;j++)for(const y of [0,.72])k.pa(sol,0x77776f,0,j*h-.4+y,k.L,.05,.012);for(let i=1;i<4;i++)k.pa(sol,0x77776f,i*k.L/4,2,.05,H-2,.013);k.cu(con,0x8b8b84,0,H-.55,k.L,.6,0,.22)
  for(const [p,q] of [[ke(-48.5,18),ke(-48.5,20)],[ke(-20,20),ke(-20,18)]])cara(C,p,q).pa(con,0x9d9d95,0,-.4,2,H+.4)}} // cantos entre la torre y los muros de ladrillo
 fondo(C.b,cara(C,ke(-20,18),ke(-16,18)),-.4,H-1.2,LAD,4,3.6);fondo(C.b,cara(C,ke(-54,18),ke(-48.5,18)),-.4,H-.6,LAD,5.5,3.7);yield
 // Bajos: consulta gris con ventanas pequeñas y el anexo de ladrillo, azul y amarillo a dos aguas.
 B(-54,-6,-17,3,-.4,3.9,P,'Fc--',k=>{for(let x=2.5;x<k.L-2;x+=4.4)k.pa(vid,VENTANA,x,2.1,1.7,.75,.04);k.cu(sol,0x47688f,0,3.75,k.L,.2,0,.25)},0x8c9290)
 B(-61,-2,-54,13,-.4,9.4,L,'Fccc',k=>{
  k.pa(sol,0x3f6fb0,0,0,.7,9.4,.04);k.pa(sol,0x3f6fb0,k.L-.9,0,.9,9.4,.04);k.pa(sol,0xcaa64c,.7,7.2,k.L-1.6,2.2,.03);k.pa(vid,VENTANA,1.6,7.7,2.4,1.1,.05)
 },0x8c9290)
 if(n){const k=cara(C,ke(-54,-2),ke(-61,-2));k.li(sol,0xcaa64c,[[0,9.3,0],[k.L,9.3,0],[k.L/2,11.6,0]]);for(const [a,b,e,f] of [[0,9.3,k.L/2,11.6],[k.L/2,11.6,k.L,9.3]])k.li(sol,0x3f6fb0,[[a,b,.3],[e,f,.3],[e,f,-15],[a,b,-15]])}yield
 // Muro largo de los grafitis sobre el andén de la Primero de Mayo.
 B(6,-17.5,58,-5,-.4,5.3,L,'Fccc',k=>{
  for(let i=0;i<4;i++){
   const x=.9+i*13,w=11.2;k.pa(sol,[0x2d4f8e,0x5b86ae,0x31508a,0x4a6d9c][i],x,3.7,w,1.4,.03);ventanal(k,x,2.45,w,1.1,.04,0x2f3437,1.87,1.1,0x26292b);k.pa(sol,[0xd9a58c,0xc99a3a,0x7a3a4c,0x9aa3a8][i],x,-.3,w,2.6,.03)
   manchas(k,x+.2,x+w-.2,.1,2.25,[0x3a86a0,0xe8c94a,0x26282b,0xb3cdd3,0xc65a4a],7);manchas(k,x+.2,x+w-.2,3.75,5.05,[0xe7e9e8,0x1f2226,0xb9c6cf],4)
  }
 },0x8f9492);yield
 // Vestíbulo crema de la esquina, con su vidriera, y el aviso rojo de Urgencias.
 B(58,-12,76,0,-.4,6.4,P,'FF-c',(k,i)=>{
  paneles(k,6.4,0,0xa3a39c,1.6,3.6);if(i===0)ventanal(k,1,.1,9.5,3.3,.05,0x3a464c,1.6,1.65,0x8f9694);else k.pa(sol,0x2f3336,8.3,0,2.2,2.6,.04)
 });yield
 // Torre gris: esquina de paneles con el nombre, tramo claro y dos pisos de persianas verticales.
 B(63,0,85,52,-.4,18.3,G,'FFvv',(k,i)=>{
  if(i===0){paneles(k,18.3,5.6,0x5d6166,1.5,4.4);for(const y of [6.6,10.4,14.2]){k.pa(sol,0x4b4f54,4.4,y-.12,3.5,2.1,.03);ventanal(k,4.55,y,3.2,1.85,.05,0x59676d,1.6,1.2,0x33373a)}return}
  const X=k.L-11.5;k.pa(con,CLARO,X-3.2,8,3.2,10.5,.25);k.pa(sol,0x9a9ea0,0,8.6,X-3.2,9.4,.02)
  for(const y of [9.2,13.8]){k.pa(vid,0x46525a,.3,y,X-3.8,2.6,.05);for(let x=.6;x<X-4.2;x+=1.55){const w=.55+semilla(x,y,1)*.55;k.pa(sol,semilla(x,y,2)<.5?0x7f8487:0x8f9396,x,y-.6,w,4.1,.16)}}
  rotulo(k,'HOSPITAL OCCIDENTE DE KENNEDY',X+1.6,14.6,8.6,.62,.1,0xe9ebeb,.04);k.pa(sol,0x5d6166,X,11.6,11.5,.04,.02)
 });yield
 // Rotonda del suroriente, forrada de aletas grises.
 masa(C,curvaKe.map(p=>ke(...p)),-.4,18.3,G,TECHO,'F'.repeat(10)+'v--v',k=>{
  k.pa(sol,0x9a9ea0,0,4.6,k.L,13.7,.02);k.pa(vid,0x59676d,0,1,k.L,2,.03)
  for(const y of [5.2,9.8,14.4])k.pa(vid,0x4b575e,0,y,k.L,2.3,.04)
  for(let x=.3;x<k.L-.3;x+=1.35)k.pa(sol,0x868b8e,x,4.6,.5,13.6,.18)
 });yield
 // Urgencias: segundo piso volado de paneles claros con celosía negra, sobre un soportal de columnas.
 const ur=urgKe.map(p=>ke(...p)),dentro=[[84.5,9],[88.5,13],[89,48],[85,48]].map(p=>ke(...p))
 masa(C,ur,4.4,8.8,P,0xa9a9a3,'FFFFF-',(k,i)=>{
  if(i===0){k.pa(con,0x4f5358,0,4.4,k.L,4.4,.03);return}
  paneles(k,8.8,4.4,0xa3a39c,1.1,3.6)
  if(i===1)rotulo(k,'URGENCIAS',1.1,5.5,k.L-2.4,1.05,.25,0xc9262c,.06)
  if(i===2){k.pa(sol,0x2b2e30,1.6,4.95,k.L-3.2,3.3,.03);k.pa(vid,0x3f4a50,1.8,5.9,k.L*.42,1.3,.045);for(let x=2;x<k.L-1.8;x+=.75)k.pa(sol,0x565b5e,x,4.95,.22,3.3,.1)}
 })
 {const q=ur.map(p=>[p[0],p[1]]);if(n)for(const t of [[0,1,2],[0,2,3],[0,3,4],[0,4,5]]){const p=t.map(i=>[q[i][0],4.4+C.base-altura(...q[i]),q[i][1]]),g=(p[1][0]-p[0][0])*(p[2][2]-p[0][2])-(p[1][2]-p[0][2])*(p[2][0]-p[0][0]);C.b.face(sol,g>0?p:p.reverse(),0xb9b8b0,[0,0,1,0,1,1])}}
 masa(C,dentro,-.4,4.4,[con,0x6d7175],null,'FF--',k=>ventanal(k,.4,.1,k.L-.8,3.2,.04,0x35424a,2.1,3.2,0x8b9193))
 if(n)for(const [s,d] of columnasKe){const k=cara(C,ke(s,d-.5),ke(s,d+.5));k.bo(con,0x4a4d51,0,-.2,1,4.6,-.5,.5)}yield
 // Cuerpos de atrás: ladrillo con cubierta de teja roja y los patios técnicos.
 B(8,9,63,50,-.4,9.6,L,'--vv',null,0x8d8f8c);B(-14,10,8,30,-.4,12.8,L,'v---',null,0x9a9a94);fondo(C.b,cara(C,ke(-14,30),ke(8,30)),-.4,12.8,LAD,5.5,3.3);fondo(C.b,cara(C,ke(-14,10),ke(-14,30)),-.4,12.8,LAD,5,3.3)
 B(-20,30,16,50,-.4,8.6,L,'vvvf',ventanasKe,0xb0483c);B(-4,50,16,64,-.4,8.6,L,'-vff',ventanasKe,0xb0483c);B(16,50,47,73,-.4,8.6,L,'vvfv',ventanasKe,0xb0483c);yield
 if(!n)return
 tanque(C0,ke,-27,25,1.5,10.5,[-.64,.77]);yield
 // Avisos rojos de pie en la entrada de Urgencias.
 if(n===2)for(const [s,d] of [[80.5,-5.5],[98.2,24]]){const k=cara(C,ke(s+.45,d),ke(s-.45,d));k.bo(sol,0xc9262c,0,0,.9,3.4,-.09,.09)}
}
const ventanasKe=k=>{for(let x=3;x<k.L-4;x+=8.2){k.pa(sol,0x3c4044,x-.5,0,.8,8.6,.05);ventanal(k,x+1.6,5,3.6,1.5,.05,0x5d6f78,1.8,1.5,0x35393c)}}
const columnasKe=[[95,16.5],[95.4,22.5],[95.4,28.5],[94.4,34.5],[92.8,39.8]]
const hospitalKennedy={nombre:'Hospital Occidente de Kennedy',celda:'-27_44',celdas:['-27_43'],dibujar:kennedy,alto:[22,26],tope:[5200,330,250],
 huellas:{2207024775:[...cajasKe.map(c=>rect(ke,...c)),curvaKe.map(p=>ke(...p)),[[84.5,9],[88.5,13],[89,48],[85,48]].map(p=>ke(...p))],2207024776:[]},
 muros:[[...ke(-27,25),2.8,2.8,ke.giro],...columnasKe.map(([s,d])=>[...ke(s,d),1,1,ke.giro]),[...ke(80.5,-5.5),.9,.25,ke.giro],[...ke(98.2,24),.9,.25,ke.giro]],
 ambulancias:[-42,-38,-34].map((s,i)=>[...ke(s,-12.5),ke.giro+PI,i%2?0x1f4e9e:0xd9741f]),
 pasos:{urgencias:[ke(98.5,25.5),ke(91,25.5)],vestíbulo:[ke(72,-20),ke(70,-13)],patio:[ke(-13,-20),ke(-13,-8)]},
 plazas:[[[58,-18.4],[73.7,-17.4],[83.5,-12.6],[89.8,-6.5],[94.4,1],[98,9.9],[98.7,19.4],[97.8,29.9],[96.1,39.8],[92.4,50.6],[89,50],[89,12],[84.5,8.6],[85.2,-.2],[76.2,-.2],[76.2,-12.2],[58,-12.2]].map(p=>ke(...p)),['asfalto',[[-57,-19.5],[-17,-18],[-17,-6.2],[-54.5,-6.2]].map(p=>ke(...p))]],
 copas:[[-24,-9,6,1],[-38,-9.2,7,4],[-45,-9.3,7,1]].map(([s,d,H,t])=>[...ke(s,d),H,t]),
 libre(x,z){const [s,d]=ke.inv(x,z);return s>-62&&s<100&&d>-18&&d<(s<-20?25:s<48?75:80)&&!(s>88&&d>52)}}

// ---------- Hospital El Tunal ----------
// s hacia la Carrera 20 y d hacia el norte, desde la esquina del ala del parqueadero.
const tu=planta([-2113.5,14285.9],[-2128.7,14260.1]),LTU=0xbd6a45,AZUL=0x2c4f9e
const nudoTu=[[36,3],[47,18.5],[47,32],[32.6,25],[30.5,15.5]],carpaTu=[[46.5,-.8],[53,-7],[63,2.6],[56.4,9]],capillaTu=[[62.3,-8],[67.5,-3.6],[73.7,-9.9],[66.9,-15.9]]
const cajasTu=[[0,0,36,15.5],[47,19.2,70.5,32.7],[-3,20,14.5,41.4],[7.4,41.4,31.8,57.4],[37,32.7,52,62],[7.4,65.2,46.5,90],[8.6,92,22.6,107],[49,75,64,102],[-3.4,53.1,3.8,70.4],[-19,8,-10.4,25],[-16.5,-16,-9.6,-5.2],[-1.5,-35,3.5,-31.4],[5,-45,45,-33],[45,-46.5,60,-31]]
function* tunal(C0){
 const {n,altura}=C0,C={...C0,base:altura(...tu(30,5))},B=cajas(C,tu),L=[lad,LTU],H=19.4,AZ=[sol,AZUL]
 const ala=(vanos,desde)=>k=>k.L<18?extremo(k):machones(k,{H,pisos:5,vanos,ancho:2.1,pano:AZUL,vidrio:0x8d9a9e,desde,perfil:0xdfe1df})
 // Testero: tres franjas azules y dos de ladrillo, con ventanas en la del medio.
 const extremo=k=>{const e=k.L/5;for(const i of [0,2,4])k.pa(sol,AZUL,i*e,0,e,H,.03);for(let j=1;j<5;j++)ventanal(k,2*e+.5,j*3.9+.9,e-1,1.5,.06,0x8d9a9e,.8,1.5,0xdfe1df)}
 B(0,0,36,15.5,-.4,H,L,'f-vf',ala(6,0),0x7d837d);yield
 B(47,19.2,70.5,32.7,-.4,H,L,'ffv-',ala(4,0),0x7d837d);yield
 // Nudo de la entrada: paño ciego de ladrillo con el tablero azul y la caja de los ascensores.
 masa(C,nudoTu.map(p=>tu(...p)),-.4,H+.6,L,0x8a8f8b,'F-cvc',k=>{
  k.pa(sol,0x27427f,k.L*.24,8.4,k.L*.52,4.6,.05);k.pa(sol,0xa9c4da,k.L*.31,9.2,k.L*.38,2.5,.07);k.pa(vid,0x5f7078,k.L-2.4,1,1.5,17,.05)
 });B(38,15,45,24,H+.5,H+3.4,AZ,'c',null,0x8a8f8b)
 // Vestíbulo bajo con su frontón de ladrillo.
 {const p=[[38.4,-1],[49.5,14.4],[47,18.3],[36.1,3]].map(q=>tu(...q));masa(C,p,-.4,4.6,L,0xa3a39c,'FFcF',k=>{if(k.L>10){ventanal(k,1.5,.1,k.L-3,2.9,.05,0x4e5e66,2,2.9,0xdfe1df);k.cu(sol,AZUL,.6,3.1,k.L-1.2,.4,0,1.2)}})}yield
 // Cuerpos del fondo.
 B(-3,20,14.5,41.4,-.4,10.6,L,'v-vv',null,0x8d918c);B(7.4,41.4,31.8,57.4,-.4,10.6,L,'cvvv',null,0x8d918c)
 B(37,32.7,52,62,-.4,5.2,[con,CLARO],'-vcv',null,0xd5d9d8);B(7.4,65.2,46.5,90,-.4,7,L,'vvvv',null,0x7d837d);B(8.6,92,22.6,107,-.4,5,L,'vvvv',null,0xb9bdbb);B(49,75,64,102,-.4,5,L,'vvvv',null,0x7d837d)
 B(-3.4,53.1,3.8,70.4,-.4,5.2,L,'vcvv',null,0x7d837d);B(-19,8,-10.4,25,-.4,5.6,L,'cvcv',null,0x7d837d);B(-16.5,-16,-9.6,-5.2,-.4,4.4,[con,0xb9b7ae],'cvcc',null,0xc9c5bd);B(-1.5,-35,3.5,-31.4,-.4,4.2,[con,BLANCO],'ccvc',null,0xb9bab6);yield
 // Unidad nueva de la esquina: pisos blancos y, volada encima, la caja de franjas azules y grises.
 const franjas=(k,y0,H)=>{
  const M=round((H-y0)/.86),h=(H-y0)/M,cs=[0x4f86a8,0xc8cfd3,0x8b9296,0xdfe3e4,0x4f86a8,0xc8cfd3]
  for(let j=0;j<M;j++){let x=0,i=0;while(x<k.L-.05){const w=min(k.L-x,3+semilla(i,j,k.L)*4.5),r=semilla(j,i,2);if(r<.72)k.pa(sol,cs[round(r*7)%6],x,y0+j*h,w,h-.04,.02);x+=w;i++}}
 }
 const W=[con,BLANCO],piso=(k,ys)=>{for(const y of ys)ventanal(k,1.4,y,k.L-2.8,1.9,.05,0x6e8088,3.2,1.9,0xf2f3f1)}
 B(45,-46.5,60,-31,-.4,8.8,W,'fff-',k=>piso(k,[1.3,5.2]))
 B(44,-48.2,62,-29.4,8.8,15.4,[sol,0xc8cfd3],'FFFF',(k,i)=>{franjas(k,8.8,15.4);if(i===1||i===0){k.pa(sol,0x4a5358,k.L*.2,11,k.L*.6,2.4,.05);ventanal(k,k.L*.2+.2,11.2,k.L*.6-.4,2,.07,0x7c8e96,1.8,2,0xe9ebea)}},0xeceeed)
 if(n){const p=[[44,-48.2],[62,-48.2],[62,-29.4],[44,-29.4]].map(q=>tu(...q)).map(([x,z])=>[x,8.8+C.base-altura(x,z),z]);C.b.face(sol,p,0xdde0e0,[0,0,1,0,1,1,0,1])}yield
 B(5,-45,45,-33,-.4,11.6,W,'f-fv',k=>{piso(k,[1.3,5.1,8.7]);k.pa(sol,0x4f86a8,0,10.9,k.L,.7,.04)},0xeceeed);yield
 // Carpa blanca de espera y casetas de la portería.
 masa(C,carpaTu.map(p=>tu(...p)),-.4,4.2,[sol,BLANCO],0xf2f3f1,'c');masa(C,capillaTu.map(p=>tu(...p)),-.4,3.8,L,0xb9bab6,'cccc');yield
 if(!n)return
 tanque(C0,tu,79.2,9.5,1.35,6.6,[1,.1])
 // Urgencias: marquesina sobre la entrada de carros, con el aviso azul mirando a la carrera.
 {const K={...C0,base:altura(...tu(76.4,-15.6))},k=cara(K,tu(77.2,-10.5),tu(75.1,-20.5));k.bo(sol,0x8f9698,0,3.6,k.L,.18,-3.6,.5,0xb5babb);k.bo(sol,0x2f86c6,.2,3.8,k.L-.4,1.15,.2,.5)
 for(const x of [.15,k.L-.3])k.bo(sol,0x8f9698,x,0,.16,3.7,-.1,.08)
 if(n===2)rotulo(k,'URGENCIAS',2,4.05,k.L-3.6,.66,.14,0xf4f6f7,.53)
 k.bo(sol,0x2f86c6,k.L-3.4,5.05,2.6,1.7,.25,.45);if(n===2)rotulo(k,'URGENCIAS',k.L-3.2,5.75,2.2,.34,.07,0xf4f6f7,.48)}yield
 {const K={...C0,base:altura(...tu(74.6,-25.4))},k=cara(K,tu(75.4,-22.4),tu(74.1,-28.4));k.bo(sol,BLANCO,0,2.9,k.L,.16,-1.2,1.3,0xf2f3f1);for(const x of [.1,k.L-.2])k.bo(sol,0xdfe1df,x,0,.12,2.9,-.1,.02)}
 // Obra de la torre nueva: placa de cimentación y arranques de columnas, como se veía en la aérea.
 {const K={...C0,base:altura(...tu(76,60))},M=n===2?[4,6]:[2,3];masa(K,rect(tu,68,45,88,82),-.4,.35,[con,0xb3aa98],0xb9b09d,'c')
 for(let i=0;i<M[0];i++)for(let j=0;j<M[1];j++){const k=cara(K,tu(70+i*16/(M[0]-1),48+j*31/(M[1]-1)),tu(70.6+i*16/(M[0]-1),48+j*31/(M[1]-1)));k.bo(con,0xa49c8c,0,.3,.6,1.1+semilla(i,j,1)*1.6,-.6,0)}}
}
const hospitalTunal={nombre:'Hospital El Tunal',celda:'-8_56',dibujar:tunal,alto:[19,24],tope:[5200,380,250],
 huellas:{2215753254:[...cajasTu.slice(0,8).map(c=>rect(tu,...c)),nudoTu.map(p=>tu(...p)),[[38.4,-1],[49.5,14.4],[47,18.3],[36.1,3]].map(p=>tu(...p)),carpaTu.map(p=>tu(...p)),rect(tu,68,45,88,82)],
  2215753255:[capillaTu.map(p=>tu(...p))],2215753256:cajasTu.slice(12).map(c=>rect(tu,...c)),2215753257:[rect(tu,...cajasTu[9])],2215753258:[rect(tu,...cajasTu[11])],2215753259:[rect(tu,...cajasTu[10])],2215753263:[rect(tu,...cajasTu[8])],2215753264:[]},
 muros:[[...tu(79.2,9.5),2.5,2.5,tu.giro],...[[77.1,-10.7],[75.2,-20.2],[75.4,-22.5],[74.1,-28.3]].map(p=>[...tu(...p),.3,.3,tu.giro])],
 ambulancias:[[20,-17],[24,-17],[28,-17]].map(([s,d],i)=>[...tu(s,d),tu.giro,i%2?0x1f4e9e:0xd9741f]).concat([[...tu(66,-22),tu.giro-PI/2,0xd9741f]]),
 pasos:{urgencias:[tu(80,-15),tu(64,-19)],entrada:[tu(64,-19),tu(46,-14),tu(47,4)]},
 plazas:[['asfalto',[[-8,-29.6],[43.8,-29.2],[62.2,-29],[74.6,-22.6],[76.6,-11],[66.6,-16.4],[61.8,-8.4],[52.6,-10.4],[45,-3.6],[38,-1.4],[-8,-.4]].map(p=>tu(...p))]],
 copas:[[51,-15,8,2],[67,6,11,3],[71,2,10,3],[74,8,9,3],[22,33,8,1],[70.5,-36,7,4],[67,-50,8,1]].map(([s,d,H,t])=>[...tu(s,d),H,t]),
 libre(x,z){const [s,d]=tu.inv(x,z);return s>-20&&s<78&&d>-49&&d<108&&!(s>62.5&&d<-30)||s>=78&&s<90&&d>34&&d<86}}

// ---------- Hospital de Meissen ----------
// s hacia la Calle 60G Sur y d hacia la Carrera 18A Bis, desde la esquina de la Avenida Boyacá.
const me=planta([-2513.2,15967],[-2464,15913.9]),CEM=0xa3a7a8,LME=0xb9694a,AZM=0x2f5c98
const prismaMe=[[50,-35.6],[57.3,-35],[58.8,-23],[50,-23]]
const cajasMe=[[0,-17.5,45,-1.5],[45,-16,53,-2.6],[53,-23,73,-2.6],[0,-46.5,50,-30],[-3.2,-30,0,-3],[8,-30,50,-16]]
// Lamas horizontales grises y claras, a tramos.
function lamas(k,x0,x1,y0,H,e=.62){
 k.pa(sol,0xb9bdbd,x0,y0,x1-x0,H-y0,.03)
 for(let j=0,y=y0+.1;y<H-e;j++,y+=e){let x=x0+semilla(j,x0,1)*1.4;for(let i=0;x<x1-.3&&i<6;i++){const w=min(x1-x,1.3+semilla(i,j,2)*2.6);k.pa(sol,0x4d5659,x,y,w,e*.48,.06);x+=w+.9+semilla(j,i,3)*1.6}}
}
function* meissen(C0){
 const {n,altura}=C0,C={...C0,base:altura(...me(40,-20))},B=cajas(C,me),P=[con,CEM],H=21.6,T=0x3f74ad
 // Cara larga: concreto abajo, paño de ladrillo volado en los tres pisos altos y ventanas por parejas.
 const cara5=(x0,x1,paso=5.2)=>k=>{
  const a=x0,b=k.L-x1;k.cu(lad,LME,a,9.4,b-a,11.6,0,.35,0x9d5a3f)
  const N=max(1,round((b-a)/paso)),e=(b-a)/N
  for(let i=0;i<N;i++)for(const [j,y] of [1.3,5.4,10.5,14.3,18.1].entries()){
   const x=a+i*e+e/2-1.55,d=j<2?.04:.39,g=j<2;if(j===0&&i%3===1){ventanal(k,x-.6,y-.2,4.2,1.9,d,0x54727d,1.05,1.9,0xd9dcdb);continue}
   for(const u of [0,1.65]){k.pa(sol,0xd5d8d7,x+u-.05,y-.05,1.5,g?1.45:1.75,d);k.pa(vid,0x64818c,x+u+.02,y+.02,1.36,g?1.31:1.61,d+.03)}
  }
 }
 // Testero de la avenida: concreto con la escalera de emergencia en zigzag.
 const escape=x0=>k=>{
  for(let y=3.9;y<H;y+=3.9)k.pa(sol,0x8d9293,0,y,k.L,.05,.02)
  for(let j=0;j<3;j++){
   const y=8.7+j*3.9,x=x0,L=6,z=j%2,p=[[x+(z?L:0),y,.9],[x+(z?0:L),y+3.9,.9]]
   k.bo(sol,0x54585a,x-1.1,y-.12,1.2,.12,.05,1.7);k.bo(sol,0x54585a,x+L-.1,y-.12,1.2,.12,.05,1.7)
   k.va(0x54585a,...p,.16,4);for(const h of [.55,1.05])k.va(0x6a6f71,...p.map(([a,b,c])=>[a,b+h,1.65]),.035,4)
   k.pa(vid,0x4b5d65,x+(z?L-.9:-.9),y,.9,2,.04)
  }
 }
 B(0,-17.5,45,-1.5,-.4,H,P,'--fF',(k,i)=>i===2?cara5(2.5,1)(k):escape(5.5)(k),T);B(0,-17.5,45,-1.5,8,H,P,'v---');yield
 B(45,-16,53,-2.6,-.4,H-1.2,[con,AZM],'v-F-',k=>{for(let j=0;j<5;j++)for(const x of [1.2,4.6])ventanal(k,x,1.4+j*4,1.9,1.5,.05,0x64818c,.95,1.5,0xd5d8d7)},T);yield
 B(53,-23,73,-2.6,-.4,H,P,'FFf-',(k,i)=>{
  if(i===0){lamas(k,0,3.2,2.2,H);cara5(3.4,.4,5.6)(k);k.pa(sol,0x24292b,10.6,1.1,3.4,2.9,.06);return}
  if(i===2)return cara5(.4,2.5)(k)
  for(let y=3.9;y<H;y+=3.9)k.pa(sol,0x8d9293,0,y,k.L,.05,.02)
  ventanal(k,1,1.4,8.6,2.6,.05,0x4b8791,1.72,2.6,0xd5d8d7);for(const y of [6,10,14])for(const x of [3,12]){k.pa(vid,0x64818c,x,y,2.6,1.6,.05)}
 },T);yield
 // Ala norte: su esquina azul con el ducto de lámina.
 B(0,-46.5,50,-30,-.4,H,P,'fF-F',(k,i)=>{
  if(i===3)return escape(5)(k)
  if(i===0){k.pa(sol,AZM,0,-.4,6.4,H+.4,.03);return cara5(7,2.5)(k)}
  k.pa(sol,AZM,8.6,8.6,k.L-8.6,H-8.6,.03);k.pa(sol,0x28508a,8.6,0,k.L-8.6,8.6,.03)
  k.cu(lad,LME,1.4,6,4.2,14.6,0,.3);for(const y of [7.4,11.6,15.4,18.1])ventanal(k,2.1,y,2.8,2,.34,0x64818c,1.4,2,0xd5d8d7)
  k.cu(sol,0xcfd3d3,6.5,5.6,1.9,H-4.8,0,1.1);k.pa(sol,0x34383a,7.1,6.2,.5,H-6,1.13)
 },T);B(0,-46.5,50,-30,8,H,P,'--v-');yield
 // Prisma de lamas de la entrada, con el nombre arriba y la arista verde.
 masa(C,prismaMe.map(p=>me(...p)),-.4,13.4,[con,CEM],0x8b9192,'FF--',(k,i)=>{
  lamas(k,0,k.L,1.2,13);const v=0x35524f;i===0?k.pa(sol,v,0,1.2,3.2,12.2,.09):k.pa(sol,v,k.L-1.9,1.2,1.9,12.2,.09)
  if(i===0){k.pa(sol,0x2b3133,k.L-3.2,1.1,2.4,2.7,.1);return}
  k.pa(sol,0xb9bdbd,0,10.9,k.L-1.9,2,.09);rotulo(k,'HOSPITAL DE MEISSEN',.25,11.45,k.L-2.4,1,.17,0x33393b,.12)
 });yield
 // Bajos azules de la avenida y patio de equipos.
 B(-3.2,-30,0,-3,-.4,8.4,[con,AZM],'c-cF',k=>{k.pa(sol,0x2b5fa6,0,-.4,k.L,5.2,.03);k.pa(sol,0x8fbbdd,k.L-9.5,5,9.5,3.4,.035);k.pa(sol,0x8fbbdd,0,5,5,3.4,.035);for(const x of [7,10,13])k.pa(vid,0x3f5a78,x,5.6,.8,1.7,.05);manchas(k,2,k.L-2,.5,3,[0x9ec24a,0xd9dbe0,0x1f2b45],8)},0x9aa0a0)
 B(8,-30,50,-16,-.4,8.2,P,'----',null,0x9aa09e);yield
 if(!n)return
 // Andén elevado de la entrada, con su baranda y la rampa.
 const R=[[50.4,-46],[56.5,-43.4],[63.5,-35.5],[72.8,-26],[72.8,-23.2],[59,-23.2],[57.5,-35.3],[50.4,-35.9]].map(p=>me(...p))
 masa(C0.n?{...C0,base:altura(...me(60,-34))}:C,R,-.4,.75,[con,0xb1b3b0],0xc2c3bf,'c')
 if(n===2)for(let i=0;i<3;i++){const k=cara({...C0,base:altura(...me(60,-34))},R[i+1],R[i]),L=k.L;for(const y of [1.25,1.75])k.va(0x9ea4a5,[.1,y,-.15],[L-.1,y,-.15],.035,4);for(let x=.1;x<L;x+=2.4)k.va(0x9ea4a5,[x,.7,-.15],[x,1.75,-.15],.03,4)}
}
const hospitalMeissen={nombre:'Hospital de Meissen',celda:'-10_63',dibujar:meissen,alto:[21,24],tope:[4700,200,120],
 huellas:Object.fromEntries(Array.from({length:21},(_,i)=>2215007777+i).filter(i=>i!==2215007797).map((id,i)=>[id,i?[]:[...cajasMe.map(c=>rect(me,...c)),prismaMe.map(p=>me(...p)),[[50.4,-46],[56.5,-43.4],[63.5,-35.5],[72.8,-26],[72.8,-23.2],[59,-23.2],[57.5,-35.3],[50.4,-35.9]].map(p=>me(...p))]])),
 muros:[],ambulancias:[[...me(75.6,-19.5),me.giro+PI/2,0xd9741f],[...me(75.6,-12.5),me.giro+PI/2,0x1f4e9e]],
 pasos:{entrada:[me(76,-29),me(68,-33),me(60,-41)],avenida:[me(-6,-32),me(-6,-6)]},
 plazas:[[[50.2,-48.5],[59.6,-48.5],[67,-35],[82,-18],[90,-9.4],[90,-2.6],[73.2,-2.2],[73.2,-26],[63.5,-35.7],[56.5,-43.6],[50.2,-46.2]].map(p=>me(...p))],
 copas:[[-4.6,-34,5,1]].map(([s,d,H,t])=>[...me(s,d),H,t]),
 libre(x,z){const [s,d]=me.inv(x,z);return s>-4&&s<78&&d>-48&&d<-.5&&!(s>64&&d<-36)}}

// ---------- Hospital de Bosa, el nuevo ----------
// Calle 73 Sur # 100A-53, entregado en diciembre de 2023. s hacia la Calle 73 Sur y d hacia el parque, desde la Carrera 103.
const nb=planta([-13129.69,11933.65],[-13054.97,11843.32]),HUESO=0xd3cdbd,VERDEB=0x3f7269,CAFE=0x4a302b,GRB=0xb4b2aa
const cubosNb=[[33,54,106.5,72],[33,88.8,106.5,107],[42,125.3,106.5,142.6]]
const zocaloNb=[[31,18,107,105],[31,105,102.5,131.4],[31,131.4,107,147.6]]
function* bosa(C0){
 const {n,altura}=C0,C={...C0,base:altura(...nb(107,80))},B=cajas(C,nb),V=[sol,VERDEB],P=[con,HUESO],HZ=9.2,H=24
 // Lámina verde acanalada del zócalo: un paño y sus nervios.
 const lamina=(k,x0,x1,y0,H1=HZ)=>{k.pa(sol,VERDEB,x0,y0,x1-x0,H1-y0,.25);if(n===2)for(let x=x0+.5;x<x1-.2;x+=1.15)k.pa(sol,0x315c55,x,y0,.32,H1-y0,.27)}
 // Franja baja de concreto con ventanas angostas y puertas.
 const bajo=(k,x0,x1,vs)=>{for(const [x,w,y,h] of vs)if(x0+x+w<x1)k.pa(h>2?sol:vid,h>2?0xa8a59b:0x4a565b,x0+x,y,w,h,.04)}
 // Frente de la Calle 73 Sur. El hondo de la entrada va aparte, 4,5 m adentro.
 B(31,18,107,105,-.4,HZ,[con,GRB],'FF-v',(k,i)=>{
  if(i===1){ // x = 105 - d
   lamina(k,0,8,3.3);lamina(k,8,36.5,1);lamina(k,36.5,k.L,3.3)
   if(n===2)bajo(k,0,k.L,[[2.4,1.6,.1,2.4],[38.5,.5,1.2,1.4],[43,1.7,.1,2.4],[52,.5,1.2,1.4],[55,.5,1.2,1.4],[59,2.6,.9,1.6],[63.4,1,.9,1.6],[67,.5,1.2,1.4],[69.6,.5,1.2,1.4],[72,2.2,.9,1.6],[76,2.4,.9,1.6],[80,1.4,.9,1.6]])
   return
  }
  // Frente de la Carrera 103: urgencias bajo la lámina; x = 107 - s.
  lamina(k,0,50,3.3);lamina(k,50,k.L,1);k.pa(sol,0x25282b,20,0,28,3.3,.04)
  for(const x of [20,28,36,44])k.cu(con,0xa3a19a,x,0,1.1,3.3,0,.3)
  for(const x of [22.4,30.4,38.4])ventanal(k,x,.1,4.4,2.7,.06,0x4a565b,1.1,2.7,0x8d9292);k.pa(sol,0x8d9292,51.6,.1,2.4,2.4,.28)
  if(n===2)rotulo(k,'URGENCIAS',3,3.55,8.6,1.05,.24,0xc9262c,.34)
 });yield
 B(31,105,102.5,131.4,-.4,HZ,[con,GRB],'-F-v',k=>{for(let j=0;j<4;j++)ventanal(k,1.6+j*6.4,.1,4.6,2.9,.05,0x3f4b50,1.15,2.9,0x8d9292)})
 // Costados del hondo de la entrada.
 if(n)for(const [p,q] of [[nb(102.5,105),nb(107,105)],[nb(107,131.4),nb(102.5,131.4)]])cara(C,p,q).pa(con,GRB,0,-.4,4.5,4.1)
 {const k=cara(C,nb(107,131.4),nb(107,105));k.pa(sol,VERDEB,0,3.6,k.L,HZ-3.6,0);lamina(k,0,k.L,3.6);k.li(con,0xa3a19a,[[0,3.6,-4.5],[k.L,3.6,-4.5],[k.L,3.6,0],[0,3.6,0]]);k.li(con,0xb4b3ad,[[0,HZ-.02,.25],[k.L,HZ-.02,.25],[k.L,HZ-.02,-4.5],[0,HZ-.02,-4.5]])
 for(const x of columnasNb)k.bo(con,0xa3a19a,131.4-x-.45,-.2,.9,3.8,-1.4,-.5)
 if(n){rotulo(k,'HOSPITAL',9.4,5.6,6.6,1.35,.2,0xf2f3f1,.32);if(n===2)rotulo(k,'DE',16.5,5.6,1.1,.72,.12,0xf2f3f1,.32);rotulo(k,'BOSA',18.1,5.6,3.7,1.35,.2,0xf2f3f1,.32)}}yield
 B(31,131.4,107,147.6,-.4,HZ,[con,GRB],'-FFv',(k,i)=>{lamina(k,0,k.L,.9);if(i===1&&n===2)k.pa(sol,0xa8a59b,k.L-4.4,.1,1.8,2.4,.29)});yield
 // Tres cajas de concreto claro, con el marco grueso y la celosía café al frente.
 for(const [j,[s0,d0,s1,d1]] of cubosNb.entries()){
  const vanos=k=>{ // tres pisos de ventanas a ritmo quebrado
   const m=k.L>30?6.6:7.4;for(let p=0;p<3;p++)for(let x=2.2;x<k.L-3;x+=m){const o=semilla(round(x),p,j)<.35?1.5:0;for(const [u,w] of [[o,1.5],[o+2.3,.9],[o+3.9,o?0:.9]])if(w&&x+u+w<k.L-1.2){if(p<2)k.pa(sol,0x8f9290,x+u-.06,HZ+1.75+p*4.7,w+.12,2.12,.03);k.pa(vid,0x59676c,x+u,HZ+1.8+p*4.7,w,2,.05)}}
  }
  B(s0,d0,s1,d1,HZ-.1,H,P,j<2?'fFfv':'fFfv',(k,i)=>{
   if(i!==1)return vanos(k)
   k.pa(sol,CAFE,.95,HZ+.85,k.L-1.9,H-HZ-1.8,.03)
   if(n===2)for(let x=1.15;x<k.L-1.1;x+=.62)k.pa(sol,0x2c1c1a,x,HZ+.85,.2,H-HZ-1.8,.05)
   for(const [x,y,w,h] of [[0,HZ,.95,H-HZ],[k.L-.95,HZ,.95,H-HZ],[.95,HZ,k.L-1.9,.85],[.95,H-.95,k.L-1.9,.95]])k.cu(con,0xdcd7c8,x,y,w,h,0,.8)
  },0xd8cfba);yield
 }
 // Cuerpo que une las dos primeras cajas y pabellón café de la Carrera 103.
 B(58,72,82,88.8,HZ-.1,20,[sol,CAFE],'-F-c',k=>{if(n===2)for(let x=.4;x<k.L;x+=.9)k.pa(sol,0x2c1c1a,x,HZ,.26,10.6,.03)},0xd8cfba)
 B(41,24,97,43,HZ-.1,14.4,[sol,0x6b4438],'FcvF',(k,i)=>{k.pa(sol,0x52332b,0,HZ,k.L*.18,5.2,.03);k.pa(sol,0x7a5040,k.L*.62,HZ,k.L*.2,5.2,.03);for(const x of [.2,.3,.36,.55,.7])k.pa(vid,0x39393a,k.L*x,10.2,1.6,.7,.05)},0xeceeed);yield
 if(n<2)return
 // Porterías de concreto de la Carrera 103 y tanque de oxígeno.
 for(const [s0,d0,s1,d1] of casetasNb)masa({...C0,base:altura(...nb((s0+s1)/2,(d0+d1)/2))},rect(nb,s0,d0,s1,d1),-.4,3.6,[con,0x9d9c97],0xa8a7a2,'FFFF',(k,i)=>{if(i===0)ventanal(k,k.L*.3,1,min(2.4,k.L*.4),1.5,.05,0x3f4b50,1.2,1.5,0xe3e5e3)})
 tanque(C0,nb,28.3,24,1.35,10,[-.3,-.95]);yield
 // Postes de luz dobles de la plazoleta.
 for(const [s,d] of postesNb){const k=cara({...C0,base:altura(...nb(s,d))},nb(s,d),nb(s,d+1));k.bo(con,0x9c988c,-.2,-.1,.4,1,-.2,.2);k.va(0xb9bdbc,[0,.9,0],[0,6.2,0],.06,5);for(const u of [-1,1]){k.va(0xb9bdbc,[0,6.1,0],[u*1.1,6.35,0],.04,4);k.bo(sol,0x5a5f60,u>0?1:-1.9,6.32,.9,.07,-.14,.14)}}
}
const columnasNb=[107.6,113.4,119.4,125.4],casetasNb=[[14.3,11,16.5,16.4],[88,9,97,12.6]],postesNb=[24,42,60,78,96,114,132,146].map(d=>[113,d])
const hospitalBosa={nombre:'Hospital de Bosa',celda:'-51_46',dibujar:bosa,alto:[23,27],tope:[5600,260,120],huellas:{},
 // El lote no tiene edificio en Catastro: el choque va por muros.
 muros:[...zocaloNb,...casetasNb].map(([a,c,e,f])=>[...nb((a+e)/2,(c+f)/2),e-a,f-c,nb.giro]).concat(columnasNb.map(d=>[...nb(105.9,d),.9,.9,nb.giro]),[[...nb(28.3,24),2.5,2.5,nb.giro]],postesNb.map(p=>[...nb(...p),.4,.4,nb.giro])),
 ambulancias:[[76,14.4],[80,14.4],[84,14.4]].map(([s,d],i)=>[...nb(s,d),nb.giro+PI,i%2?0x1f4e9e:0xd9741f]),
 pasos:{entrada:[nb(122,118),nb(110,116.5),nb(104.4,116.5)],urgencias:[nb(68,-2),nb(68,17)]},
 plazas:[[[107.2,2],[118.6,2],[118.6,156],[107.2,156]].map(p=>nb(...p)),['asfalto',[[58,2.2],[87,2.2],[87,17.8],[58,17.8]].map(p=>nb(...p))]],
 copas:[[121,12,5,1],[121,30,4,1],[121,48,5,2],[121,66,6,1],[121,100,5,1],[121,122,4,2],[121,140,5,1]].map(([s,d,H,t])=>[...nb(s,d),H,t]),
 libre(x,z){const [s,d]=nb.inv(x,z);return s>8&&s<119&&d>3&&d<157}}

// ---------- Antiguo Hospital de Bosa ----------
// Calle 65D Sur # 79C-90. Cerrado: urgencias pasó a la sede nueva en 2024 y el edificio se adecúa para otro uso. Sin letrero.
const bo=planta([-9545.2,13700.9],[-9574.7,13669.6]),viejoBo=[[1.6,42],[.7,0],[23.8,.3],[31.5,.3],[35,4.4],[35,10.4],[40.5,9.6],[39.6,.6],[43,0],[49.8,41.6]]
function* bosaViejo(C0){
 const {n,altura}=C0,C={...C0,base:altura(...bo(24,16))},W=[con,0xe4e3de]
 masa(C,viejoBo.map(p=>bo(...p)),-.4,7.4,W,0x8b8e8a,'v'+'F'+'c'.repeat(6)+'vv',k=>{
  // Muro plegado de la calle, con zócalo de piedra.
  if(n<2)return
  for(let x=0;x<k.L-2.8;x+=3.9){k.li(con,0xefeeea,[[x,-.3,.02],[x+3.2,-.3,.9],[x+3.2,7.4,.9],[x,7.4,.02]]);k.li(con,0xc4c3be,[[x+3.2,-.3,.9],[x+3.85,-.3,.02],[x+3.85,7.4,.02],[x+3.2,7.4,.9]]);k.li(con,0x9a8f84,[[x,-.3,.05],[x+3.2,-.3,.93],[x+3.2,1.7,.93],[x,1.7,.05]])}
 });yield
 if(n){const k=cara(C,bo(23.8,.3),bo(31.5,.3));k.pa(sol,0x4a4d50,2.4,0,2.2,2.4,.04);k.bo(sol,0x8c9091,.6,3.1,6.2,.15,0,1.9)}yield
}
const antiguoBosa={nombre:'Antiguo Hospital de Bosa',celda:'-37_54',dibujar:bosaViejo,alto:[7,9],tope:[260,60,50],sinLetrero:true,
 huellas:{2203371104:[viejoBo.map(p=>bo(...p))]},muros:[],pasos:{},libre(x,z){return dentroDe(x,z,viejoBo.map(p=>bo(...p)))}}

// ---------- Hospital de San Blas ----------
// s hacia el norte y d hacia la Carrera 4 Este, desde la esquina del cuerpo principal. Los árboles tapan casi todo desde la calle.
const bl=planta([2393,12130],[2416,12045]),LBL=0xa8583c
const cajasBl=[[1,6.4,38,24],[16,-4,42,4],[42,-10.5,84,9],[38,9,53,50],[-18,30,38,50],[-28,34,-18,56],[53,28,62,53],[5,50,36,62],[-44,18,-28,31]]
const rinonBl=[[-50,70],[-43,67],[-12,66],[-8.6,71],[-13,79],[-21,77],[-27,74.4],[-41,74.4],[-43,82],[-47,86],[-52,79]]
const casetaBl=[6.4,-34,9.4,-30],bajosBl=[[90,26,110,38],[113,24.5,124,36]]
// Ladrillo con cintas corridas de ventana blanca, una por piso.
const cintas=(pisos,h,y0=1.2)=>k=>{if(k.L<5)return;for(let j=0;j<pisos;j++){const y=y0+j*h;j<3?ventanal(k,.9,y,k.L-1.8,1.45,.05,0x5f6d73,2.1,1.45,0xe3e4e1):k.pa(vid,0x5f6d73,.9,y,k.L-1.8,1.45,.05);k.pa(sol,0xd9d8d2,.7,y-.16,k.L-1.4,.14,.09)}}
function* sanBlas(C0){
 const {n,altura}=C0,C={...C0,base:altura(...bl(20,10))},B=cajas(C,bl),L=[lad,LBL],G=0xaeb0ad
 B(1,6.4,38,24,-.4,14.6,L,'fvvf',cintas(4,3.6),G);yield
 B(16,-4,42,4,-.4,10.9,L,'fc-f',cintas(3,3.55),G);B(42,-10.5,84,9,-.4,10.9,L,'ffvc',cintas(3,3.55),G);B(38,9,53,50,-.4,10.9,L,'vvvv',null,G);yield
 B(-18,30,38,50,-.4,7.4,L,'v-vv',null,0x9fa19d);B(-28,34,-18,56,-.4,7.4,L,'v-vv',null,0x7f6a58);B(5,50,36,62,-.4,7.4,L,'-vvv',null,0x7f6a58);B(53,28,62,53,-.4,4.6,[con,CLARO],'cvc-',null,0xd9dad6);B(-44,18,-28,31,-.4,4.4,L,'vvvv',null,0x7f6a58);yield
 // Puerta principal: vidriera y marquesina hacia la vuelta de carros.
 if(n){const k=cara(C,bl(16,6.4),bl(1,6.4));ventanal(k,3,.1,8,2.9,.07,0x4a565b,1.33,2.9,0xd5d8d6);k.bo(con,0xd6d4cb,1.6,3.2,10.8,.35,.05,2.6)}
 masa({...C0,base:altura(...bl(-30,74))},rinonBl.map(p=>bl(...p)),-.4,4.4,[con,0xdfe0dc],0xe6e7e4,'v');yield
 for(const [s0,d0,s1,d1] of bajosBl)masa({...C0,base:altura(...bl((s0+s1)/2,(d0+d1)/2))},rect(bl,s0,d0,s1,d1),-.4,4.6,L,0x9b9d99,'vvvf',k=>{for(let x=1.5;x<k.L-3;x+=4)ventanal(k,x,1.4,2.4,1.3,.05,0x5f6d73,1.2,1.3,0xe3e4e1)})
 if(n<2)return
 // Portería blanca de la entrada, con su cubierta.
 const K={...C0,base:altura(...bl(8,-32))};masa(K,rect(bl,...casetaBl),-.4,2.9,[con,0xe9e9e5],null,'FFFF',k=>ventanal(k,k.L*.25,1,k.L*.5,1.2,.05,0x4a565b,1.1,1.2,0xd5d8d6));masa(K,rect(bl,5.9,-34.5,9.9,-29.5),2.9,3.15,[sol,0xf0f1ee],0xe3e5e2,'c')
}
const hospitalSanBlas={nombre:'Hospital de San Blas',celda:'9_48',celdas:['9_47','10_47','10_48'],dibujar:sanBlas,alto:[14,17],tope:[1400,190,140],sinLetrero:true,
 huellas:{2221110920:[...cajasBl.map(c=>rect(bl,...c)),rect(bl,...casetaBl)],2221110921:[],2221315584:[rect(bl,...bajosBl[1])],2221315585:[rect(bl,...bajosBl[0])],2221319738:[rinonBl.map(p=>bl(...p))]},
 muros:[],ambulancias:[-34,-29,-24,-19].map((s,i)=>[...bl(s,-13),bl.giro,i%2?0x1f4e9e:0xd9741f]),
 pasos:{entrada:[bl(5,-20),bl(5,3)]},plazas:[],
 libre(x,z){const [s,d]=bl.inv(x,z),e=(c,g=1)=>s>c[0]-g&&s<c[2]+g&&d>c[1]-g&&d<c[3]+g;return cajasBl.some(c=>e(c))||bajosBl.some(c=>e(c))||e(casetaBl)||dentroDe(x,z,rinonBl.map(p=>bl(...p)))}}

// ---------- Hospital La Victoria ----------
// s hacia el norte y d hacia el oriente, desde la esquina de la nave occidental. Ladrillo a la vista y cubiertas de teja roja oscura.
const vi=planta([2146.8,14407.5],[2163.5,14346.7]),LVI=0xb0603c,TVI=0x7a3a30
const cuerposVi=[
 [[[1.8,-8.7],[41.3,-3.3],[63,0],[61.5,6.4],[53.1,7.6],[33,8.6],[11.7,6.6],[-.5,8],[-7.9,-.9],[0,0]],8.2,'vvvvvfffff'],
 [[[25.7,10.4],[53,7.7],[64.6,9.7],[64,19.6],[77.9,21.3],[85.6,31.5],[82.6,36.4],[40,31],[22,29]],11.6,'vfffvvvvf'],
 [[[32.5,1],[39.5,2],[36.5,24],[29.5,23]],15.6,'cccc'],
 [[[22,29],[40,31],[82.6,36.4],[89,37.2],[90.2,53.9],[86.6,54],[86.4,59.2],[60.2,56.1],[59.3,61.4],[49.5,61],[18.7,56.1]],7.8,'--vvvvvffff'],
 [[[-7.8,13.4],[-8.4,18.9],[4.9,20.9],[2,40.2],[-6,38.6],[-18.4,27.2],[-17.6,12]],5.4,'vvfffcv']]
const bajosVi=[[[52,-10.2],[42.9,-10.3],[42,-11.4],[43.3,-21.2],[47.5,-21.6],[48,-27.8],[57.2,-26.6],[54.4,-12.1]],[[66,-9.7],[59.3,-8.8],[59.7,-12.6],[64.6,-15.6],[70.7,-17.4],[73.6,-20.9],[85.3,-20.4],[91.2,-19.8],[90.3,-11.1],[76.3,-11.1],[72,-4.8],[65.6,-6.1]]]
function* victoria(C0){
 const {n,altura}=C0,C={...C0,base:altura(...vi(30,25))},L=[lad,LVI]
 for(const [r,H,v] of cuerposVi){
  const suelto=H===5.4,K=suelto?{...C0,base:altura(...vi(-6,26))}:C
  // Franjas de ventanas altas y angostas, remate de ladrillo parado y, abajo, puertas de servicio.
  masa(K,r.map(p=>vi(...p)),-.4,H,L,TVI,v,(k,i)=>{
   if(k.L<4)return
   k.cu(lad,0x9a5233,0,H-.35,k.L,.35,0,.1)
   if(suelto){const N=round(k.L/3.4),e=k.L/N;for(let j=0;j<N;j++)ventanal(k,j*e+.4,3.5,e-.8,.95,.05,0x55606a,.9,.95,0xd9dad6);return}
   for(let y=H===7.8?4.9:5;y<H-1.4;y+=3.5)ventanal(k,1,y,k.L*.62,1,.05,0x59666c,1.5,1,0xe3e4e1)
   for(let x=1.4;x<k.L-3;x+=5.6){ventanal(k,x,1.3,2.4,1.3,.05,0x59666c,1.2,1.3,0xe3e4e1);if(round(x)%3===0)k.pa(sol,0xd5d6d2,x+3.3,0,1.3,2.3,.04)}
  });yield
 }
 for(const [i,r] of bajosVi.entries())masa({...C0,base:altura(...vi(...r[0]))},r.map(p=>vi(...p)),-.4,4.6,L,i?TVI:0x8e908c,'v')
 if(!n)return
 yield
 tanque(C0,vi,17.6,31.5,1.2,5.4,[-1,0])
 // Pórtico de la entrada de la Carrera 3A Este, con el nombre.
 const a=vi(138.6,45.3),c=vi(130.4,51.1),K={...C0,base:altura(...vi(134.5,48.2))}
 for(const k of [cara(K,a,c),cara(K,c,a)]){
  k.bo(sol,0xa9adb0,0,4.2,k.L,1.05,-.16,.16);if(n<2)break
  k.pa(sol,0x8fa7b5,.5,4.32,k.L-1,.82,.18);rotulo(k,'HOSPITAL LA VICTORIA',1,4.48,k.L-2,.52,.1,0xf6f7f6,.21)
 }
 {const k=cara(K,a,c);for(const x of [0,k.L-.35])k.bo(sol,0xa9adb0,x,-.1,.35,4.3,-.16,.16)}
}
const hospitalVictoria={nombre:'Hospital La Victoria',celda:'9_57',celdas:['8_56','8_57','9_56'],dibujar:victoria,alto:[15,19],tope:[2300,230,190],
 huellas:{2221147892:cuerposVi.slice(0,4).map(([r])=>r.map(p=>vi(...p))),2220943115:[cuerposVi[4][0].map(p=>vi(...p))],2220943114:[bajosVi[0].map(p=>vi(...p))],2220938754:[bajosVi[1].map(p=>vi(...p))]},
 muros:[[...vi(17.6,31.5),2.3,2.3,vi.giro],...[[138.4,45.4],[130.6,51]].map(p=>[...vi(...p),.5,.5,vi.giro])],
 ambulancias:[[...vi(12,31.5),vi.giro+.35,0xd9741f],[...vi(101,6),vi.giro+1,0x1f4e9e]],
 pasos:{patio:[vi(6.6,47),vi(10,40),vi(8,30),vi(12,14)]},
 plazas:[],
 libre(x,z){const [s,d]=vi.inv(x,z);return [...cuerposVi.map(c=>c[0]),...bajosVi].some(r=>dentroDe(s,d,r))||hypot(s-17.6,d-31.5)<2.5}}

const hospitales=[hospitalKennedy,hospitalTunal,hospitalMeissen,hospitalBosa,antiguoBosa,hospitalSanBlas,hospitalVictoria]
export {hospitales}
export const {sustituye,huellasCentro,dibujar,murosInstitucionales,arboladoOnce}=conjunto(hospitales)
