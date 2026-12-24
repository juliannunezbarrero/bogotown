// Manchas de vacío contiguas en todo el mapa (el raster está en raster.mjs).
//   node manchas.mjs <raíz del repo> <carpeta de salida> [--sin-pintar] [--sin etiqueta]
import {writeFileSync} from 'node:fs'
import {deflateSync} from 'node:zlib'
import {rasterVacios,P} from './raster.mjs'
// Por omisión cuenta como pasto el suelo pintado (dist/sueloPintado.js). Con --sin-pintar
// reproduce el raster original, el único con el que las ids coinciden con clasificacion.json.
// Con --sin etiqueta mide como si no existieran las zonas con esa etiqueta (p. ej. cobertura).
const args=process.argv.slice(2).filter(a=>a!=='--sin-pintar'),e=args.indexOf('--sin'),sin=e<0?undefined:args.splice(e,2)[1],pintado=!process.argv.includes('--sin-pintar')
const raiz=args[0],sal=args[1]
const {celdas,G,M,manchas,W,H,X0,Z0,pintados}=await rasterVacios(raiz,{pintado,sin})
if(pintado)console.log('suelo pintado de pasto:',(pintados*P*P/1e6).toFixed(2),'km2 de concreto por defecto')
manchas.sort((p,q)=>q.area-p.area)
// Vía con nombre más cercana y coordenada geográfica, para ubicar cada mancha.
const porCelda=new Map(celdas.map(c=>[c.i+'_'+c.j,c]))
function ubicar(m){
 const i=Math.floor((m.x+128)/256),j=Math.floor((m.z+243)/256);let mejor=Infinity,nombre=''
 for(let di=-1;di<=1;di++)for(let dj=-1;dj<=1;dj++){
  const c=porCelda.get((i+di)+'_'+(j+dj));if(!c)continue
  for(const v of c.d[0]||[]){const n=v[2];if(!n||/^(Vía local|Vía de servicio|Conector)$/.test(n)||!Array.isArray(v[3]))continue
   for(const [x,z] of v[3]){const dd=Math.hypot(x/10-m.x,z/10-m.z);if(dd<mejor){mejor=dd;nombre=n}}}
 }
 const a=.889*m.x-.4579*m.z,b=-.4579*m.x-.889*m.z
 return {celda:i+'_'+j,grupo:porCelda.get(i+'_'+j)?.grupo||'',via:nombre,lat:+(b/110585+4.6771797).toFixed(5),lon:+(a/110954-74.0526848).toFixed(5)}
}
const total=manchas.reduce((s,m)=>s+m.area,0)
console.log('mapa',W*P/1000,'x',H*P/1000,'km; celdas',celdas.length,'; vacío profundo total',(total/1e6).toFixed(1),'km2 en',manchas.length,'manchas')
for(const u of [.1,.25,.5,1,2,5,10,20]){
 const F=manchas.filter(m=>m.area>=u*1e4)
 console.log('umbral ≥',String(u).padStart(4),'ha:',String(F.length).padStart(6),'manchas,',(F.reduce((s,m)=>s+m.area,0)/1e6).toFixed(1).padStart(5),'km2 =',(100*F.reduce((s,m)=>s+m.area,0)/total).toFixed(0)+'% del vacío profundo')
}
// Puntos de muestra dentro de cada mancha (rejilla de 6×6 sobre su caja), para consultar qué hay ahí.
function muestras(m){
 const [a,b,c,d]=m.caja,pts=[]
 for(let gy=0;gy<6;gy++)for(let gx=0;gx<6;gx++){
  const k=Math.round(a+(c-a)*(gx+.5)/6),r=Math.round(b+(d-b)*(gy+.5)/6)
  if(M[r*W+k]===m.id)pts.push([Math.round(X0+(k+.5)*P),Math.round(Z0+(r+.5)*P)])
 }
 const paso=Math.max(1,Math.floor(pts.length/6))
 return pts.filter((_,i)=>i%paso===0).slice(0,6)
}
const top=manchas.filter(m=>m.area>=5000).map(m=>({...m,caja:undefined,muestras:m.area>=5e4?muestras(m):undefined,area:Math.round(m.area),x:Math.round(m.x),z:Math.round(m.z),...ubicar(m)}))
writeFileSync(sal+'/manchas.json',JSON.stringify(top))
for(const m of top.slice(0,25))console.log((m.area/1e4).toFixed(1).padStart(6),'ha',String(m.ancho).padStart(5)+'×'+String(m.alto).padEnd(5),m.grupo.padEnd(7),m.celda.padEnd(8),(m.via||'—').padEnd(34),m.lat+','+m.lon)
// 5) Mapa PNG a 16 m por píxel: rojo = manchas de 1 ha o más, naranja = resto del vacío profundo.
const grande=new Uint8Array(manchas.length+1);for(const m of manchas)if(m.area>=1e4)grande[m.id]=1
const F=8,w=Math.floor(W/F),h=Math.floor(H/F),img=Buffer.alloc((w*3+1)*h)
const color=[[18,18,22],[120,120,128],[150,150,156],[70,72,82],[60,130,70],[60,110,170],[150,130,100],[90,150,90],[200,200,205]]
for(let r=0;r<h;r++){
 img[r*(w*3+1)]=0
 for(let c=0;c<w;c++){
  const cuenta=new Uint16Array(9);let rojo=0,naranja=0
  for(let dy=0;dy<F;dy++)for(let dx=0;dx<F;dx++){const q=(r*F+dy)*W+c*F+dx;cuenta[G[q]]++;if(M[q]){if(grande[M[q]])rojo++;else naranja++}}
  let k=0;for(let t=1;t<9;t++)if(cuenta[t]>cuenta[k])k=t
  let [R,Gc,B]=color[k]
  if(rojo>=F*F*.3)[R,Gc,B]=[225,30,40];else if(naranja>=F*F*.3)[R,Gc,B]=[240,150,40]
  const o=r*(w*3+1)+1+c*3;img[o]=R;img[o+1]=Gc;img[o+2]=B
 }
}
const crc=(()=>{const t=new Uint32Array(256);for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xedb88320^(c>>>1):c>>>1;t[n]=c>>>0}
 return b=>{let c=0xffffffff;for(const x of b)c=t[(c^x)&255]^(c>>>8);return (c^0xffffffff)>>>0}})()
const trozo=(tipo,datos)=>{const l=Buffer.alloc(4);l.writeUInt32BE(datos.length);const td=Buffer.concat([Buffer.from(tipo),datos]);const c=Buffer.alloc(4);c.writeUInt32BE(crc(td));return Buffer.concat([l,td,c])}
const ihdr=Buffer.alloc(13);ihdr.writeUInt32BE(w,0);ihdr.writeUInt32BE(h,4);ihdr[8]=8;ihdr[9]=2
writeFileSync(sal+'/mapa-vacios.png',Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),trozo('IHDR',ihdr),trozo('IDAT',deflateSync(img,{level:6})),trozo('IEND',Buffer.alloc(0))]))
console.log('mapa',w+'×'+h,'px en',sal+'/mapa-vacios.png')
