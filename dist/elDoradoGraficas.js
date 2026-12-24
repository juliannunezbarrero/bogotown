// Gráficas de los locales de la T1: letreros, menús ilustrados, estantes y
// afiches. Se dibujan una vez en el atlas del interior. Ningún logotipo real:
// cada marca lleva sus colores y una letra propia.
const {PI,floor,min,max,cos,sin}=Math
// f: letra; b: fondo; t: tinta; r: color de refuerzo; i: dibujo del medallón.
export const marca={
 'Juan Valdez Café':{f:'italic bold %px Georgia, serif',b:'#5f161b',t:'#f3e7d0',r:'#c9a15a',i:'cafe',lema:'Café de origen · Colombia'},
 'OMA':{f:'bold %px "Arial Black", Arial, sans-serif',b:'#17120f',t:'#ffffff',r:'#c4262e',i:'cafe',lema:'Café y restaurante'},
 'Tostao\'':{f:'bold %px "Trebuchet MS", Arial, sans-serif',b:'#38200f',t:'#f2d9a8',r:'#d9902f',i:'pan',lema:'Café y pan recién hecho'},
 'Dunkin\'':{f:'bold %px "Arial Rounded MT Bold", "Arial Black", Arial, sans-serif',b:'#fbf6ee',t:'#ee6a1c',r:'#d81f72',i:'dona',lema:'Donas y café'},
 'Café Quindío':{f:'bold %px Georgia, serif',b:'#234a2e',t:'#f6ecd2',r:'#d3a03a',i:'cafe',lema:'Del Eje Cafetero'},
 'Crepes & Waffles':{f:'bold %px "Times New Roman", serif',b:'#2a1a12',t:'#f4e7cf',r:'#b98b52',i:'crepe',lema:'Crepes · Waffles · Helados'},
 'El Corral':{f:'bold %px Impact, "Arial Narrow Bold", sans-serif',b:'#a51d22',t:'#fff6e6',r:'#f0b428',i:'hamburguesa',lema:'Hamburguesas a la parrilla'},
 'Frisby':{f:'italic bold %px "Arial Black", Arial, sans-serif',b:'#d11f28',t:'#ffffff',r:'#f8c62b',i:'pollo',lema:'Pollo frito y arepas'},
 'Kokoriko':{f:'bold %px "Trebuchet MS", Arial, sans-serif',b:'#eeb01c',t:'#9c1c16',r:'#9c1c16',i:'asado',lema:'Pollo asado'},
 'Sandwich Qbano':{f:'bold %px "Trebuchet MS", Arial, sans-serif',b:'#1f5a37',t:'#fff3d6',r:'#ee7a22',i:'sandwich',lema:'Sándwich cubano al horno'},
 'Farmacia':{f:'bold %px Arial, sans-serif',b:'#0f7a4c',t:'#ffffff',r:'#8fe0b4',i:'cruz',lema:'Droguería · Pharmacy'},
 'Artesanías de Colombia':{f:'bold %px Georgia, serif',b:'#8c3f1c',t:'#fbe9c8',r:'#e4a63c',i:'sombrero',lema:'Hecho a mano'},
 'Librería':{f:'bold %px Georgia, serif',b:'#22314e',t:'#f1ead9',r:'#c9a15a',i:'libro',lema:'Libros y revistas'},
 'Cambios · Exchange':{f:'bold %px Arial, sans-serif',b:'#123a54',t:'#ffffff',r:'#f3c12c',i:'moneda',lema:'Compra y venta de divisas'},
 'Cambio de moneda':{f:'bold %px Arial, sans-serif',b:'#123a54',t:'#ffffff',r:'#f3c12c',i:'moneda',lema:'Currency exchange'},
 'SIM y wifi':{f:'bold %px "Trebuchet MS", Arial, sans-serif',b:'#1467a0',t:'#ffffff',r:'#6fe3e0',i:'sim',lema:'Datos para su viaje'},
 'Envío de equipaje':{f:'bold %px Arial, sans-serif',b:'#2b455e',t:'#ffffff',r:'#f08a2a',i:'maleta',lema:'Protección y envíos'}
}
const cartas={
 'Juan Valdez Café':[['cafe','Tinto campesino','6.900'],['capuchino','Cappuccino','10.500'],['frio','Nevado de café','15.900'],['pan','Almojábana','6.500'],['torta','Torta de zanahoria','12.900'],['croissant','Croissant','8.900']],
 'OMA':[['cafe','Espresso','6.200'],['capuchino','Latte','10.900'],['frio','Malteada de café','17.500'],['torta','Cheesecake','14.500'],['sandwich','Panini de pollo','22.900'],['croissant','Croissant mixto','13.900']],
 'Tostao\'':[['cafe','Café','2.900'],['capuchino','Capuchino','4.500'],['pan','Pandebono','2.500'],['croissant','Croissant','3.900'],['torta','Ponqué','4.900'],['sandwich','Sándwich','8.900']],
 'Dunkin\'':[['dona','Dona glaseada','5.200'],['dona2','Dona de fresa','5.900'],['cafe','Café americano','6.400'],['frio','Café helado','11.900'],['sandwich','Bagel con queso','12.500'],['caja','Docena surtida','49.900']],
 'Café Quindío':[['cafe','Café de origen','6.800'],['capuchino','Mocaccino','11.200'],['frio','Granizado','13.900'],['pan','Buñuelo','4.500'],['torta','Torta de café','11.900'],['croissant','Pastel de pollo','9.500']],
 'Crepes & Waffles':[['crepe','Crepe de pollo','34.900'],['crepe','Crepe stroganoff','38.900'],['waffle','Waffle con frutas','24.900'],['helado','Copa de helado','18.900'],['ensalada','Ensalada','32.900'],['jugo','Limonada de coco','14.900']],
 'El Corral':[['hamburguesa','Corral sencilla','24.900'],['hamburguesa','Corral queso','27.900'],['papas','Papas','11.900'],['frio','Malteada','17.900'],['pollo','Nuggets','19.900'],['jugo','Gaseosa','7.900']],
 'Frisby':[['pollo','2 presas','21.900'],['caja','Balde 8 presas','69.900'],['alitas','Alitas BBQ','28.900'],['arepa','Arepa con miel','4.900'],['papas','Papas','9.900'],['jugo','Limonada','7.900']],
 'Kokoriko':[['asado','Pollo entero','58.900'],['asado','Medio pollo','33.900'],['alitas','Alitas','27.900'],['papas','Papa criolla','9.900'],['arepa','Arepa','4.500'],['jugo','Gaseosa','6.900']],
 'Sandwich Qbano':[['sandwich','Cubano','25.900'],['sandwich','Pollo y champiñón','27.900'],['ensalada','Vegetariano','23.900'],['papas','Papas','9.500'],['jugo','Jugo natural','9.900'],['torta','Brownie','8.500']]
}
const letra=(g,t,x,y,ancho,f,c,al='left')=>{
 g.font=f;g.fillStyle=c;g.textBaseline='middle';const k=min(1,ancho/(g.measureText(t).width||1))
 g.save();g.translate(x,y);g.scale(k,1);g.textAlign=al;g.fillText(t,0,0);g.restore()
}
const de=(m,n)=>m.f.replace('%',floor(n))
const lleno=(g,c,x,y,w,h)=>{g.fillStyle=c;g.fillRect(x,y,w,h)}
const elipse=(g,c,x,y,a,b=a,giro=0)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,a,b,giro,0,2*PI);g.fill()}
const poli=(g,c,...p)=>{g.fillStyle=c;g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fill()}
const linea=(g,c,w,...p)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke()}
const serie=s=>()=>(s=s*16807%2147483647)/2147483647
// Dibujos en una caja de -1 a 1; sirven de plato, medallón y afiche.
const vaso=(g,c,liq)=>{poli(g,c,[-.42,-.5],[.42,-.5],[.3,.85],[-.3,.85]);elipse(g,liq,0,-.5,.42,.12);linea(g,'#e8453c',.09,[.1,-.5],[.3,-1])}
const dibujos={
 cafe(g){elipse(g,'#e9e2d4',0,.62,.9,.2);elipse(g,'#cfc5b2',0,.6,.62,.12);poli(g,'#ffffff',[-.6,-.25],[.6,-.25],[.4,.55],[-.4,.55]);g.strokeStyle='#ffffff';g.lineWidth=.13;g.beginPath();g.arc(.64,.08,.23,-1.4,1.7);g.stroke();elipse(g,'#ffffff',0,-.25,.6,.17);elipse(g,'#4a2412',0,-.25,.5,.12);for(const x of [-.2,.12])linea(g,'rgba(255,255,255,.75)',.06,[x,-.5],[x+.1,-.68],[x-.02,-.82],[x+.08,-.98])},
 capuchino(g){dibujos.cafe(g);elipse(g,'#d9a56a',0,-.25,.5,.12);elipse(g,'#fff4e2',0,-.25,.24,.07)},
 frio(g){vaso(g,'#b98357','#f7efe0');elipse(g,'#fff8ec',0,-.62,.36,.22);elipse(g,'#6b3a1c',.05,-.66,.12,.06)},
 jugo(g){vaso(g,'#e9c64a','#f7e8a2');elipse(g,'#7cb342',-.3,-.55,.17,.17)},
 pan(g){elipse(g,'#b9732f',0,.2,.85,.5);elipse(g,'#dc9b4d',-.05,.08,.74,.4);elipse(g,'#f0c27c',-.2,-.05,.36,.16);for(const x of [-.35,0,.35])linea(g,'#a8622a',.06,[x-.08,-.12],[x+.1,.2])},
 croissant(g){for(let i=0;i<7;i++){const a=PI*(1.08+i*.14),r=.62,k=.2+.16*sin((i+.5)/7*PI);elipse(g,i%2?'#c77f35':'#e0a052',cos(a)*r,.45+sin(a)*r*1.05,k,k*1.25,a)}},
 torta(g){poli(g,'#7a4322',[-.75,-.1],[.7,-.35],[.7,.55],[-.75,.6]);lleno(g,'#f3dfb8',-.75,.14,1.45,.12);poli(g,'#fff3e0',[-.75,-.1],[.7,-.35],[.35,-.62],[-.35,-.45]);elipse(g,'#c62833',.1,-.6,.13)},
 dona(g,c='#e9b877'){elipse(g,'#c98842',0,.1,.86,.72);elipse(g,c,0,0,.8,.62);elipse(g,'#8a5526',0,.02,.28,.18);elipse(g,'#fff7ea',0,.08,.2,.1)},
 dona2(g){dibujos.dona(g,'#ee6fa5');const z=serie(7);for(let i=0;i<14;i++){const a=i*.9,r=.42+z()*.22;elipse(g,['#ffffff','#f8c62b','#6fd0e8'][i%3],cos(a)*r,sin(a)*r*.75,.055,.03,a)}},
 crepe(g){elipse(g,'#f1ece2',0,.3,1,.5);poli(g,'#e6b565',[-.75,.35],[-.1,-.5],[.8,.25],[.2,.55]);poli(g,'#cf9443',[-.1,-.5],[.8,.25],[.35,.2]);elipse(g,'#7da53c',-.3,.3,.18,.08);elipse(g,'#c8402e',.2,.36,.12,.08);elipse(g,'#fff4d8',.05,.12,.28,.1)},
 waffle(g){elipse(g,'#f1ece2',0,.35,1,.45);poli(g,'#d89a45',[-.7,.1],[0,-.35],[.7,.1],[0,.55]);for(const t of [-.35,0,.35]){linea(g,'#a86a26',.06,[-.35+t,-.12-t*.6],[.35+t,.33-t*.6]);linea(g,'#a86a26',.06,[-.35-t,.33-t*.6],[.35-t,-.12-t*.6])}elipse(g,'#fff6ea',0,-.05,.26,.2);elipse(g,'#c62833',.12,-.15,.12)},
 helado(g){poli(g,'#dfe9ec',[-.5,.05],[.5,.05],[.12,.6],[-.12,.6]);lleno(g,'#dfe9ec',-.3,.75,.6,.1);lleno(g,'#dfe9ec',-.05,.5,.1,.3);elipse(g,'#7a4322',-.27,-.1,.32);elipse(g,'#f4a6bd',.27,-.1,.32);elipse(g,'#fff1d4',0,-.42,.33);elipse(g,'#c62833',0,-.78,.1)},
 ensalada(g){elipse(g,'#eee8dc',0,.35,.95,.5);const z=serie(5);for(let i=0;i<20;i++)elipse(g,['#5f9a35','#86bb48','#c8402e','#f1d37a','#4a7c2c'][i%5],(z()-.5)*1.2,.05+(z()-.5)*.5,.17,.1,z()*3)},
 hamburguesa(g){elipse(g,'#c67a2e',0,-.28,.8,.48);lleno(g,'#c67a2e',-.8,-.3,1.6,.12);for(const [x,y] of [[-.3,-.5],[.05,-.6],[.35,-.45],[-.05,-.42]])elipse(g,'#f6e3b4',x,y,.06,.04);lleno(g,'#6fa83a',-.88,-.16,1.76,.14);lleno(g,'#d23a2a',-.78,-.02,1.56,.1);poli(g,'#f2b53a',[-.85,.08],[.85,.08],[.5,.28],[.2,.1],[-.3,.3]);lleno(g,'#5b2d17',-.84,.14,1.68,.22);poli(g,'#cf8a3e',[-.8,.38],[.8,.38],[.68,.68],[-.68,.68])},
 papas(g){for(let i=0;i<9;i++)poli(g,i%2?'#f3c64c':'#e5ad33',[-.5+i*.11,.1],[-.42+i*.11,.1],[-.5+i*.13,-.75+(i*5%4)*.1],[-.6+i*.13,-.75+(i*5%4)*.1]);poli(g,'#c8202a',[-.6,-.1],[.6,-.1],[.42,.8],[-.42,.8])},
 pollo(g){elipse(g,'#a85a1e',-.12,-.1,.6,.52,.5);elipse(g,'#cf8232',-.2,-.2,.42,.34,.5);const z=serie(9);for(let i=0;i<12;i++)elipse(g,'#e3a050',-.15+(z()-.5)*.8,-.12+(z()-.5)*.7,.07);linea(g,'#f3e8d2',.18,[.35,.32],[.72,.68]);elipse(g,'#f3e8d2',.76,.62,.12);elipse(g,'#f3e8d2',.66,.76,.12)},
 asado(g){elipse(g,'#e9e2d4',0,.5,1,.32);elipse(g,'#a9561b',0,.08,.72,.46);elipse(g,'#cf7a2a',-.08,-.05,.52,.3);elipse(g,'#a9561b',-.55,.28,.26,.17,.6);elipse(g,'#a9561b',.55,.28,.26,.17,-.6);elipse(g,'#6aa23a',-.7,.5,.2,.09);elipse(g,'#f1cf74',.66,.52,.22,.1)},
 alitas(g){for(const [x,y,a] of [[-.4,.1,.4],[.3,.2,-.5],[0,-.35,.1]]){elipse(g,'#8b3514',x,y,.42,.22,a);elipse(g,'#bd5a22',x-.05,y-.06,.28,.11,a)}},
 arepa(g){elipse(g,'#d9b45c',0,.15,.8,.42);elipse(g,'#f3dc95',0,.03,.78,.38);for(const x of [-.35,0,.35])linea(g,'#b57a2c',.07,[x-.1,-.12],[x+.1,.18])},
 sandwich(g){poli(g,'#c98b45',[-.9,-.12],[-.6,-.5],[.75,-.5],[.95,-.12]);lleno(g,'#6fa83a',-.92,-.12,1.86,.12);lleno(g,'#e88a86',-.88,0,1.78,.12);lleno(g,'#f2c94c',-.9,.12,1.82,.1);poli(g,'#c98b45',[-.9,.22],[.92,.22],[.8,.55],[-.8,.55]);for(const x of [-.4,0,.4])linea(g,'#8a5320',.06,[x-.1,-.44],[x+.1,-.18])},
 caja(g){poli(g,'#f7efe2',[-.8,-.1],[.8,-.1],[.68,.7],[-.68,.7]);lleno(g,'#e2562a',-.76,.2,1.52,.2);for(const x of [-.5,0,.5])elipse(g,['#c98842','#a8602a','#ee6fa5'][x*2+1],x,-.2,.3,.24)},
 sol(g){elipse(g,'#ffffff',0,0,.42);for(let i=0;i<8;i++){const a=i*PI/4;linea(g,'#ffffff',.13,[cos(a)*.62,sin(a)*.62],[cos(a)*.92,sin(a)*.92])}},
 cruz(g){lleno(g,'#ffffff',-.26,-.8,.52,1.6);lleno(g,'#ffffff',-.8,-.26,1.6,.52)},
 sombrero(g){elipse(g,'#f0dfb6',0,.3,1,.32);g.strokeStyle='#2a1a10';g.lineWidth=.07;for(const k of [.8,.58]){g.beginPath();g.ellipse(0,.3,k,.32*k,0,0,2*PI);g.stroke()}poli(g,'#f0dfb6',[-.45,.28],[-.38,-.5],[.38,-.5],[.45,.28]);lleno(g,'#2a1a10',-.43,.02,.86,.13);for(let i=0;i<5;i++)poli(g,'#2a1a10',[-.36+i*.16,-.1],[-.28+i*.16,-.34],[-.2+i*.16,-.1])},
 libro(g){poli(g,'#ffffff',[0,-.4],[.9,-.6],[.9,.45],[0,.65]);poli(g,'#e6ddc8',[0,-.4],[-.9,-.6],[-.9,.45],[0,.65]);for(let i=0;i<4;i++){linea(g,'#8d8573',.05,[.15,-.2+i*.18],[.75,-.33+i*.18]);linea(g,'#8d8573',.05,[-.15,-.2+i*.18],[-.75,-.33+i*.18])}},
 moneda(g){elipse(g,'#f3c12c',0,0,.82);elipse(g,'#c8941a',0,0,.66);letra(g,'$',0,.07,2,'bold 1.1px Arial','#fff6d8','center')},
 sim(g){poli(g,'#ffffff',[-.6,-.85],[.3,-.85],[.65,-.5],[.65,.85],[-.6,.85]);lleno(g,'#e2b23c',-.35,-.15,.75,.7);linea(g,'#8a6a1c',.06,[-.35,.2],[.4,.2]);linea(g,'#8a6a1c',.06,[.02,-.15],[.02,.55])},
 maleta(g){linea(g,'#ffffff',.12,[-.25,-.55],[-.25,-.9],[.25,-.9],[.25,-.55]);poli(g,'#ffffff',[-.65,-.55],[.65,-.55],[.65,.8],[-.65,.8]);for(const x of [-.3,0,.3])linea(g,'#8aa0b4',.07,[x,-.35],[x,.6])}
}
const dibujar=(g,t,x,y,r)=>{g.save();g.translate(x,y);g.scale(r,r);dibujos[t](g);g.restore()}

