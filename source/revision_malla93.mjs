// node source/revision_malla93.mjs /ruta/vistas [--dist dist] [--solo nucleo] [--eje] [--muebles]
// Node 18+ e ImageMagick. Inspección geométrica, no captura WebGL. Usa los colores
// de vértice con luz direccional sencilla, sin mapas, sombras, transparencias ni
// animaciones. Como medir_mallas omite árboles. Incluye terreno y pisos altos.
import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
import {readFile,writeFile,mkdir,mkdtemp,rm} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {resolve,join} from 'node:path'
import {fileURLToPath,pathToFileURL} from 'node:url'
import {gunzipSync} from 'node:zlib'

const [destino,...args]=process.argv.slice(2)
assert(destino,'Indique el directorio de salida')
const opcion=(k,d)=>args.includes(k)?args[args.indexOf(k)+1]:d
const dist=resolve(opcion('--dist',fileURLToPath(new URL('../dist/',import.meta.url))))
const solo=opcion('--solo','nucleo,0_0,0_1,1_0,1_1')
const eje=args.includes('--eje')
const muebles=args.includes('--muebles')
const ancho=1920,alto=1080,focal=ancho*.5/Math.tan(53*Math.PI/180)
const nombres={
 'cc57da96cece88777c':'15_93_92',
 '4a144e8d491b5615ac':'93_15_14A',
 '9071e70aeb32391885':'93A_15_14A',
 '7dfbc0a57a9781382f':'93_16_15',
 '854044be189e590dce':'93_16bis_16'
}
const {tramos}=JSON.parse(gunzipSync(await readFile(join(dist,'avance.bin'))))
const puntos=[]
for(const [id,nombre] of Object.entries(nombres)){
 const [,,,,p,longitud]=tramos.find(t=>t[0]===id)
 for(let i=0;i<3;i++){
  let d=(i+.5)*longitud/3
  for(let j=1;j<p.length;j++){
   const [a,b]=p[j-1],dx=p[j][0]-a,dz=p[j][1]-b,L=Math.hypot(dx,dz)
   if(d>L){d-=L;continue}
   for(const signo of [-1,1]){
    const u=signo*(eje?dx:-dz)/L,v=signo*(eje?dz:dx)/L
    const sufijo=(eje?'OE':nombre==='15_93_92'?'EO':'NS')[signo===1?1:0]
    puntos.push({nombre:nombre+'_'+(i+1)+sufijo,x:a+d*dx/L,z:b+d*dz/L,u,v})
   }
   break
  }
 }
}
assert.equal(puntos.length,30)
await mkdir(destino,{recursive:true})

// Reutilizar exactamente el montaje de dist del medidor, cambiando únicamente
// el consumidor de mallas en una copia de trabajo desechable.
const temporal=await mkdtemp(join(tmpdir(),'revision93-'))
const lotes=[]
try{
 const texto=await readFile(new URL('./medir_mallas.mjs',import.meta.url),'utf8')
 const inicio=texto.indexOf('function categoria('),fin=texto.indexOf('async function ejecutar()')
 const cierre=texto.indexOf('\ntry{\n await ejecutar()')
 assert(inicio>0&&fin>inicio&&cierre>fin,'Revisar integración con medir_mallas')
 const ruta=join(temporal,'inspeccion.mjs')
 const parametros=[join(temporal,'aux.csv.gz'),'--dist',dist,'--solo',solo]
 const cabecera=texto.slice(0,inicio)
 assert(cabecera.includes('process.argv.slice(2)'))
 const cuerpo=texto.slice(fin,cierre)
 assert(cuerpo.includes('  medir(scene,altura)'))
 const copia=cabecera.replace('process.argv.slice(2)',()=>JSON.stringify(parametros))+
   'export async function inspeccionar(medir,adicional){\n'+
   cuerpo.replace('  medir(scene,altura)','  medir(scene,altura)\n  await adicional(tmp,scene,altura)')+
   '\ntry{await ejecutar()}finally{await rm(tmp,{recursive:true,force:true})}\n}\n'
 await writeFile(ruta,copia)
 const {inspeccionar}=await import(pathToFileURL(ruta))
 await inspeccionar(recoger,amoblar)
}finally{await rm(temporal,{recursive:true,force:true})}

