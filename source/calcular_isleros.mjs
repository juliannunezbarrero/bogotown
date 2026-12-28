// Calcula y audita la posición exacta del islero y las dimensiones reales del patio
// de cada una de las 53 gasolineras según su geometría 3D real:
//  - 5 estaciones tipo gasolinera(k, quad) (almacenesSurDatos.js y calle13Frentes.js)
//  - 1 estación estacion69.js (Texaco Calle 69 · Cra. 7)
//  - 1 estación calle63.js / calle63Datos.js (Texaco Calle 63 · Cra. 24)
//  - 46 estaciones modeladas con fotos (dist/edificios/*.bin)
//
// Uso CLI:
//   node source/calcular_isleros.mjs --imprimir
import fs from 'node:fs'
import path from 'node:path'
import zlib from 'node:zlib'
import {fileURLToPath} from 'node:url'
import {estaciones as surEst} from '../dist/almacenesSurDatos.js'
import {texaco as tex63} from '../dist/calle63Datos.js'

const __dirname=path.dirname(fileURLToPath(import.meta.url))
const distDir=path.resolve(__dirname,'../dist')

const {hypot,abs,min,max,round,floor,ceil,sqrt,cos,sin,atan2}=Math
const clamp=(v,a,b)=>max(a,min(b,v))
const r1=v=>Math.round(v*10)/10
const r3=v=>Math.round(v*1000)/1000

// Cuadriláteros reales de estaciones generadas con gasolinera(k, quad) en almacenesMarcas.js:
// 4 de almacenesSurDatos.js + Primax Calle 13 · Cra. 58 (dist/calle13Frentes.js:196).
const QUADS_MANUALES=[
 ...surEst.map(([q])=>q),
 [[-3404.8,7458.8],[-3393.4,7461.7],[-3392,7456.2],[-3403.4,7453.3]]
]

const cacheEd=new Map()
function cargarEdificios(id){
 if(cacheEd.has(id))return cacheEd.get(id)
 const ruta=path.join(distDir,'edificios',id+'.bin')
 if(!fs.existsSync(ruta)){cacheEd.set(id,null);return null}
 const raw=fs.readFileSync(ruta)
 const txt=(raw[0]===0x1f&&raw[1]===0x8b?zlib.gunzipSync(raw):raw).toString('utf8')
 const j=JSON.parse(txt)
 const ed=j.edificios||j.fachadas||{}
 cacheEd.set(id,ed)
 return ed
}

const cacheCiu=new Map()
function cargarCiudad(id){
 if(cacheCiu.has(id))return cacheCiu.get(id)
 for(const sub of ['ciudad','ciudad/norte','ciudad/urbana']){
  const ruta=path.join(distDir,sub,id+'.bin')
  if(!fs.existsSync(ruta))continue
  const raw=fs.readFileSync(ruta)
  const txt=(raw[0]===0x1f&&raw[1]===0x8b?zlib.gunzipSync(raw):raw).toString('utf8')
  const d=JSON.parse(txt)
  cacheCiu.set(id,d)
  return d
 }
 cacheCiu.set(id,null)
 return null
}

// Margen en metros desde (x,z) al borde de la calzada más cercana (>0 fuera, <0 dentro).
export function margenACalzada(x,z){
 const ci=round(x/256),cj=round((z+115)/256)
 let mejor=999
 for(let di=-1;di<=1;di++)for(let dj=-1;dj<=1;dj++){
  const d=cargarCiudad(`${ci+di}_${cj+dj}`)
  if(!d||!d[0])continue
  for(const r of d[0]){
   const hw=(r[0]||0)*.01 // semiancho en cm -> metros (espacio.js:103)
   const pts=r[3]
   if(!pts||pts.length<2)continue
   for(let i=1;i<pts.length;i++){
    const x0=pts[i-1][0]*.1,z0=pts[i-1][1]*.1
    const x1=pts[i][0]*.1,z1=pts[i][1]*.1
    const dx=x1-x0,dz=z1-z0,l2=dx*dx+dz*dz
    const t=l2>0?clamp(((x-x0)*dx+(z-z0)*dz)/l2,0,1):0
    const dist=hypot(x-(x0+t*dx),z-(z0+t*dz))-hw
    if(dist<mejor)mejor=dist
   }
  }
 }
 return mejor
}

