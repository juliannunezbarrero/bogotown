// node source/avioneta/generar.mjs
// Modela la avioneta, hornea la oclusión en los vértices y escribe
// dist/avioneta/{modelo.bin,casco.webp,ala.webp,cabina.webp}. Sin tarjeta gráfica.
import {readFileSync,writeFileSync,mkdirSync,rmSync,mkdtempSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
import {gzipSync} from 'node:zlib'
import {createHash} from 'node:crypto'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {fileURLToPath} from 'node:url'
import {N,Malla,resta,suma,cruz,unir} from './malla.mjs'
import {exterior} from './exterior.mjs'
import {cabina,ATLAS} from './cabina.mjs'
import {pilotoL,PILOTO} from './piloto.mjs'
import {lejos,silueta} from './lejos.mjs'
import {laminaCasco,laminaAla,png,LADO} from './pintura.mjs'
import {oclusion} from './oclusion.mjs'
export const ESCALA=5000
const {min,max,round,hypot}=Math
const inverso=c=>c<=.0031308?c*12.92:1.055*c**(1/2.4)-.055
export function piezas(){
 const {L}=exterior(),c=cabina().L,p=pilotoL()
 for(const k of ['mate','metal'])L.fijo[k].mas(c.fijo[k]);delete c.fijo
 return {...L,...c,...p}
}
const ORDEN=['pintura','ala','metal','mate','vidrio','luz','destello','baliza','tablero']
const mundo=(L,o)=>{const q=(o.pivote??[0,0,0]).slice();if(o.padre)L[o.padre].pivote.forEach((v,i)=>q[i]+=v);return q}
function sombrear(L){
 // Occluyen todas las piezas opacas en reposo, salvo la hélice y el piloto.
 // La pintura solo se oscurece con piezas grandes: una manija mancharía la puerta.
 const esc=[],grandes=[]
 for(const [n,o] of Object.entries(L))for(const k of ORDEN)if(o[k]&&!['vidrio','luz','destello'].includes(k)&&!/palas|cono|piloto|brazo|manos/.test(n)){
  const p=mundo(L,o),d=o[k].d;for(let i=0;i<d.length;i+=N){const q=[d[i]+p[0],d[i+1]+p[1],d[i+2]+p[2]];esc.push(...q);if(k==='pintura'||k==='ala')grandes.push(...q)}
 }
 const todo=oclusion(Float32Array.from(esc)),chapa=oclusion(Float32Array.from(grandes));let n=0
 for(const [nombre,o] of Object.entries(L))for(const k of ['pintura','ala','metal','mate']){
  if(!o[k]||/palas|cono/.test(nombre))continue
  const p=mundo(L,o),d=o[k].d,memo=new Map()
  let base=null;if(o.desde){const y=unir(resta(o.hasta,o.desde)),x=unir(cruz(y,[0,0,1]));base=[x,y,cruz(x,y)]}
  const lleva=(v,punto)=>{if(!base)return punto?suma(v,p):v;const r=[0,1,2].map(i=>base[0][i]*v[0]+base[1][i]*v[1]+base[2][i]*v[2]);return punto?suma(r,o.desde):r}
  for(let i=0;i<d.length;i+=N){
   const q=lleva([d[i],d[i+1],d[i+2]],true),u=lleva([d[i+3],d[i+4],d[i+5]]),c=q.map(v=>round(v*300)).join()+u.map(v=>round(v*4)).join()
   let a=memo.get(c);if(a===undefined){a=(k==='pintura'||k==='ala'?chapa:todo).tapado(q,u);memo.set(c,a);n++}
   const dentro=q[2]>-1.18&&q[2]<1.8&&Math.abs(q[0])<.56&&q[1]>.66&&q[1]<2.12&&k!=='pintura'&&k!=='ala'
   // Un vértice metido bajo un montante no debe teñir medio metro de ala.
   const f=1-(dentro?.55*a:.78*min(a,/pintura|ala/.test(k)?.55:1));d[i+8]*=f;d[i+9]*=f;d[i+10]*=f
  }
 }
 return n
}
// Soldar esquinas iguales y separar en tablas: posición, normal, color y uv.
function empacar(m){
 const d=m.d,mapa=new Map(),v=[],ind=[]
 for(let i=0;i<d.length;i+=N){
  const q=[round(d[i]*ESCALA),round(d[i+1]*ESCALA),round(d[i+2]*ESCALA),round(d[i+3]*127),round(d[i+4]*127),round(d[i+5]*127),
   ...[8,9,10].map(k=>round(255*inverso(min(1,max(0,d[i+k]))))),round(65535*min(1,max(0,d[i+6]))),round(65535*min(1,max(0,d[i+7])))],c=q.join()
  let k=mapa.get(c);if(k===undefined){k=mapa.size;mapa.set(c,k);v.push(q)}
  ind.push(k)
 }
 const sal=[];for(let i=0;i<ind.length;i+=3)if(ind[i]!==ind[i+1]&&ind[i]!==ind[i+2]&&ind[i+1]!==ind[i+2])sal.push(ind[i],ind[i+1],ind[i+2])
 const n=v.length,p=new Int16Array(n*3),u=new Uint16Array(n*2),o=new Int8Array(n*3),c=new Uint8Array(n*3),I=n>65535?Uint32Array.from(sal):Uint16Array.from(sal)
 v.forEach((q,i)=>{p.set(q.slice(0,3),i*3);o.set(q.slice(3,6),i*3);c.set(q.slice(6,9),i*3);u.set(q.slice(9),i*2)})
 return {n,i:sal.length,tablas:[p,u,I,o,c]}
}
export function escribir(L,lej,sil){
 const cab={escala:ESCALA,nodos:{},lejos:{},piloto:PILOTO},trozos=[];let pos=0
 const poner=m=>{const {n,i,tablas}=empacar(m),t={v:n,i,en:pos};for(const a of tablas){const b=Buffer.from(a.buffer,a.byteOffset,a.byteLength),r=(4-b.length%4)%4;trozos.push(b,Buffer.alloc(r));pos+=b.length+r}return t}
 for(const [n,o] of Object.entries(L)){
  const q=cab.nodos[n]={mallas:{}};for(const k of ['pivote','eje','padre'])if(o[k])q[k]=o[k]
  for(const k of ORDEN)if(o[k]?.d.length)q.mallas[k]=poner(o[k])
 }
 for(const [k,m] of Object.entries(lej))cab.lejos[k]=poner(m)
 cab.silueta=poner(sil)
 let j=Buffer.from(JSON.stringify(cab));j=Buffer.concat([j,Buffer.alloc((4-j.length%4)%4,32)])
 const h=Buffer.alloc(8);h.write('AVN1',0,'latin1');h.writeUInt32LE(j.length,4)
 return {bin:Buffer.concat([h,j,...trozos]),cab}
}
if(process.argv[1]===fileURLToPath(import.meta.url)){
 const PY=process.env.PYTHON??'python3',dist=fileURLToPath(new URL('../../dist/avioneta/',import.meta.url)),aqui=fileURLToPath(new URL('.',import.meta.url))
 mkdirSync(dist,{recursive:true})
 const L=piezas();console.time('oclusión');console.log('puntos',sombrear(L));console.timeEnd('oclusión')
 const {bin,cab}=escribir(L,lejos(),silueta()),gz=gzipSync(bin,{level:9});writeFileSync(join(dist,'modelo.bin'),gz)
 const suma3=o=>Object.values(o).reduce((a,m)=>a+m.i/3,0)
 console.log('cerca',Object.values(cab.nodos).reduce((a,n)=>a+suma3(n.mallas),0),'triángulos ·',Object.values(cab.nodos).reduce((a,n)=>a+Object.values(n.mallas).reduce((b,m)=>b+m.v,0),0),'vértices · lejos',suma3(cab.lejos),'· silueta',cab.silueta.i/3,'·',(bin.length/1024).toFixed(0),'KiB,',(gz.length/1024).toFixed(0),'comprimido')
 if(!process.argv.includes('--malla')){
  const t=mkdtempSync(join(tmpdir(),'avioneta-'))
  writeFileSync(join(t,'casco.png'),png(laminaCasco(),LADO,LADO));writeFileSync(join(t,'ala.png'),png(laminaAla(),LADO,LADO));execFileSync(PY,[join(aqui,'cabina.py'),join(t,'cabina.png')])
  for(const n of ['casco','ala','cabina'])execFileSync(PY,['-c','import sys;from PIL import Image;Image.open(sys.argv[1]).convert("RGB").save(sys.argv[2],"WEBP",quality=93,method=6)',join(t,n+'.png'),join(dist,n+'.webp')])
  rmSync(t,{recursive:true})
 }
 // La huella de los archivos va en el módulo que los pide.
 const h=createHash('sha256');for(const n of ['modelo.bin','casco.webp','ala.webp','cabina.webp'])h.update(readFileSync(join(dist,n)))
 const modulo=join(dist,'../modeloAvioneta.js');writeFileSync(modulo,readFileSync(modulo,'utf8').replace(/const HUELLA='[^']*'/,`const HUELLA='${h.digest('hex').slice(0,10)}'`))
}