// El medidor excluye mobiliario descargado a demanda. --muebles añade estos
// lotes auxiliares con el umbral de carga en reposo, sin historial de movimiento.
async function amoblar(tmp,scene,altura){
 if(!muebles)return
 const fuente=await readFile(join(dist,'tramos.js'),'utf8')
 const comienzo=fuente.indexOf('import indice'),inicio=fuente.indexOf('const negro=')
 const fin=fuente.indexOf('let proximo=')
 assert(comienzo>0&&inicio>comienzo&&fin>inicio,'Revisar montaje de tramos')
 const ruta=join(tmp,'mobiliario93.js')
 const indice=await readFile(join(dist,'calle','indice.js'),'utf8')
 await writeFile(ruta,fuente.slice(0,comienzo)+fuente.slice(inicio,fin)+'\nexport {montar}\n'+indice)
 const {default:lista,montar}=await import(pathToFileURL(ruta))
 for(const [id,x,z] of lista){
  const pasos=montar({id},JSON.parse(gunzipSync(await readFile(join(dist,'calle',id+'.bin')))))
  let r
  do{r=pasos.next()}while(!r.done)
  const quitar=r.value
  const grupo=scene.children.at(-1)
  assert.equal(grupo.name,id)
  recoger(grupo,altura,false,{x,z})
  quitar()
 }
}
function recoger(grupo,altura,_local,tramo){
 for(const p of puntos)p.y=altura(p.x,p.z)+1.85
 grupo.updateMatrixWorld(true)
 grupo.traverseVisible(o=>{
  if(!o.isMesh)return
  const m=o.userData.medicion?.[0]||o.material.name
  if(['trunk','ash','oak','follaje'].includes(m))return
  const g=o.geometry,{position:p,color:c}=g.attributes
  const pos=p.clone().applyMatrix4(o.matrixWorld)
  const ix=g.index?.array,n=ix?.length??p.count
  const bloque=new Float32Array(n/3*12)
  let k=0
  for(let j=0;j<n;j+=3){
   const a=ix?ix[j]:j,b=ix?ix[j+1]:j+1,d=ix?ix[j+2]:j+2
   const x=pos.getX(a),y=pos.getY(a),z=pos.getZ(a)
   const X=pos.getX(b),Y=pos.getY(b),Z=pos.getZ(b)
   const h=pos.getX(d),l=pos.getY(d),r=pos.getZ(d)
   if(Math.min(x,X,h)>290||Math.max(x,X,h)<-130||Math.min(z,Z,r)>110||Math.max(z,Z,r)<-245)continue
   const nx=(Y-y)*(r-z)-(Z-z)*(l-y),ny=(Z-z)*(h-x)-(X-x)*(r-z),nz=(X-x)*(l-y)-(Y-y)*(h-x)
   const mag=Math.sqrt(nx*nx+ny*ny+nz*nz)
   if(!(mag>1e-8))continue
   const luz=.6+.49*Math.max(0,(nx*.51+ny*.81+nz*.28)/mag)
   const brillo=luz/3
   bloque[k++]=x;bloque[k++]=y;bloque[k++]=z
   bloque[k++]=X;bloque[k++]=Y;bloque[k++]=Z
   bloque[k++]=h;bloque[k++]=l;bloque[k++]=r
   bloque[k++]=srgb(c?brillo*(c.getX(a)+c.getX(b)+c.getX(d)):luz*o.material.color.r)
   bloque[k++]=srgb(c?brillo*(c.getY(a)+c.getY(b)+c.getY(d)):luz*o.material.color.g)
   bloque[k++]=srgb(c?brillo*(c.getZ(a)+c.getZ(b)+c.getZ(d)):luz*o.material.color.b)
  }
  if(k)lotes.push({a:bloque.slice(0,k),lado:o.material.side,tramo})
 })
}
function srgb(c){return Math.min(255,Math.max(0,Math.round(255*(c<=.0031308?12.92*c:1.055*c**(1/2.4)-.055))))}

