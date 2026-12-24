// Rasante y escalones del Camino de Peregrinos a Monserrate. Correr después de terreno.py.
//   node source/monserrate/sendero.mjs
// Del portón de la Circunvalar a las registradoras (OSM 747434506 y 747434507) y de ahí a la basílica (99625022).
// La losa va a nivel a lo ancho, por encima del terreno más alto de su sección, y sube por contrahuellas de 16 cm
// separadas lo que pida la ladera, como los peldaños largos de piedra de la foto. Escribe dist/monserrateSenderoDatos.js.
// Trazos: © colaboradores de OpenStreetMap (ODbL), en osm.json.
import {readFileSync,writeFileSync} from 'node:fs'
import {llegadaSendero} from '../../dist/monserrateComun.js'
const dist=new URL('../../dist/',import.meta.url)
globalThis.fetch=async p=>new Response(readFileSync(new URL(String(p).split('?')[0],dist)))
const {altura,cargarPagina,cargarRelieve}=await import('../../dist/relieve.js')
await cargarRelieve()
for(const x of [2816,3072,3584])for(const z of [6797,7100,7565])await cargarPagina(x,z)
const {hypot,max,min,round,ceil,abs}=Math
const osm=JSON.parse(readFileSync(new URL('osm.json',import.meta.url))),via=id=>osm.vias.find(v=>v[0]===id)[2].slice().reverse()
let p=[...via(747434506),...via(747434507).slice(1),...via(99625022).slice(1)]
// Dos pasadas de esquinas cortadas: las curvas de OSM son quiebres.
for(let k=0;k<2;k++){
 const q=[p[0]]
 for(let i=1;i<p.length;i++){const a=p[i-1],b=p[i],m=t=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];q.push(m(.25),m(.75))}
 q.push(p.at(-1));p=q
}
p[p.length-1]=llegadaSendero
const S=[0];for(let i=1;i<p.length;i++)S.push(S[i-1]+hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]))
export const PASO=.25,MEDIO=1.35,HUELLA=.16,MARGEN=.30,TOPE=.60
const n=round(S.at(-1)/PASO),L=S.at(-1),d=L/n,R=[]
for(let i=0,j=1;i<=n;i++){const s=L*i/n;while(j<p.length-1&&S[j]<s)j++;const t=(s-S[j-1])/(S[j]-S[j-1]);R.push([p[j-1][0]+(p[j][0]-p[j-1][0])*t,p[j-1][1]+(p[j][1]-p[j-1][1])*t])}
// Suelo más alto de cada sección. El prado de las celdas se dibuja 16 cm por encima de altura().
const env=R.map((q,i)=>{
 const a=R[max(0,i-2)],b=R[min(n,i+2)],l=hypot(b[0]-a[0],b[1]-a[1]),u=-(b[1]-a[1])/l,v=(b[0]-a[0])/l;let h=-1e9
 for(let w=-MEDIO-.3;w<=MEDIO+.31;w+=.33)h=max(h,altura(q[0]+u*w,q[1]+v*w))
 return h+MARGEN
})
const fin=altura(...R[n])+.25
// En el portón se entra a ras desde el andén.
for(let i=0;i<10;i++)env[i]=altura(...R[i])+.04
env[n]=fin;for(let i=n;i>n-24;i--)env[i]=min(env[i],fin+(n-i)*d*.05) // empalma a ras con la cumbre
// Envolvente que nunca pide más de TOPE, suavizada sin bajar del suelo.
let y=env.slice()
for(let i=1;i<=n;i++)y[i]=max(y[i],y[i-1]-TOPE*d)
for(let i=n-1;i>=0;i--)y[i]=max(y[i],y[i+1]-TOPE*d)
const suave=(a,r)=>a.map((_,i)=>{let s=0,k=0;for(let j=max(0,i-r);j<=min(n,i+r);j++){const w=1+r-abs(i-j);s+=a[j]*w;k+=w}return s/k})
for(const r of [14,8]){const b=suave(y,r),f=suave(b.map((v,i)=>max(0,y[i]-v)),r);y=b.map((v,i)=>max(env[i],v+f[i]))}
y[n]=fin
// Contrahuellas de 16 cm contadas desde la llegada. Con histéresis: un tramo plano no sube y baja un escalón.
const nivel=v=>ceil((v-fin)/HUELLA-1e-6)
let k=nivel(y[0]);const base=k,cortes=[]
for(let i=1;i<=n;i++){
 const q=i>n-14?0:nivel(y[i])
 while(q>k){k++;cortes.push([i*d,1])}
 while(q<k-1||i>n-14&&q<k){k--;cortes.push([i*d,-1])}
}
// Dos contrahuellas no caen en el mismo punto: repartirlas dentro de la muestra.
for(let i=1;i<cortes.length;i++)if(cortes[i][0]<cortes[i-1][0]+.24)cortes[i][0]=cortes[i-1][0]+.24
const eje=[];{ // Eje con el error justo: 3 cm.
 const usar=new Uint8Array(n+1);usar[0]=usar[n]=1
 const partir=(a,b)=>{let m=0,c=-1;const [x,z]=R[a],[X,Z]=R[b],l=hypot(X-x,Z-z)||1;for(let i=a+1;i<b;i++){const e=abs((R[i][0]-x)*(Z-z)-(R[i][1]-z)*(X-x))/l;if(e>m){m=e;c=i}}if(m>.03||b-a>32){c=c<0||m<=.03?(a+b)>>1:c;usar[c]=1;partir(a,c);partir(c,b)}}
 partir(0,n);for(let i=0;i<=n;i++)if(usar[i])eje.push(round(R[i][0]*100),round(R[i][1]*100))
}
let previo=0;const pasos=cortes.map(([s,g])=>{const c=round(s*100),v=(c-previo)*g;previo=c;return v})
writeFileSync(new URL('monserrateSenderoDatos.js',dist),`// Generado por source/monserrate/sendero.mjs. No editar a mano. Trazo: © colaboradores de OpenStreetMap (ODbL).
// Eje en centímetros [x,z,…], cota de la primera losa, contrahuella y separación entre peldaños (negativa si baja).
export const eje=[${eje}]
export const cotaInicial=${(fin+base*HUELLA).toFixed(3)},HUELLA=${HUELLA},MEDIO=${MEDIO}
export const pasos=[${pasos}]
`)
const alto=y.map((v,i)=>v-altura(...R[i]))
console.log('sendero',L.toFixed(0),'m,',cortes.length,'peldaños,',eje.length/2,'puntos; sube de',y[0].toFixed(1),'a',fin.toFixed(1),'; losa sobre el eje: máximo',max(...alto).toFixed(1),'m; bajadas',cortes.filter(c=>c[1]<0).length)
if(process.argv[2]==='detalle')for(let i=0;i<=n;i+=80)console.log((i*d).toFixed(0),y[i].toFixed(1),alto[i].toFixed(2),(env[i]-altura(...R[i])).toFixed(2))
