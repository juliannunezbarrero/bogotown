// Estación de Usaquén, apartadero, baranda del separador y paso a nivel de la calle 106.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import {performance} from 'node:perf_hooks'
import * as T from '../dist/three.module.min.js'
import * as E from '../dist/estacionUsaquen.js'
import {altura,cargarPagina} from '../dist/relieve.js'

const archivo=p=>readFile(new URL('../dist/'+p,import.meta.url))
globalThis.fetch=async p=>new Response(await archivo(p))
const sector=async id=>{
 const bytes=await archivo('ciudad/'+id+'.bin')
 return JSON.parse(bytes[0]===31?gunzipSync(bytes):bytes)
}
const celdas=['3_-8','3_-7','2_-6']
const datos={}
for(const id of [...celdas,'2_-7','3_-9','4_-8','2_-8','1_-6','3_-6'])try{datos[id]=await sector(id)}catch{}
for(const id of celdas){
 const [i,j]=id.split('_').map(Number)
 for(const dx of [-96,0,96])for(const dz of [-96,0,96])await cargarPagina(i*256+dx,j*256-115+dz)
}

// Calzadas en metros (los ejes del archivo están en decímetros).
const calzadas=[]
for(const d of Object.values(datos))for(const [cm,,nombre,path] of d[0]){
 for(let k=1;k<path.length;k++)calzadas.push({semi:cm/100,nombre,a:path[k-1].map(v=>v/10),b:path[k].map(v=>v/10)})
}
const aSegmento=(x,z,{a,b})=>{
 const dx=b[0]-a[0],dz=b[1]-a[1],l=dx*dx+dz*dz||1
 const t=Math.max(0,Math.min(1,((x-a[0])*dx+(z-a[1])*dz)/l))
 return Math.hypot(x-a[0]-t*dx,z-a[1]-t*dz)
}
const holgura=(x,z)=>Math.min(...calzadas.map(c=>aSegmento(x,z,c)-c.semi))
const esquinas=([x,z,ancho,largo,giro])=>{
 const u=Math.cos(giro),v=Math.sin(giro),a=ancho/2,l=largo/2
 return [[-a,-l],[a,-l],[a,l],[-a,l],[0,0]].map(([s,d])=>[x+u*s-v*d,z+v*s+u*d])
}

// 1. Sustitución del predio catastral y registro de celdas.
const predios=datos['3_-8'][1].map(p=>p[0])
assert.ok(predios.includes(E.predioEstacion),'El predio de la estación está en 3_-8')
assert.deepEqual(predios.filter(p=>E.sustituye(p,'3_-8')).sort(),[E.predioEstacion,E.predioBodega].sort())
// Bodega del predio 2031660331 (revisión): el marco local coincide con el
// contorno catastral, un piso y cubierta de teja solo sobre la nave.
{
 const ring=datos['3_-8'][1].find(p=>p[0]===E.predioBodega)[3]
 const marco=[[0,0],[E.bodega.largo,0],[E.bodega.largo,E.bodega.ancho],[0,E.bodega.ancho]].map(([s,d])=>[815.4+s*-.5268+d*.8509,-2153.4+s*.85+d*.5253])
 const escala=Math.abs(ring[0][0])>5000?10:1
 for(const p0 of ring){
  const p=[p0[0]/escala,p0[1]/escala]
  assert.ok(Math.min(...marco.map(q=>Math.hypot(p[0]-q[0],p[1]-q[1])))<.15,'esquina de la bodega '+p)
 }
 let alto=0,tejas=0
 for(const _ of E.dibujar({face(m,q,c){
  const [cx,cz]=[q.reduce((s,v)=>s+v[0],0)/q.length,q.reduce((s,v)=>s+v[2],0)/q.length]
  if(marco.every(([x,z])=>Math.hypot(cx-x,cz-z)<27)){
   const y=Math.max(...q.map(v=>v[1]))
   if(c===0xb4643f)tejas++
   alto=Math.max(alto,y)
  }
 },rod(){},box(){}},{id:'3_-8'},2,null,()=>0,T,{}));
 assert.ok(tejas>=1,'cubierta de teja de la bodega: '+tejas)
 assert.ok(alto>4&&alto<5.6,'bodega de un piso: '+alto)
}
assert.equal(E.sustituye(E.predioEstacion,'3_-7'),false)
assert.equal(E.huellaPropia(E.predioEstacion),true)
assert.equal([...E.dibujar(null,{id:'4_-8'},2,null,altura,T,{})].length,0)
const sedes=await readFile(new URL('../dist/sedes.js',import.meta.url),'utf8')
assert.match(sedes,/enCeldas\('3_-8 3_-7 2_-6'\),\(\)=>import\('\.\/estacionUsaquen\.js'\)/)
assert.match(sedes,/obstaculosFerroviarios\?\.\(id,rect\)/)
const indice=await readFile(new URL('../dist/index.html',import.meta.url),'utf8')
assert.match(indice,/"\.\/estacionUsaquen\.js":"\.\/estacionUsaquen\.js\?m=[0-9a-f]{10}"/,'Módulo versionado en el mapa de importación')

