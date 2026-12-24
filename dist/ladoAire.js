// Piezas comunes de los aeródromos (elDoradoAire.js y guaymaral.js): pavimento
// recortado sobre la retícula del piso, pintura a ras y materiales del suelo.
const {min,max,floor,ceil,hypot,abs,cos,sin,round}=Math

// --- Geometría apoyada en la retícula del piso -------------------------------
export const triangulos=(T,anillos)=>{
 const v=anillos.map(r=>{const q=[];for(let i=0;i<r.length;i+=2)q.push(new T.Vector2(r[i],r[i+1]));return q})
 const todos=v.flat()
 return T.ShapeUtils.triangulateShape(v[0],v.slice(1)).map(t=>t.map(i=>[todos[i].x,todos[i].y]))
}
// Recorte de un polígono convexo contra a·x+b·z+c ≥ 0.
export function mitad(p,a,b,c){
 const r=[];let u=p[p.length-1],h=a*u[0]+b*u[1]+c
 for(const v of p){
  const H=a*v[0]+b*v[1]+c
  if((H>=0)!==(h>=0)){const t=h/(h-H);r.push([u[0]+(v[0]-u[0])*t,u[1]+(v[1]-u[1])*t])}
  if(H>=0)r.push(v)
  u=v;h=H
 }
 return r
}
export const superficie=p=>{let s=0;for(let i=0,j=p.length-1;i<p.length;j=i++)s+=p[j][0]*p[i][1]-p[i][0]*p[j][1];return s/2}
export const convexo=q=>{let s=0;for(let i=0;i<4;i++){const [a,b]=q[i],[c,d]=q[(i+1)%4],[e,f]=q[(i+2)%4],k=(c-a)*(f-d)-(d-b)*(e-c);if(k*s<0||abs(k)<1e-7)return false;s=k}return true}
// Reparte un polígono convexo entre los cuadros de lado `paso`.
export function repartir(p,paso,X,Z,lado,cb,desde=0,hasta=lado){
 let x0=1/0,x1=-1/0;for(const [x] of p){x0=min(x0,x);x1=max(x1,x)}
 for(let i=max(desde,floor((x0-X)/paso));i<hasta&&X+i*paso<x1;i++){
  const x=X+i*paso;let q=mitad(p,1,0,-x);if(q.length>2)q=mitad(q,-1,0,x+paso);if(q.length<3)continue
  let z0=1/0,z1=-1/0;for(const [,z] of q){z0=min(z0,z);z1=max(z1,z)}
  for(let j=max(0,floor((z0-Z)/paso));j<lado&&Z+j*paso<z1;j++){
   const z=Z+j*paso;let r=mitad(q,0,1,-z);if(r.length>2)r=mitad(r,0,-1,z+paso)
   if(r.length>2)cb(r,i,j)
  }
 }
}
// El piso de las cuadras va a esta altura sobre el relieve.
export const base=.083
export const esquina=id=>{const [i,j]=id.split('_').map(Number);return [i*256-128,j*256-243]}
// Una construcción cancelada al conducir no debe retener los recortes
// del sector ni pisar la preparación de otra construcción del mismo lugar.
export const preparados=new WeakMap()
// Cada cuadro cubierto por completo cambia el material del piso; en los
// cuadros de borde se tiende el recorte exacto sobre los dos triángulos.
// `clases` es cuántos pavimentos distintos trae o.p.
export function* pavimentar(o,id,n,T,clases){
 const [X,Z]=esquina(id),paso=n===2?4:n?8:16,lado=256/paso,total=paso*paso
 const clase=new Int8Array(lado*lado).fill(-1),piezas=new Map(),area=new Float32Array(lado*lado*clases)
 let k=0
 for(const [c,...anillos] of o.p??[]){
  for(const t of triangulos(T,anillos.map(r=>r.map((v,i)=>v/10+(i%2?Z:X))))){
   const registrar=(r,i,j)=>{
    const s=abs(superficie(r)),q=i*lado+j
    if(s<.002)return
    area[q*clases+c]+=s
    let l=piezas.get(q);if(!l)piezas.set(q,l=[]);l.push(c,r)
   }
   // Un triángulo de plataforma puede cubrir casi todos los 4096 cuadros.
   const x0=max(0,floor((min(t[0][0],t[1][0],t[2][0])-X)/paso))
   const x1=min(lado,ceil((max(t[0][0],t[1][0],t[2][0])-X)/paso))
   const alto=ceil((max(t[0][1],t[1][1],t[2][1])-min(t[0][1],t[1][1],t[2][1]))/paso)+1
   const franja=max(1,floor(192/alto))
   for(let x=x0;x<x1;x+=franja){
    repartir(t,paso,X,Z,lado,registrar,x,min(x+franja,x1))
    if(x+franja<x1)yield
   }
   if(++k%12===0)yield
  }
 }
 for(let q=0;q<clase.length;q++)for(let c=0;c<clases;c++)if(area[q*clases+c]>total*.997){clase[q]=c;piezas.delete(q)}
 const r={clase,piezas,paso,lado,X,Z}
 return r
}
export function dentro(r,x,z){
 let s=false
 for(let i=0,j=r.length-2;i<r.length;j=i,i+=2){
  const b=r[i+1],d=r[j+1]
  if((b>z)!==(d>z)&&x<(r[j]-r[i])*(z-b)/(d-b)+r[i])s=!s
 }
 return s
}

