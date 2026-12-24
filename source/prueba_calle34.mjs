// node source/prueba_calle34.mjs
// La Calle 34 con sus celdas de verdad: cada edificio en su sitio y una sola vez, separador, árboles, materas y muros fuera
// de los carriles, el Parque Teusaquillo arbolado y el peso de cada cuadra contra backlog/13e-calle-19 (878135b5).
import {preparar} from './prueba_carga.mjs'
globalThis.createImageBitmap=async()=>({width:2048,height:512,close(){}})
globalThis.OffscreenCanvas=class{constructor(w,h){this.width=w;this.height=h}getContext(){return {drawImage(){},getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)})}}}
const inicio=performance.now(),{construirSector,limpiar,cargar}=await preparar(false),{cargarPagina}=await cargar('relieve'),{conjuntoDe}=await cargar('sedes')
const vacio=()=>({}),{edificios={},inglesas={},separador=[],muros=[],materas={}}=await cargar('calle34Datos').catch(vacio),{puestos34=[]}=await cargar('calle34Gente').catch(vacio)
const fallas=[],falla=(c,t)=>{if(!c)fallas.push(t)},{hypot,max,min}=Math
// Triángulos de lejos, a media distancia y de cerca, antes de este trabajo.
const antes={'6_25':[15072,31983,96134],'6_24':[15887,30997,101681],'5_25':[14114,32303,102546],'4_25':[17355,39598,112732],'3_25':[18148,37451,112892],'2_25':[12001,27508,73527],'2_26':[11123,26834,77369],'1_25':[10669,25006,65389],'1_26':[8498,21409,62079],'0_26':[6766,17303,51207]}
const tope=[1.02,1.02,1.12],celdas=Object.keys(antes),d={},peso={}
for(let x=-100;x<1800;x+=250)for(const z of [6050,6300,6550])await cargarPagina(x,z).catch(()=>{})
for(const id of celdas){
 peso[id]=[]
 for(const n of [0,1,2]){
  let t=0;const g=await construirSector(id,n,undefined,undefined,Object.assign(()=>{},{despejar:q=>{d[id]=q}}))
  g.traverse(o=>{if(!o.isMesh)return;const ix=o.geometry.index,p=o.geometry.attributes.position;t+=(ix?ix.count:p.count)/3*(o.isInstancedMesh?o.count:1);for(let i=0;i<p.array.length;i+=997)if(!Number.isFinite(p.array[i])){falla(false,'Geometría sin número en '+id);break}o.geometry.dispose()})
  peso[id].push(t);falla(t<=antes[id][n]*tope[n],`${id} nivel ${n}: ${t} contra ${antes[id][n]}`)
 }
}
const dentro=(x,z,r)=>{let c=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[e,f]=r[j];if((b>z)!==(f>z)&&x<(e-a)*(z-b)/(f-b)+a)c=!c}return c}
const vias=celdas.flatMap(c=>d[c][0])
const aVia=(x,z,f=()=>true,eje=false)=>{let m=99;for(const v of vias)if(f(v))for(let i=1;i<v[3].length;i++){const [a,b]=v[3][i-1],[c,e]=v[3][i],u=c-a,w=e-b,t=max(0,min(1,((x-a)*u+(z-b)*w)/(u*u+w*w||1)));m=min(m,hypot(x-a-t*u,z-b-t*w)-(eje?0:v[0]/100))}return m}
const es34=v=>/^(Avenida Calle 34|Diagonal 34)$/.test(v[2])
const todos=[...new Map(celdas.flatMap(c=>d[c][1].map(p=>[p[0],[c,p]]))).values()]
// Cada esquina, con su edificio y sus pisos.
for(const [nombre,x,z,pisos] of [['piedra de la Séptima',1441,6235,6],['ala de la Séptima',1427,6270,3],['torre tabaco',1373,6246,22],['torre de ladrillo',1310,6242,23],['concesionario',1335,6165,4],['déco de la Trece',1262,6222,2],['balcones',1246,6228,5],
 ['Campoalto',1120,6173,6],['Profamilia',1022,6184,4],['castillo',949,6194,2],['Coruniversitec',936,6205,5],['ladrillo de la 15',979,6240,7],['Kardonal',670,6335,6],['bloque de la 20',577,6355,5],['marcos de concreto',551,6381,4],['torre de la 21',515,6386,17],
 ['Hotel Imperial',457,6359,5],['casa morada',440,6352,3],['Concejo',205,6430,5],['INPEC',157,6545,7],['taller del INPEC',178,6525,2],['Torre de las Américas',-15,6640,14]]){
 const p=todos.filter(([,q])=>dentro(x,z,q[3]));falla(p.length===1&&p[0][1][1]===pisos,nombre+': '+(p.length?p.map(([,q])=>q[1]+' pisos'):'no está'))
 if(p.length===1)falla((conjuntoDe(p[0][0])??[]).filter(g=>g.mod.materas===undefined&&g.mod.sustituye?.(p[0][1][0],p[0][0],2)).length>=1,nombre+' sin fachada propia')
}
falla(Object.values(inglesas).flatMap(Object.keys).length>=7,'Faltan las casas inglesas')
for(const [c,l] of Object.entries(inglesas))for(const id of Object.keys(l))falla((conjuntoDe(c)??[]).some(g=>g.mod.sustituye?.(+id,c,2)),'Casa inglesa sin láminas: '+id)
// Dos edificios no comparten lote y ninguno pisa la calzada.
const propias=new Set(Object.values(edificios).flat().map(l=>l[0]))
for(const l of Object.values(edificios).flat()){
 const X=l[4].map(p=>p[0]),Z=l[4].map(p=>p[1]),m=[];for(let x=min(...X)+1;x<max(...X);x+=2.5)for(let z=min(...Z)+1;z<max(...Z);z+=2.5)if(dentro(x,z,l[4]))m.push([x,z])
 for(const [,q] of todos)if(q[0]!==l[0]&&!propias.has(q[0]))falla(m.filter(p=>dentro(...p,q[3])).length<=m.length*.3,l[6]+' encima del predio '+q[0])
 for(const p of l[4])falla(aVia(...p,v=>/^(Avenida|Diagonal 34)/.test(v[2]))>.4,l[6]+' pisa la calzada en '+p)
}
// La bomba no tiene una casa debajo de la cubierta.
falla(!todos.some(([,q])=>dentro(391,6421,q[3])),'Hay un edificio en los surtidores de la 24')
// Separador: deja dos carriles (2,8 m desde cada eje) y no se mete en los cruces. La 28A, la 27A y la 18 mueren contra la avenida: ahí sigue de largo.
falla(separador.length>=10,'La avenida no tiene separador')
for(const [,l] of separador)for(const [x,n,s] of l){for(const z of [n,s])falla(aVia(x,z,es34,true)>2.5,'Separador en el carril '+x);if(x>206)falla(aVia(x,(n+s)/2,v=>!es34(v)&&!/^(Transversal 28A|Calle 27A|Carrera 18)$/.test(v[2]))>1,'Separador en el cruce '+x)}
for(const c of celdas)for(const l of d[c][4])for(const [x,z] of l){const i=separador.findIndex(([,t])=>x>=t[0][0]&&x<=t.at(-1)[0]&&x>200&&x<1050);if(i>=0){const [a,n,s]=separador[i][1].findLast(q=>q[0]<=x);falla(z<n-(x-a)*.4-2||z>s+2,'La losa del separador viejo sigue montada en el carril '+[x,z])}}
// La Caracas cruza abierta: ningún andén sobre los carriles de TransMilenio. Y el separador de la Séptima, sin su punta vieja.
const {invasionTM}=await cargar('carrilTM')
for(const l of d['4_25'][4])for(let i=1;i<l.length;i++)for(let q=0;q<=1;q+=.05){const x=l[i-1][0]+(l[i][0]-l[i-1][0])*q,z=l[i-1][1]+(l[i][1]-l[i-1][1])*q;if(x>1070&&x<1130&&z>6190&&z<6212)falla(!invasionTM(x,z,0),'Andén sobre la Caracas en '+[x,z].map(Math.round))}
falla(!d['5_25'][4].some(l=>l.some(([x,z],i)=>i&&Math.abs(z-l[i-1][1])<.1&&x>1402&&x<1406&&z>6205&&z<6225)),'La punta vieja del separador de la Séptima sigue ahí')
const arb=celdas.flatMap(c=>d[c][3]),enSep=(x,z)=>separador.some(([,l])=>l.some(([a,n,s],i)=>i&&x>=l[i-1][0]&&x<=a&&z>min(n,l[i-1][1])-.3&&z<max(s,l[i-1][2])+.3))
falla(arb.filter(([x,z])=>enSep(x,z)).length>=14,'Separador sin árboles')
for(const [x,z] of arb)if(x>205&&x<1500&&aVia(x,z,es34)<0)falla(enSep(x,z),'Árbol en la calzada '+[x,z])
// Parque Teusaquillo: un bosque, no un prado.
const parque=[[783,6188],[861,6163],[879,6237],[802,6260]];falla(arb.filter(([x,z])=>dentro(x,z,parque)).length>=36,'Parque Teusaquillo sin árboles')
const canchas=d['3_25'][2].filter(([t])=>t===4).map(([,r])=>r);falla(canchas.length&&!arb.some(([x,z])=>canchas.some(r=>dentro(x,z,r))),'Árbol en la cancha del parque')
// Materas, muros y puestos.
const mm=Object.values(materas).flat();falla(mm.length>100,'Faltan las materas')
for(const [x,z] of mm)falla(aVia(x,z)>.4&&!todos.some(([,q])=>dentro(x,z,q[3]))&&!arb.some(a=>hypot(a[0]-x,a[1]-z)<.6),'Matera mal puesta '+[x,z])
falla(muros.length>=4,'Faltan cerramientos')
for(const [p] of muros)for(const q of p)falla(aVia(...q)>1.2,'Muro sin andén en '+q)
falla(puestos34.length>=6,'La avenida no tiene puestos')
for(const p of puestos34)falla(aVia(p.x,p.z)>.6&&!todos.some(([,q])=>dentro(p.x,p.z,q[3])),'Puesto mal puesto '+[p.x,p.z])
console.log('Triángulos (lejos/media/cerca), antes → ahora');for(const id of celdas)console.log(' ',id.padEnd(5),antes[id].join('/'),'→',peso[id].join('/'),peso[id].map((t,n)=>(100*(t/antes[id][n]-1)).toFixed(1)+' %').join(' '))
await limpiar()
if(fallas.length){console.error(fallas.length+' fallas:\n- '+[...new Set(fallas)].slice(0,40).join('\n- '));process.exit(1)}
console.log('Calle 34: bien.',(performance.now()-inicio|0)+' ms');process.exit(0)
