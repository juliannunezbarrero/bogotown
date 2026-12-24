// Atlas de letreros y pantallas del interior: un solo lienzo para todo el edificio.
export function crearRotulos(T,lado=2048,altura=4096){
 const c=typeof document==='undefined'?null:document.createElement('canvas')
 if(c){c.width=lado;c.height=altura}
 const g=c?.getContext?.('2d')??null
 // Rectángulos libres máximos: cada pieza va donde menos sobra. Las repisas
 // por altura desperdiciaban la quinta parte del lienzo.
 let libres=[[2,2,lado-2,altura-2]],fondo=2
 const sitios=new Map()
 function ubicar(w,h){
  let q=null,menor=Infinity
  for(const r of libres){
   const a=r[2]-r[0]-w,d=r[3]-r[1]-h;if(a<0||d<0)continue
   // Primero lo más arriba, para que el fondo diga cuánto falta por llenar.
   const nota=(r[1]+h)*8+Math.min(a,d);if(nota<menor){menor=nota;q=r}
  }
  if(!q)return null
  const [x,y]=q,X=x+w,Y=y+h,nuevos=[]
  for(const r of libres){
   if(r[0]>=X||r[2]<=x||r[1]>=Y||r[3]<=y){nuevos.push(r);continue}
   if(r[0]<x)nuevos.push([r[0],r[1],x,r[3]]);if(r[2]>X)nuevos.push([X,r[1],r[2],r[3]])
   if(r[1]<y)nuevos.push([r[0],r[1],r[2],y]);if(r[3]>Y)nuevos.push([r[0],Y,r[2],r[3]])
  }
  libres=nuevos.filter((r,i)=>r[2]-r[0]>10&&r[3]-r[1]>10&&!nuevos.some((k,j)=>j!==i&&k[0]<=r[0]&&k[1]<=r[1]&&k[2]>=r[2]&&k[3]>=r[3]&&(j<i||k.some((e,m)=>e!==r[m]))))
  fondo=Math.max(fondo,Y);return [x,y]
 }
 // Reserva w×h, dibuja y devuelve [u0,v0,u1,v1] (v hacia arriba).
 function poner(clave,w,h,dibujo){
  if(sitios.has(clave))return sitios.get(clave)
  const lugar=ubicar(w+3,h+3);if(!lugar)throw Error('Atlas de El Dorado lleno en '+clave)
  const [x,y]=lugar
  if(g){g.save();g.beginPath();g.rect(x,y,w,h);g.clip();g.translate(x,y);dibujo(g,w,h);g.restore()}
  const r=[x/lado,1-(y+h)/altura,(x+w)/lado,1-y/altura]
  sitios.set(clave,r);return r
 }
 const color=c=>'#'+c.toString(16).padStart(6,'0')
 const escribir=(g,t,x,y,ancho,tam,c='#fff',peso='bold',al='left')=>{
  g.font=`${peso} ${tam}px Arial, Helvetica, sans-serif`;g.fillStyle=c;g.textBaseline='middle'
  const w=g.measureText(t).width,k=Math.min(1,ancho/w)
  g.save();g.translate(x,y);g.scale(k,1);g.textAlign=al;g.fillText(t,0,0);g.restore()
 }
 const flecha=(g,x,y,r,a)=>{
  g.save();g.translate(x,y);g.rotate(a);g.strokeStyle='#fff';g.lineWidth=r*.28;g.lineCap='butt'
  g.beginPath();g.moveTo(0,r*.8);g.lineTo(0,-r*.7);g.moveTo(-r*.62,-r*.1);g.lineTo(0,-r*.75);g.lineTo(r*.62,-r*.1);g.stroke();g.restore()
 }
 const mezcla=(c,k)=>`rgb(${(c>>16&255)*k|0},${(c>>8&255)*k|0},${(c&255)*k|0})`
 const maleta=(g,x,y,h,f,tinta)=>{
  const w=h*.62;g.fillStyle=tinta??color(f);g.fillRect(x-w/2,y-h*.32,w,h*.74);g.fillRect(x-w*.32,y+h*.42,w*.16,h*.09);g.fillRect(x+w*.16,y+h*.42,w*.16,h*.09)
  g.strokeStyle=tinta??color(f);g.lineWidth=h*.06;g.strokeRect(x-w*.24,y-h*.52,w*.48,h*.22);g.fillStyle=tinta?color(f):'#fff';for(const k of [-.2,.2])g.fillRect(x+w*k-1,y-h*.22,2,h*.54)
 }
 // Marcas escritas: peso, inclinación, espaciado y un signo simple por aerolínea.
 const logo=(g,n,x,y,ancho,t,tinta='#fff')=>{
  const [peso,texto,aire]={avianca:['italic bold','avianca',0],LATAM:['bold','LATAM',.22],wingo:['bold','wingo',0],JetSMART:['italic bold','JetSMART',0],SATENA:['italic bold','SATENA',.05],IBERIA:['bold','IBERIA',.1],'AIR FRANCE':['bold','AIR FRANCE',.04],'El Dorado':['bold','EL DORADO',.1]}[n]??['bold',n,0]
  g.font=`${peso} ${t}px "Helvetica Neue", Arial, sans-serif`;g.textBaseline='middle';g.textAlign='left'
  const signo=['wingo','IBERIA','JetSMART','El Dorado'].includes(n)?0:t*.95;let l=0;const m=[...texto].map(c=>{const q=l;l+=g.measureText(c).width+t*aire;return q})
  const k=Math.min(1,ancho/(l+signo));g.save();g.translate(x,y);g.scale(k,k);g.fillStyle=g.strokeStyle=tinta;[...texto].forEach((c,i)=>g.fillText(c,m[i]-(l+signo)/2,0))
  const X=(l+signo)/2-signo*.42,r=t*.36;g.lineWidth=t*.09
  if(n==='avianca'){g.beginPath();g.moveTo(X-r,-r);g.quadraticCurveTo(X-r*.1,-r*.1,X+r*1.1,r);g.quadraticCurveTo(X-r*.5,r*.7,X-r,-r);g.fill()}
  else if(n==='LATAM'){g.beginPath();g.moveTo(X-r,r);g.lineTo(X+r,-r);g.lineTo(X+r,r*.3);g.fill();g.beginPath();g.moveTo(X-r*.2,r);g.lineTo(X+r,r*.55);g.lineTo(X+r,r);g.fill()}
  else if(n==='AIR FRANCE'){g.fillStyle='#e2222c';g.beginPath();g.moveTo(X-r*.8,r);g.lineTo(X+r*.2,-r);g.lineTo(X+r,-r);g.lineTo(X,r);g.fill()}
  else if(signo){g.beginPath();g.arc(X,0,r,0,7);g.stroke();g.beginPath();g.moveTo(X-r*.7,r*.4);g.quadraticCurveTo(X,-r*.6,X+r*.7,-r*.3);g.stroke()}
  g.restore()
 }
 const giros={arriba:0,derecha:Math.PI/2,izquierda:-Math.PI/2,abajo:Math.PI}
 return {
  poner,get uso(){return fondo/altura},textura(){
   if(!g)return null
   const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;t.generateMipmaps=true;return t
  },
  blanco:()=>poner('blanco',8,8,(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h)}),
  // Señal colgante negra con letra blanca y el inglés en dorado.
  señal:(es,en,dir,n)=>poner('s'+es+dir+(n??''),420,96,(g,w,h)=>{
   g.fillStyle='#1b1d1f';g.fillRect(0,0,w,h);let x=18
   if(dir){flecha(g,44,48,26,giros[dir]);x=84}
   if(n!==undefined){g.fillStyle='#f3c12c';g.fillRect(x,14,68,68);escribir(g,String(n),x+34,50,60,56,'#1b1d1f','bold','center');x+=84}
   escribir(g,es,x,34,w-x-12,38);escribir(g,en,x,72,w-x-12,26,'#f3c12c','normal')
  }),
  monitor:(texto,fondo,sub)=>poner('m'+texto+(sub??'')+fondo,192,108,(g,w,h)=>{
   g.fillStyle=color(fondo);g.fillRect(0,0,w,h);escribir(g,texto,w/2,sub?44:54,w-16,34,'#fff','bold','center')
   if(sub)escribir(g,sub,w/2,82,w-16,18,'#fff','normal','center')
  }),
  numero:n=>poner('n'+n,44,30,(g,w,h)=>{g.fillStyle='#15171a';g.fillRect(0,0,w,h);escribir(g,String(n),w/2,16,40,25,'#fff','bold','center')}),
  letrero:(texto,fondo,tinta='#ffffff',w=320,h=56)=>poner('l'+texto+fondo,w,h,g=>{
   g.fillStyle=color(fondo);g.fillRect(0,0,w,h);escribir(g,texto,w/2,h/2+2,w-24,h*.62,tinta,'bold','center')
  }),
  menu:(semilla,fondo)=>poner('u'+semilla+fondo,150,84,(g,w,h)=>{
   g.fillStyle='#17130f';g.fillRect(0,0,w,h);let s=semilla*97+13;const az=()=>(s=s*16807%2147483647)/2147483647
   for(let i=0;i<3;i++){g.fillStyle=['#c98b4b','#e0c07a','#8e4a2c','#d9d2bf'][Math.floor(az()*4)];g.beginPath();g.ellipse(24+i*50,24,16,12,0,0,7);g.fill()
    g.fillStyle='#e9e2d2';for(let j=0;j<4;j++)g.fillRect(8+i*50,44+j*9,18+az()*18,3);g.fillStyle=color(fondo);g.fillRect(8+i*50,40,34,2)}
  }),
  anuncio:(t1,t2,c1,c2)=>poner('a'+t1,300,168,(g,w,h)=>{
   const d=g.createLinearGradient(0,0,w,h);d.addColorStop(0,c1);d.addColorStop(1,c2);g.fillStyle=d;g.fillRect(0,0,w,h)
   g.fillStyle='rgba(255,255,255,.14)';g.beginPath();g.moveTo(0,h);g.lineTo(70,70);g.lineTo(120,118);g.lineTo(190,44);g.lineTo(300,h);g.fill()
   escribir(g,t1,18,104,w-36,36);escribir(g,t2,18,140,w-36,18,'#ffffff','normal')
  }),
  // --- Operación: counters, filas, quioscos, filtros y Llegadas (prefijo «op»)
  // Logotipo tipográfico de cada aerolínea, blanco sobre su color.
  opLogo:(n,f)=>poner('oL'+n,200,40,(g,w,h)=>{g.fillStyle=color(f);g.fillRect(0,0,w,h);logo(g,n,w/2,h/2+1,w-20,27)}),
  opMonitor:(n,f,es,en)=>poner('oM'+n+es,192,108,(g,w,h)=>{
   const d=g.createLinearGradient(0,0,w,h);d.addColorStop(0,color(f));d.addColorStop(1,mezcla(f,.62));g.fillStyle=d;g.fillRect(0,0,w,h)
   g.fillStyle='rgba(255,255,255,.08)';g.beginPath();g.moveTo(w*.55,0);g.lineTo(w,0);g.lineTo(w,h);g.lineTo(w*.2,h);g.fill()
   logo(g,n,w/2,34,w-34,28);g.fillStyle='rgba(255,255,255,.5)';g.fillRect(14,58,w-28,1.5)
   escribir(g,es,w/2,75,w-20,19,'#fff','bold','center');escribir(g,en,w/2,95,w-20,13,'#fff','normal','center')
  }),
  opCinta:(n,f)=>poner('oC'+n,512,16,(g,w,h)=>{
   g.fillStyle=color(f);g.fillRect(0,0,w,h);g.fillStyle='rgba(255,255,255,.35)';g.fillRect(0,0,w,1);g.fillRect(0,h-1,w,1)
   for(let i=0;i<4;i++){logo(g,n,64+i*128,8.5,84,12);g.fillStyle='#fff';g.fillRect(i*128-3,4,6,8);g.fillStyle=color(f);g.fillRect(i*128-1.5,5.5,3,5)}
  }),
  opPendon:(n,f,es,en,pie)=>poner('oP'+n+es,96,250,(g,w,h)=>{
   g.fillStyle=color(f);g.fillRect(0,0,w,h);g.fillStyle=mezcla(f,.7);g.beginPath();g.moveTo(0,150);g.lineTo(w,96);g.lineTo(w,h);g.lineTo(0,h);g.fill()
   logo(g,n,w/2,24,w-16,18);es.split('|').forEach((t,i)=>escribir(g,t,9,58+i*17,w-18,15));en.split('|').forEach((t,i)=>escribir(g,t,9,62+es.split('|').length*17+i*12,w-18,10,'#fff','normal'))
   g.fillStyle='#fff';g.fillRect(8,164,w-16,58);maleta(g,30,193,34,f);escribir(g,pie,68,184,40,16,color(f),'bold','center');escribir(g,'55×35×25',68,204,42,9,'#555','normal','center')
   escribir(g,'Pregunta en el counter',w/2,236,w-14,9,'#fff','normal','center')
  }),
  opDisco:(n,f)=>poner('oD'+n,96,96,(g,w,h)=>{
   g.fillStyle=color(f);g.fillRect(0,0,w,h);g.strokeStyle='#fff';g.lineWidth=2.5;g.beginPath();g.arc(48,48,42,0,7);g.stroke()
   escribir(g,'¡Comienza',48,33,68,16,'#fff','bold','center');escribir(g,'aquí!',48,51,68,18,'#fff','bold','center');escribir(g,'Start here',48,69,60,11,'#fff','normal','center')
  }),
  opFila:(es,en,f,signo)=>poner('oF'+es+f,160,76,(g,w,h)=>{
   g.fillStyle=color(f);g.fillRect(0,0,w,h);g.fillStyle='#fff';g.fillRect(5,5,46,66)
   if(signo==='estrella'){g.fillStyle=color(f);g.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?8:19;g.lineTo(28+r*Math.cos(a),39+r*Math.sin(a))}g.fill()}
   else{maleta(g,28,40,38,f);if(signo==='sin'){g.strokeStyle='#d2232a';g.lineWidth=5;g.beginPath();g.moveTo(9,64);g.lineTo(47,12);g.stroke()}}
   escribir(g,es,58,30,w-64,20);escribir(g,en,58,54,w-64,14,'#fff','normal')
  }),
  opMedidor:()=>poner('oE',128,96,(g,w,h)=>{
   g.fillStyle='#22303c';g.fillRect(0,0,w,h);escribir(g,'EQUIPAJE DE MANO',w/2,14,w-12,14,'#fff','bold','center');escribir(g,'Carry-on baggage',w/2,30,w-20,10,'#f3c12c','normal','center')
   maleta(g,34,64,40,0x22303c,'#fff');escribir(g,'10 kg',88,54,60,24,'#fff','bold','center');escribir(g,'55 × 35 × 25 cm',88,76,66,11,'#fff','normal','center')
  }),
  opQuiosco:()=>poner('oQ',96,80,(g,w,h)=>{
   g.fillStyle='#e9eef2';g.fillRect(0,0,w,h);g.fillStyle='#14324c';g.fillRect(0,0,w,17);escribir(g,'Check in',6,9,60,11);g.fillStyle='#f3c12c';g.fillRect(74,4,16,9)
   ;['#d4132c','#2a1f8f','#5e2a96','#0c3f7d','#174a9c','#1b4f9c'].forEach((c,i)=>{g.fillStyle=c;g.fillRect(6+i%3*29,23+(i/3|0)*18,26,14)})
   g.fillStyle='#2a8a4c';g.fillRect(6,61,84,13);escribir(g,'Toca para empezar',48,68,76,9,'#fff','bold','center')
  }),
  opDorado:()=>poner('oO',128,30,(g,w,h)=>{g.fillStyle='#14171a';g.fillRect(0,0,w,h);escribir(g,'EL DORADO',w/2,14,w-14,18,'#e2b04a','bold','center');g.fillStyle='#e2b04a';g.fillRect(14,25,w-28,1.5)}),
  opKilos:k=>poner('oK'+k,64,30,(g,w,h)=>{g.fillStyle='#0b1a10';g.fillRect(0,0,w,h);escribir(g,k+' kg',w/2,16,w-6,20,'#62f08a','bold','center')}),
  opAviso:(titulo,ingles,filas,f)=>poner('oA'+titulo,150,220,(g,w,h)=>{
   g.fillStyle='#f4f3ee';g.fillRect(0,0,w,h);g.fillStyle=color(f);g.fillRect(0,0,w,50);escribir(g,titulo,w/2,19,w-12,21,'#fff','bold','center');escribir(g,ingles,w/2,39,w-14,12,'#fff','normal','center')
   filas.forEach(([si,t,e],i)=>{
    const y=73+i*38;g.strokeStyle=si?'#2a8a4c':'#d2232a';g.lineWidth=5;g.beginPath();if(si){g.moveTo(12,y);g.lineTo(20,y+8);g.lineTo(34,y-9)}else{g.moveTo(13,y-9);g.lineTo(33,y+9);g.moveTo(33,y-9);g.lineTo(13,y+9)}g.stroke()
    escribir(g,t,44,y-6,w-50,14,'#23282c');escribir(g,e,44,y+9,w-50,10,'#6b7277','normal')
   })
  }),
  opBanda:(n,vuelos)=>poner('oB'+n,160,90,(g,w,h)=>{
   g.fillStyle='#0c1118';g.fillRect(0,0,w,h);g.fillStyle='#f3c12c';g.fillRect(0,0,34,h);escribir(g,String(n),17,h/2+2,30,34,'#14171b','bold','center')
   escribir(g,'Equipaje · Baggage',40,11,w-46,10,'#8fa0b2','normal')
   vuelos.forEach((q,i)=>{escribir(g,q[1],40,32+i*22,50,14,'#f3c12c');escribir(g,q[2],94,32+i*22,62,13,'#e8edf2','normal')})
  }),
  opPlaca:(t,f,tinta='#fff',w=128)=>poner('oT'+t+f,w,36,(g,W,h)=>{g.fillStyle=color(f);g.fillRect(0,0,W,h);escribir(g,t,W/2,h/2+1,W-12,20,tinta,'bold','center')}),
  opCajero:(t,f)=>poner('oJ'+t,100,76,(g,w,h)=>{
   g.fillStyle='#f2f5f7';g.fillRect(0,0,w,h);g.fillStyle=color(f);g.fillRect(0,0,w,18);escribir(g,t,w/2,10,w-10,12,'#fff','bold','center');escribir(g,'Inserta tu tarjeta',w/2,29,w-10,10,'#23282c','bold','center')
   for(let i=0;i<4;i++){g.fillStyle=color(f);g.fillRect(i%2?56:4,40+(i>>1)*17,40,13);escribir(g,['Retiro','Saldo','Avance','English'][i],i%2?76:24,47+(i>>1)*17,34,8,'#fff','normal','center')}
  }),
  opPicto:tipo=>poner('oI'+tipo,64,64,(g,w,h)=>{
   if(tipo==='flecha'){g.fillStyle='#0b2414';g.fillRect(0,0,w,h);g.strokeStyle='#49f07c';g.lineWidth=9;g.beginPath();g.moveTo(32,54);g.lineTo(32,14);g.moveTo(13,32);g.lineTo(32,12);g.lineTo(51,32);g.stroke();return}
   if(tipo==='alto'){g.fillStyle='#2a0b0b';g.fillRect(0,0,w,h);g.strokeStyle='#ff4a43';g.lineWidth=9;g.beginPath();g.moveTo(15,15);g.lineTo(49,49);g.moveTo(49,15);g.lineTo(15,49);g.stroke();return}
   if(tipo==='noentrar'){g.fillStyle='#f4f3ee';g.fillRect(0,0,w,h);g.fillStyle='#d2232a';g.beginPath();g.arc(32,32,27,0,7);g.fill();g.fillStyle='#fff';g.fillRect(14,26,36,12);return}
   g.fillStyle='#1b1d1f';g.fillRect(0,0,w,h);g.fillStyle='#fff'
   const persona=(x,falda)=>{g.beginPath();g.arc(x,14,5,0,7);g.fill();g.beginPath();if(falda){g.moveTo(x,20);g.lineTo(x+11,43);g.lineTo(x-11,43)}else g.rect(x-6,21,12,20);g.fill();g.fillRect(x-5,41,4,15);g.fillRect(x+1,41,4,15)}
   if(tipo==='hombre')persona(32,false);else if(tipo==='mujer')persona(32,true)
   else if(tipo==='lactancia'){persona(24,true);g.beginPath();g.arc(42,29,4.5,0,7);g.fill();g.fillRect(28,32,16,5)}else{persona(19,false);persona(45,true)}
  }),
  tablero:(titulo,ingles,vuelos)=>poner('t'+titulo,1000,520,(g,w,h)=>{
   g.fillStyle='#0c1118';g.fillRect(0,0,w,h);g.fillStyle='#f3c12c';g.fillRect(0,0,w,58)
   escribir(g,titulo+'  ·  '+ingles,20,31,w-40,36,'#14171b')
   const x=[20,140,290,600,740],cab=['Hora','Vuelo','Destino','Puerta','Estado'];cab.forEach((t,i)=>escribir(g,t,x[i],80,200,20,'#8fa0b2'))
   vuelos.forEach((q,i)=>{
    const yy=116+i*31;if(i%2){g.fillStyle='#141c26';g.fillRect(0,yy-15,w,31)}
    q.forEach((t,j)=>escribir(g,t,x[j],yy,[110,140,300,130,240][j],23,j===4?({'Embarcando':'#6fe08a','Última llamada':'#ff9d5c','Demorado':'#ff6b5e','Aterrizó':'#6fe08a'}[t]??'#e8edf2'):j===1?'#f3c12c':'#e8edf2',j===2?'bold':'normal'))
   })
  }),
  // --- Arquitectura: pictogramas, filas de señal, placas, salida y reloj
  // Dibujo del pictograma en un cuadro de -1 a 1.
  picto:n=>poner('p'+n,96,96,(g,w,h)=>{
   g.fillStyle={extintor:'#c4231f',manguera:'#c4231f',desfibrilador:'#12824a',salida:'#12824a'}[n]??'#1b1d1f';g.fillRect(0,0,w,h)
   g.strokeStyle='rgba(255,255,255,.85)';g.lineWidth=2;g.strokeRect(4,4,w-8,h-8);g.translate(48,48);g.scale(36,36);icono(g,n,'#fff',g.fillStyle)
  }),
  // Fila de señal colgante: círculo blanco con pictograma, español en blanco,
  // inglés en dorado, muelles en su color y flecha al borde hacia donde se va.
  fila:(es,en,dir,n,muelles='')=>poner('f'+es+dir+n+muelles,560,96,(g,w,h)=>{
   g.fillStyle='#1b1d1f';g.fillRect(0,0,w,h);g.fillStyle='#34383a';g.fillRect(0,h-2,w,2)
   const izq=dir==='izquierda',x0=izq?96:20;let fin=izq?w-16:w-92
   if(dir)flecha(g,izq?48:w-46,48,27,giros[dir])
   for(const m of [...muelles].reverse()){g.fillStyle=MUELLE[m];g.fillRect(fin-54,21,54,54);escribir(g,m,fin-27,50,50,44,'#fff','bold','center');fin-=62}
   let x=x0;if(n){g.fillStyle='#fff';g.beginPath();g.arc(x+34,48,34,0,7);g.fill();g.save();g.translate(x+34,48);g.scale(23,23);icono(g,n,'#1b1d1f','#fff');g.restore();x+=82}
   escribir(g,es,x,33,fin-x-8,37);escribir(g,en,x,70,fin-x-8,27,'#f0b429','italic')
  }),
  muelle:l=>poner('muelle'+l,120,120,(g,w,h)=>{g.fillStyle=MUELLE[l];g.fillRect(0,0,w,h);escribir(g,l,w/2,h/2+4,w,96,'#fff','bold','center')}),
  placa:(es,en)=>poner('placa'+es,150,48,(g,w,h)=>{g.fillStyle='#1b1d1f';g.fillRect(0,0,w,h);escribir(g,es,w/2,17,w-10,17,'#fff','bold','center');escribir(g,en,w/2,36,w-10,13,'#f0b429','italic','center')}),
  salida:dir=>poner('salida'+dir,200,74,(g,w,h)=>{
   g.fillStyle='#0f8a4b';g.fillRect(0,0,w,h);g.save();g.translate(dir==='izquierda'?164:36,37);g.scale(dir==='izquierda'?-27:27,27);icono(g,'salida','#fff','#0f8a4b');g.restore()
   if(dir)flecha(g,dir==='izquierda'?30:172,37,20,giros[dir]);const x=dir==='izquierda'?52:68;escribir(g,'SALIDA',x,28,86,26);escribir(g,'EXIT',x,54,86,18,'#e6ffe9','normal')
  }),
  reloj:()=>poner('reloj',128,128,(g,w)=>{
   g.fillStyle='#f6f5f0';g.fillRect(0,0,w,w);g.translate(64,64);g.fillStyle='#1b1d1f'
   for(let i=0;i<60;i++){g.save();g.rotate(i*Math.PI/30);g.fillRect(-(i%5?.7:2),-60,i%5?1.4:4,i%5?5:13);g.restore()}
   for(const [a,l,b] of [[4.05,34,6],[.21,52,4]]){g.save();g.rotate(a*(b===6?Math.PI/6:2*Math.PI/12));g.fillRect(-b/2,-l,b,l+8);g.restore()}
   g.fillStyle='#c4231f';g.beginPath();g.arc(0,0,5,0,7);g.fill()
  }),
  columna:t=>poner('col'+t,84,40,(g,w,h)=>{g.fillStyle='#1b1d1f';g.fillRect(0,0,w,h);escribir(g,t,w/2,h/2+2,w-8,30,'#f0b429','bold','center')})
 }
}
// Colores de los muelles en el plano del aeropuerto.
export const MUELLE={A:'#1f6fb5',B:'#1f6fb5',C:'#e8791e',D:'#2f9150'}
// Pictogramas trazados a mano: tinta es la figura; vano, lo que se recorta.
function icono(g,n,tinta,vano){
 g.fillStyle=g.strokeStyle=tinta;g.lineWidth=.14;g.lineCap='round';g.lineJoin='round'
 const c=(x,y,r)=>{g.beginPath();g.arc(x,y,r,0,7);g.fill()},r=(x,y,w,h)=>g.fillRect(x,y,w,h)
 const poli=(...p)=>{g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fill()},linea=(a,...p)=>{g.lineWidth=a;g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke()}
 const persona=(x,falda,k=1)=>{c(x,-.72*k,.17*k);if(falda)poli([x-.12*k,-.5*k],[x+.12*k,-.5*k],[x+.34*k,.32*k],[x-.34*k,.32*k]);else r(x-.2*k,-.5*k,.4*k,.78*k);for(const s of [-1,1]){r(x+s*.11*k-.07*k,.2*k,.14*k,.72*k);linea(.1*k,[x+s*.2*k,-.42*k],[x+s*(falda?.36:.3)*k,.14*k])}}
 const avion=a=>{g.save();g.rotate(a);poli([-.95,-.02],[-.8,-.42],[-.62,-.42],[-.46,-.12],[.62,-.12],[.95,.02],[.62,.15],[-.8,.15]);poli([-.16,0],[.26,0],[-.2,.72],[-.42,.72]);poli([-.1,-.1],[.2,-.1],[-.12,-.52],[-.28,-.52]);g.restore()}
 const dibujos={
  baño(){persona(-.48);persona(.48,true);r(-.03,-.85,.06,1.7)},hombre(){persona(0,false,1.1)},mujer(){persona(0,true,1.1)},
  ascensor(){g.lineWidth=.1;g.strokeRect(-.72,-.4,1.44,1.26);persona(-.32,false,.5);persona(.32,true,.5);poli([-.45,-.55],[-.15,-.55],[-.3,-.9]);poli([.15,-.9],[.45,-.9],[.3,-.55])},
  eléctrica(){linea(.2,[-.9,.62],[-.5,.62],[.42,-.2],[.9,-.2]);c(.05,-.78,.15);linea(.24,[.05,-.48],[.05,-.08])},
  salida(){c(.3,-.74,.17);linea(.24,[.16,-.42],[-.06,.08]);linea(.15,[.14,-.4],[.5,-.2],[.72,-.38]);linea(.15,[.1,-.42],[-.3,-.36],[-.42,-.04]);linea(.18,[-.06,.1],[.3,.36],[.24,.86]);linea(.18,[-.08,.1],[-.26,.5],[-.72,.56])},
  sale(){avion(-.42);r(-.9,.8,1.8,.1)},llega(){avion(.42);r(-.9,.8,1.8,.1)},
  maleta(){r(-.62,-.32,1.24,.98);g.lineWidth=.14;g.strokeRect(-.26,-.64,.52,.34);g.fillStyle=vano;r(-.38,-.32,.08,.98);r(.3,-.32,.08,.98)},
  info(){c(0,-.62,.2);r(-.16,-.28,.32,1.12);r(-.3,-.28,.3,.16);r(-.34,.7,.68,.16)},
  café(){poli([-.62,-.2],[.4,-.2],[.28,.6],[-.5,.6]);g.lineWidth=.13;g.beginPath();g.arc(.44,.12,.24,-1.4,1.5);g.stroke();r(-.72,.7,1.3,.12);for(const x of [-.34,-.06,.22])linea(.09,[x,-.36],[x+.1,-.54],[x,-.78])},
  taxi(){poli([-.92,.42],[-.92,0],[-.62,-.08],[-.4,-.46],[.4,-.46],[.62,-.08],[.92,0],[.92,.42]);r(-.2,-.7,.4,.18);g.fillStyle=vano;poli([-.44,-.08],[-.3,-.34],[-.05,-.34],[-.05,-.08]);poli([.05,-.08],[.05,-.34],[.3,-.34],[.44,-.08]);g.fillStyle=tinta;c(-.5,.46,.2);c(.5,.46,.2)},
  bus(){r(-.62,-.74,1.24,1.3);c(-.36,.62,.16);c(.36,.62,.16);g.fillStyle=vano;r(-.48,-.56,.96,.52);c(-.4,.3,.09);c(.4,.3,.09)},
  mostrador(){c(-.4,-.6,.18);linea(.26,[-.4,-.28],[-.4,.1]);r(-.05,-.05,.9,.14);r(.1,.05,.6,.75);r(.16,-.44,.42,.3)},
  silla(){c(-.1,-.76,.16);linea(.16,[-.1,-.52],[-.04,.06],[.42,.08],[.62,.62]);g.lineWidth=.13;g.beginPath();g.arc(-.06,.36,.44,-2.3,1.2,true);g.stroke()},
  bebé(){c(0,-.5,.28);poli([-.4,-.1],[.4,-.1],[.26,.5],[-.26,.5]);c(-.26,.68,.15);c(.26,.68,.15)},
  extintor(){r(-.3,-.32,.52,1.2);r(-.14,-.6,.2,.26);linea(.13,[-.36,-.68],[.36,-.68]);linea(.1,[.06,-.52],[.5,-.36],[.52,.2]);g.fillStyle=vano;r(-.3,-.06,.52,.1)},
  manguera(){g.lineWidth=.16;for(const q of [.62,.34]){g.beginPath();g.arc(-.12,.06,q,0,7);g.stroke()}linea(.16,[.5,.1],[.62,-.74]);c(-.12,.06,.1)},
  desfibrilador(){poli([0,.78],[-.82,-.08],[-.66,-.62],[-.24,-.64],[0,-.34],[.24,-.64],[.66,-.62],[.82,-.08]);g.fillStyle=vano;poli([.12,-.42],[-.28,.12],[-.02,.12],[-.14,.54],[.28,-.04],[.02,-.04])},
  nofumar(){r(-.7,.02,1.1,.2);r(.48,.02,.16,.2);linea(.08,[.55,-.12],[.66,-.36],[.5,-.52]);g.strokeStyle='#d8231c';g.lineWidth=.16;g.beginPath();g.arc(0,.05,.86,0,7);g.stroke();linea(.16,[-.6,-.56],[.6,.66])},
  cajero(){r(-.8,-.46,1.6,.92);g.fillStyle=vano;c(0,0,.28);r(-.66,-.32,.12,.12);r(.54,.2,.12,.12);g.fillStyle=tinta;c(0,0,.12)},
  parada(){c(0,0,.8);g.fillStyle=vano;r(-.42,-.14,.84,.28)}
 }
 dibujos[n]?.()
}
export const salidas=[
 ['16:05','AV 9314','Medellín','D 41','Última llamada'],['16:10','LA 4027','Cartagena','C 12','Embarcando'],['16:20','AV 0084','Ciudad de México','A 08','Embarcando'],['16:25','P5 7412','Santa Marta','D 52','A tiempo'],
 ['16:35','CM 0425','Panamá','A 03','A tiempo'],['16:40','AV 9261','Cali','D 44','A tiempo'],['16:50','LA 2370','Lima','B 05','Demorado'],['17:05','AV 0010','Madrid','A 11','A tiempo'],
 ['17:15','JA 5102','Pereira','C 08','A tiempo'],['17:30','AV 9774','San Andrés','D 47','A tiempo'],['17:45','IB 0124','Madrid','A 14','A tiempo'],['17:55','LA 4056','Bucaramanga','C 15','A tiempo'],['18:10','LH 0543','Fráncfort','A 12','A tiempo']
]
export const llegadas=[
 ['15:40','AV 9415','Barranquilla','3','Aterrizó'],['15:45','LA 4100','Medellín','5','Aterrizó'],['15:52','AV 0085','Ciudad de México','9','Aterrizó'],['16:00','CM 0424','Panamá','10','Aterrizó'],
 ['16:08','AV 9330','Cúcuta','2','A tiempo'],['16:15','P5 7021','Cartagena','6','A tiempo'],['16:22','AF 0422','París','11','A tiempo'],['16:30','LA 2371','Lima','9','Demorado'],
 ['16:41','AV 9502','Pasto','1','A tiempo'],['16:50','JA 5111','Cali','4','A tiempo'],['17:02','TK 0800','Estambul','12','A tiempo'],['17:10','AV 9702','Leticia','2','A tiempo'],['17:18','AV 0245','Miami','10','A tiempo']
]