function despejeRectangulos(px,pz,islas){
 let mejor=1e9
 for(const {cx,cz,ux,uz,hw,hd} of islas){
  const dx=px-cx,dz=pz-cz
  const du=dx*ux+dz*uz,dv=-dx*uz+dz*ux
  const ax=max(0,abs(du)-hw),az=max(0,abs(dv)-hd)
  const d=ax===0&&az===0?-min(hw-abs(du),hd-abs(dv)):hypot(ax,az)
  if(d<mejor)mejor=d
 }
 return mejor
}

function modeloQuad(g){
 const mq=QUADS_MANUALES.find(q=>{
  const cx=q.reduce((s,p)=>s+p[0],0)/4
  const cz=q.reduce((s,p)=>s+p[1],0)/4
  return hypot(cx-g.x,cz-g.z)<5
 })
 if(!mq)return null
 const [a,b,c,d]=mq
 const ex=b[0]-a[0],ez=b[1]-a[1],W=hypot(ex,ez),ux=ex/W,uz=ez/W
 const nx=d[0]-a[0],nz=d[1]-a[1],D=hypot(nx,nz),vx=nx/D,vz=nz/D
 const cx=(a[0]+b[0]+c[0]+d[0])/4,cz=(a[1]+b[1]+c[1]+d[1])/4
 // almacenesMarcas.js:467 -> dos islas en t=0.2 y t=0.8 a lo largo de a->b, zócalo 4.4 x 1.1 m
 const islas=[0.2,0.8].map(t=>({
  cx:a[0]+ex*t+nx*.5,cz:a[1]+ez*t+nz*.5,
  ux,uz,hw:2.2,hd:.55
 }))
 const candidatos=[]
 if(W<=16)candidatos.push([cx,cz])
 for(const isl of islas){
  candidatos.push([isl.cx+vx*1.75,isl.cz+vz*1.75])
  candidatos.push([isl.cx-vx*1.75,isl.cz-vz*1.75])
 }
 candidatos.push([cx,cz])
 return {tipo:'quad',ux,uz,mediaL:r1(W/2),mediaW:r1(D/2),islas,candidatos}
}

function modeloEstacion69(g){
 if(hypot(873.45-g.x,2688.2-g.z)>=5)return null
 const ang=atan2(-30,1.5),ux=cos(ang),uz=sin(ang)
 // estacion69.js:6,12 -> islas en s=-10, 0, +10 de 4.28 x 1.18 m
 const islas=[-10,0,10].map(s=>({
  cx:873.45+s*ux,cz:2688.2+s*uz,
  ux,uz,hw:2.14,hd:.59
 }))
 // Perpendicular a la isla central (lado hacia la 7a y lado opuesto)
 const candidatos=[
  [873.45+1.85*uz,2688.2-1.85*ux],
  [873.45-1.85*uz,2688.2+1.85*ux]
 ]
 return {tipo:'estacion69',ux,uz,mediaL:15.1,mediaW:4.2,islas,candidatos}
}

function modeloCalle63(g){
 if(hypot(tex63.x-g.x,tex63.z-g.z)>=5)return null
 const ang=1.279,ux=cos(ang),uz=sin(ang)
 // calle63.js:239 -> islas en t=-0.36, 0, +0.36 de 3.2 x 1.0 m
 const islas=[-0.36,0,0.36].map(t=>({
  cx:tex63.x+ux*tex63.largo*t,cz:tex63.z+uz*tex63.largo*t,
  ux,uz,hw:1.6,hd:.5
 }))
 const candidatos=[
  [tex63.x-uz*1.75,tex63.z+ux*1.75],
  [tex63.x+uz*1.75,tex63.z-ux*1.75]
 ]
 return {tipo:'calle63',ux,uz,mediaL:14.5,mediaW:4.5,islas,candidatos}
}

