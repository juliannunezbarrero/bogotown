// Lindaraja: parque completo y caminable, edificios en su lote y una sola vez, nada sobre calzada ni andén, caras hacia afuera y tope de peso.
import assert from 'node:assert/strict'
globalThis.createImageBitmap??=async()=>({width:2048,height:512,close(){}})
globalThis.OffscreenCanvas??=class{getContext(){return {drawImage(){},getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)})}}}
const {preparar}=await import('./prueba_carga.mjs')
const {cargar,construirSector,mats}=await preparar(false),m=await cargar('lindaraja'),D=await cargar('lindarajaDatos'),T=await import('../dist/three.module.min.js')
const {readFile}=await import('node:fs/promises'),{gunzipSync}=await import('node:zlib'),{hypot,max,min,abs}=Math
const abrir=async c=>{for(const k of ['urbana/','','norte/'])try{return JSON.parse(gunzipSync(await readFile(new URL('../dist/ciudad/'+k+c+'.bin',import.meta.url))))}catch{}}
const seg=(x,z,a,b)=>{const u=b[0]-a[0],v=b[1]-a[1],t=max(0,min(1,((x-a[0])*u+(z-a[1])*v)/(u*u+v*v||1)));return hypot(x-a[0]-u*t,z-a[1]-v*t)}
const vias=[],predios={}
for(let i=-21;i<-15;i++)for(let j=-12;j<-6;j++){const c=i+'_'+j,d=await abrir(c);if(!d)continue;for(const v of d[0])vias.push([v[0]/100,v[3].map(p=>p.map(q=>q/10))]);for(const e of d[1])predios[e[0]]=[c,e[3].flat().map(q=>q/10)]}
// Metros libres desde el borde de la calzada; el andén llega a 2,6.
const cajas=vias.map(([w,l])=>[w,l,min(...l.map(p=>p[0]))-14,max(...l.map(p=>p[0]))+14,min(...l.map(p=>p[1]))-14,max(...l.map(p=>p[1]))+14])
const libre=(x,z)=>{let d=14;for(const [w,l,a,c,e,g] of cajas)if(x>a&&x<c&&z>e&&z<g)for(let k=1;k<l.length;k++)d=min(d,seg(x,z,l[k-1],l[k])-w);return d}
const en=(r,x,z)=>{let s=false;for(let i=0,j=r.length-2;i<r.length;j=i,i+=2)if((r[i+1]>z)!==(r[j+1]>z)&&x<(r[j]-r[i])*(z-r[i+1])/(r[j+1]-r[i+1])+r[i])s=!s;return s}
const huellas=Object.values(predios).map(p=>p[1]).map(r=>[r,min(...r.filter((_,i)=>i%2===0)),max(...r.filter((_,i)=>i%2===0))]),ocupado=(x,z)=>huellas.some(([r,a,c])=>x>a&&x<c&&en(r,x,z))
const {conjuntoDe,prepararSede}=await cargar('sedes'),todos=o=>Object.values(o).flat()
for(const c of m.celdasLindaraja){await prepararSede(c);assert.ok((conjuntoDe(c)??[]).some(q=>q.mod.celdasLindaraja),'sedes.js no carga '+c)}
// --- Caminos: se llega a pie de la Carrera 74 a la Carrera 79, sin entrar a una casa. ---
const tramos=todos(D.caminos);let senderos=0,calles=0
for(const [tono,w,p] of tramos)for(let k=1;k<p.length;k++){const [a,b]=[p[k-1],p[k]],L=hypot(b[0]-a[0],b[1]-a[1]);if(tono==='L'||tono==='T')senderos+=L;else calles+=L
 for(let t=0;t<=1;t+=.25){const x=a[0]+(b[0]-a[0])*t,z=a[1]+(b[1]-a[1])*t;assert.ok(!ocupado(x,z)&&libre(x,z)>0,'camino mal puesto '+tono+' '+x.toFixed(1)+','+z.toFixed(1))}}
