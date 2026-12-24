// Vía a La Calera: calzada real de la Transversal 5 al Alto de Patios, con cotas de IDECA, sin ladeo de ladera, sin pasto encima ni vacíos
// alrededor, y el carro del juego subiéndola y bajándola entera.
import assert from 'node:assert/strict'
import {readFileSync,existsSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {createHash} from 'node:crypto'
import {pista} from './ladera_carro.mjs'
import {tapado} from './ladera_tapado.mjs'
const {hypot,abs,max,min,round,floor,ceil}=Math,RAIZ=new URL('../',import.meta.url),leer=f=>JSON.parse(readFileSync(new URL(f,RAIZ)))
const {eje}=leer('source/laCalera/eje.json'),{celdas:nuevas,alcance}=leer('source/laCalera/celdas.json')
const abrir=c=>{for(const k of ['urbana/','','norte/']){const f=new URL('dist/ciudad/'+k+c+'.bin',RAIZ);if(existsSync(f))return JSON.parse(gunzipSync(readFileSync(f)))}}
const celdaDe=(x,z)=>floor((x+128)/256)+'_'+floor((z+243)/256)
// --- Continuidad: toda la vía está en las celdas, en los dos sentidos, y cada tramo empieza donde acaba el anterior.
const propias=[...new Set(eje.map(p=>celdaDe(...p)))],D=Object.fromEntries(propias.map(c=>[c,abrir(c)]));for(const c of propias)assert.ok(D[c],'falta la celda '+c)
const via=[];for(const c of propias)for(const v of D[c][0])if(v[1]===2)via.push([v[0]/100,v[3].map(p=>p.map(q=>q/10))])
const seg=(x,z,a,b)=>{const u=b[0]-a[0],v=b[1]-a[1],t=max(0,min(1,((x-a[0])*u+(z-a[1])*v)/(u*u+v*v||1)));return hypot(x-a[0]-u*t,z-a[1]-v*t)}
for(const [x,z] of eje.slice(68))assert.ok(via.some(([w,l])=>w===4&&l.some((b,k)=>k&&seg(x,z,l[k-1],b)<.4)),`la vía se corta en ${x},${z}`)
// --- Red de tráfico: cada calle que llega comparte vértice con la vía, y desde un extremo se alcanza el otro en los dos sentidos.
const red=new Map(),une=(a,b)=>{const k=a+'';if(!red.has(k))red.set(k,new Set());red.get(k).add(b+'')};const sueltas=[]
for(const c of new Set([...propias,...nuevas]))for(const v of (D[c]??abrir(c))[0])for(let k=1;k<v[3].length;k++){une(v[3][k-1],v[3][k]);if(!v[4])une(v[3][k],v[3][k-1])}
const alcanza=(a,b)=>{const m=new Set([a]),f=[a];while(f.length)for(const q of red.get(f.pop())??[])if(!m.has(q)){m.add(q);f.push(q)}return m.has(b)},junto=(x,z)=>[...red.keys()].reduce((m,k)=>{const [a,b]=k.split(',').map(Number),d=hypot(a/10-x,b/10-z);return d<m[0]?[d,k]:m},[9,''])[1]
const abajo=junto(...eje[70]),arriba=junto(...eje.at(-1));assert.ok(abajo&&arriba&&alcanza(abajo,arriba)&&alcanza(arriba,abajo),'la red no une la Transversal 5 con el Alto de Patios')
for(const c of propias)for(const v of D[c][0])if(!(v[1]===2&&v[0]===400))for(const e of [v[3][0],v[3].at(-1)])for(const [w,l] of via)if(w===4)for(let k=1;k<l.length;k++)if(seg(e[0]/10,e[1]/10,l[k-1],l[k])<.5&&!l.some(q=>hypot(q[0]*10-e[0],q[1]*10-e[1])<1.5))sueltas.push(v[2]+' '+e)
assert.deepEqual(sueltas,[],'calles que llegan a la vía sin compartir vértice')
// --- Suelo.
const paginas=new Set(),hay=(u,v)=>['','urbana/'].some(k=>existsSync(new URL(`dist/ciudad/${k}mdt/${u}_${v}.bin`,RAIZ)));for(const [x,z] of eje)for(const a of [-230,0,230])for(const b of [-230,0,230]){const u=round((x+a)/768),v=round((z+b+115)/768);if(hay(u,v))paginas.add(u*768+','+(v*768-115))}
const p=await pista([...new Set(eje.flatMap(([x,z])=>[celdaDe(x-9,z-9),celdaDe(x+9,z-9),celdaDe(x-9,z+9),celdaDe(x+9,z+9)]))].filter(c=>abrir(c)),[...paginas].map(q=>q.split(',').map(Number))),{altura}=p
let peor=[0,0],largo=0;const dir=k=>{const a=eje[max(0,k-1)],b=eje[min(eje.length-1,k+1)],l=hypot(b[0]-a[0],b[1]-a[1]);return [(b[0]-a[0])/l,(b[1]-a[1])/l]}
eje.forEach(([x,z,h,e],k)=>{if(k)largo+=hypot(x-eje[k-1][0],z-eje[k-1][1]);if(largo<136)return
 const [u,v]=dir(k),lado=(altura(x-v*3,z+u*3)-altura(x+v*3,z-u*3))/6*100;peor[0]=max(peor[0],abs(altura(x,z)-h));peor[1]=max(peor[1],abs(lado))
 assert.ok(abs(altura(x,z)-h)<.3,`cota del eje a ${round(largo)} m: ${altura(x,z).toFixed(1)} y no ${h}`)

 assert.ok(abs(lado)<(8),`${lado.toFixed(1)} % de lado a ${round(largo)} m, en ${round(x)},${round(z)}`)})
// --- El carro.
const carril=(l,vuelta)=>{const r=eje.slice(26).map(([x,z],k)=>{const [u,v]=dir(k+26);return [x-v*l,z+u*l]});return vuelta?r.reverse():r},tiempos=[]
for(const [n,l] of [['subiendo',carril(2)],['bajando',carril(-2,true)]])for(let k=0;k<l.length-12;k+=225){const r=p.correr(l.slice(k,k+237),40),d=l[k].map(round)
 assert.ok(r.llega&&!r.choca,`el carro ${n} se queda cerca de ${r.donde??d}`);assert.ok(r.ladeo<8.5&&r.salto<20&&r.aire<.1&&r.desvio<1.5,`${n} desde ${d}: ${JSON.stringify(r)}`);tiempos.push(r.ladeo)}
await p.limpiar()
// --- Cielo entre el suelo y la malla de los cerros (source/laCalera/vacios.mjs): cada 40 m, subiendo y bajando, a pie y desde el carro.
const V=await import('./laCalera/vacios.mjs');for(const q of paginas)await V.cargarPagina(...q.split(',').map(Number)).catch(()=>{})
let cielo=0;for(let k=40;k<eje.length;k+=k>1450?3:10)for(const ojo of [1.65,2.6]){const h=V.peor(eje[k][0],eje[k][1],ojo);if(h){cielo=max(cielo,h.grados);assert.ok(h.grados<2.1,`${h.grados.toFixed(1)}° de cielo desde ${eje[k].slice(0,2)} hacia ${h.rumbo}`)}}
// --- Loma falsa de la malla lejana (loma.py) y cresta (cresta.py): los nodos puestos, el resto igual que antes. La suma es de los nodos que no son de estas dos cajas ni de las de
// Monserrate y Guadalupe, que escriben sus propios guiones.
{const b=gunzipSync(readFileSync(new URL('dist/ciudad/urbana/horizonte.bin',RAIZ))),d=new Int16Array(b.buffer.slice(b.byteOffset,b.byteOffset+b.length)),q=new Int32Array(d.length),cajas=['loma','cresta'].map(f=>leer('source/laCalera/'+f+'.json')),suma=createHash('sha256')
for(let j=0;j<1056;j++){let a=0;for(let i=0;i<701;i++){const k=j*701+i;a+=d[k];q[k]=a+(j?q[k-701]:0)}}
for(let j=0;j<1056;j++)for(let i=0;i<701;i++){const k=j*701+i,L=cajas.find(L=>i>=L.i0&&i<L.i0+L.ancho&&j>=L.j0&&j<L.j0+L.nuevo.length/L.ancho);if(L)assert.equal(q[k],L.nuevo[(j-L.j0)*L.ancho+i-L.i0],'falta correr loma.py o cresta.py en source/laCalera');else if(!(i>=461&&i<=486&&j>=564&&j<=595)&&!(i>=475&&i<=500&&j>=599&&j<=620))suma.update(q[k]+',')}
assert.equal(suma.digest('hex').slice(0,16),'8e322584cececff0','cambió horizonte.bin fuera de las cuatro cajas')}
// --- Peaje, miradores y restaurantes: los predios que reemplaza el módulo existen, y nadie más pone casas ni árboles en la plaza.
{const S=await import('../dist/laCaleraSitios.js');for(const id of Object.values(S.reemplazos))assert.ok(D[S.celdaCasas][1].some(e=>e[0]===id),'cambió el número del predio '+id)
assert.equal(D['19_-3'][0].filter(v=>v[0]===150&&v[4]===1).length>=5,true,'faltan carriles del peaje')
const Q=(s,o)=>{const k=floor(s/4),[u,v]=dir(k);return [eje[k][0]-v*o,eje[k][1]+u*o]};for(const o of S.PEAJE.islas)for(let s=5996;s<6040;s+=4){const [x,z]=Q(s,o);for(const a of D['19_-3'][3])assert.ok(hypot(a[0]/10-x,a[1]/10-z)>1.5,'árbol en el peaje')}}
// --- Se cargan de cerca y sólo ellas; volando, como las demás.
const {alcanceCelda,sectorUrbano}=await import('../dist/urbana.js');for(const c of nuevas)assert.ok(alcanceCelda(c)===alcance[c]&&alcance[c]<=1500&&sectorUrbano(...c.split('_').map(Number)),'alcance de '+c)
assert.equal(alcanceCelda('8_14'),Infinity);assert.match(readFileSync(new URL('dist/ciudad.js',RAIZ),'utf8'),/sube\|\|typeof alcanceCelda/)
// --- Celdas armadas: ni pasto sobre la calzada ni casas o árboles dentro de ella.
for(const c of propias){for(const e of D[c][1])for(const [X,Z] of e[3])for(const [w,l] of via)if(w===4)for(let k=1;k<l.length;k++)assert.ok(seg(X/10,Z/10,l[k-1],l[k])>w+.8,`predio ${e[0]} sobre la vía en ${X/10},${Z/10}`)
 for(const a of D[c][3])for(const [w,l] of via)if(w===4)for(let k=1;k<l.length;k++)assert.ok(seg(a[0]/10,a[1]/10,l[k-1],l[k])>w+.7,`árbol en la calzada ${a[0]/10},${a[1]/10}`)}
const {preparar}=await import('./prueba_carga.mjs'),{cargar,construirSector,mats}=await preparar(false),relieve=await cargar('relieve');for(const q of paginas)await relieve.cargarPagina(...q.split(',').map(Number)).catch(()=>{})
let verde=0;const peso=[]
// Calzada y berma: 5 m a cada lado.
for(const c of ['6_-1','9_-4','13_-5','17_-4']){const [i,j]=c.split('_').map(Number),g=await construirSector(c,2),[m,donde]=tapado(g,via.filter(([w])=>w===4).map(([,l])=>[2.8,l]),c,relieve.altura,mats);verde+=m;let t=0;g.traverse(o=>{if(o.isMesh&&!o.isInstancedMesh)t+=(o.geometry.index?.count??o.geometry.attributes.position.count)/3});peso.push(c+' '+round(t/1000)+'k');assert.ok(m<1.5,`${m} m² de calzada bajo el pasto en ${c}, ${donde}`)}
console.log(`La Calera: ${(largo/1000).toFixed(1)} km, eje a ${peor[0].toFixed(2)} m de IDECA, ${peor[1].toFixed(1)} % de lado en lo peor; el carro sube y baja con ${max(...tiempos).toFixed(1)}° de ladeo; ${cielo.toFixed(1)}° de cielo en lo peor; ${verde} m² tapados por pasto; triángulos ${peso.join(', ')}`)
