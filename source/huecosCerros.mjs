// El modelo distrital no trae dato en algunas laderas orientales y esas celdas
// quedaron en -30 m: pozos de paredes verticales en medio de la cresta, que de
// lejos la parten en mesetas. Rellenar sólo manchas pequeñas rodeadas de cerro
// alto; los valles del otro lado también bajan de -30 m y son de verdad.
//
// Al oriente de la cresta (x > 5.000) hay además cúpulas de 800 a 1.060 m con el
// borde cortado, donde el valle real no pasa de 650. Se quitan igual.
function rellenarHuecos(m,w,h){
 const cupula=k=>m[k]>780&&k%w>504
 for(let k=0;k<m.length;k++)if(cupula(k))m[k]=-30
 const visto=new Uint8Array(m.length),dudosas=[]
 for(let k=0;k<m.length;k++){
  if(visto[k]||m[k]>-29.9)continue
  const mancha=[k],borde=[];visto[k]=1
  for(let t=0;t<mancha.length;t++){
   const c=mancha[t],i=c%w
   for(const q of [i?c-1:-1,i<w-1?c+1:-1,c-w,c+w]){
    if(q<0||q>=m.length)continue
    if(m[q]>-29.9)borde.push(m[q])
    else if(!visto[q]){visto[q]=1;mancha.push(q)}
   }
  }
  if(mancha.length>1200||!borde.length)continue
  borde.sort((a,b)=>a-b)
  const medio=borde[borde.length>>1]
  if(medio<300&&!(mancha[0]%w>505&&mancha[0]/w>355&&mancha[0]/w<480))continue
  // Las celdas vecinas promediaron el vacío: entran las que quedan muy por debajo.
  const zona=new Set(mancha)
  let frente=mancha
  for(let v=0;v<4;v++){
   const nuevo=[]
   for(const c of frente)for(const q of [c%w?c-1:-1,c%w<w-1?c+1:-1,c-w,c+w])
    if(q>=0&&q<m.length&&!zona.has(q)&&m[q]<medio-90){zona.add(q);nuevo.push(q)}
   frente=nuevo
  }
  for(const c of zona)m[c]=medio
  dudosas.push([...zona])
 }
 // Superficie de curvatura mínima entre bordes: Gauss-Seidel sobre cada mancha.
 for(const zona of dudosas)for(let v=0;v<160;v++)for(const c of v&1?zona:zona.slice().reverse()){
  const i=c%w
  let s=0,n=0
  for(const q of [i?c-1:-1,i<w-1?c+1:-1,c-w,c+w])if(q>=0&&q<m.length){s+=m[q];n++}
  m[c]=s/n
 }
 return dudosas.reduce((a,z)=>a+z.length,0)
}

// Preparar el relieve una sola vez al regenerar el MDT. El navegador
// sólo descomprime las cotas definitivas, en medios metros.
import {readFileSync,writeFileSync} from 'node:fs'
import {gunzipSync,gzipSync} from 'node:zlib'
const url=new URL('../dist/ciudad/urbana/horizonte.bin',import.meta.url)
const w=701,h=1056,b=gunzipSync(readFileSync(url))
if(b.length!==2*w*h)throw Error('Dimensiones del relieve')
const m=new Float32Array(w*h)
for(let k=0,s=0;k<m.length;k++){
 if(k%w===0)s=0
 s+=b.readInt16LE(2*k)
 m[k]=s/2+(k>=w?m[k-w]:0)
}
// Algunas cotas junto a un hueco entran en el umbral tras el redondeo.
for(let pasada=0;pasada<2;pasada++){
 console.log('Muestras interpoladas',rellenarHuecos(m,w,h))
 for(let k=0;k<m.length;k++)m[k]=Math.round(m[k]*2)/2
}
for(let k=0;k<m.length;k++){
 const a=Math.round(m[k]*2)
 if(!Number.isFinite(a))throw Error('Cota no finita')
 m[k]=a
 b.writeInt16LE(a-(k%w?m[k-1]:0)-(k>=w?m[k-w]-(k%w?m[k-w-1]:0):0),2*k)
}
const bin=gzipSync(b,{level:9})
bin[9]=255
writeFileSync(url,bin)
