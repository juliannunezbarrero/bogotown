// Universidades de La Candelaria y los cerros. Externado de Colombia: edificios A a I, plazoletas,
// escaleras de la Calle 12, portería y accesos de la Circunvalar. Sustituyen el predio por id y celda. Pisos, peldaños y
// antepechos: source/universidades/externado.mjs. El detalle fino va sólo donde se camina.
import {taller,marco,fachada,P,dentro} from './centroHitos.js'
import {altura as relieve} from './relieve.js'
import {arbustoOnce} from './arborizacion.js'
import {pisos,tramos,antepechos} from './universidadesCandelariaDatos.js'
const predios={
 '7_34':[[2220623387,'Claustro del Rosario'],[2220623388,'Capilla de La Bordadita'],[2220623389,'Aula Máxima del Rosario']],
 '8_34':[[2220848668,'La Gran Colombia, sede de la Carrera 6'],[2220848670,'Casa de balcones de la Carrera 6'],[2220848671,'Casa de ladrillo de la Carrera 6 con Calle 12C']],
 '9_36':[[2221061735,'La Salle, sede Centro'],[2221061736,'La Salle, casa de la Carrera 2'],[2221061737,'La Salle, cuerpo de la Calle 10']],
 '11_31':[[1582915950,'Universidad de América'],[147583162,'Universidad de América, ala de la Circunvalar']],
 '11_34':[[1777889766,'Universidad Distrital, sede Vivero']],
 '10_34':[[1206915163,'Externado, edificios H e I']],
 '10_35':[[1778507772,'Externado, edificios A y B'],[1443185531,'Externado, edificio E'],[211509797,'Externado, edificio F'],[1010847897,'Externado, edificio F, norte'],
  [2113481379,'Externado, auditorio'],[1725094913,'Externado, edificio G'],[695383515,'Externado, edificio G, norte'],[1323566001,'Externado, escalera del G'],[1474177152,'Externado, caseta del G'],
  [1423203290,'Externado, edificio C'],[1429183064,'Externado, edificio D'],[413919824,'Externado, edificio D, oriente']]
}
export const reemplazosUniversidades=Object.fromEntries(Object.entries(predios).map(([c,l])=>[c,l.map(p=>p[0])]))
export const celdasUniversidades=Object.keys(predios)
export function sustituye(id,sector){return reemplazosUniversidades[sector]?.includes(id)??false}
const {abs,cos,sin,PI,min,max,ceil,floor,round,hypot,sign}=Math
const azar=k=>{const s=sin(k*127.1+11.7)*43758.5453;return s-floor(s)}

const L='ladrilloFoto',ladrillo='#b56d51',ladrilloOscuro='#a7644a',teja='#b35f45',rojo='#b23f33',vidrio='#3c484d',marcoV='#3a3029',coronacion='#8a8f8d'
const C='concretoFoto',concreto='#aaa59b',piedra='#ddd3c6',piedraOscura='#c9beb0',hierro='#34393a'
const hoja=['#47663a','#3c5a34','#557443'],flor=['#c86a92','#d98bac','#b54f6b'],lila='#7a5a9c',vino='#7a2f45'
const signo=p=>sign(p.reduce((t,[x,z],i)=>t+x*p[(i+1)%p.length][1]-z*p[(i+1)%p.length][0],0))||1
// Cada lado de una planta como fachada que mira hacia afuera, con su largo.
const lados=p=>{const s=signo(p);return p.map((a,i)=>{const b=p[(i+1)%p.length],l=hypot(b[0]-a[0],b[1]-a[1]),d=[(b[0]-a[0])/l,(b[1]-a[1])/l];return {...fachada(a,d,[s*d[1],-s*d[0]]),l}})}

// ---------------------------------------------------------------- Piezas
function piezas(k){
 const n=k.n
 // Volumen de planta cualquiera, desde el suelo o desde y0.
 function cuerpo(p,y1,m,c,mt=m,ct=c,y0=k.cota(p)-.7){
  for(const f of lados(p))k.panel(f,0,f.l,y0,y1,0,m,c)
  if(mt)k.losa(p,y1,mt,ct)
 }
 const remate=(p,y,c=coronacion,h=.45,s=.12)=>{if(n)for(const f of lados(p))if(n===2)k.bloque(f,-s,f.l+s,y-h,y+.12,-.3,s,'solid',c);else k.panel(f,0,f.l,y-h,y+.1,.05,'solid',c)}
 // Ventana corrida: una pieza; de cerca y donde se camina, con parteluces y alféizar.
 function cinta(f,a,b,y,h,fino=false,paso=1.9,c=vidrio){
  if(!n&&(b-a<6||fino))return
  k.panel(f,a,b,y,y+h,.035,'glass',c)
  if(!fino||n<2)return
  k.panel(f,a-.06,b+.06,y-.14,y,.06,'solid','#8d8a82')
  const q=max(1,round((b-a)/paso));for(let i=0;i<=q;i++){const t=a+(b-a)*i/q;k.panel(f,t-.035,t+.035,y,y+h,.05,'solid',marcoV)}
  if(h>2)k.panel(f,a,b,y+h*.62,y+h*.62+.07,.05,'solid',marcoV)
 }
 // Follaje de la ciudad a una cota absoluta. Las flores son toques sueltos de dos triángulos.
 const arbusto=(x,z,y,h)=>arbustoOnce(k.b,x,z,h,y-k.altura(x,z))
 function flores(x,z,y,r,alto,cuantas,c,semilla){for(let i=0;i<cuantas;i++){
  const q=j=>azar(semilla*7.3+i*3.1+j),a=q(1)*6.283,d=r*Math.sqrt(q(2)),g=.06+.05*q(3),X=x+cos(a)*d,Z=z+sin(a)*d,Y=y+alto*q(4),w=q(5)*6.283,u=cos(w)*g,v=sin(w)*g
  k.poli('solid',c[i%c.length],[[X-u,Y,Z-v],[X+v*.8,Y-g*.5,Z-u*.8],[X+u,Y+g*.4,Z+v],[X-v*.8,Y+g*.9,Z+u*.8]],[X,Y-9,Z])}}
 // Mata que se derrama sobre un antepecho: una hilera arriba y ramas de largo desigual por delante.
 function cuelga(f,a,b,y,s,semilla=1,largo=1,c2=flor){
  if(!n)return
  if(n<2){k.panel(f,a,b,y-.3*largo,y+.22,s,'solid','#4a6136');return}
  const q=max(1,round((b-a)/.82))
  for(let i=0;i<q;i++){
   const e=j=>azar(semilla*17+i*5+j),t=a+(b-a)*(i+.2+.6*e(0))/q,g=.62+.4*e(1),[x,z]=k.en(f,t,s-.12);arbusto(x,z,y-g*.42,g)
   const cae=(.32+.85*e(2)**1.6)*largo,h=.5+.3*e(3),[u,v]=k.en(f,t+(e(4)-.5)*.5,s+.1);arbusto(u,v,y-cae-h*.3,h)
   if(cae>.62){const [m,w]=k.en(f,t+(e(5)-.5)*.4,s+.06);arbusto(m,w,y-cae*.48-h*.4,h*1.05)}
   if(e(6)>.22){const [m,w]=k.en(f,t,s+.3);flores(m,w,y-cae*.8,.3,cae*.8+.22,3+floor(e(7)*4),c2,semilla*3+i)}
  }
 }
 // Macizo de una matera o de un cuadro: arbustos bajos y flor encima.
 function macizo(x,z,y,r,c,{alto=.5,densa=1,semilla=x+z}={}){
  if(n<2)return
  const q=max(2,round(r*r*4.2*densa));for(let i=0;i<q;i++){const a=i*2.39996+semilla,d=r*.82*Math.sqrt((i+.5)/q);arbusto(x+cos(a)*d,z+sin(a)*d,y-.1,alto*(.85+.4*azar(semilla+i)))}
  if(c)flores(x,z,y+alto*.55,r*.95,alto*.45,round(r*r*26),c,semilla)
 }
 // Juncos de un espejo de agua: hojas delgadas que se abren.
 const juncos=(x,z,y,h,semilla)=>{for(let i=0;i<11;i++){const a=i*2.39996+semilla,g=azar(semilla+i),d=.1+.22*g,q=h*(.7+.45*azar(semilla*2+i)),u=cos(a),v=sin(a),X=x+u*d*.6,Z=z+v*d*.6;k.poli('solid',['#6d8447','#587339','#8a9a58'][i%3],[[X-v*.028,y,Z+u*.028],[X+v*.028,y,Z-u*.028],[X+u*d*1.5,y+q,Z+v*d*1.5]],[X-u,y+.1,Z-v])}}
 // Antepecho saliente de ladrillo con mata: el sello de los edificios E, F y G.
 function jardinera(f,a,b,y,s=.7,semilla=1,h=.9){
  if(!n)return
  k.bloque(f,a,b,y-h,y,0,s,L,ladrillo,'solid',hoja[1]);cuelga(f,a,b,y+.05,s+.03,semilla)
 }
 // Seto: arbustos tupidos en hileras, sin bloque.
 const seto=(a,b,w,h)=>{const l=hypot(b[0]-a[0],b[1]-a[1]),d=[(b[0]-a[0])/l,(b[1]-a[1])/l],q=round(l/(h*.62)),m=max(1,round(w/.6));for(let i=0;i<q;i++)for(let j=0;j<m;j++){const u=(i+.5+(j%2)*.4)*l/q,v=(j+.5)*w/m-w/2,x=a[0]+d[0]*u-d[1]*v,z=a[1]+d[1]*u+d[0]*v;arbusto(x,z,k.altura(x,z)-.04,h*(.92+.25*azar(i*3+j+l)))}}
 // Farol del campus: poste verde con pantalla cónica.
 function farol(x,z,y=k.altura(x,z)){const v=(a,b,r,c)=>k.barra([x,a,z],[x,b,z],r,c);v(y-.2,y+3.7,.055,'#2f5348');k.tubo(x,z,[[y+3.7,.1],[y+4.15,.36],[y+4.25,.3]],6,'solid','#d9dad2')}
 return Object.assign(k,{cuerpo,remate,cinta,cuelga,jardinera,seto,farol,arbusto,flores,macizo,juncos})
}

// ---------------------------------------------------------------- Letrero
// Letras de «Universidad Externado de Colombia» trazadas sobre la foto del muro de la portería: humanista
// muy gruesa, de trazo vertical ancho y cierres finos. Cada letra: ancho y polígonos en unidades de altura de x.
const arco=(cx,cy,R,r,a0,a1,q)=>{const o=[];for(let i=0;i<q;i++){const a=(a0+(a1-a0)*i/q)*PI/180,b=(a0+(a1-a0)*(i+1)/q)*PI/180;o.push([[cx+cos(a)*R[0],cy+sin(a)*R[1]],[cx+cos(b)*R[0],cy+sin(b)*R[1]],[cx+cos(b)*r[0],cy+sin(b)*r[1]],[cx+cos(a)*r[0],cy+sin(a)*r[1]]])}return o}
const re=(x0,y0,x1,y1)=>[[x0,y0],[x1,y0],[x1,y1],[x0,y1]]
const letras={
 E:[.86,[re(.04,0,.36,1.42),[[.36,0],[.84,0],[.86,.27],[.36,.25]],re(.36,.58,.76,.83),[[.36,1.17],[.84,1.15],[.82,1.42],[.36,1.42]]]],
 U:[1.08,[re(.05,.46,.33,1.42),re(.75,.46,1.03,1.42),...arco(.54,.46,[.49,.48],[.21,.22],180,360,8)]],
 C:[.98,arco(.6,.71,[.55,.73],[.26,.47],48,312,10)],
 x:[.98,[[[0,1],[.34,1],[.98,0],[.62,0]],[[.64,1],[.95,1],[.58,.47],[.42,.56]],[[0,0],[.32,0],[.56,.42],[.4,.52]]]],
 t:[.7,[re(.16,.28,.46,1),[[.16,1],[.46,1],[.46,1.34],[.16,1.24]],re(0,.78,.68,1),...arco(.46,.28,[.3,.3],[0.001,.06],180,270,3),[[.46,-.02],[.68,.02],[.68,.23],[.46,.22]]]],
 e:[.98,[...arco(.5,.5,[.47,.52],[.18,.3],0,310,11),re(.3,.42,.965,.6)]],
 r:[.68,[re(.06,0,.36,1),[[.36,.52],[.36,.82],[.52,.98],[.68,1.02],[.68,.74],[.5,.7]]]],
 n:[1.02,[re(.06,0,.36,1),re(.68,0,.98,.62),...arco(.62,.6,[.36,.42],[.06,.16],0,130,5)]],
 a:[.92,[re(.56,0,.86,.62),...arco(.46,.6,[.4,.42],[.1,.18],0,150,6),...arco(.4,.3,[.37,.32],[.1,.12],75,325,7),[[.44,.4],[.58,.44],[.58,.62],[.44,.6]]]],
 d:[1.06,[re(.7,0,1,1.44),...arco(.48,.5,[.45,.52],[.15,.28],40,320,9)]],
 o:[1.04,arco(.52,.5,[.49,.52],[.19,.28],0,360,12)],
 i:[.4,[re(.06,0,.34,1),re(.05,1.14,.35,1.42)]],
 l:[.4,[re(.06,0,.34,1.44)]],
 v:[.94,[[[0,1],[.32,1],[.56,.2],[.38,0]],[[.38,0],[.56,0],[.94,1],[.66,1]]]],
 s:[.8,[...arco(.42,.71,[.36,.31],[.1,.09],35,265,6),...arco(.38,.29,[.36,.31],[.08,.09],-145,85,6)]],
 m:[1.58,[re(.06,0,.35,1),re(.66,0,.94,.62),re(1.24,0,1.52,.62),...arco(.6,.6,[.34,.42],[.06,.16],0,130,4),...arco(1.19,.6,[.33,.42],[.05,.16],0,130,4)]],
 b:[1.06,[re(.06,0,.36,1.44),...arco(.58,.5,[.45,.52],[.15,.28],-140,140,9)]]
}
const anchoTexto=(t,h)=>[...t].reduce((s,c)=>s+(c===' '?.42:letras[c][0]+.055),0)*h
function letrero(k,f,texto,t,y,h,s,c){
 // sentido 1: la fachada avanza hacia la derecha de quien la mira.
 const sentido=f.d[0]*f.n[1]-f.d[1]*f.n[0]>0?1:-1;let x=t-sentido*anchoTexto(texto,h)/2
 for(const q of texto){
  if(q===' '){x+=sentido*.42*h;continue}
  const [w,polis]=letras[q];for(const p of polis)k.plano(f,p.map(([a,b])=>[x+sentido*a*h,y+b*h]),s,'solid',c)
  x+=sentido*(w+.055)*h
 }
}
// El logo completo: «Universidad» arriba al centro y «de Colombia» abajo a la derecha.
function logo(k,f,t,y,h,s,c){
 const w=anchoTexto('Externado',h),g=f.d[0]*f.n[1]-f.d[1]*f.n[0]>0?1:-1
 letrero(k,f,'Externado',t,y,h,s,c)
 letrero(k,f,'Universidad',t+g*w*.03,y+1.42*h-.02*h,h*.4,s,c);letrero(k,f,'de Colombia',t+g*(w/2-anchoTexto('de Colombia',h*.4)/2),y-.62*h,h*.4,s,c)
}

