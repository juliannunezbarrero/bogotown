// node source/prueba_casasPopulares.mjs
// Casas populares por programa: apoyadas en su andén, dentro de su lote, con avisos al derecho y
// sin costar más triángulos que el generador común.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
globalThis.createImageBitmap??=async()=>({width:2048,height:2048,close(){}})
globalThis.OffscreenCanvas??=class{getContext(){return {drawImage(){},getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)})}}}
const {preparar}=await import('./prueba_carga.mjs')
const {cargar,limpiar}=await preparar(false)
try{
 const [T,casas,{celdasCasas,bloqueDe},{piezas},{altura,cargarPagina}]=await Promise.all(['three.module.min','casasPopulares','casasIndice','casasPiezas','relieve'].map(cargar))
 const base=new URL('../dist/',import.meta.url),{gunzipSync}=await import('node:zlib')
 for(const [n,[u0,v0,u1,v1,w,h]] of Object.entries(piezas))assert.ok(u0>=0&&v0>=0&&u1<=1&&v1<=1&&u1>u0&&v1>v0&&w>0&&h>0,n)
 let total=0,tri=0
 const leerCelda=async id=>{for(const k of ['urbana/','','norte/'])try{return await readFile(new URL(`ciudad/${k}${id}.bin`,base))}catch{}throw Error('Sin celda '+id)}
 // A diario, unas veinte celdas repartidas por todas las recetas; `probar.mjs --todo` las revisa todas.
 const ids=[...celdasCasas.keys()].filter(k=>k.includes('_')),celdas=process.env.PROBAR_A_FONDO?ids:ids.filter((_,k)=>k%Math.ceil(ids.length/20)===0)
 for(const id of celdas){
  const fichas=JSON.parse(await readFile(new URL(`ciudad/casas/${bloqueDe(id)}.json`,base)))[id],d=JSON.parse(gunzipSync(await leerCelda(id)))
  for(const p of d[1])for(const e of p[3]){e[0]/=10;e[1]/=10}
  await casas.prepararCelda(id)
  const terreno=(x,z)=>2+x*.01-z*.006
  for(const p of d[1].filter(p=>fichas[p[0]])){
   assert.ok(casas.sustituye(p[0],id));total++
   const caras=[],b={face:(m,q,c,uv)=>{caras.push([m,q.map(e=>e.slice()),uv]);tri+=q.length-2}}
   b.box=()=>{};b.rod=()=>{}
   for(const _ of casas.dibujar(b,{id},2,{1:[p]},terreno,T,{carpinteria:{},pielPopular:{}})){}
   assert.ok(caras.length>5,'Casa vacía '+p[0])
   // La luz de una cara sale de sus tres primeros puntos: si van en línea, se pinta negra.
   for(const [m,[A,B,C]] of caras){const a=B.map((v,k)=>v-A[k]),c=C.map((v,k)=>v-A[k]);assert.ok(Math.hypot(a[1]*c[2]-a[2]*c[1],a[2]*c[0]-a[0]*c[2],a[0]*c[1]-a[1]*c[0])>1e-5,'Cara negra '+p[0]+' '+m)}
   const xs=p[3].map(e=>e[0]),zs=p[3].map(e=>e[1])
   for(const [m,q,uv] of caras){
    // El toldo, la banderola y la tapa del contador sí van sobre el andén.
    const M=Math.max(0,...[].concat(Array.isArray(fichas[p[0]][5])?fichas[p[0]][5]:[]).filter((_,k)=>k%2))/10*1.45+(m.startsWith('carpinteria')||m==='solid'?1.9:1.7) // en clase media, el sexto dato trae el fondo del antejardín
    // La cuadra suma el terreno después: aquí llega la altura sobre el andén.
    for(const [x,y,z] of q){
     assert.ok(Number.isFinite(x+y+z),'Vértice inválido '+p[0])
     assert.ok(x>Math.min(...xs)-M&&x<Math.max(...xs)+M&&z>Math.min(...zs)-M&&z<Math.max(...zs)+M,'Se sale del lote '+p[0]+' '+m+' '+[x,y,z].map(v=>v.toFixed(2))+' '+[Math.min(...xs),Math.max(...xs),Math.min(...zs),Math.max(...zs)].map(v=>v.toFixed(1)))
     assert.ok(y<p[1]*2.5+8,'Muy alta '+p[0])
    }
    if(m!=='carpinteria')continue
    // Visto desde afuera, u crece hacia la derecha: la cara y su textura giran igual.
    const [A,B,,D]=q,ux=D[0]-A[0],uz=D[2]-A[2],n=[(B[1]-A[1])*uz,-(B[1]-A[1])*ux]
    assert.ok(uv[6]<uv[0],'Aviso en espejo '+p[0]);assert.ok(n[0]||n[1]||Math.abs(B[1]-A[1])<.05,'Pieza sin ancho '+p[0])
   }
   const muro=caras.filter(c=>c[0]!=='carpinteria').flatMap(c=>c[1].map(e=>e[1]))
   assert.ok(Math.min(...muro)<.1,'Casa en el aire '+p[0])
  }
 }
 assert.ok(total>500)
 assert.ok(tri/total<420,'Casa demasiado pesada: '+tri/total)
 console.log('Casas populares',{total,trianguloPorCasa:Math.round(tri/total)})
}finally{await limpiar?.()}
process.exit(0)