// 2. Marco local: el eje coincide con la vía del juego y la estación cae al oriente.
const {ferrocarrilPorSector}=await import('../dist/crucesEspecialesDatos.js')
// dEje reproduce la vía del juego en las dos celdas del corredor.
let tramo=0
for(const id of ['3_-8','3_-7'])for(const [x,z] of ferrocarrilPorSector[id][0]){
 const [s,d]=E.local(x,z)
 if(s<E.apartadero.s0-20||s>E.apartadero.s1+8)continue
 tramo++
 assert.ok(Math.abs(d-E.dEje(s))<.06,`Eje férreo a ${(d-E.dEje(s)).toFixed(3)} m de dEje en s=${s.toFixed(1)}`)
}
assert.ok(tramo>=90,`${tramo} puntos de vía cotejados`)
// Huella OSM 39764633 frente al modelo: la estación ocupa d 9..16 y s -11..9.
const osm=[[774.69,-2088.92],[770.68,-2082.91],[776.42,-2079.13],[779.95,-2084.42],[782.22,-2082.92],[786.48,-2089.3],
 [789.79,-2094.26],[787.02,-2096.08],[788.66,-2098.54],[783.12,-2102.19],[779.68,-2097.04],[777.36,-2098.57],[772.07,-2090.64]]
const locOSM=osm.map(p=>E.local(...p))
assert.ok(Math.min(...locOSM.map(p=>p[0]))>-11.5&&Math.max(...locOSM.map(p=>p[0]))<12.5)
assert.ok(Math.min(...locOSM.map(p=>p[1]))>6&&Math.max(...locOSM.map(p=>p[1]))<19.5)

// 3. Geometría por nivel de detalle.
const mats={}
const resumen={}
const tiempos=[]
let cotaEstacion
{
 const [x,z]=E.mundo(5,12.4);cotaEstacion=altura(x,z)
}
for(const id of celdas)for(const n of [0,1,2]){
 let caras=0,cumbre=-Infinity,rotulosVistos=new Set(),suelosBajos=0,fuera=0,tejas=0,cilindros=0
 const [ci,cj]=id.split('_').map(Number)
 const b={face(m,pts,c,uv){
  caras++
  assert.ok(Number.isInteger(c)||typeof c==='string')
  assert.equal(uv.length,pts.length*2,'UV por vértice')
  assert.ok(uv.every(Number.isFinite)&&pts.every(p=>p.every(Number.isFinite)))
  const P=pts.map(([x,y,z])=>new T.Vector3(x,y+altura(x,z),z))
  const nrm=P[1].clone().sub(P[0]).cross(P[2].clone().sub(P[0]))
  assert.ok(nrm.lengthSq()>1e-12,'Cara no degenerada')
  assert.ok(mats[m]||['solid','steel','road','paving'].includes(m),'Material conocido '+m)
  if(m==='tejaEstacionUsaquen')tejas++
  if(m==='rotulosEstacionUsaquen'){
   const v=Math.round((1-Math.max(uv[1],uv[3],uv[5],uv[7]))*1024/128)
   rotulosVistos.add(v)
  }
  // Las losas de suelo propias quedan sobre el césped (0,144) y los senderos (0,16).
  if((m==='paving')&&pts.every(p=>p[1]<.3)){
   if(pts.some(p=>p[1]<.18))suelosBajos++
   assert.ok(nrm.y>0,'Pavimento visible desde arriba')
  }
  for(const [x,,z] of pts){
   const i=Math.floor((x+128)/256),j=Math.floor((z+243)/256)
   if(Math.abs(i-ci)+Math.abs(j-cj)>1)fuera++
  }
  if(id==='3_-8')cumbre=Math.max(cumbre,...P.map(p=>p.y-cotaEstacion))
 },rod(m,c,a,e,r,s,N=7){
  cilindros++
  assert.ok([...a,...e,r,s].every(Number.isFinite))
  this.face(m,[a,e,[e[0]+r,e[1]+.01,e[2]+.01]],c,[0,0,1,0,1,1])
 }}
 const t0=performance.now()
 let previo=t0
 for(const _ of E.dibujar(b,{id},n,datos[id],altura,T,mats)){
  const ahora=performance.now();tiempos.push(ahora-previo);previo=ahora
 }
 tiempos.push(performance.now()-previo)
 assert.equal(fuera,0,`Geometría de ${id} dentro de su celda o una vecina`)
 assert.equal(suelosBajos,0,'Sin pavimentos bajo el césped')
 resumen[id+'·'+n]={caras,cilindros}
 if(id==='3_-8'){
  assert.ok(cumbre>9.9&&cumbre<10.4,`Cumbrera de la estación a ${cumbre.toFixed(2)} m`)
  // Dos aguas del bloque, frontón, dos corredores, ala sur y anexo.
  assert.equal(tejas,10,'Cubiertas de teja')
  if(n)for(const fila of [0,1,2,3,4,5])assert.ok(!mats.rotulosEstacionUsaquen||rotulosVistos.has(fila),'Rótulo '+fila)
 }
}
assert.ok(mats.tejaEstacionUsaquen?.isMeshPhongMaterial&&mats.balastoEstacionUsaquen&&mats.pañeteEstacionUsaquen)
assert.ok(resumen['3_-8·2'].caras>resumen['3_-8·1'].caras&&resumen['3_-8·1'].caras>resumen['3_-8·0'].caras)
assert.ok(resumen['3_-8·2'].caras<12000,'Presupuesto de caras de la estación')
// Textos del atlas con tildes en el lugar correcto.
assert.deepEqual(E.rotulos.map(r=>r[0]),['F.C. del NORDESTE','USAQUEN','USAQUEN','USAQUEN','TIQUETES AQUÍ','TREN TURÍSTICO','PARE'])
assert.equal(E.rotulos[5][1],'BIENVENIDOS')

