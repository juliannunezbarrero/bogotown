// Avenida Ciudad de Cali: separadores, franjas, muro, barandas y frentes, de Suba a Bosa.
//   node source/prueba_cali.mjs
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import * as T from '../dist/three.module.min.js'
const dist=new URL('../dist/',import.meta.url)
globalThis.fetch=async r=>new Response(await readFile(new URL(String(r).split('?')[0],dist)))
const C=await import('../dist/cali.js').catch(()=>null)
assert.ok(C,'La Cali no tiene módulo: el separador sale en losa')
const S=await import('../dist/caliSeparador.js'),F=await import('../dist/caliFranjas.js'),{frentes}=await import('../dist/caliFrentes.js'),D=await import('../dist/caliDatos.js'),R=await import('../dist/relieve.js'),{altura}=R
const {alEje}=await import('../dist/caliEje.js'),{invasionTM}=await import('../dist/carrilTM.js'),{datosPasarelas,cotaPasarela}=await import('../dist/pasarelasDatos.js'),{nivelPasarela}=await import('../dist/perfilPasarela.js')
const {hypot,min,max,abs,cos,sin}=Math
const sedes=await readFile(new URL('sedes.js',dist),'utf8'),celdas=sedes.match(/enCeldas\('([^']+)'\),\(\)=>import\('\.\/cali\.js'\)/)?.[1].split(' ')??[]
assert.deepEqual([...C.celdasCali].sort(),[...celdas].sort(),'celdas de sedes.js')
await R.cargarRelieve();for(const id of celdas)await C.prepararCelda(id)
// Calzadas de cada celda y sus vecinas, en una rejilla de 32 m.
const crudas=new Map(),rejilla=new Map(),nombres=new Set(),leer=async id=>{for(const c of ['urbana/','','norte/'])try{return JSON.parse(gunzipSync(await readFile(new URL('ciudad/'+c+id+'.bin',dist))))}catch{}return null}
for(const c of celdas){const [i,j]=c.split('_').map(Number);for(let a=-1;a<2;a++)for(let b=-1;b<2;b++){const id=i+a+'_'+(j+b);if(crudas.has(id))continue;const d=await leer(id);if(!d)continue;crudas.set(id,d)
 for(const v of d[0])for(let k=1;k<v[3].length;k++){const p=v[3][k-1].map(q=>q/10),q=v[3][k].map(q=>q/10),w=v[0]/100,s=[p,q,w,v[2]];for(let x=Math.floor((min(p[0],q[0])-9)/32);x<=Math.floor((max(p[0],q[0])+9)/32);x++)for(let z=Math.floor((min(p[1],q[1])-9)/32);z<=Math.floor((max(p[1],q[1])+9)/32);z++){const h=x+'_'+z;rejilla.has(h)?rejilla.get(h).push(s):rejilla.set(h,[s])}}}}
