import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import * as THREE from '../dist/three.module.min.js'
import {hueco94,hundido,offset94,permite94} from '../dist/hundido.js'
import {plano94} from '../dist/ramales94.js'
import {altura,cargarPagina} from '../dist/relieve.js'

globalThis.fetch=async path=>new Response(await readFile(new URL('../dist/'+path,import.meta.url)))
globalThis.requestAnimationFrame=setImmediate
await Promise.all([cargarPagina(-768,-115),cargarPagina(0,-115),cargarPagina(-768,-883),cargarPagina(0,-883)])
const scene=new THREE.Scene()
await hundido(THREE,scene,altura).preparar(-420,-280)
const {children}=scene.children[0]
const asfalto=children.find(m=>m.name==='asfalto')
const ray=new THREE.Raycaster(new THREE.Vector3(),new THREE.Vector3(0,-1,0))
function niveles(x,z){
 ray.ray.origin.set(x,altura(x,z)+20,z)
 return ray.intersectObject(asfalto).map(c=>c.point.y-altura(x,z))
}
const ancho=n=>Math.max(2.38,n*1.58+.44)

// Tableros norte de Diagonal 92, retorno de la 19 e inicio del ramal a la 19.
for(const [x,z,dx,dz,carriles] of [
 [-261.844,-524.002,-33.4,51.29,3],[-271.598,-551.834,5.78,-2.02,1],
 [-370.100,-313.342,33.85,-40.62,1]
]){
 assert.ok(hueco94(x,z))
 assert.ok(permite94(x,z,0,0))
 assert.equal(offset94(x,z,0,0),0)
 const debajo=offset94(x,z,0,-5.8)
 assert.ok(debajo<-3)
 assert.ok(niveles(x,z).some(h=>Math.abs(h-(.185+debajo))<.03))
 const d=Math.hypot(dx,dz)
 for(const lado of [-.86,0,.86]){
  const a=ancho(carriles)*lado
  assert.ok(niveles(x+dz/d*a,z-dx/d*a).some(h=>Math.abs(h-.185)<.025),
   `Falta calzada superior en (${x}, ${z}), lado ${lado}`)
 }
}

function segmento(a,b){
 const dx=b[0]-a[0],dz=b[1]-a[1],d=Math.hypot(dx,dz)
 return {x:a[0],z:a[1],u:dx/d,v:dz/d,d}
}
function proyectar(p,s){
 const t=Math.min(s.d,Math.max(0,(p.x-s.x)*s.u+(p.z-s.z)*s.v))
 return (p.x-s.x-t*s.u)**2+(p.z-s.z-t*s.v)**2
}
const pos=children.find(m=>m.name==='flechas').geometry.attributes.position
const flechas=[]
for(let i=6;i<pos.count;i+=9){
 const a=new THREE.Vector2(pos.getX(i),pos.getZ(i))
 const b=new THREE.Vector2(pos.getX(i+1),pos.getZ(i+1))
 const c=new THREE.Vector2(pos.getX(i+2),pos.getZ(i+2))
 const puntas=[[a,b,c],[b,c,a],[c,a,b]]
 const diferencia=([p,q,r])=>Math.abs(p.distanceTo(q)-p.distanceTo(r))
 const [punta,izquierda,derecha]=puntas.sort((p,q)=>diferencia(p)-diferencia(q))[0]
 const base=izquierda.clone().lerp(derecha,.5)
 const rumbo=punta.clone().sub(base).normalize()
 flechas.push({x:base.x,z:base.y,u:rumbo.x,v:rumbo.y})
}

const direcciones=[1,-1,-1,1,-1,1,1,1,-1,-1]
for(const [i,[x,z]] of plano94.bocas.entries()){
 const [n,,eje,sentido]=plano94.rasantes.at(i-plano94.bocas.length)
 assert.equal(sentido,direcciones[i])
 const {u,v}=segmento(eje.at(-2),eje.at(-1))
 // La sección queda abierta en todo el ancho, sin una cuneta atravesada.
 for(const lado of [-.84,0,.84]){
  const a=ancho(n)*lado
  const alturas=niveles(x-u*.22-v*a,z-v*.22+u*a)
  assert.ok(alturas.some(h=>Math.abs(h-.185)<.02),
   `Falta asfalto a ras en la boca ${i}, lado ${lado} (${alturas})`)
  assert.equal(hueco94(x+u*.22-v*a,z+v*.22+u*a),false,`Recorte fuera de la boca ${i}, lado ${lado}`)
 }
 const tramos=eje.slice(1).map((b,j)=>segmento(eje[j],b))
 const marcas=flechas.filter(f=>tramos.some(s=>proyectar(f,s)<ancho(n)**2))
 assert.ok(marcas.length>=n,`Faltan flechas en la boca ${i}`)
 for(const f of marcas){
  const s=tramos.reduce((p,q)=>proyectar(f,p)<proyectar(f,q)?p:q)
  assert.ok(sentido*(s.u*f.u+s.v*f.v)>.94,`Flecha invertida en la boca ${i}`)
 }
}
const centro=[-418,-280]
const anillo=plano94.rasantes.filter(([,gira])=>gira)
for(const [,,eje] of anillo){
 const tramos=eje.slice(1).map((p,i)=>segmento(eje[i],p))
 const marcas=flechas.filter(f=>tramos.some(s=>proyectar(f,s)<2.1**2))
 assert.ok(marcas.length>0,`Falta señalización en el arco de ${eje[0].slice(0,2)}`)
 for(const f of marcas){
  assert.ok((f.x-centro[0])*f.v-(f.z-centro[1])*f.u<0,
   'La flecha de la glorieta debe apuntar en sentido antihorario')
 }
}
console.log(`${plano94.bocas.length} bocas continuas, ${flechas.length} flechas y tres cruces a dos niveles`)
