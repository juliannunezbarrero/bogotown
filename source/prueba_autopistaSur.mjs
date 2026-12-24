// Autopista Sur: separadores de pasto que no montan en la vía, pisos fuera de la calzada, frentes en su lote, volúmenes nuevos sin
// pisar nada, gálibo del puente en obra, y lo que choca puesto donde se dibuja.
//   node source/prueba_autopistaSur.mjs
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import * as T from '../dist/three.module.min.js'
const dist=new URL('../dist/',import.meta.url)
globalThis.fetch=async r=>new Response(await readFile(new URL(String(r).split('?')[0],dist)))
const C=await import('../dist/autopistaSur.js').catch(()=>null)
assert.ok(C,'La Autopista Sur no tiene módulo')
const [R,D,S,F,P,{invasionTM}]=await Promise.all(['relieve','autopistaSurDatos','autopistaSurSeparador','autopistaSurFrentes','autopistaSurPisos','carrilTM'].map(n=>import('../dist/'+n+'.js'))),{altura}=R
const {hypot,min,max,abs,cos,sin,floor}=Math
const sedes=await readFile(new URL('sedes.js',dist),'utf8'),celdas=sedes.match(/enCeldas\('([^']+)'\),\(\)=>import\('\.\/autopistaSur\.js'\)/)?.[1].split(' ')??[]
assert.deepEqual([...C.celdasAutopista].sort(),[...celdas].sort(),'celdas de sedes.js')
await R.cargarRelieve();for(const id of celdas)await C.prepararCelda(id)
const crudas=new Map(),vias=new Map(),G=24,clave=(x,z)=>floor(x/G)*4096+floor(z/G)
for(const c of celdas){const [i,j]=c.split('_').map(Number);for(let a=-1;a<2;a++)for(let b=-1;b<2;b++){const id=i+a+'_'+(j+b);if(crudas.has(id))continue;let q;try{q=await readFile(new URL('ciudad/urbana/'+id+'.bin',dist))}catch{continue}
 const d=JSON.parse(gunzipSync(q));crudas.set(id,d)
 for(const v of d[0])for(let k=1;k<v[3].length;k++){const s=[v[3][k-1].map(q=>q/10),v[3][k].map(q=>q/10),v[0]/100,v[2]],w=s[2]+4;for(let x=floor((min(s[0][0],s[1][0])-w)/G);x<=floor((max(s[0][0],s[1][0])+w)/G);x++)for(let z=floor((min(s[0][1],s[1][1])-w)/G);z<=floor((max(s[0][1],s[1][1])+w)/G);z++){const n=x*4096+z;vias.has(n)?vias.get(n).push(s):vias.set(n,[s])}}}}