const aSeg=(p,a,b)=>{const u=b[0]-a[0],w=b[1]-a[1],t=max(0,min(1,((p[0]-a[0])*u+(p[1]-a[1])*w)/(u*u+w*w||1)));return hypot(p[0]-a[0]-u*t,p[1]-a[1]-w*t)}
const enVia=(p,m=0)=>(rejilla.get(Math.floor(p[0]/32)+'_'+Math.floor(p[1]/32))??[]).find(([a,b,w])=>aSeg(p,a,b)<w+m)
// 1. Separadores: pasto en Suba, al sur de la 66 y en la Alsacia; ladrillo frente a Plaza Imperial; concreto en el puente del humedal.
const en=(s,f)=>[-3,-2,-1,0,1,2,3].map(o=>C.separadorVerde(...C.enEje(s,o))).find(f)
for(const s of [300,1700,2900,4300,9200,9850,11300,12100,13900,14850,15300])assert.ok(en(s,v=>v>0),'sin separador de pasto a '+s+' m')
assert.ok(en(1000,v=>v<0)&&C.separadorVerde.duro(...C.enEje(1000,0))?.[0]==='pavers','el separador de Plaza Imperial no es de ladrillo');assert.ok(en(3760,v=>v<0)&&!C.separadorVerde.duro(...C.enEje(3760,0)),'hay pasto en el puente del humedal')
assert.equal(C.separadorVerde.sinPintar(...C.enEje(300,14)),3,'andén sin ladrillo en Suba')
let n=0;for(const r of [...S.contornos,...S.bandas]){n++;for(let i=0;i<r.length;i+=2){const j=(i+2)%r.length,p=[(r[i]+r[j])/2,(r[i+1]+r[j+1])/2];assert.ok(!enVia(p,-.75),'separador sobre la calzada en '+p)}}
// 2. Árboles y franjas: nada en calzada ni en carril de TransMilenio, y ninguna franja repetida sobre otra zona.
let copas=0,franjas=0
for(const l of [S.copas,F.hileras])for(const q of Object.values(l))for(const [x,z] of q){copas++;assert.ok(!enVia([x,z],.35),'árbol en la calzada '+x+','+z);assert.ok(!invasionTM(x,z,.4),'árbol en el carril '+x+','+z)}
const dentro=(r,x,z)=>{let s=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[c,d]=r[j];if(b>z!==d>z&&x<(c-a)*(z-b)/(d-b)+a)s=!s}return s}
for(const [id,l] of Object.entries(F.franjas)){const [i,j]=id.split('_').map(Number);for(const [p,r] of l){franjas++;assert.ok('PLAR'.includes(p)&&r.length>2)
 r.forEach((a,k)=>{const b=r[(k+1)%r.length],m=[(a[0]+b[0])/2,(a[1]+b[1])/2];assert.ok(a[0]>=i*256-128.2&&a[0]<=i*256+128.2&&a[1]>=j*256-243.2&&a[1]<=j*256+13.2,'franja fuera de su celda '+id);assert.ok(!enVia(m,2.2),'franja sobre el andén de '+enVia(m,2.2)?.[3]+' en '+m)})}}
assert.equal(new Set(D.torres.map(t=>t[0])).size,3)
// 3. Muro y barandas: chocan donde se dibujan, dentro del separador y sin cerrar un cruce.
const metros=S.muros.reduce((s,q)=>s+q.slice(1).reduce((a,b,i)=>a+hypot(b[0]-q[i][0],b[1]-q[i][1]),0),0);assert.ok(metros>1800,'muro de '+metros)
const cajas=[]
for(const id of celdas){const suyas=[];C.obstaculosTerrazas(id,(x,z,w,d,g=0)=>suyas.push([x,z,w,d,g]));cajas.push(...suyas)
 const vertices=[],b={face(m,p){vertices.push(...p)},box(){},rod(){}},vacio=[[],[],[],[],[],[]];for(const _ of C.dibujar(b,{id},2,vacio,altura,T));
 const altos=vertices.filter(p=>p[1]>.6);if(!suyas.length){assert.equal(altos.length,0,'algo se dibuja sin choque en '+id);continue}
 const local=([x,,z],[X,Z,w,d,g])=>[(x-X)*cos(g)+(z-Z)*sin(g),(z-Z)*cos(g)-(x-X)*sin(g),w,d]
 for(const p of altos)assert.ok(suyas.some(q=>{const [u,v,w,d]=local(p,q);return abs(u)<w/2+.2&&abs(v)<d/2+.08}),'se dibuja fuera de su choque en '+p.map(v=>v.toFixed(1)))
 for(const q of suyas)for(const s of [-1,1]){const x=q[0]+cos(q[4])*s*q[2]*.45,z=q[1]+sin(q[4])*s*q[2]*.45;assert.ok(altos.some(p=>hypot(p[0]-x,p[2]-z)<max(1.2,q[2]*.2)),'choque sin nada dibujado en '+x.toFixed(1)+','+z.toFixed(1))}}
