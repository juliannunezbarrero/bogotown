// Club Los Lagartos: lago e instalaciones de OSM sobre la
// cartografía base. Se montan con la primera celda y se retiran con ella.
import {elementos,lago,orillas,riberas} from './lagartosDatos.js'
const celda=(x,z)=>Math.round(x/256)+'_'+Math.round((z+115)/256)
const centro=p=>p.reduce((a,q)=>[a[0]+q[0]/p.length,a[1]+q[1]/p.length],[0,0])
const zonas=new Map()
for(const e of elementos){
 if(e.t==='soccer')continue // La cancha extensa ya está en el mapa base.
 const id=celda(...centro(e.p));if(!zonas.has(id))zonas.set(id,[]);zonas.get(id).push(e)
}
export const celdasLagartos=[...new Set([...zonas.keys(),...Object.keys(lago)])]
// Huella catastral de dos plantas junto al circuito y a las pistas.
export const predioSede=2211165696
export function sustituye(id,sector){return id===predioSede&&sector==='-18_-4'||sector==='-19_-5'&&[2210653696,2210653701].includes(id)}
// Dos carriles cartografiados entre la Calle 116 y la vía interna. El atlas
// suprime este corto tramo privado: restaurarlo también da continuidad al
// índice vial que usan autos y peatones. Sin barreras sobre el acceso.
export const acceso=[
 [[-4233.34,-943.31],[-4220.04,-935.04],[-4214.85,-933.45],[-4201.10,-932.49]],
 [[-4201.67,-936.91],[-4210.17,-937.30],[-4218.51,-938.16],[-4233.34,-943.31]],
]
// Pórtico esquemático: la apertura deja libres los dos carriles OSM.
export const pilaresAcceso=[[-4202.5,-941.8],[-4205.5,-926.2]]
export function murosInstitucionales(id,rect){
 if(id==='-16_-3')for(const [x,z] of pilaresAcceso)rect(x,z,.55,.55)
 if(id==='-19_-5'){
  rect(-4868,-1482.3,52.7,22.1)
  for(const [x,z] of columnas)rect(x,z,.3,.3,giro)
 }
}
const distancia=(p,a,b)=>{
 const dx=b[0]-a[0],dz=b[1]-a[1],l=dx*dx+dz*dz
 const t=l?Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dz)/l)):0
 return Math.hypot(p[0]-a[0]-t*dx,p[1]-a[1]-t*dz)
}
const dentro=(p,r)=>{let c=false;for(let i=0,j=r.length-1;i<r.length;j=i++){
 const a=r[i],b=r[j];if((a[1]>p[1])!==(b[1]>p[1])&&p[0]<(b[0]-a[0])*(p[1]-a[1])/(b[1]-a[1])+a[0])c=!c
 }return c}
