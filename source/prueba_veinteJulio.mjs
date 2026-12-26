// node source/prueba_veinteJulio.mjs
// Barrio 20 de Julio: sustituciones por celda, niveles de detalle, carga,
// ubicación del mobiliario y recorridos a pie con la colisión del juego.
import assert from 'node:assert/strict'
import {estacionesTM} from '../dist/pisoTM.js'
import {readFile} from 'node:fs/promises'
import {registerHooks} from 'node:module'
import {gunzipSync} from 'node:zlib'
import * as T from '../dist/three.module.min.js'
import {preparar} from './prueba_carga.mjs'
import {celdasVeinteJulio,dibujar,sustituye,mobiliarioVeinteJulio,huellasVeinteJulio,arboladoOnce,arbolBici,cotaExplanada,puntoExplanada,prepararSolidosVeinteJulio,
 obstaculosTerrazas,predioSantuario,predioMercado,predioFerial,predioConvento,predioSupercade,lotePortal,
 lotePortalSinSupercade,cercasVeinteJulio,pasaje,cotaVeinteJulio,plazaVeinteJulio,arcadaCasa,
 gradasLargas,superficieGradas,bordeAnden,pieGradas,solidosVeinteJulio,explanada,enExplanada,contornoExplanada,tvExplanada,desvioEje,
 muroNoroeste,apoyoMueble,frentesPortal,contornoLote} from '../dist/veinteJulio.js'
import {serviciosDistritales} from '../dist/operacionTM.js'

const dist=new URL('../dist/',import.meta.url)
const leer=p=>readFile(new URL(p,dist))
// Cierre: 5_51 suma la bodega 2220205570 y 5_52 los 17 frentes del costado
// noroeste de la Carrera 5A hacia el Portal.
const inventario={'5_50':6,'5_51':22,'5_52':19,'6_50':1}
// Rasgos que deben aparecer en el detalle medio y máximo de su celda: aguja,
// patio, teja, pórtico, convento, terraza, casa parroquial, franjas de la
// plazoleta, marquesina, cubierta del mercado, bóveda ferial y paneles del SuperCADE.
// Cierre: andén alto y pasamanos de las gradas largas ('#c9d4e2', '#2a2c2e'),
// losa gris de la explanada ('#b9b6ae'), grafiti del muro ('#6d5a7a', paleta apagada de foto), malla
// ('#6d7175', tensores), edificio azul ('#5a95dd'), friso de rombos ('#2f5f48'),
// edificio rojo ('#b4443a') y tierra del lote ('#a8916f').
const rasgos={'5_51':['#8a3b2c','#8d90ab','#a9543a','#e0c27a','#dba48e','#f2d2c4','#d6a08c','#e3b9a8','#c9d4e2','#2a2c2e','#b9b6ae','#b8b2a6'],
 '5_50':['#e3b9a8','#c9d4e2','#2a2c2e','#c98f78'],'6_50':['#e2b53b','#5f6567'],
 '5_52':['#ecebe6','#2d4f93','#b9b6ae','#6d5a7a','#6d7175','#5a95dd','#2f5f48','#b4443a','#a8916f']}
const E=[1317.9,12862.3],AX=[-.291674,.956518],UX=[-.956518,-.291674]
const P=(u,v)=>[E[0]+u*UX[0]+v*AX[0],E[1]+u*UX[1]+v*AX[1]]
const Uv=([x,z])=>[(x-E[0])*UX[0]+(z-E[1])*UX[1],(x-E[0])*AX[0]+(z-E[1])*AX[1]]
const dentro=([x,z],q)=>{
 let c=false
 for(let i=0,j=q.length-1;i<q.length;j=i++){
  const [xi,zi]=q[i],[xj,zj]=q[j]
  if((zi>z)!==(zj>z)&&x<(xj-xi)*(z-zi)/(zj-zi)+xi)c=!c
 }
 return c
}
// Eje de la Carrera 5A del módulo: s a lo largo y o lateral, positivo al sureste.
const eje=[[1354.6,12754.3],[1337,12813],[1308.7,12907.7],[1284.9,12987.5],[1282.5,12998.3],[1257.5,13069],[1195,13225.9],[1172.2,13284.7]]
function sobreEje(s,o){
 for(let k=0;k<eje.length-1;k++){
  const [a,b]=[eje[k],eje[k+1]],l=Math.hypot(b[0]-a[0],b[1]-a[1])
  if(s<=l||k===eje.length-2){const dx=(b[0]-a[0])/l,dz=(b[1]-a[1])/l;return [a[0]+dx*s+dz*o,a[1]+dz*s-dx*o]}
  s-=l
 }
}
const distSeg=([x,z],[a,b],[c,d])=>{
 const dx=c-a,dz=d-b,l2=dx*dx+dz*dz||1,t=Math.max(0,Math.min(1,((x-a)*dx+(z-b)*dz)/l2))
 return Math.hypot(x-a-dx*t,z-b-dz*t)
}

