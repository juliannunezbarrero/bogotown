// Norte oriental de la Autopista: San Andresito Norte con su patio, el Centro Comercial Puerto Norte, los parqueaderos de
// Full House, Autogermana y Tugó, y la gente, las motos y los puestos de la Calle 195. Las fachadas de la Autopista ya venían
// de fotos (edificiosFoto.js) y no se tocan. Huellas y pisos: norteOrientalDatos.js.
// De cerca el detalle va sólo en las caras que dan a la calle. Ni un material nuevo.
import {borde,centro,entre,herramientas} from './nacional.js'
import {tools} from './parquesSalitre.js'
import {explanada} from './predioPolicia.js'
import {cargarPagina} from './relieve.js'
import {instanciarAutos} from './autosQuietos.js'
import {autoReal} from './autosReales.js'
import {arrume} from './casasCalle.js'
import {sede,cara,caja,celdaDe,dibujarLote,palabra,frase,mover,placa,cinta,arco,disco} from './almacenesMarcas.js'
import {predios,pisosDe,plazas,baldio,lotes,cuadro,PA,PN} from './norteOrientalDatos.js'
import {puestos,motos} from './norteOrientalGente.js'
const {min,max,round,hypot,cos,sin,PI}=Math
const LAD='ladrilloFoto',granate='#7d3a34',ladrillo='#c98560',negro='#22252a',gris='#b8bab7'
export const parqueaderos=lotes
const S=sede({predios,pisos:pisosDe,lotes,nombre:'norteOriental',otras:[...new Set(puestos.concat(motos).map(celdaDe))],quitar:[...plazas.map(([p])=>p),baldio]})
export const celdasOriental=S.celdas,sustituye=S.sustituye,arboladoOnce=S.arboladoOnce
export async function prepararCelda(id){
 const [i,j]=id.split('_').map(Number)
 await Promise.all([-1,0,1].flatMap(a=>[-1,0,1].map(b=>cargarPagina(i*256+a*180,j*256-115+b*180).catch(()=>{})))) // al oriente se acaba el relieve
}
const nivelDe=(k,p)=>k.altura(...p)+.18,pieDe=(k,p)=>min(...p.map(q=>k.altura(...q)))-.4
// De lejos y a media distancia el piso va en triángulos grandes: de cerca lo parte explanada().
export function* piso(k,s,p,h,c,m='paving'){
 if(k.n===2){yield* explanada(s,p,h,c,m);return}
 const paso=k.n?40:80,cola=k.T.ShapeUtils.triangulateShape(p.map(q=>new k.T.Vector2(...q)),[]).map(t=>t.map(i=>p[i]))
 while(cola.length){
  const t=cola.pop(),l=t.map((a,i)=>hypot(a[0]-t[(i+1)%3][0],a[1]-t[(i+1)%3][1])),j=l.indexOf(max(...l))
  if(l[j]<=paso){s.ground(t,h,c,m);continue}
  const a=t[j],b=t[(j+1)%3],d=t[(j+2)%3],o=entre(a,b,.5);cola.push([a,o,d],[o,b,d])
 }
 yield
}
// ---------- Letreros, en trazos hechos mirando la foto ----------
// Egipcia ancha de Puerto Norte: palo grueso con remates planos.
const REMATES={P:[[0,0]],R:[[0,0],[1,0]],N:[[0,0],[0,1],[1,1]],U:[[0,1],[1,1]],T:[[.5,0]],I:[[0,0],[0,1]],M:[[0,0],[1,0]],A:[[0,0],[1,0]],L:[[0,1]]}
function egipcia(t,color,{w,h,g}){
 const l=[];let x=0
 for(const c of t){
  if(c===' '){x+=w*.7;continue}
  const p=palabra(c,color,{w,h,g,r:w*.34}),X=p.flatMap(q=>q[1].map(v=>v[0])),a=min(...X),W=max(...X)-a
  l.push(...mover(p,x-a,0));for(const [u,v] of REMATES[c]??[]){const m=x+(u===.5?W/2:u?W-g/2:g/2);l.push(placa(color,m-g*1.05,m+g*1.05,v?h-g*.5:0,v?h:g*.5))}
  x+=W+g*.95
 }
 return mover(l,-(x-g*.95)/2,0)
}
// Cifras de palo seco para las puertas numeradas.
const CIFRAS={1:[[.12,.78],[.42,1],[.42,0]],2:[...arco(.35,.68,.33,.32,170,-20,5),[.04,0],[.72,0]],3:[...arco(.33,.75,.3,.25,150,-80,5),...arco(.33,.27,.36,.27,80,-150,6)],4:[[.56,0],[.56,1],[.02,.3],[.78,.3]],5:[[.66,1],[.14,1],[.08,.56],...arco(.33,.32,.36,.32,100,-140,6)],6:[[.6,1],...arco(.35,.3,.33,.3,150,-190,8)],7:[[.02,1],[.7,1],[.26,0]]}
const numero=i=>[...palabra('N','#e9edf0',{w:.42,h:1,g:.17}).map(([c,p])=>[c,p.map(([x,y])=>[x-.85,y])]),...cinta(arco(-.32,.82,.1,.12,0,300,5),.08,true).map(p=>['#e9edf0',p]),...cinta(CIFRAS[i],.17).map(p=>['#e9edf0',p.map(([x,y])=>[x*.8+.12,y*.9+.05])])]
// Aviso de Puerto Norte: «CENTRO COMERCIAL» en celeste, la vela y el nombre en azul.
const letreroPuerto=n=>[
 placa('#7fb4d8',-9.9,-3.6,.12,.98),placa('#2a45b0',-1.1,9.9,.05,1.05),
 ...(n?[...mover(egipcia('PUERTO NORTE','#f1f1ec',{w:.6,h:.72,g:.2}),4.4,.2,1,1)]:[]),
 ...(n===2?[...mover(egipcia('CENTRO COMERCIAL','#eef1f0',{w:.26,h:.58,g:.1}),-6.75,.3,.9,1),['#2a45b0',[[-2.55,.3],[-1.95,.3],[-1.95,1]],1],['#c8433c',[[-2.75,.36],[-2.6,.36],[-2.1,1]],1],...cinta(arco(-2.3,.55,.52,.42,200,340,6),.07).map(p=>['#5a6fb8',p,1])]:[])]
