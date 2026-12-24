// Grandes almacenes sueltos del norte, cada uno con su huella, su fachada y su parqueadero. Los logos, el mobiliario y
// las piezas de fachada están en almacenesMarcas.js; las huellas, en almacenesNorteDatos.js; las rejas, en
// source/predios/cerramientos/almacenesNorte.json.
import {borde,centro,entre,herramientas,horario,recta} from './nacional.js'
import {tools} from './parquesSalitre.js'
import {explanada} from './predioPolicia.js'
import {cargarPagina} from './relieve.js'
import {JN,MN,CE,EN,hilerasJumbo,hilerasColina,predios,pisosDe,plazas,canchas,lotes} from './almacenesNorteDatos.js'
import {marcas,sede,cara,caja,celdaDe,dibujarLote,nave,franjas,corralCarritos,filaCarritos,
 totem,logoAlkosto,logoJumbo,logoMakro,logoPriceSmartSol,
 logoExito,logoExitoWow,logoEasy,logoSmartFit,logoDecathlon,palabra,frase,mover} from './almacenesMarcas.js'
const {min,max,round,atan2,hypot,cos,sin,PI}=Math
const rojo='#d23a3f',azul='#2b4688',pardo='#5f4641',negro='#34383c',ladrillo='#b5714f',amarillo=marcas.exito.color,dorado='#c9a30d',concreto='#b9b6ae'
export const parqueaderos=lotes
const S=sede({predios,pisos:pisosDe,lotes,nombre:'almacenesNorte',quitar:[...plazas.map(([p])=>p),...canchas]})
export const celdasAlmacenes=S.celdas,sustituye=S.sustituye,arboladoOnce=S.arboladoOnce
export async function prepararCelda(id){
 const [i,j]=id.split('_').map(Number)
 await Promise.all([-1,0,1].flatMap(a=>[-1,0,1].map(b=>cargarPagina(i*256+a*180,j*256-115+b*180))))
}
const nivelDe=(k,p)=>k.altura(...p)+.18,pieDe=(k,p)=>min(...p.map(q=>k.altura(...q)))-.4
// De lejos y a media distancia el asfalto va en triángulos grandes: de cerca lo parte explanada().
function* piso(k,s,p,h,c,m='road'){
 if(k.n===2){yield* explanada(s,p,h,c,m);return}
 const paso=k.n?40:80,cola=k.T.ShapeUtils.triangulateShape(p.map(q=>new k.T.Vector2(...q)),[]).map(t=>t.map(i=>p[i]))
 while(cola.length){
  const t=cola.pop(),l=t.map((a,i)=>hypot(a[0]-t[(i+1)%3][0],a[1]-t[(i+1)%3][1])),j=l.indexOf(max(...l))
  if(l[j]<=paso){s.ground(t,h,c,m);continue}
  const a=t[j],b=t[(j+1)%3],d=t[(j+2)%3],o=entre(a,b,.5);cola.push([a,o,d],[o,b,d])
 }
 yield
}
/** Cubierta liviana de carros: lámina sobre postes. quad va a,b a lo largo. */
function marquesina(k,quad,h,color,canto=color,poste='#8d9392'){
 const y=max(...quad.map(q=>k.altura(...q)))+h;caja(k,quad,y,.18,canto,color)
 if(k.n<2)return
 const [a,b,c,d]=quad,m=max(1,round(hypot(a[0]-b[0],a[1]-b[1])/10))
 for(let i=0;i<=m;i++){const t=.02+.96*i/m,q=entre(entre(a,b,t),entre(d,c,t),.5);k.rod(q,q,k.altura(...q)-.1,y,.09,poste)}
}
// Avisos chicos: a media distancia basta su forma y de lejos no se dibujan.
const chico=f=>n=>n===2?f(2):n?f(0):[]
/** Persianas negras de los «éxito wow!»: aros horizontales alrededor de un cajón oscuro. */
function* persianas(k,q,y,h,paso=.55){
 const c=centro(q),aro=q.map(v=>entre(c,v,1.05));caja(k,q,y,h,'#24272a','#3a3e42')
 if(k.n===2){for(let v=.1;v<h;v+=paso)caja(k,aro,y+v,paso*.45,'#4a4f53');yield}
}
const dibujos={
 // ---------- Alkosto de la Calle 170 ----------
 *2209560068(k){
  const N=[[-5343.4,-7556.7],[-5331.1,-7632.5],[-5328.2,-7641.2],[-5307.7,-7645.5],[-5227.9,-7630.3],[-5243.8,-7541.1]]
  const Q=[[-5341.2,-7537.2],[-5343.4,-7556.7],[-5243.8,-7541.1],[-5242.7,-7522]],c=[-5285,-7590],y=nivelDe(k,[-5290,-7527])+3,H=9.4,cemento='#c3c2bb'
  // Plataforma sobre el semisótano de parqueo, con su muro de concreto, baranda y seto.
  caja(k,Q,pieDe(k,Q),y-pieDe(k,Q),cemento,'#aeaca4');yield
  const {L}=yield* nave(k,{p:N,h:H,muro:'#eceeec',techo:'#f1f3f1',zocalo:null,remate:rojo,y})
  for(const e of L)if(e.largo>9){k.paño(e,0,e.largo,y+H-1.35,1.35,rojo,'solid',.05);k.paño(e,0,e.largo,y+H-2.5,.6,azul,'solid',.05)}
  yield* franjas(k,[[-5342,-7558],[-5245,-7543],[-5230,-7619],[-5333,-7630]],y+H-.86,k.n===2?14:7,.4,'#c9cdca')
  const f=cara(k,N[0],N[5],c,y),g=cara(k,Q[0],Q[3],c,y)
  // Prisma rojo de la entrada, más alto que la nave.
  const P=[f.en(68.3),f.en(73.8,4.4),f.en(80.5)],cs=f.en(74,-3)
  caja(k,P,y-.1,H+2.5,rojo,'#b93136');f.logo(55.5,1.5,2.35,logoAlkosto,.16);yield
  f.vidrio(3,33,.15,2.7);f.vidrio(83,99,.15,3)
  if(k.n)f.caja(18,1.2,32,2.4,2.8,3.1,'#a3a8aa')
  g.paño(2,16,-2.6,-.6,'#23272a',.06);yield
  if(!k.n)return
  const h=cara(k,P[1],P[2],cs,y),w=cara(k,P[0],P[1],cs,y)
  for(const e of [h,w])e.vidrio(.9,e.W-.9,.1,2.6,.05)
  if(k.n<2)return
  h.logo(h.W/2,3.2,.62,()=>palabra('BIENVENIDOS','#f3f3f1',{w:.4,h:.95,g:.19,r:.15,aire:.07}),.06)
  // Baranda y seto del borde.
  for(const v of [.55,1.05])k.rod(g.en(.2,-.2),g.en(g.W-.2,-.2),y+v,y+v,.035,'#d5d9d8')
  for(let u=.2;u<g.W;u+=4.9)k.rod(g.en(u,-.2),g.en(u,-.2),y,y+1.05,.035,'#d5d9d8')
  yield
  caja(k,[g.en(28,.4),g.en(g.W-.5,.4),g.en(g.W-.5,1.7),g.en(28,1.7)],pieDe(k,Q),nivelDe(k,g.en(60,1))+.9-pieDe(k,Q),'#4b7434','#5b8a3d')
  // Escalera pegada al muro, que sube desde el andén.
  for(let i=0;i<10;i++){const u=17.4+i;caja(k,[g.en(u,.05),g.en(u+1,.05),g.en(u+1,1.8),g.en(u,1.8)],pieDe(k,Q),y-pieDe(k,Q)-(9-i)*.3,'#b4b2ab')}
  yield
  // Carpa de la esquina oriental, con las tres astas al lado.
  const m=g.en(91,-9.5),T=[[82,-3],[98.6,-2.5],[98.6,-16],[82,-15]].map(q=>g.en(...q)),v=[3.2,3.9,3.4,4.2]
  for(let i=0;i<4;i++){const j=(i+1)%4,t=[k.punto(T[i],y+v[i]),k.punto(T[j],y+v[j]),k.punto(m,y+5.6)];k.b.face('solid',t,'#cdbf9f');k.b.face('solid',[...t].reverse(),'#b3a688');k.rod(T[i],T[i],y,y+v[i],.08,'#8d9392')}
  for(const [i,a] of [['#c8323a','#f3f3f1','#2b4688'],['#f1c52b','#2b4688','#c8323a'],['#f1c52b','#f1c52b','#c8323a']].entries()){
   const q=g.en(78+i*2.2,-1);k.rod(q,q,y,y+8.6,.06,'#2c2f31');const r=g.en(79.3+i*2.2,-1.5)
   for(const [j,o] of a.entries()){const t=[k.punto(q,y+8.3-j*.7),k.punto(q,y+7.6-j*.7),k.punto(r,y+7.2-j*.7),k.punto(r,y+7.9-j*.7)];k.b.face('solid',t,o);k.b.face('solid',[...t].reverse(),o)}
  }
  yield
  const q=f.en(62,1.6);yield* filaCarritos(k,q,atan2(f.e.uz,f.e.ux),8,marcas.alkosto.manija,y-k.altura(...q))
 },
 // ---------- Jumbo de la Calle 170 ----------
 *2999220003(k){
  const p=predios[2999220003],c=centro(p),y=nivelDe(k,[-5140,-7281]),H=8.2,gris='#a29b95'
  yield* nave(k,{p,h:H,muro:gris,techo:'#b9bdb5',zocalo:'#837b75',remate:'#6b5a54',y})
  yield* franjas(k,[[-5273,-7238],[-5135,-7267],[-5117,-7192],[-5257,-7163]],y+H-.86,k.n===2?22:8,.45,'#d9dcd6')
  // Franjas verdes de los equipos, a los dos lados de la cubierta.
  k.piso([[-5251,-7250.8],[-5168,-7268],[-5167,-7261],[-5249.5,-7244]],'#58b23a',()=>y+H-.8);k.piso([[-5255.5,-7158],[-5114,-7187.5],[-5113,-7182.5],[-5256.5,-7152.2]],'#58b23a',()=>y+H-.8);yield
  // Avenida Carrera 72: lámina parda abajo, muro claro arriba y el disco junto al tanque.
  const f=cara(k,p[0],p[3],c,y),W=f.W
  f.paño(0,W,5.2,H,'#bcb8b1',.06);f.paño(0,82,-1,5.2,pardo,.12);f.paño(82,W,-1,H,'#bfbcb7',.12);f.logo(87.6,2.7,2.25,logoJumbo,.2);yield
  if(k.n){f.paño(0,82,2.4,2.8,'#54403b',.16);for(let u=0;u<=82;u+=k.n===2?8.2:16.4)f.paño(u,u+.5,-1,5.2,'#6d534d',.2);f.paño(46,51,-.4,2.3,'#a99d8c',.18)}
  yield
  // Carrera 68: piedra gris con paños pardos entre machones.
  const e=cara(k,p[1],p[2],c,y);for(let u=22;u<e.W-9;u+=16)e.paño(u,u+11,-.8,4.6,pardo,.08);yield
  // Pasillo cubierto a lo largo del parqueadero y portada de la esquina: dos muros pardos y alero blanco en V.
  const g=cara(k,p[0],p[1],c,y),Z=g.W
  g.caja(Z/2-8,3,Z-22,2.8,2.9,3.15,'#6b3f38','#7a4a42')
  g.caja(Z-12.2,2.9,1,5.6,-.8,9,pardo);g.caja(Z-17,2,.9,4,-.8,10,pardo);g.caja(Z-11.6,2.8,.15,4.6,0,3,'#46565d','#46565d',k.n?'glass':'solid')
  if(!k.n)return
  const ala=(a,b,i,j)=>{const q=[k.punto(g.en(Z-11.6,a),y+i),k.punto(g.en(Z+1.5,a),y+i),k.punto(g.en(Z+1.5,b),y+j),k.punto(g.en(Z-11.6,b),y+j)];k.b.face('solid',q,'#e9ebea');k.b.face('solid',[...q].reverse(),'#c9cccb')}
  ala(.1,2.6,4.8,3.7);ala(2.6,5.6,3.7,5);yield
  if(k.n<2)return
  for(const [u,s,h] of [[1.2,.4,7.2],[1.2,2.6,3.7],[1.2,5.4,7.2],[-10.8,2.6,3.7]]){const q=g.en(Z+u,s);k.rod(q,q,k.altura(...q)-.2,y+h,.1,'#e9ebea')}
  for(const s of [.4,5.4]){for(const h of [6.5,7.2])k.rod(g.en(Z-12,s),g.en(Z+1.4,s),y+h,y+h,.05,'#e9ebea');for(let i=0;i<9;i++)k.rod(g.en(Z-12+i*1.49,s),g.en(Z-10.51+i*1.49,s),y+(i%2?7.2:6.5),y+(i%2?6.5:7.2),.035,'#e9ebea')}
  yield
  for(let u=8;u<Z-20;u+=12){const q=g.en(u,4.3);k.rod(q,q,k.altura(...q)-.2,y+2.9,.08,'#6b3f38')}
  yield* filaCarritos(k,g.en(Z-34,1.2),atan2(g.e.uz,g.e.ux),12,marcas.jumbo.manija)
 },
 *2999220004(k){const p=predios[2999220004],y=nivelDe(k,[-5140,-7281]);yield* nave(k,{p,h:7.4,muro:'#bcb8b1',techo:'#c3c5be',zocalo:pardo,remate:'#6b5a54',antepecho:.4,y});const f=cara(k,p[1],p[2],centro(p),y);f.paño(0,f.W,-1,4.4,pardo,.08)},
 *2999220001(k){const p=predios[2999220001],y=nivelDe(k,[-5140,-7281]);yield* nave(k,{p,h:7.4,muro:'#bcb8b1',techo:'#c3c5be',zocalo:pardo,remate:'#6b5a54',antepecho:.4,y});const f=cara(k,p[0],p[3],centro(p),y);f.paño(0,f.W,-1,4.4,pardo,.08)},
 *2999220002(k){const p=predios[2999220002],y=pieDe(k,p);caja(k,p,y,9.6,'#5b3f38','#7a5f57');yield},
 // ---------- PriceSmart de la Calle 170 ----------
 *2217367040(k){
  const p=predios[2217367040],c=[-730,-8240],y=nivelDe(k,[-808,-8246]),H=8.6,crema='#c3a583',gris='#5b6c7a'
  yield* nave(k,{p,h:H,muro:crema,techo:'#aeaca4',zocalo:gris,remate:'#d0b592',y})
  // Azotea de parqueo: cubiertas con paneles solares.
  for(const [a,b,w] of [[[-786.9,-8240.5],[-714.5,-8267.6],6],[[-776,-8229.5],[-703,-8258.5],8.5],[[-771.5,-8214.5],[-696.5,-8243.5],8.5],[[-756,-8208.5],[-693,-8231.8],6],[[-694.5,-8268.5],[-681.5,-8233.5],6.5]]){
   const l=hypot(b[0]-a[0],b[1]-a[1]),v=[-(b[1]-a[1])/l*w/2,(b[0]-a[0])/l*w/2],q=[[a[0]-v[0],a[1]-v[1]],[b[0]-v[0],b[1]-v[1]],[b[0]+v[0],b[1]+v[1]],[a[0]+v[0],a[1]+v[1]]]
   caja(k,q,y+H+2.3,.22,'#e3e5e4','#232c3a')
   if(k.n===2)for(const t of [.03,.35,.67,.97])for(const s of [-.8,.8]){const r=[entre(a,b,t)[0]+v[0]*s,entre(a,b,t)[1]+v[1]*s];k.rod(r,r,y+H-.9,y+H+2.3,.08,'#24427c')}
   yield
  }
  // Carrera 8: muro azul con vitrinas y café, torre crema y el patio de los camiones.
  const f=cara(k,p[0],p[5],c,y),W=f.W
  f.paño(15,30,-1,H+.1,gris,.1,'ladrilloFoto');f.paño(30,W,-1,1,gris,.08);f.caja(26.5,-2.5,9,5,H,12.2,crema,'#d0b592')
  for(const u of [17.5,21.5,25.5])f.vidrio(u-1.4,u+1.4,.1,3,.16);if(k.n)f.caja(28.6,.5,3.6,1,3.3,3.6,'#7d93a5')
  f.caja(47,1.6,33,3.2,-1,5.2,crema,'#b99c7b');yield
  if(k.n)for(let i=0;i<4;i++)f.paño(33.5+i*7.6,38+i*7.6,-.4,3.8,'#e3e4e1',3.24)
  // Calle 170: ventanas de vidrio blanco en el muro azul y un segundo cuerpo crema.
  for(const [a,b,d] of [[p[0],p[1],0],[p[1],p[2],1]]){
   const g=cara(k,a,b,c,y),suelo=u=>k.altura(...g.en(u,1))-y;let h=0;for(let u=0;u<=g.W;u+=6)h=max(h,suelo(u))
   g.paño(0,g.W,-1,max(4.4,h+3.6),gris,.08);if(!d)g.caja(g.W-18,-3,32,6.2,max(4.4,h+3.6),11.2,crema,'#d0b592')
   if(k.n)for(let u=3,i=0;u<g.W-4;u+=5.4,i++){g.paño(u,u+3.6,suelo(u+2)+.7,suelo(u+2)+3,'#dfe5e3',.13);if(k.n===2){g.paño(u+1.72,u+1.88,suelo(u+2)+.7,suelo(u+2)+3,'#aeb8b8',.15);if(!d&&u>g.W-33)g.vidrio(u,u+3.4,8,10.2,.16,'#3e4c52')}if(i%4===3)yield}
   yield
  }
 },
 *2999220005(k){
  const p=predios[2999220005],y=nivelDe(k,[-808,-8246]),pie=pieDe(k,p),c=centro(p),crema='#c3a583',gris='#5b6c7a'
  caja(k,p,pie,y+12.6-pie,crema,'#b99c7b');caja(k,p.map(q=>entre(c,q,1.07)),y+12.6,.75,'#cdb08c','#b99c7b');yield
  const f=cara(k,p[0],p[3],c,y),g=cara(k,p[0],p[1],c,y)
  for(const e of [f,g])e.paño(0,e.W,-1.2,4,gris,.06)
  f.logo(5.35,8.5,1.55,logoPriceSmartSol,.14);f.paño(2,9,4.7,8,'#e9eeee',.1);f.vidrio(1.3,9.5,-.1,3.7,.12);f.paño(10.9,14.6,.1,11.4,'#b8cac6',.12);f.caja(5.2,.7,10.6,1.4,4,4.35,'#7d93a5')
  if(k.n<2)return
  for(let i=1;i<6;i++)f.paño(2+i*1.166,2.08+i*1.166,4.7,8,'#aeb8b8',.13);for(let i=0;i<=5;i++)f.paño(10.9,14.6,.1+i*2.26,.18+i*2.26,'#e4eae8',.15);f.paño(12.7,12.8,.1,11.4,'#e4eae8',.15)
  f.paño(3.6,7.2,3,3.6,'#2b4a86',.2);for(const u of [1.3,3.5,5.4,7.3,9.4])f.paño(u,u+.1,-.1,3.7,'#d5dad9',.16);yield
  yield* filaCarritos(k,f.en(12,2.4),atan2(f.e.uz,f.e.ux),12,'#d8622a')
 },
 // ---------- Makro de la Calle 192 ----------
 *2212963847(k){
  const p=predios[2212963847],c=[-3580,-9880],y=nivelDe(k,[-3640,-9858]),H=10.4,mk=marcas.makro.color,blanco='#e9ebea'
  yield* nave(k,{p,h:H,muro:blanco,techo:'#cfcabd',zocalo:null,remate:blanco,y})
  yield* franjas(k,[[-3636,-9918],[-3555,-9948],[-3513,-9838],[-3597,-9808]].reverse(),y+H-.86,3,1,'#b06a55')
  // Calle 192: franja roja abajo, pilastras rojas y el nombre grande.
  const f=cara(k,p[5],p[4],c,y),W=f.W
  f.paño(0,W,-1,5.5,mk,.08);for(let i=0;i<5;i++)k.n===2?f.caja(6.5+i*15.3,.1,1.6,.8,-1,H+.1,mk):f.paño(5.7+i*15.3,7.3+i*15.3,-1,H+.1,mk,.12);f.logo(14.4,6.4,1.62,logoMakro,.14);yield
  const e=cara(k,p[4],p[3],c,y);e.paño(0,e.W,-1,5.5,mk,.08)
  if(k.n)for(let i=0;i<6;i++)e.paño(34+i*8,38.4+i*8,-.4,4,'#9ba0a0',.12)
  // Frente del parqueadero: el nombre va en el muro blanco, por encima del pórtico.
  const g=cara(k,p[8],p[9],c,y);g.logo(47,7.35,2,logoMakro,.16);yield
 },
 *2999220006(k){
  const p=predios[2999220006],c=[-3600,-9870],y=nivelDe(k,[-3640,-9858]),pie=pieDe(k,p),mk=marcas.makro.color
  caja(k,p,pie,y+5.6-pie,mk,'#b4333a');yield
  // Vitrina corrida entre columnas blancas, bajo la franja roja.
  for(let i=2;i<8;i++){const f=cara(k,p[i],p[i+1],c,y);f.vidrio(.2,f.W-.2,-.1,3.5,.1,'#3a464b');if(k.n){f.caja(.1,.35,.75,.75,-.8,3.6,'#e6e4df');if(k.n===2)for(let u=2.4;u<f.W-.5;u+=2.4)f.paño(u,u+.08,-.1,3.5,'#c9cdcc',.14)}yield}
  const f=cara(k,p[4],p[5],c,y);f.paño(1,f.W-1,3.9,5.1,'#e2572f',.14);if(k.n===2)f.logo(f.W/2,4.1,.62,()=>logoMakro(1,'#f4f4f2'),.18)
  if(k.n===2){const h=cara(k,p[6],p[7],c,y);yield* filaCarritos(k,h.en(3,1.4),atan2(h.e.uz,h.e.ux),14,marcas.makro.manija)}
 },
 // ---------- Éxito wow de La Colina ----------
 *2212111872(k){
  const p=predios[2212111872],c=[-4150,-4970],y=nivelDe(k,[-4262,-4945]),H=6.4
  yield* nave(k,{p,h:H,muro:'#4a4e51',techo:'#f0f1ee',zocalo:null,remate:'#8c8f8c',antepecho:.5,y})
  yield* franjas(k,[[-4262,-4972],[-4070,-4966],[-4087,-5040],[-4246,-4998]],y+H-.46,k.n===2?16:4,.35,'#cfd1cc')
  // Avenida Carrera 72: caja de persianas con la valla amarilla, Smart Fit y Decathlon sobre ladrillo.
  const f=cara(k,p[6],p[7],c,y),W=f.W
  f.paño(18.6,W,-1,3.4,ladrillo,.06,'ladrilloFoto');yield* persianas(k,[f.en(5.6),f.en(5.6,1.5),f.en(18,1.5),f.en(18)],y+.3,7.8)
  f.paño(6,7.9,.9,5.3,'#4a4231',1.66);f.paño(7.9,17,.9,5.3,amarillo,1.66);f.logo(12.4,1.15,2.05,logoExitoWow,1.7);yield
  f.logo(23.4,3.3,1.35,chico(logoSmartFit),.1);f.logo(35.5,3.7,1.85,chico(logoDecathlon),.1);yield
  // Calle 146B y Calle 147: ladrillo abajo y lámina negra arriba.
  const g=cara(k,p[7],p[0],c,y);g.paño(0,g.W,-1.5,3.4,ladrillo,.06,'ladrilloFoto');if(k.n)for(let u=20;u<g.W-8;u+=27)g.paño(u,u+4,-.4,3,'#7b8083',.1)
  const h=cara(k,p[1],p[2],c,y);if(k.n)for(let u=66;u<h.W-3;u+=k.n===2?8.4:16.8)h.paño(u,u+7,-.3,3.6,'#383c3f',.08);h.caja(h.W-46,1.7,90,3.4,4,4.45,concreto);yield
  // Hacia el parqueadero: la valla que se ve en la aérea.
  const e=cara(k,p[0],p[1],c,y);e.paño(30,46,1.8,H+1.4,amarillo,.3);e.logo(37.6,2.2,2.6,chico(logoExitoWow),.34);yield
  if(k.n===2)for(let u=52;u<e.W-6;u+=9)e.vidrio(u,u+7,0,3.4,.1)
 },
 *2999220009(k){const p=predios[2999220009],y=nivelDe(k,[-4246,-5012]),c=centro(p);caja(k,p,pieDe(k,p),y+7-pieDe(k,p),concreto,'#e3e4e0');const q=p.map(v=>entre(c,v,1.08)),P=k.punto(c,y+9.4),o=horario(q);for(let i=0;i<4;i++)k.b.face('solid',[k.punto(o[(i+1)%4],y+7),k.punto(o[i],y+7),P],'#eceeeb');yield},
 *2999220010(k){
  const p=predios[2999220010],y=nivelDe(k,[-4085,-5062]),c=centro(p);caja(k,p,pieDe(k,p),y+.7-pieDe(k,p),concreto);caja(k,p.map(q=>entre(c,q,.96)),y+.7,4.9,'#46565d','#46565d',k.n?'glass':'solid');caja(k,p.map(q=>entre(c,q,1.03)),y+5.6,.45,concreto,'#a5a29a');yield
  const f=cara(k,p[0],p[1],c,y);if(k.n===2)for(let u=1;u<f.W;u+=9)f.caja(min(u,f.W-.6),-.4,.7,.7,0,5.6,concreto)
  if(k.n===2){for(let u=2.8;u<f.W-1;u+=1.8)f.paño(u,u+.07,.7,5.6,'#d5d8d6',-.12);for(const v of [2.3,3.9])f.paño(1,f.W-1,v,v+.07,'#d5d8d6',-.12)}yield
 },
 // Locales en curva bajo una losa de concreto; la puerta del centro queda junto a la sala de vidrio.
 *2999220011(k){
  const p=predios[2999220011],y=nivelDe(k,[-4100,-5084]),pie=pieDe(k,p);caja(k,p,pie,y+4-pie,'#8d9091','#a5a29a')
  if(k.n)for(let i=0;i<7;i++){const f=cara(k,p[i],p[i+1],[-4110,-5040],y);f.caja(f.W/2,.9,f.W+1,2.6,4,4.5,concreto,'#a5a29a');{if(k.n===2)f.caja(.3,.3,.6,.6,-.6,4,concreto);f.paño(1,f.W-.6,0,3.1,i===6?'#35424a':i%3?'#a6aaab':'#4d5356',.08);if(k.n===2&&i<6&&i%3)for(let v=.3;v<3;v+=.4)f.paño(1,f.W-.6,v,v+.05,'#868b8d',.11);if(i===5)f.paño(1.4,f.W-1,3.1,3.8,'#c8323a',.12)}yield}
 },
 // ---------- Éxito de Suba ----------
 *2205132304(k){
  const p=predios[2205132304],c=[-8010,-4755],y=nivelDe(k,[-7936,-4712]),H=6.6
  yield* nave(k,{p,h:H,muro:'#b0705a',material:'ladrilloFoto',techo:'#f2f2ef',zocalo:null,remate:amarillo,antepecho:.6,y})
  yield* franjas(k,[[-8060,-4710],[-7952,-4710],[-7952,-4803],[-8076,-4803]],y+H-.56,k.n===2?14:6,.35,'#d3d5d0')
  // Cajón amarillo de la esquina, con el nombre por las dos calles internas.
  const am=(q,h)=>caja(k,q,pieDe(k,q),y+h-pieDe(k,q),amarillo,dorado)
  am([[-7958.6,-4703.1],[-7938.2,-4703.1],[-7938.2,-4720.6],[-7958.6,-4720.6]],8.8);yield
  const f=cara(k,[-7958.6,-4703.1],[-7938.2,-4703.1],c,y),g=cara(k,[-7938.2,-4703.1],[-7938.2,-4720.6],c,y)
  f.vidrio(4,16.5,-.1,3.7,.06,'#39444a');f.logo(10.2,4.25,2.55,logoExito,.1);g.vidrio(4.5,14,-.1,3.7,.06,'#39444a');g.logo(9,4.25,2.55,logoExito,.1);yield
  // Galería de la entrada: franja amarilla sobre columnas y vitrina.
  const e=cara(k,[-7940.6,-4720.6],[-7940.6,-4766.2],c,y);e.caja(e.W/2,1.1,e.W,2.2,4.3,7.2,amarillo,dorado);e.vidrio(.5,e.W-1,-.1,4.2,.08)
  if(k.n)for(let u=5;u<e.W;u+=k.n===2?6.7:13.4)e.caja(u,1.9,.6,.6,-.7,4.3,amarillo)
  const h=cara(k,[-7948.2,-4766.2],[-7948,-4806.3],c,y);h.caja(7.5,.4,15,.8,-1,8.4,amarillo,dorado);h.logo(7.5,3,3.3,logoExito,.84);h.paño(15,h.W,5.4,H,amarillo,.08);yield
  // Avenida Suba y Calle 148: franja amarilla en el borde.
  for(const [a,b] of [[[-7972,-4702.8],[-8034.8,-4702.8]],[p[0],p[1]],[p[13],p[14]]]){const m=cara(k,a,b,c,y);m.paño(0,m.W,5.4,H,amarillo,.08);if(k.n)for(let u=6;u<m.W-6;u+=13)m.paño(u,u+4.4,-.2,3.4,'#d9d3c8',.08);yield}
  const n=cara(k,p[0],p[1],c,y);n.logo(n.W-14,2,2.6,logoExito,.12)
  if(k.n===2){yield* filaCarritos(k,e.en(8,2.9),atan2(e.e.uz,e.e.ux),10,marcas.exito.manija);yield* corralCarritos(k,[-7928.5,-4729],PI/2,'exito')}
 },
 // ---------- Éxito wow Country ----------
 *2218481153(k){
  const p=predios[2218481153],c=[40,-4395],y=nivelDe(k,[2,-4452])+2.3,H=6
  const {L}=yield* nave(k,{p,h:H,muro:'#6d7174',techo:'#f0f1ee',zocalo:null,remate:'#8c8f8c',antepecho:.5,y})
  for(const e of L)if(e.largo>9)k.paño(e,0,e.largo,y+3.7,.5,ladrillo,'ladrilloFoto',.06)
  yield* franjas(k,[[-42,-4402],[100,-4460],[133,-4401],[-8,-4333]],y+H-.46,k.n===2?14:6,.35,'#cfd1cc')
  // Calle 134: losa de concreto sobre los locales de las dos terrazas.
  for(const [a,b] of [[[15.3,-4433.2],[72.2,-4458.2]],[[-52,-4407.3],[-1.9,-4431]]]){
   const f=cara(k,a,b,c,y);f.caja(f.W/2,1.9,f.W,3.8,3.2,3.6,'#c5c2ba','#a5a29a');f.paño(0,f.W,2.5,3.2,'#1f2123',.3)
   for(let u=1,i=0;u<f.W-4;u+=6,i++){f.paño(u,u+5.2,0,2.5,i%3?'#4a585e':'#8f9395',.08);if(k.n===2)f.caja(u-.4,.3,.5,.6,0,3.2,'#c5c2ba')}yield
  }
  // Costados: ladrillo abajo.
  for(const [a,b] of [[p[8],p[9]],[p[9],p[0]],[p[7],p[8]]]){const g=cara(k,a,b,c,y);g.paño(0,g.W,-3,2.6,ladrillo,.06,'ladrilloFoto');if(k.n&&g.W>90){g.paño(66,74,-2.2,1.6,'#2b2f31',.1);g.paño(112,118,-2.2,1.6,'#7b8083',.1)}yield}
 },
 *2999220012(k){
  const p=predios[2999220012],y=nivelDe(k,[2,-4452]),c=centro(p),pie=pieDe(k,p);caja(k,p,pie,y+6-pie,negro);yield* persianas(k,p.map(q=>entre(c,q,1.04)),y+6,5.2)
  const f=cara(k,p[0],p[1],c,y),g=cara(k,p[1],p[2],c,y);f.paño(2.6,11.4,6.5,10.9,amarillo,.9);f.logo(7.35,6.8,2,logoExitoWow,.94);f.vidrio(3.4,6.9,1.7,5.6,.06,'#8fa3a6');f.vidrio(7.5,11,1.7,5.6,.06,'#8fa3a6')
  if(k.n===2)for(const e of [f,g]){for(const h of [1.5,3,4.5])e.paño(0,e.W,h,h+.04,'#4b5054',.03);for(let u=1.6;u<e.W;u+=2.1)e.paño(u,u+.04,0,6,'#4b5054',.03)}
  yield
 },
 // Terrazas de ladrillo con baranda; la escalera de la entrada queda al pie de la torre.
 *2999220013(k){
  const p=predios[2999220013],y=nivelDe(k,[2,-4452])+2.3,pie=pieDe(k,p);caja(k,p,pie,y-pie,'#b98a70','#a5a29a');const f=cara(k,p[1],p[2],centro(p),y);yield
  const baja=y-nivelDe(k,f.en(5,3)),m=k.n===2?max(1,min(7,round(baja/.33)-1)):0
  for(let i=0;i<m;i++)f.caja(5,.18+i*.18,8,.36+i*.36,-baja-.6,-(i+1)*baja/(m+1),'#a9aaa8')
  if(k.n===2){for(const h of [.55,1.05])k.rod(f.en(9.4,-.15),f.en(f.W,-.15),y+h,y+h,.035,'#e3e5e4');for(let u=9.4;u<f.W;u+=4)k.rod(f.en(u,-.15),f.en(u,-.15),y,y+1.05,.035,'#e3e5e4')}
 },
 *2999220014(k){const p=predios[2999220014],y=nivelDe(k,[2,-4452])+2.3,pie=pieDe(k,p);caja(k,p,pie,y-pie,'#b5714f','#a5a29a');yield;if(k.n<2)return;const f=cara(k,p[1],p[2],centro(p),y);for(const h of [.55,1.05])k.rod(f.en(.2,-.15),f.en(f.W-.2,-.15),y+h,y+h,.035,'#e3e5e4');for(let u=.2;u<f.W;u+=4)k.rod(f.en(u,-.15),f.en(u,-.15),y,y+1.05,.035,'#e3e5e4')},
 // ---------- Éxito y Easy de la Calle 170 ----------
 *2999220007(k){
  const p=predios[2999220007],c=centro(p),y=nivelDe(k,[-3186,-7998]),H=7.4,acero='#aab3ba'
  yield* nave(k,{p,h:H,muro:'#d3d6d6',techo:'#f0f1ee',zocalo:'#b9bcbb',antepecho:.3,y})
  const f=cara(k,p[0],p[3],c,y),W=f.W
  // Persiana corrida arriba, vitrinas y los dos avisos entre ellas; la entrada queda al lado de Easy.
  f.paño(0,W,5,6.9,'#9aa1a5',.06);for(const [a,b] of [[4,20],[22,38],[70,82],[84,95]])f.vidrio(a,b,1.9,4.8,.08,'#8396a0')
  f.paño(39,46.4,1.5,6.3,amarillo,.16);f.logo(42.7,2.7,2,chico(logoExito),.2);f.paño(47,54.4,1.5,6.3,'#c8323a',.16);f.logo(50.7,1.7,2.15,chico(logoEasy),.2);yield
  f.vidrio(56,68,-.2,3.4,.1,'#2f383c');if(k.n===2)f.caja(62,1.1,13,2.2,3.5,3.9,'#8d9599');f.paño(56,68,3.9,4.8,'#dfe1e0',.1)
  // Alero largo de lámina sobre puntales de acero en V.
  const q=[k.punto(f.en(0,0),y+6.7),k.punto(f.en(W,0),y+6.7),k.punto(f.en(W,4.6),y+7.6),k.punto(f.en(0,4.6),y+7.6)];k.b.face('solid',q,'#eceeec');k.b.face('solid',[...q].reverse(),'#a7adb0');if(k.n===2)f.caja(W/2,4.6,W,.14,7.35,7.75,'#dfe2e1');yield
  if(k.n===2)for(let u=3,i=0;u<W;u+=9.2,i++){const b=f.en(u,4.1),g=k.altura(...b)-.2;k.rod(b,b,g,y+7.4,.11,acero);k.rod(b,f.en(min(W,u+3),1.4),g+.4,y+6.9,.09,acero);if(u+9.2<W)k.rod(f.en(u,4.1),f.en(u+9.2,4.1),y+6.6,y+6.6,.06,acero);if(i%4===3)yield}
  if(k.n===2)yield* filaCarritos(k,f.en(71,1),atan2(f.e.uz,f.e.ux),10,marcas.exito.manija)
 },
 // Nave alta del sur: lámina gris sobre zócalo blanco, con los avisos grandes hacia la Carrera 22.
 *2999220008(k){
  const p=predios[2999220008],c=centro(p),y=nivelDe(k,[-3158,-7930]),H=10.6
  yield* nave(k,{p,h:H,muro:'#8b9398',techo:'#f0f1ee',zocalo:null,remate:'#9aa1a5',y})
  const f=cara(k,p[0],p[3],c,y),g=cara(k,p[3],p[2],c,y);for(const e of [f,g]){e.paño(0,e.W,-1.5,1.7,'#e2e2de',.08);e.paño(0,e.W,1.7,2.2,'#a9afb0',.06);if(k.n===2)for(let v=3.8;v<H-1;v+=1.7)e.paño(0,e.W,v,v+.05,'#767e83',.03)}
  yield
  f.paño(3,13.4,2.4,9,amarillo,.16);f.logo(8.2,3.6,2.8,chico(logoExito),.2)
  f.paño(17,21.6,3.2,9,'#26272b',.16);if(k.n===2)f.logo(19.3,3.6,1,n=>[...mover(frase('smart','#f3f3f1',{w:.62,x:.62,g:.18,aire:.05}),0,3.9),...mover(frase('fit','#f2a71d',{w:1.2,x:1.15,g:.42,aire:.1}),0,1.5)],.2);yield
  f.paño(26,60,2.4,9.4,'#c8323a',.16);f.logo(33,2.7,3.1,chico(logoEasy),.2);if(k.n===2)f.logo(48.5,4.6,2.1,n=>[...mover(frase('easy','#f3d02c',{w:.62,x:.64,g:.2,aire:.04}),-2.1,0),...mover(frase('.com.co','#f3f3f1',{w:.52,x:.54,g:.16,aire:.05}),1.15,0)],.2);yield
 },
 *2999220015(k){
  const p=predios[2999220015],y=nivelDe(k,[-3179,-8078]),c=[-3110,-8030],H=9;yield* nave(k,{p,h:H,muro:'#cfccc3',techo:'#dcdad2',zocalo:'#a39f95',y});yield* franjas(k,[[-3168,-8066],[-3095,-8118],[-3018,-7964],[-3106,-7918]],y+H-.86,k.n===2?9:3,.8,'#b9bbb8')
  // Frente del parqueadero: cartelera amarilla y roja, y la puerta de cargue.
  const f=cara(k,p[0],p[14],c,y);f.paño(2,11.5,3.4,7.4,amarillo,.14);f.logo(6.7,4,2.1,chico(logoExito),.18);f.paño(12,21.5,3.4,7.4,'#c8323a',.14);f.logo(16.7,3.55,1.85,chico(logoEasy),.18);f.vidrio(13,21,-.2,3,.1,'#2f383c');if(k.n===2)f.paño(3,8,-.2,3.2,'#8d9599',.1);yield
 }
}
/** Cubiertas de lámina sobre las hileras del Jumbo, desde la Carrera 68 hasta la octava. */
const cubiertas=[2,...hilerasJumbo.slice(0,8)].map((a,i)=>({q:[JN(a+(i?-2.7:1.6),4.5),JN(a+(i?-2.7:1.6),31),JN(a+(i?2.7:4.4),31),JN(a+(i?2.7:4.4),4.5)],h:2.6,techo:'#7a4a42',canto:'#6b3f38'}))
 .concat(hilerasColina.map(([b,a])=>({q:[CE(1.5,b-4.4),CE(a+1,b-4.4),CE(a+1,b+4.4),CE(1.5,b+4.4)],h:3.1,techo:'#232c3a',canto:'#d9dcdb'})))
