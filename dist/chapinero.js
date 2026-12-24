// Chapinero. Huellas métricas del catastro original y geometría de fachada.
import {sustituye as enTrece} from './chapineroTrece.js'
import {sustituye as en63} from './calle63.js'
const lourdesId=2219161142
// Las demás casas de la Zona G están en zonaG.js.
const casasG=[1619923453,1429406118]
const casasQuinta=[862967250,2138493389,804526090,94278959,66171919,282542627,584114078,1467189196]
const sustituciones={'2_13':[lourdesId],'4_11':casasG,'2_10':casasQuinta}
export const sectoresChapinero=['1_13','2_13','2_15','3_15','4_11','2_10']
export function sustituye(id,sector){return sustituciones[sector]?.includes(id)??false}

const cantera='#dcc9a7',piedra='#c6af8c',moldura='#ebd5ad',oscuro='#292628'
const teja='#865548',vidrio='#3b4643',verde='#425542',madera='#725045'
const ant=Math.atan2(-.296,.955)
const borde=(a,b)=>{
 const l=Math.hypot(b[0]-a[0],b[1]-a[1])
 return {a,l,dx:(b[0]-a[0])/l,dz:(b[1]-a[1])/l}
}
const punto=(e,u,v=0)=>[e.a[0]+e.dx*u+e.dz*v,e.a[1]+e.dz*u-e.dx*v]
const cruz=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
const centro=p=>p.reduce(([u,v],[x,z])=>[u+x/p.length,v+z/p.length],[0,0])
const distancia=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1])
const area=p=>p.reduce((s,q,i)=>s+cruz([0,0],q,p[(i+1)%p.length]),0)
const antihorario=p=>area(p)>0?p:[...p].reverse()
const bordes=p=>antihorario(p).map((q,i,a)=>borde(q,a[(i+1)%a.length])).filter(e=>e.l>.07)
function frente(p,calle){
 return bordes(p).filter(e=>e.l>2).sort((a,b)=>valor(a)-valor(b))[0]
 function valor(e){
  const medio=punto(e,e.l/2)
  const hacia=(calle[0]-medio[0])*e.dz-(calle[1]-medio[1])*e.dx
  return distancia(medio,calle)-.32*Math.min(e.l,16)+(hacia>0?0:30)
 }
}
function utiles(b,altura,T){
 const p=([x,z],y)=>[x,y-altura(x,z),z]
 const suelo=(q,h=0)=>altura(...q)+h
 function poligono(q,y,c,m='solid'){
  const indices=T.ShapeUtils.triangulateShape(q.map(([x,z])=>new T.Vector2(x,z)),[])
  for(const k of indices){
   const tri=k.map(i=>q[i]); if(area(tri)>0)tri.reverse()
   b.face(m,tri.map(r=>p(r,y(r))),c,tri.flatMap(([x,z])=>[(x%64)/2,(z%64)/2]))
  }
 }
 function paño(e,q,v,c,m='solid'){
  const puntos=area(q)>0?[...q].reverse():q
  b.face(m,puntos.map(([x,y])=>p(punto(e,x,v),y)),c,puntos.flatMap(([x,y])=>[x/2,y/2]))
 }
 function banda(e,u,y,w,h,v,c,m='solid'){
  if(w>0&&h>0)paño(e,[[u,y],[u+w,y],[u+w,y+h],[u,y+h]],v,c,m)
 }
 function barra(e,u,v,y,w,h,d,c,m='solid'){
  const [x,z]=punto(e,u,v)
  b.box(m,c,x,y+h/2-altura(x,z),z,w,h,d,Math.atan2(e.dz,e.dx))
 }
 function varilla(e,a,q,v,g,c){
  b.rod('solid',c,p(punto(e,a[0],v),a[1]),p(punto(e,q[0],v),q[1]),g,g,5)
 }
 function muro(e,techo,c){
  const n=Math.ceil(e.l/4)
  for(let i=0;i<n;i++){
   const a=punto(e,e.l*i/n),q=punto(e,e.l*(i+1)/n)
   b.face('solid',[[q[0],-.35,q[1]],[a[0],-.35,a[1]],p(a,techo(a)),p(q,techo(q))],c)
  }
 }
 return {b,p,suelo,poligono,paño,banda,barra,varilla,muro}
}

