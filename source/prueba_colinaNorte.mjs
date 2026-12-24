// Colina Campestre norte y occidente: cada torre en su predio, caras hacia afuera, rejas y árboles fuera de la calzada y el andén,
// porterías abiertas, detalle sólo donde da a la calle y tope de peso por celda.
import assert from 'node:assert/strict'
globalThis.createImageBitmap??=async()=>({width:2048,height:512,close(){}})
globalThis.OffscreenCanvas??=class{getContext(){return {drawImage(){},getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)})}}}
const {preparar}=await import('./prueba_carga.mjs')
const {cargar,construirSector,mats}=await preparar(false),m=await cargar('colinaNorte'),c0=await cargar('colina'),datos=await cargar('colinaNorteDatos'),T=await import('../dist/three.module.min.js')
const {readFile}=await import('node:fs/promises'),{gunzipSync}=await import('node:zlib')
const abrir=async c=>{for(const k of ['urbana/','','norte/'])try{return JSON.parse(gunzipSync(await readFile(new URL('../dist/ciudad/'+k+c+'.bin',import.meta.url))))}catch{}}
const {hypot,max,min}=Math,seg=(x,z,a,b)=>{const u=b[0]-a[0],v=b[1]-a[1],t=max(0,min(1,((x-a[0])*u+(z-a[1])*v)/(u*u+v*v||1)));return hypot(x-a[0]-u*t,z-a[1]-v*t)}
const vias=[],predios={}
for(let i=-21;i<-11;i++)for(let j=-24;j<-18;j++){const d=await abrir(i+'_'+j);if(!d)continue;for(const v of d[0])if(!/^(Vía|Conector)/.test(v[2]))vias.push([v[0]/100,v[3].map(p=>p.map(q=>q/10))]);for(const e of d[1])predios[e[0]]=[i+'_'+j,e[3].map(p=>p.map(q=>q/10))]}
const libre=(x,z)=>{let d=99;for(const [w,l] of vias)for(let k=1;k<l.length;k++)d=min(d,seg(x,z,l[k-1],l[k])-w);return d}
const dentro=(r,x,z)=>{let s=false;for(let i=0,j=r.length-1;i<r.length;j=i++)if((r[i][1]>z)!==(r[j][1]>z)&&x<(r[j][0]-r[i][0])*(z-r[i][1])/(r[j][1]-r[i][1])+r[i][0])s=!s;return s}
const junto=(r,x,z)=>{let d=99;for(let i=0,j=r.length-1;i<r.length;j=i++)d=min(d,seg(x,z,r[j],r[i]));return d}
let torres=0,cierres=0
await construirSector('-16_-21',0)
for(const c in datos.torres)for(const id in datos.torres[c]){
 torres++;const [tipo,,cuerpos]=datos.torres[c][id];assert.equal(predios[id]?.[0],c,'predio en otra celda '+id);assert.ok(c0.tipos[tipo],'sin tipo '+tipo);assert.ok(m.sustituye(+id,c))
 for(const [a,b,r,l,g,lg] of cuerpos){assert.ok(b>a&&l.length===r.length/2&&lg.length===g.length/2);for(let i=0;i<r.length;i+=2)assert.ok(dentro(predios[id][1],r[i],r[i+1])||junto(predios[id][1],r[i],r[i+1])<.7,'torre fuera de su lote '+id)}
}
assert.ok(torres>=420,'faltan torres: '+torres)
// Rejas y setos: por dentro del andén y sin tapar su propia portería.
for(const c in datos.cierres)for(const [e,x,z,X,Z] of datos.cierres[c]){
 cierres++;assert.ok(c0.estilosCierre[e],'cierre sin estilo '+e)
 for(const t of [0,.25,.5,.75,1]){const a=x+(X-x)*t,g=z+(Z-z)*t;assert.ok(libre(a,g)>2.5,`cierre sobre el andén ${a.toFixed(1)},${g.toFixed(1)}: ${libre(a,g).toFixed(2)}`)}
}
let porterias=0
for(const c in datos.porterias)for(const [,x,z,u,v,caseta] of datos.porterias[c]){
 porterias++;for(const [a,o] of [[-6,.3],[3,0],[-2.8,-.3],[2.8,-.3],[0,4],...(caseta?[[6.3,1.3],[6.3,3.9]]:[])])assert.ok(libre(x+u*a-v*o,z+v*a+u*o)>2,`portería sobre la vía ${x},${z}`)
 for(const k in datos.cierres)for(const [,a,g,A,G] of datos.cierres[k])assert.ok(seg(x,z,[a,g],[A,G])>2.4,'portería tapada '+x+','+z)}
