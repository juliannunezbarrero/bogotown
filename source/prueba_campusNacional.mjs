// node source/prueba_campusNacional.mjs
// Edificios del campus de la Universidad Nacional: datos, sustitución, geometría y colisiones.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import * as T from '../dist/three.module.min.js'
import {altura,cargarPagina} from '../dist/relieve.js'
const dist=new URL('../dist/',import.meta.url),leer=r=>readFile(new URL(r,dist)),fetchReal=globalThis.fetch
globalThis.fetch=async r=>new Response(await leer(r))
const {celdasCampus,dibujar,huellasNacional,murosInstitucionales,sustituye,arboladoOnce,parqueaderos}=await import('../dist/campusNacional.js')
const {predios,celdas}=await import('../dist/campusNacionalDatos.js')
const materiales=new Set(['solid','glass','clay','cement','pavers','paving','road','paint'])
const dentro=([x,z],p)=>{let d=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const [a,b]=p[i],[c,e]=p[j];if((b>z)!==(e>z)&&x<(c-a)*(z-b)/(e-b)+a)d=!d}return d}
const total=[0,0,0];let pico=0
try{
 const vistos=new Set(),cota={}
 for(const id of new Set([...celdasCampus,...Object.values(predios),'-6_22'])){
  const d=JSON.parse(gunzipSync(await leer('ciudad/urbana/'+id+'.bin')))
  for(const p of d[1])if(sustituye(p[0],id))vistos.add(p[0])
  const [i,j]=id.split('_').map(Number)
  for(const x of [-150,0,150])for(const z of [-250,-115,20])await cargarPagina(i*256+x,j*256+z)
  const caras=[]
  for(const n of [0,1,2]){
   let c=0,antes=0
   const punto=p=>{
    assert.ok(p.length===3&&p.every(Number.isFinite),id+' punto '+p)
    assert.ok(p[1]>-9&&p[1]<60,id+' cota '+p)
    cota[id]=Math.max(cota[id]??0,p[1])
   }
   const b={
    face(m,p,color,uv){assert.ok(materiales.has(m),m);assert.ok(p.length===3||p.length===4,id);assert.ok(color,id+' sin color');if(uv)assert.ok(uv.length>=p.length*2&&uv.every(Number.isFinite),id+' uv');p.forEach(punto);c++},
    rod(m,color,a,q,r){assert.ok(r>0&&a.some((v,i)=>v!==q[i]),id+' barra');punto(a);punto(q);c+=8},
    box(m,color,...v){assert.ok(v.every(Number.isFinite),id);c+=6}
   }
   for(const _ of dibujar(b,{id},n,d,altura,T)){pico=Math.max(pico,c-antes);antes=c}
   caras.push(c);total[n]+=c
  }
  assert.ok(caras[0]<=caras[1]&&caras[1]<=caras[2],id+' niveles '+caras)
  // Lo que se quita del arbolado y de las canchas no puede dejar la celda en otra forma.
  const m=d.map(v=>v);m[2]=d[2].map(([t,r,...o])=>[t,r.map(([x,z])=>[x/10,z/10]),...o]);m[3]=d[3].map(([x,z,...o])=>[x/10,z/10,...o])
  const antes=m[3].length;arboladoOnce(id,m);assert.ok(m[3].length<=antes&&m[3].length>=antes*.5,id+' árboles '+antes+' → '+m[3].length)
 }
 for(const p in predios)assert.ok(vistos.has(+p),'el predio '+p+' no está en '+predios[p])
 const zona=/enCeldas\('([^']*)'\),\(\)=>import\('\.\/campusNacional/.exec(await readFile(new URL('sedes.js',dist),'utf8'))[1].split(' ')
 for(const id of [...celdasCampus,...Object.values(predios)])assert.ok(zona.includes(id),'sedes.js no carga el campus en '+id)
 // Alturas que hacen reconocible el conjunto.
 assert.ok(cota['-3_23']>42&&cota['-3_23']<48,'torre de Enfermería '+cota['-3_23'])
 assert.ok(cota['-3_27']>35,'Residencias 10 de Mayo '+cota['-3_27'])
 // Colisión: el campo del estadio y sus accesos quedan libres; las graderías no.
 const est=huellasNacional(2216379904)
 for(const p of [[-1468,5334],[-1483,5241],[-1450,5427]])assert.ok(!est.some(r=>dentro(p,r)),'estadio cerrado en '+p)
 for(const p of [[-1538,5315],[-1402,5385]])assert.ok(est.some(r=>dentro(p,r)),'gradería sin colisión en '+p)
 assert.equal(huellasNacional(1),undefined)
 for(const p in predios)for(const r of huellasNacional(+p))assert.ok(r.length>=3&&r.flat().every(Number.isFinite))
 // Ningún edificio invade las calzadas de la red.
 const choques=[]
 for(const id of new Set(Object.values(predios))){
  const [i,j]=id.split('_').map(Number),huellas=Object.keys(predios).filter(p=>predios[p]===id).flatMap(p=>huellasNacional(+p).map(r=>[p,r]))
  for(let a=-1;a<2;a++)for(let c=-1;c<2;c++){
   const d=JSON.parse(gunzipSync(await leer(`ciudad/urbana/${i+a}_${j+c}.bin`)))
   for(const v of d[0])for(let k=1;k<v[3].length;k++){
    const [x,z]=v[3][k-1],[X,Z]=v[3][k],n=Math.ceil(Math.hypot(X-x,Z-z)/30)
    for(let t=0;t<=n;t++){const q=[(x+(X-x)*t/n)/10,(z+(Z-z)*t/n)/10];for(const [p,r] of huellas)if(dentro(q,r))choques.push(p+' '+v[2]+' '+q.map(Math.round))}
   }
  }
 }
 assert.deepEqual([...new Set(choques)],[],'edificios sobre una calzada')
 const muros=[];murosInstitucionales('-6_22',(...v)=>muros.push(v));assert.ok(muros.length>=2)
 assert.ok(parqueaderos[0].cupos.length>40)
 assert.ok(pico<1500,'pico de caras por etapa '+pico)
 console.log(JSON.stringify({celdas:celdasCampus.length,predios:Object.keys(predios).length,caras:total,pico,cupos:parqueaderos[0].cupos.length}))
}finally{globalThis.fetch=fetchReal}
