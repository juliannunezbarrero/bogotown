// Cumbre de Monserrate: basílica, atrio, viacrucis, restaurantes, tiendas y miradores. Se camina de verdad.
// La forma del templo y de las casas está en santuarioMonserrate.js y monserrateCasas.js, que comparte la silueta lejana.
// Aquí van los pisos (capa de pisosCerro.js), los choques, el mobiliario y la luz de noche. Lo de 16b (sendero,
// teleférico y funicular) está en subidaMonserrate.js; los empalmes, en monserrateComun.js.
import {calDeNoche} from './render.js'
import {altura,cargarPagina} from './relieve.js'
import {pisosCerro,ESCALON} from './pisosCerro.js'
import {basilica,aMundo,aLocal,haciaMundo,PISO,COLOR} from './santuarioMonserrate.js'
import {casas,casaSimple,cubierta,corredor,frentes,TECHOS} from './monserrateCasas.js'
import {ID_MONSERRATE,orientar} from './santuariosLejanos.js'
import {atrio,caminos,viacrucis,antenas,reflectores,astas,faroles,quiosco,caseta,pozo} from './monserrateDatos.js'
const {abs,min,max,hypot,floor,ceil,cos,sin,atan2,PI}=Math
export const celdasMonserrate=['13_28','13_29','14_29']
const LADO=8,clave=(x,z)=>floor(x/LADO)*4096+floor(z/LADO)
const dentro=(p,x,z)=>{let s=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const [a,b]=p[i],[c,d]=p[j];if((b>z)!==(d>z)&&x<(c-a)*(z-b)/(d-b)+a)s=!s}return s}
const suave=t=>{t=max(0,min(1,t));return t*t*(3-2*t)}

