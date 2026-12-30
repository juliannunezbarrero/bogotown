// node source/prueba_ciudadTunalFachadas.mjs
// Fachadas de los conjuntos de Ciudad Tunal: cada predio lleva la de su conjunto a las tres distancias, sin salirse de la planta ni
// quedar en la vía, y las casas de alrededor siguen iguales.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
globalThis.createImageBitmap??=async()=>({width:4,height:4,close(){}})
globalThis.OffscreenCanvas??=class{getContext(){return {drawImage(){},getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)})}}}
const {preparar}=await import('./prueba_carga.mjs'),{cargar,limpiar}=await preparar(false)
const base=new URL('../dist/',import.meta.url),{conjuntos}=JSON.parse(await readFile(new URL('parqueTunal/conjuntos_osm.json',import.meta.url)))
const lejos=(r,x,z)=>{let s=false,m=1e9;for(let a=0,b=r.length-1;a<r.length;b=a++){const [p,q]=r[a],[e,f]=r[b];if((q>z)!==(f>z)&&x<(e-p)*(z-q)/(f-q)+p)s=!s;const u=e-p,v=f-q,t=Math.max(0,Math.min(1,((x-p)*u+(z-q)*v)/(u*u+v*v||1)));m=Math.min(m,Math.hypot(x-p-t*u,z-q-t*v))}return s?0:m}
try{
 const [T,casas,F,{celdas,conjuntos:predios},{barrioDe}]=await Promise.all(['three.module.min','casasPopulares','ciudadTunalFachadas','ciudadTunalConjuntos','casasComercio'].map(cargar))
 assert.deepEqual(Object.keys(predios).sort(),[...new Set(conjuntos.map(c=>c.nombre))].sort(),'corre node source/parqueTunal/fachadas.mjs')
 for(const n in predios)assert.ok(F.estilos[n],'sin fachada: '+n)
 const vistos=new Set(),puntas={},tri=[0,0,0],muros={};let ajenas=0
 for(const id of celdas){
  const d=JSON.parse(gunzipSync(await readFile(new URL(`ciudad/urbana/${id}.bin`,base))))
  for(const p of d[1])for(const e of p[3]){e[0]/=10;e[1]/=10}
  const vias=d[0].filter(v=>!v[6]).map(v=>[v[0]/100,v[3].map(q=>q.map(c=>c/10))])
  await casas.prepararCelda(id);assert.ok([barrioDe(id).familia].flat().includes('-conjuntos'),'sin las láminas de conjunto en '+id)
  for(const p of d[1]){
   if(!casas.sustituye(p[0],id))continue
   const nombre=F.conjuntoTunal(p[0]);if(!nombre){ajenas++;continue}
   vistos.add(p[0])
   for(const n of [0,1,2]){
    let caras=0,alto=0;const h=(x,z)=>2+x*.01-z*.006
    const b={box(){assert.fail('sobra una caja')},rod(){assert.fail('un tanque atraviesa el tejado')},face(m,q,c){caras++;tri[n]+=q.length-2
     if(n===2&&m.startsWith('pielPopular'))(muros[nombre]??=new Set()).add(new T.Color(c?.[0]??c).getHexString())
     for(const [x,y,z] of q){assert.ok(Number.isFinite(x+y+z));alto=Math.max(alto,y);assert.ok(lejos(p[3],x,z)<1.15,`${nombre} ${p[0]} se sale ${lejos(p[3],x,z).toFixed(2)} m`);assert.ok(y<p[1]*2.5+4.5,'muy alta '+p[0])
      if(y<4&&vias.some(([w,l])=>l.some((q,i)=>{if(!i)return false;const [a,e]=l[i-1],u=q[0]-a,v=q[1]-e,t=Math.max(0,Math.min(1,((x-a)*u+(z-e)*v)/(u*u+v*v||1)));return Math.hypot(x-a-t*u,z-e-t*v)<w*.5-.3})))assert.fail(nombre+' queda en la vía')}}}
    for(const _ of casas.dibujar(b,{id},n,{0:[],1:[p]},()=>0,T,{carpinteria:{},pielPopular:{}})){}
    assert.ok(caras>(n?5:2),nombre+' vacío '+p[0]+' nivel '+n)
    if(n===2&&p[1]>1&&alto>p[1]*2.5+1.5)puntas[nombre]=(puntas[nombre]??0)+1
   }
  }
 }
 const todos=Object.values(predios).flatMap(l=>{let a=0;return l.map(d=>a+=d)})
 assert.deepEqual(todos.filter(p=>!vistos.has(p)),[],'predios sin fachada')
 for(const n of ['Condado Santa Lucia I','Condado Santa Lucia II','Condado Santa Lucia III'])assert.ok(puntas[n]>1,n+' perdió los remates en punta')
 assert.ok(ajenas>100,'las casas de alrededor ya no están')
 assert.ok(tri[0]<tri[1]&&tri[1]<=tri[2]&&tri[2]/vistos.size<2600,'fachadas pesadas '+tri.map(t=>Math.round(t/vistos.size)))
 console.log('Fachadas de Ciudad Tunal',{predios:vistos.size,triangulosPorEdificio:tri.map(t=>Math.round(t/vistos.size)),puntas})
}finally{await limpiar?.()}
process.exit(0)
