// Patrimonio del centro: huella vieja fuera, cuerpos en su lote, nada sobre la calzada, entradas por donde se camina,
// letreros con muro detrás y piso alto donde se ve.
//   node source/prueba_patrimonioCentro.mjs
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import * as T from '../dist/three.module.min.js'
import {altura} from '../dist/relieve.js'
const dist=new URL('../dist/',import.meta.url)
globalThis.fetch=async r=>new Response(await readFile(new URL(r,dist)))
const M=await import('../dist/patrimonioCentro.js').catch(()=>null)
assert.ok(M,'El patrimonio del centro no tiene módulo: siguen los predios genéricos')
const D=await import('../dist/patrimonioCentroDatos.js'),{en,enMarco}=await import('../dist/patrimonioCentroPiezas.js'),{dentro}=M
const entrada=(await readFile(new URL('sedes.js',dist),'utf8')).match(/enCeldas\('([^']*)'\),\(\)=>import\('\.\/patrimonioCentro\.js'\)/)
assert.deepEqual(entrada[1].split(' ').sort(),[...M.celdasPatrimonio].sort(),'celdas de sedes.js')
const aSeg=(p,a,b)=>{const u=b[0]-a[0],w=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*u+(p[1]-a[1])*w)/(u*u+w*w||1)));return Math.hypot(p[0]-a[0]-u*t,p[1]-a[1]-w*t)}
const contorno=r=>r.flatMap((a,i)=>{const b=r[(i+1)%r.length],n=Math.ceil(Math.hypot(a[0]-b[0],a[1]-b[1])/2)||1;return Array.from({length:n},(_,k)=>[a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n])})
const vias=[],solidos=[],caras={},predios=new Map();let turno=0
const materiales=new Set(['solid','glass','clay','ladrilloFoto','concretoFoto','paving','pavers','road','difusorVirrey','old','steel'])
for(const id of M.celdasPatrimonio){
 const d=JSON.parse(gunzipSync(await readFile(new URL('ciudad/urbana/'+id+'.bin',dist))))
 for(const p of [...d[0],...d[1]])p[3]=p[3].map(q=>[q[0]/10,q[1]/10])
 for(const p of d[2])p[1]=p[1].map(q=>[q[0]/10,q[1]/10])
 for(const p of d[3]){p[0]/=10;p[1]/=10}
 await M.prepararCelda(id)
 M.arboladoOnce(id,d);const n0=JSON.stringify(d);M.arboladoOnce(id,d);assert.equal(JSON.stringify(d),n0,'idempotente '+id)
 for(const v of d[0])for(let k=1;k<v[3].length;k++)vias.push([v[3][k-1],v[3][k],v[0]/100,v[2]])
 const ids=new Set(d[1].map(p=>p[0]));for(const i of D.predios[id]??[]){assert.ok(ids.has(i),'predio ausente '+i);assert.ok(M.sustituye(i,id))}
 for(const p of d[1]){if(M.sustituye(p[0],id))predios.set(p[0],p[3]);for(const r of M.huellasNacional(p[0])??[p[3]])solidos.push(r)}
 M.murosInstitucionales(id,(x,z,w,l,f=0)=>{assert.ok([x,z,w,l,f].every(Number.isFinite)&&w>0&&l>0);const c=Math.cos(f),s=Math.sin(f);solidos.push([[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>[x+a*w/2*c-b*l/2*s,z+a*w/2*s+b*l/2*c]))})
 caras[id]=[0,0,0]
 for(const n of [0,1,2]){
  let c=0,antes=0
  const punto=p=>assert.ok(p.every(Number.isFinite)&&p[1]>-9&&p[1]<52,id+' '+p)
  const b={face(m,p,k){assert.ok(materiales.has(m),m);assert.ok(p.length===3||p.length===4,'cara de '+p.length);p.forEach(punto);c+=p.length-2},
   box(m,k,x,y,z,w,h,l){assert.ok(w>0&&h>0&&l>0);punto([x,y,z]);c+=12},rod(m,k,a,q,r,s,N=7){punto(a);punto(q);assert.ok(Math.hypot(...a.map((v,i)=>v-q[i]))>1e-4,id+' barra nula');c+=2*N}}
  for(const _ of M.dibujar(b,{id},n,d,altura,T,{})){turno=Math.max(turno,c-antes);antes=c}
  caras[id][n]=c
 }
}
// --- Cuerpos dentro de su predio y nada más cerca de la calzada que el lindero de Catastro.
const enPredio=(r,p,m)=>dentro(r,...p)||r.some((a,i)=>aSeg(p,a,r[(i+1)%r.length])<m)
for(const [i,r] of predios)for(const h of M.huellasNacional(i)??[])for(const p of contorno(h))assert.ok([r,...(M.anexos[i]??[]).map(j=>predios.get(j)??j)].some(q=>enPredio(q,p,2)),'cuerpo de '+i+' fuera del predio '+p.map(v=>v.toFixed(1)))
const publicas=vias.filter(v=>v[3]!=='Vía de servicio'),holgura=p=>publicas.reduce((m,[a,b,w])=>Math.min(m,aSeg(p,a,b)-w),1e9)
for(const [i,r] of predios){const m=Math.min(1.2,Math.min(...contorno(r).map(holgura))-.3);for(const h of M.huellasNacional(i)??[])for(const p of contorno(h))assert.ok(holgura(p)>Math.max(0,m),'cuerpo sobre el andén '+p+' '+holgura(p))}
for(const p of contorno(D.plaza))assert.ok(holgura(p)>1,'plaza sobre la calzada '+p+' '+holgura(p))
// --- Se camina de la calle a cada puerta.
const P=.35,R=.28
for(const [nombre,calle,meta] of M.accesos){
 const X0=Math.min(calle[0],meta[0])-45,Z0=Math.min(calle[1],meta[1])-45,A=Math.ceil((Math.abs(calle[0]-meta[0])+90)/P),B=Math.ceil((Math.abs(calle[1]-meta[1])+90)/P),m=new Uint8Array(A*B)
 for(const r of solidos){
  const xs=r.map(p=>p[0]),zs=r.map(p=>p[1]),a=Math.max(0,Math.floor((Math.min(...xs)-R-X0)/P)),b=Math.min(A-1,Math.ceil((Math.max(...xs)+R-X0)/P)),c=Math.max(0,Math.floor((Math.min(...zs)-R-Z0)/P)),e=Math.min(B-1,Math.ceil((Math.max(...zs)+R-Z0)/P))
  for(let i=a;i<=b;i++)for(let j=c;j<=e;j++){const p=[X0+i*P,Z0+j*P];if(!m[j*A+i]&&(dentro(r,...p)||r.some((q,k)=>aSeg(p,q,r[(k+1)%r.length])<R)))m[j*A+i]=1}
 }
 const celda=([x,z])=>Math.round((z-Z0)/P)*A+Math.round((x-X0)/P),fin=celda(meta),pila=[celda(calle)]
 assert.ok(!m[pila[0]],nombre+': la calle arranca tapada');assert.ok(!m[fin],nombre+': la puerta queda tapada');m[pila[0]]=1;let llega=false
 while(pila.length&&!llega){const c=pila.pop(),i=c%A;for(const n of [i?c-1:-1,i<A-1?c+1:-1,c-A,c+A])if(n>=0&&n<A*B&&!m[n]){m[n]=1;pila.push(n);if(n===fin)llega=true}}
 assert.ok(llega,'no se llega a '+nombre)
}
// --- Piso alto: sube por gradas de a lo más 20 cm desde el andén hasta la puerta y no existe en la calle.
{
 const f={...D.loteVoto,o:en(D.loteVoto,0,-D.RETIRO)};let previo=null,tope=0
 for(let s=4.5;s>.6;s-=.1){const p=en(f,0,s),y=M.pisoMuelle(...p)+altura(...p);if(previo!=null)assert.ok(y-previo<.2,'escalón alto en '+s);previo=y;tope=Math.max(tope,y)}
 const c=en(f,0,8);assert.equal(M.pisoMuelle(...c),null);assert.ok(tope-altura(...c)>.6&&tope-altura(...c)<1.6,'atrio '+(tope-altura(...c)))
 const o=D.obelisco;assert.ok(M.pisoMuelle(o[0],o[1]+3)>.6);assert.ok(Math.abs(M.pisoMuelle(935,8880)-.19)<1e-6)
 assert.equal(M.pisoMuelle(...en(D.ejeAnden,40,D.anden.eje+1)),D.anden.alto);assert.equal(M.pisoMuelle(...en(D.ejeAnden,40,4.3)),null)
}
// --- Gradas del costado norte de Las Cruces: suben sin saltos hasta el piso de la iglesia; a la fuente se llega por ladrillo.
{
 const c=en(D.frenteCruces,D.cruceroCruces.t,D.cruceroCruces.s),f={...D.frenteCruces,o:c};let previo=null,y0,y1
 for(let t=19.1;t>16.95;t-=.05){const p=en(f,t,0),h=M.pisoMuelle(...p);assert.ok(h!=null&&h>=0,'hueco en la grada');const y=h+altura(...p);if(previo!=null)assert.ok(Math.abs(y-previo)<.25,'escalón alto en t='+t);y0??=y;previo=y1=y}
 assert.ok(y1-y0>.7&&y1-y0<1.7,'gradas de Las Cruces '+(y1-y0));assert.equal(M.pisoMuelle(...en(f,24,0)),null)
 for(const p of D.bolardos)assert.ok(holgura(p)>.3&&dentro(D.atrioCruces,...p),'bolardo fuera del atrio '+p+' '+holgura(p))
 for(const r of [D.atrioCruces,D.plazoleta])for(const p of contorno(r))assert.ok(holgura(p)>.2,'ladrillo sobre la calzada '+p+' '+holgura(p))
}
// --- Coches y locomotora sobre su vía, sin tocarse, fuera del andén y de los edificios; los cupos, libres.
{
 const largos=[...D.coches,[...D.locomotora,17.5]].map(([t,c,l])=>[t-l/2,t+l/2,c])
 for(const [i,a] of largos.entries())for(const b of largos.slice(i+1))assert.ok(a[2]!==b[2]||a[1]<b[0]||b[1]<a[0],'coches encimados')
 for(const [a,b,c] of largos)for(let t=a;t<=b;t+=1)for(const l of [-1.45,1.45]){const s=D.carrilesAnden[c][0]+l,p=en(D.ejeAnden,t,s);assert.ok(s<D.anden.s0||s>D.anden.s1,'coche sobre el andén');for(const q of D.cuerposSabana)assert.ok(!dentro(q.p,...p),'coche dentro de '+q.n+' '+p)}
 for(const p of D.parqueoSabana)for(const q of [...D.cuerposSabana,...D.cuerposBodega])assert.ok(!enPredio(q.p,p,1),'cupo contra '+q.n+' '+p)
}
for(const [t,s] of D.postesPlaza)assert.ok(dentro(D.plaza,...en({...D.ejePlaza,o:D.obelisco},t,s))||holgura(en({...D.ejePlaza,o:D.obelisco},t,s))>2,'poste en la calle')
const suma=[0,1,2].map(n=>Object.values(caras).reduce((s,c)=>s+c[n],0))
assert.ok(suma[0]<suma[1]&&suma[1]<suma[2],'niveles '+suma)
// Topes de lo que suma el módulo por celda [lejos, media, cerca]. Con el resto de la cuadra equivalen a +10 % de lejos y a
// media distancia y +20 % de cerca frente a lo que había; la Estación pasa de cerca (+42 %) porque su celda estaba casi vacía.
const topes={'3_35':[1160,3160,17400],'4_35':[400,1700,3700],'2_33':[645,1450,17000],'6_40':[1820,3580,21300]}
for(const [i,c] of Object.entries(caras))for(const n of [0,1,2])assert.ok(c[n]<=topes[i][n],'peso de '+i+' en nivel '+n+': '+c[n]+' de '+topes[i][n])
assert.ok(turno<2600,'pico por turno '+turno)
console.log(JSON.stringify({predios:predios.size,triangulos:caras,turno}))
process.exit(0)