const cacheGridFoto=new Map()
function construirGridFoto(id,e){
 if(cacheGridFoto.has(id))return cacheGridFoto.get(id)
 const {o,d,f,caras,columnas}=e
 const det=d[0]*f[1]-d[1]*f[0]
 const n=columnas?columnas[0].length:(caras?.length||0)
 const v=columnas?(i,j)=>columnas[j][i]:(i,j)=>caras[i][j]
 let minU=1e9,maxU=-1e9,minV=1e9,maxV=-1e9
 const muros=[],techos=[]
 let ob=0
 for(let i=0;i<n;i++){
  const k=v(i,0)
  let u0,u1,v0,v1,y0,y1
  if(k<6){
   const a0=v(i,3)*.01,a1=v(i,4)*.01,b0=v(i,5)*.01,b1=v(i,6)*.01,c=v(i,7)*.01
   if(k<2){u0=u1=c;y0=min(a0,a1);y1=max(a0,a1);v0=min(b0,b1);v1=max(b0,b1)}
   else if(k<4){u0=min(a0,a1);u1=max(a0,a1);y0=y1=c;v0=min(b0,b1);v1=max(b0,b1)}
   else{u0=min(a0,a1);u1=max(a0,a1);y0=min(b0,b1);y1=max(b0,b1);v0=v1=c}
  }else{
   let lu0=1e9,lu1=-1e9,ly0=1e9,ly1=-1e9,lv0=1e9,lv1=-1e9
   for(let p=0;p<4;p++){
    const base=3+p*3
    const val=col=>col<8?v(i,col):(columnas?columnas[col][ob]:caras[i][col])
    const pu=val(base)*.01,py=val(base+1)*.01,pv=val(base+2)*.01
    if(pu<lu0)lu0=pu;if(pu>lu1)lu1=pu
    if(py<ly0)ly0=py;if(py>ly1)ly1=py
    if(pv<lv0)lv0=pv;if(pv>lv1)lv1=pv
   }
   ob++
   u0=lu0;u1=lu1;y0=ly0;y1=ly1;v0=lv0;v1=lv1
  }
  if(u0<minU)minU=u0;if(u1>maxU)maxU=u1
  if(v0<minV)minV=v0;if(v1>maxV)maxV=v1
  if(y1>.28&&y0<2.15&&k!==2&&k!==3)muros.push({u0,u1,v0,v1})
  if(y0>=2.9&&y0<=8.5&&(u1-u0)*(v1-v0)>2)techos.push({u0,u1,v0,v1})
 }
 const step=.25,pad=3.0
 const gU0=minU-pad,gV0=minV-pad
 const cols=ceil((maxU-minU+2*pad)/step)+1
 const rows=ceil((maxV-minV+2*pad)/step)+1
 const wall=new Uint8Array(cols*rows)
 const roof=new Uint8Array(cols*rows)
 for(const w of muros){
  const c0=max(0,floor((w.u0-.14-gU0)/step))
  const c1=min(cols-1,ceil((w.u1+.14-gU0)/step))
  const r0=max(0,floor((w.v0-.14-gV0)/step))
  const r1=min(rows-1,ceil((w.v1+.14-gV0)/step))
  for(let r=r0;r<=r1;r++)for(let c=c0;c<=c1;c++)wall[r*cols+c]=1
 }
 for(const rf of techos){
  const c0=max(0,floor((rf.u0-gU0)/step))
  const c1=min(cols-1,floor((rf.u1-gU0)/step))
  const r0=max(0,floor((rf.v0-gV0)/step))
  const r1=min(rows-1,floor((rf.v1-gV0)/step))
  for(let r=r0;r<=r1;r++)for(let c=c0;c<=c1;c++)roof[r*cols+c]=1
 }
 // Flood-fill desde el borde exterior: todo lo inalcanzable es interior de bomba/columna/oficina/tienda.
 const open=new Uint8Array(cols*rows)
 const queue=new Int32Array(cols*rows)
 let qh=0,qt=0
 const push=(r,c)=>{const k=r*cols+c;if(!wall[k]&&!open[k]){open[k]=1;queue[qt++]=k}}
 for(let c=0;c<cols;c++){push(0,c);push(rows-1,c)}
 for(let r=0;r<rows;r++){push(r,0);push(r,cols-1)}
 while(qh<qt){
  const k=queue[qh++],r=(k/cols)|0,c=k-r*cols
  if(r>0)push(r-1,c)
  if(r+1<rows)push(r+1,c)
  if(c>0)push(r,c-1)
  if(c+1<cols)push(r,c+1)
 }
 const edge=[]
 for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){
  const k=r*cols+c
  if(open[k])continue
  if((r>0&&open[k-cols])||(r+1<rows&&open[k+cols])||(c>0&&open[k-1])||(c+1<cols&&open[k+1]))edge.push([r,c])
 }
 const res={o,d,f,det,minU,maxU,minV,maxV,step,gU0,gV0,cols,rows,open,roof,edge}
 cacheGridFoto.set(id,res)
 return res
}

