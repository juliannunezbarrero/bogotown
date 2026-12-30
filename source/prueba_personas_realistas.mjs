// node source/prueba_personas_realistas.mjs [clave...]
// Cada persona realista de dist/calle (lista `realistas` de modelosPersonas.js,
// más policia01) cumple el contrato de source/personas/CONTRATO.md
// 5.1 y un presupuesto de peso, sin abrir el juego. Lee el GLB a mano y luego
// lo carga con el GLTFLoader del juego (imágenes simuladas).
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import {realistas} from '../dist/modelosPersonas.js'
import {GLTFLoader} from '../dist/GLTFLoader.js'

globalThis.self=globalThis
globalThis.createImageBitmap=async()=>({width:128,height:128,close(){}})
const leer=n=>readFile(new URL('../dist/calle/'+n+'.bin',import.meta.url))

// Presupuesto. Hoy: 6.700-9.000 triángulos, 215-430 KB, atlas de 1024.
const TRIANGULOS=[5000,12000],BYTES=600*1024,LADO=1024
// Esqueleto de referencia (CONTRATO 2.2): nombre, padre, en el orden de los joints.
const ESQUELETO=[
 ['Hips',null],['Spine','Hips'],['Chest','Spine'],['Neck','Chest'],['Head','Neck'],
 ['UpperArm_L','Chest'],['LowerArm_L','UpperArm_L'],['Hand_L','LowerArm_L'],
 ['UpperArm_R','Chest'],['LowerArm_R','UpperArm_R'],['Hand_R','LowerArm_R'],
 ['UpperLeg_L','Hips'],['LowerLeg_L','UpperLeg_L'],['Foot_L','LowerLeg_L'],
 ['UpperLeg_R','Hips'],['LowerLeg_R','UpperLeg_R'],['Foot_R','LowerLeg_R']
]
const EXTENSIONES=new Set(['EXT_texture_webp','KHR_mesh_quantization'])
const COMPONENTES={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array}
const TAMANOS={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT4:16}

function glb(datos){
 if(datos[0]===31)datos=gunzipSync(datos)
 assert.equal(datos.toString('latin1',0,4),'glTF')
 let json,bin
 for(let o=12;o<datos.length;){
  const n=datos.readUInt32LE(o),tipo=datos.readUInt32LE(o+4),trozo=datos.subarray(o+8,o+8+n)
  if(tipo===0x4E4F534A)json=JSON.parse(trozo.toString('utf8'))
  else if(tipo===0x004E4942)bin=trozo
  o+=8+n
 }
 return {json,bin,datos}
}
function accesor(j,bin,i){
 const a=j.accessors[i],v=j.bufferViews[a.bufferView],C=COMPONENTES[a.componentType],n=TAMANOS[a.type]
 assert.ok(!v.byteStride||v.byteStride===C.BYTES_PER_ELEMENT*n,'accesor intercalado '+i)
 const ini=bin.byteOffset+(v.byteOffset||0)+(a.byteOffset||0)
 const copia=bin.buffer.slice(ini,ini+a.count*n*C.BYTES_PER_ELEMENT)
 return {a,arr:new C(copia),n}
}
// Lado de la imagen leyendo la cabecera WebP (VP8, VP8L, VP8X) o JPEG (SOF).
function lado(b,mime){
 if(mime==='image/webp'){
  assert.equal(b.toString('latin1',0,4)+b.toString('latin1',8,12),'RIFFWEBP')
  const f=b.toString('latin1',12,16)
  if(f==='VP8X')return [1+b.readUIntLE(24,3),1+b.readUIntLE(27,3)]
  if(f==='VP8 ')return [b.readUInt16LE(26)&0x3fff,b.readUInt16LE(28)&0x3fff]
  if(f==='VP8L'){const x=b.readUInt32LE(21);return [1+(x&0x3fff),1+(x>>>14&0x3fff)]}
  assert.fail('WebP desconocido '+f)
 }
 assert.equal(mime,'image/jpeg')
 for(let o=2;o<b.length;){
  const m=b[o+1],n=b.readUInt16BE(o+2)
  if(m>=0xC0&&m<=0xCF&&m!==0xC4&&m!==0xC8&&m!==0xCC)return [b.readUInt16BE(o+7),b.readUInt16BE(o+5)]
  o+=2+n
 }
 assert.fail('JPEG sin SOF')
}
const grados=(x,y)=>Math.atan2(-y,Math.abs(x))*180/Math.PI