export function graficas(R){
 const p=(k,w,h,f)=>R.poner('lc'+k,w,h,f)
 const G={
  // Letrero corpóreo: sombra corrida y filo claro para que las letras tengan canto.
  letrero:n=>{const m=marca[n],w=G.ancho(n);return p('l'+n,w,64,(g,w,h)=>{
   lleno(g,m.b,0,0,w,h);lleno(g,m.r,0,0,w,3);lleno(g,m.r,0,h-3,w,3)
   const f=de(m,n==='OMA'||n==='El Corral'?50:43)
   letra(g,n,w/2+2.5,h/2+4.5,w-26,f,'rgba(0,0,0,.45)','center');letra(g,n,w/2+1,h/2+3,w-26,f,m.r,'center');letra(g,n,w/2,h/2+1.5,w-26,f,m.t,'center')
  })},
  ancho:n=>min(400,max(190,n.length*24+60)),
  medallon:n=>p('o'+n,80,80,(g,w)=>{const m=marca[n];lleno(g,m.b,0,0,w,w);g.strokeStyle=m.r;g.lineWidth=5;g.beginPath();g.arc(w/2,w/2,w/2-5,0,2*PI);g.stroke();dibujar(g,m.i,w/2,w/2,m.i==='moneda'?27:24)}),
  // Media carta: tres platos dibujados con nombre y precio.
  menu:(n,j)=>p('u'+n+j,288,104,(g,w,h)=>{
   const m=marca[n],osc=m.b!=='#fbf6ee'&&m.b!=='#eeb01c';lleno(g,osc?'#1d1611':'#fffaf0',0,0,w,h);lleno(g,osc?m.b:m.t,0,0,w,17);letra(g,j?m.lema:n,8,9.5,w-16,'bold 12px Arial','#ffffff')
   cartas[n].slice(j*3,j*3+3).forEach(([d,t,v],i)=>{
    const x=i*96+48;elipse(g,osc?'#382a20':'#f0e4d0',x,48,34,25);dibujar(g,d,x,48,24)
    letra(g,t,x,83,90,'bold 11.5px Arial',osc?'#fff4dd':'#33211a','center');letra(g,'$ '+v,x,96,80,'bold 11px Arial',osc?'#f3c55a':m.t,'center')
   })
  }),
  // Plato estrella a sangre, para romper la fila de cartas.
  estrella:n=>p('e'+n,134,104,(g,w,h)=>{
   const m=marca[n],d=g.createLinearGradient(0,0,w,h);d.addColorStop(0,m.b);d.addColorStop(1,m.r);g.fillStyle=d;g.fillRect(0,0,w,h)
   elipse(g,'rgba(255,255,255,.2)',w/2,52,56,42);dibujar(g,cartas[n][0][0],w/2,48,36);lleno(g,'rgba(0,0,0,.55)',0,84,w,20);letra(g,cartas[n][0][1],w/2,94.5,w-12,'bold 14px Arial','#ffffff','center')
  }),
  // Estantes de frente: cada tira es un metro y medio de mercancía.
  libros:k=>p('b'+k,400,58,(g,w,h)=>{
   const z=serie(71+k*13);lleno(g,'#1c1611',0,0,w,h);let x=2
   while(x<w-6){
    if(z()<.12&&x<w-44){const c=['#c8402e','#1f5f8b','#e0b23f','#3d7a57','#efe6d3'][floor(z()*5)];lleno(g,c,x,7,32,51);lleno(g,'rgba(255,255,255,.85)',x+4,14,24,3);lleno(g,'rgba(255,255,255,.7)',x+4,20,15,2);elipse(g,'rgba(255,255,255,.35)',x+16,38,9);x+=34;continue}
    const a=5+z()*8,b=34+z()*21;lleno(g,['#a8322c','#27466b','#d9a233','#2f6b4c','#e8dfcb','#5a2f58','#c9682c','#22262c','#8fb3b8','#7a5a3a'][floor(z()*10)],x,h-b,a,b)
    lleno(g,'rgba(255,255,255,.6)',x+1.5,h-b+6,a-3,2);lleno(g,'rgba(255,255,255,.45)',x+a/2-.8,h-b+13,1.6,b*.45);lleno(g,'rgba(0,0,0,.28)',x+a-1,h-b,1,b);x+=a+.6
   }
  }),
  // Medicinas por familia de color, como se ordenan en una droguería.
  cajas:k=>p('m'+k,400,50,(g,w,h)=>{
   const z=serie(31+k*17),tono=[['#2f7fc1','#9cc7e6'],['#3a9b62','#a7dcb8'],['#e07a2c','#f6c79a'],['#c23a4b','#efb0b6'],['#7a5bb0','#cdbde8'],['#1f9aa0','#a5dfe0']];lleno(g,'#9aa5a2',0,0,w,h);let x=2
   while(x<w-10){
    const [a,b]=tono[(floor(x/67)+k*2)%6],an=13+floor(z()*4)*4,al=24+floor(z()*4)*6
    if(z()<.3){lleno(g,a,x+2,h-al,an-5,al);lleno(g,'#f7f7f2',x+3,h-al-4,an-7,5);lleno(g,'#ffffff',x+2,h-al*.7,an-5,al*.35)}
    else{lleno(g,'#fbfbf8',x,h-al,an-1,al);lleno(g,a,x,h-al,an-1,al*.46);lleno(g,b,x,h-al*.3,an-1,al*.3);lleno(g,'#4d5660',x+2,h-al*.55,an-6,1.6)}
    x+=an
   }
  }),
  paquetes:()=>p('p',400,50,(g,w,h)=>{const z=serie(5);lleno(g,'#2a211b',0,0,w,h);for(let x=2;x<w-20;x+=25){const c=['#d8262c','#f2b91f','#2a8a4a','#e2701f','#2561a8','#7a2f7d'][floor(z()*6)];poli(g,c,[x+2,5],[x+22,5],[x+24,h],[x,h]);lleno(g,'rgba(255,255,255,.35)',x+2,5,20,4);elipse(g,'#fff6dc',x+12,24,8,6);lleno(g,'rgba(255,255,255,.8)',x+5,36,14,3)}}),
  granos:()=>p('g',400,50,(g,w,h)=>{const z=serie(12);lleno(g,'#2b1a10',0,0,w,h);for(let x=2;x<w-24;x+=28){const c=['#7a1f22','#1d1a18','#c59a4c','#2f5236','#e9dcc0'][floor(z()*5)],claro=c==='#e9dcc0'||c==='#c59a4c';poli(g,c,[x+1,9],[x+24,9],[x+26,h],[x,h]);lleno(g,c,x+3,4,19,6);lleno(g,'rgba(0,0,0,.3)',x+1,10,24,1.5);elipse(g,claro?'#5a2c16':'#e8c98c',x+13,24,6.5,4.5,.6);lleno(g,claro?'#5a2c16':'#f3e7d0',x+5,35,16,2.5);lleno(g,claro?'#5a2c16':'#f3e7d0',x+7,40,12,2)}}),
  donas:()=>p('d',400,50,(g,w,h)=>{lleno(g,'#f6ead8',0,0,w,h);for(let i=0;i<14;i++){dibujar(g,i%3===1?'dona2':'dona',15+i*28.4,27,15);if(i%3===2){elipse(g,'#54290f',15+i*28.4,27,12,9.3);elipse(g,'#f6ead8',15+i*28.4,27.6,4,2.6)}}}),
  revistas:()=>p('r',400,58,(g,w,h)=>{const z=serie(44);lleno(g,'#3a332b',0,0,w,h);for(let x=3;x<w-34;x+=36){const c=['#d23a2a','#1f6f9b','#f0c02e','#2c2c30','#e7e2d6','#4d8f5a'][floor(z()*6)];lleno(g,c,x,3,33,h-3);lleno(g,c==='#e7e2d6'||c==='#f0c02e'?'#c0272d':'#ffffff',x+3,6,27,7);elipse(g,'#d9a981',x+16,29,7,8);poli(g,['#26354f','#7a2f3c','#f4f0e6'][floor(z()*3)],[x+4,h],[x+9,38],[x+24,38],[x+30,h]);lleno(g,'rgba(255,255,255,.75)',x+3,46,12,2)}}),
  blister:()=>p('i',232,112,(g,w,h)=>{const z=serie(8);lleno(g,'#e6ebee',0,0,w,h);for(let j=0;j<4;j++)for(let i=0;i<10;i++){const x=4+i*23,y=3+j*28;lleno(g,['#ffffff','#1467a0','#22282e','#f2f2ee'][floor(z()*4)],x,y,19,25);elipse(g,'#c3ccd2',x+9.5,y+3,2.4,1.4);const c=['#e0432c','#2c9ad1','#111418','#59b36a'][floor(z()*4)];if(z()<.5){g.strokeStyle=c;g.lineWidth=2.4;g.beginPath();g.arc(x+9.5,y+14,5.4,0,2*PI);g.stroke()}else lleno(g,c,x+5.5,y+8,8,13)}}),
  nevera:()=>p('n',116,208,(g,w,h)=>{
   const z=serie(3);const f=g.createLinearGradient(0,0,0,h);f.addColorStop(0,'#5d7f8c');f.addColorStop(1,'#22343d');g.fillStyle=f;g.fillRect(0,0,w,h)
   for(let j=0;j<5;j++){
    const y=39+j*41
    for(let i=0;i<9;i++){const x=3+i*12.4,c=[['#c81f2b','#f7d6d0'],['#e98a1d','#fff0c8'],['#2f8fc9','#ffffff'],['#3d9a4c','#eaf6d8'],['#5b2b17','#f0d6a4']][(floor(i/2)+j)%5]
     lleno(g,c[0],x,y-25,9.5,25);lleno(g,c[0],x+3,y-33,3.5,9);lleno(g,'#f4f4f0',x+3,y-35,3.5,3);lleno(g,c[1],x,y-17,9.5,8);lleno(g,'rgba(255,255,255,.4)',x+1.2,y-24,1.6,23)}
    lleno(g,'#9fb0b5',0,y,w,2);lleno(g,'#ffffff',0,y+2,w,3);z()
   }
  }),
  maquina:()=>p('q',116,208,(g,w,h)=>{
   const z=serie(21);lleno(g,'#15181b',0,0,w,h);lleno(g,'#f6f2e6',5,6,82,160)
   for(let j=0;j<5;j++){for(let i=0;i<5;i++){const x=9+i*15.4,y=12+j*31,c=['#d8262c','#f2b91f','#2a8a4a','#e2701f','#2561a8','#6b3a1c'][floor(z()*6)];if(j<3)poli(g,c,[x+1,y],[x+12,y],[x+13,y+23],[x,y+23]);else{lleno(g,c,x+2,y+3,9,20);lleno(g,c,x+4.5,y-2,4,6)}lleno(g,'rgba(255,255,255,.75)',x+3,y+10,7,5)}lleno(g,'#4a5055',5,37+j*31,82,4);for(let i=0;i<5;i++)lleno(g,'#ffd34a',12+i*15.4,38+j*31,6,2)}
   lleno(g,'#0c0e10',10,176,72,22);letra(g,'EMPUJE',46,187,60,'bold 9px Arial','#7d868c','center')
   lleno(g,'#0a3a55',92,14,19,28);letra(g,'$',101,28,14,'bold 14px Arial','#8fe8ff','center');for(let i=0;i<12;i++)lleno(g,'#c9ced1',93+i%3*6.4,50+floor(i/3)*8,5,6);lleno(g,'#2f7fc1',93,90,17,22);lleno(g,'#0c0e10',95,122,13,3);lleno(g,'#0c0e10',95,132,13,9)
  }),
  tasas:()=>p('t',232,150,(g,w,h)=>{
   lleno(g,'#0b1016',0,0,w,h);lleno(g,'#f3c12c',0,0,w,20);['Moneda','Compra','Venta'].forEach((t,i)=>letra(g,t,[10,112,176][i],10.5,60,'bold 12px Arial','#14171b'))
   ;[['USD','3.780','4.050'],['EUR','4.150','4.520'],['GBP','4.700','5.260'],['MXN','172','226'],['BRL','610','770'],['CAD','2.620','2.960'],['CLP','3,3','4,6']].forEach(([a,b,c],i)=>{
    const y=31+i*17.6;if(i%2)lleno(g,'#141c26',0,y-8.5,w,17.6);const k=[['#b22234','#ffffff','#3c3b6e'],['#003399','#ffcc00','#003399'],['#012169','#ffffff','#c8102e'],['#006847','#ffffff','#ce1126'],['#009c3b','#ffdf00','#002776'],['#ff0000','#ffffff','#ff0000'],['#0039a6','#ffffff','#d52b1e']][i]
    k.forEach((e,j)=>lleno(g,e,10+j*7,y-5.5,7,11));letra(g,a,38,y,60,'bold 13px Arial','#ffffff');letra(g,b,112,y,56,'bold 14px "Courier New", monospace','#ff8a3c');letra(g,c,176,y,52,'bold 14px "Courier New", monospace','#6fe08a')
   })
  }),
  // Afiches verticales: [título, renglón, fondos, dibujo].
  afiche:k=>p('a'+k,104,150,(g,w,h)=>{
   const [t,s,a,b,d]=[['Protección solar','Antes de viajar','#f7b733','#e8622c','sol'],['Vitaminas','2 × 1 esta semana','#17a06b','#0b5a49','cruz'],['Mochila wayúu','Tejida en La Guajira','#c23a2c','#5a1d3a','sombrero'],['Novedades','Autores colombianos','#28406b','#111b33','libro'],['Datos sin límite','eSIM en 5 minutos','#1aa7c9','#15418a','sim'],['Envuelva su maleta','Desde $ 65.000','#f08a2a','#a63d16','maleta'],['Cambie sus dólares','Sin comisión','#1f6f8b','#0c2f45','moneda']][k]
   const f=g.createLinearGradient(0,0,0,h);f.addColorStop(0,a);f.addColorStop(1,b);g.fillStyle=f;g.fillRect(0,0,w,h);elipse(g,'rgba(255,255,255,.18)',w/2,58,44);dibujar(g,d,w/2,58,29);letra(g,t,w/2,116,w-10,'bold 15px Arial','#ffffff','center');letra(g,s,w/2,133,w-10,'11px Arial','#ffffff','center')
  }),
  // Separación en la fuente: blanca aprovechables, negra no aprovechables, verde orgánicos.
  residuo:k=>p('w'+k,64,64,(g,w,h)=>{
   const [t,s,a,b]=[['APROVECHABLES','Plástico, vidrio, papel','#f4f5f2','#20262b'],['NO APROVECHABLES','Servilletas, empaques','#1a1c1e','#ffffff'],['ORGÁNICOS','Restos de comida','#2f8a43','#ffffff']][k]
   lleno(g,a,0,0,w,h);g.save();g.translate(32,24);if(k===0){for(let i=0;i<3;i++){g.rotate(2*PI/3);linea(g,b,4,[-8,-11],[6,-11]);poli(g,b,[5,-17],[14,-11],[5,-5])}}else if(k===1){poli(g,b,[-10,-7],[10,-7],[7,14],[-7,14]);lleno(g,b,-12,-12,24,3)}else{elipse(g,b,0,0,14,8,-.8);linea(g,a,2,[-9,10],[8,-8])}g.restore();letra(g,t,32,48,58,'bold 9px Arial',b,'center');letra(g,s,32,57,58,'7px Arial',b,'center')
  }),
  carga:()=>p('c',64,104,(g,w,h)=>{lleno(g,'#0f2430',0,0,w,h);poli(g,'#7df0a8',[36,8],[16,40],[30,40],[25,64],[48,30],[34,30]);letra(g,'Carga gratis',32,76,56,'bold 11px Arial','#ffffff','center');letra(g,'Free charging',32,91,56,'9px Arial','#7df0a8','center')}),
  // Postal de turismo: cordillera, palma de cera y sol.
  colombia:()=>p('v',232,112,(g,w,h)=>{
   const f=g.createLinearGradient(0,0,0,h);f.addColorStop(0,'#f6a94a');f.addColorStop(.6,'#f7d98c');f.addColorStop(1,'#7fb069');g.fillStyle=f;g.fillRect(0,0,w,h);elipse(g,'#fff4c9',172,34,15)
   poli(g,'#5b7f8c',[0,74],[36,40],[62,60],[104,26],[146,62],[182,44],[232,72],[232,112],[0,112]);poli(g,'#3f7a4c',[0,86],[60,66],[128,86],[190,70],[232,84],[232,112],[0,112]);poli(g,'#2c5f3a',[0,100],[90,88],[232,102],[232,112],[0,112])
   for(const [x,y] of [[188,30],[206,40],[216,26]]){linea(g,'#e9e2cf',2.4,[x,y],[x,100]);for(let i=0;i<7;i++){const a=PI*(1.02+i*.16);linea(g,'#24502f',2.6,[x,y],[x+cos(a)*13,y+sin(a)*9+2])}}
   letra(g,'Colombia',14,28,150,'italic bold 30px Georgia, serif','#173f52');letra(g,'Bienvenido · Welcome',15,50,130,'bold 11px Arial','#5b2b17')
  }),
  señal:R.señal,
  telefono:()=>p('f',64,64,(g,w,h)=>{lleno(g,'#1d4f8f',0,0,w,h);linea(g,'#ffffff',9,[18,40],[18,24],[46,24],[46,40]);elipse(g,'#ffffff',18,42,8,6);elipse(g,'#ffffff',46,42,8,6);letra(g,'Teléfono',32,56,56,'bold 10px Arial','#ffffff','center')}),
  correo:()=>p('k',64,64,(g,w,h)=>{lleno(g,'#c4202b',0,0,w,h);lleno(g,'#ffffff',10,12,44,28);linea(g,'#c4202b',3,[10,12],[32,29],[54,12]);letra(g,'CORREO',32,53,56,'bold 12px Arial','#ffffff','center')}),
  pantalla:()=>p('s',64,40,(g,w,h)=>{lleno(g,'#e8eef2',0,0,w,h);lleno(g,'#1f5f8b',0,0,w,8);for(let i=0;i<8;i++)lleno(g,['#e0b23f','#5c9a5e','#c4553d','#3d7fa6'][i%4],3+i%4*10,11+floor(i/4)*13,8,11);lleno(g,'#ffffff',45,11,16,24);for(let i=0;i<4;i++)lleno(g,'#66727c',47,14+i*4,12,1.5)})
 }
 return G
}
