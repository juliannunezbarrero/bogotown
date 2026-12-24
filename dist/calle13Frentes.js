// Los frentes de la Calle 13 que se reconocen, uno por uno, vistos en fotos de calle entre 2024 y 2025 (BBVA e Indufrial, en
// 2017). La huella es la del predio en su celda; aquí van alturas, fachada y avisos. u va de izquierda a derecha de quien
// mira desde la calle. Los letreros son trazos de almacenesMarcas.js.
import {herramientas,horario,centro,desde,borde,recta} from './nacional.js'
import {nave,cara,frente,caja,ventanal,ponerEnMuro,palabra,frase,mover,inclinar,placa,disco,cinta,arco,logoExito,gasolinera,totem,celdaDe} from './almacenesMarcas.js'
const {min,max,round,ceil,floor,hypot,abs,sin}=Math
const L1='#a5583f',L2='#8e4a38',gris='#a9adb0',negro='#1f2123',claro='#e4e3de',oscuro='#33393c'
const azar=(a,b)=>{const h=sin(a*12.9898+b*78.233)*43758.5453;return h-floor(h)}
// ---------- Avisos ----------
// Las letras van sólo de cerca; a media distancia queda la placa con una barra del color del nombre.
const W='#f2f2ef'
const unir=(...l)=>l.flat()
const chevrolet=n=>unir([['#d9a431',[[-3.95,.16],[-2.75,.16],[-2.5,.68],[-3.7,.68]],1],['#d9a431',[[-3.5,-.08],[-3.1,-.08],[-2.95,.92],[-3.35,.92]],1]],n===2?mover(palabra('CHEVROLET',W,{w:.44,h:.62,g:.13}),.65,.1):[[W,[[-1.5,.1],[2.8,.1],[2.8,.7],[-1.5,.7]]]])
const elipse=(c,x,y,rx,ry,g)=>cinta(arco(x,y,rx,ry,0,330,11),g,true).map(p=>[c,p,1])
const toyota=n=>unir([placa('#e9e9e6',-3.2,3.2,-.25,1.05)],n===2?unir(elipse('#8d9294',-2.4,.4,.5,.34,.07),elipse('#8d9294',-2.4,.4,.17,.33,.06),elipse('#8d9294',-2.4,.56,.33,.13,.06),mover(palabra('TOYOTA','#c9202c',{w:.5,h:.62,g:.13}),.6,.1,1,1)):[])
const ssangyong=n=>n===2?unir(elipse(W,-3.6,.36,.42,.3,.07),mover(palabra('SSANGYONG',W,{w:.46,h:.6,g:.1}),.55,.08)):[[W,[[-2.8,.1],[3.6,.1],[3.6,.6],[-2.8,.6]]]]
const suzuki=n=>unir([[W,[[-2.9,.3],[-2.3,.85],[-2.05,.62],[-2.6,.3]]],[W,[[-2.9,.1],[-2.35,.42],[-2.1,.42],[-2.65,-.12]]]],n===2?mover(palabra('SUZUKI',W,{w:.5,h:.66,g:.15}),.5,.05):[[W,[[-1.4,.1],[2.4,.1],[2.4,.6],[-1.4,.6]]]])
const bbva=n=>n<2?[]:palabra('BBVA',W,{w:.42,h:.58,g:.11})
const indufrial=n=>n<2?[]:unir(mover(frase('indu','#5d6a70',{w:.5,x:.52,g:.11}),-.95,0),mover(frase('frial','#2f9aa0',{w:.5,x:.52,g:.11}),.95,0))
const larueda=n=>n<2?[['#ea7a1f',[[-2,.1],[2,.1],[2,.7],[-2,.7]]]]:mover(inclinar(frase('LaRueda','#ea7a1f',{w:.62,x:.62,g:.2}),.12),0,.05)
const envia=n=>unir([placa('#c8202e',-2,2,-.2,1.05)],n===2?unir(mover(inclinar(frase('envia',W,{w:.5,x:.5,g:.13}),.16),.35,.12,1,1),[[W,[[-1.75,.3],[-1.15,.55],[-.95,.45],[-1.5,.2]],1],[W,[[-1.6,.6],[-1.05,.78],[-.85,.68],[-1.4,.48]],1]]):[])
const primax=n=>unir([['#e87722',[[-.55,1.5],[-.12,1.5],[.5,2.35],[.12,2.35]],1],['#e87722',[[-.12,1.5],[.25,1.5],[.55,1.05],[.2,1.05]],1],['#3b4350',[[-.5,.95],[-.15,.95],[.12,1.3],[-.18,1.36]],1]],n===2?mover(palabra('PRIMAX','#3b4350',{w:.24,h:.32,g:.075}),0,.3,1,1):[])
const dorado=n=>unir([placa('#1f3f8f',-6.4,6.4,-.5,3.1)],n===2?unir(mover(palabra('ELDORADO','#f0c22a',{w:.98,h:1.25,g:.27}),0,.75,1,1),n===2?mover(palabra('COLCHONES',W,{w:.3,h:.34,g:.07}),0,2.35,1,1):[]):[['#f0c22a',[[-5,.8],[5,.8],[5,1.9],[-5,1.9]],1]])
const metaza=n=>unir([placa('#dcdcd8',-2.1,2.1,-.2,1.05),['#6f7678',[[-1.9,.42],[-1.6,.1],[-1.3,.42],[-1.6,.74]],1]],n===2?mover(palabra('METAZA','#4d5557',{w:.36,h:.5,g:.1}),.35,.16,1,1):[])
// Grafiti sin palabras: firmas en zigzag, de color sobre su borde oscuro, del ancho que se ve en la foto.
function grafiti(k,f,u,v,h0,h1,s,tonos=['#39a0a8','#d9d9d2','#6f7fb0','#c96a8d','#5a9e55']){
 if(k.n<2)return
 const m=max(1,round((v-u)/2.4)),w=(v-u)/m,H=h1-h0
 for(let i=0;i<m;i++){
  if(m>4&&azar(i,s+21)<.42)continue // en un muro largo quedan claros entre firma y firma
  const n=4+floor(azar(i,s)*3),p=Array.from({length:n+1},(_,j)=>[(j/n-.5)*w*.82,(j%2?.86-.25*azar(i*7+j,s):.1+.22*azar(i*5+j,s+2))*H]),c=tonos[floor(azar(i+3,s)*tonos.length)],g=.26*H
  f.logo(u+w*(i+.5),h0,1,()=>[...cinta(p,g).map(q=>['#22242a',q,0]),...cinta(p,g*.62).map(q=>[c,q,1])],.05)
 }
}
// ---------- Cuerpo común ----------
// f(i): el lado i del predio, como fachada. Los lados sin mencionar quedan con el muro de la nave.
function* cuerpo(k,r,i,o){
 const c=centro(r),e=frente(r[i],r[(i+1)%r.length],c),y=o.y??max(k.altura(...e.a),k.altura(...e.q),k.altura(...desde(e,e.largo/2,0)))+.16
 const {L}=yield* nave(k,{p:r,muro:claro,techo:'#a3a29c',zocalo:null,antepecho:.6,...o,y})
 return {y,L,c,f:j=>{const q=frente(r[j],r[(j+1)%r.length],c);return cara(k,q.q,q.a,c,y)}}
}
// Fila de ventanas iguales entre u y v.
function ventanas(k,f,u,v,h0,h1,m,{lleno=.78,vidrio='#46565d',z=.08}={}){if(!k.n)return;const w=(v-u)/m;for(let i=0;i<m;i++)f.vidrio(u+w*(i+.5-lleno/2),u+w*(i+.5+lleno/2),h0,h1,z,vidrio)}
const cortina=(k,f,u,v,h,c='#7d8386')=>{f.paño(u,v,-.2,h,c,.06);if(k.n===2)for(let y=.35;y<h-.2;y+=.42)f.paño(u,v,y,y+.05,'#5f6568',.08)}

