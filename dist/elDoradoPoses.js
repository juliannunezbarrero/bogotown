// Poses de la gente de El Dorado. Módulo puro: recibe la posición de reposo de los
// 17 huesos y devuelve las matrices de cada fotograma y el punto exacto donde cada
// mano agarra. Brazos y piernas se resuelven con cinemática inversa: el pie que
// apoya queda quieto en el piso y la maleta puede pedir la mano sin tanteos.
// El modelo mira a +Z, la izquierda es +X y el reposo tiene los brazos a 50°.
const {PI,sin,cos,min,max,hypot,atan2,floor,sqrt,abs}=Math
const G=PI/180
// Índices de huesos: 17 del modelo y 6 virtuales que doblan dedos y pulgar.
export const PELVIS=0,LUMBAR=1,TORAX=2,CUELLO=3,CABEZA=4,BRAZO=[5,8],PIERNA=[11,14],HUESOS=23,DEDOS=17
const PADRE=[-1,0,1,2,3,2,5,6,2,8,9,0,11,12,0,14,15]
// --- Vectores y matrices de 3×3 por filas --------------------------------------
const sum=(a,b,k=1)=>[a[0]+b[0]*k,a[1]+b[1]*k,a[2]+b[2]*k],pro=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2]
const cruz=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],uni=a=>{const l=hypot(...a)||1;return [a[0]/l,a[1]/l,a[2]/l]}
const orto=(a,d)=>uni(sum(a,d,-pro(a,d)))
const mul=(a,b)=>{const r=Array(9);for(let i=0;i<3;i++)for(let j=0;j<3;j++)r[i*3+j]=a[i*3]*b[j]+a[i*3+1]*b[3+j]+a[i*3+2]*b[6+j];return r}
const apl=(m,v)=>[m[0]*v[0]+m[1]*v[1]+m[2]*v[2],m[3]*v[0]+m[4]*v[1]+m[5]*v[2],m[6]*v[0]+m[7]*v[1]+m[8]*v[2]]
const eje=(e,a)=>{const c=cos(a),s=sin(a),t=1-c,[x,y,z]=e;return [t*x*x+c,t*x*y-s*z,t*x*z+s*y,t*x*y+s*z,t*y*y+c,t*y*z-s*x,t*x*z-s*y,t*y*z+s*x,t*z*z+c]}
// Giro (inclinación al frente, giro a la izquierda, ladeo), en radianes.
const giro=([x,y,z])=>mul(eje([0,1,0],y),mul(eje([1,0,0],x),eje([0,0,1],z)))
// Marco con primer eje d y segundo f; llevarlo del reposo a la pose da la rotación.
const marco=(d,f)=>{const n=cruz(d,f);return [d[0],f[0],n[0],d[1],f[1],n[1],d[2],f[2],n[2]]}
const llevar=(d0,f0,d,f)=>{const a=marco(d,f),b=marco(d0,f0);return mul(a,[b[0],b[3],b[6],b[1],b[4],b[7],b[2],b[5],b[8]])}
const mezcla=(a,b,t)=>a+(b-a)*t,suave=(a,b,x)=>{const t=max(0,min(1,(x-a)/(b-a)));return t*t*(3-2*t)}
const D0=k=>[k*.6428,-.766,0],P0=k=>[-k*.766,-.6428,0] // dedos y palma en reposo