// --- Materiales --------------------------------------------------------------
// Devuelve el constructor de lienzos para los rótulos de cada aeropuerto.
export function materialesPiso(T,mats){
 const pantalla=typeof document!=='undefined'
 const lienzo=(w,h,f,rep=true)=>{
  if(!pantalla)return null
  const c=document.createElement('canvas');c.width=w;c.height=h
  const g=c.getContext('2d');if(!g)return null
  f(g,w,h)
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8
  if(rep)t.wrapS=t.wrapT=T.RepeatWrapping
  return t
 }
 if(mats.asfaltoDorado)return lienzo
 let s=7;const azar=()=>(s=s*16807%2147483647)/2147483647
 const grano=(g,w,h,gris,rango)=>{
  const d=g.createImageData(w,h)
  for(let i=0;i<d.data.length;i+=4){const v=gris+(azar()-.5)*rango;d.data[i]=v;d.data[i+1]=v;d.data[i+2]=v;d.data[i+3]=255}
  g.putImageData(d,0,0)
 }
 const asfalto=lienzo(512,512,(g,w,h)=>{
  grano(g,w,h,222,44)
  for(let i=0;i<26;i++){g.fillStyle=`rgba(${azar()<.5?'70,72,75':'250,250,248'},${.012+azar()*.022})`;g.beginPath();g.ellipse(90+azar()*330,90+azar()*330,20+azar()*70,15+azar()*50,azar()*3,0,7);g.fill()}
  g.strokeStyle='rgba(40,42,45,.22)';g.lineWidth=1.2
  for(let i=0;i<5;i++){g.beginPath();let x=60+azar()*380,y=60+azar()*380;g.moveTo(x,y);for(let k=0;k<9;k++){x=min(500,max(12,x+(azar()-.5)*70));y=min(500,max(12,y+(azar()-.3)*46));g.lineTo(x,y)}g.stroke()}
 })
 // Cuatro losas de 7,5 m por repetición, con juntas selladas.
 const losa=lienzo(1024,1024,(g,w,h)=>{
  grano(g,w,h,226,26)
  for(let i=0;i<2;i++)for(let j=0;j<2;j++){g.fillStyle=`rgba(${azar()<.5?'120,112,98':'255,252,244'},${.02+azar()*.05})`;g.fillRect(i*512,j*512,512,512)}
  for(let i=0;i<18;i++){g.fillStyle=`rgba(60,56,50,${.03+azar()*.06})`;g.beginPath();g.ellipse(120+azar()*780,120+azar()*780,14+azar()*60,10+azar()*34,azar()*3,0,7);g.fill()}
  g.fillStyle='rgba(74,70,64,.62)';for(const k of [0,512]){g.fillRect(k,0,5,h);g.fillRect(0,k,w,5)}
 })
 const suelo=(clave,map,f,u)=>{
  const m=mats[clave]=new T.MeshLambertMaterial({map,vertexColors:true,polygonOffset:true,polygonOffsetFactor:f,polygonOffsetUnits:u})
  m.userData.normalesSuelo=true
  m.customProgramCacheKey=()=>'sueloDorado'
  // En vuelo no se corta, igual que el pasto de las cuadras (render.js).
  m.onBeforeCompile=q=>{q.uniforms.enVuelo=mats.enVuelo??{value:0};q.fragmentShader='uniform float enVuelo;\n'+q.fragmentShader.replace('#include <fog_fragment>','#include <fog_fragment>\n if(length(vViewPosition)>525.&&enVuelo<.5)discard;');mats.sombraSuelo?.(q)}
  return m
 }
 suelo('asfaltoDorado',asfalto,-1,-2);suelo('losaDorado',losa,-1,-2)
 // Sin prioridad de profundidad: los cajones van 12 cm encima y de lejos se perdían.
 suelo('parqueoDorado',asfalto,0,0)
 suelo('pinturaDorado',null,-3,-8)
 const c=suelo('cauchoDorado',null,-2,-5);c.transparent=true;c.opacity=.42;c.depthWrite=false
 mats.mallaDorado=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,transparent:true,depthWrite:false,opacity:pantalla?1:.4,map:lienzo(64,64,(g,w,h)=>{
  g.clearRect(0,0,w,h);g.strokeStyle='#dfe4e4';g.lineWidth=5.5
  for(const [a,b,x,y] of [[0,0,64,64],[64,0,0,64]]){g.beginPath();g.moveTo(a,b);g.lineTo(x,y);g.stroke()}
 })})
 mats.mallaDorado.userData.normalesSuelo=true
 return lienzo
}