const {cargar,construirSector,limpiar}=await preparar()
const resumen={}
try{
 const [{abrir},{altura,cargarPagina},{prepararSede,conjuntoDe,murosSector}]=await Promise.all([
  cargar('ciudad'),cargar('relieve'),cargar('sedes')])
 assert.deepEqual(celdasVeinteJulio,Object.keys(inventario).sort())
 const datos={},ids=new Set(),etapas=[]
 // Vecinas para medir calzadas, predios y árboles alrededor del mobiliario.
 for(const id of ['4_50','4_51','4_52','5_49','5_50','5_51','5_52','5_53','6_49','6_50','6_51','6_52']){
  const [i,j]=id.split('_').map(Number)
  await cargarPagina(i*256,j*256-115)
  datos[id]=abrir(JSON.parse(gunzipSync(await leer('ciudad/urbana/'+id+'.bin'))),id)
 }
 let caras=0
 const trabajoPaso={}
 for(const id of celdasVeinteJulio){
  const [i,j]=id.split('_').map(Number)
  await prepararSede(id)
  assert.ok(conjuntoDe(id).some(g=>g.mod.celdasVeinteJulio?.includes(id)),id+' carga de sede')
  const d=datos[id],originales=structuredClone(d[1])
  const predios=d[1].filter(([pid])=>sustituye(pid,id))
  assert.equal(predios.length,inventario[id],id+' predios sustituidos')
  for(const [pid] of predios){
   assert.ok(!ids.has(pid),pid+' predio dibujado dos veces')
   ids.add(pid)
  }
  const totales=[]
  for(const n of [0,1,2]){
   const colores=new Set()
   let cuenta=0,pasos=0
   const b={
    face(m,q,c,uv){
     assert.ok((q.length===3||q.length===4)&&q.flat().every(Number.isFinite),id+' cara finita')
     assert.ok(!uv||uv.length===q.length*2&&uv.every(Number.isFinite),id+' UV')
     colores.add(c);cuenta++
    },
    box(m,c,x,y,z,w,h,dd,a){
     assert.ok([x,y,z,w,h,dd,a].every(Number.isFinite)&&w>0&&h>0&&dd>0,id+' caja finita')
     colores.add(c);cuenta++
    },
    rod(m,c,a,p,r,s){
     assert.ok([...a,...p,r,s].every(Number.isFinite)&&r>0,id+' vara finita')
     colores.add(c);cuenta++
    }
   }
   // Trabajo por paso: primitivas entre dos yield, independiente de la carga.
   let previo=0
   for(const _ of dibujar(b,{id,i,j},n,d,altura,T,null)){
    pasos++
    if(n===2)trabajoPaso[id]=Math.max(trabajoPaso[id]??0,cuenta-previo)
    previo=cuenta
   }
   for(const c of n?rasgos[id]??[]:[])assert.ok(colores.has(c),id+' rasgo '+c+' nivel '+n)
   assert.ok(pasos>=predios.length,id+' construcción incremental')
   totales.push(cuenta)
  }
  assert.ok(totales[0]<totales[1]&&totales[1]<totales[2],id+' LOD '+totales.join('/'))
  assert.deepEqual(d[1],originales,id+' mantiene las huellas que registra espacio')
  caras+=totales[2]
  const g=await construirSector(id,2,ms=>etapas.push(ms))
  for(const {geometry,material} of g.children){
   assert.ok(material.isMaterial&&geometry.index.count%3===0,id+' material y tríadas')
   for(const a of Object.values(geometry.attributes))assert.ok(a.array.every(Number.isFinite),id+' malla finita')
   geometry.dispose()
  }
 }
 for(const p of [predioSantuario,predioMercado,predioFerial,predioConvento,predioSupercade])assert.ok(ids.has(p),p+' sustituido')
 // El lote catastral del Portal ya no se dibuja como edificio: lo reemplaza la
 // planta real de la estación (plantaTM.js). El SuperCADE sigue en su predio.
 {
  const d=datos['5_52'],sc=d[1].find(p=>p[0]===predioSupercade)
  assert.ok(!d[1].some(p=>p[0]===lotePortal),'lote del Portal retirado')
  const portal=estacionesTM.find(e=>e.id===10000)
  assert.ok(portal.piezas.filter(p=>p.tipo===5).length>=2,'andenes del Portal')
  const modulo=conjuntoDe('5_52').find(g=>g.mod.lotePortalSinSupercade).mod
  for(const n of [0,1,2]){
   let enSupercade=0
   const contar=q=>{if(dentro([q.reduce((s,p)=>s+p[0],0)/q.length,q.reduce((s,p)=>s+p[2],0)/q.length],sc[3]))enSupercade++}
   const b={face(m,q){contar(q)},box(m,c,x,y,z,w,h){contar([[x,y+h/2,z]])},rod(){}}
   for(const _ of modulo.dibujar(b,{id:'5_52',i:5,j:52},n,d,altura,T,null));
   assert.ok(enSupercade>=(n?6:3),'SuperCADE en nivel '+n+': '+enSupercade+' caras')
   resumen['supercade'+n]=enSupercade
  }
 }
 // Arcada de la casa parroquial: 3 m de luz sobre la terraza y al menos 2,4 m
 // libres sobre el piso del pasaje en toda su longitud, hasta el patio.
 {
  const Fo=altura(...P(...arcadaCasa.origen))+arcadaCasa.terraza,arco=Fo+arcadaCasa.luz
  let libre=Infinity
  for(let v=-4;v<=9.5;v+=.25){
   const [x,z]=P((pasaje[0]+pasaje[1])/2,v)
   libre=Math.min(libre,arco-(altura(x,z)+cotaVeinteJulio((pasaje[0]+pasaje[1])/2,v)))
  }
  assert.ok(libre>=2.4,'luz libre del pasaje '+libre.toFixed(2))
  resumen.luzPasaje=+libre.toFixed(2)
 }
 // Gradas, terrazas y pasaje: cotas de 15 en 15 cm y nunca a menos de 27 cm de un muro.
 assert.equal(cotaVeinteJulio(44,-50),.3)
 assert.equal(cotaVeinteJulio(42.8,-50),.15)
 assert.equal(cotaVeinteJulio(8,-3),.45)
 assert.equal(cotaVeinteJulio(20,-30),0)
 assert.equal(cotaVeinteJulio(45.9,-50),0,'holgura junto al colegio')
 assert.equal(cotaVeinteJulio(38,-4.1),0,'holgura junto a la casa parroquial')
 assert.equal(cotaVeinteJulio(pasaje[0]+.1,0),0,'holgura en el pasaje')
 assert.ok(cotaVeinteJulio(40.6,9.4)<.01,'el pasaje baja al nivel del patio')
 // Las franjas de la plazoleta quedan fuera de la banda peatonal de 2,45 m de
 // la zona 8 y de cualquier predio.
 {
  const {u0,u1,v0,v1,franja}=plazaVeinteJulio,m=franja/2
  const esquinas=[[u0-m,v0-m],[u1+m,v0-m],[u1+m,v1+m],[u0-m,v1+m]].map(([u,v])=>P(u,v))
  for(const id of ['5_50','5_51'])for(const [t,ring] of datos[id][2]){
   if(t!==8||!ring.some(p=>dentro(p,esquinas)))continue
   for(const p of esquinas)for(let k=0;k<ring.length-1;k++)assert.ok(distSeg(p,ring[k],ring[k+1])>2.45,'franja sobre la banda peatonal')
  }
  for(const p of esquinas)for(const id of ['5_50','5_51'])for(const [pid,,,ring] of datos[id][1])assert.ok(!dentro(p,ring),'franja dentro del predio '+pid)
 }
 etapas.sort((a,b)=>a-b)
 Object.assign(resumen,{predios:ids.size,carasYCajas:caras,pasos:etapas.length,
  p99Ms:+etapas[Math.floor(etapas.length*.99)].toFixed(2),maxMs:+etapas.at(-1).toFixed(2)})

 // Mobiliario fuera de calzadas, predios y troncos. Las carpas y bancas
 // se registran como sólidos en la celda donde se dibujan.
 const vias=[],predios=[],arboles=[]
 for(const d of Object.values(datos)){
  for(const [w,,,r] of d[0])for(let k=0;k<r.length-1;k++)vias.push([w/100,r[k],r[k+1]])
  for(const p of d[1])predios.push(p)
  for(const a of d[3])arboles.push(a)
 }
 const radio={carpa:1.7,sombrilla:.6,farol:.4,carreta:1.1,banca:1}
 const fallos=[]
 for(const m of mobiliarioVeinteJulio){
  const p=[m.x,m.z],r=radio[m.tipo],donde=m.tipo+' '+p.map(v=>v.toFixed(1))
  for(const [media,a,b] of vias){
   const h=distSeg(p,a,b)-media-r
   if(h<.3)fallos.push(donde+' sobre calzada '+h.toFixed(2))
  }
  for(const [pid,,,ring] of predios)if(dentro(p,ring))fallos.push(donde+' dentro del predio '+pid)
  for(const [x,z] of arboles)if(Math.hypot(x-m.x,z-m.z)<=r+.4)fallos.push(donde+' contra un árbol')
 }
 // La cerca sur queda fuera de la calzada y fuera de los predios.
 for(const c of cercasVeinteJulio)for(let v=c.v0;v<=c.v1;v+=1){
  const p=P(c.u,v)
  for(const [media,a,b] of vias)if(distSeg(p,a,b)-media-.25<.3)fallos.push('cerca '+v+' sobre calzada')
  if(v>70.5)for(const [pid,,,ring] of predios)if(dentro(p,ring))fallos.push('cerca '+v+' dentro del predio '+pid)
 }
 // Cierre: pasamanos, pretiles y muro, muestreados cada 25 cm, fuera de
 // calzadas con el mismo margen que el mobiliario y fuera de predios.
 for(const s of solidosVeinteJulio){
  const N=Math.ceil(s.largo/.25)
  for(let k=0;k<=N;k++){
   const p=[s.a[0]+(s.b[0]-s.a[0])*k/N,s.a[1]+(s.b[1]-s.a[1])*k/N],donde=s.tipo+' '+p.map(v=>v.toFixed(1))
   for(const [media,a,b] of vias)if(distSeg(p,a,b)-media-s.grueso/2<.3)fallos.push(donde+' sobre calzada')
   for(const [pid,,,ring] of predios)if(dentro(p,ring))fallos.push(donde+' dentro del predio '+pid)
  }
 }
 // Puestos y sólidos lejos de los recorridos de TransMilenio: ningún servicio
 // pasa a menos de 15 m (los buses del Portal no circulan por la Carrera 5A).
 let cercaTM=Infinity
 for(const {puntos} of serviciosDistritales)for(let k=1;k<puntos.length;k++)
  for(const p of [...mobiliarioVeinteJulio.map(m=>[m.x,m.z]),...solidosVeinteJulio.map(s=>[s.x,s.z])])
   cercaTM=Math.min(cercaTM,distSeg(p,puntos[k-1],puntos[k]))
 assert.ok(cercaTM>15,'puesto junto a un recorrido de TransMilenio '+cercaTM)
 assert.deepEqual(fallos,[],'mobiliario mal ubicado')
 const rects={}
 for(const id of celdasVeinteJulio){
  rects[id]=0
  obstaculosTerrazas(id,(x,z,w,l)=>{assert.ok([x,z,w,l].every(Number.isFinite));rects[id]++})
  assert.equal(rects[id],mobiliarioVeinteJulio.filter(m=>m.celda===id).length+cercasVeinteJulio.filter(c=>c.celda===id).length
   +solidosVeinteJulio.filter(s=>s.celda===id).length,id+' sólidos del mobiliario')
 }
 for(const s of solidosVeinteJulio)assert.ok(s.largo<=4.001&&celdasVeinteJulio.includes(s.celda),'pieza de sólido '+s.tipo)

 // Gradas largas: perfil a lo ancho cada metro a lo largo. El andén alto es
 // horizontal, con bordillo de 22 cm; hay cinco contrahuellas de 12 a 16 cm,
 // la última hasta la rasante de la plaza, y la cota nunca llega a 0,58 m,
 // donde espacio.js dejaría de aplicar los sólidos a ras de suelo.
 {
  const {u0,huella,N,v0,v1,bordillo}=gradasLargas
  let pasoMin=Infinity,pasoMax=0,maxCota=0,secciones=0
  for(let v=v0;v<=v1+1e-9;v+=1){
   const a=bordeAnden(v),fin=pieGradas(v),sup=u=>superficieGradas(u,v,altura),cota=u=>sup(u)-altura(...P(u,v))
   assert.ok(Math.abs(cota(u0)-bordillo)<1e-6,'bordillo en v '+v)
   assert.ok(Math.abs(sup(u0)-sup(a-.01))<1e-9,'andén alto horizontal en v '+v)
   let saltos=0,previa=sup(u0)
   for(let u=u0;u<fin+.6;u+=.025){
    const s=sup(u),h=s===null?0:cota(u),abs=s??altura(...P(u,v))
    assert.ok(h>=0&&h<.56,`cota ${h.toFixed(3)} en ${u.toFixed(2)},${v}`)
    maxCota=Math.max(maxCota,h)
    const caida=previa-abs
    if(caida>.05){saltos++;pasoMin=Math.min(pasoMin,caida);pasoMax=Math.max(pasoMax,caida)}
    else assert.ok(caida>-.01,`subida dentro de las gradas en ${u.toFixed(2)},${v}`)
    previa=abs
   }
   assert.equal(saltos,N,'contrahuellas en v '+v)
   for(let i=1;i<N;i++){
    const ua=a+(i-1)*huella+.01,ub=a+i*huella-.01
    assert.ok(Math.abs(sup(ua)-sup(ub))<1e-9,`huella ${i} horizontal en v ${v}`)
   }
   assert.equal(superficieGradas(fin+.01,v,altura),null)
   secciones++
  }
  assert.ok(pasoMin>=.12&&pasoMax<=.16,'contrahuellas de '+pasoMin.toFixed(3)+' a '+pasoMax.toFixed(3))
  assert.equal(superficieGradas(2,v0-.1,altura),null)
  assert.equal(superficieGradas(2,v1+.1,altura),null)
  Object.assign(resumen,{gradas:{secciones,contrahuella:[+pasoMin.toFixed(3),+pasoMax.toFixed(3)],cotaMax:+maxCota.toFixed(3),
   andenAlto:[+bordeAnden(-20).toFixed(2),+bordeAnden(-100).toFixed(2)],huella,peldanos:N}})
  // Los puestos del andén alto apoyan por entero en una misma superficie:
  // ninguna huella de carpa, carreta o sombrilla cruza un peldaño.
  // Escalón: 0 en el andén alto, i en la huella i, null fuera de las gradas.
  const escalon=(u,v)=>superficieGradas(u,v,altura)===null?null:u<bordeAnden(v)?0:Math.floor((u-bordeAnden(v))/huella)+1
  for(const m of mobiliarioVeinteJulio){
   const [u,v]=Uv([m.x,m.z]),s=superficieGradas(u,v,altura)
   if(s===null)continue
   assert.ok(Math.abs(apoyoMueble(m.x,m.z,altura)-(s-altura(m.x,m.z)))<1e-9,'apoyo de '+m.tipo)
   const [w,d]={carpa:[2.7,1.9],sombrilla:[.9,.9],carreta:[1.9,1.1],farol:[.5,.5],banca:[1.9,.5]}[m.tipo]
   for(const [ds,dd] of [[-w/2,-d/2],[w/2,-d/2],[w/2,d/2],[-w/2,d/2]]){
    const x=m.x+Math.cos(m.a)*ds-Math.sin(m.a)*dd,z=m.z+Math.sin(m.a)*ds+Math.cos(m.a)*dd
    const [cu,cv]=Uv([x,z])
    assert.equal(escalon(cu,cv),escalon(u,v),m.tipo+' sobre un peldaño '+u.toFixed(1)+','+v.toFixed(1))
   }
  }
 }
 // Explanada: entre la fachada común de la Plaza Ferial, el SuperCADE y el
 // lote del Portal, y el borde del andén del juego, sin invadirlo.
 {
  let muestras=0,holgura=Infinity
  // Mismo marco que el módulo: origen en la esquina norte de la Plaza Ferial.
  const O=[1291.7,13037.2],S=[-.3665,.9304],Nn=[-.9304,-.3665]
  const Ex=(t,w)=>[O[0]+S[0]*t+Nn[0]*w,O[1]+S[1]*t+Nn[1]*w]
  for(const [x,z] of [Ex(10,3),Ex(150,-2)])assert.ok(Math.abs(tvExplanada(x,z)[0]-(x===Ex(10,3)[0]?10:150))<1e-2,'marco de la explanada')
  assert.ok(contornoExplanada.length===4)
  for(let t=0;t<=explanada.t1;t+=1)for(const f of [0,.25,.5,.75,1]){
   const ancho=explanada.borde[0]+explanada.borde[1]*t
   const w=explanada.w0+(ancho-explanada.w0)*f,p=Ex(t,w)
   // El andén del juego llega a 2,57 m de la calzada; la explanada empieza detrás.
   for(const [media,a,b] of vias){const h=distSeg(p,a,b)-media;holgura=Math.min(holgura,h);assert.ok(h>2.57,'explanada sobre el andén '+p+' '+h.toFixed(2))}
   if(f>0)for(const [pid,,,ring] of predios)assert.ok(!dentro(p,ring),'explanada dentro del predio '+pid)
   assert.ok(f===0||f===1||enExplanada(...p),'enExplanada '+p)
   muestras++
  }
  for(const m of mobiliarioVeinteJulio)if(enExplanada(m.x,m.z))assert.equal(apoyoMueble(m.x,m.z,altura),explanada.alto+.03)
  resumen.explanada={muestras,holguraCalzada:+holgura.toFixed(2),puestos:mobiliarioVeinteJulio.filter(m=>enExplanada(m.x,m.z)).length}
 }
 // Muro del lote: al noroeste del eje, detrás del andén, y doblando la esquina.
 {
  const [A,B,esquina,fin]=muroNoroeste
  for(const p of [A,B,esquina])assert.ok(Math.abs(desvioEje(...p)+6.35)<.05,'muro a 6,35 m del eje')
  assert.ok(Math.abs(Math.hypot(fin[0]-esquina[0],fin[1]-esquina[1])-27)<1e-6)
  for(const p of contornoLote)for(const [pid,,,ring] of predios)if(dentro(p,ring))fallos.push('lote dentro del predio '+pid)
 }
 // Frentes intermedios: cada predio queda en su celda, se sustituye y su eje
 // de referencia está frente al predio, a menos de 10 m.
 for(const [c,l] of Object.entries(frentesPortal))for(const [pid,{s}] of Object.entries(l)){
  const p=datos[c][1].find(q=>q[0]===+pid)
  assert.ok(p&&sustituye(+pid,c),pid+' frente sustituido')
  assert.ok(Math.min(...p[3].map(q=>Math.abs(desvioEje(...q))))<10,pid+' frente sobre la Carrera 5A')
 }
 // Trabajo por paso en detalle máximo. El peor paso de la segunda pasada era
 // de 313 primitivas; el cierre no puede pasar de 400.
 for(const [id,w] of Object.entries(trabajoPaso))assert.ok(w<=400,id+' paso con '+w+' primitivas')
 resumen.trabajoPaso=trabajoPaso
 // Huellas del santuario: muros sólidos, patio cubierto y pasaje transitables.
 const partes=huellasVeinteJulio(predioSantuario)
 assert.equal(huellasVeinteJulio(predioMercado),undefined)
 assert.equal(huellasVeinteJulio(predioConvento),undefined)
 const solido=p=>partes.some(q=>dentro(p,q))
 for(const [u,v] of [[15,20],[15,-3.3],[15,64],[13,74],[35,0],[45,0],[2,52]])assert.ok(solido(P(u,v)),`sólido ${u},${v}`)
 for(const [u,v] of [[38,20],[48,35],[40,50],[56,20],[25,-10],[35,-50],[40.6,0],[40.6,8]])assert.ok(!solido(P(u,v)),`libre ${u},${v}`)
 const huellas=murosSector('5_51',()=>{})
 assert.deepEqual(huellas(predioSantuario,[]),partes,'sedes enlaza las huellas del santuario')
 Object.assign(resumen,{mobiliario:mobiliarioVeinteJulio.length,solidos:rects,huellas:partes.length})
}finally{await limpiar()}

