// node source/prueba_hayuelosConjuntos.mjs
// Cierre de Hayuelos: estación Terpel, Modelia Reservado, Lantana Real y
// Alcázar de Modelia (dist/hayuelosConjuntos.js) y pérgola de Jumbo
// (dist/hayuelosBarrio.js).
// 1. Geometría por celda y nivel de detalle: caras válidas, materiales,
//    lotes entre pausas, presupuesto de caras, sustitución única, caras
//    dentro de su manzana y bajo su altura, rótulos.
// 2. Alineación: marquesina de Terpel contra OSM y el satélite; pérgola
//    delante de la torre de Jumbo.
// 3. Física del juego (espacio.js) con las celdas reales: calzadas libres,
//    vía de servicio del parqueo de Jumbo, carriles bajo la marquesina,
//    andenes junto a las rejas, porterías abiertas desde la calle y sólidas
//    al cerrar, columnas, islas, tótem, casetas, rejas y edificios sólidos.
import assert from 'node:assert/strict'
import {readFile,mkdtemp,copyFile,writeFile,rm} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {pathToFileURL} from 'node:url'
import {preparar} from './prueba_carga.mjs'
import {L,local,desplazamientoJumbo} from '../dist/hayuelos.js'
import * as C from '../dist/hayuelosConjuntos.js'
import {dibujar as dibujarBarrio} from '../dist/hayuelosBarrio.js'

globalThis.requestAnimationFrame=setImmediate
const base=new URL('../dist/',import.meta.url)
const leer=p=>readFile(new URL(p,base))
const abrirCrudo=async id=>JSON.parse(gunzipSync(await leer('ciudad/urbana/'+id+'.bin')))
const area=q=>q.reduce((s,a,i)=>s+a[0]*q[(i+1)%q.length][1]-a[1]*q[(i+1)%q.length][0],0)/2
const centro=q=>{const s=q.reduce((s,a)=>[s[0]+a[0],s[1]+a[1]],[0,0]);return [s[0]/q.length,s[1]/q.length]}
const aSegmento=([u,v],[a,b],[c,e])=>{const dx=c-a,dz=e-b,t=Math.max(0,Math.min(1,((u-a)*dx+(v-b)*dz)/(dx*dx+dz*dz||1)));return Math.hypot(u-a-t*dx,v-b-t*dz)}
const aBorde=(p,q)=>Math.min(...q.map((a,i)=>aSegmento(p,a,q[(i+1)%q.length])))
const dentro=([u,v],q)=>{let s=false;for(let i=0,j=q.length-1;i<q.length;j=i++){const [a,b]=q[i],[c,e]=q[j];if((b>v)!==(e>v)&&u<(c-a)*(v-b)/(e-b)+a)s=!s}return s}
const resumen={}

