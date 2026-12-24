// Country Club de Bogotá y Parque El Country: hoyos completos, nada sobre la calzada, cerramiento cerrado y senderos libres.
//   node source/prueba_countryClub.mjs
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import * as T from '../dist/three.module.min.js'
import {altura,cargarPagina} from '../dist/relieve.js'
globalThis.fetch=async ruta=>new Response(await readFile(new URL('../dist/'+String(ruta).split('?')[0],import.meta.url)))
const lee=async p=>JSON.parse(await readFile(new URL('./countryClub/'+p,import.meta.url)))
const dentro=(x,z,r)=>{let d=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[c,e]=r[j];if((b>z)!==(e>z)&&x<(c-a)*(z-b)/(e-b)+a)d=!d}return d}
const aTramo=(x,z,[a,b],[c,e])=>{const u=c-a,v=e-b,t=Math.max(0,Math.min(1,((x-a)*u+(z-b)*v)/(u*u+v*v||1)));return Math.hypot(x-a-u*t,z-b-v*t)}
const aLinea=(x,z,l)=>{let d=Infinity;for(let i=1;i<l.length;i++)d=Math.min(d,aTramo(x,z,l[i-1],l[i]));return d}
const m=r=>r.map(([x,z])=>[x/10,z/10]),medio=r=>[0,1].map(k=>r.reduce((s,p)=>s+p[k],0)/r.length)
const club=await import('../dist/countryClub.js'),{celdas:datos,porteria,puentes}=await import('../dist/countryClubDatos.js'),cercas=await import('../dist/cerramientos.js')
const trazos=await lee('trazos.json'),osm=await lee('osm.json')
const sedes=await readFile(new URL('../dist/sedes.js',import.meta.url),'utf8')
assert.ok(sedes.includes('./countryClub.js'),'El módulo no está en sedes.js')
const vias=[],agua=[],arboles=[],solidos=[],muros=[],prado=[],drenes=[],caras=[0,0,0],fallas=[]
let turno=0,donde=''
const lee1=async id=>{for(const c of ['urbana/','','norte/'])try{return JSON.parse(gunzipSync(await readFile(new URL('../dist/ciudad/'+c+id+'.bin',import.meta.url))))}catch{}}
for(let x=-1500;x<400;x+=250)for(let z=-4600;z<-3100;z+=250)await cargarPagina(x,z)
for(const id of club.celdasCountry){
 const d=await lee1(id);assert.ok(d,id)
 for(const v of d[0])vias.push([v[0]/100,m(v[3]),v[2]])
 for(const p of d[1])p[3]=m(p[3])
 club.arboladoOnce(id,d)
 for(const [t,r,,marca] of d[2])if(t===3)agua.push(m(r));else if(t===1&&marca==='country')prado.push(m(r));else if(t===9)drenes.push(m(r))
 for(const p of d[1])solidos.push(p[3])
 for(const a of d[3])if(a[5]==='country')arboles.push([a[0]/10,a[1]/10])
 assert.ok(d[3].length<=330,'Árboles en '+id+': '+d[3].length)
 for(const mod of [club,cercas])mod.murosInstitucionales(id,(x,z,w,l,f=0)=>{
  assert.ok([x,z,w,l,f].every(Number.isFinite)&&w>0&&l>0)
  const u=Math.cos(f),v=Math.sin(f),q=(s,t)=>[x+u*s-v*t,z+v*s+u*t],r=[q(-w/2,-l/2),q(w/2,-l/2),q(w/2,l/2),q(-w/2,l/2)]
  solidos.push(r);if(mod===cercas)muros.push(r)
 })
 for(const n of [0,1,2]){
  let actual=0,previo=0
  const punto=p=>assert.ok(p.every(Number.isFinite)&&Math.abs(p[1])<30,id+' '+p)
  const lote={face(_,p){assert.ok(p.length===3||p.length===4);p.forEach(punto);actual+=p.length-2},box(_,c,x,y,z,w,h,l){assert.ok(w>0&&h>0&&l>0);punto([x,y,z]);actual+=12},
   rod(_,c,a,b){punto(a);punto(b);assert.ok(Math.hypot(...a.map((v,k)=>v-b[k]))>1e-4);actual+=12}}
  for(const _ of club.dibujar(lote,{id},n,d,altura,T)){if(actual-previo>turno){turno=actual-previo;donde=id+' nivel '+n+' en '+actual};previo=actual}
  caras[n]+=actual
 }
}
const junta=k=>Object.values(datos).flatMap(o=>(o[k]??[]).map(r=>k==='c'?m(r[1]):m(r)))
const greens=junta('g'),salidas=junta('s'),arena=junta('a'),calles=junta('c'),banderas=Object.values(datos).flatMap(o=>o.b??[])
// 1. Treinta y seis hoyos: 18 por campo, con bandera sobre su green, salida y, salvo en los par 3, calle.
const via=i=>osm.vias.find(v=>v[0]===i)[2]
for(const [c,campo] of ['Fundadores','Pacos y Fabios'].entries())for(let n=1;n<=18;n++){
 const h=trazos.hoyos.find(h=>h.campo===campo&&h.hoyo===n),b=banderas.find(b=>b[2]===n&&b[3]===c);assert.ok(h&&b,campo+' '+n)
 const [x,z]=[b[0]/10,b[1]/10],nombre=campo+' '+n
 if(!greens.some(r=>dentro(x,z,r)))fallas.push([nombre,'bandera fuera del green'])
 const s=h.salidas.map(q=>typeof q==='number'?medio(via(q).slice(0,-1)):q)
 for(const p of s)if(!salidas.some(r=>dentro(p[0],p[1],r)||aLinea(p[0],p[1],[...r,r[0]])<2))fallas.push([nombre,'sin salida',p])
 const largo=Math.max(...s.map(p=>[p,...h.quiebres,[x,z]].reduce((t,q,i,l)=>i?t+Math.hypot(q[0]-l[i-1][0],q[1]-l[i-1][1]):0,0)))/(h.yardas*.9144)
 if(largo<.75||largo>1.06)fallas.push([nombre,'largo no corresponde a la tarjeta',largo])
 if(h.par>3&&!h.calle.length)fallas.push([nombre,'sin calle'])
}
// 2. Juego, agua y arena fuera de vías; árboles fuera del juego y del agua.
const pisa=(r,g=0)=>vias.find(([w,l,n])=>r.some(([x,z])=>aLinea(x,z,l)<w+g))
for(const [n,l] of [['green',greens],['salida',salidas],['arena',arena],['calle',calles],['agua',agua]])for(const r of l){const v=pisa(r);if(v)fallas.push([n+' sobre '+v[2],...medio(r)])}
for(const r of [...greens,...arena])for(const w of agua)if(r.some(([x,z])=>dentro(x,z,w)))fallas.push(['juego en el agua',...medio(r)])
for(const [x,z] of arboles){
 if([...greens,...arena,...calles,...agua].some(r=>dentro(x,z,r)))fallas.push(['árbol en juego o agua',x,z])
 if(vias.some(([w,l])=>aLinea(x,z,l)<w))fallas.push(['árbol en calzada',x,z])
}
for(const l of drenes)for(const [x,z] of l)if(greens.some(r=>dentro(x,z,r)))fallas.push(['zanja sobre green',x,z])
for(const r of muros){const [x,z]=medio(r);if(x<-1400||x>160||z>-3240)continue;const v=vias.find(([w,l,n])=>n!=='Vía de servicio'&&aLinea(x,z,l)<w);if(v)fallas.push(['cerca sobre '+v[2],x,z])}
for(const o of Object.values(datos))for(const e of o.edificios??[]){const v=pisa(e.r);if(v)fallas.push(['edificio sobre '+v[2],...medio(e.r)])}
// Los espejos son planos: con el relieve viejo el lago grande tenía más de 10 m de desnivel.
const cotas=agua.flat().map(([x,z])=>altura(x,z));if(Math.max(...cotas)-Math.min(...cotas)>.35)fallas.push(['lago inclinado',Math.min(...cotas),Math.max(...cotas)])
// 3. Recorrido a pie en malla de medio metro con el radio del jugador.
const X0=-1420,Z0=-4480,P=.5,W=3200,H=2500,R=.34,libre=new Uint8Array(W*H).fill(1)
const pintar=(r,esAgua)=>{
 const xs=r.map(p=>p[0]),zs=r.map(p=>p[1]),i1=Math.min(W-1,Math.ceil((Math.max(...xs)+R-X0)/P)),j1=Math.min(H-1,Math.ceil((Math.max(...zs)+R-Z0)/P))
 for(let j=Math.max(0,Math.floor((Math.min(...zs)-R-Z0)/P));j<=j1;j++)for(let i=Math.max(0,Math.floor((Math.min(...xs)-R-X0)/P));i<=i1;i++){
  const x=X0+i*P,z=Z0+j*P
  if(libre[j*W+i]&&(dentro(x,z,r)||!esAgua&&aLinea(x,z,[...r,r[0]])<R)&&!(esAgua&&club.pisoMuelle(x,z,.33)!=null))libre[j*W+i]=0
 }
}
for(const r of solidos)if(r.length>2)pintar(r);for(const r of agua)pintar(r,true)
const nodo=(x,z)=>Math.round((z-Z0)/P)*W+Math.round((x-X0)/P)
const alcanza=(x,z)=>{const v=new Uint8Array(W*H),c=[nodo(x,z)];v[c[0]]=1;while(c.length){const q=c.pop(),i=q%W;for(const [k,ok] of [[q-1,i>0],[q+1,i<W-1],[q-W,q>=W],[q+W,q<W*(H-1)]])if(ok&&!v[k]&&libre[k]){v[k]=1;c.push(k)}}return v}
const cerca=(v,x,z)=>{for(let a=-3;a<=3;a++)for(let b=-3;b<=3;b++)if(v[nodo(x+a*.5,z+b*.5)])return true;return false}
// Desde la Calle 127C se entra por la portería al club, y desde la 127 al parque.
const afuera=alcanza(porteria.cx+2,-3624)
for(const [n,x,z] of [['glorieta de la sede',-640,-3775],['green 18 de Fundadores',-694,-3873],['green 12, cruzando el puente',-965,-3716],['green 11',-885,-3783],['green 7 de Pacos y Fabios',57,-3925],['tenis',-572,-3714],
 ['entrada del parque',-10,-3398],['juegos del parque',-88,-3521],['café',-104,-3541],['coliseo de plaza',-160,-3712],['patio de las caballerizas',-190,-3698],['prado del parque',20,-3560]])if(!cerca(afuera,x,z))fallas.push(['no se llega a',n])