for(const c in datos.arboles)for(const [x,z] of datos.arboles[c])assert.ok(libre(x,z)>.5,'árbol en la calzada '+x+','+z)
for(const [x,z] of datos.cupos){assert.ok(libre(x,z)>2.5,'carro parqueado en la calle '+x+','+z);for(const id in predios)assert.ok(!dentro(predios[id][1],x,z),'carro dentro de un edificio '+id)}
for(const c in datos.parques)for(const [x,z] of datos.parques[c]){assert.ok(libre(x,z)>7,'juegos sobre la calle '+x+','+z);for(const id in predios)assert.ok(junto(predios[id][1],x,z)>6.5,'juegos contra un edificio '+id)}
assert.ok(cierres>600&&porterias>=70)
// Caras: la espalda no se dibuja, así que ninguna fachada mira hacia adentro ni ninguna cubierta hacia abajo.
const todas={};for(const g of [datos.torres])for(const c in g)for(const id in g[c])(todas[c]??={})[id]=g[c][id]
for(const c of ['-16_-21','-19_-21','-19_-20','-14_-21','-13_-20'])for(const n of [0,1,2]){
 let malas=0,fachadas=0,techos=0
 for(const id in todas[c]){
  const f=todas[c][id],esTorre=!!datos.torres[c]?.[id],r=esTorre?f[2].map(q=>n<2?q[4]:q[2]):[f[2]],anillos=r.map(q=>q.reduce((a,v,i)=>(i%2?a.at(-1).push(v):a.push([v]),a),[]))
  const b={box(){},rod(){},face:(q,p,_,uv)=>{
   assert.ok(p.length<5&&p.flat().every(Number.isFinite)&&uv?.every(Number.isFinite)!==false,'cara mala '+id)
   if(q!=='urbano')return
   const [A,B,C]=p.map(v=>new T.Vector3(...v)),N=B.clone().sub(A).cross(C.clone().sub(A));if(N.length()<.05)return;N.normalize()
   if(uv[1]===-2){if(Math.abs(N.y)>.5){techos++;assert.ok(N.y>.99,'cubierta al revés '+id)}return}
   if(uv[1]<0)return
   fachadas++;const x=(p[0][0]+p[2][0])/2,z=(p[0][2]+p[2][2])/2,en=k=>anillos.some(r=>dentro(r,x+N.x*k,z+N.z*k));if(en(.3)&&!en(-.3))malas++
  }}
  c0.torre(b,n,id,[f[0],{...f[1],fino:4},f[2]],()=>0,T,mats)
 }
 assert.ok(techos>20&&fachadas>60&&!malas,`${c} nivel ${n}: ${techos} cubiertas, ${fachadas} fachadas, ${malas} al revés`)
}
// La -16_-19 se mide con el almacén de almacenesNorte.js ya puesto: sin él era 4185, 10131 y 30294.
// Peso frente a la base (24-dic-2026) [lejos, media, cerca]. La fila -19 se comparte con el centro del barrio, ya unido: el tope vale para los dos juntos.
// La -13_-20 suma 633 triángulos de cerca por la malla fina de ladera (quebradas, crucesZonas.js).
const antes={"-20_-22":[4217,10263,34280],"-20_-21":[4896,11578,44917],"-20_-20":[4563,9347,34404],"-20_-19":[9150,25344,114472],"-19_-22":[4775,10196,33527],"-19_-21":[5507,10315,30944],"-19_-20":[7284,14616,53642],"-19_-19":[8879,16063,86473],"-18_-22":[6135,16395,50431],"-18_-21":[4837,9455,39473],"-18_-20":[5838,14277,47388],"-18_-19":[6189,12082,62419],"-17_-22":[8115,18353,65213],"-17_-21":[6055,15579,49541],"-17_-20":[4109,12278,36788],"-17_-19":[6758,15836,62295],"-16_-22":[6268,15652,48888],"-16_-21":[4940,11528,43435],"-16_-20":[4877,10509,33982],"-16_-19":[4195,10488,33948],"-15_-22":[6569,15169,43647],"-15_-21":[6943,15081,50201],"-15_-20":[7976,16788,57222],"-15_-19":[5631,14172,46887],"-14_-22":[6094,14181,43068],"-14_-21":[6463,13889,44100],"-14_-20":[6633,15378,51782],"-14_-19":[7191,15371,54587],"-13_-22":[9296,19910,53772],"-13_-21":[7187,16109,55304],"-13_-20":[5619,13176,46808],"-13_-19":[4244,9379,40650],"-12_-21":[7504,15745,56030],"-12_-20":[7027,17083,61260]}
for(const c in antes){
 const r=[];for(const n of [0,1,2]){let t=0;(await construirSector(c,n)).traverse(o=>{if(o.isMesh)t+=(o.geometry.index?.count??o.geometry.attributes.position.count)/3*(o.isInstancedMesh?o.count:1)});r.push(Math.round(t));assert.ok(t<=antes[c][n]*(n===2?1.2:1.02),`${c} se pasó del tope a nivel ${n}: ${t}`)}
 console.log(c,r.map((t,n)=>t+' ('+((t/antes[c][n]-1)*100).toFixed(1)+' %)').join('  '))
}
// El juego pide el módulo en cada celda armada que tiene datos: sin eso vuelven los edificios genéricos.
const {conjuntoDe}=await cargar('sedes'),faltan=m.celdasColinaNorte.filter(c=>antes[c]&&!conjuntoDe(c)?.some(q=>q.mod.celdasColinaNorte))
assert.ok(!faltan.length,'celdas sin colinaNorte: '+faltan)
console.log(torres,'torres,',cierres,'tramos de cierre y',porterias,'porterías: en su sitio y dentro del peso.');process.exit(0)