// Agarre: centro del puño a partir de la muñeca, en largos de mano de 16,5 cm.
export const AGARRE=[.066,.043]
// --- Marcha --------------------------------------------------------------------
// f: fase 0..1, 0 es el talón izquierdo tocando el piso. Todo en metros de una
// pierna de 75,6 cm. La zancada es un ciclo completo, o sea dos pasos.
const pie=(f,o)=>{
 f-=floor(f)
 const {L,apoyo:s,medio}=o,talon=.05,punta=.165,h=.097,alza=o.alza*G,cae=o.cae*G,plano=s*.6
 const enTalon=a=>[-talon+talon*cos(a)-h*sin(a),talon*sin(a)+h*cos(a),-a],enPunta=b=>[punta-punta*cos(b)+h*sin(b),punta*sin(b)+h*cos(b),b]
 let q
 if(f<.08)q=enTalon(cae*(1-suave(0,.08,f)))
 else if(f<plano)q=[0,h,0]
 else if(f<s)q=enPunta(alza*((f-plano)/(s-plano))**1.7)
 else{
  const u=(f-s)/(1-s),a=enPunta(alza),b=enTalon(cae),t=u*u*(3-2*u)*.8+u*.2
  return {z:mezcla(a[0],b[0]+L,t)-L*(f-medio),y:mezcla(a[1],b[1],suave(0,.72,u))+o.vuelo*sin(PI*u),p:u<.55?mezcla(alza,0,suave(0,.55,u)):-cae*suave(.55,.92,u)}
 }
 return {z:q[0]-L*(f-medio),y:q[1],p:q[2]}
}
const PASEO={L:1.18,apoyo:.62,medio:.335,alza:46,cae:20,vuelo:.018,alto:.821,bote:.018,braceo:21}
const CALMA={L:.84,apoyo:.68,medio:.35,alza:30,cae:11,vuelo:.008,alto:.820,bote:.008,braceo:11}
const CARRERA={L:2.05,apoyo:.36,medio:.17,alza:52,cae:9,vuelo:.17,alto:.775,bote:-.03,braceo:40}
function andar(f,o=PASEO){
 const a=f*2*PI,lado=cos(2*PI*(f-.31)),A=o.braceo*G,corre=o===CARRERA
 const brazo=(s)=>{const g=.07+A*s,e=corre?1.45+.25*s:.34+.22*max(0,s);const l=corre?[.27,.255]:[.273,.257]
  return {m:[corre?-.02:.07,-l[0]*cos(g)-l[1]*cos(g+e),l[0]*sin(g)+l[1]*sin(g+e)],polo:[.35,-.1,-1]}}
 return {marcha:o,pelvis:[.017*lado,o.alto+o.bote*cos(4*PI*(f-.30)),0],rp:[.045+(corre?.12:0),-.085*cos(a),-.035*lado],lumbar:[.012+(corre?.05:0),.05*cos(a),.02*lado],torax:[.01,.09*cos(a),.018*lado],
  cuello:[-.02-(corre?.08:0),-.03*cos(a),0],cabeza:[-.02-(corre?.06:0),-.028*cos(a),0],
  I:pie(f,o),D:pie(f+.5,o),bi:brazo(-cos(a)),bd:brazo(cos(a))}
}
// --- Parado y sentado ----------------------------------------------------------
// carga -1..1: a qué pierna va el peso.
const parado=(f,carga=0,{sep=0}={})=>{
 const a=f*2*PI,w=carga+.35*sin(a),r=.010*sin(a*2)
 return {pelvis:[.03*w,.846-.006*abs(w)-.004,-.004],rp:[.0,.02*sin(a),.05*w],lumbar:[-.01+r*.6,0,-.05*w],torax:[.012+r,-.02*sin(a),-.03*w],cuello:[.02,0,.01*w],cabeza:[.01-r,.10*sin(a+.6),.02*w],
  I:{x:.092+sep,z:.012+.05*max(0,-carga),y:.097,p:0,g:.16},D:{x:.092+sep,z:-.012+.05*max(0,carga),y:.097,p:0,g:.16},
  bi:{m:[.055,-.497,.045+.006*sin(a)],polo:[.45,0,-1]},bd:{m:[.055,-.497,.04-.006*sin(a)],polo:[.45,0,-1]}}
}
const sentado=(f)=>{const a=f*2*PI
 return {silla:1,pelvis:[0,.545,0],rp:[-.10,0,0],lumbar:[.05,0,0],torax:[.04+.008*sin(a*2),0,0],cuello:[.02,0,0],cabeza:[.02,.14*sin(a),0],
  I:{x:.105,z:.40,y:.097,p:0,g:.10},D:{x:.10,z:.36,y:.097,p:0,g:.12},
  bi:{m:[-.05,-.40,.27],palma:[0,-1,-.1],dedos:[-.3,-.25,1],polo:[.6,-.2,-1]},bd:{m:[-.05,-.40,.25],palma:[0,-1,-.1],dedos:[-.3,-.25,1],polo:[.6,-.2,-1]}}}
