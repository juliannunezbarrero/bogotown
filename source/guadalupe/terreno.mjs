// Relieve de la cima de Guadalupe: páginas urbana/mdt/5_11 y 6_11, y la malla lejana de 48 m del cerro.
//   node source/guadalupe/terreno.mjs [--medir]
// Entrada: mdt2025.json.gz (bajar.py) y las terrazas y vías de dist/guadalupeDatos.js. Repetirlo deja los mismos bytes.
// Como en Monserrate: el nodo lejano que mejor reproduce el filo visto desde la ciudad; los nodos de cerca que, ya
// suavizados por el spline del juego, dan la cota de IDECA; y en el borde de las celdas la cota llega a la malla
// lejana en 80 m, sin escalón. La vía y los patios llevan su banca; las terrazas sólo rebajan lo que asome.
import {readFileSync,writeFileSync,existsSync} from 'node:fs'
import {gzipSync,gunzipSync} from 'node:zlib'
import {terrazas,cotaTerraza,escaleras,vias,trazo,patios,mirador,casetaAntenas} from '../../dist/guadalupeDatos.js'
import {CELDAS,libre as aObra} from './celdas.mjs'
import {fileURLToPath} from 'node:url'
const RAIZ=fileURLToPath(new URL('../../',import.meta.url)),{abs,min,max,hypot,floor,round,sqrt}=Math
const M=JSON.parse(gunzipSync(readFileSync(new URL('mdt2025.json.gz',import.meta.url)))),W=M.ancho,H=M.q.length/W,N=W*H
const X=k=>(M.g0+k%W)*8,Z=k=>(M.h0+floor(k/W))*8-115
const suave=t=>{t=max(0,min(1,t));return t*t*(3-2*t)}
const acumular=(b,w,h)=>{const d=new Int16Array(b.buffer.slice(b.byteOffset,b.byteOffset+b.length)),a=new Int32Array(w*h);for(let j=0;j<h;j++){let s=0;for(let i=0;i<w;i++){const k=j*w+i;s+=d[k];a[k]=s+(j?a[k-w]:0)}}return a}
const diferencias=(a,w,h)=>{const d=new Int16Array(w*h);for(let j=0;j<h;j++)for(let i=0;i<w;i++){const k=j*w+i,g=(i,j)=>i<0||j<0?0:a[j*w+i],v=g(i,j)-g(i-1,j)-g(i,j-1)+g(i-1,j-1);if(abs(v)>32767)throw Error('salto');d[k]=v}return Buffer.from(d.buffer)}
const escribir=(f,b)=>{if(existsSync(f)&&gunzipSync(readFileSync(f)).equals(b))return 0;writeFileSync(f,gzipSync(b,{level:9}));return 1}

