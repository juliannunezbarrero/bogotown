// Santa Ana Oriental: cada casa en su predio, techos hacia arriba, muros hacia afuera, nada sobre calzada ni andén,
// separadores de la 109 en pasto, portería y tope de peso.
import assert from 'node:assert/strict'
globalThis.createImageBitmap??=async()=>({width:2048,height:512,close(){}})
globalThis.OffscreenCanvas??=class{getContext(){return {drawImage(){},getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)})}}}
const {preparar}=await import('./prueba_carga.mjs')
const {cargar,construirSector,mats}=await preparar(false),m=await cargar('santaAna'),datos=await cargar('santaAnaDatos')
const {readFile}=await import('node:fs/promises'),{gunzipSync}=await import('node:zlib')
const abrir=async c=>{for(const k of ['urbana/','','norte/'])try{return JSON.parse(gunzipSync(await readFile(new URL('../dist/ciudad/'+k+c+'.bin',import.meta.url))))}catch{}}
const {hypot,max,min}=Math,seg=(x,z,a,b)=>{const u=b[0]-a[0],v=b[1]-a[1],t=max(0,min(1,((x-a[0])*u+(z-a[1])*v)/(u*u+v*v||1)));return hypot(x-a[0]-u*t,z-a[1]-v*t)}
const vias=[],predios={}
for(let i=4;i<10;i++)for(let j=-10;j<-6;j++){const d=await abrir(i+'_'+j);if(!d)continue;for(const v of d[0])vias.push([v[0]/100,v[3].map(p=>p.map(q=>q/10))]);for(const e of d[1])predios[e[0]]=[i+'_'+j,e]}
const libre=(x,z)=>{let d=99;for(const [w,l] of vias)for(let k=1;k<l.length;k++)d=min(d,seg(x,z,l[k-1],l[k])-w);return d}
let casas=0,cierres=0,portones=0
for(const grupo of [datos.casas,datos.edificios])for(const c in grupo)for(const id in grupo[c]){casas++;assert.equal(predios[id]?.[0],c,'predio en otra celda '+id)}
assert.ok(casas>=440,'faltan casas: '+casas)
// Las que ya tenían modelo se conservan: Zenith, la Séptima y las de foto.
for(const id of [958684484,682084347,1619970767])assert.ok(!Object.values(datos.casas).some(c=>c[id]),'se pisó un modelo existente '+id)
// Muros, setos y portones: por dentro del andén.
for(const c of m.celdasSantaAna)m.murosInstitucionales(c,(x,z,w,l,a)=>{cierres++;for(const s of [-.5,0,.5]){const X=x+Math.cos(a)*w*s,Z=z+Math.sin(a)*w*s;assert.ok(libre(X,Z)>2.6,`sobre el andén ${c} ${X.toFixed(1)},${Z.toFixed(1)}: ${libre(X,Z).toFixed(2)}`)}})
for(const c in datos.cierres)for(const t of datos.cierres[c])if(t[7])portones++
assert.ok(cierres>800&&portones>250,'pocos cierres '+cierres+' o portones '+portones)
for(const c in datos.arboles)for(const [x,z] of datos.arboles[c])assert.ok(libre(x,z)>.5,'árbol en la calzada '+x+','+z)
for(const p of [[1440,-2036],[1726,-2078]])assert.ok(m.separadorVerde(...p),'separador sin pasto '+p)
for(const p of [[1440,-2010],[1838,-2200]])assert.ok(!m.separadorVerde(...p),'andén con pasto '+p)
// Peso frente a la V8.0.65 [lejos, media, cerca].
const antes={'5_-9':[12854,28456,122743],'5_-8':[13715,32687,114832],'5_-7':[15870,35225,136411],'6_-9':[14448,32500,113110],'6_-8':[14095,31479,111303],'6_-7':[12832,29364,109995],'7_-9':[13310,28160,106678],'7_-8':[13146,30128,108233],'7_-7':[13523,31027,110710],'8_-9':[11622,23564,88024],'8_-8':[16778,35156,135998],'8_-7':[11284,24276,97452]}
for(const c in antes){
 const r=[];for(const n of [0,1,2]){let t=0;(await construirSector(c,n)).traverse(o=>{if(o.isMesh)t+=(o.geometry.index?.count??o.geometry.attributes.position.count)/3*(o.isInstancedMesh?o.count:1)});r.push(Math.round(t));assert.ok(t<=antes[c][n]*(n===2?1.2:1.02),`${c} se pasó del tope a nivel ${n}: ${t}`)}
 console.log(c,r.map((t,n)=>t+' ('+((t/antes[c][n]-1)*100).toFixed(1)+' %)').join('  '))
}
// Caras: el juego no dibuja la espalda. Las placas miran arriba y, a media distancia, la fachada mira fuera de su huella.
const T=await import('../dist/three.module.min.js')
for(const c of ['5_-8','6_-8','7_-8','8_-7']){
 const caras=[],b={face:(q,p)=>{assert.ok(p.length<5&&p.flat().every(Number.isFinite),'cara mala en '+c);caras.push([q,p])},box(){},rod(){}}
 for(const _ of m.dibujar(b,{id:c},1,null,()=>0,T,mats));
 let techos=0,malas=0,fachadas=0
 for(const [q,p] of caras){
  const [A,B,C]=p.map(v=>new T.Vector3(...v)),N=B.clone().sub(A).cross(C.clone().sub(A)).normalize()
  if(q==='urbano'&&p.length===3){techos++;assert.ok(N.y>.99,'placa al revés en '+c);continue}
  if(q!=='urbano')continue
  fachadas++;const x=(p[0][0]+p[2][0])/2,z=(p[0][2]+p[2][2])/2,en=k=>Object.values({...datos.casas[c],...datos.edificios[c]}).some(e=>{const r=e[2][0][2],X=x+N.x*k,Z=z+N.z*k;let d=false;for(let i=0,j=r.length-2;i<r.length;j=i,i+=2)if((r[i+1]>Z)!==(r[j+1]>Z)&&X<(r[j]-r[i])*(Z-r[i+1])/(r[j+1]-r[i+1])+r[i])d=!d;return d})
  if(en(.4)&&!en(-.4))malas++
 }
 assert.ok(techos>40&&fachadas>150&&malas<=fachadas*.01,`${c}: ${techos} techos, ${fachadas} fachadas, ${malas} al revés`)
}
console.log(casas,'casas y edificios,',cierres,'tramos de cierre,',portones,'portones: en su sitio y dentro del peso.');process.exit(0)
