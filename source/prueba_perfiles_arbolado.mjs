// node source/prueba_perfiles_arbolado.mjs
import assert from 'node:assert/strict'
import {registerHooks} from 'node:module'

const urlRender=new URL('../dist/render.js',import.meta.url)
registerHooks({load(url,opciones,cargar){
 if(url!==urlRender.href)return cargar(url,opciones)
 return {format:'module',shortCircuit:true,source:`
  export const mats={follaje:{}}
  export const T={},addMat=()=>{},mobile=false
 `}
}})
const {arborizacion}=await import('../dist/arborizacion.js')

function medir(perfil,tipo,nivel){
 let anchura=0,base=Infinity,cima=0,ramas=0,hojas=0
 const colores=new Set(),corteza=new Set(),franjas=new Set(),cartas=new Set()
 const b={
  face(m,p,c,uv){
   assert.ok(p.flat().every(Number.isFinite))
   if(m==='trunk'){
    assert.ok(uv.every(Number.isFinite))
    franjas.add(Math.floor(uv.filter((_,i)=>!(i%2)).reduce((a,b)=>a+b,0)/p.length))
    ramas+=p.length-2
    for(const color of Array.isArray(c)?c:[c])corteza.add(color)
   }
   if(m!=='follaje')return
   assert.ok(uv.every(v=>v>=0&&v<=1))
   cartas.add(Math.round(1024*Math.min(uv[0],uv[2])))
   hojas+=p.length-2
   for(const color of Array.isArray(c)?c:[c])colores.add(color)
   for(const [x,y,z] of p){
    anchura=Math.max(anchura,Math.hypot(x,z))
    base=Math.min(base,y);cima=Math.max(cima,y)
   }
  },
  rod(m,color,_a,e,_r,_s,n,franja=0){
   assert.ok(e.every(Number.isFinite))
   if(m==='trunk'){ramas+=2*n;corteza.add(color);franjas.add(franja)}
  }
 }
 const pasos=arborizacion(b,[[],[],[],[[0,0,24,tipo,perfil]],[],[]],nivel,true)
 while(!pasos.next().done){}
 assert.ok(cima>19&&cima<=24&&ramas>0&&hojas>0&&base>0,JSON.stringify({perfil,nivel,anchura,base,cima}))
 assert.ok(hojas<=56&&ramas<=155,JSON.stringify({perfil,nivel,hojas,ramas}))
 return {anchura,base,cima,ramas,hojas,franjas:[...franjas],cartas:[...cartas],colores:[...colores],corteza:[...corteza]}
}

const variantes=[[1,4],[2,4],[3,4],[4,5],[5,5],[6,5],[7,3],[8,5],[9,3],[10,3],
 [11,3],[12,3],[13,7],[14,7],[15,7],[16,6],[17,6],[18,3],[19,3],[20,3],[21,3],[22,3],[23,3]]
for(const nivel of [0,1,2]){
 const formas=variantes.map(([perfil,tipo])=>medir(perfil,tipo,nivel))
 for(const [indice,franja,carta] of [[1,1,516],[2,2,686],[9,1,852],[12,2,520],[15,3,null]]){
  assert.deepEqual(formas[indice].franjas,[franja])
  if(carta!==null)assert.deepEqual(formas[indice].cartas,[carta])
 }
 assert.ok(new Set(formas.map(f=>f.colores.join(' '))).size>=15)
 assert.ok(new Set(formas.map(f=>f.corteza.join(' '))).size>=14)
 assert.ok(formas[4].anchura>formas[1].anchura*1.35,'El caucho abre la copa frente al eucalipto')
 assert.ok(formas[1].base>formas[2].base,'El eucalipto despeja el fuste frente al sauce')
 assert.ok(formas[12].anchura<formas[3].anchura*.69,'El ciprés se reconoce incluso a distancia')
}
console.log(`${variantes.length} perfiles distintos, copa y corteza con tres niveles de detalle y límites de triángulos.`)