// ---------------------------------------------------------------- Edificio E, biblioteca
const plantaE=[[2539.1,8852.8],[2556.5,8844.6],[2568.6,8872.4],[2553.2,8902.4],[2536.5,8895.7],[2548,8873.3]]
const zocaloE=[[2530.4,8848.3],[2541.2,8844.2],[2544.1,8850.4],[2539.1,8852.8],[2542.4,8860.3],[2536.8,8862.9]]
const terrazaE=pisos.find(p=>p[0]==='terrazaE')[2]
function* edificioE(k){
 const n=k.n,PL=105.2,Y=116.7,f=lados(plantaE),[norte,plaza,sur,cabeza,poniente,noroeste]=f
 k.cuerpo(plantaE,Y,L,ladrillo,'pavers','#b06a50');k.remate(plantaE,Y)
 const mecanica=[[2546.5,8857],[2553.5,8853.8],[2561,8871],[2551,8889.5],[2546.2,8886.8],[2554,8872]]
 if(n)k.cuerpo(mecanica,Y+2.5,'cement','#c4c7ca','cement','#d5d7d8',Y)
 if(n)k.cuerpo(zocaloE,96.3,L,ladrillo,'solid',hoja[0])
 yield
 // Plazoleta: tres filas de ventanas y, en el quiebre, la entrada de vidrio de doble altura.
 for(const [y,h] of [[PL+1,1.5],[PL+4.7,1.5],[PL+8.3,1.6]]){
  k.cinta(plaza,3,8,y,h,true);k.cinta(plaza,9.6,18.6,y,h,y>PL+2);k.cinta(plaza,20.6,21.9,y,h)
  k.cinta(sur,8.6,9.9,y,h);k.cinta(sur,13,17.8,y,h,true);k.cinta(sur,18.6,23,y,h,true);k.cinta(sur,24,31,y,h,y<PL+6)
 }
 // Calle 12 y costado de la Carrera 1 Este: ventanas pequeñas, terrazas con mata y tres vanos hondos.
 for(let i=0;i<4;i++)k.cinta(norte,2.2,4.2,98.9+i*3.6,1.7,i<2);for(let i=0;i<3;i++)k.cinta(norte,7,17,PL+1+i*3.65,1.5,i<1)
 for(const [w,a] of [[noroeste,1.4],[poniente,1.6]])for(let i=0;i<5;i++)k.cinta(w,a,w.l-1.2,96.6+i*4.05-(i>1?.5:0),i===0||i===1?2.4:1.5,w===noroeste&&i<2,3.2)
 for(let i=0;i<4;i++)k.cinta(cabeza,1.8,cabeza.l-1.8,98.7+i*3.7,1.5,i<2)
 yield
 if(!n)return
 const u0=plaza.l-5.6
 for(const [w,a,b] of [[plaza,u0,plaza.l],[sur,0,5.6]]){
  k.panel(w,a,b,PL,PL+5.7,.05,'glass','#2d3335')
  k.bloque(w,a-.7*(w===plaza?1:0),b+(w===sur?.7:0),PL+5.7,PL+7.7,0,1.15,L,ladrillo,'solid',hoja[0],'solid')
  k.losa([[a,0],[b,0],[b,1.15],[a,1.15]].map(([t,s])=>k.en(w,t,s)),PL+5.69,'solid','#d8d5cb',false)
  k.cuelga(w,a,b,PL+7.75,1.18,w===plaza?3:9,.7);k.panel(w,a,b,PL+7.7,PL+9.6,.06,'glass','#25292a')
  if(n<2)continue
  for(let i=0;i<=3;i++){const t=a+(b-a)*i/3;k.panel(w,t-.06,t+.06,PL,PL+5.7,.09,'solid',marcoV)}
  k.panel(w,a,b,PL+2.5,PL+2.62,.09,'solid',marcoV)
 }
 for(const [w,h0] of [[noroeste,100.4],[poniente,100.4],[noroeste,104.4],[poniente,104.4],[noroeste,107.9],[poniente,107.9],[noroeste,111.6],[poniente,111.6]]){k.jardinera(w,.2,w.l-.2,h0,h0<105?1.3:.75,h0+w.l,1);if(n===2)yield}
 k.jardinera(norte,.4,5.4,104.2,1,4);k.jardinera(cabeza,.4,cabeza.l-.4,104,.9,6);k.jardinera(cabeza,.4,cabeza.l-.4,107.7,.6,7)
 yield
 if(n<2)return
 // Muro de la portería con el letrero, y la mata que lo corona.
 const z=lados(zocaloE),muro=z.find(w=>w.o===zocaloE[5]),calle=z[0]
 for(const w of [muro,calle])k.cuelga(w,0,w.l,96.4,.05,w.l,.9)
 for(const [q,c] of [[.03,'#0d100f'],[.055,'#141816'],[.08,'#2a302e']])logo(k,muro,muro.l-2.05-(.08-q)*.3,93.45-(.08-q)*.35,.225,q,c)
 // Placa de lente con la letra E, colgada de un brazo junto a la entrada.
 const q=k.en(plaza,u0-2,.1),r=k.en(plaza,u0-2,1.3);k.barra([q[0],PL+4.2,q[1]],[r[0],PL+4.2,r[1]],.03,hierro)
 for(const s of [-1,1]){const e=fachada(k.en(plaza,u0-2+s*.04,.75),plaza.n,plaza.d.map(v=>v*s));k.disco(e,0,PL+3.55,.46,0,'solid','#5a5f5b',12);letrero(k,e,'E',0,PL+3.3,.34,.02,'#d9d8cf')}
 yield
 // Frente a la Calle 12, bajo la terraza: puerta de vidrio con cinco peldaños y ventana.
 const t=lados(terrazaE),calle12=t[0]
 const by=u=>k.altura(...k.en(calle12,u,.6))+.35
 k.cinta(calle12,2,5.4,by(2)+1.6,1.5,true);k.cinta(calle12,15.4,18.6,by(17)+1.1,1.3,true)
 const pb=by(10)+.55;k.panel(calle12,8.6,13.2,pb,pb+2.7,.06,'glass','#2d3335');for(const u of [8.6,10.9,13.2])k.panel(calle12,u-.07,u+.07,pb,pb+2.7,.09,'solid',marcoV);k.panel(calle12,8.5,13.3,pb+2.65,pb+2.8,.09,'solid',marcoV)
 for(let i=0;i<4;i++)k.bloque(calle12,8-i*.3,13.8+i*.3,by(8)-.8,pb-i*.16,0,.5+i*.32,L,ladrilloOscuro)
 k.bloque(calle12,6.6,23.2,PL-2.9,PL-.1,0,1.1,L,ladrillo,'solid',hoja[1]);k.cuelga(calle12,6.6,23.2,PL,1.13,12)
 // Escalera metálica de la cabecera sur.
 const m=k.en(cabeza,4,1.6),F=marco(m,cabeza.d,cabeza.n),y0=k.altura(...m)
 for(const a of [-1.3,1.3])for(const b of [-1.2,1.2]){const v=P(F,a,b);k.barra([v[0],y0-.3,v[1]],[v[0],Y+2.6,v[1]],.07,'#23262a')}
 for(let y=y0+3;y<Y+2;y+=3.4)k.caja(F,0,0,2.7,2.5,y,y+.14,'solid','#2b2f33')
}

// ---------------------------------------------------------------- Edificio A
const FA=marco([2583.3,8832.2],[.3945,.9190],[.9190,-.3945]),RA=(a,b,c,d)=>[P(FA,a,c),P(FA,b,c),P(FA,b,d),P(FA,a,d)]
const PA=107.36
const bajoA=RA(8,40,.6,9.8),torreA=RA(-.9,8.2,-.9,9.8),altoA=RA(-.9,43.6,9.6,22.4),unionA=[[2601.2,8867.6],[2617.7,8861.6],[2620.4,8870.4],[2603.4,8875]]
function toldo(k,f,a,b,y,s=1.7){
 const [p,q,r,t]=[k.en(f,a,.03),k.en(f,b,.03),k.en(f,b,s),k.en(f,a,s)],ref=[f.o[0]-f.n[0]*9,y-6,f.o[1]-f.n[1]*9],v='#1f6b50'
 k.poli('solid',v,[[p[0],y,p[1]],[q[0],y,q[1]],[r[0],y-1.25,r[1]],[t[0],y-1.25,t[1]]],ref)
 k.panel(f,a,b,y-1.72,y-1.25,s,'solid',v);k.barra([t[0],y-1.25,t[1]],[r[0],y-1.25,r[1]],.03,'#2a2e2c')
 if(k.n<2)return
 // El logo va sobre la falda del toldo, donde se lee de frente.
 letrero(k,f,'Externado',(a+b)/2,y-1.62,.24,s+.03,'#e9efe9')
}
function* edificioA(k){
 const n=k.n,Y=123.6,YB=116
 k.cuerpo(altoA,Y,L,ladrillo,'clay','#b0634b');k.cuerpo(torreA,117.6,L,ladrillo,'cement','#8d8f8c')
 const [no,sa,so,oc]=lados(altoA)
 // Voladizo: antepecho de ladrillo, banda de vidrio y marquesina de concreto.
 const V=RA(8,40,-3.6,9.8);k.cuerpo(V,112.2,L,ladrillo,null,null,110.9);k.cuerpo(RA(8,40,-2.9,9.8),114.6,'glass','#3a4448',null,null,112.2);k.cuerpo(RA(8,40.4,-4.6,9.8),YB,C,concreto,'clay','#a65a45',114.6)
 k.cuerpo(bajoA,111,'glass','#2f3739',null)
 k.losa(V,110.9,'solid','#d8d5cb',false);k.losa(RA(8,40.4,-4.6,9.8),114.6,'solid','#c9c6bc',false)
 if(n)k.cuerpo(unionA,113.2,L,ladrillo,'clay','#a65a45')
 yield
 // Caras del bloque alto: la norte se ve subiendo la Calle 12; la del cerro queda sencilla.
 const cara=f=>f.n[0]*FA.ay[0]+f.n[1]*FA.ay[1],cap=f=>n&&k.panel(f,0,f.l,Y-1.1,Y+.1,.06,C,concreto)
 for(const f of [no,sa,so,oc])cap(f)
 const lista=lados(altoA),N=lista.find(f=>f.n[0]*FA.ax[0]+f.n[1]*FA.ax[1]<-.9),E=lista.find(f=>cara(f)>.9),O=lista.find(f=>cara(f)<-.9)
 for(let i=0;i<4;i++){k.cinta(N,1.2,8.6,PA+1+i*3.8,1.9,i<2,2.4);if(n)k.panel(N,0,N.l,PA+3.5+i*3.8,PA+3.75+i*3.8,.05,C,concreto);if(i>1)k.cinta(O,1,O.l-1.4,PA+1+i*3.8,1.7);k.cinta(E,.8,E.l-.8,PA+1.1+i*3.8,2.1)}
 if(!n)return
 // Parasoles de concreto del lado del cerro, sólo los pilares.
 for(let i=0;i<=10;i++){const t=i*E.l/10;k.panel(E,max(0,t-.2),min(E.l,t+.2),PA-1,Y-1.1,.07,C,'#b9b4a9')}
 yield
 if(n<2)return
 // Pórtico: columnas, cancel de vidrio y baranda de la marquesina.
 const frente=fachada(P(FA,8,.6),FA.ax,[-FA.ay[0],-FA.ay[1]]),banda=fachada(P(FA,8,-3.6),FA.ax,frente.n),vid=fachada(P(FA,8,-2.9),FA.ax,frente.n),alero=fachada(P(FA,8,-4.6),FA.ax,frente.n)
 for(let u=9.4;u<40;u+=6)k.caja(FA,u,-2.7,.75,1.1,PA-.4,110.9,C,concreto,null)
 for(let i=0;i<=14;i++){const t=i*32/14;k.panel(frente,t-.04,t+.04,PA,110.9,.05,'solid',marcoV);k.panel(vid,t-.05,t+.05,112.2,114.6,.05,'solid','#77766f')}
 k.panel(frente,0,32,PA+2.4,PA+2.52,.05,'solid',marcoV);k.panel(vid,0,32,112.75,112.83,.05,'solid','#77766f')
 for(let i=0;i<=16;i++){const p=k.en(alero,i*2,-.3);k.barra([p[0],YB,p[1]],[p[0],YB+.95,p[1]],.03,hierro)}
 for(const h of [.5,.95]){const a=k.en(alero,0,-.3),b=k.en(alero,32,-.3);k.barra([a[0],YB+h,a[1]],[b[0],YB+h,b[1]],.03,hierro)}
 yield
 // Torre de la esquina: tienda con toldos verdes, ventanal que sobresale y terraza de mesas.
 const t=lados(torreA),W=t.find(f=>cara(f)<-.9),TN=t.find(f=>f.n[0]*FA.ax[0]+f.n[1]*FA.ax[1]<-.9),dir=W.d[1]>0?1:-1,en=u=>dir>0?u:W.l-u
 const w=(a,b)=>[min(en(a),en(b)),max(en(a),en(b))],b0=PA-1.1
 k.bloque(W,...w(-.2,3.1),b0+3.9,b0+6,0,1.2,'glass','#4a565b','cement','#8d8f8c')
 k.cinta(W,...w(.3,3),b0+.5,2,true,1.3);k.cinta(W,...w(4.6,8.4),b0+.4,2.2,true,1.3);k.cinta(W,...w(4.8,8.2),b0+5,2,true,3.4)
 toldo(k,W,...w(-.1,3.3),b0+3.8);toldo(k,W,...w(4.2,8.8),b0+4.1)
 for(let i=0;i<3;i++)k.cinta(TN,1.4,5,b0+1+i*3.6,1.6,i<1)
}

// ---------------------------------------------------------------- Edificio B: aulas en racimo
const racimo=[
 [[2613.6,8874.1],[2619.3,8870.5],[2625,8872.8],[2629.2,8880.9],[2622.1,8884.6],[2612.7,8882],117.4],
 [[2609.3,8885.9],[2615.2,8883.2],[2620.9,8884.8],[2623.6,8893.3],[2617.4,8895.7],[2607.2,8892.7],117],
 [[2604,8896.8],[2610.2,8894.4],[2615.8,8895.7],[2617.9,8903.7],[2611.5,8905.7],[2601.8,8902.9],116.6],
 [[2599.1,8908],[2604.8,8905.5],[2610.7,8907.4],[2613.2,8914.7],[2606.7,8917.2],[2597,8914.4],116.2],
 [[2594,8918.9],[2600.2,8916.5],[2606.1,8918.4],[2607.8,8923.3],[2600.3,8928],[2592.1,8926.4],115.8]
].map(q=>[q.slice(0,6),q[6]])
const cuerposB=[[[[2594,8878.9],[2600.1,8881.9],[2593.7,8895.9],[2587.3,8893.9]],114.4],[[[2588.4,8895.3],[2596.3,8898.7],[2590.1,8912.2],[2582.6,8909.5]],113.4],[[[2584.1,8911.6],[2591.5,8914],[2588.4,8920.9],[2582,8918]],112.4]]
const galeriaB=[[2600.1,8879],[2603.1,8874.6],[2613.7,8873.3],[2612.7,8882],[2592.1,8926.4],[2584.7,8923.6],[2588.6,8920.7]]
function* edificioB(k){
 const n=k.n;if(!n){k.cuerpo([[2594,8878.9],[2603,8874.6],[2625,8872.8],[2629,8881],[2607.8,8923.3],[2600.3,8928],[2582,8918]],115.6,L,ladrillo,'clay',teja);return}
 k.cuerpo(galeriaB,114.9,L,ladrillo,'cement','#d3d5d6')
 for(const [p,y] of cuerposB){
  k.cuerpo(p,y,L,ladrillo,'clay',teja);const f=lados(p),w=f.find(q=>q.n[0]<-.8)
  if(w)for(const d of [6.6,2.9])k.cinta(w,1.2,w.l-1.2,y-d,1.6,d>5)
  if(n)k.remate(p,y,'#a99f92',.3,.06)
 }
 yield
 for(const [i,[p,y]] of racimo.entries()){
  k.cuerpo(p,y,L,ladrilloOscuro,'clay',teja)
  if(!n)continue
  if(n<2){k.remate(p,y,'#a99f92');continue}
  // Dintel de concreto, ventana de esquina y la hiedra que las cubre.
  const f=lados(p);for(const j of [2,3,4]){const w=f[j];k.panel(w,0,w.l,y-.5,y+.08,.05,C,concreto);if(j===2){k.panel(w,w.l-2.4,w.l-.1,y-1.7,y-.5,.06,C,concreto);k.cinta(w,w.l-2.2,w.l-.3,y-3.4,1.7,true,.9)}else k.cuelga(w,.4,w.l-.4,y-.1,.07,i*3+j,2.6,[lila,hoja[0]])}
  yield
 }
 yield
}

