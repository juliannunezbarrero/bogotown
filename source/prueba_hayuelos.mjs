// node source/prueba_hayuelos.mjs
// Centro Comercial Hayuelos: tres niveles de detalle en dos celdas, rótulos,
// colisiones fuera de las calzadas, palmas sin duplicar y gálibo de la losa
// sobre la calle 20.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import {preparar} from './prueba_carga.mjs'
import {alzado,arboladoOnce,bocaEste,bocaOeste,cajaPiso,cantoVigas,celdasHayuelos,cotaPeatonal,dibujar,esquinaAbierta,huellaMcDonalds,huellasHayuelos,L,local,murosInstitucionales,perfilLosa,predioHayuelos,predioMcDonalds,casetaMuro,rampaHasta,sustituye,teselasPlataforma} from '../dist/hayuelos.js'

globalThis.requestAnimationFrame=setImmediate
const {T,limpiar,cargar}=await preparar()
const leer=p=>readFile(new URL('../dist/'+p,import.meta.url))
const abrirCrudo=async id=>JSON.parse(gunzipSync(await leer('ciudad/urbana/'+id+'.bin')))
try{
 const {abrir}=await cargar('ciudad')
 const {Batch,mats}=await cargar('render')
 const {altura,cargarPagina}=await cargar('relieve')
 await Promise.all([cargarPagina(-7000,5250),cargarPagina(-7100,5400),cargarPagina(-6900,5150)])
 // Vías de las celdas vecinas para medir distancias a calzadas.
 const vias=[]
 for(const id of ['-27_20','-28_20','-27_21','-28_21','-27_22','-28_22']){
  for(const v of (await abrirCrudo(id))[0])vias.push([v[0]/100,v[2],v[3].map(([x,z])=>[x/10,z/10])])
 }
 const distanciaVia=(x,z)=>{
  let mejor=[Infinity]
  for(const [w,nombre,eje] of vias)for(let i=1;i<eje.length;i++){
   const [a,b]=eje[i-1],[c,e]=eje[i],dx=c-a,dz=e-b
   const t=Math.max(0,Math.min(1,((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz||1)))
   const d=Math.hypot(x-a-t*dx,z-b-t*dz)-w
   if(d<mejor[0])mejor=[d,nombre]
  }
  return mejor
 }
 let predios=0
 const resultados={}
 for(const id of celdasHayuelos){
  const datos=abrir(await abrirCrudo(id),id)
  predios+=datos[1].filter(([p])=>sustituye(p,id)).length
  const originales=structuredClone(datos[1]),viasCelda=structuredClone(datos[0])
  // Palmas y despeje del arbolado: repetible sin duplicar.
  arboladoOnce(id,datos)
  const inventario=structuredClone(datos[3])
  arboladoOnce(id,datos)
  assert.deepEqual(datos[3],inventario)
  const propias=datos[3].filter(a=>a[5]==='hayuelos')
  assert.equal(propias.length,10,'palmas '+id)
  for(const [x,z] of propias){
   const [d,nombre]=distanciaVia(x,z)
   assert.ok(d>1,'palma sobre '+nombre+' '+[x,z,d])
  }
  // Colisiones propias: finitas y fuera de las calzadas.
  const figuras=[]
  murosInstitucionales(id,(...r)=>figuras.push(r))
  assert.ok(figuras.length>=(id==='-28_21'?20:10),id+' figuras '+figuras.length)
  for(const [x,z,w,d,a] of figuras){
   assert.ok([x,z,w,d,a].every(Number.isFinite)&&w>0&&d>0)
   const [libre,nombre]=distanciaVia(x,z)
   assert.ok(libre>Math.max(w,d)/2+.4,'objeto sobre '+nombre+' '+[x,z,libre])
   // Nada con colisión dentro de la huella catastral, que ya es sólida.
   const [u,v]=local(x,z)
   assert.ok(!(u>0&&u<139&&v>-7&&v<177),'figura dentro del edificio '+[u,v])
  }
  let anterior=0
  resultados[id]=[]
  for(const n of [0,1,2]){
   const grupo=new T.Group(),batch=new Batch(grupo),registros=[]
   let entrePausas=0,maximo=0
   const contar=()=>{entrePausas++;maximo=Math.max(maximo,entrePausas)}
   const verificar={
    face(m,p,c,uv){
     assert.ok(mats[m]||m==='marcaHayuelos','material '+m)
     assert.ok(p.flat().every(Number.isFinite)&&p.length>=3&&p.length<=4)
     assert.ok(uv.length===p.length*2&&uv.every(Number.isFinite))
     const [a,b,c0]=p.map(x=>new T.Vector3(...x))
     assert.ok(b.sub(a).cross(c0.sub(a)).lengthSq()>1e-12,'cara degenerada '+JSON.stringify(p))
     registros.push([m,c,p])
     contar()
     batch.face(m==='marcaHayuelos'?'solid':m,p,c,uv)
    },
    box(){throw Error('Hayuelos emite caras con cota por vértice')},
    rod(){throw Error('Hayuelos no usa barras')}
   }
   let pasos=0
   for(const _ of dibujar(verificar,{id},n,datos,altura,T,mats)){pasos++;entrePausas=0}
   batch.finish()
   assert.ok(registros.length>anterior,id+' LOD '+n+' '+registros.length)
   assert.ok(registros.length<(id==='-27_21'?9000:4000),id+' LOD '+n+' '+registros.length)
   assert.ok(maximo<=240,'primitivas entre pausas '+maximo)
   anterior=registros.length
   const caja=new T.Box3().setFromObject(grupo)
   assert.ok(!caja.isEmpty()&&caja.min.x>-7200&&caja.max.x<-6780&&caja.min.z>5080&&caja.max.z<5500,JSON.stringify(caja))
   // Pisos nuevos (adoquín y losetas) fuera de las calzadas, salvo bajo la
   // losa, donde el andén sur bordea la calzada.
   if(n===2)for(const [m,,p] of registros){
    if(m!=='pavers'&&m!=='paving')continue
    for(const [x,y,z] of p){
     if(y+altura(x,z)>altura(x,z)+3)continue
     const [d,nombre]=distanciaVia(x,z)
     assert.ok(d>-.15,'piso sobre '+nombre+' '+[x,z,d.toFixed(2)])
    }
   }
   const materiales=new Set(registros.map(([m])=>m))
   const rotulos=registros.filter(([m])=>m==='marcaHayuelos').length
   if(id==='-27_21'){
    assert.ok(materiales.has('brick')&&materiales.has('glass')&&materiales.has('pavers'))
    // Símbolos, nombre, falabella., Cinépolis, Bodytech, Panamericana y estrella.
    assert.ok(rotulos>=(n?15:14),'rótulos '+rotulos)
    // Alturas relativas: torres y cine sobre el basamento, sin exceder 34 m.
    const y0=altura(...L(20,20))
    let alto=-Infinity
    for(const [,,p] of registros)for(const q of p)alto=Math.max(alto,q[1]+altura(q[0],q[2])-y0)
    assert.ok(alto>26&&alto<30,'altura máxima '+alto)
   }else{
    // Cuatro avisos «No Pase», «Entrada sótano parqueo», PARE y McDonald's.
    assert.equal(rotulos,n?7:3)
    assert.ok(materiales.has('pavers')&&materiales.has('cement'))
    // Intradós con vigas descolgadas y luminarias encendidas.
    if(n){
     const pf=perfilLosa(altura),bajo=(x,z)=>pf.bajo(local(x,z)[0])
     const tubos=registros.filter(([m])=>m==='warm')
     // 27 cruces: 8 bajo la marquesina y 19 en los ocho vanos de la losa.
     assert.equal(tubos.length,54,'luminarias '+tubos.length)
     for(const [,,p] of tubos)for(const q of p){const d=bajo(q[0],q[2])-(q[1]+altura(q[0],q[2]));assert.ok(d>.01&&d<.15,'tubo fuera del intradós '+d)}
     const vigas=registros.filter(([m,c,p])=>m==='solid'&&c==='#a29e94'&&p.every(q=>q[1]+altura(q[0],q[2])<bajo(q[0],q[2])+.01))
     assert.ok(vigas.length>=13,'vigas '+vigas.length)
     // La losa cubre solo el tramo entre las dos bocas.
     const sobreVia=registros.filter(([m,c])=>m==='cement'&&c==='#d2cec5').flatMap(([,,p])=>p.map(q=>local(q[0],q[2]))).filter(([,v])=>v>204&&v<223)
     assert.ok(sobreVia.length&&sobreVia.every(([u])=>u>=bocaOeste-.01&&u<=bocaEste+.01),'la losa sale de las bocas')
    }
   }
   resultados[id].push({caras:registros.length,pasos,maximo,mallas:grupo.children.length})
  }
  assert.deepEqual(datos[1],originales)
  assert.deepEqual(datos[0],viasCelda)
 }
 // El centro, la esquina abierta, McDonald's y la caseta del muro, una vez.
 assert.equal(predios,4)
 assert.equal(sustituye(predioHayuelos,'-28_21'),false)
 const {pasarPorPatio,prepararSede,conjuntoDe}=await cargar('sedes')
 assert.equal(pasarPorPatio(esquinaAbierta,()=>{}),true)
 assert.equal(pasarPorPatio(predioHayuelos,()=>{}),false)
 for(const id of celdasHayuelos){
  await prepararSede(id)
  assert.ok(conjuntoDe(id).some(({mod})=>mod.predioHayuelos===predioHayuelos),'registro en sedes '+id)
 }
 // Losa de 59 m entre las bocas, sobre los cortes de la calle 20 del juego
 // (tramos cubiertos de OSM 579598286 y 579598292).
 assert.equal(bocaEste-bocaOeste,59)
 const cortes=vias.filter(([,nombre])=>nombre==='Calle 20').flatMap(([,,eje])=>eje.map(p=>local(...p))).filter(([,v])=>v>200&&v<222)
 for(const boca of [bocaOeste,bocaEste])assert.ok(cortes.some(([u])=>Math.abs(u-boca)<1.2),'boca sin corte de la vía en '+boca)
 // Gálibo bajo las vigas sobre cada sentido, con la losa siguiendo la rasante.
 const pf=perfilLosa(altura),galibo={}
 for(const [w,nombre,eje] of vias){
  if(nombre!=='Calle 20')continue
  for(let i=1;i<eje.length;i++){
   const [a,b]=eje[i-1],[c,e]=eje[i],N=Math.ceil(Math.hypot(c-a,e-b)*2)
   for(let j=0;j<=N;j++){
    const x=a+(c-a)*j/N,z=b+(e-b)*j/N,[u,v]=local(x,z)
    if(u<bocaOeste||u>bocaEste||v<200||v>222)continue
    const sentido=v<211?'norte':'sur',libre=pf.bajo(u)-cantoVigas-altura(x,z)
    galibo[sentido]=Math.min(galibo[sentido]??Infinity,libre)
   }
  }
 }
 for(const k of ['norte','sur'])assert.ok(galibo[k]>=3.2&&galibo[k]<3.6,'gálibo '+k+' '+galibo[k])
 const minimo=Math.min(galibo.norte,galibo.sur)
 // Andén sur transitable: al menos 1,2 m entre las columnas grises y el muro.
 const sur=[];murosInstitucionales('-28_21',(...r)=>sur.push(r))
 const columnasSur=sur.map(([x,z,w,d])=>[...local(x,z),d]).filter(([u,v,d])=>v>219&&v<222&&d<.6)
 assert.equal(columnasSur.length,5)
 for(const [u,v,d] of columnasSur)assert.ok(222.6-(v+d/2)>=1.2,'andén sur estrecho en u='+u)
 // Plataforma sin muros sueltos: el remate del muro coincide con el piso
 // caminable detrás de él y la franja alta llega a la cota de la losa.
 for(let u=-50;u<bocaOeste;u+=1){
  const piso=cotaPeatonal(pf,u,223.1),y=altura(...L(u,223.1))+alzado(pf,u,223.1)
  if(alzado(pf,u,223.1)<.05)continue
  assert.ok(piso!==null&&Math.abs(piso-y)<.01&&Math.abs(Math.max(pf.plaza(u),altura(...L(u,222.9)))-y)<.12,'muro suelto en u='+u)
 }
 assert.ok(Math.abs(cotaPeatonal(pf,22,230)-pf.top(bocaOeste))<.01&&Math.abs(cotaPeatonal(pf,60,224)-pf.top(60))<.01)
 assert.ok(Math.abs(pf.plaza(rampaHasta)-pf.top(bocaOeste))<.01)
 // Teselas dentro de la plataforma y caja de consulta del piso.
 for(const [u,v] of teselasPlataforma){
  assert.ok(alzado(pf,u,v)>=.3,'tesela '+[u,v])
  const [x,z]=L(u,v);assert.ok(x>cajaPiso[0]&&x<cajaPiso[1]&&z>cajaPiso[2]&&z<cajaPiso[3])
 }
 // Colisiones sustituidas: McDonald's en su huella de OSM y caseta sin colisión.
 assert.deepEqual(huellasHayuelos(casetaMuro,[]),[])
 assert.equal(huellasHayuelos(predioMcDonalds,[])[0].length,huellaMcDonalds.length)
 assert.equal(sustituye(predioMcDonalds,'-28_21'),true)
 // Las coordenadas locales y mundiales son inversas.
 for(const [u,v] of [[0,0],[150,-23],[-64.5,175.7]]){
  const [a,b]=local(...L(u,v))
  assert.ok(Math.abs(a-u)<.005&&Math.abs(b-v)<.005,'marco local '+[u,v,a,b])
 }
 console.log(JSON.stringify({mallas:resultados,galibo:{norte:+galibo.norte.toFixed(2),sur:+galibo.sur.toFixed(2)},losa:[bocaOeste,bocaEste],teselas:teselasPlataforma.length}))
}finally{await limpiar()}
