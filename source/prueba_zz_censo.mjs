import {readFile} from 'node:fs/promises'
import {preparar} from './prueba_carga.mjs'
const render=await readFile(new URL('../dist/render.js',import.meta.url),'utf8')
const real=render.slice(render.indexOf('export class Batch'),render.indexOf('export function lighting')),D={},t={A:0,B:0}
const P={A:await preparar(false,real.replace('yield* Batch.unir(o)',';')),B:await preparar(false,real)}
try{for(let v=0;v<4;v++)for(const [id,n] of [['0_0',2],['3_2',2],['2_0',1],['3_2',0]])for(const l of v%2?['B','A']:['A','B']){
 const {mats,construirSector}=P[l],a=process.cpuUsage(),g=await construirSector(id,n),u=process.cpuUsage(a);if(v>1)t[l]+=(u.user+u.system)/1000
 if(v)continue
 const nom=new Map(Object.entries(mats).map(([k,m])=>[m,k]))
 for(const o of g.children)if(o.isMesh&&!o.isInstancedMesh){const d=D[nom.get(o.material)??'?']??={A:0,B:0,q:0}
  const c=o.geometry.attributes.position.count;d[l]+=c
  if(l==='B'){const s=new Set(),at=Object.values(o.geometry.attributes).map(a=>[(a.data??a).array,a.data?.stride??a.itemSize]);for(let i=0;i<c;i++)s.add(at.map(([a,k])=>a.subarray(i*k,i*k+k).join()).join('|'));d.q+=s.size}}
}}finally{for(const p of Object.values(P))await p.limpiar()}
console.log('CPU ms sin',Math.round(t.A),'con',Math.round(t.B))
let s={A:0,B:0,q:0};for(const d of Object.values(D))for(const k in s)s[k]+=d[k]
console.log('total',s);for(const [k,d] of Object.entries(D).sort((a,b)=>b[1].A-a[1].A).slice(0,28))console.log(k.padEnd(22),d.A,'une',(d.B/d.A).toFixed(2),'posible',(d.q/d.A).toFixed(2))
