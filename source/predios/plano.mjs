// Plano de trabajo de un predio: imagen aérea girada a los ejes del juego (norte del juego arriba),
// con cuadrícula rotulada en metros del juego y, encima, lo que ya hay en las celdas. Sirve para
// trazar a ojo directamente en coordenadas del juego y para comprobar el trazado. Sólo para mirar.
//   node source/predios/plano.mjs <x0> <z0> <x1> <z1> <salida.jpg> [--px 2] [--celdas] [--trazos archivo.json]
//    [--fuente esri|catastro] [--paso 50]
// --celdas dibuja vías (amarillo), edificios (rojo), zonas (verde, agua azul, piso naranja) y árboles.
// --trazos dibuja {nombre:[[x,z],...]}, los lotes de datos/lotes_<predio>.json o los datos de source/predios/cerramientos/<predio>.json (magenta).
import {readFileSync,writeFileSync,mkdtempSync,rmSync} from 'node:fs'
import {spawnSync} from 'node:child_process'
import {tmpdir} from 'node:os'
import {recorte} from '../vacios/aerea.mjs'
import {aGeo,aJuego,leerCelda} from '../parques/comun.mjs'
const a=process.argv.slice(2),op=(k,d)=>{const i=a.indexOf('--'+k);return i<0?d:a[i+1]}
const [x0,z0,x1,z1]=a.slice(0,4).map(Number),salida=a[4],e=Number(op('px',2)),fuente=op('fuente','esri'),paso=Number(op('paso',50))
const W=Math.round((x1-x0)*e),H=Math.round((z1-z0)*e),img=Buffer.alloc(W*H*3)
const cx=(x0+x1)/2,cz=(z0+z1)/2,medio=Math.ceil(Math.max(x1-x0,z1-z0)*.5*1.35)+8
const n=Math.ceil(medio/420),m=medio/n,px=Math.min(2048,Math.ceil(2*m*Math.max(e,2))),dir=mkdtempSync(tmpdir()+'/plano-'),tejas=[]
const [lonC,latC]=aGeo(cx,cz)
for(let i=0;i<n;i++)for(let j=0;j<n;j++){
 const [x,z]=aJuego(lonC+(2*i+1-n)*m/110954,latC+(2*j+1-n)*m/110585),f=dir+'/'+i+'_'+j+'.jpg'
 for(let k=0;;k++){try{await recorte(x,z,m,f,fuente,px);break}catch(err){if(k>2)throw err;await new Promise(r=>setTimeout(r,2500))}}
 const caja=JSON.parse(readFileSync(f+'.json','utf8')).cajaLonLat
 const raw=spawnSync('ffmpeg',['-loglevel','error','-i',f,'-f','rawvideo','-pix_fmt','rgb24','-'],{maxBuffer:1<<28}).stdout
 if(raw.length!==px*px*3)throw Error('No se pudo leer la imagen')
 tejas.push([caja,raw])
}
rmSync(dir,{recursive:true,force:true})
for(let v=0;v<H;v++)for(let u=0;u<W;u++){
 const [lon,lat]=aGeo(x0+(u+.5)/e,z0+(v+.5)/e)
 for(const [[l0,a0,l1,a1],raw] of tejas){
  const s=Math.floor((lon-l0)/(l1-l0)*px),t=Math.floor((a1-lat)/(a1-a0)*px)
  if(s<0||t<0||s>=px||t>=px)continue
  raw.copy(img,(v*W+u)*3,(t*px+s)*3,(t*px+s)*3+3);break
 }
}
const punto=(u,v,c,q=1)=>{u=Math.round(u);v=Math.round(v);if(u<0||v<0||u>=W||v>=H)return;const k=(v*W+u)*3;for(let i=0;i<3;i++)img[k+i]=img[k+i]*(1-q)+c[i]*q}
const linea=(p,q,c,g=1,op=1)=>{const A=[(p[0]-x0)*e,(p[1]-z0)*e],B=[(q[0]-x0)*e,(q[1]-z0)*e],l=Math.ceil(Math.hypot(B[0]-A[0],B[1]-A[1]))||1
 for(let i=0;i<=l;i++)for(let s=0;s<g;s++)for(let t=0;t<g;t++)punto(A[0]+(B[0]-A[0])*i/l+s,A[1]+(B[1]-A[1])*i/l+t,c,op)}
