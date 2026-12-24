// Santuario de Guadalupe: la Virgen de brazos abiertos sobre la portada blanca, la nave de piedra, la casa cural con su
// torreón y la capilla vieja. Sin materiales del motor: lo dibujan el modelo cercano (guadalupe.js) y la silueta que se
// ve desde toda la ciudad (santuariosLejanos.js), para que al relevarse no cambie la forma.
// Medido por rayos en tres vistas de fotos de calle (oct 2017) y la ortofoto 2017.
import {aMundo,haciaMundo,PISO} from './guadalupeDatos.js'
const {PI,cos,sin,hypot,max,min,abs,ceil,round}=Math
export const COLOR={cal:'#f1efe9',sombra:'#d9d6cc',piedra:'#d3b884',zocalo:'#91877a',teja:'#96583f',zinc:'#b5483f',rojo:'#b3262a',reja:'#23282b',marco:'#f1efe9',vano:'#2a3036'}
const C=COLOR
export const FACHADA={s:10.4,alto:8.4,fondo:4.5}
export const PIE=8.9,CORONA=24.2,EJE=[5.2,2.2] // de la estatua: piso, coronilla y centro en planta
// Cuerpos en planta: [s0,s1,d0,d1,y del piso,alto del alero]; los usan también los choques.
export const cuerpos={portada:[0,10.4,0,4.5,0,8.4],nave:[2.2,10.4,4.5,24,0,9],crucero:[10.4,16.2,12.3,20,0,6.2],casa:[-9.6,2.2,10,22.5,0,6],oriental:[-8.6,7,22.5,29.6,-2.6,4.6],galeria:[-8.6,6.2,29.6,32.2,-2.6,.7],garaje:[-17.2,-8.6,22.5,33,-2.6,.6]}
export const TORREON=[-9.5,10,1.4]
// Capilla vieja, en metros del juego: esquinas, piso y alero.
export const vieja={q:[[4170.9,8454.4],[4187.5,8455.9],[4186.4,8461.6],[4170,8460.5]],y:720.75,alto:3.4,sube:2}
// k(puntos, color, tipo, normal, baño): puntos en metros del juego; baño, luz de los reflectores de noche, por vértice.
// n: 0 volúmenes; 1 con vanos y molduras; 2 con pliegues, dedos y piedra a piedra.
function lapiz(k,n){
 const P=(s,y,d)=>{const p=aMundo(s,d);return [p[0],y+PISO,p[1]]}
 const cara=(q,f,c,m='cal',b=.3)=>k(q.map(p=>P(...p)),c,m,haciaMundo(...f),q.map(()=>b))
 const caja=(s0,s1,y0,y1,d0,d1,c,m='solid',sin='',b=.3)=>{
  if(!sin.includes('f'))cara([[s0,y0,d0],[s1,y0,d0],[s1,y1,d0],[s0,y1,d0]],[0,0,-1],c,m,b)
  if(!sin.includes('d'))cara([[s0,y0,d1],[s1,y0,d1],[s1,y1,d1],[s0,y1,d1]],[0,0,1],c,m,b)
  if(!sin.includes('n'))cara([[s0,y0,d0],[s0,y0,d1],[s0,y1,d1],[s0,y1,d0]],[-1,0,0],c,m,b)
  if(!sin.includes('s'))cara([[s1,y0,d0],[s1,y0,d1],[s1,y1,d1],[s1,y1,d0]],[1,0,0],c,m,b)
  if(!sin.includes('t'))cara([[s0,y1,d0],[s1,y1,d0],[s1,y1,d1],[s0,y1,d1]],[0,1,0],c,m,b)
 }
 // Paño de piedra: 'laja' es la piel de piedra irregular amarilla que ya usan las casas; el dibujo lo pone la lámina.
 // eje 's' con d fijo, o 'd' con s fijo; vanos: [a,b,y0,y1] ordenados, que quedan abiertos.
 function piedra(eje,pos,a,b,y0,y1,signo,vanos=[],c=C.piedra){
  const Q=eje==='s'?(t,y,e=0)=>[t,y,pos+signo*e]:(t,y,e=0)=>[pos+signo*e,y,t],f=eje==='s'?[0,0,signo]:[signo,0,0]
  const trozo=(p,q,r,s)=>{if(q-p>.02&&s-r>.02)cara([Q(p,r),Q(q,r),Q(q,s),Q(p,s)],f,c,c===C.piedra?'laja':'piedra',.22)}
  let s=a;for(const [p,q,h0,h1] of vanos){trozo(s,p,y0,y1);trozo(p,q,y0,h0);trozo(p,q,h1,y1);s=q}trozo(s,b,y0,y1)
  return {Q,f}
 }
 // Ventana de medio punto con marco blanco, reja y la cruz roja.
 function ventana(w,a,b,y0,y1,cruz=true){
  const {Q,f}=w,r=(b-a)/2,m=(a+b)/2,yr=y1-r,seg=n>1?8:4,arco=(R,e)=>Array.from({length:seg+1},(_,i)=>{const g=PI-i*PI/seg;return Q(m+R*cos(g),yr+R*sin(g),e)})
  const A=arco(r,-.02),B=arco(r+.2,.05),D=arco(r,.05)
  cara([Q(a,y0,-.02),Q(b,y0,-.02),Q(b,yr,-.02),Q(a,yr,-.02)],f,C.vano,'solid',0);for(let i=0;i<seg;i++)cara([Q(m,yr,-.02),A[i],A[i+1]],f,C.vano,'solid',0)
  for(const [g,h] of [[a-.2,a],[b,b+.2]])cara([Q(g,y0-.15,.05),Q(h,y0-.15,.05),Q(h,yr,.05),Q(g,yr,.05)],f,C.marco,'cal');cara([Q(a,y0-.15,.05),Q(b,y0-.15,.05),Q(b,y0,.05),Q(a,y0,.05)],f,C.marco,'cal')
  for(let i=0;i<seg;i++)cara([D[i],B[i],B[i+1],D[i+1]],f,C.marco,'cal')
  // Los hombros entre el arco y el vano recto del muro.
  for(let i=0;i<seg;i++){const p=t=>[m-r*cos(t*PI/seg),yr+r*sin(t*PI/seg)],[u,v]=p(i),[x,y]=p(i+1);cara([Q(u,v),Q(x,y),Q(x,y1+.001),Q(u,y1+.001)],f,C.piedra,'laja',.22)}
  if(cruz){const g=.13*(b-a)/1.1+.05;cara([Q(m-g,y0,-.01),Q(m+g,y0,-.01),Q(m+g,y1-.1,-.01),Q(m-g,y1-.1,-.01)],f,C.rojo,'solid',.1);const h=y0+(y1-y0)*.62;for(const [u,v] of [[a+.06,m-g],[m+g,b-.06]])cara([Q(u,h,-.01),Q(v,h,-.01),Q(v,h+2*g,-.01),Q(u,h+2*g,-.01)],f,C.rojo,'solid',.1)}
 }
 // Ventana recta con marco blanco.
 function recta(w,a,b,y0,y1,c=C.vano){const {Q,f}=w,g=.12;cara([Q(a,y0,-.02),Q(b,y0,-.02),Q(b,y1,-.02),Q(a,y1,-.02)],f,c,'solid',0);if(n>1)for(const [p,q,r,s] of [[a-g,b+g,y1,y1+g],[a-g,b+g,y0-g,y0],[a-g,a,y0,y1],[b,b+g,y0,y1],[(a+b)/2-.04,(a+b)/2+.04,y0,y1]])cara([Q(p,r,.04),Q(q,r,.04),Q(q,s,.04),Q(p,s,.04)],f,C.marco,'cal')}
 return {P,cara,caja,piedra,ventana,recta}
}
// La Virgen: túnica de pliegues verticales ceñida con cordón, manto que cae en cascada a los lados, velo, rostro y brazos
// abiertos hacia la ciudad. Cada pieza es una malla de curvas con la normal en cada vértice, para que la luz la redondee.
const mezcla=(a,b,t)=>a+(b-a)*t,suave=t=>{t=max(0,min(1,t));return t*t*(3-2*t)},campana=(x,w)=>Math.exp(-x*x/(w*w))
// Lee una tabla [y, valores...] con entrada y salida suaves entre renglón y renglón.
const tabla=(T,y)=>{let i=1;while(i<T.length-1&&T[i][0]<y)i++;const [a,b]=[T[i-1],T[i]],t=max(0,min(1,(y-a[0])/(b[0]-a[0])));return a.map((v,j)=>mezcla(v,b[j],t))}
export function* estatua(k,n){
 const [S,D]=EJE,mundo=(s,y,d)=>{const p=aMundo(s,d);return [p[0],y+PISO,p[1]]}
 // P: filas de puntos [s,y,d]. dentro(i,j): un punto del eje, para saber cuál es el lado de afuera.
 function malla(P,cerrada,dentro,color=()=>C.cal){
  const F=P.length,G=P[0].length,resta=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],N=P.map((f,i)=>f.map((p,j)=>{
   const u=resta(P[min(F-1,i+1)][j],P[max(0,i-1)][j]),v=resta(f[cerrada?(j+1)%G:min(G-1,j+1)],f[cerrada?(j+G-1)%G:max(0,j-1)]),q=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],l=hypot(...q)||1,e=resta(p,dentro(i,j)),s=(q[0]*e[0]+q[1]*e[1]+q[2]*e[2]<0?-1:1)/l
   return q.map(x=>x*s)}))
  // De noche los reflectores están al pie, hacia la plaza: alumbran más lo que mira hacia abajo y al frente.
  const W=P.map((f,i)=>f.map((p,j)=>{const m=N[i][j];return [mundo(...p),haciaMundo(...m),(.34+.86*max(0,-.5*m[1]-.8*m[2])+.16*abs(m[0]))*mezcla(1.12,.86,(p[1]-PIE)/15.3)]}))
  for(let i=1;i<F;i++)for(let j=0;j<(cerrada?G:G-1);j++){
   const g=(j+1)%G,q=[W[i-1][j],W[i-1][g],W[i][g],W[i][j]],r=q.filter((v,a)=>{const o=q[(a+1)%4][0];return hypot(v[0][0]-o[0],v[0][1]-o[1],v[0][2]-o[2])>1e-4})
   if(r.length>2)k(r.map(v=>v[0]),color(i,j),'cal',r.map(v=>v[1]),r.map(v=>v[2]))
  }
 }
 const escalones=(T,m)=>{const r=[];for(let i=1;i<T.length;i++)for(let j=0;j<m;j++)r.push(mezcla(T[i-1],T[i],j/m));r.push(T.at(-1));return r}
 // --- Túnica: [y sobre el pie, medio ancho, medio fondo, corrimiento hacia atrás, hondura del pliegue].
 const talle=[[0,2.02,1.6,.12,.085],[.5,1.93,1.5,.11,.085],[2.6,1.74,1.34,.06,.075],[5.4,1.5,1.14,0,.06],[7.6,1.28,.98,-.05,.045],[8.8,1.13,.88,-.08,.03],[9.05,1.2,.94,-.08,.008],[9.35,1.2,.94,-.08,.008],[9.6,1.14,.9,-.08,.02],[10.5,1.33,1.02,-.1,.016],[11.3,1.46,.94,-.02,.008],[12,1.2,.8,.05,0],[12.7,.6,.6,.1,0]]
 const g=n>1?44:n?18:9,alturas=n>1?[0,.45,1.3,2.4,3.6,4.8,6,7.1,8,8.8,9.05,9.35,9.6,10.1,10.6,11.1,11.6,12.1,12.7]:n?[0,.5,2.6,5.4,8.8,9.35,10.5,11.4,12.7]:[0,2.6,8.8,11.2,12.7]
 // Pliegue de paño pesado: lomo ancho y redondo, valle angosto.
 const pliegue=t=>{const c=cos(t);return c>0?c*.45:-Math.pow(-c,1.6)}
 malla(alturas.map(y=>{const [,a,b,o,h]=tabla(talle,y);return Array.from({length:g},(_,j)=>{const t=j*2*PI/g,r=1+(n?h*pliegue(t*12+.35*sin(y*.55+t*2))*(n>1?1:.5):0);return [S+a*cos(t)*r,PIE+y,D+o+b*sin(t)*r]})}),true,i=>[S,PIE+alturas[i],D])
 yield
 // --- Manto: a cada lado una cascada de vueltas blandas, desde el brazo hasta el ruedo; por detrás, un paño liso.
 {const m=n>1?9:n?6:4,ys=n>1?Array.from({length:25},(_,i)=>.55+i*.4333):n?Array.from({length:12},(_,i)=>.55+i*.945):[.55,3,6,8.6,10.95]
  for(const l of [-1,1]){
   const eje=y=>[S+l*mezcla(1.66,1.5,suave(y/11)),PIE+y,D+mezcla(.62,.4,y/11)]
   malla(ys.map(y=>{
    // La vuelta se hincha hacia abajo y se recoge de golpe: así cuelga un paño doblado.
    const f=(((y+l*.22)/1.72)%1+1)%1,onda=n?Math.pow(1-f,1.5)*suave(f/.16):.4,r=mezcla(.3,.42,suave((11-y)/9))+.22*onda*suave((10.6-y)/1.5),[s,,d]=eje(y)
    return Array.from({length:m},(_,j)=>{const t=j*2*PI/m;return [s+l*r*1.05*cos(t),PIE+y-.12*onda*max(0,cos(t)),d+r*1.15*sin(t)]})}),true,i=>eje(ys[i]))
   yield
  }
  if(n){const T=n>1?[.4,2,4,6,8,10,11.4]:[.4,5,11.4],w=n>1?12:5;malla(T.map(y=>{const a=mezcla(1.95,1.5,suave(y/10));return Array.from({length:w+1},(_,j)=>{const u=j/w*2-1;return [S+u*a,PIE+y,D+.72+mezcla(1.05,.55,y/11.4)*Math.sqrt(max(0,1-u*u*.92))+(n>1?.05*cos(u*15):0)]})}),false,i=>[S,PIE+T[i],D])}}
 yield
 // --- Velo: cae sobre los hombros y deja un hueco al frente para la cara, con el borde vuelto.
 const CARA=[S,PIE+13.62,D-.6]
 {const T=[[11.3,1.42,1,.12],[11.8,1.3,.98,.14],[12.5,1.02,.94,.16],[13.2,.92,.98,.16],[13.9,.93,1.03,.15],[14.5,.82,.95,.13],[14.95,.58,.7,.12],[15.22,.28,.34,.12],[15.3,.03,.03,.12]],w=n>1?30:n?12:7,ys=n>1?[11.3,11.7,12.1,12.5,12.9,13.3,13.7,14.1,14.5,14.8,15.05,15.22,15.3]:n?[11.3,12.5,13.6,14.6,15.3]:[11.4,13.6,15.3]
  malla(ys.map(y=>{const [,a,b,o]=tabla(T,y),abre=n?suave((y-12.35)/.5)*suave((14.75-y)/.35):0
   return Array.from({length:w},(_,j)=>{const t=j*2*PI/w-PI/2,frente=-sin(t),hueco=abre*suave((frente-.72)/.2),borde=n>1?.07*abre*campana(frente-.66,.13):0,caida=n>1?.025*cos(t*9)*suave((13.4-y)/1.4):0,r=1-.5*hueco+borde+caida;return [S+a*cos(t)*(1+borde+caida),PIE+y,D+o+b*sin(t)*r]})}),true,i=>[S,PIE+min(14.6,ys[i]),D+.1])}
 yield
 // --- Rostro: óvalo con frente, cuencas, nariz, labios y mentón insinuados. De lejos basta un óvalo.
 if(n){const u=n>1?14:4,v=n>1?17:5,filas=Array.from({length:v+1},(_,i)=>Array.from({length:u+1},(_,j)=>{
   const y=mezcla(-1,1,i/v),lim=Math.sqrt(max(0,1-y*y))*(y<0?1-.16*y*y:1),x=(j/u*2-1)*lim
   let d=.4*Math.sqrt(max(0,1-.92*(x*x+y*y)))
   if(n>1)d+=.05*campana(y-.3,.16)*campana(x,.55)-.085*(campana(x-.4,.19)+campana(x+.4,.19))*campana(y-.13,.12)+.035*(campana(x-.4,.13)+campana(x+.4,.13))*campana(y-.1,.06)+.15*campana(x,.11)*suave((.24-y)/.4)*suave((y+.3)/.1)+.05*campana(x,.24)*(campana(y+.47,.055)+campana(y+.6,.055))+.05*campana(x,.26)*campana(y+.84,.1)
   return [CARA[0]+x*.56,CARA[1]+y*.8,CARA[2]-d]}))
  malla(filas,false,()=>[S,PIE+13.62,D+.6],(i,j)=>{if(n<2)return C.sombra;const y=mezcla(-1,1,(i-.5)/v),x=((j+.5)/u*2-1);return abs(abs(x)-.42)<.2&&abs(y-.12)<.1||abs(x)<.24&&abs(y+.535)<.035?'#cfcabd':C.cal})
  // Cuello en sombra, bajo el mentón.
  if(n>1)malla([12.1,12.5,12.95].map(y=>Array.from({length:7},(_,j)=>{const t=PI*(j/6);return [S-.4*cos(t),PIE+y,D-.18-.42*sin(t)]})),false,()=>[S,PIE+12.5,D+.6],()=>C.sombra)}
 yield
 // --- Brazos: manga amplia y fruncida, puño abierto y mano con la palma hacia la ciudad.
 for(const l of [-1,1]){
  const puntos=[[.85,11.15,.05,.8],[1.75,11.02,-.08,.8],[2.75,10.45,-.4,.72],[3.75,9.82,-.85,.64],[4.6,9.32,-1.26,.56],[5.15,9.02,-1.52,.5],[5.38,8.9,-1.62,.45]],m=n>1?14:n?7:4
  const filas=n>1?escalones(puntos.map((_,i)=>i),2):n?[0,2,4,6]:[0,2.5,6],en=e=>{const i=min(puntos.length-2,Math.floor(e)),t=e-i,a=puntos[i],b=puntos[i+1];return a.map((v,j)=>mezcla(v,b[j],t))}
  // El giro del aro sigue el eje: la dirección media del brazo basta.
  const dir=[.83,-.42,-.36],alto=[.42,.9,0],lado=[dir[1]*alto[2]-dir[2]*alto[1],dir[2]*alto[0]-dir[0]*alto[2],dir[0]*alto[1]-dir[1]*alto[0]],aro=(c,r,t)=>[S+l*(c[0]+r*(alto[0]*cos(t)+lado[0]*sin(t))),PIE+c[1]+r*(alto[1]*cos(t)+lado[1]*sin(t)),D+c[2]+r*(alto[2]*cos(t)+lado[2]*sin(t))]
  malla(filas.map(e=>{const c=en(e);return Array.from({length:m},(_,j)=>{const t=j*2*PI/m,frunce=n>1?.045*sin(e*7.3+cos(t)*1.7)*suave((e-.8)/1.5)*suave((6-e)/.8):0,cuelga=1+.2*suave(-cos(t))*suave((e-1)/3);return aro(c,c[3]*cuelga*(1+frunce),t)})}),true,i=>{const c=en(filas[i]);return [S+l*c[0],PIE+c[1],D+c[2]]})
  {
   // Boca de la manga, en sombra.
   if(n){const c=puntos.at(-1),boca=[c,[c[0]-.2,c[1]+.1,c[2]+.08,.3]];malla(boca.map(q=>Array.from({length:m},(_,j)=>aro(q,q[3]*(q===c?1:1),j*2*PI/m))),true,()=>[S+l*6.4,PIE+8.4,D-2.1],()=>'#c9c4b7')}
   // Palma y dedos: tubos que se angostan. h, ancho de la palma; el pulgar arranca atrás y sube.
   const dedo=(ejes,w,p=.62)=>malla(ejes.map(([s,y,d,r])=>Array.from({length:w},(_,j)=>{const t=j*2*PI/w;return [S+l*(s+r*.3*sin(t)),PIE+y+r*p*sin(t),D+d+r*cos(t)]})),true,i=>[S+l*ejes[i][0],PIE+ejes[i][1],D+ejes[i][2]])
   if(n>1){
    dedo([[5.12,8.98,-1.5,.27],[5.5,8.84,-1.66,.26],[5.8,8.74,-1.8,.31],[6.1,8.68,-1.95,.33],[6.3,8.66,-2.05,.27],[6.36,8.66,-2.08,.03]],9,.5)
    for(let i=0;i<4;i++){const z=-1.8-.17*i,L=[.62,.74,.7,.54][i],a=.12+.06*i;dedo([[6.2,8.67,z,.085],[6.2+L*.45,8.68+.02*i,z-a*.5,.08],[6.2+L*.8,8.75+.03*i,z-a,.066],[6.2+L,8.84+.03*i,z-a*1.15,.012]],5,.9)}
    dedo([[5.62,8.84,-1.55,.1],[5.86,8.98,-1.42,.095],[6.06,9.12,-1.38,.07],[6.16,9.2,-1.37,.012]],5,.9)
   }else dedo([[5.1,8.98,-1.5,.2],[6.1,8.68,-1.95,.34],[6.95,8.8,-2.25,.06]],n?4:3,.5)
  }
  yield
 }
}
export function* santuario(k,n,suelo){
 const {P,cara,caja,piedra,ventana,recta}=lapiz(k,n),bajo=(s,d)=>{const [x,z]=aMundo(s,d);return min(-.3,suelo(x,z)-PISO-.8)}
 // Zócalos hasta el terreno por los cuatro lados de cada cuerpo.
 function pie([s0,s1,d0,d1,y0]){for(const [a,b,f] of [[[s0,d0],[s1,d0],[0,0,-1]],[[s0,d1],[s1,d1],[0,0,1]],[[s0,d0],[s0,d1],[-1,0,0]],[[s1,d0],[s1,d1],[1,0,0]]]){
  const t=n?ceil(hypot(b[0]-a[0],b[1]-a[1])/5):1;for(let i=0;i<t;i++){const p=[0,1].map(j=>a[j]+(b[j]-a[j])*i/t),q=[0,1].map(j=>a[j]+(b[j]-a[j])*(i+1)/t);cara([[p[0],min(y0-.1,bajo(...p)),p[1]],[q[0],min(y0-.1,bajo(...q)),q[1]],[q[0],y0,q[1]],[p[0],y0,p[1]]],f,C.zocalo,'piedra',n?.1:-1)}}}
 // --- Portada: bloque blanco con dos pilastras a cada lado de la puerta, cornisa y pretil.
 const W=FACHADA.s,H=FACHADA.alto,F=FACHADA.fondo,m=W/2,r=1.75,ya=3.95,yb=.32
 pie(cuerpos.portada)
 const cal=(s0,s1,y0,y1,d=0)=>cara([[s0,y0,d],[s1,y0,d],[s1,y1,d],[s0,y1,d]],[0,0,-1],C.cal,'cal',.95)
 cal(0,m-r,0,H);cal(m+r,W,0,H);cal(m-r,m+r,ya+r,H)
 {const seg=n>1?14:n?8:4,a=i=>[m-r*cos(i*PI/seg),ya+r*sin(i*PI/seg)]
  for(let i=0;i<seg;i++){const [p,q]=a(i),[s,t]=a(i+1);cara([[p,q,0],[s,t,0],[s,ya+r,0],[p,ya+r,0]],[0,0,-1],C.cal,'cal',.95)
   if(n){cara([[p,q,0],[s,t,0],[s,t,.85],[p,q,.85]],[m-(p+s)/2,-1,0],C.sombra,'cal',.7);const e=.38,A=j=>[m-(r+e)*cos(j*PI/seg),ya+(r+e)*sin(j*PI/seg)],[u,v]=A(i),[w,x]=A(i+1);cara([[p,q,-.16],[s,t,-.16],[w,x,-.16],[u,v,-.16]],[0,0,-1],C.cal,'cal',1);cara([[u,v,-.16],[w,x,-.16],[w,x,0],[u,v,0]],[(u+w)/2-m,1,0],C.sombra,'cal',.8)}
   // Abanico de hierro sobre fondo oscuro.
   cara([[m,ya,.85],[p,q,.85],[s,t,.85]],[0,0,-1],C.vano,'solid',0)
   if(n>1){const R=.95;cara([[m+(p-m)*.18-.03,ya+(q-ya)*.18,.8],[m+(p-m)*.18+.03,ya+(q-ya)*.18,.8],[p+.03,q,.8],[p-.03,q,.8]],[0,0,-1],'#4a4f52','solid',0)}}
  if(n){for(const s of [-1,1])cara([[m+s*r,yb,0],[m+s*r,yb,.85],[m+s*r,ya,.85],[m+s*r,ya,0]],[-s,0,0],C.sombra,'cal',.7);caja(m-.32,m+.32,ya+r-.1,ya+r+.75,-.3,0,C.cal,'cal','d',1)}
  // Puerta de dos hojas: negra con la gran X roja.
  const w=r,p=(s,y,d=.8)=>[m+s,yb+y,d],h=ya-yb;cara([p(-w,0),p(w,0),p(w,h),p(-w,h)],[0,0,-1],C.reja,'solid',.1)
  const g=.62;for(const s of [-1,1]){cara([p(-w*s,0,.74),p(-(w-g)*s,0,.74),p(w*s,h-g*.9,.74),p(w*s,h,.74)],[0,0,-1],C.rojo,'solid',.12);cara([p(-w*s,0,.74),p(w*s,h,.74),p((w-g)*s,h,.74),p(-w*s,g*.9,.74)],[0,0,-1],C.rojo,'solid',.12)}
  if(n>1){cara([p(-.02,0,.7),p(.02,0,.7),p(.02,h,.7),p(-.02,h,.7)],[0,0,-1],'#14181a','solid',0);for(const s of [-.2,.2])caja(m+s-.03,m+s+.03,yb+1.1,yb+2.1,.6,.66,'#b9bcc0','solid','',.1)}
 }
 if(n){
  // Zócalo, dos pilastras por lado, cornisa y pretil.
  for(const [a,b] of [[0,m-r-.45],[m+r+.45,W]]){
   caja(a-.12,b+.1,0,1.75,-.42,0,C.cal,'cal','d',.9);caja(a-.18,b+.16,1.75,2.05,-.52,0,C.cal,'cal','d',1)
   for(const [p,q,d] of a<1?[[.2,1.25,.3],[1.5,2.7,.2]]:[[W-1.25,W-.2,.3],[W-2.7,W-1.5,.2]]){caja(p,q,2.05,6.5,-d,0,C.cal,'cal','dt',.95);if(n>1)caja(p+.28,q-.28,2.5,6.1,-d-.07,-d,C.sombra,'cal','d',.9);caja(p-.08,q+.08,6.35,6.62,-d-.1,0,C.cal,'cal','d',1)}
   // Placas de piedra: en la foto no se alcanzan a leer; van lisas.
   if(n>1){const c=a<1?1.55:W-1.55;caja(c-.62,c+.62,.55,1.35,-.46,-.42,'#8f908b','solid','d',.3)}
  }
  caja(-.1,W+.1,6.62,6.95,-.42,0,C.cal,'cal','d',1);if(n>1)caja(m-.72,m+.72,6.02+.75,7.2,-.46,-.4,'#cfc5a4','solid','d',.4)
  caja(m-2.6,m+2.6,0,.16,-1.75,-.4,'#b8b3a6','piedra','d',.2);caja(m-2.1,m+2.1,.16,yb,-1.15,.8,'#c3beb1','piedra','d',.2)
 }
 // Costados y espalda del bloque; el pretil es blanco por dentro.
 for(const [s,f] of [[0,-1],[W,1]]){cara([[s,0,0],[s,0,.55],[s,H,.55],[s,H,0]],[f,0,0],C.cal,'cal',.8);piedra('d',s,.55,F,0,H-.25,f);cara([[s,H-.25,.55],[s,H-.25,F],[s,H,F],[s,H,.55]],[f,0,0],C.cal,'cal',.6)}
 cara([[0,H,0],[W,H,0],[W,H,F],[0,H,F]],[0,1,0],C.cal,'cal',.8)
 caja(EJE[0]-2.2,EJE[0]+2.2,H,PIE,EJE[1]-1.75,EJE[1]+1.75,C.cal,'cal','',1)
 yield* estatua(k,n)
 // --- Nave de piedra con cubierta de teja; un piñón blanco asoma detrás de la estatua.
 {
  const [s0,s1,d0,d1,,h]=cuerpos.nave,c=(s0+s1)/2,y=h+1.75,v=.5
  pie(cuerpos.nave)
  const vs=[[6.3,8.1,2.2,5.5],[9.6,11.4,2.2,5.5]],w=piedra('d',s1,d0,12.3,0,h,1,n?vs:[]);if(n)for(const q of vs)ventana(w,...q)
  piedra('d',s1,20,d1,0,h,1);piedra('d',s1,12.3,20,6.2,h,1);piedra('d',s0,d0,10,0,h,-1);piedra('d',s0,10,d1,6,h,-1)
  piedra('s',d1,s0,s1,4.6,h,1);cara([[s0,h,d1],[s1,h,d1],[c,y,d1]],[0,0,1],C.piedra,'laja',.2)
  cara([[s0,H,d0],[s1,H,d0],[s1,h,d0],[s0,h,d0]],[0,0,-1],C.cal,'cal',.8);cara([[s0,h,d0],[s1,h,d0],[c,y,d0]],[0,0,-1],C.cal,'cal',.8)
  for(const [a,g] of [[s0,-1],[s1,1]])cara([[a+g*v,h-.22,d0+.1],[a+g*v,h-.22,d1+.4],[c,y+.1,d1+.4],[c,y+.1,d0+.1]],[g*.42,1,0],C.teja,'teja',.1)
  if(n)for(const [a,g] of [[s0,-1],[s1,1]])cara([[a+g*v,h-.42,d0+.1],[a+g*v,h-.42,d1+.4],[a+g*v,h-.2,d1+.4],[a+g*v,h-.2,d0+.1]],[g,0,0],'#4a3a30','solid',.05)
 }
 yield
 // --- Crucero sur: puerta y dos ventanas hacia la plaza, cubierta roja.
 {
  const [s0,s1,d0,d1,,h]=cuerpos.crucero,m=(d0+d1)/2,y=h+1.3
  pie(cuerpos.crucero)
  const vs=[[s0+.55,s0+1.75,2.1,4.9],[s0+2.35,s0+3.55,0,3],[s0+4.15,s0+5.35,2.1,4.9]],w=piedra('s',d0,s0,s1,0,h,-1,n?vs:[])
  if(n){ventana(w,...vs[0]);ventana(w,...vs[2]);const [a,b,p,q]=vs[1];recta(w,a,b,p,q,C.reja);cara([w.Q((a+b)/2-.13,p,.05),w.Q((a+b)/2+.13,p,.05),w.Q((a+b)/2+.13,q,.05),w.Q((a+b)/2-.13,q,.05)],w.f,C.rojo,'solid',.1);cara([w.Q(a+.1,1.9,.01),w.Q(b-.1,1.9,.01),w.Q(b-.1,2.16,.01),w.Q(a+.1,2.16,.01)],w.f,C.rojo,'solid',.1)}
  piedra('d',s1,d0,d1,0,h,1);cara([[s1,h,d0],[s1,h,d1],[s1,y,m]],[1,0,0],C.piedra,'laja',.2);piedra('s',d1,s0,s1,0,h,1)
  for(const [a,g] of [[d0,-1],[d1,1]])cara([[s0,h-.15,a+g*.45],[s1+.4,h-.15,a+g*.45],[s1+.4,y+.08,m],[s0,y+.08,m]],[0,1,g*.4],C.zinc,'solid',.05)
 }
 // --- Casa cural: dos pisos de piedra, techo rojo y torreón con capirote blanco.
 {
  const [s0,s1,d0,d1,,h]=cuerpos.casa,m=(d0+d1)/2,y=h+1.7
  pie(cuerpos.casa)
  const alto=[[-6.6,-4.7],[-3.7,-1.8],[-.8,1.1]].map(q=>[...q,3.75,5.3]),abajo=[[-7.6,-6.5,1.1,2.4],[-5.4,-3.3,0,2.7],[-1.9,-.5,1.1,2.5],[.6,1.8,1.1,2.5]]
  if(n){for(const [y0,y1,vs] of [[0,3.1,abajo],[3.1,h,alto]]){const w=piedra('s',d0,s0,s1,y0,y1,-1,vs);for(const q of vs)q[2]===0?ventana(w,...q,false):recta(w,...q)}
   const vn=[[12,13.6],[15.4,17],[18.8,20.4]].map(q=>[...q,3.75,5.2]),w=piedra('d',s0,d0,d1,3.1,h,-1,vn);for(const q of vn)recta(w,...q);piedra('d',s0,d0,d1,0,3.1,-1)
  }else{piedra('s',d0,s0,s1,0,h,-1);piedra('d',s0,d0,d1,0,h,-1)}
  piedra('s',d1,s0,s1,4.6,h,1);cara([[s0,h,d0],[s0,h,d1],[s0,y,m]],[-1,0,0],C.piedra,'laja',.2)
  for(const [a,g] of [[d0,-1],[d1,1]])cara([[s0-.45,h-.1,a+g*.6],[s1,h-.1,a+g*.6],[s1,y+.08,m],[s0-.45,y+.08,m]],[0,1,g*.28],C.zinc,'solid',.05)
  if(n)cara([[s0-.45,h-.32,d0-.6],[s1,h-.32,d0-.6],[s1,h-.1,d0-.6],[s0-.45,h-.1,d0-.6]],[0,0,-1],'#4a3a30','solid',.05)
  const [u,v,R]=TORREON,g=n>1?16:n?10:6,A=(r,y,i)=>{const t=i*2*PI/g;return [u+r*cos(t),y,v+r*sin(t)]},b=bajo(u,v)
  for(const [r0,y0,r1,y1,c,t] of [[R,b,R,6.7,C.piedra,'laja'],[R+.12,6.7,R+.12,6.95,C.rojo,'solid'],[R-.05,6.95,R-.05,7.75,C.cal,'cal'],[R+.15,7.75,R+.1,7.9,C.rojo,'solid'],[R+.05,7.9,.1,10.2,C.cal,'cal'],[.12,10.2,.03,10.8,C.reja,'solid']])for(let i=0;i<g;i++){if(!n&&c===C.rojo)continue
   const q=[A(r0,y0,i),A(r0,y0,i+1),A(r1,y1,i+1),A(r1,y1,i)],a=(i+.5)*2*PI/g;cara(q,[cos(a),(r0-r1)/max(.1,y1-y0),sin(a)],c,t==='piedra'?'laja':t,.3)
   if(n>1&&y0===6.95&&i%2)cara([A(r0+.02,7.05,i+.2),A(r0+.02,7.05,i+.8),A(r0+.02,7.65,i+.8),A(r0+.02,7.65,i+.2)],[cos(a),0,sin(a)],C.rojo,'solid',.1)}
 }
 yield
 // --- Cuerpo oriental hacia el patio de los carros, con su galería baja y los garajes. De lejos no va: queda detrás, y al
 // crecer con la distancia se saldría del filo.
 if(n){
  const [s0,s1,d0,d1,y0,h]=cuerpos.oriental,L=[[-7.8,-5.6],[-4.6,-2.2],[-.8,.8],[2.6,3.6],[5.1,6.1]].map(q=>[...q,1.9,3.5])
  pie(cuerpos.oriental);const w=piedra('s',d1,s0,s1,n?.7:y0,h,1,n?L:[]);if(n)for(const q of L)recta(w,...q)
  piedra('d',s0,d0,d1,y0,h,-1);piedra('d',s1,d0,d1,y0,h,1);piedra('s',d0,s0,s1,3.1,h,-1);cara([[s0,h-.02,d0],[s1,h-.02,d0],[s1,h-.02,d1],[s0,h-.02,d1]],[0,1,0],'#a9a79f','piedra',.05)
  const g=cuerpos.galeria;pie(g);if(n){const V=[[-8,-4.6,g[4],-.2],[-3,-1.6,g[4]+.9,-.4],[-.6,.5,g[4],-.4],[2,3.3,g[4]+.9,-.4],[4.3,5.5,g[4]+.9,-.4]],w=piedra('s',g[3],g[0],g[1],g[4],g[5],1,V);V.forEach((q,i)=>recta(w,...q,i?C.vano:C.reja))}else piedra('s',g[3],g[0],g[1],g[4],g[5],1)
  for(const [a,f] of [[g[0],-1],[g[1],1]])piedra('d',a,g[2],g[3],g[4],g[5],f);cara([[g[0]-.2,g[5]+.7,g[2]],[g[1]+.2,g[5]+.7,g[2]],[g[1]+.2,g[5],g[3]+.45],[g[0]-.2,g[5],g[3]+.45]],[0,1,.3],C.teja,'teja',.05)
  const q=cuerpos.garaje;pie(q);if(n){const V=[[-16.4,-15.2,q[4]+.8,-.5],[-14,-12.9,q[4],-.4],[-12.4,-9.2,q[4],-.3]],w=piedra('s',q[3],q[0],q[1],q[4],q[5],1,V);V.forEach((v,i)=>recta(w,...v,i?C.reja:C.vano));piedra('d',q[0],q[2],q[3],q[4],q[5],-1)
   cara([[q[0]-.3,q[5]+.1,q[2]],[q[1],q[5]+.1,q[2]],[q[1],q[5],q[3]+.4],[q[0]-.3,q[5],q[3]+.4]],[0,1,.05],'#c9cac6','solid',.05);piedra('s',q[2],q[0],q[1],q[4],q[5],-1);piedra('d',q[1],g[3],q[3],q[4],q[5],1)}
 }
 // --- Capilla vieja: piñón blanco con puerta de arco, muros de piedra y teja.
 if(n){
  const {q,y,alto,sube}=vieja,L=hypot(q[1][0]-q[0][0],q[1][1]-q[0][1]),A=hypot(q[3][0]-q[0][0],q[3][1]-q[0][1]),en=(a,b,h)=>{const e=[0,1].map(i=>q[0][i]+(q[1][i]-q[0][i])*a+((q[3][i]+(q[2][i]-q[3][i])*a)-(q[0][i]+(q[1][i]-q[0][i])*a))*b);return [e[0],y+h,e[1]]}
  const N=[(q[1][0]-q[0][0])/L,0,(q[1][1]-q[0][1])/L],T=[(q[3][0]-q[0][0])/A,0,(q[3][1]-q[0][1])/A],neg=v=>v.map(x=>-x),b=.12
  const pone=(p,c,t,f)=>k(p,c,t,f,p.map(()=>b)),bj=(a,b)=>min(-.3,suelo(en(a,b,0)[0],en(a,b,0)[2])-y-.8)
  for(const [v,f] of [[0,neg(T)],[1,T]])for(let i=0;i<4;i++)pone([en(i/4,v,bj(i/4,v)),en((i+1)/4,v,bj((i+1)/4,v)),en((i+1)/4,v,alto),en(i/4,v,alto)],C.piedra,'laja',f)
  pone([en(1,0,bj(1,0)),en(1,1,bj(1,1)),en(1,1,alto),en(1,0,alto)],C.piedra,'laja',N);pone([en(1,0,alto),en(1,1,alto),en(1,.5,alto+sube)],C.cal,'cal',N)
  // Fachada al occidente: piedra a los lados del arco blanco.
  const w=.17,c=.5;for(const [p,r] of [[0,c-w],[c+w,1]])pone([en(0,p,bj(0,p)),en(0,r,bj(0,r)),en(0,r,alto),en(0,p,alto)],C.piedra,'laja',neg(N))
  pone([en(0,c-w,2.7),en(0,c+w,2.7),en(0,c+w,alto),en(0,c-w,alto)],C.cal,'cal',neg(N));pone([en(0,0,alto),en(0,1,alto),en(0,.5,alto+sube)],C.cal,'cal',neg(N))
  pone([en(.02,c-w,-.1),en(.02,c+w,-.1),en(.02,c+w,2.75),en(.02,c-w,2.75)],'#2b211b','solid',neg(N))
  if(n>1)for(const s of [-1,1])pone([en(-.004,c+s*w,0),en(-.004,c+s*(w+.05),0),en(-.004,c+s*(w+.05),2.95),en(-.004,c+s*w,2.95)],C.cal,'cal',neg(N))
  for(const [v,f] of [[-.09,-1],[1.09,1]])pone([en(-.04,v,alto-.25),en(1.03,v,alto-.25),en(1.03,.5,alto+sube+.08),en(-.04,.5,alto+sube+.08)],C.teja,'teja',[f*T[0]*.6,1,f*T[2]*.6])
 }
}