// --- Brazos con oficio. dx crece hacia afuera del hombro ------------------------
const MANO={
 celular:(a)=>({m:[-.11,-.235+.004*sin(a),.275],dedos:[-.42,.72,.42],palma:[-.2,.42,-.88],polo:[.35,-1,-.25],puño:.42,pulgar:.5}),
 manija2:(a=0)=>({m:[.075,-.455,-.085],dedos:[0,-1,-.12],palma:[0,.12,-1],polo:[.7,0,-.7],puño:1}),
 lado:(a=0)=>({m:[.115,-.455,.03],dedos:[.04,-1,.03],palma:[-1,-.04,0],polo:[.5,0,-1],puño:1}),
 cruz:(a,d)=>({m:[-.275,d?-.315:-.265,d?.150:.185],dedos:[-1,.10,d?-.05:-.18],palma:[-.1,0,-1],polo:[.55,-1,.05],puño:.3}),
 junto:(d)=>({m:[-.155,-.455,.165+(d?0:.028)],dedos:[-.7,-.7,.12],palma:[-.1,.1,-1],polo:[1,0,-.5],puño:.35}),
 taza:(s,a)=>({m:[mezcla(-.02,-.135,s),mezcla(-.27,-.045,s),mezcla(.265,.215,s)],dedos:[-.25-.35*s,.12+.15*s,.95-.2*s],palma:[-1,.05,-.25],polo:[.5,-1,-.1],puño:.62,pulgar:.3}),
 correa:(a)=>({m:[-.075,-.115,.150],dedos:[-.35,.85,-.1],palma:[-.25,.05,-1],polo:[.55,-1,0],puño:1})
}
const guion=(f,pares)=>{ // valor por tramos suaves: [[fase,valor],...] cíclico
 for(let i=0;i<pares.length;i++){const [a,v]=pares[i],[b,w]=i+1<pares.length?pares[i+1]:[pares[0][0]+1,pares[0][1]];if(f>=a&&f<b)return mezcla(v,w,suave(a,b,f))}
 return pares[0][1]
}
const con=(p,...q)=>Object.assign(p,...q),mas=(a,b)=>a.map((e,i)=>e+(b[i]??0))
const jalar=(f)=>{const a=f*2*PI
 // El hombro derecho va atrás y el brazo casi fijo: la maleta tira de él.
 return {m:[.055,-.405+.005*cos(a*2),-.300+.010*cos(a)],dedos:[0,-.86,-.5],palma:[-.12,.5,-.86],polo:[.8,-.1,-.55],puño:1}}