// Oikos Storage: el techo negro a dos aguas y el nombre en minúsculas sobre amarillo.
const letreroOikos=n=>[placa('#e6e6e0',-2.1,2.1,0,2.9),['#e2cf2c',[[-2.1,.9],[2.1,1.5],[2.1,2.9],[-2.1,2.1]],1],
 ...(n===2?[...cinta([[-1.4,1.85],[-.35,2.32],[1.35,1.92]],.13).map(p=>['#24262a',p,2]),...mover(palabra('OIKOS','#24262a',{w:.2,h:.24,g:.07}),.78,1.55,1,2),...mover(frase('storage','#24262a',{w:.45,x:.38,g:.11,aire:.03}),0,.98,1,2),placa('#24262a',-1.4,1.4,.36,.68,2),...mover(palabra('MINIBODEGAS','#e6e6e0',{w:.12,h:.17,g:.04}),0,.44,1,3)]:[])]
// Escarapela de BMW en el poste de Autogermana.
const letreroBMW=()=>{const q=(c,a)=>[c,[[0,0],...arco(0,0,.62,.62,a,a+90,2)],3];return [...disco('#1d1f22',0,0,1,14,1),...disco('#e9ebec',0,0,.68,12,2),q('#3f8fd0',90),q('#3f8fd0',270)].map(([c,p,z])=>[c,p.map(([x,y])=>[x,y+1]),z])}