function buscarFoto(g){
 const ci=round(g.x/256),cj=round((g.z+115)/256)
 let mejor=null,mejorD=1e9
 for(let di=-1;di<=1;di++)for(let dj=-1;dj<=1;dj++){
  const ed=cargarEdificios(`${ci+di}_${cj+dj}`)
  if(!ed)continue
  for(const [id,e] of Object.entries(ed)){
   const {o,d,f}=e,det=d[0]*f[1]-d[1]*f[0]
   const dx=g.x-o[0],dz=g.z-o[1]
   const lu=(dx*f[1]-dz*f[0])/det,lv=(d[0]*dz-d[1]*dx)/det
   if(lu>-5&&lu<95&&lv>-5&&lv<95){
    const grid=construirGridFoto(id,e)
    const cu=(grid.minU+grid.maxU)/2,cv=(grid.minV+grid.maxV)/2
    const dd=hypot(o[0]+d[0]*cu+f[0]*cv-g.x,o[1]+d[1]*cu+f[1]*cv-g.z)
    if(dd<mejorD){mejorD=dd;mejor={id,grid}}
   }
  }
 }
 return mejor
}

function despejeEnGrid(grid,wx,wz){
 const {o,d,f,det,step,gU0,gV0,cols,rows,open,edge}=grid
 const lu=((wx-o[0])*f[1]-(wz-o[1])*f[0])/det
 const lv=(d[0]*(wz-o[1])-d[1]*(wx-o[0]))/det
 const c=floor((lu-gU0)/step),r=floor((lv-gV0)/step)
 if(c<0||c>=cols||r<0||r>=rows)return {despeje:3,adentro:false}
 const k=r*cols+c
 const estaAbierto=!!open[k]
 let minD2=1e9
 for(let i=0;i<edge.length;i++){
  const dr=r-edge[i][0],dc=c-edge[i][1]
  const d2=dr*dr+dc*dc
  if(d2<minD2)minD2=d2
 }
 const dist=edge.length?sqrt(minD2)*step:3
 return {despeje:estaAbierto?dist:-dist,adentro:!estaAbierto}
}