// ---------------------------------------------------------------- Edificios F y G, y auditorio
const FF=marco([2577.3,8786.1],[.3945,.9190],[.9190,-.3945]),RF=(a,b,c,d)=>[P(FF,a,c),P(FF,b,c),P(FF,b,d),P(FF,a,d)]
const plantaF=[[RF(0,22.4,0,19.9),124],[RF(22.4,27.6,0,19.9),120.2],[RF(27.6,33,.2,20.6),116.4]]
const FG=marco([2533.6,8805],[.3375,.9413],[.9413,-.3375]),RG=(a,b,c,d)=>[P(FG,a,c),P(FG,b,c),P(FG,b,d),P(FG,a,d)]
const plantaG=[[[2535,8758.6],[2537.5,8753.5],[2554.8,8756.6],[2558.5,8769],[2539.9,8776.4],[2535.4,8768]],118.6],patioAltoG=[[2539.9,8776.4],[2558.5,8769],[2565,8786],[2546.2,8793.6]]
const alaG=[[2523.4,8769.6],[2528.2,8768.6],[2539.2,8796.5],[2535.4,8797.7]]
function* edificioF(k){
 const n=k.n
 for(const [i,[p,y]] of plantaF.entries()){
  k.cuerpo(p,y,L,ladrillo,i?'clay':'cement',i?teja:'#c9ccce');k.remate(p,y,'#a5927f',.35)
  for(const f of lados(p)){
   const sur=f.n[1]>.8,cerro=f.n[0]>.8,norte=f.n[1]<-.8
   if(norte&&i)continue
   const base=max(k.altura(...k.en(f,1,1)),k.altura(...k.en(f,f.l-1,1)))
   for(let j=0;j<4;j++){const h=y-2.7-j*3.75;if(h<base+.5)break;k.cinta(f,sur?1.4:.9,f.l-(sur?1.4:.9),h,1.55,sur&&i===2||!cerro&&!norte&&h<base+4);if(n===2&&sur)k.jardinera(f,.4,f.l-.4,h-.15,.65,i*4+j,.8)}
  }
  yield
 }
}
function* edificioG(k){
 const n=k.n,[pg,yg]=plantaG
 k.cuerpo(pg,yg,L,ladrillo,'clay',rojo);k.remate(pg,yg,'#d2cdc4',.4)
 k.cuerpo(patioAltoG,115,L,ladrillo,'pavers','#b5674c')
 const caseta=marco([2553.8,8784.6],[.93,-.37],[.37,.93]);if(n)for(const u of [-4,4])k.caja(caseta,u,0,5.6,5.4,115,117.7,'solid','#dcdcd8')
 if(n)k.cuerpo(alaG,102.4,L,ladrillo,'clay','#b98a4f')
 yield
 // Costado de la Carrera 1 Este: bandas con mata en cada piso.
 for(const p of [pg,patioAltoG])for(const f of lados(p)){
  const top=p===pg?yg:115,oeste=f.n[0]<-.7,este=f.n[0]>.7;if(!oeste&&!este&&p!==pg||f.l<5)continue
  const base=max(k.altura(...k.en(f,1,1.5)),k.altura(...k.en(f,f.l-1,1.5)))
  for(let j=0;j<5;j++){const h=top-2.7-j*3.7;if(h<base+.4)break;k.cinta(f,.7,f.l-.7,h,1.6);if(oeste&&n===2&&j<4)k.jardinera(f,.2,f.l-.2,h-.1,.7,j+f.l,.8)}
  yield
 }
 yield
 // Auditorio principal: faldón rojo que baja hacia el occidente, con parapetos inclinados.
 const alto=v=>115.6+(v-5.4)*.225,yb=k.cota(RG(0,27,0,38))-.7
 k.cuerpo(RG(0,27,0,5.4),109.4,L,ladrillo,'clay',rojo)
 const [a,b,c,d]=RG(0,27,5.4,31.8),A=alto(5.4),B=alto(31.8),E=alto(38),o=P(FG,13.5,20),[e,g]=[P(FG,0,38),P(FG,27,38)]
 k.poli('clay',rojo,[[a[0],A,a[1]],[b[0],A,b[1]],[c[0],B,c[1]],[d[0],B,d[1]]],[o[0],90,o[1]])
 k.poli('glass','#6f8488',[[d[0],B-.5,d[1]],[c[0],B-.5,c[1]],[g[0],B-1.2,g[1]],[e[0],B-1.2,e[1]]],[o[0],90,o[1]])
 for(const [p,q,ya,yz] of [[b,g,A,E],[a,e,A,E],[a,b,A,A],[e,g,E-1.4,E]])k.poli(L,ladrillo,[[p[0],yb,p[1]],[q[0],yb,q[1]],[q[0],yz+.5,q[1]],[p[0],ya+.5,p[1]]],[o[0],100,o[1]])
 for(const [p,q] of [[c,g],[b,c]])if(n)k.poli(L,ladrilloOscuro,[[p[0],(p===b?A:B)-.6,p[1]],[q[0],(q===c?B:B)-1,q[1]],[q[0],(q===c?B:E)+.5,q[1]],[p[0],(p===b?A:B)+.5,p[1]]],[p[0]+FG.ax[0]*5,110,p[1]+FG.ax[1]*5])
 if(n){k.muro([a[0],a[1]],[b[0],b[1]],109.3,A+.5,[o[0],o[1]],L,ladrillo)}
 yield
 if(n<2)return
 const S=fachada(P(FG,27,0),FG.ay,FG.ax),Es=fachada(P(FG,0,38),FG.ax,FG.ay),ys=v=>k.altura(...k.en(S,v,.8))+.3
 // Sobre la Calle 12: ventanales junto al Edificio A, rejilla alta y materas de ladrillo.
 k.cinta(S,28,32.8,ys(30)+2.9,2.5,true,2.4);k.cinta(S,33.7,37.2,ys(35)+2.5,2.2,true,1.7);k.cinta(S,29,33.6,ys(30)+6.8,2,true,4.6)
 k.panel(S,29.6,34.4,ys(30)+9.9,ys(30)+10.8,.05,'solid','#3c3834');for(let i=1;i<4;i++)k.panel(S,29.6,34.4,ys(30)+9.9+i*.23,ys(30)+9.95+i*.23,.07,'solid','#6b655d')
 k.bloque(S,26,38,ys(26)-1,ys(35)+2.1,0,1,L,ladrillo,'solid',hoja[1]);k.cuelga(S,26,38,ys(35)+2.2,1.03,21,1.1,[lila,'#8f6bb0'])
 for(const [v0,v1,h] of [[15,20,1],[20,26,1.7],[9,15,.8]]){const y=max(ys(v0),ys(v1))+h;k.bloque(S,v0,v1,min(ys(v0),ys(v1))-.9,y,0,1.9,L,ladrillo,'solid',hoja[0]);for(let i=0;i<4;i++){const p=k.en(S,v0+(i+.5)*(v1-v0)/4,1.05);k.macizo(p[0],p[1],y,.8,[['#c23a33','#b8322d'],['#7a5a9c','#9a78bd'],['#d9a93a','#e2c25a'],['#efe9ee','#d98bac']][(i+v0)%4],{alto:.42+.3*azar(i+v0)})}}
 k.panel(S,.4,6.6,ys(3),ys(3)+2.5,.06,'glass','#2d3335');k.bloque(S,-.2,7.6,ys(3)+2.5,ys(3)+4,0,2,L,ladrillo);k.losa([[-.2,0],[7.6,0],[7.6,2],[-.2,2]].map(([t,s])=>k.en(S,t,s)),ys(3)+2.49,'solid','#d8d5cb',false)
 // Costado del paso al Edificio G: vidriera y puerta bajo la enredadera.
 k.cinta(Es,3,9.4,k.altura(...k.en(Es,6,.8))+.45,2.6,true,2.1);k.cuelga(Es,1.4,11,k.altura(...k.en(Es,6,.8))+4.2,.12,31,2,[lila,'#8f6bb0'])
}

// ---------------------------------------------------------------- Edificios C y D
const plantaC=[[2524.8,8940.4],[2542,8931.3],[2557.2,8948.9],[2547.1,8954.1],[2540.7,8956.9],[2526.2,8957.4]]
const cafeC=[[2526.8,8929.9],[2546.7,8919.7],[2554.6,8927.1],[2560.5,8939.3],[2556.3,8941.5],[2542,8931.3],[2526.2,8939.6]]
const plantaD=[[2544,8961.6],[2553,8957.4],[2612.4,8957.6],[2614.6,8970.2],[2612,8973.4],[2549.5,8973.2]],pasoCD=[[2547.1,8954.1],[2557.2,8948.9],[2559.5,8957.4],[2553,8957.4]]
function* edificiosCD(k){
 const n=k.n,Y=117.8,m=plantaC.reduce((s,q)=>[s[0]+q[0]/6,s[1]+q[1]/6],[0,0]),dentroC=plantaC.map(q=>[m[0]+(q[0]-m[0])*.4,m[1]+(q[1]-m[1])*.4])
 k.cuerpo(plantaC,Y,L,ladrillo,null)
 // Faldones hacia un patio cubierto.
 for(let i=0;i<6;i++){const j=(i+1)%6,v=q=>[m[0]+(q[0]-m[0])*1.05,m[1]+(q[1]-m[1])*1.05],[a,b,c,d]=[v(plantaC[i]),v(plantaC[j]),dentroC[j],dentroC[i]];k.poli('clay',teja,[[a[0],Y-.15,a[1]],[b[0],Y-.15,b[1]],[c[0],Y+2.6,c[1]],[d[0],Y+2.6,d[1]]],[m[0],Y-20,m[1]])}
 if(n)k.cuerpo(dentroC,Y+2.9,'cement','#b9babb','cement','#c9ccce',Y+2)
 k.cuerpo(cafeC,109.6,L,ladrillo,'cement','#c9cac8');k.cuerpo(pasoCD,116.5,L,ladrillo,'clay',teja)
 yield
 for(const f of lados(plantaC)){
  if(f.l<8)continue
  const base=max(k.altura(...k.en(f,1,1)),k.altura(...k.en(f,f.l-1,1))),plaza=f.n[0]>.5&&f.n[1]<.2
  for(let j=0;j<4;j++){const h=Y-2.6-j*3.6;if(h<base+.6||f.n[1]<-.5&&h<110.4)break;k.cinta(f,.8,f.l-.8,h,1.5,plaza&&j>0,2.6);if(n===2&&plaza)k.panel(f,0,f.l,h-.32,h-.14,.06,C,concreto)}
 }
 // Cafetería: vidrio corrido bajo un alero delgado, sobre el muro con hiedra.
 if(n)k.cuerpo(cafeC.map(([x,z])=>[2543+(x-2543)*1.05,8931+(z-8931)*1.05]),110,'solid','#a9aaa6','cement','#c4c6c5',109.6)
 for(const f of lados(cafeC).slice(0,3)){k.cinta(f,.3,f.l-.3,106.6,2.8,true,2.2);k.cuelga(f,.4,f.l-.4,106.3,.06,f.l,2.6,[hoja[0],hoja[1]])}
 yield
 const YD=121.6,FD=marco([2552,8965.4],[.9992,.0390],[-.0390,.9992])
 k.cuerpo(plantaD,YD,L,ladrillo,null)
 k.aguas(FD,29,-1.2,62,13.6,YD,2.2,true,teja,ladrillo,.4);k.caja(FD,30,6.6,61.6,2.2,YD-.3,YD+.22,'cement','#a99f92')
 for(const f of lados(plantaD)){
  if(f.l<9)continue
  const calle=f.n[1]>.8
  for(let j=0;j<4;j++){const h=YD-2.7-j*3.5;let a=1,b=f.l-1;const q=t=>k.altura(...k.en(f,t,1))+.7;while(b-a>2&&q(b)>h)b-=2;while(b-a>2&&q(a)>h)a+=2;if(b-a<4)break
   // Sobre la Calle 11, ventanas alargadas; al jardín, rendijas entre pilastras.
   for(let t=a;t<b-3;t+=calle?6.2:8)k.cinta(f,t,min(b,t+(calle?4.4:6.6)),h,calle?1.35:.75,calle&&h<q(t)+5,2.2)}
 }
 if(n===2)for(let i=0;i<18;i++){const q=[P(FD,2+i*3.3,5.6),P(FD,4.1+i*3.3,5.6),P(FD,4.1+i*3.3,7.6),P(FD,2+i*3.3,7.6)];k.poli('glass','#c3cdd0',q.map(([x,z])=>[x,YD+.25,z]),[q[0][0],0,q[0][1]])}
 yield
}

// ---------------------------------------------------------------- Edificios H e I
const HO=[[2630.6,8640.5],[2631.3,8653.7],[2633.2,8667],[2635.5,8679],[2640,8693.1],[2643.7,8704.4],[2645.9,8711.9]]
const plantaH=[...HO,[2649.5,8710.4],[2651.5,8717.4],[2655.7,8720.2],[2675.3,8714],[2666.1,8683.9],[2663.9,8683],[2665.2,8675.8],[2661.3,8662.9],[2659.3,8663.4],[2657.7,8639.9],[2652.2,8639.2]]
const IO=[[2630.3,8608.6],[2631.9,8593],[2634.1,8582.5],[2638.5,8567.6],[2643.6,8554],[2650,8536.4]]
const plantaI=[...IO,[2678.7,8546.4],[2670,8565.6],[2667.9,8573.3],[2659.7,8585.2],[2662.9,8586],[2659.9,8610.1],[2651.5,8609.8],[2637.7,8608.6]]
// A media distancia y de lejos, la misma silueta con la mitad de los quiebres.
const HL=[HO[0],HO[2],HO[4],HO[6]],IL=[IO[0],IO[2],IO[3],IO[5]],lejosH=[...HL,[2655.7,8720.2],[2675.3,8714],[2664.6,8680],[2657.7,8639.9]],lejosI=[...IL,[2678.7,8546.4],[2662.9,8586],[2659.9,8610.1]]
// Bajo el Edificio I la plazoleta sigue por un pórtico hasta el vestíbulo.
const suelosI=[[[2645,8609.2],[2659.9,8610.1],[2662.9,8586],[2659.7,8585.2],[2667.9,8573.3],[2670,8565.6],[2678.7,8546.4],[2650,8536.4],[2643.6,8554],[2638.5,8567.6],[2634.1,8582.5],[2631.9,8593],[2631.2,8600.4],[2643.6,8602]]]
const nucleos=[[[[2645,8665.3],[2651.3,8663.7],[2661.3,8662.9],[2665.2,8675.8],[2657.9,8686.1],[2650.9,8688.6]],166.4,162],[[[2639.4,8637.4],[2651.6,8636.6],[2652.2,8644],[2640,8645]],167.4,138.3],[[[2646.4,8711.6],[2649.5,8710.4],[2651.5,8717.4],[2656,8716],[2654,8707],[2646,8709]],165,137],
 [[[2652.9,8562.4],[2659.5,8563.4],[2668.1,8572.7],[2664.7,8578.8],[2646.6,8584.3]],172.4,168],[[[2637.7,8608.7],[2651.7,8611],[2651.7,8603],[2638.6,8601]],173,143.1]]
