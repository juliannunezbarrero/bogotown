// node source/prueba_avenidaJimenez.mjs
// La avenida con su relieve y sus celdas de verdad: agua a nivel, nada sobre el carril de TransMilenio, edificios en su
// lote y con su altura, la caminata completa y el peso de cada cuadra.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
globalThis.createImageBitmap??=async()=>({width:2048,height:512,close(){}})
globalThis.OffscreenCanvas??=class{getContext(){return {drawImage(){},getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)})}}}
const {preparar}=await import('./prueba_carga.mjs')
const {construirSector,limpiar,cargar,mats}=await preparar(false)
const {altura,cargarPagina}=await cargar('relieve'),{invasionTM}=await cargar('carrilTM'),{conjuntoDe}=await cargar('sedes')
const inicio=performance.now(),fallas=[],falla=(c,t)=>{if(!c)fallas.push(t)}

// Triángulos por celda en backlog/centro, sin este trabajo: lejos, media y cerca. De cerca, máximo +20 %.
// 9_33 cuenta ya las casas coloniales de la Calle 12F (Externado, 21a).
const antes={'4_34':[12599,34573,111075],'5_34':[9445,22520,75923],'6_33':[10954,25761,90542],'6_34':[12405,27879,100234],'7_33':[13497,30670,104985],'7_34':[17105,39357,106662],'8_33':[10001,24919,92040],'8_34':[15341,58504,142598],'9_33':[14172,28064,122972],'9_32':[15887,30919,112832],'10_31':[19686,45480,136731]}
const celdas=Object.keys(antes),datos={},peso={}
for(let x=1000;x<2700;x+=200)for(let z=7800;z<8700;z+=200)await cargarPagina(x,z)
for(const id of celdas){
 peso[id]=[]
 for(const n of [0,1,2]){
  let t=0;const g=await construirSector(id,n,undefined,undefined,Object.assign(()=>{},{despejar:d=>{datos[id]=d}}))
  g.traverse(o=>{
   if(!o.isMesh)return
   const ix=o.geometry.index,p=o.geometry.attributes.position;t+=(ix?ix.count:p.count)/3*(o.isInstancedMesh?o.count:1)

  })
  peso[id].push(t);g.traverse(o=>o.geometry?.dispose())
 }
 falla(peso[id][2]<=antes[id][2]*1.2,id+' pesa de cerca '+peso[id][2]+' contra '+antes[id][2])
 falla(peso[id][1]<=antes[id][1]*1.03,id+' pesa a media distancia '+peso[id][1]+' contra '+antes[id][1])
 falla(peso[id][0]<=antes[id][0]*1.04,id+' pesa de lejos '+peso[id][0]+' contra '+antes[id][0])
}

// Las láminas de agua no pueden seguir la pendiente ni salirse del canal real (OpenStreetMap).
const d=datos,osm=JSON.parse(await readFile(new URL('jimenez/insumos.json',import.meta.url))).agua
const dentro=(x,z,r)=>{let c=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[e,f]=r[j];if((b>z)!==(f>z)&&x<(e-a)*(z-b)/(f-b)+a)c=!c}return c}
const eje=await cargar('ejeAmbiental'),muros=[]
for(const id of celdas)for(const [mod] of (conjuntoDe(id)??[]).map(g=>[g.mod]))mod.murosInstitucionales?.(id,(...r)=>muros.push(r))
const zonasAgua=celdas.flatMap(id=>d[id][2].filter(q=>q[0]===3&&q[1][0][0]>2140))
falla(!zonasAgua.length,'Quedan '+zonasAgua.length+' láminas de agua inclinadas sobre el andén')
for(const [,r] of osm)if(r[0][0]>2140){
 const c=r.reduce(([x,z],p)=>[x+p[0]/r.length,z+p[1]/r.length],[0,0])
 falla(muros.some(([x,z,w,f,a])=>Math.abs((c[0]-x)*Math.cos(a)+(c[1]-z)*Math.sin(a))<w/2&&Math.abs((c[1]-z)*Math.cos(a)-(c[0]-x)*Math.sin(a))<f/2),'Sin alberca donde está la real: '+c.map(Math.round))
}
if(eje.vasos){
 const {albercas}=await cargar('avenidaJimenezDatos')
 for(const a of albercas){
  // Al occidente de la Sexta A el relieve viejo (SRTM) es falso y ladeado: ahí el brocal queda más alto por un costado.
  const {m,lista}=eje.vasos(a,altura)
  for(const v of lista)for(const s of [v.s,v.S])for(const o of [-1,1]){
   const h=altura(...m.p(s,o*v.w0));falla(v.agua>h-.05&&v.tope-h<1.25,'Brocal fuera del andén '+m.p(s,0).map(Math.round)+' '+(v.tope-h).toFixed(2))
  }
 }
}else falla(false,'El agua no tiene vasos a nivel')

