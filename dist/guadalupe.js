// Cima de Guadalupe: la Virgen, la capilla, terrazas, escalinatas, ventas, vía, parqueadero y antenas. Se camina de verdad.
// La forma del santuario está en santuarioGuadalupe.js, que comparte la silueta lejana; los trazos, en guadalupeDatos.js.
// Aquí van los pisos (capa de pisosCerro.js), los choques, el mobiliario y la luz de noche (material de Monserrate).
import {addMat} from './render.js'
import {altura,cargarPagina} from './relieve.js'
import {pisosCerro,ESCALON} from './pisosCerro.js'
import {cupo} from './cupos.js'
import {orientar} from './santuariosLejanos.js'
import {adoquinDeNoche,charcos} from './adoquinDeNoche.js'
import {prepararFamilias,materialesFamilia} from './casasPopulares.js'
import {pieles} from './casasPieles.js'
import {prepararCelda as prepararParales} from './cerramientos.js'
import {santuario,cuerpos,TORREON,vieja,COLOR} from './santuarioGuadalupe.js'
import {ID_GUADALUPE,PISO,aMundo,aLocal,terrazas,cotaTerraza,escaleras,vias,trazo,patios,mirador,cajones,casetas,antenas,casetaAntenas,faroles,postes} from './guadalupeDatos.js'
const {abs,min,max,hypot,floor,ceil,cos,sin,atan2,PI}=Math
export const celdasGuadalupe=['16_33','16_34','17_33','17_34']
const LADO=8,clave=(x,z)=>floor(x/LADO)*4096+floor(z/LADO)
const dentro=(p,x,z)=>{let s=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const [a,b]=p[i],[c,d]=p[j];if((b>z)!==(d>z)&&x<(c-a)*(z-b)/(d-b)+a)s=!s}return s}
const celda=(x,z)=>Math.round(x/256)+'_'+floor((z+243)/256)
// Carros del parqueadero: los dibuja y los presta parqueados.js cuando uno se acerca.
export const parqueaderos=[{id:'guadalupe',suelo:.2,peatonal:[4256,8457],cupos:cajones.map(([x,z,a],i)=>cupo(x,z,a,{ocupado:i%4!==2}))}]

