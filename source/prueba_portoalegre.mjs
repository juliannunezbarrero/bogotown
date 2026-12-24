// Portoalegre: un solo predio, caras válidas en tres niveles, logos en trazo sobre su muro, frente fuera del andén y colisión del edificio real.
import assert from 'node:assert/strict'
import {gunzipSync} from 'node:zlib'
import {readFile} from 'node:fs/promises'
import {preparar} from './prueba_carga.mjs'
import {dibujar,sustituye,huellasHayuelos,parqueaderos,murosInstitucionales} from '../dist/portoalegre.js'
const {T}=await preparar(false),id='-15_-16'
const raw=JSON.parse(gunzipSync(await readFile(new URL('../dist/ciudad/urbana/-15_-16.bin',import.meta.url))))
assert.equal(raw[1].filter(q=>sustituye(q[0],id)).length,1)
// La Carrera 58, calzada occidental: nada del centro comercial la toca.
const vias=raw[0].filter(v=>v[2]==='Avenida Carrera 58').map(v=>[v[0]/100,v[3].map(p=>p.map(q=>q/10))])
const seg=(x,z,a,b)=>{const u=b[0]-a[0],v=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*u+(z-a[1])*v)/(u*u+v*v||1)));return Math.hypot(x-a[0]-u*t,z-a[1]-v*t)}
const libre=(x,z)=>Math.min(...vias.flatMap(([w,l])=>l.slice(1).map((p,k)=>seg(x,z,l[k],p)-w)))
const totales=[]
for(const n of [0,1,2]){
 const caras=[],b={box(){},rod(m,c,p,q){assert.ok([...p,...q].every(Number.isFinite))},face(m,p,c,uv){assert.ok(p.length<5&&p.flat().every(Number.isFinite));if(uv)assert.equal(uv.length,p.length*2);caras.push([m,p,c])}}
 for(const _ of dibujar(b,{id},n,{},()=>0,T));
 for(const [,p] of caras)for(const [x,y,z] of p)if(y<4.5)assert.ok(libre(x,z)>2.5,'pieza sobre el andén '+x+','+z)
 const color=c=>caras.filter(q=>q[2]===parseInt(c,16))
 // Siete casitas de color, cada una con cuerpo y punta, y el rojo de Olímpica; todas miran a la 58.
 if(n)for(const c of ['e8642c','2f6fd0','6a3a86','d5458c','8fc63f','f0b92c'])assert.equal(color(c).length,2,'falta el logo '+c)
 assert.ok(color('d8232e').length)
 for(const c of ['d5458c','d8232e'])for(const [,p] of color(c)){const [A,B,C]=p.map(v=>new T.Vector3(...v));assert.ok(B.sub(A).cross(C.sub(A)).x>0,'logo al revés')}
 totales.push(caras.length)
}
assert.ok(totales[0]<totales[1]&&totales[1]<totales[2])
const [h]=huellasHayuelos(2212595200);assert.ok(h.every(([x])=>x<-3765),'la colisión llega al parqueadero')
for(const c of parqueaderos[0].cupos)assert.ok(libre(c.x,c.z)>3,'carro en el andén')
murosInstitucionales(id,(x,z)=>assert.ok(libre(x,z)>2.8))
console.log('Portoalegre: caras por nivel',totales.join(' '),'· logos, colisión y parqueadero en su sitio');process.exit(0)