// --- Tabla de animaciones: n fotogramas, seg segundos por vuelta ----------------
// Las de marcha llevan zancada y avanzan con la distancia recorrida, no con el reloj.
const T={
 // Marchas
 anda:{n:24,z:PASEO,f:f=>andar(f)},
 jala:{n:24,z:PASEO,f:f=>{const p=andar(f);p.bd=jalar(f);p.torax=mas(p.torax,[.03,-.13,.02]);p.cabeza=mas(p.cabeza,[-.02,.10,0]);return p}},
 empuja:{n:24,z:PASEO,f:f=>{const p=andar(f);p.bd=con(MANO.lado(),{m:[.125,-.45,.055+.006*cos(f*2*PI)]});p.torax=mas(p.torax,[0,.02,.015]);return p}},
 morral:{n:24,z:PASEO,f:f=>{const p=andar(f);p.bd=MANO.correa(0);p.torax=mas(p.torax,[.05,0,0]);return p}},
 andaCel:{n:24,z:PASEO,f:f=>{const p=andar(f);p.bi=MANO.celular(f*4*PI);p.cabeza=mas(p.cabeza,[.33,.04,0]);p.cuello=mas(p.cuello,[.1,0,0]);return p}},
 jalaCel:{n:24,z:PASEO,f:f=>{const p=T.jala.f(f);p.bi=MANO.celular(f*4*PI);p.cabeza=mas(p.cabeza,[.33,-.06,0]);p.cuello=mas(p.cuello,[.1,0,0]);return p}},
 andaCafe:{n:24,z:PASEO,f:f=>{const p=andar(f);p.bd=MANO.taza(.05+.02*cos(f*4*PI));return p}},
 andaMano:{n:24,z:CALMA,f:f=>{const p=andar(f,CALMA);p.bi={m:[.125,-.47,.03+.02*cos(f*2*PI)],dedos:[.12,-1,.05],palma:[-.2,-.05,-1],polo:[.5,0,-1],puño:.7};p.cabeza=mas(p.cabeza,[.05,.10,0]);return p}},
 andaNino:{n:24,z:PASEO,f:f=>{const p=andar(f);p.bd={m:[.205,-.275,.05+.02*cos(f*2*PI)],dedos:[.35,.9,.1],palma:[-.2,.1,1],polo:[.6,-1,-.3],puño:.7};return p}},
 lento:{n:24,z:CALMA,f:f=>{const p=andar(f,CALMA);p.rp=mas(p.rp,[.03,0,0]);p.lumbar=mas(p.lumbar,[.10,0,0]);p.torax=mas(p.torax,[.13,0,0]);p.cuello=mas(p.cuello,[-.06,0,0]);p.cabeza=mas(p.cabeza,[-.12,0,0]);return p}},
 lentoJala:{n:24,z:CALMA,f:f=>{const p=T.lento.f(f);p.bd=jalar(f);p.torax=mas(p.torax,[0,-.12,.02]);return p}},
 corre:{n:24,z:CARRERA,f:f=>andar(f,CARRERA)},
 // Quietos
 quieto:{n:16,seg:6,f:f=>parado(f,.4)},
 quieto2:{n:16,seg:7,f:f=>{const p=parado(f,-.9);p.bi={m:[.045,-.44,.055],dedos:[-.15,-1,.1],polo:[.9,0,-.7],puño:.4};return p}}, // mano al bolsillo
 espera:{n:16,seg:6.5,f:f=>{const p=parado(f,.8);p.bi=MANO.junto(0);p.bd=MANO.junto(1);return p}},
 brazos:{n:16,seg:7,f:f=>{const p=parado(f,-.7);p.bi=MANO.cruz(f,0);p.bd=MANO.cruz(f,1);return p}},
 celular:{n:16,seg:7,f:f=>{const p=parado(f,.6);p.bi=MANO.celular(f*8*PI);p.cuello=[.16,0,0];p.cabeza=[.30+.02*sin(f*2*PI),.06,0];return p}},
 celManija:{n:12,seg:7,f:f=>{const p=T.celular.f(f);p.bd=MANO.manija2();return p}},
 celLado:{n:12,seg:7,f:f=>{const p=T.celular.f(f);p.bd=MANO.lado();return p}},
 manija:{n:16,seg:6.2,f:f=>{const p=parado(f,-.5);p.bd=MANO.manija2();return p}},
 lado:{n:16,seg:6.8,f:f=>{const p=parado(f,-.5);p.bd=MANO.lado();return p}},
 escala:{n:8,seg:6,f:f=>{const p=parado(f,-.2);p.bd={m:[.05,-.40,-.285],dedos:[0,-.92,-.4],palma:[0,.4,-.92],polo:[.8,0,-.6],puño:1};p.torax=mas(p.torax,[.02,-.12,0]);return p}},
 // Bajando, el peldaño de atrás queda más alto y el codo se dobla.
 escalaB:{n:8,seg:6,f:f=>{const p=T.escala.f(f);p.bd=con(p.bd,{m:[.06,-.265,-.285]});return p}},
 habla:{n:24,seg:4.2,f:f=>{const a=f*2*PI,p=parado(f,.5)
  p.bd={m:[-.02+.05*sin(a),-.27+.075*sin(a*2),.285+.03*cos(a*3)],dedos:[-.35+.3*sin(a),.25+.25*sin(a*2),.9],palma:[-.75,.6,-.1],polo:[.5,-1,-.3],puño:.25}
  p.bi={m:[-.03,-.335+.04*sin(a*2+1.4),.225],dedos:[-.45,.1,.9],palma:[-.7,.7,0],polo:[.6,-1,-.4],puño:.3};p.cabeza=[.04+.05*sin(a*3),.10*sin(a),.05*sin(a*2)];p.torax=mas(p.torax,[.02,.05*sin(a),0]);return p}},
 habla2:{n:24,seg:5,f:f=>{const a=f*2*PI,p=parado(f,-.7),s=suave(.05,.2,f)-suave(.62,.8,f)
  p.bi={m:[mezcla(.055,.03,s)+.04*s*sin(a*3),mezcla(-.49,-.21,s)+.04*s*sin(a*4),mezcla(.045,.30,s)],dedos:[-.2*s,mezcla(-1,.55,s),mezcla(.05,.8,s)],palma:[-1,.3*s,-.1],polo:[.5,-1,-.4],puño:.3}
  p.cabeza=[.02+.06*sin(a*2),-.08*sin(a),-.06*sin(a)];return p}},
 escucha:{n:16,seg:5.4,f:f=>{const a=f*2*PI,p=parado(f,.9);p.bi=MANO.junto(0);p.bd=MANO.junto(1);p.cabeza=[.05+.07*max(0,sin(a*3))*(f<.5?1:.2),.03*sin(a),.07];return p}},
 tablero:{n:16,seg:8,f:f=>{const a=f*2*PI,p=parado(f,.7);p.cuello=[-.14,0,0];p.cabeza=[-.24+.05*sin(a*2),.22*sin(a),0];p.torax=mas(p.torax,[-.05,0,0]);return p}},
 cafe:{n:24,seg:9,f:f=>{const s=guion(f,[[0,0],[.42,0],[.52,1],[.62,1],[.74,0]]),p=parado(f,-.6);p.bd=MANO.taza(s);p.cabeza=mas(p.cabeza,[-.10*s,0,0]);return p}},
 saluda:{n:20,seg:1.5,f:f=>{const a=f*2*PI,p=parado(0,.5);p.bd={m:[.11+.075*sin(a),.235-.012*cos(a*2),.13],dedos:[.28*sin(a),1,-.05],palma:[0,.05,1],polo:[1,-.6,-.1],puño:.05};p.torax=mas(p.torax,[-.03,.03,-.03]);p.cabeza=[-.04,0,.04];return p}},
 abrazo:{n:16,seg:3.4,f:f=>{const a=f*2*PI,p=parado(0,0);p.pelvis=[-.08+.010*sin(a),.842,.03];p.I.x=.015;p.D.x=.165;p.rp=[.06,0,.02*sin(a)];p.lumbar=[.05,0,0];p.torax=[.07,.05*sin(a),.02*sin(a)]
  p.bd={m:[-.20,.02,.325],dedos:[-.9,.05,.25],palma:[-.2,-.1,-1],polo:[1,-.55,0],puño:.2};p.bi={m:[-.02,-.135+.015*sin(a*2),.335],dedos:[-.9,.1,.2],palma:[-.2,0,-1],polo:[1,-.8,0],puño:.2};p.cuello=[.06,.05,.02];p.cabeza=[.12,.16,-.06];return p}},
 cartel:{n:12,seg:6,f:f=>{const p=parado(f,.5),b=.006*sin(f*2*PI),m=()=>({m:[-.005,-.285+b,.255],dedos:[-.15,.75,.6],palma:[-1,.1,.1],polo:[.6,-1,-.3],puño:.8});p.bi=m();p.bd=m();return p}},
 tableta:{n:12,seg:6,f:f=>{const p=parado(f,-.4),b=.005*sin(f*2*PI),m=()=>({m:[-.085,-.255+b,.27],dedos:[-.12,.8,.5],palma:[-1,.15,.05],polo:[.55,-1,-.3],puño:.75});p.bi=m();p.bd=m();return p}},
 graba:{n:12,seg:5,f:f=>{const a=f*2*PI,p=parado(f,.3);p.bd={m:[-.13+.006*sin(a),.045,.345],dedos:[-.25,.95,.15],palma:[-.55,.1,-.85],polo:[.6,-1,0],puño:.42,pulgar:.5};p.cabeza=[-.02,-.03,0];return p}},
 flores:{n:12,seg:6,f:f=>{const p=parado(f,.6);p.bd=con(MANO.taza(0),{m:[-.06,-.265,.225],puño:.9});return p}},
 globos:{n:12,seg:6,f:f=>{const a=f*2*PI,p=parado(f,-.5);p.bd={m:[.03,-.165+.02*sin(a),.235],dedos:[-.1,.45,.9],palma:[-1,0,0],polo:[.5,-1,-.2],puño:1};return p}},
 hombros:{n:12,seg:6,f:f=>{const p=parado(f,.2),m=()=>({m:[-.095,-.235,.175],dedos:[-.55,.45,-.1],palma:[-.35,-.1,-1],polo:[.7,-1,0],puño:.75});p.bi=m();p.bd=m();p.torax=mas(p.torax,[.03,0,0]);return p}},
 aupado:{n:12,seg:5,f:f=>{const a=f*2*PI,p=sentado(f);p.silla=0;p.pelvis=[0,.60,0];p.rp=[-.05,0,0];p.I={x:.10,z:.225,y:.27+.012*sin(a),p:.25,g:.06};p.D={x:.10,z:.225,y:.27-.012*sin(a),p:.25,g:.06}
  const m=()=>({m:[-.075,-.22,.20],dedos:[-.3,-.5,.8],palma:[-.2,-1,-.2],polo:[1,-.4,-.4],puño:.3});p.bi=m();p.bd=m();p.cabeza=[.06,.3*sin(a),0];return p}},
 mano:{n:12,seg:6,f:f=>{const p=parado(f,.6);p.bi={m:[.125,-.47,.03],dedos:[.12,-1,.05],palma:[-.2,-.05,-1],polo:[.5,0,-1],puño:.7};return p}},
 manoNino:{n:16,seg:4,f:f=>{const a=f*2*PI,p=parado(f,sin(a)*.9);p.bd={m:[.205,-.275,.05],dedos:[.35,.9,.1],palma:[-.2,.1,1],polo:[.6,-1,-.3],puño:.7};p.cabeza=[-.08,.35*sin(a),0];return p}},
 toca:{n:20,seg:3.6,f:f=>{const a=f*2*PI,p=parado(f,.4);p.bd={m:[-.07+.05*sin(a),-.12+.05*sin(a*2),.36+.035*max(0,sin(a*4))],dedos:[-.1,.35,.95],palma:[-.3,-.85,.3],polo:[.6,-1,-.2],puño:.55};p.cabeza=[.18,.05*sin(a),0];return p}},
 atiende:{n:20,seg:4.6,f:f=>{const a=f*2*PI,p=parado(f,.2),m=k=>({m:[-.06,-.275+.012*sin(a*9+k*2),.30+.01*sin(a*7+k)],dedos:[-.25,-.1,1],palma:[0,-1,0],polo:[.7,-1,-.4],puño:.35});p.bi=m(0);p.bd=m(1);p.cabeza=[guion(f,[[0,.24],[.45,.24],[.55,-.02],[.9,-.02]]),.06*sin(a),0];return p}},
 guardia:{n:16,seg:8,f:f=>{const p=parado(f,0,{sep:.045});p.bi={m:[-.165,-.44,-.135],dedos:[-1,-.35,0],palma:[0,0,-1],polo:[1,.1,-.6],puño:.3};p.bd={m:[-.16,-.455,-.165],dedos:[-1,-.35,0],palma:[0,0,-1],polo:[1,.1,-.6],puño:.6};p.cabeza=[-.02,.5*sin(f*2*PI),0];return p}},
 sentado:{n:12,seg:7,f:f=>sentado(f)},
 sentadoCel:{n:12,seg:7,f:f=>{const p=sentado(f);p.bi=con(MANO.celular(f*8*PI),{m:[-.11,-.27,.245]});p.cuello=[.18,0,0];p.cabeza=[.30,.05,0];p.torax=mas(p.torax,[.06,0,0]);return p}},
 sentadoHabla:{n:20,seg:4.4,f:f=>{const a=f*2*PI,p=sentado(f);p.bd=con(T.habla.f(f).bd,{});p.cabeza=[.03+.05*sin(a*3),.2*sin(a),0];return p}},
 // Baúl y carro
 carga:{n:24,seg:3,f:f=>{const s=guion(f,[[0,1],[.12,1],[.5,0],[.62,0],[.95,1]]),p=parado(0,0,{sep:.05});p.pelvis=[0,mezcla(.80,.63,s),mezcla(-.02,-.17,s)];p.rp=[mezcla(.10,.62,s),0,0];p.lumbar=[mezcla(.04,.28,s),0,0];p.torax=[mezcla(.02,.16,s),0,0];p.cuello=[-.12*s,0,0];p.cabeza=[-.15*s+.1,0,0]
  const m=()=>({m:[-.05,mezcla(-.26,-.47,s),mezcla(.36,.17,s)],dedos:[-.1,-.8,.5],palma:[-1,0,0],polo:[.8,-.2,-1],puño:.9});p.bi=m();p.bd=m();return p}},
 sube:{n:8,seg:2.6,f:f=>{const s=.5-.5*cos(f*2*PI),p=parado(0,0);p.pelvis=[0,mezcla(.80,.60,s),-.06*s];p.rp=[.32*s,0,0];p.lumbar=[.2*s,0,0];p.torax=[.12*s,0,0];p.cabeza=[.2*s,0,.1*s];p.I.z=.16*s;p.bd={m:[.02,-.12,.33],dedos:[0,.2,1],palma:[-.3,-1,0],polo:[.6,-1,0],puño:.7};return p}},
 agachado:{n:4,seg:1.4,f:f=>{const a=f*2*PI,p=parado(0,0);p.pelvis=[0,.40,-.12];p.rp=[.45,0,0];p.lumbar=[.32,0,0];p.torax=[.22,0,0];p.cuello=[.15,0,0];p.cabeza=[.25+.03*sin(a*2),0,0];p.I={x:.13,z:.10,y:.097,p:0,g:.2};p.D={x:.13,z:-.10,y:.13,p:.45,g:.15}
  const m=k=>({m:[-.075,.13+.01*sin(a+k),.09],dedos:[-.5,.7,-.5],palma:[-.6,-.5,-.4],polo:[.5,-.4,1],puño:.3});p.bi=m(0);p.bd=m(1);return p}},
 tendido:{n:1,seg:1,f:()=>({pelvis:[0,.13,-.1],rp:[-PI/2,0,0],lumbar:[.04,.05,0],torax:[.02,.05,0],cuello:[0,.1,0],cabeza:[0,.5,0],rodilla:[.6,.7,.4],
  I:{x:.16,z:.60,y:.10,p:-1.2,g:.3},D:{x:.10,z:.66,y:.10,p:-1.25,g:.4},bi:{m:[.24,.0,.42],dedos:[.3,-.05,1],palma:[0,-1,0],polo:[1,0,0]},bd:{m:[.36,-.02,-.12],dedos:[.8,0,-.5],palma:[0,1,0],polo:[1,0,1]}})}
}
export const ANIM=T
export const inicio={};let filas=0;for(const [k,q] of Object.entries(T)){inicio[k]=filas;filas+=q.n}
export const FILAS=filas

