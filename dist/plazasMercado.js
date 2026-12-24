// Plazas de mercado de Bogotá: bodegas, puestos, parqueaderos y camiones.
// El trazado está en plazasMercadoDatos.js; las rejas, en source/predios/cerramientos/.
import {borde,centro,desde,entre,herramientas,horario,recta} from './nacional.js'
import {explanada} from './predioPolicia.js'
import {tools} from './parquesSalitre.js'
import {cupo} from './cupos.js'
import {instanciarAutos} from './autosQuietos.js'
import {autoReal} from './autosReales.js'
import {cargarPagina} from './relieve.js'
import {marco,rect,reemplazados,navesPq,alasPq,cuerposPq,puentePq,torrePq,lotePq,filas,camiones,carpas,floristerias,arrumes,bultos,kioscos,luces,giroCo,largoCo,anchoCo,bodegas,navesCo,puertas,loteCo,plazasBarrio} from './plazasMercadoDatos.js'
const {hypot,cos,sin,PI,ceil,round,floor,max,min,abs,atan2}=Math
const LAD='ladrilloFoto',rojo='#8a453b',azul='#2f518f',gris='#a9aaa6',vidrio='#4a5c62',asfalto='#b3b3b7',raya='#d8b64a',teja='#8f918c'
const celdaDe=([x,z])=>floor((x+128)/256)+'_'+floor((z+243)/256)
const len=(a,b)=>hypot(a[0]-b[0],a[1]-b[1]),azar=(x,z,k=0)=>{const h=sin(x*12.9898+z*78.233+k*37.719)*43758.5453;return h-floor(h)}
export function dentro(r,x,z){
 let d=false
 for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[c,e]=r[j];if((b>z)!==(e>z)&&x<(c-a)*(z-b)/(e-b)+a)d=!d}
 return d
}
const aLinea=(p,l)=>{let m=Infinity;for(let i=1;i<l.length;i++){const [a,b]=l[i-1],u=l[i][0]-a,v=l[i][1]-b,t=max(0,min(1,((p[0]-a)*u+(p[1]-b)*v)/(u*u+v*v||1)));m=min(m,hypot(p[0]-a-u*t,p[1]-b-v*t))}return m}
const lados=p=>p.map((a,i)=>borde(a,p[(i+1)%p.length]))
// La cara cuyo exterior mira más hacia (nx,nz).
const cara=(p,nx,nz)=>lados(p).reduce((a,e)=>{const v=(e.uz*nx-e.ux*nz)*(e.largo>4?1:.2);return !a||v>a.v?{e,v}:a},null).e
export const cuerpos=[...cuerposPq]
export const lotes=[lotePq,loteCo]
export const celdasPlazas=['-1_30','0_30','0_31','-1_31','-1_46','-30_44','-16_4','8_40',...[-34,-33,-32,-31,-30].flatMap(i=>[38,39,40,41].map(j=>i+'_'+j))]
export async function prepararCelda(id){
 const [i,j]=id.split('_').map(Number)
 await Promise.all([-1,0,1].flatMap(a=>[-1,0,1].map(b=>cargarPagina(i*256+a*180,j*256-115+b*180))))
}
const deBodega=new Map(bodegas.map(b=>[b[0],b])),deNave=new Map(navesCo.map(b=>[b[0],b]))
const deBarrio=new Map(plazasBarrio)
const propios=new Set([...deBarrio.keys(),...cuerpos.map(e=>e.id),...deBodega.keys(),...deNave.keys()])
export const sustituye=id=>propios.has(id)
const plantas=[...cuerpos.map(e=>e.p),puentePq,...kioscos.map(([x,z,f,l,w])=>rect(x,z,f,l,w)),...bodegas.map(([,x,z])=>rect(x,z,giroCo,largoCo,anchoCo+7))]
const enLote=(x,z)=>lotes.some(l=>dentro(l,x,z))
// Datos de la celda: la huella nueva en vez del predio de Catastro, y los árboles que no estorban.
export function arboladoOnce(id,d){
 if(d[2].some(z=>z[3]==='plazas'))return
 d[1]=d[1].filter(p=>!reemplazados.has(p[0]))
 for(const e of cuerpos)if(celdaDe(centro(e.p))===id)d[1].push([e.id,1,6,horario(e.p).map(p=>[...p]),[]])
 // Corabastos no tiene andenes ni sardineles por dentro: sus vías las pinta este módulo sobre un solo piso.
 // Tampoco la plazoleta de Las Cruces. Al mapa van como sendas; las que salen por una puerta se recortan en el lindero.
 const adentro=p=>dentro(loteCo,...p)||dentro(plazoletaCr,...p),mias=[]
 for(let i=d[0].length-1;i>=0;i--){
  const v=d[0][i],l=v[3];if(v[2]!=='Vía de servicio'||!l.some(adentro))continue
  mias.push(l);d[2].push([6,l,'mapa','plazas'])
  const f=l.findIndex(p=>!adentro(p));if(f<0){d[0].splice(i,1);continue}
  const o=l[f],w=l[f?f-1:1];let a=0,b=1
  if(!w||!adentro(w))continue
  for(let k=0;k<12;k++){const m=(a+b)/2;adentro(entre(o,w,m))?b=m:a=m}
  if(a*len(o,w)<1){d[0].splice(i,1);continue}
  v[3]=[entre(o,w,a),o]
 }
 d[0].internas=mias
 if(mias.length)d[4]=d[4].filter(l=>{const [x,z]=l[l.length>>1];return !adentro([x/10,z/10])}) // aún en decímetros
 d[2].push([5,[],'mapa','plazas'])
 const previo=d[0].sinAnden
 d[0].sinAnden=(x,z)=>previo?.(x,z)||enLote(x,z)
 // En Corabastos sólo hay árboles en los prados y junto a la administración.
 const prados=d[2].filter(z=>z[0]===1).map(z=>z[1])
 d[3]=d[3].filter(([x,z])=>!puertas.some(c=>hypot(c[0]-x,c[1]-z)<15)&&(!enLote(x,z)||(!dentro(loteCo,x,z)||x>-7905||prados.some(r=>dentro(r,x,z)))&&!plantas.some(r=>dentro(r,x,z)||aLinea([x,z],[...r,r[0]])<2.5)&&!cajones.some(c=>hypot(c.x-x,c.z-z)<3)&&!camiones.some(c=>hypot(c[0]-x,c[1]-z)<4)))
}
// ---------- Parqueaderos ----------
export const cajones=[]
for(const [a,b,dos,lleno] of filas){
 const l=len(a,b),u=[(b[0]-a[0])/l,(b[1]-a[1])/l],v=[-u[1],u[0]]
 for(const f of dos===2?[-1,1]:[0])for(let i=0;(i+1)*2.6<=l;i++){
  const s=(i+.5)*2.6,x=a[0]+u[0]*s+v[0]*2.4*f,z=a[1]+u[1]*s+v[1]*2.4*f,g=f||1
  cajones.push({x,z,a:atan2(-v[0]*g,v[1]*g),ocupado:azar(x,z,3)<lleno,raya:[[x-u[0]*1.3-v[0]*2.3,z-u[1]*1.3-v[1]*2.3],[x-u[0]*1.3+v[0]*2.3,z-u[1]*1.3+v[1]*2.3]]})
 }
}
const cuposCamion=camiones.map(([x,z,a,modelo,color])=>cupo(x,z,a,{ocupado:true,reservado:true,modelo,color}))
export const parqueaderos=[{id:'plazasMercado',suelo:.2,cupos:[...cajones.map(c=>cupo(c.x,c.z,c.a,{ocupado:c.ocupado})),...cuposCamion]}]
// Colisión de lo que no es un cuerpo cerrado.
export function murosInstitucionales(id,poner){
 const pon=(x,z,...r)=>{if(celdaDe([x,z])===id)poner(x,z,...r)}
 for(const [x,z,f] of bultos)pon(x,z,2,1,f)
 for(const [x,z,f] of floristerias)pon(x,z,2.6,1.2,f)
 for(const [x,z,f] of arrumes)pon(x,z,2.6,.9,f)
 for(const [x,z,f,l,w] of kioscos)pon(x,z,l,w,f)
 for(const [x,z] of luces)pon(x,z,.3,.3,0)
 for(const [x,z,f,,n,u] of puertas){pon(x,z,1.6,1.1,f);if(n&&u)pon(...marco(x,z,f)(u,0),4.6,.5,f)}
 for(const [x,z,f] of carpas){const p=marco(x,z,f),h=2.5;for(const u of [-h,h])for(const v of [-h,h])pon(...p(u,v),.15,.15,0)}
}