const dibujos={
 // Secretaría Distrital de Salud, Carrera 32: ladrillo con seis filas de ventanas corridas.
 *2217166337(k,r){
  const {L,y}=yield* cuerpo(k,r,4,{h:21,muro:L1,material:'ladrilloFoto',techo:'#8f8a80',remate:'#8e4a38'})
  for(const e of L){if(e.largo<17||!k.n)continue
   for(let i=0;i<6;i++){const h=2.6+i*3.05;k.paño(e,2.2,e.largo-6.5,y+h,1.5,'#39434a','glass',.05);if(k.n===2)k.paño(e,2.2,e.largo-6.5,y+h-.85,.8,'#a7a6a1','solid',.05)
    if(k.n===2)for(let u=2.2;u<e.largo-6.6;u+=3.6)k.paño(e,u-.07,u+.07,y+h-.85,2.35,'#8a4a38','solid',.09)}
   yield}
 },
 // Fábrica de ladrillo de la Carrera 35, con zócalo crema, y sus silos atrás.
 *2216797710(k,r){
  const {f}=yield* cuerpo(k,r,2,{h:7.6,muro:L1,material:'ladrilloFoto',techo:'#8b8a86',remate:'#7d4334'}),g=f(2)
  g.paño(0,g.W,-.5,3.1,'#c9b98f',.05);ventanas(k,g,2,g.W-2,4.4,6.1,8,{lleno:.7})
  if(k.n)for(let i=0;i<7;i++)g.paño(3+i*5.8,5.1+i*5.8,0,2.5,i%3?'#3f4447':'#6b5138',.08)
  yield
  for(const [x,z] of [[-1352,8148],[-1359,8150],[-1366,8152]]){const p=[x,z],h=k.altura(x,z);k.b.rod('solid','#e1e1dc',k.punto(p,h-.3),k.punto(p,h+12.5),3.1,3.1,k.n===2?14:8);k.b.rod('solid','#cfd0cb',k.punto(p,h+12.5),k.punto(p,h+14.3),3.1,.4,k.n===2?14:8)}
 },
 *2216797713(k,r){
  const {f}=yield* cuerpo(k,r,0,{h:13,muro:'#8c8778',material:'ladrilloFoto',techo:'#7f7d77'})
  for(let j=0;j<r.length;j++){const g=f(j);if(g.W>5&&g.W<40)for(let i=0;i<4;i++)ventanas(k,g,.8,g.W-.8,1.4+i*3,3.3+i*3,max(2,round(g.W/3.2)),{lleno:.86});yield}
 },
 // Chevrolet Automayor, Carrera 39: portal azul y sala de ventas de vidrio.
 *2216044067(k,r){
  const {f}=yield* cuerpo(k,r,0,{h:6.2,muro:'#dcdedd',techo:'#b9bcbb'}),g=f(0)
  g.paño(0,g.W,-.3,7.4,'#1f62ad',.35);g.paño(2.2,g.W-2.2,-.2,4.1,'#c3c8ca',.4);g.vidrio(2.8,g.W-2.8,0,3.7,.45);g.logo(g.W/2,5.1,1.35,chevrolet,.42);yield
  for(const j of [22,21,20,17,15,14,13]){if(j>=r.length)continue;const q=f(j);if(q.W<4)continue;q.vitrina(.4,q.W-.4,.1,4.2,{paso:2.6,vidrio:'#4f6068'});q.paño(0,q.W,4.4,6.2,'#e9eae8',.12);q.paño(0,q.W,4.3,4.55,'#1f62ad',.16);yield}
 },
 // Colegio La Merced: ladrillo y teja; desde la 13 lo tapan los árboles y la estación.
 *2215650822(k,r){
  const {L,y}=yield* cuerpo(k,r,0,{h:8.4,muro:L1,material:'ladrilloFoto',techo:'#b4623f',remate:'#a4583a'})
  for(const e of L){if(e.largo<17||!k.n)continue;const m=round(e.largo/4.2),w=e.largo/m;for(let i=0;i<m;i++)for(const h of [1.2,4.9])k.paño(e,w*(i+.2),w*(i+.8),y+h,1.9,'#46535a','glass',.05);yield}
 },
 // Edificio de paneles rojos, Carrera 42A.
 *2215650817(k,r){
  const {f}=yield* cuerpo(k,r,3,{h:8,muro:L2,material:'ladrilloFoto',techo:'#8b8a86'})
  for(const j of [3,0]){const g=f(j),m=max(4,round(g.W/2.6));g.paño(0,g.W,4.1,8.2,'#8f9496',.06);for(let i=0;i<m;i++)g.paño(g.W*(i+.1)/m,g.W*(i+.9)/m,4.7,7.6,'#8f2432',.12);cortina(k,g,.8,g.W*.45,3.4);g.vidrio(g.W*.55,g.W-.8,.3,3.2);yield}
 },
 // Toyota Distoyota: sala de lámina gris con la esquina redonda.
 *2215650828(k,r){
  const {f}=yield* cuerpo(k,r,0,{h:6.1,muro:'#b4b8ba',techo:'#9a9d9c'})
  for(const j of [0,7,6,5]){const g=f(j);if(g.W<2)continue;g.paño(0,g.W,3.7,6.3,'#b9bdbf',.18);if(k.n===2)for(let u=1.3;u<g.W;u+=1.3)g.paño(u,u+.03,3.7,6.3,'#8f9496',.2);g.vitrina(.2,g.W-.2,.05,3.6,{paso:2.5,vidrio:'#3f4c52',marco:'#c7caca'});yield}
  const g=f(0);g.logo(4.4,4.55,1,toyota,.24);g.paño(g.W-9,g.W-3.5,4.5,5.5,'#e6e7e5',.22);f(5).logo(6,4.55,1,toyota,.24)
 },
 // SsangYong: caja negra de esquinas curvas.
 *2215261697(k,r){
  const {f}=yield* cuerpo(k,r,5,{h:6.3,muro:'#25272a',techo:'#6f7274',remate:'#25272a'}),g=f(5)
  g.vitrina(1.2,g.W-1.2,0,3.3,{paso:3,vidrio:'#39454b',marco:'#8f9496'});g.logo(g.W/2,4.5,1.2,ssangyong);const h=f(0);h.vitrina(1.2,14,0,3.3,{paso:3,vidrio:'#39454b',marco:'#8f9496'})
 },
 // Suzuki: marco rojo con parales blancos.
 *2215261698(k,r){
  const {f}=yield* cuerpo(k,r,0,{h:7,muro:'#d8d9d6',techo:'#a5a8a6'}),g=f(0)
  g.vitrina(1,g.W-1,0,4.4,{paso:2.9,vidrio:'#5a6a71',marco:'#f0f0ec'});g.paño(0,g.W,4.5,7.2,'#c21f2c',.3);g.paño(0,1,-.3,4.5,'#c21f2c',.3);g.paño(g.W-1,g.W,-.3,4.5,'#c21f2c',.3)
  g.logo(5.4,5.35,1.1,suzuki,.36);g.paño(g.W-9,g.W-2,5.1,6.7,'#e9e9e6',.34)
 },
 // Edificio azul y blanco de la Carrera 43.
 *2215261708(k,r){yield* azulBlanco(k,r,2,13)},
 *2215261719(k,r){yield* azulBlanco(k,r,3,10.4)},
 // BBVA de la esquina, con remate color óxido.
 *2214876676(k,r){
  const {f}=yield* cuerpo(k,r,0,{h:8.2,muro:'#5b3428',techo:'#8a8984',remate:'#4a2a20'})
  for(const j of [0,1,2,3]){const g=f(j);if(g.W<1.5)continue;g.vitrina(.2,g.W-.2,.1,4.7,{paso:2.9,vidrio:'#3b464c',marco:'#8b9092'});g.paño(0,g.W,2.7,3.6,'#13316b',.14);if(k.n&&g.W>15)for(let u=4;u<g.W-2;u+=8)g.logo(u,2.86,1,bbva,.18);yield}
 },
 // Indufrial: bodega blanca con portón gris a la izquierda.
 *2214876675(k,r){
  const {f}=yield* cuerpo(k,r,0,{h:7,muro:'#dfe0dd',techo:'#a09f99'}),g=f(0)
  cortina(k,g,.4,5.2,4);ventanas(k,g,6.4,g.W-.8,3,4,6,{lleno:.9});g.vidrio(9,g.W-3,.2,2.6);g.logo(g.W*.62,4.95,1.5,indufrial)
 },
 // Casa amarilla y talleres de la Carrera 53.
 *2214110761(k,r){
  const {f}=yield* cuerpo(k,r,2,{h:6.4,muro:'#c99a2b',techo:'#8c8a83',remate:'#8a8d8c'}),g=f(2)
  g.paño(0,g.W,-.4,.5,'#6b4a2a',.05);for(const u of [.8,3.8,6.9])g.paño(u,u+1.9,0,2.6,'#2a2624',.07);for(const u of [1.2,5.4])g.vidrio(u,u+2.4,3.9,5.4);g.paño(0,g.W,3.05,3.2,'#8a6a24',.1)
 },
 *2214110760(k,r){
  const {f}=yield* cuerpo(k,r,6,{h:4.3,muro:'#8d9398',techo:'#96633f'}),g=f(6)
  g.paño(0,g.W*.45,-.3,4.2,'#8a90a0',.04);cortina(k,g,1.2,4.4,2.9,'#c39a2c');grafiti(k,g,.2,g.W*.45,.5,3.8,3);g.paño(g.W*.45,g.W,-.3,1.6,'#d4531f',.05);g.paño(g.W*.5,g.W*.72,0,2.8,oscuro,.08);g.paño(g.W*.77,g.W-.3,0,2.8,oscuro,.08);g.paño(g.W*.72,g.W-.2,2.95,3.95,'#23305c',.16)
 },
 // La Rueda: tableros gris y negro sobre bahías abiertas.
 *2214110759(k,r){
  const {f}=yield* cuerpo(k,r,1,{h:6.2,muro:'#8b8f90',techo:'#8c8b86'}),g=f(1)
  g.paño(.3,g.W-.3,-.2,3.2,'#1d2022',.05);if(k.n)for(const u of [.3,g.W/3,g.W*2/3,g.W-.5])g.paño(u,u+.2,-.2,3.3,'#c9cbc9',.1);g.paño(0,g.W*.62,3.3,6.3,'#8f9598',.22);g.paño(g.W*.62,g.W,3.3,6.3,negro,.22);g.logo(g.W*.31,4.3,1,larueda,.28);g.paño(g.W*.67,g.W-.4,4.6,5.1,'#d8d8d4',.26)
 },
 // Envía, en la esquina de la Carrera 58.
 *2213664303(k,r){
  const {f}=yield* cuerpo(k,r,2,{h:4.6,muro:'#4e5d74',techo:'#96959a'})
  for(const [j,p] of [[2,.62],[1,.4]]){const g=f(j);cortina(k,g,g.W*p-1.8,g.W*p+1.8,2.9,'#8b9092');g.logo(g.W*p,3.25,.95,envia,.12);grafiti(k,g,.4,g.W*p-2.2,.3,2.2,j+7,['#8f98a8','#2f6f9f','#d9d9d2']);yield}
 },
 // Casa Luker: nave de ladrillo con tímpano de vidrio y oficinas de tres pisos.
 *2211296775(k,r){
  const {f,y,c}=yield* cuerpo(k,r,2,{h:8.4,muro:L1,material:'ladrilloFoto',techo:'#8f8e89',remate:'#8b8781'}),g=f(2),H=8.4,A=5.2
  g.vidrio(3,g.W-3,3.6,4.9,.06,'#262b2e');yield
  // Hastial: dos aguas sobre el frente, con marcos y teja traslúcida.
  const P=(u,h)=>k.punto(g.en(u,.02),y+h),m=g.W/2,q=(c,...p)=>k.b.face('solid',p,c)
  q('#a49e94',P(0,H),P(m,H),P(m,H+A),P(0,H+.3));q('#a49e94',P(m,H),P(g.W,H),P(g.W,H+.3),P(m,H+A));q('#8d8b85',k.punto(g.en(m,0),y+H+A),k.punto(g.en(0,0),y+H+.3),k.punto(g.en(0,-60),y+H+.3),k.punto(g.en(m,-60),y+H+A));q('#97958f',k.punto(g.en(m,0),y+H+A),k.punto(g.en(m,-60),y+H+A),k.punto(g.en(g.W,-60),y+H+.3),k.punto(g.en(g.W,0),y+H+.3))
  if(k.n)for(let i=0;i<10;i++){const u=5+i*4.1,h=(1-abs(u+1.8-m)/m)*A-.9;if(h>.7)g.paño(u,u+3.5,H+.35,H+h,i%3===1?'#6d7a5f':'#dfe6ea',.1,i%3===1?'solid':'glass')}
  yield
  for(const j of [7,9,11]){const o=f(j);if(o.W<9)continue;o.caja(o.W/2,-5,o.W,10.2,-.6,11.2,L1,'#8b8781','ladrilloFoto');for(let i=0;i<3;i++){const e=o;if(k.n)for(let u=1;u+2.4<e.W;u+=2.9)e.vidrio(u,u+2.4,1.3+i*3.4,3.1+i*3.4,.18)}yield}
 },
 // Edificio blanco de pórtico en la Carrera 68D. Su letrero no se alcanza a leer: va sin nombre.
 *2210289160(k,r){
  const {f,y}=yield* cuerpo(k,r,3,{h:6.2,muro:'#cfd2d2',techo:'#6f8fb0'}),g=f(3),w=g.W
  g.caja(w/2,-8.6,w,17.4,-.6,11,'#dedfdc','#b9bab6');yield
  g.paño(w*.24,w*.76,3.2,9.6,'#8f9395',.14);g.paño(w*.24,w*.76,6.3,7.5,'#c4c2ba',.3);g.vidrio(w*.3,w*.7,.2,3);g.vidrio(w*.3,w*.7,3.7,5.9,.18);g.vidrio(w*.3,w*.7,7.7,9.3,.18)
  if(k.n)for(const u of [.6,w*.8])for(const h of [1,4.3,7.6])g.vidrio(u,u+2.3,h,h+1.7)
 },
 // Colchones El Dorado: ladrillo oscuro, cuatro pisos y el tablero azul.
 *2206942727(k,r){
  const {f,L,y}=yield* cuerpo(k,r,4,{h:15,muro:'#7f4334',material:'ladrilloFoto',techo:'#8d8b86',remate:'#6b3a2e'}),g=f(4),w=g.W
  g.paño(0,w*.66,-.3,3,'#26282a',.05);for(let i=0;i<3;i++)ventanas(k,g,.8,w*.66,4.4+i*3.5,6.3+i*3.5,6,{lleno:.86,vidrio:'#2f383d'});yield
  g.caja(w*.84,-3,w*.3,6.2,0,17,'#7f4334','#6b3a2e','ladrilloFoto');g.paño(w*.71,w*.97,7.4,15.8,'#c2b594',.16);if(k.n===2)for(let h=8;h<15.6;h+=.8)g.paño(w*.71,w*.97,h,h+.06,'#9d9172',.18);g.logo(w*.83,3.6,.82,dorado,.4)
  for(const e of L)if(k.n&&e.largo>19&&e.largo<30){for(let i=0;i<4;i++)for(let u=1.2;u+2.4<e.largo;u+=3.6)k.paño(e,u,u+2.4,y+1+i*3.5,1.8,'#2f383d','glass',.05);yield}
 },
 // Metaza: dos cuerpos de ladrillo rojizo a los lados del portón.
 *2206098948(k,r){
  const {f}=yield* cuerpo(k,r,6,{h:7.6,muro:'#8f4636',material:'ladrilloFoto',techo:'#8f8e88',remate:'#7a3a2d'}),g=f(6)
  ventanas(k,g,1,g.W-1,4.6,6.5,6,{lleno:.8,vidrio:'#9dbcc0'});if(k.n)for(let i=0;i<6;i++)g.paño(1.4+(g.W-2)*i/6,(g.W-2)*(i+.8)/6+1,.6,3.2,'#2f5a45',.06);g.paño(0,g.W,3.7,3.95,'#6e3529',.1)
 },
 *2206098949(k,r){
  const {f}=yield* cuerpo(k,r,2,{h:7,muro:'#8f4636',material:'ladrilloFoto',techo:'#8f8e88',remate:'#7a3a2d'})
  for(const j of [2,0]){const g=f(j);ventanas(k,g,.8,g.W-.8,4.2,5.7,max(2,round(g.W/3.6)),{lleno:.7});ventanas(k,g,.8,g.W-.8,1,2.6,max(2,round(g.W/3.6)),{lleno:.7});yield}
 },
 // Éxito de Portal de la Sabana: franja amarilla corrida y la caja del aviso.
 *2202928648(k,r){
  const {f,L,y}=yield* cuerpo(k,r,9,{h:6.4,muro:'#d9d6cc',techo:'#e4e5e1',remate:'#e2b61a'})
  for(const e of L)if(e.largo>14){k.paño(e,0,e.largo,y+4.3,1.7,'#e8bd1c','solid',.12);yield}
  const g=f(9);g.vitrina(6,g.W-6,.1,3.8,{paso:3,vidrio:'#5a6a70'});g.caja(9,-1.2,13,3.6,-.4,9.2,'#ecc21d');ponerEnMuro(k,frente(g.en(2.5,.6),g.en(15.5,.6),g.en(9,-10)),6.5,y+5.4,3,logoExito(k.n===2?2:0),.1);yield
  const q=f(6);q.vitrina(2,q.W-2,.1,3.8,{paso:3,vidrio:'#5a6a70'})
 },
 // Bodega azul de la berma y la gris del grafiti.
 *2202601146(k,r){
  const {f}=yield* cuerpo(k,r,2,{h:6.4,muro:'#2a63ad',techo:'#8f8e89',remate:'#6b6f73'}),g=f(2),w=g.W
  g.paño(0,w,-.4,.6,'#244f8a',.04);g.paño(w-15,w-6,-.2,4.9,'#17191b',.05);g.paño(w-27,w-24.6,-.2,2.4,'#1d3558',.05);for(const u of [w-40,w-52])cortina(k,g,u,u+4.2,3.6,'#35588a');if(k.n)for(const u of [w-46,w-33])g.paño(u,u+3.2,3.9,4.9,'#c7cbd0',.1)
 },
 *2202297918(k,r){
  const {f}=yield* cuerpo(k,r,4,{h:8.8,muro:'#9b9a94',techo:'#8b8984'}),g=f(4),w=g.W
  for(const u of [2,20,38]){g.paño(u,u+13,-.2,5.2,'#232527',.05);g.paño(u-.7,u,-.2,8.4,'#b1afa7',.16);g.paño(u,u+13,4.1,5,'#c2b48c',.1)}grafiti(k,g,3,w-4,6,8.3,11,['#d6d6cf','#8f949c','#2b2d33'])
 },
 // Incolbestos: detrás del seto y los pinos.
 *2201159179(k,r){yield* cuerpo(k,r,0,{h:6.6,muro:'#8f4b39',material:'ladrilloFoto',techo:'#8f8e88'})}
}
function* azulBlanco(k,r,i,h){
 const {f}=yield* cuerpo(k,r,i,{h,muro:'#dfe2e4',techo:'#a5a8aa',remate:'#2f66b0'}),m=round(h/3.3)
 for(let j=0;j<r.length;j++){const g=f(j);if(g.W<9)continue;for(let q=0;q<m;q++){g.vidrio(.5,g.W-.5,.9+q*3.3,2.7+q*3.3,.06,'#4a6684');g.paño(0,g.W,2.8+q*3.3,3.35+q*3.3,'#2f66b0',.1)}yield}
}
// ---------- Lo que no es un predio ----------
const muro=(k,a,b,h,c,m='solid')=>{const q=borde(a,b),s=max(1,ceil(q.largo/(k.n===2?12:30)));for(let i=0;i<s;i++){const p=desde(q,q.largo*i/s),t=desde(q,q.largo*(i+1)/s),e=borde(p,t),y=min(k.altura(...p),k.altura(...t));caja(k,recta(e,e.largo/2,0,e.largo,.22),y-.3,h+.3,c,'#b9b7b0',m)}}
export const INCOL=[[-11252,4460.6],[-11100,4486.5]],MURO35=[[-1348.5,8032],[-1391,8020]],SUB=[[-6629,6264.5],[-6545,6294.5],[-6573,6371],[-6657,6340]]
const sueltos=[
 // Muro blanco con grafiti de la Carrera 35.
 [[-1370,8026],function*(k){muro(k,...MURO35,2.9,'#dcdbd5');const e=frente(...MURO35,[-1365,8060]),y=k.altura(-1370,8026),g=cara(k,desde(e,e.largo,.12),desde(e,0,.12),[-1365,8060],y);g.paño(0,g.W,-.3,1.1,'#a86b55',.02);grafiti(k,g,1,g.W-1,.6,2.5,21,['#cfd3d8','#6f7fb0','#2b2d33','#b9c4c9'])}],
 // Estación Primax de la Carrera 58: cubierta de OSM y el tótem de poste naranja.
 [[-3399,7458],function*(k){gasolinera(k,[[-3404.8,7458.8],[-3393.4,7461.7],[-3392,7456.2],[-3403.4,7453.3]],'#e9e9e6','#e87722');yield;const p=[-3421.5,7456.6],y=k.altura(...p);k.rod(p,p,y-.3,y+4.6,.34,'#e0701f');const e=borde([p[0]-1.3,p[1]-.33],[p[0]+1.3,p[1]+.33]);caja(k,recta(e,e.largo/2,0,e.largo,.45),y+4.4,4,'#eceeec');if(k.n)for(const s of [borde(desde(e,0,.23),desde(e,e.largo,.23)),borde(desde(e,e.largo,-.23),desde(e,0,-.23))])ponerEnMuro(k,s,s.largo/2,y+4.7,1.35,primax(k.n),.02)}],
 // Subestación de la Carrera 80: muro con mural y pórticos.
 [[-6590,6278],function*(k){
  const c=[-6600,6318];for(let i=0;i<4;i++)muro(k,SUB[i],SUB[(i+1)%4],2.6,i?'#a8a69f':'#8d8f94');yield
  const e=frente(SUB[0],SUB[1],c),g=cara(k,desde(e,e.largo,.13),desde(e,0,.13),c,k.altura(-6587,6279));if(k.n){const t=['#c9ccd2','#3f6f8f','#b9822f','#5b4f7a','#d9d6cc','#7a3a3a','#4f7f63'];for(let u=0,i=0;u<g.W-3;i++){const w=(k.n===2?2.4:7)+4*azar(i,2);g.paño(u,min(g.W,u+w),0,2.3,t[floor(azar(i,5)*7)],.03);u+=w}grafiti(k,g,2,g.W-2,.4,2.1,33)}
  yield
  if(k.n)for(const s of k.n===2?[18,40,62]:[40]){const a=desde(e,s-7,-22),b=desde(e,s+7,-22),y=min(k.altura(...a),k.altura(...b));for(const p of [a,b])k.rod(p,p,y-.2,y+10.5,.16,'#8d9493');for(const h of [9.2,10.4])k.rod(a,b,y+h,y+h,.1,'#8d9493');if(k.n===2)for(let i=1;i<6;i++){const p=[a[0]+(b[0]-a[0])*i/6,a[1]+(b[1]-a[1])*i/6];k.rod(p,p,y+7.9,y+9.2,.09,'#6b4a3f')}}
 }],
 // Aviso de Metaza sobre dos postes negros.
 [[-7464,5946],function*(k){const p=[-7464,5946.5],y=k.altura(...p);for(const d of [-1.1,1.1]){const q=[p[0]+d*.93,p[1]+d*-.36];k.rod(q,q,y-.3,y+9,.14,negro)}totem(k,{p,giro:-.37,alto:9.6,ancho:4.6,fondo:.4,color:'#2b2e30',base:6.9,logo:metaza,escala:1,y0:7.7})}],
 // Incolbestos: seto, muro de ladrillo y pinos.
 [[-11200,4469.5],function*(k){
  const e=borde(...INCOL),c=[-11180,4560],P=u=>desde(e,u,(desde(e,0,1)[1]>desde(e,0,-1)[1])?1.6:-1.6);muro(k,P(0),P(e.largo),2.3,'#8f4b39','ladrilloFoto');yield
  const m=k.n===2?9:3;for(let i=0;i<m;i++)caja(k,recta(borde(desde(e,3+50*i/m),desde(e,3+50*(i+1)/m)),25/m,0,50/m+.05,1.1),k.altura(...desde(e,3+50*(i+.5)/m))-.2,1.7+.12*(i%2),'#3f5230','#4c6238')
  yield
  if(k.n)for(let i=0;i<6;i++){const p=desde(e,6+i*8.6,(P(0)[1]>desde(e,0)[1]?-1:1)*-4.5),y=k.altura(...p),H=13+3*azar(i,4);k.b.rod('solid','#5a4736',k.punto(p,y-.3),k.punto(p,y+H*.2),.26,.22,k.n===2?5:3);for(const [a,b,r] of k.n===2?[[.18,.5,2.5],[.38,.72,2],[.6,1,1.4]]:[[.18,1,2.4]])k.b.rod('solid','#33472f',k.punto(p,y+H*a),k.punto(p,y+H*b),r,.15,k.n===2?8:5)}
 }]
]
export const frentes13=new Set(Object.keys(dibujos).map(Number))
export const sitios13=sueltos.map(([p])=>p)
/** Choques de los muros sueltos; los predios ya chocan por su huella. */
export function murosFrentes(id,rect){
 const l=(a,b,w=.3)=>{const m=[(a[0]+b[0])/2,(a[1]+b[1])/2];if(celdaDe(m)===id)rect(...m,hypot(b[0]-a[0],b[1]-a[1]),w,Math.atan2(b[1]-a[1],b[0]-a[0]),0,false)}
 l(...MURO35);for(let i=0;i<4;i++)l(SUB[i],SUB[(i+1)%4]);const e=borde(...INCOL);for(let i=0;i<5;i++)l(desde(e,e.largo*i/5),desde(e,e.largo*(i+1)/5),2)
 for(const [x,z] of [[-1352,8148],[-1359,8150],[-1366,8152]])if(celdaDe([x,z])===id)rect(x,z,5.2,5.2,0,0,false)
 for(const [x,z] of [[-3421.5,7456.6],[-7464,5946.5]])if(celdaDe([x,z])===id)rect(x,z,.8,.8,0,0,false)
}
export function* dibujarFrentes(b,t,n,d,altura,T){
 let k=null
 for(const p of d?.[1]??[])if(frentes13.has(p[0])){k??=Object.assign(herramientas(b,altura,T),{T,n});yield* dibujos[p[0]](k,p[3]);yield}
 for(const [p,f] of sueltos)if(celdaDe(p)===t.id){k??=Object.assign(herramientas(b,altura,T),{T,n});yield* f(k);yield}
}