// Reposo: 17 posiciones [x,y,z] en el orden de PADRE. Devuelve por fotograma las 23
// matrices de piel (tres filas de cuatro) y el agarre de cada mano.
export function* hornear(reposo){
 const P=reposo,kp=(hypot(...sum(P[11],P[12],-1))+hypot(...sum(P[12],P[13],-1)))/.7564,kb=(hypot(...sum(P[5],P[6],-1))+hypot(...sum(P[6],P[7],-1)))/.5305
 const km=kb,tob=P[13][1],hy=P[0][1]
 const datos=new Float32Array(HUESOS*3*FILAS*4)
 // Agarre izquierdo y derecho: punto, dirección de los dedos y normal de la palma.
 const manos=new Float32Array(FILAS*18),torax=new Float32Array(FILAS*12)
 const R=Array(HUESOS),O=Array(HUESOS)
 for(const [nombre,q] of Object.entries(T))for(let i=0;i<q.n;i++){
  if(i%8===0)yield
  const p=q.f(i/q.n),fila=inicio[nombre]+i
  const alto=p.silla?p.pelvis[1]:nombre==='tendido'?p.pelvis[1]:hy+(p.pelvis[1]-.854)*kp
  O[0]=[p.pelvis[0]*kp,alto,p.pelvis[2]*kp];R[0]=giro(p.rp)
  const hijo=(h,g)=>{const a=PADRE[h];O[h]=sum(O[a],apl(R[a],sum(P[h],P[a],-1)));R[h]=g?mul(R[a],giro(g)):R[a]}
  hijo(1,p.lumbar);hijo(2,p.torax);hijo(3,p.cuello);hijo(4,p.cabeza)
  // Dos segmentos hacia un punto, con la articulación hacia el polo.
  const extremidad=(h,meta,polo,f0)=>{
   const S=O[h],d1=sum(P[h+1],P[h],-1),d2=sum(P[h+2],P[h+1],-1),a=hypot(...d1),b=hypot(...d2)
   let v=sum(meta,S,-1),l=hypot(...v);const dir=uni(v);l=max(abs(a-b)+.01,min((a+b)*.9985,l))
   const x=(a*a-b*b+l*l)/(2*l),alto=sqrt(max(0,a*a-x*x)),pp=orto(polo,dir)
   const E=sum(sum(S,dir,x),pp,alto),W=sum(S,dir,l),u=uni(sum(E,S,-1)),e=uni(sum(W,E,-1)),n=[-pp[0],-pp[1],-pp[2]]
   const u0=uni(d1),e0=uni(d2)
   R[h]=llevar(u0,orto(f0,u0),u,orto(n,u));R[h+1]=llevar(e0,orto(f0,e0),e,orto(n,e));O[h+1]=E;O[h+2]=W
   return e
  }
  for(const [j,k] of [[0,1],[1,-1]]){
   // Piernas: tobillo en el piso, rodilla al frente.
   const h=PIERNA[j],q=j?p.D:p.I;O[h]=sum(O[0],apl(R[0],sum(P[h],P[0],-1)))
   const x=(q.x!==undefined?q.x*kp:abs(P[h+2][0])*.86)*k,g=(q.g??.10)*k
   extremidad(h,[x,p.silla||nombre==='tendido'||nombre==='aupado'?q.y*(tob/.097):tob+(q.y-.097)*kp,q.z*kp],p.rodilla?[k*p.rodilla[0],p.rodilla[1],p.rodilla[2]]:[k*(p.silla?.12:.16),.1,1],[0,0,-1])
   R[h+2]=giro([q.p,g,0])
   // Brazos: muñeca medida desde el hombro.
   const b=BRAZO[j],w=j?p.bd:p.bi;O[b]=sum(O[2],apl(R[2],sum(P[b],P[2],-1)))
   const esp=v=>[v[0]*k,v[1],v[2]],e=extremidad(b,sum(O[b],[w.m[0]*k*kb,w.m[1]*kb,w.m[2]*kb]),esp(w.polo),[0,0,1])
   const dedos=w.dedos?uni(esp(w.dedos)):e,palma=orto(esp(w.palma??[-1,0,-.25]),dedos)
   R[b+2]=llevar(D0(k),P0(k),dedos,palma)
   // La mitad del giro de la muñeca la hace el antebrazo, como en un brazo real.
   const natural=orto(apl(R[b+1],P0(k)),e),quiere=orto(sum(palma,dedos,-.001),e),t=atan2(pro(cruz(natural,quiere),e),pro(natural,quiere))
   R[b+1]=mul(eje(e,t*.55),R[b+1])
   // Dedos: nudillos, puntas y pulgar se cierran según el puño.
   const c=w.puño??.18,D=DEDOS+j*3,W0=P[b+2],enMano=(x,p,z)=>sum(sum(sum(W0,D0(k),x*km),P0(k),p*km),[0,0,1],z*km),lat=cruz(D0(k),P0(k))
   const cadena=(h,pivote,padre,g)=>{O[h]=sum(O[padre.h],apl(R[padre.h],sum(pivote,padre.p,-1)));R[h]=mul(R[padre.h],g)}
   const n1=enMano(.074,.013,0),n2=enMano(.110,.022,0),n3=enMano(.030,.018,.030)
   cadena(D,n1,{h:b+2,p:W0},eje(lat,1.32*c));cadena(D+1,n2,{h:D,p:n1},eje(lat,1.55*c))
   const t2=(w.pulgar??c);cadena(D+2,n3,{h:b+2,p:W0},mul(eje(D0(k),-k*.55*t2),eje(lat,.45*t2)))
   const A=sum(sum(O[b+2],dedos,AGARRE[0]*km),palma,AGARRE[1]*km),o=fila*18+j*9
   for(let r=0;r<3;r++){manos[o+r]=A[r];manos[o+3+r]=dedos[r];manos[o+6+r]=palma[r]}
   P[D]=n1;P[D+1]=n2;P[D+2]=n3
  }
  for(let h=0;h<HUESOS;h++){
   const g=R[h],c=apl(g,P[h]),o=(fila*HUESOS+h)*12
   for(let r=0;r<3;r++){datos[o+r*4]=g[r*3];datos[o+r*4+1]=g[r*3+1];datos[o+r*4+2]=g[r*3+2];datos[o+r*4+3]=O[h][r]-c[r]}
  }
  torax.set([O[2][0],O[2][1],O[2][2],...R[2]],fila*12)
 }
 return {datos,manos,torax,kp,kb}
}
// Metros que avanza el cuerpo en un ciclo de la marcha, para un modelo de escala 1.
export const zancada=(anim,kp)=>T[anim].z.L*kp

