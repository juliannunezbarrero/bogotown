// Qué cubre de verdad cada ladera aprobada (copas, matorral, potrero), leído de la imagen aérea.
// Es la versión para laderas de source/parques/cobertura.mjs: allí se decide por el color de cada
// metro y en una ladera eso confunde la sombra del cerro y el matorral con copa. Aquí se mira la
// textura: el contraste local dividido por la luz media de la vecindad no cambia con la sombra.
//   node source/vacios/coberturaLaderas.mjs [id,id…] [--ver carpeta] [--imagenes carpeta]
// Escribe source/vacios/datos/cobertura_laderas.json. Sin ids procesa todas las laderas y cerros de
// aprobadas.json; con ids, sólo reemplaza ésas. Las imágenes se bajan a una carpeta temporal y se
// descartan (--imagenes las conserva fuera del repositorio para repetir sin bajarlas).
// Clases por píxel de 4 m: 0 otra cosa (techo, vía, suelo desnudo), 1 potrero, 2 copa, 3 matorral.
// Fuente: Esri World Imagery (sólo se mira; ninguna imagen entra al juego).
import {readFileSync,writeFileSync,existsSync,mkdtempSync,mkdirSync,rmSync} from 'node:fs'
import {spawnSync} from 'node:child_process'
import {tmpdir} from 'node:os'
import {coberturaSuelo} from '../../dist/sueloPintado.js'
import {Rejilla,RAIZ,aGeo} from '../parques/comun.mjs'
const DATOS=RAIZ+'source/vacios/datos/',SALIDA=DATOS+'cobertura_laderas.json'
export const PASO=4
export const esLadera=a=>/^Ladera|cerro/.test(a.motivo)
export function laderas(){
 const cat=new Map(JSON.parse(readFileSync(DATOS+'clasificacion.json','utf8')).map(m=>[m.id,m]))
 return JSON.parse(readFileSync(DATOS+'aprobadas.json','utf8')).filter(esLadera).map(a=>({...a,...cat.get(a.id),motivo:a.motivo}))
}
// Celdas pintadas (dist/sueloPintado.js) que pueden ser de la mancha: (x,z) es su centro de masa, así
// que toda ella cabe en centro ± ancho y ± alto. De sobra: quien planta vuelve a cortar por la máscara.
export function celdasDe(m){
 const s=[]
 for(let i=Math.floor((m.x-m.ancho+128)/256);i<=Math.floor((m.x+m.ancho+128)/256);i++)
  for(let j=Math.floor((m.z-m.alto+243)/256);j<=Math.floor((m.z+m.alto+243)/256);j++)if(coberturaSuelo(i,j))s.push(i+'_'+j)
 return s
}
// Celda -> clases de sus 64×64 píxeles de 4 m, por filas desde la esquina noroccidental.
export function leerCoberturaLaderas(){
 const d=JSON.parse(readFileSync(SALIDA,'utf8')),m=new Map()
 for(const [id,t] of Object.entries(d.celdas)){
  const b=Buffer.from(t,'base64'),c=new Uint8Array(4096)
  for(let k=0;k<4096;k++)c[k]=b[k>>2]>>((k&3)*2)&3
  m.set(id,c)
 }
 return m
}
// Media de una ventana cuadrada de 2r+1 con tabla de sumas.
function media(v,W,H,r){
 const s=new Float64Array((W+1)*(H+1)),o=new Float32Array(W*H)
 for(let y=0;y<H;y++){let f=0;for(let x=0;x<W;x++){f+=v[y*W+x];s[(y+1)*(W+1)+x+1]=s[y*(W+1)+x+1]+f}}
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){
  const a=Math.max(0,x-r),b=Math.min(W,x+r+1),c=Math.max(0,y-r),d=Math.min(H,y+r+1)
  o[y*W+x]=(s[d*(W+1)+b]-s[c*(W+1)+b]-s[d*(W+1)+a]+s[c*(W+1)+a])/((b-a)*(d-c))
 }
 return o
}
// Tejas del mapa web a nivel 18 (0,6 m por píxel): el servicio que exporta recortes tarda 20 s por
// imagen y falla con varias a la vez. ffmpeg las decodifica todas en una sola pasada.
const Z=2**18,PX=256
const mercator=(lon,lat)=>[(lon+180)/360*Z,(1-Math.asinh(Math.tan(lat*Math.PI/180))/Math.PI)/2*Z]
async function imagen(R,carpeta){
 const claves=new Set()
 for(let x=R.X0;x<=R.X0+R.W;x+=32)for(let z=R.Z0;z<=R.Z0+R.H;z+=32){const [u,v]=mercator(...aGeo(x,z));claves.add(Math.floor(v)+'_'+Math.floor(u))}
 const lista=[...claves],cola=[...lista]
 await Promise.all([1,2,3,4,5,6].map(async()=>{
  for(let c;c=cola.pop();){
   const f=carpeta+'/'+c+'.jpg'
   for(let intento=0;!existsSync(f);intento++){
    try{
     const r=await fetch('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/18/'+c.replace('_','/'),{signal:AbortSignal.timeout(20000)})
     if(!r.ok)throw Error('Sin imagen: '+r.status)
     writeFileSync(f,Buffer.from(await r.arrayBuffer()))
    }catch(e){if(intento>=5)throw e;await new Promise(r=>setTimeout(r,1500*(intento+1)))}
   }
  }}))
 const n=PX*PX*3,raw=spawnSync('ffmpeg',['-loglevel','error','-f','image2pipe','-c:v','mjpeg','-i','-','-f','rawvideo','-pix_fmt','rgb24','-'],{input:Buffer.concat(lista.map(c=>readFileSync(carpeta+'/'+c+'.jpg'))),maxBuffer:2**31}).stdout
 if(raw.length!==n*lista.length)throw Error('Imágenes ilegibles: '+raw.length/n+' de '+lista.length)
 const tejas=new Map(lista.map((c,i)=>[c,i*n]))
 // Remuestreo a 1 m sobre los ejes del juego.
 const c=[0,1,2].map(()=>new Float32Array(R.W*R.H))
 for(let k=0;k<R.W*R.H;k++){
  const [x,z]=R.centro(k);let n=0
  for(const [dx,dz] of [[-.25,-.25],[.25,-.25],[-.25,.25],[.25,.25]]){
   const [u,v]=mercator(...aGeo(x+dx,z+dz)),a=Math.floor(u),b=Math.floor(v),t=tejas.get(b+'_'+a)
   if(t===undefined)continue
   const o=t+(Math.floor((v-b)*PX)*PX+Math.floor((u-a)*PX))*3
   c[0][k]+=raw[o];c[1][k]+=raw[o+1];c[2][k]+=raw[o+2];n++
  }
  if(n)for(const q of c)q[k]/=n
 }
 return c
}
export function clasificar([r,g,b],W,H){
 const N=W*H,l=new Float32Array(N);for(let k=0;k<N;k++)l[k]=(r[k]+g[k]+b[k])/3
 // Un sendero de tierra entre matorral es una raya clara: sin recortarla sube el contraste de toda la
 // vecindad y sale como copa.
 const ancha=media(l,W,H,12);for(let k=0;k<N;k++)l[k]=Math.min(l[k],ancha[k]*1.8+4)
 const suave=media(l,W,H,4),d2=new Float32Array(N);for(let k=0;k<N;k++)d2[k]=(l[k]-suave[k])**2
 const var_=media(d2,W,H,6),luz=media(l,W,H,6),R=media(r,W,H,3),G=media(g,W,H,3),B=media(b,W,H,3)
 const w=W/PASO,h=H/PASO,clase=new Uint8Array(w*h)
 for(let v=0;v<h;v++)for(let u=0;u<w;u++){
  const k=(v*PASO+2)*W+u*PASO+2,m=(R[k]+G[k]+B[k])/3
  const f={m,rel:Math.sqrt(var_[k])/(luz[k]+6),verde:(G[k]-R[k])/(m+6),azul:(B[k]-Math.min(R[k],G[k]))/(m+6),sat:(Math.max(R[k],G[k],B[k])-Math.min(R[k],G[k],B[k]))/(m+6)}
  clase[v*w+u]=decidir(f)
 }
 return {clase,w,h}
}
function decidir({m,rel,verde,azul,sat}){
 if(m>118||azul>.12&&m>45||sat<.12&&m>70)return 0
 if(m<60&&sat<.1)return m<30&&rel>.3?2:0 // negro sin color: charco, llantas, material de cantera
 if(verde>.8)return 1 // pradera húmeda: verde pleno y lisa, sólo tiene bordes
 // En sombra o con sol bajo las copas pierden color; el matorral y el pajonal lo conservan.
 if(m<38&&verde>-.1&&(m<16?rel>.2:sat<.47&&rel>.23))return 2
 if(m<38&&sat>.55&&rel<.36&&verde>.03)return rel>.17?3:1
 if(rel>.27&&verde>(m<48?-.32:-.12)&&m<75)return 2 // los pinares oscuros tiran a rojizo
 if(rel>.17&&verde>.03&&m<85)return 3
 return 1
}
// Mayoría en 3×3 para quitar píxeles sueltos.
export function limpiar(c,w,h){
 const o=c.slice()
 for(let v=1;v<h-1;v++)for(let u=1;u<w-1;u++){
  const n=[0,0,0,0];for(let b=-1;b<=1;b++)for(let a=-1;a<=1;a++)n[c[(v+b)*w+u+a]]++
  const k=v*w+u,t=n.indexOf(Math.max(...n));if(n[c[k]]<=2)o[k]=t
 }
 // Huecos de potrero de menos de 0,25 ha encerrados por matorral o copa: es matorral parejo.
 const visto=new Uint8Array(w*h)
 for(let s=0;s<w*h;s++){
  if(o[s]!==1||visto[s])continue
  const pila=[s],comp=[];visto[s]=1;let borde=0,verde=0
  while(pila.length){
   const k=pila.pop(),u=k%w;comp.push(k)
   for(const q of [u?k-1:-1,u<w-1?k+1:-1,k-w,k+w]){
    if(q<0||q>=w*h)continue
    if(o[q]===1){if(!visto[q]){visto[q]=1;pila.push(q)}}else{borde++;if(o[q]>1)verde++}
   }
  }
  if(comp.length<=156&&verde>=borde*.9)for(const k of comp)o[k]=3
 }
 return o
}
if(import.meta.url==='file://'+process.argv[1]){
 const a=process.argv.slice(2),op=k=>{const i=a.indexOf('--'+k);return i<0?undefined:a.splice(i,2)[1]}
 const ver=op('ver'),conservar=op('imagenes'),ids=a[0]?.split(',').map(Number)
 const temporal=conservar??mkdtempSync(tmpdir()+'/laderas-');mkdirSync(temporal,{recursive:true});if(ver)mkdirSync(ver,{recursive:true})
 const previo=existsSync(SALIDA)?JSON.parse(readFileSync(SALIDA,'utf8')).celdas:{},salida=ids?previo:{},hechas=new Set()
 for(const m of laderas()){
  if(ids&&!ids.includes(m.id))continue
  const R=new Rejilla(celdasDe(m),1),canales=await imagen(R,temporal),{clase:cruda,w,h}=clasificar(canales,R.W,R.H),clase=limpiar(cruda,w,h)
  for(const id of celdasDe(m)){
   if(hechas.has(id))continue // dos laderas pueden compartir celda: es la misma imagen
   hechas.add(id)
   const [i,j]=id.split('_').map(Number),u0=(i*256-128-R.X0)/PASO,v0=(j*256-243-R.Z0)/PASO,bytes=new Uint8Array(1024)
   for(let k=0;k<4096;k++)bytes[k>>2]|=clase[(v0+(k>>6))*w+u0+(k&63)]<<((k&3)*2)
   salida[id]=Buffer.from(bytes).toString('base64')
  }
  const n=[0,0,0,0];for(const c of clase)n[c]++
  console.log(m.id,`${R.W}×${R.H} m; otra ${n.map(v=>Math.round(v/clase.length*100)+' %').join(', ')} (otra, potrero, copa, matorral)`)
  if(ver){
   // Foto, foto con la clase encima (verde copa, amarillo matorral, sin color potrero, magenta otra).
   const col=[[255,0,255],null,[0,255,60],[255,220,0]],W=R.W,img=Buffer.alloc(W*2*R.H*3)
   const claro=v=>Math.min(255,255*(v/255)**.65)
   for(let y=0;y<R.H;y++)for(let x=0;x<W;x++){
    const k=y*W+x,c=col[clase[(y>>2)*w+(x>>2)]],p=canales.map(q=>claro(q[k]))
    for(let j=0;j<3;j++){img[(y*W*2+x)*3+j]=p[j];img[(y*W*2+W+x)*3+j]=c?p[j]*.62+c[j]*.38:p[j]}
   }
   spawnSync('ffmpeg',['-loglevel','error','-y','-f','ppm_pipe','-i','-','-q:v','3','-vf',`scale='min(2000,iw)':-1`,ver+'/'+m.id+'.jpg'],{timeout:60000,input:Buffer.concat([Buffer.from(`P6 ${W*2} ${R.H} 255\n`),img])})
  }
 }
 if(!conservar)rmSync(temporal,{recursive:true,force:true})
 const texto=JSON.stringify({fuente:'Esri World Imagery, consultada 2026-12-21; sólo clasificación derivada',paso:PASO,
  clases:['otra','potrero','copa','matorral'],formato:'celda: 64×64 píxeles de 2 bits, por filas desde la esquina noroccidental, en base64',celdas:salida}).replaceAll('","','",\n"')
 writeFileSync(SALIDA,texto+'\n');console.log(SALIDA,Buffer.byteLength(texto),'bytes')
}
