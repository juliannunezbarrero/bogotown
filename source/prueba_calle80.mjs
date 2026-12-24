// Calle 80: el Puente de Guadua y su gemelo se cruzan de lado a lado, dejan pasar buses y camiones, y no invaden la calzada.
//   node source/prueba_calle80.mjs
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import * as T from '../dist/three.module.min.js'
const dist=new URL('../dist/',import.meta.url)
globalThis.fetch=async r=>new Response(await readFile(new URL(String(r).split('?')[0],dist)))
const C=await import('../dist/calle80.js').catch(()=>null)
assert.ok(C,'La Calle 80 no tiene módulo: no hay Puente de Guadua')
const D=await import('../dist/calle80Datos.js'),R=await import('../dist/relieve.js'),{altura}=R
const {pasarelas}=await import('../dist/pasarelas.js'),{nivelPasarela}=await import('../dist/perfilPasarela.js'),{datosPasarelas,cotaPasarela}=await import('../dist/pasarelasDatos.js')
const sedes=await readFile(new URL('sedes.js',dist),'utf8'),celdas=sedes.match(/enCeldas\('([^']+)'\),\(\)=>import\('\.\/calle80\.js'\)/)?.[1].split(' ')??[]
assert.deepEqual([...C.celdas80].sort(),[...celdas].sort(),'celdas de sedes.js')
await R.cargarRelieve();for(const id of celdas)await C.prepararCelda(id)
const {hypot,min,max,abs}=Math,lerp=(a,b,t)=>a+(b-a)*t
const vias=[],crudas=new Map(),leerCelda=async id=>{for(const c of ['urbana/','','norte/'])try{return await readFile(new URL('ciudad/'+c+id+'.bin',dist))}catch{}return null}
for(const c of celdas){const [i,j]=c.split('_').map(Number);for(let a=-1;a<2;a++)for(let b=-1;b<2;b++){const id=i+a+'_'+(j+b);if(crudas.has(id))continue;const cruda=await leerCelda(id);if(!cruda)continue;const d=JSON.parse(gunzipSync(cruda));crudas.set(id,d);for(const v of d[0])for(let k=1;k<v[3].length;k++)vias.push([v[3][k-1].map(q=>q/10),v[3][k].map(q=>q/10),v[0]/100,v[2]])}}
const aSeg=(p,a,b)=>{const u=b[0]-a[0],w=b[1]-a[1],t=max(0,min(1,((p[0]-a[0])*u+(p[1]-a[1])*w)/(u*u+w*w||1)));return hypot(p[0]-a[0]-u*t,p[1]-a[1]-w*t)}
const enVia=(p,m=0)=>vias.find(([a,b,w])=>aSeg(p,a,b)<w+m)
// 1. Las cotas del dibujo son las del piso.
const puentes=datosPasarelas.filter(p=>p[0].startsWith('Puente de Guadua'));assert.equal(puentes.length,3)
for(const [nombre,,refs,piezas] of puentes)for(const [,,q] of piezas){const y=D.cotasPieza(q,altura),alto=cotaPasarela(refs,altura);q.forEach((p,i)=>assert.ok(abs(y[i]-nivelPasarela(p,alto,.32,altura))<.011,nombre+' cota '+i+': '+y[i]+' y '+nivelPasarela(p,alto,.32,altura)))}
// 2. Gálibo: 4,9 m libres entre la calzada y el fondo, en todo el ancho de cada calzada.
let galibo=1e9
for(const q of [D.tableroGuadua,D.tableroGemelo,D.enlace,D.munon]){const y=D.cotasPieza(q,altura);for(let i=1;i<q.length;i++)for(let t=0;t<=1;t+=.1){const p=[lerp(q[i-1][0],q[i][0],t),lerp(q[i-1][1],q[i][1],t)];if(enVia(p,1.9))galibo=min(galibo,lerp(y[i-1],y[i],t)-.55-altura(...p)-.19)}}
assert.ok(galibo>4.9,'gálibo '+galibo.toFixed(2))
// 3. De pie a pie sin escalones ni huecos, a pie o en bicicleta, por el centro y por los lados.
const peaton=pasarelas(T,new T.Scene(),altura)
const camino=[...[...D.rampaSur].reverse(),...D.tableroGuadua.slice(1),...D.enlace,...D.tableroGemelo.slice(1),...D.rampaNorte.slice(1)]
let muestras=0,tope=0
for(const lado of [0,-.9,.9])for(const ida of [1,-1]){
 const l=ida>0?camino:[...camino].reverse();let previo=0,x0,z0
 for(let i=1;i<l.length;i++){
  const a=l[i-1],b=l[i],L=hypot(b[0]-a[0],b[1]-a[1]);if(L<.01)continue
  const m=[-(b[1]-a[1])/L*lado,(b[0]-a[0])/L*lado],n=Math.ceil(L/.3)
  for(let k=lado?1:0;k<=(lado?n-1:n);k++){
   const x=lerp(a[0],b[0],k/n)+m[0],z=lerp(a[1],b[1],k/n)+m[1],aqui=previo&&x0!=null?previo+altura(x0,z0)-altura(x,z):0,h=peaton.piso(x,z,aqui)
   assert.ok(h>0,'sin piso en '+x.toFixed(1)+','+z.toFixed(1)+' lado '+lado+' previo '+aqui.toFixed(2));assert.ok(D.enCiclopuente(x,z));previo=h;x0=x;z0=z;muestras++;tope=max(tope,h)
  }
 }
}
assert.ok(tope>6.5,'el puente no sube: '+tope)
// 4. Estribos, rampas y pilares fuera de toda calzada.
for(const id of celdas)C.obstaculosTerrazas(id,(x,z,w,d,g=0)=>{for(const s of [-1,0,1])for(const t of [-1,0,1]){const p=[x+Math.cos(g)*s*w/2-Math.sin(g)*t*d/2,z+Math.sin(g)*s*w/2+Math.cos(g)*t*d/2],v=enVia(p,.5);assert.ok(!v,'estribo sobre '+v?.[3]+' en '+p)}})
for(const [,,,piezas] of puentes)for(const [,,q,pilares] of piezas)for(const i of pilares)assert.ok(!enVia(q[i],1),'pilar en la calzada '+q[i])
// 5. Dibujo: caras de tres o cuatro puntos, hacia afuera de la calzada, peso con tope y celda idempotente.
const S=await import('../dist/calle80Separador.js'),{invasionTM}=await import('../dist/carrilTM.js')
// Los separadores van en pasto y no montan en calzada ni en carril de TransMilenio; sus árboles tampoco.
for(const [x,z] of [[-480,1398],[-3300,527],[-5300,38],[-8000,-392],[-8700,-752]])assert.ok([-14,-12,-10,-8,-6,-4,-2,0,2,4,6,8,10,12,14].some(k=>C.separadorVerde(x,z+k)>0),'sin separador de pasto en '+x+','+z)
let monta=0,islas=0
for(const r of [...S.contornos,...S.bandas]){islas++;for(let i=0;i<r.length;i+=2){const j=(i+2)%r.length,x=(r[i]+r[j])/2,z=(r[i+1]+r[j+1])/2,v=vias.length&&enVia([x,z],-.75);if(v)monta++}}
assert.equal(monta,0,'separador sobre la calzada')
let copas=0,tajadas=0
for(const [id,l] of Object.entries(S.copas))for(const [x,z] of l){copas++;assert.ok(!enVia([x,z],.35),'árbol en la calzada '+x+','+z);assert.ok(!invasionTM(x,z,.4),'árbol en el carril '+x+','+z)}
for(const l of Object.values(S.pasto))for(const r of l){tajadas++;let x=0,z=0;for(let i=0;i<r.length;i+=2){x+=r[i]/r.length*2;z+=r[i+1]/r.length*2;}assert.ok(!invasionTM(x,z)&&!enVia([x,z],-.1),'pasto sobre un carril en '+x.toFixed(1)+','+z.toFixed(1))}
assert.ok(C.separadorVerde.sinPintar(-3300,470)===3||C.separadorVerde.sinPintar(-3300,540)===3,'andén sin ladrillo')
const {frentes}=await import('../dist/calle80Frentes.js'),vistos=new Set(),pesos={}
const topes={'-38_-4':[700,1900,6500],'-38_-5':[700,1500,3200]},general=[1000,1800,7500]
for(const id of celdas){
 const d=crudas.get(id);for(const p of d[3]){p[0]/=10;p[1]/=10}for(const z of d[2])z[1]=z[1].map(q=>[q[0]/10,q[1]/10]);for(const p of d[1])p[3]=p[3].map(q=>[q[0]/10,q[1]/10])
 const bordes=d[4].length;C.arboladoOnce(id,d);assert.equal(bordes-d[4].length,S.sueltos[id]?.length??0,'retazos de andén en el cruce '+id);const n0=JSON.stringify(d);C.arboladoOnce(id,d);assert.equal(JSON.stringify(d),n0,'idempotente '+id);assert.ok(!d[2].some(z=>z[0]===6&&D.sobraSendero.some(p=>z[1].some(q=>hypot(q[0]-p[0],q[1]-p[1])<1.2))),'queda el sendero a ras '+id)
 for(const p of d[1])if(p[0] in frentes){assert.ok(C.sustituye(p[0]));assert.ok(!vistos.has(p[0]),'predio dos veces '+p[0]);vistos.add(p[0])}
 for(const n of [0,1,2]){
  let c=0;const punto=p=>assert.ok(p.every(Number.isFinite)&&p[1]>-9&&p[1]<46,id+' '+p)
  // Nada de las fachadas baja a menos de 3 m sobre una calzada (la huella del catastro ya roza una vía de servicio: 0,35 m de margen). El puente tiene su propia revisión de gálibo.
  const calle=p=>{if(n===2&&!topes[id]&&p[1]<3){const v=enVia([p[0],p[2]],-.35);assert.ok(!v,id+' fachada sobre '+v?.[3]+' en '+p.map(q=>q.toFixed(1)))}}
  const b={face(m,p){assert.ok(['solid','paving','glass','ladrilloFoto','urbano','grass','road'].includes(m),m);assert.ok(p.length===3||p.length===4);p.forEach(punto);if(m!=='grass'&&m!=='road')p.forEach(calle);c+=p.length-2},box(){c+=12},rod(m,k,a,q,r,s,N=7){punto(a);punto(q);c+=N*2}}
  for(const _ of C.dibujar(b,{id},n,d,altura,T,null));(pesos[id]??=[])[n]=c;assert.ok(c<=(topes[id]??general)[n],id+' pesa '+c+' en '+n)
 }
}
assert.deepEqual([...vistos].sort(),Object.keys(frentes).map(Number).sort(),'frentes sin predio')
const peor=Object.entries(pesos).sort((a,b)=>b[1][2]-a[1][2])[0]
console.log('Calle 80: gálibo mínimo '+galibo.toFixed(2)+' m, '+muestras+' pasos de lado a lado, tope '+tope.toFixed(1)+' m, '+vistos.size+' frentes, '+islas+' separadores con '+copas+' árboles; la celda más cargada '+peor[0],peor[1].join('/'));process.exit(0)
