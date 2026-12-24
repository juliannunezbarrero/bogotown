// Universidad del Rosario, sede de Innovación; tapia y canchas del Externado El Alcázar, y humedal Torca: juncos, helecho de agua y
// espejos. Datos: norteOrientalCampusDatos.js. Todo lejos de la calle: masas sobrias.
import {borde,centro,desde,entre,herramientas,recta} from './nacional.js'
import {tools} from './parquesSalitre.js'
import {cargarPagina} from './relieve.js'
import {piso} from './norteOriental.js'
import {sede,cara,caja,celdaDe,dentro} from './almacenesMarcas.js'
import {predios,pisosDe,claustros,corredor,plazoleta,setos,prados,tapia,arcilla,juncal,azolla,paja,hilos,espejos} from './norteOrientalCampusDatos.js'
const {min,max,round,hypot,cos,sin,PI}=Math
const LAD='ladrilloFoto',oscuro='#3b4246',ladrillo='#a9604a'
function malla(p,paso){const X=p.map(q=>q[0]),Z=p.map(q=>q[1]),l=[];for(let x=min(...X);x<max(...X);x+=paso)for(let z=min(...Z);z<max(...Z);z+=paso)if(dentro(p,x,z))l.push([x,z]);return l}
const S=sede({predios,pisos:pisosDe,lotes:[],nombre:'campusNorte',quitar:[...claustros.map(c=>c[0]),plazoleta,...arcilla,...espejos],
 otras:[...new Set([...claustros.map(c=>centro(c[0])),...prados.map(p=>p[0]),...tapia,...arcilla.map(centro),...malla(juncal,24),...hilos.flatMap(([l])=>l.flatMap((p,i)=>i?[.1,.5,.9].map(t=>entre(l[i-1],p,t)):[]))].map(celdaDe))]})