// El circuito de trote completo.
const vuelta=osm.vias.find(v=>v[0]===876360437)[2]
for(let i=1;i<vuelta.length;i++){const [a,b]=[vuelta[i-1],vuelta[i]],n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/2);for(let k=0;k<n;k++){const x=a[0]+(b[0]-a[0])*k/n,z=a[1]+(b[1]-a[1])*k/n;if(z> -3735&&z< -3440&&!cerca(afuera,x,z))fallas.push(['circuito de trote cortado',x|0,z|0])}}
// Con las porterías tapadas nadie pasa al campo de golf.
const tapa=(x,z,w,l)=>pintar([[x-w,z-l],[x+w,z-l],[x+w,z+l],[x-w,z+l]])
tapa(porteria.cx,-3634,12,3);for(const p of trazos.porterias)tapa(p.x,p.z,5,4)
const sin=alcanza(porteria.cx+2,-3624);if(sin[nodo(-560,-4060)])fallas.push(['el cerramiento tiene un hueco'])
const ciudad=[[-900,-4362],[110,-4013],[-1165,-3330],[20,-3400]].filter(([x,z])=>!cerca(sin,x,z));if(ciudad.length)fallas.push(['calle sin salida',ciudad])
console.log({caras,turno,donde,greens:greens.length,arena:arena.length,lagos:agua.length,arboles:arboles.length,cerca:muros.length})
assert.deepEqual(fallas.slice(0,40),[])
assert.ok(turno<700,'Turno '+turno)
