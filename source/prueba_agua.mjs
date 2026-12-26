import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {redAgua} from '../dist/aguaDatos.js'
import {virrey,materialAgua} from '../dist/virrey.js'
import {preparar} from './prueba_carga.mjs'
const {T,scene,mats,construirSector,limpiar,cargar}=await preparar()
try{
 const red=virrey(T,scene,mats)
 const {altura}=await cargar('relieve')
 const shaders=[]
 for(const material of [mats.corriente,mats.estanque,mats.piscina]){
  const s={uniforms:{},vertexShader:T.ShaderLib.phong.vertexShader,fragmentShader:T.ShaderLib.phong.fragmentShader}
  material.onBeforeCompile(s)
  assert.ok(s.fragmentShader.includes('float avance=')&&s.fragmentShader.includes('float sombra=0.'))
  assert.equal(material.forceSinglePass,true)
  assert.equal(material.depthWrite,false)
  assert.equal(s.uniforms.entornoAgua,mats.sonda)
  shaders.push(s)
 }
 red.actualizar(-2310,-1567,.125)
 for(const s of shaders)assert.equal(s.uniforms.corrienteVirrey.value,.125)
 const mapa=shaders[0].uniforms.ondasAgua.value
 assert.equal(mapa,shaders[1].uniforms.ondasAgua.value)
 assert.equal(mapa,shaders[2].uniforms.ondasAgua.value)
 assert.equal(mats.piscina.customProgramCacheKey(),mats.estanque.customProgramCacheKey())
 assert.ok(mats.piscina.opacity<mats.estanque.opacity)
 assert.equal(mapa.format,T.RGFormat)
 assert.equal(mapa.image.data.byteLength,32768)
 assert.equal(mapa.minFilter,T.LinearMipmapLinearFilter)
 assert.equal(mapa.generateMipmaps,true)
 assert.equal(mapa.wrapS,T.RepeatWrapping)
 assert.equal(mapa.wrapT,T.RepeatWrapping)
 for(let k=0;k<2;k++){
  const datos=mapa.image.data.filter((_,i)=>i%2===k)
  const media=datos.reduce((s,a)=>s+a,0)/datos.length
  assert.ok(Math.abs(media-127.5)<1&&Math.max(...datos)-Math.min(...datos)>120)
 }
 const sonda={value:new T.CubeTexture()}
 const version=mapa.version
 for(const tipo of [0,1,2]){
  const reloj={value:4},mat=materialAgua(T,reloj,tipo,sonda)
  const s={uniforms:{},vertexShader:T.ShaderLib.phong.vertexShader,fragmentShader:T.ShaderLib.phong.fragmentShader}
  mat.onBeforeCompile(s)
  assert.equal(s.uniforms.ondasAgua.value,mapa)
  assert.equal(s.uniforms.entornoAgua,sonda)
  assert.equal(s.uniforms.corrienteVirrey,reloj)
  assert.equal(mat.forceSinglePass,true)
  assert.ok(s.fragmentShader.includes('textureLod(entornoAgua'))
  assert.equal(s.fragmentShader.includes('float espuma='),tipo!==2)
  assert.equal(s.fragmentShader.includes('vec2 viento='),tipo===2)
  const simple=materialAgua(T,reloj,tipo)
  assert.notEqual(mat.customProgramCacheKey(),simple.customProgramCacheKey())
  const sinSonda={uniforms:{},vertexShader:T.ShaderLib.phong.vertexShader,fragmentShader:T.ShaderLib.phong.fragmentShader}
  simple.onBeforeCompile(sinSonda)
  assert.equal(sinSonda.uniforms.entornoAgua,undefined)
  assert.ok(!sinSonda.fragmentShader.includes('samplerCube entornoAgua'))
 }
 red.actualizar(-2310,-1567,1800)
 assert.equal(mapa.version,version)
 assert.equal(shaders[0].uniforms.corrienteVirrey.value,.125)
 const ids=Object.keys(redAgua)
 assert.ok(ids.length>80)
 for(const id of ids){
  for(const [ancho,fase,r] of redAgua[id]){
   assert.ok(ancho>=0&&fase>=0&&r.length>=(ancho?2:3))
   for(const [x,z] of r)assert.ok(Math.abs(x)<=2900&&Math.abs(z+115)<=2900)
  }
 }
 const densos=ids.sort((a,b)=>redAgua[b].length-redAgua[a].length)
 let mallas=0,caras=0,arriba=0,rios=0,lagos=0
 for(const id of new Set(['4_0',...densos.slice(0,6),densos.find(i=>redAgua[i].some(t=>t[0]))])){
  const g=await construirSector(id,2)
  let vistas=0
  for(const m of g.children){
   if(![mats.corriente,mats.estanque].includes(m.material))continue
   assert.equal(m.castShadow,false)
   assert.equal(m.receiveShadow,true)
   vistas++;mallas++
   const {index,attributes:{position:p,uv}}=m.geometry
   assert.ok(p.array.every(Number.isFinite)&&uv.array.every(Number.isFinite))
   if(m.material===mats.corriente){
    rios++
    for(let j=0;j<uv.count;j++)assert.ok(Math.abs(uv.getY(j))<=1)
    for(let k=0;k<index.count;k+=3){
     const a=index.getX(k),b=index.getX(k+1),c=index.getX(k+2)
     const ny=(p.getZ(b)-p.getZ(a))*(p.getX(c)-p.getX(a))-(p.getX(b)-p.getX(a))*(p.getZ(c)-p.getZ(a))
     caras++;if(ny>0)arriba++
    }
   }else{
    lagos++
    // Los surtidores usan el mismo material. El asentamiento de la
    // ciudad ya añade el relieve a sus vértices al final del sector.
    if(id==='4_0')for(const [x,z] of [[1126.16,-23.54],[1057.84,-122.01]]){
     const base=altura(x,z)
     let alto=0,reboses=0
     for(let j=0;j<p.count;j++){
      const r=Math.hypot(p.getX(j)-x,p.getZ(j)-z)
      const h=p.getY(j)-base
      if(r<.1)alto=Math.max(alto,h)
      if(r>.84&&r<.91&&Math.abs(h-1.2)<.04)reboses++
     }
     assert.ok(Math.abs(alto-2.005)<.02,'Altura del chorro en '+x+': '+alto)
     assert.ok(reboses>=8,'Sin reboses en '+x)
    }
   }
   m.geometry.dispose()
  }
  assert.ok(vistas>0&&vistas<=2,id)
 }
 assert.ok(rios&&lagos&&arriba/caras>.99,{rios,lagos,caras,arriba})
 // Un río que viene como línea y como lámina no lleva los bordillos de la línea en medio del agua (el Fucha con Boyacá).
 {
  const g=await construirSector('-23_27',2),solido=[],tono=new T.Color(0x827e70)
  for(const m of g.children)if(m.material===mats.solid){const {position:p,color:c}=m.geometry.attributes;for(let j=0;j<p.count;j++){const x=p.getX(j),z=p.getZ(j);if(c&&Math.hypot(x+6010,z-6741)<30&&Math.abs(c.getX(j)-tono.r)+Math.abs(c.getY(j)-tono.g)+Math.abs(c.getZ(j)-tono.b)<.03)solido.push([x,z])}m.geometry.dispose()}
  assert.ok(!solido.length,'Bordillos sobre el agua del Fucha: '+solido.length+' '+solido[0])
  // Y los que dan a tierra se quedan: en Torca la lámina sobresale menos de medio metro de la línea.
  const {bordeSeco}=await cargar('cauces'),r=[[0,0],[10,0],[10,5],[0,5]]
  assert.ok(bordeSeco([r],5,5.1)&&!bordeSeco([r],5,4.9))
  const t=await construirSector('-9_-31',2);let orilla=0
  for(const m of t.children){if(m.material===mats.solid&&m.geometry.attributes.color){const c=m.geometry.attributes.color,I=m.geometry.index;for(let q=0;q<I.count;q++){const j=I.getX(q);if(Math.abs(c.getX(j)-tono.r)+Math.abs(c.getY(j)-tono.g)+Math.abs(c.getZ(j)-tono.b)<.004)orilla++}}m.geometry?.dispose()}
  // Por esquina de triángulo: las caras vecinas comparten vértices.
  assert.ok(orilla>=345,'Bordillos de Torca: '+orilla)
 }
 // Junto a un cauce hondo el pasto va ceñido al talud: ni tapa los senderos ni deja salir el piso base.
 {
  const {senderoARas}=await cargar('crucesZonas'),g=await construirSector('-23_18',2),x0=-5910,z0=4502,N=181,G=new Map(),P=new Map()
  const pinta=(m,M)=>{const p=m.geometry.attributes.position,I=m.geometry.index;for(let q=0;q<I.count;q+=3){const V=[0,1,2].map(j=>I.getX(q+j)),X=V.map(j=>p.getX(j)-x0),Z=V.map(j=>p.getZ(j)-z0),Y=V.map(j=>p.getY(j)),D=(Z[1]-Z[2])*(X[0]-X[2])+(X[2]-X[1])*(Z[0]-Z[2]);if(Math.abs(D)<1e-6)continue
   for(let i=Math.max(0,Math.ceil(Math.min(...X)));i<=Math.min(N-1,Math.max(...X));i++)for(let j=Math.max(0,Math.ceil(Math.min(...Z)));j<=Math.min(N-1,Math.max(...Z));j++){const u=((Z[1]-Z[2])*(i-X[2])+(X[2]-X[1])*(j-Z[2]))/D,v=((Z[2]-Z[0])*(i-X[2])+(X[0]-X[2])*(j-Z[2]))/D,w=1-u-v;if(Math.min(u,v,w)<-1e-6)continue;const y=u*Y[0]+v*Y[1]+w*Y[2],k=i*N+j;if(!(M.get(k)>=y))M.set(k,y)}}}
  for(const m of g.children){if(m.material===mats.grass)pinta(m,G);else if(m.material===mats.paving)pinta(m,P)}
  const zonas=JSON.parse(gunzipSync(readFileSync(new URL('../dist/ciudad/urbana/-23_18.bin',import.meta.url))))[2],S=new Set()
  for(const [t,r] of zonas)if(t===6||t===8)for(const s of senderoARas(r.map(p=>[p[0]/10,p[1]/10])))for(let i=1;i<s.length;i++)for(let q=0;q<=1;q+=.02){const X=Math.round(s[i-1][0]+(s[i][0]-s[i-1][0])*q-x0),Z=Math.round(s[i-1][1]+(s[i][1]-s[i-1][1])*q-z0);if(X>=0&&X<N&&Z>=0&&Z<N&&G.has(X*N+Z))S.add(X*N+Z)}
  const tapado=[...S].filter(k=>!(P.get(k)>G.get(k))).length,roto=[...G].filter(([k,y])=>!S.has(k)&&P.get(k)>y).length
  for(const m of g.children)m.geometry?.dispose?.()
  assert.ok(S.size>150&&tapado<S.size*.02,`Senderos tapados por el pasto: ${tapado} de ${S.size} m²`)
  assert.ok(roto<G.size*.11,`Pasto roto en el Canal Boyacá: ${roto} de ${G.size} m²`)
 }
 console.log({sectores:ids.length,mallas,rios,lagos,caras,arriba})
}finally{await limpiar()}
