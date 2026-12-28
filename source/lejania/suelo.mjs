// Imagen del suelo lejano: el color de vías, techos, pasto, agua y losa visto desde lejos.
//   node source/lejania/suelo.mjs [raíz] [--paso 12]   (después de volumenes.py)
// Sale del raster de source/vacios (los mismos datos que dibuja el juego); no usa fotos.
// dist/cerros.js la usa sobre el relieve, sólo desde los cerros, donde el piso real ya no llega.
import {existsSync,readFileSync,writeFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {execFileSync,spawnSync} from 'node:child_process'
import {deflateSync,crc32} from 'node:zlib'
import {rasterVacios,P} from '../vacios/raster.mjs'
import {celdas as guaymaral} from '../../dist/guaymaralDatos.js'
import {colorMariposa} from '../../dist/casasLadera.js'
import {fileURLToPath} from 'node:url'
const args=process.argv.slice(2),op=(k,d)=>{const i=args.indexOf('--'+k);return i<0?d:args[i+1]}
const raiz=args[0]&&!args[0].startsWith('--')?args[0]:fileURLToPath(new URL('../..',import.meta.url)).replace(/\/$/,'')
const paso=+op('paso',12)
const {G,W,H,X0,Z0}=await rasterVacios(raiz,{pintado:true,laderas:true}),bx=X0,bz=Z0
// Aeródromo de Guaymaral: su pasto y su pavimento no están en las celdas (source/guaymaral/construir.py).
for(const [id,o] of Object.entries(guaymaral)){
 const [i,j]=id.split('_').map(Number),x0=(i*256-128-X0)/P,z0=(j*256-243-Z0)/P
 const rellenar=(anillos,v)=>{for(let b=0;b<256/P;b++)for(let a=0;a<256/P;a++){
  const x=(a+.5)*P*10,z=(b+.5)*P*10,q=(z0+b)*W+x0+a;let s=false
  for(const r of anillos)for(let k=0,m=r.length-2;k<r.length;m=k,k+=2)if((r[k+1]>z)!==(r[m+1]>z)&&x<(r[m]-r[k])*(z-r[k+1])/(r[m+1]-r[k+1])+r[k])s=!s
  if(s&&G[q]!==3)G[q]=v
 }}
 for(const r of o.c===1?[[0,0,2560,0,2560,2560,0,2560]]:o.c??[])rellenar([r],7)
 for(const [c,...anillos] of o.p??[])if(c!==1&&c!==3&&c<6)rellenar(anillos,c===4?6:1)
}
// Color sRGB por clase (ver raster.mjs) y techos según los que predominan en la ciudad.
const color=[null,[72,72,76],[142,141,140],null,[74,98,48],[88,116,132],[150,146,138],[84,102,52],[140,140,140]]
const techos=[[150,92,74],[134,84,70],[160,112,88],[136,132,128],[164,160,152],[118,112,110]]
// El macromural La Mariposa se lee desde la Autopista, a donde ya no llegan las casas lejanas: cada manzanita de
// techos lleva el color de su pintura, y también los huecos entre casas, para que las alas no se deshagan.
const pintura=new Map(),mural=(x,z)=>{
 if(x<60||x>1260||z<-7800||z>-6880)return null
 const k=Math.floor(x/8)+'_'+Math.floor(z/8);if(!pintura.has(k)){const c=colorMariposa(x,z)?.muro;pintura.set(k,c?[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)):null)}
 return pintura.get(k)
}
const m=Math.round(paso/P),n=Math.ceil(W/m),alto=Math.ceil(H/m),salida=Buffer.alloc((n*4+1)*alto)
for(let r=0;r<alto;r++)for(let c=0;c<n;c++){
 let R=0,V=0,A=0,k=0
 for(let b=0;b<m;b++)for(let a=0;a<m;a++){
  const x=bx+c*paso+(a+.5)*P,z=bz+r*paso+(b+.5)*P,u=Math.floor((x-X0)/P),v=Math.floor((z-Z0)/P)
  const g=u>=0&&v>=0&&u<W&&v<H?G[v*W+u]:0
  if(!g)continue
  // Un tono por manzana pequeña: de lejos se lee el grano de los techos.
  const h=Math.imul(Math.floor(x/14)*73856093^Math.floor(z/14)*19349663,0x5bd1e995)>>>8
  const q=(g===3||g===2||g===8)&&mural(x,z)||(g===3?techos[h%techos.length]:color[g]);R+=q[0]*q[0];V+=q[1]*q[1];A+=q[2]*q[2];k++
 }
 const o=r*(n*4+1)+1+c*4
 if(k){for(const [q,v] of [R,V,A].entries())salida[o+q]=Math.min(255,Math.round(Math.sqrt(v/k)/6)*6);salida[o+3]=k*2>m*m?255:0}
}
const trozo=(t,d)=>{const b=Buffer.alloc(d.length+12);b.writeUInt32BE(d.length);b.write(t,4,'latin1');d.copy(b,8);b.writeUInt32BE(crc32(b.subarray(4,8+d.length)),8+d.length);return b}
const cab=Buffer.alloc(13);cab.writeUInt32BE(n);cab.writeUInt32BE(alto,4);cab[8]=8;cab[9]=6
const png=Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),trozo('IHDR',cab),trozo('IDAT',deflateSync(salida,{level:9})),trozo('IEND',Buffer.alloc(0))])
// WebP sin pérdidas. Conservar también el color de los píxeles transparentes.
// Comprimir es lo lento: si los píxeles son los mismos, se conserva el archivo publicado.
const f=raiz+'/dist/lejosIndice.js',archivo=raiz+'/dist/ciudad/lejos/suelo.webp',indice=readFileSync(f,'utf8')
const pixeles=createHash('sha1').update(salida).digest('hex').slice(0,10)
const selloWebp=b=>createHash('sha1').update(b).digest('hex').slice(0,6)
let webp=existsSync(archivo)?readFileSync(archivo):null
const esWebp=webp?.length>=20&&webp.toString('ascii',0,4)==='RIFF'&&webp.toString('ascii',8,12)==='WEBP'&&webp.readUInt32LE(4)===webp.length-8
if(!esWebp||!indice.includes(`export const sueloLejos={version:'${selloWebp(webp)}',pixeles:'${pixeles}'`)){
 const codigo="import sys,io;from PIL import Image;b=io.BytesIO();Image.open(sys.stdin.buffer).save(b,'WEBP',lossless=True,quality=100,method=4,exact=True);sys.stdout.buffer.write(b.getvalue())"
 const uv=spawnSync('python3',['-c','from PIL import Image']).status!==0
 webp=execFileSync(uv?'uv':'python3',[...(uv?['run','-q','--with','pillow','python']:[]),'-c',codigo],{input:png,maxBuffer:32<<20})
 writeFileSync(archivo,webp)
}
const version=selloWebp(webp)
writeFileSync(f,indice.replace(/\n*export const sueloLejos=.*\n?/,'\n')+`export const sueloLejos={version:'${version}',pixeles:'${pixeles}',caja:[${bx},${bz},${n*paso},${alto*paso}]}\n`)
console.log('suelo lejano',n+'×'+alto,(webp.length/1024).toFixed(0)+' KB')
