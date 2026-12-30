// Conjunto de la Carrera 9 con Calle 192, al suroccidente del paso a nivel: cinco torres de doce pisos sobre una
// plataforma con locales. El catastro lo trae como un solo predio y salía macizo a doce pisos.
// Las fachadas de las torres son las de conjuntosNovena.js, que viste también las que siguen en la misma hilera.
// Huellas y pisos: Catastro de Bogotá (CC BY 4.0). Color, ritmo de la fachada y orden de los locales,
// vistos desde la calle; las alturas y el arranque del volumen de tres pisos son estimados. Sin materiales nuevos.
import {centro,desde,herramientas,horario} from './nacional.js'
import {cara,dentro,lados,sede} from './almacenesMarcas.js'
import {local,matera,mesa,sombrilla,taller,trazar} from './cedritosLocales.js'
import {conjunto} from './conjuntosNovena.js'
const {abs,hypot,min}=Math
const LAD='ladrilloFoto',ladrillo='#f2a47a',crema='#e6d3a8',vidrio='#4a5a63',marco='#ece9df'
const PISOS=12

// Eje de cada hilera: los costados corren con él y los testeros lo cruzan.
const A=[-.888,.46],B=[-.982,.19]
export const torres={
 2999820001:[A,[[-2556.1,-10120.9],[-2571.2,-10113.1],[-2569.7,-10110.2],[-2570.7,-10109.7],[-2566.3,-10100.7],[-2565.2,-10101.3],[-2563.7,-10098.4],[-2552.8,-10103.9],[-2548.5,-10106.2],[-2550,-10109.1],[-2548.8,-10109.7],[-2553.4,-10118.6],[-2554.5,-10118]]],
 2999820002:[A,[[-2573.6,-10111.9],[-2588.8,-10104.1],[-2587.2,-10101.1],[-2588.4,-10100.6],[-2583.9,-10091.7],[-2582.7,-10092.3],[-2581.2,-10089.4],[-2570.3,-10095],[-2566,-10097.2],[-2567.5,-10100.1],[-2566.3,-10100.7],[-2570.9,-10109.6],[-2572,-10109]]],
 2999820003:[A,[[-2591,-10102.7],[-2606.3,-10095.1],[-2604.8,-10092.1],[-2605.9,-10091.5],[-2601.4,-10082.7],[-2600.2,-10083.3],[-2598.7,-10080.3],[-2587.8,-10085.9],[-2583.5,-10088.2],[-2585,-10091.1],[-2583.9,-10091.7],[-2588.4,-10100.5],[-2589.6,-10099.9]]],
 2999820005:[B,[[-2631.7,-10133.6],[-2631.5,-10132.1],[-2633.8,-10131.6],[-2631.2,-10117.6],[-2628.8,-10118],[-2628.5,-10116.5],[-2608.5,-10120.3],[-2608.8,-10121.8],[-2606.4,-10122.3],[-2609.1,-10136.3],[-2611.5,-10135.9],[-2611.7,-10137.4],[-2626.8,-10134.8]]],
 2999820006:[B,[[-2656.5,-10128.9],[-2656.2,-10127.4],[-2658.6,-10126.9],[-2655.9,-10112.9],[-2653.6,-10113.3],[-2653.3,-10111.8],[-2633.3,-10115.6],[-2633.6,-10117.1],[-2631.2,-10117.6],[-2633.8,-10131.6],[-2636.2,-10131.2],[-2636.5,-10132.7]]]
}
export const plataforma={
 2999820007:[3,[[-2606.4,-10122.3],[-2578.3,-10133.9],[-2581.9,-10143.3],[-2611.7,-10137.4],[-2611.5,-10135.9],[-2609.1,-10136.3]]],
 2999820008:[1,[[-2567.2,-10146.2],[-2581.9,-10143.3],[-2578.3,-10133.9],[-2606.4,-10122.3],[-2595.4,-10100.7],[-2591.1,-10102.9],[-2589.6,-10099.9],[-2587.2,-10101.1],[-2588.8,-10104.1],[-2573.6,-10111.9],[-2572,-10109],[-2569.7,-10110.2],[-2571.3,-10113.1],[-2554.7,-10121.6]]]
}
export const original=2214684174
// Terraza del café sobre la Carrera 9.
export const terraza=[[-2564,-10139.9],[-2559.9,-10131.9],[-2557.6,-10133],[-2561.7,-10141]]
const extras={2999820010:terraza}
const de=o=>Object.fromEntries(Object.entries(o).map(([id,[,p]])=>[id,p]))
export const predios={[original]:null,...de(torres),...de(plataforma),...extras}
const S=sede({predios,pisos:{...Object.fromEntries(Object.keys(torres).map(id=>[id,PISOS])),2999820007:3,2999820008:1,2999820010:1},lotes:[],nombre:'torresKepler'})
export const celdasKepler=[...new Set([...S.celdas,'-10_-39'])],sustituye=S.sustituye
export function arboladoOnce(id,d){S.arboladoOnce(id,d)}

const afuera=e=>desde(e,e.largo/2,.8)
const tapado=(e,lista)=>{const p=afuera(e);return lista.some(r=>dentro(r,...p))}
const huellas=Object.values(torres).map(([,p])=>p)

