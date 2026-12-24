// Hornea la luz del interior de la Terminal 1 de El Dorado.
//
//   node source/eldorado/hornear_luz.mjs [--hilos 6] [--rayos 160]
//
// Arma la geometría con los mismos módulos del juego, traza rayos contra un BVH
// propio y deja dist/elDoradoLuz.bin (gzip). También anota la huella del archivo
// en dist/elDoradoLuz.js y actualiza las versiones de los módulos.
// Hay que volver a correrlo cada vez que cambie la geometría: la malla que no
// coincida usa la fórmula analítica, así que olvidarlo no rompe nada, sólo se ve
// peor. Unidades: E es irradiancia/π, de modo que color visto = albedo·E.
//
// Fuentes: luminarias del cielo raso alto y bajo, claraboya, cielo del día por
// los ventanales, tiras cálidas de los counters y todo lo que tenga acabado
// `luminoso`. Luego cinco rebotes con el color real de cada superficie.
import {Worker,isMainThread,parentPort,workerData} from 'node:worker_threads'
import {cpus} from 'node:os'
import {gzipSync,constants} from 'node:zlib'
import {createHash} from 'node:crypto'
import {readFile,writeFile} from 'node:fs/promises'
import {execFileSync} from 'node:child_process'
import {fileURLToPath} from 'node:url'
import {F1,F2,F3,TECHO,NORTE,fachada,islas} from '../../dist/elDoradoPlano.js'
const {PI,abs,cos,sin,sqrt,min,max,floor,ceil,round,hypot}=Math

// --- Intensidades -------------------------------------------------------------
// Promedio de emisión del cielo raso. El dibujo de las lámparas ocupa 1,5 % del
// área; aquí se reparte para que el trazado no tenga grano.
const ALTO=[.378,.362,.330],BAJO=[.355,.342,.316]
const CLARABOYA=3.1,VENTANA=1.35
const SEPARA=.02 // salida del rayo sobre la superficie, en metros
const NADA=0xffffffff
const distClaraboya=(u,v)=>u>14&&v<-20?abs(v+50):v>-20?abs(u+16):abs(hypot(u-14,v+20)-30)

