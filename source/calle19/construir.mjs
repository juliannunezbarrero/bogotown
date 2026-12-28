// node source/calle19/construir.mjs → dist/calle19Datos.js
// Edificios, jardinera, árboles, cerramientos y puestos de la Calle 19. Insumos en insumos.json: lotes y construcciones de
// Catastro (datos abiertos) y riel de OpenStreetMap (ODbL), en metros del juego. Los ejes salen de las celdas del juego.
import {readFileSync,writeFileSync,existsSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {fileURLToPath} from 'node:url'
const base=fileURLToPath(new URL('../../',import.meta.url))
const {lotes,construcciones,cerrados,riel}=JSON.parse(readFileSync(new URL('insumos.json',import.meta.url)))
const {hypot,abs,max,min,round,floor,ceil}=Math,r1=v=>round(v*10)/10,r2=v=>round(v*100)/100
const area=r=>r.reduce((s,[x,z],i)=>s+x*r[(i+1)%r.length][1]-z*r[(i+1)%r.length][0],0)/2
const centro=r=>r.reduce(([x,z],[u,v])=>[x+u/r.length,z+v/r.length],[0,0])
const celdaDe=(x,z)=>floor((x+128)/256)+'_'+floor((z+243)/256)
function dentro(x,z,r){let c=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[e,f]=r[j];if((b>z)!==(f>z)&&x<(e-a)*(z-b)/(f-b)+a)c=!c}return c}
// Quita vértices que se apartan menos de `tol` metros: el Catastro dibuja cada retranqueo de ventana.
function simple(r,tol){
 r=r.map(p=>[...p])
 for(let q=.12;;q=min(tol,q+.1)){
  for(let i=0;i<r.length&&r.length>4;){
   const a=r[(i+r.length-1)%r.length],p=r[i],b=r[(i+1)%r.length],l=hypot(b[0]-a[0],b[1]-a[1])||1e-6
   if(abs((p[0]-a[0])*(b[1]-a[1])-(p[1]-a[1])*(b[0]-a[0]))/l<q||hypot(p[0]-a[0],p[1]-a[1])<.2)r.splice(i,1);else i++
  }
  if(q>=tol)break
 }
 r=r.map(([x,z])=>[r1(x),r1(z)]);return area(r)>0?r:r.reverse()
}
// --- Edificios con fachada propia -------------------------------------------------------------------------------
// [clave de estilo, pisos, lote, cuerpo, opciones]. cuerpo: 'lote', el número de la construcción o una huella propia.
// quita: predios del juego que reemplaza. sobre: metros a los que arranca, encima de su basamento.
const pinos=[[2147,8087.5],[2160,8087.5],[2162.5,8096],[2168,8105],[2175,8111.5],[2181.5,8114.5],[2178,8120.5],[2165,8120],[2155,8115.5],[2148,8108]]
// Podio de Barichara: las dos esquinas del frente son curvas (foto de octubre de 2024 y ortofoto).
const podio=[[2133.3,8024.1],[2147.8,8022.4],[2184,8024],[2184.4,8027.8],[2208,8027.9],[2208.1,8041],[2206.6,8047.4],[2202.8,8051.6],[2197,8053.5],[2142.5,8046.2],[2137.6,8043.8],[2135.1,8039]]
const cuerpos=[
 ['baricharaBase',2,'003102036001',podio,{quita:[1143187344,2106459775],tol:.14}],
 ['barichara',19,'003102036001',0,{sobre:9.6,tol:1.6}],['barichara',19,'003102036001',4,{sobre:9.6,tol:1.6}],
 ['blanca18',18,'003102027001','lote',{quita:[1946447181],tol:1.1}],
 ['ladrillo17',17,'003102027002',0,{quita:[466129108],tol:1.3}],
 ['curva21',21,'003102027003',0,{quita:[1103914538],tol:1.3}],['curvaBase',2,'003102027003',2,{tol:.6}],
 ['pinos',25,'003109025006',pinos,{quita:[1329752847]}],['pinos',25,'003109025006',2,{tol:1.7}],['pinosBase',3,'003109025006',5,{tol:1}],['pinosBase',3,'003109025006',3,{tol:1}],
 ['obraBase',4,'003109021027','lote',{quita:[72249252],tol:.8}],['obra',24,'003109021027',2,{sobre:15,tol:.9}],['obra',13,'003109021027',1,{sobre:15,tol:.9}],
 ['vialibre',3,'003109021016',0,{quita:[1751815550],tol:.6}],['vialibre',3,'003109021016',1,{tol:.6}],
 ['cintas11',11,'003109016024',0,{quita:[365511923],tol:.8}],['aquiles',2,'003109016024',1,{tol:.5}],
 ['cintas12',12,'003109016023',0,{quita:[2220615221],tol:.8}],
 ['balcones20',19,'003102021008',0,{quita:[2220615181],tol:.9,sobre:6.6}],['balconesBase',2,'003102021008','lote',{tol:.8}],
 ['negra23',23,'003102015002',0,{quita:[2220615171],tol:.9}],['cintas9',9,'003102015002',1,{tol:.6}],['cintas9',9,'003102015002',3,{tol:.6}],
 ['oxxo',3,'003102012001','lote',{quita:[2220615168],tol:.4}],
 ['cinta3',3,'003102012002','lote',{quita:[2220377608],tol:.6}],['gris6',6,'003102012003','lote',{quita:[2220377609],tol:.6}],
 ['curvaGris',4,'003102012007','lote',{quita:[2220377613],tol:.12}],['curvaGris',4,'003102012006','lote',{quita:[2220377612],tol:.5}],
 ['curvaBeige',4,'003102006001','lote',{quita:[2220377602],tol:.12}],['blanco4',4,'003102006002','lote',{quita:[2220377603],tol:.5}],
 ['omni',2,'003109006016','lote',{quita:[2220377684],tol:.5}],
 ['culata11',11,'003109006014',0,{quita:[2220377682],tol:.8}],
 ['novena12',12,'003109001010','lote',{quita:[2220377652],tol:.8}],
 ['decima12',12,'003101026001','lote',{quita:[2220377600],tol:.6}],['negro9',9,'003101026003',0,{quita:[2220373516],tol:.7}],
 ['trece8',8,'003101015001','lote',{quita:[2220123708],tol:.5}],['trece8',8,'003101015002','lote',{quita:[2220123709],tol:.5}],
 ['ciega',5,'003101008001','lote',{quita:[2220123674],tol:.7}],['ciegaTorre',12,'003101008001',1,{sobre:15.6,tol:.8}],
 ['rojo10',10,'003101008002',0,{quita:[2220123675],tol:.8}],
 ['boveda',3,'003108002007','lote',{quita:[2220127761],tol:.4}],
 ['caracas7',7,'006104002001','lote',{quita:[2219857437],tol:.35}],['caracas6',6,'006104002002',0,{quita:[2219857438],tol:.7}],
 ['caracas10',10,'006104003001',0,{quita:[2219861509],tol:.7}],['caracas5',5,'006104003001',1,{tol:.7}],
 ['refrigera',1,'006104017001','lote',{quita:[2219857563],tol:.4}],['arco5',5,'006104017002','lote',{quita:[2219857564],tol:.4}],
 ['frio3',3,'006104018001','lote',{quita:[2219857580],tol:.35}],['azul5',5,'006104010008','lote',{quita:[2219857521],tol:.4}],
 ['astoria8',8,'006106020039','lote',{quita:[2218898968],tol:.6}],
 ['astoriaBase',5,'006107002006','lote',{quita:[2218571277],tol:.6}],['astoriaOro',17,'006107002006',1,{sobre:15.6,tol:1.1}],['astoriaGris',17,'006107002006',0,{sobre:15.6,tol:1.3}],
 ['esquina27',3,'006107011008',0,{quita:[2218235418],tol:.35}],
 ['midpoint',4,'006211009001','lote',{quita:[2217158184],tol:.5}],
]
let serie=4190000000
const preparados=cuerpos.map(([clave,pisos,lote,parte,{quita=[],sobre=0,tol=.4}={}])=>{
 const cruda=Array.isArray(parte)?parte:parte==='lote'?lotes[lote]:construcciones[lote][parte][1],r=simple(cruda,tol),[x,z]=centro(r)
 return {clave,pisos,lote,quita,sobre,r,x,z,id:quita[0]??++serie,uso:pisos>4?1:2}
})
const edificios={}
for(const l of preparados){
 const med=[]
 l.r.forEach((a,i)=>{
  const b=l.r[(i+1)%l.r.length],q=hypot(b[0]-a[0],b[1]-a[1]),x=(a[0]+b[0])/2+(b[1]-a[1])/q*.8,z=(a[1]+b[1])/2-(b[0]-a[0])/q*.8
  if(preparados.some(o=>o!==l&&o.sobre<=l.sobre&&(o.sobre||!l.sobre)&&o.pisos>=l.pisos-1&&dentro(x,z,o.r)))med.push(i)
 })
 ;(edificios[celdaDe(l.x,l.z)]??=[]).push([l.id,l.quita,l.pisos,l.uso,l.r,med,l.clave,l.sobre])
}
// --- Ejes de la avenida ------------------------------------------------------------------------------------------
const segs=[],calles=[],vistas=new Set()
for(let i=-5;i<=9;i++)for(let j=28;j<=32;j++){
 const f=['urbana/','norte/',''].map(c=>`${base}dist/ciudad/${c}${i}_${j}.bin`).find(existsSync);if(!f)continue
 const d=JSON.parse(gunzipSync(readFileSync(f)))
 for(const v of d[0])for(let k=1;k<v[3].length;k++){
  const [a,b]=[v[3][k-1],v[3][k]].map(p=>p.map(q=>q/10)),w=v[0]/100
  if(v[2]==='Avenida Calle 19')segs.push([a,b,w])
  const m=[(a[0]+b[0])/2,(a[1]+b[1])/2],clave=[...a,...b].join()
  if(vistas.has(clave)||!preparados.some(l=>hypot(l.x-m[0],l.z-m[1])<hypot(b[0]-a[0],b[1]-a[1])/2+70))continue
  vistas.add(clave);calles.push([...a.map(r1),...b.map(r1),r2(w),v[2]==='Avenida Calle 19'?1:0])
 }
}
// Cortes de las dos calzadas en x: [z, medio ancho] de la norte y de la sur.
function corte(x){
 const l=[]
 for(const [a,b,w] of segs){if((a[0]-x)*(b[0]-x)>0||abs(a[0]-b[0])<.5)continue;const z=a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0]);if(!l.some(q=>abs(q[0]-z)<3))l.push([z,w])}
 return l.sort((a,b)=>a[0]-b[0])
}
// --- Jardinera del separador, de la Trece a la Tercera (en la foto termina antes de cada cebra) --------------------
const tramos=[[1165,1255],[1290,1378],[1592,1666],[1702,1752],[1798,1940],[1972,2118],[2145,2190]]
const jardineras=[]
for(const [x0,x1] of tramos){
 const n=round((x1-x0)/6),l=[]
 for(let i=0;i<=n;i++){
  const x=x0+(x1-x0)*i/n,c=corte(x);if(c.length<2)continue
  const a=c[0][0]+c[0][1]+.75,b=c.at(-1)[0]-c.at(-1)[1]-.75
  if(b-a<1.1){if(l.length>1)jardineras.push(l.splice(0));l.length=0;continue}
  l.push([r2(x),r2(a),r2(b)])
 }
 if(l.length>1)jardineras.push(l)
}
// --- Árboles, leídos uno por uno en la ortofoto oficial de 2025: [x, alto] por fila ------------------------------------
const filas={
 N:[[934,9],[942,9],[1175,8],[1186,7],[1200,5],[1248,6],[1299,6],[1315,7],[1343,6],[1356,6],[1372,7],[1414,5],[1548,8],[1587,6],[1603,6],[1633,5],[1650,5],[1667,6],[1709,7],[1738,6],[1800,14],[1809,9],[1820,12],[1842,7],[1861,13],
  [1970,14],[1991,8],[2001,8],[2011,8],[2021,12],[2031,12],[2041,14],[2058,12],[2067,11],[2087,14],[2096,11],[2106,14],[2116,12],[2137,12],[2160,8],[2178,10],[2196,14],
  [195,9],[209,9],[237,9],[258,14],[272,8],[287,5],[302,13],[317,9],[336,14],[355,9],[369,11],[394,7],[436,5],[450,8],[456,8],[472,6],[483,5],[494,6],[500,6],[620,4],[642,5]],
 M:[[-59,6],[-45,6],[-22,9],[9,6],[17,8],[33,8],[42,6],[94,5],[150,8],[161,10],[169,6],[198,10],[209,11],[219,9],[237,5],[247,6],[278,9],[294,8],[306,8],[325,8],[341,9],[353,9],[368,10],[387,8],[395,8],
  [403,8],[416,8],[431,9],[447,8],[462,9],[476,8],[490,7],[506,13],[553,11],[569,11],[594,11],[623,13],[647,13],[659,10],[675,11],[694,11],[716,11],[737,10],[797,11],[825,9],[840,9],[862,8],[884,11],[894,8],
  [903,8],[919,7],[984,7],[994,7],[1003,6],[1027,11],[1034,11],[1045,11],[1058,8],[1069,12],...[1170,1176,1184,1191,1198,1205,1212,1220,1228,1237,1242,1249,1294,1302,1309,1316,1323,1333,1341,1348,1356,1364,1371].map(x=>[x,6]),
  [1405,5],[1412,5],...[1592,1600,1607,1615.5,1622.5,1630,1638,1646,1654,1662,1716,1726].map(x=>[x,6]),[1734,5],[1744,5],[1807,6],[1815,7],[1822,7],[1833,14],[1845,9],[1853,6],[1862,6],[1891,13],
  [1919,6],[1929,5],[1934,5],[2023,6],[2034,9],[2047,9],[2069,13],[2084,13],[2096,13],[2112,14],[2155,9],[2162,10],[2175,7],[2186,7]],
 S:[[128,9],[148,8],[159,6],[272,9],[281,9],[297,9],[303,8],[326,11],[350,12],[365,11],[378,10],[391,11],[419,11],[428,11],[445,10],[452,11],[472,10],[490,11],[501,8],[572,8],[581,9],[590,7],[636,6],[681,9],[692,9],[791,7],[850,6],[866,6],[878,6],[931,9],
  [1172,6],[1185,6],[1229,9],[1239,8],[1285,6],[1309,6],[1331,17],[1520,6],[1534,7],[1548,7],[1560,6],[1595,6],[1603,6],[1636,5],[1648,5],[1667,6],[1717,6],[1732,6],[1752,6],[1793,12],[1806,13],[1817,10],[1847,10],[1867,12],[1876,14],[1897,10],
  [1975,9],[1982,14],[1994,12],[2001,9],[2044,8],[2077,13],[2088,9],[2100,10],[2112,13],[2121,11],[2143,13],[2161,13],[2172,13],[2183,10]]
}
const arboles={}
let n=0
for(const [fila,l] of Object.entries(filas))for(const [x,h] of l){
 const c=corte(x);if(c.length<2){console.log('sin eje',fila,x);continue}
 const [a,w]=c[0],[b,v]=c.at(-1),z=fila==='N'?a-w-1.15:fila==='S'?b+v+1.15:(a+w+b-v)/2+(n%3-1)*.35;n++
 if(preparados.some(p=>dentro(x,z,p.r)))continue
 ;(arboles[celdaDe(x,z)]??=[]).push([r1(x),r1(z),h,h>8?n%3:n%2?4:1])
}
// Lote enmontado de la 17 y patios de la Presentación.
const enmontado=simple(cerrados['006104028001'],.5)
for(let i=0;i<14;i++){const x=674+i%5*8+i%3,z=7897+floor(i/5)*14+i%2*4;if(dentro(x,z,enmontado))(arboles[celdaDe(x,z)]??=[]).push([x,z,5+i*7%5,i%3])}
// Franja para quitar los árboles viejos de la avenida: x, borde norte y borde sur.
const franja=[];for(let x=-60;x<=2200;x+=10){const c=corte(x);if(c.length>1)franja.push([x,r1(c[0][0]-c[0][1]-3.4),r1(c.at(-1)[0]+c.at(-1)[1]+3.4)])}
// --- Colegio de la Presentación: claustros [borde afuera, borde patio, alto, pisos], alas [cuatro esquinas, alto, pisos]
// Trazados sobre la ortofoto de 2025; el contorno coincide con las construcciones de Catastro.
const pabellones={claustros:[
 [[[460.6,7883.6],[512.2,7890.8],[497.7,7959.1],[450.9,7954.4]],[[469.5,7898.2],[493.8,7899.7],[488.3,7945.8],[464,7942.7]],11.4,3],
 [[[509.7,7910.7],[540.6,7915.4],[535.6,7963.5],[499.2,7959.1]],[[517.5,7925.5],[528.4,7926.8],[523.6,7952.5],[513,7951]],8.2,2]],
 alas:[[[[447.5,7853],[457,7855],[443,7946.5],[433.5,7945]],7.6,2],[[[464,7861.9],[494.5,7865.3],[493.3,7878.3],[462.2,7875]],5,1]]}