// --- Pisos y choques -------------------------------------------------------------------------------
const TECHO=.2 // de la vía y los patios sobre el relieve, como la calzada de la ciudad
const enCuerpo=(x,z)=>{const [s,d]=aLocal(x,z);return Object.values(cuerpos).some(c=>s>c[0]&&s<c[1]&&d>c[2]&&d<c[3])||hypot(s-TORREON[0],d-TORREON[1])<TORREON[2]||dentro(vieja.q,x,z)}
// Halls de la plazoleta de ventas: planta de cuatro esquinas (el frente es el primer lado), color del techo, alto y,
// en fracción del largo, el paso que deja la escalera que baja del santuario.
export const halls=[
 {q:[[4166.2,8441.9],[4139.4,8455.6],[4142.6,8461.8],[4167.4,8445.6]],techo:'#e9e9e4',alto:3.3,mesas:true,paso:[.45,.63]},
 {q:[[4145.2,8449.6],[4161.6,8436.2],[4158.9,8431],[4141.6,8444.4]],techo:'#b4473b',alto:3,mesas:false,paso:[2,2]}
]
let obra=null
export function cumbre(){
 if(obra)return obra
 const muros=new Map(),bordes=[],tramos=[]
 const muro=(a,b,y0,y1,g=.05)=>{const q={x:a[0],z:a[1],dx:b[0]-a[0],dz:b[1]-a[1],y0,y1,g};for(let i=floor((min(a[0],b[0])-1)/LADO);i<=floor((max(a[0],b[0])+1)/LADO);i++)for(let j=floor((min(a[1],b[1])-1)/LADO);j<=floor((max(a[1],b[1])+1)/LADO);j++){const k=i*4096+j;if(!muros.has(k))muros.set(k,[]);muros.get(k).push(q)}}
 for(const e of escaleras)for(let i=1;i<e.p.length;i++){const [a,b]=[e.p[i-1],e.p[i]];tramos.push({e,x:a[0],z:a[1],dx:b[0]-a[0],dz:b[1]-a[1],y:a[2],h:b[2],w:e.ancho/2})}
 // Cotas de los pisos en un punto: la escalera manda sobre la terraza que corta.
 function cotas(x,z){
  let m=null
  for(const t of tramos){const l2=t.dx*t.dx+t.dz*t.dz,s=((x-t.x)*t.dx+(z-t.z)*t.dz)/l2,l=Math.sqrt(l2),e=max(0,-s,s-1)*l,d=hypot(abs((x-t.x)*t.dz-(z-t.z)*t.dx)/l,e);if(e<.4&&d<=t.w&&(!m||e<m[1]))m=[t.y+(t.h-t.y)*max(0,min(1,s)),e,t.e.n]}
  const r=m?[[m[0],m[2]]]:[]
  if(!enCuerpo(x,z)){const t=terrazas.find(t=>dentro(t.p,x,z));if(t)r.push([cotaTerraza(t,x,z),t.n])
   if(hypot(x-mirador.x,z-mirador.z)<mirador.r)r.push([mirador.y,'mirador'])}
  return r
 }
 // Sólo la plazoleta de ventas y el paso oriental salen a la vía; el resto del borde lleva balaustrada, como en las fotos.
 const abierto=(x,z,y,sale)=>cotas(x,z).some(([h])=>abs(h-y)<ESCALON)||sale&&abs(altura(x,z)+.24-y)<ESCALON
 // Un borde es abierto si al otro lado hay piso o terreno a un escalón; si no, lleva baranda y muro de contención.
 function borde(a,b,ya,yb,nx,nz,tipo,sale=true){
  const X=(a[0]+b[0])/2,Z=(a[1]+b[1])/2,y=(ya+yb)/2,x=X+nx*.35,z=Z+nz*.35
  if(enCuerpo(x,z)||enCuerpo(X-nx*.2,Z-nz*.2))return
  const libre=abierto(x,z,y,sale),otro=cotas(x,z).some(([h])=>h>y)
  // Tampoco se cierra el paso de una escalera que arranca ahí.
  if(!libre&&tipo!=='escalera'&&tramos.some(t=>[.1,.5,.9].some(e=>{const l2=t.dx*t.dx+t.dz*t.dz,x=a[0]+(b[0]-a[0])*e,z=a[1]+(b[1]-a[1])*e,s=((x-t.x)*t.dx+(z-t.z)*t.dz)/l2;return s>-.15&&s<1.15&&abs((x-t.x)*t.dz-(z-t.z)*t.dx)/Math.sqrt(l2)<t.w+.1&&abs(t.y+(t.h-t.y)*max(0,min(1,s))-y)<.8})))return
  if(libre||otro){if(!cotas(x,z).some(([h])=>abs(h-y)<.07))bordes.push({a,b,ya,yb,nx,nz,tipo:'canto'});return}
  bordes.push({a,b,ya,yb,nx,nz,tipo});muro(a,b,min(ya,yb)-.4,max(ya,yb)+.95)
 }
 const PASO=1.1,partir=(a,b,f)=>{const l=hypot(b[0]-a[0],b[1]-a[1]),n=max(1,ceil(l/PASO)),P=t=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];for(let k=0;k<n;k++)f(P(k/n),P((k+1)/n),l)}
 for(const t of terrazas)t.p.forEach((a,i)=>{const b=t.p[(i+1)%t.p.length];partir(a,b,(p,q,l)=>{
  let nx=(b[1]-a[1])/l,nz=(a[0]-b[0])/l;if(dentro(t.p,(p[0]+q[0])/2+nx*.05,(p[1]+q[1])/2+nz*.05)){nx=-nx;nz=-nz}
  // Sólo vale el borde donde esta terraza es la que manda.
  const X=(p[0]+q[0])/2-nx*.1,Z=(p[1]+q[1])/2-nz*.1;if(terrazas.find(o=>dentro(o.p,X,Z))!==t)return
  borde(p,q,cotaTerraza(t,...p),cotaTerraza(t,...q),nx,nz,t.n==='ventas'?'reja':'balaustre',t.n==='ventas'||t.n==='paso oriental')})})
 for(const t of tramos){const l=hypot(t.dx,t.dz),nx=-t.dz/l,nz=t.dx/l;for(const g of [-1,1])partir([t.x+nx*t.w*g,t.z+nz*t.w*g],[t.x+t.dx+nx*t.w*g,t.z+t.dz+nz*t.w*g],(p,q)=>{const h=r=>t.y+(t.h-t.y)*((r[0]-t.x-nx*t.w*g)*t.dx+(r[1]-t.z-nz*t.w*g)*t.dz)/(l*l);borde(p,q,h(p),h(q),nx*g,nz*g,'escalera')})}
 {const N=22,{x,z,r,y}=mirador,P=i=>[x+r*cos(i*2*PI/N),z+r*sin(i*2*PI/N)];for(let i=0;i<N;i++){const a=(i+.5)*2*PI/N;borde(P(i),P(i+1),y,y,cos(a),sin(a),'balaustre')}}
 // Muros del santuario.
 const W=(s0,d0,s1,d1,y0,y1)=>muro(aMundo(s0,d0),aMundo(s1,d1),y0,y1)
 for(const [s0,s1,d0,d1,y0,h] of Object.values(cuerpos)){const a=PISO+min(y0,-2.6)-3,b=PISO+h;W(s0,d0,s1,d0,a,b);W(s0,d1,s1,d1,a,b);W(s0,d0,s0,d1,a,b);W(s1,d0,s1,d1,a,b)}
 {const [s,d,r]=TORREON,p=aMundo(s,d);muro([p[0]-.02,p[1]],[p[0]+.02,p[1]],PISO-6,PISO+8,r)}
 vieja.q.forEach((a,i)=>muro(a,vieja.q[(i+1)%4],vieja.y-3,vieja.y+vieja.alto))
 // Ventas: postes y mostradores del fondo; se entra por el frente.
 for(const h of halls){const [a,b,c,d]=h.q;muro(b,c,PISO-9,PISO-4);const P=t=>[0,1].map(i=>d[i]+(c[i]-d[i])*t);if(h.paso[0]>1)muro(c,d,PISO-9,PISO-4);else{muro(d,P(h.paso[0]),PISO-9,PISO-4);muro(P(h.paso[1]),c,PISO-9,PISO-4)}}
 for(const [x,z,g] of casetas){const u=[cos(g)*2.4,sin(g)*2.4],y=altura(x,z);muro([x-u[0],z-u[1]],[x+u[0],z+u[1]],y-2,y+3,1.1)}
 casetaAntenas.forEach((a,i)=>muro(a,casetaAntenas[(i+1)%4],altura(...a)-4,altura(...a)+4))
 const poste=(x,z,g)=>muro([x-.02,z],[x+.02,z],0,PISO+60,g);for(const [x,z] of faroles)poste(x,z,.24);for(const [x,z] of postes)poste(x,z,.16);for(const [x,z,,w] of antenas)poste(x,z,w*.55)
 const piso=(x,z,y)=>{
  const r=cotas(x,z);let m=null;for(const [h] of r)if(h<=y+ESCALON&&h>=y-1.2&&(m===null||abs(h-y)<abs(m-y)))m=h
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
 obra={cotas,piso,choca,bordes,tramos}
 pisosCerro.push({x0:4110,x1:4225,z0:8424,z1:8566,piso,choca,camara:(x,z,r,ojos)=>choca(x,z,r,ojos-.1,.2)})
 return obra
}
// La piedra amarilla irregular es la misma lámina de las casas (casasPieles.js): capa, familia y lado de la baldosa.
const PIEDRA=pieles.ob_piedra,PIEL='pielPopular'+PIEDRA[2],LADO_PIEDRA=2.3
export async function prepararCelda(){
 if(obra)return
 await Promise.all([cargarPagina(4150,8490),cargarPagina(4260,8490),prepararParales(),prepararFamilias([PIEDRA[2]]).catch(e=>console.warn('Piedra de Guadalupe',e))])
 cumbre()
}
// Para los carros: los muros de contención, la caseta y las ventas que dan a la vía.
export function murosInstitucionales(id,rect){
 if(id!=='16_33'&&id!=='16_34')return
 for(const c of Object.values(cuerpos)){const m=aMundo((c[0]+c[1])/2,(c[2]+c[3])/2);if(celda(...m)===id)rect(m[0],m[1],c[1]-c[0],c[3]-c[2],atan2(.995,-.0998))}
 for(const [x,z,g] of casetas)if(celda(x,z)===id)rect(x,z,5,2.4,g)
}
// Debajo de la vía y los pisos no crece pasto alto.
export function arboladoOnce(id,d){
 if(!celdasGuadalupe.includes(id))return
 const previo=d[0].sinAnden,cerca=(x,z)=>terrazas.some(t=>dentro(t.p,x,z))||patios.some(t=>dentro(t.p,x,z))||hypot(x-mirador.x,z-mirador.z)<mirador.r||enVia(x,z)
 d[0].sinAnden=(x,z)=>previo?.(x,z)||cerca(x,z)
}
function enVia(x,z,m=.3){for(const v of vias)for(let i=1;i<v.p.length;i++){const a=v.p[i-1],b=v.p[i],u=b[0]-a[0],w=b[1]-a[1],t=max(0,min(1,((x-a[0])*u+(z-a[1])*w)/(u*u+w*w)));if(hypot(x-a[0]-u*t,z-a[1]-w*t)<v.ancho/2+m)return true}return false}