const podios=[[[[2614.9,8641.6],[2621,8641.6],[2626,8671],[2620,8672.2]],142.6,hoja[2]],[[[2618.4,8606],[2625.2,8566.5],[2629,8555],[2634.4,8557],[2631,8568],[2624.6,8606.4]],143.2,hoja[2]],[[[2621.2,8671.6],[2633.8,8668],[2640.4,8693.2],[2623.1,8697.6]],139,'#b5674c'],[[[2623.1,8697.6],[2640.4,8693.2],[2645.9,8711.9],[2628.8,8718.1]],139,'#a9a297']]
function* edificiosHI(k){
 const n=k.n
 for(const [i,[p,Y,oeste]] of (n===2?[[plantaH,162.2,HO.length-1],[plantaI,168.2,IO.length-1]]:[[lejosH,162.2,3],[lejosI,168.2,3]]).entries()){
  if(i&&n===2){k.cuerpo(suelosI[0],143.2,C,piedra,null);k.cuerpo(p,Y,C,piedra,'cement','#75695f',143.1);k.losa([[2630.3,8608.6],[2631.2,8600.2],[2643.8,8601.8],[2645,8609.2]],143.1,'solid','#d5cbbf',false)}
  else k.cuerpo(p,Y,C,piedra,'cement','#75695f')
  const f=lados(p)
  for(const [j,w] of f.entries()){
   if(w.l<5)continue
   const poniente=j<oeste,oriente=w.n[0]>.75,norteSur=!poniente&&!oriente
   const base=max(k.altura(...k.en(w,1,1)),k.altura(...k.en(w,w.l-1,1)))
   for(let q=0;q<7;q++){
    const h=Y-3.1-q*4.05;if(h<base+.7||i&&norteSur&&h<143.6)break
    // Bandas de vidrio al occidente y al oriente; al norte y al sur, sólo rendijas.
    if(norteSur){if(n===2)k.panel(w,.05,w.l-.05,h-.6,h-.36,.03,'solid','#2b2c2d')}
    else if(poniente)k.cinta(w,j?0:.6,w.l,h,1.75)
    else if(n<2)k.cinta(w,1,w.l-1,h,1.7)
    else for(let t=1;t<w.l-3;t+=9.4)k.cinta(w,t,min(w.l-1,t+8.6),h,1.7,h<base+6,2.15)
   }
  }
  // Materas del borde de la cubierta, con palma en cada recodo.
  if(n===2)for(let j=0;j<oeste;j++)k.cuelga(f[j],0,f[j].l,Y+.1,.05,j+i*9,1.1,[vino,hoja[2]])
  yield
 }
 for(const [i,[p,y,y0]] of nucleos.entries()){
  if(!n&&i%3||n===1&&i===2)continue
  k.cuerpo(p,y,C,i%3?piedra:'#cfc6ba','cement','#a2a7aa',y0);if(n===2&&i%3===1)k.panel(lados(p)[0],5.6,6,140,y,.04,'solid','#2b2c2d')}
 for(const [p,y,c] of n?podios:podios.slice(0,2)){k.cuerpo(p,y,C,piedraOscura,c[1]==='b'?'pavers':'solid',c);const w=n===2?lados(p).filter(f=>f.n[0]<-.8&&f.l>8):[];for(const f of w)for(let h=y-3;h>k.altura(...k.en(f,f.l/2,1))+1;h-=3.7)k.cinta(f,1,f.l-1,h,1.5)}
 yield
 if(n<2)return
 // Pérgola de la plazoleta de comidas.
 const [a,b,c,d]=podios[3][0],mix=(p,q,t)=>[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t]
 for(let i=0;i<=12;i++){const t=i/12,p=mix(a,d,t),q=mix(b,c,t);k.barra([p[0],142.4,p[1]],[q[0],142.4,q[1]],.13,'#8d8f8c');if(i%4===0)for(const s of [0,.5,1]){const r=mix(p,q,s);k.barra([r[0],139,r[1]],[r[0],142.4,r[1]],.12,'#8d8f8c')}}
 yield
 // Pórtico del Edificio I: columnas de piedra, vestíbulo de vidrio y placa de la plazoleta.
 for(const [x,z] of [[2632.2,8607.2],[2639.4,8607.6]])k.caja(marco([x,z],[1,.05],[-.05,1]),0,0,1.1,1.1,138.6,143.1,C,piedra,null)
 const v=fachada([2631.2,8600.4],[.9918,.1279],[-.1279,.9918]);k.panel(v,.3,12.2,139,142.4,.06,'glass','#59686c');for(let i=0;i<=6;i++)k.panel(v,.3+i*1.98-.03,.3+i*1.98+.03,139,142.4,.09,'solid','#7f8483')
 // Despiece de la piedra en lo que se ve desde la plazoleta.
 for(const w of [...lados(plantaI).filter(f=>f.n[1]>.75),...lados(plantaH).filter(f=>f.n[1]<-.75),...lados(nucleos[1][0]).filter(f=>f.n[1]<-.75),...lados(nucleos[4][0]).filter(f=>f.n[1]>.75)])for(let h=144.4;h<158;h+=1.35)k.panel(w,.05,w.l-.05,h,h+.035,.02,'solid','#a79e93')
}
// Plazoleta alta: cascada de cuatro espejos hacia el Edificio H, materas y luminarias.
function* fuenteHI(k){
 const y=138.95,F=marco([2626.4,8617.4],[1,0],[0,1])
 for(let i=0;i<4;i++){
  const v0=i*3.9,h=y+.55+i*.42
  k.caja(F,6.2,(v0+15.6)/2,12.4,15.6-v0,y-.1,h,C,'#b7b0a5',C,'#cfc8bc')
  k.losa([[.5,v0+.5],[11.9,v0+.5],[11.9,v0+3.5],[.5,v0+3.5]].map(([a,b])=>P(F,a,b)),h+.02,'glass','#22343a')
  if(k.n===2)for(let j=0;j<4;j++){const p=P(F,1.6+j*3+azar(i*3+j)*1.2,v0+1+1.9*azar(i*5+j));k.juncos(p[0],p[1],h,1.15+.4*azar(i+j),i*7+j);k.juncos(p[0]+.4,p[1]+.25,h,.85,i*7+j+40)}
 }
 yield
}

// ---------------------------------------------------------------- Suelo: pisos, escaleras y antepechos
const acabados={laja:['paving','#b9ae9b',L],gres:['pavers','#c07458',L],plaza:['pavers','#c98468',C],calle:['paving','#aaa79f',C],ladrillo:[L,ladrilloOscuro,L],durmiente:['paving','#8f897d',L]}
const enCelda=(id,x,z)=>id===floor((x+128)/256)+'_'+floor((z+243)/256)
const ejes=tramos.map(([nombre,acabado,w,a,b,q])=>{const l=hypot(b[0]-a[0],b[1]-a[1]);return {nombre,acabado,w,a,l,q,d:[(b[0]-a[0])/l,(b[1]-a[1])/l]}})
const cotaTramo=(t,u)=>{let y=t.q[0][1];for(const p of t.q){if(p[0]>u)break;y=p[1]}return y}
function* suelos(k,id){
 const n=k.n
 for(const [nombre,y,p,ac] of pisos){
  if(!enCelda(id,...p[0])||n<2&&p.length<(n?6:9))continue
  const [m,c,lado]=acabados[ac];if(n)k.cuerpo(p,y,lado,lado===L?ladrillo:piedraOscura,m,c);else k.losa(p,y,m,c)
  // Fajas de piedra que cuadriculan el ladrillo de la plazoleta alta.
  if(n===2&&nombre==='plazoletaHI')for(const [a,b] of [[[2620,8612.6],[2620,8640]],[[2614,8617],[2625.8,8617]],[[2614,8624.6],[2625.8,8624.6]],[[2614,8632.2],[2625.8,8632.2]],[[2614,8636.4],[2645,8636.4]],[[2631,8609.4],[2631,8616.8]],[[2638.4,8603.4],[2638.4,8616.8]]]){const l=hypot(b[0]-a[0],b[1]-a[1]),F=marco(a,[(b[0]-a[0])/l,(b[1]-a[1])/l],[-(b[1]-a[1])/l,(b[0]-a[0])/l]);k.losa(k.rect(F,l/2,0,l,.8),y+.012,'paving','#d8cdbd')}
 }
 yield
 for(const t of ejes){
  if(!enCelda(id,t.a[0]+t.d[0]*t.l/2,t.a[1]+t.d[1]*t.l/2))continue
  const f=marco(t.a,t.d,[-t.d[1],t.d[0]]),h=t.w/2,[m,c,lado]=acabados[t.acabado],claro=lado===L?ladrilloOscuro:t.acabado==='calle'?'#948d82':piedraOscura
  // De lejos sólo cuentan las dos escaleras grandes; a media distancia, las de más de cuatro metros.
  if(!n&&t.w<9.2||n===1&&t.w<4)continue
  const lista=n===2?t.q.map((p,i)=>[p[0],t.q[i+1]?.[0]??t.l,p[1]]):null
  if(!lista){
   // De lejos, una rampa por cada seis metros.
   const N=max(1,ceil(t.l/(n?6:27)));for(let i=0;i<N;i++){const u=i*t.l/N,v=(i+1)*t.l/N,a=cotaTramo(t,u),b=cotaTramo(t,v-.01),q=[[u,-h,a],[v,-h,b],[v,h,b],[u,h,a]].map(([x,w,y])=>{const p=P(f,x,w);return [p[0],y,p[1]]});k.poli(m,c,q,[q[0][0],-1e3,q[0][2]])}
   continue
  }
  let antes=null
  for(const [i,[u,v,y]] of lista.entries()){
   if(v-u<.02){antes=y;continue}
   const q=[P(f,u,-h),P(f,v,-h),P(f,v,h),P(f,u,h)],o=P(f,(u+v)/2,0),borde=min(t.acabado==='calle'?.2:.32,(v-u)*.5)
   if(t.acabado==='ladrillo'||v-u<.6)k.losa(q,y,m,c)
   else{const sube=y>=(antes??y),a=sube?u:v-borde,b=sube?u+borde:v,[r,s]=sube?[b,v]:[u,a];k.losa([P(f,r,-h),P(f,s,-h),P(f,s,h),P(f,r,h)],y,m,c);k.losa([P(f,a,-h),P(f,b,-h),P(f,b,h),P(f,a,h)],y,L===lado||t.acabado==='calle'?L:C,t.acabado==='calle'?ladrilloOscuro:claro)}
   if(antes!==null&&abs(y-antes)>.01){const p=P(f,u,-h),r=P(f,u,h),g=y>antes?1:-1;k.muro(p,r,min(y,antes),max(y,antes),[p[0]+t.d[0]*g,p[1]+t.d[1]*g],lado===L?L:C,claro)}
   for(const [a,b] of [[q[0],q[1]],[q[3],q[2]]])k.muro(a,b,min(k.altura(...a),k.altura(...b))-.25,y,o,lado===L?L:C,claro)
   antes=y;if(i%24===23)yield
  }
  yield
 }
 if(!n||n<2&&id==='10_34')return
 // Antepechos bajos de ladrillo, o de piedra en la sede alta; en las escaleras siguen la pendiente.
 for(const [x0,z0,x1,z1,a,b] of antepechos){
  if(!enCelda(id,(x0+x1)/2,(z0+z1)/2))continue
  const alta=max(a,b)>123,l=hypot(x1-x0,z1-z0),F=fachada([x0,z0],[(x1-x0)/l,(z1-z0)/l],[(z1-z0)/l,-(x1-x0)/l]),[m,c]=alta?[C,piedraOscura]:[L,ladrillo],h=.85,p=s=>[k.en(F,0,s),k.en(F,l,s)],o=k.en(F,l/2,0)
  for(const s of [-.13,.13]){const [A,B]=p(s);k.poli(m,c,[[A[0],a-.1,A[1]],[B[0],b-.1,B[1]],[B[0],b+h,B[1]],[A[0],a+h,A[1]]],[o[0]-F.n[0]*s*9,(a+b)/2,o[1]-F.n[1]*s*9])}
  const [A,B]=p(-.19),[D,E]=p(.19);k.poli(m,alta?piedra:ladrilloOscuro,[[A[0],a+h,A[1]],[B[0],b+h,B[1]],[E[0],b+h,E[1]],[D[0],a+h,D[1]]],[o[0],-1e3,o[1]])
 }
 yield
}