const cerca=(x,z,r=5)=>tramos.some(([,,p])=>p.some((q,k)=>k&&seg(x,z,p[k-1],q)<r))
for(const [x,z] of [[-4416,-2270.5],[-4458,-2269],[-4512,-2291],[-4548,-2303],[-4600,-2327],[-4668,-2320],[-4714,-2356],[-4749,-2327]])assert.ok(cerca(x,z),'falta sendero en '+x+','+z)
assert.ok(senderos>600,'senderos '+senderos)
// Los senderos viejos del mapa no quedan debajo de los nuevos, y la lámina de pasto no cruza la Carrera 78.
for(const c of ['-18_-9','-17_-8']){const d=await abrir(c);for(const g of [d[0].map(v=>v[3]),d[1].map(e=>e[3]),d[2].map(q=>q[1]),d[3]])for(const l of g)if(Array.isArray(l[0]))l.forEach(p=>{p[0]/=10;p[1]/=10});else{l[0]/=10;l[1]/=10}
 const antes=d[2].filter(q=>q[0]===6).length;m.arboladoOnce(c,d);assert.ok(d[2].filter(q=>q[0]===6).length<antes,'sendero doble en '+c)
 for(const v of d[0])for(const [x,z] of v[3])assert.ok(!d[2].some(q=>q[0]<3&&(q[2]==='cobertura'||q[2]==='ladera')&&en(q[1].flat(),x,z)),'pasto sobre '+v[2])}
// --- Nada invade vía ni andén. ---
for(const [x,z] of todos(D.arboles))assert.ok(libre(x,z)>2.7&&!ocupado(x,z)&&!tramos.some(([,w,p])=>p.some((q,k)=>k&&seg(x,z,p[k-1],q)<w+.5)),'árbol '+x+','+z)
for(const [t,x,z] of [...todos(D.muebles),...todos(D.garitas)])assert.ok(libre(x,z)>2.7&&!ocupado(x,z),t+' '+x+','+z)
for(const [t,p] of todos(D.muros))for(const [x,z] of p)assert.ok(libre(x,z)>2.6,'muro '+t+' '+x+','+z+' '+libre(x,z).toFixed(2))
assert.ok(todos(D.canchas).length&&todos(D.puentes).length&&D.plazoleta.p.length===4)
// --- Edificios: en su lote, una sola vez, y los conjuntos completos. ---
const clase={}
for(const c in D.edificios){const otros=(conjuntoDe(c)??[]).filter(q=>q.mod.sustituye&&!q.mod.celdasLindaraja&&q.mod.arboladoOnce),b=await readFile(new URL('../dist/edificios/'+c+'.bin',import.meta.url)).catch(()=>null),fotos=b?JSON.parse(gunzipSync(b)).edificios:{}
 for(const id in D.edificios[c]){const [f,,pisos,ring,cod]=D.edificios[c][id];clase[f]=(clase[f]??0)+1;assert.equal(predios[id]?.[0],c,'predio en otra celda '+id);assert.ok(m.sustituye(+id,c)&&pisos>0&&cod.length===ring.length/2);assert.ok(!fotos[id]&&!otros.some(q=>q.mod.sustituye(+id,c)),'dos modelos en '+id)
  const r=predios[id][1];for(let i=0;i<ring.length;i+=2){let d=99;for(let k=0,j=r.length-2;k<r.length;j=k,k+=2)d=min(d,seg(ring[i],ring[i+1],[r[j],r[j+1]],[r[k],r[k+1]]));assert.ok(d<.3,'fuera del lote '+id)}}}
