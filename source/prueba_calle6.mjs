// node source/prueba_calle6.mjs
// La Sexta con sus celdas de verdad: cada edificio en su sitio y una sola vez, el Canal Comuneros hundido y sin tapar calles,
// separador de pasto, árboles y cercas fuera de la calzada, y el peso de cada cuadra contra backlog/13e-calle-19 (b7e768b6).
import {preparar} from './prueba_carga.mjs'
globalThis.createImageBitmap=async()=>({width:2048,height:512,close(){}})
globalThis.OffscreenCanvas=class{constructor(w,h){this.width=w;this.height=h}getContext(){return {drawImage(){},getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)})}}}
const inicio=performance.now(),{construirSector,limpiar,cargar,mats}=await preparar(false),{cargarPagina,altura}=await cargar('relieve'),{conjuntoDe}=await cargar('sedes'),{recortesDe,recorteBase}=await cargar('recortes')
const vacio=()=>({}),{edificios={},separador=[],arboles={},potreros=[],cercas=[]}=await cargar('calle6Datos').catch(vacio),{tramosComuneros={},zanjas={}}=await cargar('calle6Canal').catch(vacio),{separadorVerde,entreCalzadas,buses=[]}=await cargar('calle6').catch(vacio)
const fallas=[],falla=(c,t)=>{if(!c)fallas.push(t)},{hypot,max,min,abs}=Math
// Triángulos de lejos, a media distancia y de cerca, antes de este trabajo. De cerca, máximo +20 %; lo demás, +2 %.
// -11_31 lleva además la Calle 13: su punto de partida es backlog/occidente (6bf3ad34).
const antes={"5_39":[13750,29942,97566],"-11_31":[6249,18953,54763],"-10_31":[5242,12403,34544],"-10_32":[6225,17882,55862],"-10_33":[10346,27096,88873],"-9_33":[6996,19887,58123],"-9_34":[8544,24008,74763],"-8_34":[7506,18121,52728],"-8_35":[7078,18800,59796],"-7_35":[5897,14155,40644],"-7_36":[4749,12422,38536],"-6_36":[6155,18724,56013],"-5_36":[6773,16776,52200],"-5_37":[9488,25825,85106],"-4_36":[8514,20019,70372],"-4_37":[9054,25346,84045],"-3_36":[5707,14497,49566],"-3_37":[8866,23405,81548],"-2_37":[8148,23946,75924],"-1_37":[10008,29150,95912],"0_37":[9920,28500,101528],"1_37":[7990,23553,81007],"2_37":[8089,22843,75098],"2_38":[9704,26905,94797],"3_37":[14275,34041,124455],"3_38":[14009,32550,111228],"4_38":[11986,28320,92587],"5_38":[12545,25907,86620],"6_38":[15051,30205,93334],"6_39":[16622,33420,100652],"7_39":[18028,36569,113470],"8_38":[14887,36395,113071],"8_39":[25167,47621,142225],"9_38":[20727,45222,163632],"9_39":[18569,40081,151378],"10_38":[20340,45006,168868],"11_37":[18353,40478,161540]}
// Donde sólo cambian el separador o los árboles basta el nivel lejano: así la prueba dura menos de diez segundos.
const sencillas=new Set('-11_31 -10_31 -10_33 -9_33 -9_34 -8_34 6_38 7_39 9_38 9_39 10_38 5_39 4_39 -3_37 -1_37 1_37 -5_37'.split(' '))
const celdas=Object.keys(antes),d={},peso={},corta={}
for(let x=-3072;x<3100;x+=768)for(let z=7565;z<10700;z+=768)await cargarPagina(x,z).catch(()=>{})
for(const id of celdas){
 peso[id]=[]
 for(const n of sencillas.has(id)?[0]:[0,1,2]){
  let t=0;const g=await construirSector(id,n,undefined,undefined,Object.assign(()=>{},{despejar:q=>{d[id]=q}}))
  g.traverse(o=>{if(!o.isMesh)return;const ix=o.geometry.index,p=o.geometry.attributes.position;t+=(ix?ix.count:p.count)/3*(o.isInstancedMesh?o.count:1);if(!n&&recorteBase(o.material)===mats.grass&&recortesDe(o.material).length)corta[id]=recortesDe(o.material).map(r=>r.textura.image&&r);o.geometry.dispose()})
  peso[id].push(t);falla(t<=antes[id][n]*[1.02,1.02,1.2][n],`${id} nivel ${n}: ${t} contra ${antes[id][n]}`)
 }
}
const dentro=(x,z,r)=>{let c=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[e,f]=r[j];if((b>z)!==(f>z)&&x<(e-a)*(z-b)/(f-b)+a)c=!c}return c}
const celda=(x,z)=>Math.floor((x+128)/256)+'_'+Math.floor((z+243)/256)
const vias=celdas.flatMap(c=>d[c][0]).filter(v=>!(abs(v[6]??0)>=1)).flatMap(v=>v[3].slice(1).map((b,i)=>[v[3][i],b,v[0]/100,v[2]]))
const aVia=(x,z,f=()=>true)=>{let m=99;for(const [a,b,w,n] of vias){if(abs(a[0]-x)>160||abs(a[1]-z)>160||!f(n))continue;const u=b[0]-a[0],v=b[1]-a[1],t=max(0,min(1,((x-a[0])*u+(z-a[1])*v)/(u*u+v*v||1)));m=min(m,hypot(x-a[0]-t*u,z-a[1]-t*v)-w)}return m}
const todos=[...new Map(celdas.flatMap(c=>d[c][1].map(p=>[p[0],[c,p]]))).values()]
// Edificios: uno solo en cada punto, con sus pisos y su fachada.
for(const [nombre,x,z,pisos] of [['Caracas, seis pisos',828,9456,6],['edificio curvo',828,9558,11],['torre de la 18, calle',412,9411,17],['torre de la 18, norte',436,9390,21],['Avanti',-512,9270,4],['Amaro',-748,9227,22],['balcones de la 31A',-1120,9254,10],['colegio IDIC',-1238,9247,7],
 ['fábrica de la 36',-1540,9030,2],['mural de la 45',-2470,8106,2],['Madecentro',-552,9262,2],['Exit Coches',694,9447,2],['Envía',295,9478,2],['bodega de la 24',-259,9405,3],['banco de la 19A',49,9356,2],['obra de la 4',2028,9779,9],['Novo, sur',2018,9754,6],['Novo, occidente',1985,9724,6],['bodega de la Octava',1575,9790,2],['hospital Gaitán',2716,9452,4],['conjunto de la 38',-2045,8815,5]]){
 const p=todos.filter(([,q])=>dentro(x,z,q[3]));falla(p.length===1&&p[0][1][1]===pisos,nombre+': '+(p.length?p.map(([,q])=>q[1]+' pisos').join(' y '):'no está'))
 if(p.length===1)falla((conjuntoDe(p[0][0])??[]).filter(g=>!g.mod.prepararCelda&&g.mod.sustituye?.(p[0][1][0],p[0][0],2)).length===1,nombre+' sin fachada propia o con dos')
}
const propias=new Set(Object.values(edificios).flat().map(l=>l[0]))
for(const l of Object.values(edificios).flat()){
 if(l[7])continue
 const X=l[4].map(p=>p[0]),Z=l[4].map(p=>p[1]),m=[];for(let x=min(...X)+1;x<max(...X);x+=2.5)for(let z=min(...Z)+1;z<max(...Z);z+=2.5)if(dentro(x,z,l[4]))m.push([x,z])
 const [a,b,c,e]=[min(...X),min(...Z),max(...X),max(...Z)]
 for(const [,q] of todos)if(q[0]!==l[0]&&!propias.has(q[0])&&q[3].some(([x,z])=>x>a-60&&x<c+60&&z>b-60&&z<e+60))falla(m.filter(p=>dentro(...p,q[3])).length<m.length*.3,l[6]+' encima del predio '+q[0])
 for(const p of l[4])falla(aVia(...p)>.4,l[6]+' pisa la calzada en '+p)
}
// Canal: hundido, continuo, sin calzada encima del tramo abierto, con el suelo recortado y sin el agua vieja a ras.
const tramos=Object.entries(tramosComuneros).flatMap(([c,l])=>l.map(t=>({c,...t}))).sort((a,b)=>a.fase-b.fase)
falla(tramos.filter(t=>t.abierto).length>=8,'Falta el Canal Comuneros')
let ultima=99
for(const t of tramos)for(const p of t.perfiles){falla(min(altura(p[0]-p[4]*p[2],p[1]-p[4]*p[3]),altura(p[0]+p[5]*p[2],p[1]+p[5]*p[3]))-p[6]>2.2,'Canal a ras en '+p.slice(0,2));falla(p[6]<=ultima+.001,'El agua sube en '+p.slice(0,2));ultima=p[6]}
for(const t of tramos)if(t.abierto)for(const p of t.perfiles)for(const w of [-p[4],0,p[5]])falla(aVia(p[0]+w*p[2],p[1]+w*p[3])>.5,'Calzada sobre el canal en '+p.slice(0,2))
for(const id of Object.keys(zanjas)){falla(corta[id]?.length>=1,id+' no recorta el suelo del canal');falla(!d[id]?.[2].some(([t,r,m])=>(t===3||t===9)&&!m&&r.some(([x,z])=>x>-1850&&entreCalzadas(x,z))),id+' conserva agua a ras')}
// Separador, árboles, potreros y cercas.
falla(separador.length>250,'El separador no es de pasto')
for(const [x,z] of [[2508,9569],[2470,9576],[1500,9767]])falla(separadorVerde?.(...[...separador].sort((a,b)=>hypot(a[0]-x,a[1]-z)-hypot(b[0]-x,b[1]-z))[0]?.slice(0,2)??[0,0])>.3,'Sin pasto cerca de '+[x,z])
falla(separadorVerde?.(1160,9560)===0,'Pasto de separador fuera de los Comuneros')
falla(Object.values(arboles).flat().length>600,'Faltan los árboles de la ortoimagen')
for(const c of celdas)for(const [x,z,h] of d[c][3])if(entreCalzadas?.(x,z)){falla(aVia(x,z)>(h<4.3?.15:.4),'Árbol en la calzada '+[x,z]);falla(!zanjas[c]?.some(r=>dentro(x,z,r)),'Árbol dentro del canal '+[x,z])}
falla(potreros.length>=5,'San Bernardo sigue siendo un vacío');for(const r of potreros)for(const p of r)falla(aVia(...p)>.4,'Potrero sobre la calzada en '+p)
// El prado de las orillas va en una sola lámina y con el verde de las zonas: dos láminas se veían como parches.
const medio=r=>r.reduce(([x,z],p)=>[x+p[0]/r.length,z+p[1]/r.length],[0,0])
for(const c of ['-5_36','-6_36','-7_36','-7_35','-10_32']){falla(d[c][0].tonoPasto===0x99d49d,c+' con dos verdes');falla(!d[c][2].some(([t,r,m])=>t===1&&!m&&medio(r)[0]<-950&&entreCalzadas?.(...medio(r))&&r.filter(p=>entreCalzadas(...p)).length>=r.length*.5),c+' con el prado en dos láminas')}
falla(cercas.length>10,'Faltan las cercas');for(const [p] of cercas)for(let i=1;i<p.length;i++)for(let t=0;t<=1;t+=.1){const x=p[i-1][0]+(p[i][0]-p[i-1][0])*t,z=p[i-1][1]+(p[i][1]-p[i-1][1])*t;falla(aVia(x,z)>1.8,'Cerca sin andén en '+[x,z].map(Math.round))}
console.log('Triángulos (lejos/media/cerca), antes → ahora');for(const id of celdas)console.log(' ',id.padEnd(6),antes[id].join('/'),'→',peso[id].join('/'),peso[id].map((t,n)=>(100*(t/antes[id][n]-1)).toFixed(1)+' %').join(' '))
await limpiar()
if(fallas.length){console.error(fallas.length+' fallas:\n- '+[...new Set(fallas)].slice(0,40).join('\n- '));process.exit(1)}
console.log('Calle 6: bien.',(performance.now()-inicio|0)+' ms');process.exit(0)