// ---------- Letras y números en trazo, dibujados en vector ----------
// Centro del trazo en un cuadro de alto 1. Cada polilínea se engrosa con empalmes a inglete.
const anillo=(x,y,a,b,n=12)=>Array.from({length:n+1},(_,i)=>[x+a*sin(i*2*PI/n),y+b*cos(i*2*PI/n)])
const G={
 P:[[[0,0],[0,1],[.32,1],[.52,.9],[.58,.74],[.52,.57],[.32,.47],[0,.47]]],L:[[[0,1],[0,0],[.5,0]]],A:[[[0,0],[.32,1],[.64,0]],[[.12,.3],[.52,.3]]],
 Z:[[[0,1],[.55,1],[0,0],[.55,0]]],D:[[[0,0],[0,1],[.28,1],[.52,.84],[.6,.5],[.52,.16],[.28,0],[0,0]]],E:[[[.5,1],[0,1],[0,0],[.5,0]],[[0,.52],[.44,.52]]],
 O:[anillo(.35,.5,.35,.5)],Q:[anillo(.35,.5,.35,.5),[[.4,.26],[.72,-.06]]],U:[[[0,1],[0,.28],[.08,.08],[.3,0],[.52,.08],[.6,.28],[.6,1]]],M:[[[0,0],[0,1],[.38,.25],[.76,1],[.76,0]]],
 0:[anillo(.29,.5,.29,.5)],1:[[[.02,.78],[.26,1],[.26,0]]],2:[[[0,.76],[.06,.92],[.28,1],[.48,.92],[.54,.74],[.46,.54],[0,0],[.56,0]]],
 3:[[[.02,.86],[.26,1],[.48,.9],[.5,.7],[.4,.56],[.2,.53]],[[.2,.53],[.46,.46],[.54,.27],[.46,.08],[.26,0],[0,.12]]],4:[[[.42,0],[.42,1],[0,.3],[.6,.3]]],
 5:[[[.5,1],[.08,1],[.03,.55],[.28,.62],[.5,.5],[.55,.3],[.46,.08],[.24,0],[0,.1]]],6:[[[.48,.94],[.28,1],[.1,.82],[.02,.5],[.04,.22],[.16,.04],[.32,0],[.5,.1],[.56,.3],[.48,.5],[.3,.58],[.1,.5],[.03,.34]]],
 7:[[[0,1],[.54,1],[.2,0]]],8:[anillo(.28,.77,.23,.23,10),anillo(.28,.27,.28,.27,10)],9:[[[.08,.06],[.28,0],[.46,.18],[.54,.5],[.52,.78],[.4,.96],[.24,1],[.06,.9],[0,.7],[.08,.5],[.26,.42],[.46,.5],[.53,.66]]]
}
const ancho=c=>max(...G[c].flat().map(p=>p[0]))
// Cuadros [a,b,c,d] del signo, en un alto de 1 y con el centro en x=0.
function trazos(c,m=.17){
 const r=[],w=ancho(c)
 for(const l of G[c]){
  const cerrada=len(l[0],l.at(-1))<1e-6,p=cerrada?l.slice(0,-1):l,n=p.length,N=[]
  for(let i=0;i<n;i++){
   const a=p[(i+n-1)%n],b=p[i],d=p[(i+1)%n],e=(cerrada||i)?borde(a,b):null,f=(cerrada||i<n-1)?borde(b,d):null
   const s=e&&f?[-(e.uz+f.uz),e.ux+f.ux]:[-(e??f).uz*2,(e??f).ux*2],q=s[0]**2+s[1]**2,k=min(1.7,q>.01?4/q:1.7)*m/4
   N.push([s[0]*k,s[1]*k,(e&&f)?0:e?1:-1,(e??f).ux,(e??f).uz])
  }
  const E=(i,d)=>{const [x,y]=p[i],[u,v,t,a,b]=N[i];return [(x+u*d+a*t*m/2-w/2)*(1-m),m/2+(y+v*d+b*t*m/2)*(1-m)]}
  for(let i=0;i<(cerrada?n:n-1);i++){const j=(i+1)%n;r.push([E(i,1),E(i,-1),E(j,-1),E(j,1)])}
 }
 return r
}
const sentido=q=>q.reduce((s,[x,y],i)=>{const [a,b]=q[(i+1)%q.length];return s+x*b-a*y},0)
// Texto horizontal sobre el borde e, leído desde afuera. u: centro; y: base.
function letrero(k,e,u,y,alto,texto,c,salida,m){
 const W=[...texto].map(l=>ancho(l)*.83+.34),T=W.reduce((a,b)=>a+b,0);let s=-T/2
 for(const [i,l] of [...texto].entries()){
  const x0=s+W[i]/2;s+=W[i]
  for(const [j,q] of trazos(l,m).entries()){
   const p=q.map(([a,b])=>[-(x0+a)*alto,b*alto]);if(sentido(p)<0)p.reverse()
   k.b.face('solid',p.map(([a,b])=>k.punto(desde(e,u+a,salida+j%3*.002),y+b)).reverse(),c)
  }
 }
}