// --- Cerramientos: [puntos, alto, color, mural] ----------------------------------------------------------------------
const obra=simple(cerrados['003109012001'],.6),palo=[[-163.5,7708.4],[-140,7713],[-113.5,7718.4]],tri=simple(cerrados['006204007006'],.6)
const lado=(r,f)=>{const q=r.map((p,i)=>[p,r[(i+1)%r.length]]).filter(f);return q}
const muros=[
 [[[170.5,7780],[253,7798],[292,7807],[360,7821.4],[415,7833.4],[488,7849.8],[526,7857.6]],2.9,'#b9a98c',2],
 [[[534,7860],[548,7895],[566,7944],[572,7975]],2.7,'#a5583f',0],
 ...lado(obra,([a,b])=>hypot(a[0]-b[0],a[1]-b[1])>1.5).map(l=>[l,2.4,'#3c8f76',1]),
 ...lado(enmontado,([a,b])=>(a[1]+b[1])/2<7925&&hypot(a[0]-b[0],a[1]-b[1])>1.5).map(l=>[l,2.6,'#a08c76',1]),
 [[[513,7813.6],[379,7784.6]],2.3,'#9a9488',1],
 [palo,3,'#d9d6cb',1],
 ...lado(tri,([a,b])=>hypot(a[0]-b[0],a[1]-b[1])>4).map(l=>[l,2.5,'#8fa0a3',2]),
]
// --- Puestos y gente ------------------------------------------------------------------------------------------------
// Donde los hay en las fotos: esquinas de la Tercera, la Cuarta, la Séptima, la Octava, la Novena, la Décima y la Trece.
const predios=[];for(let i=-2;i<=9;i++)for(let j=29;j<=32;j++){const f=['urbana/','norte/',''].map(c=>`${base}dist/ciudad/${c}${i}_${j}.bin`).find(existsSync);if(f)for(const q of JSON.parse(gunzipSync(readFileSync(f)))[1])predios.push(q[3].map(e=>e.map(v=>v/10)))}
const enPredio=(x,z,m)=>[...predios,...preparados.map(l=>l.r)].some(r=>[[0,0],[m,0],[-m,0],[0,m],[0,-m]].some(([a,b])=>dentro(x+a,z+b,r)))
const todosArboles=Object.values(arboles).flat(),puestos=[],rutas=[]
for(const [x,f] of [[2163,'N'],[2150,'N'],[2121,'N'],[2036,'N'],[2072,'S'],[1757,'N'],[1746,'N'],[1759,'S'],[1747,'S'],[1739,'S'],[1725,'S'],[1809,'S'],[1658,'N'],[1641,'N'],[1660,'S'],[1642,'S'],[1593,'N'],[1555,'N'],[1543,'N'],[1590,'S'],[1553,'S'],[1505,'N'],[1513,'N'],[1521,'N'],[1254,'S'],[1244,'S'],[1254,'N'],[1212,'N'],[1311,'S']]){
 const c=corte(x);if(c.length<2){console.log('puesto sin eje',x);continue}
 for(const q of [0,2,-2,4,-4]){const X=x+q,k=corte(X);if(k.length<2)continue
  const z=f==='N'?k[0][0]-k[0][1]-1.55:k.at(-1)[0]+k.at(-1)[1]+1.55
  if(todosArboles.some(a=>hypot(a[0]-X,a[1]-z)<2.1)||enPredio(X,z+(f==='N'?-1:1)*1.4,.6)||puestos.some(p=>hypot(p[0]-X,p[1]-z)<5))continue
  puestos.push([r1(X),r1(z),f==='N'?0:1]);break}
}
for(const f of ['N','S'])for(let x=940;x<2200;x+=37){
 const L=26+x%19,p=X=>{const k=corte(X);return k.length<2?null:[X,f==='N'?k[0][0]-k[0][1]-3:k.at(-1)[0]+k.at(-1)[1]+3]}
 const a=p(x),b=p(x+L);if(!a||!b)continue
 let bien=true;for(let q=0;q<=L;q+=1.5){const X=x+q,z=a[1]+(b[1]-a[1])*q/L,k=corte(X);if(k.length<2||enPredio(X,z,.45)||segsCruce(X,z)||todosArboles.some(t=>hypot(t[0]-X,t[1]-z)<.8)||puestos.some(t=>hypot(t[0]-X,t[1]-z)<1.35)){bien=false;break}}
 if(bien)rutas.push([...a.map(r1),...b.map(r1)])
}
function segsCruce(x,z){return calles.some(([a,b,c,e,w,m])=>{if(m)return false;const u=c-a,v=e-b,t=max(0,min(1,((x-a)*u+(z-b)*v)/(u*u+v*v||1)));return hypot(x-a-t*u,z-b-t*v)<w+.6})}
const j=v=>JSON.stringify(v)
writeFileSync(base+'dist/calle19Gente.js',`// Lo escribe source/calle19/construir.mjs: no editar aquí. Puestos y gente de la Calle 19, de la Tercera a la Trece, donde
// se ven en las fotos de 2024 y 2025; el sitio exacto es supuesto. Los modelos y los topes son de vendedores.js.
const {PI}=Math
// El respaldo va hacia la calzada y el frente hacia las vitrinas.
export const puestos19=${j(puestos)}
 .map(([x,z,sur],i)=>({x,z,fija:sur?PI:0,cat:i%5===4?'parque':'comercial',peso:4}))
const pasan=['oficina06','mujer05','oficinaf04','hombre03','mujer09','hombre12','mujer08','hombre04']
export const gente19=${j(rutas)}
 .map((r,i)=>{const ruta=i%2?[r[2],r[3],r[0],r[1]]:r;return {x:ruta[0],z:ruta[1],a:0,modelo:pasan[i%8],ruta}})
`)
writeFileSync(base+'dist/calle19Datos.js',`// Lo escribe source/calle19/construir.mjs: no editar aquí. Metros del juego.
// Cuerpos por celda: [predio, predios que reemplaza, pisos, uso, huella, medianeras, estilo, metros a los que arranca].
export const edificios={
${Object.entries(edificios).map(([c,l])=>` '${c}':[\n${l.map(f=>'  '+j(f)).join(',\n')}\n ]`).join(',\n')}
}
// Vías junto a esos predios: [x, z, X, Z, medio ancho, es la 19].
export const calles=${j(calles)}
// Jardinera del separador, por tramos: [x, borde norte, borde sur].
export const jardineras=${j(jardineras)}
// Árboles por celda: [x, z, alto, especie]; y la franja donde reemplazan a los viejos: [x, norte, sur].
export const arboles=${j(arboles)}
export const franja=${j(franja)}
// Muros: [puntos, alto, color, cuánto mural].
export const muros=${j(muros)}
export const pabellones=${j(pabellones)}
export const obra=${j(obra)}
export const enmontado=${j(enmontado)}
export const riel=${j(riel.map(p=>p.map(r1)))}
`)
console.log(puestos.length,'puestos,',rutas.length,'recorridos');console.log(preparados.length,'cuerpos en',Object.keys(edificios).join(' '),'·',jardineras.length,'jardineras, ancho',jardineras.map(l=>r1(l.reduce((s,p)=>s+p[2]-p[1],0)/l.length)).join(' '),'·',n,'árboles ·',calles.length,'tramos de vía')