function ojiva(k,e,u,y,w,h,arco,v,tinte,detalle){
 const res=detalle?10:5,r=w/2,t=y+h-arco
 if(tinte)k.banda(e,u-r,y,w,h-arco,v,tinte)
 const zapata=(x,s)=>[u+x*r,t+arco*(1-Math.abs(x)**1.65)*s]
 for(let i=0;i<res;i++){
  const a=i/res,b=(i+1)/res
  for(const lado of [-1,1]){
   const q=[zapata(lado*a,1),zapata(lado*b,1),[u,t]]
   if(lado<0)q.reverse()
   if(tinte)k.paño(e,q,v,tinte)
   k.varilla(e,zapata(lado*a,1),zapata(lado*b,1),v+.035,w*.048,moldura)
  }
 }
 for(const s of [-1,1])k.varilla(e,[u+s*r,y],[u+s*r,t],v+.035,w*.048,moldura)
}
function roseton(k,e,u,y,v,n){
 const r=2.35,pasos=n===2?32:16
 const circ=(a,r)=>[u+Math.cos(a)*r,y+Math.sin(a)*r]
 for(let i=0;i<pasos;i++){
  const a=i*Math.PI*2/pasos,q=(i+1)*Math.PI*2/pasos
  k.paño(e,[[u,y],circ(a,r),circ(q,r)],v,i%4===0?'#4e5951':'#262d32')
  for(const f of [1,.85])k.varilla(e,circ(a,r*f),circ(q,r*f),v+.075,.086,moldura)
 }
 if(n)for(let i=0;i<12;i++){
  const a=i*Math.PI/6
  k.varilla(e,circ(a,.19),circ(a,r*.765),v+.09,.056,moldura)
  k.varilla(e,circ(a-.104,r*.54),circ(a+.15,r*.74),v+.10,.045,moldura)
  k.varilla(e,circ(a+.104,r*.54),circ(a-.15,r*.74),v+.10,.045,moldura)
 }
}
function volumen(k,p,y,h,c){
 for(const e of bordes(p))k.banda(e,0,y,e.l,h,0,c)
 k.poligono(p,()=>y+h,c)
}
function flecha(k,centro,y,r,h,c,n){
 const punta=k.p(centro,y+h),pasos=n?8:4
 for(let i=0;i<pasos;i++){
  const a=(i+.5)*2*Math.PI/pasos,q=(i+1.5)*2*Math.PI/pasos
  const base=(ang)=>k.p([centro[0]+Math.cos(ang)*r,centro[1]+Math.sin(ang)*r],y)
  k.b.face('solid',[base(q),base(a),punta],i%2?c:moldura)
 }
}
function cubierta(k,e,u0,u1,v0,v1,y,h,n,c=teja){
 const medio=(v0+v1)/2
 const suelo=(u,v,a)=>k.p(punto(e,u,v),y+a)
 const lado=(v)=>[suelo(u0,v,0),suelo(u1,v,0),suelo(u1,medio,h),suelo(u0,medio,h)]
 const cara=lado(v0);k.b.face('solid',cara,c)
 const reverso=lado(v1);k.b.face('solid',reverso.reverse(),c)
 k.b.face('solid',[suelo(u0,v0,0),suelo(u0,medio,h),suelo(u0,v1,0)],piedra)
 k.b.face('solid',[suelo(u1,v1,0),suelo(u1,medio,h),suelo(u1,v0,0)],piedra)
 if(n)for(let u=u0+1;u<u1;u+=n===2?1.04:2.6){
  for(const v of [v0,v1])k.b.rod('solid','#9c6d57',suelo(u,v,.012),suelo(u,medio,h+.012),.029,.025,4)
 }
}
function* basilica(k,p,n){
 // x local recorre la nave de la portada a la cabecera. La capilla anexa
 // ocupa la franja septentrional al fondo de la huella unificada.
 const e={a:[403,3217.8],l:92,dx:Math.cos(ant),dz:Math.sin(ant)}
 const q=(u,v)=>punto(e,u,-v)
 const y=k.suelo(q(7,6),.48)
 const rect=(a,b,c,d)=>[q(a,c),q(b,c),q(b,d),q(a,d)]
 const cara=(u,v,w)=>borde(q(u,w),q(u,v))
 const pin=(u,v,base,r,h,c)=>flecha(k,q(u,v),y+base,r,h,c,n)
 for(const f of bordes(p))k.muro(f,()=>y+5.55,piedra)
 k.poligono(p,()=>y+5.55,piedra)
 const pisos=[[-.025,8.5,0,12.5,43],[8.5,61.2,-2,15.2,21.5],[8.5,59.6,-6.3,21.2,13.15],
  [38.4,47.2,-11.6,26.85,17.45],[62.5,90.6,-10.8,13.95,10.8],[57,90.5,21.7,27.7,9.25]]
 for(const [a,b,c,d,h] of pisos){
  volumen(k,rect(a,b,c,d),y+4.98,h-4.98,cantera)
  if(h<40)cubierta(k,e,a,b,-d,-c,y+h,h>18?6.1:h>14?4.4:2.7,n)
  yield
 }

 const f=cara(-.06,0,12.5)
 const zocalo=[.38,1.12,8.55,14.2,25.6,36.15,39.1,42.45]
 for(const h of zocalo)k.barra(f,f.l/2,.11,y+h,12.72,.36,.5,moldura)
 ojiva(k,f,6.25,y+.21,5.85,8.45,2.5,.15,oscuro,n)
 if(n){
  for(const s of [-1,1]){
   ojiva(k,f,6.25,y+.45,5.85+s*.77,8.5+s*.9,2.65+s*.21,.21+s*.017,null,n)
  }
  k.banda(f,3.66,y+.22,5.18,4.9,.29,'#40332e')
  for(let u=3.92;u<8.8;u+=.34)k.banda(f,u,y+.28,.03,4.79,.306,'#887162')
  k.banda(f,6.18,y+.22,.14,5.2,.322,piedra)
 }
 roseton(k,f,6.25,y+13.7,.18,n)
 for(let i=0;i<3;i++){
  const u=2.42+i*3.82
  ojiva(k,f,u,y+19.3,2.58,15.1,2.75,.19,'#2b3032',n)
  if(n)for(const du of [-.35,.35])k.banda(f,u+du,y+19.6,.095,11.85,.235,moldura)
  if(n===2)for(let h=20.05;h<27;h+=.43)k.banda(f,u-1.12,y+h,2.24,.048,.238,'#746650')
 }
 for(let i=0;i<8;i++){
  const u=.72+i*1.57
  ojiva(k,f,u,y+39.95,.67,1.94,.67,.125,'#7d6d5b',0)
 }
 for(const u of [.05,8.5])for(const v of [.02,12.5]){
  yield
  volumen(k,rect(u-.53,u+.52,v-.55,v+.55),y+.1,45.15,piedra)
  for(const h of [8,15.1,26,36.2,41.8])volumen(k,rect(u-.7,u+.7,v-.69,v+.69),y+h,.39,moldura)
  pin(u,v,44.95,1.05,5.35,piedra)
 }
 pin(4.35,6.25,43.04,.365,7.15,piedra)
 if(n){
  for(const u of [.05,8.5])for(const v of [.02,12.5]){
   for(const [h,r,w] of [[42.35,.62,1.75],[44.65,.49,1.45],[46.35,.38,1.08]]){
    volumen(k,rect(u-r,u+r,v-r,v+r),y+h,.26,moldura)
    for(const du of [-w*.42,w*.42])pin(u+du,v,h+.22,r*.39,1.1,piedra)
   }
   pin(u,v,49.45,.3,1.84,piedra)
   yield
  }
  for(const [u,v] of [[4.37,.35],[4.37,12.16],[8.09,6.25],[-.22,6.25]]){
   const altura=45.45
   volumen(k,rect(u-.49,u+.49,v-.46,v+.46),y+41.87,3.62,piedra)
   pin(u,v,altura,.56,3.51,cantera)
  }
  for(let u=1.12;u<=11.6;u+=1.74){
   const base=39.19
   k.barra(f,u,.23,y+base,.16,3.26,.3,moldura)
   k.varilla(f,[u-.49,y+41.99],[u,y+42.73],.27,.068,piedra)
   k.varilla(f,[u,y+42.73],[u+.49,y+41.99],.27,.068,piedra)
  }
 }
 if(n===2){
  yield
  // Hiladas interrumpidas por vanos. La tracería queda por delante
  // del paño liso y dentro del ancho del primer arco exterior.
  for(let h=1.3;h<38.9;h+=.51){
   const largo=h<9.6?2.16:h>18.4&&h<35.3?.78:12.26
   k.banda(f,.12,y+h,largo,.022,.073,'#b7a38b')
   if(largo<3)k.banda(f,f.l-largo-.12,y+h,largo,.022,.073,'#b7a38b')
   else for(let u=(Math.round(h*2)%2)*.56+.63;u<12.28;u+=1.12)
    k.banda(f,u,y+h,.018,.49,.074,'#cdb99d')
  }
  for(let i=0;i<3;i++){
   yield
   const u=2.42+i*3.82
   for(const du of [-1.67,1.67]){
    k.varilla(f,[u+du,y+18.2],[u+du,y+33.8],.24,.085,moldura)
    k.varilla(f,[u+du,y+33.8],[u,y+36.3],.24,.11,moldura)
   }
   for(const du of [-.44,.44]){
    const borde=[u+du,y+30.6]
    k.varilla(f,[u+du,y+20.7],borde,.27,.068,moldura)
    k.varilla(f,borde,[u,y+33.5],.27,.068,moldura)
    k.varilla(f,borde,[u+du*.35,y+32.25],.29,.058,moldura)
   }
  }
 }
 if(n)for(const v of [0,12.5])for(let u=2.18;u<7.1;u+=2.12)pin(u,v,43,.34,1.67,piedra)
 yield

 for(const lado of [-1,1]){
  const exterior=lado<0?-6.4:21.35
  const lateral=lado<0?borde(q(58,exterior),q(8.5,exterior)):borde(q(8.5,exterior),q(58,exterior))
  const alto=lado<0?borde(q(59.9,-2.03),q(8.5,-2.03)):borde(q(8.5,15.22),q(59.9,15.22))
  for(let i=0;i<7;i++){
   const u=(i+.5)*lateral.l/7
   ojiva(k,lateral,u,y+3.23,2.13,7.65,1.65,.14,'#4b4c4b',n)
   ojiva(k,alto,(i+.5)*alto.l/7,y+14.2,1.55,5.18,1.1,.11,'#3e4946',n)
   if(n){
    k.banda(lateral,u-.045,y+3.24,.09,6.0,.19,moldura)
    k.barra(lateral,u-3.05,.24,y+.12,.86,14.3,1.04,piedra)
    flecha(k,punto(lateral,u-3.05,.28),y+14.4,.65,3.16,cantera,n)
   }
   yield
  }
  for(const h of [1.05,2.05,11.5,12.65])k.banda(lateral,0,y+h,lateral.l,.19,.16,moldura)
 }
 const alas=[cara(8.43,-6.37,-.02),cara(8.43,12.5,21.12)]
 for(const ala of alas){
  ojiva(k,ala,ala.l/2,y+.22,2.98,7.25,1.92,.13,oscuro,n)
  for(const u of [.28,ala.l-.32]){
   k.barra(ala,u,.33,y+.13,1.17,15.3,1.15,piedra)
   flecha(k,punto(ala,u,.34),y+15.43,.77,4.2,cantera,n)
  }
 }
 for(const u of [38.7,47.1])for(const v of [-10.7,25.8])pin(u,v,17.45,.94,6.6,piedra)
 // Escalinata frontal. Los tres peldaños siguen el desnivel de cada lado.
 for(const [u,v,l,w] of [[-1.27,6.25,2.57,14.25],[7.79,-3.2,1.54,6.9],[7.79,17.65,1.54,8.15]]){
  for(let i=0;i<3;i++){
   const q0=q(u+i*.32,v),base=k.suelo(q0,.115*i)
   const ruta=borde(q(u,v+w/2),q(u,v-w/2))
   k.barra(ruta,w/2,-i*.32,base-.14,w-.18*i,.255,l-.51*i,piedra)
  }
 }
}

