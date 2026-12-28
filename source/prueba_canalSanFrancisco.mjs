// node source/prueba_canalSanFrancisco.mjs [carpeta con otras celdas urbanas, para comparar]
// El agua del canal San Francisco nunca queda sobre una calzada y el cauce es continuo.
import assert from 'node:assert/strict'
import {readFileSync,existsSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../dist/three.module.min.js'
import {fileURLToPath} from 'node:url'
const RAIZ=fileURLToPath(new URL('../',import.meta.url))
globalThis.fetch=async u=>{const b=readFileSync(RAIZ+'dist/'+u.split('?')[0]);return {ok:true,arrayBuffer:async()=>b.buffer.slice(b.byteOffset,b.byteOffset+b.length)}}
const {altura,cargarPagina}=await import('../dist/relieve.js')
const {tramosSanFrancisco:datos}=await import('../dist/canalSanFranciscoDatos.js')
const {dibujar,cortar127,cortes}=await import('../dist/canalSanFrancisco.js')
const {recortesDe}=await import('../dist/recortes.js')
const celdas=process.argv[2]||RAIZ+'dist/ciudad/urbana'
const {hypot,min,max}=Math

const {vias}=JSON.parse(readFileSync(RAIZ+'source/canal_san_francisco.json'))
const eje=[383534042,383534044,25445980].flatMap(i=>vias[i])
const aTramo=(x,z,[a,b],[c,e])=>{const u=c-a,v=e-b,l=u*u+v*v,t=l?min(1,max(0,((x-a)*u+(z-b)*v)/l)):0;return hypot(x-a-u*t,z-b-v*t)}
const aLinea=(x,z,r)=>{let d=Infinity;for(let k=1;k<r.length;k++)d=min(d,aTramo(x,z,r[k-1],r[k]));return d}
const dentro=(x,z,r)=>{let s=false;for(let k=0,q=r.length-1;k<r.length;q=k++){const [a,b]=r[k],[c,e]=r[q];if((b>z)!==(e>z)&&x<(c-a)*(z-b)/(e-b)+a)s=!s}return s}
const m=r=>r.map(p=>p.map(v=>v/10))

const calzadas=[],cruces=new Map()
let muestras=0,anden=0
for(const id of Object.keys(datos)){
 const f=celdas+'/'+id+'.bin';assert.ok(existsSync(f),f)
 const [red,,zonas]=JSON.parse(gunzipSync(readFileSync(f)))
 const ras=zonas.filter(z=>(z[0]===3||z[0]===9)&&z[2]!=='canal').map(([t,r])=>[t,m(r)]),propias=zonas.filter(z=>z[2]==='canal').map(z=>m(z[1]))
 for(const [cm,,nombre,r0] of red){
  const r=m(r0),w=cm/100
  for(let k=1;k<r.length;k++){
   const [x,z]=r[k-1],[a,b]=r[k],l=hypot(a-x,b-z);if(!l)continue
   const u=(a-x)/l,v=(b-z)/l
   for(let s=0;s<l;s+=.8){
    const X=x+u*s,Z=z+v*s;if(aLinea(X,Z,eje)>16)continue
    calzadas.push([X,Z,w])
    for(const lado of [-w,-w/2,0,w/2,w]){
     const px=X-v*lado,pz=Z+u*lado;if(aLinea(px,pz,eje)>9)continue
     muestras++
     if(ras.some(([t,q])=>t===3?dentro(px,pz,q):aLinea(px,pz,q)<2.64))cruces.set(id+' '+nombre,(cruces.get(id+' '+nombre)||0)+1)
     assert.ok(!propias.some(q=>dentro(px,pz,q)),id+' '+nombre+' cruza el cauce abierto')
    }
    // El andén también queda libre: el jugador cruza a pie sin chocar con el agua.
    for(const lado of [-w-2.4,w+2.4]){const px=X-v*lado,pz=Z+u*lado;anden++;assert.ok(!propias.some(q=>dentro(px,pz,q)),id+' '+nombre+' andén tapado')}
   }
  }
 }
}
assert.ok(muestras>1000)
assert.deepEqual([...cruces],[],'agua a ras sobre '+cruces.size+' calzadas')

const mats=Object.fromEntries(['grass','paving','pavers','road','old','cement','solid','steel'].map(n=>[n,Object.assign(new T.MeshBasicMaterial(),{name:n})]))
mats.corriente={}
const filas=Object.entries(datos).flatMap(([id,fs])=>fs.map(f=>({id,...f}))).sort((a,b)=>a.fase-b.fase)
let puentes=0,caras=0
for(const [k,f] of filas.entries()){
 for(const p of f.perfiles){
  await cargarPagina(p[0],p[1])
  assert.ok(altura(p[0],p[1])-p[6]>2.2,'agua alta en '+p.slice(0,2))
 }
 if(k){const a=filas[k-1].perfiles.at(-1),b=f.perfiles[0];assert.ok(hypot(a[0]-b[0],a[1]-b[1])<.02&&a[6]===b[6],'cauce cortado en '+b.slice(0,2))}
 puentes+=f.puentes[0]+f.puentes[1]
}
const {prepararSede,conjuntoDe}=await import('../dist/sedes.js'),huecos=new Map()
for(const id of Object.keys(cortes)){
 await prepararSede(id)
 assert.ok(conjuntoDe(id)?.some(g=>g.mod.cortar127===cortar127),id+' no carga el canal (dist/sedes.js)')
 const g=new T.Group();for(const n of ['road','grass'])g.add(new T.Mesh(undefined,mats[n]))
 cortar127(g,id,T,mats)
 assert.equal(g.children[0].material,mats.road)
 const corte=recortesDe(g.children[1].material)[0],{data,width,height}=corte.textura.image,{x:x0,y:z0,z:fx,w:fz}=corte.mapa
 huecos.set(id,(x,z)=>{const a=Math.floor((x-x0)*fx*width),b=Math.floor((z-z0)*fz*height);return a>=0&&b>=0&&a<width&&b<height&&data[b*width+a]===255})
}
// El suelo se abre en todo el cauce, también al cambiar de celda, y nunca bajo una calzada.
const abre=(x,z)=>!!huecos.get(Math.floor((x+128)/256)+'_'+Math.floor((z+243)/256))?.(x,z)
for(const f of filas)if(f.abierto)for(let k=1;k<f.perfiles.length;k++){
 const [a,b]=[f.perfiles[k-1],f.perfiles[k]]
 for(const t of [.15,.5,.85])for(const w of [-.7,0,.7]){
  const [x,z]=[a,b].map(p=>{const s=w*(w<0?p[4]:p[5]);return [p[0]+s*p[2],p[1]+s*p[3]]}).reduce((p,q)=>p.map((v,i)=>v*(1-t)+q[i]*t))
  assert.ok(abre(x,z),'suelo sobre el cauce en '+[x,z])
 }
}
for(const [x,z] of calzadas)assert.ok(!abre(x,z),'calzada sin suelo en '+[x,z])
for(const id of Object.keys(datos)){
 for(const n of [0,1,2]){
  const b={face(mat,q,c,uv){
   caras++
   assert.ok(mats[mat],mat);assert.ok(q.flat().every(Number.isFinite)&&(!uv||uv.every(Number.isFinite)))
   if(mat==='corriente'){
    assert.ok(uv[2]>uv[0]&&q.every(p=>p[1]<-1.7),'agua sin hundir')
    const ax=q[1].map((v,i)=>v-q[0][i]),bx=q[2].map((v,i)=>v-q[0][i])
    assert.ok(ax[2]*bx[0]-ax[0]*bx[2]>0,'agua de cabeza')
   }
  },box(...a){assert.ok(a.slice(2).every(Number.isFinite))},rod(...a){assert.ok([...a[2],...a[3]].every(Number.isFinite))}}
  for(const _ of dibujar(b,{id},n,null,altura,T,mats)){}
 }
}
console.log({celdas:Object.keys(datos).length,muestras,anden,portales:puentes,caras})
