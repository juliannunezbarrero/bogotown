import assert from 'node:assert/strict'
import {gunzipSync} from 'node:zlib'
import {readFile} from 'node:fs/promises'
import {preparar} from './prueba_carga.mjs'
import {dibujar,sustituye,murosInstitucionales,arboladoOnce,celdasArboleda,puertaPeatonal,andenEntrada,parqueo,solidos} from '../dist/arboledaSotileza.js'
globalThis.requestAnimationFrame=setImmediate
const {T,mats:materiales,limpiar,cargar}=await preparar()
const mats={env:null}
const dentro=([x,z],q)=>{let s=false;for(let i=0,j=q.length-1;i<q.length;j=i++){const [a,b]=q[i],[c,d]=q[j];if((b>z)!==(d>z)&&x<a+(c-a)*(z-b)/(d-b))s=!s}return s}
// Distancia de un punto al rectángulo de colisión (x, z, ancho, largo, giro).
const fuera=([x,z],[cx,cz,w,l,g],r)=>{
 const dx=x-cx,dz=z-cz,u=dx*Math.cos(g)+dz*Math.sin(g),v=-dx*Math.sin(g)+dz*Math.cos(g)
 return Math.abs(u)>w/2+r||Math.abs(v)>l/2+r
}
try{
 const {abrir}=await cargar('ciudad')
 const sustituidos=[]
 for(const id of celdasArboleda){
  const raw=JSON.parse(gunzipSync(await readFile(new URL(`../dist/ciudad/urbana/${id}.bin`,import.meta.url))))
  const datos=abrir(raw,id)
  sustituidos.push(...datos[1].filter(q=>sustituye(q[0],id)).map(q=>q[0]))
  // Ningún cuerpo nuevo invade los predios ni la calzada de la calle 128B.
  const calles=datos[0].filter(v=>v[2]==='Calle 128B')
  for(const [x,z] of solidos){
   for(const q of datos[1])assert.ok(!dentro([x,z],q[3]),`sólido dentro del predio ${q[0]}`)
   for(const v of calles)for(let i=1;i<v[3].length;i++){
    const [a,b]=[v[3][i-1],v[3][i]],l=Math.hypot(b[0]-a[0],b[1]-a[1]),t=Math.max(0,Math.min(1,((x-a[0])*(b[0]-a[0])+(z-a[1])*(b[1]-a[1]))/l/l))
    assert.ok(Math.hypot(x-a[0]-t*(b[0]-a[0]),z-a[1]-t*(b[1]-a[1]))>4,'sólido sobre la calzada')
   }
  }
  const arboles=datos[3].length
  arboladoOnce(id,datos)
  assert.ok(datos[3].length>=arboles-3)
  for(const n of [0,1,2]){
   let caras=0,varillas=0,cajas=0,rotulo=0,cristal=0,ventanas=0
   const batch={
    box(m,c,x,y,z,w,h,d,a){assert.ok([x,y,z,w,h,d,a].every(Number.isFinite));cajas++},
    face(m,p,c,uv){
     assert.ok(p.flat().every(Number.isFinite));assert.equal(uv.length,p.length*2);caras++
     if(m==='letreroArboleda')rotulo++
     if(m==='vidrioArboleda')cristal++
     if(m==='glass'&&uv[1]===-1024)ventanas++
    },
    rod(m,c,a,b){assert.ok([...a,...b].every(Number.isFinite));assert.ok(Math.hypot(...a.map((v,i)=>v-b[i]))>1e-6);varillas++}
   }
   for(const _ of dibujar(batch,{id},n,datos,()=>0,T,mats)){}
   assert.ok(caras>200,`${id} n=${n}: ${caras} caras`)
   // Las ventanas usan el vidrio con habitación interior del motor.
   assert.ok(ventanas>200,`${id} n=${n}: ${ventanas} ventanas`)
   if(id==='-16_-11'){
    assert.ok(cajas>40)
    // Placa y número del atlas; ventanal y puerta transparentes.
    assert.equal(rotulo,2);assert.equal(cristal,2)
   }
  }
 }
 assert.deepEqual(sustituidos.sort(),[2211649037,2211649038,2212144694])
 // La puerta, el andén y el parqueo quedan libres de colisiones.
 const rects=[];for(const id of celdasArboleda)murosInstitucionales(id,(...r)=>rects.push(r))
 assert.equal(rects.length,solidos.length)
 for(const q of [andenEntrada,puertaPeatonal,parqueo])assert.ok(rects.every(r=>fuera(q,r,.3)),`punto bloqueado ${q}`)
 // El atlas se crea una sola vez sobre el mapa de materiales.
 assert.ok(mats.letreroArboleda?.map&&mats.vidrioArboleda?.transparent)
 void materiales
 console.log('Arboleda de Sotileza: tres torres, portería, colisiones y rótulo válidos en tres niveles')
}finally{limpiar()}
