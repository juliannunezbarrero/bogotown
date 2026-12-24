// Triángulos de cada celda armada, [lejos, media, cerca], para comparar antes y después.
//   node source/norteOriental/pesos.mjs celda ... [--base]   con --base los guarda en base.json (sólo lo que no esté)
import {readFileSync,writeFileSync,existsSync} from 'node:fs'
globalThis.createImageBitmap??=async()=>({width:2048,height:512,close(){}})
globalThis.OffscreenCanvas??=class{getContext(){return {drawImage(){},getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)})}}}
const {preparar}=await import('../prueba_carga.mjs'),{construirSector,mats,T}=await preparar(false)
const F=new URL('base.json',import.meta.url),base=existsSync(F)?JSON.parse(readFileSync(F)):{}
mats.estanque=new T.MeshBasicMaterial()
const celdas=process.argv.slice(2).filter(a=>a[1]!=='-'),guardar=process.argv.includes('--base')
for(const id of celdas){
 const v=[]
 for(const n of [0,1,2])try{let c=0;(await construirSector(id,n)).traverse(o=>{if(o.isMesh){const g=o.geometry;c+=(g.index?g.index.count:g.attributes.position?.count??0)/3*(o.isInstancedMesh?o.count:1)}});v.push(Math.round(c))}catch(e){v.push(0);if(!n)console.log(id,String(e.message).split('\n')[0].slice(0,190))}
 const a=base[id];console.log(id,a?a.join('/')+' → ':'',v.join('/'),a?v.map((x,i)=>a[i]?((x/a[i]-1)*100).toFixed(1)+' %':'nueva').join(' '):'')
 if(guardar&&!a)base[id]=v
}
if(guardar)writeFileSync(F,JSON.stringify(base).replaceAll('],','],\n')+'\n')
process.exit(0)
