// Cerramientos de la zona C de Salitre: un JSON por conjunto en source/predios/cerramientos/, a partir del lindero de
// OpenStreetMap (source/salitre/lotes_c.json), el estilo de reja de dist/salitreCDatos.js y los accesos de
// dist/salitreCPorterias.js. Idempotente. Después hay que correr source/predios/cerramientos.mjs.
import {readFileSync,writeFileSync} from 'node:fs'
import {conjuntos} from '../../dist/salitreCDatos.js'
import {puertas} from '../../dist/salitreCPorterias.js'
import {validar} from '../predios/cerramientos.mjs'
const lotes=JSON.parse(readFileSync(new URL('./lotes_c.json',import.meta.url))),DIR=new URL('../predios/cerramientos/',import.meta.url)
const r2=v=>Math.round(v*100)/100,hyp=Math.hypot
const clave=n=>'salitre-'+n.normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/-$/,'')
const centro=p=>[0,1].map(k=>p.reduce((s,q)=>s+q[k],0)/p.length)
// Mete cada lado del lindero su propia distancia (d es un número o una lista) y corta los lados vecinos.
export function meter(p,d){
 const n=p.length,D=i=>Array.isArray(d)?d[i]:d
 const lado=p.map((a,i)=>{const b=p[(i+1)%n],l=hyp(b[0]-a[0],b[1]-a[1])||1,u=[(b[0]-a[0])/l,(b[1]-a[1])/l];return {u,q:[a[0]+u[1]*D(i),a[1]-u[0]*D(i)]}})
 return p.map((_,i)=>{
  const A=lado[(i+n-1)%n],B=lado[i],x=A.u[0]*B.u[1]-A.u[1]*B.u[0]
  if(Math.abs(x)<.12)return B.q
  const t=((B.q[0]-A.q[0])*B.u[1]-(B.q[1]-A.q[1])*B.u[0])/x
  return [A.q[0]+A.u[0]*t,A.q[1]+A.u[1]*t]
 })
}
// Qué pisa cada metro de una línea: devuelve por metro '', 'suelo' (calzada, andén, senda) o 'edificio'.
function revisar(lineas){
 const piezas=lineas.flatMap(([a,b],l)=>{const L=hyp(b[0]-a[0],b[1]-a[1]),N=Math.max(1,Math.round(L));return Array.from({length:N},(_,i)=>({l,i,N,p:[0,1].map(k=>[a[0]+(b[0]-a[0])*(i+k)/N,a[1]+(b[1]-a[1])*(i+k)/N])}))})
 const r=lineas.map(()=>[]);for(const q of piezas)r[q.l][q.i]=''
 for(const t of validar(piezas.map((q,i)=>({lugar:String(i),p:q.p,seto:0})))){const q=piezas[+t.slice(0,t.indexOf(':'))];if(!/edificio/.test(t))r[q.l][q.i]='suelo';else r[q.l][q.i]||='edificio'}
 return r
}
// Retiro de cada lado: el menor que saca la reja de la calzada y del andén del juego.
const RETIROS=[.55,1.2,2,2.8,3.6,4.6,5.6,6.8]
function retiros(p){
 const op=RETIROS.map(d=>{const q=meter(p,d);return revisar(p.map((_,i)=>[q[i],q[(i+1)%p.length]]))})
 return p.map((_,i)=>{let m;op.forEach((r,k)=>{const c=r[i].reduce((s,t)=>s+(t==='suelo'?1:t==='edificio'?.45:0),0)+RETIROS[k]*1.5;if(!m||c<m[0]-.01)m=[c,RETIROS[k]]});return m[1]})
}
// Quita del anillo los tramos [desde, hasta] en metros y devuelve líneas abiertas.
export function abrir(p,huecos){
 const c=[...p,p[0]],s=[0];for(let i=1;i<c.length;i++)s.push(s[i-1]+hyp(c[i][0]-c[i-1][0],c[i][1]-c[i-1][1]))
 const L=s.at(-1),en=t=>{t=(t%L+L)%L;let i=1;while(s[i]<t)i++;const f=(t-s[i-1])/(s[i]-s[i-1]);return [c[i-1][0]+(c[i][0]-c[i-1][0])*f,c[i-1][1]+(c[i][1]-c[i-1][1])*f]}
 if(!huecos.length)return {cerrado:true,lineas:[p]}
 const h=[],lineas=[]
 for(const [a,w] of huecos.map(([a,b])=>[(a%L+L)%L,b-a]).sort((a,b)=>a[0]-b[0])){const u=h.at(-1);if(u&&a<=u[0]+u[1]+.8)u[1]=Math.max(u[1],a+w-u[0]);else h.push([a,w])}
 h.forEach(([a,w],i)=>{const ini=a+w;let fin=h[(i+1)%h.length][0];if(fin<=ini-1e-6)fin+=L;if(fin-ini<.8||fin-ini>L)return
  const q=[en(ini)];for(let v=0;v<2;v++)for(let j=0;j<p.length;j++){const t=s[j]+v*L;if(t>ini+.05&&t<fin-.05)q.push(p[j])}
  q.push(en(fin));lineas.push(q)})
 return {cerrado:false,lineas}
}
const metroDe=(p,[x,z])=>{let m,s=0;for(let i=0;i<p.length;i++){const [a,b]=p[i],[c,e]=p[(i+1)%p.length],l=hyp(c-a,e-b),t=Math.max(0,Math.min(1,((x-a)*(c-a)+(z-b)*(e-b))/(l*l))),d=hyp(x-a-t*(c-a),z-b-t*(e-b));if(!m||d<m[0])m=[d,s+t*l];s+=l}return m[1]}
const lejosDe=(p,[x,z])=>Math.min(...p.map(([a,b],i)=>{const [c,e]=p[(i+1)%p.length],l=hyp(c-a,e-b)||1,t=Math.max(0,Math.min(1,((x-a)*(c-a)+(z-b)*(e-b))/(l*l)));return hyp(x-a-t*(c-a),z-b-t*(e-b))}))
// El seto va por dentro: se quita del tramo donde no cabe entre la reja y el edificio.
const sinSeto=(e,l,c)=>{if(!e.seto)return e;const {seto,...r}=e,ancho=l.slice(1).flatMap((b,i)=>{const a=l[i],L=hyp(b[0]-a[0],b[1]-a[1])||1,u=[(b[0]-a[0])/L,(b[1]-a[1])/L];return [[[a[0]+u[1],a[1]-u[0]],[b[0]+u[1],b[1]-u[0]]]]});return revisar(ancho).flat().includes('edificio')?r:e}
// Franja de pasto y arbustos que queda entre la reja y los edificios: [x, z, x interior, z interior, arbusto].
const jardines={},celdaDe=(x,z)=>Math.floor((x+128)/256)+'_'+Math.floor((z+243)/256)
function jardin(lineas,libres){
 const trozos=[]
 for(const l of lineas)for(let i=1;i<l.length;i++){
  const [a,b]=[l[i-1],l[i]],L=hyp(b[0]-a[0],b[1]-a[1]),N=Math.round(L/7);if(!N)continue
  const u=[(b[0]-a[0])/L,(b[1]-a[1])/L],en=(s,d)=>[a[0]+u[0]*s+u[1]*d,a[1]+u[1]*s-u[0]*d]
  for(let j=0;j<N;j++){const s=j*L/N,t=s+L/N;trozos.push({q:[en(s,.35),en(t,.35),en(t,3.1),en(s,3.1)],c:en((s+t)/2,1.7)})}
 }
 const r=revisar(trozos.map(t=>[t.q[3],t.q[2]])),e=revisar(trozos.map(t=>[t.q[0],t.q[1]]))
 trozos.forEach((t,i)=>{if([...r[i],...e[i]].some(Boolean)||libres(t.c))return
  const h=Math.abs(Math.round(t.c[0]*7+t.c[1]*13))%7;(jardines[celdaDe(...t.c)]??=[]).push([...t.q.flat().map(v=>Math.round(v*10)/10),h])})
}
export const predios=[]
for(const c of conjuntos){
 const lote=lotes[c.nombre],e=c.cerca??{}
 if(!lote)continue
 // Sin reja a la vista: sólo el prado del borde.
 if(e.prado){const p=meter(lote.p,retiros(lote.p)),q=puertas.find(q=>q.nombre===c.nombre);jardin([[...p,p[0]]],v=>q?.tapa(...v));continue}
 const D=retiros(lote.p),p=meter(lote.p,D),entradas=puertas.filter(q=>q.nombre===c.nombre),huecos=[],porterias=[]
 for(const puerta of entradas){
  const m=metroDe(p,puerta.en),[u,v]=puerta.eje,f=lejosDe(p,puerta.en)
  if(f>1)console.log('Portería a',f.toFixed(2),'m de su reja:',c.nombre)
  if(puerta.libre[1]-puerta.libre[0]>.1)huecos.push([m+puerta.libre[0]-.1,m+puerta.libre[1]+.1])
  for(const [s,ancho,tipo] of puerta.portones){const en=[puerta.en[0]+u*s,puerta.en[1]+v*s];porterias.push({x:r2(en[0]),z:r2(en[1]),ancho,...tipo&&{tipo},...tipo?{}:{color:'#1f2223'},pilares:tipo?false:.4})}
 }
 if(e.supuesto){
  // Acceso supuesto: el punto más cercano al que indica la ortofoto con seis metros libres hacia adentro.
  const [i,r]=e.supuesto,a=p[i],b=p[(i+1)%p.length],L=hyp(b[0]-a[0],b[1]-a[1]),u=[(b[0]-a[0])/L,(b[1]-a[1])/L],en=(s,d)=>[a[0]+u[0]*s+u[1]*d,a[1]+u[1]*s-u[0]*d]
  const op=[];for(let s=3.6;s<=L-3.6;s+=.8)op.push(s)
  if(!op.length)op.push(L/2)
  op.sort((x,y)=>Math.abs(x-L-r)-Math.abs(y-L-r))
  const libre=op.map(s=>[-2.4,0,2.4].map(t=>[en(s+t,.1),en(s+t,6)])),v=revisar(libre.flat()),k=op.findIndex((_,j)=>!v.slice(j*3,j*3+3).flat().includes('edificio'))
  if(k<0)console.log('Sin sitio para el acceso supuesto:',c.nombre)
  else{const q=en(op[k],0);porterias.push({x:r2(q[0]),z:r2(q[1]),ancho:5,color:'#1f2223',pilares:.4,nota:'supuesto por ortofoto, sin ver en foto'});console.log('Acceso supuesto',c.nombre,q.map(r2).join(','),'a',Math.abs(op[k]-L-r).toFixed(1),'m de lo marcado')}
 }
 // Donde el lindero pega contra un edificio cierra el edificio; lo que aún pisara calzada o andén se quita.
 let s0=0
 for(const [i,r] of revisar(p.map((a,i)=>[a,p[(i+1)%p.length]])).entries()){
  const q=p[(i+1)%p.length],L=hyp(q[0]-p[i][0],q[1]-p[i][1]),w=L/r.length
  for(let j=0;j<r.length;j++)if(r[j]){let k=j;while(k+1<r.length&&r[k+1])k++;huecos.push([s0+j*w-.3,s0+(k+1)*w+.3]);j=k}
  s0+=L
 }
 const estilo={tipo:'reja-zocalo',alto:e.alto??2.35,color:e.color??'#1d2021',zocalo:e.zocalo||e.columna||'#a8604a',altoZocalo:e.altoZ??.55}
 if(e.columna)estilo.columnas={cada:e.cada??6.5,ancho:.42,material:'brick',color:e.columna}
 if(e.seto)estilo.seto={alto:c.nombre==='Koala'||c.nombre==='Átika'?2.3:.95,fondo:.7}
 const {cerrado,lineas}=abrir(p,huecos)
 jardin(cerrado?[[...p,p[0]]]:lineas,q=>entradas.some(g=>g.tapa(...q))||e.supuesto&&porterias.some(g=>hyp(g.x-q[0],g.z-q[1])<6))
 predios.push([clave(c.nombre),{predio:c.nombre,fuente:`Lindero ${lote.osm} de OpenStreetMap (ODbL); reja y accesos vistos en fotos de calle (oct-2023 a mar-2025)`,dentro:centro(lote.p).map(r2),
  tramos:lineas.map(l=>({...sinSeto(estilo,l,centro(lote.p)),puntos:l.map(q=>q.map(r2)),...cerrado&&{cerrado:true}})),...porterias.length&&{porterias}}])
}
// El Refugio: el frente lo arma dist/elRefugio.js. A los costados y atrás, reja negra interrumpida cada doce metros por
// muretes curvos de concreto.
{
 const p=meter(lotes['El Refugio'].p,.7),frente=p.reduce((m,a,i)=>{const b=p[(i+1)%p.length],z=(a[1]+b[1])/2;return !m||z>m[0]?[z,i]:m},null)[1],n=p.length
 const lados=[1,2,3].map(k=>[p[(frente+k)%n],p[(frente+k+1)%n]]),tramos=[]
 for(const [k,[a,b]] of lados.entries()){
  const L=hyp(b[0]-a[0],b[1]-a[1]),u=[(b[0]-a[0])/L,(b[1]-a[1])/L],en=(s,d=0)=>[r2(a[0]+u[0]*s+u[1]*d),r2(a[1]+u[1]*s-u[0]*d)],reja={tipo:'reja-zocalo',alto:2.3,color:'#1d2021',zocalo:'#a5644c',altoZocalo:.2}
  if(!k){tramos.push({...reja,puntos:[en(0),en(L)]});continue}
  const N=Math.round(L/15),w=L/N
  for(let i=0;i<N;i++){const s=i*w;tramos.push({...reja,puntos:[en(s+(i?2:0)),en(s+w-(i<N-1?2:0))]});if(i<N-1)tramos.push({tipo:'muro-concreto',alto:1.9,color:'#74756f',puntos:[-2,-1.2,0,1.2,2].map(t=>en(s+w+t,.75*(1-(t/2)**2)))})}
 }
 predios.push(['salitre-el-refugio',{predio:'El Refugio',fuente:'Lindero 336934778 de OpenStreetMap (ODbL); fotos de calle de la Calle 23A y la Carrera 64, mar-2025',dentro:centro(p).map(r2),tramos}])
}
// Clínica Colombia: muro bajo blanco con pilares y reja blanca; entradas por la Calle 23 y la Carrera 66.
predios.push(['clinica-colombia',{predio:'Clínica Colombia',fuente:'Lindero 430200798 de OpenStreetMap (ODbL); fotos de calle de la Avenida 68 (mar-2025), Calle 23 y Carrera 66 (oct-2023)',dentro:[-3820,5600],
 tramos:[{tipo:'reja-zocalo',alto:2.4,color:'#e4e6e4',zocalo:'#dcdcd7',altoZocalo:.8,columnas:{cada:6,ancho:.9,material:'cement',color:'#e2e2dd'},puntos:meter(lotes['Clínica Colombia'].p,.7).map(q=>q.map(r2)),cerrado:true}],
 porterias:[{x:-3856.4,z:5659.9,ancho:9,tipo:'talanquera',color:'#e0b52e'},{x:-3786.7,z:5648.3,ancho:9,tipo:'talanquera',color:'#e0b52e'}]}])
if(import.meta.url==='file://'+process.argv[1]){
 for(const [n,d] of predios)writeFileSync(new URL(n+'.json',DIR),JSON.stringify(d,null,0).replace(/("tramos":\[|"porterias":\[)/g,'\n$1\n').replace(/\},\{"tipo"/g,'},\n{"tipo"')+'\n')
 writeFileSync(new URL('../../dist/salitreCJardines.js',import.meta.url),'// Generado por source/salitre/cerramientos_c.mjs. No editar a mano.\n// Por celda, cuatro esquinas de pasto [x, z, …] y qué arbusto lleva el tramo.\nexport const accesos='+JSON.stringify(predios.flatMap(([,d])=>(d.porterias??[]).filter(g=>g.nota).map(g=>[g.x,g.z])))+'\nexport const jardines={\n'+Object.keys(jardines).sort().map(k=>JSON.stringify(k)+':'+JSON.stringify(jardines[k])).join(',\n')+'\n}\n')
}