const casas={
 1619923453:['#a66d56','#77564e',7.1,2.6,[1056,2590],'terraza'],
 1429406118:['#c8b9a3','#806052',6.25,2.35,[1057,2575],'bistro'],
 862967250:['#b97853','#815345',7.1,3.1,[460,2508],'pub'],
 2138493389:['#c8b49a','#8f5c4e',7.6,2.8,[468,2495],'bistro'],
 804526090:['#d7c1a2','#94654e',7.6,2.47,[466,2522],'terraza'],
 94278959:['#b47958','#855849',6.63,2.45,[479,2542]],
 66171919:['#a47860','#805b50',6.03,3.3,[461,2556]],
 282542627:['#b98a70','#874b40',6.65,2.7,[461,2540]],
 584114078:['#bb8669','#965743',6.2,2.9,[469,2478],'bistro'],
 1467189196:['#e3caaa','#965b4b',6.42,2.35,[451,2477]]
}
function faldones(k,p,plano,perfil,y,c,T,n){
 // Cortar cada triángulo en la cumbrera conserva los entrantes de la huella
 // y evita trazar faldones por encima de patios o lotes contiguos.
 const partes=T.ShapeUtils.triangulateShape(p.map(a=>new T.Vector2(...a)),[])
 for(const tri of partes){
  const v=tri.map(i=>p[i])
  for(const signo of [-1,1]){
   const q=[]
   for(let i=0;i<3;i++){
    const a=v[i],b=v[(i+1)%3],u=plano(a),w=plano(b)
    if(u*signo>=0)q.push(a)
    if(u*w<0){
     const r=u/(u-w)
     q.push([a[0]+r*(b[0]-a[0]),a[1]+r*(b[1]-a[1])])
    }
   }
   if(q.length>=3)k.poligono(q,perfil,signo>0?c:y)
  }
 }
 if(n===2)for(const e of bordes(p)){
  if(e.l<1)continue
  const a=punto(e,0,.127),b=punto(e,e.l,.127)
  k.b.rod('solid','#784f42',k.p(a,perfil(e.a)),k.p(b,perfil(punto(e,e.l))),.058,.058,5)
 }
}
function ventana(k,e,u,y,w,h,v,c,n){
 k.banda(e,u-.11,y-.09,w+.22,h+.18,v,c)
 k.banda(e,u,y,w,h,v+.026,vidrio)
 if(n){
  k.banda(e,u+w*.49,y,w*.02+.025,h,v+.055,c)
  k.banda(e,u,y+h*.56,w,.058,v+.058,c)
  k.barra(e,u+w/2,v+.12,y-.1,w+.3,.11,.26,c)
 }
}
const letras={
 A:['002640','1333'],B:['000636454433034342413000'],C:['46060040'],
 D:['00062644422000'],E:['46060040','0343'],F:['000646','0343'],G:['460600404323'],I:['0646','2620','0040'],
 L:['060040'],N:['00064640'],O:['0006464000'],P:['0006464303'],R:['0006464303','2340'],
 S:['460603434000'],T:['0646','2620'],U:['06004046'],Z:['06460040']
}
function rotulo(k,e,texto,u,y,v,t,c){
 for(let i=0;i<texto.length;i++){
  for(const trazo of letras[texto[i]]??[]){
   const punto=j=>[u+(texto.length*5-i*5-Number(trazo[j]))*t,y+Number(trazo[j+1])*t]
   for(let j=2;j<trazo.length;j+=2){
    const a=punto(j-2),b=punto(j)
    if(a[0]!==b[0]||a[1]!==b[1])k.varilla(e,a,b,v,t*.46,c)
   }
  }
 }
}
function toldo(k,e,u,y,w,f,tipo,n,tono){
 const tela=tono??{pub:'#304d3c',pan:'#c4b08e',bistro:'#665649',terraza:'#aa5544'}[tipo]
 k.paño(e,[[u,y-.14],[u+w,y-.14],[u+w,y+.21],[u,y+.21]],f,tela)
 const a=punto(e,u,f),b=punto(e,u+w,f),d=punto(e,u+w),c=punto(e,u)
 k.b.face('solid',[k.p(c,y+.62),k.p(d,y+.62),k.p(b,y+.21),k.p(a,y+.21)],tela)
 if(n===2){
  const texto={pub:'IRLANDA',pan:'PAN',bistro:'CAFE',terraza:'TERRAZA'}[tipo]
  const t=Math.min(.039,w/(texto.length*6))
  rotulo(k,e,texto,u+(w-texto.length*5*t)*.5,y-.085,f+.031,t,'#efe1c3')
 }
}
function* casa(k,p,estilo,n,T){
 const [color,techo,h,r,calle,tipo]=estilo
 const e=frente(p,calle)
 if(!e)return
 const y=k.suelo(centro(p)),base=y+h
 const proy=q=>(q[0]-e.a[0])*e.dz-(q[1]-e.a[1])*e.dx
 const min=Math.min(...p.map(proy)),max=Math.max(...p.map(proy))
 const eje=(max+min)/2
 const plano=q=>proy(q)-eje
 const perfil=q=>base+r*(1-Math.abs(plano(q))/Math.max((max-min)/2,.4))
 for(const b of bordes(p)){
  const m=punto(b,b.l)
  if(plano(b.a)*plano(m)<0){
   const i=b.l*plano(b.a)/(plano(b.a)-plano(m))
   k.muro(borde(b.a,punto(b,i)),perfil,color)
   k.muro(borde(punto(b,i),m),perfil,color)
  }else k.muro(b,perfil,color)
  yield
  if(b.l<2.5)continue
  const largo=Math.max(1,Math.round(b.l/(n?3.5:4.4))),w=b.l/largo
  const piso=k.suelo(punto(b,b.l/2),.04)
  const acabado='#d9bc99'
  for(let i=0;i<largo;i++){
   ventana(k,b,i*w+w*.23,piso+h*.56,w*.54,h*.25,.035,acabado,n)
   if(n||b.l===e.l)ventana(k,b,i*w+w*.18,piso+.68,w*.64,h*.295,.033,acabado,n)
  }
  k.banda(b,0,base-.19,b.l,.21,.062,acabado)
  if(n)k.banda(b,0,piso+h*.44,b.l,.094,.026,piedra)
 }
 faldones(k,p,plano,perfil,techo,'#a16c52',T,n)
 if(tipo==='pub'||tipo==='pan'||tipo==='bistro'&&e.l>6){
  const w=e.l*(tipo==='pub'?.68:.56)
  const u=e.l/2,remate=tipo==='pub'?'#426354':color
  const pe=[u-w/2,base-.28],pd=[u+w/2,base-.28],tope=[u,base+Math.min(2.8,r*1.08)]
  k.paño(e,[pe,pd,tope],.095,remate)
  for(const a of [pe,pd])k.varilla(e,a,tope,.16,.11,techo)
  if(n===2&&tipo==='pub')rotulo(k,e,'IRLANDA',u-1.01,base+.43,.171,.06,'#efe1c3')
  const firma=(a,v)=>k.p(punto(e,a[0],v),a[1])
  for(const a of [pe,pd]){
   const fondo=[a[0],base+.35],fondoAlto=[tope[0],base+r*.87]
   const techoN=[firma(a,.095),firma(fondo,-Math.min(w*.7,4)),firma(fondoAlto,-Math.min(w*.7,4)),firma(tope,.095)]
   if(a===pd)techoN.reverse()
   k.b.face('solid',techoN,techo)
  }
 }
 if(n&&tipo){
  const piso=k.suelo(punto(e,e.l/2),.12),ancho=Math.max(1.6,e.l-.36)
  const ocupacion=tipo==='pub'?1.39:.78
  toldo(k,e,.18,piso+2.7,ancho,ocupacion,tipo,n)
  k.banda(e,e.l*.47,piso,e.l*.15,2.32,.075,'#403c37')
  for(const u of [1,e.l-1]){
   const q=punto(e,u,ocupacion-.14),y=k.suelo(q)
   k.barra(e,u,ocupacion-.14,y,.59,.43,.61,'#796b58')
   k.barra(e,u,ocupacion-.14,y+.4,.53,.26,.50,verde)
  }
  if(n===2&&tipo==='pub'){
   const d=punto(e,e.l*.63,eje*.65),y=perfil(d)
   k.barra(e,e.l*.63,eje*.65,y-.24,.78,1.43,.89,'#ac795e')
   k.barra(e,e.l*.63,eje*.65,y+1.11,.91,.16,1.03,'#6a5349')
  }
 }
}

