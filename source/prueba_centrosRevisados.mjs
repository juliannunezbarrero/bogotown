// Centros comerciales revisados: volúmenes en su lote, nada sobre la calzada, cupos libres, logos con su placa detrás, sin
// letras de fuente y peso de cada celda frente a lo que había (source/centrosRevisadosBase.json).
//   node source/prueba_centrosRevisados.mjs
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
globalThis.createImageBitmap??=async()=>({width:2048,height:512,close(){}})
globalThis.OffscreenCanvas??=class{getContext(){return {drawImage(){},getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)})}}}
const dist=new URL('../dist/',import.meta.url),fetch0=globalThis.fetch,leer=f=>readFile(new URL(f,dist),'utf8')
// Letreros: ninguno de estos módulos ni fichas escribe con una fuente.
for(const f of ['unicentro','unilago','hacienda','bulevarNiza','zonaRosa','andino','titan','portalNorte','hayuelos','parqueColina','centrosRevisados'])assert.ok(!/\b(fill|stroke)Text\(/.test(await leer(f+'.js')),f+' escribe con una fuente')
assert.ok(!/PLAZA IMPERIAL|CENTRO SUBA/.test(await leer('suba.js')),'siguen los letreros de cuadritos')
const {fichas}=await import('./centrosRevisados/logos.mjs');for(const f of fichas)for(const l of JSON.parse(await readFile(new URL('edificios_foto/'+f+'.json',import.meta.url),'utf8')).logos??[])assert.ok(!l.svg?.includes('<text')||/Archies/.test(l.svg),f+' tiene letras de fuente')
globalThis.fetch=async r=>new Response(await readFile(new URL(r,dist)))
const T=await import('../dist/three.module.min.js'),{altura}=await import('../dist/relieve.js'),A=await import('../dist/centrosRevisados.js'),D=await import('../dist/centrosRevisadosDatos.js'),{dentro}=await import('../dist/almacenesMarcas.js'),{genteRevisados}=await import('../dist/centrosRevisadosGente.js')
const celdas=(await leer('sedes.js')).match(/enCeldas\('([^']+)'\),\(\)=>import\('\.\/centrosRevisados\.js'\)/)?.[1].split(' ')??[]
assert.deepEqual([...A.celdasRevisadas].sort(),[...celdas].sort(),'celdas de sedes.js')
for(const [f,suelto] of [['logoBodytech'],['logoLiliPink'],['logoCineColombia'],['logoPlayland',1]])for(const n of [0,1,2]){
 const l=A[f](n);assert.ok(l.length&&l.every(([c,p])=>/^#[0-9a-f]{6}$/.test(c)&&(p.length===3||p.length===4)&&p.flat().every(Number.isFinite)),f)
 if(suelto||!n)continue
 const caja=q=>[0,1].flatMap(i=>[Math.min(...q.flatMap(([,p])=>p.map(v=>v[i]))),Math.max(...q.flatMap(([,p])=>p.map(v=>v[i])))]),a=caja(l.filter(p=>!p[2])),b=caja(l.filter(p=>p[2]))
 assert.ok(b[0]>a[0]&&b[1]<a[1]&&b[2]>=a[2]&&b[3]<=a[3],f+' se sale de su placa')
}
const vias=[],solidos=[],vistos=new Set(),materiales=new Set(['solid','glass','road','paving','pavers','ladrilloFoto','concretoFoto','grass'])
const celda=async id=>{for(const c of ['urbana/','','norte/'])try{return await readFile(new URL('ciudad/'+c+id+'.bin',dist))}catch{}}
for(const id of new Set(celdas.flatMap(c=>{const [i,j]=c.split('_').map(Number);return [-1,0,1].flatMap(a=>[-1,0,1].map(b=>i+a+'_'+(j+b)))}))){
 const crudo=await celda(id);if(!crudo)continue
 const d=JSON.parse(gunzipSync(crudo));for(const p of [...d[0],...d[1]])p[3]=p[3].map(q=>[q[0]/10,q[1]/10])
 // Las vías de servicio de adentro del lote sí cruzan el parqueadero.
 for(const v of d[0])if(!/^Vía de servicio/.test(v[2]))for(let k=1;k<v[3].length;k++)vias.push([v[3][k-1],v[3][k],v[0]/100,v[2]])
 if(!celdas.includes(id)){solidos.push(...d[1]);continue}
 for(const p of d[3]){p[0]/=10;p[1]/=10}for(const z of d[2])z[1]=z[1].map(q=>[q[0]/10,q[1]/10])
 await A.prepararCelda(id);A.arboladoOnce(id,d);const n0=JSON.stringify(d);A.arboladoOnce(id,d);assert.equal(JSON.stringify(d),n0,'idempotente '+id)
 for(const p of d[1]){solidos.push(p);if(A.sustituye(p[0],id))vistos.add(p[0])}
 assert.ok(!d[1].some(p=>p[0]===D.idGraderia),'la gradería de Unicentro sigue como casas')
 const punto=p=>assert.ok(p.every(Number.isFinite)&&p[1]>-9&&p[1]<50,id+' '+p)
 const b={face(m,p){assert.ok(materiales.has(m),m);assert.ok(p.length===3||p.length===4,'cara de '+p.length);p.forEach(punto)},box(m,k,x,y,z,w,h,l){assert.ok(w>0&&h>0&&l>0);punto([x,y,z])},rod(m,k,a,q){punto(a);punto(q)}}
 for(const n of [0,1,2])for(const _ of A.dibujar(b,{id},n,d,altura,T));
 A.murosInstitucionales(id,(...r)=>{assert.ok(r.every(Number.isFinite)&&r[2]>0&&r[3]>0,id);assert.ok(libre([r[0],r[1]])[0]>1,'choque sobre '+libre([r[0],r[1]])[1])})
}
function libre(p){return vias.reduce((m,[a,b,w,s])=>{const u=b[0]-a[0],v=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*u+(p[1]-a[1])*v)/(u*u+v*v||1))),h=Math.hypot(p[0]-a[0]-u*t,p[1]-a[1]-v*t)-w;return h<m[0]?[h,s]:m},[1e9])}
assert.deepEqual([...vistos].sort(),[D.idImperial,D.idImperialNorte,D.idCentroSuba].sort(),'predios')
const contorno=r=>r.flatMap((a,i)=>{const b=r[(i+1)%r.length],n=Math.ceil(Math.hypot(a[0]-b[0],a[1]-b[1])/2)||1;return Array.from({length:n},(_,k)=>[a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n])})
for(const [que,p] of [['plaza Suba',D.suba.plazoleta],['plaza Colina',D.colina.plaza],['plaza Titán',D.titan.plaza],['plaza Santafé',D.santafe.plaza],['prado Dorado',D.dorado.prado],...D.unicentro.asfalto.map((p,i)=>['asfalto Unicentro '+i,p]),...D.lotes.flatMap(l=>l.pisos.map((p,i)=>[l.id+' piso '+i,p]))])for(const q of contorno(p)){const [h,s]=libre(q);assert.ok(h>.8,que+' sobre '+s+' en '+q.map(v=>v.toFixed(1))+' ('+h.toFixed(1)+')')}
for(const [w,l] of D.colina.senderos)for(const q of l)assert.ok(libre(q)[0]>w/2+.5,'sendero sobre '+libre(q)[1]+' '+q)
for(const [que,l] of [['La Colina',D.colina.arboles],['La Colina',D.colina.palmas],['Santafé',D.santafe.arboles],['Dorado',D.dorado.arboles],['Titán',D.titan.palmas]])for(const q of l){assert.ok(libre(q)[0]>1,'árbol de '+que+' sobre '+libre(q)[1]+' '+q);for(const p of solidos)if(Math.hypot(p[3][0][0]-q[0],p[3][0][1]-q[1])<260)assert.ok(!dentro(p[3],...q),'árbol dentro del predio '+p[0]+' '+q)}
for(const l of D.lotes)for(const [i,c] of l.cajones.entries()){
 assert.ok(l.pisos.some(p=>dentro(p,c.x,c.z)),l.id+' cupo fuera del asfalto '+c.x.toFixed(1)+','+c.z.toFixed(1))
 for(const p of solidos)if(Math.hypot(p[3][0][0]-c.x,p[3][0][1]-c.z)<260)assert.ok(!dentro(p[3],c.x,c.z),l.id+' cupo bajo el predio '+p[0]+' '+c.x.toFixed(1)+','+c.z.toFixed(1))
 for(const o of l.cajones.slice(i+1))assert.ok(Math.hypot(o.x-c.x,o.z-c.z)>2.2,l.id+' cupos encimados '+c.x.toFixed(1)+','+c.z.toFixed(1))
}
for(const g of genteRevisados)for(const q of g.ruta?[[g.ruta[0],g.ruta[1]],[g.ruta[2],g.ruta[3]]]:[[g.x,g.z]]){assert.ok(libre(q)[0]>.5,'gente en '+libre(q)[1]+' '+q);for(const p of solidos)if(Math.hypot(p[3][0][0]-q[0],p[3][0][1]-q[1])<260)assert.ok(!dentro(p[3],...q),'gente dentro del predio '+p[0]+' '+q)}
// Peso de la celda completa: +20 % de cerca y +2 % a media distancia y de lejos.
globalThis.fetch=fetch0
const {preparar}=await import('./prueba_carga.mjs'),{construirSector}=await preparar(false),base=JSON.parse(await readFile(new URL('centrosRevisadosBase.json',import.meta.url))),tabla=[]
for(const id of process.env.SIN_PESO?[]:celdas){
 assert.ok(base[id],'sin medida previa de '+id)
 for(const [n,tope] of [[0,1.02],[1,1.02],[2,1.2]]){let c=0;(await construirSector(id,n)).traverse(o=>{if(o.isMesh){const g=o.geometry;c+=(g.index?g.index.count:g.attributes.position?.count??0)/3*(o.isInstancedMesh?o.count:1)}});const r=c/base[id][n];tabla.push(id+' '+['lejos','media','cerca'][n]+' '+base[id][n]+' → '+c+' ('+(r>=1?'+':'')+((r-1)*100).toFixed(1)+' %)');if(!process.env.VER)assert.ok(r<=tope,tabla.at(-1))}
}
console.log(tabla.join('\n'));console.log('Centros revisados: '+celdas.length+' celdas, '+D.lotes.reduce((s,l)=>s+l.cupos.length,0)+' cupos nuevos')
process.exit(0)