function calcularUna(g){
 const manual=modeloQuad(g)||modeloEstacion69(g)||modeloCalle63(g)
 if(manual){
  let mejor=null
  for(const [px,pz] of manual.candidatos){
   const despeje=despejeRectangulos(px,pz,manual.islas)
   const margenVia=margenACalzada(px,pz)
   const score=(margenVia<.4?-200+(margenVia-.4)*100:0)+min(despeje,2.5)*10+min(max(margenVia,-2),4)*.2
   if(!mejor||score>mejor.score){
    mejor={px,pz,despeje,margenVia,score}
   }
  }
  return {
   marca:g.marca,zona:g.zona,nombre:g.nombre,tipo:manual.tipo,
   x:r1(g.x),z:r1(g.z),ux:r3(manual.ux),uz:r3(manual.uz),
   mediaL:manual.mediaL,mediaW:manual.mediaW,
   isleroX:r1(mejor.px),isleroZ:r1(mejor.pz),
   despeje:mejor.despeje,margenVia:mejor.margenVia,
   distBomba:hypot(mejor.px-g.x,mejor.pz-g.z)
  }
 }
 const foto=buscarFoto(g)
 if(!foto)throw new Error(`No se encontró geometría 3D para ${g.nombre} (${g.x}, ${g.z})`)
 const {grid}=foto
 const {o,d,f,det,minU,maxU,minV,maxV,step,gU0,gV0,cols,rows,open,roof,edge}=grid
 const gu=((g.x-o[0])*f[1]-(g.z-o[1])*f[0])/det
 const gv=(d[0]*(g.z-o[1])-d[1]*(g.x-o[0]))/det

 // Calcular tamaño del patio abierto bajo la cubierta (si existe) para mediaL/mediaW reales.
 let oU0=1e9,oU1=-1e9,oV0=1e9,oV1=-1e9,conTecho=0
 for(let r=0;r<rows;r++){
  const vv=gV0+(r+.5)*step
  if(vv<minV-.5||vv>maxV+.5)continue
  for(let c=0;c<cols;c++){
   const u=gU0+(c+.5)*step
   if(u<minU-.5||u>maxU+.5)continue
   const k=r*cols+c
   if(open[k]&&roof[k]&&hypot(u-gu,vv-gv)<=18){
    if(u<oU0)oU0=u;if(u>oU1)oU1=u
    if(vv<oV0)oV0=vv;if(vv>oV1)oV1=vv
    conTecho++
   }
  }
 }
 const spanU=conTecho>=16?oU1-oU0:maxU-minU
 const spanV=conTecho>=16?oV1-oV0:maxV-minV
 const dl=hypot(d[0],d[1])||1,fl=hypot(f[0],f[1])||1
 const usarD=spanU>=spanV
 const ux=(usarD?d[0]/dl:f[0]/fl),uz=(usarD?d[1]/dl:f[1]/fl)
 const mediaL=r1(clamp((usarD?spanU:spanV)/2,4.5,16))
 const mediaW=r1(clamp((usarD?spanV:spanU)/2,4.5,12))

 let mejor=null
 for(let r=0;r<rows;r++){
  const vv=gV0+(r+.5)*step
  if(vv<minV-.5||vv>maxV+.5)continue
  for(let c=0;c<cols;c++){
   const u=gU0+(c+.5)*step
   if(u<minU-.5||u>maxU+.5)continue
   const k=r*cols+c
   if(!open[k])continue
   const distG=hypot(u-gu,vv-gv)
   if(distG>16)continue
   let minD2=1e9
   for(let i=0;i<edge.length;i++){
    const dr=r-edge[i][0],dc=c-edge[i][1]
    const d2=dr*dr+dc*dc
    if(d2<minD2)minD2=d2
   }
   const cl=edge.length?sqrt(minD2)*step:3
   if(cl<1.05)continue
   const wx=o[0]+d[0]*u+f[0]*vv,wz=o[1]+d[1]*u+f[1]*vv
   const margenVia=margenACalzada(wx,wz)
   const inFoot=u>=minU&&u<=maxU&&vv>=minV&&vv<=maxV
   let score=min(cl,2.2)*8-max(0,cl-2.6)*3
   if(inFoot)score+=10
   if(roof[k])score+=6
   if(margenVia<.4)score-=200+(.4-margenVia)*100
   score-=distG*1.1
   if(!mejor||score>mejor.score){
    mejor={wx,wz,cl,margenVia,distG,score,underRoof:!!roof[k]}
   }
  }
 }
 if(!mejor)throw new Error(`No se encontró espacio libre (>=1.05 m) en ${g.nombre}`)
 return {
  marca:g.marca,zona:g.zona,nombre:g.nombre,tipo:'foto',id:foto.id,
  x:r1(g.x),z:r1(g.z),ux:r3(ux),uz:r3(uz),
  mediaL,mediaW,
  isleroX:r1(mejor.wx),isleroZ:r1(mejor.wz),
  despeje:mejor.cl,margenVia:mejor.margenVia,
  distBomba:hypot(mejor.wx-g.x,mejor.wz-g.z),
  underRoof:mejor.underRoof
 }
}