// --- Malla lejana.
const rh=RAIZ+'dist/ciudad/urbana/horizonte.bin',hz=Float64Array.from(acumular(gunzipSync(readFileSync(rh)),701,1056)),antes=hz.slice()
const cuadro=(x,z)=>{const a=x/48+400,b=z/48+432,i=floor(a),j=floor(b),t=a-i,u=b-j,k=j*701+i;return [[k,(1-t)*(1-u)],[k+1,t*(1-u)],[k+701,(1-t)*u],[k+702,t*u]]}
const lejana=(x,z,h=hz)=>cuadro(x,z).reduce((s,[k,w])=>s+h[k]*w,0)/2
const MIRAS=[[1512,6882],[1758,8908],[-6100,4100],[-7027,10951],[-3012,14939],[1094,12746],[-2645,3963],[2697,8409]]
const enZona=k=>M.q[k]>=0&&X(k)>3590&&X(k)<4810&&Z(k)>8010&&Z(k)<9040
const zona=[];for(let k=0;k<N;k++)if(enZona(k))zona.push(k)
// Muestra más alta sobre el horizonte en cada rumbo, vista desde la calle.
function filo(alto,[vx,vz]){
 const m=new Map();for(const k of zona){const r=hypot(X(k)-vx,Z(k)-vz),e=(alto(k)-12)/r,c=round(Math.atan2(Z(k)-vz,X(k)-vx)*4000/12*1);if(!m.has(c)||e>m.get(c)[0])m.set(c,[e,k,r])}return m
}
const cota=k=>M.q[k]/40,peso=new Map(zona.map(k=>[k,1]))
for(const v of MIRAS)for(const [,k] of filo(cota,v).values())peso.set(k,25)
// Bajo la capilla y las terrazas la malla lejana va dos metros por debajo: si asoma, las tapa.
const cima=k=>hypot(X(k)-4160,Z(k)-8485)<34
const I=[476,499],J=[600,619],libre=new Map();for(let j=J[0];j<=J[1];j++)for(let i=I[0];i<=I[1];i++)libre.set(j*701+i,libre.size)
const filas=[];for(const k of zona){const c=cuadro(X(k),Z(k));if(!c.some(([n])=>libre.has(n)))continue;let r=(cota(k)-(cima(k)?2:0))*2;const f=[];for(const [n,w] of c)libre.has(n)?f.push([libre.get(n),w]):r-=w*antes[n];filas.push([f,r,cima(k)?40:peso.get(k)])}
// La primera vez guarda en qué partió cada nodo: así, donde casi no hay dato, repetir no lo mueve.
const fb=new URL('horizonte_antes.json',import.meta.url),base=existsSync(fb)?JSON.parse(readFileSync(fb)):[...libre.keys()].map(k=>antes[k]);if(!existsSync(fb))writeFileSync(fb,JSON.stringify(base))
{
 const n=libre.size,x=Float64Array.from(base),A=v=>{const o=v.map(q=>q*.02);for(const [f,,p] of filas){let s=0;for(const [i,w] of f)s+=w*v[i];for(const [i,w] of f)o[i]+=p*w*s}return o}
 const b=Float64Array.from(base,q=>q*.02);for(const [f,r,p] of filas)for(const [i,w] of f)b[i]+=p*w*r
 let r=A(x).map((v,i)=>b[i]-v),d=r.slice(),e=r.reduce((s,v)=>s+v*v,0);for(let v=0;v<900&&e>1e-9;v++){const q=A(d);let s=0;for(let i=0;i<n;i++)s+=d[i]*q[i];const a=e/s;for(let i=0;i<n;i++){x[i]+=a*d[i];r[i]-=a*q[i]}const g=r.reduce((s,v)=>s+v*v,0),c=g/e;e=g;for(let i=0;i<n;i++)d[i]=r[i]+c*d[i]}
 for(const [k,i] of libre)hz[k]=round(x[i])
}
const partida=antes.slice();[...libre.keys()].forEach((k,i)=>partida[k]=base[i])
for(const v of MIRAS){
 const f=filo(cota,v),g=h=>{const m=filo(k=>lejana(X(k),Z(k),h),v);let s=0,p=0,n=0;for(const [c,[e,,r]] of f){const q=m.get(c);if(!q)continue;const d=(q[0]-e)*r;s+=abs(d);n++;if(abs(d)>abs(p))p=d}return `${(s/n).toFixed(1)} (peor ${p.toFixed(1)})`}
 console.log('filo visto desde',v.join(),'antes',g(partida),'m; ahora',g(hz),'m')
}
console.log('horizonte reescrito',escribir(rh,diferencias(Int32Array.from(hz),701,1056)))

