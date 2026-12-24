import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import * as T from '../dist/three.module.min.js'
import {mergeGeometries} from '../dist/BufferGeometryUtils.js'

const fuente=await readFile(new URL('../dist/vida.js',import.meta.url),'utf8')
const accesorios=Function('T','mergeGeometries',`
 const {PI}=Math,paleta=(a,s)=>a[s%a.length]
 // Plantilla de cada peatón (vida.js): q.modelo es la clase o una persona realista.
 const plantillas=new Map([0,1,2,3,'realista'].map(k=>[k,{realista:k==='realista'}])),plantillaDe=q=>q.modelo??=q.tipo
 ${fuente.slice(fuente.indexOf('const detalles=new Map'),fuente.indexOf('const {sin,cos,PI,atan2'))}
 mergeGeo=mergeGeometries
 return accesorios
`)(T,mergeGeometries)
const vistos=new Map()
for(let tipo=0;tipo<4;tipo++)for(let i=0;i<42;i++){
 const g=new T.Group()
 for(const nombre of ['Chest','Neck','Head']){
  const b=new T.Bone();b.name=nombre;g.add(b)
 }
 const q={tipo,g,cabeza:g.getObjectByName('Head'),id:i*8192+41,peinado:{x:1}}
 accesorios(q)
 const m=q.detalle
 assert.equal(g.children.reduce((s,b)=>s+b.children.length,0),m?1:0)
 if(!m)continue
 if(m.name==='capota')assert.equal(m.parent.name,'Neck')
 const id=tipo+m.name
 const copia={...q};accesorios(copia);assert.ok(copia.detalle.geometry===m.geometry)
 assert.ok(m.geometry.attributes.position.count>10)
 assert.ok(m.geometry.attributes.position.array.every(Number.isFinite))
 vistos.set(id,m.geometry)
}
// La persona realista no lleva accesorios generados (CONTRATO 5.2 E).
for(let tipo=0;tipo<4;tipo++){
 const g=new T.Group(),b=new T.Bone();b.name='Chest';g.add(b)
 const q={tipo,modelo:'realista',g,cabeza:b,id:tipo*8192+41,peinado:{x:1}}
 accesorios(q)
 assert.ok(!q.detalle&&!b.children.length&&q.peinado.x===1)
}
assert.ok(vistos.has('0capota')&&vistos.has('1capota')&&vistos.size>=30)
assert.notEqual(vistos.get('0capota').attributes.position.count,vistos.get('0bufanda').attributes.position.count)
console.log(vistos.size,'variantes comprobadas')