// ── 1. Geometría ──────────────────────────────────────────────────────────
const {T,limpiar,cargar}=await preparar()
try{
 const {abrir}=await cargar('ciudad')
 const {Batch,mats}=await cargar('render')
 const {altura,cargarPagina}=await cargar('relieve')
 await Promise.all([cargarPagina(-7050,5470),cargarPagina(-6760,5260),cargarPagina(-7330,5080),cargarPagina(-6900,5150),cargarPagina(-7100,5650),cargarPagina(-6950,5700)])
 // Regiones admitidas por celda: manzana del conjunto con 3 m de margen y
 // altura máxima sobre el terreno. Los topes suman al edificio (3, 6 y 8
 // pisos) el zócalo que deja apoyarlo en la cota alta de su huella.
 const ensanchar=(q,m)=>{const [cu,cv]=centro(q);return q.map(([u,v])=>{const d=Math.hypot(u-cu,v-cv);return [u+(u-cu)/d*m,v+(v-cv)/d*m]})}
 const regiones={alcazar:[ensanchar(C.linderos.alcazar,3),12.5],modelia:[ensanchar(C.linderos.modelia,3),20],lantana:[ensanchar(C.linderos.lantana,3),27],
  terpel:[[[-50,368],[10,368],[10,416],[-50,416]],8.4]}
 const esperadas={}
 for(const [nombre,lista] of Object.entries({alcazar:C.prediosAlcazar,modelia:C.prediosModelia,lantana:C.prediosLantana}))
  for(const id of Object.keys(lista))(esperadas[id]??=new Set()).add(nombre)
 for(const [nombre,id] of Object.entries(C.celdaComun))(esperadas[id]??=new Set()).add(nombre)
 esperadas[C.celdaTerpel].add('terpel')
 let sustituidos=0
 for(const id of C.celdasConjuntos){
  const datos=abrir(await abrirCrudo(id),id),originales=structuredClone(datos[1])
  // Páginas finas del relieve bajo todos los predios, como en el juego antes de dibujar.
  for(const p of datos[1])for(const [x,z] of [p[3][0],L(...local(...p[3][0]))])await cargarPagina(x,z)
  const propios=datos[1].filter(([p])=>C.sustituye(p,id)).map(([p])=>p).sort()
  const lista=[...(C.prediosAlcazar[id]??[]),...(C.prediosModelia[id]??[]),...(C.prediosLantana[id]??[]),...(id===C.celdaTerpel?Object.values(C.terpel):[])].sort()
  assert.deepEqual(propios,lista,'predios sustituidos en '+id)
  sustituidos+=propios.length
  const zonas=[...esperadas[id]].map(n=>regiones[n])
  let anterior=0
  resumen[id]=[]
  for(const n of [0,1,2]){
   const grupo=new T.Group(),batch=new Batch(grupo),registros=[]
   let entrePausas=0,maximo=0
   const verificar={
    face(m,p,c,uv){
     assert.ok(mats[m]||m==='marcaHayuelos','material '+m)
     assert.ok(p.flat().every(Number.isFinite)&&p.length>=3&&p.length<=4,'vértices '+JSON.stringify(p))
     assert.ok(uv.length===p.length*2&&uv.every(Number.isFinite))
     const [a,b,c0]=p.map(x=>new T.Vector3(...x))
     assert.ok(b.sub(a).cross(c0.sub(a)).lengthSq()>1e-12,'cara degenerada '+JSON.stringify(p))
     registros.push([m,c,p])
     entrePausas++;maximo=Math.max(maximo,entrePausas)
     batch.face(m==='marcaHayuelos'?'solid':m,p,c,uv)
    },
    box(){throw Error('caras con cota por vértice')},rod(){throw Error('sin barras')}
   }
   for(const _ of C.dibujar(verificar,{id},n,datos,altura,T,mats))entrePausas=0
   batch.finish()
   assert.ok(registros.length>anterior,id+' LOD '+n+' '+registros.length)
   assert.ok(registros.length<12000,id+' LOD '+n+' '+registros.length)
   assert.ok(maximo<=240,id+' primitivas entre pausas '+maximo)
   anterior=registros.length
   for(const [,,p] of registros)for(const [x,y,z] of p){
    const uv=local(x,z),ok=zonas.filter(([q])=>dentro(uv,q))
    assert.ok(ok.length,id+' cara fuera de su manzana '+uv.map(a=>a.toFixed(1)))
    assert.ok(y>-1&&y<Math.max(...ok.map(r=>r[1])),id+' altura '+y.toFixed(2)+' en '+uv.map(a=>a.toFixed(1)))
   }
   const rotulos=registros.filter(([m])=>m==='marcaHayuelos').length
   // Terpel: Jumbo, easy, TERPEL y vanti en las dos caras del tótem, y vanti en la faja azul.
   assert.equal(rotulos,(id===C.celdaTerpel?9:0)+(id===C.celdaComun.alcazar?1:0),'rótulos en '+id)
   resumen[id].push({caras:registros.length,maximo})
   // Cotas por edificio (detalle máximo): altura sobre su propia base acorde
   // con los pisos del catastro y zócalo acotado. El apoyo en el terreno se
   // comprueba en el juego (las cotas del relieve de esta prueba no coinciden
   // con las del módulo en la franja trasladada de Jumbo).
   if(n===2)for(const p of datos[1]){
    const nombre=C.conjuntoPredio(p[0],id)
    if(!nombre)continue
    const q=p[3].map(([x,z])=>local(x,z)),dentroH=uv=>dentro(uv,q)||q.some((a,i)=>aBorde(uv,[a,q[(i+1)%q.length]])<.25)
    let base=Infinity,alto=-Infinity
    for(const [m,,pts] of registros)for(const [x,y,z] of pts){if(m!=='grass'&&m!=='pavers'&&dentroH(local(x,z))){base=Math.min(base,y);alto=Math.max(alto,y)}}
    const tq=q.map(uv=>altura(...L(...uv))),tMax=Math.max(...tq),tMin=Math.min(...tq)
    const pisos=p[1],sobre=alto-base
    assert.ok(tMax-tMin<4.5,id+' '+p[0]+' zócalo '+(tMax-tMin).toFixed(2))
    assert.ok(sobre>pisos*2.35&&sobre<pisos*3.2+3.2+(tMax-tMin),id+' '+p[0]+' altura '+sobre.toFixed(1)+' para '+pisos+' pisos')
    ;(resumen.cotas??={})[p[0]]=[pisos,+sobre.toFixed(1),+(tMax-tMin).toFixed(2)]
   }
  }
  assert.deepEqual(datos[1],originales,'los datos de la celda no cambian')
 }
 assert.equal(sustituidos,5+10+19+7)
 resumen.sustituidos=sustituidos

 // ── 1b. Parqueos interiores de Modelia y Lantana ─────────────────────────
 // Digitalizados sobre el satélite.
 {
  const P=C.parqueos,rect=([a,b,c,d])=>[[a,c],[b,c],[b,d],[a,d]]
  const enR=([u,v],[a,b,c,d],m=0)=>u>a-m&&u<b+m&&v>c-m&&v<d+m
  const cortan=([a,b,c,d],[e,f,g,h],m=0)=>a<f+m&&e<b+m&&c<h+m&&g<d+m
  const malla=function*([a,b,c,d],m=0,paso=.25){for(let u=a-m;u<=b+m+1e-9;u+=paso)for(let v=c-m;v<=d+m+1e-9;v+=paso)yield [u,v]}
  // Huellas catastrales de todos los edificios de los tres conjuntos.
  const huellas=[]
  for(const lista of [C.prediosAlcazar,C.prediosModelia,C.prediosLantana])for(const [id,ids] of Object.entries(lista)){
   const d=abrir(await abrirCrudo(id),id)
   for(const p of d[1])if(ids.includes(p[0]))huellas.push([p[0],p[3].map(([x,z])=>local(x,z))])
  }
  assert.equal(huellas.length,41-5)
  // Piezas comunes que el parqueo no puede pisar: porterías, salones,
  // pérgola, plaza, cancha y jardineras.
  const piezas={'cubierta de Modelia':C.porteriaModelia.cubierta,'garita de Modelia':C.porteriaModelia.garita,'pilar de Modelia':C.porteriaModelia.pilar,
   'salón de Modelia':C.salonModelia,'pérgola de Modelia':C.pergolaModelia,'plaza de Modelia':[C.plazaModelia[0][0],C.plazaModelia[1][0],C.plazaModelia[0][1],C.plazaModelia[2][1]],
   'portería de Lantana':C.porteriaLantana.cubierta,'salón de Lantana':C.salonLantana,'cancha de Lantana':C.canchaLantana,...Object.fromEntries(C.jardinerasLantana.map((j,i)=>['jardinera '+i,j]))}
  let asfalto=0,cajones=0,autos=0
  for(const [nombre,p] of Object.entries(P)){
   for(const r of p.asfalto){
    asfalto+=(r[1]-r[0])*(r[3]-r[2])
    for(const q of malla(r))assert.ok(dentro(q,C.linderos.modelia)||dentro(q,C.linderos.lantana),nombre+': asfalto fuera de los linderos en '+q)
    // A 0,3 m como mínimo de cada huella (prueba en malla y por vértices).
    for(const q of malla(r,.3))for(const [id,h] of huellas)assert.ok(!dentro(q,h),nombre+': asfalto sobre la huella '+id+' en '+q.map(x=>x.toFixed(2)))
    for(const [id,h] of huellas)for(const q of h)assert.ok(!enR(q,r,.3),nombre+': vértice de '+id+' dentro del asfalto')
    for(const [pieza,s] of Object.entries(piezas))assert.ok(!cortan(r,s,.3),nombre+': asfalto sobre '+pieza)
    // Ninguna reja atraviesa el asfalto ni lo roza a menos de 0,5 m.
    for(const t of Object.values(C.rejas).flat())for(let i=1;i<t.length;i++)for(let s=0;s<=1;s+=.01){
     const q=[t[i-1][0]+(t[i][0]-t[i-1][0])*s,t[i-1][1]+(t[i][1]-t[i-1][1])*s]
     assert.ok(!enR(q,r,.5),nombre+': reja sobre el asfalto en '+q.map(x=>x.toFixed(1)))
    }
   }
   // Cajones dentro del asfalto, sin solaparse, con medidas de cajón.
   for(const [i,c] of p.cajones.entries()){
    const [a,b,e,f,tipo]=c
    assert.ok(p.asfalto.some(r=>a>=r[0]-1e-9&&b<=r[1]+1e-9&&e>=r[2]-1e-9&&f<=r[3]+1e-9),nombre+': cajón '+i+' fuera del asfalto')
    if(tipo==='línea')assert.ok(b-a>=5&&f-e>=2.3,nombre+': cajón en línea '+i+' pequeño')
    else assert.ok(b-a>=4.6&&f-e>=2.4,nombre+': cajón en batería '+i+' pequeño')
    for(const [j,o] of p.cajones.entries())if(j>i)assert.ok(!cortan(c,o,-1e-6),nombre+': cajones '+i+' y '+j+' solapados')
    cajones++
   }
   // Autos dentro de su cajón (4,2 × 1,76 m) con al menos 0,1 m de holgura.
   const lista=C.autosParqueos[nombre]
   assert.equal(lista.length,Object.keys(p.autos).length)
   for(const [k,[u,v]] of Object.entries(p.autos).map(([k],i)=>[k,lista[i]])){
    const [a,b,e,f]=p.cajones[k]
    assert.ok(u-2.1>=a+.1&&u+2.1<=b-.1,nombre+': auto largo para el cajón '+k)
    assert.ok(v-.88>=e+.1&&v+.88<=f-.1,nombre+': auto ancho para el cajón '+k)
    autos++
   }
  }
  // Pasillo de Modelia: al menos 2,5 m libres entre los cajones y el borde.
  const pasilloModelia=Math.min(...P.modelia.asfalto.map(r=>r[1]))-Math.max(...P.modelia.cajones.map(c=>c[1]))
  assert.ok(pasilloModelia>=2.5,'pasillo de Modelia '+pasilloModelia)
  resumen.parqueos={asfalto_m2:Math.round(asfalto),cajones,autos,pasilloModelia:+pasilloModelia.toFixed(2)}
  assert.equal(autos,13+4)
  // Dibujo, detalle medio y alto: teselas de asfalto exactas por celda, cota
  // por encima del concreto de fondo (+0,083 m) y sin adoquín ni prado
  // enteramente dentro del asfalto.
  const porAuto={'#1b1c1e':12,'#8e9294':4,'#f1ead5':2,'#a32a26':2,'#e2bd2c':2},piezasAuto=Object.fromEntries(Object.keys(porAuto).map(c=>[c,0]))
  for(const n of [1,2]){
   const paso=n===2?3:6
   let esperadas=0,dibujadas=0,autosCaras=0,comunes=0
   // Dos triángulos por tesela (losa() triangula).
   for(const p of Object.values(P))for(const [a,b,c,d] of p.asfalto)esperadas+=2*Math.ceil((b-a)/paso)*Math.ceil((d-c)/paso)
   for(const id of C.celdasConjuntos){
    const datos=abrir(await abrirCrudo(id),id),caras=[]
    const b={face(m,p,c){caras.push([m,c,p.map(([x,y,z])=>[...local(x,z),y,x,z])])},box(){},rod(){}}
    for(const _ of C.dibujar(b,{id},n,datos,altura,T,mats));
    for(const [m,c,p] of caras){
     const todos=r=>p.every(([u,v])=>enR([u,v],r,.05))
     if(m==='road'){
      dibujadas++
      assert.ok(Object.values(P).some(q=>q.asfalto.some(todos)),id+' asfalto fuera del parqueo')
      // El taller entrega la cota relativa al relieve (rel() en hayuelos.js).
      for(const [,,h] of p)assert.ok(h>.12&&h<.18,id+' cota del asfalto '+h.toFixed(3))
     }
     // Adoquín, prado, plaza y cancha de Modelia y Lantana por encima del
     // concreto de fondo de ciudad.js (+0,083 m), que los taparía.
     if((m==='grass'||m==='pavers'||c==='#3f6fb6')&&p.every(([u,v])=>dentro([u,v],C.linderos.modelia)||dentro([u,v],C.linderos.lantana))){
      comunes++
      for(const [,,h] of p)assert.ok(h>.083+.02&&h<C.cotaParqueo,id+' suelo común tapado o sobre el asfalto: '+m+' '+h.toFixed(3))
     }
     if((m==='grass'||m==='pavers')&&p.every(([u,v])=>Object.values(P).some(q=>q.asfalto.some(r=>enR([u,v],r,-.01)))))assert.fail(id+' tesela de '+m+' bajo el asfalto')
     if(c==='#1f262a')autosCaras++
     if(piezasAuto[c]!==undefined)piezasAuto[c]++
    }
   }
   assert.equal(dibujadas,esperadas,'teselas de asfalto en detalle '+n)
   // Cuatro vidrios por auto, cada uno dibujado una sola vez.
   assert.equal(autosCaras,4*autos,'vidrios de autos en detalle '+n)
   // Sin malla real (Node), el volumen propio de detalle alto lleva cuatro
   // ruedas (tres caras por llanta) con rin, dos faros, dos pilotos y dos
   // placas; el medio, ninguno.
   for(const [c,k] of Object.entries(porAuto))assert.equal(piezasAuto[c],n===2?k*autos:0,'piezas '+c+' de autos en detalle '+n)
   for(const c in piezasAuto)piezasAuto[c]=0
   assert.ok(comunes>100,'pocas teselas de suelo común en detalle '+n+': '+comunes)
   resumen.parqueos['teselas'+n]=dibujadas
   resumen.parqueos['suelosComunes'+n]=comunes
  }
  // Detalle alto en el juego: con las mallas reales cargadas, los 17 autos
  // son instancias de los modelos del tráfico, centrados en su cajón, con el
  // frente hacia -u, dentro de la colisión de 4,2 × 1,76 m (sin espejos) y
  // sin volumen propio dibujado.
  {
   const fetchPrevio=globalThis.fetch
   globalThis.fetch=async p=>new Response(await readFile(new URL(p,base)))
   const {prepararAutos,autoReal}=await import('../dist/autosReales.js')
   await prepararAutos()
   globalThis.fetch=fetchPrevio
   const modelos=new Set()
   for(const clave of C.modelosParqueo){
    const r=autoReal(clave,false)
    assert.ok(r,'modelo real '+clave)
    assert.ok(r.largo<=4.2,'modelo '+clave+' más largo que la colisión: '+r.largo)
   }
   let instancias=0,vidrios=0
   for(const id of C.celdasConjuntos){
    const datos=abrir(await abrirCrudo(id),id),mallas=[]
    const b={g:{add:o=>mallas.push(o)},face(m,p,c){if(c==='#1f262a'||c==='#1b1c1e')vidrios++},box(){},rod(){}}
    const mats2={}
    for(const _ of C.dibujar(b,{id},2,datos,altura,T,mats2));
    for(const o of mallas){
     assert.ok(o.isInstancedMesh&&o.userData.geometriaCompartida,'malla de auto '+o.name)
     if(!o.name.endsWith('· chapa'))continue
     const clave=o.name.split(' · ')[2],r=autoReal(clave,false),m=new T.Matrix4(),pos=new T.Vector3(),q=new T.Quaternion(),s=new T.Vector3()
     modelos.add(clave)
     for(let i=0;i<o.count;i++){
      o.getMatrixAt(i,m);m.decompose(pos,q,s)
      // Centro de la caja del modelo y su frente (-z del modelo) en el marco local.
      const centroM=new T.Vector3(0,0,r.centroZ).applyQuaternion(q).add(pos),frente=new T.Vector3(0,0,-1).applyQuaternion(q)
      const [u,v]=local(centroM.x,centroM.z),[fu]=local(centroM.x+frente.x,centroM.z+frente.z).map((x,j)=>x-[u,v][j])
      const auto=Object.values(C.autosParqueos).flat().find(([a,b2])=>Math.hypot(a-u,b2-v)<.02)
      assert.ok(auto,'instancia fuera de los cajones en '+[u,v].map(x=>x.toFixed(2)))
      assert.ok(fu<-.999,'auto sin el frente hacia -u en '+[u,v].map(x=>x.toFixed(2)))
      assert.ok(Math.abs(pos.y-altura(centroM.x,centroM.z)-C.cotaParqueo)<1e-4,'auto fuera del asfalto en '+[u,v])
      instancias++
     }
    }
   }
   assert.equal(instancias,autos,'autos reales instanciados')
   assert.equal(vidrios,0,'volumen propio dibujado junto a la malla real')
   assert.ok(modelos.size>=4,'poca variedad de modelos '+modelos.size)
   resumen.parqueos.autosReales={instancias,modelos:[...modelos].sort()}
  }
 }

 // ── 2. Alineación ───────────────────────────────────────────────────────
 // OSM way 1151039156 (cubierta de Terpel) en el marco local; la toma
 // satelital a 70 m da u −27,2…−13,8 y v 373,2…407,4.
 const osmTerpel=[[-28,409.1],[-28,404.6],[-28.1,391.7],[-28.2,376.2],[-28.2,373.9],[-14.9,373.8],[-14.9,375.8],[-14.8,392],[-14.8,404.7],[-14.7,408.9]]
 const [u0,u1,v0,v1]=C.marquesinaTerpel,rect=[[u0,v0],[u1,v0],[u1,v1],[u0,v1]]
 const errOSM=osmTerpel.map(p=>aBorde(p,rect)),errSat=[[-27.2,373.2],[-13.8,373.2],[-13.8,407.4],[-27.2,407.4]].map(p=>aBorde(p,rect))
 // OSM y el satélite difieren 1,7 m en el extremo sur; se sigue el satélite.
 assert.ok(Math.max(...errOSM)<1.5,'marquesina lejos de OSM '+Math.max(...errOSM))
 assert.ok(Math.max(...errSat)<.7,'marquesina lejos del satélite '+Math.max(...errSat))
 const datosTerpel=abrir(await abrirCrudo(C.celdaTerpel),C.celdaTerpel)
 const cat=datosTerpel[1].find(([p])=>p===C.terpel.marquesina)[3].map(([x,z])=>local(x,z))
 const desfase=Math.hypot(centro(cat)[0]-(u0+u1)/2,centro(cat)[1]-(v0+v1)/2)
 assert.ok(desfase>7&&desfase<11,'desfase catastral de la marquesina '+desfase)
 resumen.terpel={errorOSM:+Math.max(...errOSM).toFixed(2),errorSatelite:+Math.max(...errSat).toFixed(2),desfaseCatastro:+desfase.toFixed(2)}
 // Ningún volumen de Terpel pisa la vía de servicio del parqueo (vía del juego).
 const viaServicio=[[-15,376],[-3,376],[4,427]]
 const aVia=p=>Math.min(aSegmento(p,viaServicio[0],viaServicio[1]),aSegmento(p,viaServicio[1],viaServicio[2]))
 for(const q of [C.casetaGris,[[C.quiosco[0],C.quiosco[2]],[C.quiosco[1],C.quiosco[2]],[C.quiosco[1],C.quiosco[3]],[C.quiosco[0],C.quiosco[3]]],[[C.garita[0],C.garita[2]],[C.garita[1],C.garita[2]],[C.garita[1],C.garita[3]],[C.garita[0],C.garita[3]]]])
  for(let i=0;i<q.length;i++)for(let t=0;t<=1;t+=.1){const a=q[i],b=q[(i+1)%q.length],p=[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];assert.ok(aVia(p)>2.2+.4,'volumen sobre la vía de servicio '+p)}
 // Pérgola de Jumbo: delante de la torre de los discos (u 22 a 38 trasladada).
 {
  const datos=abrir(await abrirCrudo('-28_22'),'-28_22'),blancas=[]
  const b={face(m,p,c){if(c==='#f4f4f1')blancas.push(...p.map(([x,,z])=>local(x,z)))},box(){},rod(){}}
  for(const _ of dibujarBarrio(b,{id:'-28_22'},2,datos,altura,T,{}));
  assert.ok(blancas.length>=12)
  for(const [u,v] of blancas)assert.ok(u>23&&u<38&&v>394&&v<402,'pérgola fuera de la entrada '+[u,v])
  resumen.pergola={u:[Math.min(...blancas.map(p=>p[0])),Math.max(...blancas.map(p=>p[0]))].map(x=>+x.toFixed(1)),v:[Math.min(...blancas.map(p=>p[1])),Math.max(...blancas.map(p=>p[1]))].map(x=>+x.toFixed(1)),traslado:desplazamientoJumbo}
 }
 // Registro en sedes.js.
 const {prepararSede,conjuntoDe}=await cargar('sedes')
 for(const id of C.celdasConjuntos){
  await prepararSede(id)
  assert.ok(conjuntoDe(id).some(({mod})=>mod.marquesinaTerpel&&mod.linderos?.alcazar),'registro en sedes '+id)
 }
}finally{await limpiar()}

