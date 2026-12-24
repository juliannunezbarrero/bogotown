// Tablero de la avioneta en un lienzo. El fondo (carátulas, números y marcos)
// se pinta una sola vez; en vuelo solo se dibujan agujas, tarjetas y pantallas.
// Las posiciones, en metros, coinciden con los biseles de source/avioneta/cabina.mjs.
const {PI,sin,cos,min,max,abs,round,floor}=Math,G=PI/180
export const PLANO={x:[-.49,.17],y:[1.352,1.5867]},ANCHO=1024,ALTO=364
const K=ANCHO/(PLANO.x[1]-PLANO.x[0]),X=x=>(x-PLANO.x[0])*K,Y=y=>(PLANO.y[1]-y)*K
export const RELOJES={vel:[-.362,1.516],hor:[-.27,1.516],alt:[-.178,1.516],cdi:[-.086,1.516],giro:[-.362,1.421],rumbo:[-.27,1.421],vario:[-.178,1.421],rpm:[-.086,1.421],
 comb:[-.448,1.548],aceite:[-.448,1.4835],elec:[-.448,1.419]}
export const RADIO={x:.0675,w:.170,audio:[1.5745,.016],mapa:[1.519,.078],com1:[1.452,.034],com2:[1.412,.034],xpdr:[1.373,.032]}
const R=.0405*K,r=.0262*K,BLANCO='#f1f3f0',GRIS='#9aa5a8',NEGRO='#08090b'
// Escala del velocímetro: 0 arriba, 40 nudos a 30° y 200 a 345°.
const aVel=v=>(v<40?v*.75:30+(min(v,200)-40)*315/160)*G
const aVario=v=>-PI/2+max(-1,min(1,v/2000))*165*G
const aRpm=v=>(-125+min(3500,v)*250/3500)*G
function herramientas(c){
 const t={
  texto(s,x,y,tam,color=BLANCO,al='center',peso=700,familia='Arial, sans-serif'){c.font=peso+' '+tam+'px '+familia;c.textAlign=al;c.textBaseline='middle';c.fillStyle=color;c.fillText(s,x,y)},
  digital(s,x,y,tam,color,al='center'){t.texto(s,x,y,tam,color,al,700,'Menlo, Consolas, monospace')},
  disco(x,y,q,color){c.fillStyle=color;c.beginPath();c.arc(x,y,q,0,2*PI);c.fill()},
  arco(x,y,q,a,b,color,g){c.strokeStyle=color;c.lineWidth=g;c.beginPath();c.arc(x,y,q,a-PI/2,b-PI/2);c.stroke()},
  linea(x,y,X2,Y2,color,g){c.strokeStyle=color;c.lineWidth=g;c.beginPath();c.moveTo(x,y);c.lineTo(X2,Y2);c.stroke()},
  poli(p,color){c.fillStyle=color;c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fill()},
  marca(x,y,a,q0,q1,g=2,color=BLANCO){t.linea(x+q0*sin(a),y-q0*cos(a),x+q1*sin(a),y-q1*cos(a),color,g)},
  // Aguja ahusada con contrapeso y sombra corta sobre la carátula.
  aguja(x,y,a,l,g=5,color='#f6f6f2',cola=.22){
   const s=sin(a),k=cos(a),p=(u,v,d)=>[x+u*s+v*k+d,y-u*k+v*s+d],f=d=>[p(-l*cola,-g*.45,d),p(l*.72,-g*.5,d),p(l,0,d),p(l*.72,g*.5,d),p(-l*cola,g*.45,d)]
   t.poli(f(2.5),'rgba(0,0,0,.45)');t.poli(f(0),color)
  },
  dentro(x,y,q,f){c.save();c.beginPath();c.arc(x,y,q,0,2*PI);c.clip();c.translate(x,y);f();c.restore()}
 }
 return t
}
const en=n=>[X(RELOJES[n][0]),Y(RELOJES[n][1])]
export function fondo(c){
 const t=herramientas(c)
 c.fillStyle='#2b2e31';c.fillRect(0,0,ANCHO,ALTO)
 for(const n in RELOJES){const [x,y]=en(n),q=['comb','aceite','elec'].includes(n)?r:R;t.disco(x,y,q+7,'#1a1c1e');t.disco(x,y,q,NEGRO)}
 let [x,y]=en('vel')
 t.arco(x,y,R-6,aVel(48),aVel(129),'#2fa34a',7);t.arco(x,y,R-6,aVel(129),aVel(163),'#e8b81c',7);t.arco(x,y,R-12,aVel(40),aVel(85),'#eef0ee',4);t.marca(x,y,aVel(163),R-16,R-2,5,'#d92a22')
 for(let v=40;v<=200;v+=10){t.marca(x,y,aVel(v),R-(v%20?13:18),R-3,v%20?1.6:2.6);if(v%20===0)t.texto(v,x+(R-29)*sin(aVel(v)),y-(R-29)*cos(aVel(v)),12)}
 t.texto('NUDOS',x,y+R*.27,8,GRIS)
 ;[x,y]=en('alt')
 for(let k=0;k<50;k++)t.marca(x,y,k*7.2*G,R-(k%5?7:13),R-2,k%5?1.2:2.6)
 for(let k=0;k<10;k++)t.texto(k,x+(R-22)*sin(k*36*G),y-(R-22)*cos(k*36*G),16)
 c.fillStyle='#000';c.fillRect(x+R*.24,y-7,R*.40,14);c.strokeStyle='#5b6266';c.lineWidth=1;c.strokeRect(x+R*.24,y-7,R*.40,14);t.digital('30.21',x+R*.44,y+.5,8.5,'#e8ebe6');t.texto('ALT',x-R*.36,y-4,9,GRIS);t.texto('PIES',x-R*.36,y+7,7,GRIS)
 // Viraje: avión de fondo, topes de dos minutos y el tubo de la bola.
 ;[x,y]=en('giro')
 for(const s of [-1,1]){t.marca(x,y,s*90*G,R-13,R-2,3.4);t.marca(x,y,s*110*G,R-13,R-2,3.4)}
 t.texto('I',x-R*.66,y+R*.52,11);t.texto('D',x+R*.66,y+R*.52,11);t.texto('2 MIN',x,y+R*.80,8.5,GRIS)
 t.arco(x,y-R*1.10,R*1.62,(180-20)*G,(180+20)*G,'#d9ddd2',12);for(const s of [-1,1])t.linea(x+s*7.5,y+R*.40,x+s*7.5,y+R*.62,'#1c1e1f',2)
 ;[x,y]=en('vario')
 for(let v=-2000;v<=2000;v+=100)t.marca(x,y,aVario(v),R-(v%500?8:14),R-2,v%500?1.3:2.6)
 for(const v of [5,10,15,20])for(const s of v===20?[1]:[-1,1])t.texto(v,x+(R-25)*sin(aVario(s*v*100)),y-(R-25)*cos(aVario(s*v*100)),11.5)
 t.texto('0',x-R+24,y,13);t.texto('SUBE',x-R*.10,y-R*.27,7.5,GRIS);t.texto('BAJA',x-R*.10,y+R*.29,7.5,GRIS);t.texto('× 100',x+R*.36,y-4,6.5,GRIS);t.texto('PIES/MIN',x+R*.36,y+4,6,GRIS)
 ;[x,y]=en('rpm')
 t.arco(x,y,R-6,aRpm(2100),aRpm(2700),'#2fa34a',7);t.marca(x,y,aRpm(2700),R-15,R-2,5,'#d92a22')
 for(let v=0;v<=3500;v+=100)t.marca(x,y,aRpm(v),R-(v%500?8:15),R-2,v%500?1.2:2.6)
 for(let v=0;v<=35;v+=5)t.texto(v,x+(R-25)*sin(aRpm(v*100)),y-(R-25)*cos(aRpm(v*100)),12)
 t.texto('RPM',x,y-R*.30,10,GRIS);t.texto('× 100',x,y+R*.84,7.5,GRIS)
 // Radial de navegación, sin estación sintonizada.
 ;[x,y]=en('cdi')
 for(let k=0;k<72;k++)t.marca(x,y,k*5*G,R-(k%2?5:9),R-1,k%6?1.1:2.2)
 for(let k=0;k<12;k++){const a=k*30*G;c.save();c.translate(x+(R-18)*sin(a),y-(R-18)*cos(a));c.rotate(a);t.texto(['N','3','6','E','12','15','S','21','24','W','30','33'][k],0,0,11);c.restore()}
 for(let k=-5;k<=5;k++)if(k){t.disco(x+k*6.4,y,1.5,BLANCO);t.disco(x,y+k*6.4,1.5,BLANCO)}
 t.poli([[x-5,y-R+1],[x+5,y-R+1],[x,y-R+10]],'#f2c230');t.linea(x,y-32,x,y+32,'#f4f5f1',2.6);t.linea(x-32,y,x+32,y,'#f4f5f1',2.6)
 c.fillStyle='#c62820';c.fillRect(x+11,y+11,24,12);t.texto('NAV',x+23,y+17.5,8.5)
 // Relojes dobles del motor: escalas enfrentadas.
 for(const [n,a,b,u,v] of [['comb','IZQ','DER','COMB.','GAL'],['aceite','°F','PSI','ACEITE',''],['elec','VAC','AMP','ELÉCT.','']]){
  ;[x,y]=en(n)
  for(const s of [-1,1]){t.arco(x,y,r-5,s>0?48*G:-132*G,s>0?132*G:-48*G,n==='comb'?'#8b9396':'#2fa34a',4);for(let k=0;k<=4;k++)t.marca(x,y,s*(48+k*21)*G,r-9,r-2,k%4?1.2:2.2);if(n==='comb')t.marca(x,y,s*132*G,r-10,r-2,3.4,'#d92a22')}
  t.texto(a,x-r*.33,y-r*.42,6.6,GRIS);t.texto(b,x+r*.33,y-r*.42,6.6,GRIS);t.texto(u,x,y+r*.66,7.6);if(v)t.texto(v,x,y-r*.84,6,GRIS)
 }
 // Radios: cada unidad con su placa y sus rótulos.
 const q=RADIO,izq=X(q.x-q.w/2),w=q.w*K
 for(const n of ['audio','mapa','com1','com2','xpdr']){const [cy,h]=q[n];c.fillStyle='#17191b';c.fillRect(izq,Y(cy+h/2)-3,w,h*K+6);c.strokeStyle='#3c4144';c.lineWidth=1.2;c.strokeRect(izq,Y(cy+h/2)-3,w,h*K+6)}
 for(const [n,s] of [['com1','1'],['com2','2']]){const cy=Y(q[n][0]);c.fillStyle='#050706';c.fillRect(X(q.x)-78,cy-19,156,30);t.texto('COM '+s,X(q.x)-40,cy+18,7.5,GRIS);t.texto('NAV '+s,X(q.x)+40,cy+18,7.5,GRIS)}
 {const cy=Y(q.xpdr[0]);c.fillStyle='#050706';c.fillRect(X(q.x)-108,cy-17,216,24);for(let k=0;k<8;k++){c.fillStyle='#34393c';c.fillRect(X(q.x)-104+k*26.6,cy+11,21,11);t.texto(k,X(q.x)-93.5+k*26.6,cy+17,8.5)}}
 {const d=['COM1','COM2','NAV1','NAV2','PARL','INT'];for(let k=0;k<6;k++)t.texto(d[k],X(q.x-.052+k*.0208),Y(q.audio[0])+10.5,5.6,GRIS)}
}
// `n`: nudos, pies, pies por minuto, grados, radianes y gas de 0 a 1.
export function pintar(c,d,rosa){
 const t=herramientas(c)
 let [x,y]=en('vel');t.aguja(x,y,aVel(max(0,d.vel)),R-15);t.disco(x,y,6,'#2a2d2f')
 // Horizonte: cielo, tierra, escala de cabeceo y banda de alabeo.
 ;[x,y]=en('hor')
 t.dentro(x,y,R,()=>{
  c.rotate(-d.alabeo)
  const p=max(-52,min(52,d.cabeceo/G*2.05))
  c.fillStyle='#2f7fc4';c.fillRect(-90,-160+p,180,160);c.fillStyle='#75491f';c.fillRect(-90,p,180,160);c.fillStyle='#f4f5f2';c.fillRect(-90,p-1.2,180,2.4)
  for(const g of [-20,-10,-5,5,10,20]){const w=abs(g)===5?9:17,h=p-g*2.05;if(abs(h)<R*.68){c.fillRect(-w,h-.8,w*2,1.6);if(w>9){t.texto(abs(g),-w-9,h,8.5);t.texto(abs(g),w+9,h,8.5)}c.fillStyle='#f4f5f2'}}
  t.arco(0,0,R-5,-62*G,62*G,'#1f5f98',11)
  for(const a of [-60,-30,-20,-10,0,10,20,30,60])t.marca(0,0,a*G,R-(a%30?8:12),R-1,a%30?1.8:2.8)
 })
 t.poli([[x,y-R+13],[x-6,y-R+24],[x+6,y-R+24]],'#f5a21d')
 for(const s of [-1,1]){t.linea(x+s*11,y,x+s*31,y,'#1b1005',6.5);t.linea(x+s*11,y,x+s*31,y,'#f5a21d',3.8);t.linea(x+s*11,y-1,x+s*11,y+7,'#f5a21d',3.8)}
 t.disco(x,y,3,'#f5a21d')
 // Altímetro de tres agujas.
 ;[x,y]=en('alt')
 {const a=d.alt/1e5*2*PI;t.linea(x,y,x+(R-14)*sin(a),y-(R-14)*cos(a),'#cfd5d3',1.4);t.poli([[x+(R-8)*sin(a),y-(R-8)*cos(a)],[x+(R-17)*sin(a-.09),y-(R-17)*cos(a-.09)],[x+(R-17)*sin(a+.09),y-(R-17)*cos(a+.09)]],BLANCO)}
 t.aguja(x,y,d.alt/1e4*2*PI,R*.52,9);t.aguja(x,y,d.alt%1000/1000*2*PI,R-14,5);t.disco(x,y,6,'#2a2d2f')
 // Coordinador de virajes: el avión se inclina con la razón de giro; la bola, con el pedal.
 ;[x,y]=en('giro')
 {const tasa=d.vel>25?Math.tan(d.alabeo)*9.81/(d.vel*.5144)/G:0,a=max(-38,min(38,tasa/3*20))*G
  c.save();c.translate(x,y);c.rotate(a);c.fillStyle='#f4f5f1';c.fillRect(-R+17,-2.4,2*R-34,4.8);t.disco(0,0,7,'#f4f5f1');c.fillRect(-1.8,-20,3.6,16);c.fillRect(-11,-14,22,3);c.restore()
  const b=-(d.mandos?.timon??0)*(d.vel>25?1:0)*9*G,q=R*1.62;t.disco(x+q*sin(b),y-R*1.10+q*cos(b),5.4,'#0b0c0d')}
 // Direccional: la rosa gira bajo un avión fijo.
 ;[x,y]=en('rumbo')
 c.save();c.translate(x,y);c.rotate(-d.rumbo*G);c.drawImage(rosa,-R,-R,2*R,2*R);c.restore()
 t.poli([[x-6,y-R],[x+6,y-R],[x,y-R+12]],'#f5a21d');t.linea(x,y-24,x,y+22,'#f5a21d',3);t.linea(x-18,y-2,x+18,y-2,'#f5a21d',3);t.linea(x-8,y+18,x+8,y+18,'#f5a21d',3)
 ;[x,y]=en('vario');t.aguja(x,y,aVario(d.vario),R-15);t.disco(x,y,6,'#2a2d2f')
 // Las mismas vueltas que hacen girar la hélice (avioneta.js).
 const rpm=700+1850*d.gas+3.4*d.vel*.5144*(1-d.gas)
 ;[x,y]=en('rpm');t.aguja(x,y,aRpm(rpm),R-15);t.disco(x,y,6,'#2a2d2f')
 for(const [n,a,b] of [['comb',.24,.30],['aceite',.55-.10*d.gas,.62-.22*d.gas],['elec',.48,.50]]){[x,y]=en(n);t.aguja(x,y,-(48+a*84)*G,r-8,3.4,'#f6f6f2',0);t.aguja(x,y,(48+b*84)*G,r-8,3.4,'#f6f6f2',0);t.disco(x,y,5,'#2a2d2f')}
 // Mapa con el rumbo arriba, radios y transpondedor.
 const q=RADIO,cx=X(q.x),v=round(d.vel),g=n=>String(n).padStart(3,'0'),mx=X(q.x-q.w/2)+9,mw=q.w*K-18,my=Y(q.mapa[0]+q.mapa[1]/2)+3,mh=q.mapa[1]*K-6
 c.save();c.beginPath();c.rect(mx,my,mw,mh);c.clip();c.fillStyle='#0a1a22';c.fillRect(mx,my,mw,mh)
 const ox=mx+mw*.60,oy=my+mh*.70
 c.save();c.translate(ox,oy);c.rotate(-d.rumbo*G)
 for(const e of [34,68])t.arco(0,0,e,0,2*PI,'#27505e',1.4)
 for(let k=0;k<12;k++)t.marca(0,0,k*30*G,62,68,k%3?1.2:2.4,'#5f8f9c')
 t.texto('N',0,-78,11,'#ffffff');c.restore()
 t.linea(ox,oy-8,ox,my+4,'#d44fd0',2.4);t.poli([[ox,oy-9],[ox-7,oy+8],[ox,oy+4],[ox+7,oy+8]],'#ffffff')
 c.fillStyle='rgba(4,10,13,.82)';c.fillRect(mx,my,58,mh)
 for(const [k,[a,b]] of [['VEL',g(v)+' kt'],['RUMBO',g(round(d.rumbo)%360)+'°'],['ALT',round(d.alt/10)*10+' ft'],['SUELO',round((d.suelo??0)*3.28084/10)*10+' ft']].entries()){t.texto(a,mx+5,my+11+k*28,7.5,'#86a5ae','left');t.digital(b,mx+5,my+22+k*28,10.5,'#8ff0b4','left')}
 c.restore()
 for(const [n,a,b,e,f] of [['com1','118.10','121.90','113.90','115.70'],['com2','122.90','118.10','110.30','109.50']]){
  const cy=Y(q[n][0]);t.digital(a,cx-40,cy-10.5,12.5,'#ffb03a');t.digital(b,cx-40,cy+3.5,11,'#c07a20');t.digital(e,cx+40,cy-10.5,12.5,'#ffb03a');t.digital(f,cx+40,cy+3.5,11,'#c07a20')
 }
 {const cy=Y(q.xpdr[0]);t.digital('1200',cx-72,cy-5,16,'#6cf0a0');t.digital('ALT',cx-14,cy-5,11,'#6cf0a0');t.digital('FL'+g(max(0,round(d.alt/100))),cx+48,cy-5,14,'#6cf0a0')}
 if(d.perdida){const cy=Y(q.audio[0]);c.fillStyle='#e02a20';c.fillRect(cx+66,cy-7,40,14);t.texto('PÉRDIDA',cx+86,cy+.5,7.6,'#ffffff')}
}
// Rosa del direccional en su propio lienzo: girar una imagen cuesta menos que 12 letras.
export function rosaDeRumbo(c,lado){
 const t=herramientas(c),q=lado/2,e=q/R
 t.disco(q,q,q,NEGRO)
 for(let k=0;k<72;k++)t.marca(q,q,k*5*G,q-(k%2?7:12)*e,q-e,(k%2?1.3:2.2)*e)
 ;['N','3','6','E','12','15','S','21','24','W','30','33'].forEach((s,k)=>{const a=k*30*G;c.save();c.translate(q+(q-22*e)*sin(a),q-(q-22*e)*cos(a));c.rotate(a);t.texto(s,0,0,(k%3?12.5:15)*e,k%3?BLANCO:'#f5c542');c.restore()})
}
export function tableroVivo(){
 const hoja=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c}
 const lienzo=hoja(ANCHO,ALTO),base=hoja(ANCHO,ALTO),rosa=hoja(160,160),c=lienzo.getContext('2d')
 fondo(base.getContext('2d'));rosaDeRumbo(rosa.getContext('2d'),160)
 return {lienzo,pintar(d){c.drawImage(base,0,0);pintar(c,d,rosa)}}
}
