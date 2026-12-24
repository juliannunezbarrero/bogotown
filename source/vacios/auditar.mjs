// Auditoría de suelo por celda: qué fracción queda como "concreto por defecto".
// Rasteriza cada celda de 256 m a 2 m: vías (con andén de 3 m), edificios, zonas OSM.
import {readdirSync,readFileSync,writeFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {existsSync} from 'node:fs'
import {pathToFileURL} from 'node:url'
const raiz=process.argv[2],N=128,P=2
// El suelo pintado (dist/sueloPintado.js, de source/vacios/pintar.mjs) cuenta como verde. --sin-pintar lo ignora.
const pintar=!process.argv.includes('--sin-pintar')&&existsSync(raiz+'/dist/sueloPintado.js')
const coberturaSuelo=pintar?(await import(pathToFileURL(raiz+'/dist/sueloPintado.js').href)).coberturaSuelo:()=>null
const carpetas=[['urbana','ciudad/urbana'],['nucleo','ciudad'],['norte','ciudad/norte']]
const filas=[]
function rellenar(g,ring,X,Z,v,solo){ // ring en dm
 let a=Infinity,b=-Infinity
 for(const [,z] of ring){a=Math.min(a,z);b=Math.max(b,z)}
 const j0=Math.max(0,Math.floor((a/10-Z)/P)),j1=Math.min(N-1,Math.floor((b/10-Z)/P))
 for(let j=j0;j<=j1;j++){
  const zc=(Z+(j+.5)*P)*10,xs=[]
  for(let k=0,m=ring.length-1;k<ring.length;m=k++){
   const [x1,z1]=ring[k],[x2,z2]=ring[m]
   if((z1>zc)!==(z2>zc))xs.push(x1+(zc-z1)*(x2-x1)/(z2-z1))
  }
  xs.sort((p,q)=>p-q)
  for(let k=0;k+1<xs.length;k+=2){
   const i0=Math.max(0,Math.ceil((xs[k]/10-X)/P-.5)),i1=Math.min(N-1,Math.floor((xs[k+1]/10-X)/P-.5))
   for(let i=i0;i<=i1;i++)if(!solo||g[j*N+i]===0)g[j*N+i]=v
  }
 }
}
function banda(g,pts,X,Z,r,v,solo){
 for(let k=1;k<pts.length;k++){
  const x1=pts[k-1][0]/10,z1=pts[k-1][1]/10,x2=pts[k][0]/10,z2=pts[k][1]/10,dx=x2-x1,dz=z2-z1,l2=dx*dx+dz*dz||1e-9
  const i0=Math.max(0,Math.floor((Math.min(x1,x2)-r-X)/P)),i1=Math.min(N-1,Math.floor((Math.max(x1,x2)+r-X)/P))
  const j0=Math.max(0,Math.floor((Math.min(z1,z2)-r-Z)/P)),j1=Math.min(N-1,Math.floor((Math.max(z1,z2)+r-Z)/P))
  for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){
   const x=X+(i+.5)*P,z=Z+(j+.5)*P,t=Math.max(0,Math.min(1,((x-x1)*dx+(z-z1)*dz)/l2))
   if(Math.hypot(x-x1-t*dx,z-z1-t*dz)<=r&&(!solo||g[j*N+i]===0))g[j*N+i]=v
  }
 }
}
for(const [grupo,dir] of carpetas){
 for(const f of readdirSync(raiz+'/dist/'+dir)){
  const m=/^(-?\d+)_(-?\d+)\.bin$/.exec(f);if(!m)continue
  let d;try{d=JSON.parse(gunzipSync(readFileSync(raiz+'/dist/'+dir+'/'+f)))}catch{continue}
  if(!Array.isArray(d)||!Array.isArray(d[0]))continue
  const i=+m[1],j=+m[2],X=i*256-128,Z=j*256-243,g=new Uint8Array(N*N)
  // 1 vía, 2 andén, 3 edificio, 4 verde, 5 agua, 6 plaza/cancha, 0 = concreto por defecto
  try{
   for(const z of d[2]||[]){const t=z[0],r=z[1];if(!Array.isArray(r)||r.length<2)continue
    if(t>=1&&t<=5)rellenar(g,r,X,Z,t<=2?4:t===3?5:6)
    else if(t>=6)banda(g,r,X,Z,[.9,1.2,2.5,1.3,3.3][t-6]||1,t>=9?5:2)}
   for(const v of d[0]||[]){if(Array.isArray(v[3]))banda(g,v[3],X,Z,v[0]/100+3,2,true)}
   for(const v of d[0]||[]){if(Array.isArray(v[3]))banda(g,v[3],X,Z,v[0]/100,1)}
   for(const e of d[1]||[]){const r=e[3];if(Array.isArray(r)&&r.length>2&&Array.isArray(r[0]))rellenar(g,r,X,Z,3)}
  }catch(err){continue}
  const pintado=coberturaSuelo(i,j)
  if(pintado)for(let k=0;k<256;k++)if(pintado[k]===1)for(let y=0;y<8;y++)for(let x=0;x<8;x++){
   const q=((k&15)*8+y)*N+(k>>4)*8+x;if(g[q]===0)g[q]=4}
  const c=new Array(7).fill(0);for(const v of g)c[v]++
  // Vacío profundo: concreto por defecto a más de 8 m de cualquier otra cosa (erosión de 4 píxeles).
  let e=Uint8Array.from(g,v=>v===0?1:0)
  for(let p=0;p<4;p++){const n=new Uint8Array(N*N)
   for(let y=1;y<N-1;y++)for(let x=1;x<N-1;x++){const q=y*N+x;n[q]=e[q]&e[q-1]&e[q+1]&e[q-N]&e[q+N]}
   e=n}
  let hondo=0;for(const v of e)hondo+=v
  filas.push({grupo,id:i+'_'+j,i,j,vias:(d[0]||[]).length,edif:(d[1]||[]).length,c,hondo})
 }
}
writeFileSync(process.argv[3],JSON.stringify(filas))
const px=P*P/1e6
for(const grupo of ['urbana','nucleo','norte']){
 const F=filas.filter(f=>f.grupo===grupo);if(!F.length)continue
 const s=new Array(7).fill(0);let hondo=0;for(const f of F){f.c.forEach((v,k)=>s[k]+=v);hondo+=f.hondo}
 const tot=s.reduce((a,b)=>a+b,0)
 console.log(grupo,'celdas',F.length,'km2',(tot*px).toFixed(1))
 console.log('  via %',(100*s[1]/tot).toFixed(1),'anden %',(100*s[2]/tot).toFixed(1),'edificio %',(100*s[3]/tot).toFixed(1),'verde %',(100*s[4]/tot).toFixed(1),'agua %',(100*s[5]/tot).toFixed(1),'plaza/cancha %',(100*s[6]/tot).toFixed(1),'CONCRETO POR DEFECTO %',(100*s[0]/tot).toFixed(1),'= km2',(s[0]*px).toFixed(1))
 console.log('  vacío profundo (>8 m de todo) %',(100*hondo/tot).toFixed(1),'km2',(hondo*px).toFixed(1))
 const dist=[0,.1,.2,.3,.4,.5,.6,.8,1.01];const h=new Array(dist.length-1).fill(0)
 for(const f of F){const r=f.c[0]/(N*N);for(let k=0;k<h.length;k++)if(r>=dist[k]&&r<dist[k+1])h[k]++}
 console.log('  celdas por fracción de concreto por defecto',dist.slice(0,-1).map((a,k)=>a*100+'-'+Math.min(100,dist[k+1]*100)+'%: '+h[k]).join(' | '))
 console.log('  celdas sin ningún edificio',F.filter(f=>!f.edif).length,'| con vacío profundo >25 %',F.filter(f=>f.hondo/(N*N)>.25).length)
}