// Nada sólido sobre el carril: muros, árboles ni edificios.
for(const [x,z,w,f,a] of muros)for(const [u,v] of [[-1,-1],[1,-1],[1,1],[-1,1],[0,0]]){
 const p=[x+u*w/2*Math.cos(a)-v*f/2*Math.sin(a),z+u*w/2*Math.sin(a)+v*f/2*Math.cos(a)];falla(!invasionTM(...p,.05),'Obstáculo en el carril '+p.map(Math.round))
}
const lotes=JSON.parse(await readFile(new URL('jimenez/insumos.json',import.meta.url))).lotes
for(const id of celdas){
 for(const [x,z] of d[id][3])if(x>1452&&(x<2215||z>8090))falla(!invasionTM(x,z,.2),'Árbol en el carril '+[x,z])
 for(const p of d[id][1])for(const [x,z] of p[3])falla(!invasionTM(x,z),'Edificio en el carril '+p[0])
}
// San Victorino: ningún puesto ni recorrido sobre el carril, un edificio, un mástil u otro puesto.
{
 const {puestosVictorino:puestos,genteVictorino:gente}=await cargar('sanVictorinoGente').catch(()=>({puestosVictorino:[],genteVictorino:[]}))
 falla(puestos.length>=20&&gente.length>=20,'San Victorino está vacía: '+puestos.length+' puestos y '+gente.length+' personas')
 const casas=[...d['5_34'][1],...d['4_34'][1]],solidos=muros.filter(([x,z])=>x>1190&&x<1370&&z>8640&&z<8750)
 const estorba=(x,z,r)=>invasionTM(x,z,r)?'el carril':casas.some(p=>dentro(x,z,p[3]))?'un edificio':solidos.some(([X,Z,w,f,a])=>Math.abs((x-X)*Math.cos(a)+(z-Z)*Math.sin(a))<w/2+r&&Math.abs((z-Z)*Math.cos(a)-(x-X)*Math.sin(a))<f/2+r)?'un muro':d['5_34'][3].some(q=>Math.hypot(q[0]-x,q[1]-z)<r+.2)?'un árbol':''
 for(const [i,p] of puestos.entries()){const e=estorba(p.x,p.z,1);falla(!e,'Puesto '+[p.x,p.z]+' sobre '+e);for(const q of puestos.slice(i+1))falla(Math.hypot(p.x-q.x,p.z-q.z)>4,'Puestos encimados '+[p.x,p.z])}
 for(const g of gente){const [x,z,X,Z]=g.ruta??[g.x,g.z,g.x,g.z],n=Math.ceil(Math.hypot(X-x,Z-z)/.5);for(let i=0;i<=n;i++){const u=x+(X-x)*i/(n||1),v=z+(Z-z)*i/(n||1),e=estorba(u,v,.35)||(puestos.some(p=>Math.hypot(p.x-u,p.z-v)<1.1)?'un puesto':'');if(e){falla(false,'Recorrido '+(g.ruta??[x,z])+' pasa sobre '+e+' en '+[u.toFixed(1),v.toFixed(1)]);break}}}
}
// La plazoleta del Rosario tiene un solo piso.
falla(!d['7_34'][2].some(([t,r])=>(t===5||t===1)&&r.some(([x,z])=>x>1851&&x<1899&&z>8525&&z<8575)),'Otro piso se cruza con la losa del Rosario')
// Cada edificio, en su lote y con su altura.
const todos=celdas.flatMap(id=>d[id][1].map(p=>[id,...p]))
for(const [k,pisos,x,z,nombre] of [['003109024001',9,2095,8400,'Hotel Continental'],['003110023003',12,2130,8432,'Lerner'],['003110023002',10,2100,8460,'Monserrate'],['003109024003',9,2064,8446,'Aviatur'],
 ['003109024005',5,2028,8450,'Jiménez 4-56'],['003109024004',4,2049,8447,'Zaragoza'],['003110018005',6,1922,8528,'Antonio Nariño'],['003109024008',6,1977,8470,'Uribe'],
 ['003109015002',3,1760,8455,'Palacio de San Francisco'],['003110009001',5,1700,8530,'Pedro A. López'],['003110010003',9,1750,8522,'Henry Faux'],['003110005009',10,1652,8512,'Cubillos'],['003109011010',13,1650,8440,'Banco Agrario'],
 ['003110005005',10,1568,8534,'Jiménez con Novena'],['003110001018',8,1490,8620,'Neos'],['003108022006',8,1318,8610,'San Victorino, costado norte'],['003108015004',9,1200,8600,'San Victorino, Carrera 13'],['003109005017',7,1459,8560,'Jiménez con Décima']]){
 const p=todos.filter(q=>dentro(x,z,q[4]));falla(p.length===1&&p[0][2]===pisos,nombre+': '+(p.length?p.map(q=>q[2]+' pisos'):'no está'))
 if(p.length!==1)continue
 const l=lotes[k].anillo;for(const [a,b] of p[0][4])falla(l.some((q,i)=>{const e=l[(i+1)%l.length],u=e[0]-q[0],v=e[1]-q[1],t=Math.max(0,Math.min(1,((a-q[0])*u+(b-q[1])*v)/(u*u+v*v||1)));return Math.hypot(a-q[0]-t*u,b-q[1]-t*v)<.3}),nombre+' se sale del lote')
 falla((conjuntoDe(p[0][0])??[]).filter(g=>!g.mod.prepararCelda&&g.mod.sustituye?.(p[0][1],p[0][0],2)).length===1,nombre+' sin fachada propia o con dos')
}
// Ningún edificio repetido encima de otro.
const {lotesJimenez}=await cargar('avenidaJimenezDatos').catch(()=>({lotesJimenez:{}})),adentro=r=>{let m=[0];const X=r.map(p=>p[0]),Z=r.map(p=>p[1]);for(let x=Math.min(...X)+1;x<Math.max(...X);x+=2.5)for(let z=Math.min(...Z)+1;z<Math.max(...Z);z+=2.5)if(dentro(x,z,r))m.push([x,z]);return m.slice(1)}
for(const l of Object.values(lotesJimenez).flat())if(l[6]){const q=adentro(l[4]);for(const o of todos)if(o[1]!==l[0]){const k=q.filter(p=>dentro(...p,o[4])).length;falla(k<q.length*.35,'Dos edificios en el mismo lote: '+l[6]+' y '+o[1])}}
falla(!todos.some(q=>dentro(1874,8546,q[4])),'Hay un edificio encima de la plazoleta del Rosario')