// ---------------------------------------------------------------- Campus: matas, faroles, cerramiento y accesos
const eje12=ejes.find(t=>t.nombre==='calle12'),en12=(u,v)=>P(marco(eje12.a,eje12.d,[-eje12.d[1],eje12.d[0]]),u,v)
const materas12=[[28,1.5],[45,1.4],[60,1.4]]
// Muro de piedra con malla sobre la Carrera 1 Este y muro bajo de ladrillo sobre la Circunvalar.
const muroPiedra=[[2536.4,8828.4],[2532.2,8812],[2524,8793],[2518,8776.4],[2519.4,8762],[2526.4,8735]]
const muroCircunvalar=[[2657.7,8779.6],[2645,8773.8],[2621.4,8765.4],[2609.5,8759]]
const rampaH=[[2698.4,8700.6],[2696.2,8706],[2693.3,8713.9],[2683.5,8732.5],[2680.7,8736.2],[2676.4,8737.6],[2670.3,8737.6],[2661.9,8736.6],[2657.7,8734.8],[2653.6,8731.7],[2650.2,8727.5],[2647.6,8719.4]]
function faja(l,w){
 const iz=[],de=[];l.forEach((p,i)=>{const a=l[max(0,i-1)],b=l[min(l.length-1,i+1)],q=hypot(b[0]-a[0],b[1]-a[1]),n=[-(b[1]-a[1])/q,(b[0]-a[0])/q];iz.push([p[0]+n[0]*w,p[1]+n[1]*w]);de.unshift([p[0]-n[0]*w,p[1]-n[1]*w])});return [iz,de]
}
// Adoquín de piedra de la entrada: un solo manto que sigue el suelo, del borde de la calzada al parqueadero de la biblioteca.
const entradaAd=[[2512.9,8855.4],[2516.8,8853.5],[2519.7,8850.4],[2520.5,8849.2],[2521.1,8847.5],[2525.8,8840.8],[2527.6,8837.1],[2529.6,8837.9],[2532.9,8847],[2530.4,8848.3],[2536.8,8862.9],[2532,8866],[2531,8875.3],[2533.6,8883],[2536.6,8888],[2540.4,8891.2],[2537.6,8895.4],[2531.4,8891.2],[2527.8,8885.5],[2525,8876.4],[2524.7,8864],[2524.2,8858.8],[2520.6,8856.6]]
// Andén continuo del lado del campus, donde el del barrio iba en escalones: [borde de la calzada].
const bordeCampus=[[2529.2,8836.5],[2531,8831.4],[2531.9,8822.3],[2529.4,8812.6],[2520.4,8797.7],[2518.4,8792.8],[2515.8,8780.5],[2515.6,8775.7],[2516.7,8768.4],[2528.1,8717.3]]
// Bordes del andén escalonado que se quitan (los de la celda).
const bordeBarrio=[[2513.7,8856.6],[2517.5,8854.6],[2521.1,8851.7],[2522.1,8850.2],[2522.2,8848.2],[2526.9,8841.5],...bordeCampus]
const recorta=(p,x0,x1,z0,z1)=>{for(const [e,v,s] of [[0,x0,1],[0,x1,-1],[1,z0,1],[1,z1,-1]]){const o=[];p.forEach((a,i)=>{const b=p[(i+1)%p.length],da=(a[e]-v)*s,db=(b[e]-v)*s;if(da>=0)o.push(a);if(da>=0!==db>=0){const t=da/(da-db);o.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t])}});p=o;if(p.length<3)return null}return p}
function* entrada(k){
 const xs=entradaAd.map(q=>q[0]),zs=entradaAd.map(q=>q[1]),paso=k.n===2?2:6,cara=(m,c,q,uv)=>k.b.face(m,q,c,uv)
 // Mismo adoquín de las calles vecinas (candelariaCalles.js): el código en V elige la piedra gris.
 for(let x=floor(min(...xs));x<max(...xs);x+=paso)for(let z=floor(min(...zs));z<max(...zs);z+=paso){
  const p=recorta(entradaAd,x,x+paso,z,z+paso);if(!p)continue
  for(const t of k.T.ShapeUtils.triangulateShape(p.map(([a,b])=>new k.T.Vector2(a,b)),[])){let q=t.map(i=>p[i]);if((q[1][1]-q[0][1])*(q[2][0]-q[0][0])-(q[1][0]-q[0][0])*(q[2][1]-q[0][1])<0)q=q.reverse();cara('piedraCentro',0xd2c9bd,q.map(([a,b])=>[a,.198,b]),q.flatMap(([a,b])=>[(a*.36+b*.93)/2,20480+(a*.93-b*.36)/2]))}
 }
 yield
 const dentroA=[],l=[]
 for(let i=1;i<bordeCampus.length;i++){const a=bordeCampus[i-1],b=bordeCampus[i],w=hypot(b[0]-a[0],b[1]-a[1]),q=max(1,ceil(w/(k.n===2?2.2:7)));for(let j=0;j<q;j++)l.push([a[0]+(b[0]-a[0])*j/q,a[1]+(b[1]-a[1])*j/q])}
 l.push(bordeCampus.at(-1));const [m]=faja(l,1.55),[c]=faja(l,.16);for(const [i,p] of l.entries())dentroA.push([p,c[i],m[i]])
 for(let i=1;i<l.length;i++){
  const [a,ac,am]=dentroA[i-1],[b,bc,bm]=dentroA[i],e=(p,h)=>[p[0],k.altura(...p)+h,p[1]],o=[(am[0]+bm[0])/2,-1e3,(am[1]+bm[1])/2]
  k.poli('paving','#c9c2b4',[e(ac,.32),e(bc,.32),e(bm,.32),e(am,.32)],o);k.poli('solid','#9c968c',[e(a,.32),e(b,.32),e(bc,.32),e(ac,.32)],o)
  k.poli('solid','#8c877e',[e(a,.1),e(b,.1),e(b,.32),e(a,.32)],[am[0],k.altura(...am),am[1]])
  if(k.n===2)k.poli('solid','#8a857c',[e(am,-.1),e(bm,-.1),e(bm,.32),e(am,.32)],[a[0],k.altura(...a),a[1]])
 }
 yield
}
function* campus(k,id){
 if(!k.n)return
 const pared=(l,alto,g,m,c,tapa,paso=6)=>{
  for(let i=1;i<l.length;i++){
   const [a,b]=[l[i-1],l[i]],L0=hypot(b[0]-a[0],b[1]-a[1]),q=ceil(L0/paso),d=[(b[0]-a[0])/L0,(b[1]-a[1])/L0],w=[-d[1]*g/2,d[0]*g/2]
   for(let j=0;j<q;j++){
    const p=[a[0]+d[0]*L0*j/q,a[1]+d[1]*L0*j/q],r=[a[0]+d[0]*L0*(j+1)/q,a[1]+d[1]*L0*(j+1)/q],yp=k.altura(...p),yr=k.altura(...r),o=[(p[0]+r[0])/2,(yp+yr)/2,(p[1]+r[1])/2]
    for(const s of [-1,1])k.poli(m,c,[[p[0]+w[0]*s,yp-.6,p[1]+w[1]*s],[r[0]+w[0]*s,yr-.6,r[1]+w[1]*s],[r[0]+w[0]*s,yr+alto,r[1]+w[1]*s],[p[0]+w[0]*s,yp+alto,p[1]+w[1]*s]],[o[0]-w[0]*s*9,o[1],o[2]-w[1]*s*9])
    k.poli(m,tapa,[[p[0]-w[0],yp+alto,p[1]-w[1]],[r[0]-w[0],yr+alto,r[1]-w[1]],[r[0]+w[0],yr+alto,r[1]+w[1]],[p[0]+w[0],yp+alto,p[1]+w[1]]],[o[0],-1e3,o[2]])
   }
  }
 }
 if(id==='10_34'){if(k.n===2)yield* fuenteHI(k);return}
 yield* entrada(k)
 pared(muroPiedra,2.1,.5,C,'#9b9080','#857b6c');pared(muroCircunvalar,1.05,.38,L,ladrillo,ladrilloOscuro)
 if(k.n<2)return
 // Piedras del muro, sólo del lado de la calle, y malla con postes verdes.
 let s=0
 for(let i=1;i<muroPiedra.length;i++){
  const a=muroPiedra[i-1],b=muroPiedra[i],l=hypot(b[0]-a[0],b[1]-a[1]),d=[(b[0]-a[0])/l,(b[1]-a[1])/l],F=fachada(a,d,[d[1],-d[0]]),F2=F.n[0]<0?F:fachada(a,d,[-d[1],d[0]])
  for(let j=0;j<l*4.5;j++){const t=azar(s++)*(l-1),y=k.altura(...k.en(F2,t+.4,0))+azar(s++)*1.6-.1,w=.35+azar(s++)*.5,h=.22+azar(s++)*.24;k.plano(F2,[[t,y],[t+w,y+.04],[t+w-.05,y+h],[t+.06,y+h-.03]],.265,C,['#b5a68c','#8c8274','#a88a6c','#aaa396'][j%4])}
  let ant=null;for(let t=0;t<=l;t+=l/ceil(l/3.4)){const p=k.en(F,t,0),y=k.altura(...p)+2.1;k.barra([p[0],y,p[1]],[p[0],y+2,p[1]],.05,'#2f5a47');if(ant)for(const h of [.1,.7,1.3,1.95])k.barra([ant[0],ant[1]+h,ant[2]],[p[0],y+h,p[1]],.012,'#6f7d75');ant=[p[0],y,p[1]]}
 }
 yield
 // Calle 12: materas ovaladas en el eje, faroles y mata de entrada junto al muro del letrero.
 for(const [i,[u,r]] of materas12.entries()){
  const [x,z]=en12(u,-.6),a=cotaTramo(eje12,u-r),b=cotaTramo(eje12,u+r)
  k.tubo(x,z,[[a-.1,r*.92],[b+.42,r]],12,L,ladrillo);k.losa(Array.from({length:12},(_,j)=>[x+cos(j*PI/6)*r,z+sin(j*PI/6)*r]),b+.42,'solid',hoja[1]);k.macizo(x,z,b+.42,r*.92,[['#c2352f','#d2483f'],['#b8322d','#cf5a50'],['#e0a93a','#c2352f']][i],{alto:.4,densa:1.3})
 }
 for(const [u,v] of [[12,4.4],[24,-4.4],[38,4.4],[52,-4.4],[68,4.4]]){const [x,z]=en12(u,v);k.farol(x,z,cotaTramo(eje12,u))}
 for(const [x,z,r,c] of [[2532.6,8847.2,.9,'#e0b23c'],[2534.4,8846.6,.9,'#d9a02f'],[2536.3,8846,.8,'#7a5a9c'],[2533.8,8835.4,.8,hoja[2]],[2537,8834.1,.9,hoja[0]],[2540.3,8832.9,.9,'#d98bac']])k.macizo(x,z,k.altura(x,z)+.1,r*1.05,c===hoja[0]||c===hoja[2]?null:[c,'#efe3b0'],{alto:.5})
 yield
 // Setos de la entrada vehicular, del camino alto y de los jardines hundidos.
 for(const [a,b,w,h] of [[[2536,8866],[2531,8881],1.3,1],[[2533.6,8885],[2536,8893],1,.8],[[2612.6,8818],[2631,8862],1.6,1.5],[[2574,8889.5],[2571,8904],1.1,.8],[[2564.6,8892],[2559.4,8903],1.3,.7],[[2585.6,8912.4],[2590.6,8916.8],.9,.8],[[2606,8807.6],[2619,8804.8],1.2,1]]){k.seto(a,b,w,h);yield}
 // Bancas y luminarias bajas de la terraza de la biblioteca, y pedestal con placa.
 const T=marco([2559.6,8846.8],[.3994,.9168],[.9168,-.3994])
 for(let i=0;i<6;i++){const u=2.4+i*3.4;k.caja(T,u,2.2,1.7,.5,105.56,105.64,'solid','#5b4632');k.caja(T,u,1.94,1.7,.06,105.64,106.05,'solid','#5b4632');for(const g of [-.7,.7])k.caja(T,u+g,2.2,.08,.46,105.2,105.56,'solid',hierro,null)
  if(i<5){const [x,z]=P(T,u+1.7,5.4);k.tubo(x,z,[[105.2,.13],[106.1,.13]],7,'solid','#23272a',0,true)}}
 const [bx,bz]=[2576.4,8842.6],B=marco([bx,bz],[1,0],[0,1]);k.caja(B,0,0,.86,.86,105.2,105.4,C,'#b4aa99');k.caja(B,0,0,.66,.66,105.4,106.55,C,'#c9bfae');k.caja(B,0,0,.8,.8,106.55,106.66,C,'#bdb3a2');k.bloque(fachada([bx,bz],[1,0],[0,1]),-.22,.22,105.85,106.25,.33,.35,'solid','#6d5a36')
 yield
 // Rampa vehicular del Edificio H: bordes amarillos y barandas; tótem de la entrada.
 for(const l of faja(rampaH.slice(2),3.2)){for(let i=1;i<l.length;i++){const a=l[i-1],b=l[i],ya=k.altura(...a),yb=k.altura(...b);for(const g of [-1,1])k.poli('solid','#d3a53c',[[a[0],ya-.1,a[1]],[b[0],yb-.1,b[1]],[b[0],yb+.5,b[1]],[a[0],ya+.5,a[1]]],[(a[0]+b[0])/2+g*(b[1]-a[1]),ya,(a[1]+b[1])/2-g*(b[0]-a[0])]);k.barra([a[0],ya+1,a[1]],[b[0],yb+1,b[1]],.045,'#8f9698');k.barra([a[0],ya,a[1]],[a[0],ya+1,a[1]],.045,'#8f9698')}}
 const tm=marco([2699.6,8719.6],[.36,.93],[-.93,.36]),yt=k.altura(2699.6,8719.6);k.caja(tm,0,0,.75,.24,yt-.3,yt+3.6,'solid','#8b9290');k.caja(tm,.05,0,.95,.3,yt+1.9,yt+2.6,'solid','#1f5a49')
}

// ---------------------------------------------------------------- Claustro del Rosario
const cal='#efebe2',ocre='#c49a5e',piedraVieja='#b08d5e',tejaVieja='#a4593e',maderaO='#43332a'
const FR=marco([1847.7,8580.5],[.9969,.0785],[-.0785,.9969]),RR=(a,b,c,d)=>[P(FR,a,c),P(FR,b,c),P(FR,b,d),P(FR,a,d)]
// El zaguán de la Calle 12C lleva al patio: por eso el ala norte se parte en dos.
// El costado de la Carrera 6 no va a escuadra con la Calle 12C.
const orienteR=v=>[1898.44-.1063*v,8584.5+.9943*v]
const alasR=[RR(0,23.6,0,13.6),[P(FR,27.2,0),orienteR(0),orienteR(13.4),P(FR,27.2,13.6)],[P(FR,37,13.6),orienteR(13.4),orienteR(42.2),P(FR,37,42.4)],RR(-.4,14.4,13.6,42.4),RR(14.4,37,37.2,42.4)]
const naveR=RR(10,47.4,42.4,55.4),torreR=RR(45,49.9,50.6,55.7),frenteR=RR(47.4,50,42.4,50.6)
const aulaR=[[1893.4,8636.3],[1889.6,8676],[1879.3,8676],[1879.4,8671.6],[1860.9,8670.5],[1859.9,8664],[1844.9,8660.2],[1845.6,8649.7],[1841.9,8648.9],[1843.1,8636.4]]
const PR=k=>max(k.altura(...P(FR,25,1)),k.altura(...P(FR,50,2)),k.altura(...P(FR,49,40)))+.12
// Ventana colonial: marco de piedra ocre, hoja oscura y reja de hierro donde se ve de cerca.
function reja(k,f,t,y,w,h,{marco:m=ocre,hoja:c='#2c2a28',fina=true,volada=.16}={}){
 k.panel(f,t-w/2-.22,t+w/2+.22,y-.16,y+h+.24,.04,'concretoFoto',m);k.panel(f,t-w/2,t+w/2,y,y+h,.07,'solid',c)
 if(k.n<2||!fina)return
 k.panel(f,t-w/2+.12,t+w/2-.12,y+.12,y+h-.1,.08,'glass','#4b5557')
 for(let i=0;i<=5;i++){const u=t-w/2-.05+i*(w+.1)/5;k.panel(f,u-.014,u+.014,y-.08,y+h+.1,volada,'solid','#1f2021')}
 for(const q of [0,.3,.62,1])k.panel(f,t-w/2-.05,t+w/2+.05,y+q*h-.014,y+q*h+.014,volada+.005,'solid','#1f2021')
}
// Piso que sigue el suelo: el patio y el zaguán no son planos.
function manto(k,u0,u1,v0,v1,a,b,m,c){for(let i=0;i<a;i++)for(let j=0;j<b;j++){const q=[[i,j],[i+1,j],[i+1,j+1],[i,j+1]].map(([x,z])=>P(FR,u0+(u1-u0)*x/a,v0+(v1-v0)*z/b));k.poli(m,c,q.map(([x,z])=>[x,k.altura(x,z)+.19,z]),[q[0][0],-1e3,q[0][1]])}}
function* rosario(k){
 const n=k.n,y=PR(k),alero=y+8.3
 for(const p of [...alasR,aulaR])k.cuerpo(p,p===aulaR?y+9.2:alero,'solid',cal,null)
 // Cubiertas de teja: cuatro crujías alrededor del patio, la nave y el cuerpo del Aula Máxima.
 k.aguas(FR,25.4,6.8,50.9,13.6,alero,2.9,true,tejaVieja,cal,.55);k.aguas(FR,43.6,28,13.2,29,alero,2.8,false,tejaVieja,cal,.5);k.aguas(FR,7,28,14.8,29,alero,2.9,false,tejaVieja,cal,.5)
 k.cuerpo(naveR,y+9.4,'solid',cal,null);k.aguas(FR,28.7,48.9,37.4,13,y+9.4,3,true,tejaVieja,cal,.3);if(n)k.aguas(FR,25.7,39.8,22.6,5.2,alero,1.3,true,tejaVieja,null,.3)
 const AU=marco([1868,8654],[.9969,.0785],[-.0785,.9969]);k.aguas(AU,0,-4,47,20,y+9.2,3.2,true,tejaVieja,cal,.4);k.losa([[1890.3,8668.6],[1889.6,8676],[1879.3,8676],[1879.4,8668]],y+9.2,'clay',tejaVieja)
 // Torre y frente de piedra de La Bordadita.
 k.cuerpo(torreR,y+17.6,C,'#c7a87a','clay',tejaVieja);k.cuerpo(frenteR,y+11.6,C,'#c0a072','clay',tejaVieja)
 yield
 const norte=fachada(P(FR,0,0),FR.ax,[-FR.ay[0],-FR.ay[1]]),este=fachada(orienteR(0),[-.1063,.9943],[.9943,.1063])
 if(!n){for(const h of [1.9,5.2]){k.panel(norte,3,48,y+h,y+h+1.4,.05,'solid','#6b6258');k.panel(este,3,40,y+h,y+h+1.4,.05,'solid','#6b6258')}return}
 for(const [f,l] of [[norte,50.9],[este,42.3]]){k.panel(f,0,l,k.cota([k.en(f,0,.5),k.en(f,l,.5)])-.3,y+1.35,.05,C,piedraVieja);k.bloque(f,-.5,l+.3,alero-.34,alero-.2,0,.72,'solid','#e4dccb','solid','#8c4a35')}
 // Zaguán: el dintel y los muros del paso.
 k.caja(FR,25.4,6.8,3.6,13.6,y+3.7,alero,'solid',cal,null);k.losa(RR(23.6,27.2,0,13.6),y+3.7,'solid','#5a4637',false);manto(k,23.6,27.2,-.3,14.2,1,3,'paving','#a89f8e')
 for(const t of [3.6,8.4,13.2,18.2,32.6,37.6,42.4,47.2]){reja(k,norte,t,y+1.5,1.25,2.1);reja(k,norte,t,y+5,1.2,2.2)}
 for(const t of [6,13.2,15.2,21,27,33,38.6]){reja(k,este,t,y+.7,1.25,2.9);reja(k,este,t,y+4.7,1.2,2.5,{volada:.3})}
 yield
 // Portada de piedra con columnas, frontón partido y balcón encima.
 for(const g of [-1,1]){const c=k.en(norte,25.4+g*2.4,.3);k.bloque(norte,25.4+g*2.4-.42,25.4+g*2.4+.42,y-.3,y+.8,0,.7,C,'#b99a6c');k.tubo(c[0],c[1],[[y+.8,.26],[y+3.9,.22],[y+4.05,.32],[y+4.25,.34]],n===2?8:5,C,'#cbb084')}
 for(const g of [-1,1])k.panel(norte,25.4+g*1.98-.2,25.4+g*1.98+.2,y,y+3.9,.08,C,'#bfa172')
 k.bloque(norte,22.3,28.5,y+3.8,y+4.4,0,.62,C,'#c3a678');k.plano(norte,[[22.3,y+4.4],[28.5,y+4.4],[25.4,y+5.5]],.4,C,'#c9ad80')
 reja(k,norte,25.4,y+5.7,1.3,1.8,{volada:.12})
 // La Bordadita sobre la Carrera 6: portal de arco, óculo, cornisas y campanario con cupulín.
 const cap=fachada(P(FR,50,42.4),FR.ay,FR.ax)
 for(const h of [.9,6.2,10.9])k.bloque(cap,-.1,8.3,y+h,y+h+.32,0,.26,C,'#d0b388')
 for(const t of [.7,2.4,5.8,7.5])k.bloque(cap,t-.3,t+.3,y,y+6.2,0,.24,C,'#cbad7f')
 k.vano(cap,4.1,y,2.3,3.1,.06,'#3a2a20','#d3b78c','medio','solid');k.disco(cap,4.1,y+8.4,.85,.05,C,'#d6bb92',12);k.disco(cap,4.1,y+8.4,.62,.07,'glass','#3b4649',12)
 k.plano(cap,[[0,y+11.6],[8.2,y+11.6],[6.4,y+13],[4.1,y+14.2],[1.8,y+13]],-.05,C,'#c4a576')
 const tc=P(FR,47.45,53.15)
 for(const f of lados(torreR)){for(const h of [6.2,11.8,17.2])k.bloque(f,-.15,f.l+.15,y+h,y+h+.36,0,.28,C,'#d2b68b');k.vano(f,f.l/2,y+13.2,1.25,2,.05,'#4a3024','#d3b78c','medio')}
 k.tubo(...tc,[[y+17.6,3.3],[y+18.9,1.5]],4,'clay',tejaVieja,PI/4+.08);k.tubo(...tc,[[y+18.8,1],[y+20.8,1],[y+20.9,1.25],[y+21.1,1.2],[y+22.1,.65],[y+22.7,.05]],8,C,'#c9ab7d')
 k.cruzEn(tc,y+22.5,1.5,'#3a332b')
 yield
 // Aula Máxima: pilastras, zócalo de piedra y ventanas de reja recta.
 const au=lados(aulaR).find(f=>f.n[0]>.9);k.panel(au,0,au.l,k.cota([k.en(au,0,.5),k.en(au,au.l,.5)])-.3,y+1,.05,C,'#c0a37a')
 k.bloque(au,0,au.l,y+4.4,y+4.7,0,.16,'solid','#e2ddd1');k.bloque(au,0,au.l,y+8.7,y+9.3,0,.42,'solid','#e2ddd1')
 for(let i=0;i<8;i++){const t=(i+.5)*au.l/8;reja(k,au,t,y+.5,1.3,3.1,{marco:'#f5f2ea',volada:.12});reja(k,au,t,y+5.6,1.2,2.1,{marco:'#f5f2ea',fina:false});if(n===2)k.bloque(au,t-1,t+1,y+7.95,y+8.15,0,.24,'solid','#f5f2ea')}
 if(n<2)return
 yield
 // Patio de dos galerías: arcos blancos sobre pilares y Fray Cristóbal de Torres en el centro.
 const lp=[[[14.4,13.6],[1,0],22.6,[0,1]],[[14.4,37.2],[1,0],22.6,[0,-1]],[[14.4,13.6],[0,1],23.6,[1,0]],[[37,13.6],[0,1],23.6,[-1,0]]],vec=([a,b])=>[FR.ax[0]*a+FR.ay[0]*b,FR.ax[1]*a+FR.ay[1]*b]
 for(const [o,d,l,m] of lp){
  const f=fachada(P(FR,...o),vec(d),vec(m)),q=6
  for(let i=0;i<q;i++){const t=(i+.5)*l/q;if(m[1]!==1||abs(t-11)>3.2)k.vano(f,t,y+.05,2.5,2.1,.05,'#4c463e','#d9cdb4','medio');k.panel(f,t-1.3,t+1.3,y+5.2,y+7.6,.05,'solid','#4c463e');k.panel(f,t-1.3,t+1.3,y+5.2,y+6.1,.1,'solid','#7a5236')}
  for(let i=0;i<=q;i++)k.panel(f,max(0,i*l/q-.14),min(l,i*l/q+.14),y+4.7,y+8,.08,'solid','#f4f1e8')
 }
 manto(k,14.4,37,13.6,37.2,4,4,'pavers','#a8644c')
 const e=P(FR,25.7,25.4);k.tubo(...e,[[y,2.3],[y+.35,2.3]],8,C,'#a89a82',0,true);k.tubo(...e,[[y+.35,.75],[y+2,.62],[y+2.1,.8],[y+2.25,.8]],8,C,'#bfb193',0,true);k.tubo(...e,[[y+2.25,.42],[y+3.2,.34],[y+3.9,.3],[y+4.1,.1],[y+4.18,.16],[y+4.4,.15],[y+4.5,.02]],8,'solid','#4f4a3e')
}