// --- Geometría y BVH ----------------------------------------------------------
const compartido=(C,n)=>new C(new SharedArrayBuffer(max(8,n*C.BYTES_PER_ELEMENT)))
function armarBVH(tri,nt){
 // tri: 9 flotantes por triángulo. Devuelve nodos y el orden de los triángulos.
 const cen=new Float32Array(nt*3),caja=new Float32Array(nt*6),orden=new Uint32Array(nt)
 for(let i=0;i<nt;i++){
  orden[i]=i
  for(let k=0;k<3;k++){
   const a=tri[i*9+k],b=tri[i*9+3+k],c=tri[i*9+6+k],lo=min(a,b,c),hi=max(a,b,c)
   caja[i*6+k]=lo;caja[i*6+3+k]=hi;cen[i*3+k]=(lo+hi)/2
  }
 }
 const nodos=compartido(Float32Array,nt*2*6),hijos=compartido(Int32Array,nt*2*2);let usados=1
 const C=16,cuenta=new Int32Array(C),cajas=new Float32Array(C*6),der=new Float32Array(C)
 const pila=[[0,0,nt]]
 while(pila.length){
  const [n,ini,fin]=pila.pop(),lo=[1e9,1e9,1e9],hi=[-1e9,-1e9,-1e9],cl=[1e9,1e9,1e9],ch=[-1e9,-1e9,-1e9]
  for(let i=ini;i<fin;i++){const t=orden[i];for(let k=0;k<3;k++){
   if(caja[t*6+k]<lo[k])lo[k]=caja[t*6+k];if(caja[t*6+3+k]>hi[k])hi[k]=caja[t*6+3+k]
   if(cen[t*3+k]<cl[k])cl[k]=cen[t*3+k];if(cen[t*3+k]>ch[k])ch[k]=cen[t*3+k]
  }}
  for(let k=0;k<3;k++){nodos[n*6+k]=lo[k]-1e-4;nodos[n*6+3+k]=hi[k]+1e-4}
  const total=fin-ini;let mejor=total*1.0,eje=-1,corte=0
  if(total>4)for(let k=0;k<3;k++){
   const w=ch[k]-cl[k];if(w<1e-4)continue
   cuenta.fill(0);for(let b=0;b<C;b++)for(let j=0;j<3;j++){cajas[b*6+j]=1e9;cajas[b*6+3+j]=-1e9}
   const f=C*.9999/w
   for(let i=ini;i<fin;i++){const t=orden[i],b=floor((cen[t*3+k]-cl[k])*f);cuenta[b]++;for(let j=0;j<3;j++){if(caja[t*6+j]<cajas[b*6+j])cajas[b*6+j]=caja[t*6+j];if(caja[t*6+3+j]>cajas[b*6+3+j])cajas[b*6+3+j]=caja[t*6+3+j]}}
   const a=[1e9,1e9,1e9,-1e9,-1e9,-1e9],area=()=>{const x=a[3]-a[0],y=a[4]-a[1],z=a[5]-a[2];return x<0?0:x*y+y*z+z*x},une=b=>{for(let j=0;j<3;j++){a[j]=min(a[j],cajas[b*6+j]);a[3+j]=max(a[3+j],cajas[b*6+3+j])}}
   let m=0;for(let b=C-1;b>0;b--){une(b);m+=cuenta[b];der[b]=area()*m}
   for(let j=0;j<3;j++){a[j]=1e9;a[3+j]=-1e9}
   const x=hi[0]-lo[0],y=hi[1]-lo[1],z=hi[2]-lo[2],todo=x*y+y*z+z*x||1;m=0
   for(let b=0;b<C-1;b++){une(b);m+=cuenta[b];if(!m||m===total)continue;const q=1.2+(area()*m+der[b+1])/todo;if(q<mejor||total>16&&eje<0){mejor=q;eje=k;corte=cl[k]+(b+1)/f}}
  }
  if(eje<0){hijos[n*2]=-1-ini;hijos[n*2+1]=total;continue}
  let i=ini,j=fin-1
  while(i<=j){if(cen[orden[i]*3+eje]<corte)i++;else{const t=orden[i];orden[i]=orden[j];orden[j--]=t}}
  if(i===ini||i===fin)i=ini+fin>>1
  const a=usados;usados+=2;hijos[n*2]=a;hijos[n*2+1]=0;pila.push([a,ini,i],[a+1,i,fin])
 }
 return {nodos,hijos,orden,usados}
}
// Trazador: rayo más cercano y prueba de oclusión. hoja: vértice y dos aristas.
function trazador({nodos,hijos,hoja,ident}){
 const pila=new Int32Array(96)
 let T=0,I=0,atras=false
 const caja=(n,ox,oy,oz,ix,iy,iz,lejos)=>{
  const k=n*6,a=(nodos[k]-ox)*ix,b=(nodos[k+3]-ox)*ix,c=(nodos[k+1]-oy)*iy,d=(nodos[k+4]-oy)*iy,e=(nodos[k+2]-oz)*iz,f=(nodos[k+5]-oz)*iz
  let t0=a<b?a:b,t1=a<b?b:a;const p=c<d?c:d,q=c<d?d:c,r=e<f?e:f,s=e<f?f:e
  if(p>t0)t0=p;if(r>t0)t0=r;if(q<t1)t1=q;if(s<t1)t1=s
  return t1>=t0&&t1>0&&t0<lejos?(t0>0?t0:0):-1
 }
 const buscar=(ox,oy,oz,dx,dy,dz,lejos,cualquiera)=>{
  const ix=1/(dx||1e-9),iy=1/(dy||1e-9),iz=1/(dz||1e-9);let s=0,n=0,mejor=lejos,id=-1
  if(caja(0,ox,oy,oz,ix,iy,iz,mejor)<0)return false
  for(;;){
   const h=hijos[n*2]
   if(h>=0){
    const a=caja(h,ox,oy,oz,ix,iy,iz,mejor),b=caja(h+1,ox,oy,oz,ix,iy,iz,mejor)
    if(a>=0&&b>=0){if(a<b){pila[s++]=h+1;n=h}else{pila[s++]=h;n=h+1}continue}
    if(a>=0){n=h;continue}if(b>=0){n=h+1;continue}
   }else{
    const ini=-1-h,fin=ini+hijos[n*2+1]
    for(let i=ini;i<fin;i++){
     const k=i*9,ax=hoja[k+3],ay=hoja[k+4],az=hoja[k+5],bx=hoja[k+6],by=hoja[k+7],bz=hoja[k+8]
     const px=dy*bz-dz*by,py=dz*bx-dx*bz,pz=dx*by-dy*bx,det=ax*px+ay*py+az*pz
     if(det<1e-10&&det>-1e-10)continue
     const f=1/det,tx=ox-hoja[k],ty=oy-hoja[k+1],tz=oz-hoja[k+2],u=(tx*px+ty*py+tz*pz)*f;if(u<-1e-6||u>1.000001)continue
     const qx=ty*az-tz*ay,qy=tz*ax-tx*az,qz=tx*ay-ty*ax,v=(dx*qx+dy*qy+dz*qz)*f;if(v<-1e-6||u+v>1.000001)continue
     const t=(bx*qx+by*qy+bz*qz)*f
     if(t>1e-4&&t<mejor){mejor=t;id=i;atras=det<0;if(cualquiera)return true}
    }
   }
   if(!s)break;n=pila[--s]
  }
  if(id<0)return false
  T=mejor;I=ident[id];return true
 }
 return {cerca:(a,b,c,d,e,f,l=600)=>buscar(a,b,c,d,e,f,l,false),tapa:(a,b,c,d,e,f,l)=>buscar(a,b,c,d,e,f,l,true),get t(){return T},get id(){return I},get atras(){return atras}}
}
// Direcciones con densidad de coseno, siempre las mismas: el error queda suave
// y parejo entre vértices vecinos en vez de salir como grano.
const lobulo=n=>{const d=new Float32Array(n*3);for(let i=0;i<n;i++){const a=(i+.5)/n,b=(i*.7548776662+.31)%1*2*PI,r=sqrt(a);d[i*3]=r*cos(b);d[i*3+1]=sqrt(1-a);d[i*3+2]=r*sin(b)}return d}
const esfera=n=>{const d=new Float32Array(n*3);for(let i=0;i<n;i++){const y=1-2*(i+.5)/n,a=i*2.39996323,r=sqrt(1-y*y);d[i*3]=r*cos(a);d[i*3+1]=y;d[i*3+2]=r*sin(a)}return d}

// Lo que se ve afuera por el vidrio: cielo, alero, vía y, abajo, el viaducto.
const tramos=fachada.slice(1).map(([u,v],i)=>{const [a,b]=fachada[i],l=hypot(u-a,v-b);return {a,b,x:u-a,y:v-b,nu:(v-b)/l,nv:-(u-a)/l}})
function afuera(ox,oy,oz,dx,dy,dz){
 if(dx<-1e-4){const t=(-81.05-ox)/dx,y=oy+dy*t,v=oz+dz*t;if(t>0&&v>-44&&v<87.6&&y>F2&&y<TECHO+.3)return VENTANA*(dy>0?.95:.34)}
 for(const s of tramos){
  const dn=dx*s.nu+dz*s.nv;if(dn<1e-4)continue
  const t=((s.a-ox)*s.nu+(s.b-oz)*s.nv)/dn;if(t<-.3)continue
  const p=((ox+dx*t-s.a)*s.x+(oz+dz*t-s.b)*s.y)/(s.x*s.x+s.y*s.y);if(p<0||p>1)continue
  const y=oy+dy*t
  if(y>F2-.4)return y>TECHO+.4?0:VENTANA*(dy<0?.32:y+dy*8.6/dn>TECHO+.6?.30:1.12)
  return y<F1-.2?0:VENTANA*(dy<0?.26:y+dy*9/dn>4.4?.22:.92)
 }
 return 0
}

