// Avenida Calle 80, de Héroes al río Bogotá.
import {tools} from './parquesSalitre.js'
import {altura as relieve,cargarPagina} from './relieve.js'
import {cupo} from './cupos.js'
import {andenes80,cupos80,ejeGemelo,ejeGuadua,enlace,rampaNorte,rampaSur,prados80,sobraSendero,suelos80,tapias} from './calle80Datos.js'
import {alEje,columnasEstacion,dibujarFrentes,frentes,sustituye} from './calle80Frentes.js'
import {franjas80} from './calle80Franjas.js'
import {bandas,contornos,copas,eje,pasto,sueltos} from './calle80Separador.js'
import {celdaGemelo,celdaGuadua,dibujarPuentes,obstaculos} from './puenteGuadua.js'
const {atan2,ceil,floor,hypot,max,min}=Math
export {sustituye}
const obra=[celdaGuadua,celdaGemelo,'-38_-6','-37_-5','-37_-6']
export const celdas80=[...obra,...'-1_6 -2_6 -3_5 -4_5 -9_4 -10_3 -10_4 -11_3 -13_2 -13_3 -14_2 -19_1 -20_1 -21_0 -22_0 -25_0 -26_1 -29_0 -30_0 -34_-2 -35_-3 -36_-3 -36_-4 -37_-3 -37_-4 -34_-3 -33_-2 -32_-2 -32_-1 -31_-1 -30_-1 -21_1 -20_0 -3_6 -5_5 -6_5 -8_4 -7_4 -6_4 -12_3 -16_1 -15_1 -15_2 -17_1 -18_1 -22_1 -24_0 -23_0 -27_0 -26_0 -28_0 -11_4 -5_4 -7_5 -12_2 -29_-1'.split(' ')]
// La marquesina de la estación de servicio se choca en sus columnas; su huella se guarda al abrir la cuadra.
const ESTACION=+Object.keys(frentes).find(k=>frentes[k][0]==='estacion'),columnas=new Map()
const enCelda=(x,z)=>floor((x+128)/256)+'_'+floor((z+243)/256)
// Recorte de un polígono convexo o suave contra el cuadro de la celda: cada cuadra pinta sólo su parte del lote.
function recortar(p,id){const [i,j]=id.split('_').map(Number);return encuadrar(p,i*256-128,j*256-243,256)}
function encuadrar(p,x0,z0,lado){
 for(const [k,s,l] of [[0,1,x0],[0,-1,x0+lado],[1,1,z0],[1,-1,z0+lado]]){
  const q=[];p.forEach((a,n)=>{const b=p[(n+1)%p.length],A=(a[k]-l)*s,B=(b[k]-l)*s;if(A>=0)q.push(a);if(A>=0!==B>=0){const t=A/(A-B);q.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t])}})
  p=q
 }
 return p.length>2?p:null
}
// Las plazoletas van en cuadros de 6 m: una sola cara larga no sigue el terreno y la losa de base asomaba por encima.
function* cuadros(p){const X=p.map(q=>q[0]),Z=p.map(q=>q[1]);for(let x=floor(min(...X)/6)*6;x<max(...X);x+=6)for(let z=floor(min(...Z)/6)*6;z<max(...Z);z+=6){const q=encuadrar(p,x,z,6);if(q)yield q}}
const dentro=(r,x,z)=>{let s=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[c,d]=r[j];if(b>z!==d>z&&x<(c-a)*(z-b)/(d-b)+a)s=!s}return s}
export const parqueaderos=cupos80.map(([id,l])=>({id:'calle80.'+id,suelo:.17,cupos:l.map(([x,z,a],i)=>cupo(x,z,a,{ocupado:(i*7+3)%11<8}))}))
// Tramos de tapia de hasta 4 m: [a, b, alto, color].
const paños=tapias.flatMap(([l,h,c])=>l.slice(1).flatMap((b,i)=>{const a=l[i],n=ceil(hypot(b[0]-a[0],b[1]-a[1])/4),p=t=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];return Array.from({length:n},(_,k)=>[p(k/n),p((k+1)/n),h,c[k%c.length]])}))
// --- Separadores (source/calle80/separador.py), con el mismo trato de ciudad.js que la Calle 63 ---
const islas=[...contornos,...bandas],cajas=islas.map(r=>{let a=1e9,b=-1e9,c=1e9,d=-1e9;for(let i=0;i<r.length;i+=2){a=min(a,r[i]);b=max(b,r[i]);c=min(c,r[i+1]);d=max(d,r[i+1])}return [a,b,c,d]})
const enIsla=(r,x,z)=>{let s=false;for(let i=0,j=r.length-2;i<r.length;j=i,i+=2){const a=r[i],c=r[i+1],e=r[j],g=r[j+1];if((c>z)!==(g>z)&&x<(e-a)*(z-c)/(g-c)+a)s=!s}return s}
// Lo pregunta ciudad.js por cada losa del borde: cuánto entra el pasto desde el sardinel. Entre dos calzadas es medio
// separador; en una banda junto a TransMilenio, todo su ancho. El contorno viene crecido 0,5 m a cada lado.
export function separadorVerde(x,z){
 for(let n=0;n<islas.length;n++){
  const [a,b,c,d]=cajas[n],r=islas[n];if(x<a||x>b||z<c||z>d||!enIsla(r,x,z))continue
  let lo=-1e9,hi=1e9,k=0;for(let i=0,j=r.length-2;i<r.length;j=i,i+=2)if((r[i]>x)!==(r[j]>x)){const t=(x-r[i])/(r[j]-r[i]),q=r[i+1]+(r[j+1]-r[i+1])*t;if(q<=z&&q>lo){lo=q;k=(r[j+1]-r[i+1])/(r[j]-r[i])}if(q>z)hi=min(hi,q)}
  const ancho=(hi-lo)/hypot(1,k)-1;return min(2.57,max(.36,n<contornos.length?ancho/2+.06:ancho))
 }
 return 0
}
// El andén de afuera es de ladrillo en toda la avenida, sin sardineles de colores. Entre las calzadas queda la losa común.
// Distancia al centro de la avenida y su medio ancho, medidos sobre la vertical.
const enAvenida=(x,z)=>{const i=floor((-240-x)/40),a=eje[i],b=eje[i+1];if(!a||!b)return [1e9,0];const t=(a[0]-x)/40;return [Math.abs(z-a[1]-(b[1]-a[1])*t),max(a[2],b[2])]}
separadorVerde.sinPintar=(x,z)=>{const [d,m]=enAvenida(x,z);return d<m-9.5?2:d<m?3:0}
function* separadores(b,id,n,T){
 const color=c=>new T.Color(c),cara=(m,r,y,c,rep)=>{const p=[];for(let i=0;i<r.length;i+=2)p.push([r[i],y,r[i+1]]);for(let k=2;k<p.length;k++){const q=[p[0],p[k-1],p[k]];if((q[1][0]-q[0][0])*(q[2][2]-q[0][2])-(q[1][2]-q[0][2])*(q[2][0]-q[0][0])>0)q.reverse();b.face(m,q,c,q.flatMap(([x,,z])=>[x/rep,z/rep]))}}
 for(const [,,r] of sueltos[id]??[])cara('road',r,.181,color(0xbcbcbf),6.3)
 if(n){const verde=color(0x99c67c);for(const r of pasto[id]??[])cara('grass',r,.262,verde,5.8);yield}
}
// Base en pasto de las zonas verdes que bordean la avenida (la consulta ciudad.js). Entre sus calzadas no entra: ahí va la troncal.
export function pradoBase(id){
 const [i,j]=id.split('_').map(Number),x0=i*256-128,z0=j*256-243,mios=prados80.filter(([a,b])=>a<x0+256&&b>x0)
 if(!mios.length||alEje(x0+128,z0+128)[0]>255)return null
 return (x,z)=>{const [d,q]=alEje(x,z);if(!mios.some(([a,b,lado,m])=>x>a&&x<b&&d<m&&(z-q[1])*lado>0))return false;const [e,m]=enAvenida(x,z);return e>m-9.5}
}
export async function prepararCelda(id){
 const [i,j]=id.split('_').map(Number)
 await Promise.all([-1,0,1].flatMap(a=>[-1,0,1].map(b=>cargarPagina(i*256+a*180,j*256-115+b*180))))
}
const aLinea=(p,l)=>{let m=1e9;for(let i=1;i<l.length;i++){const a=l[i-1],b=l[i],u=b[0]-a[0],v=b[1]-a[1],t=max(0,min(1,((p[0]-a[0])*u+(p[1]-a[1])*v)/(u*u+v*v||1)));m=min(m,hypot(p[0]-a[0]-u*t,p[1]-a[1]-v*t))}return m}
const vanos=[ejeGuadua,ejeGemelo].map(e=>[e.en(-e.l/2),e.en(e.l/2)]),rampas=[rampaSur,rampaNorte,enlace]
export function arboladoOnce(id,d){
 if(!celdas80.includes(id)||d[2].some(z=>z[3]==='calle80'))return
 const e=d[1].find(p=>p[0]===ESTACION);if(e)columnas.set(id,columnasEstacion(e[3]))
 // Corre antes de pasar los bordes a metros: por eso los retazos se buscan en decímetros.
 if(sueltos[id])d[4]=d[4].filter(b=>!(b.length<12&&sueltos[id].some(([x,z])=>b[0][0]===x&&b[0][1]===z)))
 for(const q of copas[id]??[])if(!d[3].some(([x,z])=>(x-q[0])**2+(z-q[1])**2<9))d[3].push([...q])
 for(const [piso,p] of suelos80){
  // En los lotes no hay árboles; en las plazoletas se quedan los que hay.
  if(piso==='recebo')d[3]=d[3].filter(([x,z])=>!dentro(p,x,z))
  const q=recortar(p,id);if(!q)continue
  if(piso==='ladrillo')for(const c of cuadros(q))d[2].push([5,c]);else d[2].push([5,q,piso])
 }
 for(const [piso,p] of franjas80){const q=recortar(p,id);if(q)d[2].push(piso==='ladrillo'?[5,q]:[5,q,piso])}
 if(!obra.includes(id)){d[2].push([5,[],'mapa','calle80']);return}
 // La traza del puente venía también como sendero a ras; árboles fuera del vano y de las rampas.
 d[2]=d[2].filter(z=>!(z[0]===6&&sobraSendero.some(p=>aLinea(p,z[1])<1.5)))
 d[3]=d[3].filter(([x,z])=>!vanos.some(l=>aLinea([x,z],l)<7)&&!rampas.some(l=>aLinea([x,z],l)<4))
 d[2].push([5,[],'mapa','calle80'])
}
export function obstaculosTerrazas(id,rect){
 obstaculos(id,rect,relieve)
 for(const [x,z] of columnas.get(id)??[])rect(x,z,.8,1.5)
 for(const [a,b] of paños)if(enCelda((a[0]+b[0])/2,(a[1]+b[1])/2)===id)rect((a[0]+b[0])/2,(a[1]+b[1])/2,hypot(b[0]-a[0],b[1]-a[1]),.25,atan2(b[1]-a[1],b[0]-a[0]))
}
export function* dibujar(b,t,n,d,altura,T){
 if(!celdas80.includes(t.id))return
 yield* separadores(b,t.id,n,T)
 yield* dibujarFrentes(b,n,d,altura,T)
 yield* dibujarPuentes(b,t.id,n,altura)
 if(t.id===celdaGemelo&&n){const s=tools(b,altura,T,n);for(const [a,e,w] of andenes80)s.strip(a,e,w,.19,'#b7ab9d','paving',true)}
 if(n<2)return
 for(const [a,e,h,c] of paños){
  if(enCelda((a[0]+e[0])/2,(a[1]+e[1])/2)!==t.id)continue
  const y=min(altura(...a),altura(...e))-.3,P=([x,z],g,o)=>{const l=hypot(e[0]-a[0],e[1]-a[1]);return [x-(e[1]-a[1])/l*o,g-altura(x,z),z+(e[0]-a[0])/l*o]},A=altura(...a)+h,E=altura(...e)+h
  b.face('solid',[P(a,y,.09),P(e,y,.09),P(e,E,.09),P(a,A,.09)],c);b.face('solid',[P(e,y,-.09),P(a,y,-.09),P(a,A,-.09),P(e,E,-.09)],c)
  b.face('solid',[P(a,A,.09),P(e,E,.09),P(e,E,-.09),P(a,A,-.09)],'#8f8b81')
 }
}