// ── 3. Física del juego ───────────────────────────────────────────────────
const tmp=await mkdtemp(join(tmpdir(),'hayuelos-conjuntos-'))
const cargarTmp=nombre=>import(pathToFileURL(join(tmp,nombre+'.js')))
const gfx=`
import * as T from './three.module.min.js'
export {T}
export const scene=new T.Scene(),mats={urbano:{},env:null},mobile=true
export const renderer={shadowMap:{}},addMat=()=>{}
export class Batch{constructor(g){this.g=g}box(){}rod(){}face(){}finish(){}}
`
const stubs={
 'jardines.js':'export function* jardines(){}',
 'eje93.js':'export function* eje93(){};export function obstaculosEje93(){}',
 'package.json':'{"type":"module"}','render.js':gfx,
 'barrio.js':'export const walls=[],obstacles=[],nearRoad=()=>[100,""]',
 'cars.js':'export const cars=[],traffic=[],ubicarAuto=()=>{}',
 'autosReales.js':'export const autoReal=()=>null,medioAuto=()=>null,autoListo=()=>false,placasReales=()=>null,datosAuto=()=>undefined,prepararModeloAuto=async()=>{},teñir=()=>{},tintaInstancia=()=>0,separarTinta=()=>[]',
 'parque.js':'export const parque=()=>{},ajustarArbolesParque=()=>{},obstaculosParque=()=>{},cristalesParque=()=>{}'
}
for(const nombre of ['locales','arborizacion','separadores'])stubs[nombre+'.js']='export const '+nombre+'=()=>{}'
stubs['arborizacion.js']+=';export const arbustoOnce=()=>{},paraderoSitp=()=>{}'
// Misma lista de módulos reales que prueba_pasoCalle20.mjs.
const fuentePaso=(await readFile(new URL('./prueba_pasoCalle20.mjs',import.meta.url))).toString()
const reales=Function('return '+fuentePaso.match(/const reales=(\[[\s\S]*?\])\n/)[1])()
assert.ok(reales.includes('hayuelosConjuntos')&&reales.includes('espacio'))
try{
 await Promise.all([
  ...reales.map(n=>copyFile(new URL(n+'.js',base),join(tmp,n+'.js'))),
  ...Object.entries(stubs).map(([n,s])=>writeFile(join(tmp,n),s)),
  readFile(new URL('ciudad.js',base)).then(s=>writeFile(join(tmp,'ciudad.js'),s+'\nexport {abrir}'))
 ])
 const ctx=new Proxy({createLinearGradient:()=>({addColorStop(){}}),createRadialGradient:()=>({addColorStop(){}}),measureText:t=>({width:t.length*15})},{get:(o,k)=>o[k]||(()=>{})})
 globalThis.document={createElement:()=>({getContext:()=>ctx})}
 globalThis.fetch=async p=>new Response(await readFile(new URL(p,base)))
 const {bloqueo,registrar,cabeAuto}=await cargarTmp('espacio')
 const {cargarRelieve,cargarPagina}=await cargarTmp('relieve')
 const sedes=await cargarTmp('sedes')
 const {abrir}=await cargarTmp('ciudad')
 await cargarRelieve()
 await Promise.all([cargarPagina(-7000,5250),cargarPagina(-7100,5400),cargarPagina(-6900,5150),cargarPagina(-7100,5650),cargarPagina(-6950,5700),cargarPagina(-6750,5350)])
 // El arbolado se retira para que la prueba mida solo muros, rejas y
 // volúmenes; los árboles tienen su propia regla en arboladoOnce.
 const celdas=['-28_21','-27_21','-28_22','-27_22','-28_23','-27_23','-26_21','-26_22']
 const vias=[]
 for(const id of celdas){
  await sedes.prepararSede(id)
  const crudo=await abrirCrudo(id)
  for(const v of crudo[0])vias.push([v[0]/100,v[2],v[3].map(([x,z])=>local(x/10,z/10))])
  const d=abrir(crudo,id)
  d[3]=[]
  registrar(id,d)
 }
 const W=p=>L(...p),fallos=[]
 const revisar=(ok,msg)=>{if(!ok&&fallos.length<40)fallos.push(msg);if(!ok)resumen.fallos=(resumen.fallos??0)+1}
 function* tramo(a,b,paso=.25){const l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.ceil(l/paso));for(let i=0;i<=n;i++)yield [a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n]}
 const rumbo=(a,b)=>{const [x0,z0]=W(a),[x1,z1]=W(b);return Math.atan2(x1-x0,-(z1-z0))}
 const zona=([u,v])=>u>-70&&u<360&&v>80&&v<570
 // a) Calzadas del entorno libres para un vehículo, sin tocar ninguna vía.
 let ejes=0
 for(const [ancho,nombre,eje] of vias){
  if(!eje.some(zona))continue
  for(let i=1;i<eje.length;i++)for(const p of tramo(eje[i-1],eje[i],1)){
   if(!zona(p))continue
   ejes++
   revisar(cabeAuto(...W(p),rumbo(eje[i-1],eje[i]),{nivel:0},0)===0,'calzada bloqueada: '+nombre+' '+p.map(a=>a.toFixed(1)))
  }
 }
 resumen.ejesLibres=ejes
 // b) Peatón bajo la marquesina de Terpel por los tres carriles de OSM y
 //    por la vía de servicio hasta la entrada al parqueo.
 for(const v of [376.2,391.7,404.6])for(const p of tramo([-40,v],[-13,v]))revisar(bloqueo(...W(p),.29,null,false)===0,'carril de Terpel cerrado '+p.map(a=>a.toFixed(1)))
 for(const p of tramo([-3,380],[3.5,425]))revisar(bloqueo(...W(p),.29,null,false)===0,'entrada al parqueo cerrada '+p.map(a=>a.toFixed(1)))
 // c) Sólidos de la estación.
 for(const vi of C.islasTerpel)for(const u of C.columnasIsla)revisar(bloqueo(...W([u,vi]),.1,null,false)===1,'columna sin colisión '+[u,vi])
 const [ta,tb,tc,td]=C.totemTerpel
 for(const p of [[(ta+tb)/2,(tc+td)/2],centro(C.casetaGris),[(C.quiosco[0]+C.quiosco[1])/2,(C.quiosco[2]+C.quiosco[3])/2],[(C.garita[0]+C.garita[1])/2,(C.garita[2]+C.garita[3])/2]])
  revisar(bloqueo(...W(p),.1,null,false)===1,'volumen de Terpel sin colisión '+p)
 // Donde estaba la marquesina del catastro (al norte de la real) ya no hay muro.
 for(const p of tramo([-34,369],[-24,369]))revisar(bloqueo(...W(p),.29,null,false)===0,'resto de la huella catastral '+p.map(a=>a.toFixed(1)))
 // d) Rejas sólidas y andén libre a 1 m por fuera, en cada tramo.
 let reja=0,anden=0
 for(const [nombre,tramos] of Object.entries(C.rejas))for(const t of tramos)for(let i=1;i<t.length;i++){
  const a=t[i-1],b=t[i],l=Math.hypot(b[0]-a[0],b[1]-a[1])
  // Normal hacia fuera del lindero del conjunto (la Terpel no está en rejas).
  let n=[-(b[1]-a[1])/l,(b[0]-a[0])/l]
  const m=[(a[0]+b[0])/2+n[0],(a[1]+b[1])/2+n[1]]
  if(dentro(m,C.linderos[nombre]))n=[-n[0],-n[1]]
  for(const p of tramo(a,b,1)){
   if(Math.hypot(p[0]-a[0],p[1]-a[1])<.6||Math.hypot(p[0]-b[0],p[1]-b[1])<.6)continue
   reja++
   revisar(bloqueo(...W(p),.1,null,false)===1,'reja de '+nombre+' abierta en '+p.map(x=>x.toFixed(1)))
  }
  // El andén solo se exige donde la reja da a una calle del juego.
  for(const p of tramo(a,b,.5)){
   const fuera=[p[0]+n[0]*1.1,p[1]+n[1]*1.1]
   const calle=vias.some(([w,,eje])=>eje.some((q,j)=>j&&aSegmento(fuera,eje[j-1],q)<w+5))
   if(!calle||Math.hypot(p[0]-a[0],p[1]-a[1])<1||Math.hypot(p[0]-b[0],p[1]-b[1])<1)continue
   anden++
   revisar(bloqueo(...W(fuera),.29,null,false)===0,'andén cerrado junto a la reja de '+nombre+' en '+fuera.map(x=>x.toFixed(1)))
  }
 }
 resumen.rejaSolida_m=reja;resumen.andenJuntoReja=anden
 // e) Porterías: acceso libre desde la calle hasta la puerta y puerta sólida.
 const [ua,pa,pb]=C.porteriaAlcazar,pm=C.porteriaModelia.porton,pl=C.porteriaLantana.porton[0]
 for(const [nombre,calle,puerta] of [['alcazar',[343,(pa+pb)/2],[ua+.5,(pa+pb)/2]],['modelia',[(pm[0]+pm[1])/2,444.5],[(pm[0]+pm[1])/2,pm[2]-.5]],['lantana',[183,(pl[1]+pl[2])/2],[pl[0]+.5,(pl[1]+pl[2])/2]]]){
  for(const p of tramo(calle,puerta))revisar(bloqueo(...W(p),.29,null,false)===0,'acceso a la portería de '+nombre+' cerrado en '+p.map(x=>x.toFixed(1)))
  const [x,z]=W(puerta),dentroP=[puerta[0]+(puerta[0]-calle[0])/Math.hypot(puerta[0]-calle[0],puerta[1]-calle[1])*.6,puerta[1]+(puerta[1]-calle[1])/Math.hypot(puerta[0]-calle[0],puerta[1]-calle[1])*.6]
  revisar(bloqueo(...W(dentroP),.29,null,false)===1,'portería de '+nombre+' sin cierre')
 }
 // f) Edificios de los conjuntos sólidos en su huella catastral.
 let edificios=0
 for(const lista of [C.prediosAlcazar,C.prediosModelia,C.prediosLantana])for(const [id,ids] of Object.entries(lista)){
  const d=abrir(await abrirCrudo(id),id)
  for(const p of d[1])if(ids.includes(p[0])){
   const q=p[3].map(([x,z])=>local(x,z))
   // Punto interior a más de 1 m del borde: los predios dentados de Modelia
   // tienen el centroide fuera o pegado a una muesca.
   const us=q.map(a=>a[0]),vs=q.map(a=>a[1])
   let c=null
   for(let u=Math.min(...us);u<Math.max(...us)&&!c;u+=.5)for(let v=Math.min(...vs);v<Math.max(...vs);v+=.5)if(dentro([u,v],q)&&aBorde([u,v],q)>1){c=[u,v];break}
   assert.ok(c,'sin punto interior en '+p[0])
   edificios++
   revisar(bloqueo(...W(c),.1,null,false)===1,'edificio sin colisión '+p[0])
  }
 }
 resumen.edificiosSolidos=edificios
 // g) Parqueos: autos sólidos, cajones vacíos libres y pasillos transitables
 //    a pie y en carro, desde la entrada detrás de la portería de Modelia
 //    hasta el fondo, y a lo largo de la bahía de Lantana.
 let solidos=0,vacios=0,pasillo=0
 for(const [nombre,lista] of Object.entries(C.autosParqueos))for(const [u,v] of lista){
  solidos++
  for(const [du,dv] of [[0,0],[-1.6,0],[1.6,0],[0,-.6],[0,.6]])revisar(bloqueo(...W([u+du,v+dv]),.1,null,false)===1,'auto estacionado sin colisión en '+nombre+' '+[u+du,v+dv])
 }
 for(const [nombre,p] of Object.entries(C.parqueos))for(const [i,[a,b,c,d]] of p.cajones.entries()){
  if(p.autos[i])continue
  vacios++
  revisar(bloqueo(...W([(a+b)/2,(c+d)/2]),.29,null,false)===0,'cajón vacío cerrado en '+nombre+' '+i)
 }
 // Para el carro se usa la holgura de cabeAuto frente a obstáculos fijos
 // (radio 0,91 m en los ejes delantero, central y trasero). cabeAuto entero
 // además exige una calle del juego (buscarCalle) y el interior no lo es.
 const pasillos=[[[85.85,458],[85.85,474],[89.1,478.5],[89.1,552]],[[120.5,504.3],[146,504.3]]]
 for(const ruta of pasillos)for(let i=1;i<ruta.length;i++){
  const [x0,z0]=W(ruta[i-1]),[x1,z1]=W(ruta[i]),l=Math.hypot(x1-x0,z1-z0),dx=(x1-x0)/l,dz=(z1-z0)/l
  for(const p of tramo(ruta[i-1],ruta[i],.5)){
   pasillo++
   const [x,z]=W(p)
   revisar(bloqueo(x,z,.29,null,false)===0,'pasillo del parqueo cerrado a pie en '+p.map(x=>x.toFixed(1)))
   for(const t of [-1.37,0,1.37])revisar(bloqueo(x+t*dx,z+t*dz,.91,null,false)===0,'pasillo del parqueo estrecho para un carro en '+p.map(x=>x.toFixed(1)))
  }
 }
 resumen.parqueosFisica={autosSolidos:solidos,cajonesVaciosLibres:vacios,puntosPasillo:pasillo}
 assert.deepEqual(fallos,[],fallos.join('\n'))
}finally{await rm(tmp,{recursive:true,force:true})}
console.log(JSON.stringify(resumen))
