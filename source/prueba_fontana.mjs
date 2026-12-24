import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import {preparar} from './prueba_carga.mjs'
import {dibujar,sustituye,predioFontana,celdaFontana,murosInstitucionales} from '../dist/fontana.js'
const {T,cargar,limpiar}=await preparar()
try{
 const {abrir}=await cargar('ciudad'),{altura,cargarPagina}=await cargar('relieve')
 await cargarPagina(-512,-3187)
 const d=abrir(JSON.parse(gunzipSync(await readFile(new URL('../dist/ciudad/norte/-2_-12.bin',import.meta.url)))),celdaFontana)
 const obstaculos=[];murosInstitucionales(celdaFontana,(...r)=>obstaculos.push(r));assert.equal(obstaculos.length,6)
 const q=d[1].find(x=>x[0]===predioFontana)[3]
 function dentro(x,z){let b=false;for(let i=0,j=q.length-1;i<q.length;j=i++){const [a,c]=q[i],[e,f]=q[j];if((c>z)!==(f>z)&&x<(e-a)*(z-c)/(f-c)+a)b=!b}return b}
 for(const [x,z,w,h,a] of obstaculos)for(const u of [-.5,0,.5])for(const v of [-.5,0,.5]){
  const X=x+u*w*Math.cos(a)-v*h*Math.sin(a),Z=z+u*w*Math.sin(a)+v*h*Math.cos(a)
  assert.ok(!dentro(X,Z),'obstáculo invade hotel');assert.ok(Z<-3130,'obstáculo invade vía')
 }
 const original=structuredClone(d[1]);assert.ok(d[1].some(x=>x[0]===predioFontana));assert.ok(sustituye(predioFontana,celdaFontana));assert.ok(!sustituye(predioFontana,'-1_-12'))
 const totales=[]
 for(const n of [0,1,2]){
  let caras=0,cajas=0,barras=0,pasos=0
  const revisar=p=>{assert.ok(p.every(Number.isFinite));assert.ok(p[0]>=-586&&p[0]<=-443&&p[2]>=-3279&&p[2]<=-3129);assert.ok(p[1]>-.6&&p[1]<25)}
  const b={face(m,p,c,uv){caras++;p.forEach(revisar);if(m==='clay'){const [a,b,c]=p;assert.ok((b[2]-a[2])*(c[0]-a[0])-(b[0]-a[0])*(c[2]-a[2])>0,'teja orientada hacia abajo')} assert.ok(!uv||uv.length===p.length*2&&uv.every(Number.isFinite))},box(m,c,x,y,z,w,h,d,a){cajas++;revisar([x,y,z]);assert.ok([w,h,d,a].every(Number.isFinite)&&w>0&&h>0&&d>0)},rod(m,c,a,d,r,s,k){barras++;revisar(a);revisar(d);assert.ok(r>0&&s>0&&k>=3)}}
  for(const _ of dibujar(b,{id:celdaFontana},n,d,altura,T,{}))pasos++
  assert.ok(caras>100&&pasos>50);assert.deepEqual(d[1],original);totales.push({n,caras,cajas,barras,pasos})
 }
 assert.ok(totales[0].caras<totales[1].caras&&totales[1].caras<totales[2].caras)
 console.log(totales)
}finally{await limpiar()}