// --- Pisos -----------------------------------------------------------------------------------------
// Cuerpo cerrado del templo, en su marco: ahí no hay piso que pisar.
const cerrado=(u,v)=>v>4.9&&u>4.25&&u<21.3||v>12.2&&u>4.25&&u<26.4||v>24.1&&u<4.3
function enAtrio(x,z){
 const [u,v]=aLocal(x,z)
 if(u>=-.3&&u<=29.9&&v>=-.3&&v<=40.2)return !cerrado(u,v)
 return dentro(atrio,x,z)
}
// Atrio: sigue el terreno sin bajar de un plano que cae 19 % hacia el teleférico, como se ve en foto; las gradas del
// pórtico bajan desde el piso del templo hasta encontrarlo.
function cotaAtrio(x,z){
 const [u,v]=aLocal(x,z)
 if(u>=-.3&&u<=29.9&&v>=-.3&&v<=40.2)return PISO
 return max(explanada(x,z,[u,v]),min(PISO,grada(u,v)))
}
function explanada(x,z,[u,v]=aLocal(x,z)){
 const h=altura(x,z)+.22,plano=623.1+.19*min(v,0)-.06*max(0,15-u)-.1*max(0,u-22)
 return v<6?max(h,plano-max(0,v)*.6):h
}
const HUELLA=.36,ALZA=.155
const grada=(u,v)=>PISO-ALZA/HUELLA*max(0,-.3-v,(u-29.9)*(v>40.2?9:1))
let obra=null
// Una sola vez, con el relieve ya en memoria: cotas de los caminos, bordes con baranda y choques.
export function cumbre(){
 if(obra)return obra
 const tramos=[],rejilla=new Map(),muros=new Map()
 const anotar=(m,q,x0,z0,x1,z1)=>{for(let i=floor(x0/LADO);i<=floor(x1/LADO);i++)for(let j=floor(z0/LADO);j<=floor(z1/LADO);j++){const k=i*4096+j;if(!m.has(k))m.set(k,[]);m.get(k).push(q)}}
 const muro=(a,b,y0,y1,g=0)=>anotar(muros,{x:a[0],z:a[1],dx:b[0]-a[0],dz:b[1]-a[1],y0,y1,g},min(a[0],b[0])-1,min(a[1],b[1])-1,max(a[0],b[0])+1,max(a[1],b[1])+1)
 // Cotas de los pisos en un punto: el atrio y cada camino.
 function cotas(x,z){
  const r=[];if(enAtrio(x,z))r.push([cotaAtrio(x,z),null,0])
  for(const s of rejilla.get(clave(x,z))??[]){
   const l2=s.dx*s.dx+s.dz*s.dz,t=((x-s.x)*s.dx+(z-s.z)*s.dz)/l2,e=t<0?-t:t>1?t-1:0,l=Math.sqrt(l2)
   const lado=abs((x-s.x)*s.dz-(z-s.z)*s.dx)/l
   const lejos=hypot(lado,e*l)
   if(lejos>s.w)continue
   // De un mismo camino manda el tramo más cercano; los codos se cubren con la punta redonda del vecino.
   const h=s.y+(s.h-s.y)*max(0,min(1,t)),previo=r.find(q=>q[1]===s.camino)
   if(!previo)r.push([h,s.camino,lejos]);else if(lejos<previo[2]-1e-6){previo[0]=h;previo[2]=lejos}
  }
  return r
 }
 const cercano=(x,z,y,menos)=>{let m=null;for(const [h,c] of cotas(x,z))if(c!==menos&&(m===null||abs(h-y)<abs(m-y)))m=h;return m}
 for(const c of caminos){
  // Una estación cada 1,5 m; la cota, el punto más alto del terreno a lo ancho, suavizado.
  const q=[];c.p.forEach((a,i)=>{if(!i){q.push([...a]);return}const b=c.p[i-1],n=ceil(hypot(a[0]-b[0],a[1]-b[1])/1.5);for(let k=1;k<=n;k++)q.push([b[0]+(a[0]-b[0])*k/n,b[1]+(a[1]-b[1])*k/n])})
  const N=q.length,w=c.ancho/2,s=[0];for(let i=1;i<N;i++)s.push(s[i-1]+hypot(q[i][0]-q[i-1][0],q[i][1]-q[i-1][1]))
  const lado=q.map((_,i)=>{const a=q[max(0,i-1)],b=q[min(N-1,i+1)],l=hypot(b[0]-a[0],b[1]-a[1]);return [-(b[1]-a[1])/l,(b[0]-a[0])/l]})
  const bruto=q.map(([x,z],i)=>max(...[-1,-.5,0,.5,1].map(k=>altura(x+lado[i][0]*w*k,z+lado[i][1]*w*k)))+.22)
  const alzar=(y,h)=>{for(let v=0;v<4;v++){const o=y.slice();for(let i=1;i<N-1;i++)y[i]=max((o[i-1]+2*o[i]+o[i+1])/4,h(i))}return y}
  let y=alzar(bruto.slice(),i=>bruto[i])
  // Empalmes: donde el camino pisa el atrio u otro camino ya puesto, toma su cota; la diferencia se reparte en 14 m.
  const fijos=[]
  if(c.inicio)fijos.push([0,altura(...q[0])+c.inicio])
  if(c.puerta){const i=q.reduce((m,p,k)=>hypot(p[0]-c.puerta[0],p[1]-c.puerta[1])<hypot(q[m][0]-c.puerta[0],q[m][1]-c.puerta[1])?k:m,0);fijos.push([i,altura(...(c.cotaEn??c.puerta))+.25])}
  const anclas=fijos.slice()
  q.forEach(([x,z],i)=>{
   const h=cercano(x,z,y[i],c);if(h===null||anclas.some(f=>abs(s[f[0]]-s[i])<4))return
   fijos.push([i,h])
   // Descansillo a ras justo antes de entrar al otro piso.
   for(const j of [i-1,i+1])if(q[j]&&cercano(...q[j],h,c)===null)fijos.push([j,cercano((x+q[j][0])/2,(z+q[j][1])/2,h,c)??h])
  })
  if(fijos.length){
   const falta=fijos.map(([i,h])=>h-y[i])
   y=y.map((h,i)=>{let a=0,p=0,cerca=99;fijos.forEach(([k],n)=>{const d=abs(s[k]-s[i]),g=1/(d*d+1e-4);a+=falta[n]*g;p+=g;cerca=min(cerca,d)});return max(altura(...q[i])+.25,h+a/p*(1-suave(cerca/14)))})
  }
  // Ninguna escalera pasa de 45 %: lo que falte se sube desde abajo.
  const quieto=new Set(fijos.map(f=>f[0])),sube=(i,j)=>{if(!quieto.has(i))y[i]=max(y[i],y[j]-.45*abs(s[i]-s[j]))}
  for(let i=1;i<N;i++)sube(i,i-1);for(let i=N-2;i>=0;i--)sube(i,i+1)
  c.q=q;c.y=y;c.lado=lado;c.s=s
  for(let i=1;i<N;i++){const [a,b]=[q[i-1],q[i]],t={x:a[0],z:a[1],dx:b[0]-a[0],dz:b[1]-a[1],y:y[i-1],h:y[i],w,camino:c};tramos.push(t);anotar(rejilla,t,min(a[0],b[0])-w,min(a[1],b[1])-w,max(a[0],b[0])+w,max(a[1],b[1])+w)}
 }
 // Los pedestales del viacrucis se corren lo justo para no pisar los caminos.
 for(const e of viacrucis)for(let v=0;v<6;v++)for(const c of caminos)for(const [x,z] of c.q){const d=hypot(e[0]-x,e[1]-z)||.01,f=c.ancho/2+1.6-d;if(f>0){e[0]+=(e[0]-x)/d*f;e[1]+=(e[1]-z)/d*f}}
 // Un borde es abierto si al otro lado hay piso o terreno a un escalón; si no, lleva baranda.
 const abierto=(x,z,y)=>cotas(x,z).some(([h])=>abs(h-y)<ESCALON)||abs(altura(x,z)+.19-y)<ESCALON
 const bordes=[]
 const puertas=caminos.filter(c=>c.puerta).map(c=>c.puerta)
 const borde=(a,b,ya,yb,nx,nz,tipo,propio=null)=>{
  if(puertas.some(p=>min(hypot(a[0]-p[0],a[1]-p[1]),hypot(b[0]-p[0],b[1]-p[1]))<2.8))return
  const x=(a[0]+b[0])/2+nx*.35,z=(a[1]+b[1])/2+nz*.35,y=(ya+yb)/2
  if(abierto(x,z,y)||edificio(x,z))return
  // Tampoco se cierra el paso de otro camino que entra subiendo.
  if(cotas((a[0]+b[0])/2,(a[1]+b[1])/2).some(([h,c])=>c!==propio&&abs(h-y)<.9))return
  bordes.push({a,b,ya,yb,nx,nz,tipo});muro(a,b,min(ya,yb)-.5,max(ya,yb)+1.05)
 }
 const enCasa=casas.map(c=>c.q),edificio=(x,z)=>enCasa.some(q=>dentro(q,x,z))||(()=>{const [u,v]=aLocal(x,z);return u>-.3&&u<26.6&&v>-.2&&v<62.5&&cerrado(u,v)})()
 for(const c of caminos)for(let i=1;i<c.q.length;i++)for(const g of [-1,1]){
  const w=c.ancho/2,P=k=>[c.q[k][0]+c.lado[k][0]*w*g,c.q[k][1]+c.lado[k][1]*w*g]
  borde(P(i-1),P(i),c.y[i-1],c.y[i],c.lado[i][0]*g,c.lado[i][1]*g,c.baranda??'muro',c)
 }
 for(let i=0;i<atrio.length;i++){
  const a=atrio[i],b=atrio[(i+1)%atrio.length],l=hypot(b[0]-a[0],b[1]-a[1]),n=ceil(l/1.5);let nx=(b[1]-a[1])/l,nz=(a[0]-b[0])/l
  if(dentro(atrio,(a[0]+b[0])/2+nx*.2,(a[1]+b[1])/2+nz*.2)){nx=-nx;nz=-nz}
  // El lado que toca el piso del templo no es un borde.
  const [u,v]=aLocal((a[0]+b[0])/2+nx*.3,(a[1]+b[1])/2+nz*.3);if(u>-.1&&u<29.8&&v>-.1&&v<40)continue
  for(let k=0;k<n;k++){const p=[a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n],q=[a[0]+(b[0]-a[0])*(k+1)/n,a[1]+(b[1]-a[1])*(k+1)/n],h=r=>cotaAtrio(r[0]-nx*.02,r[1]-nz*.02);borde(p,q,h(p),h(q),nx,nz,'muro')}
 }
 // Templo: machones, pilares, muros y antepechos de la galería. Las puertas están cerradas.
 const W=(u0,v0,u1,v1,y1=12,g=.05)=>muro(aMundo(u0,v0),aMundo(u1,v1),PISO-14,PISO+y1,g)
 W(.3,.5,4,.5,6,.4);W(22.6,.5,26.4,.5,6,.4);for(const u of [10.95,18.2])W(u-.4,.95,u+.4,.95,6,.6)
 W(.4,1,.4,24.1,1,.15);for(const v of [1.5,6.3,11.3,16.3,22.4])W(.4,v-(v<2||v>20?.3:.4),.4,v+(v>20?1.6:.4),6,.15)
 W(4.25,4.9,4.25,24.1);W(4.25,4.9,21.3,4.9);W(21.3,4.9,21.3,12.2);W(21.3,12.2,26.4,12.2);W(26.4,12.2,26.4,51.9);W(.3,24.1,4.25,24.1)
 for(const [a,b] of [[1,2],[5,6.7],[9.7,12.2]])W(26.2,a,26.2,b,6,.2)
 for(const [a,b] of [[[-.3,24.1],[-2.8,24.1]],[[-2.8,24.1],[-2.8,39.4]],[[-2.8,39.4],[.2,39.4]],[[.2,39.4],[.2,62.5]],[[26.3,51.9],[26.3,62.5]]])W(...a,...b)
 for(let i=0;i<12;i++){const p=k=>[13.25+13*cos(PI-k*PI/12),62.5+13*sin(PI-k*PI/12)];W(...p(i),...p(i+1))}
 for(const c of casas)for(const f of frentes(c.q))muro(f.a,f.b,c.y-12,c.y+c.alto,.05)
 // Puestos del corredor: mostrador corrido a cada lado, con un paso entre puesto y puesto cerrado por la caseta.
 const puestos=[]
 {
  const c=caminos.find(c=>c.id===360394834),r=2.25
  for(const g of [-1,1]){
   let desde=3.2,n=0
   while(desde+3.7<c.s.at(-1)-1){
    const en=d=>{let i=1;while(i<c.s.length-1&&c.s[i]<d)i++;const t=(d-c.s[i-1])/(c.s[i]-c.s[i-1]),m=(a,b)=>a+(b-a)*t;return {x:m(c.q[i-1][0],c.q[i][0]),z:m(c.q[i-1][1],c.q[i][1]),y:m(c.y[i-1],c.y[i]),nx:c.lado[i][0]*g,nz:c.lado[i][1]*g}}
    const p=en(desde),q=en(desde+3.6),A=[p.x+p.nx*r,p.z+p.nz*r],B=[q.x+q.nx*r,q.z+q.nz*r],fondo=3
    const D=[p.x+p.nx*(r+fondo),p.z+p.nz*(r+fondo)],E=[q.x+q.nx*(r+fondo),q.z+q.nz*(r+fondo)]
    n++;desde+=3.75
    const choca=[A,B,D,E,[(D[0]+E[0])/2,(D[1]+E[1])/2]].some(([x,z])=>edificio(x,z)||dentro(atrio,x,z))
    if(choca)continue
    puestos.push({A,B,D,E,y:(p.y+q.y)/2,yA:p.y,yB:q.y,n:n+(g>0?5:0),comida:desde>62})
    muro(A,B,p.y-2,p.y+3,.05);muro(A,D,p.y-2,p.y+3,.05);muro(B,E,p.y-2,p.y+3,.05);muro(D,E,p.y-2,p.y+3,.05)
   }
  }
 }
 const poste=(x,z,g)=>muro([x-.02,z],[x+.02,z],0,PISO+40,g)
 for(const [x,z] of faroles)poste(x,z,.14)
 for(const [x,z] of [...reflectores,...astas])poste(x,z,.2)
 for(const [x,z] of viacrucis)poste(x,z,1.15)
 poste(...quiosco,2.6);poste(...caseta,1.2);poste(...pozo,.9)
 const piso=(x,z,y)=>{
  const r=cotas(x,z);let m=null
  for(const [h] of r)if(h<=y+ESCALON&&h>=y-1.2&&(m===null||abs(h-y)<abs(m-y)))m=h
  // Donde dos pisos se montan se pisa el de encima, que es el que se ve.
  if(m!==null)for(const [h] of r)if(h>m&&h-m<.3)m=h
  return m
 }
 const choca=(x,z,r,y,alto=1.7)=>{
  for(const s of muros.get(clave(x,z))??[]){
   if(y+alto<s.y0||y>s.y1-.05)continue
   const l2=s.dx*s.dx+s.dz*s.dz,t=l2?max(0,min(1,((x-s.x)*s.dx+(z-s.z)*s.dz)/l2)):0,d=r+s.g
   if((x-s.x-s.dx*t)**2+(z-s.z-s.dz*t)**2<d*d)return true
  }
  return false
 }
 obra={cotas,piso,choca,bordes,puestos,muros}
 pisosCerro.push({x0:3265,x1:3530,z0:6930,z1:7372,piso,choca,camara:(x,z,r,ojos)=>choca(x,z,r,ojos-.1,.2)})
 return obra
}
export async function prepararCelda(){
 if(obra)return
 await Promise.all([[3264,7181],[3400,7100],[3400,7300],[3500,7100],[3500,7300]].map(p=>cargarPagina(...p)))
 cumbre()
}