// ---------------------------------------------------------------- La Gran Colombia y sus vecinas de la Carrera 6
const casaGC=[[1900.6,8640.9],[1956,8645.2],[1957.6,8664],[1956.9,8666.8],[1936,8664.6],[1935.3,8670.9],[1898.9,8667]],casaBal=[[1902.7,8613.6],[1956.2,8617.3],[1954.8,8644.8],[1900.6,8640.9]],casaLad=[[1904.8,8585.4],[1934.8,8588.4],[1934.2,8596.9],[1938.6,8597.3],[1937.5,8616],[1902.7,8613.6]]
function* granColombia(k){
 // A media distancia, cada vano es una sola pieza.
 const vano=(f,t,y,w,h,s,c,...o)=>k.n===2?k.vano(f,t,y,w,h,s,c,...o):k.panel(f,t-w/2,t+w/2,y,y+h,s,'solid',c)
 const banda=(f,a,b,y0,y1,s0,s1,m,c,...o)=>k.n===2?k.bloque(f,a,b,y0,y1,s0,s1,m,c,...o):k.panel(f,a,b,y0,y1,.12,m,c)
 const n=k.n,verde='#3b8a55',frente=(a,b)=>{const l=hypot(b[0]-a[0],b[1]-a[1]),d=[(b[0]-a[0])/l,(b[1]-a[1])/l];return {...fachada(a,d,[-d[1],d[0]]),l}}
 const g=frente([1900.6,8640.9],[1898.9,8667]),c=frente([1902.7,8613.6],[1900.6,8640.9]),r=frente([1904.8,8585.4],[1902.7,8613.6]),suelo=f=>max(k.altura(...k.en(f,1,.5)),k.altura(...k.en(f,f.l-1,.5)))+.1
 const yg=suelo(g),yc=suelo(c),yr=suelo(r),cub=(f,l0,alto,h,color)=>{const F=marco(f.o,f.d,[-f.n[0],-f.n[1]]);k.aguas(F,f.l/2,l0/2,f.l,l0,alto,h,true,color,'#e2dccd',.6)}
 k.cuerpo(casaGC,yg+9,'solid',cal,null);cub(g,13,yg+9,2.6,tejaVieja);k.losa([[1913,8642],[1956,8645.2],[1957.6,8664],[1912,8661]],yg+9.02,'clay','#8f5a48')
 k.cuerpo(casaBal,yc+8.4,'solid',cal,null);cub(c,13,yc+8.4,2.5,tejaVieja);k.losa([[1915,8614.5],[1956.2,8617.3],[1954.8,8644.8],[1913,8641.8]],yc+8.42,'clay',tejaVieja)
 k.cuerpo(casaLad,yr+9.4,L,'#b7694f',null);cub(r,13,yr+9.4,2.4,tejaVieja);k.losa([[1917,8586.6],[1934.8,8588.4],[1934.2,8596.9],[1938.6,8597.3],[1937.5,8616],[1915,8614.6]],yr+9.42,'clay',tejaVieja)
 yield
 if(!n){for(const [f,y] of [[g,yg],[c,yc],[r,yr]])k.panel(f,2,f.l-2,y+5,y+7,.05,'solid','#6d5a48');return}
 // Universidad La Gran Colombia: cal con molduras verdes, portal de arco rebajado y ventanas de madera.
 k.panel(g,0,g.l,yg-1,yg+.9,.05,C,'#c6b38e');banda(g,0,g.l,yg+4.5,yg+4.85,0,.2,'solid',verde);banda(g,0,g.l,yg+8.55,yg+8.95,0,.5,'solid',verde,'solid','#2e3234')
 const madera='#a8703f',tp=17.4
 if(n===2)for(const s of [-1,1]){k.bloque(g,tp+s*2.05-.4,tp+s*2.05+.4,yg-.3,yg+3.1,0,.22,'solid',verde);k.bloque(g,tp+s*2.05-.55,tp+s*2.05+.55,yg+3.1,yg+3.4,0,.36,'solid',verde)}
 k.plano(g,[[tp-2.45,yg+3.4],[tp+2.45,yg+3.4],[tp+2.45,yg+3.9],[tp+1.3,yg+4.3],[tp-1.3,yg+4.3],[tp-2.45,yg+3.9]],.1,'solid',verde)
 k.panel(g,tp-1.6,tp+1.6,yg,yg+3,.12,'solid','#221d1b');k.plano(g,[[tp-1.6,yg+3],[tp+1.6,yg+3],[tp+.9,yg+3.45],[tp-.9,yg+3.45]],.12,'solid','#221d1b');k.panel(g,tp-1.6,tp-.75,yg,yg+3,.14,'solid','#7d3f2a')
 vano(g,tp,yg+5.2,2.2,1.9,.08,madera,verde,'medio');if(n===2){for(let i=-2;i<=2;i++)for(let j=0;j<3;j++)k.panel(g,tp+i*.42-.16,tp+i*.42+.16,yg+5.3+j*.6,yg+5.8+j*.6,.13,'glass','#5d6a6b');k.panel(g,tp-1.2,tp+1.2,yg+6.05,yg+6.1,.4,'solid','#1f2021');for(let i=0;i<=12;i++)k.panel(g,tp-1.2+i*.2-.012,tp-1.2+i*.2+.012,yg+5.1,yg+6.1,.4,'solid','#1f2021')}
 for(const t of [2,5,8,11.2,22.4,24.8]){
  vano(g,t,yg+1.5,1.1,1.9,.06,'#2c2a28',verde);vano(g,t,yg+5.2,1.05,t===11.2?1.9:2.3,.06,madera,verde,t===11.2?'medio':'recto')
  if(n===2){for(let i=0;i<=4;i++)k.panel(g,t-.55+i*.275-.013,t-.55+i*.275+.013,yg+1.45,yg+3.45,.15,'solid','#1f2021');for(const q of [1.9,2.5,3.1])k.panel(g,t-.55,t+.55,yg+q,yg+q+.03,.155,'solid','#1f2021');for(let i=-1;i<=1;i+=2)for(let j=0;j<3;j++)k.panel(g,t+i*.25-.17,t+i*.25+.17,yg+5.3+j*.68,yg+5.85+j*.68,.1,'glass','#5d6a6b')}
 }
 if(n===2)k.bloque(g,tp-3.35,tp-2.75,yg+1.5,yg+2.15,0,.07,C,'#d8caa6')
 yield
 // Casa blanca con balcones de madera cerrados.
 k.panel(c,0,c.l,yc-1,yc+.8,.05,C,'#8b7c66');banda(c,0,c.l,yc+7.9,yc+8.3,0,.7,'solid','#4a3a2e')
 for(let i=0;i<7;i++){const t=2.2+i*3.8;if(i%3===1||n<2){k.panel(c,t-.95,t+.95,yc,yc+2.9,.06,'solid','#4b3426')}else reja(k,c,t,yc+1.1,1.1,1.9,{marco:'#d9d0bd',hoja:'#3c2d24',fina:i<5})}
 if(n===2)for(const t of [6,13.6,21.2]){k.bloque(c,t-1.7,t+1.7,yc+4,yc+7.2,0,.95,'solid','#8a5a37','clay',tejaVieja);if(n===2)for(const [a,b] of [[-1.55,-.55],[-.5,.5],[.55,1.55]]){k.panel(c,t+a,t+b,yc+5.2,yc+6.9,.97,'glass','#5a6668');k.panel(c,t+a,t+b,yc+4.2,yc+5,.97,'solid','#6d452a')}}
 for(const t of [2,9.8,17.4,25])vano(c,t,yc+4.7,1.05,2.3,.06,'#3c2d24','#d9d0bd')
 yield
 // Esquina de ladrillo republicano: balcones de hierro, claves claras y alero con roseta.
 k.panel(r,0,r.l,yr-1,yr+.7,.05,C,'#a59a86');banda(r,0,r.l,yr+4.5,yr+4.85,0,.2,'solid','#cbb893');banda(r,0,r.l,yr+8.85,yr+9.3,0,.75,'solid','#e6e0d2')
 const esquina=fachada([1904.8,8585.4],[.9950,.0995],[.0995,-.9950])
 banda(esquina,0,30,yr+4.5,yr+4.85,0,.2,'solid','#cbb893');banda(esquina,0,30,yr+8.85,yr+9.3,0,.6,'solid','#e6e0d2')
 for(const [f,q,p0] of [[r,7,2.2],[esquina,7,2.3]])for(let i=0;i<q;i++){
  const t=p0+i*4;vano(f,t,yr+.2,1.35,2.6,.06,'#2f2824','#cbb893','medio');vano(f,t,yr+5.2,1.15,2.5,.06,'#4a3326','#d8c8a6')
  if(i%2||n<2)continue
  k.bloque(f,t-1.15,t+1.15,yr+4.9,yr+5.08,0,.8,'solid','#cbb893')
  if(n===2){for(let j=0;j<=11;j++)k.panel(f,t-1.1+j*.2-.013,t-1.1+j*.2+.013,yr+5.08,yr+6,.76,'solid','#1f2021');k.panel(f,t-1.12,t+1.12,yr+5.96,yr+6.02,.765,'solid','#1f2021')}
 }
 yield
}

