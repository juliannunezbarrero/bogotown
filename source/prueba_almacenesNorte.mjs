// Grandes almacenes del norte: volumen en su lote, nada sobre la calzada, logos con su placa detrás, cupos libres y
// peso de cada celda armada frente a lo que había (source/almacenesNorteBase.json).
//   node source/prueba_almacenesNorte.mjs
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
globalThis.createImageBitmap??=async()=>({width:2048,height:512,close(){}})
globalThis.OffscreenCanvas??=class{getContext(){return {drawImage(){},getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)})}}}
const dist=new URL('../dist/',import.meta.url),fetch0=globalThis.fetch
globalThis.fetch=async r=>new Response(await readFile(new URL(r,dist)))
const T=await import('../dist/three.module.min.js'),{altura}=await import('../dist/relieve.js')
const A=await import('../dist/almacenesNorte.js').catch(()=>null)
assert.ok(A,'Los almacenes no tienen módulo: siguen los predios genéricos')
const D=await import('../dist/almacenesNorteDatos.js'),M=await import('../dist/almacenesMarcas.js'),{dentro,celdaDe}=M
const sedes=await readFile(new URL('sedes.js',dist),'utf8'),celdas=sedes.match(/enCeldas\('([^']+)'\),\(\)=>import\('\.\/almacenesNorte\.js'\)/)?.[1].split(' ')??[]
assert.deepEqual([...A.celdasAlmacenes].sort(),[...celdas].sort(),'celdas de sedes.js')
// Logos nuevos: piezas convexas de tres o cuatro puntos; lo que va encima cae sobre la placa.
for(const [f,suelto] of [['logoExitoWow',1],['logoPriceSmartSol']])for(const n of [0,1,2]){
 const l=M[f](n);assert.ok(l.length&&l.every(([c,p])=>/^#[0-9a-f]{6}$/.test(c)&&(p.length===3||p.length===4)&&p.flat().every(Number.isFinite)),f)
 assert.ok(l.reduce((s,[,p])=>s+p.length-2,0)<800,f+' pesado')
 if(suelto||!n)continue
 const caja=q=>[0,1].flatMap(i=>[Math.min(...q.flatMap(([,p])=>p.map(v=>v[i]))),Math.max(...q.flatMap(([,p])=>p.map(v=>v[i])))]),a=caja(l.filter(p=>!p[2])),b=caja(l.filter(p=>p[2]))
 assert.ok(b[0]>a[0]&&b[1]<a[1]&&b[2]>=a[2]&&b[3]<=a[3],f+' se sale de su placa')
}
const vias=[],solidos=[],vistos=new Set(),materiales=new Set(['solid','glass','road','paving','ladrilloFoto','grass'])
const crudas=new Set(celdas.flatMap(c=>{const [i,j]=c.split('_').map(Number);return [-1,0,1].flatMap(a=>[-1,0,1].map(b=>i+a+'_'+(j+b)))}))
const celda=async id=>{for(const c of ['urbana/','','norte/'])try{return await readFile(new URL('ciudad/'+c+id+'.bin',dist))}catch{}throw Error('sin celda '+id)}
for(const id of crudas){
 const d=JSON.parse(gunzipSync(await celda(id)))
 for(const p of [...d[0],...d[1]])p[3]=p[3].map(q=>[q[0]/10,q[1]/10])
 for(const v of d[0])for(let k=1;k<v[3].length;k++)vias.push([v[3][k-1],v[3][k],v[0]/100,v[2]])
 if(!celdas.includes(id)){for(const p of d[1]){assert.ok(!(p[0] in D.predios),'el predio '+p[0]+' vive en '+id+' y nadie lo quita');solidos.push(p)}continue}
 for(const p of d[3]){p[0]/=10;p[1]/=10}
 await A.prepararCelda(id);A.arboladoOnce(id,d);const n0=JSON.stringify(d);A.arboladoOnce(id,d);assert.equal(JSON.stringify(d),n0,'idempotente '+id)
 for(const p of d[1]){solidos.push(p);if(A.sustituye(p[0]))vistos.add(p[0])}
 for(const [x,z] of d[3])for(const p of Object.values(D.predios))assert.ok(!p||!dentro(p,x,z),'árbol dentro de un almacén')
 const punto=p=>assert.ok(p.every(Number.isFinite)&&p[1]>-7&&p[1]<40,id+' '+p)
 const b={face(m,p){assert.ok(materiales.has(m),m);assert.ok(p.length===3||p.length===4,'cara de '+p.length);p.forEach(punto)},box(m,k,x,y,z,w,h,l){assert.ok(w>0&&h>0&&l>0);punto([x,y,z])},rod(m,k,a,q){punto(a);punto(q)}}
 for(const n of [0,1,2])for(const _ of A.dibujar(b,{id},n,d,altura,T,null));
}
const ids=Object.keys(D.predios).filter(i=>D.predios[i]).map(Number)
assert.deepEqual([...vistos].sort(),ids.sort(),'huellas sin celda')
const aSeg=(p,a,b)=>{const u=b[0]-a[0],w=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*u+(p[1]-a[1])*w)/(u*u+w*w||1)));return Math.hypot(p[0]-a[0]-u*t,p[1]-a[1]-w*t)}
const contorno=r=>r.flatMap((a,i)=>{const b=r[(i+1)%r.length],n=Math.ceil(Math.hypot(a[0]-b[0],a[1]-b[1])/2)||1;return Array.from({length:n},(_,k)=>[a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n])})
const holgura=(p,cerca)=>cerca.reduce((m,[a,b,w,s])=>{const h=aSeg(p,a,b)-w;return h<m[0]?[h,s]:m},[1e9])
const revisar=(p,que,minimo)=>{const X=p.map(q=>q[0]),Z=p.map(q=>q[1]),m=60,cerca=vias.filter(([a,b])=>Math.max(a[0],b[0])>Math.min(...X)-m&&Math.min(a[0],b[0])<Math.max(...X)+m&&Math.max(a[1],b[1])>Math.min(...Z)-m&&Math.min(a[1],b[1])<Math.max(...Z)+m);const [h,q,v]=contorno(p).map(q=>{const [h,v]=holgura(q,cerca);return [h,q,v]}).sort((a,b)=>a[0]-b[0])[0];if(process.env.VER)console.log(que,h.toFixed(1),q.map(v=>v.toFixed(0)).join(','),v);else assert.ok(h>minimo,que+' a '+h.toFixed(1)+' m de '+v+' en '+q)}
for(const i of ids)revisar(D.predios[i],'predio '+i,1.2)
D.plazas.forEach(([p],i)=>revisar(p,'plaza '+i,.8))
for(const l of D.lotes)l.pisos.forEach((p,i)=>revisar(p,l.id+' piso '+i,.8))
// Cada cupo en su piso, sin edificio encima ni otro cupo pisándolo.
for(const l of D.lotes)for(const [i,c] of l.cajones.entries()){
 assert.ok(l.pisos.some(p=>dentro(p,c.x,c.z)),l.id+' cupo fuera del asfalto '+c.x+','+c.z)
 for(const p of solidos)if(Math.abs(p[3][0][0]-c.x)<250&&Math.abs(p[3][0][1]-c.z)<250)assert.ok(!dentro(p[3],c.x,c.z),l.id+' cupo bajo el predio '+p[0])
 for(const o of l.cajones.slice(i+1))assert.ok(Math.hypot(o.x-c.x,o.z-c.z)>2.3,l.id+' cupos encimados')
}
// Las huellas no se enciman con otros predios.
for(const i of ids)for(const p of solidos)if(p[0]!==i&&!ids.includes(p[0]))for(const q of p[3])assert.ok(!dentro(D.predios[i],...q),'el predio '+p[0]+' entra en '+i)
// Peso de la celda completa: +20 % de cerca y +5 % a media distancia y de lejos.
// La -12_-31 comparte cuadra con un colegio: su base a media distancia lo cuenta (sola era 11861).
globalThis.fetch=fetch0
const {preparar}=await import('./prueba_carga.mjs'),{construirSector}=await preparar(false),base=JSON.parse(await readFile(new URL('almacenesNorteBase.json',import.meta.url)))
const peso=async(id,n)=>{let c=0;(await construirSector(id,n)).traverse(o=>{if(o.isMesh){const g=o.geometry;c+=(g.index?g.index.count:g.attributes.position?.count??0)/3*(o.isInstancedMesh?o.count:1)}});return c}
// La -16_-19 ya cuenta los conjuntos de Colina (colinaCentro.js y colinaNorte.js): sola era 4185, 10131 y 30294.
const tabla=[]
for(const id of celdas){
 assert.ok(base[id],'sin medida previa de '+id)
 for(const [n,tope] of [[0,1.05],[1,1.05],[2,1.2]]){const v=await peso(id,n),r=v/base[id][n];tabla.push(id+' '+['lejos','media','cerca'][n]+' '+base[id][n]+' → '+v+' ('+(r>=1?'+':'')+((r-1)*100).toFixed(1)+' %)');if(!process.env.VER)assert.ok(r<=tope,tabla.at(-1))}
}
console.log(tabla.join('\n'));console.log('Almacenes del norte: '+ids.length+' volúmenes, '+D.lotes.reduce((s,l)=>s+l.cupos.length,0)+' cupos')
process.exit(0)