const pix=Buffer.alloc(ancho*alto*3),prof=new Float64Array(ancho*alto)
const pitch=(eje?6:14)*Math.PI/180,cos=Math.cos(pitch),sin=Math.sin(pitch)
function pintar(ax,ay,az,bx,by,bz,cx,cy,cz,r,g,b,lado){
 const x0=Math.max(0,Math.ceil(Math.min(ax,bx,cx))),x1=Math.min(ancho-1,Math.floor(Math.max(ax,bx,cx)))
 const y0=Math.max(0,Math.ceil(Math.min(ay,by,cy))),y1=Math.min(alto-1,Math.floor(Math.max(ay,by,cy)))
 if(x1<x0||y1<y0)return
 const det=(bx-ax)*(cy-ay)-(by-ay)*(cx-ax)
 // En pantalla y crece hacia abajo. FrontSide tiene área negativa.
 if(Math.abs(det)<1e-8||(lado===0&&det>0)||(lado===1&&det<0))return
 const ux=(cy-ay)/det,uy=(ax-cx)/det,vx=(ay-by)/det,vy=(bx-ax)/det
 for(let y=y0;y<=y1;y++){
  let u=ux*(x0-ax)+uy*(y-ay),v=vx*(x0-ax)+vy*(y-ay)
  for(let x=x0,i=y*ancho+x0;x<=x1;x++,i++,u+=ux,v+=vx){
   if(u<0||v<0||u+v>1)continue
   const q=az+u*(bz-az)+v*(cz-az)
   if(q<=prof[i])continue
   prof[i]=q
   pix[i*3]=r;pix[i*3+1]=g;pix[i*3+2]=b
  }
 }
}
function vista({x,y,z,u,v,nombre}){
 prof.fill(0);pix.fill(Buffer.from([183,210,228]))
 const p=new Float64Array(9),c=new Float64Array(12),near=.12
 const visibles=lotes.filter(({tramo})=>!tramo||Math.hypot(x-tramo.x,z-tramo.z)<76)
 for(const {a,lado} of visibles)for(let j=0;j<a.length;j+=12){
  let dentro=0
  for(let k=0;k<9;k+=3){
   const dx=a[j+k]-x,dy=a[j+k+1]-y,dz=a[j+k+2]-z,t=u*dx+v*dz
   p[k]=u*dz-v*dx;p[k+1]=sin*t-cos*dy;p[k+2]=cos*t+sin*dy
   if(p[k+2]>=near)dentro++
  }
  if(!dentro||Math.min(p[2],p[5],p[8])>95)continue
  // Recorte por el plano próximo, conservando los triángulos del suelo.
  let n=0
  for(let k=0;k<9;k+=3){
   const l=(k+3)%9
   if(p[k+2]>=near){c[n++]=p[k];c[n++]=p[k+1];c[n++]=p[k+2]}
   if((p[k+2]>=near)!==(p[l+2]>=near)){
    const f=(near-p[k+2])/(p[l+2]-p[k+2])
    c[n++]=p[k]+f*(p[l]-p[k]);c[n++]=p[k+1]+f*(p[l+1]-p[k+1]);c[n++]=near
   }
  }
  for(let k=0;k<n;k+=3){
   const q=c[k+2]=1/c[k+2]
   c[k]=ancho*.5+focal*c[k]*q;c[k+1]=alto*.5+focal*c[k+1]*q
  }
  for(let k=6;k<n;k+=3)pintar(c[0],c[1],c[2],c[k-3],c[k-2],c[k-1],c[k],c[k+1],c[k+2],a[j+9],a[j+10],a[j+11],lado)
 }
 assert(prof.some(q=>q>0),'Vista vacía '+nombre)
 const ruta=join(destino,nombre+'.jpg')
 execFileSync('convert',['-size',ancho+'x'+alto,'-depth','8','rgb:-','-resize','1280x720','-quality','92',ruta],{input:pix})
 console.log(nombre,x.toFixed(2),z.toFixed(2))
}
console.log('Triángulos',lotes.reduce((t,{a})=>t+a.length/12,0))
for(const p of puntos)vista(p)