// --- Banca de la vía, patios y terrazas.
const aTramo=(x,z,a,b)=>{const u=b[0]-a[0],v=b[1]-a[1],t=max(0,min(1,((x-a[0])*u+(z-a[1])*v)/(u*u+v*v)));return [hypot(x-a[0]-u*t,z-a[1]-v*t),t]}
const dentro=(p,x,z)=>{let s=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const [a,b]=p[i],[c,d]=p[j];if((b>z)!==(d>z)&&x<(c-a)*(z-b)/(d-b)+a)s=!s}return s}
const aBorde=(p,x,z)=>dentro(p,x,z)?0:min(...p.map((a,i)=>aTramo(x,z,a,p[(i+1)%p.length])[0]))
const meta=Float64Array.from(M.q,q=>q/40)
for(let k=0;k<N;k++){
 const x=X(k),z=Z(k);if(M.q[k]<0)continue
 let s=0,p=0,mayor=0;const poner=(h,d,firme,fin)=>{const w=1-suave((d-firme)/(fin-firme));if(w>0){const g=w**3/(.6+d);s+=h*g;p+=g;mayor=max(mayor,w)}}
 for(const v of vias){const p=trazo(v);let m=[99];for(let i=1;i<p.length;i++){const [d,t]=aTramo(x,z,p[i-1],p[i]);if(d<m[0])m=[d,p[i-1][2]+(p[i][2]-p[i-1][2])*t]}if(m[0]<14)poner(m[1],m[0],v.ancho/2+1,v.ancho/2+7)}
 for(const q of patios){const d=aBorde(q.p,x,z);if(d<9)poner(cotaTerraza(q,x,z),d,1.5,8)}
 {const d=max(0,hypot(x-mirador.x,z-mirador.z)-mirador.r);if(d<7)poner(mirador.y-.3,d,1,6)}
 if(p)meta[k]+=(s/p-meta[k])*mayor
 for(const t of terrazas){const d=aBorde(t.p,x,z);if(d<4)meta[k]=min(meta[k],cotaTerraza(t,x,z)-.45+d*.3)
  // Las losas en voladizo van sobre relleno: el terreno no queda a más de un metro del piso.
  if(!d&&terrazas.find(o=>dentro(o.p,x,z))===t)meta[k]=max(meta[k],cotaTerraza(t,x,z)-1.1)}
 if(aBorde(casetaAntenas,x,z)<3)meta[k]=min(meta[k],712.6)
}
// --- Páginas. Lejos de las celdas propias manda la malla lejana.
const caja=CELDAS.map(c=>c.split('_').map(Number)).map(([i,j])=>[i*256-128,j*256-243])
const objetivo=meta.map((h,k)=>{
 const x=X(k),z=Z(k);let borde=1e9
 // Distancia al suelo que no es de estas celdas, que forman un rectángulo.
 const x0=min(...caja.map(c=>c[0])),x1=max(...caja.map(c=>c[0]))+256,z0=min(...caja.map(c=>c[1])),z1=max(...caja.map(c=>c[1]))+256
 borde=min(x-x0,x1-x,z-z0,z1-z);const w=M.q[k]<0?0:suave((borde-10)/80);return h*w+lejana(x,z)*(1-w)
})
const B=a=>{const o=new Float64Array(N),t=new Float64Array(N),g=(v,m)=>max(0,min(m-1,v));for(let j=0;j<H;j++)for(let i=0;i<W;i++)t[j*W+i]=(a[j*W+g(i-1,W)]+4*a[j*W+i]+a[j*W+g(i+1,W)])/6;for(let j=0;j<H;j++)for(let i=0;i<W;i++)o[j*W+i]=(t[g(j-1,H)*W+i]+4*t[j*W+i]+t[g(j+1,H)*W+i])/6;return o}
let q=objetivo.slice();for(let v=0;v<40;v++){const s=B(q);q=q.map((h,k)=>h+objetivo[k]-s[k])}
// La retícula de 8 m no alcanza a dibujar sola una banca de 7. Se buscan por mínimos cuadrados los nodos con los que el
// spline sigue la rasante, queda plano a lo ancho, va por debajo de cada piso y, sobre todo, no hace lomos a lo largo.
{
 const filas=[],curva=t=>[(1-t)**3/6,(3*t**3-6*t*t+4)/6,(-3*t**3+3*t*t+3*t+1)/6,t**3/6]
 const pesos=(x,z)=>{const u=x/8-M.g0,v=(z+115)/8-M.h0,i=floor(u),j=floor(v),a=curva(u-i),b=curva(v-j),w=[];for(let m=0;m<4;m++)for(let n=0;n<4;n++)w.push([(j+m-1)*W+i+n-1,a[n]*b[m]]);return w}
 // tipo: 0 igual a h; 1, no más alto que h; -1, no más bajo.
 const poner=(x,z,h,p,tipo=0,clase='')=>filas.push({x,z,w:pesos(x,z),h,p,tipo,clase})
 const cerca=(x,z)=>terrazas.some(p=>aBorde(p.p,x,z)<1)
 for(const v of vias){const p=trazo(v),h=v.ancho/2;for(let i=1;i<p.length;i++){const [a,b]=[p[i-1],p[i]],l=hypot(b[0]-a[0],b[1]-a[1]),n=max(1,round(l/1.5));for(let k=0;k<n;k++)for(const g of [-h-.6,-h/2,-.8,.8,h/2,h+.6]){const t=(k+.5)/n,x=a[0]+(b[0]-a[0])*t-(b[1]-a[1])/l*g,z=a[1]+(b[1]-a[1])*t+(b[0]-a[0])/l*g,y=a[2]+(b[2]-a[2])*t;if(abs(g)<1)poner(x,z,y,8,0,'eje');else if(!patios.some(p=>dentro(p.p,x,z))&&!cerca(x,z))poner(x,z,y,1.2)}}}
 // Sin lomos: la segunda diferencia de la cota cada 5 m es la de la rasante, en el centro y bajo cada rueda.
 {const p=[];for(const v of vias)trazo(v).forEach((q,i)=>{if(i||!p.length)p.push(q)});const s=[0];for(let i=1;i<p.length;i++)s.push(s[i-1]+hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]))
  const en=(d,g)=>{let i=1;while(i<s.length-1&&s[i]<d)i++;const [a,b]=[p[i-1],p[i]],l=s[i]-s[i-1],t=(d-s[i-1])/l;return [a[0]+(b[0]-a[0])*t-(b[1]-a[1])/l*g,a[1]+(b[1]-a[1])*t+(b[0]-a[0])/l*g,a[2]+(b[2]-a[2])*t]}
  for(let d=0;d+10<s.at(-1);d+=1.25)for(const g of [-.8,0,.8]){const w=new Map();let h=0;for(const [o,c] of [[0,1],[5,-2],[10,1]]){const [x,z,y]=en(d+o,g);h+=c*y;for(const [k,v] of pesos(x,z))w.set(k,(w.get(k)??0)+c*v)}filas.push({w:[...w],h,p:g?120:500,tipo:0,clase:'lomo'})}}
 const llenar=(p,f)=>{const X=p.map(q=>q[0]),Z=p.map(q=>q[1]);for(let x=min(...X)-1;x<=max(...X)+1;x+=1.5)for(let z=min(...Z)-1;z<=max(...Z)+1;z+=1.5)if(aBorde(p,x,z)<.8)f(x,z)}
 const eje=vias.flatMap(trazo),aEje=(x,z)=>min(...eje.map(e=>hypot(x-e[0],z-e[1])))
 for(const q of patios)llenar(q.p,(x,z)=>{if((q.y==='via'||aEje(x,z)>4.5)&&!cerca(x,z))poner(x,z,cotaTerraza(q,x,z),q.y==='via'?.5:4)})
 for(const t of terrazas)llenar(t.p,(x,z)=>{poner(x,z,cotaTerraza(t,x,z)-.35,250,1);if(dentro(t.p,x,z)&&terrazas.find(o=>dentro(o.p,x,z))===t)poner(x,z,cotaTerraza(t,x,z)-2,20,-1)})
 for(const e of escaleras)for(let i=1;i<e.p.length;i++)for(let k=0;k<=4;k++)for(const g of [-1,0,1]){const a=e.p[i-1],b=e.p[i],l=hypot(b[0]-a[0],b[1]-a[1]),t=k/4,o=g*e.ancho/2;poner(a[0]+(b[0]-a[0])*t-(b[1]-a[1])/l*o,a[1]+(b[1]-a[1])*t+(b[0]-a[0])/l*o,a[2]+(b[2]-a[2])*t-.4,60,1)}
 for(let i=0;i<16;i++)for(const r of [.3,1])poner(mirador.x+mirador.r*r*Math.cos(i*Math.PI/8),mirador.z+mirador.r*r*Math.sin(i*Math.PI/8),mirador.y-.3,60,1)
 // Lejos de las obras manda el terreno de partida; entre obra y obra sólo tira un poco, para que los nodos no se disparen.
 for(let k=0;k<N;k++){const x=X(k),z=Z(k);if(x<4040||x>4390||z<8340||z>8620)continue;const d=aObra(x,z);if(d>1.5)poner(x,z,objetivo[k],d>9?25:.25)}
 const inicio=q.slice();let activas
 const resto=(m,q)=>{let e=m.h;for(const [k,w] of m.w)e-=w*q[k];return e}
 for(let vuelta=0;vuelta<14;vuelta++){
  activas=filas.filter(m=>{if(!m.tipo)return true;const e=resto(m,q);return m.tipo>0?e<.01:e>-.01})
  const A=v=>{const o=v.map(e=>e*.004);for(const m of activas){let s=0;for(const [k,w] of m.w)s+=w*v[k];s*=m.p;for(const [k,w] of m.w)o[k]+=s*w}return o}
  let r=inicio.map((v,k)=>(v-q[k])*.004);for(const m of activas){const e=resto(m,q)*m.p;for(const [k,w] of m.w)r[k]+=e*w}
  let d=r.slice(),e=r.reduce((s,v)=>s+v*v,0);for(let v=0;v<260&&e>1e-10;v++){const t=A(d);let s=0;for(let k=0;k<N;k++)s+=d[k]*t[k];const a=e/s;for(let k=0;k<N;k++){q[k]+=a*d[k];r[k]-=a*t[k]}const g=r.reduce((s,v)=>s+v*v,0),c=g/e;e=g;for(let k=0;k<N;k++)d[k]=r[k]+c*d[k]}
 }
 let p=0,o=0,l=0;for(const m of filas){const e=resto(m,q);if(m.tipo>0){p=max(p,-e);if(process.argv.includes('--medir')&&e<-.15)console.log('  asoma',m.x.toFixed(1),m.z.toFixed(1),m.h.toFixed(1),(-e).toFixed(2))}else if(m.clase==='eje')o=max(o,abs(e));else if(m.clase==='lomo')l=max(l,abs(e))}
 console.log('banca: la vía se aparta',o.toFixed(2),'m de su rasante, con lomos de',(l/5*180/Math.PI).toFixed(1)+'°; el suelo asoma',p.toFixed(2),'m sobre el tope de los pisos')
}
q=q.map(h=>round(h*40))
// Los solapes con las páginas vecinas llevan una sola cota. Manda la vecina y lo de aquí llega a ella en 12 muestras; en
// la 5_12, al oriente de x 3800, donde no hay ninguna celda, es al revés: su borde norte toma estas cotas.
const ruta=(u,v)=>['dist/ciudad/mdt/','dist/ciudad/urbana/mdt/'].map(d=>RAIZ+d+u+'_'+v+'.bin').find(existsSync),pagina=(u,v)=>acumular(gunzipSync(readFileSync(ruta(u,v))),103,103)
const acercar=(q,fijo,w,h)=>{const o=q.slice(),R=12;for(let j=0;j<h;j++)for(let i=0;i<w;i++){const k=j*w+i;if(fijo.has(k)){o[k]=fijo.get(k);continue}let m=R+.01,f=null;for(let b=max(0,j-R);b<=min(h-1,j+R);b++)for(let a=max(0,i-R);a<=min(w-1,i+R);a++){const n=b*w+a;if(fijo.has(n)&&hypot(a-i,b-j)<m){m=hypot(a-i,b-j);f=n}}if(f!==null)o[k]=round(q[k]+(fijo.get(f)-q[f])*suave(1-m/R))}return o}
{
 const fijo=new Map();for(const [u,v] of [[5,10],[4,11],[5,12],[4,10],[4,12]]){const p=pagina(u,v);for(let j=0;j<103;j++)for(let i=0;i<103;i++){const a=u*96-51+i-M.g0,b=v*96-51+j-M.h0;if(a<0||b<0||a>=W||b>=103||v===12&&(M.g0+a)*8>=3800)continue;fijo.set(b*W+a,p[j*103+i])}}
 q=acercar(q,fijo,W,H)
 const p=pagina(5,12),norte=new Map();for(let j=0;j<7;j++)for(let i=0;i<103;i++)norte.set(j*103+i,(5*96-51+i)*8<3800?p[j*103+i]:q[(12*96-51+j-M.h0)*W+5*96-51+i-M.g0])
 console.log('5_12 reescrita',escribir(ruta(5,12),diferencias(Int32Array.from(acercar(p,norte,103,103)),103,103)))
}
{const s=B(q.map(v=>v/40));let m=0,p=0;for(let k=0;k<N;k++){const e=abs(s[k]-objetivo[k]);m+=e;p=max(p,e)}console.log('tras la banca, contra el relieve de partida, m: media',(m/N).toFixed(3),'máx',p.toFixed(2))}
let n=0
for(const [u,v] of [[5,11],[6,11]]){
 const a=u*96-51-M.g0,b=v*96-51-M.h0,d=new Int32Array(103*103);for(let j=0;j<103;j++)for(let i=0;i<103;i++)d[j*103+i]=q[(b+j)*W+a+i]
 n+=escribir(RAIZ+`dist/ciudad/urbana/mdt/${u}_${v}.bin`,diferencias(d,103,103))
}
console.log('páginas escritas',n)
const f=RAIZ+'dist/urbana.js',s=readFileSync(f,'utf8'),nuevo=s.replace(/const terreno=(\{.*?\})/,(_,t)=>{
 const o=JSON.parse(t);for(const [u,v] of [[5,11],[6,11]]){const r=o[u]??[],l=new Set([v]);for(let k=0;k<r.length;k+=2)for(let a=r[k];a<=r[k+1];a++)l.add(a);const m=[];for(const a of [...l].sort((a,b)=>a-b))if(m.length&&m.at(-1)===a-1)m[m.length-1]=a;else m.push(a,a);o[u]=m}
 return 'const terreno='+JSON.stringify(o)})
if(nuevo!==s)writeFileSync(f,nuevo)