/** Bóveda de lámina sobre un vano: a→b el frente, d→c el fondo; r, la flecha. */
function boveda(k,[a,b,c,d],y,r,color,canto){
 const m=k.n===2?6:k.n?4:2,F=i=>{const t=i/m;return [t,r*sin(PI*t)]}
 for(let i=0;i<m;i++){
  const [s,g]=F(i),[t,h]=F(i+1)
  k.b.face('solid',[k.punto(entre(a,b,s),y+g),k.punto(entre(d,c,s),y+g),k.punto(entre(d,c,t),y+h),k.punto(entre(a,b,t),y+h)].reverse(),i%2?color:'#bfc1bd')
  if(k.n)for(const [p,q,e] of [[a,b,1],[d,c,0]]){const f=[k.punto(entre(p,q,s),y),k.punto(entre(p,q,s),y+g),k.punto(entre(p,q,t),y+h),k.punto(entre(p,q,t),y)];const l=g<.01?[f[0],f[2],f[3]]:h<.01?[f[0],f[1],f[3]]:f;k.b.face('solid',e?l:[...l].reverse(),canto)}
 }
}
// Con placa propia: la prueba revisa que nada se salga de ella.
export const letreros={puerto:letreroPuerto,oikos:letreroOikos}
const dibujos={
 // Nave de lámina azul del patio: abierta hacia los carros, con culata de ladrillo sobre la Calle 195.
 *2999250001(k){
  const p=predios[2999250001],y=nivelDe(k,PA(25,14)),c=centro(p),H=5.6,[A,B,C,D]=p
  for(const [a,b,m,col] of [[A,D,LAD,'#b5714f'],[B,C,'solid',gris]]){const f=cara(k,a,b,c,y);f.paño(0,f.W,-.8,H,col,0,m)}
  const f=cara(k,D,C,c,y);f.paño(0,f.W,-.8,H,'#5d6568',0);f.paño(0,f.W,3.6,H,'#2f62b0',.05);yield
  const q=[k.punto(A,y+H+.5),k.punto(D,y+H),k.punto(C,y+H),k.punto(B,y+H+.5)];k.b.face('solid',q,'#3767b5')
  if(k.n<2)return
  for(let i=0;i<8;i++){const u=i*f.W/8;f.paño(u+.35,u+f.W/8-.35,.1,3.2,i%3===1?'#8d9396':negro,.04);f.paño(u-.12,u+.12,-.2,3.6,'#d9dcdb',.08);for(const v of [.33,.66]){const a=entre(A,B,(i+v)/8),b=entre(D,C,(i+v)/8);k.b.face('solid',[k.punto(entre(a,b,.0),y+H+.52),k.punto(b,y+H+.03),k.punto(entre(b,entre(D,C,(i+v+.03)/8),1),y+H+.03),k.punto(entre(A,B,(i+v+.03)/8),y+H+.52)],'#2a549b')}}
  yield
 },
 // Carrera 21: ladrillo arriba, muro blanco con zócalo naranja y ventanas de marco verde.
 *2999250002(k){
  const p=predios[2999250002],y=nivelDe(k,PA(57,28.4)),pie=pieDe(k,p)-y,c=centro(p),H=7.4,verde='#3f9a4c'
  caja(k,p,y+pie,H-pie,'#b9674a','#c9ccca',LAD);yield
  const f=cara(k,p[3],p[2],c,y),W=f.W;f.paño(0,W,-.3,3.1,'#e4e4df',.06);f.paño(0,W,-.3,.55,'#e0962f',.1);if(!k.n)return
  f.paño(0,W,3.1,3.3,verde,.12);f.paño(.3,W-2.6,4.2,6.2,'#7f8f96',.06,'glass');for(const h of [4.05,6.2])f.paño(.2,W-2.5,h,h+.16,verde,.1)
  if(k.n<2)return
  for(let i=0;i<=4;i++)f.paño(.25+i*(W-2.9)/4,.33+i*(W-2.9)/4,4.1,6.3,verde,.12)
  for(const [a,b] of [[.7,2.4],[2.7,4.4],[4.7,6.2],[7.4,9]]){f.vidrio(a,b,.7,2.7,.12,'#3b474c');for(const u of [a-.08,b])f.paño(u,u+.08,.55,2.85,verde,.14);f.paño(a-.08,b+.08,2.7,2.85,verde,.14)}
  f.paño(W-1.5,W-.3,.05,2.7,verde,.12)
 },
 // ---------- Centro Comercial Puerto Norte ----------
 *2212505098(k){
  const p=predios[2212505098],[C,D,A,B]=p,y=nivelDe(k,PN(35,3)),pie=pieDe(k,p)-y,c=centro(p),H=7.6
  for(const [a,b] of [[A,B],[B,C],[C,D],[D,A]]){const f=cara(k,a,b,c,y);f.paño(0,f.W,pie,H,ladrillo,0,LAD)}
  k.piso(p,'#8f908c',()=>y+H-.5);yield
  // Ocho bóvedas, cuatro por costado, y el lomo del corredor central.
  for(let i=0;i<4;i++)for(const [s,t] of [[0,.43],[.57,1]]){const q=(u,v)=>entre(entre(A,B,u),entre(D,C,u),v),a=i/4+.012,b=(i+1)/4-.012;boveda(k,[q(a,s),q(b,s),q(b,t),q(a,t)],y+H-.35,1.9,'#aeb1ae',granate);if(i%2)yield}
  {const q=(u,v)=>entre(entre(A,B,u),entre(D,C,u),v);caja(k,[q(0,.44),q(1,.44),q(1,.56),q(0,.56)],y+H-.5,.7,'#6f716f','#777976')}
  const f=cara(k,A,B,c,y),W=f.W
  for(let i=0;i<=4;i++)f.paño(max(0,i*W/4-.45),min(W,i*W/4+.45),pie,H,granate,.12)
  yield
  // Balcón con el aviso, sobre las puertas 4 a 7.
  const a=30,b=58,m=(a+b)/2;f.caja(m,1.5,b-a,3,3.35,4.55,'#e3dfd3','#b9b4a8');f.logo(m,3.4,1.3,letreroPuerto,3.03)
  if(!k.n)return
  // Alero granate sobre ménsulas y sus ventanas.
  {const P=(u,s,h)=>k.punto(f.en(u,s),y+h),q=[P(a,0,7.7),P(a,3.2,6.9),P(b,3.2,6.9),P(b,0,7.7)];k.b.face('solid',q,'#6d302b');k.b.face('solid',[...q].reverse(),'#8a453d')}
  for(let i=0;i<4;i++){const u=a+3.5+i*7;f.vidrio(u-1.3,u+1.3,4.6,6.9,.06,'#55646a')}
  f.logo(8.5,4.35,.92,letreroOikos,.1);f.logo(17.9-3.6,4.35,.92,letreroOikos,.1);yield
  if(k.n<2)return
  for(let i=0;i<=8;i++){const u=a+.05+i*(b-a-.1)/8;k.rod(f.en(u,2.95),f.en(u,2.95),y+4.55,y+5.5,.03,negro);if(i<8)k.rod(f.en(u,.1),f.en(u,3.1),y+7.45,y+6.75,.07,granate)}
  for(const h of [5,5.5])k.rod(f.en(a,2.95),f.en(b,2.95),y+h,y+h,.03,negro)
  // Puertas numeradas y locales de radios y accesorios.
  const puertas=[4.4,13.2,24,34.2,43,51.5,60.5]
  for(const [i,u] of puertas.entries()){f.paño(u-1.7,u+1.7,0,2.75,'#17191b',.08);f.paño(u-1.8,u+1.8,2.75,3.35,'#3a7fb8',.14);f.logo(u,2.82,.46,()=>numero(i+1),.17);if(i<3)f.paño(u-1.7,u+1.7,3.35,4,granate,.1);if(i%3===2)yield}
  let j=0
  for(let u=1.3;u<W-2;u+=2.75){
   if(puertas.some(v=>Math.abs(v-u-1.1)<2.75))continue
   const e=u+2.2;j++;f.paño(u-.1,e+.1,.35,2.85,granate,.08)
   if(j%4===0){f.paño(u,e,.4,2.6,'#8c4a42',.11);continue}
   // Estantes con cajas y radios.
   f.paño(u,e,.5,2.55,'#2a2d31',.11)
   for(let r=0;r<3;r++)for(let q=0;q<4;q++){const s=u+.12+q*.5;f.paño(s,s+.4,.62+r*.62,1.05+r*.62,['#d9d9d4','#4b5560','#c9c4b8','#33507e','#9aa1a5'][(r*3+q*2+j)%5],.13)}
   if(j%2)f.paño(u-.05,e+.05,2.85,3.3,['#262a30','#5a3f8a','#8f3a33','#2f6f52'][j%4],.13)
   yield
  }
 },
 // Bodega de la Carrera 21: muro de piedra gris y lámina azul encima.
 *2212959771(k){
  const p=predios[2212959771],y=nivelDe(k,[-3733,-10040]),pie=pieDe(k,p)-y,c=[-3700,-10048],H=8.4
  caja(k,p,y+pie,H-pie-.6,'#a5a8a6','#a9aca6');yield
  const f=cara(k,p[4],p[5],c,y);f.paño(0,f.W,pie,3.6,'#a39d90',.06,LAD);f.paño(0,f.W,3.6,H,'#2f62b0',.05)
  if(k.n===2)for(let u=.6;u<f.W;u+=1.2)f.paño(u,u+.08,3.6,H,'#28559c',.08)
  for(const [a,b] of [[p[5],p[6]],[p[7],p[0]],[p[3],p[4]]]){const g=cara(k,a,b,c,y);g.paño(0,g.W,3.6,H-.6,'#9ea3a4',.03)}
 }
}
// ---------- Autogermana: astas con banderas y poste de la marca ----------
function* autogermana(k){
 const A=[-3957.6,-10289.6],B=[-3964.2,-10309.6],e=borde(A,B)
 for(let i=0;i<8;i++){
  const q=entre(A,B,i/7),y=k.altura(...q),r=[q[0]+e.ux*.75,q[1]+e.uz*.75];k.rod(q,q,y,y+7,.045,'#4b4f53');if(i%4===3)continue
  const f=[k.punto(q,y+4.2),k.punto(r,y+4),k.punto(r,y+6.7),k.punto(q,y+6.8)],c=['#3a78b5','#e6e8e8','#6b7076'][i%3];k.b.face('solid',f,c);k.b.face('solid',[...f].reverse(),c)
 }
 yield
 const q=[-3961.5,-10312.6],y=k.altura(...q)+.15,f=[[-3960.4,-10312.9],[-3962.6,-10312.2],[-3962.7,-10312.6],[-3960.5,-10313.3]]
 caja(k,f,y,5.6,'#e3e5e4');for(const [a,b,z] of [[f[0],f[1],1],[f[3],f[2],1]]){const g=cara(k,a,b,centro(f),y);g.logo(g.W/2,3.5,.82,letreroBMW,.03)}
}
// La Autopista pasa de cinco a seis carriles frente a Full House y entre los dos anchos quedaba pasto dentro de la calzada.
const empalmes=[[[-3900.3,-10107.4],[-3899.9,-10108.4],[-3900.1,-10112],[-3901.6,-10117],[-3903.2,-10116],[-3901.8,-10107]],[[-3910.2,-10104.3],[-3911.1,-10104.9],[-3913,-10108],[-3914.2,-10111.6],[-3911.4,-10111],[-3909.2,-10104.6]]]
const MOTOS=['boxer','crypton','pulsar','nmax'],TINTAS=[0x8c2226,0x1c1e22,0x2b4c86,0x55585c,0x1c1e22]
export function murosInstitucionales(id,rect){
 for(const [x,z,u,v] of puestos)if(celdaDe([x,z])===id)rect(x,z,1.5,.7,Math.atan2(v,u))
 for(const [x,z,a] of motos)if(celdaDe([x,z])===id)rect(x,z,.6,1.7,a)
}
export function* dibujar(b,t,n,_d,altura,T,mats){
 if(!celdasOriental.includes(t.id))return
 const k={...herramientas(b,altura,T),T,n},s=tools(b,altura,T,n)
 for(const [id,celda] of S.deId)if(celda===t.id){yield* dibujos[id](k);yield}
 for(const [p,c,m] of plazas)if(celdaDe(centro(p))===t.id)yield* piso(k,s,p,.2,c,m)
 if(t.id==='-15_-39')for(const p of empalmes)s.ground(p,.176,'#d4d6d8','road',true)
 if(celdaDe(centro(baldio))===t.id)yield* piso(k,s,baldio,.12,'#8d8b86','road')
 for(const l of lotes){
  for(const p of l.pisos)if(celdaDe(centro(p))===t.id)yield* piso(k,s,p,l.suelo,l.tono,'road')
  yield* dibujarLote(k,s,{...l,pisos:[],...(l.pisos.length?{}:{cajones:[]})},t.id,n===2?mats:null) // sin asfalto propio, sin rayas
 }
 if(n<2)return
 if(t.id==='-15_-40')yield* autogermana(k)
 for(const p of puestos)if(celdaDe(p)===t.id&&mats?.['carpinteria-calle']){arrume(b,p,.22,altura,T);yield}
 const m=motos.filter(q=>celdaDe(q)===t.id).map(([x,z,a],i)=>[x,z,a,.22,MOTOS[(i*3)%4],TINTAS[i%5],0]).filter(q=>autoReal(q[4],false))
 if(m.length&&b.g)yield* instanciarAutos(b,T,mats,altura,m,2,null,'Motos de San Andresito Norte')
}