// ---------- Piezas ----------
const base=(k,p)=>k.altura(...centro(p))+.18
function recorta(q,f,signo){
 const r=[]
 q.forEach((a,i)=>{const b=q[(i+1)%q.length],da=signo*f(a),db=signo*f(b);if(da>=-1e-9)r.push(a);if(da*db<-1e-12){const t=da/(da-db);r.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t])}})
 return r
}
// Corre cada lado de un polígono horario hacia afuera.
function ensancha(p,d){
 const L=lados(p)
 return L.map((e,i)=>{const a=L[(i+L.length-1)%L.length],x=a.uz+e.uz,z=-a.ux-e.ux,m=d*min(1.7,2/max(.1,x*x+z*z));return [e.a[0]+x*m,e.a[1]+z*m]})
}
// Cubierta plegada de concreto: pliegues paralelos a d con alturas bajo y alto; el muro sube hasta el pliegue.
const PLIEGUE=[.889,-.458]
function* plegada(k,p0,y,{bajo,alto,periodo=4.5,vuelo=1.3,techo,faldon,muro=azul,desdeY=0}){
 const p=horario(p0),d=PLIEGUE,s=([x,z])=>(-x*d[1]+z*d[0])/periodo*2
 const H=q=>{const t=s(q),f=abs(t/2-round(t/2))*2;return y+bajo+(alto-bajo)*(k.n?f:.5)}
 const q=ensancha(p,vuelo),S=q.map(s)
 if(!k.n){k.piso(q,techo,H)}
 else for(let i=floor(min(...S));i<max(...S);i++){
  const t=recorta(recorta(q,a=>s(a)-i,1),a=>s(a)-i-1,-1).filter((a,j,l)=>len(a,l[(j+1)%l.length])>.02)
  if(t.length<3)continue
  k.piso(t,i&1?techo:'#'+[1,3,5].map(j=>min(255,round(parseInt(techo.slice(j,j+2),16)*1.13)).toString(16).padStart(2,'0')).join(''),H)
  if(k.n===2)k.piso(t,'#6d5638',a=>H(a)-.3,'solid',true)
  yield
 }
 for(const [r,w] of [[q,true],[p,false]])for(const e of lados(r)){
  const a=s(e.a),b=s(e.q),c=[0,1]
  if(k.n)for(let i=ceil(min(a,b));i<=floor(max(a,b));i++)if(abs(b-a)>1e-6)c.push((i-a)/(b-a))
  c.sort((x,y)=>x-y)
  for(let i=1;i<c.length;i++){
   if((c[i]-c[i-1])*e.largo<.03)continue
   const A=desde(e,e.largo*c[i-1]),B=desde(e,e.largo*c[i]),lo=w?a=>H(a)-.32:()=>y+desdeY,hi=w?H:a=>H(a)-.28
   k.b.face('solid',[k.punto(B,lo(B)),k.punto(A,lo(A)),k.punto(A,hi(A)),k.punto(B,hi(B))],w?faldon:muro)
  }
  yield
 }
}
// Nave a dos aguas. M: marco con u en la cumbrera; tapas: hastiales [u=-L/2, u=L/2].
function* nave(k,M,L,W,y,{alero,cumbre,vuelo=.35,techo=teja,tapa=rojo,claros=0,borde:orla='#6e6a62'}){
 for(const s of [-1,1]){
  const w=W/2+vuelo*(k.n?.3:0),l=L/2+vuelo,m=(cumbre-alero)/(W/2),q=horario([M(-l,0),M(l,0),M(l,s*w),M(-l,s*w)]),h=a=>{const c=M(0,0),e=M(0,1);return y+cumbre-abs((a[0]-c[0])*(e[0]-c[0])+(a[1]-c[1])*(e[1]-c[1]))*m}
  k.piso(q,techo,h)
  if(claros&&k.n===2)for(let i=0;i<L/claros-1;i++){const u=-L/2+claros*(i+.7+.3*azar(i,s,W));if(azar(i,s,L)<.8)k.piso(horario([M(u,s*W*.12),M(u+1,s*W*.12),M(u+1,s*W*.36),M(u,s*W*.36)]),azar(i,s,2)<.6?'#cfcab4':'#b6b5aa',a=>h(a)+.03);if(i%8===7)yield}
  // Hastial: medio triángulo a cada lado de la cumbrera.
  const u=s*L/2,a=M(u,-s*W/2),c=M(u,0),b=M(u,s*W/2)
  k.b.face(LAD,[k.punto(b,y+alero),k.punto(a,y+alero),k.punto(c,y+cumbre)],tapa,[W*.5,0,0,0,W*.25,(cumbre-alero)*.5])
  if(k.n)for(const [i,j] of [[a,c],[c,b]])k.rod(i,j,y+(i===c?cumbre:alero)-.08,y+(j===c?cumbre:alero)-.08,.13,orla)
  yield
 }
}
// Vanos repetidos en un borde: cortinas, puertas y vitrinas.
function vanos(k,e,y,{u0=1,u1=e.largo-1,paso=6,w=3.2,h=3,colores,toldo}){
 if(!k.n)return
 const n=max(1,floor((u1-u0)/paso)),m=(u1-u0)/n
 for(let i=0;i<n;i++){
  const u=u0+m*(i+.5),c=colores[floor(azar(e.a[0]+i,e.a[1],5)*colores.length)]
  k.paño(e,u-w/2,u+w/2,y,h,c,'solid',.04)
  if(k.n===2){k.paño(e,u-w/2-.1,u+w/2+.1,y+h,.16,'#77736b','solid',.07);if(c!=='#2b2a28')for(let j=1;j<5;j++)k.paño(e,u-w/2,u+w/2,y+h*j/5,.04,'#5b5d5e','solid',.055)}
  if(toldo&&azar(i,e.a[0],8)<.6){const q=[desde(e,u-w/2-.4),desde(e,u+w/2+.4),desde(e,u+w/2+.4,1.5),desde(e,u-w/2-.4,1.5)],H=a=>y+h+.65-.75*(aLinea(a,[q[0],q[1]])/1.5),t=toldo[floor(azar(i,e.a[1],9)*toldo.length)];k.piso(q,t,H);k.piso(q,t,a=>H(a)-.03,'solid',true)}
 }
}
// ---------- Piezas repetidas: una sola geometría por nivel, en instancias ----------
// f dibuja la pieza en ejes propios (x a lo largo, z hacia atrás, y desde el piso) y sólo con «solid».
const moldes=new Map()
function* repetir(k,clave,poses,f){
 if(!poses.length||!k.n&&/^(?:huacales|bultos)/.test(clave))return
 const {b,T,mats}=k
 if(b.g&&mats?.solid){
  const id=clave+'|'+k.n;let g=moldes.get(id)
  if(!g){const l=new b.constructor(new T.Group(),false);f(l);g=l.finish().children[0].geometry;moldes.set(id,g)}
  g.computeBoundingSphere() // la ciudad la usa para descartar la cuadra
  const m=new T.InstancedMesh(g,mats.solid,poses.length),M=new T.Matrix4()
  for(const [i,[x,z,a]] of poses.entries())m.setMatrixAt(i,M.makeRotationY(-a).setPosition(x,k.altura(x,z)+.18,z))
  m.userData.geometriaCompartida=true;m.name='Plazas · '+clave;m.castShadow=k.n>0;m.receiveShadow=true;b.g.add(m)
 }else for(const [x,z,a] of poses){
  const p=marco(x,z,a),q=([u,y,v])=>{const [X,Z]=p(u,v);return [X,y+.18,Z]}
  f({face:(m,l,c)=>b.face(m,l.map(q),c),box:(m,c,u,y,v,w,h,d,g=0)=>b.box(m,c,...q([u,y,v]),w,h,d,g+a),rod:(m,c,A,B,...r)=>b.rod(m,c,q(A),q(B),...r)})
  yield
 }
}
// Arrume de canastillas y huacales: [x, z, rumbo, columnas].
const canastas=['#b8332c','#2f7d4a','#2d5aa0','#b8332c','#8a6a45','#d9a62c','#3c4043']
const huacales=(n,s)=>b=>{
 for(let i=0;i<4;i++)for(let j=0;j<2;j++){
  const u=(i-1.5)*.64,v=j*.46-.23,q=2+floor(azar(i,j,s)*5)
  if(n<2){b.box('solid',canastas[floor(azar(j,i,s)*7)],u,q*.14,v,.6,q*.28,.42);continue}
  for(let h=0;h<q;h++)b.box('solid',canastas[floor(azar(i+(h>>1)*3,j,s)*7)],u,.14+h*.28,v,.58,.26,.4,(azar(i,h,j)-.5)*.08)
 }
}
// Arrume de bultos de fique y de malla, trabados.
const costales=['#c9b48a','#b99f70','#d8d3c0','#c4563c','#c9b48a']
const bulto=(n,s)=>b=>{
 if(n<2){b.box('solid',costales[s],0,.45,0,1.9,.9,.9);return}
 for(let h=0;h<4;h++)for(let i=0;i<3-(h>>1);i++)for(let j=0;j<2-(h>2);j++){
  const x=(i-(2-(h>>1))/2)*.66,z=(j-(1-(h>2))/2)*.46,y=.13+h*.24,c=costales[floor(azar(i+h,j,s)*5)]
  b.box('solid',c,x,y,z,.62,.2,.42,(azar(i,h,j+s)-.5)*.2);b.box('solid',c,x,y,z,.54,.25,.34,(azar(i,h,j+s)-.5)*.2)
 }
}
const lonas=['#e6e7e3','#2c56a8','#3c4043','#9c3438']
const carpa=(n,c)=>b=>{
 const p=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([x,z])=>[x*2.5,z*2.5])
 for(let i=0;i<4;i++){
  const a=p[i],d=p[(i+1)%4],q=[[d[0],2.5,d[1]],[a[0],2.5,a[1]],[0,3.9,0]]
  b.face('solid',q,lonas[c]);if(!n)continue
  b.face('solid',q.toReversed(),lonas[c]);const g=[[d[0],2.2,d[1]],[a[0],2.2,a[1]],[a[0],2.5,a[1]],[d[0],2.5,d[1]]];b.face('solid',g,lonas[c]);b.face('solid',g.toReversed(),lonas[c]);b.rod('solid','#d5d7d5',[a[0],-.2,a[1]],[a[0],2.5,a[1]],.035,.035,5)
 }
}
const petalos=['#c9304a','#e3b62c','#ece4d6','#d97fa6','#9548a4','#de7428','#efece2','#a81f36','#c65a8e','#f0d060'],baldes=['#2d2f31','#2f7d55','#cfcfc9','#2f5da3']
// Puesto de flores: tres gradas y una fila en el piso, con baldes, follaje y copetes redondos. s: surtido.
const puesto=(n,s)=>b=>{
 if(!n){b.box('solid','#a8566a',0,.5,0,2.6,1,1.2);return}
 for(let g=0;g<3;g++){const h=.18+g*.3;b.box('solid','#7d5f41',0,h/2,-.45+g*.42,2.6,h,.42)}
 const N=n===2?6:4
 for(let g=-1;g<3;g++)for(let i=0;i<N;i++){
  const x=-1.3+2.6*(i+.5)/N+(azar(i,g,s)-.5)*.06,z=-.45+g*.42,y=g<0?0:.18+g*.3,r=(n===2?.2:.32)*(.85+.3*azar(g,i,s)),c=petalos[floor(azar(floor(i/2),g,s)*10)],alto=.34+.22*azar(i,s,g)
  if(n===2)b.rod('solid',baldes[floor(azar(g,i,s+3)*4)],[x,y,z],[x,y+.28,z],.09,.13,6)
  // Manojo de hojas corto y copete abombado, con caras de dos tonos.
  const M=n===2?5:4,P=(j,q,h)=>[x+q*cos(j*2*PI/M+i),h,z+q*sin(j*2*PI/M+i)],y0=y+.24,y1=y0+alto*.5,y2=y0+alto,o='#'+[1,3,5].map(j=>round(parseInt(c.slice(j,j+2),16)*.8).toString(16).padStart(2,'0')).join('')
  for(let j=0;j<M;j++){
   const k=j%2?c:o
   b.face('solid',[P(j+1,.05,y0),P(j,.05,y0),P(j,r*.75,y1),P(j+1,r*.75,y1)],j%2?'#4b7339':'#3c6330')
   b.face('solid',[P(j+1,r*.75,y1),P(j,r*.75,y1),P(j,r*1.05,y2),P(j+1,r*1.05,y2)],k)
   b.face('solid',[P(j+1,r*1.05,y2),P(j,r*1.05,y2),[x,y2+r*.75,z]],k)
  }
 }
}