assert.ok(clase.hilera===13&&clase.bloque>=21&&clase.blanca>=18&&clase.estrella===14&&clase.barril===5&&clase.quinta>=24,JSON.stringify(clase))
assert.ok(calles>4000,'vías internas '+calles)
let carros=0;for(const l of m.parqueaderos)for(const c of l.cupos){carros++;for(const s of [-2.3,0,2.3])assert.ok(libre(c.x+c.u*s,c.z+c.v*s)>2.6&&!ocupado(c.x+c.u*s,c.z+c.v*s),'carro mal puesto '+c.x+','+c.z)}
assert.ok(carros>60)
// --- Caras: pisos al cielo; muros y vidrios, hacia afuera. ---
const lista=(c,n)=>{const l=[],b={face:(q,p,_,uv)=>l.push([q,p.map(v=>new T.Vector3(...v)),uv]),box(){},rod(){}};for(const _ of m.dibujar(b,{id:c},n,null,()=>0,T,{...mats,pielPopular:mats.pielPopular??1}));return l}
let malas=0,total=0
for(const c of m.celdasLindaraja)for(const n of [0,1,2]){
 const anillos=Object.values(D.edificios[c]??{}).map(e=>e[3])
 for(const [q,V,uv] of lista(c,n)){
  assert.ok(V.length<5,'cara de más de cuatro puntos');const N=V[1].clone().sub(V[0]).cross(V[2].clone().sub(V[0]));if(N.length()<1e-7&&V.every(v=>v.y===V[0].y))continue // astilla al triangular una cubierta
  assert.ok(N.length()>1e-7,`cara sin área ${q} ${c} ${V.map(v=>v.toArray().map(k=>+k.toFixed(2)))}`);N.normalize()
  if(q==='road'||q==='old'||V.every(v=>v.y<.4&&v.y>.1&&v.y===V[0].y))assert.ok(N.y>0,'piso al revés '+q)
  if(!(q==='glass'||q==='urbano')||abs(N.y)>.3)continue
  const C=V.reduce((s,v)=>s.add(v),new T.Vector3()).divideScalar(V.length),hay=k=>anillos.some(r=>en(r,C.x+N.x*k,C.z+N.z*k))
  if(n<2)assert.notEqual(q,'glass','detalle a media distancia');if(C.y>14||hypot(V[2].x-V[0].x,V[2].z-V[0].z)<.8)continue;total++;if(hay(.5)&&!hay(-.5))malas++
 }
}
// Las casas parten su lote en rectángulos: alguno se sale medio metro y su muro cae en el borde.
assert.ok(malas<total*.001,'al revés '+malas+' de '+total)
// --- Peso frente a la rama de Santa Bárbara, de donde sale ésta [lejos, media, cerca]. ---
// Las dos -17 llevan ya Niza, universidades y Boyacá: medidas con ellas y sin lindaraja.js.
const antes={'-20_-9':[3070,6584,24682],'-20_-8':[5098,10651,62229],'-19_-10':[6639,14018,42368],'-19_-9':[6993,13762,41542],'-19_-8':[6202,11953,47454],'-19_-7':[9065,22253,84581],'-18_-10':[5370,13687,38028],'-18_-9':[7301,15223,48301],'-18_-8':[7784,16026,49824],'-18_-7':[9921,25787,75262],'-17_-10':[6504,16400,54914],'-17_-9':[6872,17900,59286],'-17_-8':[9017,23339,73666]}
const pasados=[]
for(const c in antes){const v=[];for(const n of [0,1,2]){const g=await construirSector(c,n);let t=0;g.traverse(o=>{if(o.isMesh)t+=(o.geometry.index?.count??o.geometry.attributes.position.count)/3*(o.isInstancedMesh?o.count:1)});v.push(Math.round(t))}
 console.log(c,...v,'antes',...antes[c],v.map((t,n)=>Math.round((t/antes[c][n]-1)*100)+'%').join(' '));v.forEach((t,n)=>{if(t>antes[c][n]*(n===2?1.2:1.02))pasados.push(`${c} nivel ${n}: ${t}`)})}
assert.ok(!pasados.length,'se pasó '+pasados)
console.log(Math.round(senderos),'m de senderos,',Math.round(calles),'m de vías internas,',Object.values(D.edificios).flatMap(o=>Object.keys(o)).length,'edificios,',total,'caras correctas.');process.exit(0)