const aSeg=(p,a,b)=>{const u=b[0]-a[0],w=b[1]-a[1],t=max(0,min(1,((p[0]-a[0])*u+(p[1]-a[1])*w)/(u*u+w*w||1)));return hypot(p[0]-a[0]-u*t,p[1]-a[1]-w*t)}
const enVia=(p,m=0)=>(vias.get(clave(...p))??[]).find(([a,b,w])=>aSeg(p,a,b)<w+m)
const dentro=(r,x,z)=>{let s=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[c,d]=r[j];if(b>z!==d>z&&x<(c-a)*(z-b)/(d-b)+a)s=!s}return s}
// 1. Separadores: hay pasto donde lo hay en la realidad, y ni él ni sus árboles montan en calzada o carril.
const verdes=Object.values(S.pasto).flat().map(r=>r.reduce((o,v,i)=>(i%2?o.at(-1).push(v):o.push([v]),o),[]))
for(const [x,z] of [[-3700,12250],[-4650,12543],[-5400,12961],[-5980,13125],[-6500,13449],[-7350,13915],[-8130,14178],[-8950,14725]]){let hay=0;for(let k=-26;k<=26;k++)hay+=C.separadorVerde(x,z+k)>0||verdes.some(r=>dentro(r,x,z+k));assert.ok(hay>=2,'sin separador de pasto en '+x+','+z)}
let tajadas=0,copas=0;const enCarril=[]
for(const r of verdes){tajadas++;const [x,z]=r.reduce((o,p)=>[o[0]+p[0]/r.length,o[1]+p[1]/r.length],[0,0]);if(dentro(r,x,z)){if(invasionTM(x,z))enCarril.push([x,z]);assert.ok(!enVia([x,z],-.1),'pasto sobre la calzada en '+x.toFixed(1)+','+z.toFixed(1))}}
for(const l of Object.values(S.copas))for(const [x,z] of l){copas++;assert.ok(!enVia([x,z],.35)&&!invasionTM(x,z,.4),'árbol en la vía '+x+','+z)}
assert.equal(enCarril.length,0,'pasto sobre carriles de TransMilenio: '+enCarril.slice(0,8).map(p=>p.map(v=>v.toFixed(1))).join(' '))
assert.equal(C.separadorVerde.sinPintar(-3700,12271),3,'andén sin ladrillo');assert.equal(C.separadorVerde.sinPintar(-3700,12250),2,'sardineles de colores en el separador')
// 2. Pisos de los lotes: contornos simples y fuera de toda calzada.
let pisos=0;for(const l of Object.values(P.pisos))for(const [t,r] of l){pisos++;assert.ok((t===1||t===5)&&r.length>2);for(const p of r)assert.ok(!enVia(p,-.35),'piso sobre '+enVia(p,-.35)?.[3]+' en '+p)}
// 3. Puente en obra: 5 m libres sobre cada calzada.
let galibo=1e9;const {eje,alto,ancho}=D.puenteBosa
for(let i=1;i<eje.length;i++)for(let t=0;t<=1;t+=.05)for(const s of [-1,-.5,0,.5,1]){const a=eje[i-1],b=eje[i],l=hypot(b[0]-a[0],b[1]-a[1]),p=[a[0]+(b[0]-a[0])*t-(b[1]-a[1])/l*s*ancho/2,a[1]+(b[1]-a[1])*t+(b[0]-a[0])/l*s*ancho/2];if(enVia(p,.5))galibo=min(galibo,(altura(...a)+alto[i-1])*(1-t)+(altura(...b)+alto[i])*t-1.5-altura(...p)-.19)}
assert.ok(galibo>4.9,'gálibo '+galibo.toFixed(2))
// 3b. Pasarelas nuevas: 4,9 m libres sobre la calzada, y se cruzan de un andén al otro sin huecos ni escalones.
const {pasarelasAutopista}=await import('../dist/autopistaSurPasarelas.js'),{pasarelas}=await import('../dist/pasarelas.js'),{datosPasarelas,cotaPasarela}=await import('../dist/pasarelasDatos.js'),{nivelPasarela}=await import('../dist/perfilPasarela.js')
for(const l of pasarelasAutopista)for(const q of [...l[2],...l[3].flatMap(p=>p[2])])await R.cargarPagina(q[0],q[1])
const peaton=pasarelas(T,new T.Scene(),altura);let pasos=0,libre=1e9
for(const [nombre,,refs,piezas] of pasarelasAutopista){
 assert.ok(datosPasarelas.some(p=>p[0]===nombre),'no la carga el juego: '+nombre)
 const cota=cotaPasarela(refs,altura)
 for(const [,,l] of piezas)for(let i=1;i<l.length;i++)for(let t=0;t<=1;t+=.1){const a=l[i-1],b=l[i],p=[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];if(enVia(p,.4))libre=min(libre,nivelPasarela(a,cota,.32,altura)*(1-t)+nivelPasarela(b,cota,.32,altura)*t-.55-altura(...p)-.19)}
 const [tablero,...bajan]=piezas,punta=bajan.filter(q=>q[2][0][0]===tablero[2][0][0]).at(-1),otra=bajan.filter(q=>q[2][0][0]===tablero[2].at(-1)[0]).at(-1);assert.ok(punta&&otra,nombre+' sin bajada')
 const camino=[...[...punta[2]].reverse(),...tablero[2].slice(1),...otra[2].slice(1)]
 for(const l of [camino,[...camino].reverse()]){let previo=0,x0,z0;for(let i=1;i<l.length;i++){const a=l[i-1],b=l[i],L=hypot(b[0]-a[0],b[1]-a[1]),n=Math.ceil(L/.3);if(L<.01)continue;for(let k=0;k<=n;k++){const x=a[0]+(b[0]-a[0])*k/n,z=a[1]+(b[1]-a[1])*k/n,aqui=x0!=null?previo+altura(x0,z0)-altura(x,z):0,h=peaton.piso(x,z,aqui);assert.ok(h>0,nombre+' sin piso en '+x.toFixed(1)+','+z.toFixed(1)+' a '+aqui.toFixed(2));previo=h;x0=x;z0=z;pasos++}}}
}
assert.equal(pasarelasAutopista.length,6);assert.ok(libre>4.7,'pasarela a '+libre.toFixed(2)+' m de la calzada')
// 4. Cada cuadra: volúmenes nuevos sin pisar vías ni vecinos, frentes una sola vez, caras de tres o cuatro puntos y peso con tope.
// Casas del puente de Venecia y predios de los puentes de la Avenida Bosa, ya demolidos.
const demolidos=new Set([2211874321,2211874322,2211874323,2211874324,2211874372,2211874373,2211874374,2211874375,2211874376,2204735103,2204735104,2204735105,2204735106,2204739076])
const vistos=new Set,pesos={},general=[1300,1900,5200];let comparados=0,culatas=0
for(const id of celdas){
 const d=structuredClone(crudas.get(id));for(const p of d[3]){p[0]/=10;p[1]/=10}for(const z of d[2])z[1]=z[1].map(q=>[q[0]/10,q[1]/10]);for(const p of d[1])p[3]=p[3].map(q=>[q[0]/10,q[1]/10])
 C.arboladoOnce(id,d);const n0=JSON.stringify(d);C.arboladoOnce(id,d);assert.equal(JSON.stringify(d),n0,'idempotente '+id)
 for(const p of d[1]){
  assert.ok(!demolidos.has(p[0]),'sigue en pie '+p[0])
  if(p[0]>=2999370000&&p[0]<2999372000||D.huellas[p[0]])for(let i=0;i<p[3].length;i++){const a=p[3][i],b=p[3][(i+1)%p[3].length],l=hypot(b[0]-a[0],b[1]-a[1]);for(let s=0;s<l;s+=2){const q=[a[0]+(b[0]-a[0])*s/l,a[1]+(b[1]-a[1])*s/l],v=enVia(q,.3);assert.ok(!v,p[0]+' sobre '+v?.[3]+' en '+q);const o=d[1].find(w=>w!==p&&dentro(w[3],...q)&&dentro(w[3],q[0]+.3,q[1]+.3)&&dentro(w[3],q[0]-.3,q[1]-.3));assert.ok(!o,p[0]+' se mete en '+o?.[0]+' en '+q)}}
  if(p[0] in F.frentes){assert.ok(C.sustituye(p[0]));assert.ok(!vistos.has(p[0]),'predio dos veces '+p[0]);vistos.add(p[0])}
 }
 // Algunas huellas del catastro ya rozan una vía de servicio: ahí sólo se mira lo que sale del muro.
 const bajos=[],catastro=d[1].filter(p=>p[0] in F.frentes&&!D.huellas[p[0]]&&p[0]<2999370000).map(p=>p[3])
 for(const n of [0,1,2]){
  let c=0;const punto=p=>assert.ok(p.every(Number.isFinite)&&p[1]>-14&&p[1]<75,id+' '+p)
  const b={face(m,p,_,uv){if(m==='urbano'){const alto=max(...p.map(q=>q[1]))-min(...p.map(q=>q[1])),largo=hypot(p[0][0]-p[1][0],p[0][2]-p[1][2]),v=floor(min(uv[1],uv[5])/512),t=uv[5]-uv[1];assert.ok(v>=17&&v<=31&&(uv[1]%16)+t<16.01,'pisos mal codificados '+uv);if(alto>20&&largo>2.5){culatas++;assert.equal(floor(uv[0]/256)%4,1,id+': torre con costado ciego en '+p[0].map(q=>q.toFixed(0)))}}assert.ok(['solid','paving','glass','ladrilloFoto','urbano','grass','road','old'].includes(m),m);assert.ok(p.length===3||p.length===4);p.forEach(punto);if(n===2&&['solid','glass','ladrilloFoto','urbano'].includes(m))for(const q of p)if(q[1]<2.6){bajos.push(q);const v=enVia([q[0],q[2]],-.35);assert.ok(!v||catastro.some(r=>r.some((a,i)=>aSeg([q[0],q[2]],a,r[(i+1)%r.length])<.45)),id+' '+m+' sobre '+v?.[3]+' en '+q.map(w=>w.toFixed(1)))}c+=p.length-2},box(){c+=12},rod(m,k,a,q){punto(a);punto(q);c+=14}}
  for(const _ of C.dibujar(b,{id},n,d,altura,T,null));(pesos[id]??=[])[n]=c;assert.ok(c<=general[n],id+' pesa '+c+' en '+n)
 }
 // Lo que choca se dibuja ahí mismo: en cada esquina de una caja baja hay un vértice, con el mismo ángulo.
 C.obstaculosTerrazas(id,(x,z,w,l,g)=>{if(g===undefined)return;for(const s of [-1,1])for(const t of [-1,1]){const p=[x+cos(g)*s*w/2-sin(g)*t*l/2,z+sin(g)*s*w/2+cos(g)*t*l/2];comparados++;assert.ok(bajos.some(q=>hypot(q[0]-p[0],q[2]-p[1])<.3),'choque sin dibujo en '+p.map(q=>q.toFixed(1)));assert.ok(!enVia(p,.2),'obstáculo sobre la vía en '+p)}})
}
const perdidos=Object.keys(F.frentes).map(Number).filter(n=>!vistos.has(n));assert.equal(perdidos.length,0,'frentes sin predio: '+perdidos)
const peor=Object.entries(pesos).sort((a,b)=>b[1][2]-a[1][2])[0]
console.log('Autopista Sur: '+vistos.size+' predios, '+pisos+' pisos, '+tajadas+' tajadas de pasto y '+copas+' árboles; gálibo del puente en obra '+galibo.toFixed(2)+' m; seis pasarelas, '+pasos+' pasos, '+libre.toFixed(2)+' m libres; '+comparados+' choques comparados; '+culatas+' costados de torre con ventanas; la celda más cargada '+peor[0],peor[1].join('/'));process.exit(0)