// --- Señales pintadas --------------------------------------------------------
// `cota` es la de un campo a nivel: allí cada pieza va entera, sin cortarla en cuadros.
export function tendedor(b,id,n,altura,cota0=null){
 const [X,Z]=esquina(id),paso=n===2?4:n?8:16,lado=256/paso
 const cotas=new Float64Array((lado+1)**2).fill(NaN)
 const cota=(i,j)=>{const k=i*(lado+1)+j;return Number.isNaN(cotas[k])?(cotas[k]=altura(X+i*paso,Z+j*paso)):cotas[k]}
 const uv=[0,0,0,0,0,0]
 // Plano exacto del triángulo del piso que hay debajo de cada vértice.
 const tender=(m,c,p,h,rep=1)=>{
  if(cota0!==null&&p.every(([x,z])=>abs(altura(x,z)-cota0)<1e-3)){
   const v=p.map(([x,z])=>[x,base+h,z]);if(superficie(p)>0)v.reverse()
   for(let k=2;k<v.length;k+=2){
    const f=k+1<v.length?[v[0],v[k-1],v[k],v[k+1]]:[v[0],v[k-1],v[k]],uvs=[];for(const [x,,z] of f)uvs.push(x/rep,z/rep)
    b.face(m,f,c,uvs)
   }
  }else cuadros(m,c,p,h,rep)
 }
 const cuadros=(m,c,p,h,rep)=>repartir(p,paso,X,Z,lado,(r,i,j)=>{
  const x=X+i*paso,z=Z+j*paso,A=cota(i,j),B=cota(i,j+1),C=cota(i+1,j+1),D=cota(i+1,j)
  for(const signo of [1,-1]){
   let q=mitad(r,-signo,signo,signo*(x-z));if(q.length<3)continue
   if(superficie(q)>0)q.reverse()
   const v=q.map(([a,e])=>{
    const s=(a-x)/paso,t=(e-z)/paso
    return [a,base+h+(signo>0?A+(B-A)*(t-s)+(C-A)*s:A+(D-A)*(s-t)+(C-A)*t)-altura(a,e),e]
   })
   for(let k=2;k<v.length;k++){
    const f=[v[0],v[k-1],v[k]]
    for(let l=0;l<3;l++){uv[l*2]=f[l][0]/rep;uv[l*2+1]=f[l][2]/rep}
    b.face(m,f,c,uv)
   }
  }
 })
 const cinta=(m,c,r,w,h,d=0)=>{
  const N=r.length/2,L=[]
  for(let i=0;i<N;i++){
   const x=r[2*i],z=r[2*i+1],a=max(0,i-1),e=min(N-1,i+1)
   let u=r[2*e]-r[2*a],v=r[2*e+1]-r[2*a+1];const l=hypot(u,v)||1;u/=l;v/=l
   L.push([x-v*(d-w/2),z+u*(d-w/2),x-v*(d+w/2),z+u*(d+w/2)])
  }
  for(let i=1;i<N;i++){
   const A=L[i-1],B=L[i],q=[[A[0],A[1]],[B[0],B[1]],[B[2],B[3]],[A[2],A[3]]]
   // En un quiebre cerrado la bisectriz cruza el paño: usar el tramo recto.
   if(!convexo(q)){
    const x=r[2*i-2],z=r[2*i-1],X=r[2*i],Z=r[2*i+1],l=hypot(X-x,Z-z);if(l<.05)continue
    const u=(X-x)/l,v=(Z-z)/l;let k=0
    for(const [a,e,s] of [[x,z,-1],[X,Z,-1],[X,Z,1],[x,z,1]])q[k++]=[a-v*(d+s*w/2),e+u*(d+s*w/2)]
   }
   tender(m,c,q,h)
  }
 }
 const barra=(m,c,x,z,a,w,l,h)=>{
  const u=cos(a),v=sin(a),q=(s,t)=>[x+s*u-t*v,z+s*v+t*u]
  tender(m,c,[q(-l/2,-w/2),q(l/2,-w/2),q(l/2,w/2),q(-l/2,w/2)],h)
 }
 return {tender,cinta,barra,X,Z}
}
// Un lindero en tramos de largo parejo: [x,z,dx,dz,largo].
export function* tramos(r,X,Z,largo){
 for(let i=2;i<r.length;i+=2){
  const x=r[i-2]/10+X,z=r[i-1]/10+Z,dx=r[i]/10+X-x,dz=r[i+1]/10+Z-z,l=hypot(dx,dz);if(l<.15)continue
  const m=max(1,round(l/largo));for(let k=0;k<m;k++)yield [x+dx*k/m,z+dz*k/m,dx/m,dz/m,l/m]
 }
}
