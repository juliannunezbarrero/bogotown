// Santa Bárbara Occidental: cada edificio en su lote y una sola vez, caras hacia afuera, puertas y jardineras fuera del andén, y tope de peso.
import assert from 'node:assert/strict'
globalThis.createImageBitmap??=async()=>({width:2048,height:512,close(){}})
globalThis.OffscreenCanvas??=class{getContext(){return {drawImage(){},getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)})}}}
const {preparar}=await import('./prueba_carga.mjs')
const {cargar,construirSector,mats}=await preparar(false),m=await cargar('santaBarbara'),D=await cargar('santaBarbaraDatos'),T=await import('../dist/three.module.min.js')
const {readFile}=await import('node:fs/promises'),{gunzipSync}=await import('node:zlib'),{hypot,max,min,abs}=Math
const abrir=async c=>{for(const k of ['urbana/','','norte/'])try{return JSON.parse(gunzipSync(await readFile(new URL('../dist/ciudad/'+k+c+'.bin',import.meta.url))))}catch{}}
const seg=(x,z,a,b)=>{const u=b[0]-a[0],v=b[1]-a[1],t=max(0,min(1,((x-a[0])*u+(z-a[1])*v)/(u*u+v*v||1)));return hypot(x-a[0]-u*t,z-a[1]-v*t)}
const vias=[],predios={}
for(let i=-7;i<1;i++)for(let j=-13;j<-6;j++){const c=i+'_'+j,d=await abrir(c);if(!d)continue;for(const v of d[0])vias.push([v[0]/100,v[3].map(p=>p.map(q=>q/10))]);for(const e of d[1])predios[e[0]]=[c,e[3].flat().map(q=>q/10)]}
const cajas=vias.map(([w,l])=>[w,l,min(...l.map(p=>p[0]))-14,max(...l.map(p=>p[0]))+14,min(...l.map(p=>p[1]))-14,max(...l.map(p=>p[1]))+14])
// Metros libres desde el borde de la calzada; el andén llega a 2,6.
const libre=(x,z)=>{let d=14;for(const [w,l,a,c,e,g] of cajas)if(x>a&&x<c&&z>e&&z<g)for(let k=1;k<l.length;k++)d=min(d,seg(x,z,l[k-1],l[k])-w);return d}
const en=(r,x,z)=>{let s=false;for(let i=0,j=r.length-2;i<r.length;j=i,i+=2)if((r[i+1]>z)!==(r[j+1]>z)&&x<(r[j]-r[i])*(z-r[i+1])/(r[j+1]-r[i+1])+r[i])s=!s;return s}
const orilla=(r,x,z)=>{let d=99;for(let i=0,j=r.length-2;i<r.length;j=i,i+=2)d=min(d,seg(x,z,[r[j],r[j+1]],[r[i],r[i+1]]));return d}
const {conjuntoDe,prepararSede}=await cargar('sedes'),{edificios}=D;let total=0;const clase={}
for(const c in edificios)for(const id in edificios[c]){
 const [f,,pisos,ring,frente]=edificios[c][id];total++;clase[f]=(clase[f]??0)+1
 assert.equal(predios[id]?.[0],c,'predio en otra celda '+id);assert.ok(m.sustituye(+id,c));assert.equal(frente.length,ring.length/2);assert.ok(pisos>0)
 for(let i=0;i<ring.length;i+=2)assert.ok(orilla(predios[id][1],ring[i],ring[i+1])<.3,'fuera del lote '+id)
}
assert.ok(total>=250&&clase.local>=60&&clase.balcon>=60,JSON.stringify(clase))
// Ningún predio con modelo de fotos se repite.
for(const c in edificios){const b=await readFile(new URL('../dist/edificios/'+c+'.bin',import.meta.url)).catch(()=>null);if(b)for(const id of Object.keys(JSON.parse(gunzipSync(b)).edificios))assert.ok(!edificios[c][id],'dos modelos en el predio '+id)}
// La celda carga el módulo, y ningún otro de la misma celda reclama sus predios.
for(const c of m.celdasSantaBarbara){await prepararSede(c);const g=conjuntoDe(c)??[],yo=g.find(q=>q.mod.sustituye===m.sustituye);assert.ok(yo,'sedes.js no carga '+c)
 for(const id in edificios[c]??{})for(const q of g)if(q!==yo&&(q.mod.arboladoOnce||q.mod.celdasUnicentro))assert.ok(!q.mod.sustituye?.(+id,c),'dos módulos en '+id)}