// --- Trabajadores -------------------------------------------------------------
function trabajador(D){
 const rt=trazador(D),{triN,clase,albedo,triE}=D,L=lobulo(D.rayos),LT=lobulo(D.rayosPiso),S=esfera(192)
 const emN=D.emisores.length/10,em=D.emisores,celdas=new Map(),R=11,LADO=6
 for(let e=0;e<emN;e++)for(let i=floor((em[e*10]-R)/LADO);i<=floor((em[e*10]+R)/LADO);i++)for(let j=floor((em[e*10+2]-R)/LADO);j<=floor((em[e*10+2]+R)/LADO);j++){const k=i*4096+j;if(!celdas.has(k))celdas.set(k,[]);celdas.get(k).push(e)}
 const sal=new Float64Array(5),cand=[]
 // Radiancia propia (no rebotada) al dar con el triángulo i.
 // La óptica de las lámparas abre hacia los lados: por eso los muros también se ven claros.
 const propia=(i,x,z,dy)=>{const q=.72+.70*(1-abs(dy))
  if(clase[i]===2&&!rt.atras){sal[0]+=q*ALTO[0];sal[1]+=q*ALTO[1];sal[2]+=q*ALTO[2];const d=distClaraboya(x,z);if(d<7)sal[3]+=CLARABOYA*.44*Math.exp(-d*d/8)}
  else if(clase[i]===3&&!rt.atras){sal[0]+=q*BAJO[0];sal[1]+=q*BAJO[1];sal[2]+=q*BAJO[2]}
 }
 const directa=(x,y,z,nx,ny,nz)=>{ // emisores pequeños, con su rayo de sombra
  const c=celdas.get(floor(x/LADO)*4096+floor(z/LADO));if(!c)return
  cand.length=0
  for(const e of c){
   const k=e*10,a=em[k]-x,b=em[k+1]-y,d=em[k+2]-z,r2=a*a+b*b+d*d;if(r2>R*R)continue
   const r=sqrt(r2)||1e-3,cs=(a*nx+b*ny+d*nz)/r;if(cs<=.01)continue
   const ce=-(a*em[k+3]+b*em[k+4]+d*em[k+5])/r;if(ce<=.02)continue
   const w=em[k+9]*cs*ce/(PI*(r2+em[k+9]*.35))*(1-r2/(R*R)),fuerza=w*max(em[k+6],em[k+7],em[k+8]);if(fuerza>.004)cand.push([fuerza,e,w,a/r,b/r,d/r,r])
  }
  if(cand.length>14){cand.sort((a,b)=>b[0]-a[0]);cand.length=14}
  for(const [,e,w,a,b,d,r] of cand)if(!rt.tapa(x,y,z,a,b,d,r-.05)){sal[0]+=w*em[e*10+6];sal[1]+=w*em[e*10+7];sal[2]+=w*em[e*10+8]}
 }
 const base=(nx,ny,nz)=>{ // tangentes estables para la misma normal
  if(abs(ny)>.99)return [1,0,0,0,0,1]
  const l=hypot(nx,nz),tx=-nz/l,tz=nx/l;return [tx,0,tz,ny*tz,nz*tx-nx*tz,-ny*tx]
 }
 // Reúne la luz de un punto. Con hits guarda los triángulos vistos; sin él,
 // suma de una vez el rebote ya resuelto en triE.
 const reunir=(x,y,z,nx,ny,nz,dir,n,hits,h0)=>{
  sal.fill(0);const [ax,ay,az,bx,by,bz]=base(nx,ny,nz);let atras=0
  x+=nx*SEPARA;y+=ny*SEPARA;z+=nz*SEPARA
  for(let i=0;i<n;i++){
   const p=dir[i*3],q=dir[i*3+1],r=dir[i*3+2],dx=ax*p+nx*q+bx*r,dy=ay*p+ny*q+by*r,dz=az*p+nz*q+bz*r
   if(rt.cerca(x,y,z,dx,dy,dz)){
    const id=rt.id;if(rt.atras&&rt.t<8&&clase[id]!==5)atras++
    propia(id,x+dx*rt.t,z+dz*rt.t,dy);if(hits)hits[h0+i]=id*2+(rt.atras?1:0);else rebote(id,rt.atras?.5:1)
   }else{sal[3]+=afuera(x,y,z,dx,dy,dz);if(hits)hits[h0+i]=NADA}
  }
  for(let j=0;j<4;j++)sal[j]/=n
  directa(x,y,z,nx,ny,nz);sal[4]=atras/n
 }
 const rebote=(id,f)=>{for(let j=0;j<4;j++)sal[j]+=f*triE[id*4+j]}
 const fases={
  vertices(i){
   const {muestras:m,directo,vistos,validez}=D
   reunir(m[i*6],m[i*6+1],m[i*6+2],m[i*6+3],m[i*6+4],m[i*6+5],L,D.rayos,vistos,i*D.rayos)
   for(let j=0;j<4;j++)directo[i*4+j]=sal[j];validez[i]=sal[4]<.34?1:0
  },
  rebote(i){
   const {directo,vistos,E}=D,n=D.rayos;sal.fill(0)
   for(let k=i*n;k<i*n+n;k++){const h=vistos[k];if(h!==NADA)rebote(h>>>1,h&1?.5:1)}
   for(let j=0;j<4;j++)E[i*4+j]=directo[i*4+j]+sal[j]/n
  },
  piso(i){
   const {texel,texE}=D;reunir(texel[i*3],texel[i*3+1],texel[i*3+2],0,1,0,LT,D.rayosPiso,null,0)
   for(let j=0;j<4;j++)texE[i*5+j]=sal[j];texE[i*5+4]=sal[4]<.34?1:0
  },
  sondas(i){ // seis lóbulos de coseno por punto
   const {sonda,sonE,adentro}=D;if(!adentro[i])return
   const x=sonda[i*3],y=sonda[i*3+1],z=sonda[i*3+2],a=new Float64Array(24),w=new Float64Array(6);let atras=0
   for(let k=0;k<192;k++){
    const d=[S[k*3],S[k*3+1],S[k*3+2]];sal.fill(0)
    if(rt.cerca(x,y,z,...d)){if(rt.atras&&rt.t<4)atras++;propia(rt.id,x+d[0]*rt.t,z+d[2]*rt.t,d[1]);rebote(rt.id,rt.atras?.5:1)}else sal[3]=afuera(x,y,z,...d)
    for(let q=0;q<6;q++){const c=(q&1?-1:1)*d[q>>1];if(c>0){w[q]+=c;for(let j=0;j<4;j++)a[q*4+j]+=c*sal[j]}}
   }
   for(let q=0;q<6;q++){
    sal.fill(0);const n=[0,0,0];n[q>>1]=q&1?-1:1;directa(x,y,z,...n)
    for(let j=0;j<4;j++)sonE[i*25+q*4+j]=a[q*4+j]/w[q]+sal[j]
   }
   sonE[i*25+24]=atras<50?1:0
  }
 }
 parentPort.on('message',({fase,total,lote})=>{
  const f=fases[fase]
  for(;;){const a=Atomics.add(D.turno,0,lote);if(a>=total)break;for(let i=a;i<min(total,a+lote);i++)f(i);Atomics.add(D.turno,1,min(total,a+lote)-a)}
  parentPort.postMessage(1)
 })
}