const comercio={
 '1_13':[[2218825241,[355,3269]],[2218825242,[364,3270]],[2218825243,[362,3270]],[2218825240,[365,3271]]],
 '2_13':[[2219161105,[390,3260]],[2219161106,[404,3257]],[2219161107,[426,3251]],[2219161115,[465,3242]]],
 '2_15':[[2219169318,[611,3668]],[2219169319,[604,3664]],[2219169320,[593,3663]],[2219169356,[605,3664]],[2219169357,[613,3664]]],
 '3_15':[[2219488819,[648,3668]],[2219488820,[643,3669]],[2219488821,[638,3669]],[2219488817,[670,3672]]]
}
// De cerca, el vidrio con cuarto de la Trece: prende de noche.
function vitrina(k,e,u,y,w,h,v,n,id){
 if(n<2||w<1)return
 const i=(id+Math.round(u*7))%997,q=(a,b)=>k.p(punto(e,a,v),b)
 k.b.face('glass',[q(u,y),q(u,y+h),q(u+w,y+h),q(u+w,y)],'#66787e',[i+1,-1024,i+1,-1023,i,-1023,i,-1024])
}
function tienda(k,p,calle,id,n){
 const e=frente(p,calle)
 if(!e)return
 const y=k.suelo(punto(e,e.l/2),.05)
 const color=['#9c4c46','#caa162','#607981','#82a38a','#a95d39'][id%5]
 const w=e.l-.52,v=.19
 for(let u=.26;u<e.l-.95;u+=2.8)ventana(k,e,u,y+.22,Math.min(2.48,e.l-u-.26),2.14,v,'#a99d89',n),vitrina(k,e,u,y+.22,Math.min(2.48,e.l-u-.26),2.14,v+.04,n,id)
 k.banda(e,.21,y+2.52,e.l-.42,.58,v+.08,color)
 if(n)toldo(k,e,.26,y+2.34,w,.66,id%2?'bistro':'terraza',n,color)
 if(n===2&&id%3===0)for(const [j,c] of ['#b55a60','#c68753','#dbc063','#76a171','#5979a2','#7b7295'].entries()){
  k.banda(e,.37+j*.26,y+2.73,.27,.21,v+.12,c)
 }
}

