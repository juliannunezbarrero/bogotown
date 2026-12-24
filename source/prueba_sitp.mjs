import assert from 'node:assert/strict'
import {preparar} from './prueba_carga.mjs'

const {T,mats,cargar,construirSector,limpiar}=await preparar()
try{
 const {altura}=await cargar('relieve')
 const cerca=(x,z)=>x>551&&x<559&&z>1039&&z<1046
 function piezas(grupo,material){
  const caras=[]
  for(const malla of grupo.children){
   if(malla.material!==material)continue
   assert.equal(malla.castShadow,false)
   const puntos=malla.geometry.attributes.position,indices=malla.geometry.index
   for(let j=0;j<indices.count;j+=3){
    const cara=[j,j+1,j+2].map(i=>new T.Vector3().fromBufferAttribute(puntos,indices.getX(i)))
    if(cara.every(p=>cerca(p.x,p.z)))caras.push(cara)
   }
  }
  return caras
 }

 const lejano=await construirSector('2_5',1)
 assert.equal(piezas(lejano,mats.senalSitp).length,4,'La placa se lee por ambas caras')
 assert.equal(piezas(lejano,mats.vidrioSitp).length,0,'Sin mamparas en LOD 1')

 const cercano=await construirSector('2_5',2)
 const placas=piezas(cercano,mats.senalSitp),vidrios=piezas(cercano,mats.vidrioSitp)
 assert.equal(placas.length,6,'Placa bilateral y rótulo de alero')
 assert.equal(vidrios.length,4,'Dos paños de vidrio en LOD 2')
 assert.ok(vidrios.flat().every(p=>p.x<555.35),'El refugio queda en la plazoleta')
 assert.ok(placas.slice(0,4).flat().every(p=>p.x>558.2),'El poste queda junto al bordillo')

 const rayos=new T.Raycaster(),direccion=new T.Vector3(-.0925,0,.9957).normalize()
 const posibleChoque=cercano.children.filter(o=>o.material===mats.solid||o.material===mats.vidrioSitp)
 rayos.far=4.6
 for(const a of [-.33,0,.33])for(const alto of [.57,1.16,1.7]){
  const x=557.45+a,z=1040.1
  rayos.set(new T.Vector3(x,altura(x,z)+alto,z),direccion)
  assert.equal(rayos.intersectObjects(posibleChoque,false).length,0,'Guía cuyo recorrido queda despejado')
 }
 console.log('SITP · dos niveles de detalle, placa bilateral, dos paños y nueve rayos libres junto a la guía.')
}finally{
 await limpiar()
}
