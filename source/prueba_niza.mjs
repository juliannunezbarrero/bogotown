// Niza: cada casa en su predio y sin pisar modelos que ya existían, techos hacia arriba y muros hacia afuera, patios de los racimos con
// su portería y paso libre, tapias, cercas y árboles fuera de la calzada y del andén, y tope de peso.
import assert from 'node:assert/strict'
globalThis.createImageBitmap??=async()=>({width:2048,height:512,close(){}})
globalThis.OffscreenCanvas??=class{getContext(){return {drawImage(){},getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)})}}}
const {preparar}=await import('./prueba_carga.mjs')
const {cargar,construirSector,mats}=await preparar(false),m=await cargar('niza'),datos=await cargar('nizaDatos')
const {readFile}=await import('node:fs/promises'),{gunzipSync}=await import('node:zlib')
const abrir=async c=>{for(const k of ['urbana/','','norte/'])try{return JSON.parse(gunzipSync(await readFile(new URL('../dist/ciudad/'+k+c+'.bin',import.meta.url))))}catch{}}
const {hypot,max,min,cos,sin}=Math,seg=(x,z,a,b)=>{const u=b[0]-a[0],v=b[1]-a[1],t=max(0,min(1,((x-a[0])*u+(z-a[1])*v)/(u*u+v*v||1)));return hypot(x-a[0]-u*t,z-a[1]-v*t)}
const vias=[],predios={}
for(let i=-18;i<-9;i++)for(let j=-12;j<-4;j++){const d=await abrir(i+'_'+j);if(!d)continue;for(const v of d[0])vias.push([v[0]/100,v[3].map(p=>p.map(q=>q/10))]);for(const e of d[1])predios[e[0]]=i+'_'+j}
const libre=(x,z)=>{let d=99;for(const [w,l] of vias)for(let k=1;k<l.length;k++)if(Math.abs(l[k][0]-x)<400)d=min(d,seg(x,z,l[k-1],l[k])-w);return d}
const cuenta={}
for(const c in datos.casas)for(const [id,f] of Object.entries(datos.casas[c])){assert.equal(predios[id],c,'predio en otra celda '+id);cuenta[f[0]]=(cuenta[f[0]]??0)+1
 // Lo que vuela en el frente no llega a la calzada.
 const [x,z,u,v,L,D]=f[2],o=min(.8,max(.12,D-.1));for(const s of [.1,.9])assert.ok(libre(x+u*L*s+v*o,z+v*L*s-u*o)>0,'frente sobre la calzada '+id)}
assert.ok(cuenta.antigua>=900&&cuenta.racimo>=480&&cuenta.ocho>=280&&cuenta.norte>=95&&cuenta.villas>=120,'faltan casas '+JSON.stringify(cuenta))
// Lo hecho antes se conserva: Carulla, Smart Fit, Éxito, la casa club y Movistar.
for(const id of [165200092,2212619790,2213529149,2212619795])assert.ok(!Object.values(datos.casas).some(c=>c[id]),'se pisó un modelo existente '+id)
let muros=0
for(const c of m.celdasNiza)m.murosInstitucionales(c,(x,z,w,l,a=0)=>{muros++;if(c==='-16_-10'&&w===2.9)return // Arco pintado en el fondo ciego de la Carrera 71A.
 for(const s of [-.5,0,.5]){const X=x+cos(a)*w*s,Z=z+sin(a)*w*s;assert.ok(libre(X,Z)>1,`muro en la calle ${c} ${X.toFixed(1)},${Z.toFixed(1)}: ${libre(X,Z).toFixed(2)}`)}})
