import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {frente93Amarilla} from '../dist/frente93Amarilla.js'

const alturas={17001:3.25,19007:3.01,19008:3.01,19009:3.25}
const [predios]=JSON.parse(await readFile(new URL('../dist/barrio.json',import.meta.url)))
const intervenidos=new Map()
const materiales=new Map(),avisos=[]
const retornos=new Set()
const paños19007=new Map()
let triangulos=0
const suma=(mat,n)=>{materiales.set(mat,(materiales.get(mat)||0)+n);triangulos+=n}
for(const [id,lo,hi,ring] of predios){
 for(let i=0;i<ring.length;i++){
  const [x,z]=ring[i],[X,Z]=ring[(i+1)%ring.length]
  const L=Math.hypot(X-x,Z-z),u=(X-x)/L,v=(Z-z)/L
  const ang=Math.atan2(v,u),midX=(x+X)/2,midZ=(z+Z)/2
  const P=(s,y,o)=>[x+u*s+v*o,y,z+v*s-u*o]
  const Y=f=>f?f*(alturas[id]??3.01)+.9:.11
  const antes=triangulos
  const caras=new Set()
  const caras19007=[]
  const b={face(mat,puntos,color){
   assert.equal(puntos.length,4)
   for(const p of puntos)assert.ok(p.every(Number.isFinite))
   const clave=puntos.map(p=>p.map(n=>n.toFixed(5)).join(',')).sort().join('/')
   assert.ok(!caras.has(clave),`cara superpuesta en ${id} ${lo} ${i}`)
   caras.add(clave)
   if(id===19007)caras19007.push({mat,puntos,color})
   suma(mat,2)
  }}
  const face=(mat,c,s,y,w,h,o)=>{
   assert.ok(s>=0&&s+w<=L+1e-9&&w>0&&h>0)
   b.face(mat,[P(s,y,o),P(s,y+h,o),P(s+w,y+h,o),P(s+w,y,o)],c)
  }
  const box=(c,s,y,o,w,h,d,mat='solid')=>{
   assert.ok(s-w/2>=0&&s+w/2<=L&&[y,o,w,h,d].every(Number.isFinite)&&w>0&&h>0&&d>0)
   suma(mat,12)
  }
  const sign=(t,bg,fg,x,y,z,w,h)=>{if(id===19007)avisos.push(t);assert.ok(t&&w>0&&h>0);suma('rótulo',2)}
  if(frente93Amarilla({id,lo,hi,L,ang,midX,midZ,Y,P,face,box,b,sign})){
   assert.ok(x>=104&&x<=175&&X>=104&&X<=175)
   if(id===19007){
    if(u>.96&&midZ<24)paños19007.set(lo?'calle':'acceso',{caras:caras19007,x,z,u,v,L})
    if(v<-.96&&midZ<23)paños19007.set(lo?'avenida':'local',{caras:caras19007})
    assert.ok(u>.96&&midZ<24||v<-.96&&L>8&&(lo>0||midZ<23))
   }else if(id===17001&&Math.abs(u)<.08){
    assert.ok(midX>139&&midX<171&&z> -24&&z< -12&&Z> -24&&Z< -12)
    retornos.add(`${lo}:${i}`)
   }else assert.ok(id===17001?v*v<.08&&u<0&&z> -24&&z< -12:v*v<.08&&u>0&&z>14&&z<24)
   assert.ok(triangulos>antes)
   intervenidos.set(id,(intervenidos.get(id)||0)+1)
  }else assert.equal(triangulos,antes)
 }
}
assert.equal(retornos.size,10)
assert.deepEqual(Object.fromEntries(intervenidos),{17001:28,19007:5,19008:1,19009:3})
assert.equal(paños19007.size,4)
assert.deepEqual(avisos,['FÍGARO'])
const huellas=paños19007.get('local').caras.filter(f=>f.color===0x928d83)
assert.equal(huellas.length,5)
for(const [k,{puntos}] of huellas.entries()){
 const [a,b]=puntos
 assert.ok(puntos.every(p=>Math.abs(p[1]-(.422+k*.132))<1e-6))
 assert.ok(Math.abs(Math.hypot(a[0]-b[0],a[2]-b[2])-(k===4?1.08:.31))<1e-6)
}
const colorEn=(paño,color)=>paños19007.get(paño).caras.some(cara=>cara.color===color)
assert.ok(colorEn('calle',0xc4c6c3)&&!colorEn('calle',0x34383b))
assert.ok(colorEn('avenida',0x34383b)&&colorEn('avenida',0xe5e6e0))
assert.ok(colorEn('local',0x976648)&&colorEn('acceso',0x976648))
const {caras:acceso,x,z,u,v,L}=paños19007.get('acceso')
const haciaFuera=([X,,Z])=>(X-x)*v-(Z-z)*u
const haciaEste=([X,,Z])=>(X-x)*u+(Z-z)*v
const jardin=acceso.filter(({color})=>[0x95958b,0x56523e,0x6f7d43,0x515f3b].includes(color))
assert.ok(jardin.length>20&&jardin.some(({puntos})=>puntos.some(([,y])=>y>1.8)))
for(const {puntos} of jardin)for(const p of puntos){
 assert.ok(haciaFuera(p)<0&&haciaFuera(p)>-1.5)
 assert.ok(haciaEste(p)>L*.35&&haciaEste(p)<L*.68)
}
const rampa=acceso.find(cara=>cara.color===0x858580).puntos
assert.ok(haciaFuera(rampa[0])<0&&haciaFuera(rampa[1])<-2&&rampa[0][1]>rampa[1][1])
assert.ok(rampa.every(p=>haciaEste(p)>L*.68))
assert.ok(materiales.get('glass')>100&&materiales.get('cement')>200)
assert.ok(triangulos<4200,triangulos)
console.log(intervenidos.size,'predios del núcleo,',Array.from(intervenidos.values()).reduce((a,b)=>a+b,0),'paños,',triangulos,'triángulos')
// La prueba aislada no basta si juego.js excluye el predio al montar el núcleo.
const ids=JSON.parse(await readFile(new URL('../dist/ciudad/nucleo.json',import.meta.url)))
for(const id of intervenidos.keys())assert.ok(ids.includes(id),'Falta el predio '+id+' en el núcleo')
const {gunzipSync}=await import('node:zlib')
const sector=JSON.parse(gunzipSync(await readFile(new URL('../dist/ciudad/1_1.bin',import.meta.url))))
assert.ok(!sector[1].some(([id])=>[679326974,1629932562].includes(id)),'Oficina duplicada en 1_1')
