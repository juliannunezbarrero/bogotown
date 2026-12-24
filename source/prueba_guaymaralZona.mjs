// Guaymaral (punto 24): celdas que faltaban, relieve empatado con la Boyacá, vías rurales sin andén, cercas y árboles fuera de la
// calzada, colegios en su lote y peso por celda.
//   node source/prueba_guaymaralZona.mjs
import assert from 'node:assert/strict'
import {readFileSync,existsSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../dist/three.module.min.js'
const dist=new URL('../dist/',import.meta.url),zip=u=>JSON.parse(gunzipSync(readFileSync(new URL(u,import.meta.url))))
globalThis.fetch=async r=>new Response(readFileSync(new URL(String(r).split('?')[0],dist)))
const {enMapa}=await import('../dist/cobertura.js')
for(let i=-26;i<=-22;i++)for(const j of i<-23?[-50,-49]:[-50])assert.ok(enMapa(i*256,j*256-115)&&existsSync(new URL('ciudad/urbana/'+i+'_'+j+'.bin',dist)),'falta la celda '+i+'_'+j)
const zona=await import('../dist/guaymaralZona.js').catch(e=>{if(e.code==='ERR_MODULE_NOT_FOUND')return null;throw e})
assert.ok(zona,'Guaymaral no tiene módulo: siguen los potreros vacíos')
const {altura,cargarPagina}=await import('../dist/relieve.js'),cercas=await import('../dist/cerramientos.js')
const {hypot,min,max,abs,floor}=Math,aSeg=(p,a,b)=>{const u=b[0]-a[0],w=b[1]-a[1],t=max(0,min(1,((p[0]-a[0])*u+(p[1]-a[1])*w)/(u*u+w*w||1)));return hypot(p[0]-a[0]-u*t,p[1]-a[1]-w*t)}
// --- Relieve: donde el mando pasa de esta zona a la de la Avenida Boyacá las dos dan la misma cota.
{
 const lee=n=>{const o=new Map();for(const [gz,gx,c,w] of zip('cruces/datos/relieve_'+n+'.json.gz'))c.forEach((v,k)=>o.set((gx+k)+','+gz,[v/40,w[k]]));return o}
 const A=lee('guaymaral'),B=lee('boyacaNorte'),mia=k=>(A.get(k)?.[1]??0)>(B.get(k)?.[1]??0);let n=0,peor=0
 for(const k of A.keys())if(B.has(k)&&mia(k)){const [x,z]=k.split(',').map(Number);if([[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>{const q=(x+a)+','+(z+b);return B.has(q)&&!mia(q)})){n++;peor=max(peor,abs(A.get(k)[0]-B.get(k)[0]))}}
 assert.ok(n>100&&peor<.2,'escalón de '+peor.toFixed(2)+' m con la Boyacá en '+n+' muestras')
}
// --- Celdas: lo que carga el juego, ya con lo de este módulo.
const celdas={},vias=[],RURAL=/^(Calle (209|212|215|217|219|221|222|223)|Carrera (52|53|54|55|109|120))$/
// El conjunto Arrayanes sí tiene andén en sus calles, y la 209 en su boca sobre la Autopista.
const conAnden=([x,z])=>x>-8290&&x<-7670&&z>-11370&&z<-10820||x>-4410&&z>-11270
let andenes=0,arboles=0,mal=[]
for(const id of zona.celdasZona){
 const d=['urbana/','norte/',''].map(c=>new URL('ciudad/'+c+id+'.bin',dist)).filter(existsSync).map(f=>JSON.parse(gunzipSync(readFileSync(f))))[0]
 assert.ok(d,'sin archivo '+id)
 for(const p of [...d[0],...d[1]])p[3]=p[3].map(q=>[q[0]/10,q[1]/10])
 for(const z of d[2])z[1]=z[1].map(q=>[q[0]/10,q[1]/10])
 for(const p of d[3]){p[0]/=10;p[1]/=10}
 d[4]=d[4].map(r=>r.map(q=>[q[0]/10,q[1]/10]))
 zona.arboladoOnce(id,d);const n0=JSON.stringify(d);zona.arboladoOnce(id,d);assert.equal(JSON.stringify(d),n0,'idempotente '+id)
 celdas[id]=d
 for(const v of d[0])for(let k=1;k<v[3].length;k++)vias.push([v[3][k-1],v[3][k],v[0]/100,v[2]])
}
const rejilla=new Map(),G=40
for(const v of vias){const [a,b]=v;for(let x=floor((min(a[0],b[0])-8)/G);x<=floor((max(a[0],b[0])+8)/G);x++)for(let z=floor((min(a[1],b[1])-8)/G);z<=floor((max(a[1],b[1])+8)/G);z++){const k=x+','+z;rejilla.has(k)?rejilla.get(k).push(v):rejilla.set(k,[v])}}
const junto=([x,z])=>rejilla.get(floor(x/G)+','+floor(z/G))??[],holgura=p=>junto(p).reduce((m,[a,b,w])=>min(m,aSeg(p,a,b)-w),1e9)
for(const [id,d] of Object.entries(celdas)){
 for(const r of d[4])for(let k=1;k<r.length;k++){const m=[0,1].map(i=>(r[k-1][i]+r[k][i])/2),v=junto(m).filter(([a,b,w])=>aSeg(m,a,b)<w+1.2).map(q=>q[3]);if(!conAnden(m)&&v.length&&v.every(n=>RURAL.test(n)))andenes++}
 for(const a of d[3])if(a[5]==='campo'){arboles++;if(holgura(a)<.8)mal.push('árbol sobre la vía '+a.slice(0,2))}
}
assert.ok(andenes<20,'quedan '+andenes+' sardineles de ciudad en las vías rurales')
assert.ok(arboles>4000,'faltan las cercas vivas: '+arboles)
const {tramos}=JSON.parse(readFileSync(new URL('./predios/cerramientos/guaymaralZona-vias.json',import.meta.url)))
for(const t of tramos)for(let k=1;k<t.puntos.length;k++){const [a,b]=[t.puntos[k-1],t.puntos[k]],n=max(1,floor(hypot(a[0]-b[0],a[1]-b[1])/6));for(let q=0;q<=n;q++){const p=[a[0]+(b[0]-a[0])*q/n,a[1]+(b[1]-a[1])*q/n];if(holgura(p)<.6)mal.push('cerca sobre la vía '+t.nombre+' '+p.map(Math.round))}}
assert.deepEqual(mal.slice(0,8),[],mal.length+' invasiones')
// --- Humedal: el agua va siempre por encima de su lecho, sin escalones ni cortes, y su borde queda bajo el suelo.
{
 for(const id of zona.celdasZona)await zona.prepararCelda(id)
 const brazos=zona.espejo();assert.ok(brazos?.length>=5,'el humedal no tiene espejo continuo')
 for(const [k,e] of brazos.entries())for(const [i,q] of e.entries()){
  for(const t of [-.7,-.35,0,.35,.7])assert.ok(q.y>altura(q.x+q.n[0]*q.w*t,q.z+q.n[1]*q.w*t)+.08,'el suelo tapa el agua del brazo '+k+' en '+[q.x,q.z].map(Math.round))
  for(const o of q.o)assert.ok(altura(q.x+q.n[0]*o.s*o.d,q.z+q.n[1]*o.s*o.d)>o.y,'orilla al aire en '+[q.x,q.z].map(Math.round))
  if(i)assert.ok(abs(q.y-e[i-1].y)<.27&&hypot(q.x-e[i-1].x,q.z-e[i-1].z)<8,'agua cortada en '+[q.x,q.z].map(Math.round))
 }
 // Los brazos de aguas arriba entran en la laguna.
 for(const e of brazos.slice(1,4)){const f=e.at(-1);assert.ok(brazos[0].some(q=>hypot(q.x-f.x,q.z-f.z)<q.w&&abs(q.y-f.y)<.3),'un brazo no llega a la laguna')}
}
// --- Campus y cementerios: edificios y canchas en su lote, sin pisar calzada ni montarse, porterías por donde se camina.
{
 const {campus,cementerios}=await import('../dist/guaymaralZonaDatos.js'),{dentro:en}=await import('../dist/colegiosNorte.js')
 for(const n of 'nogales andino viator gimnorte corazonista arrayanes ensenanza australiano nuevayork buckingham sanangelo newengland clermont colomboam fontana portales escuela cervantina udca'.split(' '))assert.ok(campus.some(c=>c.id===n),'falta '+n)
 for(const n of ['recuerdo','inmaculada','judio'])assert.ok(cementerios.some(c=>c.id===n),'falta el cementerio '+n)
 const calles=p=>junto(p).filter(v=>v[3]!=='Vía de servicio').reduce((m,[a,b,w])=>min(m,aSeg(p,a,b)-w),1e9),borde=r=>r.flatMap((a,i)=>{const b=r[(i+1)%r.length],n=Math.ceil(hypot(a[0]-b[0],a[1]-b[1])/4)||1;return Array.from({length:n},(_,k)=>[a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n])}),fallas=[]
 const rect=(x,z,f,l,w)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>[x+a*l/2*Math.cos(f)-b*w/2*Math.sin(f),z+a*l/2*Math.sin(f)+b*w/2*Math.cos(f)])
 for(const c of [...campus,...cementerios]){
  const cosas=[...c.edificios.map(e=>['edificio',e.p]),...c.canchas.map(q=>['cancha '+q[0],q[1]]),...c.pisos.map(q=>['patio',q[1]]),...c.buses.map(b=>['bus',rect(...b.slice(0,3),9.4,2.5)])]
  for(const [n,r] of cosas)for(const p of borde(r)){if(!en(c.lindero,...p)&&!c.lindero.some((a,i)=>aSeg(p,a,c.lindero[(i+1)%c.lindero.length])<1.5)){fallas.push(c.id+': '+n+' fuera del lote '+p.map(Math.round));break}if(calles(p)<.9){fallas.push(c.id+': '+n+' sobre la calzada '+p.map(Math.round));break}}
  for(const b of c.buses)for(const e of c.edificios)if(borde(rect(...b.slice(0,3),9.4,2.5)).some(p=>en(e.p,...p)))fallas.push(c.id+': bus dentro de un edificio '+b.slice(0,2))
  const quita=new Set(c.quita);for(const d of Object.values(celdas))for(const p of d[1])if(quita.has(p[0]))fallas.push(c.id+': sigue el predio viejo '+p[0])
  // Se camina por la portería, de dos metros afuera a ocho adentro.
  const muros=[];for(const id of new Set(c.puertas.flatMap(([x,z])=>[-9,9].flatMap(a=>[-9,9].map(b=>floor((x+a+128)/256)+'_'+floor((z+b+243)/256))))))for(const m of [zona,cercas])m.murosInstitucionales(id,(x,z,w,l,f=0)=>muros.push(rect(x,z,f,w,l)))
  assert.ok(c.puertas.length,c.id+' sin portería')
  for(const [x,z] of c.puertas){
   let m;c.lindero.forEach((a,i)=>{const b=c.lindero[(i+1)%c.lindero.length],d=aSeg([x,z],a,b);if(!m||d<m.d)m={d,a,b}})
   const l=hypot(m.b[0]-m.a[0],m.b[1]-m.a[1]);let n=[-(m.b[1]-m.a[1])/l,(m.b[0]-m.a[0])/l];if(!en(c.lindero,x+n[0]*5,z+n[1]*5))n=[-n[0],-n[1]]
   for(let s=-2;s<=8;s+=.5){const p=[x+n[0]*s,z+n[1]*s];if(muros.some(r=>en(r,...p))||c.edificios.some(e=>en(e.p,...p))){fallas.push(c.id+': portería tapada en '+p.map(v=>v.toFixed(1)));break}}
  }
  for(const e of c.extras)for(const p of e.filas??[e.p])for(const q of p)if(calles(q)<.35)fallas.push(c.id+': '+e.t+' sobre la calzada '+q)
 }
 assert.deepEqual(fallas.slice(0,14),[],fallas.length+' fallas en los campus')
}
// --- Costura de la Autopista con el norte oriental, de z -9750 a -14000: suelo sin escalones y sin cuadras que falten.
{
 let peor=0,donde;for(let z=-14000;z<=-9750;z+=125)for(let x=-5700;x<-3400;x+=250)await cargarPagina(x,z).catch(()=>{})
 for(let z=-14000;z<=-9750;z+=16){const eje=-3868+(z+9728)*.3215;for(let x=eje-300;x<eje+300;x+=4){assert.ok(enMapa(x,z),'falta la cuadra de '+[x,z].map(Math.round));const h=abs(altura(x+4,z)-altura(x,z))/4;if(h>peor){peor=h;donde=[x,z].map(Math.round)}}}
 assert.ok(peor<.3,'escalón de '+(peor*100).toFixed(0)+' % junto a la Autopista en '+donde)
}
// --- Dibujo: caras de tres o cuatro puntos, materiales que ya existen y nada fuera de sitio.
const conocidos=new Set(['solid','glass','ladrilloFoto','cement','pavers','paving','road','grass','old','urbano','follaje','estanque','brick'])
let total=[0,0,0],propias={}
for(const id of zona.celdasZona){
 const [i,j]=id.split('_').map(Number);await zona.prepararCelda?.(id)
 for(const n of [0,1,2]){
  const cara=(m,p)=>{assert.ok(conocidos.has(m),'material '+m);assert.ok(p.length===3||p.length===4,'cara de '+p.length);for(const q of p)assert.ok(q.every(Number.isFinite)&&q[1]>-16&&q[1]<40,id+' '+q);total[n]+=p.length-2;(propias[id]??=[0,0,0])[n]+=p.length-2}
  const b={face:cara,box(m,k,x,y,z,w,h,l){assert.ok(w>0&&h>0&&l>0&&[x,y,z].every(Number.isFinite));total[n]+=12},rod(m,k,a,q,r,s,l=6){assert.ok([...a,...q].every(Number.isFinite));total[n]+=2*l}}
  const piso=zona.pisoCentro(i,j,T);if(piso)for(const _ of piso.preparar(n,b));if(piso)for(let x=0;x<256;x+=32)for(let z=0;z<256;z+=32)piso.suelo(i*256-128+x+2,j*256-243+z+2)
  for(const _ of zona.dibujar(b,{id},n,celdas[id],altura,T,{}));
 }
}
// Peso propio por celda; el total de la cuadra contra lo que había lo da source/colegios/pesos.mjs con PESOS=../guaymaralZona/pesos_antes.json.
for(const [id,[lejos,medio,cerca]] of Object.entries(propias))assert.ok(cerca<=9000&&medio<=2600&&lejos<=1600,'demasiados triángulos en '+id+': '+[lejos,medio,cerca])
console.log('ok',zona.celdasZona.length,'celdas;',arboles,'árboles sólo de cerca;',tramos.length,'tramos de cerca; triángulos propios por nivel',total.join(' / '))
