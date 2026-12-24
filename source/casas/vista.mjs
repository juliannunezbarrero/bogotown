// vista.mjs <salida.bin> x,z [radio]: vuelca los triángulos de las celdas alrededor de un punto, tal como
// los arma el juego, para que vista.py los dibuje con el procesador. No abre navegador ni usa la GPU.
import {writeFile} from 'node:fs/promises'
globalThis.createImageBitmap??=async()=>({width:2048,height:512,close(){}})
globalThis.OffscreenCanvas??=class{getContext(){return {drawImage(){},getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)})}}}
const {preparar}=await import('../prueba_carga.mjs')
const [,,salida,punto,radio='95']=process.argv,[X,Z]=punto.split(',').map(Number),R=+radio
const {cargar,construirSector,mats}=await preparar(false),{altura}=await cargar('relieve')
const nombre=new Map(Object.entries(mats).map(([k,m])=>[m,k])),nombres=[],V=[],M=[]
const ids=new Set();for(const a of [-R,0,R])for(const b of [-R,0,R])ids.add(Math.floor((X+a+128)/256)+'_'+Math.floor((Z+b+243)/256))
for(const id of ids){
 let g;try{g=await construirSector(id,2)}catch(e){console.error('Sin celda',id,e.message.split('\n')[0]);continue}
 g.updateMatrixWorld(true)
 g.traverse(o=>{
  if(!o.isMesh||o.isInstancedMesh||!o.geometry?.attributes.position)return
  const n=nombre.get(o.material)??Object.keys(mats).find(k=>mats[k]===o.material)??'otro';let m=nombres.indexOf(n);if(m<0)m=nombres.push(n)-1
  const {position:p,color:c,uv}=o.geometry.attributes,ix=o.geometry.index,N=ix?ix.count:p.count,e=o.matrixWorld.elements
  for(let k=0;k<N;k+=3){
   const t=[0,1,2].map(j=>ix?ix.getX(k+j):k+j),q=t.map(i=>{const x=p.getX(i),y=p.getY(i),z=p.getZ(i);return [e[0]*x+e[4]*y+e[8]*z+e[12],e[1]*x+e[5]*y+e[9]*z+e[13],e[2]*x+e[6]*y+e[10]*z+e[14]]})
   if(Math.hypot((q[0][0]+q[1][0]+q[2][0])/3-X,(q[0][2]+q[1][2]+q[2][2])/3-Z)>R)continue
   for(let j=0;j<3;j++)V.push(...q[j],uv?uv.getX(t[j]):0,uv?uv.getY(t[j]):0,c?c.getX(t[j]):1,c?c.getY(t[j]):1,c?c.getZ(t[j]):1)
   M.push(m)
  }
 })
}
const cab=Buffer.from(JSON.stringify({nombres,n:M.length,suelo:altura(X,Z)})),t=Buffer.alloc(4);t.writeUInt32LE(cab.length)
await writeFile(salida,Buffer.concat([t,cab,Buffer.from(Float32Array.from(V).buffer),Buffer.from(Int32Array.from(M).buffer)]));console.log(M.length,'triángulos',nombres.length,'materiales');process.exit(0)