// De lejos el piso no se parte para seguir el relieve: va ocho centímetros más alto.
const pisoLejos=(k,s)=>k.n?s:{T:s.T,ground:(t,h,c,m)=>s.ground(t,h+.08,c,m)}
// ---------- Paloquemao ----------
function* paloquemao(k,s,id){
 const aqui=p=>celdaDe(p)===id
 if(aqui(centro(lotePq))){yield* explanada(pisoLejos(k,s),lotePq,.186,asfalto,'road')}
 for(const ed of cuerposPq){
  const p=horario(ed.p);if(!aqui(centro(p)))continue
  const y=base(k,p),h=ed.h
  for(const e of lados(p)){if(e.largo<.02)continue;k.paño(e,0,e.largo,y-1.2,h+1.2,rojo,LAD);yield}
  if(ed.n==='galpon'){
   for(const [i,[z,a,b]] of navesPq.entries()){
    const M=marco((a+b)/2,z+5,0);yield* nave(k,M,b-a,10,y,{alero:4.25,cumbre:6.5,claros:4.4})
    const e=cara(horario([[a,z],[b,z],[b,z+10],[a,z+10]]),-1,0)
    if(k.n&&i){k.paño(e,2.9,7.1,y,3.5,'#2b2a28','solid',.04);k.paño(e,2.5,7.5,y+3.5,.55,i%3?'#b5533f':'#c98a2f','solid',.12)}
   }
   // Andén de cargue y visera del costado oriental.
   for(let i=3;i<7;i++){const [z,,x]=navesPq[i];const q=rect(x+1.7,z+5,0,3.2,9.9);k.piso(horario(q),'#c9c6bc',()=>y+3.9);if(k.n){k.piso(horario(q),'#77746c',()=>y+3.76,'solid',true);const e=borde([x+3.3,z],[x+3.3,z+10]);k.b.face('solid',[k.punto(e.a,y+3.7),k.punto(e.q,y+3.7),k.punto(e.q,y+3.95),k.punto(e.a,y+3.95)],'#b8b4a8');k.rod(e.a,e.a,y-.3,y+3.8,.07,'#5e6466');vanos(k,cara(horario([[x-2,z],[x,z],[x,z+10],[x-2,z+10]]),1,0),y,{u0:.6,u1:9.4,paso:4.4,w:3,h:3,colores:['#2b2a28',azul,'#8d9193']})}yield}
  }else if(ed.n==='cuerpo'){
   k.piso(p,gris,()=>y+h);yield
   for(const e of lados(p))if(e.largo>8&&k.n){vanos(k,e,y,{paso:7,w:3.4,h:3,colores:['#2b2a28',azul,'#7e8385','#2b2a28'],toldo:['#c4513c','#d9d6c8',azul]});yield}
   for(const a of alasPq){
    yield* plegada(k,a.p,y,{bajo:6.7,alto:7.9,techo:a.techo,faldon:'#a47b43',desdeY:4.6})
    const q=horario(a.p)
    if(k.n&&a.pendones)for(const e of lados(q)){
     if(e.largo<9||e.uz*-1<.35&&-e.ux<.8)continue
     const n=min(a.pendones,floor(e.largo/7));for(let i=0;i<n;i++){const u=e.largo*(i+.5)/n;k.paño(e,u-2.9,u+2.9,y+4.75,1.5,'#e4c636','solid',.1);if(k.n===2){for(let j=0;j<9;j++)k.paño(e,u-2.6+j*.58,u-2.35+j*.58,y+4.95+.12*(j%3),.26,['#3f8a3c','#d2452f','#e78a24'][j%3],'solid',.115);k.paño(e,u+3.1,u+3.5,y+4.6,1.95,'#27468a','solid',.12)}}
     yield
    }
    if(k.n&&a.valla){const e=cara(q,-.4,.9);k.paño(e,2.5,e.largo-2.5,y+4.5,1.7,'#2a6fae','solid',.12);k.paño(e,3,e.largo-3,y+5.35,.24,'#e8cf45','solid',.13);k.paño(e,5,e.largo-6,y+4.9,.14,'#e9eef0','solid',.13)}
   }
   // Chimeneas, tanques y lucernarios sobre la placa.
   if(k.n)for(const [x,z,l,w,c] of [[-38,7577,11,3,'#c6c8c5'],[-14,7566,6,4,'#8f9391'],[12,7560,5,5,'#8f9391'],[40,7600.5,4,3,'#c6c8c5'],[8,7616,7,2.4,'#8f9391'],[-14,7646,5,2.4,'#c6c8c5'],[60,7625,4,4,'#d7d9d6']])k.prisma(horario(rect(x,z,-.45,l,w)),y+h,1,c,c);yield
  }else if(ed.n==='anexo'){
   k.piso(p,'#a3abae',()=>y+h);yield
   for(const e of lados(p)){
    if(e.largo<3)continue
    k.paño(e,0,e.largo,y+h-.7,.85,azul,'solid',.06)
    if(!k.n)continue
    vanos(k,e,y,{u0:.3,u1:e.largo-.3,paso:4.6,w:3.6,h:2.9,colores:[azul,azul,'#8d9193','#2b2a28']})
    k.piso(recta(e,e.largo/2,.8,e.largo,1.6),'#8b8f90',()=>y+3.6);k.piso(recta(e,e.largo/2,.8,e.largo,1.6),'#55585a',()=>y+3.5,'solid',true)
    const n=max(1,floor(e.largo/3.4));for(let i=0;i<n;i++)if(azar(i,e.a[0])<.75){const u=e.largo*(i+.5)/n;k.paño(e,u-.75,u+.75,y+4.5,1.15,vidrio,'glass',.05);k.paño(e,u-.03,u+.03,y+4.5,1.15,'#e2e2dc','solid',.06)}
    yield
   }
   yield* torre(k,y)
  }else k.piso(p,'#c7c8c3',()=>y+h)
 }
 if(aqui(centro(puentePq))){const p=horario(puentePq),y=base(k,p);k.prisma(p,y+4.3,2.6,azul,'#b6bcbd');k.piso(p,'#5c5f60',()=>y+4.28,'solid',true);yield}
}
// La «vela» de Paloquemao: cilindro blanco con el nombre en columna y llama metálica.
function* torre(k,y){
 const [x,z,r,H]=torrePq,N=k.n===2?20:k.n?12:7,P=(t,h,q=r)=>k.punto([x+q*cos(t),z+q*sin(t)],h)
 k.b.rod('solid','#e9e9e5',k.punto([x,z],y-1),k.punto([x,z],y+H),r,r,N)
 k.piso(horario(Array.from({length:N},(_,i)=>[x+r*cos(i*2*PI/N),z+r*sin(i*2*PI/N)])),'#d9dad6',()=>y+H);yield
 // Llama: perfil torcido de lámina calada.
 const Q=[[0,.5],[.45,.85],[.95,.8],[1.5,.45],[2,.2],[2.5,.03]],m=k.n===2?8:5
 for(let i=1;i<Q.length;i++)for(let j=0;j<m;j++){const g=(n,t)=>{const [h,w]=Q[n],o=.32*(h/2.5)**2;return k.punto([x+w*cos(t)+o,z+w*sin(t)],y+H+h)},a=j*2*PI/m,b=(j+1)*2*PI/m;k.b.face('solid',[g(i-1,b),g(i-1,a),g(i,a),g(i,b)],j%2?'#a8adae':'#c3c7c7')}
 yield
 if(!k.n)return
 // Columna de letras hacia la Avenida Ferrocarril; «DE» va en una sola línea.
 const t0=-.52,alto=.62
 const pon=(l,c,h,e)=>{for(const [j,q] of trazos(l,.26).entries()){const p=q.map(([a,b])=>[(c+a*e),h+b*e]);if(sentido(p)<0)p.reverse();k.b.face('solid',p.map(([u,v])=>P(t0-u/r,v,r+.03+j%3*.003)),'#26282a')}}
 let h=y+H-2.1
 for(const f of ['P','L','A','Z','A','DE','P','A','L','O','Q','U','E','M','A','O']){
  if(f==='DE'){pon('D',-.22,h,alto*.8);pon('E',.22,h,alto*.8)}else pon(f,0,h,alto)
  h-=alto+.1
 }
 yield
}
// ---------- Corabastos ----------
const tonos=[
 {base:'#d39a2b',puertas:['#c4642c','#c4642c','#b9502a','#74382b'],acero:'#ad4c2c',faja:'#8b8b82',techo:'#827d73'},
 {base:'#2f5a46',puertas:['#74382b','#37493f','#a34831','#2b2d2c'],acero:'#a9482c',faja:'#3d6a52',techo:'#7b766c'},
 {base:'#2f5a46',puertas:['#74382b','#37493f','#a34831','#2b2d2c'],acero:'#a9482c',faja:'#3d6a52',techo:'#cdc8b9'}
]
const tolete='#80503f',alero=7,cumbrera=8.7
// Bodega tipo, en ejes propios: costados con portones, alero de teja, celosía, mástiles y once lucernarios que cruzan la cubierta.
const bodega=(n,t)=>b=>{
 const {base,puertas:P,acero,faja,techo}=tonos[t],L=largoCo/2,W=anchoCo/2,N=11,m=largoCo/N
 for(const s of [1,-1]){
  const p=(u,y,o=0)=>[s*u,y,s*(W+o)],cara=(q,c)=>b.face('solid',q,c),paño=(u,v,y,h,c,o=0)=>cara([p(u,y,o),p(v,y,o),p(v,y+h,o),p(u,y+h,o)],c)
  paño(-L,L,-1.2,5.8,tolete);paño(-L,L,4.6,2.4,faja)
  // Cubierta del costado y alero de teja sobre el andén de cargue.
  cara([p(-L-.4,alero,.3),p(L+.4,alero,.3),p(L+.4,cumbrera,-W),p(-L-.4,cumbrera,-W)],techo)
  cara([p(-L,4.3,3.4),p(L,4.3,3.4),p(L,4.8),p(-L,4.8)],'#8c8880');if(!n)continue
  cara([p(-L,4.72),p(L,4.72),p(L,4.2,3.4),p(-L,4.2,3.4)],'#4b4843');paño(-L,L,4.14,.2,'#9a968c',3.41)
  paño(-L,L,0,1.25,base,.03)
  for(let i=0;i<N;i++){
   const u=-L+i*m,v=u+m
   for(let j=0;j<2;j++){
    const a=u+.75+j*3.75,c=P[floor(azar(i,j,s+t)*4)];if(azar(j,i,s)<.12)continue
    paño(a,a+3.1,0,3.5,c,.06)
    if(n===2){for(let h=1;h<5;h++)paño(a,a+3.1,h*.7,.04,'#4a2f27',.075);if(azar(i,j,9)<.35)paño(a-.1,a+3.2,3.55,.75,['#8f2f2c','#e0d9c6','#2d4f86','#c9982f'][floor(azar(j,i,4)*4)],.12)}
   }
   if(n===2){paño(u+.5,v-.5,5.05,1.5,'#6d7672',.03);for(let h=0;h<4;h++)paño(u+.5,v-.5,5.25+h*.34,.07,'#9aa09a',.05)}
   // Lucernario: cara inclinada de vidrio opaco, remate de lámina y cubierta que sube hasta la cumbrera.
   const A=p(u+.35,alero+.02),B=p(v-.35,alero+.02),C=p(v-.8,8.5,-1.1),D=p(u+1.8,8.5,-1.1),E=p(v-.8,9.5,-W),F=p(u+1.8,9.5,-W),G=p(u+.35,cumbrera,-W),H=p(v-.35,cumbrera,-W)
   cara([A,B,C,D],i%2?'#a4a79f':'#b0b2a9');cara([D,C,E,F],techo);cara([A,D,F,G],'#8e8f87');cara([C,B,H,E],'#77786f')
   if(n===2)b.rod('solid',acero,D,C,.09,.09,4)
  }
  for(let i=0;i<=N;i++){
   const u=max(-L+.15,min(L-.15,-L+i*m))
   if(n<2){paño(u-.12,u+.12,0,7.2,acero,.1);continue}
   // Mástil en celosía con el tornapunta que sostiene el alero.
   b.rod('solid',acero,p(u,0,.2),p(u,7.6,.2),.07,.07,4);b.rod('solid',acero,p(u,0,.75),p(u,4.4,1.5),.06,.06,4)
   for(let h=0;h<4;h++)b.rod('solid',acero,p(u,h*1.05,.2),p(u,h*1.05+.9,.8+h*.17),.035,.035,3)
   b.rod('solid',acero,p(u,7.6,.2),p(u,4.4,2.9),.045,.045,3)
  }
 }
}
function placa(k,e,u,y,num,alto,o=.1){
 const w=alto*2.1;k.paño(e,u-w/2,u+w/2,y,alto*1.5,'#c8622c','solid',o)
 letrero(k,e,u,y+alto*.25,alto,String(num).padStart(2,'0'),'#5f9a4c',o+.02,.2)
}
function* bodegaDe(k,[,x,z,num,t]){
 // Hastiales de tolete, que sí llevan textura, con su zócalo, portón y número.
 const q=horario(rect(x,z,giroCo,largoCo,anchoCo)),y=k.altura(x,z)+.18
 for(const e of lados(q)){
  if(e.largo>40)continue
  const L=e.largo,p=(u,h,o=0)=>k.punto(desde(e,u,o),y+h)
  k.paño(e,0,L,y-1.2,alero+1.2,'#9a5844',LAD);k.b.face(LAD,[p(L,alero),p(0,alero),p(L/2,cumbrera)],'#9a5844',[L*.5,0,0,0,L*.25,.85])
  if(!k.n)continue
  k.paño(e,0,L,y,1.25,tonos[t].base,'solid',.03)
  for(const [a,b] of [[0,L/2],[L/2,L]])k.rod(desde(e,a,.1),desde(e,b,.1),y+(a?cumbrera:alero),y+(a?alero:cumbrera),.16,'#7d7c76')
  k.paño(e,L*.5-2,L*.5+2,y,3.6,tonos[t].puertas[0],'solid',.06);k.paño(e,L*.5-2.3,L*.5+2.3,y+3.6,.7,['#2d4f86','#e0d9c6','#8f2f2c'][floor(azar(x,z,L)*3)],'solid',.1)
  if(num)placa(k,e,4,y+5,num,1.15)
  yield
 }
}
function* naveGrande(k,q,[,tipo,h,techo,zocalo,num]){
 const p=horario(q),y=base(k,p)
 for(const e of lados(p)){
  if(e.largo<.05)continue
  if(tipo==='parqueo'){
   k.paño(e,0,e.largo,y-1.2,h+1.2,'#33363a')
   for(let f=0;f<=4;f++)k.paño(e,0,e.largo,y+f*3-(f?0:1.2),f?1.15:2.1,'#aaa79d','cement',.12)
   if(k.n&&e.largo>4){const n=max(1,round(e.largo/7));for(let i=0;i<=n;i++){const u=min(e.largo-.3,max(.3,e.largo*i/n));k.paño(e,u-.28,u+.28,y,h,'#9c998f','cement',.2)}}
   yield;continue
  }
  k.paño(e,0,e.largo,y-1.2,h+1.2,tipo==='comidas'?'#d8cfb4':'#9a5844',tipo==='comidas'?'solid':LAD)
  if(!k.n||e.largo<4){yield;continue}
  k.paño(e,0,e.largo,y,tipo==='nave'?1.9:1.2,zocalo,'solid',.03)
  if(tipo==='nave'){
   k.paño(e,0,e.largo,y+5,.35,'#a7a398','cement',.1);k.paño(e,0,e.largo,y+h-.3,.5,'#8f8d86','solid',.14)
   const n=max(1,round(e.largo/(k.n===2?6:12)));for(let i=0;i<=n;i++){const u=min(e.largo-.25,max(.25,e.largo*i/n));k.paño(e,u-.2,u+.2,y,h,'#a7a398','cement',.12)}
   if(e.largo>60){const a=[desde(e,0),desde(e,e.largo),desde(e,e.largo,3.6),desde(e,0,3.6)],H=t=>y+(min(len(t,a[0]),len(t,a[1]))<.1?5.6:4.9);k.piso(a,'#8c8880',H);k.piso(a,'#4b4843',t=>H(t)-.12,'solid',true)}
   vanos(k,e,y,{paso:12,w:3.6,h:3.7,colores:['#b9502a','#a34831','#74382b']})
  }else vanos(k,e,y,{paso:tipo==='comidas'?7:6,w:3,h:2.9,colores:['#2b2a28','#b9502a','#74382b'],toldo:tipo==='comidas'?['#86ae55','#c4513c']:null})
  yield
 }
 k.piso(p,techo,()=>y+h);yield
 // Franjas de teja translúcida a lo ancho.
 if(k.n&&tipo==='nave'){const c=centro(p),M=marco(...c,giroCo);for(let u=-110;u<=110;u+=11){const a=M(u,-9),d=M(u+1.1,9);if(dentro(p,...a)&&dentro(p,...d))k.piso(horario([a,M(u+1.1,-9),d,M(u,9)]),'#a9aca2',()=>y+h+.05)}yield}
 if(k.n&&num){const e=cara(p,.92,-.39);placa(k,e,e.largo*.42,y+5.6,num,1.2,.2)}
}
// Puerta: columna de concreto, cubierta hexagonal inclinada y muro con el número.
function* puerta(k,[x,z,f,color,num,u]){
 const M=marco(x,z,f),y=k.altura(x,z)+.18,R=7,P=i=>M(R*cos(i*PI/3),R*sin(i*PI/3)),H=i=>y+7.3+.55*cos(i*PI/3+.6)
 k.prisma(horario(rect(x,z,f,1.6,1.1)),y-1,8,'#a9a69c','#a9a69c','cement');yield
 for(let i=0;i<6;i++){
  const a=P(i),b=P(i+1),o=[x,z]
  k.b.face('solid',[k.punto(b,H(i+1)),k.punto(a,H(i)),k.punto(o,y+7.1)],color);k.b.face('solid',[k.punto(a,H(i)-1),k.punto(b,H(i+1)-1),k.punto(o,y+6.3)],'#55595a')
  const g=[k.punto(b,H(i+1)-1),k.punto(a,H(i)-1),k.punto(a,H(i)+.15),k.punto(b,H(i+1)+.15)];k.b.face('solid',g,'#c5c8c7');k.b.face('solid',g.toReversed(),'#8f9392')
  if(k.n===2){k.rod(o,a,y+6.1,H(i)-1.05,.06,'#6b7071');k.rod(entre(o,a,.5),entre(o,b,.5),y+6.4,y+6.4,.05,'#6b7071')}
 }
 yield
 if(!k.n||!num)return
 // El número mira a la calle: en el canto de la cubierta y en el muro de concreto.
 const c=color==='#a3cc58'?'#8fc042':'#dba02c',e=borde(P(2),P(1)),d=borde(P(1),P(2)),afuera=[e,d].find(t=>{const n=desde(t,3,1);return len(n,[x,z])>R*.87})
 letrero(k,afuera,1.6,(H(1)+H(2))/2-.9,.85,String(num),c,.03,.22)
 if(u){
  const q=horario(rect(...M(u,0),f,4.6,.5));k.prisma(q,y-1,5.8,'#b3b0a7','#b3b0a7','cement')
  const s=marco(0,0,f)(0,1),t=cara(q,...s);letrero(k,t,t.largo/2,y+.8,3.2,String(num),c,.03,.15)
 }
 yield
}
function* corabastos(k,s,id,d){
 const [i,j]=id.split('_').map(Number),x0=i*256-128,z0=j*256-243
 if(i>-30||i<-34)return
 // Piso de concreto y asfalto, recortado a la celda; los prados quedan encima.
 let suelo=loteCo;for(const [f,g] of [[p=>p[0]-x0,1],[p=>p[0]-x0-256,-1],[p=>p[1]-z0,1],[p=>p[1]-z0-256,-1]])suelo=recorta(suelo,f,g)
 if(suelo.length>2)yield* explanada(pisoLejos(k,s),suelo.filter((p,n,l)=>len(p,l[(n+1)%l.length])>.05),.186,'#cfcfca','road')
 for(const [t,r] of d[2])if(t===1&&r.length>2&&dentro(loteCo,...centro(r))){s.ground(r,.225,0x99d49d,'grass',true);yield}
 // Doble línea amarilla en el eje y borde blanco de las vías internas.
 if(k.n)for(const l of d[0].internas??[]){
  for(let n=1;n<l.length;n++){
   const [a,b]=[l[n-1],l[n]],L=len(a,b);if(L<14||!dentro(loteCo,...entre(a,b,.5))||!dentro(loteCo,...a)||!dentro(loteCo,...b))continue
   const e=borde(a,b),c=ceil((L-8)/8)
   for(let q=0;q<c;q++)for(const [v,g,col] of k.n===2?[[-.12,.11,raya],[.12,.11,raya],[-4,.13,'#d9d7cf'],[4,.13,'#d9d7cf']]:[[0,.3,raya]])s.strip(desde(e,4+(L-8)*q/c,v),desde(e,4+(L-8)*(q+1)/c,v),g,.24,col,'solid',true)
   yield
  }
 }
 const mias=d[1].map(p=>deBodega.get(p[0])).filter(Boolean)
 for(let t=0;t<3;t++)yield* repetir(k,'bodega'+t,mias.filter(b=>b[4]===t).map(b=>[b[1],b[2],giroCo]),bodega(k.n,t))
 for(const b of mias)yield* bodegaDe(k,b)
 for(const p of d[1])if(deNave.has(p[0]))yield* naveGrande(k,p[3],deNave.get(p[0]))
 for(const p of puertas)if(celdaDe(p)===id)yield* puerta(k,p)
}
// ---------- Plazas de barrio: sobre la huella de su predio ----------
// Columnas de un pórtico a lo largo de un borde; cada vano lo resuelve «vano(u0,u1,i,n)».
function* portico(k,e,y,h,paso,w,c,sale,vano){
 const n=max(1,round(e.largo/paso)),m=e.largo/n
 for(let i=0;i<=n;i++){const u=min(e.largo-w/2,max(w/2,i*m));if(k.n)k.prisma(recta(e,u,sale/2,w,sale),y-1.2,h+1.2,c)}
 yield
 if(k.n)for(let i=0;i<n;i++){vano(i*m+w/2,(i+1)*m-w/2,i,n);if(i%3===2)yield}
 yield
}
const cortinas=['#8d9193','#2f518f','#a83c78','#3c4043','#8a2f2c','#5b6a3a','#c9b48a']
// Local de dos niveles: cortina, franja de aviso y vidriera alta. Sin rótulos: en las fotos no se leen todos.
function localDoble(k,e,y,a,b,i,marcoC){
 const z=azar(e.a[0],i,3),c=cortinas[floor(azar(i,e.a[1])*7)]
 k.paño(e,a,b,y,3,z<.4?'#26282a':c,'solid',.05)
 if(k.n===2&&z>=.4)for(let j=1;j<6;j++)k.paño(e,a,b,y+j*.5,.04,'#4a4c4d','solid',.065)
 k.paño(e,a,b,y+3.05,.95,['#e4e0d4','#26282a','#8a2f2c','#2f518f','#c9982f'][floor(azar(i,z,6)*5)],'solid',.12)
 k.paño(e,a,b,y+4.15,1.75,vidrio,k.n===2?'glass':'solid',.05)
 if(k.n===2){const n=max(2,round((b-a)/1.3));for(let j=0;j<=n;j++){const u=a+(b-a)*j/n;k.paño(e,max(a,u-.04),min(b,u+.04),y+4.15,1.75,marcoC,'solid',.08)}}
}
// Aviso del distrito en la entrada: franja azul y verde con hojas, sin letras porque no se leen.
function pendon(k,e,a,b,y,h){
 k.paño(e,a,b,y,h,'#2b7fae','solid',.16);k.paño(e,a,a+(b-a)*.45,y,h*.4,'#6fae45','solid',.17)
 if(k.n===2)for(let i=0;i<4;i++)disco(k,e,a+(b-a)*(.12+.1*i),y+h*(.55+.12*(i%2)),h*.17,['#d7433a','#e3b62c','#e07f2a','#8cc152'][i],.18)
}
function disco(k,e,u,y,r,c,o,n=12,m=1){
 const P=i=>{const t=i*2*PI/n;return k.punto(desde(e,u+r*cos(t),o),y+r*m*sin(t))}
 for(let i=1;i<n-1;i+=2){const q=[P(0),P(i),P(i+1),P(min(i+2,n-1))];k.b.face('solid',(i+2>n-1?q.slice(0,3):q).reverse(),c)}
}
// Restrepo: pórtico de concreto ocre con visera inclinada, esquinas rojas y locales de dos niveles hacia la Carrera 19.
function* restrepo(k,q,y){
 const p=horario(q),ocre='#c39536',H=6.5
 const fuera=ensancha(p,1.25)
 for(const [i,e] of lados(p).entries()){
  if(e.largo<.05)continue
  k.paño(e,0,e.largo,y-1.4,H+1.4,'#96543f',LAD)
  // Visera: cara inclinada hacia afuera y cielo raso.
  const a=desde(e,0),b=desde(e,e.largo),c=fuera[(i+1)%p.length],d=fuera[i]
  k.b.face('solid',[k.punto(c,y+H),k.punto(d,y+H),k.punto(a,y+H+1.25),k.punto(b,y+H+1.25)],ocre);if(k.n)k.b.face('solid',[k.punto(a,y+H-.35),k.punto(d,y+H),k.punto(c,y+H),k.punto(b,y+H-.35)],'#7d6126')
  yield
  if(e.largo<6.6)continue
  const este=e.uz>.8&&e.ux<0,norte=e.ux>.8
  yield* portico(k,e,y,H,este?6.2:5.4,.55,ocre,.45,(u,v,i,n)=>{
   if(este||norte&&i>n-3)return localDoble(k,e,y,u,v,i,'#d9d6cc')
   if(norte&&i===n-4){k.paño(e,u,v,y,3.5,'#2b2a28','solid',.05);k.paño(e,u,v,y+3.3,.5,'#2f7a4b','solid',.12);for(const w of [u+.15,v-.3])k.paño(e,w,w+.15,y,3.4,'#2f7a4b','solid',.12);pendon(k,e,u,v,y+4,1.7);return}
   if(norte&&i===n-3){k.paño(e,u,v,y,5.6,'#2a2c2f','solid',.05);return}
   k.paño(e,u,v,y+4.9,1,'#33363a','solid',.05);if(k.n===2){for(let j=1;j<4;j++)k.paño(e,u+(v-u)*j/4-.04,u+(v-u)*j/4+.04,y+4.9,1,'#8b8f90','solid',.07);if(i%4===2)k.paño(e,u+.6,v-.6,y,3.2,cortinas[i%7],'solid',.06)}
  })
 }
 k.piso(p,'#77766f',()=>y+H+.9);yield
 // Columnas rojas de esquina y lucernarios de vidrio de cubierta inclinada.
 if(k.n)for(const [x,z] of [[-220.6,11525.7],[-255.6,11627]]){k.prisma(horario(rect(x,z,-1.235,1.1,1.1)),y-1.2,H+1.1,'#94392f');yield}
 for(const [x,z] of [[-248,11538],[-262,11562],[-271,11590],[-250,11560],[-258,11610]]){
  const M=marco(x,z,-1.235)
  k.prisma(horario(rect(x,z,-1.235,9,8)),y+H+.8,.7,'#a7a398');yield* nave(k,M,9,8,y+H,{alero:1.5,cumbre:3.3,vuelo:.1,techo:'#a9b6ba',tapa:'#93a2a7',borde:'#d3d5d2'})
 }
 if(k.n===2)for(let i=0;i<26;i++){const u=-46+(i%13)*7.6,v=i<13?-20:14,a=marco(-264.6,11567.4,-1.235-PI)(u,v);if(dentro(p,...a)&&dentro(p,a[0]+2,a[1]+2)){k.piso(horario(rect(...a,-1.235,1,2.2)),'#b9b8ae',()=>y+H+.94);if(i%6===5)yield}}
}
// Kennedy: locales de dos niveles con marcos naranja y cornisa crema sobre la Calle 42 Sur; entrada verde por el costado oriental.
function* kennedy(k,q,y){
 const p=horario(q),H=6.2,naranja='#bf5f30',crema='#d3ae68'
 for(const e of lados(p)){
  if(e.largo<.05)continue
  k.paño(e,0,e.largo,y-2.4,H+2.4,'#98503b',LAD)
  k.paño(e,0,e.largo,y+H,1,crema,'solid',.35)
  if(k.n){k.piso(horario([desde(e,0),desde(e,e.largo),desde(e,e.largo,.35),desde(e,0,.35)]),'#a8894f',()=>y+H,'solid',true);k.piso(horario([desde(e,0),desde(e,e.largo),desde(e,e.largo,.35),desde(e,0,.35)]),crema,()=>y+H+1)}
  yield
  if(e.largo<10)continue
  const calle=e.ux<-.7&&e.uz<0,entrada=e.ux<0&&e.uz>.7
  yield* portico(k,e,y,H,5.6,.4,calle||entrada?crema:'#a9825a',.3,(u,v,i,n)=>{
   if(calle||entrada&&i>n-4)return localDoble(k,e,y,u,v,i,naranja)
   if(entrada&&(i===n-4||i===n-5)){k.paño(e,u-.2,v+.2,y,4,'#26282a','solid',.05);k.paño(e,u,v,y+3.4,.45,'#2f7a4b','solid',.14);for(let j=0;j<(k.n===2?7:2);j++)k.paño(e,u+(v-u)*j/7,u+(v-u)*j/7+.08,y,3.4,'#2f7a4b','solid',.12);pendon(k,e,u,v,y+4.4,1.6);return}
   k.paño(e,u,v,y,1.1,crema,'solid',.04);k.paño(e,u+.5,v-.5,y+4.4,1,'#33363a','solid',.05)
   if(k.n===2)for(let j=1;j<5;j++)k.paño(e,u+.5+(v-u-1)*j/5-.03,u+.5+(v-u-1)*j/5+.03,y+4.4,1,crema,'solid',.07)
  })
 }
 k.piso(p,'#b7b4aa',()=>y+H+.75);yield
 // Naves bajas de teja oscura con claraboyas, y los dientes rojos del fondo.
 const f=.563,M=marco(-7702.5,11142.5,f)
 for(let i=0;i<5;i++){const v=-22+i*8.6;yield* nave(k,(a,b)=>M(a,v+b),54,8.6,y+H,{alero:.8,cumbre:2.1,vuelo:.2,techo:i%2?'#66665f':'#5f5f59',tapa:'#8c4334',claros:5.5})}
}
// Las Ferias: fachada baja de ladrillo pintado hacia la Carrera 69Q, nave blanca, y muro ocre con frutas hacia la Avenida Carrera 70.
function* ferias(k,q,y){
 const p=horario(q),H=4.4,ocre='#bd9350'
 for(const e of lados(p)){
  if(e.largo<.05)continue
  const oriente=e.ux<0&&e.uz>.8&&e.largo>60,av=e.uz<-.9&&e.largo>60
  k.paño(e,0,e.largo,y-1.8,H+1.8,oriente?'#94443a':ocre,oriente?LAD:'solid');yield
  if(!k.n)continue
  if(oriente){
   k.paño(e,0,e.largo,y+H-.35,.4,'#8a3c33','solid',.14);k.paño(e,0,e.largo,y+2.85,.1,'#7c362e','solid',.045)
   const n=round(e.largo/4.6),m=e.largo/n,G=round(n*.52)
   for(let i=0;i<n;i++){
    const u=i*m+.7,v=(i+1)*m-.7
    if(i===G){k.paño(e,u-.6,v+.6,y,3.4,'#3565a5','solid',.08);if(k.n===2)for(let j=1;j<9;j++)k.paño(e,u-.6+(v-u+1.2)*j/9,u-.55+(v-u+1.2)*j/9,y,3.4,'#2a4f86','solid',.095);continue}
    if(i===G+1){k.paño(e,u,v,y,3.2,'#2b5a40','solid',.08);if(k.n===2)for(let j=1;j<7;j++)k.paño(e,u,v,y+j*.46,.04,'#1f4230','solid',.095);continue}
    k.paño(e,u,v,y+3,.75,'#c08f35','solid',.06);k.paño(e,u+.12,v-.12,y+3.1,.55,'#33363a','solid',.08)
    if(k.n===2)for(let j=1;j<3;j++)k.paño(e,u+(v-u)*j/3-.05,u+(v-u)*j/3+.05,y+3.1,.55,'#c08f35','solid',.1)
    if(i%7===6)yield
   }
   yield
  }else{
   k.paño(e,0,e.largo,y+H-.15,.2,'#6e6a62','solid',.12)
   if(av){
    // Mural de frutas del extremo sur: uvas, mora, hojas y tomate.
    for(const [u,h,r,c,m] of [[9,2.4,1.55,'#b8382c',.85],[9.5,2.75,.45,'#d9695a',.6],[23,2.5,.9,'#8e2f45',.7],[24.3,2.7,.8,'#a13c52',.7],[21.8,2.8,.7,'#a13c52',.7]])disco(k,e,u,y+h,r,c,.05+(r<.5?.01:0),12,m)
    if(k.n===2)for(let i=0;i<14;i++)disco(k,e,18.6+(i%5)*.62+(i>4?.3:0),y+2.2+floor(i/5)*.55,.36,i%2?'#26222c':'#3a3344',.06+i%3*.004,8)
    for(const [u,h,t] of [[14,3,0],[15.2,2.6,.5],[12.6,2.5,-.5],[16.4,3.1,.25]]){const P=(a,b)=>k.punto(desde(e,u+a*cos(t)-b*sin(t),.055),y+h+a*sin(t)+b*cos(t)),g=[P(-1.4,0),P(0,-.55),P(1.4,0),P(0,.55)];k.b.face('solid',g.reverse(),t>0?'#3f8a3c':'#2f7034')}
    yield
   }
  }
 }
 k.piso(p,'#75746c',()=>y+H);yield
 if(k.n===2){let c=0;for(let i=0;i<9;i++)for(let j=0;j<26;j++){const a=[-4119+i*5.4+azar(i,j)*2,912+j*4.4];if(azar(j,i)<.5&&dentro(p,...a)&&dentro(p,a[0]+2.6,a[1]+2.6)&&dentro(p,a[0]-2,a[1]+2)){k.piso(horario(rect(...a,1.98,2.3,.9)),'#aeada2',()=>y+H+.04);if(++c%14===0)yield}}}
 const f=1.979
 for(const [x,z,L,W,a,c,t,tapa] of [[-4083.3,952.7,66,22,6.4,8.7,'#e3e4e1','#8f4a39'],[-4096.5,1003.6,25,16,5.2,6.6,'#9c463a',ocre]]){
  const r=horario(rect(x,z,f,L,W));for(const e of lados(r))k.paño(e,0,e.largo,y+H-.1,a-H+.1,tapa,LAD)
  yield* nave(k,marco(x,z,f),L,W,y,{alero:a,cumbre:c,techo:t,tapa,borde:'#3f5a48'})
 }
}
// Las Cruces: planta en H de extremos ochavados, zócalo de tolete, pañete crema con fajas de tolete, portales de arco y cubierta de lámina.
const cremaCr='#d2c9b3',toleteCr='#a05a43'
export const plazoletaCr=[[2012,10083.5],[2058,10061],[2061.5,10064],[2074.5,10123.5],[2070,10127.3],[2054.5,10130],[2053.7,10125.6],[2045.7,10083.9],[2041.2,10081],[2032.9,10082.5],[2029.9,10087],[2020.7,10088.7],[2016.2,10089.4]]
export const muralCr=[1992.6,10112,7]
function portal(k,e,u,y,baja){
 const at=(v,o)=>desde(e,u+v,o),P=(v,h,o)=>k.punto(at(v,o),y+h),O=.75,C=4.1
 k.prisma(recta(e,u,O/2,6.6,O),y-3,9.4,cremaCr)
 if(!k.n)return
 for(let i=0;i<6;i++)for(const s of [-1,1])k.paño(e,u+s*2.85-.42,u+s*2.85+.42,y+.4+i*.95,.45,toleteCr,LAD,O+.03)
 // Vano con medio punto y reja.
 k.paño(e,u-1.35,u+1.35,y,C,'#2b2826','solid',O+.02)
 const N=k.n===2?10:6
 for(let i=0;i<N;i++){
  const a=PI*i/N,b=PI*(i+1)/N,F=(t,r,o)=>P(r*cos(t),C+r*sin(t),o)
  k.b.face('solid',[F(b,1.35,O+.02),F(a,1.35,O+.02),P(0,C,O+.02)].reverse(),'#2b2826')
  k.b.face(i%2?'solid':LAD,[F(a,1.35,O+.05),F(a,2.35,O+.05),F(b,2.35,O+.05),F(b,1.35,O+.05)].reverse(),i%2?'#ded6c2':toleteCr)
  // Arquivolta que rompe la cornisa.
  k.b.face('solid',[F(a,2.35,O+.16),F(a,3.05,O+.16),F(b,3.05,O+.16),F(b,2.35,O+.16)].reverse(),'#ded6c2');k.b.face('solid',[F(a,3.05,O+.16),F(a,3.05,-.1),F(b,3.05,-.1),F(b,3.05,O+.16)].reverse(),cremaCr)
 }
 if(k.n===2)for(let i=0;i<9;i++)k.paño(e,u-1.28+i*.31,u-1.24+i*.31,y,C+(i>1&&i<7?.9:.3),'#74402f','solid',O+.06)
 k.paño(e,u-1.35,u+1.35,y+3.1,.8,'#d8b23c','solid',O+.09)
 // Medallón del remate.
 k.prisma(recta(e,u,.35,1.5,.6),y+6.9,.75,cremaCr);for(const o of [.66,.04])if(o>.5){disco(k,e,u,y+8.3,.95,'#ded6c2',o);disco(k,e,u,y+8.3,.72,toleteCr,o+.03)}
 const r=.95,n=12;for(let i=0;i<n;i++){const F=(t,o)=>P(r*cos(t),8.3+r*sin(t),o),a=i*2*PI/n,b=(i+1)*2*PI/n;k.b.face('solid',[F(a,.66),F(a,.1),F(b,.1),F(b,.66)].reverse(),toleteCr)}
 if(baja)for(let i=0;i<8;i++)k.prisma(recta(e,u,O+(8-i)*.15,5.4,(8-i)*.3),y-2.2,.6+(i+1)*.2,i%2?'#b3a798':'#a89c8d')
}
function* cruces(k,q,y,s){
 const p=horario(q),H=6.7
 for(const e of lados(p)){
  if(e.largo<.05)continue
  const L=e.largo,frente=L>40
  k.paño(e,0,L,y-3.6,5.5,toleteCr,LAD);k.paño(e,0,L,y+1.9,H-1.9,cremaCr)
  k.paño(e,-.1,L+.1,y+H-.75,.4,'#ded6c2','solid',.24);k.paño(e,0,L,y+H,.32,cremaCr,'solid',.1)
  if(k.n)k.piso([desde(e,-.1),desde(e,L+.1),desde(e,L+.1,.24),desde(e,-.1,.24)],'#ded6c2',()=>y+H-.35)
  yield
  if(!k.n||L<2.6)continue
  k.paño(e,0,L,y+1.8,.16,'#ded6c2','solid',.09)
  const tramos=frente?[[0,L/2-3.3,4],[L/2+3.3,L,4]]:[[0,L,max(1,round(L/4.6))]]
  for(const [a,b,n] of tramos){
   const m=(b-a)/n
   for(let i=0;i<=n;i++){
    const u=min(b-.32,max(a+.32,a+i*m));k.paño(e,u-.32,u+.32,y+1.9,H-2.65,'#d8cfba','solid',.16)
    if(k.n===2)for(let j=0;j<4;j++)k.paño(e,u-.32,u+.32,y+2.15+j*.95,.42,toleteCr,LAD,.18)
   }
   for(let i=0;i<n;i++){
    const u=a+i*m+.62,v=a+(i+1)*m-.62;if(v-u<.6)continue
    k.paño(e,u,v,y+3.3,1.55,'#2e2b2a','solid',.05);k.paño(e,u,v,y+5.05,.7,toleteCr,LAD,.04);k.paño(e,u,v,y+2.35,.6,toleteCr,LAD,.04);k.paño(e,u-.1,v+.1,y+3.14,.16,'#ded6c2','solid',.13)
    if(k.n===2){const g=round((v-u)/.32);for(let j=1;j<g;j++)k.paño(e,u+(v-u)*j/g-.018,u+(v-u)*j/g+.018,y+3.3,1.55,'#74402f','solid',.08);k.paño(e,u,v,y+4.45,.05,'#74402f','solid',.09)}
    yield
   }
  }
  if(frente){portal(k,e,L/2,y,e.uz<0);yield}
 }
 // Cubiertas de lámina clara con paños rojos: dos crujías ochavadas, el cuerpo que las une y sus linternas.
 k.piso(p,'#9d968a',()=>y+H-.5);yield
 const f=1.378
 for(const [x,z,g,L,W] of [[2012.3,10112.1,f,36,15.4],[2041.8,10105.8,f,36,15.4],[2027,10109,f+PI/2,16,13.6]]){
  const M=marco(x,z,g),A=H-.35,T=9;yield* nave(k,M,L,W,y,{alero:A,cumbre:T,vuelo:0,techo:'#d7d8d5',tapa:cremaCr})
  const h=t=>{const c=M(0,0),o=M(0,1);return y+T-abs((t[0]-c[0])*(o[0]-c[0])+(t[1]-c[1])*(o[1]-c[1]))*(T-A)/(W/2)}
  if(W>14)for(const s of [-1,1]){const r=M(s*L/2,0),v=[[0,-1],[5.6,-.5],[5.6,.5],[0,1]].map(([a,b])=>M(s*(L/2+a),b*W/2));for(let i=0;i<3;i++)k.piso(horario([v[i],v[i+1],r]),i%2?'#d7d8d5':'#c9cac6',t=>len(t,r)<.01?y+T:y+A)}
  if(k.n){for(let u=-L/2+2;u<L/2-2;u+=6)for(const s of [-1,1])if(azar(u,x,s)<.45)k.piso(horario([M(u,s*W*.08),M(u+1.6,s*W*.08),M(u+1.6,s*W*.46),M(u,s*W*.46)]),'#a8443c',t=>h(t)+.03);yield}
  if(W>14){const l=horario(rect(x,z,g,L-3,4.6));for(const e of lados(l))k.paño(e,0,e.largo,y+8.2,1.5,'#6b3a33');yield* nave(k,M,L-3,4.6,y,{alero:9.7,cumbre:10.4,vuelo:.4,techo:'#c7c8c4',tapa:'#6b3a33'})}
 }
 // Plazoleta de adoquín y mural de flor de la Carrera 5.
 yield* explanada(pisoLejos(k,s),plazoletaCr,.19,'#b9897a','pavers')
 const [x,z,R]=muralCr,D=(r,h,c,n=20)=>s.ground(Array.from({length:n},(_,i)=>[x+r*cos(i*2*PI/n),z+r*sin(i*2*PI/n)]),h,c,'solid',true)
 D(R,.2,'#5f8f86');yield
 if(!k.n)return
 D(R*.42,.225,'#a8584a',14);yield
 for(let i=0;i<8;i++){
  const t=i*PI/4,P=(r,a)=>[x+r*cos(t+a),z+r*sin(t+a)]
  for(const [j,[c,g]] of [['#e2ddcf',1],['#c9983c',.84],['#3f6fa5',.64],['#4f8a5a',.42]].entries())if(j<2||k.n===2){const m=R*.68;s.ground([P(m-R*.27*g,0),P(m,-.36*g),P(m+R*.27*g,0),P(m,.36*g)],.25+j*.025,c,'solid',true)}
  yield
 }
}
const formasCh={restrepo,kennedy,ferias,cruces}
function* comunes(k,s,id){
 const aqui=p=>celdaDe(p)===id
 if(k.n)for(const [i,c] of cajones.entries()){if(k.n===2&&aqui([c.x,c.z]))s.strip(...c.raya,.1,.222,raya,'solid',true);if(i%10===9)yield}
 const mios=(l,de=()=>true)=>l.filter((p,i)=>aqui(p)&&de(p,i)).map(p=>[p[0],p[1],p[2]])
 for(let i=0;i<3;i++){yield* repetir(k,'huacales'+i,mios(arrumes,(_,j)=>j%3===i),huacales(k.n,i));yield* repetir(k,'bultos'+i,mios(bultos,(_,j)=>j%3===i),bulto(k.n,i));yield* repetir(k,'flores'+i,mios(floristerias,(_,j)=>j%3===i),puesto(k.n,i));yield}
 for(let c=0;c<4;c++)yield* repetir(k,'carpa'+c,mios(carpas,p=>p[4]===c),carpa(k.n,c));yield
 for(const [x,z,f,l,w] of kioscos)if(aqui([x,z])){
  const p=horario(rect(x,z,f,l,w)),y=base(k,p);k.prisma(p,y-.5,3.1,rojo,teja,LAD)
  if(k.n)for(const e of lados(p))k.paño(e,.6,e.largo-.6,y+1,1.3,'#2b2a28','solid',.04)
  k.piso(ensancha(p,.6),'#b8564a',()=>y+2.75);k.piso(ensancha(p,.6),'#6d5638',()=>y+2.65,'solid',true);yield
 }
 for(const [x,z,h] of luces)if(aqui([x,z])){
  const y=k.altura(x,z);k.rod([x,z],[x,z],y-.2,y+h,.08,'#c9a92f')
  if(k.n)for(const v of [-1,1]){k.rod([x,z],[x+v*1.3,z],y+h-.2,y+h+.25,.04,'#5d6466');k.b.box('solid','#d9dcdb',x+v*1.5,h+.27,z,.6,.1,.26,0)}
  yield
 }
 // De media distancia basta la mitad.
 // Camiones y furgones: malla lejana del tráfico; de cerca los releva uno de verdad (parqueados.js).
 if(k.n){const l=cuposCamion.filter((q,i)=>(k.n===2||i%2)&&aqui([q.x,q.z])&&autoReal(q.modelo,false)).map(q=>[q.x,q.z,q.a,.2,q.modelo,q.color,0,q]);if(l.length)yield* instanciarAutos(k.b,k.T,k.mats,k.altura,l,k.n,null,'Plazas')}
}

export function* dibujar(b,t,n,d,altura,T,mats){
 if(!celdasPlazas.includes(t.id))return
 const k={...herramientas(b,altura,T),T,n,mats},s=tools(b,altura,T,n)
 yield* paloquemao(k,s,t.id)
 yield* corabastos(k,s,t.id,d)
 for(const p of d[1])if(deBarrio.has(p[0]))yield* formasCh[deBarrio.get(p[0])](k,p[3],base(k,p[3]),s)
 yield* comunes(k,s,t.id)
}