export const celdasCampus=S.celdas,sustituye=S.sustituye
const aEje=(x,z,l)=>{let m=1e9;for(let i=1;i<l.length;i++){const [a,b]=l[i-1],u=l[i][0]-a,v=l[i][1]-b,t=max(0,min(1,((x-a)*u+(z-b)*v)/(u*u+v*v||1)));m=min(m,hypot(x-a-u*t,z-b-v*t))}return m}
const azar=(x,z,k=0)=>{const s=sin(x*12.9898+z*78.233+k*37.719)*43758.5453;return s-Math.floor(s)}
export function arboladoOnce(id,d){
 S.arboladoOnce(id,d)
 // En el agua abierta y el juncal quedan pocos árboles: los de adentro venían sembrados al azar.
 d[3]=d[3].filter(([x,z])=>(!dentro(juncal,x,z)||azar(x,z,3)<.12)&&hilos.every(([l,w])=>aEje(x,z,l)>w+2.4))
 // El canal y la zanja del mapa salían como láminas anchas y planas: quedan para el minimapa y aquí los dibuja hilo().
 for(const q of d[2])if((q[0]===9||q[0]===10)&&q[1].some(([x,z])=>hilos.some(([l])=>aEje(x,z,l)<30)))q[2]='canal'
 if(celdaDe(centro(arcilla[0]))===id)d[2]=d[2].filter(([t,r])=>t!==4||!arcilla.some(q=>dentro(q,...centro(r))))
}
// El material de las hojas nace con el primer árbol: si esta cuadra es la primera en armarse, se pide con un arbusto que no va a
// ningún lado. Sin él (en las pruebas de Node) el juncal sale sólo de triángulos.
let arbustoOnce;const nadie={face(){},rod(){},box(){}}
export async function prepararCelda(id){
 arbustoOnce??=(await import('./arborizacion.js').catch(()=>null))?.arbustoOnce
 const [i,j]=id.split('_').map(Number)
 await Promise.all([-1,0,1].flatMap(a=>[-1,0,1].map(b=>cargarPagina(i*256+a*180,j*256-115+b*180).catch(()=>{}))))
}
const nivelDe=(k,p)=>k.altura(...p)+.18,pieDe=(k,p)=>min(...p.map(q=>k.altura(...q)))-.4
// Trozo de un polígono que cae en la celda.
const enCelda=(p,id)=>{
 const [i,j]=id.split('_').map(Number),X=i*256-128,Z=j*256-243;let q=p
 for(const [e,l,s] of [[0,X,1],[0,X+256,-1],[1,Z,1],[1,Z+256,-1]])q=q.flatMap((a,h)=>{const b=q[(h+1)%q.length],v=s*(a[e]-l),w=s*(b[e]-l);return [...(v>=0?[a]:[]),...(v*w<0?[entre(a,b,v/(v-w))]:[])]})
 return q.length>2?q:null
}
const dibujos={
 *2999250020(k){
  const p=predios[2999250020],y=nivelDe(k,centro(p)),pie=pieDe(k,p)-y;caja(k,p,y+pie,8.6-pie,'#4a4550','#37323f');yield;if(!k.n)return
  for(let i=0;i<p.length;i++){const f=cara(k,p[i],p[(i+1)%p.length],centro(p),y);if(f.W>10){f.vidrio(1,f.W-1,.4,3.2,.05,oscuro);f.vidrio(1,f.W-1,4.2,7.2,.05,'#59666e')}}yield
 },
 *2999250021(k){const p=predios[2999250021],y=nivelDe(k,centro(p)),pie=pieDe(k,p)-y;caja(k,p,y+pie,5.6-pie,'#9aa3a8','#6f7b83');yield;if(!k.n)return;for(let i=0;i<p.length;i++){const f=cara(k,p[i],p[(i+1)%p.length],centro(p),y);if(f.W>12)f.vidrio(1,f.W-1,.8,3.4,.05,oscuro)}yield},
 *2999250022(k){
  const p=predios[2999250022],y=nivelDe(k,centro(p)),pie=pieDe(k,p)-y;caja(k,p,y+pie,3.4-pie,'#e4dfd2','#8f4038');yield
  const [a,b,c,d]=p,m=entre(a,d,.5),n=entre(b,c,.5),P=(q,h)=>k.punto(q,y+h);k.b.face('solid',[P(a,3.4),P(b,3.4),P(n,6),P(m,6)],'#9a4a40');k.b.face('solid',[P(m,6),P(n,6),P(c,3.4),P(d,3.4)],'#86403a');for(const t of [[a,m,d],[b,n,c]])k.b.face('solid',[P(t[0],3.4),P(t[1],6),P(t[2],3.4)],'#e4dfd2')
 }
}
/** Claustro de un piso: cuatro alas con teja gris a dos aguas alrededor de un patio de ladrillo. */
function* claustro(k,s,[f,g]){
 const c=centro(f),y=nivelDe(k,c),pie=pieDe(k,f)-y,P=(q,h)=>k.punto(q,y+h)
 for(let i=0;i<4;i++){
  const j=(i+1)%4,m=entre(f[i],g[i],.5),n=entre(f[j],g[j],.5)
  k.b.face('solid',[P(f[i],3.3),P(f[j],3.3),P(n,5.2),P(m,5.2)],i%2?'#7c8286':'#878d90');k.b.face('solid',[P(m,5.2),P(n,5.2),P(g[j],3.3),P(g[i],3.3)],i%2?'#70767a':'#7a8084')
  const e=cara(k,f[i],f[j],c,y);e.paño(0,e.W,pie,3.3,ladrillo,0,LAD)
  if(k.n===2)for(let u=1.6;u<e.W-2;u+=4)e.vidrio(u,u+2.2,1,2.5,.05,oscuro)
  if(k.n){const h=cara(k,g[i],g[j],[2*g[i][0]-c[0],2*g[i][1]-c[1]],y);h.paño(0,h.W,-.3,3.3,'#c9bda8',0)}yield
 }
 if(k.n)yield* piso(k,s,g,.2,'#cf9a86')
}
function* galeria(k){
 for(let i=1;i<corredor.length;i++){
  const e=borde(corredor[i-1],corredor[i]),m=round(e.largo/(k.n===2?16:48))
  for(let j=0;j<m;j++){const q=recta(e,(j+.5)*e.largo/m,0,e.largo/m+.02,3.6),y=k.altura(...centro(q))+.18;caja(k,q,y+2.8,.16,'#7d3b34','#a8483e');if(k.n===2)for(const v of [-1.5,1.5]){const p=desde(e,(j+.5)*e.largo/m,v);k.rod(p,p,k.altura(...p),y+2.8,.07,oscuro)}}
  yield
 }
}
function* canchaPrado(k,s,[o,f,L,W]){
 const P=(u,v)=>[o[0]+u*cos(f)-v*sin(f),o[1]+u*sin(f)+v*cos(f)],l=L/2,w=W/2
 const raya=(a,b,c,d)=>s.strip(P(a,b),P(c,d),.13,.105,'#dfe6d6','solid',true)
 for(const [a,b,c,d] of [[-l,-w,l,-w],[-l,w,l,w],[-l,-w,-l,w],[l,-w,l,w],[0,-w,0,w],[-l,-18,-l+14,-18],[-l,18,-l+14,18],[-l+14,-18,-l+14,18],[l,-18,l-14,-18],[l,18,l-14,18],[l-14,-18,l-14,18]])raya(a,b,c,d)
 yield;for(let i=0;i<16;i++){const a=i*PI/8,b=a+PI/8;raya(8*cos(a),8*sin(a),8*cos(b),8*sin(b))}
 for(const g of [-1,1]){const a=P(g*l,-3.6),b=P(g*l,3.6),y=k.altura(...a);k.rod(a,a,y,y+2.4,.07,'#eef0ee');k.rod(b,b,y,y+2.4,.07,'#eef0ee');k.rod(a,b,y+2.4,y+2.4,.07,'#eef0ee')}yield
}
/** Tapia del Alcázar: zócalo de piedra, muro ocre festoneado y pilares con teja; en el hueco, una reja baja. */
function* festones(k,id){
 for(let i=1;i<tapia.length;i++){
  const e=borde(tapia[i-1],tapia[i]),m=round(e.largo/5.4),g=e.largo/m
  for(let j=0;j<m;j++){
   const o=desde(e,(j+.5)*g);if(celdaDe(o)!==id)continue
   if(!k.n){if(j%4)continue;const w=min(4,m-j)*g,P=(u,h)=>k.punto(desde(e,j*g+u),k.altura(...desde(e,j*g+u))+h);k.b.face('solid',[P(0,-.2),P(w,-.2),P(w,2.1),P(0,2.1)],'#bda674');continue}
   const y=min(k.altura(...desde(e,j*g)),k.altura(...desde(e,(j+1)*g))),P=(u,h)=>k.punto(desde(e,j*g+u),y+h),n=k.n===2?6:2
   k.b.face('solid',[P(0,-.3),P(g,-.3),P(g,.8),P(0,.8)],'#8d8572')
   // Medio pilar plano a cada lado y, en medio, el hueco en media luna.
   const H=t=>{const q=(t-.13)/.74;return q<=0||q>=1?2.7:2.7-1.2*Math.sqrt(1-(2*q-1)**2)},corte=k.n===1?[0,.5,1]:[0,.13,...Array.from({length:n+1},(_,i)=>.131+.738*i/n),.87,1].filter((v,i,l)=>!i||v>l[i-1]+.0005)
   for(let q=1;q<corte.length;q++){const a=corte[q-1],b=corte[q];k.b.face('solid',[P(a*g,.8),P(b*g,.8),P(b*g,H(b)),P(a*g,H(a))],'#c4ab74')}
   if(k.n===2){const c=desde(e,j*g);k.b.box('solid','#a8593f',c[0],y+2.82-k.altura(...c),c[1],.9,.22,.62,Math.atan2(e.uz,e.ux));for(let u=1.1;u<g-.9;u+=.45)k.b.rod('solid','#3a3532',P(u,1.4),P(u,2.25),.014,.014,3)}
  }
  yield
 }
}
// ---------- Humedal Torca ----------
// Mezcla de dos tonos y mancha suave por lugar, como en humedalCordoba.js.
const mezcla=(a,b,t)=>[16,8,0].reduce((s,k)=>s|round((a>>k&255)+((b>>k&255)-(a>>k&255))*t)<<k,0)
const onda=(x,z)=>.5+.27*sin(x*.13+1.9*sin(z*.051))+.23*sin(z*.17-1.3*sin(x*.073))
const PRADO=0x99d49d,MOJADO=0x7f9f62,OLIVA=0x93a067,HELECHO=0x93705a,PAJA=0xb5ab7c,FANGO=0x5b6a42,AGUA=0x26322c,ESPEJO=.245
const orilla=(x,z,p)=>aEje(x,z,[...p,p[0]])
/** Tono del suelo en un punto: prado en el borde y, hacia adentro, pasto mojado, helecho de agua o pajonal, sin rayas entre ellos. */
function tono(x,z){
 if(!dentro(juncal,x,z))return PRADO
 const w=onda(x,z);let c=mezcla(MOJADO,OLIVA,w)
 for(const [l,t] of [[azolla,HELECHO],[paja,PAJA]])for(const p of l)if(dentro(p,x,z))c=mezcla(c,t,min(1,orilla(x,z,p)/9)*(.35+.6*onda(z*1.7,x*1.7)))
 return mezcla(PRADO,c,min(1,orilla(x,z,juncal)/8))
}
function* suelo(k,q){
 const lado=[44,24,9][k.n],cola=k.T.ShapeUtils.triangulateShape(q.map(p=>new k.T.Vector2(...p)),[]).map(t=>t.map(i=>q[i]));let n=0
 while(cola.length){
  const t=cola.pop(),l=t.map((a,i)=>hypot(a[0]-t[(i+1)%3][0],a[1]-t[(i+1)%3][1])),j=l.indexOf(max(...l))
  if(l[j]>lado){const a=t[j],b=t[(j+1)%3],d=t[(j+2)%3],o=entre(a,b,.5);cola.push([a,o,d],[o,b,d]);continue}
  const giro=(t[1][0]-t[0][0])*(t[2][1]-t[0][1])-(t[1][1]-t[0][1])*(t[2][0]-t[0][0])>0,p=giro?[...t].reverse():t
  k.b.face('grass',p.map(([x,z])=>[x,.186,z]),p.map(a=>tono(...a)),p.flatMap(([x,z])=>[x/6.3,z/6.3]));if(++n%90===0)yield
 }
}
// Mata de junco, la de guaymaralZona.js y humedalCordoba.js con la hoja más fina: triángulos que nacen de un punto y se abren.
const JUNCO=[0x5f7d3c,0x6f8a45,0x7d8a47,0x8a8c4c,0x4f6e38]
function mata(k,x,z,alto,hojas,g,y=.12){
 const c=JUNCO[Math.floor(azar(x,z)*5)],h0=k.altura(x,z)
 for(let r=0;r<hojas;r++){const w=azar(x,z,2)*6.3+r*2.4,l=alto*(.1+.2*azar(x,z,3+r)),u=cos(w),v=sin(w),p=[x+u*l,z+v*l];k.b.face('solid',[[x-v*g,y,z+u*g],[x+v*g,y,z-u*g],[p[0],h0+y+alto*(.62+.38*azar(x,z,9+r))-k.altura(...p),p[1]]],r%3?c:mezcla(c,0x2f3d22,.3))}
}
// Macolla: un paño con varias matas del atlas de hojas (las del pie de los árboles), estirado a la altura del junco. Son dos triángulos
// en vez de docenas; donde ese material todavía no está, van las matas de triángulos.
const TIRAS=[518,645].map(x=>{const a=x/1024,d=(x+119)/1024,e=1-986/1024,f=1-1018/1024;return [a,f,d,f,d,e,a,e]}),ARRIBA=[0,1,0],NORMALES=[ARRIBA,ARRIBA,ARRIBA,ARRIBA]
const PUNTAS=[0x9db873,0x86a660,0xb3b67c,0x779856,0xbdb98c],PIES=[0x4d5c34,0x43552f,0x5a5a38,0x3b4d2b,0x625f3c]
function macolla(k,x,z,a,ancho,alto){
 const c=Math.floor(azar(x,z,3)*5),u=cos(a)*ancho/2,v=sin(a)*ancho/2,h=k.altura(x,z),y=p=>h-k.altura(...p),A=[x-u,z-v],B=[x+u,z+v],ya=y(A)+.1,yb=y(B)+.1,q=.12*(azar(x,z,7)-.5)*alto
 k.b.face('follaje',[[A[0],ya,A[1]],[B[0],yb,B[1]],[B[0]-v*q,yb+alto*(.8+.2*azar(x,z,5)),B[1]+u*q],[A[0]-v*q,ya+alto*(.8+.2*azar(x,z,6)),A[1]+u*q]],[PIES[c],PIES[c],PUNTAS[c],PUNTAS[(c+1)%5]],TIRAS[azar(x,z,8)<.72?0:1],NORMALES)
}
/** Franja de juncos a lo largo de una orilla: tupida, de alto y ancho desiguales, y con claros por donde se ve el agua. */
function* franja(k,id,a,b,n){
 const l=hypot(b[0]-a[0],b[1]-a[1]),u=[(b[0]-a[0])/l,(b[1]-a[1])/l],cerca=k.n===2,g=Math.atan2(u[1],u[0]);let q=0
 // De cerca, tres hileras de macollas, más bajas hacia el prado, y varas finas sueltas que sobresalen del lado del agua.
 for(const [paso,d0,d1,f,vara] of cerca?k.hojas?[[.8,-.25,.5,1,0],[.9,.45,1.1,.8,0],[1.2,1.1,2.5,.55,0],[1.1,-.3,.8,1,1]]:[[.42,-.35,2.6,1,1]]:[[4.2,0,1.6,1,1]])
  for(let s=paso*azar(...a,d0);s<l;s+=paso){
   const x0=a[0]+u[0]*s,z0=a[1]+u[1]*s,m=onda(x0*2.3,z0*2.3);if(m<.24||m<.45&&d0>1||celdaDe([x0,z0])!==id)continue
   const d=d0+(d1-d0)*azar(x0,z0,d0+1),x=x0+n[0]*d,z=z0+n[1]*d,alto=f*(.42+.7*m)*(.72+.56*azar(x,z,8))
   if(vara)mata(k,x,z,alto*1.15,cerca?3:2,cerca?.014:.06);else macolla(k,x,z,g+(azar(x,z,9)-.5)*1.5,1.25+.6*azar(x,z,10),alto)
   if(++q%80===0)yield
  }
}
function* hilo(k,id,[eje,w]){
 const N=eje.map((_,i)=>{const a=eje[max(0,i-1)],b=eje[min(eje.length-1,i+1)],l=hypot(b[0]-a[0],b[1]-a[1]);return [-(b[1]-a[1])/l,(b[0]-a[0])/l]})
 for(let i=1;i<eje.length;i++){
  const l=hypot(eje[i][0]-eje[i-1][0],eje[i][1]-eje[i-1][1]),m=max(1,round(l/[60,30,6][k.n]))
  // El ancho cambia por tramos; se calcula en el punto para que dos tramos seguidos casen.
  const F=t=>{const p=entre(eje[i-1],eje[i],t),n=entre(N[i-1],N[i],t);return {p,n,w:w*(.7+.65*onda(p[0]*1.9,p[1]*1.9))}},P=(f,o,y)=>[f.p[0]+f.n[0]*o,y,f.p[1]+f.n[1]*o]
  for(let j=0;j<m;j++){
   const A=F(j/m),B=F((j+1)/m);if(celdaDe(entre(A.p,B.p,.5))!==id)continue
   k.b.face('solid',[P(A,A.w+.05,.2),P(B,B.w+.05,.2),P(B,-B.w-.05,.2),P(A,-A.w-.05,.2)],AGUA)
   // Agua de los lagos del juego, con ondas y reflejo del cielo, sobre el lecho opaco. La orilla nace debajo de ella.
   if(k.agua)k.b.face('estanque',[P(A,A.w+.05,ESPEJO),P(B,B.w+.05,ESPEJO),P(B,-B.w-.05,ESPEJO),P(A,-A.w-.05,ESPEJO)],0xffffff)
   if(!k.n)continue
   for(const g of [-1,1])for(const [o,h,O,H,c,C] of [[-.3,.17,.55,.48,FANGO,MOJADO],[.55,.48,2.6,.17,MOJADO,PRADO]]){const q=[P(A,g*(A.w+o),h),P(A,g*(A.w+O),H),P(B,g*(B.w+O),H),P(B,g*(B.w+o),h)],T=e=>O>2?tono(e[0],e[2]):C,t=[c,T(q[1]),T(q[2]),c];k.b.face('grass',g>0?q:[...q].reverse(),g>0?t:[...t].reverse(),(g>0?q:[...q].reverse()).flatMap(p=>[p[0]/6.3,p[2]/6.3]))}
   for(const g of [-1,1])yield* franja(k,id,[A.p[0]+A.n[0]*g*A.w,A.p[1]+A.n[1]*g*A.w],[B.p[0]+B.n[0]*g*B.w,B.p[1]+B.n[1]*g*B.w],[A.n[0]*g,A.n[1]*g])
  }
  yield
 }
}
function* laguna(k,s,id,p){
 const q=enCelda(p,id);if(q){yield* piso(k,s,q,.2,'#26322c','solid');if(k.agua)yield* piso(k,s,q,ESPEJO,0xffffff,'estanque')}
 if(!k.n)return
 const giro=p.reduce((t,[x,z],i)=>{const [u,v]=p[(i+1)%p.length];return t+x*v-z*u},0)>0?1:-1
 // Orilla de barro que sube al pasto; en cada esquina, la normal de los dos lados para que no se abra.
 const N=p.map((a,i)=>{const [q,r]=[p[(i+p.length-1)%p.length],p[(i+1)%p.length]].map((e,j)=>{const u=j?e[0]-a[0]:a[0]-e[0],v=j?e[1]-a[1]:a[1]-e[1],l=hypot(u,v);return [v/l*giro,-u/l*giro]}),l=max(.5,hypot(q[0]+r[0],q[1]+r[1])/2)*2;return [(q[0]+r[0])/l,(q[1]+r[1])/l]})
 for(let i=0;i<p.length;i++){
  const j=(i+1)%p.length,a=p[i],b=p[j],l=hypot(b[0]-a[0],b[1]-a[1]);const tramos=k.n===2?Math.ceil(l/7):1;
  // Por tramos, con el mismo ajuste al relieve que lleva el agua: así la orilla queda siempre por encima de ella.
  if(celdaDe(entre(a,b,.5))===id)for(let e=0;e<tramos;e++)for(const [o,h,O,H,c,C] of [[-.5,.17,.6,.48,FANGO,MOJADO],[.6,.48,2.4,.2,MOJADO,MOJADO]]){
   const P=(t,d,y)=>{const e=entre(a,b,t/tramos),n=entre(N[i],N[j],t/tramos),r=[e[0]+n[0]*d,e[1]+n[1]*d];return [r[0],y+(k.n===2?s.cota(r):0),r[1]]},q=[P(e,o,h),P(e,O,H),P(e+1,O,H),P(e+1,o,h)],T=e=>O>2?tono(e[0],e[2]):C,t=[c,T(q[1]),T(q[2]),c];if(giro>0)q.reverse(),t.reverse();k.b.face('grass',q,t,q.flatMap(e=>[e[0]/6.3,e[2]/6.3]))
  }
  yield* franja(k,id,a,b,[(b[1]-a[1])/l*giro,-(b[0]-a[0])/l*giro])
 }
}
function* torca(k,s,id){
 const q=enCelda(juncal,id);if(q)yield* suelo(k,q)
 for(const h of hilos)yield* hilo(k,id,h)
 for(const p of espejos)yield* laguna(k,s,id,p)
 if(k.n<2||!q)return
 // Pasto alto salteado, más bajo que el junco, donde no hay helecho ni agua.
 let n=0
 for(const [x,z] of malla(q,2.1)){const X=x+(azar(x,z)-.5)*2,Z=z+(azar(x,z,1)-.5)*2;if(!dentro(q,X,Z)||onda(X,Z)<.42+.3*azar(X,Z,11)||azolla.some(e=>dentro(e,X,Z))||espejos.some(e=>dentro(e,X,Z))||hilos.some(([l,w])=>aEje(X,Z,l)<w+1))continue;k.hojas?macolla(k,X,Z,azar(X,Z,5)*PI,1.1+.7*azar(X,Z,6),.25+.4*azar(X,Z,4)):mata(k,X,Z,.3+.45*azar(X,Z,4),4,.02);if(++n%80===0)yield}
}
export function murosInstitucionales(id,rect){
 for(const [f] of claustros)if(celdaDe(centro(f))===id){const e=borde(f[0],f[1]),g=borde(f[1],f[2]);rect(...centro(f),e.largo,g.largo,Math.atan2(e.uz,e.ux))}
 for(let i=1;i<tapia.length;i++){const e=borde(tapia[i-1],tapia[i]),m=round(e.largo/5.4);for(let j=0;j<m;j++){const o=desde(e,(j+.5)*e.largo/m);if(celdaDe(o)===id)rect(...o,e.largo/m,.35,Math.atan2(e.uz,e.ux))}}
}
export function* dibujar(b,t,n,_d,altura,T,mats){
 if(!celdasCampus.includes(t.id))return
 if(n===2&&mats&&!mats.follaje)arbustoOnce?.(nadie,0,0,1)
 const k={...herramientas(b,altura,T),T,n,hojas:!!mats?.follaje,agua:!!mats?.estanque},s=tools(b,altura,T,n)
 for(const [id,celda] of S.deId)if(celda===t.id){yield* dibujos[id](k);yield}
 for(const c of claustros)if(celdaDe(centro(c[0]))===t.id)yield* claustro(k,s,c)
 if(t.id==='-13_-40'){yield* galeria(k);yield* piso(k,s,plazoleta,.2,'#cf9a86')}
 if(n===2)for(const p of prados)if(celdaDe(p[0])===t.id)yield* canchaPrado(k,s,p)
 if(n)for(const l of setos)for(let i=1;i<l.length;i++){const e=borde(l[i-1],l[i]);if(celdaDe(desde(e,e.largo/2))!==t.id)continue;const q=recta(e,e.largo/2,0,e.largo,1.2);caja(k,q,pieDe(k,q),2,'#46602f','#527038');yield}
 yield* festones(k,t.id)
 for(const q of arcilla)if(celdaDe(centro(q))===t.id){yield* piso(k,s,q,.19,'#bd6a42','solid');if(n===2){const [a,c]=[entre(q[0],q[3],.5),entre(q[1],q[2],.5)],y=k.altura(...a);k.b.face('solid',[k.punto(a,y+.2),k.punto(c,y+.2),k.punto(c,y+1.1),k.punto(a,y+1.1)],'#d9dbd6')}}
 yield* torca(k,s,t.id)
}