// --- Principal ----------------------------------------------------------------
async function principal(){
 const t0=performance.now(),seg=()=>((performance.now()-t0)/1000).toFixed(1).padStart(6)+' s',decir=(...a)=>console.log(seg(),...a)
 const op=(k,d)=>{const i=process.argv.indexOf('--'+k);return i<0?d:+process.argv[i+1]}
 const hilos=op('hilos',max(2,min(8,cpus().length-2)))
 globalThis.fetch=()=>new Promise(()=>{}) // que el horneado anterior no participe
 const T=await import('../../dist/three.module.min.js'),{construir}=await import('../../dist/elDoradoInterior.js'),{materialesInterior,distFachada}=await import('../../dist/elDoradoLuz.js')
 const {crearRotulos}=await import('../../dist/elDoradoRotulos.js'),{bandasEquipaje}=await import('../../dist/elDoradoPiezas.js')
 const g=new T.Group(),R=crearRotulos(T);R.bandas=bandasEquipaje
 for(const _ of construir(T,g,materialesInterior(T,{}),R));
 const mallas=[]
 for(const o of g.children){const m=o.userData.clave?.split(/[·|]/)[0];if(o.isMesh&&['muro','piso','cielo','tabique'].includes(m))mallas.push({o,m,clave:o.userData.clave,g:o.geometry})}
 // Triángulos que tapan: todo lo opaco y los vidrios esmerilados.
 let nt=0;for(const a of mallas)nt+=a.g.index.count/3
 let tri=new Float32Array(nt*9);const triN=compartido(Float32Array,nt*3),clase=compartido(Uint8Array,nt),albedo=compartido(Float32Array,nt*4),triV=new Uint32Array(nt*3)
 const claves=new Map(),pos=[],quads=[];let i=0,nv=0
 for(const a of mallas){
  const p=a.g.attributes.position.array,n=a.g.attributes.normal.array,c=a.g.attributes.color.array,ix=a.g.index.array,ac=a.g.attributes.acabado.array,lz=a.g.attributes.luz.array
  a.v0=nv;nv+=p.length/3
  for(let k=0;k<ix.length;k+=3){
   const q=[ix[k],ix[k+1],ix[k+2]];if(a.m==='tabique'&&lz[q[0]*4+3]<115)continue
   for(let j=0;j<3;j++){for(let e=0;e<3;e++)tri[i*9+j*3+e]=p[q[j]*3+e];triV[i*3+j]=a.v0+q[j]}
   for(let e=0;e<3;e++)triN[i*3+e]=(n[q[0]*3+e]+n[q[1]*3+e]+n[q[2]*3+e])/3
   const y=p[q[0]*3+1]
   clase[i]=ac[q[0]]===10?4:a.m==='cielo'?(y>TECHO-1?2:3):a.m==='tabique'?5:a.m==='piso'?1:0
   // El metal devuelve casi todo lo que recibe aunque su difuso sea bajo.
   const f=ac[q[0]]===2?1.15:1
   for(let e=0;e<3;e++)albedo[i*4+e]=clase[i]===4?0:min(.86,(c[q[0]*3+e]+c[q[1]*3+e]+c[q[2]*3+e])/3*f)
   albedo[i*4+3]=albedo[i*4]*.25+albedo[i*4+1]*.65+albedo[i*4+2]*.10
   i++
  }
 }
 nt=i;tri=tri.subarray(0,nt*9)
 decir(`${nt} triángulos, ${nv} vértices, ${mallas.length} mallas`)
 const b=armarBVH(tri,nt),hoja=compartido(Float32Array,nt*9),ident=compartido(Uint32Array,nt)
 for(let k=0;k<nt;k++){
  const t=b.orden[k]*9;ident[k]=b.orden[k]
  // El sentido de giro manda sobre qué cara es la de adentro.
  for(let e=0;e<3;e++){hoja[k*9+e]=tri[t+e];hoja[k*9+3+e]=tri[t+3+e]-tri[t+e];hoja[k*9+6+e]=tri[t+6+e]-tri[t+e]}
 }
 decir(`BVH de ${b.usados} nodos`)
 // Vértices repetidos en la misma superficie comparten muestra. El detalle fino
 // se agrupa por celdas de 20 cm: su luz casi no cambia dentro de la pieza.
 const muestraDe=new Uint32Array(nv),puntos=[],peso=[]
 for(const a of mallas){
  if(a.m==='tabique')continue
  const fino=a.clave.includes('fino'),paso=fino?.2:.05,p=a.g.attributes.position.array,n=a.g.attributes.normal.array,ix=a.g.index.array,total=p.length/3
  // Centro de la cara a la que pertenece cada vértice, para alejarse del canto.
  const cen=new Float32Array(total*3),veces=new Uint8Array(total),area=new Float32Array(total)
  for(let k=0;k<ix.length;k+=3)for(let j=0;j<3;j++){const v=ix[k+j];if(veces[v]>200)continue;veces[v]++;for(let e=0;e<3;e++)cen[v*3+e]+=(p[ix[k]*3+e]+p[ix[k+1]*3+e]+p[ix[k+2]*3+e])/3}
  for(let v=0;v<total;v++){
   const x=p[v*3],y=p[v*3+1],z=p[v*3+2],q=n.subarray(v*3,v*3+3),N=fino?q.map(e=>round(e*1.4)):q.map(e=>round(e*8))
   const k=round(x/paso)+','+round(y/paso)+','+round(z/paso)+','+N[0]+','+N[1]+','+N[2]
   let m=claves.get(k);if(m===undefined){claves.set(k,m=puntos.length);puntos.push([x,y,z,q[0],q[1],q[2]]);peso.push([0,0,0,0])}
   muestraDe[a.v0+v]=m;const w=peso[m];w[3]++;for(let e=0;e<3;e++)w[e]+=cen[v*3+e]/(veces[v]||1)-p[v*3+e]
  }
 }
 claves.clear()
 const ns=puntos.length,muestras=compartido(Float32Array,ns*6)
 for(let k=0;k<ns;k++){
  const [x,y,z,a,b,c]=puntos[k],w=peso[k],d=[w[0]/w[3],w[1]/w[3],w[2]/w[3]],l=hypot(...d),n=hypot(a,b,c)||1,f=l>.01?min(.35*l,.07)/l:0
  muestras.set([x+d[0]*f,y+d[1]*f,z+d[2]*f,a/n,b/n,c/n],k*6)
 }
 const rayos=op('rayos',max(72,min(160,floor(3.6e7/ns)))),rayosPiso=min(128,rayos)
 // Emisores: superficies luminosas y tiras de los counters que aún no tengan una.
 const emi=[]
 for(let k=0;k<nt;k++)if(clase[k]===4){
  const t=tri.subarray(k*9,k*9+9),a=[t[3]-t[0],t[4]-t[1],t[5]-t[2]],c=[t[6]-t[0],t[7]-t[1],t[8]-t[2]],x=hypot(a[1]*c[2]-a[2]*c[1],a[2]*c[0]-a[0]*c[2],a[0]*c[1]-a[1]*c[0])/2;if(x<1e-5)continue
  const largo=max(hypot(...a),hypot(...c),hypot(a[0]-c[0],a[1]-c[1],a[2]-c[2])),delgada=2*x/largo<.14,L=delgada?24:2.4,v=triV[k*3];let col=[1,1,1]
  for(const m of mallas)if(v>=m.v0&&v<m.v0+m.g.attributes.position.count){const q=m.g.attributes.color.array;col=[...q.subarray((v-m.v0)*3,(v-m.v0)*3+3)];break}
  const N=triN.subarray(k*3,k*3+3),ce=[0,1,2].map(e=>(t[e]+t[3+e]+t[6+e])/3+N[e]*.03),u=emi.at(-1)
  // Los dos triángulos de un mismo cuadro son un solo emisor.
  if(u&&u.k===k-1&&u.v===v&&abs(u.d[9]-x)<x*.2){for(let e=0;e<3;e++)u.d[e]=(u.d[e]+ce[e])/2;u.d[9]+=x;u.k=-9;continue}
  // Lado largo del cuadro, sin contar la diagonal: una tira se reparte en tramos.
  const lados=[a,[c[0]-a[0],c[1]-a[1],c[2]-a[2]],c].sort((p,q)=>hypot(...q)-hypot(...p))
  emi.push({k,v,eje:lados[1],d:[...ce,...N,...col.map(e=>e*L),x]})
 }
 for(let q=emi.length-1;q>=0;q--){
  const e=emi[q],n=min(6,ceil(hypot(...e.eje)/.6));if(n<2)continue
  for(let j=0;j<n;j++){const d=[...e.d],f=(j+.5)/n-.5;for(let w=0;w<3;w++)d[w]+=e.eje[w]*f;d[9]/=n;if(j)emi.push({k:-9,d});else e.partes=d}
  e.d=e.partes
 }
 const reales=emi.length,tira=(u,v,nv)=>{const y=F2+3.32;if(!emi.slice(0,reales).some(e=>hypot(e.d[0]-u,e.d[2]-v)<2.4&&abs(e.d[1]-y)<2.6&&e.d[6]>e.d[8]*1.15&&e.d[9]*e.d[6]>.3))emi.push({k:-9,d:[u,y,v,0,-.94,nv*.34,9.5,7.0,3.9,.20]})}
 for(let u=54;u<207;u+=1.5)tira(u,-68.35,-1)
 for(const [u0,v0,u1,v1] of islas)for(let u=u0+.75;u<u1;u+=1.5){tira(u,v0+4.85,1);tira(u,v1-4.85,-1)}
 const emisores=compartido(Float32Array,emi.length*10);emi.forEach((e,k)=>emisores.set(e.d,k*10))
 decir(`${ns} puntos a ${rayos} rayos, ${reales} emisores dibujados y ${emi.length-reales} tiras de counter`)
 // Piso: mapa de luz de medio metro por nivel, sólo donde hay piso dibujado.
 const PASO=.5,ANCHO=600,niveles=[{y:F2,u:-83,v:-91,w:600,h:362},{y:F1,u:-83,v:-79,w:600,h:338},{y:F3,u:-63,v:42,w:110,h:90}];let fila=0;for(const n of niveles){n.fila=fila;fila+=n.h}
 const ALTOMAPA=fila,sitio=[],texeles=[],marcado=new Uint8Array(ANCHO*ALTOMAPA)
 for(let k=0;k<nt;k++)if(clase[k]===1){
  const t=k*9,y=tri[t+1],n=niveles.find(n=>abs(n.y-y)<.1);if(!n)continue
  const x=[tri[t],tri[t+3],tri[t+6]],z=[tri[t+2],tri[t+5],tri[t+8]],A=(x[1]-x[0])*(z[2]-z[0])-(x[2]-x[0])*(z[1]-z[0]);if(abs(A)<1e-6)continue
  for(let j=floor((min(...z)-n.v)/PASO-.5);j<=ceil((max(...z)-n.v)/PASO);j++)for(let i=floor((min(...x)-n.u)/PASO-.5);i<=ceil((max(...x)-n.u)/PASO);i++){
   if(i<0||j<0||i>=n.w||j>=n.h)continue;const s=(n.fila+j)*ANCHO+i;if(marcado[s])continue
   const u=n.u+(i+.5)*PASO,v=n.v+(j+.5)*PASO,p=((u-x[0])*(z[2]-z[0])-(x[2]-x[0])*(v-z[0]))/A,q=((x[1]-x[0])*(v-z[0])-(u-x[0])*(z[1]-z[0]))/A
   if(p>=-1e-4&&q>=-1e-4&&p+q<=1.0002){marcado[s]=1;sitio.push(s);texeles.push(u,y,v)}
  }
 }
 const texel=compartido(Float32Array,texeles.length);texel.set(texeles);const texE=compartido(Float32Array,sitio.length*5)
 // Sondas cada 3 m a la altura del pecho, para gente y piezas móviles.
 const red={u:-84,v:-93,paso:3,nu:102,nv:62,y:[F1+1.2,F2+1.2,F3+1.2]},sonda=compartido(Float32Array,red.nu*red.nv*9)
 {let k=0;for(const y of red.y)for(let j=0;j<red.nv;j++)for(let i=0;i<red.nu;i++){sonda.set([red.u+i*red.paso,y,red.v+j*red.paso],k);k+=3}}
 const nq=red.nu*red.nv*3,adentro=compartido(Uint8Array,nq),sonE=compartido(Float32Array,nq*25)
 // Sólo donde anda gente o se la ve: público, filtros y equipaje. Lo demás se copia.
 for(let k=0;k<nq;k++){const u=sonda[k*3],y=sonda[k*3+1],v=sonda[k*3+2];adentro[k]=u>-82&&u<217&&v>-90&&v<89&&(v<-30||u<2||distFachada(u,v)>-6)&&(y<F3||u<-6&&u>-66&&v>40)?1:0}
 const datos={adentro,nodos:b.nodos,hijos:b.hijos,hoja,ident,triN,clase,albedo,triE:compartido(Float32Array,nt*4),muestras,directo:compartido(Float32Array,ns*4),E:compartido(Float32Array,ns*4),vistos:compartido(Uint32Array,ns*rayos),validez:compartido(Uint8Array,ns),emisores,texel,texE,sonda,sonE,rayos,rayosPiso,turno:compartido(Int32Array,2)}
 const equipo=Array.from({length:hilos},()=>new Worker(fileURLToPath(import.meta.url),{workerData:datos}))
 for(const w of equipo)w.on('error',e=>{console.error(e);process.exit(1)})
 const correr=async(fase,total,lote,callado)=>{
  datos.turno.fill(0);const ini=performance.now()
  const aviso=callado?0:setInterval(()=>{const h=datos.turno[1]/total;decir(`${fase} ${(h*100).toFixed(0)} %, faltan ${h?((performance.now()-ini)/1000*(1-h)/h).toFixed(0):'?'} s`)},10000)
  await Promise.all(equipo.map(w=>new Promise(r=>{w.once('message',r);w.postMessage({fase,total,lote})})));clearInterval(aviso)
  if(!callado)decir(`${fase}: ${total} en ${((performance.now()-ini)/1000).toFixed(1)} s`)
 }
 await correr('vertices',ns,256)
 // Los puntos enterrados en otra pieza toman la luz de los visibles de su cara
 // y, si no hay, la del vecino más cercano con la misma orientación.
 const caras=[];for(const a of mallas)if(a.m!=='tabique'){const ix=a.g.index.array;for(let k=0;k<ix.length;k+=3)caras.push(muestraDe[a.v0+ix[k]],muestraDe[a.v0+ix[k+1]],muestraDe[a.v0+ix[k+2]])}
 const enterrados=[];for(let k=0;k<ns;k++)if(!datos.validez[k])enterrados.push(k)
 const vecinos=new Map() // punto enterrado -> puntos de donde copia
 {
  for(const k of enterrados)vecinos.set(k,[])
  for(let k=0;k<caras.length;k+=3)for(let j=0;j<3;j++){const a=caras[k+j];if(!datos.validez[a])for(const e of [1,2]){const q=caras[k+(j+e)%3],l=vecinos.get(a);if(datos.validez[q]&&l.length<12)l.push(q)}}
  const rejilla=new Map(),kk=(k,a=0,b=0,c=0)=>(floor(muestras[k*6]/2)+a)+','+(floor(muestras[k*6+1]/2)+b)+','+(floor(muestras[k*6+2]/2)+c)
  for(let k=0;k<ns;k++)if(datos.validez[k]){const q=kk(k);if(!rejilla.has(q))rejilla.set(q,[]);rejilla.get(q).push(k)}
  for(const k of enterrados)if(!vecinos.get(k).length){
   let mejor=-1,d=1e9
   for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)for(let c=-1;c<2;c++)for(const q of rejilla.get(kk(k,a,b,c))??[]){
    const p=k*6,s=q*6,n=muestras[p+3]*muestras[s+3]+muestras[p+4]*muestras[s+4]+muestras[p+5]*muestras[s+5],e=hypot(muestras[p]-muestras[s],muestras[p+1]-muestras[s+1],muestras[p+2]-muestras[s+2])+(1-n)*4;if(e<d){d=e;mejor=q}
   }
   if(mejor>=0)vecinos.get(k).push(mejor)
  }
 }
 const rellenar=E=>{for(const [k,l] of vecinos)if(l.length)for(let j=0;j<4;j++){let s=0;for(const q of l)s+=E[q*4+j];E[k*4+j]=s/l.length}else E[k*4+3]=-1}
 decir(`${enterrados.length} puntos enterrados`)
 datos.E.set(datos.directo)
 const {E,triE}=datos,irradiar=()=>{
  rellenar(E)
  for(let k=0;k<nt;k++){if(clase[k]===5){for(let j=0;j<4;j++)triE[k*4+j]=.10;continue}const a=muestraDe[triV[k*3]]*4,b=muestraDe[triV[k*3+1]]*4,c=muestraDe[triV[k*3+2]]*4;for(let j=0;j<4;j++)triE[k*4+j]=albedo[k*4+j]*(max(0,E[a+j])+max(0,E[b+j])+max(0,E[c+j]))/3}
 }
 for(let k=0;k<5;k++){irradiar();await correr('rebote',ns,2048,true)}
 irradiar();decir('cinco rebotes')
 await correr('piso',sitio.length,256);await correr('sondas',nq,64)
 for(const w of equipo)w.terminate()
 // Una esquina muy tapada no debe manchar dos metros de muro: se acota contra
 // el resto de su cara cuando la cara es grande.
 const piso2=new Float32Array(ns*4)
 for(let k=0;k<caras.length;k+=3){
  const q=[caras[k],caras[k+1],caras[k+2]],d=(a,b)=>hypot(muestras[a*6]-muestras[b*6],muestras[a*6+1]-muestras[b*6+1],muestras[a*6+2]-muestras[b*6+2])
  if(max(d(q[0],q[1]),d(q[1],q[2]),d(q[2],q[0]))<1.2)continue
  for(let j=0;j<4;j++){const m=.42*max(E[q[0]*4+j],E[q[1]*4+j],E[q[2]*4+j]);for(const a of q)if(piso2[a*4+j]<m)piso2[a*4+j]=m}
 }
 for(let k=0;k<ns*4;k++)if(E[k]>=0&&E[k]<piso2[k])E[k]=piso2[k]
 // --- Archivo ---
 // Claridad y color por separado: x=√(E/2) en 7 bits (8 en el piso, que es liso y
 // delata los escalones) y, del color, √(r/L) y √(b/L) en 6 bits.
 const cod=(e,n=127)=>max(0,min(n,round(sqrt(max(0,e)/2)*n))),partes=[],cab={v:2,mallas:[],mapa:{w:ANCHO,h:ALTOMAPA,paso:PASO,niveles:niveles.map(({y,u,v,w,h,fila})=>({y,u,v,w,h,fila}))},red}
 const color=(r,g,b,a,n)=>{r=max(r,.014);g=max(g,.013);b=max(b,.012);const L=.2126*r+.7152*g+.0722*b;return [cod(L,n),L>1e-4?min(63,round(sqrt(max(0,r)/L)*32)):32,L>1e-4?min(63,round(sqrt(max(0,b)/L)*32)):32,cod(a,n)]}
 let off=0;const canales=[[],[],[],[]],emitir=(lista,n)=>{for(let j=0;j<4;j++){let p=0;const c=canales[j];for(let k=0;k<n;k++){const x=lista[k*4+j];c.push(x-p&255);p=x}}off+=n}
 for(const a of mallas){
  if(a.m==='tabique'||a.m==='piso')continue
  const p=a.g.attributes.position.array,n=p.length/3,fino=a.clave.includes('fino'),l=new Uint8Array(n*4)
  let suma=0;for(let v=0;v<n;v++)suma+=(v%7+1)*(p[v*3]+2.3*p[v*3+1]+3.7*p[v*3+2])
  let previo=[cod(.15),32,32,cod(.1)]
  for(let v=0;v<n;v++){const k=muestraDe[a.v0+v]*4;
   // Diferencias que no se ven repiten el valor anterior y el día, donde es
   // débil, va en pasos dobles: ahorra un tercio.
   if(E[k+3]>=0)previo=color(E[k],E[k+1],E[k+2],E[k+3]).map((e,j)=>j===3&&e<40?e+1>>1<<1:e).map((e,j)=>abs(e-previo[j])<=(j===1||j===2?1:0)+(fino?1:0)?previo[j]:e)
   l.set(previo,v*4)}
  cab.mallas.push([a.clave,n,+suma.toFixed(3),off]);emitir(l,n)
 }
 cab.vertices=off
 // Mapa del piso: los texeles sin dato se llenan desde sus vecinos.
 const mapa=new Uint8Array(ANCHO*ALTOMAPA*4),lleno=new Uint8Array(ANCHO*ALTOMAPA)
 sitio.forEach((s,k)=>{if(texE[k*5+4]){mapa.set(color(texE[k*5],texE[k*5+1],texE[k*5+2],texE[k*5+3],255),s*4);lleno[s]=1}})
 const crecer=(m,ok,w,h,c,ini=0)=>{
  let frente=[];for(let s=0;s<w*h;s++)if(ok[ini+s])frente.push(s)
  while(frente.length){const nuevo=new Map();for(const s of frente)for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]]){const x=s%w+a,y=(s/w|0)+b,q=y*w+x;if(x<0||y<0||x>=w||y>=h||ok[ini+q])continue;if(!nuevo.has(q))nuevo.set(q,[]);nuevo.get(q).push(s)}
   for(const [q,l] of nuevo){for(let j=0;j<c;j++){let s=0;for(const e of l)s+=m[(ini+e)*c+j];m[(ini+q)*c+j]=round(s/l.length)}}
   for(const q of nuevo.keys())ok[ini+q]=1;frente=[...nuevo.keys()]}
 }
 for(const n of niveles)crecer(mapa,lleno,ANCHO,n.h,4,n.fila*ANCHO)
 // Diferencia contra la predicción por plano: arriba + izquierda − diagonal.
 const plano=(m,w,h,c,sale)=>{for(let j=0;j<c;j++)for(let y=0;y<h;y++)for(let x=0;x<w;x++){const e=(a,b)=>a<0||b<0?0:m[(b*w+a)*c+j],p=x&&y?max(0,min(255,e(x-1,y)+e(x,y-1)-e(x-1,y-1))):x?e(x-1,y):e(x,y-1);sale.push(m[(y*w+x)*c+j]-p&255)}}
 const ms=[];plano(mapa,ANCHO,ALTOMAPA,4,ms)
 // Sondas: seis claridades artificiales, seis de día y el color medio.
 const s14=new Uint8Array(nq*14),ok=new Uint8Array(nq),ss=[]
 for(let k=0;k<nq;k++)if(sonE[k*25+24]){
  const q=sonE.subarray(k*25,k*25+24),m=[0,0,0];for(let e=0;e<6;e++){for(let j=0;j<3;j++)m[j]+=q[e*4+j]/6;s14[k*14+e]=color(q[e*4],q[e*4+1],q[e*4+2],0)[0];s14[k*14+6+e]=cod(q[e*4+3])}
  const c=color(...m,0);s14[k*14+12]=c[1];s14[k*14+13]=c[2];ok[k]=max(...m)>.07?1:0 // los huecos cerrados copian de su vecino
 }
 for(let y=0;y<3;y++)crecer(s14,ok,red.nu,red.nv,14,y*red.nu*red.nv)
 for(let y=0;y<3;y++)plano(s14.subarray(y*red.nu*red.nv*14,(y+1)*red.nu*red.nv*14),red.nu,red.nv,14,ss)
 const texto=Buffer.from(JSON.stringify(cab)),largo=Buffer.alloc(4);largo.writeUInt32LE(texto.length)
 for(const c of [...canales,ms,ss])partes.push(Buffer.from(Uint8Array.from(c)))
 const crudo=Buffer.concat([largo,texto,...partes]),gz=gzipSync(crudo,{level:constants.Z_BEST_COMPRESSION,memLevel:9}),dist=new URL('../../dist/',import.meta.url)
 await writeFile(new URL('elDoradoLuz.bin',dist),gz)
 const js=new URL('elDoradoLuz.js',dist),huella=createHash('sha256').update(gz).digest('hex').slice(0,10),texto2=await readFile(js,'utf8')
 await writeFile(js,texto2.replace(/elDoradoLuz\.bin(\?h=\w*)?'/,`elDoradoLuz.bin?h=${huella}'`))
 execFileSync('python3',[fileURLToPath(new URL('../versionar_modulos.py',import.meta.url))])
 // Resumen para revisar a ojo la exposición: medianas de E por superficie.
 const mediana=l=>l.length?l.sort((a,b)=>a-b)[l.length>>1].toFixed(3):'-'
 for(const [t,f] of [['muro nivel 2',(m,y)=>m==='muro'&&y>F2&&y<F2+5],['muro nivel 1',(m,y)=>m==='muro'&&y<F2-.6],['cielo alto',(m,y)=>m==='cielo'&&y>TECHO-1],['cielo bajo',(m,y)=>m==='cielo'&&y<F2]]){
  const L=[],D=[];for(const a of mallas)if(a.m!=='tabique')for(let v=0;v<a.g.attributes.position.count;v+=3)if(f(a.m,a.g.attributes.position.getY(v))){const k=muestraDe[a.v0+v]*4;L.push(E[k+1]);D.push(E[k+3])}
  console.log('       ',t.padEnd(13),'artificial',mediana(L),'día',mediana(D))
 }
 for(const [t,y] of [['piso Salidas',F2],['piso Llegadas',F1]]){const L=[],D=[];for(let k=0;k<sitio.length;k++)if(abs(texel[k*3+1]-y)<.1&&texE[k*5+4]){L.push(texE[k*5+1]);D.push(texE[k*5+3])}console.log('       ',t.padEnd(13),'artificial',mediana(L),'día',mediana(D))}
 const kb=l=>(gzipSync(Buffer.from(Uint8Array.from(l)),{level:9}).length/1024).toFixed(0)
 decir(`listo: ${(gz.length/1024).toFixed(0)} KB (vértices ${canales.map(kb).join('+')}, piso ${kb(ms)}, sondas ${kb(ss)}), huella ${huella}`)
}
if(isMainThread)await principal();else trabajador(workerData)