// 4. Turnos cortos: ningún tramo del generador debe bloquear el bucle.
tiempos.sort((a,b)=>a-b)
const p99=tiempos[Math.floor(tiempos.length*.99)],maximo=tiempos.at(-1)
assert.ok(p99<8,`p99 por turno ${p99.toFixed(2)} ms`)

// 5. Obstáculos fuera de calzadas y lejos de las vías.
for(const id of celdas){
 const lista=E.solidos(id)
 for(const r of lista){
  for(const [x,z] of esquinas(r)){
   const h=holgura(x,z)
   assert.ok(h>.25,`Obstáculo en ${id} sobre calzada (${x.toFixed(1)},${z.toFixed(1)}) holgura ${h.toFixed(2)}`)
   if(id!=='2_-6'){
    const [s,d]=E.local(x,z)
    assert.ok(Math.abs(d-E.dEje(s))>1.6&&Math.abs(d-E.dApartadero(s))>1.6,'Sólido fuera del gálibo')
   }
  }
 }
}
assert.ok(E.solidos('3_-8').length>40)
// Cada tramo de baranda se registra en una sola celda.
const barandas=celdas.flatMap(id=>E.solidos(id).filter(r=>Math.abs(r[3]-.3)<1e-9))
const claves=new Set(barandas.map(r=>r[0].toFixed(2)+','+r[1].toFixed(2)))
assert.equal(claves.size,barandas.length,'Sin baranda duplicada entre celdas')
// La baranda deja libre el sendero de tierra que cruza la vía.
for(const r of barandas){
 const [s]=E.local(r[0],r[1])
 assert.ok(s<E.pasoSendero[0]||s>E.pasoSendero[1])
}
// Paso a nivel: caseta y señales junto a la vía, sin invadir el gálibo.
for(const {talanquera,senal,izquierda} of E.cruces106)for(const [s,d] of [talanquera,senal,izquierda]){
 assert.ok(Math.abs(d)>2.4&&Math.abs(d)<5,'Señal en el separador')
 assert.ok(holgura(...E.mundo106(s,d))>.25)
}
assert.ok(Math.min(Math.abs(E.caseta106.d0),Math.abs(E.caseta106.d1))>=2.5)

// 6. Arbolado: ningún tronco dentro de las piezas ni sobre el apartadero.
for(const id of celdas){
 const d=structuredClone(datos[id])
 for(const p of d[3]){p[0]/=10;p[1]/=10}
 const antes=d[3].length
 E.arboladoOnce(id,d)
 for(const [x,z] of d[3]){
  for(const [cx,cz,ancho,largo,giro] of E.solidos(id)){
   const dx=x-cx,dz=z-cz,u=Math.cos(giro),v=Math.sin(giro)
   assert.ok(!(Math.abs(dx*u+dz*v)<ancho/2&&Math.abs(-dx*v+dz*u)<largo/2),'Árbol dentro de un sólido')
  }
  const [s,dd]=E.local(x,z)
  if(s>E.apartadero.s0&&s<E.apartadero.s1)assert.ok(dd<E.dEje(s)-1.5||dd>E.dApartadero(s)+1.5,'Árbol sobre el apartadero')
 }
 assert.ok(d[3].length<=antes)
}

// 7. Apartadero: se separa 4,2 m y vuelve a la principal en los extremos.
for(const s of [E.apartadero.s0,E.apartadero.s1])assert.ok(Math.abs(E.dApartadero(s)-E.dEje(s))<1e-9)
for(let s=-60;s<=110;s+=5)assert.ok(Math.abs(E.dApartadero(s)-E.dEje(s)-4.2)<1e-9)
// Andén entre el apartadero y la fachada (d 5,95 a 9,1) sin pisar el balasto.
for(let s=-12;s<=19.4;s+=.5)assert.ok(E.dApartadero(s)+1.3<5.95)
// La baranda queda al menos 3 m al oeste del eje principal.
for(let s=E.tramoBaranda[0];s<=E.tramoBaranda[1];s+=2)assert.ok(E.dEje(s)-E.dBaranda(s)>3)

console.log('estacionUsaquen',JSON.stringify(resumen),'p99',p99.toFixed(2),'máx',maximo.toFixed(2),'sólidos',celdas.map(id=>E.solidos(id).length).join('/'))