// --- Dibujo ----------------------------------------------------------------------------------------
const BARANDA={verde:'#2f5a48',roja:'#7a2f27'},LOSA=['#aca596','#a19a8c','#b4ac9c','#98928a','#a99f8e','#a2a39c'],BRONCE='#4c5a52'
// Muros blancos con el baño de los reflectores: el mismo material mate, con la luz en uv.x. Un programa más, sólo aquí.
function materiales(mats){if(!mats.calMonserrate)calDeNoche()}
function emisor(b){
 // Las celdas suman altura(x,z) a cada vértice al asentarse; aquí las cotas ya son absolutas.
 return (p,c,tipo,N,bano)=>{
  const o=orientar(p,N),n=o.normal,q=o.invertir?p.toReversed():p,l=o.invertir?bano.toReversed():bano
  const m=MATERIAL[tipo]??'solid',horizontal=abs(n[1])>.6
  const uv=m==='calMonserrate'?q.flatMap((_,i)=>[l[i],0]):q.flatMap(([x,y,z])=>horizontal?[x*1.3+y*.2,z*1.3]:abs(n[0])>abs(n[2])?[z*.42,y*.42]:[x*.42,y*.42])
  const v=q.map(([x,y,z])=>[x,y-altura(x,z),z]),ns=q.map(()=>n)
  for(let i=1;i<q.length-1;i+=2){
   const k=i+2<q.length?[0,i,i+1,i+2]:[0,i,i+1]
   b.face(m,k.map(j=>v[j]),c,k.flatMap(j=>[uv[2*j],uv[2*j+1]]),k.map(j=>ns[j]))
  }
 }
}
const MATERIAL={cal:'calMonserrate',piedra:'cement',teja:'clay',ladrillo:'pavers'}
const LUZ=[.12,.12,.12,.12]
function piezas(k){
 const caja=(x,y,z,w,h,d,g,c,t='solid')=>{
  const u=cos(g),v=sin(g),P=(i,j,l)=>[x+(i*w*u-l*d*v)/2,y+j*h,z+(i*w*v+l*d*u)/2]
  for(const [i,l,nx,nz] of [[0,1,-v,u],[0,-1,v,-u]])k([P(-1,0,l),P(1,0,l),P(1,1,l),P(-1,1,l)],c,t,[nx,0,nz],LUZ)
  for(const i of [-1,1])k([P(i,0,-1),P(i,0,1),P(i,1,1),P(i,1,-1)],c,t,[i*u,0,i*v],LUZ)
  k([P(-1,1,-1),P(1,1,-1),P(1,1,1),P(-1,1,1)],c,t,[0,1,0],LUZ)
 }
 // Tubo de sección cuadrada entre dos puntos.
 const barra=(a,b,r,c)=>{
  const d=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],l=hypot(...d),e=abs(d[1])>l*.9?[1,0,0]:[0,1,0]
  let u=[d[1]*e[2]-d[2]*e[1],d[2]*e[0]-d[0]*e[2],d[0]*e[1]-d[1]*e[0]];const m=hypot(...u);u=u.map(v=>v/m*r)
  const w=[d[1]*u[2]-d[2]*u[1],d[2]*u[0]-d[0]*u[2],d[0]*u[1]-d[1]*u[0]].map(v=>v/l)
  const s=[[1,1],[1,-1],[-1,-1],[-1,1]].map(([i,j])=>[0,1,2].map(h=>u[h]*i+w[h]*j))
  for(let i=0;i<4;i++){const p=s[i],q=s[(i+1)%4],f=[0,1,2].map(h=>p[h]+q[h]);k([a.map((v,h)=>v+p[h]),a.map((v,h)=>v+q[h]),b.map((v,h)=>v+q[h]),b.map((v,h)=>v+p[h])],c,'solid',f,LUZ)}
 }
 // Cuerpo de revolución: [radio, alto] desde y.
 const torno=(x,y,z,perfil,c,g=8,sx=1,sz=1)=>{
  for(let i=1;i<perfil.length;i++){const [r,a]=perfil[i-1],[s,e]=perfil[i];for(let j=0;j<g;j++){const A=j*2*PI/g,B=(j+1)*2*PI/g,P=(r,h,t)=>[x+r*cos(t)*sx,y+h,z+r*sin(t)*sz],M=(A+B)/2,q=[P(r,a,A),P(r,a,B),P(s,e,B),P(s,e,A)];k(s<.002?q.slice(0,3):q,c,'solid',[cos(M),(r-s)/max(.01,e-a),sin(M)],LUZ)}}
 }
 return {caja,barra,torno}
}
// Atrio: baldosas de laja irregular por casillas recortadas al contorno; gradas donde baja del pórtico.
function* pisoAtrio(k,n){
 const paso=n>1?.98:n?2.5:5,azar=(i,j)=>{const s=sin(i*127.1+j*311.7)*43758.5453;return s-floor(s)}
 // Nudos corridos al azar: la laja no queda en cuadrícula.
 const nudo=(i,j)=>[(i+(azar(i,j)-.5)*.5)*paso,(j+(azar(j+31,i)-.5)*.5)*paso]
 const pts=atrio.map(p=>aLocal(...p))
 const u0=min(...pts.map(p=>p[0])),u1=max(...pts.map(p=>p[0])),v0=min(...pts.map(p=>p[1])),v1=max(...pts.map(p=>p[1]))
 const corta=(poly,a,b)=>{const r=[],d=p=>(b[0]-a[0])*(p[1]-a[1])-(b[1]-a[1])*(p[0]-a[0]);poly.forEach((p,i)=>{const q=poly[(i+1)%poly.length],e=d(p),f=d(q);if(e>=0)r.push(p);if(e*f<0){const t=e/(e-f);r.push([p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t])}});return r}
 const Y=(u,v)=>{const [x,z]=aMundo(u,v);return [x,explanada(x,z),z]}
 let cuenta=0
 for(let i=floor(u0/paso)-1;i<=u1/paso;i++)for(let j=floor(v0/paso)-1;j<=v1/paso;j++){
  const c=[nudo(i,j),nudo(i+1,j),nudo(i+1,j+1),nudo(i,j+1)],m=[(c[0][0]+c[2][0])/2,(c[0][1]+c[2][1])/2]
  if(m[0]>0&&m[0]<29.6&&m[1]>.2&&m[1]<41)continue
  const dentroTodo=c.every(p=>dentro(pts,...p));let r=c
  if(!dentroTodo){r=pts;for(let e=0;e<4&&r.length>2;e++)r=corta(r,c[e],c[(e+1)%4]);if(r.length<3)continue}
  const ladrillo=m[1]>1&&m[0]>31&&m[0]<41,g=azar(i*3,j*7),col=ladrillo?'#c79a86':LOSA[floor(g*LOSA.length)]
  // De cerca cada laja deja ver la junta; más lejos el piso va corrido.
  if(n>1&&!ladrillo){
   const g=[0,1].map(e=>r.reduce((s,p)=>s+p[e]/r.length,0));k(r.map(p=>{const q=Y(...p);q[1]-=.02;return q}),'#6f695e','piedra',[0,1,0],LUZ)
   k(r.map(p=>Y(p[0]+(g[0]-p[0])*.055,p[1]+(g[1]-p[1])*.055)),col,'piedra',[0,1,0],LUZ)
  }else k(r.map(p=>Y(...p)),col,ladrillo?'ladrillo':'piedra',[0,1,0],LUZ)
  if(++cuenta%160===0)yield
 }
 // Gradas: cada peldaño se dibuja mientras sobresalga de la explanada, que sigue por debajo; dobla por el oriente.
 const total=n>1?46:n?15:8,h=n>1?1:n?3:6
 for(let i=0;i<total;i++){
  const d0=i*HUELLA*h,d1=d0+HUELLA*h,y=PISO-i*ALZA*h,y1=y-ALZA*h
  const filas=[Array.from({length:41},(_,s)=>{const f=s/40;return [[-.3+f*(30.2+d0),-.3-d0],[-.3+f*(30.2+d1),-.3-d1]]}),Array.from({length:41},(_,s)=>{const f=s/40;return [[29.9+d0,-.3-d0+f*(40.5+d0)],[29.9+d1,-.3-d1+f*(40.5+d1)]]})]
  for(const [lado,f] of filas.entries())for(let s=1;s<f.length;s++){
   const [a,b]=f[s-1],[c,e]=f[s]
   if(![a,b,c,e].some(p=>explanada(...aMundo(...p))<y-.03))continue
   // Sin salirse del atrio: al oriente lo corta el antepecho.
   if([a,b,c,e].some(p=>(p[0]>30.2||p[1]<-6)&&!dentro(atrio,...aMundo(...p))))continue
   const P=(p,y)=>{const [x,z]=aMundo(...p);return [x,y,z]},N=lado?haciaMundo(1,0,0):haciaMundo(0,0,-1),co=['#a89c86','#9d917c','#b0a48e'][(s+i)%3]
   k([P(a,y),P(c,y),P(e,y),P(b,y)],co,'piedra',[0,1,0],LUZ);k([P(b,y1),P(e,y1),P(e,y),P(b,y)],'#857a68','piedra',N,LUZ)
  }
  if(i%8===7)yield
 }
 // Pisos del pórtico, la galería y la franja oriental.
 const F=(a,b,c,d)=>k([[a,c],[b,c],[b,d],[a,d]].map(([u,v])=>{const [x,z]=aMundo(u,v);return [x,PISO,z]}),'#b7a98d','piedra',[0,1,0],LUZ)
 if(n){F(-.3,29.9,-.3,4.9);F(-.3,4.25,4.9,24.1);F(21.3,29.9,4.9,12.2);F(26.4,29.9,12.2,40.2)}
}
const pintar={piedra:LOSA,ladrillo:['#c79a86','#bd8d79','#cfa593'],placa:['#aaa59a','#a39e93']}
function* camino(k,c,n,enCelda){
 const w=c.ancho/2,salto=n>1?1:2
 for(let i=salto;i<c.q.length;i+=salto){
  const a=i-salto,m=c.q[i];if(!enCelda(...m))continue
  const P=(j,g,y=c.y[j])=>[c.q[j][0]+c.lado[j][0]*w*g,y,c.q[j][1]+c.lado[j][1]*w*g],sube=c.y[i]-c.y[a],l=c.s[i]-c.s[a],col=pintar[c.tipo],m_=c.tipo==='ladrillo'?'ladrillo':'piedra'
  // Peldaños donde la pendiente pasa de 14 %.
  const t=n>1&&abs(sube)/l>.14?max(1,Math.round(abs(sube)/.16)):0
  if(t)for(let s=0;s<t;s++){
   const e=s/t,f=(s+1)/t,y=c.y[a]+sube*(s+.5)/t,Q=(r,g,y)=>[P(a,g)[0]+(P(i,g)[0]-P(a,g)[0])*r,y,P(a,g)[2]+(P(i,g)[2]-P(a,g)[2])*r]
   k([Q(e,-1,y),Q(e,1,y),Q(f,1,y),Q(f,-1,y)],col[(i+s)%col.length],m_,[0,1,0],LUZ)
   const g=y-abs(sube)/t,r=sube>0?e:f;k([Q(r,-1,g),Q(r,1,g),Q(r,1,y),Q(r,-1,y)],'#857a68','piedra',[(c.q[a][0]-m[0])*sube,0,(c.q[a][1]-m[1])*sube],LUZ)
  }else k([P(a,-1),P(a,1),P(i,1),P(i,-1)],col[i%col.length],m_,[0,1,0],LUZ)
  for(const g of [-1,1]){
   const pie=j=>altura(P(j,g)[0],P(j,g)[2])-.35
   // Guarda corrida de piedra al borde de los peldaños: sin ella el prado los corta en dientes de sierra.
   if(n>1&&t){
    const G=(j,d,y)=>{const [x,,z]=P(j,g);return [x+c.lado[j][0]*g*d,y,z+c.lado[j][1]*g*d]},f=[c.lado[i][0]*g,0,c.lado[i][1]*g],alto=j=>c.y[j]+.14
    k([G(a,-.12,alto(a)),G(i,-.12,alto(i)),G(i,.2,alto(i)),G(a,.2,alto(a))],'#978c79','piedra',[0,1,0],LUZ)
    k([G(a,-.12,alto(a)-.4),G(i,-.12,alto(i)-.4),G(i,-.12,alto(i)),G(a,-.12,alto(a))],'#857a68','piedra',f.map(v=>-v),LUZ)
    k([G(a,.2,min(alto(a)-.4,pie(a))),G(i,.2,min(alto(i)-.4,pie(i))),G(i,.2,alto(i)),G(a,.2,alto(a))],COLOR.zocalo,'piedra',f,LUZ)
   }else if(c.y[a]-pie(a)>.4||c.y[i]-pie(i)>.4)k([P(a,g,min(pie(a),c.y[a])),P(i,g,min(pie(i),c.y[i])),P(i,g),P(a,g)],COLOR.zocalo,'piedra',[c.lado[i][0]*g,0,c.lado[i][1]*g],LUZ)
  }
  if(i%40<salto)yield
 }
}
function* bordes(k,h,n,enCelda){
 let cuenta=0
 for(const b of obra.bordes){
  const {a,b:c,ya,yb,nx,nz}=b;if(!enCelda((a[0]+c[0])/2,(a[1]+c[1])/2))continue
  if(++cuenta%60===0)yield
  if(b.tipo==='muro'){
   // Antepecho de piedra de 45 cm, y su muro de contención hasta la ladera.
   const g=.38,l=hypot(c[0]-a[0],c[1]-a[1]),e=.2/l,A=[a[0]+nx*g-(c[0]-a[0])*e,a[1]+nz*g-(c[1]-a[1])*e],C=[c[0]+nx*g+(c[0]-a[0])*e,c[1]+nz*g+(c[1]-a[1])*e],da=(yb-ya)*e,yA=ya-da,yC=yb+da,Y=(p,y)=>[p[0],y,p[1]],pie=p=>min(ya,altura(...p))-.5
   k([Y(a,ya-.1),Y(c,yb-.1),Y(c,yb+.92),Y(a,ya+.92)],'#978c79','piedra',[-nx,0,-nz],LUZ)
   k([Y(A,pie(A)),Y(C,pie(C)),Y(C,yC+.92),Y(A,yA+.92)],COLOR.zocalo,'piedra',[nx,0,nz],LUZ)
   k([Y(a,ya+.92),Y(c,yb+.92),Y(C,yC+.92),Y(A,yA+.92)],'#a59b89','piedra',[0,1,0],LUZ)
   if(n>1){for(const [p,y,s] of [[a,ya,-1],[c,yb,1]])k([Y(p,y),Y([p[0]+nx*g,p[1]+nz*g],y),Y([p[0]+nx*g,p[1]+nz*g],y+.92),Y(p,y+.92)],'#978c79','piedra',[(c[0]-a[0])/l*s,0,(c[1]-a[1])/l*s],LUZ)}
  }else if(n){
   const co=BARANDA[b.tipo],Y=(p,y)=>[p[0]+nx*.02,y,p[1]+nz*.02]
   h.barra(Y(a,ya+1),Y(c,yb+1),.035,co)
   if(n>1){h.barra(Y(a,ya+.55),Y(c,yb+.55),.022,co);h.barra(Y(a,ya-.1),Y(a,ya+1),.03,co)
    if(b.tipo==='roja')for(let t=.2;t<1;t+=.2){const p=[a[0]+(c[0]-a[0])*t,a[1]+(c[1]-a[1])*t],y=ya+(yb-ya)*t;h.barra(Y(p,y+.08),Y(p,y+.55),.012,co)}}
  }
 }
}
// Letras de palo seco de la fachada, por trazos de ancho fijo como los de la foto. Cada una: ancho y trazos en 0..1.
const O_=[[.18,0],[.62,0],[.8,.18],[.8,.82],[.62,1],[.18,1],[0,.82],[0,.18],[.18,0]]
const LETRAS={P:[.74,[[0,0],[0,1],[.56,1],[.74,.86],[.74,.6],[.56,.46],[0,.46]]],A:[.8,[[0,0],[.4,1],[.8,0]],[[.15,.33],[.65,.33]]],S:[.72,[[0,.14],[.16,0],[.56,0],[.72,.14],[.72,.38],[.56,.52],[.16,.52],[0,.66],[0,.86],[.16,1],[.56,1],[.72,.86]]],
 I:[.02,[[.01,0],[.01,1]]],O:[.8,O_],N:[.78,[[0,0],[0,1],[.78,0],[.78,1]]],D:[.78,[[0,0],[0,1],[.56,1],[.78,.8],[.78,.2],[.56,0],[0,0]]],E:[.66,[[.66,0],[0,0],[0,1],[.66,1]],[[0,.52],[.54,.52]]],
 C:[.76,[[.76,.2],[.58,0],[.18,0],[0,.18],[0,.82],[.18,1],[.58,1],[.76,.8]]],R:[.76,[[0,0],[0,1],[.56,1],[.74,.86],[.74,.62],[.56,.48],[0,.48]],[[.4,.48],[.76,0]]],T:[.76,[[0,1],[.76,1]],[[.38,1],[.38,0]]],F:[.64,[[0,0],[0,1],[.64,1]],[[0,.52],[.52,.52]]]}