const poli=(r,c,cerrar,g,q)=>{for(let k=cerrar?0:1;k<r.length;k++)linea(r[(k+r.length-1)%r.length],r[k],c,g,q)}
const G={0:[7,5,5,5,7],1:[2,6,2,2,7],2:[7,1,7,4,7],3:[7,1,7,1,7],4:[5,5,7,1,1],5:[7,4,7,1,7],6:[7,4,7,5,7],7:[7,1,1,1,1],8:[7,5,7,5,7],9:[7,5,7,1,7],'-':[0,0,7,0,0]}
const texto=(s,u,v,c=[255,255,0],k=2)=>{for(const ch of String(s)){for(let r=0;r<5;r++)for(let b=0;b<3;b++){const si=(G[ch]?.[r]??0)>>(2-b)&1;for(let i=0;i<k;i++)for(let j=0;j<k;j++)punto(u+b*k+i,v+r*k+j,si?c:[0,0,0],si?1:.45)}u+=4*k}}
if(a.includes('--celdas')){
 const M=r=>r.map(([x,z])=>[x/10,z/10])
 for(let i=Math.floor((x0+128)/256);i<=Math.floor((x1+128)/256);i++)for(let j=Math.floor((z0+243)/256);j<=Math.floor((z1+243)/256);j++){
  const d=leerCelda(i+'_'+j);if(!d)continue
  for(const [t,r] of d[2])poli(M(r),t===3||t===9||t===10?[60,140,255]:t===5?[255,150,40]:t===2?[0,150,60]:t===1?[90,255,90]:[255,255,255],t<=5,1,.9)
  for(const v of d[0])poli(M(v[3]),[255,230,0],false,2,.8)
  for(const p of d[1])if(Array.isArray(p[3])){poli(M(p[3]),[255,40,40],true,1,1);if(a.includes('--altos')&&p[3].length)texto(Math.round(p[2]),(p[3][0][0]/10-x0)*e,(p[3][0][1]/10-z0)*e,[255,120,120],1)}
  for(const [x,z] of d[3])for(const [s,t] of [[0,0],[1,0],[0,1],[-1,0],[0,-1]])punto((x/10-x0)*e+s,(z/10-z0)*e+t,[0,255,120])
 }
}
for(const archivo of (op('trazos','')||'').split(',').filter(Boolean)){
 const t=JSON.parse(readFileSync(archivo,'utf8'))
 if(Array.isArray(t)){for(const l of t)for(const r of l.anillos)poli(r,[255,0,255],true,2,.75)}
 else if(t.tramos){for(const q of t.tramos)poli(q.puntos,[255,0,255],q.cerrado,2);for(const p of t.porterias??[]){const c=Math.cos(p.rumbo||0)*p.ancho/2,s=Math.sin(p.rumbo||0)*p.ancho/2;linea([p.x-c,p.z-s],[p.x+c,p.z+s],[0,255,255],4)}}
 else for(const r of Object.values(t))poli(r,[255,0,255],true,2)
}
for(let x=Math.ceil(x0/paso)*paso;x<x1;x+=paso){linea([x,z0],[x,z1],[255,255,255],1,.28);texto(x,(x-x0)*e+2,2)}
for(let z=Math.ceil(z0/paso)*paso;z<z1;z+=paso){linea([x0,z],[x1,z],[255,255,255],1,.28);texto(z,2,(z-z0)*e+2)}
const r=spawnSync('ffmpeg',['-loglevel','error','-y','-f','ppm_pipe','-i','-','-q:v','3',salida],{input:Buffer.concat([Buffer.from(`P6 ${W} ${H} 255\n`),img])})
if(r.status)throw Error(String(r.stderr));console.log('ok',salida,W+'x'+H)