export function arboladoOnce(id,d){
 if(lago[id]){
  for(const p of lago[id])d[2].push([3,p,'lagartos'])
  for(const p of orillas[id])d[2].push([1,p])
  for(const a of riberas[id]??[])d[3].push([...a])
  // Retirar también la antigua huella cerrada del pabellón abierto.
  if(id==='-19_-5')d[1]=d[1].filter(([i])=>i!==2210653702&&i!==2210653704)
 }
 if(id==='-16_-3'){
  for(const ruta of acceso)d[0].push([220,0,'Acceso Club Los Lagartos',ruta.map(p=>[...p]),1])
  // El atlas cierra el extremo original de Calle 116 con un bordillo.
  // Recortar sólo los tramos que invaden las dos entradas restauradas.
  const salida=[]
  for(const linea of d[4]){
   let trozo=[]
   const guardar=()=>{if(trozo.length>1)salida.push(trozo);trozo=[]}
   for(let i=1;i<linea.length;i++){
    const a=linea[i-1],c=linea[i],cerca=Math.min(a[0],c[0])< -41950&&Math.max(a[0],c[0])> -42100&&Math.min(a[1],c[1])< -9250&&Math.max(a[1],c[1])> -9460
    const pasos=cerca?Math.max(1,Math.ceil(Math.hypot(c[0]-a[0],c[1]-a[1])/5)):1
    for(let k=0;k<pasos;k++){
     const p=[a[0]+(c[0]-a[0])*k/pasos,a[1]+(c[1]-a[1])*k/pasos],q=[a[0]+(c[0]-a[0])*(k+1)/pasos,a[1]+(c[1]-a[1])*(k+1)/pasos]
     const medio=[(p[0]+q[0])/20,(p[1]+q[1])/20]
     if(cerca&&acceso.some(r=>r.slice(1).some((v,j)=>distancia(medio,r[j],v)<2.55))){guardar();continue}
     if(!trozo.length)trozo.push(p);trozo.push(q)
    }
   }
   guardar()
  }
  d[4]=salida
 }
 // Las canchas del atlas vienen recortadas por celda y ya están en este
 // módulo. Quitar sólo los fragmentos cuyo centro cae dentro de una pista
 // OSM para que no se superpongan con el nuevo pavimento.
 d[2]=d[2].filter(([tipo,ring])=>tipo!==4||!elementos.some(e=>e.t==='tennis'&&dentro(centro(ring),e.p)))
 // Retirar árboles sólo de las canchas y los caminos modelados; se conservan
 // los árboles del campo y de las orillas.
 d[3]=d[3].filter(([x,z])=>{
  const p=[x,z]
  if(elementos.some(e=>e.t==='tennis'&&dentro(p,e.p)))return false
  if(id==='-19_-5'&&Math.abs(x+4868)<29&&Math.abs(z+1482.3)<13)return false
  if(acceso.some(r=>r.slice(1).some((q,i)=>distancia(p,r[i],q)<4)))return false
  return true
 })
}
function suelo(b,T,p,material,color,y){
 const triangulos=T.ShapeUtils.triangulateShape(p.map(([x,z])=>new T.Vector2(x,z)),[])
 const cara=(a,c,d)=>{
  const lados=[[a,c,d],[c,d,a],[d,a,c]].sort((u,v)=>Math.hypot(v[0][0]-v[1][0],v[0][1]-v[1][1])-Math.hypot(u[0][0]-u[1][0],u[0][1]-u[1][1]))
  const [A,B,C]=lados[0]
  if(Math.hypot(A[0]-B[0],A[1]-B[1])>3){
   const M=[(A[0]+B[0])/2,(A[1]+B[1])/2]
   cara(A,M,C);cara(M,B,C);return
  }
  const q=[a,c,d];b.face(material,q.map(([x,z])=>[x,y,z]),color,q.flatMap(([x,z])=>[x/4,z/4]))
 }
 for(const [i,j,k] of triangulos)cara(p[k],p[j],p[i])
}
function trazo(b,a,c,w,y,color){
 const dx=c[0]-a[0],dz=c[1]-a[1],l=Math.hypot(dx,dz);if(!l)return
 const u=-dz*w/(2*l),v=dx*w/(2*l),pasos=Math.ceil(l/2)
 for(let i=0;i<pasos;i++){
  const t=i/pasos,s=(i+1)/pasos,A=[a[0]+dx*t,a[1]+dz*t],C=[a[0]+dx*s,a[1]+dz*s]
  const q=[[A[0]-u,A[1]-v],[C[0]-u,C[1]-v],[C[0]+u,C[1]+v],[A[0]+u,A[1]+v]]
  b.face('solid',q.reverse().map(([x,z])=>[x,y,z]),color)
 }
}
function marcasTenis(b,p){
 // Ejes derivados del lado más largo; los límites son aproximados dentro de
 // las huellas cartografiadas, no planos técnicos del complejo.
 let a=p[0],c=p[1],l=0
 for(let i=0;i<p.length;i++){const q=p[i],r=p[(i+1)%p.length],d=Math.hypot(q[0]-r[0],q[1]-r[1]);if(d>l){a=q;c=r;l=d}}
 const ux=(c[0]-a[0])/l,uz=(c[1]-a[1])/l,vx=-uz,vz=ux
 const uu=p.map(q=>q[0]*ux+q[1]*uz),vv=p.map(q=>q[0]*vx+q[1]*vz)
 const u0=Math.min(...uu),u1=Math.max(...uu),v0=Math.min(...vv),v1=Math.max(...vv)
 const mid=(u0+u1)/2,vm=(v0+v1)/2,hu=Math.min(11.88,(u1-u0)*.44),hv=Math.min(5.48,(v1-v0)*.39)
 const P=(u,v)=>[ux*u+vx*v,uz*u+vz*v],line=(u,v,U,V)=>trazo(b,P(u,v),P(U,V),.075,.228,0xf1eee0)
 for(const v of [vm-hv,vm+hv])line(mid-hu,v,mid+hu,v)
 for(const u of [mid-hu,mid+hu,mid-hu*.54,mid+hu*.54])line(u,vm-hv,u,vm+hv)
 line(mid-hu*.54,vm,mid+hu*.54,vm)
 // Red y dos postes, sin colisión para permitir cruzar la zona deportiva.
 const A=P(mid,vm-hv),B=P(mid,vm+hv)
 for(const [x,z] of [A,B])b.rod('solid',0x555e59,[x,.2,z],[x,1.2,z],.045,.045,5)
 const net=[[A[0],.3,A[1]],[B[0],.3,B[1]],[B[0],1.1,B[1]],[A[0],1.1,A[1]]]
 b.face('solid',net,0x75847c);b.face('solid',[...net].reverse(),0x75847c)
 for(let j=0;j<=12;j++){
  const t=j/12,x=A[0]+(B[0]-A[0])*t,z=A[1]+(B[1]-A[1])*t
  b.rod('solid',0x515c57,[x,.31,z],[x,1.1,z],.009,.009,3)
 }
 b.rod('solid',0xe9e7df,[A[0],1.1,A[1]],[B[0],1.1,B[1]],.025,.025,4)
}
function letrero(T,mats){
 if(mats.rotuloLagartos)return
 const c=document.createElement('canvas');c.width=1024;c.height=128
 const g=c.getContext('2d');g.fillStyle='#21382d';g.fillRect(0,0,1024,128)
 g.strokeStyle='#b5a67a';g.lineWidth=3;g.strokeRect(8,8,1008,112)
 g.fillStyle='#f4f1df';g.textAlign='center';g.textBaseline='middle';g.font='bold 72px Georgia';g.fillText('CLUB LOS LAGARTOS',512,66)
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4
 mats.rotuloLagartos=new T.MeshBasicMaterial({map:tex,side:T.DoubleSide})
}
// El vaso cartografiado (way 39851161) sustituye una huella catastral
// superpuesta. Mantener horizontales el agua, la playa y los carriles.
function piscina(b,n,altura,reflejo){
 const x=-4868,z=-1482.3
 let y=-Infinity
 for(let i=-28;i<=28;i+=4)for(let j=-12;j<=12;j+=4)y=Math.max(y,altura(x+i,z+j)+.28)
 const caja=(c,X,h,Z,w,H,d)=>{
  const v=(u,l)=>[X+u*w,y+h-altura(X+u*w,Z+l*d),Z+l*d]
  const p=[v(-.5,.5),v(.5,.5),v(.5,-.5),v(-.5,-.5)]
  b.face('solid',p,c)
  for(let i=0;i<4;i++){
   const a=p[i],q=p[(i+1)%4]
   b.face('solid',[[a[0],a[1]-H,a[2]],[q[0],q[1]-H,q[2]],q,a],c)
  }
 }
 caja(0xd8ccad,x,0,z,57,5,25)
 caja(0x36b4c9,x,.065,z,52.7,.07,22.1)
 if(reflejo){
  const p=[[x-26.35,z+11.05],[x+26.35,z+11.05],[x+26.35,z-11.05],[x-26.35,z-11.05]]
  b.face('piscina',p.map(([X,Z])=>[X,y+.09-altura(X,Z),Z]),0xffffff,p.flat())
 }
 for(let k=-4;k<=4;k++){
  const Z=z+2.5*k
  caja(k%4===0?0xf9ce59:0xdceef1,x,.14,Z,52,.07,.13)
  if(n)for(const s of [-1,1]){
   caja(0xdc5846,x+s*23.5,.15,Z,5,.09,.14)
   if(k<4)caja(0xf2f0e2,x+s*26.9,.55,Z+1.25,.65,.55,.65)
  }
 }
}
// Contorno real, sin los lados que el recorte introdujo entre sectores.
// Compartir la dirección de salida en cada vértice evita grietas, también
// donde una esquina del lago cae en dos celdas distintas.
const normalesOrilla=new Map()
function corte(a,c){
 return a[0]===c[0]&&(a[0]+128)%256===0||a[1]===c[1]&&(a[1]+243)%256===0
}
for(const piezas of Object.values(lago))for(const p of piezas)for(let i=0;i<p.length;i++){
 const a=p[i],c=p[(i+1)%p.length]
 if(corte(a,c))continue
 const u=c[0]-a[0],v=c[1]-a[1],l=Math.hypot(u,v)
 for(const q of [a,c]){
  const clave=q.join(','),m=normalesOrilla.get(clave)??[0,0]
  m[0]-=v/l;m[1]+=u/l
  normalesOrilla.set(clave,m)
 }
}
function* ribera(b,p){
 // El borde húmedo empieza bajo la lámina. El talud muere bajo el
 // césped, que se dibuja a 14 cm sobre el relieve.
 const borde=([x,z])=>{
  const [u,v]=normalesOrilla.get(x+','+z)
  const l=Math.max(.5,Math.hypot(u,v))
  return [[x-.12*u/l,.31,z-.12*v/l],[x,.413,z],[x+.68*u/l,.104,z+.68*v/l]]
 }
 for(let i=0;i<p.length;i++){
  const a=p[i],c=p[(i+1)%p.length]
  if(corte(a,c))continue
  const A=borde(a),C=borde(c)
  let n=1
  while(Math.hypot(a[0]-c[0],a[1]-c[1])>16*n)n*=2
  let r=A
  for(let j=1;j<=n;j++){
   const t=j/n,s=j===n?C:A.map((q,k)=>q.map((x,l)=>x+(C[k][l]-x)*t))
   b.face('solid',[r[0],r[1],s[1],s[0]],0x514c3c)
   const talud=[r[1],r[2],s[2],s[1]]
   b.face('grass',talud,[0x768364,0x99d49d,0x99d49d,0x768364],talud.flatMap(([x,,z])=>[x/6.3,z/6.3]))
   r=s
  }
  if(i%16===0)yield
 }
}
// Dividir los bordes largos con el mismo criterio a ambos lados de cada
// celda. El MDT del interior es casi plano (-5,1 m), salvo en la ribera.
// Un solo recorte por anillo, incluso al cambiar de nivel. Almacenar las
// coordenadas que recibe la GPU, sin duplicar altura, normales ni colores.
// Las diez celdas completas ocupan 8.007 × 6 × 4 bytes.
const planosAgua=new WeakMap()
function* aguaClub(b,T,piezas,reflejo){
 const cara=[[0,0,0],[0,0,0],[0,0,0]],uv=[0,0,0,0,0,0]
 function emitir(){
  for(let i=0;i<3;i++){
   const v=cara[i]
   v[0]=uv[i*2];v[1]=.34;v[2]=uv[i*2+1]
  }
  b.face('solid',cara,0x668776,uv)
  if(reflejo){
   for(let i=0;i<3;i++)cara[i][1]=.38
   b.face('estanque',cara,0xffffff,uv)
  }
 }
 let contador=0
 for(const p of piezas){
  yield* ribera(b,p)
  const listo=planosAgua.get(p)
  if(listo){
   for(let k=0;k<listo.length;k+=6){
    for(let i=0;i<6;i++)uv[i]=listo[k+i]
    emitir()
    if(++contador%48===0)yield
   }
   continue
  }
  const datos=[]
  const cola=T.ShapeUtils.triangulateShape(p.map(q=>new T.Vector2(...q)),[]).map(([i,j,k])=>[p[k],p[j],p[i]])
  while(cola.length){
   const tri=cola.pop()
   let largo=16*16,lado=-1
   for(let i=0;i<3;i++){
    const a=tri[i],c=tri[(i+1)%3],l=(a[0]-c[0])**2+(a[1]-c[1])**2
    if(l>largo){largo=l;lado=i}
   }
   if(lado!==-1){
    const a=tri[lado],c=tri[(lado+1)%3],v=tri[(lado+2)%3],m=[(a[0]+c[0])/2,(a[1]+c[1])/2]
    cola.push([a,m,v],[m,c,v])
    continue
   }
   for(let i=0;i<3;i++){
    uv[2*i]=Math.fround(tri[i][0]);uv[2*i+1]=Math.fround(tri[i][1])
    datos.push(uv[2*i],uv[2*i+1])
   }
   emitir()
   if(++contador%48===0)yield
  }
  // Una construcción cancelada no deja triángulos parciales en caché.
  planosAgua.set(p,new Float32Array(datos))
 }
}
// Mismas coordenadas locales para madera, apoyo y obstáculos. El eje V
// crece hacia tierra. Cada unión tiene el ancho completo de la pasarela.
const giro=-.22,co=Math.cos(giro),si=Math.sin(giro),cubierta=.665
const mundo=(u,v)=>[-4978+u*co-v*si,-1304+u*si+v*co]
const columnas=[]
for(let u=-8;u<=8;u+=4)for(const v of [-3.9,3.9])columnas.push(mundo(u,v))
export function pisoMuelle(x,z,r=0){
 if(x< -4991||x> -4965||z< -1327||z> -1292)return null
 const u=(x+4978)*co+(z+1304)*si,v=-(x+4978)*si+(z+1304)*co
 if(Math.abs(u)<=9-r&&v>=-4.5&&v<=8.5)
  return cubierta-Math.max(0,v-4.5)*(cubierta-.16)/4
 if(Math.abs(u-1.4)<=1.5-r&&v>=-9.5&&v< -4.5||
    Math.abs(u-1.4)<=9-r&&v>=-12.5&&v< -9.5||
    Math.abs(u-8.9)<=1.5-r&&v>=-18.5+r&&v< -12.5)return cubierta
 return null
}
function embarcadero(b,n){
 const caja=(c,u,y,v,w,h,d)=>{
  const [x,z]=mundo(u,v)
  b.box('solid',c,x,y,z,w,h,d,giro)
 }
 const tabla=(u,v,w,d)=>caja(0x976c46,u,cubierta-.125,v,w,.25,d)
 tabla(1.4,-7,3,5)
 tabla(1.4,-11,18,3)
 tabla(8.9,-15.5,3,6)
 caja(0xe0d1b1,0,cubierta-.38,0,18,.76,9)
 caja(0x3f5149,0,4.7,0,20,.48,11)
 for(const [x,z] of columnas)b.box('solid',0x65513c,x,(4.46+cubierta)/2,z,.3,4.46-cubierta,.3,giro)
 // Rampa hacia el istmo, con costados cerrados hasta el terreno.
 const p=(u,v,y)=>{const [x,z]=mundo(u,v);return [x,y,z]}
 const a=p(-9,8.5,.16),c=p(9,8.5,.16),d=p(9,4.5,cubierta),e=p(-9,4.5,cubierta)
 b.face('solid',[a,c,d,e],0xb9ab8f)
 b.face('solid',[a,e,p(-9,4.5,0),p(-9,8.5,0)],0x857866)
 b.face('solid',[d,c,p(9,8.5,0),p(9,4.5,0)],0x857866)
 if(!n)return
 for(let u=-7.5;u<10;u+=2){
  if(Math.abs(u-1.4)>1.6)caja(0x534639,u,.78,-9.59,.19,1.12,.19)
  if(u<7.3)caja(0x534639,u,.78,-12.41,.19,1.12,.19)
 }
 for(const u of [.0,2.8])for(const v of [-5,-7,-9]){
  caja(0x534639,u,1.09,v,.12,.9,.12)
  if(v===-7)caja(0x94674b,u,1.55,v,.14,.12,4.2)
 }
}
function sede(b,T,ring,altura,n){
 // La ficha distrital muestra piedra clara, carpintería oscura, fachada de
 // vidrio y cubierta ligera. Se usa la planta catastral existente; la
 // distribución de las ventanas es una aproximación.
 const h=ring.map(([x,z])=>altura(x,z)),media=(Math.min(...h)+Math.max(...h))/2
 const top=([x,z])=>6.35+media-altura(x,z)
 const signed=ring.reduce((s,p,i)=>{const q=ring[(i+1)%ring.length];return s+p[0]*q[1]-q[0]*p[1]},0)
 for(let i=0;i<ring.length;i++){
  const a=ring[i],c=ring[(i+1)%ring.length],dx=c[0]-a[0],dz=c[1]-a[1],len=Math.hypot(dx,dz);if(len<.01)continue
  const y0=.18,ya=top(a),yc=top(c)
  let pared=[[a[0],y0,a[1]],[c[0],y0,c[1]],[c[0],yc,c[1]],[a[0],ya,a[1]]]
  if(signed>0)pared.reverse()
  b.face('solid',pared,0xb9aa86)
  if(n&&len>5){
   const signo=signed>0?1:-1,ox=signo*dz/len*.018,oz=-signo*dx/len*.018
   const q=(u,y)=>[a[0]+dx*u+ox,y,a[1]+dz*u+oz]
   const panes=Math.max(1,Math.floor(len/2.2))
   for(let k=0;k<panes;k++){
    const u=(k+.07)/panes,v=(k+.93)/panes,alto=Math.min(ya,yc)-.6
    let panel=[q(u,1.12),q(v,1.12),q(v,alto),q(u,alto)]
    if(signed>0)panel.reverse()
    b.face('glass',panel,0x667d7e,[0,0,1,0,1,1,0,1])
    const pa=q(u,3.25),pb=q(v,3.25)
    b.rod('solid',0x303a37,pa,pb,.035,.035,4)
   }
  }
 }
 const tri=T.ShapeUtils.triangulateShape(ring.map(([x,z])=>new T.Vector2(x,z)),[])
 for(const [i,j,k] of tri){const p=[ring[k],ring[j],ring[i]];b.face('solid',p.map(q=>[q[0],top(q),q[1]]),0x3a403c)}
 // Balcón abierto en uno de los frentes largos, con remate y baranda.
 const a=ring[1],c=ring[2],dx=c[0]-a[0],dz=c[1]-a[1],len=Math.hypot(dx,dz)
 if(n===2&&len>5){
  const signo=signed>0?1:-1,ox=signo*dz/len*1.55,oz=-signo*dx/len*1.55
  const p=[[a[0],3.1,a[1]],[a[0]+ox,3.1,a[1]+oz],[c[0]+ox,3.1,c[1]+oz],[c[0],3.1,c[1]]]
  if((p[1][2]-p[0][2])*(p[2][0]-p[0][0])-(p[1][0]-p[0][0])*(p[2][2]-p[0][2])<0)p.reverse()
  b.face('solid',p,0xa5a49a)
  for(let k=0;k<=4;k++){
   const t=k/4,x=a[0]+dx*t+ox,z=a[1]+dz*t+oz
   b.rod('solid',0x353f3c,[x,3.12,z],[x,4.13,z],.035,.035,4)
  }
  b.rod('solid',0x353f3c,[a[0]+ox,4.13,a[1]+oz],[c[0]+ox,4.13,c[1]+oz],.04,.04,4)
 }
 for(let i=0;i<ring.length;i++){
  const a=ring[i],c=ring[(i+1)%ring.length]
  b.rod('solid',0x303b37,[a[0],top(a)+.08,a[1]],[c[0],top(c)+.08,c[1]],.12,.12,4)
 }
}
export function* dibujar(b,t,n,d,altura,T,mats){
 if(t.id==='-16_-3'){
  for(const [x,z] of pilaresAcceso)b.box('solid',0x938970,x,2.72,z,.55,5.1,.55)
  // El dintel queda por encima de la altura libre de los vehículos.
  const [a,c]=pilaresAcceso,dx=c[0]-a[0],dz=c[1]-a[1]
  b.box('solid',0x424b45,(a[0]+c[0])/2,5.735,(a[1]+c[1])/2,Math.hypot(dx,dz)+.6,1.11,.65,Math.atan2(dz,dx))
  if(n===2&&mats){
   letrero(T,mats);const len=Math.hypot(dx,dz),ox=dz/len*.34,oz=-dx/len*.34
   // Cada sentido tiene su propia cara a un lado del dintel.
   for(const s of [1,-1]){
    const [I,D]=s===1?[c,a]:[a,c]
    const v=(q,h)=>[q[0]+s*ox,h,q[1]+s*oz]
    b.face('rotuloLagartos',[v(I,5.22),v(D,5.22),v(D,6.25),v(I,6.25)],0xffffff,[0,0,1,0,1,1,0,1])
   }
  }
  yield
 }
 if(lago[t.id])yield* aguaClub(b,T,lago[t.id],mats?.estanque)
 if(t.id==='-19_-5'){
  piscina(b,n,altura,mats?.piscina)
  embarcadero(b,n)
  for(const [id,,,ring] of d[1])if(sustituye(id,t.id)){
   sede(b,T,ring,altura,n)
   yield
  }
 }
 if(t.id==='-18_-4'){
  const predio=d[1].find(p=>p[0]===predioSede)
  if(predio){sede(b,T,predio[3],altura,n);yield}
 }
 for(const e of zonas.get(t.id)??[]){
  if(e.t==='tennis'){
   suelo(b,T,e.p,'solid',0xa76748,.205)
   if(n===2)marcasTenis(b,e.p)
  }else if(e.t==='bunker')suelo(b,T,e.p,'solid',0xd2c39f,.195)
  else if(e.t==='green'){
   suelo(b,T,e.p,'grass',0x88ba75,.193)
   if(n===2){const [x,z]=centro(e.p);b.rod('solid',0xf1eee1,[x,.2,z],[x,2.3,z],.025,.025,5)
    const p=[[x,2.3,z],[x+.8,2.05,z],[x,1.8,z]];b.face('solid',p,0xe8dd5a);b.face('solid',[...p].reverse(),0xe8dd5a)}
  }
  yield
 }
}