function asiento(k,e,u,v,n){
 const y=k.suelo(punto(e,u,v),.01)
 for(const du of [-.65,.65])k.barra(e,u+du,v,y,.14,.46,.49,'#595857')
 k.barra(e,u,v,y+.46,1.88,.115,.58,madera)
 if(n)k.barra(e,u,v-.25,y+.61,1.88,.27,.08,madera)
}
function luz(k,e,u,v,n){
 const q=punto(e,u,v),y=k.suelo(q)
 k.b.rod('solid','#646864',k.p(q,y),k.p(q,y+4.75),.074,.043,6)
 if(n)k.barra(e,u+.15,v,y+4.59,.6,.19,.42,'#d6d1a6')
}
function* pavimentoPlaza(k,d,T){
 for(const [t,p] of d[2]){
  if(t!==5||!p.every(([x,z])=>x>=300&&x<=478&&z>=3138&&z<=3277))continue
  const triangulos=T.ShapeUtils.triangulateShape(p.map(a=>new T.Vector2(...a)),[])
  let cuenta=0
  for(const vertices of triangulos){
   const pendientes=[vertices.map(i=>p[i])]
   while(pendientes.length){
    const [a,b,c]=pendientes.pop()
    if(Math.max(distancia(a,b),distancia(b,c),distancia(c,a))>5.5){
     const media=(q,r)=>[(q[0]+r[0])*.5,(q[1]+r[1])*.5],u=media(a,b),v=media(b,c),w=media(c,a)
     pendientes.push([a,u,w],[u,b,v],[w,v,c],[u,v,w])
    }else{
     const color=(Math.floor((a[0]+b[0]+c[0])/7)+Math.floor((a[1]+b[1]+c[1])/7))%3
     k.poligono([a,b,c],p=>k.suelo(p,.163),['#b9a298','#bba79f','#b6a29c'][color],'paving')
     if(++cuenta%56===0)yield
    }
   }
  }
 }
}
const ejeHippies=borde([639,3608],[736,3616.2])
const ejeLetrero=borde([705.6,3590.4],[717.0,3591.5])
const muroHippies=borde(punto(ejeHippies,6,24),punto(ejeHippies,25,24))
const plazas={
 '1_13':{e:borde([324.5,3220],[345.6,3262.4]),bancas:[[9,5],[17,6.7],[27,6.7],[37,6.3]],luces:[[6,5],[22,5],[40,5]]},
 '2_13':{e:borde([386,3249],[412.6,3241.2]),bancas:[[4,-4],[18,-4]],luces:[[4,-3],[21,-3]]},
 '2_15':{e:ejeHippies,bancas:[],luces:[[-1.1,7]]},
 '3_15':{e:ejeHippies,bancas:[[11,-4],[22,22],[41,14],[59,-7],[76,16],[86,28]],luces:[[12.84,-4],[23.84,22],[42.84,14],[60.84,-7],[77.84,16],[87.84,28]]}
}
function mobiliario(k,id,n){
 const {e,bancas,luces}=plazas[id]
 for(const [u,v] of bancas)asiento(k,e,u,v,n)
 for(const [u,v] of luces)luz(k,e,u,v,n)
}
export function murosInstitucionales(id,rect){
 const sitio=plazas[id]
 if(!sitio)return
 function colision(e,u,v,w,d){
  rect(...punto(e,u,v),w,d,Math.atan2(e.dz,e.dx))
 }
 for(const [u,v] of sitio.bancas)colision(sitio.e,u,v,1.88,.6)
 for(const [u,v] of sitio.luces)colision(sitio.e,u,v,.16,.16)
 if(id==='3_15'){
  colision(muroHippies,muroHippies.l/2,0,muroHippies.l,.41)
  colision(ejeLetrero,5.7,0,9.4,.74)
 }
}
function* hippies(k,n){
 const e=ejeHippies
 const q=(u,v)=>punto(e,u,v)
 const piso=p=>k.suelo(p,.166)
 // Explanada occidental con bandas de ladrillo entre paños de loseta.
 for(let i=0;i<9;i++)for(let j=0;j<8;j++){
  const a=2+i*3.48,b=a+3.48,v=5.1+j*3.53,w=v+3.53
  k.poligono([q(a,v),q(b,v),q(b,w),q(a,w)],piso,(j===0||i===3)?'#aa8a7d':'#bcb3a7','paving')
 }
 const bordeJardin=muroHippies
 for(let u=1.5;u<bordeJardin.l;u+=3){
  const y=k.suelo(punto(bordeJardin,u))
  k.barra(bordeJardin,u,0,y+.09,3.04,.48,.41,'#a39c8d')
 }
 yield
 const acceso=borde([704,3589],[718.5,3590.4])
 for(let i=0;i<5;i++){
  const u=i*acceso.l/5,v=(i+1)*acceso.l/5
  k.poligono([punto(acceso,u,-2.15),punto(acceso,v,-2.15),punto(acceso,v,2.15),punto(acceso,u,2.15)],piso,'#c6beb0','paving')
 }
 const f=ejeLetrero,y=k.suelo(punto(f,5.7),.18)
 k.barra(f,5.7,0,y,9.40,.34,.74,'#42483e')
 const reverso=borde(punto(f,f.l),f.a)
 if(n)k.barra(f,5.7,0,y+.31,9.25,1.67,.29,'#303c3a')
 if(n)for(const [i,c] of ['#bd484a','#d87d49','#dbc153','#5a965b','#578aa7','#8765a5'].entries()){
  const texto='BOGOTA'[i]
  for(const lado of [f,reverso])rotulo(k,lado,texto,1.36+(5-i)*1.46,y+.38,.22,.25,c)
 }
 yield
 // Ramales peatonales bajos sobre el césped, con caras cortas en la pendiente.
 for(const [a,b] of [[[1,5],[38,16]],[[38,16],[73,24]],[[38,16],[55,-3]],[[37,16],[53,35]],[[73,24],[91,15]]]){
  const r=borde(q(...a),q(...b))
  const lados=Math.ceil(r.l/3.3)
  for(let i=0;i<lados;i++){
   const u=r.l*i/lados,v=r.l*(i+1)/lados
   const p=[punto(r,u,-.89),punto(r,v,-.89),punto(r,v,.89),punto(r,u,.89)]
   k.poligono(p,piso,'#c8bdaa','paving')
  }
  yield
 }
}
const copas={
 '1_13':[[345,3238,9,3],[355,3251,10,4],[364,3206,10,4]],
 '2_13':[[393,3248,12,4],[402,3235,10,4],[415,3240,9,4]],
 '3_15':[[651,3585,9,3],[669,3597,13,4],[680,3612,9,3],[694,3578,11,4],[712,3593,12,4],[730,3607,10,3]]
}
export function arboladoOnce(id,d){
 for(const p of copas[id]??[]){
  if(!d[3].some(q=>distancia(q,p)<4))d[3].push([...p])
 }
}

export function* dibujar(b,t,n,d,altura,T){
 if(!sectoresChapinero.includes(t.id))return
 const k=utiles(b,altura,T)
 const lotes=new Map(d[1].map(([id,,,p])=>[id,p]))
 for(const id of sustituciones[t.id]??[]){
  const p=lotes.get(id)
  if(!p)continue
  if(id===lourdesId)yield* basilica(k,p,n)
  else yield* casa(k,p,casas[id],n,T)
  yield
 }
 if(n)for(const [id,calle] of comercio[t.id]??[]){
  const p=lotes.get(id)
  if(p&&!enTrece(id,t.id)&&!en63(id,t.id))tienda(k,p,calle,id,n)
  yield
 }
 if(t.id==='1_13'||t.id==='2_13'){
  yield* pavimentoPlaza(k,d,T)
 }
 if(plazas[t.id])mobiliario(k,t.id,n)
 if(t.id==='3_15')yield* hippies(k,n)
}