// Recorridos con el movimiento, el suelo y la colisión servidos por el juego.
const stubs={
 'render.js':`import * as T from '${new URL('three.module.min.js',dist)}'
  export {T};export const scene=new T.Scene(),mats={},renderer={},mobile=true,addMat=()=>{};export class Batch{}`,
 'barrio.js':'export const walls=[],obstacles=[],nearRoad=()=>[100,""]',
 'cars.js':'export const cars=[],traffic=[],ubicarAuto=()=>{},enlazarNivel=()=>{}',
 'autosReales.js':'export const autoReal=()=>null,medioAuto=()=>null,autoListo=()=>false,placasReales=()=>null,datosAuto=()=>undefined,prepararModeloAuto=async()=>{},teñir=()=>{},tintaInstancia=()=>0,separarTinta=()=>[]',
}
const hooks=registerHooks({load(url,context,siguiente){
 const stub=stubs[url.split('/').at(-1)]
 return stub?{shortCircuit:true,format:'module',source:stub}:siguiente(url,context)
}})
const documento=globalThis.document,fetchReal=globalThis.fetch
globalThis.fetch=async p=>new Response(await leer(p))
const ctx=new Proxy({createRadialGradient:()=>({addColorStop(){}}),createLinearGradient:()=>({addColorStop(){}}),measureText:t=>({width:t.length*15})},{get:(o,k)=>o[k]||(()=>{})})
globalThis.document={createElement:()=>({getContext:()=>ctx})}
try{
 const cargarJuego=nombre=>import(new URL(nombre+'.js',dist))
 const [{prepararSede},{actor,step},{bloqueo,registrar},{infraestructura},{altura,cargarPagina}]=await Promise.all(
  ['sedes','control','espacio','pisos','relieve'].map(cargarJuego))
 for(const id of ['5_49','5_50','5_51','5_52','6_49','6_50','6_51','4_51','4_52']){
  await prepararSede(id)
  const [x,z]=id.split('_').map(Number)
  await cargarPagina(x*256,z*256-115)
  const d=JSON.parse(gunzipSync(await leer('ciudad/urbana/'+id+'.bin')))
  for(const r of [...d[0],...d[1]])r[3]=r[3].map(([x,z])=>[x/10,z/10])
  for(const r of d[2])r[1]=r[1].map(([x,z])=>[x/10,z/10])
  for(const a of d[3]){a[0]/=10;a[1]/=10}
  // Como ciudad.js: el módulo ajusta el arbolado de su celda antes de registrar.
  arboladoOnce(id,d)
  if(id==='5_51')assert.ok(d[3].some(([x,z])=>Math.hypot(x-arbolBici.a[0],z-arbolBici.a[1])<.01)&&
   !d[3].some(([x,z])=>Math.hypot(x-arbolBici.de[0],z-arbolBici.de[1])<.3),'árbol del aparcabicicletas junto al bordillo')
  registrar(id,d)
 }
 // Como en el juego tras el primer cuadro: los sólidos de espacio.js ya cuentan sobre los pisos.
 await prepararSolidosVeinteJulio()
 const sobre=([u,v])=>P(u,v)
 const rutas={
  // Plazoleta de norte a sur, frente a la fachada y de vuelta por el costado del colegio.
  plazoleta:[[25,-100],[25,-60],[22,-12],[8,-8],[30,-9],[40,-40],[40,-95]].map(sobre),
  // Patio cubierto desde el parqueadero occidental y entre columnas.
  patio:[[66,30],[50,30],[38,30],[38,15],[47,15],[47,50],[38,50],[38,30],[66,30]].map(sobre),
  // Andén sureste hacia el Portal, entre el bordillo y los puestos.
  portal:[[1278.7,13004.5],[1262.4,13049.7],[1231.6,13127.1],[1201.4,13203.4],[1192.1,13226.8]],
  // Frente de la plaza de mercado, entre la marquesina y los puestos.
  mercado:[[1380.2,12578.5],[1379.6,12592],[1381.8,12606],[1381,12617]],
  // De la plazoleta a la terraza, por el pasaje de la casa parroquial al patio cubierto.
  acceso:[[40.6,-20],[40.6,-9],[40.6,-5],[40.6,0],[40.6,9],[40.6,12],[38,20]].map(sobre),
  // Gradas del santuario al lado del pórtico.
  gradas:[[8,-8],[8,-3.2],[3,-3.2],[3,-8]].map(sobre),
  // Terraza del colegio a lo largo de su frente.
  terraza:[[35,-40],[44.5,-40],[44.5,-80],[38,-80]].map(sobre),
  // Calle 27A Sur hasta la Carrera 7, junto a Escala y el colegio (eje de la vía del juego).
  calle27A:[[1153,12770.3],[1180,12781.4],[1209.5,12793.4]],
  // Cierre. Subida por las gradas largas al andén alto, a lo largo del andén
  // entre el bordillo y los puestos, y bajada a la plaza por el norte.
  gradasLargas:[[12,-30],[.5,-30],[.5,-102],[10,-102]].map(sobre),
  // Salida del andén alto por el extremo norte, junto al bordillo, a la
  // Calle 27 Sur, y vuelta a la plaza por fuera del pretil.
  extremoNorte:[[.6,-100],[.6,-111.6],[9,-111.6],[9,-100]].map(sobre),
  // Explanada frente a la Plaza Ferial y el SuperCADE, por detrás de los puestos.
  explanada:[[300,12],[360,12],[420,12],[495,12]].map(([s,o])=>sobreEje(s,o)),
  // Andén noroeste a lo largo del muro con grafiti hasta la esquina del edificio
  // azul, entre el árbol del aparcabicicletas (junto al bordillo, s = 322) y el
  // muro, como en foto mar. 2025; y una segunda pasada por la franja del bordillo
  // hasta antes del árbol.
  muro:[[318,-5.1],[336,-5.1],[340,-4.4],[357,-4.4]].map(([s,o])=>sobreEje(s,o)),
  muroBordillo:[[300,-3.5],[318,-3.5]].map(([s,o])=>sobreEje(s,o)),
  // Del andén de la Carrera 5A a la explanada, subida por el zócalo de la Plaza
  // Ferial al rellano, a lo largo del rellano y bajada de nuevo hasta el andén.
  zocalo:[[55,15],[55,8],[55,.45],[96,.45],[96,8],[96,15]].map(([t,w])=>puntoExplanada(t,w)),
 }
 // Cota esperada del peatón al llegar a algunos controles: [ruta, control, cota].
 const cotaGradas=(u,v)=>superficieGradas(u,v,altura)-altura(...P(u,v))
 const cotas=[['acceso',2,.3],['acceso',3,.3],['acceso',5,0],['gradas',1,.3],['gradas',2,.3],['gradas',3,0],
  ['terraza',1,.3],['terraza',2,.3],['terraza',3,0],
  ['gradasLargas',1,cotaGradas(.5,-30)],['gradasLargas',2,cotaGradas(.5,-102)],['gradasLargas',3,0],
  ['extremoNorte',1,0],['extremoNorte',3,0],['explanada',3,cotaExplanada(...rutas.explanada[3])??0],['muro',3,0],
  ['zocalo',1,cotaExplanada(...rutas.zocalo[1])],['zocalo',2,cotaExplanada(...rutas.zocalo[2])],['zocalo',3,cotaExplanada(...rutas.zocalo[3])],
  ['zocalo',4,cotaExplanada(...rutas.zocalo[4])],['zocalo',5,0]]
 // La explanada y el rellano del zócalo son pisables a la cota del dibujo.
 assert.ok(Math.abs(cotaExplanada(...rutas.zocalo[1])-.23)<1e-9&&Math.abs(cotaExplanada(...rutas.zocalo[2])-.62)<1e-9,'cotas de la explanada y del zócalo')
 Object.assign(actor,{seat:null})
 const piso=infraestructura(T,new T.Scene(),actor,true)
 let controles=0,metros=0,diferencia=0
 for(const [nombre,ruta] of Object.entries(rutas)){
  Object.assign(actor,{x:ruta[0][0],z:ruta[0][1]})
  assert.equal(bloqueo(actor.x,actor.z,.29),0,nombre+' inicio libre')
  let indice=0
  for(const [x,z] of ruta.slice(1)){
   indice++
   metros+=Math.hypot(x-actor.x,z-actor.z)
   const maxPasos=Math.ceil(Math.hypot(x-actor.x,z-actor.z)/.065)+35
   for(let j=0;j<maxPasos;j++){
    const dx=x-actor.x,dz=z-actor.z,d=Math.hypot(dx,dz)
    if(d<.001)break
    const previo=altura(actor.x,actor.z)+piso.offset
    actor.a=Math.atan2(dx,-dz)
    assert.equal(step(Math.min(.045,d/1.7),1,0,false,false,piso),0,nombre+' sector ausente')
    const cambio=Math.abs(altura(actor.x,actor.z)+piso.offset-previo)
    diferencia=Math.max(diferencia,cambio)
    assert.ok(cambio<.34,`${nombre} salto de cota ${[actor.x,actor.z,cambio]}`)
   }
   assert.ok(Math.hypot(x-actor.x,z-actor.z)<.003,`${nombre} camino bloqueado ${[x,z,actor.x,actor.z]}`)
   for(const [r,k,h] of cotas)if(r===nombre&&k===indice)assert.ok(Math.abs(piso.offset-h)<.02,`${nombre} cota ${piso.offset} en el control ${k}, se esperaba ${h}`)
   controles++
  }
 }
 // Sólidos: torre, cúpula, columna del patio, carpa, farol, casa parroquial,
 // convento y cerca sur. Libre: el pasaje.
 const carpa=mobiliarioVeinteJulio.find(m=>m.tipo==='carpa'),farol=mobiliarioVeinteJulio.find(m=>m.tipo==='farol')
 for(const [x,z,que] of [[...P(15.4,-3.3),'torre'],[...P(13,74),'cúpula'],[...P(43.1,32.4),'columna'],
  [carpa.x,carpa.z,'carpa'],[farol.x,farol.z,'farol'],[...P(35,2),'casa parroquial'],[...P(20,92),'convento'],
  [...P(.525,80),'cerca sur']])assert.equal(bloqueo(x,z,.29),1,que+' sólido')
 assert.equal(bloqueo(...P(40.6,2),.29),0,'pasaje libre')
 // Cierre: pretiles, pasamanos y muro sólidos. El peatón que sube desde la
 // calle por fuera del bordillo no atraviesa el pretil norte.
 const {v0,v1}=gradasLargas
 for(const [u,v,que] of [[3,v0-.15,'pretil norte'],[pieGradas(v0)-.3,v0-.15,'pretil norte bajo'],[3,v1+.15,'pretil sur'],
  [bordeAnden(-41.5)+.6,-41.5,'pasamanos'],[pieGradas(-67.5),-67.5,'pasamanos al pie']])assert.equal(bloqueo(...P(u,v),.29),1,que+' sólido')
 for(const s of [320,335,350])assert.equal(bloqueo(...sobreEje(s,-6.35),.29),1,'muro sólido en '+s)
 assert.equal(bloqueo(...sobreEje(359.85,-12),.29),1,'muro sólido en la Calle 30C Sur')
 {
  Object.assign(actor,{x:P(3,-112)[0],z:P(3,-112)[1]})
  const [x,z]=P(3,-104)
  for(let j=0;j<400;j++){
   const dx=x-actor.x,dz=z-actor.z,d=Math.hypot(dx,dz)
   if(d<.001)break
   actor.a=Math.atan2(dx,-dz)
   step(Math.min(.045,d/1.7),1,0,false,false,piso)
  }
  assert.ok(Uv([actor.x,actor.z])[1]<v0-.3,'el pretil norte detiene al peatón '+Uv([actor.x,actor.z]))
  Object.assign(actor,{x:sobreEje(340,-3.9)[0],z:sobreEje(340,-3.9)[1]})
  const [lx,lz]=sobreEje(340,-12)
  for(let j=0;j<400;j++){
   const dx=lx-actor.x,dz=lz-actor.z,d=Math.hypot(dx,dz)
   if(d<.001)break
   actor.a=Math.atan2(dx,-dz)
   step(Math.min(.045,d/1.7),1,0,false,false,piso)
  }
  assert.ok(desvioEje(actor.x,actor.z)>-6.1,'el muro detiene al peatón '+desvioEje(actor.x,actor.z))
 }
 // Sobre los pisos elevados (andén alto y explanada) los sólidos también
 // detienen: pasamanos desde el andén alto y un puesto de la explanada.
 {
  let dentroSolido=0
  const andar=(puntos)=>{
   for(const [x,z] of puntos){
    for(let j=0;j<900;j++){
     const dx=x-actor.x,dz=z-actor.z,d=Math.hypot(dx,dz)
     if(d<.001)break
     actor.a=Math.atan2(dx,-dz)
     const x0=actor.x,z0=actor.z
     step(Math.min(.045,d/1.7),1,0,false,false,piso)
     if(bloqueo(actor.x,actor.z,.2,null,false,0)===1)dentroSolido++
     if(Math.hypot(actor.x-x0,actor.z-z0)<1e-6)return false
    }
   }
   return true
  }
  const a=bordeAnden(-39)
  Object.assign(actor,{x:P(12,-39)[0],z:P(12,-39)[1]})
  assert.ok(andar([P(a+.6,-39)]),'sube a la primera huella junto al andén alto')
  assert.ok(piso.offset>.3,'en las gradas '+piso.offset)
  assert.equal(bloqueo(...P(bordeAnden(-41.5)+.6,-41.5),.29),1,'pasamanos sólido')
  // A lo largo de las gradas: el peatón rodea el pasamanos, sin atravesarlo.
  andar([P(a+.6,-44)])
  assert.equal(dentroSolido,0,'el peatón atraviesa el pasamanos sobre las gradas')
  const puesto=mobiliarioVeinteJulio.find(m=>m.tipo==='carpa'&&cotaExplanada(m.x,m.z)!==null)
  assert.ok(puesto,'puesto sobre la explanada')
  const [t,w]=tvExplanada(puesto.x,puesto.z)
  Object.assign(actor,{x:puntoExplanada(t-6,w)[0],z:puntoExplanada(t-6,w)[1]})
  andar([puntoExplanada(t-5.9,w)])
  assert.ok(Math.abs(piso.offset-cotaExplanada(actor.x,actor.z))<.02,'sobre la explanada '+piso.offset)
  assert.ok(!andar([[puesto.x,puesto.z]]),'el puesto detiene al peatón en la explanada')
  assert.ok(Math.hypot(actor.x-puesto.x,actor.z-puesto.z)>1,'se detiene antes del puesto')
  assert.equal(dentroSolido,0,'el peatón atraviesa un sólido sobre la explanada')
 }
 Object.assign(resumen,{recorridos:Object.keys(rutas).length,controles,metros:Math.round(metros),diferencia:+diferencia.toFixed(3)})
}finally{
 hooks.deregister()
 globalThis.document=documento
 globalThis.fetch=fetchReal
}
console.log(resumen)
