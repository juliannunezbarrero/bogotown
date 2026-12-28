// node source/calle34/construir.mjs → dist/calle34Datos.js y dist/calle34Gente.js
// Edificios, casas inglesas, separador, árboles, materas, muros y puestos de la Calle 34. Insumos en insumos.json: lotes y
// construcciones de Catastro (datos abiertos) y árboles leídos en la ortofoto de 2025. Los ejes salen de las celdas del juego.
import {readFileSync,writeFileSync,existsSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {fileURLToPath} from 'node:url'
const base=fileURLToPath(new URL('../../',import.meta.url))
const {lotes,construcciones,arboles:vistos}=JSON.parse(readFileSync(new URL('insumos.json',import.meta.url)))
const {hypot,abs,max,min,round,floor,ceil,atan2}=Math,r1=v=>round(v*10)/10,r2=v=>round(v*100)/100
const area=r=>r.reduce((s,[x,z],i)=>s+x*r[(i+1)%r.length][1]-z*r[(i+1)%r.length][0],0)/2
const centro=r=>r.reduce(([x,z],[u,v])=>[x+u/r.length,z+v/r.length],[0,0])
const celdaDe=(x,z)=>floor((x+128)/256)+'_'+floor((z+243)/256)
const dentro=(x,z,r)=>{let c=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[e,f]=r[j];if((b>z)!==(f>z)&&x<(e-a)*(z-b)/(f-b)+a)c=!c}return c}
const aSegmento=(x,z,[a,b],[c,e])=>{const u=c-a,v=e-b,t=max(0,min(1,((x-a)*u+(z-b)*v)/(u*u+v*v||1)));return [hypot(x-a-t*u,z-b-t*v),a+t*u,b+t*v]}
// Quita vértices que se apartan menos de `tol` metros.
function simple(r,tol){
 r=r.map(p=>[...p])
 for(let q=min(.12,tol);;q=min(tol,q+.1)){
  for(let i=0;i<r.length&&r.length>4;){
   const a=r[(i+r.length-1)%r.length],p=r[i],b=r[(i+1)%r.length],l=hypot(b[0]-a[0],b[1]-a[1])||1e-6
   if(abs((p[0]-a[0])*(b[1]-a[1])-(p[1]-a[1])*(b[0]-a[0]))/l<q||hypot(p[0]-a[0],p[1]-a[1])<.2)r.splice(i,1);else i++
  }
  if(q>=tol)break
 }
 r=r.map(([x,z])=>[r1(x),r1(z)]);return area(r)>0?r:r.reverse()
}
// --- Celdas del juego ---------------------------------------------------------------------------------------------
const predios=[],arbolesJuego=[],postes=[],canchas=[],segs=[],eje=[],vistas=new Set()
for(let i=-1;i<=7;i++)for(let j=24;j<=26;j++){
 const f=['urbana/','norte/',''].map(c=>`${base}dist/ciudad/${c}${i}_${j}.bin`).find(existsSync);if(!f)continue
 const d=JSON.parse(gunzipSync(readFileSync(f))),c=i+'_'+j
 for(const p of d[1])predios.push([p[0],p[1],p[3].map(q=>q.map(v=>v/10)),c])
 for(const a of d[3])arbolesJuego.push([a[0]/10,a[1]/10])
 for(const [t,r] of d[2])if(t===4)canchas.push(r.map(q=>q.map(v=>v/10)))
 for(const q of d[5])postes.push([q[1]/10,q[2]/10])
 for(const v of d[0])for(let k=1;k<v[3].length;k++){
  const [a,b]=[v[3][k-1],v[3][k]].map(p=>p.map(q=>q/10)),clave=[...a,...b].join();if(vistas.has(clave))continue
  vistas.add(clave);const s=[a,b,v[0]/100,/^(Avenida Calle 34|Diagonal 34)$/.test(v[2]),/^(Avenida Carrera (7|13|14)|Avenida Calle 2[56]|Avenida Caracas|Transversal 28A)$/.test(v[2])];segs.push(s);if(v[2]==='Avenida Calle 34')eje.push(s)
 }
}
const aVia=(x,z,f=()=>true)=>segs.reduce((m,s)=>f(s)?min(m,aSegmento(x,z,s[0],s[1])[0]-s[2]):m,99)
// Cortes de las dos calzadas en x: [z del eje, medio ancho medido sobre la vertical].
function corte(x){
 const l=[]
 for(const [a,b,w] of eje){if((a[0]-x)*(b[0]-x)>0||abs(a[0]-b[0])<.5)continue;const m=(b[1]-a[1])/(b[0]-a[0]),z=a[1]+m*(x-a[0]);if(!l.some(q=>abs(q[0]-z)<2.5))l.push([z,w*hypot(1,m),hypot(1,m)])}
 return l.sort((a,b)=>a[0]-b[0])
}
// --- Edificios con fachada propia -------------------------------------------------------------------------------------
// [estilo, pisos, lote, cuerpo, opciones]. cuerpo: 'lote', números de la construcción o huella propia.
// quita: predios del juego que reemplaza. sobre: metros a los que arranca, encima de su basamento.
const cuerpos=[
 // La Merced
 ['m34ips',2,'103003016',1,{quita:[2220348949],tol:.16}],
 ['m34valle',2,'103006008','lote',{quita:[2220348970],tol:.9}],
 // Séptima
 ['m34piedra',6,'103003010',2,{quita:[2220348943],tol:.9}],['m34ala',3,'103003010',6,{tol:.6}],['m34ala',4,'103003010',1,{tol:.6}],
 ['m34grafiti',3,'101016024',1,{quita:[2220099080],tol:.6}],
 ['m34tabaco',22,'108009017',8,{quita:[2220099141],tol:.9}],['m34tabacoBase',4,'108009017',3,{tol:.9}],['m34tabaco',13,'108009017',7,{tol:.9}],
 // Trece
 ['m34torre',23,'108009030',4,{quita:[2220099151],tol:.9}],['m34torreBase',5,'108009030',2,{tol:1}],
 ['m34carros',4,'101016026',0,{quita:[2220099081],tol:.8}],['m34carros',4,'101016026',1,{tol:.9}],['m34vitrina',2,'101016026',2,{tol:.6}],
 ['m34deco',2,'108001020',0,{quita:[2220099099],tol:.25}],['m34deco',2,'108001021',0,{quita:[2220099100],tol:.5}],
 ['m34balcon',5,'108001019',2,{quita:[2220099098],tol:.6}],['m34balcon',5,'108001018',0,{quita:[2220099097],tol:.6}],
 // Caracas
 ['m34campo',6,'101005003',1,{quita:[2219832944],tol:.6}],['m34esquina',3,'101005002',1,{quita:[2219832943],tol:.7}],['m34esquina',2,'101005002',2,{tol:.7}],
 ['m34bodega',2,'108001012','lote',{quita:[2219832951],tol:.5}],
 // De la Caracas a la 16
 ['m34profa',4,'104003003',1,{quita:[2219832834],tol:.5}],['m34profa',4,'104003003',2,{tol:.5}],
 ['m34castillo',2,'104009002',1,{quita:[2219832885],tol:1}],
 ['m34coruni',5,'104009003',0,{quita:[2219832886],tol:.7}],['m34coruni',5,'104009003',2,{tol:.7}],
 ['m34naranja',7,'104010015',3,{quita:[2219832910],tol:1}],['m34naranjaBase',1,'104010015',0,{tol:.8}],
 // De la 18 a la 24
 ['m34kardonal',6,'104033011',9,{quita:[2219529833],tol:.5}],['m34kardonal',4,'104033011',7,{tol:2.6}],
 ['m34mostaza',5,'104037010',2,{quita:[2219210352],tol:.5}],['m34mostaza',4,'104037010',6,{tol:.7}],
 ['m34marcos',4,'104042021',3,{quita:[2219210361],tol:.6}],
 ['m34ladrillo',4,'104042012',0,{quita:[2219210359],tol:.6}],
 ['m34alta',17,'104042022',4,{quita:[2219210362],tol:.6}],['m34altaBase',4,'104042022',3,{tol:.8}],['m34altaBase',3,'104042022',1,{tol:.8}],
 ['m34hotel',5,'101027001',1,{quita:[2219210328],tol:1.1}],
 ['m34morada',3,'101027002',0,{quita:[2219210329],tol:.7}],
 ['m34local',2,'104048001',4,{quita:[2219214407,2219214408],tol:.5}],['m34local',1,'104048001',3,{tol:.5}],
 // De la 28 a la 26
 ['m34concejo',5,'107014004',4,{quita:[2218878554],tol:.8}],
 ['m34viejo',4,'107006008',7,{quita:[2218874475,2218874476,2218874477,2218874478,2218874479],tol:.8}],['m34viejo',3,'107006008',6,{tol:.8}],['m34viejo',3,'107006008',1,{tol:.8}],
 ['m34viejo',5,'107006008',10,{tol:.8}],['m34viejo',4,'107006008',11,{tol:1.2}],
 ['m34inpec',7,'106011002',4,{quita:[2218878532],tol:.5}],['m34inpec',5,'106011002',9,{tol:.5}],
 ['m34taller',2,'106011003',1,{quita:[2218878533],tol:.5}],['m34taller',2,'106011003',0,{tol:.4}],
 ['m34americas',14,'101012004',0,{quita:[2218550798],tol:.9}],['m34americasBase',2,'101012004',2,{tol:.9}],
 ['m34negra',3,'101012005',1,{quita:[2218550799],tol:.7}],
]
let serie=4190000200
const preparados=cuerpos.map(([clave,pisos,lote,parte,{quita=[],sobre=0,tol=.4}={}])=>{
 const cruda=parte==='lote'?lotes[lote]:construcciones[lote][parte][1],r=simple(cruda,tol),[x,z]=centro(r)
 // Un vértice sobre el borde de la avenida se recoge hacia el centro del lote.
 for(const p of r)for(let i=0;i<30&&aVia(...p,s=>s[3])<.6;i++){const l=hypot(x-p[0],z-p[1]);p[0]=r1(p[0]+(x-p[0])/l*.25);p[1]=r1(p[1]+(z-p[1])/l*.25)}
 return {clave,pisos,lote,quita,sobre,r,x,z,id:quita[0]??++serie,uso:pisos>4?1:2}
})
const edificios={}
for(const l of preparados){
 const med=[]
 l.r.forEach((a,i)=>{
  const b=l.r[(i+1)%l.r.length],q=hypot(b[0]-a[0],b[1]-a[1]),x=(a[0]+b[0])/2+(b[1]-a[1])/q*.8,z=(a[1]+b[1])/2-(b[0]-a[0])/q*.8
  if(preparados.some(o=>o!==l&&o.pisos>=l.pisos-1&&dentro(x,z,o.r)))med.push(i)
 })
 ;(edificios[celdaDe(l.x,l.z)]??=[]).push([l.id,l.quita,l.pisos,l.uso,l.r,med,l.clave,l.sobre])
}
const reemplazados=new Set(preparados.flatMap(l=>l.quita))
// --- Casas inglesas: la ficha que pide casa() de quintaCamacho.js --------------------------------------------------------
// predio: [familia y antejardín, muro]. El retiro se mide hasta el andén de la calle más cercana.
const inglesas={2220348929:'Qr',2220348975:'Hr',2220348951:'Qr',2220348953:'Fr',2220348971:'Td',2219832884:'Cr',2219832905:'Qr'}
const fichas={}
for(const [id,pisos,cruda,c] of predios)if(inglesas[id]){
 // Con menos quiebres salen los cuatro faldones y sobra la mitad de los muros; el choque sigue la huella del mapa.
 const r=simple(cruda,.9),n=r.length,tapa=[],F=[]
 r.forEach((a,i)=>{
  const b=r[(i+1)%n],L=hypot(b[0]-a[0],b[1]-a[1])||1e-6,u=[(b[1]-a[1])/L,-(b[0]-a[0])/L],m=[(a[0]+b[0])/2,(a[1]+b[1])/2],q=[m[0]+u[0]*.6,m[1]+u[1]*.6]
  const v=predios.find(p=>p[0]!==id&&dentro(...q,p[2]));tapa.push(v?min(9,round(v[1])):0)
  if(v||L<4)return
  // Distancia al borde de la calzada mirando de frente.
  let D=99;for(let t=.5;t<16;t+=.25)if(aVia(m[0]+u[0]*t,m[1]+u[1]*t)<0){D=t;break}
  // Y nada de otro predio en medio.
  for(let t=1;t<D;t+=1)if(predios.some(p=>p[0]!==id&&dentro(m[0]+u[0]*t,m[1]+u[1]*t,p[2])))D=99
  if(D<16)F.push([i,D,L,aVia(m[0]+u[0]*D,m[1]+u[1]*D,s=>s[3])<1.5])
 })
 F.sort((a,b)=>b[3]-a[3]||b[2]-a[2]||a[1]-b[1])
 ;(fichas[c]??={})[id]=[inglesas[id],tapa.join(''),F.slice(0,2).map(([i,D])=>[i,round(max(0,min(5,D-2.75))*10)]),r]
}
// --- Vías junto a los edificios -------------------------------------------------------------------------------------------
const calles=[]
for(const [a,b,w,es,mayor] of segs){
 const m=[(a[0]+b[0])/2,(a[1]+b[1])/2];if(!preparados.some(l=>hypot(l.x-m[0],l.z-m[1])<hypot(b[0]-a[0],b[1]-a[1])/2+60))continue
 calles.push([...a.map(r1),...b.map(r1),r2(w),es||mayor?1:0])
}
// La Caracas no viene como vía en la celda (obra del metro y TransMilenio): eje leído en la ortofoto.
calles.push([1085,6120,1103,6280,8,1])
// --- Separador: termina antes de cada cebra (ortofoto de 2025). Clase: 0 adoquín, 1 pasto a ras, 2 pasto sobre murete ---------
const tramos=[[190.5,334,2],[366,380,1],[424,474,1],[498,546,1],[570,622,0],[652,777,0],[812,880,0],[908,976,0],[1006,1058,1],[1424,1441,1],[1453,1486,1]]
const separador=[]
for(const [x0,x1,clase] of tramos){
 const n=max(2,round((x1-x0)/6)),l=[]
 for(let i=0;i<=n;i++){
  const x=x0+(x1-x0)*i/n,c=corte(x);if(c.length<2){console.log('sin dos calzadas',x);continue}
  // Donde se abren, junto a la Caracas, lo llena. Las calzadas del juego son más anchas que las reales: el separador deja 2,85 m del eje a cada lado para dos carriles.
  const [a,,q]=c[0],[b]=c.at(-1),m=(a+b)/2,w=max(.75,min(2.3,(b-a)/q-5.7),(b-a)/q-7.1)*q/2;l.push([r2(x),r2(m-w),r2(m+w)])
 }
 separador.push([clase,l])
}
// Ejes de las dos calzadas cada seis metros, de la 28 a la Caracas: entre ellos se quita el separador viejo, que montaba su losa
// de 2,57 m en el carril, y se pavimentan los cruces.
const franja=[];for(let x=192;x<=1056;x+=6){const c=corte(x);if(c.length>1)franja.push([x,r2(c[0][0]),r2(c.at(-1)[0]),r2(c[0][1])])}
const enSeparador=(x,z,g=0)=>separador.some(([,l])=>x>l[0][0]-1&&x<l.at(-1)[0]+1&&(()=>{const i=max(1,l.findIndex(p=>p[0]>=x)),[a,n,s]=l[i-1],[b,N,S]=l[i],t=max(0,min(1,(x-a)/(b-a)));return z>n+(N-n)*t-g&&z<s+(S-s)*t+g})())
// --- Árboles ---------------------------------------------------------------------------------------------------------------
// Copa sobre la avenida: el tronco va al separador o al andén, lo que quede más cerca. En el parque, donde se vio.
const parque=[[785,6187],[861,6163],[878,6236],[803,6258]]
const enPredio=(x,z,g)=>[...predios.filter(p=>!reemplazados.has(p[0])).map(p=>p[2]),...preparados.map(l=>l.r)].some(r=>[[0,0],[g,0],[-g,0],[0,g],[0,-g]].some(([a,b])=>dentro(x+a,z+b,r)))
const arboles={},puestos=[]
let movidos=0,fuera=0
for(const [x0,z0,r] of vistos.sort((a,b)=>b[2]-a[2])){
 let x=x0,z=z0
 if(aVia(x,z)<.7){
  const op=[];const c=corte(x)
  for(const [,l] of separador)for(let i=1;i<l.length;i++){const p=aSegmento(x,z,[l[i-1][0],(l[i-1][1]+l[i-1][2])/2],[l[i][0],(l[i][1]+l[i][2])/2]);op.push(p)}
  for(const s of segs)for(const lado of [-1,1]){const L=hypot(s[1][0]-s[0][0],s[1][1]-s[0][1]),u=-(s[1][1]-s[0][1])/L*(s[2]+.95)*lado,v=(s[1][0]-s[0][0])/L*(s[2]+.95)*lado,p=aSegmento(x,z,[s[0][0]+u,s[0][1]+v],[s[1][0]+u,s[1][1]+v]);if(aVia(p[1],p[2])>.6)op.push(p)}
  op.sort((a,b)=>a[0]-b[0]);if(!op.length||op[0][0]>5.5){fuera++;continue}
  ;[,x,z]=op[0];movidos++;void c
 }
 const enP=dentro(x,z,parque)
 if(enPredio(x,z,.5)||puestos.some(p=>hypot(p[0]-x,p[1]-z)<(enP?3.4:3.2))){fuera++;continue}
 if(!enP&&!enSeparador(x,z)&&arbolesJuego.some(a=>hypot(a[0]-x,a[1]-z)<2.8)){fuera++;continue}
 // En el parque sobran los arbustos: a media distancia pesan como un árbol.
 if(canchas.some(c=>[[0,0],[.8,0],[-.8,0],[0,.8],[0,-.8]].some(([a,b])=>dentro(x+a,z+b,c)))){fuera++;continue}
 if(enP&&r<2.6){fuera++;continue}
 if(postes.some(p=>hypot(p[0]-x,p[1]-z)<1.1)){fuera++;continue}
 // En el parque se mezclan urapanes altos con pinos y arbustos de abajo.
 const h=enP?min(17,7+r*1.35):min(15,3.6+r*1.75);puestos.push([x,z]);(arboles[celdaDe(x,z)]??=[]).push([r1(x),r1(z),r1(h),enP&&r<3.2?1:puestos.length%3])
}
// --- Materas de concreto -----------------------------------------------------------------------------------------------------
// Grandes, en los andenes de la 15 a la 19; chicas y seguidas, en la curva de La Merced. [x, z, giro, largo].
const materas={}
const todos=Object.values(arboles).flat()
function poner(x,z,g,largo,aire){
 if(aVia(x,z)<.45||enPredio(x,z,.6)||postes.some(p=>hypot(p[0]-x,p[1]-z)<largo/2+.6)||[...todos,...arbolesJuego].some(a=>hypot(a[0]-x,a[1]-z)<aire))return
 for(const t of [-1,1])if(aVia(x+Math.cos(g)*largo/2*t,z+Math.sin(g)*largo/2*t)<.35)return
 ;(materas[celdaDe(x,z)]??=[]).push([r1(x),r1(z),r2(g),largo])
}
for(const [a,b,w] of eje){
 const L=hypot(b[0]-a[0],b[1]-a[1]),u=[(b[0]-a[0])/L,(b[1]-a[1])/L],g=atan2(u[1],u[0]),m=(a[0]+b[0])/2;if(m<640||m>985)continue
 for(let t=6;t<L-4;t+=12.5)for(const s of [-1,1])poner(a[0]+u[0]*t-u[1]*(w+1)*s,a[1]+u[1]*t+u[0]*(w+1)*s,g,2.5,1.9)
}
for(const [a,b,w,es] of segs)if(es&&min(a[0],b[0])>1500&&max(a[0],b[0])<1612){
 const L=hypot(b[0]-a[0],b[1]-a[1]),u=[(b[0]-a[0])/L,(b[1]-a[1])/L],g=atan2(u[1],u[0])
 for(let t=.6;t<L;t+=2)for(const s of [-1,1]){const x=a[0]+u[0]*t-u[1]*(w+.8)*s,z=a[1]+u[1]*t+u[0]*(w+.8)*s;if(s>0&&x>1536)continue;poner(x,z,g,1,.9)}
}
// --- Muros: [puntos, alto, color, faja] ---------------------------------------------------------------------------------------
const muros=[
 [[[1190.5,6198.4],[1198.6,6198.9]],2.5,'#2c3f63','#e0a526'],[[[1203.8,6199.2],[1207.6,6199.4]],2.5,'#2c3f63','#e0a526'],
 [[[1449.8,6197.8],[1455,6196.9]],2.5,'#d9d4c4','#e9e8e2'],[[[1458.6,6196.3],[1468.6,6194.6]],2.5,'#d9d4c4','#e9e8e2'],
]
// --- Puestos: las sombrillas de la Trece y la Séptima ----------------------------------------------------------------------------
const venta=[]
for(const [x,z,f] of [[1245,6216.2,1],[1236,6215.6,1],[1284,6205.6,0],[1420,6202.6,0],[1427,6201.4,0],[1130,6198.6,0],[1146,6210.6,1]]){
 let hecho=false;for(const q of [0,1.5,-1.5,3,-3,4.5]){const X=x+q;if(aVia(X,z)<1||enPredio(X,z,.9)||[...todos,...arbolesJuego].some(a=>hypot(a[0]-X,a[1]-z)<2))continue;venta.push([r1(X),r1(z),f]);hecho=true;break}
 if(!hecho)console.log('puesto sin sitio',x,z,r1(aVia(x,z)))
}
const j=v=>JSON.stringify(v)
writeFileSync(base+'dist/calle34Gente.js',`// Lo escribe source/calle34/construir.mjs: no editar aquí. Puestos de la Calle 34 en la Séptima, la Trece y la Caracas,
// donde hay sombrillas en las fotos de 2024 a 2026; el sitio exacto es supuesto.
const {PI}=Math
export const puestos34=${j(venta)}
 .map(([x,z,sur],i)=>({x,z,fija:sur?PI:0,cat:i%3===2?'parque':'comercial',peso:4}))
`)
writeFileSync(base+'dist/calle34Datos.js',`// Lo escribe source/calle34/construir.mjs: no editar aquí. Metros del juego.
// Cuerpos por celda: [predio, predios que reemplaza, pisos, uso, huella, medianeras, estilo, metros a los que arranca].
export const edificios={
${Object.entries(edificios).map(([c,l])=>` '${c}':[\n${l.map(f=>'  '+j(f)).join(',\n')}\n ]`).join(',\n')}
}
// Casas inglesas por celda y predio: [familia y antejardín, pisos del vecino que tapa cada lado, frentes, huella]. Ver quintaCamacho.js.
export const inglesas=${j(fichas)}
// Vías junto a esos predios: [x, z, X, Z, medio ancho, se mira de cerca].
export const calles=${j(calles)}
// Separador por tramos: [clase, puntos [x, borde norte, borde sur]]. 0 adoquín, 1 pasto a ras, 2 pasto sobre murete.
export const separador=${j(separador)}
// Ejes de las dos calzadas entre la 28 y la Caracas: [x, norte, sur, medio ancho].
export const franja=${j(franja)}
// Árboles por celda: [x, z, alto, especie].
export const arboles=${j(arboles)}
export const materas=${j(materas)}
export const muros=${j(muros)}
// Bomba de la 24: isla de surtidores bajo la cubierta y su piso.
export const bomba=${j({cubierta:simple(construcciones['104048001'][1][1],.4),piso:simple(lotes['104048001'],.4)})}
`)
console.log(preparados.length,'cuerpos en',Object.keys(edificios).join(' '),'·',Object.values(fichas).reduce((s,f)=>s+Object.keys(f).length,0),'inglesas',j(fichas),'·',puestos.length,'árboles,',movidos,'corridos,',fuera,'fuera ·',Object.entries(materas).map(([c,l])=>c+':'+l.length).join(' '),'materas ·',venta.length,'puestos ·',calles.length,'vías')
console.log('ancho del separador',separador.map(([c,l])=>c+':'+r1(l.reduce((s,p)=>s+p[2]-p[1],0)/l.length)).join(' '))
