// Iglesias de los pueblos: predios genéricos fuera, cuerpos en su lote y lejos de la calzada, plaza y atrio por donde se
// camina, muebles dentro de la plaza, vendedores y palomas sobre el ladrillo, y tope de triángulos de la celda armada.
//   node source/prueba_iglesiasPueblos.mjs [--medir]
import estricto from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
// --medir lista todos los fallos y los pesos; sin eso, para en el primero.
const medir=process.argv.includes('--medir'),assert={ok(v,t){if(v)return;if(medir)console.log('FALLA',t);else estricto.ok(v,t)},equal:estricto.equal,deepEqual:estricto.deepEqual}
import * as T from '../dist/three.module.min.js'
const dist=new URL('../dist/',import.meta.url)
const M=await import('../dist/iglesiasPueblos.js').catch(e=>{if(e.code!=='ERR_MODULE_NOT_FOUND')throw e;return null})
assert.ok(M,'Las iglesias de los pueblos no tienen módulo: siguen los galpones genéricos y la plaza es un potrero')
globalThis.fetch=async r=>new Response(await readFile(new URL(r,dist)))
globalThis.createImageBitmap??=async()=>({width:2048,height:512,close(){}})
globalThis.OffscreenCanvas??=class{getContext(){return {drawImage(){},getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)})}}}
const {altura}=await import('../dist/relieve.js'),D=await import('../dist/iglesiasPueblosDatos.js'),{en}=await import('../dist/patrimonioCentroPiezas.js'),{dentro}=M
const sedes=await readFile(new URL('sedes.js',dist),'utf8'),entrada=sedes.match(/enCeldas\('([^']*)'\),\(\)=>import\('\.\/iglesiasPueblos\.js'\)/)
assert.deepEqual(entrada?.[1].split(' ').sort(),[...M.celdasPueblos].sort(),'celdas de sedes.js')
const aves=[...sedes.matchAll(/enCeldas\('([^']*)'\),\(\)=>import\('\.\/centroVida\.js'\)/g)].flatMap(m=>m[1].split(' '))
for(const c of D.celdasPalomasPueblos)assert.ok(aves.includes(c),'sin palomas en '+c)
const aSeg=(p,a,b)=>{const u=b[0]-a[0],w=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*u+(p[1]-a[1])*w)/(u*u+w*w||1)));return Math.hypot(p[0]-a[0]-u*t,p[1]-a[1]-w*t)}
const contorno=r=>r.flatMap((a,i)=>{const b=r[(i+1)%r.length],n=Math.ceil(Math.hypot(a[0]-b[0],a[1]-b[1])/2)||1;return Array.from({length:n},(_,k)=>[a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n])})
const vias=[],predios=new Map(),solidos=[],caras={}
const materiales=new Set(['solid','glass','clay','ladrilloFoto','concretoFoto','paving','pavers','grass','road'])
for(const id of M.celdasPueblos){
 const d=JSON.parse(gunzipSync(await readFile(new URL('ciudad/urbana/'+id+'.bin',dist))))
 for(const p of [...d[0],...d[1]])p[3]=p[3].map(q=>[q[0]/10,q[1]/10])
 for(const p of d[2])p[1]=p[1].map(q=>[q[0]/10,q[1]/10])
 for(const p of d[3]){p[0]/=10;p[1]/=10}
 await M.prepararCelda(id);M.arboladoOnce(id,d);const antes=JSON.stringify(d);M.arboladoOnce(id,d);assert.equal(JSON.stringify(d),antes,'idempotente '+id)
 for(const v of d[0])for(let k=1;k<v[3].length;k++)vias.push([v[3][k-1],v[3][k],v[0]/100])
 for(const p of d[1]){if(M.sustituye(p[0],id))predios.set(p[0],p[3]);for(const r of M.huellasNacional(p[0])??[p[3]])solidos.push(r)}
 M.murosInstitucionales(id,(x,z,w,l,f)=>{assert.ok([x,z,w,l,f].every(Number.isFinite)&&w>0&&l>0);const c=Math.cos(f),s=Math.sin(f);solidos.push([[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>[x+a*w/2*c-b*l/2*s,z+a*w/2*s+b*l/2*c]))})
 caras[id]=[0,0,0]
 for(const n of [0,1,2]){
  const punto=p=>assert.ok(p.every(Number.isFinite)&&p[1]>-6&&p[1]<40,id+' '+p)
  const cuenta=(m,p)=>{assert.ok(materiales.has(m),m);p.forEach(punto)}
  const b={face(m,p){assert.ok(p.length===3||p.length===4,'cara de '+p.length);cuenta(m,p);caras[id][n]+=p.length-2},box(){caras[id][n]+=12},
   rod(m,c,a,q,r,s,N=7){cuenta(m,[a,q]);assert.ok(Math.hypot(...a.map((v,i)=>v-q[i]))>1e-4,'barra nula');caras[id][n]+=2*N}}
  for(const _ of M.dibujar(b,{id},n,d,altura,T,{}));
 }
}
for(const i of M.prediosPueblos)assert.ok(predios.has(i),'predio ausente '+i)
const holgura=p=>vias.reduce((m,[a,b,w])=>Math.min(m,aSeg(p,a,b)-w),1e9),puestos=[]
for(const [nombre,p] of Object.entries(D.pueblos)){
 const enPlaza=q=>dentro(p.plaza,...q)
 for(const q of contorno(p.plaza))assert.ok(holgura(q)>.2,nombre+': plaza sobre la calzada '+q.map(v=>v.toFixed(1))+' '+holgura(q).toFixed(2))
 for(const c of p.casas){
  const w=M.marcoDe(c),r=[en(w,-w.l/2,-c.fondo),en(w,w.l/2,-c.fondo),en(w,w.l/2,0),en(w,-w.l/2,0)]
  for(const q of contorno(r)){assert.ok(holgura(q)>.5,nombre+', '+c.n+': sobre la calzada '+q.map(v=>v.toFixed(1))+' '+holgura(q).toFixed(2));assert.ok(!enPlaza(q),nombre+', '+c.n+': dentro de la plaza '+q)}
 }
 for(const [id,r] of predios)if(id===p.iglesia.id)for(const h of M.huellasNacional(id))for(const q of contorno(h))assert.ok(holgura(q)>.5&&(dentro(r,...q)||r.some((a,i)=>aSeg(q,a,r[(i+1)%r.length])<2.5)),nombre+': iglesia fuera de su lote '+q)
 for(const q of [...p.faroles,...p.bancas,...p.canecas??[],...p.materas??[],...p.bolardos??[],...p.vendedores,...p.palomas.map(v=>v[0])]){assert.ok(enPlaza(q)||p.bolardos?.includes(q),nombre+': mueble fuera de la plaza '+q);assert.ok(holgura(q)>.6,nombre+': mueble en la calzada '+q);puestos.push(q)}
 for(const q of [...p.vendedores,...p.palomas.map(v=>v[0])])for(const r of solidos)assert.ok(!dentro(r,...q),nombre+': puesto dentro de un muro '+q)
 // De la plaza a la puerta de la iglesia se llega a pie.
 for(const [calle,meta] of p.accesos){
  const P=.4,R=.28,X=Math.min(calle[0],meta[0])-25,Z=Math.min(calle[1],meta[1])-25,A=Math.ceil((Math.abs(calle[0]-meta[0])+50)/P),B=Math.ceil((Math.abs(calle[1]-meta[1])+50)/P),m=new Uint8Array(A*B)
  for(const r of solidos){const xs=r.map(q=>q[0]),zs=r.map(q=>q[1]),a=Math.max(0,Math.floor((Math.min(...xs)-R-X)/P)),b=Math.min(A-1,Math.ceil((Math.max(...xs)+R-X)/P)),c=Math.max(0,Math.floor((Math.min(...zs)-R-Z)/P)),e=Math.min(B-1,Math.ceil((Math.max(...zs)+R-Z)/P))
   for(let i=a;i<=b;i++)for(let j=c;j<=e;j++){const q=[X+i*P,Z+j*P];if(!m[j*A+i]&&(dentro(r,...q)||r.some((g,k)=>aSeg(q,g,r[(k+1)%r.length])<R)))m[j*A+i]=1}}
  const celda=([x,z])=>Math.round((z-Z)/P)*A+Math.round((x-X)/P),fin=celda(meta),pila=[celda(calle)];assert.ok(!m[pila[0]]&&!m[fin],nombre+': puerta tapada '+meta);m[pila[0]]=1;let llega=false
  while(pila.length&&!llega){const c=pila.pop(),i=c%A;for(const n of [i?c-1:-1,i<A-1?c+1:-1,c-A,c+A])if(n>=0&&n<A*B&&!m[n]){m[n]=1;pila.push(n);if(n===fin)llega=true}}
  assert.ok(llega,nombre+': no se llega a '+meta)
 }
 // Atrio alto: gradas de a lo más 20 cm y piso en la calle sin tocar.
 for(const [a,b,sube] of p.gradas??[]){let previo=null,y0,y1;const N=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/.05);for(let i=0;i<=N;i++){const q=[a[0]+(b[0]-a[0])*i/N,a[1]+(b[1]-a[1])*i/N],y=(M.pisoMuelle(...q)??.315)+altura(...q);if(previo!=null)assert.ok(Math.abs(y-previo)<.21,nombre+': escalón de '+(y-previo).toFixed(2)+' en '+q);y0??=y;y1=previo=y}assert.ok(y1-y0>sube,nombre+': el atrio sube '+(y1-y0).toFixed(2))}
}
// Peso: triángulos propios por celda [lejos, media, cerca].
if(medir)console.log(JSON.stringify(caras))
for(const [i,c] of Object.entries(caras))for(const n of [0,1,2])assert.ok(c[n]<=(D.topesPueblos[i]?.[n]??0),'peso de '+i+' en nivel '+n+': '+c[n]+' de '+D.topesPueblos[i]?.[n])
console.log('Iglesias de los pueblos: '+Object.keys(D.pueblos).length+' pueblos, '+predios.size+' predios, '+puestos.length+' muebles y puestos en su plaza')
process.exit(0)