export function trazosFachada(texto='PASION DE CRISTO CONFORTANOS',ancho=9.6,alto=.56){
 let u=0;const r=[]
 for(const c of texto){if(c===' '){u+=.62;continue}const [w,...t]=LETRAS[c];for(const p of t)r.push(p.map(([a,b])=>[u+a,b]));u+=w+.34}
 const e=ancho/(u-.34);return r.map(t=>t.map(([a,b])=>[a*e,b*alto]))
}
function inscripcion(k){
 const g=.05,N=haciaMundo(0,0,-1)
 for(const t of trazosFachada())for(let i=1;i<t.length;i++){
  const [a,b]=t[i-1],[c,d]=t[i],l=hypot(c-a,d-b),x=(c-a)/l*g*.8,y=(d-b)/l*g*.8,p=-(d-b)/l*g,q=(c-a)/l*g
  k([[a-x+p,b-y+q],[c+x+p,d+y+q],[c+x-p,d+y-q],[a-x-p,b-y-q]].map(([s,h])=>{const [X,Z]=aMundo(9.7+s,4.86);return [X,PISO+4.2+h,Z]}),'#4a3524','solid',N,LUZ)
 }
}
// Grupos del viacrucis: figuras de túnica sobre pedestal de piedra; la cruz cambia con la estación.
function estacionCruz(k,h,i,n){
 const [x,z]=viacrucis[i],y=min(altura(x,z),altura(x+1,z),altura(x-1,z),altura(x,z+1),altura(x,z-1))-.3,alto=max(altura(x+1,z),altura(x-1,z),altura(x,z+1),altura(x,z-1))+1.05-y
 // Mira al camino más cercano.
 let m=null;for(const c of caminos)for(const p of c.q){const d=hypot(p[0]-x,p[1]-z);if(!m||d<m[0])m=[d,p]}
 const g=atan2(m[1][1]-z,m[1][0]-x)-PI/2,Y=y+alto,u=cos(g),v=sin(g),E=(s,a,d)=>[x+u*s-v*d,Y+a,z+v*s+u*d]
 h.caja(x,y,z,2.5,alto,1.3,g,'#a8967a','piedra');h.caja(x,Y,z,2.2,.08,1.1,g,BRONCE)
 if(!n)return
 const figura=(s,d,t=1.55,agachada=0)=>{const [X,,Z]=E(s,0,d),a=t*(1-agachada*.45),q=n>1?8:5;h.torno(X,Y+.08,Z,[[.27*(1+agachada*.5),0],[.21,a*.35],[.17,a*.6],[.22,a*.78],[.07,a*.86],[.1,a*.9],[.105,a*.96],[.05,a],[0,a+.01]],BRONCE,q)}
 const brazo=(s,d,a,S,D,A)=>h.barra(E(s,a,d),E(S,A,D),.05,BRONCE)
 const cruz=(s,d,inc,t=2.3)=>{h.barra(E(s-inc*t*.5,.1,d),E(s+inc*t*.5,t*(1-abs(inc)*.35),d),.075,BRONCE);const f=.74,X=s-inc*t*.5+inc*t*f,A=t*(1-abs(inc)*.35)*f;h.barra(E(X-.6,A+inc*.5,d),E(X+.6,A-inc*.5,d),.07,BRONCE)}
 if(i===0){figura(0,0);figura(-.72,.1);figura(.72,.1);brazo(-.6,.1,1.2,-.1,0,1.1);brazo(.6,.1,1.2,.1,0,1.1)}
 else if(i===11){cruz(0,0,0,2.7);h.torno(...E(0,.75,.12),[[.12,0],[.15,.6],[.18,.85],[.06,.95],[.1,1.02],[.09,1.16],[0,1.22]],BRONCE,6);brazo(-.62,.12,2,0,.12,1.65);brazo(.62,.12,2,0,.12,1.65);figura(-.8,.2);figura(.8,.2)}
 else if(i===12){cruz(0,-.25,0,2.5);figura(-.4,.15,1.5);figura(.55,.2,1.4,.5);h.barra(E(-.5,.7,.35),E(.65,.55,.4),.13,BRONCE)}
 else if(i===13){h.caja(...E(0,.08,0),1.9,.5,.7,g,BRONCE);h.barra(E(-.75,.66,0),E(.75,.66,0),.13,BRONCE);figura(-.7,-.36);figura(.6,-.36,1.4)}
 else if(i===14){figura(0,0,1.9);brazo(-.1,0,1.5,-.62,.05,2.05);brazo(.1,0,1.5,.62,.05,2.05);figura(-.8,.2,1.2,1);figura(.8,.2,1.2,1)}
 else{const caida=[2,6,8].includes(i);cruz(.1,-.12,caida?.62:.42);figura(-.1,.12,1.6,caida?1:.25);figura(.85,.1);if(i%2)figura(-.85,.15,1.5);brazo(.75,.1,1.15,.1,.12,1.05)}
}
function puesto(k,h,p,n){
 const {A,B,D,E}=p,Y=(q,y)=>[q[0],y,q[1]],bajo=min(p.yA,p.yB)-.2,cota=max(p.yA,p.yB)+2.75,techo=TECHOS[p.n*7%TECHOS.length],pie=min(altura(...D),altura(...E))-.5
 const N=[(D[0]-A[0])/3,0,(D[1]-A[1])/3],T=[(B[0]-A[0]),0,(B[1]-A[1])],l=hypot(T[0],T[2])
 const fuera=[N,[-T[0]/l,0,-T[2]/l],[T[0]/l,0,T[2]/l]],M=[[D,E],[A,D],[B,E]]
 M.forEach(([a,b],i)=>{k([Y(a,min(pie,bajo)),Y(b,min(pie,bajo)),Y(b,cota-.25),Y(a,cota-.25)],p.comida?'#cfcabc':'#8d8375','solid',fuera[i],LUZ);if(n)k([[a,bajo],[b,bajo],[b,cota-.25],[a,cota-.25]].map(([q,y])=>{const f=fuera[i],e=i?.05:.05/hypot(f[0],f[2]);return [q[0]-f[0]*e,y,q[1]-f[2]*e]}),'#5b4a3c','solid',fuera[i].map(v=>-v),LUZ)})
 const v=(q,s)=>[q[0]+N[0]*s,q[1]+N[2]*s],a=v(A,-1.15),b=v(B,-1.15),d=v(D,.3),e=v(E,.3)
 // El alero vuela sobre el corredor y casi se toca con el de enfrente.
 k([Y(a,cota+.18),Y(b,cota+.18),Y(e,cota-.3),Y(d,cota-.3)],techo,'solid',[0,1,0],LUZ);if(n)k([Y(a,cota+.13),Y(b,cota+.13),Y(e,cota-.35),Y(d,cota-.35)],'#8b877d','solid',[0,-1,0],LUZ)
 if(!n)return
 const g=atan2(T[2],T[0]),en=(s,f)=>[A[0]+T[0]*s+N[0]*f,A[1]+T[2]*s+N[2]*f],alto=p.comida?1.05:.8,y0=min(p.yA,p.yB)
 {const [x,z]=en(.5,.35);h.caja(x,y0-.2,z,l-.1,alto+.2,.6,g,p.comida?['#9b3028','#d9d4c6','#2f6a55'][p.n%3]:'#7b5a3d')}
 if(n<2)return
 const azar=i=>{const s=sin(p.n*91.7+i*37.3+A[0])*9871.3;return s-floor(s)}
 if(p.comida){for(let i=0;i<3;i++){const [x,z]=en(.2+i*.3,.35);h.torno(x,y0+alto,z,[[.16,0],[.2,.2],[.19,.24]],['#b9bcc0','#8a8d90','#3b3a38'][i],7)}}
 else for(let i=0;i<15;i++){
  // Ruanas, sombreros, mochilas y figuras: bultos de color colgados y en el mostrador.
  const c=['#b0483a','#d0a04a','#3f6f8f','#7a4a86','#e0d8c6','#4d7a4a','#8a5a3a','#c76f8a'][floor(azar(i)*8)],alta=i>6,[x,z]=en(alta?.08+(i-7)*.12:.1+i*.13,alta?1.2:.35)
  h.caja(x,alta?y0+1.25:y0+alto,z,alta?.38:.3,alta?.95:.12+azar(i+9)*.26,.18,g,c)
 }
 for(const q of [v(A,-1),v(B,-1)])if(p.n%2)h.barra(Y(q,y0-.1),Y(q,cota+.1),.035,'#d8d6ce')
}
function celosia(h,x,z,alto,w,color,n){
 const y=altura(x,z)-.4,t=n>1?ceil(alto/2.6):4,r=n>1?.05:.09
 const P=(i,s)=>{const e=w/2*(1-s*.82);return [x+[-1,1,1,-1][i%4]*e,y+alto*s,z+[-1,-1,1,1][i%4]*e]}
 for(let s=0;s<t;s++){const c=color==='roja'?(s%2?'#e6e2da':'#b23a2e'):'#8b9092';for(let i=0;i<4;i++){h.barra(P(i,s/t),P(i,(s+1)/t),r,c);if(n)h.barra(P(i,s/t),P(i+1,(s+1)/t),r*.6,c)}}
}
function* mobiliario(k,h,n,enCelda){
 for(const [x,z] of astas)if(enCelda(x,z)){const y=cotaAtrio(x,z);h.barra([x,y,z],[x,y+11,z],.06,'#8f9290')}
 for(const [x,z] of reflectores)if(enCelda(x,z)){
  const y=enAtrio(x,z)?cotaAtrio(x,z):altura(x,z),c='#2f3331';for(const [a,b] of [[-.35,-.35],[.35,-.35],[.35,.35],[-.35,.35]])h.barra([x+a,y-.4,z+b],[x+a,y+7,z+b],.04,c)
  if(n)for(let i=0;i<6;i++)h.barra([x-.35,y+i*1.15,z-.35],[x+.35,y+(i+1)*1.15,z+.35],.03,c)
  for(const a of [-.5,.1,.7])h.caja(x+a,y+6.4,z+.45,.5,.42,.28,.2,'#474c4a')
 }
 for(const [x,z] of faroles)if(n&&enCelda(x,z)){
  const c=obra.cotas(x,z)[0],y=c?c[0]:altura(x,z),f='#272b29';h.torno(x,y-.2,z,[[.16,0],[.13,.5],[.06,.7],[.05,3.3],[.03,4.4],[0,4.5]],f,6)
  for(let i=0;i<4;i++){const a=i*PI/2+.4,X=x+.5*cos(a),Z=z+.5*sin(a);h.barra([x,y+3.1,z],[X,y+3.15,Z],.025,f);k&&h.torno(X,y+3.15,Z,[[.05,0],[.14,.12],[.16,.42],[.05,.55],[0,.62]],'#d9cfae',5)}
 }
 yield
 for(let i=0;i<viacrucis.length;i++)if(enCelda(...viacrucis[i])){estacionCruz(k,h,i,n);if(n>1)yield}
 for(const [x,z,a,w,c] of antenas)if(enCelda(x,z)){celosia(h,x,z,a,w,c,n);yield}
 if(enCelda(...quiosco)){
  // Quiosco de comidas: ocho lados, listones rojos y teja metálica roja.
  const [x,z]=quiosco,y=cotaAtrio(x,z);h.torno(x,y-.3,z,[[2.4,0],[2.4,1.35],[2.2,1.4],[2.2,1.41]],'#8d3a30',8);for(let i=0;i<8;i++)h.barra([x+2.25*cos(i*PI/4),y+1,z+2.25*sin(i*PI/4)],[x+2.25*cos(i*PI/4),y+2.6,z+2.25*sin(i*PI/4)],.06,'#8b5a35')
  h.torno(x,y+2.5,z,[[3,0],[.2,1.25],[0,1.4]],'#a33b32',8)
 }
 if(enCelda(...caseta)){const [x,z]=caseta,y=cotaAtrio(x,z),g=atan2(-.44857,.89375);h.caja(x,y-.2,z,1.9,2.6,1.7,g,'#c98f7c');h.caja(x,y+2.4,z,2.3,.16,2.1,g,'#b9b4a8')
  if(n>1){const o=haciaMundo(-1,0,0);h.caja(x+o[0]*.96,y+.9,z+o[2]*.96,.06,1.1,1.2,g,'#54727c')}}
 if(n&&enCelda(...pozo)){const [x,z]=pozo,c=obra.cotas(x,z)[0],y=c?c[0]:altura(x,z);h.torno(x,y-.3,z,[[.85,0],[.85,1.1],[.6,1.1],[.6,.6],[0,.6]],'#978c79',10);for(const a of [-.7,.7])h.barra([x+a,y+.6,z],[x+a,y+2.2,z],.06,'#6b4a30');h.torno(x,y+2.15,z,[[1.15,0],[0,.7]],'#a2664e',4)}
}
export function* dibujar(b,t,n,d,_altura,T,mats){
 if(!celdasMonserrate.includes(t.id))return
 cumbre()
 materiales(mats)
 const [ci,cj]=t.id.split('_').map(Number),enCelda=(x,z)=>Math.round(x/256)===ci&&floor((z+243)/256)===cj
 const k=emisor(b),h=piezas(k)
 if(t.id==='13_29'){
  // La silueta lejana se apaga cuando esta celda queda armada (cerros.js revisa d.ids).
  if(d.ids&&!d.ids.includes(ID_MONSERRATE))d.ids.push(ID_MONSERRATE)
  for(const _ of basilica(k,n,altura))yield
  if(n>1)inscripcion(k)
  yield* pisoAtrio(k,n)
 }
 for(const c of casas)if(c.celda===t.id){casaSimple(k,c,altura,n);yield}
 for(const c of caminos)yield* camino(k,c,n,enCelda)
 yield* bordes(k,h,n,enCelda)
 for(const [i,p] of obra.puestos.entries())if(enCelda(...p.A)){puesto(k,h,p,n);if(i%4===3)yield}
 yield* mobiliario(k,h,n,enCelda)
}