// Frente de la 192, de la Carrera 9 hacia el occidente: u va en metros desde la esquina.
const frente192=[[-2567.2,-10146.2],[-2611.7,-10137.4]],LOCAL=3.1,BAJO=5,ALTO=13
/** Locales en su orden: [desde, hasta, oficio, aviso, [fondo, letra], marco]. El que no lleva nombre a la vista no lo inventa;
 *  la cadena sin logo dibujado dice su oficio, como en el resto del juego. */
export const negocios=[
 [.5,4.4,'drogueria','Droguería',['#2b6fb0','#ffffff'],'#c9ccca'],
 [4.8,8.9,'rapida','EL PORTAL',['#33261f','#f1e6d0'],'#2c2e30'],
 [9.3,12.1,'cafe','Café de origen',['#dcc3dc','#4a2f3c'],'#dcc3dc'],
 [12.3,16.1,'mercado','',['#e8743c'],'#e8743c'],
 [16.2,20.2,'mercado','',['#e8743c'],'#e8743c'],
 [20.6,24.1,'carnes','',['#1e1f21'],'#1e1f21'],
 [24.2,27.6,'carnes','',['#1e1f21'],'#1e1f21'],
 [28,31,'mercado','',['#d98a9a'],'#e9e4e2'],
 [32,34.6,'mercado','',['#d98a9a'],'#e9e4e2'],
 [35.4,38.9,'juguetes','SORPRESAS',['#2b2c30','#cfe6ff'],'#8a8d8f']
]
function* locales(k,F){
 const L=F.W,y0=F.y+.12,P=(s,y,o)=>k.punto(F.en(L-s,o),y0+y),q={b:k.b,n:k.n,P,Q:P},t=taller(q,.1)
 for(const [i,[u,v,oficio,aviso,par,marco]] of negocios.entries()){
  local(q,{s0:L-v,s1:L-u,y:0,o:.1,oficio,aviso,par,semilla:2999820+i,alto:aviso?2.3:2.6,tab:.6,marco})
  if(!aviso)t.r(L-v,L-u,2.6,2.95,par[0],.05)
  if(k.n===2)yield
 }
 // D1: caja roja con la D blanca y el 1 sobre su disco amarillo.
 const a=L-32.05,z=L-30.95,m=(a+z)/2;t.r(a,z,0,2.95,'#e9e4e2',.06);t.r(a,z,1.5,2.95,'#d3212c',.2)
 if(k.n===2){
  const w=trazar('D',{g:.24});for(const p of w.q)k.b.face('solid',p.map(([x,h])=>P(m+.16+(w.ancho/2-x)*.72,1.85+h*.72,.312)),'#ffffff')
  t.ovalo(m-.26,2.42,.21,.21,'#f3c62f',.216);t.r(m-.3,m-.23,2.29,2.55,'#d3212c',.222);t.p([[m-.23,2.55],[m-.23,2.47],[m-.15,2.41],[m-.15,2.47]],'#d3212c',.222)
 }
 // Portón del parqueadero.
 F.paño(39.3,43.2,.05,3,'#3d4043',.06)
 if(k.n===2){for(let h=.2;h<2.95;h+=.25)F.paño(39.3,43.2,h,h+.09,'#b4b8ba',.1);for(const u of [39.3,41.2,43.1])F.paño(u,u+.1,.05,3,'#b4b8ba',.12)}
 yield
}
const volado=(k,F,u,v,h0,h1,s,c,m='solid')=>k.prisma([F.en(u,0),F.en(v,0),F.en(v,s),F.en(u,s)],F.y+h0,h1-h0,c,c,m)
const baranda=(k,F,u,v,h,s)=>{for(const d of [.35,.65,.95])F.paño(u,v,h+d,h+d+.05,'#a9adae',s);for(let a=u;a<=v;a+=2)F.paño(a,a+.05,h,h+1,'#8f9394',s)}
// Los antepechos de las dos calles se encuentran en la esquina: s metros afuera de ambas fachadas.
const esquinaVolada=(F,D,s)=>{const [x,z]=F.en(0,s),[X,Z]=D.en(0,s),f=F.e,d=D.e,t=((X-x)*d.uz-(Z-z)*d.ux)/(f.ux*d.uz-f.uz*d.ux);return [x+f.ux*t,z+f.uz*t]}
const antepecho=(k,F,D,G,v,piel)=>{
 k.prisma([G.en(0,0),G.en(v,0),G.en(v,1.2),esquinaVolada(F,D,1.2)],F.y+LOCAL,BAJO-LOCAL,ladrillo,ladrillo,piel)
 if(k.n===2){const C=cara(k,esquinaVolada(F,D,1.15),G.en(v,1.15),G.en(v/2,-9),F.y);baranda(k,C,0,C.W,BAJO,0)}
}
/** Volumen de tres pisos sobre los locales: torre de la escalera, dos balcones con su ventanal y remate volado. */
function* alto(k,F,piel){
 const f=(u,v,h0,h1,c,z=.02,m='solid')=>F.paño(u,v,h0,h1,c,z,m)
 f(15,28,LOCAL,ALTO,ladrillo,.02,piel);f(28,43.2,LOCAL,ALTO,crema);f(43.2,F.W,0,ALTO,ladrillo,.02,piel)
 k.prisma([F.en(15,.06),F.en(20.5,.06),F.en(20.5,-6),F.en(15,-6)],F.y+LOCAL,16-LOCAL,ladrillo,'#a7a59d',piel)
 volado(k,F,20.5,F.W,10.8,ALTO,1.3,ladrillo,piel)
 volado(k,F,43.2,F.W,LOCAL,10.8,1.3,ladrillo,piel)
 for(const h of [LOCAL,7]){
  volado(k,F,20.5,37,h,h+1,1.2,crema)
  if(k.n)f(28,35.6,h+1,h+3.6,vidrio,.06,k.n===2?'glass':'solid')
  if(k.n===2){for(let u=28;u<36;u+=1.9)f(u-.04,u+.04,h+1,h+3.6,marco,.09);baranda(k,F,20.5,37,h+1,1.18)}
 }
 if(k.n===2){
  const P=(s,y,o)=>k.punto(F.en(F.W-s,o),F.y+y),t=taller({b:k.b,n:2,P,Q:P},.08)
  for(const h of [5.3,9.1,13]){t.ovalo(F.W-17.7,h,.6,.6,'#8d8f8e');t.ovalo(F.W-17.7,h,.5,.5,'#5d6163',.01)}
 }
 yield
}
function* base(k,id){
 const [pisos,r]=plataforma[id],q=horario(r),y=min(...q.map(p=>k.altura(...p))),H=pisos>1?ALTO:BAJO,piel=k.n===2?LAD:'solid',otras=Object.entries(plataforma).filter(([i])=>i!==id).map(([,[,p]])=>p)
 const F=cara(k,...frente192,centro(plataforma[2999820007][1]),y),enFrente=e=>[e.a,e.q].every(p=>abs((p[0]-frente192[0][0])*F.e.uz-(p[1]-frente192[0][1])*F.e.ux)<.3)
 const D9=cara(k,frente192[0],[-2554.7,-10121.6],centro(plataforma[2999820008][1]),y)
 for(const e of lados(q)){
  const L=e.largo
  if(enFrente(e)){
   k.paño(e,0,L,y-.5,LOCAL+.5,'#6f655c')
   if(pisos>1)yield* alto(k,F,piel)
   else{antepecho(k,F,D9,F,15,piel);yield* locales(k,F)}
   continue
  }
  if(tapado(e,huellas)||pisos<2&&tapado(e,otras))continue
  if(pisos<2&&L>8){
   // Hacia la Carrera 9: muro ciego junto a la esquina y vidrieras el resto, bajo el mismo antepecho.
   const D=cara(k,frente192[0],hypot(e.a[0]-frente192[0][0],e.a[1]-frente192[0][1])<1?e.q:e.a,centro(q),y),esquina=hypot(D.en(0)[0]-frente192[0][0],D.en(0)[1]-frente192[0][1])<1&&abs(D.W-L)<1
   k.paño(e,0,L,y-.5,LOCAL+.5,'#6f655c')
   if(esquina){
    antepecho(k,F,D,D,L,piel);D.paño(.05,6,0,LOCAL,crema,.03)
    if(k.n===2){for(let u=6.4;u+2.6<L;u+=2.9)D.paño(u,u+2.6,.15,2.9,vidrio,.03,'glass')}
   }else k.paño(e,0,L,y+LOCAL,BAJO-LOCAL,ladrillo,piel)
  }else k.paño(e,0,L,y-.5,H+.5,ladrillo,piel)
  yield
 }
 k.piso(q,'#b7a596',()=>y+H-.4)
 yield
}
function* cafe(k){
 const y=min(...terraza.map(p=>k.altura(...p))),F=cara(k,terraza[0],terraza[1],[-2570,-10132],y),P=(s,h,o)=>k.punto(F.en(s,o),y+h),q={b:k.b,n:k.n,P,Q:P}
 for(const s of [2,4.5,7]){if(k.n===2)mesa(q,s,1.15);if(k.n)sombrilla(q,s,1.15,'#c9b48c',1.15)}
 for(const s of [1.3,4.5,7.7])matera(q,s,2.3,2.5,.4,.55)
 yield
}
export function* dibujar(b,t,n,_d,altura,T){
 if(!celdasKepler.includes(t.id))return
 const k={...herramientas(b,altura,T),n}
 const huellas=Object.fromEntries(Object.entries(torres).map(([id,[,p]])=>[id,horario(p)]))
 // Las dos torres del occidente dan a la 192 con dos hileras de balcones; las demás, con ventanales.
 for(const id in torres)yield* conjunto(k,huellas[id],PISOS,'kepler',Object.keys(huellas).filter(i=>i!==id).map(i=>huellas[i]),e=>id>2999820004&&e.ux>.7&&'keplerBalcon')
 yield* cafe(k)
 for(const id in plataforma)if(S.deId.get(+id)===t.id)yield* base(k,id)
}
