// Plazas de mercado: cuerpos en su lote, nada sobre calzada ni andén, huella vieja fuera, entradas por donde
// se camina y letreros con su placa detrás.
//   node source/prueba_plazasMercado.mjs
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import * as T from '../dist/three.module.min.js'
import {altura} from '../dist/relieve.js'
import * as cercas from '../dist/cerramientos.js'
const dist=new URL('../dist/',import.meta.url)
globalThis.fetch=async r=>new Response(await readFile(new URL(r,dist)))
const M=await import('../dist/plazasMercado.js').catch(()=>null)
assert.ok(M,'Las plazas de mercado no tienen módulo: siguen los predios genéricos')
const D=await import('../dist/plazasMercadoDatos.js'),{dentro}=M
const entrada=(await readFile(new URL('sedes.js',dist),'utf8')).match(/enCeldas\('([^']*)'\),\(\)=>import\('\.\/plazasMercado\.js'\)/)
assert.deepEqual(entrada[1].split(' ').sort(),[...M.celdasPlazas].sort(),'celdas de sedes.js')
const bajos=[],vias=[],edif=[],solidos=[],caras={},vistos=new Set();let turno=0
const materiales=new Set(['solid','glass','ladrilloFoto','cement','paving','road','grass','pavers'])
for(const id of M.celdasPlazas){
 const d=JSON.parse(gunzipSync(await readFile(new URL('ciudad/urbana/'+id+'.bin',dist))))
 for(const p of [...d[0],...d[1]])p[3]=p[3].map(q=>[q[0]/10,q[1]/10])
 for(const p of d[3]){p[0]/=10;p[1]/=10}
 await M.prepararCelda(id)
 M.arboladoOnce(id,d);const n0=JSON.stringify(d);M.arboladoOnce(id,d);assert.equal(JSON.stringify(d),n0,'idempotente '+id)
 for(const l of d[0].internas??[])for(let k=1;k<l.length;k++)vias.push([l[k-1],l[k],1.6,'Vía de servicio'])
 for(const v of d[0])for(let k=1;k<v[3].length;k++)vias.push([v[3][k-1],v[3][k],v[0]/100,v[2]])
 for(const p of d[1]){
  assert.ok(!D.reemplazados.has(p[0]),'sigue el predio viejo '+p[0])
  if(M.sustituye(p[0]))vistos.add(p[0])
  else for(const c of M.cuerpos){const x=p[3].reduce((s,q)=>s+q[0]/p[3].length,0),z=p[3].reduce((s,q)=>s+q[1]/p[3].length,0);assert.ok(!dentro(c.p,x,z),'predio genérico '+p[0]+' dentro de '+c.n)}
  solidos.push(p[3]);edif.push([p[0],p[3]])
 }
 for(const m of [M,cercas])m.murosInstitucionales(id,(x,z,w,l,f=0)=>{assert.ok([x,z,w,l,f].every(Number.isFinite)&&w>0&&l>0);solidos.push(D.rect(x,z,f,w,l))})
 caras[id]=[0,0,0]
 const barrio=d[1].filter(p=>D.plazasBarrio.some(b=>b[0]===p[0])).map(p=>p[3])
 for(const n of [0,1,2]){
  let c=0,antes=0
  const punto=p=>{assert.ok(p.every(Number.isFinite)&&p[1]>-9&&p[1]<32,id+' '+p);if(barrio.length&&p[1]>.6)bajos.push(p)}
  const b={face(m,p){assert.ok(materiales.has(m),m);assert.ok(p.length===3||p.length===4,'cara de '+p.length);p.forEach(punto);c+=p.length-2},
   box(m,k,x,y,z,w,h,l){assert.ok(w>0&&h>0&&l>0);punto([x,y,z]);c+=12},rod(m,k,a,q,r,s,N=7){punto(a);punto(q);assert.ok(Math.hypot(...a.map((v,i)=>v-q[i]))>1e-4,id+' barra nula');c+=2*N}}
  for(const _ of M.dibujar(b,{id},n,d,altura,T,{})){turno=Math.max(turno,c-antes);antes=c}
  caras[id][n]=c
 }
}
assert.equal(vistos.size,M.cuerpos.length+D.bodegas.length+D.navesCo.length+D.plazasBarrio.length,'cuerpos sin celda')
// --- Todo dentro de su lote y a 2,2 m o más del borde de la calzada pública.
const aSeg=(p,a,b)=>{const u=b[0]-a[0],w=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*u+(p[1]-a[1])*w)/(u*u+w*w||1)));return Math.hypot(p[0]-a[0]-u*t,p[1]-a[1]-w*t)}
const publicas=vias.filter(v=>v[3]!=='Vía de servicio'),holgura=p=>publicas.reduce((m,[a,b,w])=>Math.min(m,aSeg(p,a,b)-w),1e9)
const contorno=r=>r.flatMap((a,i)=>{const b=r[(i+1)%r.length],n=Math.ceil(Math.hypot(a[0]-b[0],a[1]-b[1])/2)||1;return Array.from({length:n},(_,k)=>[a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n])})
// Corabastos: cada bodega sobre su predio, camiones lejos de los edificios y de las vías, puertas con paso.
for(const [id,x,z] of D.bodegas){const q=edif.find(e=>e[0]===id)[1];for(const p of D.rect(x,z,D.giroCo,D.largoCo-2.5,D.anchoCo-2.5))assert.ok(dentro(q,...p),'bodega corrida '+id+' '+p)}
const internas=vias.filter(v=>v[3]==='Vía de servicio'),aVia=p=>internas.reduce((m,[a,b,w])=>Math.min(m,aSeg(p,a,b)-w),1e9),malas=[]
for(const c of D.camiones)for(const p of [...D.rect(c[0],c[1],c[2],2.1,6),[c[0],c[1]]]){if(edif.some(e=>dentro(e[1],...p)))malas.push('en edificio '+c.slice(0,2).map(v=>v.toFixed(0)));if(aVia(p)<.3)malas.push('en vía '+c.slice(0,2).map(v=>v.toFixed(0)))}
for(const [x,z,f,,n,u] of D.puertas)for(const q of [D.rect(x,z,f,1.6,1.1),...(n&&u?[D.rect(...D.marco(x,z,f)(u,0),f,4.6,.5)]:[])])for(const p of q){if(aVia(p)<.4)malas.push('puerta '+n+' en vía '+p.map(v=>v.toFixed(0))+' '+aVia(p).toFixed(1));if(edif.some(e=>dentro(e[1],...p)))malas.push('puerta '+n+' en edificio '+edif.find(e=>dentro(e[1],...p))[0]+' '+p.map(v=>v.toFixed(0)))}
for(const g of D.gentePlazas)if(edif.some(e=>dentro(e[1],g.x,g.z))||g.ruta&&edif.some(e=>dentro(e[1],(g.ruta[0]+g.ruta[2])/2,(g.ruta[1]+g.ruta[3])/2)||dentro(e[1],g.ruta[2],g.ruta[3])))malas.push('persona en edificio '+g.x.toFixed(0)+','+g.z.toFixed(0))
assert.deepEqual([...new Set(malas)],[])
// Plazas de barrio: nada con volumen sobre la calzada, y los aleros a no más de 3 m de su huella.
for(const p of bajos){const q=[p[0],p[2]];if(p[1]<4.2)assert.ok(holgura(q)>-.3,'volumen sobre la calzada '+q);assert.ok(D.plazasBarrio.some(b=>{const r=edif.find(e=>e[0]===b[0])[1];return dentro(r,...q)||r.some((a,i)=>aSeg(q,a,r[(i+1)%r.length])<3.2)}),'fuera de su huella '+q)}
const enLote=(p,m=0)=>M.lotes.some(g=>dentro(g,...p)||m&&g.some((a,i)=>aSeg(p,a,g[(i+1)%g.length])<m))
for(const l of M.lotes)for(const p of contorno(l))assert.ok(holgura(p)>1.9,'lote sobre el andén '+p+' '+holgura(p))
for(const e of M.cuerpos)for(const p of contorno(e.p))assert.ok(enLote(p,1.6),e.n+' fuera del lote '+p)
const sueltos=[...D.camiones,...D.floristerias,...D.carpas,...D.arrumes,...D.bultos,...D.kioscos,...D.luces]
for(const s of sueltos){assert.ok(enLote(s),'fuera del lote '+s);assert.ok(!M.cuerpos.some(e=>dentro(e.p,s[0],s[1])),'metido en un edificio '+s)}
for(const c of M.cajones)assert.ok(enLote([c.x,c.z])&&!M.cuerpos.some(e=>dentro(e.p,c.x,c.z)),'cajón fuera de sitio '+c.x+','+c.z)
for(const c of M.cajones)for(const s of [...D.camiones,...D.carpas,...D.kioscos,...D.floristerias])assert.ok(Math.hypot(c.x-s[0],c.z-s[1])>2.6,'cajón debajo de '+s+' · '+c.x+','+c.z)
// --- Se entra a pie por las porterías y se llega a los puestos.
const P=.4,R=.28
for(const [archivo,calle,metas] of [['paloquemao',[-110,7680.5],[[-105,7515],[-135,7650],[-88,7600],[40,7500],[10,7510],[36,7590]]],['corabastos',[-7800,9917.5],[[-8168,9950],[-8000,9914],[-8100,10090],[-8360,10095],[-8269,10167],[-8290,9760],[-8268,9702]]]]){
 const cerca=JSON.parse(await readFile(new URL('predios/cerramientos/'+archivo+'.json',import.meta.url))),lote=M.lotes.find(l=>dentro(l,...metas[0]))
 const X=lote.map(p=>p[0]),Z=lote.map(p=>p[1]),X0=Math.min(...X)-25,Z0=Math.min(...Z)-25,A=Math.ceil((Math.max(...X)+25-X0)/P),B=Math.ceil((Math.max(...Z)+25-Z0)/P)
 const pintar=lista=>{const m=new Uint8Array(A*B);for(const r of lista){
  const xs=r.map(p=>p[0]),zs=r.map(p=>p[1]),a=Math.max(0,Math.floor((Math.min(...xs)-R-X0)/P)),b=Math.min(A-1,Math.ceil((Math.max(...xs)+R-X0)/P)),c=Math.max(0,Math.floor((Math.min(...zs)-R-Z0)/P)),e=Math.min(B-1,Math.ceil((Math.max(...zs)+R-Z0)/P))
  for(let i=a;i<=b;i++)for(let j=c;j<=e;j++){if(m[j*A+i])continue;const p=[X0+i*P,Z0+j*P];if(dentro(r,...p)||r.some((q,k)=>aSeg(p,q,r[(k+1)%r.length])<R))m[j*A+i]=1}}return m}
 const celda=([x,z])=>Math.round((z-Z0)/P)*A+Math.round((x-X0)/P),mapa=pintar(solidos)
 const andar=m=>{const v=new Uint8Array(A*B),pila=[celda(calle)];assert.ok(!m[pila[0]],'arranca dentro de un sólido');v[pila[0]]=1
  while(pila.length){const c=pila.pop(),i=c%A;for(const n of [i?c-1:-1,i<A-1?c+1:-1,c-A,c+A])if(n>=0&&n<A*B&&!v[n]&&!m[n]){v[n]=1;pila.push(n)}}return v}
 const libre=andar(mapa)
 for(const m of [...metas,...cerca.porterias.map(g=>[g.x,g.z])]){const c=celda(m);assert.ok([0,1,-1,2,-2].some(a=>[0,1,-1,2,-2].some(b=>libre[c+a+b*A])),'no se llega a '+m)}
}
// --- Gente: dentro del lote, fuera de los edificios, y las zorras con el camino libre.
const fijos=[...D.floristerias.map(([x,z,f])=>D.rect(x,z,f,2.6,1.3)),...D.arrumes.map(([x,z,f])=>D.rect(x,z,f,2.6,.9)),...D.bultos.map(([x,z,f])=>D.rect(x,z,f,2,1)),...D.kioscos.map(([x,z,f,l,w])=>D.rect(x,z,f,l,w)),...D.camiones.map(([x,z,a])=>D.rect(x,z,a,2.2,6.2)),...M.cuerpos.map(c=>c.p)]
const enPlaza=p=>D.plazasBarrio.some(b=>edif.find(e=>e[0]===b[0])[1].some((a,i,r)=>aSeg(p,a,r[(i+1)%r.length])<12))
for(const g of D.gentePlazas){
 if(enPlaza([g.x,g.z])){for(const p of g.ruta?[[g.ruta[0],g.ruta[1]],[g.ruta[2],g.ruta[3]],[g.x,g.z]]:[[g.x,g.z]])assert.ok(holgura(p)>.8&&!edif.some(e=>dentro(e[1],...p)),'persona de barrio fuera de sitio '+p);continue}
 assert.ok(enLote([g.x,g.z])&&!M.cuerpos.some(c=>dentro(c.p,g.x,g.z)),'persona fuera de sitio '+g.x+','+g.z)
 if(!g.ruta)continue
 const [a,b,c,d]=g.ruta,n=Math.ceil(Math.hypot(c-a,d-b))
 for(let i=0;i<=n;i++){const p=[a+(c-a)*i/n,b+(d-b)*i/n];assert.ok(enLote(p),'ruta fuera del lote '+p);for(const r of fijos)assert.ok(!dentro(r,...p)&&r.every((q,k)=>aSeg(p,q,r[(k+1)%r.length])>.55),'ruta '+g.ruta+' tropieza en '+p.map(v=>v.toFixed(1))+' con '+r[0])
  for(const q of M.cajones)if(q.ocupado)assert.ok(Math.hypot(q.x-p[0],q.z-p[1])>2.1,'ruta '+g.ruta+' sobre un carro en '+p.map(v=>v.toFixed(1)))}
}
// --- La torre lleva su nombre completo: 17 signos con el cilindro detrás.
{
 const [x,z,r,H]=D.torrePq,q=[];const b={face(m,p,c){if(c==='#26282a')q.push(...p)},box(){},rod(){}}
 const d=[[],[],[],[]];for(const _ of M.dibujar(b,{id:'0_30'},2,d,()=>0,T,{}));
 const l=q.filter(p=>Math.hypot(p[0]-x,p[2]-z)<r+.5&&p[1]>8);assert.ok(l.length>150,'falta el nombre de la torre')
 for(const p of l)assert.ok(Math.hypot(p[0]-x,p[2]-z)<r+.08&&p[1]<H+.2&&(p[0]-x)*1+(p[2]-z)*-.6>0,'letra sin placa '+p)
}
const suma=[0,1,2].map(n=>Object.values(caras).reduce((s,c)=>s+c[n],0))
assert.ok(suma[0]<suma[1]&&suma[1]<suma[2],'niveles '+suma);assert.ok(turno<2600,'pico por turno '+turno)
console.log(JSON.stringify({cuerpos:M.cuerpos.length,cajones:M.cajones.length,camiones:D.camiones.length,triangulos:caras,turno}))
