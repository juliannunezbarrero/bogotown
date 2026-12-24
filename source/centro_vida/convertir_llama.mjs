// node source/centro_vida/convertir_llama.mjs [original.glb]
// Reduce la llama de Objaverse (enteraya, CC BY 4.0) a dist/llama.json:
// una sola malla en metros, mirando a +z, con las patas en y=0 y una
// etiqueta por vértice: 0 lana del cuerpo, 1 cuello, cabeza y patas.
// El original queda fuera del repositorio en ~/bogotown-mallas/centro-vida/.
import {readFile,writeFile} from 'node:fs/promises'
import {homedir} from 'node:os'
import * as T from '../../dist/three.module.min.js'
import {GLTFLoader} from '../../dist/GLTFLoader.js'
const origen=process.argv[2]??homedir()+'/bogotown-mallas/centro-vida/objaverse/18260e48162e460b8b1afad157f19366.glb'
const b=await readFile(origen)
const g=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),'')
g.scene.updateMatrixWorld(true)
const pos=[],parte=[],idx=[]
g.scene.traverse(o=>{
 if(!o.isMesh)return
 const geo=o.geometry.clone().applyMatrix4(o.matrixWorld),p=geo.attributes.position,base=pos.length/3
 const lana=o.material.color.r<.5
 for(let i=0;i<p.count;i++){pos.push(p.getX(i),p.getY(i),p.getZ(i));parte.push(lana?0:1)}
 const ind=geo.index?geo.index.array:[...Array(p.count).keys()]
 for(const k of ind)idx.push(base+k)
})
// Caja, orientación (la cabeza hacia +z) y escala: 1,75 m hasta las orejas.
const caja=new T.Box3().setFromArray(pos),tam=caja.getSize(new T.Vector3())
console.log('caja original',tam.toArray().map(v=>v.toFixed(3)))
// Eje largo horizontal: x o z. El lado con los vértices más altos es la cabeza.
const largoX=tam.x>tam.z
let cabeza=0,peso=0
for(let i=0;i<pos.length;i+=3)if(pos[i+1]>caja.min.y+tam.y*.8){cabeza+=largoX?pos[i]:pos[i+2];peso++}
cabeza/=peso
const centro=caja.getCenter(new T.Vector3()),signo=Math.sign(cabeza-(largoX?centro.x:centro.z))
const escala=1.75/tam.y,salida=[]
for(let i=0;i<pos.length;i+=3){
 let x=pos[i]-centro.x,y=pos[i+1]-caja.min.y,z=pos[i+2]-centro.z
 // Llevar el eje largo a z con la cabeza en +z.
 if(largoX)[x,z]=[-z*signo,x*signo];else{x*=signo;z*=signo}
 salida.push(Math.round(x*escala*1000),Math.round(y*escala*1000),Math.round(z*escala*1000))
}
const fin=new T.Box3().setFromArray(salida.map(v=>v/1000))
console.log('caja final',fin.min.toArray().map(v=>v.toFixed(2)),fin.max.toArray().map(v=>v.toFixed(2)),'tri',idx.length/3,'vert',salida.length/3)
await writeFile(new URL('../../dist/llama.json',import.meta.url),JSON.stringify({
 credito:'"llama_lowpoly" de enteraya (https://sketchfab.com/3d-models/llama-lowpoly-18260e48162e460b8b1afad157f19366), CC BY 4.0',
 p:salida,l:parte,i:idx}))