// Reparte la mano entre palma, dedos, puntas y pulgar. Cambia a los huesos virtuales
// sin tocar los pesos: P son las posiciones de reposo de los 17 huesos.
export function pielManos(pos,idx,pes,n,reposo,kb){
 const I=new Uint8Array(n*4),W=new Float32Array(n*4)
 for(let i=0;i<n;i++){
  for(let j=0;j<4;j++){I[i*4+j]=idx.getComponent(i,j);W[i*4+j]=pes.getComponent(i,j)}
  for(const [m,k,D] of [[7,1,DEDOS],[10,-1,DEDOS+3]])for(let j=0;j<4;j++){
   if(I[i*4+j]!==m||W[i*4+j]<.5)continue
   const v=[pos.getX(i)-reposo[m][0],pos.getY(i)-reposo[m][1],pos.getZ(i)-reposo[m][2]],x=pro(v,D0(k))/kb,z=v[2]/kb
   // El pulgar sale por delante; los demás dedos pasan de los nudillos.
   const pulgar=z>.030+max(0,x-.06)*.05&&x<.098&&x>.018
   if(pulgar){const t=suave(.022,.05,x);cortar(i,j,D+2,t)}
   else if(x>.064){const t=suave(.064,.084,x),s=suave(.100,.118,x);if(s>0)cortar(i,j,D+1,s,D);else cortar(i,j,D,t)}
  }
 }
 // Pasa la fracción t del peso j a otro hueso, usando la ranura más floja.
 function cortar(i,j,h,t,resto){
  const o=i*4;if(resto!==undefined)I[o+j]=resto
  if(t>=.999){I[o+j]=h;return}
  if(t<=.001)return
  let l=-1;for(let r=0;r<4;r++)if(r!==j&&(l<0||W[o+r]<W[o+l]))l=r
  const w=W[o+j]+W[o+l];I[o+l]=h;W[o+l]=w*t;W[o+j]=w*(1-t)
 }
 return {I,W}
}