// --- Dibujo ----------------------------------------------------------------------------------------
function materiales(T,mats){
 adoquinDeNoche(T,mats,(a,b)=>{const v=sin(a*127.1+b*311.7)*43758.5453;return v-floor(v)});materialesFamilia(T,mats)
 if(mats.calMonserrate)return
 const m=addMat('calMonserrate',null,{side:2},'outgoingLight+=timeOfDay*vColor*vUv.x*vec3(.24,.205,.15);')
 m.defines={...m.defines,USE_UV:1}
}
// De noche: lo que cae en el piso y en lo blanco desde cada farol, poste, reflector y puesto. [x,z,fuerza,radio]
const focos=[...faroles.map(([x,z])=>[x,z,1.15,3.6]),...postes.map(([x,z])=>[x-1.3,z,.8,4.6]),...[[2,-2.4],[8.4,-2.4],[5.2,-3.4]].map(([s,d])=>[...aMundo(s,d),.6,3]),
 ...halls.flatMap(({q:[a,b,c,d]})=>Array.from({length:7},(_,i)=>{const t=(i+.5)/7;return [...[0,1].map(e=>(a[e]+(b[e]-a[e])*t)*.45+(d[e]+(c[e]-d[e])*t)*.55),.75,2.6]})),...casetas.map(([x,z])=>[x,z-1.6,.6,2.4])]