// A pie, de la Séptima al Parque Germania, sin pisar el carril salvo en los cruces.
const paso=.5,x0=1440,z0=7890,W=2160,H=1440,libre=new Uint8Array(W*H).fill(1),R=.35
const tapar=(x,z,X,Z,f)=>{for(let j=Math.max(0,Math.floor((z-z0)/paso));j<=Math.min(H-1,(Z-z0)/paso);j++)for(let i=Math.max(0,Math.floor((x-x0)/paso));i<=Math.min(W-1,(X-x0)/paso);i++)if(libre[j*W+i]&&f(x0+(i+.5)*paso,z0+(j+.5)*paso))libre[j*W+i]=0}
for(const [,,,,r] of todos){const X=r.map(p=>p[0]),Z=r.map(p=>p[1]);tapar(Math.min(...X),Math.min(...Z),Math.max(...X),Math.max(...Z),(x,z)=>dentro(x,z,r))}
for(const [x,z,w,f,a] of muros){const q=(w+f)/2+1;tapar(x-q,z-q,x+q,z+q,(u,v)=>Math.abs((u-x)*Math.cos(a)+(v-z)*Math.sin(a))<w/2+R&&Math.abs((v-z)*Math.cos(a)-(u-x)*Math.sin(a))<f/2+R)}
for(const id of celdas)for(const [x,z] of d[id][3])tapar(x-.6,z-.6,x+.6,z+.6,(u,v)=>Math.hypot(u-x,v-z)<.3+R)
for(let j=0;j<H;j++)libre[j*W]=libre[j*W+W-1]=0
const cruces=[[1655,1800],[1880,1916],[1955,1982],[2132,2152]]
for(let j=0;j<H;j++)for(let i=0;i<W;i++){const x=x0+(i+.5)*paso,z=z0+(j+.5)*paso;if(libre[j*W+i]&&x<2330&&z>8100&&!cruces.some(([a,b])=>x>a&&x<b)&&invasionTM(x,z,.2))libre[j*W+i]=0}
const en=(x,z)=>Math.floor((z-z0)/paso)*W+Math.floor((x-x0)/paso)
function llega(a,b){const q=[a],v=new Int32Array(W*H).fill(-1);v[a]=0;for(let k=0;k<q.length;k++){const c=q[k];if(c===b)return v[c]*paso;for(const e of [1,-1,W,-W]){const n=c+e;if(libre[n]&&v[n]<0){v[n]=v[c]+1;q.push(n)}}}return 0}
const camino=llega(en(1452,8592),en(2492,7899));falla(camino>1700&&camino<2300,'No se puede caminar de la Décima al Parque Germania: '+camino)

console.log('Triángulos por celda (lejos/media/cerca), antes y ahora:');for(const id of celdas)console.log(' ',id,antes[id].join('/'),'→',peso[id].join('/'),(100*(peso[id][2]/antes[id][2]-1)).toFixed(1)+' % de cerca')
await limpiar()
if(fallas.length){console.error(fallas.length+' fallas:\n- '+[...new Set(fallas)].slice(0,25).join('\n- '));process.exit(1)}
console.log('Avenida Jiménez: bien.',camino,'m a pie,',(performance.now()-inicio|0)+' ms');process.exit(0)
