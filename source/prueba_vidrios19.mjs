// node source/prueba_vidrios19.mjs
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../dist/three.module.min.js'
import {torre} from '../dist/torres.js'

// Probar los dos registros de cada edificio tal como llegan del catastro.
for(const [sector,principal,duplicado,entrada] of [
 ['8_32',1143187344,2106459775,11],
 ['9_32',755579528,1698965284,29]
]){
 const archivo=new URL('../dist/ciudad/norte/'+sector+'.bin',import.meta.url)
 const datos=JSON.parse(gunzipSync(readFileSync(archivo)))[1]
 const par=datos.filter(([id])=>id===principal||id===duplicado)
 assert.equal(par.length,2)
 const r=par.find(([id])=>id===principal)[3]
 const [a,b]=r.slice(entrada,entrada+2)
 const x=(a[0]+b[0])/20,z=(a[1]+b[1])/20
 for(const nivel of [0,1,2]){
  let vidrios=0,marquesina=false
  for(const [id,n,uso,ring,frentes] of par){
   const lote={face(mat,p,col,uv){
    assert.equal(id,principal,'Segunda envolvente en '+sector)
    if(uv?.[1]<-15&&Math.floor(uv[0]/256)===2)vidrios++
    // Buscar la losa horizontal ancha sobre el punto medio del acceso.
    if(p.length===4&&p.every(([,y])=>y>3&&y<4&&y===p[0][1])){
     const ancho=Math.hypot(p[2][0]-p[0][0],p[2][2]-p[0][2])
     const centro=Math.hypot((p[2][0]+p[0][0])/2-x,(p[2][2]+p[0][2])/2-z)
     if(ancho>9&&centro<1)marquesina=true
    }
   }}
   torre(T,lote,id,n,uso,ring.map(([u,v])=>[u/10,v/10]),frentes,nivel,0xababab,3,{})
  }
  assert.ok(vidrios>=r.length,'Falta vidrio en '+sector)
  assert.equal(marquesina,nivel===2,'Marquesina en '+sector)
 }
}
console.log('Glorieta de la 3 con 19, dos frentes únicos y sus accesos en tres niveles')
