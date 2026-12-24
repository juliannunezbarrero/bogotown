// Vuelca la cabina del intermunicipal, con el conductor puesto, para dibujarla con el procesador (mirar.py):
//   node source/autos/ver_cabina.mjs <salida.json> [giro del timón -1..1]
// Como la GPU, no vuelca las caras del cuerpo que quedan de espaldas a los ojos.
//   uv run -q --with numba,numpy,pillow python -I source/autos/mirar.py <foto.jpg> <salida.json> dentro=-.62,2.37,-4.62,0,-2.6 ...
import {writeFile,readFile} from 'node:fs/promises'
import * as T from '../../dist/three.module.min.js'
const D=new URL('../../dist/',import.meta.url)
export async function preparar(persona='hombre20'){
 const nada=new Proxy(function(){},{get:(o,k)=>k===Symbol.toPrimitive?()=>0:nada,apply:()=>nada,set:()=>true})
 globalThis.document??={createElement:()=>({getContext:()=>nada})}
 globalThis.self??=globalThis
 globalThis.createImageBitmap=async()=>({width:4,height:4,close(){}})
 const leer=globalThis.fetch;globalThis.fetch=async(u,o)=>String(u).startsWith('file:')?new Response(await readFile(new URL(String(u).split('?')[0]))):leer(u,o)
 const {armar,cuerpo,OJO}=await import(new URL('cabinaBus.js',D)),{modeloPersona}=await import(new URL('modelosPersonas.js',D))
 return {T,armar,cuerpo,OJO,modelo:await modeloPersona(persona)}
}
if(import.meta.url==='file://'+process.argv[1]){
 const {armar,cuerpo,modelo,OJO}=await preparar(process.argv[4]),giro=1.35*+(process.argv[3]??0),{raiz,timon}=armar(T,{tono:0x2458a6}),c=cuerpo(T,modelo)
 timon.rotation.z=-giro;c.posar(-giro);raiz.add(c.g);raiz.updateMatrixWorld(true)
 const V=[],N=[],C=[],A=[],v=new T.Vector3(),n=new T.Vector3(),m=new T.Matrix4(),nm=new T.Matrix3(),ojo=new T.Vector3(...OJO);let tris=0
 raiz.traverse(o=>{
  if(!o.isMesh)return
  const {position:p,normal:nn,color:cc,uv}=o.geometry.attributes,ix=o.geometry.index?.array??Array.from({length:p.count},(_,i)=>i),base=o.material.color??new T.Color(1,1,1),piel=o.isSkinnedMesh,s=o.isSkinnedMesh&&o.geometry.attributes
  if(piel)o.skeleton.update()
  for(let k=0;k<(o.isInstancedMesh?o.count:1);k++){
   m.copy(o.matrixWorld);if(o.isInstancedMesh){const q=new T.Matrix4();o.getMatrixAt(k,q);m.multiply(q)}
   nm.getNormalMatrix(m);tris+=ix.length/3
   for(let t=0;t<ix.length;t+=3){
    if(piel){const [a,b,c]=[0,1,2].map(q=>o.getVertexPosition(ix[t+q],new T.Vector3()).applyMatrix4(m));if(b.sub(a).cross(c.sub(a)).dot(a.sub(ojo))>=0)continue}
    for(const i of [ix[t],ix[t+1],ix[t+2]]){
    if(piel){o.getVertexPosition(i,v)}else v.fromBufferAttribute(p,i)
    v.applyMatrix4(m);n.fromBufferAttribute(nn,i).applyMatrix3(nm).normalize();V.push(+v.x.toFixed(4),+v.y.toFixed(4),+v.z.toFixed(4));N.push(+n.x.toFixed(2),+n.y.toFixed(2),+n.z.toFixed(2))
    const mano=piel&&[7,10].some(h=>[0,1,2,3].some(q=>o.skeleton.bones[s.skinIndex.getComponent(i,q)]?.name===(h===7?'Hand_L':'Hand_R')&&s.skinWeight.getComponent(i,q)>.5))
    const r=piel?mano?[.42,.23,.15]:[.10,.075,.06]:cc?[cc.getX(i),cc.getY(i),cc.getZ(i)]:o.material.map?[.03,.03,.035]:[base.r,base.g,base.b];C.push(...r.map(q=>+q.toFixed(3)));A.push(cc?.itemSize===4?+cc.getW(i).toFixed(2):1)
   }}
  }
 })
 // Sin huesos la normal de la piel no vale: se calcula por cara en el dibujante.
 await writeFile(process.argv[2],JSON.stringify({V,N,C,A}));console.log('triángulos',tris,'cabeza',c.cabeza().toArray().map(q=>+q.toFixed(3)));process.exit(0)
}
