// Las calles que van al lado del puente de la 116 sobre la Autopista no quedan debajo del muro de las rampas,
// siguen unidas a la avenida y no se meten en ningún predio.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {reemplazos} from '../dist/accesosViales.js'
import {bordillosCiudad} from '../dist/desnivelesDatos.js'
const {hypot,max,min}=Math,celda=id=>JSON.parse(gunzipSync(readFileSync(new URL('../dist/ciudad/'+id+'.bin',import.meta.url))))
const rampas=Object.entries(reemplazos).filter(([k])=>k.startsWith('Avenida Calle 116|')).map(([,v])=>v[7]);assert.equal(rampas.length,2)
const seg=(x,z,a,b)=>{const u=b[0]-a[0],v=b[1]-a[1],t=max(0,min(1,((x-a[0])*u+(z-a[1])*v)/(u*u+v*v||1)));return [hypot(x-a[0]-u*t,z-a[1]-v*t),t]}
const dentro=(r,x,z)=>{let s=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,c]=r[i],[e,g]=r[j];if((c>z)!==(g>z)&&x<(e-a)*(z-c)/(g-c)+a)s=!s}return s}
const d=Object.fromEntries(['-5_-8','-6_-7','-6_-8'].map(id=>[id,celda(id)])),predios=Object.values(d).flatMap(c=>c[1].map(p=>p[3].map(q=>[q[0]/10,q[1]/10])))
// Cada enlace y sus dos puntas, que comparte con las demás vías.
const enlaces=[['-5_-8',5,[-11643,-21470],[-13052,-21052]],['-5_-8',22,[-12977,-20840],[-11589,-21301]],['-6_-7',0,[-15504,-20079],[-14472,-20350]],['-6_-8',15,[-14415,-20621],null],['-6_-7',5,null,[-15552,-20187]]]
let menor=1e9
const ejes=[]
for(const [id,k,a,b] of enlaces){
 const [w,,nombre,r]=d[id][0][k];assert.equal(nombre,'Conector')
 ejes.push([w/100,r.map(p=>[p[0]/10,p[1]/10])])
 if(a)assert.deepEqual(r[0],a);if(b)assert.deepEqual(r.at(-1),b)
 for(let i=1;i<r.length;i++){const L=hypot(r[i][0]-r[i-1][0],r[i][1]-r[i-1][1])/10;for(let s=0;s<=L;s++){
  const x=(r[i-1][0]+(r[i][0]-r[i-1][0])*s/L)/10,z=(r[i-1][1]+(r[i][1]-r[i-1][1])*s/L)/10
  assert.ok(!predios.some(p=>dentro(p,x,z)),`${id} ${k} entra a un predio en ${x},${z}`)
  for(const R of rampas)for(let q=1;q<R.length;q++){const [e,t]=seg(x,z,R[q-1],R[q]),h=R[q-1][2]+(R[q][2]-R[q-1][2])*t;if(h>.28&&h<4.5)menor=min(menor,e-R[q][3]-w/100)}
 }}
}
assert.deepEqual(d['-6_-8'][0][15][3].at(-1),d['-6_-7'][0][5][3][0],'el enlace occidental sigue de una celda a la otra')
assert.ok(menor>.2,'el muro queda a '+menor.toFixed(2)+' m de la calzada')
// Antejardines y accesos (jardines.js): ninguno sobre la calzada.
let franjas=0
for(const id in d){const [i,j]=id.split('_').map(Number);for(const [a,c,dx,dz,w] of d[id][8]??[]){
 const L=hypot(dx,dz)||1,x=i*256+a/100,z=j*256-115+c/100
 for(const s of [0,.25,.5,.75,1])for(const q of [0,w/20,w/10]){const X=x+dx/100*s-dz/L*q,Z=z+dz/100*s+dx/L*q;for(const [W,l] of ejes)for(let k=1;k<l.length;k++)assert.ok(seg(X,Z,l[k-1],l[k])[0]>W-.1,`antejardín sobre la calzada en ${X.toFixed(1)},${Z.toFixed(1)}`)}
 franjas++
}}
assert.ok(franjas>50)
// La ciclorruta hace parte del puente: llena el espacio entre las dos calzadas, a su altura, y se sube de punta a punta.
globalThis.fetch=async p=>new Response(readFileSync(new URL('../dist/'+String(p).split('?')[0],import.meta.url)))
const {altura,cargarPagina,cargarRelieve}=await import('../dist/relieve.js'),{offsetPuente,permitePuente,tableros}=await import('../dist/viaductos.js')
await cargarRelieve();for(const x of [-1150,-1250,-1350,-1450,-1560])await cargarPagina(x,-2145-(x+1150)*.32)
const losas=tableros.filter(t=>t[0]==='Avenida Calle 116'&&t[7][0][0]>-1600&&t[7][0][0]<-1100),central=losas.find(t=>t[1]==='Ciclorruta central')?.[7],lados=losas.filter(t=>t[1]!=='Ciclorruta central').map(t=>t[7])
assert.ok(central&&lados.length===2);let desnivel=0,hueco=0
for(const [x,z,h,w] of central)for(const l of lados){
 let m=null;for(let k=1;k<l.length;k++){const [e,t]=seg(x,z,l[k-1],l[k]);if(!m||e<m[0])m=[e,l[k-1][3]+(l[k][3]-l[k-1][3])*t,l[k-1][2]+(l[k][2]-l[k-1][2])*t+altura(l[k-1][0]+(l[k][0]-l[k-1][0])*t,l[k-1][1]+(l[k][1]-l[k-1][1])*t)]}
 const aire=m[0]-m[1]-w;assert.ok(aire>.05,'se monta en la calzada: '+aire.toFixed(2));if(h>1)hueco=max(hueco,aire)
 desnivel=max(desnivel,Math.abs(altura(x,z)+h-m[2]))
}
assert.ok(hueco<.3&&desnivel<.35,`hueco ${hueco.toFixed(2)}, desnivel ${desnivel.toFixed(2)}`)
// Subirla de lado a lado, centrado y corrido, a pie y en carro, sin caerse a la calle de abajo.
for(const ruta of [central,[...central].reverse()])for(const corrido of [-.45,0,.45])for(const aPie of [true,false]){
 let nivel=0,cima=0
 for(let k=1;k<ruta.length;k++){const [a,b]=ruta[k-1],[c,e]=ruta[k],L=hypot(c-a,e-b),u=(c-a)/L,v=(e-b)/L,rumbo=Math.atan2(u,-v)
  for(let s=0;s<L;s+=.25){const x=a+u*s-v*corrido,z=b+v*s+u*corrido;assert.ok(permitePuente(x,z,rumbo,nivel,aPie),`se corta en ${x.toFixed(0)},${z.toFixed(0)}`);nivel=offsetPuente(x,z,rumbo,nivel,aPie);cima=max(cima,nivel)}}
 assert.ok(cima>6&&nivel<.1,'no llega arriba o no baja: '+cima.toFixed(1)+', '+nivel.toFixed(2))
}
for(const p of [central[0],central.at(-1)])assert.ok(Object.values(d).some(c=>c[2].some(z=>z[0]===7&&z[1].some(q=>hypot(q[0]/10-p[0],q[1]/10-p[1])<.3))),'el sendero llega a la rampa')
// Nadie camina por dentro de las losas: ni en el centro ni a los lados, donde todavía no hay altura para pasar por debajo.
let andenes=0
for(const id in d)for(const [turno,r] of d[id][4].entries())for(let k=1;k<r.length;k++){
 if(bordillosCiudad[id]?.[0][turno]?.includes(k))continue // se retira al abrir la celda
 const [a,b]=[r[k-1][0]/10,r[k-1][1]/10],[c,e]=[r[k][0]/10,r[k][1]/10],L=hypot(c-a,e-b)||1,u=(c-a)/L,v=(e-b)/L
 if(L<3)continue
 for(let s=1;s<L-1;s+=1)for(const q of [.8,1.5]){const x=a+u*s-v*q,z=b+v*s+u*q;andenes++
  for(const {7:l} of losas)for(let i=1;i<l.length;i++){const [D,t]=seg(x,z,l[i-1],l[i]);if(t<=0||t>=1)continue;const h=l[i-1][2]+(l[i][2]-l[i-1][2])*t;assert.ok(!(D<l[i][3]&&h>.35&&h<2.4),`andén dentro de la losa en ${x.toFixed(0)},${z.toFixed(0)} (${h.toFixed(1)} m)`)}
 }
}
assert.ok(andenes>1000)
console.log('Ciclorruta del puente: se sube a pie y en carro, a '+desnivel.toFixed(2)+' m de las calzadas')
console.log('Enlaces de la 116: libres del muro por '+menor.toFixed(2)+' m')
