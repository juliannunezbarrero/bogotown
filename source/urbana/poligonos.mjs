// De una máscara de 1 m por celda a polígonos sin huecos, listos para zonas. Lo usan
// completar_zonas.mjs y campus.mjs.
import {simplificarLinea} from '../parques/comun.mjs'
export const L=256
// Cada arista sólo visita sus filas: una reserva de 20 km tiene miles y toca cientos de celdas.
export function rellenar(m,anillos,X,Z,v=1){
 const filas=Array.from({length:L},()=>[])
 for(const r of anillos)for(let k=0,n=r.length-1;k<r.length;n=k++){
  const [x1,z1]=r[k],[x2,z2]=r[n],a=Math.min(z1,z2)-Z,b=Math.max(z1,z2)-Z
  for(let q=Math.max(0,Math.ceil(a-.5));q<L&&q+.5<b;q++)filas[q].push(x1+(Z+q+.5-z1)*(x2-x1)/(z2-z1))
 }
 filas.forEach((xs,q)=>{
  xs.sort((p,q)=>p-q)
  for(let k=0;k+1<xs.length;k+=2)for(let c=Math.max(0,Math.ceil(xs[k]-X-.5));c<=Math.min(L-1,Math.floor(xs[k+1]-X-.5));c++)m[q*L+c]=v
 })
}
export const vecinos=(k,f)=>{const u=k%L;if(u)f(k-1);if(u<L-1)f(k+1);if(k>=L)f(k-L);if(k<L*(L-1))f(k+L)}
export function componente(m,s,visto){
 const pila=[s],comp=[];visto[s]=1
 while(pila.length){const k=pila.pop();comp.push(k);vecinos(k,r=>{if(m[r]&&!visto[r]){visto[r]=1;pila.push(r)}})}
 return comp
}
// Trozos conexos y sin huecos: las zonas no admiten agujeros, así que un trozo que rodea algo se
// parte con un corte recto por el centro del hueco. Los huecos de menos de 25 m² se rellenan.
export function* trozos(comp){
 const m=new Uint8Array(L*L);let u0=L,u1=0,v0=L,v1=0
 for(const k of comp){m[k]=1;const u=k%L,v=(k-u)/L;u0=Math.min(u0,u);u1=Math.max(u1,u);v0=Math.min(v0,v);v1=Math.max(v1,v)}
 const visto=new Uint8Array(L*L);let hueco=null
 for(let v=v0;v<=v1;v++)for(let u=u0;u<=u1;u++){
  const s=v*L+u;if(m[s]||visto[s])continue
  // Fondo 8-conexo dentro de la caja; si toca el borde de la caja no es hueco.
  const pila=[s],h=[];visto[s]=1;let fuera=false
  while(pila.length){const k=pila.pop();h.push(k);const a=k%L,b=(k-a)/L
   if(a===u0||a===u1||b===v0||b===v1)fuera=true
   for(let y=Math.max(v0,b-1);y<=Math.min(v1,b+1);y++)for(let x=Math.max(u0,a-1);x<=Math.min(u1,a+1);x++){const r=y*L+x;if(!m[r]&&!visto[r]){visto[r]=1;pila.push(r)}}}
  if(fuera)continue
  if(h.length<25){for(const k of h)m[k]=1;continue}
  if(!hueco||h.length>hueco.length)hueco=h
 }
 if(!hueco){yield m;return}
 let sx=0,sz=0;for(const k of hueco){sx+=k%L;sz+=(k/L)|0}
 const vertical=v1-v0<u1-u0,corte=Math.round(vertical?sx/hueco.length:sz/hueco.length)
 for(const lado of [0,1]){
  const mitad=new Uint8Array(L*L);for(let k=0;k<L*L;k++)if(m[k]&&((vertical?k%L:(k/L)|0)<corte)===!lado)mitad[k]=1
  const ya=new Uint8Array(L*L)
  for(let k=0;k<L*L;k++)if(mitad[k]&&!ya[k])yield* trozos(componente(mitad,k,ya))
 }
}
// Contorno por las aristas de los píxeles, con el interior a la derecha del avance.
export function contorno(m){
 const en=(u,v)=>u>=0&&v>=0&&u<L&&v<L&&m[v*L+u],s=m.indexOf(1),r=[]
 let x=s%L,y=(s-x)/L,d=0;const a=x,b=y
 const D=[[1,0],[0,1],[-1,0],[0,-1]],der=[[0,0],[-1,0],[-1,-1],[0,-1]],izq=[[0,-1],[0,0],[-1,0],[-1,-1]]
 do{
  r.push([x,y]);x+=D[d][0];y+=D[d][1]
  if(!en(x+der[d][0],y+der[d][1]))d=(d+1)%4
  else if(en(x+izq[d][0],y+izq[d][1]))d=(d+3)%4
 }while(x!==a||y!==b||d!==0)
 return r
}
// Simplifica dejando fijos los puntos donde el contorno entra o sale del borde de la celda.
export function simplificar(r){
 const borde=([x,y])=>(x===0?1:0)|(x===L?2:0)|(y===0?4:0)|(y===L?8:0),n=r.length,fijos=[]
 for(let k=0;k<n;k++){const a=borde(r[(k+n-1)%n]),b=borde(r[k]),c=borde(r[(k+1)%n]);if(b&&(!(a&b)||!(b&c)||b&(b-1)))fijos.push(k)}
 if(fijos.length<2){
  const k0=fijos[0]??0;let lejos=0,dm=-1
  for(let k=0;k<n;k++){const d=Math.hypot(r[k][0]-r[k0][0],r[k][1]-r[k0][1]);if(d>dm){dm=d;lejos=k}}
  fijos.splice(0,2,...[k0,lejos].sort((p,q)=>p-q))
 }
 const s=[]
 fijos.forEach((k,q)=>{const e=fijos[(q+1)%fijos.length],l=[];for(let p=k;;p=(p+1)%n){l.push(r[p]);if(p===e&&l.length>1)break}
  s.push(...simplificarLinea(l,1.1).slice(0,-1))})
 return s
}