for(const c in datos.tapias)for(const [x,z,X,Z] of datos.tapias[c])for(const s of [0,.5,1])assert.ok(libre(x+(X-x)*s,z+(Z-z)*s)>2.9,'tapia sobre el andén en '+c)
let porterias=0;for(const c in datos.porterias)for(const [,,,,a,b] of datos.porterias[c]){porterias++;assert.ok(a+b-2.1>2.4,'portería sin paso en '+c)}
assert.ok(porterias>=20&&muros>1500,'pocas porterías '+porterias+' o muros '+muros)
// Los patios entran una sola vez al mapa de la celda, en concreto.
const d=[[],[],[],[]];m.arboladoOnce('-13_-9',d);m.arboladoOnce('-13_-9',d);assert.equal(d[2].length,datos.pisos['-13_-9'].length);assert.ok(d[2].length>5&&d[2].every(z=>z[0]===5&&z[2]==='losa'&&z[1].length>2))
const e=[[],[],[],[]];m.arboladoOnce('-12_-10',e);assert.ok(e[2].length&&e[2].every(z=>z[2]==='patio'),'Niza VIII pinta sus patios de lejos')
// Alero y chimenea salen del cuerpo del frente: es el que empieza más cerca de la calle.
for(const c in datos.casas)for(const [id,f] of Object.entries(datos.casas[c]))if(f[4].length>1)assert.ok(f[4][0][3]>0,'el primer cuerpo no es el del frente '+id)
// Carros de los patios: sobre el patio, lejos de la calle y registrados una vez.
assert.ok(m.parqueaderos.length>20&&datos.cupos.flat().length>250);for(const [x,z] of datos.cupos.flat())assert.ok(libre(x,z)>4,'carro en la calle '+x+','+z)
assert.match(await readFile(new URL('../dist/ciudad.js',import.meta.url),'utf8'),/losa:\['paving'/)
for(const c in datos.arboles)for(const [x,z] of datos.arboles[c])assert.ok(libre(x,z)>.5,'árbol en la calzada '+x+','+z)
// Peso frente a la base (d6423632) [lejos, media, cerca]: la media distancia y lo lejano no suben más de 2 % en ninguna.
const antes={'-14_-10':[6471,13942,62078],'-13_-10':[6653,10778,50239],'-12_-10':[6204,10314,57240],'-13_-9':[8923,19600,58750],'-12_-9':[9918,21565,62027],'-12_-8':[5909,13516,44932],'-11_-9':[7574,19585,81557],'-16_-10':[7843,21566,50903],'-15_-7':[12313,27335,73283],'-14_-6':[9661,27631,67590],'-13_-6':[8312,22439,68268],'-14_-5':[5501,17666,101744]}
let suma=[0,0]
for(const c in antes){
 const r=[],humedal=c==='-11_-9'||c==='-14_-5'
 for(const n of [0,1,2]){let t=0;(await construirSector(c,n)).traverse(o=>{if(o.isMesh)t+=(o.geometry.index?.count??o.geometry.attributes.position.count)/3*(o.isInstancedMesh?o.count:1)});r.push(Math.round(t));const tope=n===2?humedal?1.1:1.2:1.02;assert.ok(t<=antes[c][n]*tope,`${c} se pasó del tope a nivel ${n}: ${t}`)}
 suma[0]+=antes[c][1];suma[1]+=r[1];console.log(c,r.map((t,n)=>t+' ('+((t/antes[c][n]-1)*100).toFixed(1)+' %)').join('  '))
}
assert.ok(suma[1]<suma[0],'la media distancia del conjunto subió')
// El juego no dibuja la espalda de una cara: techos hacia arriba, muros hacia afuera de la casa.
const T=await import('../dist/three.module.min.js')
for(const c of ['-13_-9','-12_-10','-15_-7','-16_-10'])for(const n of [1,2]){
 const caras=[],b={face:(q,p)=>{assert.ok(p.length<5&&p.flat().every(Number.isFinite),'cara mala en '+c);caras.push([q,p])},box(){},rod(){}}
 for(const _ of m.dibujar(b,{id:c},n,null,()=>0,T,mats));
 let techos=0,muros=0,malos=0;const casas=Object.values(datos.casas[c])
 for(const [q,p] of caras){
  const [A,B,C]=p.map(v=>new T.Vector3(...v)),N=B.clone().sub(A).cross(C.clone().sub(A)).normalize()
  if(p.length===3){techos++;assert.ok(N.y>.6,'techo al revés en '+c)}
  else if(q==='urbano'){muros++
   const x=(p[0][0]+p[2][0])/2,z=(p[0][2]+p[2][2])/2,en=(X,Z)=>casas.some(f=>f[4].some(([r])=>{let s=false;for(let i=0,j=r.length-2;i<r.length;j=i,i+=2)if((r[i+1]>Z)!==(r[j+1]>Z)&&X<(r[j]-r[i])*(Z-r[i+1])/(r[j+1]-r[i+1])+r[i])s=!s;return s}))
   if(en(x+N.x*.3,z+N.z*.3)&&!en(x-N.x*.3,z-N.z*.3))malos++}
 }
 assert.ok(techos>100&&(n===2||muros>150)&&malos<=muros*.02,`${c}: ${techos} techos, ${muros} muros, ${malos} al revés`)
}
console.log(JSON.stringify(cuenta),muros,'cierres,',porterias,'porterías: en su sitio y dentro del peso.');process.exit(0)