// ---------------------------------------------------------------- La Salle, sede Centro
const crema='#ddd0a8',azulS='#7f9bc0',naranja='#c98a2e',grisS='#55585c',tejaG='#8f8b82'
const bibliotecaS=[[2360.5,8973.4],[2370,8971.2],[2393.4,8973.8],[2394.1,8988.8],[2378,8993.4],[2361.4,8994]],espinaS=[[2399.2,8976.6],[2408.1,8977.9],[2401.2,9055.2],[2392.7,9053.1]],norteS=[[2408.1,8977.6],[2484.3,8985],[2483.4,8997.9],[2406.5,8990.6]]
const peinesS=[[[2407,9000.6],[2444,9003.6],[2443.1,9012.4],[2406,9010]],[[2405.6,9013.4],[2442.4,9017.2],[2441.7,9025.4],[2404.8,9021.8]],[[2404.6,9025.4],[2442.9,9028.4],[2442.2,9040],[2403.4,9037]],[[2402.4,9049],[2440.9,9052],[2439.4,9064.6],[2401.4,9060]]]
const ganchoS=[[2376.9,9016.9],[2391.4,9017.9],[2391.4,9047],[2371.4,9048]],rojosS=[[[2341.6,9027.4],[2360.8,9028.9],[2362.3,9017.4],[2372.8,9018],[2371.2,9035.4],[2348.3,9038.9]],[[2354,9056.4],[2378.9,9051.7],[2380.6,9064],[2408.1,9067.5],[2408.6,9071.6],[2366.6,9069.4]]]
const gimnasioS=marco([2458.6,9045.6],[.9865,.1637],[-.1637,.9865]),surS=[[2456.2,9059.4],[2503.6,9066.6],[2496,9076.4],[2456.1,9071.2]],patiosS=[[[2411,9071.6],[2431,9074],[2430.4,9077.6],[2410.2,9075.4]]]
const rejaS=[[2350.4,8974.6],[2347.6,9001],[2346.8,9025.6]],canchasS=[[[2450.6,9014],[2483.2,9016.6],[2481.2,9037.4],[2448,9034.4]],[[2487.6,9010],[2508.6,9013.4],[2503.2,9039.8],[2484.6,9036.7]]]
function* laSalle(k){
 const n=k.n,NY=117.2,EY=116,suelo=(f,t=1)=>k.altura(...k.en(f,t,1))
 // Vanos por pisos que se cortan donde sube el terreno.
 const pisosDe=(p,Y,c,{h=1.7,paso=3.7,fino=()=>false,menos=()=>false,color=vidrio}={})=>{for(const f of lados(p)){if(f.l<8||menos(f))continue;const base=min(suelo(f),suelo(f,f.l-1));for(let j=0;j<6;j++){const y=Y-2.6-j*paso;if(y<base+.7)break;let a=.6,b=f.l-.6;while(b-a>4&&suelo(f,b)+.6>y)b-=3;while(b-a>4&&suelo(f,a)+.6>y)a+=3;if(b-a<=4)break;k.cinta(f,a,b,y,h,fino(f,j,y),2.2,color)}}}
 k.cuerpo(espinaS,EY,'solid','#e9e4d4','cement',tejaG);k.cuerpo(norteS,NY,'solid',azulS,'cement','#e8e9e6');k.cuerpo(bibliotecaS,107.4,'solid',azulS,'cement',tejaG)
 yield
 for(const [i,p] of peinesS.entries()){k.cuerpo(p,114.4,'solid','#e4d9bd',null);const f=lados(p)[0],F=marco(p[0],f.d,[-f.d[1],f.d[0]]);k.aguas(F,f.l/2,i===2||i===3?6:4.6,f.l,i>1?11.8:9,114.4,1.7,true,i===1?'#5d6266':tejaG,'#e4d9bd',.3,'cement');if(n)pisosDe(p,114.4,crema,{menos:q=>q.n[0]<-.8,h:1.6})}
 k.cuerpo(ganchoS,107.6,'solid',crema,'cement','#a39d92');for(const p of rojosS)k.cuerpo(p,min(...p.map(q=>k.altura(...q)))+8.4,'solid',crema,'clay','#a4483a')
 for(const p of patiosS)k.cuerpo(p,k.altura(...p[0])+5.2,'solid',crema,'clay',tejaVieja);k.cuerpo(surS,122.4,'solid','#d8cda9','cement',tejaG)
 // Gimnasio de bóveda: siete paños por lado.
 {const G=gimnasioS,l=46,w=13,y=119.4,q=n?6:3;k.cuerpo([P(G,0,0),P(G,l,0),P(G,l,w),P(G,0,w)],y,'solid','#d6c7a0',null)
  for(let i=0;i<q;i++){const a=PI*i/q,b=PI*(i+1)/q,v=t=>w/2-cos(t)*w/2,z=t=>y+sin(t)*3.6,[A,B,D,E]=[P(G,0,v(a)),P(G,l,v(a)),P(G,l,v(b)),P(G,0,v(b))],o=P(G,l/2,w/2);k.poli('clay','#b35a41',[[A[0],z(a),A[1]],[B[0],z(a),B[1]],[D[0],z(b),D[1]],[E[0],z(b),E[1]]],[o[0],y-3,o[1]])
   for(const u of [0,l]){const c=P(G,u,w/2),[p1,p2]=[P(G,u,v(a)),P(G,u,v(b))];k.poli('solid','#d6c7a0',[[c[0],y,c[1]],[p1[0],z(a),p1[1]],[p2[0],z(b),p2[1]]],[o[0],y,o[1]])}}}
 yield
 if(n)for(const [q,y] of [[ganchoS,107.6],[surS,122.4],...rojosS.map(q=>[q,min(...q.map(v=>k.altura(...v)))+8.4])])pisosDe(q,y,crema,{h:1.4,paso:3.4})
 pisosDe(espinaS,EY,crema,{h:1.5,paso:3.6,menos:f=>f.n[0]>.8||!n&&abs(f.n[0])<.8})
 // Calle 11: planta baja gris con azulejo, dos losas naranja y tres pisos azules entre parteluces crema.
 const calle=lados(norteS).find(f=>f.n[1]<-.8),av=t=>calle.d[0]>0?t:calle.l-t,yc=t=>k.altura(...k.en(calle,av(t),1)),y1=NY-13.6
 for(let j=0;j<3;j++)k.panel(calle,.4,calle.l-.4,NY-3.1-j*3.6,NY-.9-j*3.6,.04,'glass','#8c9ba3')
 k.panel(calle,.4,calle.l-.4,y1+.7,y1+2.7,.04,'glass','#74838a')
 if(!n)return
 k.panel(calle,0,calle.l,k.cota([k.en(calle,0,1),k.en(calle,calle.l,1)])-.4,y1,.05,'solid',grisS)
 for(const h of [y1,y1+3.2])k.bloque(calle,0,calle.l,h,h+.34,0,h===y1?.35:.9,'solid',naranja)
 for(const f of lados(bibliotecaS))if(f.n[0]<-.3||f.n[1]>.3||f.n[1]<-.7)for(let j=0;j<4;j++){const y=104.4-j*3.4;if(y>suelo(f,f.l/2)+.6)k.cinta(f,.8,f.l-.8,y,2.4,f.n[0]<-.3||f.n[1]>.7,1.7,'#66747b')}
 if(n<2)return
 yield
 for(let i=0;i<=20;i++){const t=i*calle.l/20;k.bloque(calle,max(0,t-.17),min(calle.l,t+.17),y1+3.5,NY,0,.3,'solid',crema)}
 for(let i=0;i<20;i++){
  const a=i*calle.l/20,b=(i+1)*calle.l/20,s=max(k.altura(...k.en(calle,a+.3,1)),k.altura(...k.en(calle,b-.3,1)))
  for(let j=0;j<4;j++){const h=j<3?NY-3.1-j*3.6:y1+.7;k.panel(calle,a+.17,b-.17,h+.62,h+.68,.06,'solid','#30343a');k.panel(calle,(a+b)/2-.03,(a+b)/2+.03,h,h+2,.06,'solid','#30343a')}
  // Ventanal enrejado y antepecho de azulejo, mientras quepan bajo la losa.
  if(y1-s>3.4){k.panel(calle,a+.35,b-.35,y1-2.9,y1-.9,.08,'glass','#3a4347');k.panel(calle,a+.35,b-.35,y1-.8,y1-.1,.08,'solid','#cdb57c');k.panel(calle,a+.35,b-.35,y1-3.7,y1-3,.08,'solid','#cdb57c');for(let q=1;q<5;q++)k.panel(calle,a+.35+q*(b-a-.7)/5-.012,a+.35+q*(b-a-.7)/5+.012,y1-2.9,y1-.9,.1,'solid','#26292c')}
 }
 // Entrada de la Calle 11 con su marquesina de concreto.
 {const t0=av(calle.l*.44),a=t0-3,b=t0+3,s=k.altura(...k.en(calle,t0,1));k.panel(calle,a,b,s+.1,s+3.1,.12,'solid','#25282a');k.bloque(calle,a-.6,b+.6,s+3.2,s+3.7,0,1.5,C,'#a9a59b');for(let i=0;i<=16;i++)k.panel(calle,a+i*6/16-.02,a+i*6/16+.02,s+.1,s+3.1,.2,'solid','#2f3133')}
 yield
 // Reja de la Carrera 2: antepecho crema, pilares con bola y barrotes; el arco de la entrada.
 for(let i=1;i<rejaS.length;i++){
  const [a,b]=[rejaS[i-1],rejaS[i]],l=hypot(b[0]-a[0],b[1]-a[1]),d=[(b[0]-a[0])/l,(b[1]-a[1])/l],F=fachada(a,d,[-d[1],d[0]]),q=round(l/5)
  for(let j=0;j<q;j++){
   const u=j*l/q,v=(j+1)*l/q,s=max(k.altura(...k.en(F,u)),k.altura(...k.en(F,v)));if(i===1&&j===1)continue
   k.bloque(F,u,v,s-1.2,s+1,-.15,.15,'solid',crema);k.bloque(F,u,v,s+1,s+1.14,-.22,.22,'solid',naranja)
   for(let e=1;e<20;e++){const t=u+(v-u)*e/20;k.barra([k.en(F,t)[0],s+1.1,k.en(F,t)[1]],[k.en(F,t)[0],s+3.1,k.en(F,t)[1]],.016,'#2b2d2f')}
   for(const h of [1.35,2.85]){const [m,w]=[k.en(F,u),k.en(F,v)];k.barra([m[0],s+h,m[1]],[w[0],s+h,w[1]],.025,'#2b2d2f')}
  }
  for(let j=0;j<=q;j++){const u=j*l/q,[x,z]=k.en(F,u),s=k.altura(x,z);k.bloque(F,u-.32,u+.32,s-1.2,s+3.7,-.32,.32,'solid',crema);k.bloque(F,u-.42,u+.42,s+3.7,s+3.95,-.42,.42,'solid',naranja);k.tubo(x,z,[[s+3.95,.1],[s+4.12,.22],[s+4.34,.2],[s+4.46,.03]],6,'solid','#9b978c')}
  if(i===1){const u=1.5*l/q,s=k.altura(...k.en(F,u));for(let e=0;e<6;e++){const a0=PI*e/6,a1=PI*(e+1)/6,r=2.3,p=(t,w,R)=>{const m=k.en(F,u-cos(t)*R,w);return [m[0],s+3.2+sin(t)*R,m[1]]},o=k.en(F,u);for(const w of [-.5,.5])k.poli('solid',crema,[p(a0,w,r),p(a1,w,r),p(a1,w,r+.55),p(a0,w,r+.55)],[o[0]-F.n[0]*w*20,s+3,o[1]-F.n[1]*w*20]);k.poli('solid',naranja,[p(a0,-.5,r+.55),p(a1,-.5,r+.55),p(a1,.5,r+.55),p(a0,.5,r+.55)],[o[0],s,o[1]])}}
 }
 // Carpa blanca del patio.
 {const m=[2465.6,9001.6],y=k.altura(...m)+3.2,p=[[2452.4,8999.2],[2479.4,9000.6],[2479.6,9008.4],[2451.2,9005.8]];for(let i=0;i<4;i++){const a=p[i],b=p[(i+1)%4];k.poli('solid','#f1f1ec',[[a[0],y,a[1]],[b[0],y,b[1]],[m[0],y+2.6,m[1]+1]],[m[0],y-6,m[1]]);k.barra([a[0],k.altura(...a),a[1]],[a[0],y,a[1]],.06,'#8f9290')}}
 for(const p of canchasS){const c=[0,1].map(i=>p.reduce((s,q)=>s+q[i]/4,0)),d=hypot(p[1][0]-p[0][0],p[1][1]-p[0][1])>hypot(p[2][0]-p[1][0],p[2][1]-p[1][1])?0:1,m=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2],e=d?[m(p[0],p[1]),m(p[2],p[3])]:[m(p[3],p[0]),m(p[1],p[2])];for(const q of e){const s=k.altura(...q),v=[(c[0]-q[0])/hypot(c[0]-q[0],c[1]-q[1]),(c[1]-q[1])/hypot(c[0]-q[0],c[1]-q[1])],w=[q[0]+v[0]*1.2,q[1]+v[1]*1.2];k.barra([q[0],s,q[1]],[q[0],s+3.4,q[1]],.07,'#3a3d40');k.barra([q[0],s+3.3,q[1]],[w[0],s+3.3,w[1]],.05,'#3a3d40');k.caja(marco(w,[-v[1],v[0]],v),0,0,1.8,.06,s+2.9,s+4,'solid','#f0f0ec')}}
 yield
}

// ---------------------------------------------------------------- Universidad de América, Circunvalar 20-53
const alaAm=[[2880.5,7938.5],[2894.6,7909.4],[2912.4,7873.4],[2919.4,7876.8],[2900.4,7912.4],[2887.2,7940.6]],centroAm=[[2912.4,7873.4],[2918.5,7855.6],[2943.2,7862.6],[2952,7869],[2950.5,7876],[2943.9,7879.2],[2941.2,7884.6],[2935.2,7881],[2932.4,7888],[2919.4,7876.8]]
const fondoAm=[[2919.4,7837.4],[2933.3,7847.6],[2960.8,7822.5],[2970.2,7832.7],[2943.2,7862.6],[2918.5,7855.6],[2911,7851]],galponAm=[[2943.2,7862.6],[2970.2,7832.7],[2976.4,7832.6],[2983.2,7841.4],[2952,7869]]
const rejaAm=[[[2889.6,7941.6],[2891.9,7935.7],[2898.5,7926.3],[2907.6,7917.7]],[[2914.6,7913.1],[2931.1,7906],[2942.8,7902.5]]]
function* america(k){
 const n=k.n;k.cuerpo(alaAm,137.6,L,'#b5694e','cement','#8f9294');k.cuerpo(centroAm,138.4,L,'#b5694e','cement','#b9bdc0');k.cuerpo(fondoAm,133.8,L,'#b5694e','cement','#494d50');k.cuerpo(galponAm,133.8,'solid','#c9c5b9','cement','#77766f')
 yield
 for(const [p,Y] of [[alaAm,137.6],[centroAm,138.4],[fondoAm,133.8]])for(const f of lados(p)){
  if(f.l<7)continue
  const base=max(k.altura(...k.en(f,.6,1)),k.altura(...k.en(f,f.l-.6,1))),calle=f.n[0]>.6&&p!==fondoAm
  for(let j=0;j<3;j++){const y=Y-(j?2.5+j*3.5:2.7);if(y<base+.15)break;k.cinta(f,.5,f.l-.5,y,j?2.4:1.6,calle,2.3)}
 }
 if(!n)return
 // Paneles solares del ala.
 const F=marco(alaAm[1],[.4432,-.8964],[.8964,.4432]);for(const u of [2,10.6,19.2,27.8])k.losa(k.rect(F,u+3.6,3.7,7.4,4.6),137.72,'solid','#1d2530')
 if(n<2)return
 yield
 // Reja negra sobre murete, dos machones de piedra y el portón.
 for(const l of rejaAm)for(let i=1;i<l.length;i++){
  const [a,b]=[l[i-1],l[i]],w=hypot(b[0]-a[0],b[1]-a[1]),d=[(b[0]-a[0])/w,(b[1]-a[1])/w],G=fachada(a,d,[-d[1],d[0]]),y=t=>k.altura(...k.en(G,t)),q=ceil(w/3)
  for(let j=0;j<q;j++){const u=j*w/q,v=(j+1)*w/q,s=max(y(u),y(v));k.bloque(G,u,v,s-.7,s+.35,-.12,.12,C,'#8d887c');for(const h of [.6,2.2])k.panel(G,u,v,s+h,s+h+.06,.01,'solid','#2a2523');for(let e=0;e<14;e++){const t=u+(v-u)*(e+.5)/14;k.panel(G,t-.035,t+.035,s+.35,s+2.5,0,'solid','#2f2926')}}
 }
 for(const m of [[2907.9,7917.4],[2914.2,7913.3]]){const y=k.altura(...m),M=marco(m,[.88,-.47],[.47,.88]);for(let i=0;i<5;i++)k.caja(M,0,0,.95-(i%2)*.05,.8-(i%2)*.05,y-.3+i*.62,y+.32+i*.62,C,i%2?'#cbb383':'#d6c193')}
 {const G=fachada([2908.5,7917.1],[.8386,-.5447],[.5447,.8386]),y=k.altura(2911,7915.4)+.1;for(let e=0;e<=16;e++)k.panel(G,.3+e*.39-.03,.3+e*.39+.03,y,y+2.2+sin(e*PI/16)*.4,0,'solid','#2a2523');for(const h of [.3,2])k.panel(G,.3,6.5,y+h,y+h+.07,.01,'solid','#2a2523')}
 for(let i=0;i<5;i++){const m=[2917+i*3.6,7906.6-i*1.5],y=k.altura(...m);k.tubo(...m,[[y,.3],[y+.75,.42]],7,'clay','#a9593d');k.arbusto(...m,y+.62,.85+.2*azar(i));k.arbusto(...m,y+.7,.6)}
 yield
}