export function calcularGasolineras(lista){
 return lista.map(calcularUna)
}

export function auditarGasolineras(lista){
 let ok=true,minDespeje=1e9
 const resultados=[]
 for(const g of lista){
  const ix=g.isleroX??g.x,iz=g.isleroZ??g.z
  const distBomba=hypot(ix-g.x,iz-g.z)
  const margenVia=margenACalzada(ix,iz)
  const manual=modeloQuad(g)||modeloEstacion69(g)||modeloCalle63(g)
  let despeje,adentro,tipo
  if(manual){
   tipo=manual.tipo
   despeje=despejeRectangulos(ix,iz,manual.islas)
   adentro=despeje<0
  }else{
   tipo='foto'
   const foto=buscarFoto(g)
   if(!foto)throw new Error(`Sin geometría 3D para ${g.nombre}`)
   const r=despejeEnGrid(foto.grid,ix,iz)
   despeje=r.despeje;adentro=r.adentro
  }
  if(adentro||despeje<1.0)ok=false
  if(despeje<minDespeje)minDespeje=despeje
  resultados.push({nombre:g.nombre,tipo,despeje,adentro,margenVia,distBomba})
 }
 return {ok,minDespeje,resultados}
}

function leerBaseCombustible(){
 const txt=fs.readFileSync(path.join(distDir,'combustible.js'),'utf8')
 const i=txt.indexOf('const BASE_GASOLINERAS=[')
 const j=txt.indexOf('\n]\n',i)
 const bloque=txt.slice(i+23,j+2)
 const filas=new Function('return '+bloque)()
 return filas.map(([marca,zona,x,z,ux=1,uz=0,mediaL=7])=>({marca,zona,nombre:`${marca} ${zona}`,x,z,ux,uz,mediaL}))
}

if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 const imprimir=process.argv.includes('--imprimir')
 const base=leerBaseCombustible()
 const calc=calcularGasolineras(base)
 if(imprimir){
  for(let i=0;i<calc.length;i++){
   const c=calc[i]
   const coma=i<calc.length-1?',':''
   console.log(` [${JSON.stringify(c.marca)},${JSON.stringify(c.zona)},${c.x},${c.z},${c.ux},${c.uz},${c.mediaL},${c.mediaW},${c.isleroX},${c.isleroZ}]${coma}`)
  }
 }
 let minD=1e9,maxDist=0,enVia=[]
 for(const c of calc){
  if(c.despeje<minD)minD=c.despeje
  if(c.distBomba>maxDist)maxDist=c.distBomba
  if(c.margenVia<.3)enVia.push(`${c.nombre} (${c.margenVia.toFixed(2)}m)`)
 }
 console.error(`RESUMEN: ${calc.length} estaciones | minDespeje=${minD.toFixed(2)}m | maxDistBomba=${maxDist.toFixed(1)}m | enVia=${enVia.length}${enVia.length?' -> '+enVia.join(', '):''}`)
 const aud=auditarGasolineras(calc)
 console.error(`AUDITORIA REDONDEADA: ok=${aud.ok} | minDespeje=${aud.minDespeje.toFixed(2)}m`)
 const malos=aud.resultados.filter(r=>r.adentro||r.despeje<1.0||r.distBomba>12.5)
 if(malos.length)console.error('MALOS:',malos)
}
