// node source/prueba_zona_rosa.mjs
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import {preparar} from './prueba_carga.mjs'

const {cargar,construirSector,mats,limpiar}=await preparar()
try{
 const {zonaRosa,reemplazosRosa,obstaculosTerrazas,apoyoRosa}=await cargar('zonaRosa')
 const {abrir}=await cargar('ciudad'),{BARRA,TALLO,CARRIL,aMarco}=await cargar('zonaTPlano')
 const vistos=new Set(),celdas=['1_4','2_4','1_5','2_5']
 const posiciones=new Map()
 for(const id of celdas){
  const grupo=await construirSector(id,2)
  const bytes=await readFile(new URL('../dist/ciudad/'+id+'.bin',import.meta.url))
  for(const [predio] of abrir(JSON.parse(gunzipSync(bytes)),id)[1]){
   if(!reemplazosRosa.has(predio))continue
   assert(!vistos.has(predio),'Duplicado '+predio)
   vistos.add(predio)
  }
  grupo.traverse(o=>{
   const g=o.geometry
   if(!g)return
   for(const atributo of ['position','uv','normal']){
    if(g.attributes[atributo])assert.ok(g.attributes[atributo].array.every(Number.isFinite),id+' '+atributo)
   }
   for(const k of ['marcanikeLogo','marcaadidasLogo','marcazaraLogo','atlantisAcceso','retiroLogo','rotulosAndino','baldosaT']){
    if(!mats[k]||o.material!==mats[k])continue
    const p=g.attributes.position
    assert(p.count>0)
    posiciones.set(k,[p.getX(0),p.getZ(0)])
   }
  })
 }
 assert.deepEqual(vistos,reemplazosRosa)
 for(const [k,x,z] of [['marcanikeLogo',214,1106],['marcaadidasLogo',262,1110],['marcazaraLogo',386,1119]]){
  const [X,Z]=posiciones.get(k)??[]
  assert(Math.hypot(X-x,Z-z)<14,'Costado de la 82 para '+k+' '+[X,Z])
 }
 for(const k of ['atlantisAcceso','retiroLogo','rotulosAndino','baldosaT'])assert(posiciones.has(k),k)
 const objetos=[]
 for(const id of celdas)obstaculosTerrazas(id,(...p)=>objetos.push(p))
 assert(objetos.length>=40)
 for(const [x,z,w,d,g] of objetos){
  assert([x,z,w,d,g].every(Number.isFinite)&&w>0&&d>0)
  const radio=Math.hypot(w,d)*.5
  // El paso libre completo se mide en prueba_zonaT.mjs.
  for(const [m,c] of [[BARRA,CARRIL.B],[TALLO,CARRIL.T]]){const [s,e]=aMarco(m,x,z);assert(s<4||s>112||e<c[0]||e>c[1],'Carril peatonal ocupado')}
 }
 for(const [x,z,u,v,max] of [[263.45,1220.8,.1,-.995,1.07],[431.25,1205.75,.072,.997,3.5]]){
  let anterior=0
  for(let d=7;d>.1;d-=.05){
   const h=apoyoRosa(x+d*u,z+d*v)
   assert(h>=anterior&&h-anterior<.05)
   anterior=h
  }
  assert(Math.abs(anterior-max)<.02)
 }
 // La carga de fotos sustituye las gradas de cada centro comercial por separado.
 // Cancelar una construcción no debe modificar la altura del anterior.
 const fotos=await cargar('edificiosFoto')
 const {addMat}=await cargar('render')
 addMat('concretoFoto','concrete_wall_004')
 addMat('ladrilloFoto','red_bricks_04')
 for(const [id,x,z,h] of [['1_5',263.45,1220.8,1.07],['2_5',431.25,1206,3.5]]){
  const cancelada=zonaRosa({alCompletar(){}},{id},1,[])
  cancelada.next()
  assert.ok(Math.abs(apoyoRosa(x,z)-h)<.02)
  assert.equal(await fotos.prepararFotos(id),true)
  const g=await construirSector(id,2,null,null,null,fotos)
  // Con fotos, El Retiro queda a ras y Atlantis lleva su propia escalinata, sin escalones de más de 5 cm por paso.
  if(id==='2_5')assert.equal(apoyoRosa(x,z),0,'Rampa invisible en '+id)
  else{let y=0;for(let d=5;d>.2;d-=.1){const h=apoyoRosa(263.45+d*.1,1220.8-d*.995);assert(h>=y-1e-9&&h-y<.05);y=h}assert(Math.abs(y-.75)<.01,'Escalinata de Atlantis')}
  g.userData.liberarLetrerosFoto?.()
  await construirSector(id,2)
  assert.ok(Math.abs(apoyoRosa(x,z)-h)<.02,'Falta apoyo de reserva en '+id)
  await construirSector(id,1)
  assert.equal(apoyoRosa(x,z),0,'Apoyo residual en '+id)
 }
 console.log({celdas:celdas.length,predios:vistos.size,mobiliario:objetos.length,materiales:posiciones.size})
}finally{await limpiar()}
