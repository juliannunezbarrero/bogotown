// Pasos a desnivel de la Calle 26 entre la Carrera 3 y la 30: escribe dist/cruces26.js.
//
//   node source/cruces/26.mjs     (después de 26_relieve.mjs y antes de rasante_tableros.mjs)
//
// Ejes, anchos y cotas absolutas vienen de datos/26.json (26_datos.py: OSM y MDT 2025 de IDECA). Aquí se restan del
// suelo del juego y se arma lo que leen crucesZonas.js, desniveles.js y viaductos.js. Repetible.
import {readFile,writeFile} from 'node:fs/promises'
import {existsSync,readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {sectorUrbano} from '../../dist/urbana.js'
import {sectoresNorte} from '../../dist/extensionNorte.js'
const {abs,ceil,floor,hypot,max,min,round}=Math
globalThis.fetch=async p=>new Response(await readFile(new URL('../../dist/'+String(p).split('?')[0],import.meta.url)))
const {altura,cargarPagina,cargarRelieve}=await import('../../dist/relieve.js')
await cargarRelieve()
for(let x=-900;x<=2600;x+=300)for(let z=5900;z<=7900;z+=300)await cargarPagina(x,z)
const datos=JSON.parse(await readFile(new URL('datos/26.json',import.meta.url)))
const red=(v,n=1000)=>round(v*n)/n||0,J=JSON.stringify
const cerca=(eje,x,z)=>{
 let r={d:Infinity,s:0,k:0},acum=0
 for(let i=1;i<eje.length;i++){
  const [a,b]=eje[i-1],u=eje[i][0]-a,v=eje[i][1]-b,L=hypot(u,v)||1e-9,t=max(0,min(1,((x-a)*u+(z-b)*v)/(L*L))),d=hypot(x-a-u*t,z-b-v*t)
  if(d<r.d)r={d,s:acum+t*L,k:t<.5?i-1:i}
  acum+=L
 }
 return r
}
// ---------------------------------------------------------------- calzadas hundidas
const TRAMOS=[['Calle 26 · Carrera 30 y Calle 34',-Infinity,600],['Calle 26 · Avenida Caracas',600,1262],['Calle 26 · Carrera 13',1262,1455],['Calle 26 · Carrera 10',1455,1580],['Calle 26 · Carrera 7',1580,1950],['Calle 26 · Carrera 3',1950,Infinity]],MUSEO='TransMilenio · Museo Nacional'
const obras=new Map([...TRAMOS.map(([n])=>[n,[]]),[MUSEO,[]]])
const obra=eje=>{const [x,z]=eje[floor(eje.length/2)];return x>1400&&x<1560&&z<7225?obras.get(MUSEO): obras.get(TRAMOS.find(([,a,b])=>x>=a&&x<b)[0])}
// Donde la calzada sale a la calle, los últimos 3 m van a ras y de ahí se separa del suelo a lo sumo 20 cm por metro: si no, un carro que pasa
// por la calle de arriba cae en la boca de la rampa.
function salidas(eje){
 const s=[0];for(let i=1;i<eje.length;i++)s.push(s[i-1]+hypot(eje[i][0]-eje[i-1][0],eje[i][1]-eje[i-1][1]))
 const L=s.at(-1),tope=d=>d<3?0:d<8?.2*(d-3):d<16?1+.5*(d-8):Infinity
 for(const [h0,D] of [[eje[0][2],i=>s[i]],[eje.at(-1)[2],i=>L-s[i]]])if(h0>-1)eje.forEach((q,i)=>{const h=max(q[2],-tope(D(i)));q[2]=h>-.05?0:red(h)})
}
const hondo=(x,z,Y)=>{const h=Y-altura(x,z);return h>-.06?0:red(h)}
for(const p of datos.piezas){
 const eje=p.eje.map(([x,z,Y,lados,w])=>[x,z,hondo(x,z,Y),lados,w])
 salidas(eje)
 // Un bache de centímetros antes de la rampa no es rampa: dibujaba un pretil suelto en la calzada (salida de la 34 a la 26).
 for(let i=0;i<eje.length;i++)if(eje[i][2]<0){let j=i,m=0;while(j<eje.length&&eje[j][2]<0)m=min(m,eje[j++][2]);if(m>-.15&&j-i<5)for(let k=i;k<j;k++)eje[k][2]=0;i=j}
 p.h=eje.map(q=>q[2])
 // Donde ya va a ras la pinta la calle (o carrilTM.js): otra losa encima duplicaba la demarcación.
 const ini=max(0,eje.findIndex(q=>q[2]<0)-1),fin=min(eje.length,eje.findLastIndex(q=>q[2]<0)+2)
 if(fin-ini>2)obra(eje).push([p.ancho,p.carriles,!!p.bus,p.entrada&&p.entrada-ini,p.salida&&p.salida-ini,eje.slice(ini,fin)])
}
// Separadores: [x, z, piso, 0, semiancho, cima, techada] relativos al suelo.
const separadores=datos.separadores.map(g=>g.map(([x,z,a,b,w,techada,liso])=>{
 const T=altura(x,z),piso=min(a,b)-T,cima=min(max(a,b)+(liso?.02:abs(a-b)>1?.8:.42)-T,.3)
 return [x,z,red(min(-.09,piso)),0,w,red(max(cima,piso+(liso?.02:.3))),techada]
}))
for(const eje of separadores)obra(eje).push([max(...eje.map(q=>q[4])),0,false,0,0,eje,true,false,true])
const pasos=[...obras].filter(([,r])=>r.length)
// ---------------------------------------------------------------- muros
// Un costado va sin muro sólo donde da a otra calzada o a un separador. La marca es por estación (cada 2 a 5 m): donde el
// vecino empieza o termina a mitad de tramo se veía el fondo. Se mide cada 50 cm y se parte el tramo ahí.
const tramosPiso=new Map(),celdaPiso=v=>floor(v/6)
for(const [,rutas] of pasos)for(const r of rutas)for(let i=1;i<r[5].length;i++){
 const a=r[5][i-1],b=r[5][i],L=hypot(b[0]-a[0],b[1]-a[1]); if(L<=.01)continue
 const q=[r,a[0],a[1],(b[0]-a[0])/L,(b[1]-a[1])/L,L,a[4],b[4]],m=max(a[4],b[4])+1
 for(let u=celdaPiso(min(a[0],b[0])-m);u<=celdaPiso(max(a[0],b[0])+m);u++)for(let v=celdaPiso(min(a[1],b[1])-m);v<=celdaPiso(max(a[1],b[1])+m);v++){const k=u*1e5+v;if(!tramosPiso.has(k))tramosPiso.set(k,[]);tramosPiso.get(k).push(q)}
}
const conPiso=(x,z,m,menos)=>!!tramosPiso.get(celdaPiso(x)*1e5+celdaPiso(z))?.some(([r,a,b,u,v,L,w,W])=>{
 if(r===menos)return false
 const p=x-a,q=z-b,t=p*u+q*v;return t>-m&&t<L+m&&abs(p*v-q*u)<w+(W-w)*max(0,min(1,t/L))+m
})
let murosNuevos=0
for(const [,rutas] of pasos)for(const r of rutas){
 if(r[8]||r[7])continue
 const viejo=r[5],nuevo=[viejo[0].slice()],abiertos=[];let [entra,sale]=[r[3],r[4]]
 for(let i=1;i<viejo.length;i++){
  const a=viejo[i-1],b=viejo[i],L=hypot(b[0]-a[0],b[1]-a[1]),u=(b[0]-a[0])/L,v=(b[1]-a[1])/L,n=max(1,round(L/.5)),marca=a[3]|b[3],libre=[]
  for(let k=0;k<n;k++){
   const t=(k+.5)/n,w=a[4]+(b[4]-a[4])*t,x=a[0]+(b[0]-a[0])*t,z=a[1]+(b[1]-a[1])*t
   libre.push([[1,-1],[2,1]].reduce((m,[bit,s])=>m|(marca&bit&&conPiso(x-s*v*(w+.45),z+s*u*(w+.45),.12,r)?bit:0),0))
  }
  const punto=t=>{if(t===1)return b.slice();const x=a[0]+(b[0]-a[0])*t,z=a[1]+(b[1]-a[1])*t,Y=altura(a[0],a[1])+a[2]+(altura(b[0],b[1])+b[2]-altura(a[0],a[1])-a[2])*t;return [red(x,100),red(z,100),a[2]&&b[2]?red(min(-.06,Y-altura(x,z))):red(a[2]+(b[2]-a[2])*t),0,red(a[4]+(b[4]-a[4])*t)]}
  for(let k=0;k<n;k++)if(k===n-1||libre[k+1]!==libre[k]){nuevo.push(punto((k+1)/n));abiertos.push(libre[k])}
  if(libre.some(q=>q!==marca))murosNuevos++
  if(r[3]&&i===r[3])entra=nuevo.length-1
  if(r[4]&&i===r[4])sale=nuevo.length-1
 }
 // De costados por tramo a marcas por estación: un tramo queda abierto si lo está alguna de sus puntas.
 for(let k=0;k<abiertos.length;k++)for(const bit of [1,2]){
  if(abiertos[k]&bit&&k&&k<abiertos.length-1&&!(abiertos[k-1]&bit)&&!(abiertos[k+1]&bit)){
   const a=nuevo[k],b=nuevo[k+1],x=red((a[0]+b[0])/2,100),z=red((a[1]+b[1])/2,100)
   nuevo.splice(k+1,0,[x,z,a[2]&&b[2]?red(min(-.06,(altura(a[0],a[1])+a[2]+altura(b[0],b[1])+b[2])/2-altura(x,z))):red((a[2]+b[2])/2),0,red((a[4]+b[4])/2)])
   abiertos.splice(k+1,0,abiertos[k]);if(entra>k)entra++;if(sale>k)sale++
  }
 }
 nuevo.forEach((q,k)=>{q[3]=(k?abiertos[k-1]:3)&(k<abiertos.length?abiertos[k]:3)})
 r[3]=entra;r[4]=sale;r[5]=nuevo
}
// ---------------------------------------------------------------- excavaciones, a 4 puntos por metro
const celdas=new Map()
function abrir(a,b){
 const [x,z,h,,w]=a,[X,Z,H,,W]=b,dx=X-x,dz=Z-z,L=hypot(dx,dz)
 if(L<.01||min(h,H)>-.07)return
 const m=max(w,W)+.12
 for(let j=floor((min(z,Z)-m)*4);j<=ceil((max(z,Z)+m)*4);j++)for(let i=floor((min(x,X)-m)*4);i<=ceil((max(x,X)+m)*4);i++){
  const px=(i+.5)/4,pz=(j+.5)/4,t=((px-x)*dx+(pz-z)*dz)/(L*L),lat=abs((px-x)*dz-(pz-z)*dx)/L
  if(!(t>=0&&t<=1&&lat<=w+(W-w)*t+.12)&&!(t>1&&t<1+m/L&&min(H,h)<-.3&&hypot(px-X,pz-Z)<=W+.1&&b.sigue))continue
  const u=floor((px+128)/256),v=floor((pz+243)/256),id=u+'_'+v
  if(!celdas.has(id))celdas.set(id,new Uint8Array(1024*1024))
  celdas.get(id)[(j-(v*256-243)*4)*1024+i-(u*256-128)*4]=1
 }
}
for(const [,rutas] of pasos)for(const [,,,e,s,eje,,,sep] of rutas)for(let i=1;i<eje.length;i++){
 if(sep?eje[i-1][6]&&eje[i][6]:i>e&&i<=s)continue
 // La juntura en curva sólo se redondea si el tramo siguiente también va abierto.
 const b=eje[i].slice();b.sigue=i<eje.length-1&&!(sep?eje[i+1][6]&&b[6]:i+1>e&&i+1<=s);abrir(eje[i-1],b)
}
// La juntura de dos anchos distintos abría de más: sin piso debajo no hay hueco.
for(const [id,m] of celdas){
 const [u,v]=id.split('_').map(Number)
 for(let k=0;k<m.length;k++)if(m[k]&&!conPiso(u*256-128+((k&1023)+.5)/4,v*256-243+((k>>10)+.5)/4,.3))m[k]=0
}
// Boca sur de la estación Museo Nacional: comparte celda con la rampa y el recorte de pisos.js no la alcanza.
{
 const {descensos}=await import('../../dist/museoTM.js'),e=descensos.find(e=>e.id==='6_28'),w=e.ancho/2-.12
 abrir([e.x,e.z,-1,0,w],[e.x+e.ux*e.largo,e.z+e.uz*e.largo,-1,0,w])
}
// Astillas de menos de 75 cm entre dos aberturas: quedarían como baldosas flotando sobre la calzada.
for(const m of celdas.values())for(const [paso,linea] of [[1,1024],[1024,1]])for(let f=0;f<1024;f++){
 let vacio=99
 for(let k=0;k<1024;k++){
  const i=f*linea+k*paso
  if(!m[i]){vacio++;continue}
  if(vacio&&vacio<=3)for(let q=1;q<=vacio;q++)m[i-q*paso]=1
  vacio=0
 }
}
const excavaciones={}
for(const [id,m] of [...celdas].sort()){
 let a=1024,b=1024,c=-1,d=-1
 for(let k=0;k<m.length;k++)if(m[k]){const x=k&1023,y=k>>10;a=min(a,x);b=min(b,y);c=max(c,x);d=max(d,y)}
 const [u,v]=id.split('_').map(Number),w=c-a+1,tiras=[]
 for(let y=b;y<=d;y++)for(let x=a;x<=c;x++)if(m[y*1024+x]){let n=x;while(n<=c&&m[y*1024+n])n++;tiras.push((y-b)*w+x-a,n-x);x=n-1}
 excavaciones[id]=[u*256-128+a/4,v*256-243+b/4,w,d-b+1,tiras]
}
// ---------------------------------------------------------------- calzadas elevadas
// Décimo dato «fijo»: rasante_tableros.mjs respeta la cota y sólo le pone estribos y pilas.
const tableros=datos.tableros.map(t=>[t.grupo,t.nombre,t.carriles,t.semi,1,!!t.bus,true,t.eje.map(([x,z,Y])=>[x,z,red(max(0,Y-altura(x,z)))]),[],'fijo'])
// Los extremos que llegan a la calle arrancan a ras y suben a lo sumo 20 cm por metro sobre el suelo; los que siguen en otro tablero, no.
const sigue=(x,z,t)=>datos.tableros.some(o=>o.nombre!==t[1]&&cerca(o.eje,x,z).d<3&&(o.bus|0)===(t[5]|0)&&hypot(o.eje[0][0]-x,o.eje[0][1]-z)+hypot(o.eje.at(-1)[0]-x,o.eje.at(-1)[1]-z)>1&&min(hypot(o.eje[0][0]-x,o.eje[0][1]-z),hypot(o.eje.at(-1)[0]-x,o.eje.at(-1)[1]-z))<3)
for(const t of tableros){
 const e=t[7],s=[0];for(let i=1;i<e.length;i++)s.push(s[i-1]+hypot(e[i][0]-e[i-1][0],e[i][1]-e[i-1][1]))
 const tope=d=>d<5?.2*d:d<15?1+.35*(d-5):Infinity
 for(const [k,D] of [[0,i=>s[i]],[e.length-1,i=>s.at(-1)-s[i]]])if(!sigue(e[k][0],e[k][1],t))e.forEach((q,i)=>{q[2]=red(min(q[2],tope(D(i))))})
}
const oreja=datos.oreja.slice(0,-1),largo=oreja.length-1,sube=k=>{const t=1-k/largo;return t*t*(3-2*t)}
tableros.push(['Orejas','Calle 26 con 30 · conectante',1,2.4,1,false,true,oreja.map(([x,z],k)=>[x,z,k===largo?0:red(6*sube(k)),2.4]),[]])
// Losas de TransMilenio a la altura de la calle, sobre la 26, y su puente sobre el retorno.
const recorridos=await readFile(new URL('../../dist/recorridosTM.js',import.meta.url),'utf8')
const bus=JSON.parse(/const T ?= ?(\[.*?\n\])/s.exec(recorridos)[1]).filter(t=>t[0]===1).map(([,c,v])=>{let [x,z]=v;const p=[[x/100,z/100]];for(let i=2;i<v.length;i+=2){x+=v[i];z+=v[i+1];p.push([x/100,z/100])}return [c,p]})
const muestrear=(p,paso)=>p.slice(1).reduce((r,b,i)=>{const a=p[i],n=max(1,ceil(hypot(b[0]-a[0],b[1]-a[1])/paso));for(let k=1;k<=n;k++)r.push([red(a[0]+(b[0]-a[0])*k/n,100),red(a[1]+(b[1]-a[1])*k/n,100)]);return r},[p[0]])
for(const [c,p] of bus){
 const [x,z]=p[floor(p.length/2)],caracas=x>1100&&x<1180&&z>7050&&z<7130,diez=x>1480&&x<1540&&z>7270&&z<7345,retorno=x>1140&&x<1170&&z>7190&&z<7260
 if(!caracas&&!diez&&!retorno)continue
 let eje=muestrear(p,3.6)
 if(retorno){
  // El puente sólo libra el foso del retorno: sube 60 cm antes del borde y pasa derecho.
  const [a,b]=[p[0],p.at(-1)],L=hypot(b[0]-a[0],b[1]-a[1]),u=(b[0]-a[0])/L,v=(b[1]-a[1])/L,q=[[a[0]-26*u,a[1]-26*v],[b[0]+26*u,b[1]+26*v]],suave=t=>{t=max(0,min(1,t));return t*t*(3-2*t)}
  eje=muestrear(q,3.6);const borde=p=>max(...p.map(([x,z])=>altura(x,z))),A=borde(eje.slice(0,8)),B=borde(eje.slice(-8))
  const n=eje.length-1;eje=eje.map(([x,z],k)=>[x,z,k&&k<n?red(max(0,A+(B-A)*k/n+.6*suave(min(k,n-k)*(L+52)/n/14)-altura(x,z))):0])
 }else eje=eje.map(([x,z],k)=>[x,z,.02])
 tableros.push(['Calle 26 · TransMilenio',caracas?'Avenida Caracas':diez?'Carrera 10':'Retorno de la Caracas',c,c<2?1.95:3.3,1,true,true,eje,[],'fijo'])
}
// ---------------------------------------------------------------- niveles de las vías de cada celda
const sectores=new Map()
function sector(id){
 if(!sectores.has(id)){
  const [i,j]=id.split('_').map(Number),f=new URL('../../dist/ciudad/'+(sectorUrbano(i,j)?'urbana/':sectoresNorte.has(id)?'norte/':'')+id+'.bin',import.meta.url)
  if(!existsSync(f))throw Error('Falta la celda '+id)
  sectores.set(id,JSON.parse(gunzipSync(readFileSync(f))))
 }
 return sectores.get(id)
}
const niveles={},ejes={},clave=v=>{const p=v[3];return `${v[0]}/${v[1]}/${v[2]}/${p[0][0]},${p[0][1]},${p.at(-1)[0]},${p.at(-1)[1]}`}
const cota=(r,k)=>{const [x,z]=r.eje[k];const p=r.Y?.[k];return p==null?0:p-altura(x,z)}
// Cota absoluta de cada estación, sacada de las piezas.
for(const r of datos.rutas){r.Y=r.eje.map(()=>null);for(const p of datos.piezas)if(p.nombre===r.nombre)for(const [x,z,Y] of p.eje){const c=cerca(r.eje,x,z);if(c.d<.05)r.Y[c.k]=Y}}
const nodos=new Map(),ajena=([x,z],r)=>(nodos.get(round(x*10)+','+round(z*10))??[]).some(p=>!p.every(q=>cerca(r.osm,...q).d<.35))
for(let i=-3;i<=9;i++)for(let j=23;j<=30;j++)for(const v of sector(i+'_'+j)[0])if(v[2]!=='TransMilenio')for(const [x,z] of v[3]){const k=x+','+z;if(!nodos.has(k))nodos.set(k,[]);nodos.get(k).push(v[3].map(([x,z])=>[x/10,z/10]))}
const hondas=[],altas=[],corridas=[],plano=v=>v[3].map(([x,z])=>[x/10,z/10])
function reducir(p){
 if(p.length<3)return p
 let m=0,k=0
 for(let i=1;i<p.length-1;i++){const d=cerca([p[0],p.at(-1)],...p[i]).d;if(d>m){m=d;k=i}}
 return m<.12?[p[0],p.at(-1)]:[...reducir(p.slice(0,k+1)).slice(0,-1),...reducir(p.slice(k))]
}
for(let i=-3;i<=9;i++)for(let j=23;j<=30;j++){
 const id=i+'_'+j,s=sector(id);if(!s)continue
 for(const v of s[0]){
  const p=plano(v)
  if(v[2]==='TransMilenio')continue
  // ¿Bajo un tablero?
  const t=datos.tableros.find(t=>!t.bus&&p.every(q=>cerca(t.osm,...q).d<.35))
  if(t||p.every(q=>cerca(datos.oreja,...q).d<.35)){
   if(!t||max(...t.eje.map(q=>q[2]-altura(q[0],q[1])))>1){(niveles[id]??={})[clave(v)]=2;altas.push([v[0]/100,p])}
   continue
  }
  const r=datos.rutas.find(r=>!r.bus&&p.every(q=>cerca(r.osm,...q).d<.35)&&hypot(p[0][0]-p.at(-1)[0],p[0][1]-p.at(-1)[1])>1)
  if(!r)continue
  let a=cerca(r.eje,...p[0]).k,b=cerca(r.eje,...p.at(-1)).k;const alReves=a>b;if(alReves)[a,b]=[b,a]
  const N=k=>{const h=cota(r,k);return r.Y[k]==null||h>-.06?0:r.cub[k]?-2:-1}
  const lv=[];for(let k=a;k<=b;k++)lv.push(N(k))
  const corrida=r.eje.slice(a,b+1).some(q=>cerca(r.osm,...q).d>.6)
  if(b<=a||!lv.some(Boolean)&&!corrida)continue
  ;(niveles[id]??={})[clave(v)]=3
  if(corrida)corridas.push([v[0]/100,p])
  // Un nivel por tramo de vía; entre los de más de 6 m.
  const partes=[];for(let k=0;k<lv.length-1;k++){const n=min(lv[k],lv[k+1]);if(partes.at(-1)?.n===n)partes.at(-1).b=k+1;else partes.push({n,a:k,b:k+1})}
  const ini=p[alReves?p.length-1:0],fin=p[alReves?0:p.length-1]
  // El empalme con otra calle no se mueve; un simple corte de la misma calzada va con el eje corregido.
  const punta=(a,b)=>hypot(a[0]-b[0],a[1]-b[1])<.3||ajena(a,r)?a:b
  for(const q of partes){
   let pts=r.eje.slice(a+q.a,a+q.b+1).map(([x,z])=>[x,z])
   if(q.a===0)pts[0]=punta(ini,pts[0]);if(q.b===lv.length-1)pts[pts.length-1]=punta(fin,pts.at(-1))
   pts=reducir(pts).map(([x,z])=>[round(x*10),round(z*10)]);if(alReves)pts.reverse()
   const w=q.n?min(v[0],round(min(...r.w.slice(a+q.a,a+q.b+1))*100)-8):v[0]
   ;(ejes[id]??=[]).push([w,v[1],v[2],pts,v[4],...(q.n?[null,q.n]:[])])
   if(q.n)hondas.push([max(v[0]/100,w/100),r.eje.slice(a+q.a,a+q.b+1)])
  }
 }
}
// ---------------------------------------------------------------- sardineles que sólo bordeaban una vía que ya no va a ras
const abierto=(x,z)=>{const u=floor((x+128)/256),v=floor((z+243)/256);return !!celdas.get(u+'_'+v)?.[floor((z-(v*256-243))*4)*1024+floor((x-(u*256-128))*4)]}
// Carriles de TransMilenio a ras: el andén de una calzada vecina que les cae encima dejaba una tira suelta en el separador.
const carrilesTM=JSON.parse(/const T ?= ?(\[.*?\n\])/s.exec(recorridos)[1]).filter(t=>t[0]===0).map(([,,v])=>{let [x,z]=v;const p=[[x/100,z/100]];for(let i=2;i<v.length;i+=2){x+=v[i];z+=v[i+1];p.push([x/100,z/100])}return p})
const bordillos={}
for(let i=-3;i<=9;i++)for(let j=23;j<=30;j++){
 const id=i+'_'+j,s=sector(id);if(!s)continue
 const caja=(p,m)=>p.some(([x,z])=>x>i*256-128-m&&x<i*256+128+m&&z>j*256-243-m&&z<j*256+13+m)
 const E=[...hondas,...altas,...corridas].filter(([,p])=>caja(p,30));if(!E.length&&!excavaciones[id])continue
 const S=[...s[0].filter(v=>niveles[id]?.[clave(v)]===undefined).map(v=>[v[0]/100,plano(v)]),...(ejes[id]??[]).filter(v=>!v[6]).map(v=>[v[0]/100,plano(v)])],nuevas=S.slice(-(ejes[id]??[]).filter(v=>!v[6]).length||S.length)
 const cortes={},T=carrilesTM.filter(p=>caja(p,5))
 s[4].forEach((borde,k)=>{
  const c=[]
  for(let q=1;q<borde.length;q++){
   const x=(borde[q-1][0]+borde[q][0])*.05,z=(borde[q-1][1]+borde[q][1])*.05
   const u=borde[q][0]-borde[q-1][0],v=borde[q][1]-borde[q-1][1],L=hypot(u,v)||1
   // El que bordeaba una vía ya elevada, hundida o corrida; el que quedó en medio de una calzada; aquél cuyo andén
   // pisa un carril de TransMilenio, o una calzada junto a una vía que cambió; y el que cae en la zanja.
   const X=x-v/L*1.3,Z=z+u/L*1.3
   if(T.some(p=>cerca(p,X,Z).d<1.6)||E.some(([w,p])=>cerca(p,x,z).d<w+3)&&S.some(([w,p])=>cerca(p,X,Z).d<w-.8)||E.some(([w,p])=>cerca(p,x,z).d<w+1.5)&&!S.some(([w,p])=>cerca(p,x,z).d<w+.36)||nuevas.some(([w,p])=>cerca(p,x,z).d<w-.4)||
     [.1,.5,.9].some(t=>abierto((borde[q-1][0]+(borde[q][0]-borde[q-1][0])*t)*.1,(borde[q-1][1]+(borde[q][1]-borde[q-1][1])*t)*.1)))c.push(q)
  }
  if(c.length)cortes[k]=c
 })
 if(!Object.keys(cortes).length)continue
 const vivos=s[4].flatMap((l,k)=>l.slice(1).flatMap((b,q)=>{
  if(cortes[k]?.includes(q+1))return []
  const [x,z]=[l[q][0]*.1,l[q][1]*.1],dx=b[0]*.1-x,dz=b[1]*.1-z,L=hypot(dx,dz);return L?[[x,z,dx/L,dz/L,L]]:[]
 }))
 const x0=i*256,z0=j*256-115,huerfanos=[]
 ;(s[8]??[]).forEach(([a,b,dx,dz],k)=>{
  const X=x0+a*.01,Z=z0+b*.01,U=X+dx*.01,V=Z+dz*.01
  if(!vivos.some(([x,z,u,v,L])=>{const p=(X-x)*u+(Z-z)*v,q=(U-x)*u+(V-z)*v;return p>=0&&p<=L&&abs((Z-z)*u-(X-x)*v-2.68)<=.008&&q>=0&&q<=L&&abs((V-z)*u-(U-x)*v-2.68)<=.008}))huerfanos.push(k)
 })
 bordillos[id]=[cortes,huerfanos]
}
// Obras de TransMilenio que estructuras.py calcula con el suelo suelto y aquí ya van resueltas: [x0,z0,x1,z1].
const cajasTM=[[-110,6400,310,6700],[-330,6190,-230,6620],[1040,7040,1440,7420],[1440,7270,1850,7420],[2030,7380,2240,7660],[1484,6860,1540,7140]]
let r=`// Calle 26, de la 3 a la 30, con el intercambio de la 30 (punto 1). Lo escribe source/cruces/26.mjs: no editar a mano.
// Mismos formatos de tableros.js y desnivelesDatos.js. Metros del juego. Ejes © colaboradores de OpenStreetMap (ODbL); cotas del MDT 2025 de IDECA.
`
const lista=(n,v)=>`export const ${n}=[\n${v.map(J).join(',\n')}\n]\n`
r+=lista('tableros',tableros)+'export const reemplazos={}\n'+lista('pasos',pasos)
r+=`export const excavaciones=${J(excavaciones)}\nexport const niveles=${J(niveles)}\nexport const bordillos=${J(bordillos)}\nexport const ejes=${J(ejes).replaceAll(',null,',',,')}\n`
// Losas a ras de TransMilenio que seguían pintadas encima de la zanja, a lo largo, donde el carril ya va abajo. carrilTM.js
// quita las que coinciden con el carril hondo; éstas van corridas entre 2 y 6,5 m de él, así que se quitan por nombre.
const {calzadasDistritales}=await import('../../dist/operacionTM.js'),{calzadasFaltantes}=await import('../../dist/recorridosTM.js'),{calzadasRas,tablerosTM,pasosTM}=await import('../../dist/estructurasTM.js')
const sobreZanja=(a,b)=>{
 const L=hypot(b[0]-a[0],b[1]-a[1]),u=(b[0]-a[0])/L,v=(b[1]-a[1])/L,n=max(2,ceil(L/3));let malos=0
 for(let k=0;k<n;k++){
  const t=(k+.5)/n,x=a[0]+(b[0]-a[0])*t,z=a[1]+(b[1]-a[1])*t
  let d=Infinity
  for(const [,rs] of pasos)for(const r of rs)if(r[2]&&!r[8])for(let i=1;i<r[5].length;i++){
   const p=r[5][i-1],q=r[5][i],l=hypot(q[0]-p[0],q[1]-p[1])
   if(max(q[2],p[2])<-.6&&abs((q[0]-p[0])*u+(q[1]-p[1])*v)>.9*l&&abs(p[0]-x)<l+7&&abs(p[1]-z)<l+7)d=min(d,cerca([p,q],x,z).d)
  }
  if(d>2.05&&d<6.5)malos++
 }
 return malos>n/2
}
const calzadasTMQuitar=[]
for(const [p] of [...calzadasDistritales,...calzadasFaltantes,...calzadasRas])for(let i=1;i<p.length;i++)if(p[i][0]>-700&&p[i][0]<2400&&p[i][1]>6000&&p[i][1]<7750&&hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1])>.05&&sobreZanja(p[i-1],p[i]))calzadasTMQuitar.push(p[i-1].join()+'|'+p[i].join())
r+='// Tramos «x,z|x,z» de calzadas de TransMilenio a ras que ya van por la zanja.\nexport const calzadasTMQuitar='+J(calzadasTMQuitar)+'\n'
// Al arrimarse a una estación el bus se corre hasta 1,5 m fuera de su losa. Bahía lisa por donde de verdad pasa.
const calzadasTM=[]
{
 const {rutas}=await import('../../dist/redTM.js'),{recorridosTM}=await import('../../dist/recorridosTM.js'),{corredor,posar}=await import('../../dist/marchaTM.js')
 const enZona=([x,z],m=0)=>x>-700-m&&x<2400+m&&z>6000-m&&z<7750+m,quitar=new Set(calzadasTMQuitar),pisos=[]
 const piso=(p,w)=>{for(let i=1;i<p.length;i++)if((enZona(p[i],60)||enZona(p[i-1],60))&&!quitar.has(p[i-1].join()+'|'+p[i].join()))pisos.push([w,p[i-1],p[i]])}
 for(const t of rutas){let ini=0;for(const [fin,c] of t.tramos){piso(t.puntos.slice(ini,fin+1),c===2?3.17:1.69);ini=fin}}
 for(const [p,c] of [...calzadasDistritales,...calzadasFaltantes,...calzadasRas])piso(p,c===2?3.17:1.69)
 for(const t of [...tableros,...tablerosTM])piso(t[7],t[3])
 for(const [,rs] of [...pasos,...pasosTM])for(const q of rs)piso(q[5],q[0])
 for(let i=-3;i<=9;i++)for(let j=23;j<=30;j++){const id=i+'_'+j,s=sector(id);if(s)for(const v of [...s[0].filter(v=>v[2]!=='TransMilenio'&&niveles[id]?.[clave(v)]===undefined),...(ejes[id]??[])])piso(plano(v),v[0]/100)}
 const libre=(x,z)=>!pisos.some(([w,a,b])=>abs(a[0]-x)<hypot(b[0]-a[0],b[1]-a[1])+w&&abs(a[1]-z)<hypot(b[0]-a[0],b[1]-a[1])+w&&cerca([a,b],x,z).d<w-.05)
 for(const c of recorridosTM.map(corredor)){
  const p=[],q={};let desde=null
  for(let s=0;s<=c.largo;s+=1){
   posar(c,s,q);const fuera=enZona([q.x,q.z])&&libre(q.x,q.z)
   if(fuera)desde??=s
   if(!fuera&&desde!==null&&s-desde>5){
    const e=[];for(let t=max(0,desde-5);t<=min(c.largo,s+4);t+=3){posar(c,t,q);e.push([red(q.x,100),red(q.z,100)])}
    // Las rutas que comparten la maniobra ya la tienen.
    if(!calzadasTM.some(([o])=>cerca(o,...e[floor(e.length/2)]).d<1.2))calzadasTM.push([e,1,1])
    desde=null
   }else if(fuera&&s-desde>60)throw Error(`${c.nombre}: sin losa desde ${q.x|0},${q.z|0}`)
  }
 }
}
r+='// Bahías de TransMilenio a ras: [eje, carriles, lisa].\nexport const calzadasTM='+J(calzadasTM)+'\n'
r+='// Zonas donde esta obra reemplaza los puentes y pasos de estructurasTM.js.\nexport const cajasTM='+J(cajasTM)+'\n'
await writeFile(new URL('../../dist/cruces26.js',import.meta.url),r)
console.log({pasos:pasos.map(([n,q])=>n.slice(11)+' '+q.length).join(', '),tableros:tableros.length,bahias:calzadasTM.map(([e])=>e[0].map(round)+'→'+e.at(-1).map(round)).join(' '),losasTMQuitadas:calzadasTMQuitar.join(' '),excavaciones:Object.keys(excavaciones).length,vias:Object.values(niveles).reduce((s,o)=>s+Object.keys(o).length,0),nuevas:Object.values(ejes).flat().length,bordillos:Object.keys(bordillos).length,bytes:r.length})
