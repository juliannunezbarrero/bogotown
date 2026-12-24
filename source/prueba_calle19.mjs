// node source/prueba_calle19.mjs
// La Calle 19 con sus celdas de verdad: cada edificio en su sitio y una sola vez, árboles, muros, jardinera y puestos fuera
// de la calzada, el Colegio de la Presentación en su lote y el peso de cada cuadra contra backlog/centro2 (6ea4a822).
import {preparar} from './prueba_carga.mjs'
const nada=new Proxy(function(){},{get:(_,k)=>k===Symbol.toPrimitive?()=>0:nada,apply:()=>nada,set:()=>true})
globalThis.createImageBitmap=async()=>({width:2048,height:512,close(){}})
globalThis.OffscreenCanvas=class{constructor(w,h){this.width=w;this.height=h}getContext(){return {drawImage(){},getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)})}}}
const inicio=performance.now(),{construirSector,limpiar,cargar}=await preparar(false),{cargarPagina}=await cargar('relieve'),{conjuntoDe}=await cargar('sedes')
const vacio=()=>({}),{edificios={},jardineras=[],muros=[],arboles={},pabellones}=await cargar('calle19Datos').catch(vacio),{puestos19=[],gente19=[]}=await cargar('calle19Gente').catch(vacio)
const fallas=[],falla=(c,t)=>{if(!c)fallas.push(t)},{hypot,max,min}=Math
// Triángulos de lejos, a media distancia y de cerca, antes de este trabajo. De cerca, máximo +15 %, o el tope que se anota.
// -3_30 lleva además la Calle 13: su punto de partida es backlog/occidente (6bf3ad34).
const antes={'9_32':[14634,29896,105246],'8_32':[10968,24220,92689],'7_32':[14406,32949,108114],'6_32':[13782,33490,113265],'6_31':[13864,32011,105183],'5_31':[12328,29494,93499],'5_32':[13521,32658,104925],'4_31':[16453,38970,135046],'4_32':[13595,33872,118534],'3_31':[14062,32265,110352],'2_31':[4322,12561,45095],'1_31':[4098,12092,38817],'0_31':[6967,16791,46527],'-1_30':[6232,23280,58593],'-1_31':[5988,14722,40270],'-3_30':[7633,20270,66112],'-4_30':[5459,14856,51054]}
// -1_30 lleva además Mallplaza NQS (centrosOccidente.js): 1.792, 3.446 y 7.568 triángulos, medidos con y sin él.
// 2_31 no tenía el colegio: 7.300 m² de claustros donde había un vacío.
const tope=id=>id==='2_31'?[1.045,1.035,1.15]:[1.02,1.02,1.15]
const celdas=Object.keys(antes),d={},peso={}
for(let x=-1200;x<2500;x+=250)for(const z of [7350,7600,7850,8100])await cargarPagina(x,z).catch(()=>{})
for(const id of celdas){
 peso[id]=[]
 for(const n of [0,1,2]){
  let t=0;const g=await construirSector(id,n,undefined,undefined,Object.assign(()=>{},{despejar:q=>{d[id]=q}}))
  g.traverse(o=>{if(!o.isMesh)return;const ix=o.geometry.index,p=o.geometry.attributes.position;t+=(ix?ix.count:p.count)/3*(o.isInstancedMesh?o.count:1);o.geometry.dispose()})
  peso[id].push(t);falla(t<=antes[id][n]*tope(id)[n],`${id} nivel ${n}: ${t} contra ${antes[id][n]}`)
 }
}
const dentro=(x,z,r)=>{let c=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[e,f]=r[j];if((b>z)!==(f>z)&&x<(e-a)*(z-b)/(f-b)+a)c=!c}return c}
const vias=celdas.flatMap(c=>d[c][0]).filter(v=>v[2]==='Avenida Calle 19')
const aVia=(x,z)=>{let m=99;for(const v of vias)for(let i=1;i<v[3].length;i++){const [a,b]=v[3][i-1],[c,e]=v[3][i],u=c-a,w=e-b,t=max(0,min(1,((x-a)*u+(z-b)*w)/(u*u+w*w||1)));m=min(m,hypot(x-a-t*u,z-b-t*w)-v[0]/100)}return m}
const todos=[...new Map(celdas.flatMap(c=>d[c][1].map(p=>[p[0],[c,p]]))).values()]
// Cada esquina, con su edificio y sus pisos.
for(const [nombre,x,z,pisos] of [['Barichara',2190,8040,2],['torre blanca de la Cuarta',2110,8036,18],['Vía Libre',1985,8068,3],['cintas de la Quinta',1935,8062,11],['cintas del sur',1900,8063,12],['torre negra',1712,7992,23],['Oxxo de la Octava',1672,7989,3],['Omni 19',1655,8048,2],
 ['curva gris de la Novena',1582,7982,4],['curva beige de la Novena',1556,7972,4],['Novena, sur',1556,8029,12],['Décima',1443,7950,12],['ladrillo de la Trece',1257,7922,8],['parqueadero de la Trece',1232,7980,3],['Caracas, norte',1113,7900,7],['Caracas, sur',1105,7950,10],
 ['conjunto de la 22',140,7820,8],['Astoria 19',10,7770,5],['esquina de la 27',-218,7718,3],['MidPoint 19',-905,7450,4],['claustro de la Presentación',482,7892,2]]){
 const p=todos.filter(([,q])=>dentro(x,z,q[3]));falla(p.length===1&&p[0][1][1]===pisos,nombre+': '+(p.length?p.map(([,q])=>q[1]+' pisos'):'no está'))
 if(p.length===1)falla((conjuntoDe(p[0][0])??[]).filter(g=>!g.mod.prepararCelda&&g.mod.sustituye?.(p[0][1][0],p[0][0],2)).length===1,nombre+' sin fachada propia o con dos')
}
// Dos edificios no comparten lote.
const propias=new Set(Object.values(edificios).flat().map(l=>l[0]))
for(const l of Object.values(edificios).flat()){
 if(l[7])continue
 const X=l[4].map(p=>p[0]),Z=l[4].map(p=>p[1]),m=[];for(let x=min(...X)+1;x<max(...X);x+=2.5)for(let z=min(...Z)+1;z<max(...Z);z+=2.5)if(dentro(x,z,l[4]))m.push([x,z])
 for(const [,q] of todos)if(q[0]!==l[0]&&!propias.has(q[0]))falla(m.filter(p=>dentro(...p,q[3])).length<m.length*.3,l[6]+' encima del predio '+q[0])
 for(const p of l[4])falla(aVia(...p)>.4,l[6]+' pisa la calzada en '+p)
}
falla(pabellones?.claustros.length===2,'Falta el Colegio de la Presentación')
// Separador, árboles y muros.
falla(jardineras.length>=6,'El separador no tiene jardinera')
for(const l of jardineras)for(const [x,n,s] of l)falla(aVia(x,n)>.4&&aVia(x,s)>.4,'Jardinera sobre la calzada en '+x)
falla(Object.values(arboles).flat().length>200,'Faltan los árboles de la ortofoto')
const arb=celdas.flatMap(c=>d[c][3]).filter(([x,z])=>x>-60&&x<2200&&aVia(x,z)<4)
for(const [x,z] of arb)falla(aVia(x,z)>.3,'Árbol en la calzada '+[x,z])
falla(muros.length>=8,'Faltan cerramientos')
for(const [p] of muros)for(let i=1;i<p.length;i++)for(let t=0;t<=1;t+=.1){const x=p[i-1][0]+(p[i][0]-p[i-1][0])*t,z=p[i-1][1]+(p[i][1]-p[i-1][1])*t;falla(aVia(x,z)>1.6,'Muro sin andén en '+[x,z].map(Math.round))}
// Puestos y recorridos: fuera de la calzada, de los predios y de los árboles.
falla(puestos19.length>=18&&gente19.length>=20,'La avenida está vacía')
const estorba=(x,z,r)=>aVia(x,z)<r*.5?'la calzada':todos.some(([,q])=>dentro(x,z,q[3]))?'un predio':arb.some(a=>hypot(a[0]-x,a[1]-z)<r)?'un árbol':''
for(const p of puestos19){const e=estorba(p.x,p.z,1.2);falla(!e,'Puesto sobre '+e+' '+[p.x,p.z])}
for(const g of gente19){const [a,b,c,e]=g.ruta,L=hypot(c-a,e-b);for(let q=0;q<=L;q+=1){const x=a+(c-a)*q/L,z=b+(e-b)*q/L,s=estorba(x,z,.45)||(puestos19.some(p=>hypot(p.x-x,p.z-z)<1.1)?'un puesto':'');if(s){falla(false,'Recorrido sobre '+s+' '+[x,z].map(Math.round));break}}}
// Cruces: el separador se abre en la Caracas y ningún andén cierra los carriles de TransMilenio ni el riel.
{
 const {invasionTM}=await cargar('carrilTM'),{riel=[]}=await cargar('calle19Datos').catch(vacio),{enJardinera}=await cargar('calle19').catch(vacio)
 const seg=(x,z,[a,b],[c,e])=>{const u=c-a,v=e-b,t=max(0,min(1,((x-a)*u+(z-b)*v)/(u*u+v*v||1)));return hypot(x-a-t*u,z-b-t*v)}
 for(const c of ['4_31','5_31'])for(const l of d[c][4])for(let i=1;i<l.length;i++)for(let t=0;t<=1;t+=.02){
  const x=l[i-1][0]+(l[i][0]-l[i-1][0])*t,z=l[i-1][1]+(l[i][1]-l[i-1][1])*t
  if(z<7905||z>7948||x<1110||x>1170)continue
  falla(!(x>1124&&x<1156&&z>7919&&z<7935),'El separador cierra la Caracas en '+[x,z].map(Math.round));falla(!invasionTM(x,z,0),'Andén sobre el carril de TransMilenio en '+[x,z].map(Math.round))
 }
 for(const l of d['2_31'][4])for(let i=1;i<l.length;i++)for(let t=0;t<=1;t+=.01){const x=l[i-1][0]+(l[i][0]-l[i-1][0])*t,z=l[i-1][1]+(l[i][1]-l[i-1][1])*t;if(z>7818&&z<7858&&x>515&&x<560)falla(riel.length&&!riel.some((p,j)=>j&&seg(x,z,riel[j-1],p)<1.5),'Bordillo sobre el riel en '+[x,z].map(Math.round))}
 falla(!!enJardinera?.(1691,8012),'Las canecas pueden quedar en la punta de la Octava')
}
console.log('Triángulos (lejos/media/cerca), antes → ahora');for(const id of celdas)console.log(' ',id.padEnd(6),antes[id].join('/'),'→',peso[id].join('/'),peso[id].map((t,n)=>(100*(t/antes[id][n]-1)).toFixed(1)+' %').join(' '))
await limpiar()
if(fallas.length){console.error(fallas.length+' fallas:\n- '+[...new Set(fallas)].slice(0,40).join('\n- '));process.exit(1)}
console.log('Calle 19: bien.',(performance.now()-inicio|0)+' ms');process.exit(0)