// ---------------------------------------------------------------- Universidad Distrital, sede Vivero
const bloqueV=[[2863.1,8483.9],[2871.2,8484.2],[2874.8,8480.6],[2874.6,8477.8],[2877,8474.9],[2879.9,8475.1],[2882.7,8472.2],[2882.7,8465],[2888.4,8461.8],[2896.4,8466.8],[2899.6,8472.6],[2899.4,8490.9],[2896.1,8497],[2862.6,8496.9]]
const alaV=[[2867.4,8431],[2879.6,8431.6],[2882.8,8441.6],[2886,8451.6],[2888.4,8461.8],[2882.7,8465],[2873.6,8461.2],[2870.2,8451.6],[2867,8441]],vidrioV=[2873.4,8475.6],kioscoV=[2864.6,8453.2],muroV=[[2853.4,8457],[2853.6,8468],[2856,8478],[2861.6,8483]]
function* vivero(k){
 const n=k.n,Y=186.4,c='#b8694d';k.cuerpo(bloqueV,Y,L,c,'cement','#dfe0dd');k.cuerpo(alaV,176.6,L,c,'cement','#c9cbca')
 // Atrio de vidrio curvo entre los dos cuerpos.
 k.tubo(...vidrioV,[[167.6,5.2],[Y+.9,5.2]],n===2?14:n?8:6,'glass','#5f7478',0,true)
 yield
 for(const [p,y] of [[bloqueV,Y],[alaV,176.6]])for(const f of lados(p)){
  if(f.l<7||f.n[1]>.8&&!n)continue
  const base=max(k.altura(...k.en(f,.6,1)),k.altura(...k.en(f,f.l-.6,1))),calle=f.n[0]<-.6||f.n[1]<-.8&&p===bloqueV
  for(let j=0;j<4;j++){const h=y-2.5-j*3.5;if(h<base+.7)break;if(n===2&&calle)for(let t=.9;t<f.l-2.2;t+=3.4)k.cinta(f,t,min(f.l-.6,t+2.5),h,1.4,j>1,1.3,'#7f8c90');else k.cinta(f,.8,f.l-.8,h,1.4)}
 }
 if(n<2)return
 for(let i=0;i<10;i++){const a=PI*.62+i*PI*1.1/9,x=vidrioV[0]+cos(a)*5.25,z=vidrioV[1]+sin(a)*5.25;k.barra([x,168,z],[x,Y+.9,z],.07,'#c9cbc8')}
 for(let h=171;h<Y;h+=3.5)k.tubo(...vidrioV,[[h,5.26],[h+.22,5.26]],14,'solid','#b9bbb7')
 yield
 // Entrada desde la Circunvalar: gradas entre materas de ladrillo, kiosco de teja y terraza con antepecho.
 const E=marco([2852,8452.2],[.992,.13],[-.13,.992])
 for(let i=0;i<9;i++){const q=P(E,i*.62+.3,0),y=k.altura(...q)+.16;k.caja(E,i*.62+.31,0,.64,4.4,y-.5,y,L,ladrilloOscuro)}
 for(const v of [-1,1])for(const [u,w,h] of [[1.2,2.4,.7],[3.9,2.8,1.05]]){const q=P(E,u,v*3.9),y=k.altura(...q);k.caja(E,u,v*3.9,w,3,y-.8,y+h,L,ladrillo,'solid','#3b3226');k.macizo(...P(E,u,v*3.5),y+h,1.1,v>0?null:['#c86a92','#e4d27a'],{alto:.7})}
 const yk=k.altura(...kioscoV);for(const [a,b] of [[-2,-2],[2,-2],[2,2],[-2,2]])k.barra([kioscoV[0]+a,yk-.2,kioscoV[1]+b],[kioscoV[0]+a,yk+2.7,kioscoV[1]+b],.09,'#5a3a26')
 k.cuatroAguas(marco(kioscoV,[1,0],[0,1]),0,0,4.6,4.6,yk+2.7,1.5,'#a4553c',.5)
 for(let i=1;i<muroV.length;i++){const [a,b]=[muroV[i-1],muroV[i]],l=hypot(b[0]-a[0],b[1]-a[1]),F=marco([(a[0]+b[0])/2,(a[1]+b[1])/2],[(b[0]-a[0])/l,(b[1]-a[1])/l],[-(b[1]-a[1])/l,(b[0]-a[0])/l]),y=max(k.altura(...a),k.altura(...b));k.caja(F,0,0,l+.2,.35,y-1.6,y+1.25,L,ladrillo,L,ladrilloOscuro)}
 yield
}

// ---------------------------------------------------------------- Terreno, choque y piso
const pradoBajo=[[2533.6,8851.6],[2538.6,8863.4],[2530.6,8883],[2535.6,8901.4],[2531.4,8918],[2531,8944],[2527,8958.6],[2541,8974],[2616,8974],[2630,8940],[2634,8905],[2647,8873],[2659,8850],[2661,8806],[2602,8779],[2600,8757],[2585,8745],[2530,8742],[2524,8768],[2527,8792],[2537,8828],[2532.4,8839]]
const plazoletaSur=[[2564,8906.6],[2568.4,8909.6],[2570.4,8916],[2574.5,8917.7],[2576.4,8912.6],[2580.4,8919.6],[2589,8924.2],[2588.1,8931.3],[2582.9,8937.3],[2574,8940],[2566,8935],[2565,8926],[2561,8914]]
const caminoPlazoleta=[[2571.6,8887.6],[2568,8898],[2565,8906],[2567.5,8914]]
const rampaSur=[[2605.6,8817.4],[2610.6,8818.2],[2616,8829],[2631,8867.6],[2630.4,8878],[2622.4,8908],[2619.6,8921.4],[2619,8938]]
const arboles=[[2563,8909.6,18,1],[2569.8,8893.6,16,0],[2558.6,8914.6,17,1],[2577.4,8899.6,13,2],[2573.6,8908,12,0],[2531.4,8872.4,7,2],[2529.6,8902.6,11,2],[2543.6,8909.6,10,2],[2527.4,8806.4,7,0],[2530.4,8814,8,2],[2628.6,8836,12,1],[2637.6,8846,13,0],[2624.8,8900.6,11,2],[2563.4,8944.4,11,1],[2576.6,8949.8,12,0],[2590.6,8944,11,2],[2603,8937.6,12,1],[2636,8800.6,9,2],[2589.8,8771.8,14,1],[2579.6,8763,13,0]]
export function plantasSolidas(id){
 if(id==='10_34')return [plantaH,...suelosI,...podios.map(p=>p[0]),...[[2632.2,8607.2],[2639.4,8607.6]].map(([x,z])=>[[x-.6,z-.6],[x+.6,z-.6],[x+.6,z+.6],[x-.6,z+.6]]),[[2626.4,8617.4],[2638.8,8617.4],[2638.8,8633],[2626.4,8633]]]
 if(id==='7_34')return [...alasR,naveR,torreR,frenteR,aulaR]
 if(id==='8_34')return [casaGC,casaBal,casaLad]
 if(id==='9_36')return [bibliotecaS,espinaS,norteS,...peinesS,ganchoS,...rojosS,surS,...patiosS,[P(gimnasioS,0,0),P(gimnasioS,46,0),P(gimnasioS,46,13),P(gimnasioS,0,13)]]
 if(id==='11_34')return [bloqueV,alaV,Array.from({length:8},(_,i)=>[vidrioV[0]+cos(i*PI/4)*5.2,vidrioV[1]+sin(i*PI/4)*5.2])]
 if(id==='11_31')return [alaAm,centroAm,fondoAm,galponAm]
 if(id==='10_35')return [plantaE,zocaloE,bajoA,torreA,altoA,unionA,galeriaB,...cuerposB.map(c=>c[0]),...racimo.map(r=>r[0]),...plantaF.map(f=>f[0]),plantaG[0],patioAltoG,alaG,RG(0,27,0,38),plantaC,cafeC,pasoCD,plantaD]
 return []
}
const enTramo=(x,z,r=0)=>{for(const t of ejes){const dx=x-t.a[0],dz=z-t.a[1],u=dx*t.d[0]+dz*t.d[1];if(u>-r&&u<t.l+r&&abs(dz*t.d[0]-dx*t.d[1])<t.w/2+r)return t}return null}
// Quita de una línea los puntos que cumplen `sobra` y devuelve los trozos que quedan.
function trozos(l,sobra){const o=[];let t=[];for(const p of l)if(sobra(p)){if(t.length>1)o.push(t);t=[]}else t.push(p);if(t.length>1)o.push(t);return o}
const vistas=new WeakSet()
export function arboladoOnce(id,d){
 if(vistas.has(d))return
 vistas.add(d)
 // El sendero de OSM repite el andén oriental de la Circunvalar frente a los edificios H e I y cortaba su rampa.
 if(id==='10_34'||id==='11_34'||id==='11_35')d[2]=d[2].flatMap(z=>z[0]===6&&z[1].some(([x,w])=>x>2673&&x<2716&&w>8570&&w<8895)&&z[1].every(([x])=>x>2670)?trozos(z[1],([x,w])=>w>8568&&w<8895).map(r=>[z[0],r,...z.slice(2)]):[z])
 // Frente a la portería la calzada empata a ras con el adoquín, y del lado del campus el andén es continuo. Aquí los bordes van en decímetros.
 if(id==='10_35')d[4]=d[4].flatMap(l=>trozos(l,([x,z])=>bordeBarrio.some(([a,b])=>hypot(a*10-x,b*10-z)<9)))
 if(id==='11_34')d[3]=d[3].filter(([x,z])=>!plantasSolidas(id).some(p=>dentro(x,z,p))&&hypot(x-vidrioV[0],z-vidrioV[1])>6)
 if(id==='11_31'){d[3]=d[3].filter(([x,z])=>!plantasSolidas(id).some(p=>dentro(x,z,p)));d[2].push([5,[[2904,7913.6],[2913,7896.6],[2920.6,7881],[2933,7891],[2938,7899],[2930,7903],[2913,7910]],'asfalto']);return}
 if(id!=='10_34'&&id!=='10_35')return
 const solidas=[...plantasSolidas('10_34'),...plantasSolidas('10_35')],cerca=(p,x,z,r)=>dentro(x,z,p)||p.some((a,i)=>{const b=p[(i+1)%p.length],u=b[0]-a[0],v=b[1]-a[1],t=max(0,min(1,((x-a[0])*u+(z-a[1])*v)/(u*u+v*v)));return hypot(a[0]+u*t-x,a[1]+v*t-z)<r})
 const [rampaA,rampaB]=faja(rampaH,3.6),rampa=[...rampaA,...rampaB]
 d[3]=d[3].filter(([x,z])=>!solidas.some(p=>cerca(p,x,z,1.6))&&!pisos.some(p=>cerca(p[2],x,z,.8))&&!enTramo(x,z,.9)&&!dentro(x,z,rampa))
 if(id!=='10_35')return
 // El catastro traía dos plazas de adoquín sobre todo el campus: queda prado, y encima lo que se pisa.
 d[2]=d[2].filter(([t,p])=>t!==5&&!(t===1&&dentro(p.reduce((s,q)=>s+q[0],0)/p.length,p.reduce((s,q)=>s+q[1],0)/p.length,pradoBajo)))
 // Los senderos de OSM dentro del campus ya son escaleras propias; con ellos se van sus bancas, que quedaban sobre los peldaños.
 d[2]=d[2].filter(([t,p])=>!(t===6&&p.some(([x,z])=>enTramo(x,z,2.5))&&p.every(([x,z])=>x>2525&&x<2681&&z>8735&&z<8965)))
 d[2].push([6,[[2571.9,8780.6],[2571.9,8776.2],[2575.8,8769.6],[2598.8,8748],[2603.6,8743.8]]])
 const g=p=>signo(p)<0?p:p.slice().reverse()
 d[2].push([1,g(pradoBajo)],[5,g(plazoletaSur)],[5,g(rampa),'asfalto'],[5,g([[2630.2,8921.9],[2637,8906],[2638.6,8921],[2640.4,8936],[2636,8941.6],[2631,8934]]),'asfalto'],[5,g([[2655.5,8950],[2652,8932.2],[2651.2,8912],[2655.9,8904.6],[2664.7,8902.5],[2669.4,8913.3],[2667.6,8927.4],[2666.5,8944.4],[2668,8954],[2661.8,8957.6]]),'recebo'],[8,caminoPlazoleta],[8,rampaSur])
 for(const a of arboles)if(!d[3].some(([x,z])=>hypot(x-a[0],z-a[1])<3))d[3].push([...a])
}
// Altura del piso propio sobre el terreno, para el peatón (lo consulta sedes.js).
export function pisoMuelle(x,z){
 if(x<2528||x>2670||z<8595||z>8912)return null
 let y=-1e9
 for(const [,c,p] of pisos)if(c>y&&dentro(x,z,p))y=c
 const t=enTramo(x,z);if(t)for(const e of ejes){const u=(x-e.a[0])*e.d[0]+(z-e.a[1])*e.d[1],v=(z-e.a[1])*e.d[0]-(x-e.a[0])*e.d[1];if(u>=0&&u<=e.l&&abs(v)<=e.w/2)y=max(y,cotaTramo(e,u))}
 const h=y-relieve(x,z);return h>-.4?h:null
}
export function huellasCentro(id){
 for(const c in predios)if(predios[c].some(p=>p[0]===id))return predios[c][0][0]===id?plantasSolidas(c):[]
}
export function murosInstitucionales(id,rect){
 if(!predios[id])return
 const muro=(a,b,g)=>rect((a[0]+b[0])/2,(a[1]+b[1])/2,hypot(b[0]-a[0],b[1]-a[1]),g,Math.atan2(b[1]-a[1],b[0]-a[0]),0,false)
 for(const [x0,z0,x1,z1] of antepechos)if(enCelda(id,(x0+x1)/2,(z0+z1)/2))muro([x0,z0],[x1,z1],.38)
 if(id==='11_34'){for(let i=1;i<muroV.length;i++)muro(muroV[i-1],muroV[i],.35);for(const [x,z] of [[2852.7,8456.2],[2855.4,8456.5],[2853.7,8448.5],[2856.4,8448.9]])rect(x,z,2.6,3,.13,0,false)}
 if(id==='11_31'){for(const l of rejaAm)for(let i=1;i<l.length;i++)muro(l[i-1],l[i],.25);muro([2908,7917.3],[2914.2,7913.3],.2)}
 if(id==='9_36')for(let i=1;i<rejaS.length;i++){const [a,b]=[rejaS[i-1],rejaS[i]],q=round(hypot(b[0]-a[0],b[1]-a[1])/5),m=t=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];if(i>1)muro(a,b,.4);else{muro(a,m(1/q),.4);muro(m(2/q),b,.4)}}
 if(id!=='10_35')return
 for(const [l,g] of [[muroPiedra,.5],[muroCircunvalar,.38],...faja(rampaH.slice(2),3.2).map(l=>[l,.12])])for(let i=1;i<l.length;i++)muro(l[i-1],l[i],g)
 for(const [u,r] of materas12){const [x,z]=en12(u,-.6);rect(x,z,r*1.7,r*1.7,0,0,false)}
 rect(2576.4,8842.6,.8,.8,0,0,false)
}

export function* dibujar(b,t,n,d,altura,T){
 if(!predios[t.id])return
 const k=piezas(Object.assign(taller(b,altura,T,n),{b,T}))
 if(t.id==='7_34'){yield* rosario(k);return}
 if(t.id==='8_34'){yield* granColombia(k);return}
 if(t.id==='9_36'){yield* laSalle(k);return}
 if(t.id==='11_31'){yield* america(k);return}
 if(t.id==='11_34'){yield* vivero(k);return}
 if(t.id==='10_34')yield* edificiosHI(k)
 else{yield* edificioE(k);yield* edificioA(k);yield* edificioB(k);yield* edificioF(k);yield* edificioG(k);yield* edificiosCD(k)}
 yield* suelos(k,t.id);yield* campus(k,t.id)
}
