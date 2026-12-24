// Norte oriental de la Autopista: volúmenes en su lote y fuera de la calzada, cupos libres, puestos y gente por donde se
// camina, letreros con su placa detrás y peso de cada celda frente a lo que había (source/norteOriental/base.json).
//   node source/prueba_norteOriental.mjs        VER=1 sólo muestra la tabla de peso
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
globalThis.createImageBitmap??=async()=>({width:2048,height:512,close(){}})
globalThis.OffscreenCanvas??=class{getContext(){return {drawImage(){},getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)})}}}
const dist=new URL('../dist/',import.meta.url),fetch0=globalThis.fetch
globalThis.fetch=async r=>new Response(await readFile(new URL(r,dist)))
const T=await import('../dist/three.module.min.js'),{altura}=await import('../dist/relieve.js')
const A=await import('../dist/norteOriental.js').catch(()=>null)
assert.ok(A,'El norte oriental no tiene módulo: siguen los predios genéricos')
const C=await import('../dist/norteOrientalCementerios.js'),CD=await import('../dist/norteOrientalCementeriosDatos.js')
const V=await import('../dist/norteOrientalServicios.js'),VD=await import('../dist/norteOrientalServiciosDatos.js'),U=await import('../dist/norteOrientalCampus.js'),UD=await import('../dist/norteOrientalCampusDatos.js'),D0=await import('../dist/norteOrientalDatos.js')
const D={...D0,predios:{...D0.predios,...CD.predios,...VD.predios,...UD.predios},plazas:[...D0.plazas,[CD.camino],...VD.plazasDuras],lotes:[...D0.lotes,...C.parqueaderos,...VD.lotes]},G=await import('../dist/norteOrientalGente.js'),{dentro,celdaDe}=await import('../dist/almacenesMarcas.js')
const sedes=await readFile(new URL('sedes.js',dist),'utf8'),celdas=[]
for(const [n,l] of [['norteOriental',A.celdasOriental],['norteOrientalCementerios',C.celdasCementerios],['norteOrientalServicios',V.celdasServicios],['norteOrientalCampus',U.celdasCampus]]){
 const c=sedes.match(new RegExp("enCeldas\\('([^']+)'\\),\\(\\)=>import\\('\\./"+n+"\\.js'\\)"))?.[1].split(' ')??[];assert.deepEqual([...l].sort(),[...c].sort(),'celdas de '+n+' en sedes.js');celdas.push(...c.filter(q=>!celdas.includes(q)))
}
const vias=[],solidos=[],vistos=new Set(),materiales=new Set(['solid','glass','road','paving','ladrilloFoto','concretoFoto','grass','follaje','estanque']),mojado=[{},{},{}]
const crudas=new Set(celdas.flatMap(c=>{const [i,j]=c.split('_').map(Number);return [-1,0,1].flatMap(a=>[-1,0,1].map(b=>i+a+'_'+(j+b)))}))
const leer=async id=>{for(const c of ['urbana/','','norte/'])try{return JSON.parse(gunzipSync(await readFile(new URL('ciudad/'+c+id+'.bin',dist))))}catch{}return null}
for(const id of crudas){
 const d=await leer(id);if(!d){assert.ok(!celdas.includes(id),'falta la celda '+id);continue}
 for(const p of [...d[0],...d[1]])p[3]=p[3].map(q=>[q[0]/10,q[1]/10])
 for(const v of d[0])for(let k=1;k<v[3].length;k++)vias.push([v[3][k-1],v[3][k],v[0]/100,v[2]])
 if(!celdas.includes(id)){for(const p of d[1]){assert.ok(!(p[0] in D.predios),'el predio '+p[0]+' vive en '+id+' y nadie lo quita');solidos.push(p)}continue}
 for(const p of d[3]){p[0]/=10;p[1]/=10}
 const M=[A,C,V,U];await A.prepararCelda(id);for(const m of M)m.arboladoOnce(id,d);const n0=JSON.stringify(d);for(const m of M)m.arboladoOnce(id,d);assert.equal(JSON.stringify(d),n0,'idempotente '+id)
 for(const p of d[1]){solidos.push(p);if(M.some(m=>m.sustituye(p[0])))vistos.add(p[0])}
 for(const [x,z] of d[3])for(const p of Object.values(D.predios))assert.ok(!p||!dentro(p,x,z),'árbol dentro de un edificio')
 const punto=p=>assert.ok(p.every(Number.isFinite)&&p[1]>-7&&p[1]<40,id+' '+p)
 let nivel;const b={face(m,p){if(m==='estanque'){mojado[nivel][id]=(mojado[nivel][id]??0)+1;assert.ok(p.every(q=>q[1]>.21&&q[1]<.7),'espejo fuera de su nivel en '+id+' '+p.map(q=>q[1]))}assert.ok(materiales.has(m),m);assert.ok(p.length===3||p.length===4,'cara de '+p.length);p.forEach(punto)},box(m,k,x,y,z,w,h,l){assert.ok(w>0&&h>0&&l>0);punto([x,y,z])},rod(m,k,a,q){punto(a);punto(q)}}
 for(nivel of [0,1,2])for(const m of M)for(const _ of m.dibujar(b,{id},nivel,d,altura,T,{estanque:{}}));
}
const ids=Object.keys(D.predios).filter(i=>D.predios[i]).map(Number)
assert.deepEqual([...vistos].sort(),ids.sort(),'huellas sin celda')
const aSeg=(p,a,b)=>{const u=b[0]-a[0],w=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*u+(p[1]-a[1])*w)/(u*u+w*w||1)));return Math.hypot(p[0]-a[0]-u*t,p[1]-a[1]-w*t)}
const holgura=p=>vias.reduce((m,[a,b,w,s])=>{if(Math.abs(a[0]-p[0])>400||Math.abs(a[1]-p[1])>400)return m;const h=aSeg(p,a,b)-w;return h<m[0]?[h,s]:m},[1e9])
const contorno=r=>r.flatMap((a,i)=>{const b=r[(i+1)%r.length],n=Math.ceil(Math.hypot(a[0]-b[0],a[1]-b[1])/3)||1;return Array.from({length:n},(_,k)=>[a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n])})
// La portería de Casamata cruza la vía del club a propósito.
const sobreVia=new Set([2213852683,2213852684]),libre=(r,que,m)=>{for(const p of r){const [h,s]=holgura(p);assert.ok(h>m,que+' a '+h.toFixed(2)+' m de '+s+' en '+p.slice(0,2))}}
for(const i of ids)libre(contorno(D.predios[i]),'predio '+i,sobreVia.has(i)?-9:.9)
D.plazas.forEach(([p],i)=>libre(contorno(p),'piso '+i,.8))
for(const l of D.lotes){l.pisos.forEach((p,i)=>libre(contorno(p),l.id+' piso '+i,.8));libre(l.cupos.filter(c=>c.ocupado).map(c=>[c.x,c.z]),l.id+' carro',2.4)}
const puestos=[...G.puestos,...VD.puestos],gente=[...G.genteNorteOriental,...G.genteServicios]
libre(VD.buses,'bus',3);libre(puestos,'puesto',.5);libre(G.motos,'moto',1.2)
for(const g of gente)libre(g.ruta?[[g.ruta[0],g.ruta[1]],[g.ruta[2],g.ruta[3]]]:[[g.x,g.z]],'persona',.3)
const bajo=(x,z,que)=>{for(const p of solidos)if(Math.abs(p[3][0][0]-x)<250&&Math.abs(p[3][0][1]-z)<250)assert.ok(!dentro(p[3],x,z),que+' '+x+','+z+' bajo el predio '+p[0])}
for(const l of D.lotes)for(const [i,c] of l.cajones.entries()){
 if(l.pisos.length)assert.ok(l.pisos.some(p=>dentro(p,c.x,c.z)),l.id+' cupo fuera del asfalto '+c.x+','+c.z)
 bajo(c.x,c.z,l.id+' cupo');for(const o of l.cajones.slice(i+1))assert.ok(Math.hypot(o.x-c.x,o.z-c.z)>2.3,l.id+' cupos encimados')
}
for(const [x,z] of [...puestos,...G.motos])bajo(x,z,'puesto o moto')
for(const g of gente)bajo(g.x,g.z,'persona')
// Los linderos se comparten: cada vértice se prueba 40 cm hacia adentro de su predio.
for(const i of ids)for(const p of solidos)if(p[0]!==i&&!ids.includes(p[0])){const c=p[3].reduce((s,q)=>[s[0]+q[0]/p[3].length,s[1]+q[1]/p[3].length],[0,0]);for(const q of p[3]){const l=Math.hypot(c[0]-q[0],c[1]-q[1])||1;assert.ok(!dentro(D.predios[i],q[0]+(c[0]-q[0])*.4/l,q[1]+(c[1]-q[1])*.4/l),'el predio '+p[0]+' entra en '+i)}}
// El agua lleva el material de los lagos, con reflejo, en todos los niveles: canal, estanque, zanja y lagunas.
for(const [n,l] of mojado.entries())for(const p of [...CD.cauces.flatMap(([e])=>e.slice(1).map((q,i)=>[(q[0]+e[i][0])/2,(q[1]+e[i][1])/2])),...UD.hilos.flatMap(([e])=>e.slice(1).map((q,i)=>[(q[0]+e[i][0])/2,(q[1]+e[i][1])/2])),CD.estanque[0],...UD.espejos.map(p=>p[0])])assert.ok(l[celdaDe(p)],'agua mate en '+celdaDe(p)+', nivel '+n)
// Canal y estanque: agua angosta y por debajo de sus orillas; de las láminas anchas de OSM no se dibuja ninguna ahí.
for(const [eje,R,w] of CD.cauces){assert.ok(w<4&&w<R/2,'agua ancha');libre(eje.filter(([x,z])=>z<-10740),'canal',R*.5)}
// Las avenidas nuevas pasan por la Carrera 19 y la 201 del mapa, y la entrada del Mausoleo llega a la calzada.
for(const l of CD.recientes)for(const p of l)assert.ok(holgura(p)[0]<-3,'avenida nueva fuera de su vía '+p)
assert.ok(CD.entrada.slice(0,2).every(p=>holgura(p)[0]<0),'la entrada del Mausoleo no llega a la calle')
// Humedal, tapia y claustros fuera de la calzada; las lagunas, dentro del humedal. El helecho y el pajonal son sólo
// el tono de ese mismo suelo y no pueden salirse de él.
libre(contorno(UD.juncal),'humedal',2);for(const p of UD.espejos)for(const q of p)assert.ok(dentro(UD.juncal,...q),'laguna fuera del humedal '+q)
// Canal y zanja angostos, y secos los dos lados hasta la calzada; el agua del mapa que reemplazan no se dibuja dos veces.
for(const [eje,w] of UD.hilos){assert.ok(w<3,'zanja ancha');libre(eje.flatMap((p,i)=>i?[0,.25,.5,.75].map(t=>[0,1].map(c=>eje[i-1][c]+(p[c]-eje[i-1][c])*t)):[]),'zanja del humedal',w*1.4+2.6)}
{const d=await leer('-17_-45');for(const q of d[2])q[1]=q[1].map(c=>c.map(v=>v/10));U.arboladoOnce('-17_-45',d);assert.ok(d[2].filter(q=>q[0]===9||q[0]===10).every(q=>q[2]==='canal'),'el canal del mapa sigue encima del nuevo')}
libre(UD.tapia,'tapia del Alcázar',2.5);for(const [f] of UD.claustros)libre(contorno(f),'claustro',2)
// Sin cuña blanca al borde del mapa: cada cuadra que falta junto a las nuevas la cubre una pradera.
const {praderas}=await import('../dist/bordeDelicias.js'),{sectorUrbano}=await import('../dist/urbana.js'),tapadas=new Set(Object.values(praderas).flat())
for(const id of ['-14_-44','-13_-43','-13_-42','-13_-41']){const [i,j]=id.split('_').map(Number);for(const [a,c] of [[1,0],[0,-1],[1,-1]])if(!sectorUrbano(i+a,j+c))assert.ok(tapadas.has(i+a+'_'+(j+c)),'vacío junto a '+id+' en '+(i+a)+'_'+(j+c))}
for(const id of tapadas)assert.ok(!sectorUrbano(...id.split('_').map(Number)),'pradera sobre una cuadra que existe: '+id)
// Letreros: piezas de tres o cuatro puntos y lo que va encima, dentro de su placa.
const caja=q=>[0,1].flatMap(i=>[Math.min(...q.flatMap(([,p])=>p.map(v=>v[i]))),Math.max(...q.flatMap(([,p])=>p.map(v=>v[i])))])
for(const [f,l] of Object.entries({...A.letreros,...V.letreros})){
 const t=l(2);assert.ok(t.every(([c,p])=>/^#[0-9a-f]{6}$/.test(c)&&(p.length===3||p.length===4)),f)
 const a=caja(t.filter(p=>!p[2])),b=caja(t.filter(p=>p[2]));assert.ok(b[0]>=a[0]&&b[1]<=a[1]&&b[2]>=a[2]&&b[3]<=a[3]+.01,f+' se sale de su placa '+a+' / '+b)
}
// Peso de la celda completa: +20 % de cerca, con los carros y motos que se agregan, y +2 % a media distancia y de lejos.
globalThis.fetch=fetch0
// Las celdas nuevas y la -14_-43, que estaba casi vacía, van contra el promedio de sus vecinas construidas (-15_-42, -14_-42,
// -15_-43 y -14_-41): 3.538/9.756/35.520.
// La -13_-40, la del Rosario, tenía un bloque y ocho galpones: va contra el promedio de -14_-40, -13_-39, -12_-39 y -14_-41.
const VACIAS=Object.assign({'-13_-40':[1769,5592,17679]},Object.fromEntries(['-14_-44','-13_-43','-13_-42','-13_-41','-14_-43'].map(id=>[id,[3538,9756,35520]])))
const CARRO=1230,MOTO=450,BUS=1560,{preparar}=await import('./prueba_carga.mjs'),{construirSector,mats,T:TJ}=await preparar(false),base=JSON.parse(await readFile(new URL('norteOriental/base.json',import.meta.url)))
// Con el agua del juego puesta, que virrey.js crea al arrancar, para que también pese.
mats.estanque=new TJ.MeshBasicMaterial()
const peso=async(id,n)=>{let c=0;(await construirSector(id,n)).traverse(o=>{if(o.isMesh){const g=o.geometry;c+=(g.index?g.index.count:g.attributes.position?.count??0)/3*(o.isInstancedMesh?o.count:1)}});return c}
const rodados=id=>CARRO*D.lotes.reduce((s,l)=>s+l.cupos.filter(c=>c.ocupado&&celdaDe([c.x,c.z])===id).length,0)+MOTO*G.motos.filter(m=>celdaDe(m)===id).length+BUS*VD.buses.filter(m=>celdaDe(m)===id).length
for(const id of celdas){
 const antes=base[id]??[0,0,0],v=[];for(const n of [0,1,2])v.push(Math.round(await peso(id,n)));v[2]+=rodados(id)
 const tope=VACIAS[id]??antes.map((x,n)=>x*[1.02,1.02,1.2][n]),linea=id+' '+antes.join('/')+' → '+v.join('/')+(antes[2]?' ('+v.map((x,n)=>((x/antes[n]-1)*100).toFixed(1)+' %').join(', ')+')':' (nueva)');console.log(linea)
 if(!process.env.VER)v.forEach((x,n)=>assert.ok(x<=tope[n],linea+' tope '+tope[n]))
}
console.log('Norte oriental: '+ids.length+' volúmenes, '+D.lotes.reduce((s,l)=>s+l.cupos.length,0)+' cupos, '+G.motos.length+' motos, '+gente.length+' personas')
process.exit(0)
