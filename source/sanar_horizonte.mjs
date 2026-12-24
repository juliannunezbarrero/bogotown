// Rellena el bloque del horizonte donde IDECA no tenía dato (hacia La Calera) y el
// vecino más cercano dejó mesetas de 1.000 m. Queda detrás del primer filo: sólo se
// ve de lejos. Resuelve una membrana entre el filo y los cerros del oriente, que
// vienen de SRTM y están sanos. Correrlo otra vez no cambia nada.
//   node source/sanar_horizonte.mjs && node source/versionar_celdas.mjs
import {readFileSync,writeFileSync} from 'node:fs'
import {gunzipSync,gzipSync} from 'node:zlib'
const f=new URL('../dist/ciudad/urbana/horizonte.bin',import.meta.url),W=701,H=1056
const b=gunzipSync(readFileSync(f)),d=new Int16Array(b.buffer.slice(b.byteOffset,b.byteOffset+b.length)),a=new Int32Array(W*H)
for(let j=0;j<H;j++){let s=0;for(let i=0;i<W;i++){s+=d[j*W+i];a[j*W+i]=s+(j?a[(j-1)*W+i]:0)}}
// Celdas de la caja dudosa, en medios metros. Un cerro real no salta 60 m en 48.
const [x0,x1,z0,z1]=[424,572,208,496],salto=120
const brusco=k=>Math.max(...[1,-1,W,-W].map(q=>Math.abs(a[k]-a[k+q])))>salto
function pasada(){
 const inicio=[];let saltos=0
 for(let j=z0;j<=z1;j++){let i=x0;while(i<x1&&!brusco(j*W+i))i++;if(i<x1)saltos++;inicio.push(i<x1?i-3:Infinity)}
 if(!saltos)return 0
 const mascara=new Uint8Array(W*H);let n=0
 for(let j=z0;j<=z1;j++){
  const m=Math.min(...inicio.slice(Math.max(0,j-z0-5),j-z0+6));if(m===Infinity)continue
  for(let i=m;i<=x1-2;i++){mascara[j*W+i]=1;n++}
 }
 // Membrana: de gruesa a fina no hace falta, la caja es pequeña.
 const v=Float64Array.from(a),ks=[];for(let k=0;k<v.length;k++)if(mascara[k])ks.push(k)
 for(const k of ks){let i=k;while(mascara[i])i--;let e=k;while(mascara[e])e++;v[k]=v[i]+(v[e]-v[i])*(k-i)/(e-i)}
 for(let vuelta=0;vuelta<4000;vuelta++){let c=0;for(const k of ks){const u=(v[k-1]+v[k+1]+v[k-W]+v[k+W])/4,q=(u-v[k])*1.9;v[k]+=q;c=Math.max(c,Math.abs(q))}if(c<.05)break}
 // Lomas suaves: una lámina lisa se notaría al lado de los cerros de verdad.
 const onda=(x,z)=>Math.sin(x*.071+Math.sin(z*.043)*2)*Math.cos(z*.057+x*.021)*.6+Math.sin(x*.19+z*.11)*Math.cos(z*.23-x*.07)*.3
 for(const k of ks){const i=k%W,j=k/W|0;let borde=14;for(let q=1;q<14;q++)if(!mascara[k-q]||!mascara[k+q]||!mascara[k-q*W]||!mascara[k+q*W]){borde=q;break}
  a[k]=Math.round(v[k]+onda(i,j)*190*(borde/14)**2)}
 return n
}
// Al rellenar puede quedar un escalón en la orilla: repetir hasta que no haya.
let total=0,n;while((n=pasada()))total+=n
if(!total){console.log('El horizonte ya está sano');process.exit()}
const s=new Int16Array(W*H);for(let j=0;j<H;j++)for(let i=0;i<W;i++){const k=j*W+i,q=a[k]-(i?a[k-1]:0)-(j?a[k-W]-(i?a[k-W-1]:0):0);if(q<-32768||q>32767)throw Error('fuera de rango');s[k]=q}
const g=gzipSync(Buffer.from(s.buffer),{level:9});g[9]=255;writeFileSync(f,g)
console.log('celdas rellenas',total)