for(const [x,z,,,g] of cajas)for(const t of [-.2,.2]){const v=enVia([x-sin(g)*t,z+cos(g)*t],-.45);assert.ok(!v,'muro sobre '+v?.[3]+' en '+[x,z])}
// 4. Pasarelas: 4,9 m libres sobre cada calzada y se bajan sin huecos.
const mias=datosPasarelas.filter(p=>p[0].startsWith('Avenida Cali'));assert.equal(mias.length,3,'pasarelas')
let galibo=1e9
for(const [,,refs,piezas] of mias){const alto=cotaPasarela(refs,altura);for(const [,,q,pilares] of piezas){const y=q.map(p=>nivelPasarela(p,alto,.32,altura));for(let i=1;i<q.length;i++)for(let t=0;t<=1;t+=.2){const p=[0,1].map(k=>q[i-1][k]+(q[i][k]-q[i-1][k])*t),v=enVia(p,.3);if(v){const g=y[i-1]+(y[i]-y[i-1])*t-.55-altura(...p)-.19;if(g<4.6&&process.env.VER)console.log(p,g,v[3]);galibo=min(galibo,g)}}for(const i of pilares)assert.ok(!enVia(q[i],.4),'pilar en la calzada '+q[i])}}
assert.ok(galibo>4.5,'gálibo '+galibo.toFixed(2))
// 5. Frentes: todos existen, ninguno invade, caras de tres o cuatro puntos, celda idempotente y peso con tope.
const vistos=new Set(),peor=[0,'']
const materiales=['solid','paving','glass','ladrilloFoto','urbano','grass','road','pavers'],topes=[700,1300,4200]
for(const id of celdas){
 const d=crudas.get(id);if(!d)continue
 for(const p of d[3]){p[0]/=10;p[1]/=10}for(const z of d[2])z[1]=z[1].map(q=>[q[0]/10,q[1]/10]);for(const p of d[1])p[3]=p[3].map(q=>[q[0]/10,q[1]/10])
 C.arboladoOnce(id,d);const antes=JSON.stringify(d);C.arboladoOnce(id,d);assert.equal(JSON.stringify(d),antes,'idempotente '+id)
 for(const p of d[1])if(p[0] in frentes){assert.ok(C.sustituye(p[0])&&!vistos.has(p[0]),'predio dos veces '+p[0]);vistos.add(p[0])}
 for(const n of [0,1,2]){
  let c=0;const b={face(m,p){assert.ok(materiales.includes(m),m);assert.ok(p.length===3||p.length===4);for(const q of p)assert.ok(q.every(Number.isFinite)&&q[1]>-9&&q[1]<70,id+' '+q);c+=p.length-2
   if(n===2&&['glass','ladrilloFoto'].includes(m))for(const q of p)if(q[1]<3){const v=enVia([q[0],q[2]],-.35);assert.ok(!v,id+' fachada sobre '+v?.[3]+' en '+q.map(v=>v.toFixed(1)))}},box(){c+=12},rod(){c+=14}}
  for(const _ of C.dibujar(b,{id},n,d,altura,T));assert.ok(c<=topes[n],id+' pesa '+c+' en '+n);if(n===2&&c>peor[0]){peor[0]=c;peor[1]=id}
 }
}
assert.deepEqual(Object.keys(frentes).map(Number).filter(k=>!vistos.has(k)),[],'frentes sin predio')
// 6. Las tres manzanas de Suba ya tienen casas.
assert.ok(crudas.get('-29_-11')[1].filter(p=>p[3][0][1]<-2965).length>120,'manzanas vacías junto a (-7440,-3000)')
console.log('Cali: '+n+' separadores, '+Math.round(metros)+' m de muro, '+franjas+' franjas, '+copas+' árboles, gálibo '+galibo.toFixed(2)+' m, '+vistos.size+' frentes; la celda más cargada '+peor[1]+' con '+peor[0]);process.exit(0)