// Los avisos genéricos (en decímetros) no se montan sobre la vitrina propia.
{const d=await abrir('-3_-10'),antes=d[6].length;d[3]=[];d[6]=d[6].map(a=>[...a]);m.arboladoOnce('-3_-10',d);assert.ok(antes-d[6].length>=8,'avisos genéricos encima: quedan '+d[6].length+' de '+antes)}
let jardineras=0
for(const c of m.celdasSantaBarbara)m.murosInstitucionales(c,(x,z,w,l,a)=>{jardineras++;for(const s of [-.5,0,.5]){const X=x+Math.cos(a)*w*s,Z=z+Math.sin(a)*w*s;assert.ok(libre(X,Z)>2.5,`sobre el andén ${c} ${X.toFixed(1)},${Z.toFixed(1)}: ${libre(X,Z).toFixed(2)}`)}})
assert.ok(jardineras>250,'jardineras '+jardineras)
const huellas=Object.values(predios).map(p=>p[1]);let arboles=0
for(const [x,z] of Object.values(D.arboles).flat()){arboles++;assert.ok(libre(x,z)>2.6&&!huellas.some(r=>en(r,x,z)),'árbol '+x+','+z)}
// Caras: vidrios, ladrillo y ventanas del sombreador miran hacia afuera; a media distancia no hay detalle.
let malas=0,caras=0
for(const c in edificios)for(const n of [1,2]){
 const lista=[],b={face:(q,p)=>lista.push([q,p]),box(){},rod(){}},anillos=Object.values(edificios[c]).map(e=>e[3]);for(const _ of m.dibujar(b,{id:c},n,null,()=>0,T,mats))
 ;for(const [q,p] of lista){
  assert.ok(p.length<5,'cara de más de cuatro puntos');if(n===1)assert.equal(q,'urbano','detalle a media distancia: '+q);if(q!=='urbano'&&q!=='glass')continue
  const V=p.map(v=>new T.Vector3(...v)),N=V[1].clone().sub(V[0]).cross(V[2].clone().sub(V[0])).normalize();if(abs(N.y)>.3){caras++;if(N.y<0)malas++;continue}
  if(p[0][1]>14||n===1)continue;const C=V.reduce((s,v)=>s.add(v),new T.Vector3()).divideScalar(p.length),hay=k=>anillos.some(r=>en(r,C.x+N.x*k,C.z+N.z*k));caras++;if(hay(.6)&&!hay(-.6))malas++
 }
}
assert.ok(caras>4000&&!malas,'al revés '+malas+' de '+caras)
// Peso frente a la rama de la que sale [lejos, media, cerca]: +20 % de cerca y +2 % en lo demás.
const antes={'-5_-10':[8684,24458,70589],'-4_-10':[8706,23080,77257],'-3_-10':[9025,22181,79930],'-2_-10':[8174,22110,73866],'-3_-9':[8947,20028,94482],'-2_-9':[9292,24570,101427],'-4_-9':[8230,22589,73713]}
const F=await cargar('edificiosFoto'),{addMat}=await cargar('render');for(const [a,b] of [['concretoFoto','concrete_wall_004'],['ladrilloFoto','red_bricks_04']])if(!mats[a])addMat(a,b)
globalThis.Image??=class{set src(v){queueMicrotask(()=>this.onload?.())}decode(){return Promise.resolve()}};globalThis.Path2D??=class{}
for(const c in antes){const v=[];await F.prepararFotos(c);for(const n of [0,1,2]){const g=await construirSector(c,n,undefined,undefined,undefined,F);let t=0;g.traverse(o=>{if(o.isMesh)t+=(o.geometry.index?.count??o.geometry.attributes.position.count)/3*(o.isInstancedMesh?o.count:1)});v.push(Math.round(t))}
 console.log(c,...v,'antes',...antes[c],v.map((t,n)=>((t/antes[c][n]-1)*100).toFixed(1)+'%').join(' '));v.forEach((t,n)=>assert.ok(t<=antes[c][n]*(n===2?1.2:1.02),`${c} se pasó en el nivel ${n}: ${t}`))}
console.log(total,'edificios',JSON.stringify(clase),jardineras,'jardineras y muebles,',arboles,'árboles,',caras,'caras correctas.');process.exit(0)
