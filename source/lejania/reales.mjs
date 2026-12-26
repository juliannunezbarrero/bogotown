// node source/lejania/reales.mjs
// Volumen, altura y color de lejos de los edificios que no son la caja de catastro: los modelados desde fotos
// (dist/edificios) y las torres con modelo propio (torres.js y los módulos de cada zona). Corre el dibujo real
// del nivel lejano y mide sus caras, para que la silueta del horizonte sea la misma torre que luego aparece.
// Escribe source/lejania/reales.json: {id:[[muro y vidrio de los lados +x, -x, +z, -z],techo,vidrio,[cx,cz,ancho,fondo,ángulo,altura]…]}. Lo leen
// siluetas.py, urbana/perfil.py y lejania/volumenes.py; dist/ciudad/lejos/colores.bin lleva los colores al juego.
import {readFileSync,readdirSync,existsSync,writeFileSync} from 'node:fs'
import {gunzipSync,gzipSync} from 'node:zlib'
import {fileURLToPath} from 'node:url'
import {preparar} from '../prueba_carga.mjs'
const RAIZ=fileURLToPath(new URL('../../',import.meta.url)),D=RAIZ+'dist/ciudad/'
const leer=f=>{const b=readFileSync(f);return b[0]===31&&b[1]===139?gunzipSync(b):b}
const ALTO=[3.05,3.14,3.54,3.65,3.54,2.94,4.72,4.21]
const MATERIALES=['concretoFoto','ladrilloFoto','solid','glass','steel']
// Reflejo medio de las texturas que multiplican el color del vértice, con la ganancia de brillo.js. Lo de
// las fotos (ladrilloFoto, concretoFoto) y lo liso ya trae el color final; 'urbano' va aparte.
const ALBEDO={brick:[.327,.163,.060],clay:[.385,.231,.166],cement:[.64,.62,.52],ladrilloVirrey:[.40,.21,.15],travertino:[.179,.172,.126],rojo93:[.179,.172,.126],adoquin93:[.179,.172,.126],urbano:[.4,.4,.4]}
const celdas=new Map()
for(const s of ['','norte/','urbana/'])for(const f of readdirSync(D+s))if(/^-?\d+_-?\d+\.bin$/.test(f))celdas.set(f.slice(0,-4),D+s+f)
// Las láminas de las casas no se miden aquí, pero el sector las pide al prepararse.
globalThis.createImageBitmap??=async()=>({width:2048,height:512,close(){}})
globalThis.OffscreenCanvas??=class{getContext(){return {drawImage(){},getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)})}}}
const w=await preparar(false),{T}=w
const {edificios,aspectoEdificio}=await w.cargar('edificios'),{Batch}=await w.cargar('render')
const {prepararSede}=await w.cargar('sedes')
const lineal=new T.Color()
// Rectángulo de área mínima con un lado sobre alguna arista de la huella.
function rectangulo(ring){
 let mejor=null
 for(let i=0;i<ring.length;i++){
  const [x,z]=ring[i],[a,c]=ring[(i+1)%ring.length],L=Math.hypot(a-x,c-z)
  if(L<1)continue
  const u=(a-x)/L,v=(c-z)/L
  let s0=Infinity,s1=-Infinity,t0=Infinity,t1=-Infinity
  for(const [p,q] of ring){const s=p*u+q*v,t=q*u-p*v;s0=Math.min(s0,s);s1=Math.max(s1,s);t0=Math.min(t0,t);t1=Math.max(t1,t)}
  const area=(s1-s0)*(t1-t0)
  if(!mejor||area<mejor.area)mejor={area,u,v}
 }
 return mejor
}
// Color y parte de vidrio de lo que se ve de cada lado: proyección ortográfica de N×N rayos con la cara más
// cercana. Sumar áreas no sirve: los modelos llevan losas y aletas por dentro que nadie ve.
const N=26
function mirar(caras,u,v,total,cima){
 return [[u,v,0],[-u,-v,0],[-v,u,1],[v,-u,1]].map(([nx,nz,eje])=>{
  const fondo=new Float64Array(N*N).fill(-Infinity),de=new Int32Array(N*N).fill(-1)
  // Tangente a lo ancho del lado y distancia hacia quien mira.
  const tx=eje?u:-v,tz=eje?v:u,t0=eje?total[0]:total[1],t1=eje?total[2]:total[3]
  const du=(t1-t0)/N,dv=cima/N
  caras.forEach(({p,m},i)=>{
   const q=p.map(([x,y,z])=>[x*tx+z*tz,y,x*nx+z*nz])
   for(let k=2;k<q.length;k++){
    const A=q[0],B=q[k-1],C=q[k],det=(B[0]-A[0])*(C[1]-A[1])-(C[0]-A[0])*(B[1]-A[1])
    if(Math.abs(det)<.05)continue
    const i0=Math.max(0,Math.ceil((Math.min(A[0],B[0],C[0])-t0)/du-.5)),i1=Math.min(N-1,Math.floor((Math.max(A[0],B[0],C[0])-t0)/du-.5))
    const j0=Math.max(0,Math.ceil(Math.min(A[1],B[1],C[1])/dv-.5)),j1=Math.min(N-1,Math.floor(Math.max(A[1],B[1],C[1])/dv-.5))
    for(let j=j0;j<=j1;j++)for(let e=i0;e<=i1;e++){
     const s=t0+(e+.5)*du,h=(j+.5)*dv,g=((s-A[0])*(C[1]-A[1])-(C[0]-A[0])*(h-A[1]))/det,w=((B[0]-A[0])*(h-A[1])-(s-A[0])*(B[1]-A[1]))/det
     if(g<-1e-6||w<-1e-6||g+w>1+1e-6)continue
     const d=A[2]+g*(B[2]-A[2])+w*(C[2]-A[2])+(m==='glass'?.03:0),o=j*N+e
     if(d>fondo[o]){fondo[o]=d;de[o]=i}
    }
   }
  })
  const c=[0,0,0];let muro=0,vidrio=0
  for(const i of de)if(i>=0){
   const {m,c:q}=caras[i]
   if(m==='glass'||m.startsWith('vidrio')){vidrio++;continue}
   const f=ALBEDO[m]??[1,1,1];c[0]+=q.r*f[0];c[1]+=q.g*f[1];c[2]+=q.b*f[2];muro++
  }
  return {muro:muro?c.map(k=>k/muro):null,vidrio:vidrio/(muro+vidrio||1),area:muro+vidrio}
 })
}
function medir(caras,ring){
 const eje=rectangulo(ring)
 if(!eje||!caras.length)return null
 const {u,v}=eje,pts=[],altos=[],techo=[0,0,0,0]
 for(const {m,p,c} of caras){
  const [A,B,C]=p,ux=B[0]-A[0],uy=B[1]-A[1],uz=B[2]-A[2],vx=C[0]-A[0],vy=C[1]-A[1],vz=C[2]-A[2]
  const nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx,area=Math.hypot(nx,ny,nz)*(p.length===4?1:.5)
  // Antenas y mástiles no dan volumen.
  if(!(area>1.5))continue
  for(const q of p)pts.push([q[0]*u+q[2]*v,q[2]*u-q[0]*v,q[1]])
  if(Math.abs(ny)/Math.hypot(nx,ny,nz)<=.7)altos.push([Math.max(...p.map(q=>q[1])),area])
  else if(m!=='glass'){const f=ALBEDO[m]??[1,1,1];techo[0]+=c.r*f[0]*area;techo[1]+=c.g*f[1]*area;techo[2]+=c.b*f[2]*area;techo[3]+=area}
 }
 if(!pts.length)return null
 // La altura es la del volumen, no la del cuarto de máquinas: la cota bajo la que queda el 96 % de los muros.
 let cima=0;for(const p of pts)cima=Math.max(cima,p[2])
 if(altos.length){altos.sort((a,b)=>b[0]-a[0]);let q=0,s=0;for(const [,k] of altos)s+=k;for(const [h,k] of altos)if((q+=k)>.04*s){cima=Math.min(cima,h+.6);break}}
 const caja=l=>{let a=[Infinity,Infinity,-Infinity,-Infinity];for(const [s,t] of l){a[0]=Math.min(a[0],s);a[1]=Math.min(a[1],t);a[2]=Math.max(a[2],s);a[3]=Math.max(a[3],t)}return a}
 const total=caja(pts),arriba=caja(pts.filter(p=>p[2]>cima*.6)),A=q=>(q[2]-q[0])*(q[3]-q[1])
 const cajas=[],poner=(q,h)=>{const s=(q[0]+q[2])/2,t=(q[1]+q[3])/2;cajas.push([s*u-t*v,s*v+t*u,Math.max(2,q[2]-q[0]),Math.max(2,q[3]-q[1]),Math.atan2(v,u),h])}
 // Plataforma ancha con torre angosta: dos cajas.
 if(cima>18&&A(arriba)<.72*A(total)){
  const margen=1.2,fuera=pts.filter(([s,t])=>s<arriba[0]-margen||s>arriba[2]+margen||t<arriba[1]-margen||t>arriba[3]+margen)
  poner(arriba,cima)
  if(fuera.length)poner(total,Math.max(3,...fuera.map(p=>p[2])))
 }else poner(total,cima)
 const lados=mirar(caras,u,v,total,cima),vistos=lados.filter(q=>q.muro),n=vistos.reduce((k,q)=>k+q.area,0)
 return {cajas,lados,muro:n?[0,1,2].map(e=>vistos.reduce((k,q)=>k+q.muro[e]*q.area,0)/n):null,techo:techo[3]?techo.slice(0,3).map(k=>k/techo[3]):null,vidrio:lados.reduce((k,q)=>k+q.vidrio,0)/4,alto:cima}
}
// El archivo guarda las caras por columnas (source/edificios_foto/compilar.py): 8 datos de toda cara, 7 más de las oblicuas y 3 de la normal.
function filas({caras,columnas:C},n){
 if(caras)return caras
 let oblicua=0
 return Array.from({length:n},(_,i)=>{const q=[];for(let j=0;j<8;j++)q.push(C[j][i]);if(q[0]>=6){for(let j=8;j<15;j++)q.push(C[j][oblicua]);oblicua++}return q})
}
const salida={},colores={},cuenta={fotos:0,torres:0,iguales:0,fallos:0}
for(const [celda,archivo] of celdas){
 const foto=RAIZ+'dist/edificios/'+celda+'.bin',datos=existsSync(foto)?JSON.parse(leer(foto)):null
 const d=JSON.parse(leer(archivo)),altas=d[1].filter(p=>p[1]>=7||datos?.edificios[p[0]])
 if(!altas.length)continue
 try{await prepararSede(celda)}catch{}
 for(const [id,pisos,perfil,crudo,frentes] of altas){
  const ring=crudo.map(([x,z])=>[x/10,z/10]),caras=[],e=datos?.edificios[id]
  if(ring.length<3)continue
  if(e){
   const {o,d:D,f:F,cortes}=e,lista=filas(e,cortes[0]),P=(x,y,z)=>[o[0]+(D[0]*x+F[0]*z)*.01,.16+y*.01,o[1]+(D[1]*x+F[1]*z)*.01]
   for(let i=0;i<cortes[0];i++){
    const q=lista[i],k=q[0],m=MATERIALES[q[1]];lineal.set(q[2]);const c={r:lineal.r,g:lineal.g,b:lineal.b}
    if(k<6){const [,,,a0,a1,b0,b1,e]=q
     caras.push({m,c,p:k<2?[P(e,a0,b0),P(e,a1,b0),P(e,a1,b1),P(e,a0,b1)]:k<4?[P(a0,e,b0),P(a1,e,b0),P(a1,e,b1),P(a0,e,b1)]:[P(a0,b0,e),P(a1,b0,e),P(a1,b1,e),P(a0,b1,e)]})
    }else caras.push({m,c,p:[0,1,2,3].map(v=>P(q[3+3*v],q[4+3*v],q[5+3*v]))})
   }
  }else{
   const b=new Batch(new T.Group(),false)
   b.materiales=w.mats
   b.face=(m,p,c)=>{const q=Array.isArray(c)?c[0]:c;if(q?.isColor)lineal.copy(q);else lineal.set(q);caras.push({m,c:{r:lineal.r,g:lineal.g,b:lineal.b},p:p.map(a=>[a[0],a[1],a[2]])})}
   try{const pasos=edificios(b,[[id,pisos,perfil,ring,frentes]],0);if(pasos)for(const _ of pasos);}catch(x){cuenta.fallos++;if(cuenta.fallos<4)console.warn(id,x.message);continue}
  }
  const r=medir(caras,ring)
  if(!r)continue
  const caja=pisos*ALTO[perfil],aspecto=aspectoEdificio(id,perfil,pisos)
  const urbano=!e&&caras.some(q=>q.m==='urbano')
  const muro=r.muro
  if(!e){
   const g=aspecto.color,igual=muro&&Math.abs(muro[0]-g.r*.4)+Math.abs(muro[1]-g.g*.4)+Math.abs(muro[2]-g.b*.4)<.03
   if(r.cajas.length===1&&Math.abs(r.alto-caja)<3.6&&igual){cuenta.iguales++;continue}
   cuenta.torres++
  }else cuenta.fotos++
  const hex=q=>q?(Math.round(Math.sqrt(q[0])*255)<<16|Math.round(Math.sqrt(q[1])*255)<<8|Math.round(Math.sqrt(q[2])*255)):0x6a6a6a
  const todo=muro??r.techo
  salida[id>>>0]=[r.lados.map(q=>q.area>N*N*.15?[hex(q.muro??todo),Math.round(q.vidrio*100)/100]:[hex(todo),Math.round(r.vidrio*100)/100]),hex(r.techo?.map(v=>Math.min(1,v*(urbano?1.65:1)))??muro),Math.round(r.vidrio*100)/100,...r.cajas.map(q=>q.map(n=>Math.round(n*100)/100))]
 }
}
await w.limpiar()
// Las casas del macromural La Mariposa llevan su pintura también de lejos: así se ve desde la Autopista.
// Van sólo en los colores; su volumen es la caja de catastro, igual que el de sus vecinas.
{
 const {colorMariposa}=await import('../../dist/casasLadera.js')
 const hex=c=>{lineal.set(c);const q=[lineal.r,lineal.g,lineal.b].map(v=>Math.round(Math.sqrt(v*.92)*255));return q[0]<<16|q[1]<<8|q[2]}
 for(let i=0;i<6;i++)for(let j=-31;j<-26;j++){
  const f=celdas.get(i+'_'+j);if(!f)continue
  for(const [id,,,r] of JSON.parse(leer(f))[1]){
   if(salida[id>>>0])continue
   const c=colorMariposa(r.reduce((s,p)=>s+p[0],0)/r.length/10,r.reduce((s,p)=>s+p[1],0)/r.length/10);if(!c)continue
   colores[id>>>0]=[[0,1,2,3].map(()=>[hex(c.muro),.08]),hex(c.techo??'#b4b1a8')];cuenta.mariposa=(cuenta.mariposa??0)+1
  }
 }
}
const ids=Object.keys(salida).map(Number).sort((a,b)=>a-b)
writeFileSync(RAIZ+'source/lejania/reales.json','{\n'+ids.map(i=>`"${i}":${JSON.stringify(salida[i])}`).join(',\n')+'\n}\n')
// id, cuatro lados (color en raíz cuadrada del valor lineal y vidrio en 1/255) y techo: 23 bytes por edificio.
const todos=[...ids,...Object.keys(colores).map(Number)].sort((a,b)=>a-b),bin=Buffer.alloc(todos.length*23)
todos.forEach((id,i)=>{
 const [l,t]=salida[id]??colores[id],k=i*23
 bin.writeUInt32LE(id,k);l.forEach(([c,v],e)=>{bin.writeUIntBE(c,k+4+e*4,3);bin.writeUInt8(Math.round(v*255),k+7+e*4)});bin.writeUIntBE(t,k+20,3)
})
const destino=D+'lejos/colores.bin'
if(!existsSync(destino)||!leer(destino).equals(bin))writeFileSync(destino,gzipSync(bin,{level:9}))
const {createHash}=await import('node:crypto')
writeFileSync(RAIZ+'dist/lejosColores.js','// Versión de ciudad/lejos/colores.bin. Generado por source/lejania/reales.mjs.\nexport const selloColores='+JSON.stringify(createHash('sha1').update(bin).digest('hex').slice(0,8))+'\n')
console.log({...cuenta,total:ids.length})
process.exit(0)