const luz=charcos(focos,.05)
const MATERIAL={cal:'calMonserrate',piedra:'cement',teja:'clay',ladrillo:'baldosaT',asfalto:'road',laja:PIEL,paral:'cerca'},B0=[0,0,0,0]
// Las celdas suman altura(x,z) a cada vértice al asentarse; aquí las cotas ya son absolutas.
// N puede ser una normal o una por vértice, en las piezas curvas. Al adoquín el largo de la normal le dice la luz de noche.
function emisor(b,mats){
 const hay=!!mats?.[PIEL]
 return (p,c,tipo,N,bano=B0)=>{
  const curva=Array.isArray(N[0]),o=orientar(p,curva?[0,1,2].map(e=>N.reduce((s,v)=>s+v[e],0)):N),n=o.normal,q=o.invertir?p.toReversed():p,l=o.invertir?bano.slice(0,p.length).toReversed():bano,laja=tipo==='laja'
  const m=laja&&!hay?'cement':MATERIAL[tipo]??'solid',horizontal=abs(n[1])>.6
  const uv=m==='calMonserrate'?q.flatMap((_,i)=>[l[i],0]):laja&&hay?q.flatMap(([x,y,z])=>[PIEDRA[0]*128+64+(abs(n[0])>abs(n[2])?z-8480:x-4170)/LADO_PIEDRA,(y-PISO)/LADO_PIEDRA]):tipo==='ladrillo'?q.flatMap(([x,y,z])=>horizontal?[x/1.6,z/1.6]:abs(n[0])>abs(n[2])?[z/1.6,y/1.6]:[x/1.6,y/1.6]):q.flatMap(([x,y,z])=>horizontal?[x*.42,z*.42]:abs(n[0])>abs(n[2])?[z*.42,y*.42]:[x*.42,y*.42])
  if(tipo==='paral'){b.face('cerca',q.map(([x,y,z])=>[x,y-altura(x,z),z]),c,(o.invertir?[1,1,0,1,0,0,1,0]:[0,0,1,0,1,1,0,1]).map((v,i)=>i%2?128+v*.66:l[0]+.3+v*.4));return}
  const v=q.map(([x,y,z])=>[x,y-altura(x,z),z]),ns=curva?(o.invertir?N.toReversed():N):m==='baldosaT'?q.map(([x,,z])=>{const f=1+luz(x,z);return n.map(e=>e*f)}):q.map(()=>n),color=laja&&hay?'#fff6e6':c
  for(let i=1;i<q.length-1;i+=2){const k=i+2<q.length?[0,i,i+1,i+2]:[0,i,i+1];b.face(m,k.map(j=>v[j]),color,k.flatMap(j=>[uv[2*j],uv[2*j+1]]),k.map(j=>ns[j]))}
 }
}
function piezas(k){
 const caja=(x,y,z,w,h,d,g,c,t='solid',l=0)=>{
  const u=cos(g),v=sin(g),P=(i,j,e)=>[x+(i*w*u-e*d*v)/2,y+j*h,z+(i*w*v+e*d*u)/2],L=[l,l,l,l]
  for(const [i,nx,nz] of [[1,-v,u],[-1,v,-u]])k([P(-1,0,i),P(1,0,i),P(1,1,i),P(-1,1,i)],c,t,[nx,0,nz],L)
  for(const i of [-1,1])k([P(i,0,-1),P(i,0,1),P(i,1,1),P(i,1,-1)],c,t,[i*u,0,i*v],L)
  k([P(-1,1,-1),P(1,1,-1),P(1,1,1),P(-1,1,1)],c,t,[0,1,0],L)
 }
 const barra=(a,b,r,c,lados=4)=>{
  const d=[0,1,2].map(i=>b[i]-a[i]),l=hypot(...d)||1,e=abs(d[1])>l*.9?[1,0,0]:[0,1,0];let u=[d[1]*e[2]-d[2]*e[1],d[2]*e[0]-d[0]*e[2],d[0]*e[1]-d[1]*e[0]];const m=hypot(...u);u=u.map(v=>v/m*r)
  const w=[d[1]*u[2]-d[2]*u[1],d[2]*u[0]-d[0]*u[2],d[0]*u[1]-d[1]*u[0]].map(v=>v/l),s=Array.from({length:lados},(_,i)=>{const t=(i+.5)*2*PI/lados;return [0,1,2].map(h=>(u[h]*cos(t)+w[h]*sin(t))*(lados===4?1.414:1))})
  for(let i=0;i<lados;i++){const p=s[i],q=s[(i+1)%lados];k([a.map((v,h)=>v+p[h]),a.map((v,h)=>v+q[h]),b.map((v,h)=>v+q[h]),b.map((v,h)=>v+p[h])],c,'solid',[0,1,2].map(h=>p[h]+q[h]),B0)}
 }
 const torno=(x,y,z,perfil,c,g=8,t='solid',l=0)=>{for(let i=1;i<perfil.length;i++){const [r,a]=perfil[i-1],[s,e]=perfil[i];for(let j=0;j<g;j++){const A=j*2*PI/g,B=(j+1)*2*PI/g,M=(A+B)/2,P=(r,h,t)=>[x+r*cos(t),y+h,z+r*sin(t)],q=[P(r,a,A),P(r,a,B),P(s,e,B),P(s,e,A)];k(s<.002?q.slice(0,3):r<.002?q.slice(1):q,c,t,[cos(M),(r-s)/max(.01,e-a),sin(M)],[l,l,l,l])}}}
 return {caja,barra,torno}
}
const corta=(poly,a,b)=>{const r=[],d=p=>(b[0]-a[0])*(p[1]-a[1])-(b[1]-a[1])*(p[0]-a[0]);poly.forEach((p,i)=>{const q=poly[(i+1)%poly.length],e=d(p),f=d(q);if(e>=0)r.push(p);if(e*f<0){const t=e/(e-f);r.push([p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t])}});return r}
// Recorta un convexo (la casilla) contra una planta cualquiera, triangulada en abanico de orejas.
const orejas=new Map()
function triangulos(p){
 if(orejas.has(p))return orejas.get(p)
 const q=p.slice(),r=[];let area=0;q.forEach((a,i)=>{const b=q[(i+1)%q.length];area+=a[0]*b[1]-b[0]*a[1]});if(area<0)q.reverse()
 const giro=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
 for(let v=0;q.length>3&&v<400;v++){const i=v%q.length,a=q[(i+q.length-1)%q.length],b=q[i],c=q[(i+1)%q.length];if(giro(a,b,c)<=1e-9||q.some(o=>o!==a&&o!==b&&o!==c&&giro(a,b,o)>=0&&giro(b,c,o)>=0&&giro(c,a,o)>=0))continue;r.push([a,b,c]);q.splice(i,1);v=-1}
 r.push(q);orejas.set(p,r);return r
}
const enchape=(p,c)=>{for(let e=0;e<4&&p.length>2;e++)p=corta(p,c[e],c[(e+1)%4]);return p}
const PINTA={ladrillo:['#a8705c','#9c6553','#b07a66','#94604f'],asfalto:['#8b8a87','#838280'],concreto:['#9a968c','#928e85'],rojo:['#a4604c','#9a5846']}
const TIPO={ladrillo:'ladrillo',asfalto:'ladrillo',concreto:'ladrillo',rojo:'ladrillo'}
function* piso(k,t,n,enCelda,quien){
 // De cerca, casillas de 2 m que siguen la cota y varían de tono; más lejos, de 6 m.
 const paso=n>1?2:6,X=t.p.map(p=>p[0]),Z=t.p.map(p=>p[1]);let cuenta=0
 for(let i=floor(min(...X)/paso);i<=max(...X)/paso;i++)for(let j=floor(min(...Z)/paso);j<=max(...Z)/paso;j++){
  const c=[[i,j],[i+1,j],[i+1,j+1],[i,j+1]].map(q=>q.map(v=>v*paso));if(!enCelda((i+.5)*paso,(j+.5)*paso))continue
  for(const o of triangulos(t.p)){const r=enchape(o,c);if(r.length<3)continue;const m=[0,1].map(e=>r.reduce((s,p)=>s+p[e]/r.length,0))
   if(terrazas.find(q=>dentro(q.p,...m))!==t&&quien!==t)continue
   k(r.map(([x,z])=>[x,cotaTerraza(t,x,z),z]),PINTA[t.tipo][abs(i*7+j*3+(i*j%3))%PINTA[t.tipo].length],TIPO[t.tipo],[0,1,0]);if(++cuenta%120===0)yield}
 }
}
// Soles, ondas y rosas de concreto en el ladrillo de la plaza, como en las fotos: centro, radio y puntas.
const MEDALLONES=[[4151.8,8491.4,1.9,8],[4157.2,8497.4,1.5,0],[4164.4,8499,1.5,0],[4162.2,8471.6,1.7,0],[4148.2,8474.2,1.7,10],[4155,8506,1.6,8]]
function medallon(k,[x,z,r,puntas],y){
 const g=20,A=(R,i)=>[x+R*cos(i*2*PI/g),y,z+R*sin(i*2*PI/g)],aro=(R,S,c,h)=>{for(let i=0;i<g;i++)k([A(R,i),A(R,i+1),A(S,i+1),A(S,i)].map(p=>[p[0],p[1]+h,p[2]]),c,'piedra',[0,1,0])}
 aro(r+.3,r,'#a9543f',.012);aro(r,.02,'#8d8c88',.012);aro(r*.62,r*.36,'#c9c6bd',.02)
 for(let i=0;i<puntas;i++){const t=i*2*PI/puntas,w=.16,P=(R,o)=>[x+R*cos(t+o),y+.02,z+R*sin(t+o)];k([P(r*.62,-w),P(r*.62,w),P(r*.98,0)],'#c9c6bd','piedra',[0,1,0])}
}
function* baranda(k,h,n,enCelda,hay){
 let cuenta=0
 for(const b of obra.bordes){
  const {a,b:c,ya,yb,nx,nz,tipo}=b;if(!enCelda((a[0]+c[0])/2,(a[1]+c[1])/2))continue
  if(++cuenta%50===0)yield
  const N=[nx,0,nz],Y=(p,y,e=0)=>[p[0]+nx*e,y,p[1]+nz*e],pie=p=>min(ya,altura(p[0]+nx*.2,p[1]+nz*.2))-.5
  // Muro de contención bajo el borde.
  const m=tipo==='canto'?.06:.24;if(tipo!=='canto'||min(ya,yb)-min(altura(...a),altura(...c))>.1){k([Y(a,pie(a),m),Y(c,pie(c),m),Y(c,yb,m),Y(a,ya,m)],tipo==='balaustre'?'#c9c4b8':COLOR.zocalo,'piedra',N);k([Y(a,ya),Y(c,yb),Y(c,yb,m),Y(a,ya,m)],'#c9c4b8','piedra',[0,1,0])}
  if(tipo==='canto')continue
  const l=hypot(c[0]-a[0],c[1]-a[1]),g=atan2(c[1]-a[1],c[0]-a[0]),x=(a[0]+c[0])/2+nx*.12,z=(a[1]+c[1])/2+nz*.12
  if(tipo==='reja'||tipo==='escalera'){if(n){const co=tipo==='reja'?'#3f5a56':'#e9e7e0';h.barra(Y(a,ya+.95,.1),Y(c,yb+.95,.1),.035,co);if(n>1){h.barra(Y(a,ya+.5,.1),Y(c,yb+.5,.1),.022,co);h.barra(Y(a,ya,.1),Y(a,ya+.95,.1),.03,co)}}continue}
  const la=.1+.8*luz(...a),lc=.1+.8*luz(...c),L=[la,lc,lc,la],cal=(p,q,y0,y1,e0,e1)=>{const Q=(r,y,e)=>Y(r,y,e);k([Q(p,ya+y0,e0),Q(q,yb+y0,e0),Q(q,yb+y1,e0),Q(p,ya+y1,e0)],COLOR.cal,'cal',[-nx,0,-nz],L);k([Q(p,ya+y0,e1),Q(q,yb+y0,e1),Q(q,yb+y1,e1),Q(p,ya+y1,e1)],COLOR.cal,'cal',N,L.map(v=>v*.6));k([Q(p,ya+y1,e0),Q(q,yb+y1,e0),Q(q,yb+y1,e1),Q(p,ya+y1,e1)],COLOR.cal,'cal',[0,1,0],L)}
  // De lejos, la silueta corrida. De cerca los balaustres son parales del material 'cerca' (cerramientos.js), que se integran
  // sobre el píxel: el detalle completo llega a 400 m y ahí un torneado de 13 cm mide un tercio de píxel y titilaría.
  if(!n||!hay){cal(a,c,0,.92,.02,.22);continue}
  cal(a,c,0,.14,0,.24);cal(a,c,.8,.95,-.02,.26)
  const v=max(1,Math.round(l/.32));for(let i=0;i<v;i++){const t=(i+.5)/v,e=.2/l
   for(const [y0,y1,w] of n>1?[[.13,.19,10],[.19,.42,12],[.42,.5,10],[.5,.7,7],[.7,.81,9]]:[[.13,.81,10]]){const P=(o,y)=>[a[0]+(c[0]-a[0])*(t+o*e)+nx*.12,ya+(yb-ya)*t+y,a[1]+(c[1]-a[1])*(t+o*e)+nz*.12];k([P(-1,y0),P(1,y0),P(1,y1),P(-1,y1)],COLOR.cal,'paral',N,[w,w,w,w])}}
  if(cuenta%3===0)h.caja(a[0]+nx*.12,ya,a[1]+nz*.12,.3,1.04,.32,g,COLOR.cal,'cal',la)
 }
}
function* gradas(k,n,enCelda){
 for(const t of obra.tramos){
  if(!enCelda(t.x+t.dx/2,t.z+t.dz/2))continue
  const l=hypot(t.dx,t.dz),nx=-t.dz/l*t.w,nz=t.dx/l*t.w,sube=t.h-t.y,s=n>1&&abs(sube)/l>.1?max(1,Math.round(abs(sube)/.17)):1
  const P=(e,g,y)=>[t.x+t.dx*e+nx*g,y,t.z+t.dz*e+nz*g]
  if(s===1)k([P(0,-1,t.y),P(0,1,t.y),P(1,1,t.h),P(1,-1,t.h)],'#b3aea2','piedra',[0,1,0])
  else for(let i=0;i<s;i++){const y=t.y+sube*(i+(sube>0?1:0))/s,b=t.y+sube*(i+(sube>0?0:1))/s,e=i/s,f=(i+1)/s,r=sube>0?e:f;k([P(e,-1,y),P(e,1,y),P(f,1,y),P(f,-1,y)],i%2?'#a06a57':'#97614f','ladrillo',[0,1,0]);k([P(r,-1,b),P(r,1,b),P(r,1,y),P(r,-1,y)],'#7e5142','ladrillo',[-t.dx*sube,0,-t.dz*sube])}
  for(const g of [-1,1]){const q=[P(0,g,0),P(1,g,0)],y=p=>altura(p[0],p[2])-.5;k([[q[0][0],min(t.y,y(q[0])),q[0][2]],[q[1][0],min(t.h,y(q[1])),q[1][2]],[q[1][0],t.h,q[1][2]],[q[0][0],t.y,q[0][2]]],COLOR.zocalo,'piedra',[nx*g,0,nz*g])}
  yield
 }
}
// Vía y patios: pegados al relieve, que ya trae la banca.
function* pavimento(k,h,n,enCelda){
 const Y=(x,z,e=0)=>[x,altura(x,z)+TECHO+e,z],paso=n>1?3:6
 let ya=0
 for(const v of vias){
  const q=[],eje=trazo(v);eje.forEach((a,i)=>{if(!i){q.push(a);return}const b=eje[i-1],s=ceil(hypot(a[0]-b[0],a[1]-b[1])/paso);for(let j=1;j<=s;j++)q.push([b[0]+(a[0]-b[0])*j/s,b[1]+(a[1]-b[1])*j/s])})
  const w=v.ancho/2,lado=q.map((_,i)=>{const a=q[max(0,i-1)],b=q[min(q.length-1,i+1)],l=hypot(b[0]-a[0],b[1]-a[1]);return [-(b[1]-a[1])/l,(b[0]-a[0])/l]}),P=(i,g,e=0)=>Y(q[i][0]+lado[i][0]*w*g,q[i][1]+lado[i][1]*w*g,e),tiras=n>1?[-1,-.5,0,.5,1]:[-1,0,1]
  for(let i=1;i<q.length;i++){
   if(!enCelda(...q[i])||patios.some(t=>[-1,1].every(g=>[i-1,i].every(e=>dentro(t.p,q[e][0]+lado[e][0]*w*g,q[e][1]+lado[e][1]*w*g)))))continue
   for(let j=1;j<tiras.length;j++)k([P(i-1,tiras[j-1]),P(i-1,tiras[j]),P(i,tiras[j]),P(i,tiras[j-1])],'#a9a8a6','asfalto',[0,1,0])
   // Cuneta de concreto donde no hay patio al lado.
   if(n>1)for(const g of [-1,1])if(!patios.some(t=>dentro(t.p,...P(i,g*1.12).filter((_,j)=>j!==1)))&&!terrazas.some(t=>dentro(t.p,...P(i,g*1.03).filter((_,j)=>j!==1))))k([P(i-1,g*.985,.03),P(i-1,g*1.06,.05),P(i,g*1.06,.05),P(i,g*.985,.03)],'#b9b5aa','piedra',[0,1,0])
   if(++ya%24===0)yield
  }
 }
 for(const [m,t] of patios.entries()){const X=t.p.map(p=>p[0]),Z=t.p.map(p=>p[1]);for(let i=floor(min(...X)/4);i<=max(...X)/4;i++)for(let j=floor(min(...Z)/4);j<=max(...Z)/4;j++){const c=[[i,j],[i+1,j],[i+1,j+1],[i,j+1]].map(q=>q.map(v=>v*4));if(!enCelda(i*4+2,j*4+2))continue;for(const o of triangulos(t.p)){const r=enchape(o,c);if(r.length>2)k(r.map(([x,z])=>Y(x,z,.015)),m===2?'#c4c0b6':'#a4a3a2',m===2?'piedra':'asfalto',[0,1,0])}}yield}
 if(n>1)for(const [x,z,a] of cajones)if(enCelda(x,z)){const u=sin(a),v=-cos(a);for(const g of [-1.25,1.25]){const X=x-v*g,Z=z+u*g;k([[-.05,-2.4],[.05,-2.4],[.05,2.4],[-.05,2.4]].map(([e,f])=>Y(X-v*e+u*f,Z+u*e+v*f,.035)),'#dcd8cc','solid',[0,1,0])}}
}
function mercado(k,h,q,n){
 // Techo de lámina a dos aguas bajas sobre postes rojos; puestos de madera verde al fondo y mesas al frente.
 const [a,b,c,d]=q.q,y=terrazas.at(-1).y,E=(s,t)=>[0,1].map(i=>(a[i]+(b[i]-a[i])*s)*(1-t)+(d[i]+(c[i]-d[i])*s)*t),l=hypot(b[0]-a[0],b[1]-a[1]),g=atan2(b[1]-a[1],b[0]-a[0]),N=[d[0]-a[0],0,d[1]-a[1]],m=max(2,Math.round(l/3.6))
 const T=(s,t,e)=>{const p=E(s,t);return [p[0],y+q.alto+e,p[1]]}
 for(let i=0;i<m;i++){const s=(i-(i?0:.02))/m,e=(i+1+(i===m-1?.02:0))/m,co=q.mesas?q.techo:['#b4473b','#a9584a','#c25a4a','#b9483c'][i%4]
  k([T(s,-.1,-.25),T(e,-.1,-.25),T(e,.5,.45),T(s,.5,.45)],co,'solid',[-N[0]*.2,6,-N[2]*.2]);k([T(s,.5,.45),T(e,.5,.45),T(e,1.08,-.25),T(s,1.08,-.25)],co,'solid',[N[0]*.2,6,N[2]*.2])
  if(n){k([T(s,-.1,-.3),T(e,-.1,-.3),T(e,.5,.4),T(s,.5,.4)],'#7c5b50','solid',[0,-1,0]);k([T(s,.5,.4),T(e,.5,.4),T(e,1.08,-.3),T(s,1.08,-.3)],'#7c5b50','solid',[0,-1,0]);k([T(s,-.1,-.45),T(e,-.1,-.45),T(e,-.1,-.2),T(s,-.1,-.2)],'#8c3228','solid',[-N[0],0,-N[2]])}}
 const L=(p,r,y0,y1,co,f)=>k([[p[0],y+y0,p[1]],[r[0],y+y0,r[1]],[r[0],y+y1,r[1]],[p[0],y+y1,p[1]]],co,'solid',f)
 for(const [s,e] of q.paso[0]>1?[[0,1]]:[[0,q.paso[0]],[q.paso[1],1]]){L(E(s,1),E(e,1),-4,q.alto-.1,'#4d7d78',N);L(E(s,.98),E(e,.98),0,q.alto-.1,'#3e6a66',N.map(v=>-v))}
L(b,c,-4,q.alto-.1,'#a59d8c',[b[0]-a[0],0,b[1]-a[1]])
 if(!n)return
 for(let i=0;i<=m;i++){const p=E(i/m,.02);h.barra([p[0],y,p[1]],[p[0],y+q.alto-.2,p[1]],.07,'#8f2c22')}
 for(let i=0;i<m;i++){
  if((i+1)/m>q.paso[0]&&i/m<q.paso[1])continue
  const p=E((i+.5)/m,.72),w=l/m-.25;h.caja(p[0],y,p[1],w,1,.7,g,['#5c8c86','#3f726c','#c9c2b0'][i%3])
  if(n<2)continue
  if(q.mesas){for(const s of [.25,.75]){const r=E((i+s)/m,.3);h.caja(r[0],y+.66,r[1],1.3,.08,.8,g,s<.5?'#d8d2c2':'#c4b59a');h.caja(r[0],y,r[1],.12,.66,.12,g,'#5a5d5c');for(const o of [-.7,.7]){const v=[-sin(g)*o,cos(g)*o];h.caja(r[0]+v[0],y+.38,r[1]+v[1],1.3,.06,.28,g,'#8a5a36')}}h.torno(p[0],y+1,p[1],[[.22,0],[.24,.24],[.2,.27]],'#b9bcc0',7)}
  else for(let j=0;j<7;j++){const r=E((i+.12+j*.125)/m,.66),v=abs(sin(i*7.3+j*3.1)),co=['#c8434a','#e2d7bd','#3f6f8f','#d9a441','#6d4a86','#e9e6dc','#5a8a52'][floor(v*7)%7];h.caja(r[0],y+1,r[1],.26,.16+v*.3,.22,g,co);h.caja(r[0],y+1.75,r[1],.24,.6,.06,g,co)}
 }
}
function caseta(k,h,[x,z,g],i,n){
 const y=altura(x,z),u=[cos(g),sin(g)],v=[-u[1],u[0]],s=-1;// el frente mira a la vía, al norte
 const P=(a,b,e)=>[x+u[0]*a+v[0]*b*s,y+e,z+u[1]*a+v[1]*b*s]
 k([P(-2.6,1.7,2.55),P(2.6,1.7,2.55),P(2.6,-1.3,2.95),P(-2.6,-1.3,2.95)],['#c2695c','#cf8074','#b85a4e'][i%3],'solid',[0,1,0]);k([P(-2.6,1.7,2.5),P(2.6,1.7,2.5),P(2.6,-1.3,2.9),P(-2.6,-1.3,2.9)],'#7c5b50','solid',[0,-1,0])
 k([P(-2.4,-1.2,-1),P(2.4,-1.2,-1),P(2.4,-1.2,2.9),P(-2.4,-1.2,2.9)],'#4d7d78','solid',[v[0],0,v[1]]);k([P(-2.4,-1.15,-1),P(2.4,-1.15,-1),P(2.4,-1.15,2.9),P(-2.4,-1.15,2.9)],'#3e6a66','solid',[-v[0],0,-v[1]])
 for(const a of [-2.4,2.4])k([P(a,-1.2,-1),P(a,.7,-1),P(a,.7,2.65),P(a,-1.2,2.9)],i%2?'#e6e4dc':'#4d7d78','solid',[u[0]*a,0,u[1]*a])
 if(!n)return
 const m=P(0,.55,0);h.caja(m[0],y-.6,m[2],4.6,1.55,.6,g,['#c9c2b0','#5c8c86','#b8b2a2'][i%3]);for(const a of [-2.5,2.5])h.barra(P(a,1.6,-.2),P(a,1.6,2.55),.045,'#8f2c22')
 if(n>1)for(let j=0;j<8;j++){const p=P(-2+j*.55,.55,0);h.caja(p[0],y+.95,p[2],.36,.16+abs(sin(i+j*2.3))*.3,.34,g,['#d9a441','#c8434a','#6fa04e','#e9dcc0'][(i+j)%4])}
}
function antena(h,[x,z,alto,w,tirantes],n){
 const y=altura(x,z)-.4,t=n>1?ceil(alto/(tirantes?1.8:2.6)):tirantes?6:5,r=n>1?tirantes?.045:.07:.11,P=(i,s)=>{const e=tirantes?w/2:w/2*(1-s*.82);return [x+[-1,1,1,-1][i%4]*e,y+alto*s,z+[-1,-1,1,1][i%4]*e]}
 for(let s=0;s<t;s++){const c=tirantes?floor(s/t*7)%2?'#e6e2da':'#a93e30':s%2?'#9b8f86':'#8b7a6d';for(let i=0;i<4;i++){h.barra(P(i,s/t),P(i,(s+1)/t),r,c);if(n)h.barra(P(i+s%2,s/t),P(i+1-s%2,(s+1)/t),r*.6,c)}}
 if(!n)return
 if(tirantes)for(const e of [.45,.92])for(let i=0;i<3;i++){const a=i*2.094+.5;h.barra([x,y+alto*e,z],[x+cos(a)*15,altura(x+cos(a)*15,z+sin(a)*15),z+sin(a)*15],.02,'#6f7476')}
 // Platos de microondas mirando a la ciudad.
 if(n>1)for(let i=0;i<(tirantes?9:5);i++){const s=tirantes?.16+i*.09:.34+i*.12,p=[x-(tirantes?.6:w*.5*(1-s*.82)+.2),y+alto*s,z+sin(i*2.1)*.5];h.barra(p,[p[0]-.4,p[1],p[2]+.1*sin(i)],.34+.14*(i%3),i%2?'#d9dad6':'#b9b2a4',8);h.barra([p[0]-.41,p[1],p[2]],[p[0]-.42,p[1],p[2]],.02,'#888')}
}
function* mobiliario(k,h,n,enCelda){
 for(const [x,z] of faroles)if(enCelda(x,z)){
  // Columna blanca torneada con su copa: el sello de la baranda de Guadalupe.
  const y=obra.cotas(x,z)[0]?.[0]??altura(x,z)+.2,g=n>1?10:5;h.torno(x,y-.3,z,n?[[.3,0],[.3,.55],[.2,.75],[.27,1.2],[.16,1.6],[.2,2.3],[.17,2.55],[.3,2.7],[.3,2.95]]:[[.26,0],[.2,2.95]],COLOR.cal,g,'cal',.35)
  h.torno(x,y+2.65,z,[[.12,0],[.16,.2],[.24,.55],[.46,.72],[.02,.78]],'#efe6c8',g,'cal',1.6);yield
 }
 for(const [x,z] of postes)if(n&&enCelda(x,z)){const y=obra.cotas(x,z)[0]?.[0]??altura(x,z);h.barra([x,y-.4,z],[x,y+8.4,z],.12,'#a8a69e',n>1?6:4);h.barra([x,y+8.1,z],[x-1.1,y+8.6,z],.04,'#7d8285');h.caja(x-1.35,y+8.52,z,.6,.12,.26,0,'#dcd9cc','cal',1.5)}
 for(const a of antenas)if(enCelda(a[0],a[1])){antena(h,a,n);yield}
 {const q=casetaAntenas,m=[0,1].map(i=>q.reduce((s,p)=>s+p[i]/4,0));if(enCelda(...m)){const y=max(...q.map(p=>altura(...p)))+2.7;q.forEach((a,i)=>{const b=q[(i+1)%4],u=[b[1]-a[1],0,a[0]-b[0]],s=u[0]*(a[0]-m[0])+u[2]*(a[1]-m[1])<0?-1:1;k([[a[0],altura(...a)-1,a[1]],[b[0],altura(...b)-1,b[1]],[b[0],y,b[1]],[a[0],y,a[1]]],['#a98b74','#b0a896'][i%2],'piedra',u.map(v=>v*s))});k(q.map(([x,z])=>[x,y,z]),'#9b978c','piedra',[0,1,0])
  if(n){h.caja(4148.8,altura(4148.8,8526.2)-.8,8526.2,3.2,3.4,4.6,.1,'#dedcd4');for(const o of [0,1.5])h.caja(4142+o,altura(4142+o,8553)+.7,8553,1.2,.08,3.6,.1,'#1d2a3a')}}}
 // Bancas de madera contra el muro de la nave y de hierro frente a la casa.
 if(n)for(const [s,d,g] of [[11.1,6.4,1],[11.1,9.2,1],[11.1,11.6,1],[-.4,9.2,0],[-3.4,9.2,0]]){const [x,z]=aMundo(s,d);if(!enCelda(x,z))continue;const a=atan2(.0998,.995)+(g?0:PI/2),c=g?'#6e2f22':'#23282b';h.caja(x,PISO+.4,z,1.9,.07,.45,a,c);const o=aMundo(s-(g?.25:0),d+(g?0:.25));h.caja(o[0],PISO+.45,o[1],1.9,.5,.06,a,c);if(n>1)for(const e of [-.85,.85])h.caja(x+cos(a)*e,PISO,z+sin(a)*e,.08,.42,.42,a,c)}
 if(n>1){for(const m of MEDALLONES){const [x,z]=m,c=obra.cotas(x,z)[0];if(c&&enCelda(x,z))medallon(k,m,c[0]+.004)}
  // Canecas y las urnas del costado.
  for(const [x,z,c] of [[4169,8495.6,'#2f7a48'],[4169.8,8495.8,'#2d5fa0'],[4158.4,8507.4,'#3a86b8']])if(enCelda(x,z)){const y=obra.cotas(x,z)[0]?.[0];if(y)h.torno(x,y,z,[[.26,0],[.3,.8],[.3,.82],[0,.83]],c,8)}}
}
function redondo(k,n){
 const {x,z,r,y}=mirador,g=n>1?22:12,A=(R,i)=>[x+R*cos(i*2*PI/g),y,z+R*sin(i*2*PI/g)]
 for(let i=0;i<g;i++){k([A(r,i),A(r,i+1),A(r*.62,i+1),A(r*.62,i)],'#a7a195','piedra',[0,1,0]);k([A(r*.62,i),A(r*.62,i+1),[x,y,z]],'#cbc5b6','piedra',[0,1,0])}
 if(n>1)for(const [w,c,e] of [[.75,'#a9543f',.012],[.42,'#5d5c5a',.02]]){const g=.5,P=(a,b)=>[x+a*cos(g)-b*sin(g),y+e,z+a*sin(g)+b*cos(g)];k([P(-2.5,-w),P(2.5,-w),P(2.5,w),P(-2.5,w)],c,'piedra',[0,1,0]);for(const s of [-1,1])k([P(.3,s*w),P(.3+2*w,s*w),P(.3+2*w,s*1.7),P(.3,s*1.7)],c,'piedra',[0,1,0])}
}
export function* dibujar(b,t,n,d,_altura,T,mats){
 if(!celdasGuadalupe.includes(t.id))return
 cumbre();materiales(T,mats)
 const enCelda=(x,z)=>celda(x,z)===t.id,k=emisor(b,mats),h=piezas(k)
 if(t.id==='16_34'){
  // La silueta lejana se apaga cuando esta celda queda armada (cerros.js revisa d.ids).
  if(d.ids&&!d.ids.includes(ID_GUADALUPE))d.ids.push(ID_GUADALUPE)
  yield* santuario(k,n,altura)
 }
 for(const q of terrazas)yield* piso(k,q,n,enCelda)
 yield* gradas(k,n,enCelda)
 yield* baranda(k,h,n,enCelda,!!mats.cerca)
 yield* pavimento(k,h,n,enCelda)
 if(enCelda(mirador.x,mirador.z))redondo(k,n)
 for(const q of halls)if(t.id==='16_33'){mercado(k,h,q,n);yield}
 for(const [i,c] of casetas.entries())if(enCelda(c[0],c[1])){caseta(k,h,c,i,n);yield}
 yield* mobiliario(k,h,n,enCelda)
}
