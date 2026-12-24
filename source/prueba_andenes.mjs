// node source/prueba_andenes.mjs [--todo]
import {readdirSync,readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import assert from 'node:assert/strict'
import {preparar} from './prueba_carga.mjs'
import {calles} from '../dist/corredoresDatos.js'
import {perfilCorredor,ejesAnden,acabadoAnden,sendaCaracas} from '../dist/corredores.js'
import {ejeMetro} from '../dist/metroDatos.js'
import {variarSuelos} from '../dist/suelos.js'

const vias=new Set()
for(const [nombres,eje,desde,hasta,,izq,der,guia] of calles){
 for(const lado of [izq,der])assert.ok(Number.isInteger(lado)&&lado>=0&&lado<5)
 assert.equal(typeof guia,'boolean')
 const m=(desde+hasta)/2,vertical=eje==='z'
 const r=vertical?[[0,m-10],[0,m+10]]:[[m-10,0],[m+10,0]]
 for(const nombre of nombres){
  vias.add(nombre)
  // Invertir la calzada no puede cambiar el lado del andén.
  for(const linea of [r,r.slice().reverse()]){
   const ejes=ejesAnden([[360,1,nombre,linea]])
   for(const lado of [1,-1]){
    const x=vertical?-3.6*lado:m,z=vertical?m:3.6*lado
    const u=vertical?0:lado,v=vertical?lado:0
    const p=acabadoAnden(ejes,x,z,u,v)
    assert.equal(p?.tipo,lado===1?izq:der,nombre+' '+m)
    assert.equal(p.guia,guia)
    assert.equal(acabadoAnden(ejes,x,z,-u,-v),undefined)
    assert.equal(acabadoAnden(ejes,x,z,-v,u),undefined)
   }
  }
 }
}
// Separador estrecho de la 85 junto a la Séptima.
const doble=ejesAnden([876.4,884.2].map(z=>[360,1,'Avenida Calle 85',[[1152,z],[1182,z]]]))
for(const [z,u,guia] of [[872.8,-1,true],[880,1,false],[880.6,-1,false],[887.8,1,true]]){
 assert.equal(acabadoAnden(doble,1167,z,u,0)?.guia,guia)
}
assert.equal(ejesAnden([[360,1,'Calle ajena',[[0,0],[1,1]]]]).length,0)
assert.equal(sendaCaracas(ejeMetro,108.65,2785,0,1),undefined)
assert.ok(sendaCaracas(ejeMetro,89,2740,0,-1))
assert.equal(sendaCaracas(ejeMetro,89,2740,1,0),undefined)

// Contar las caras de las mallas finales y revisar el canal de cada
// triángulo. Una unión mal compartida interpolaría dos materiales.
const sectores=new Set(['3_11','5_4','0_9','0_10','-2_1','-5_6','-1_-3','-11_3','2_4','0_0','-8_8'])
const todo=process.argv.includes('--todo')
const frentes=new Set(),hitos=new Set(),rasgos=new Set()
const fuentes={}
if(todo){
 const dist=new URL('../dist/',import.meta.url)
 for(const f of readdirSync(new URL('ciudad/',dist))){
  if(!/^-?\d+_-?\d+\.bin$/.test(f))continue
  const [red,predios]=JSON.parse(gunzipSync(readFileSync(new URL('ciudad/'+f,dist))))
  if(red.some(v=>vias.has(v[2]))||predios.some(([id])=>perfilCorredor(id))||
     /^(0|-1)_(6|7|8|9|10|11)\./.test(f))sectores.add(f.slice(0,-4))
 }
 // Contar únicamente los perfiles que llegan al generador. Los edificios
 // protegidos y las tiendas especializadas se resuelven antes.
 globalThis.registrarRelieve=(id,ficha)=>{
  frentes.add(id)
  if(ficha.hito)hitos.add(id)
  if(ficha.rasgo)rasgos.add(id)
 }
 fuentes.corredores=readFileSync(new URL('corredores.js',dist),'utf8').replace(
  'if(L<3.2)return','if(L<3.2)return;globalThis.registrarRelieve(id,p)')
}
const {mats,construirSector,limpiar,T}=await preparar(true,null,fuentes)
try{
 const observado=new Set(),materiales=new Set()
 let placas=0,guia=0,biseles=0,coronas=0
 for(const id of sectores){
  const g=await construirSector(id,2)
  for(const o of g.children){
   const geo=o.geometry
   if(o.material===mats.paving){
    const uv=geo.getAttribute('uv'),indices=geo.index.array
    for(let k=0;k<indices.length;k+=3){
     const t=[0,1,2].map(i=>uv.getY(indices[k+i]))
     if(t.some(v=>v< -12288)){
      const cotas=t.map(v=>(v+12289)*1.42)
      const bisel=cotas.some(d=>d<0)
      const limites=bisel?[-.02,.016]:[.016,.202]
      for(const d of limites)assert.ok(cotas.some(a=>Math.abs(a-d)<.001),id+' '+cotas)
      assert.ok(cotas.every(a=>limites.some(d=>Math.abs(a-d)<.001)),id+' '+cotas)
      if(bisel)biseles++
      else coronas++
      continue
     }
     if(t.every(v=>v<12288))continue
     const canal=Math.floor(t[0])-12288
     assert.ok(canal>=0&&canal<10&&t.every(v=>Math.floor(v)===12288+canal),id+' '+t)
     if(canal>=5)guia++
     materiales.add(canal%5);observado.add(id);placas++
    }
   }
   geo.dispose()
  }
 }
 for(const id of ['3_11','5_4','0_10','-11_3','2_4'])assert.ok(observado.has(id),'Falta pavimento en '+id)
 assert.ok(biseles>0&&coronas>0)
 assert.ok(!observado.has('-8_8')&&materiales.size>=3)
 const prueba={paving:{onBeforeCompile(){}},grass:{onBeforeCompile(){}}}
 variarSuelos(prueba,new T.Texture(),T.ShaderChunk)
 for(const [k,m] of Object.entries(prueba)){
  const s={uniforms:{},fragmentShader:T.ShaderLib.phong.fragmentShader}
  m.onBeforeCompile(s)
  assert.equal(s.fragmentShader.includes('if(vMapUv.y>=12288.)'),k==='paving')
 }
 if(todo){
  assert.ok(guia>0&&materiales.size===5)
  assert.ok(frentes.size>1000&&hitos.has(596096139)&&rasgos.has(558671987))
  console.log({frentes:frentes.size,hitos:hitos.size,rasgos:rasgos.size})
 }
 console.log({tramos:calles.length,vias:vias.size,sectores:sectores.size,conPavimento:observado.size,
  materiales:[...materiales],triangulos:placas,guia,biseles,coronas})
}finally{
 if(todo)delete globalThis.registrarRelieve
 await limpiar()
}
