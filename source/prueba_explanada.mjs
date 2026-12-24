import assert from 'node:assert/strict'
import {explanada93} from '../dist/explanada93.js'
const obstaculos=[],caras=[],cajas=[]
explanada93({circle:(...p)=>obstaculos.push(p),pad:()=>{},b:{
 box:(...p)=>cajas.push(p),rod:()=>{},face:(m,p,c,uv)=>caras.push({m,p,uv})
}})
for(const {m,p,uv} of caras){
 assert.ok(p.flat().every(Number.isFinite)&&uv.length===8&&uv.every(Number.isFinite))
 if(m==='ash')continue
 const [a,b,c]=p
 assert.ok((b[2]-a[2])*(c[0]-a[0])>(b[0]-a[0])*(c[2]-a[2]))
 for(const [x,,z] of p)assert.ok(Math.abs(z-2.8-(x-128)*.05255)>4)
}
for(const [x,z,r] of obstaculos)assert.ok(Math.abs(z-2.8-(x-128)*.05255)-r>4)
assert.equal(obstaculos.length,21)
assert.ok(cajas.length<80&&caras.length<120)
console.log({caras:caras.length,cajas:cajas.length,colisiones:obstaculos.length})
