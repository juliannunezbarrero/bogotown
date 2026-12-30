// La ruta hasta el destino, por las calles y con su sentido, para el minimapa y el mapa grande.
// La red (ciudad/rutas.bin, la hace source/rutas.mjs) se baja sólo cuando hay a dónde ir. La búsqueda va por pedazos de
// tres milésimas para no trabar el juego, y en marcha sólo se mira si el jugador sigue sobre la línea.
const {hypot,floor,min,max,abs,sin,cos}=Math
const PESO=[1,.87,.76,.7],MENOR=.7,LADO=128
export function leerRed(b){
 let q=0
 const entero=()=>{let v=0,k=1,c;do{c=b[q++];v+=(c&127)*k;k*=128}while(c&128);return v&1?-(v+1)/2:v/2}
 const n=entero(),x=new Float64Array(n),z=new Float64Array(n)
 for(const l of [x,z])for(let i=0,a=0;i<n;i++)l[i]=a+=entero()
 const m=entero(),de=new Int32Array(m),a=new Int32Array(m),clase=new Uint8Array(m),unico=new Uint8Array(m),largo=new Float32Array(m),formas=Array(m),cuenta=new Int32Array(n+1)
 for(let i=0,p=0;i<m;i++){
  p+=entero();de[i]=p;a[i]=p+entero()
  const c=entero(),k=entero(),f=[x[p],z[p]];clase[i]=c>>1;unico[i]=c&1
  for(let j=0;j<k;j++)f.push(f[2*j]+entero(),f[2*j+1]+entero())
  f.push(x[a[i]],z[a[i]])
  let l=0;for(let j=2;j<f.length;j+=2)l+=hypot(f[j]-f[j-2],f[j+1]-f[j-1])
  largo[i]=l;formas[i]=f;cuenta[p+1]++;cuenta[a[i]+1]++
 }
 for(let i=0;i<n;i++)cuenta[i+1]+=cuenta[i]
 const lista=new Int32Array(2*m),pos=cuenta.slice()
 for(let i=0;i<m;i++){lista[pos[de[i]]++]=i;lista[pos[a[i]]++]=i}
 // Para encontrar la calle más cercana.
 const casillas=new Map()
 for(let e=0;e<m;e++){const f=formas[e];let antes
  for(let j=2;j<f.length;j+=2){
   const X=f[j-2],Z=f[j-1],pasos=Math.ceil(hypot(f[j]-X,f[j+1]-Z)/60)||1
   for(let k=0;k<=pasos;k++){const c=floor((X+(f[j]-X)*k/pasos)/LADO)*8192+floor((Z+(f[j+1]-Z)*k/pasos)/LADO);if(c===antes)continue;antes=c;let l=casillas.get(c);if(!l)casillas.set(c,l=[]);if(l.at(-1)!==e)l.push(e)}
  }}
 return {n,m,x,z,de,a,clase,unico,largo,formas,cuenta,lista,casillas}
}
/** Calle más cercana: {e, d, s: metros desde su inicio, x, z, u, v: su dirección}. `rumbo` desempata calzadas paralelas. */
export function calleDe(g,x,z,rumbo=null){
 let mejor=null,nota=Infinity
 const i0=floor(x/LADO),j0=floor(z/LADO)
 for(let r=1;r<=4&&!mejor;r++)for(let i=i0-r;i<=i0+r;i++)for(let j=j0-r;j<=j0+r;j++)for(const e of g.casillas.get(i*8192+j)||[]){
  const f=g.formas[e];let s=0
  for(let k=2;k<f.length;k+=2){
   const dx=f[k]-f[k-2],dz=f[k+1]-f[k-1],l=hypot(dx,dz);if(!l)continue
   const t=min(1,max(0,((x-f[k-2])*dx+(z-f[k-1])*dz)/(l*l))),X=f[k-2]+t*dx,Z=f[k-1]+t*dz,d=hypot(X-x,Z-z)
   let c=d
   if(rumbo!==null){const w=(sin(rumbo)*dx-cos(rumbo)*dz)/l;c+=g.unico[e]?6*(1-w):6*(1-abs(w))}
   if(c<nota){nota=c;mejor={e,d,s:s+t*l,x:X,z:Z,u:dx/l,v:dz/l}}
   s+=l
  }
 }
 return mejor
}
const trozo=(f,s0,s1)=>{
 const r=[],atras=s0>s1,a=min(s0,s1),b=max(s0,s1);let s=0
 for(let k=2;k<f.length;k+=2){
  const dx=f[k]-f[k-2],dz=f[k+1]-f[k-1],l=hypot(dx,dz),p=max(a,s),q=min(b,s+l)
  if(l&&q>=p){if(!r.length)r.push([f[k-2]+dx*(p-s)/l,f[k-1]+dz*(p-s)/l]);if(q>p)r.push([f[k-2]+dx*(q-s)/l,f[k-1]+dz*(q-s)/l])}
  s+=l
 }
 return atras?r.reverse():r
}
/** Busca de a poco: cada next() trabaja un pedazo; al final devuelve los puntos [x,z] o null. */
export function* buscar(g,o,d,{carro=true,rumbo=0,tope=()=>false}={}){
 const A=calleDe(g,o.x,o.z,carro?rumbo:null),B=calleDe(g,d.x,d.z);if(!A||!B)return null
 // Ir en contravía casi nunca sale a cuenta, pero no deja sin ruta a quien quedó en un callejón.
 const contra=(e,l)=>carro&&g.unico[e]?250+l*6:0,peso=e=>carro?PESO[g.clase[e]]??1:1,K=carro?MENOR:1
 const costo=new Float64Array(g.n).fill(Infinity),viene=new Int32Array(g.n).fill(-1),listo=new Uint8Array(g.n),claves=[],nodos=[]
 const meter=(n,c)=>{let i=nodos.length;nodos.push(n);claves.push(c);while(i){const p=(i-1)>>1;if(claves[p]<=c)break;claves[i]=claves[p];nodos[i]=nodos[p];i=p}claves[i]=c;nodos[i]=n}
 const sacar=()=>{const r=nodos[0],c=claves.pop(),n=nodos.pop(),t=nodos.length;if(t){let i=0;while(true){let h=2*i+1;if(h>=t)break;if(h+1<t&&claves[h+1]<claves[h])h++;if(claves[h]>=c)break;claves[i]=claves[h];nodos[i]=nodos[h];i=h}claves[i]=c;nodos[i]=n}return r}
 const falta=n=>K*hypot(g.x[n]-B.x,g.z[n]-B.z)
 const abrir=(n,c,e)=>{if(c<costo[n]){costo[n]=c;viene[n]=e;meter(n,c+falta(n))}}
 // Al salir, dar la vuelta cuesta: se prefiere seguir hacia donde ya mira el carro.
 const hacia=A.u*sin(rumbo)-A.v*cos(rumbo),La=g.largo[A.e],Lb=g.largo[B.e],vuelta=w=>carro&&w<-.3?60:0
 const fin=(e,l,c)=>l*peso(e)+c
 let mejor=Infinity,ultimo=-1,directo=false
 if(A.e===B.e){const l=B.s-A.s;mejor=fin(A.e,abs(l),l<0?contra(A.e,-l)+vuelta(-hacia):vuelta(hacia));directo=true}
 abrir(g.a[A.e],fin(A.e,La-A.s,vuelta(hacia)),-2);abrir(g.de[A.e],fin(A.e,A.s,contra(A.e,A.s)+vuelta(-hacia)),-3)
 let k=0
 while(nodos.length){
  if(!(++k&127)&&tope())yield
  const f=claves[0],n=sacar();if(f>=mejor)break
  if(listo[n])continue
  listo[n]=1;const c=costo[n]
  if(n===g.de[B.e]){const t=c+fin(B.e,B.s,0);if(t<mejor){mejor=t;ultimo=n;directo=false}}
  if(n===g.a[B.e]){const t=c+fin(B.e,Lb-B.s,contra(B.e,Lb-B.s));if(t<mejor){mejor=t;ultimo=n;directo=false}}
  for(let i=g.cuenta[n];i<g.cuenta[n+1];i++){
   const e=g.lista[i],sale=g.de[e]===n,m=sale?g.a[e]:g.de[e];if(listo[m])continue
   abrir(m,c+g.largo[e]*peso(e)+(sale?0:contra(e,g.largo[e])),e)
  }
 }
 if(directo)return trozo(g.formas[A.e],A.s,B.s)
 if(ultimo<0)return null
 const partes=[trozo(g.formas[B.e],ultimo===g.de[B.e]?0:Lb,B.s)]
 let n=ultimo
 while(viene[n]>=0){const e=viene[n],sale=g.a[e]===n;partes.push(sale?trozo(g.formas[e],0,g.largo[e]+1):trozo(g.formas[e],g.largo[e]+1,0));n=sale?g.de[e]:g.a[e]}
 partes.push(trozo(g.formas[A.e],A.s,viene[n]===-2?La:0))
 const r=[]
 for(const t of partes.reverse())for(const p of t){const a=r.at(-1);if(!a||hypot(a[0]-p[0],a[1]-p[1])>.2)r.push(p)}
 return r
}
const bajar=async()=>{
 const r=await fetch('ciudad/rutas.bin?rutas=7d8091149c');if(!r.ok)throw Error('rutas HTTP '+r.status)
 return leerRed(new Uint8Array(await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()))
}
/** Lleva la ruta al día. `alCambiar` avisa al mapa abierto. */
export function guia({cargar=bajar,alCambiar=()=>{},ahora=()=>performance.now(),luego=f=>setTimeout(f,0)}={}){
 let red=null,pidiendo=null,meta=null,turno=0,buscando=false,trazo=null,sumas=null,tramo=0,fuera=0,reintento=0,enCarro=null
 const api={get trazo(){return trazo},get tramo(){return tramo},color:'#62ffdf',version:0,metros:null}
 const cambia=()=>{api.version++;alCambiar()}
 const borrar=()=>{turno++;buscando=false;meta=null;api.metros=null;if(trazo){trazo=null;cambia()}}
 function calcular(p){
  const yo=++turno;buscando=true;fuera=0;enCarro=!!p.seat
  let t0=ahora();const paso=buscar(red,{x:p.x,z:p.z},meta,{carro:enCarro,rumbo:p.a,tope:()=>ahora()-t0>3})
  const seguir=()=>{
   if(yo!==turno)return
   t0=ahora();const r=paso.next();if(!r.done){luego(seguir);return}
   buscando=false;trazo=r.value?.length>1?r.value:null;tramo=0
   if(trazo){sumas=new Float64Array(trazo.length);for(let i=trazo.length-2;i>=0;i--)sumas[i]=sumas[i+1]+hypot(trazo[i+1][0]-trazo[i][0],trazo[i+1][1]-trazo[i][1])}
   cambia()
  }
  seguir()
 }
 /** Cada cuadro. destino: {x,z,color} o null. */
 api.actualizar=(p,destino,dt=0)=>{
  if(!destino||p.seat?.avion||hypot(destino.x-p.x,destino.z-p.z)<9){if(meta||trazo)borrar();return}
  api.color=destino.color||'#62ffdf'
  if(!red){
   if(!pidiendo&&(reintento-=dt)<=0)pidiendo=cargar().then(g=>{red=g},e=>{console.warn('Rutas',e);reintento=20}).finally(()=>{pidiendo=null})
   return
  }
  if(!meta||hypot(meta.x-destino.x,meta.z-destino.z)>4){if(meta&&hypot(meta.x-destino.x,meta.z-destino.z)>60&&trazo){trazo=null;cambia()}meta={x:destino.x,z:destino.z};calcular(p);return}
  if(buscando)return
  if(!trazo){if((fuera+=dt)>4)calcular(p);return}
  // Dónde va: se busca adelante, no en toda la línea, para que un paso cercano de la misma ruta no la salte.
  let d=Infinity,mejor=tramo,resto=0,lejos=0
  for(let i=max(0,tramo-1);i<trazo.length-1&&lejos<140;i++){
   const [x,z]=trazo[i],u=trazo[i+1][0]-x,v=trazo[i+1][1]-z,l=hypot(u,v),t=min(1,max(0,((p.x-x)*u+(p.z-z)*v)/(l*l))),c=hypot(x+u*t-p.x,z+v*t-p.z)
   if(c<d-.01){d=c;mejor=i;resto=sumas[i+1]+l*(1-t)}
   if(i>=tramo)lejos+=l
  }
  if(d<28)tramo=mejor
  api.metros=resto+d
  fuera=d>(p.seat?24:38)?fuera+dt:0
  if(fuera>.8||enCarro!==!!p.seat)calcular(p)
 }
 /** La línea, desde el jugador. (x,z)→pantalla la da `en`; `ancho` en píxeles. */
 api.pintar=(g,p,en,ancho)=>{
  if(!trazo)return
  g.save();g.lineCap=g.lineJoin='round';g.beginPath()
  g.moveTo(...en(p.x,p.z))
  const [x,z]=trazo[tramo],[X,Z]=trazo[tramo+1],l=(X-x)**2+(Z-z)**2,t=l?min(1,max(0,((p.x-x)*(X-x)+(p.z-z)*(Z-z))/l)):0
  g.lineTo(...en(x+(X-x)*t,z+(Z-z)*t))
  let [a,b]=en(x,z)
  for(let i=tramo+1;i<trazo.length;i++){const [u,v]=en(trazo[i][0],trazo[i][1]);if(i<trazo.length-1&&abs(u-a)+abs(v-b)<1.5)continue;g.lineTo(u,v);a=u;b=v}
  g.strokeStyle='#0b2530';g.lineWidth=ancho+4;g.stroke();g.strokeStyle=api.color;g.lineWidth=ancho;g.stroke();g.restore()
 }
 return api
}