// Avisos sueltos en el lote; además chocan.
const avisos=[{p:MN(40.5,-51.5),giro:-.35,alto:19,ancho:11,fondo:.7,base:13.6,color:'#e9ebea',logo:logoMakro,escala:2.05,y0:14.8}]
// Portal de entrada al parqueadero del Éxito de la 170: viga blanca sobre cuatro casetas.
const casetas=[1.5,8,14.5,21].map(b=>EN(-1.5,b)),giroPortal=atan2(casetas[3][1]-casetas[0][1],casetas[3][0]-casetas[0][0])
function portal(k){
 const e=borde(casetas[0],casetas[3]),y=nivelDe(k,casetas[1]),q=(u,s,w,l,h0,h1,c,m)=>caja(k,recta(e,u,s,w,l),y+h0,h1-h0,c,c,m)
 q(e.largo/2,0,e.largo+3,1.5,2.9,3.7,'#e6e6e2')
 if(k.n)for(let i=0;i<4;i++){q(i*6.5,0,1.1,2.2,-.5,1.1,'#b7ab92');q(i*6.5,0,.95,2,1.1,2.9,'#5b6b70',k.n?'glass':'solid')}
 if(k.n)for(const [i,c] of [[0,'#efb62a'],[1,'#efb62a'],[2,'#c8323a']])for(const s of [-.8,.8])q(3.25+i*6.5,s,4,.06,3.05,3.55,c)
}
export function murosInstitucionales(id,rect){
 for(const q of casetas)if(celdaDe(q)===id)rect(...q,1.1,2.2,giroPortal)
 for(const t of avisos)if(celdaDe(t.p)===id){const g=min(.5,t.ancho*.2),d=t.ancho/2-g;for(const s of [-1,1])rect(t.p[0]+cos(t.giro)*d*s,t.p[1]+sin(t.giro)*d*s,g,g,t.giro)}
 const p=predios[2999220003],e=borde(p[0],p[1]),giro=atan2(e.uz,e.ux),Z=e.largo,en=(u,s)=>[p[0][0]+e.ux*u+e.uz*s,p[0][1]+e.uz*u-e.ux*s]
 for(const [u,s,w,l] of [[Z-12.2,2.9,1,5.6],[Z-17,2,.9,4]]){const q=en(u,s);if(celdaDe(q)===id)rect(...q,w,l,giro)}
}
export function* dibujar(b,t,n,_d,altura,T,mats){
 if(!celdasAlmacenes.includes(t.id))return
 const k={...herramientas(b,altura,T),T,n},s=tools(b,altura,T,n)
 for(const [id,celda] of S.deId)if(celda===t.id){yield* dibujos[id](k);yield}
 for(const {q,h,techo,canto} of cubiertas)if(celdaDe(centro(q))===t.id){marquesina(k,q,h,techo,canto);yield}
 for(const a of avisos)if(celdaDe(a.p)===t.id){totem(k,a);yield}
 if(celdaDe(casetas[1])===t.id){portal(k);yield}
 for(const p of canchas)if(celdaDe(centro(p))===t.id){yield* piso(k,s,p,.22,'#3f6a42','grass');if(n===2)for(const [a,c] of [[0,1],[1,2],[2,3],[3,0]])s.strip(p[a],p[c],.12,.25,'#e9ebe6','solid',true);yield}
 for(const [p,c] of plazas)if(celdaDe(centro(p))===t.id)yield* piso(k,s,p,.2,c,'paving')
 for(const l of lotes){
  for(const p of l.pisos)if(celdaDe(centro(p))===t.id)yield* piso(k,s,p,l.suelo,l.tono)
  yield* dibujarLote(k,s,{...l,pisos:[],postes:n===2?l.postes:[]},t.id,n?mats:null) // de lejos, sin carros: cada uno pesa unos 1.260 triángulos
 }
 if(n===2)for(const [a,c] of [[21.6,46.2],[52.6,46.2],[83.6,46.2]]){const q=JN(a,c);if(celdaDe(q)===t.id)yield* corralCarritos(k,q,2.95,'jumbo')}
 if(n===2){const q=MN(9.2,8.4);if(celdaDe(q)===t.id)yield* corralCarritos(k,q,2.78,'makro')}
}