const claves=process.argv.slice(2).length?process.argv.slice(2):[...new Set([...realistas.map(r=>r[0]),'policia01'])]
assert.ok(realistas.length>=4,'lista realistas vacía')
const clase=new Map(realistas.map(r=>[r[0],r[1]]))
const tabla=[]
for(const clave of claves){
 const comprimido=await leer(clave)
 const {json:j,bin,datos}=glb(comprimido)
 const en=m=>clave+': '+m
 // 7. Metadatos: realista, clase y, si se usa en `realistas`, la misma clase.
 const x=j.asset.extras||{}
 assert.equal(x.realista,true,en('falta asset.extras.realista'))
 assert.ok([0,1,2,3].includes(x.tipo),en('tipo '+x.tipo))
 if(clase.has(clave))assert.equal(x.tipo,clase.get(clave),en('tipo distinto al de realistas'))
 for(const k of ['ojos','coronilla'])if(k in x)assert.ok(x[k]>0&&x[k]<.35,en(k+' '+x[k]))
 // Sin compresión que el loader del juego no decodifica.
 for(const e of [...j.extensionsUsed||[],...j.extensionsRequired||[]])assert.ok(EXTENSIONES.has(e),en('extensión '+e))
 // 1. Joints: mismos nombres, orden y padres; huesos sólo con traslación.
 assert.equal(j.skins.length,1,en('skins'))
 const joints=j.skins[0].joints,padre=new Map()
 j.nodes.forEach((n,i)=>(n.children||[]).forEach(h=>padre.set(h,i)))
 // El padre de Hips no es un joint (Armature o la escena): cuenta como null.
 const padreJoint=i=>joints.includes(padre.get(i))?j.nodes[padre.get(i)].name:null
 assert.deepEqual(joints.map(i=>[j.nodes[i].name,padreJoint(i)]),ESQUELETO,en('esqueleto'))
 const hueso={}
 for(const i of joints){
  const n=j.nodes[i]
  assert.ok(!n.rotation&&!n.scale&&!n.matrix,en(n.name+' trae rotación, escala o matriz'))
  assert.ok(n.translation?.every(Number.isFinite),en(n.name+' sin traslación'))
  hueso[n.name]=n.translation
 }
 // Raíz de Hips (Armature) y nodo de la malla sin transformación.
 const raices=j.scenes[j.scene??0].nodes.map(i=>j.nodes[i])
 for(const n of raices)assert.ok(!n.translation&&!n.rotation&&!n.scale&&!n.matrix,en('raíz transformada '+n.name))
 const hips=joints.find(i=>j.nodes[i].name==='Hips')
 assert.ok(!padre.has(hips)||raices.includes(j.nodes[padre.get(hips)]),en('Hips no cuelga de la raíz'))
 const conMalla=j.nodes.filter(n=>n.mesh!=null)
 assert.equal(conMalla.length,1,en('nodos con malla'))
 assert.equal(conMalla[0].skin,0,en('la malla no usa la piel'))
 // 2. Pose A de 50° (±1°), codo y muñeca rectos, brazo derecho en −X, suela en 0.
 for(const [s,k] of [['L',1],['R',-1]]){
  for(const n of ['LowerArm_','Hand_']){
   const [px,py,pz]=hueso[n+s]
   assert.ok(Math.abs(grados(px,py)-50)<1,en(n+s+' a '+grados(px,py).toFixed(2)+'°'))
   assert.ok(Math.sign(px)===k&&Math.abs(pz)<.005,en(n+s+' fuera del plano'))
  }
  assert.ok(Math.sign(hueso['UpperArm_'+s][0])===k&&Math.sign(hueso['UpperLeg_'+s][0])===k,en('lados'))
  for(const n of ['LowerLeg_','Foot_']){
   const [px,py]=hueso[n+s]
   assert.ok(py<-.25&&Math.abs(px)<.03,en(n+s+' no es vertical'))
  }
 }
 // 3. Una malla, una primitiva, un material, atributos y índices.
 assert.equal(j.meshes.length,1,en('mallas'))
 assert.equal(j.meshes[0].primitives.length,1,en('primitivas'))
 assert.equal(j.materials.length,1,en('materiales'))
 const prim=j.meshes[0].primitives[0]
 assert.equal(prim.mode??4,4,en('modo'))
 assert.ok(!prim.targets,en('morph targets'))
 assert.deepEqual(Object.keys(prim.attributes).sort(),['JOINTS_0','NORMAL','POSITION','TEXCOORD_0','WEIGHTS_0'],en('atributos'))
 const pos=accesor(j,bin,prim.attributes.POSITION),vertices=pos.a.count
 const ind=accesor(j,bin,prim.indices)
 if(vertices<65536)assert.equal(ind.a.componentType,5123,en('índices no uint16'))
 assert.ok(ind.arr.every(i=>i<vertices),en('índice fuera de rango'))
 const triangulos=ind.a.count/3
 assert.ok(triangulos>=TRIANGULOS[0]&&triangulos<=TRIANGULOS[1],en(triangulos+' triángulos'))
 assert.ok(pos.arr.every(Number.isFinite),en('posiciones'))
 let minY=Infinity,maxY=-Infinity
 for(let i=1;i<pos.arr.length;i+=3){minY=Math.min(minY,pos.arr[i]);maxY=Math.max(maxY,pos.arr[i])}
 assert.ok(Math.abs(minY)<.01,en('suela en y='+minY.toFixed(3)))
 // Desde 1,10 m: la lista incluye niños escolares.
 assert.ok(maxY>1.1&&maxY<2.05,en('estatura '+maxY.toFixed(3)))
 const pies=hueso.Hips[1]+hueso.UpperLeg_L[1]+hueso.LowerLeg_L[1]+hueso.Foot_L[1]
 assert.ok(pies>.04&&pies<.14,en('tobillo a '+pies.toFixed(3)))
 // Hasta 4 influencias, sólo de los 17 joints, pesos que suman 1.
 const ji=accesor(j,bin,prim.attributes.JOINTS_0),wi=accesor(j,bin,prim.attributes.WEIGHTS_0)
 assert.equal(ji.n,4);assert.equal(wi.n,4)
 const escala=wi.a.componentType===5126?1:wi.a.componentType===5121?255:65535
 for(let v=0;v<vertices;v++){
  let suma=0
  for(let c=0;c<4;c++){
   const w=wi.arr[v*4+c]/escala
   suma+=w
   if(w>0)assert.ok(ji.arr[v*4+c]<17,en('joint '+ji.arr[v*4+c]))
  }
  assert.ok(Math.abs(suma-1)<.01,en('pesos del vértice '+v+' suman '+suma))
 }
 // 4. Textura horneada en baseColorTexture, de lado potencia de 2 hasta LADO.
 const tex=j.materials[0].pbrMetallicRoughness?.baseColorTexture
 assert.ok(tex,en('sin baseColorTexture'))
 const t=j.textures[tex.index],fuente=t.source??t.extensions?.EXT_texture_webp?.source,img=j.images[fuente]
 const vista=j.bufferViews[img.bufferView]
 const [ancho,alto]=lado(bin.subarray(vista.byteOffset||0,(vista.byteOffset||0)+vista.byteLength),img.mimeType)
 for(const l of [ancho,alto])assert.ok(l<=LADO&&(l&(l-1))===0,en('textura '+ancho+'×'+alto))
 // 5. Clips Idle y Walk sólo sobre los 17 joints, con Hips.translation cerca del reposo.
 const nombres=j.animations.map(a=>a.name).sort()
 assert.deepEqual(nombres,['Idle','Walk'],en('clips '+nombres))
 for(const a of j.animations){
  let trasladaHips=false
  for(const c of a.channels){
   assert.ok(joints.includes(c.target.node),en(a.name+' anima un nodo que no es hueso'))
   assert.ok(['rotation','translation'].includes(c.target.path),en(a.name+' '+c.target.path))
   if(c.target.path==='translation'){
    assert.equal(j.nodes[c.target.node].name,'Hips',en(a.name+' traslada otro hueso'))
    trasladaHips=true
    const s=a.samplers[c.sampler],y=accesor(j,bin,s.output).arr
    if(a.name==='Idle')assert.ok(Math.abs(y[1]/hueso.Hips[1]-1)<.03,en('Idle Hips.y '+y[1].toFixed(3)+' contra reposo '+hueso.Hips[1]))
   }
  }
  assert.ok(trasladaHips,en(a.name+' sin Hips.translation'))
  const dur=Math.max(...a.channels.map(c=>j.accessors[a.samplers[c.sampler].input].max[0]))
  assert.ok(a.name==='Idle'?dur>2&&dur<6:dur>.8&&dur<1.5,en(a.name+' dura '+dur))
 }
 // Peso del archivo.
 assert.equal(comprimido[0],31,en('sin gzip'))
 assert.ok(comprimido.length<=BYTES,en(comprimido.length+' bytes'))
 // El loader del juego lo arma: una SkinnedMesh con los 17 huesos y clips ligados por nombre.
 const g=await new GLTFLoader().parseAsync(datos.buffer.slice(datos.byteOffset,datos.byteOffset+datos.byteLength),'')
 const mallas=[];g.scene.traverse(o=>{if(o.isSkinnedMesh)mallas.push(o)})
 assert.equal(mallas.length,1,en('SkinnedMesh'))
 assert.deepEqual(mallas[0].skeleton.bones.map(b=>b.name),ESQUELETO.map(e=>e[0]),en('huesos cargados'))
 assert.ok(mallas[0].material.map,en('material sin mapa'))
 for(const c of g.animations)for(const p of c.tracks)assert.ok(g.scene.getObjectByName(p.name.split('.')[0]),en('pista suelta '+p.name))
 tabla.push({clave,tipo:x.tipo,triangulos,vertices,KB:Math.round(comprimido.length/1024),textura:ancho+'×'+alto,alto:+maxY.toFixed(2)})
}
console.table(tabla)
// Peatones de barrio (source/personas/barrio.py): salen poco, no desplazan a los dos primeros de cada clase (los de celular),
// tienen nivel lejano y no son matones de las misiones.
const BARRIO={urbano01:0,urbano02:0,urbana01:1,calle01:0,calle02:1}
const matones=(await readFile(new URL('../dist/enemigos.js',import.meta.url),'utf8')).match(/const MATONES=\[[^\]]*\]/)[0]
for(const [clave,tipo] of Object.entries(BARRIO)){
 const i=realistas.filter(r=>r[1]===tipo).findIndex(r=>r[0]===clave)
 assert.ok(i>=2,clave+': va en realistas, clase '+tipo+', después de los dos primeros')
 assert.equal(realistas.find(r=>r[0]===clave)[2],1,clave+': peso 1')
 assert.ok(!matones.includes(clave),clave+': no es matón')
 assert.ok((await readFile(new URL('../dist/calle/'+clave+'.lejos.bin',import.meta.url))).length,clave+': sin nivel lejano')
}
