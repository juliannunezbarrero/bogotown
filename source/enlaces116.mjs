// Separa de las rampas del puente de la Calle 116 sobre la Autopista las calles que van al lado.
//   node source/enlaces116.mjs            (después de accesos_viales.mjs y rasante_tableros.mjs; al final, node source/al_dia.mjs)
// En OSM el enlace sale del mismo punto donde arranca la rampa y se abre poco a poco. Con el muro de la rampa
// construido, quedaba debajo de él hasta 6 de sus 7,2 m. Aquí se corre hacia afuera sólo lo que falta, y con él
// su bordillo, los senderos y los árboles. Las puntas no se mueven: la red queda conectada igual.
// También lleva la ciclorruta del separador por la mitad del puente. Es idempotente.
import {existsSync,readFileSync,writeFileSync} from 'node:fs'
import {gunzipSync,gzipSync} from 'node:zlib'
import {reemplazos,tablerosNuevos} from '../dist/accesosViales.js'
import {bordillosCiudad} from '../dist/desnivelesDatos.js'
const {abs,hypot,max,min,round}=Math,AIRE=.5,PASO=4,ALTO=[.06,4.7]
const rampas=Object.entries(reemplazos).filter(([k])=>k.startsWith('Avenida Calle 116|')).map(([,v])=>v[7])
if(rampas.length!==2)throw Error('Cambiaron las rampas de la 116')
// Los cuatro enlaces: rampa, lado hacia afuera (z crece hacia el sur) y sus tramos por celda, en el orden de la vía.
const ENLACES=[
 {rampa:0,sur:-1,tramos:[['-5_-8',5]]},
 {rampa:1,sur:1,tramos:[['-5_-8',22]]},
 {rampa:0,sur:-1,tramos:[['-6_-8',15],['-6_-7',5]]},
 {rampa:1,sur:1,tramos:[['-6_-7',0]]}
]
const celdas=new Map(),archivo=id=>new URL('../dist/ciudad/'+id+'.bin',import.meta.url)
const abrir=id=>{if(!celdas.has(id))celdas.set(id,apartar(id,existsSync(archivo(id))?JSON.parse(gunzipSync(readFileSync(archivo(id)))):null));return celdas.get(id)}
// desnivelesDatos.js señala por número de orden los bordillos que se retiran al abrir la celda. Se apartan antes de tocar
// nada, para no cambiarles el turno, y al guardar vuelven al final con su número nuevo.
const apartados=new Map()
function apartar(id,d){
 const ajustes=bordillosCiudad[id]?.[0];if(!d||!ajustes)return d
 if(bordillosCiudad[id][1].length)throw Error('Hay antejardines señalados por orden en '+id)
 const fuera=[]
 d[4]=d[4].flatMap((r,i)=>{
  const cortes=ajustes[i];if(!cortes)return [r]
  const piezas=[];let desde=0
  for(const k of cortes){if(r[k])fuera.push([r[k-1],r[k]]);if(k-desde>1)piezas.push(r.slice(desde,k));desde=k}
  if(r.length-desde>1)piezas.push(r.slice(desde));return piezas
 })
 apartados.set(id,fuera);return d
}
const metros=r=>r.map(([x,z])=>[x/10,z/10]),dec=r=>r.map(([x,z])=>[round(x*10),round(z*10)])
// Posición respecto a la rampa: distancia hacia afuera, altura del tablero y normal.
function frente(r,sur,x,z){
 let m=null
 for(let k=1;k<r.length;k++){
  const [a,b,h,w]=r[k-1],[c,e,H]=r[k],u=c-a,v=e-b,L=hypot(u,v);if(L<.01)continue
  const s=((x-a)*u+(z-b)*v)/(L*L),t=max(0,min(1,s)),d=hypot(x-a-u*t,z-b-v*t)
  if(!m||d<m.d){let n=[-v/L,u/L];if(n[1]*sur<0)n=[-n[0],-n[1]];m={d,fuera:(x-a-u*t)*n[0]+(z-b-v*t)*n[1],h:h+(H-h)*t,w,n,punta:k===1&&s<0||k===r.length-1&&s>1}}
 }
 return m
}
const partir=(r,paso)=>{const s=[r[0]];for(let k=1;k<r.length;k++){const [a,b]=r[k-1],[c,e]=r[k],n=max(1,Math.ceil(hypot(c-a,e-b)/paso));for(let i=1;i<=n;i++)s.push([a+(c-a)*i/n,b+(e-b)*i/n])}return s}
const cerca=(r,x,z)=>{let m=[1e9];for(let k=1;k<r.length;k++){const [a,b]=r[k-1],[c,e]=r[k],u=c-a,v=e-b,t=max(0,min(1,((x-a)*u+(z-b)*v)/(u*u+v*v||1))),d=hypot(x-a-u*t,z-b-v*t);if(d<m[0])m=[d,k-1+t]}return m}
// Quita los puntos que no doblan más de 4 cm.
function simple(r){
 if(r.length<3)return r
 const [a,b]=[r[0],r.at(-1)];let q=0,m=0
 for(let k=1;k<r.length-1;k++){const [d]=cerca([a,b],...r[k]);if(d>m){m=d;q=k}}
 return m<.04?[a,b]:[...simple(r.slice(0,q+1)).slice(0,-1),...simple(r.slice(q))]
}
const cambiadas=new Set()
for(const {rampa,sur,tramos} of ENLACES){
 const R=rampas[rampa],W=abrir(tramos[0][0])[0][tramos[0][1]][0]/100
 for(const [id,k] of tramos)if(abrir(id)[0][k][2]!=='Conector')throw Error('Cambió la red en '+id)
 const viejo=partir(tramos.flatMap(([id,k],i)=>metros(abrir(id)[0][k][3]).slice(i?1:0)),PASO)
 // Cuánto le falta a cada punto del eje para librar el muro. Se conservan las dos puntas.
 const falta=viejo.map(([x,z],i)=>{const f=frente(R,sur,x,z);return !i||i===viejo.length-1||f.punta||f.h<ALTO[0]||f.h>ALTO[1]?0:max(0,f.w+AIRE+W-f.fuera)})
 if(max(...falta)<.5){console.log(tramos.join(' '),'libre');continue}
 // Hacia la parte alta vuelve a su sitio sin quiebre.
 for(const sentido of [1,-1])for(let n=1;n<viejo.length-1;n++){const i=sentido>0?n:viejo.length-1-n,p=i-sentido,f=frente(R,sur,...viejo[i]);if(f.h>ALTO[1])falta[i]=max(falta[i],falta[p]-.09*hypot(viejo[i][0]-viejo[p][0],viejo[i][1]-viejo[p][1]))}
 // Junto al piso se abre parejo desde la punta hasta donde empieza el muro.
 const bajo=frente(R,sur,...viejo[0]).h<1?i=>i:i=>viejo.length-1-i
 let muro=1;while(!falta[bajo(muro)])muro++
 for(let i=1;i<muro;i++){const u=i/muro;falta[bajo(i)]=falta[bajo(muro)]*u*u*(3-2*u)*.35+falta[bajo(muro)]*u*.65}
 const normales=viejo.map(p=>frente(R,sur,...p).n)
 const nuevo=viejo.map(([x,z],i)=>[x+normales[i][0]*falta[i],z+normales[i][1]*falta[i]])
 const corre=q=>{const i=Math.floor(q),t=q-i;return falta[i]*(1-t)+(falta[i+1]??falta[i])*t}
 // Repartir el eje entre sus celdas: el corte sigue en la línea z de la celda.
 if(tramos.length===1){const [id,k]=tramos[0];abrir(id)[0][k][3]=dec(simple(nuevo));cambiadas.add(id)}
 else{
  const borde=metros(abrir(tramos[0][0])[0][tramos[0][1]][3]).at(-1)[1],q=nuevo.findIndex((p,i)=>i&&(p[1]-borde)*(nuevo[i-1][1]-borde)<=0&&p[1]!==nuevo[i-1][1])
  const [a,b]=nuevo[q-1],[c,e]=nuevo[q],corte=[a+(c-a)*(borde-b)/(e-b),borde]
  const partes=[[...nuevo.slice(0,q),corte],[corte,...nuevo.slice(q)]]
  tramos.forEach(([id,k],i)=>{abrir(id)[0][k][3]=dec(simple(partes[i]));cambiadas.add(id)})
 }
 // Lo que está del lado de afuera acompaña a la calle; hacia las fachadas, cada vez menos.
 const mover=(x,z,minimo,fondo)=>{
  const [d,q]=cerca(viejo,x,z),f=frente(R,sur,x,z),eje=frente(R,sur,...viejo[min(viejo.length-1,round(q))])
  const lado=f.fuera-eje.fuera;if(d>W+fondo||lado<minimo||f.fuera<f.w-.9)return null // el separador no se toca
  const s=corre(q)*(lado<=W+.4?1:max(0,1-(lado-W-.4)/fondo));return s>.04?[x+f.n[0]*s,z+f.n[1]*s]:null
 }
 for(let i=-6;i<=-5;i++)for(let j=-8;j<=-7;j++){
  const id=i+'_'+j,d=abrir(id);if(!d)continue
  let n=0
  d[4]=d[4].map(r=>{
   const m=metros(r);if(!m.some(p=>cerca(viejo,...p)[0]<W+2)&&!viejo.some(p=>cerca(m,...p)[0]<W+1))return r
   let toco=false;const l=partir(m,PASO).map(p=>{const [e]=cerca(viejo,...p);if(e>W+1)return p;const s=mover(...p,-W-1,9);if(s)toco=true;return s??p})
   if(!toco)return r;n++;return dec(simple(l))
  })
  for(const zona of d[2]){
   const m=metros(zona[1]);let toco=false
   const l=partir(m,PASO).map(p=>{const s=mover(...p,W-2.5,8);if(s)toco=true;return s??p});if(toco){zona[1]=dec(simple(l));n++}
  }
  for(const a of d[3]){const s=mover(a[0]/10,a[1]/10,W-1,9);if(s){a[0]=round(s[0]*10);a[1]=round(s[1]*10);n++}}
  if(n)cambiadas.add(id)
 }
 console.log(tramos.join(' '),'corrido hasta',max(...falta).toFixed(1),'m')
}
// La ciclorruta sube por la losa central del puente (accesos_viales.mjs).
const losa=tablerosNuevos.find(t=>t[1]==='Ciclorruta central');if(!losa)throw Error('Falta la losa central de la 116')
const medio=losa[7],puntas=[medio[0],medio.at(-1)]
// A ras, el sendero del separador llega hasta donde empieza a subir.
const encajonada=([a,b],[c,e])=>{
 const x=(a+c)/2,z=(b+e)/2,L=hypot(c-a,e-b)||1
 return rampas.every(R=>{const f=frente(R,1,x,z);return !f.punta&&f.h>.02&&f.d<12&&abs((c-a)*f.n[0]+(e-b)*f.n[1])/L<.3})
}
for(let i=-7;i<=-4;i++)for(let j=-9;j<=-7;j++){
 const id=i+'_'+j,d=abrir(id);if(!d)continue
 let n=0
 d[2]=d[2].flatMap(zona=>{
  if(zona[0]!==7)return [zona]
  const m=partir(metros(zona[1]),2),l=[];let r=[]
  for(let k=1;k<m.length;k++)if(encajonada(m[k-1],m[k])){if(r.length)l.push(r);r=[]}else{if(!r.length)r.push(m[k-1]);r.push(m[k])}
  if(r.length)l.push(r)
  if(l.length===1&&l[0].length===m.length)return [zona]
  n++
  return l.filter(r=>hypot(r[0][0]-r.at(-1)[0],r[0][1]-r.at(-1)[1])>3).map(r=>{
   for(const [x,z] of puntas){const a=hypot(r[0][0]-x,r[0][1]-z),e=hypot(r.at(-1)[0]-x,r.at(-1)[1]-z);if(min(a,e)>.5&&min(a,e)<9){if(a<e)r.unshift([x,z]);else r.push([x,z])}}
   return [7,dec(simple(r)),...zona.slice(2)]
  })
 })
 if(n){cambiadas.add(id);console.log(id,n,'tramos de ciclorruta unidos a la rampa')}
}
// El andén del separador termina donde sube la losa: si sigue por debajo, la gente y los muebles la atraviesan.
// Donde ya hay altura para pasar se conserva.
const LIBRE=3.2
const tapado=(x,z)=>{
 for(let k=1;k<medio.length;k++){
  const [a,b,h,w]=medio[k-1],[c,e,H,W]=medio[k],u=c-a,v=e-b,t=((x-a)*u+(z-b)*v)/(u*u+v*v||1)
  if(t<0||t>1)continue
  if(hypot(x-a-u*t,z-b-v*t)<w+(W-w)*t+1.2&&h+(H-h)*t<LIBRE)return true
 }
 return false
}
// La gente camina hasta 2,1 m adentro del bordillo, a su izquierda (vida.js): tampoco puede quedar en un muro o una calzada.
const estorba=(x,z,u,v)=>tapado(x,z)||[.6,1.2,1.8].some(q=>{const X=x-v*q,Z=z+u*q;return tapado(X,Z)||rampas.some(R=>{const f=frente(R,1,X,Z);return !f.punta&&f.d<f.w+.2&&f.h>.12&&f.h<LIBRE})})
for(const id of ['-5_-8','-6_-8','-6_-7']){
 const d=abrir(id);let n=0
 d[4]=d[4].flatMap(r=>{
  const m=partir(metros(r),1.5),malo=m.map((p,k)=>{const a=m[max(0,k-1)],b=m[min(m.length-1,k+1)],L=hypot(b[0]-a[0],b[1]-a[1])||1;return estorba(...p,(b[0]-a[0])/L,(b[1]-a[1])/L)})
  if(!malo.includes(true))return [r]
  const l=[];let s=[]
  m.forEach((p,k)=>{if(malo[k]){if(s.length>1)l.push(s);s=[]}else s.push(p)})
  if(s.length>1)l.push(s)
  n++;return l.filter(s=>hypot(s[0][0]-s.at(-1)[0],s[0][1]-s.at(-1)[1])>2).map(s=>dec(simple(s)))
 })
 if(n){cambiadas.add(id);console.log(id,n,'andenes del separador recortados')}
}
// Debajo de las losas no hay sitio para árboles: sus ramas las atraviesan.
const bajoLosa=(x,z,aire)=>[...rampas,medio].some(R=>{const f=frente(R,1,x,z);return !f.punta&&f.h>.05&&f.d<f.w+aire})
for(const id of ['-5_-8','-6_-8','-6_-7']){const d=abrir(id),n=d[3].length;d[3]=d[3].filter(a=>!bajoLosa(a[0]/10,a[1]/10,1.2));if(d[3].length<n){cambiadas.add(id);console.log(id,n-d[3].length,'árboles retirados')}}
// Los que están al lado del tablero ya alto se quedan, pero más bajos que la losa: la copa se metía en el carril.
for(const id of ['-5_-8','-6_-8','-6_-7']){
 const d=abrir(id);let n=0
 for(const q of d[3])for(const R of [...rampas,medio]){const f=frente(R,1,q[0]/10,q[1]/10),tope=Math.floor((f.h-1.2)*2)/2;if(!f.punta&&f.h>4.7&&f.d<f.w+3.4&&q[2]>tope){q[2]=tope;n++}}
 if(n){cambiadas.add(id);console.log(id,n,'árboles bajados')}
}
// Antejardines y accesos (jardines.js): cada uno va a 2,68 m de un tramo recto del bordillo. Los que perdieron el suyo se
// apoyan en el nuevo y ceden por el lado de la calle; si no les queda fondo, salen.
const RETIRO=2.68
for(const id of ['-5_-8','-6_-8','-6_-7']){
 const d=abrir(id);if(!d[8]?.length||!cambiadas.has(id))continue
 const [i,j]=id.split('_').map(Number),X0=i*256,Z0=j*256-115,tramos=[]
 for(const r of d[4])for(let k=1;k<r.length;k++){const [x,z]=metros([r[k-1]])[0],[a,b]=metros([r[k]])[0],l=hypot(a-x,b-z);if(l>0)tramos.push([x,z,(a-x)/l,(b-z)/l,l])}
 const apoya=(x,z,[p,q,r,s,l])=>{const e=(x-p)*r+(z-q)*s;return e>=0&&e<=l&&abs((z-q)*r-(x-p)*s-RETIRO)<=.0075}
 let movidos=0,quitados=0
 d[8]=d[8].flatMap(fr=>{
  const [a,c,dx,dz,w,tipo]=fr,x=X0+a/100,z=Z0+c/100,X=x+dx/100,Z=z+dz/100,L=hypot(dx,dz)/100,u=dx/100/L,v=dz/100/L
  if(tramos.some(t=>apoya(x,z,t)&&apoya(X,Z,t)))return [fr]
  let mejor=null
  for(const t of tramos){
   const [p,q,r,s,l]=t;if(r*u+s*v<.97)continue
   const e0=max(.02,(x-p)*r+(z-q)*s),e1=min(l-.02,(X-p)*r+(Z-q)*s),lejos=(z-q)*r-(x-p)*s
   // Desde el bordillo nuevo hasta el mismo fondo de antes.
   const fondo=min(w,Math.floor((min(lejos,(Z-q)*r-(X-p)*s)+w/10-RETIRO)*10))
   if(e1-e0<1.9||fondo<8||lejos<0||lejos>12)continue
   if(!mejor||e1-e0>mejor.e1-mejor.e0)mejor={t,e0,e1,fondo}
  }
  if(!mejor){quitados++;return []}
  // Redondear a centímetros sin salirse de la tolerancia del retiro.
  const {t:[p,q,r,s],e0,e1,fondo}=mejor,A=[p+r*e0-s*RETIRO,q+s*e0+r*RETIRO],B=[p+r*e1-s*RETIRO,q+s*e1+r*RETIRO]
  const vecinos=([x,z],o)=>{const l=[];for(let m=-2;m<=2;m++)for(let n=-2;n<=2;n++)l.push([round((x-X0)*100)+m,round((z-Z0)*100)+n]);return l.filter(([m,n])=>apoya(X0+m/100,Z0+n/100,mejor.t)).sort((g,h)=>hypot(g[0]-(x-X0)*100,g[1]-(z-Z0)*100)-hypot(h[0]-(x-X0)*100,h[1]-(z-Z0)*100))[0]}
  const P=vecinos(A),Q=vecinos(B);if(!P||!Q){quitados++;return []}
  movidos++;return [[P[0],P[1],Q[0]-P[0],Q[1]-P[1],fondo,tipo]]
 })
 console.log(id,movidos,'antejardines apoyados en el bordillo nuevo,',quitados,'retirados')
}
const señales=new URL('../dist/desnivelesDatos.js',import.meta.url);let datos=readFileSync(señales,'utf8')
for(const id of cambiadas){
 const d=celdas.get(id),fuera=apartados.get(id)
 if(fuera){
  const n=d[4].length;d[4].push(...fuera)
  const inicio=datos.indexOf(JSON.stringify(id)+':',datos.indexOf('export const bordillosCiudad=')),antes=JSON.stringify(id)+':'+JSON.stringify(bordillosCiudad[id])
  if(datos.slice(inicio,inicio+antes.length)!==antes)throw Error('No encuentro las señales de '+id)
  datos=datos.slice(0,inicio)+JSON.stringify(id)+':'+JSON.stringify([Object.fromEntries(fuera.map((_,k)=>[n+k,[1]])),[]])+datos.slice(inicio+antes.length)
 }
 writeFileSync(archivo(id),gzipSync(JSON.stringify(d),{level:9}))
}
writeFileSync(señales,datos)
console.log([...cambiadas].join(' ')||'nada que hacer')
