// La Cabrera: edificios en su lote, caras hacia afuera, nada sobre calzada ni andén, separadores de pasto y tope de peso.
import assert from 'node:assert/strict'
globalThis.createImageBitmap??=async()=>({width:2048,height:512,close(){}})
globalThis.OffscreenCanvas??=class{getContext(){return {drawImage(){},getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)})}}}
const {preparar}=await import('./prueba_carga.mjs')
const {cargar,construirSector,mats}=await preparar(false),m=await cargar('laCabrera'),datos=await cargar('laCabreraDatos')
const {readFile}=await import('node:fs/promises'),{gunzipSync}=await import('node:zlib')
const abrir=async c=>{for(const k of ['urbana/','','norte/'])try{return JSON.parse(gunzipSync(await readFile(new URL('../dist/ciudad/'+k+c+'.bin',import.meta.url))))}catch{}}
const {hypot,max,min}=Math,seg=(x,z,a,b)=>{const u=b[0]-a[0],v=b[1]-a[1],t=max(0,min(1,((x-a[0])*u+(z-a[1])*v)/(u*u+v*v||1)));return hypot(x-a[0]-u*t,z-a[1]-v*t)}
const vias=[],predios={}
for(let i=2;i<6;i++)for(let j=2;j<6;j++){const d=await abrir(i+'_'+j);for(const v of d[0])vias.push([v[0]/100,v[3].map(p=>p.map(q=>q/10))]);for(const e of d[1])predios[e[0]]=[i+'_'+j,e]}
// Metros libres desde el borde de la calzada más cercana.
const libre=(x,z)=>{let d=99;for(const [w,l] of vias)for(let k=1;k<l.length;k++)d=min(d,seg(x,z,l[k-1],l[k])-w);return d}
// Metros a la huella más cercana: algunos lotes del catastro ya llegan hasta el andén.
const huellas=Object.values(datos.edificios).flatMap(c=>Object.values(c).map(e=>e[2][0][2])),junto=(x,z)=>{let d=99;for(const r of huellas)for(let i=0,j=r.length-2;i<r.length;j=i,i+=2)d=min(d,seg(x,z,[r[j],r[j+1]],[r[i],r[i+1]]));return d}
let edificios=0,jardineras=0
for(const c in datos.edificios)for(const id in datos.edificios[c]){
 edificios++;assert.equal(predios[id]?.[0],c,'predio en otra celda '+id);assert.ok(m.sustituye(+id,c))
}
assert.ok(edificios>=80)
// Jardineras y muros: por dentro del andén (2,5 m).
for(const c of m.celdasLaCabrera)m.murosInstitucionales(c,(x,z,w,l,a)=>{jardineras++;for(const s of [-.5,0,.5]){const X=x+Math.cos(a)*w*s,Z=z+Math.sin(a)*w*s;assert.ok(libre(X,Z)>2.3,`sobre el andén ${c} ${X.toFixed(1)},${Z.toFixed(1)}: ${libre(X,Z).toFixed(2)}`)}})
for(const c in datos.arboles)for(const [x,z] of datos.arboles[c])assert.ok(libre(x,z)>.5,'árbol en la calzada '+x+','+z)
// Separadores: pasto en las dos calzadas de la 86, la 87 y la Novena; no en los andenes.
for(const p of [[700,579],[700,735.5],[950,743],[887.5,650]])assert.ok(m.separadorVerde(...p),'separador sin pasto '+p)
for(const p of [[700,590],[820,725],[878,650],[950,755]])assert.ok(!m.separadorVerde(...p),'andén con pasto '+p)
// Peso frente a la V8.0.65 [lejos, media, cerca]: +20 % de cerca como tope; a media distancia y lejos no sube (2 % por los árboles nuevos).
const antes={'3_3':[12604,27634,108108],'4_3':[12498,28082,106497],'3_4':[11421,24095,107258],'4_4':[11203,31311,129466],'3_5':[14156,31570,115935],'4_5':[26838,61263,198126]}
for(const c in antes)for(const n of [0,1,2]){
 const g=await construirSector(c,n);let t=0,pasto=0,losa=0;const ladrillo=[]
 g.traverse(o=>{if(!o.isMesh)return;const k=o.geometry.index?.count??o.geometry.attributes.position.count;t+=k/3*(o.isInstancedMesh?o.count:1);if(o.material===mats.ladrilloFoto)ladrillo.push(o)
  if(o.material===mats.grass&&n===2){const p=o.geometry.attributes.position;for(let i=0;i<p.count;i++)if(m.separadorVerde(p.getX(i),p.getZ(i)))pasto++}
  if(n===2&&(o.material===mats.pielPopular||o.material===mats['pielPopular-media'])){const p=o.geometry.attributes.position;for(let i=0;i<p.count;i++)if(m.separadorVerde(p.getX(i),p.getZ(i)))losa++}})
 console.log(c,n,Math.round(t),'antes',antes[c][n]);assert.ok(t<=antes[c][n]*(n===2?1.2:1.02),'se pasó del tope')
 if(n===2)assert.ok(ladrillo.length,'sin edificios de ladrillo');if(n===2&&(c==='3_3'||c==='4_3')){console.log('separador: pasto',pasto,'losa',losa);assert.ok(pasto>60&&losa<300,'separadores con losa '+losa)}
 // Ninguna cara de ladrillo por debajo de 4 m sobre la calzada ni el andén.
 for(const o of ladrillo){const p=o.geometry.attributes.position;for(let i=0;i<p.count;i+=4){const x=p.getX(i),z=p.getZ(i);if(libre(x,z)<=1.7)assert.ok(junto(x,z)<.4,'ladrillo sobre la vía '+x+','+z+' '+libre(x,z).toFixed(2))}}
}
// Las caras miran hacia afuera: el juego no dibuja la espalda. Y de lejos sólo la fachada de una pieza.
for(const c of ['4_3','4_4','4_5'])for(const n of [1,2]){
 const T=await import('../dist/three.module.min.js'),V=p=>new T.Vector3(...p),caras=[],b={face:(q,p)=>caras.push([q,p]),box(){},rod(){}},anillos=Object.values(datos.edificios[c]).map(e=>e[2][0][2])
 for(const _ of m.dibujar(b,{id:c},n,null,()=>0,T,mats));
 let malas=0,techos=0,una=0
 for(const [q,p] of caras){
  const a=V(p[0]),N=V(p[1]).sub(a).cross(V(p[2]).sub(a)).normalize()
  if(p.length===3&&q!=='solid'){techos++;assert.ok(N.y>.99,'techo al revés');continue}
  if(q==='urbano')una++;else if(q!=='glass')continue
  // Los pisos retirados caen dentro del contorno de abajo: se miran los bajos.
  if(q==='glass'&&p[0][1]>m.alturaPiso(4))continue
  if(n===1)assert.notEqual(q,'glass','detalle a media distancia')
  // Al revés: adelante hay edificio y atrás no. Dos lotes pegados tienen edificio a ambos lados.
  const C=p.reduce((s,v)=>s.add(V(v)),V([0,0,0])).divideScalar(4),en=k=>{const x=C.x+N.x*k,z=C.z+N.z*k;return anillos.some(r=>{let d=false;for(let i=0,j=r.length-2;i<r.length;j=i,i+=2)if((r[i+1]>z)!==(r[j+1]>z)&&x<(r[j]-r[i])*(z-r[i+1])/(r[j+1]-r[i+1])+r[i])d=!d;return d})}
  if(en(.4)&&!en(-.4))malas++
 }
 console.log(c,n,'una pieza',una,'techos',techos,'hacia adentro',malas);assert.ok(techos>20&&una>20&&!malas,'fachadas al revés '+malas)
}
// La Novena # 84-40 y la torre de rombos: lo que las distingue.
assert.equal(datos.edificios['4_4'][1838415297][1].b,'punta');assert.equal(datos.edificios['4_5'][1906351008][0],'rombos')
console.log(edificios,'edificios,',jardineras,'jardineras y muros, separadores, árboles y peso correctos.');process.exit(0)
