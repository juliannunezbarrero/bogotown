// node source/prueba_foxPizza.mjs
// FOX Pizza: la celda carga el módulo, un solo modelo en el predio, tres niveles que bajan de peso, nada pisa la calzada,
// el aviso mira a la 57B Sur y cabe en su tablero.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
globalThis.createImageBitmap??=async()=>({width:2048,height:512,close(){}})
globalThis.OffscreenCanvas??=class{getContext(){return {drawImage(){},getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)})}}}
const {preparar}=await import('./prueba_carga.mjs'),{cargar,limpiar}=await preparar(false)
try{
 const M=await cargar('foxPizza'),{conjuntoDe,prepararSede}=await cargar('sedes'),T=await cargar('three.module.min'),{CELDA,PREDIO,aviso}=M,{min,max,hypot}=Math
 const d=JSON.parse(gunzipSync(await readFile(new URL('../dist/ciudad/urbana/'+CELDA+'.bin',import.meta.url))))
 for(const v of d[0])v[3]=v[3].map(p=>p.map(q=>q/10));for(const p of d[1])p[3]=p[3].map(q=>q.map(e=>e/10))
 assert(d[1].some(p=>p[0]===PREDIO),'el predio no está en su celda');assert(M.sustituye(PREDIO,CELDA)&&!M.sustituye(PREDIO,'0_0')&&!M.sustituye(PREDIO+1,CELDA))
 await prepararSede(CELDA);const sitios=conjuntoDe(CELDA);assert(sitios.some(g=>g.mod===M),'sedes.js no carga el módulo')
 assert.equal(sitios.filter(g=>g.mod!==M&&!g.mod.prepararCelda&&g.mod.sustituye?.(PREDIO,CELDA)).length,0,'dos modelos en el predio')
 const seg=(x,z,[a,c],[e,g])=>{const u=e-a,v=g-c,t=max(0,min(1,((x-a)*u+(z-c)*v)/(u*u+v*v||1)));return hypot(x-a-u*t,z-c-v*t)}
 // En esta cuadra el predio del catastro queda a unos treinta centímetros de la calzada del juego: nada puede comerse ese margen.
 const calzada=(x,z)=>min(...d[0].flatMap(([w,,,l])=>l.slice(1).map((q,i)=>seg(x,z,l[i],q)-w/100)))
 const V=p=>new T.Vector3(...p),ladera=(x,z)=>(x+z)*.004,peso=[]
 for(const suelo of [()=>0,ladera])for(const capas of [{},{pielPopular:{},carpinteria:{}}])for(const n of [0,1,2]){
  const caras=[],b={face(m,p,c,uv){assert(p.length>2&&p.length<5&&p.flat().every(Number.isFinite)&&uv.length===p.length*2&&uv.every(Number.isFinite),'cara mala');caras.push([m,p])}}
  for(const _ of M.dibujar(b,{id:CELDA},n,d,suelo,T,capas));
  assert(caras.length>8,'nivel vacío '+n);peso[n]=caras.reduce((s,[,p])=>s+p.length-2,0)
  for(const [,p] of caras)for(const [x,y,z] of p)if(y<2.4)assert(calzada(x,z)>.1,`pisa la calzada ${x},${z}`)
  // Lo del tablero mira al sur, hacia la calle, y el techo hacia arriba.
  let sur=0;for(const [m,p] of caras){const q=V(p[1]).sub(V(p[0])).cross(V(p[2]).sub(V(p[0]))).normalize();if(m==='urbano')assert(q.y>.9,'techo al revés');else if(p.every(k=>k[1]>2.5&&k[1]<3.45)&&Math.abs(q.y)<.5&&q.z>.5)sur++}
  assert(sur>=(n===2?80:1),'el aviso no mira a la calle: '+sur)
 }
 assert(peso[0]<peso[1]&&peso[1]<peso[2]&&peso[0]<30&&peso[1]<90&&peso[2]<700,'peso '+peso)
 for(const [,q] of M.trazos(2).flat()){
  for(const [u,v] of q)assert(u>0&&u<aviso.s1-aviso.s0&&v>0&&v<aviso.y1-aviso.y0,'un trazo se sale del tablero')
  let s=0;q.forEach(([a,e],i)=>{const [g,j]=q[(i+1)%q.length];s+=a*j-g*e});assert(s>0,'trazo al revés')
 }
 console.log('FOX Pizza: triángulos lejos, media y cerca',peso.join(' / '))
}finally{await limpiar?.()}
