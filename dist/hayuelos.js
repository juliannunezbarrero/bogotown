// Centro Comercial Hayuelos, Calle 20 n.º 82-52, entre la avenida Ciudad de
// Cali, la avenida Ferrocarril de Occidente, la carrera 82 y la calle 20.
// La huella catastral 2206930432 vive en -27_21 y conserva su colisión.
// El edificio se describe en un marco local alineado con esa huella:
// u corre por la fachada de Ferrocarril hacia la carrera 82 y v hacia la
// calle 20. Origen y giro salen de la propia huella (18,54° sobre X).
// La plazoleta oeste y la losa sobre la calle 20 se emiten en -28_21.
import {cupo} from './cupos.js'
const O=[-7010,5156.9],C=.9481,S=.3180,GIRO=Math.atan2(S,C)
export const predioHayuelos=2206930432
export const celdaCentro='-27_21',celdaPlaza='-28_21'
export const celdasHayuelos=[celdaCentro,celdaPlaza]
// 2206930433 es un volumen catastral de tres pisos en la esquina de la
// carrera 82 con Ferrocarril. Fotos de calle de marzo de 2025 muestra allí la
// plazoleta abierta de adoquín; sedes.js también retira su colisión.
export const esquinaAbierta=2206930433
// En -28_21 la plataforma de Jumbo cubre dos volúmenes catastrales: el de
// McDonald's, que se redibuja en su huella de OSM sobre la plataforma, y una
// construcción menor junto al muro de contención, que se omite.
export const predioMcDonalds=2206504448,casetaMuro=2206504449
export const sustituye=(id,sector)=>(id===predioHayuelos||id===esquinaAbierta)&&sector===celdaCentro||
 (id===predioMcDonalds||id===casetaMuro)&&sector===celdaPlaza
export const L=(u,v)=>[O[0]+u*C-v*S,O[1]+u*S+v*C]
export function local(x,z){
 const X=x-O[0],Z=z-O[1]
 return [X*C+Z*S,-X*S+Z*C]
}

// Paleta tomada de las vistas de calle de 2023 y 2025.
const ladrillo='#f3b394',ladrilloOscuro='#d99a7c',piedra='#efe4cc',piedraBanda='#ece6d8'
const verdes=['#3f8f3a','#5aa83e','#7cbf45','#2f7a35','#9ccd4f','#4d9b3c']
const vidrioClaro='#a9c4c4',vidrioOscuro='#33504f',esmerilado='#c9dcd8'
const remate='#3d3f40',acero='#b9bec0',grisMetal='#a1a6a9',concreto='#d2cec5'
const azulColumna='#2f4fb6',amarillo='#e3b622',adoquin='#f0b49a',adoquinClaro='#f7c7b0'

// Regiones del atlas dist/marcaHayuelos.svg (2048 × 1024 px), generado por
// source/marca_hayuelos.mjs con las mismas cifras.
const regiones={
 simbolo:[0,0,256,256],nombre:[256,0,1280,256],estrella:[1280,0,1536,256],
 falabella:[0,256,1024,512],cinepolis:[1024,256,2048,512],
 bodytech:[0,512,1024,640],panamericana:[1024,512,2048,640],subtitulo:[0,640,1024,704],
 jumbo:[0,704,320,1024],easy:[320,704,640,1024],smartfit:[640,704,1408,832],
 nopase:[640,832,1152,896],
 sotano:[640,896,2048,960],mcdonalds:[1408,704,2048,832],pare:[1152,832,1216,896],
 // Cierre: placa de Alcázar de Modelia y nombre del tótem de Terpel
 // (hayuelosConjuntos.js).
 alcazar:[1536,0,2048,128],terpel:[1536,128,2048,256],vanti:[1216,832,1408,896]
}
export const proporcion=r=>(regiones[r][2]-regiones[r][0])/(regiones[r][3]-regiones[r][1])
export function uvRegion(r){
 const [x0,y0,x1,y1]=regiones[r],a=x0/2048,b=x1/2048,c=1-y1/1024,d=1-y0/1024
 return [a,c,b,c,b,d,a,d]
}
// El rótulo se carga una sola vez, al construir la primera celda.
export function materialMarca(mats,T){
 if(!mats||mats.marcaHayuelos)return
 const map=typeof globalThis.document?.createElementNS==='function'?
  new T.TextureLoader().load(new URL('./marcaHayuelos.svg',import.meta.url).href):new T.Texture()
 map.colorSpace=T.SRGBColorSpace
 map.anisotropy=4
 mats.marcaHayuelos=new T.MeshPhongMaterial({map,alphaTest:.32,vertexColors:true,specular:0x060606})
}

const escalaUV={brick:.25,cement:.3,pavers:.5,paving:.33}
// Marco local: origen y giro. El del centro comercial es el predeterminado;
// hayuelosBarrio.js crea otros para Jumbo y los conjuntos.
export function marco(o,c,s){
 return {c,s,L:(u,v)=>[o[0]+u*c-v*s,o[1]+u*s+v*c],local:(x,z)=>{const X=x-o[0],Z=z-o[1];return [X*c+Z*s,-X*s+Z*c]}}
}
const marcoCentro={c:C,s:S,L,local}
export function taller(b,altura,T,{c:C,s:S,L}=marcoCentro){
 // Dirección mundial de un vector del marco local (u, y, v).
 const mundo=(du,dy,dv)=>[du*C-dv*S,dy,du*S+dv*C]
 const rel=(x,y,z)=>[x,y-altura(x,z),z]
 // Cara con vértices absolutos. El sector suma después el MDT a cada vértice.
 // Si se indica el lado (du, dy, dv), el orden se corrige hacia ese lado.
 function cara(m,c,p,uv,lado){
  if(lado){
   const [A,B,D]=p,e=[B[0]-A[0],B[1]-A[1],B[2]-A[2]],f=[D[0]-A[0],D[1]-A[1],D[2]-A[2]]
   const n=[e[1]*f[2]-e[2]*f[1],e[2]*f[0]-e[0]*f[2],e[0]*f[1]-e[1]*f[0]],w=mundo(...lado)
   if(n[0]*w[0]+n[1]*w[1]+n[2]*w[2]<0){
    p=[...p].reverse()
    if(uv){const q=[];for(let i=uv.length-2;i>=0;i-=2)q.push(uv[i],uv[i+1]);uv=q}
   }
  }
  if(!uv){
   const k=escalaUV[m]??.5,[a,bb]=p
   const ux=bb[0]-a[0],uz=bb[2]-a[2],l=Math.hypot(ux,uz)
   const plano=p.every(q=>Math.abs(q[1]-a[1])<1e-6)
   uv=!plano&&l>1e-6?p.flatMap(q=>[((q[0]-a[0])*ux+(q[2]-a[2])*uz)/l*k,q[1]*k]):p.flatMap(q=>[q[0]*k,q[2]*k])
  }
  b.face(m,p.map(q=>rel(...q)),c,uv)
 }
 const P=(u,v,y)=>{const [x,z]=L(u,v);return [x,y,z]}
 const suelo=(u,v,d=0)=>altura(...L(u,v))+d
 const cota=(y,u,v)=>y==='suelo'?suelo(u,v,-.35):y
 // Prisma en el marco local. Con base 'suelo' los cuatro vértices bajos
 // siguen el terreno; arriba la cota es absoluta y horizontal.
 // lados: +v, -v, +u, -u.
 function caja(m,c,u0,v0,u1,v1,y0,y1,{tapa=true,fondo=false,lados=[1,1,1,1]}={}){
  const A=P(u0,v1,cota(y0,u0,v1)),B=P(u1,v1,cota(y0,u1,v1)),Cc=P(u1,v1,y1),D=P(u0,v1,y1)
  const E=P(u0,v0,cota(y0,u0,v0)),F=P(u1,v0,cota(y0,u1,v0)),G=P(u1,v0,y1),H=P(u0,v0,y1)
  if(lados[0])cara(m,c,[A,B,Cc,D])
  if(lados[1])cara(m,c,[F,E,H,G])
  if(lados[2])cara(m,c,[B,F,G,Cc])
  if(lados[3])cara(m,c,[E,A,D,H])
  if(tapa)cara(m,c,[D,Cc,G,H])
  if(fondo)cara(m,c,[E,F,B,A])
 }
 // Plano vertical entre (u0,v0) y (u1,v1) mirando hacia (nu,nv).
 function paño(m,c,u0,v0,u1,v1,ya,yb,[nu,nv]){
  cara(m,c,[P(u0,v0,cota(ya,u0,v0)),P(u1,v1,cota(ya,u1,v1)),P(u1,v1,yb),P(u0,v0,yb)],null,[nu,0,nv])
 }
 // Polígono horizontal en u,v con normal hacia arriba.
 function losa(m,c,q,y){
  const alto=typeof y==='function'?y:()=>y
  for(const t of T.ShapeUtils.triangulateShape(q.map(p=>new T.Vector2(...p)),[]))
   cara(m,c,t.map(i=>P(q[i][0],q[i][1],alto(...q[i]))),null,[0,1,0])
 }
 // Rótulo plano a 6 cm del muro. (nu,nv) es la normal exterior; el
 // texto avanza hacia la derecha de quien lo mira desde fuera.
 function rotulo(region,cu,cv,nu,nv,y,alto,c='#ffffff'){
  const ancho=alto*proporcion(region),ru=nv,rv=-nu,d=.06
  const a=[cu+nu*d-ru*ancho/2,cv+nv*d-rv*ancho/2],z=[cu+nu*d+ru*ancho/2,cv+nv*d+rv*ancho/2]
  cara('marcaHayuelos',c,[P(...a,y),P(...z,y),P(...z,y+alto),P(...a,y+alto)],uvRegion(region),[nu,0,nv])
 }
 return {cara,P,suelo,caja,paño,losa,rotulo}
}
// Hash entero para los mosaicos verdes. Repetible entre sesiones.
const azar=(i,j,k=0)=>{let h=Math.imul(i*73856093^j*19349663^k*83492791,2654435761)>>>0;h^=h>>>15;return (h>>>0)/4294967296}
const N=[0,-1],Sur=[0,1],E=[1,0],W=[-1,0]

// Paño de mosaico verde: tiras horizontales de piezas de distinta longitud
// y tono, como en las cajas del cine y de oficinas. Los huecos se dan en
// metros a lo largo del paño y en cotas absolutas.
function* mosaico(k,n,u0,v0,u1,v1,y0,y1,normal,sem,huecos=[]){
 const l=Math.hypot(u1-u0,v1-v0),du=(u1-u0)/l,dv=(v1-v0)/l,[nu,nv]=normal
 const pu=(t,s)=>u0+du*t+nu*s,pv=(t,s)=>v0+dv*t+nv*s
 k.paño('solid',verdes[3],u0,v0,u1,v1,y0,y1,normal)
 if(!n)return
 const alto=n===2?.62:1.86
 let fila=0
 for(let y=y0;y<y1-.05;y+=alto,fila++){
  const h=Math.min(alto,y1-y)-.03
  let t=0,j=0
  while(t<l-.05){
   const largo=Math.min(l-t,(n===2?.9:2.4)+Math.floor(azar(sem,fila,j)*4)*(n===2?.6:1.4))
   const tono=verdes[Math.floor(azar(sem+7,fila,j)*verdes.length)]
   const libre=!huecos.some(([a,b,c,d])=>t+largo>a&&t<b&&y+h>c&&y<d)
   if(libre&&tono!==verdes[3])k.paño('solid',tono,pu(t,.035),pv(t,.035),pu(t+largo-.03,.035),pv(t+largo-.03,.035),y,y+h,normal)
   t+=largo;j++
  }
  if(fila%3===2)yield
 }
 // Ventanas: vidrio oscuro con dintel y alféizar claros.
 for(const [a,bb,c,d] of huecos){
  k.paño('glass',vidrioOscuro,pu(a,.05),pv(a,.05),pu(bb,.05),pv(bb,.05),c,d,normal)
  if(n===2)for(const [y,z] of [[d,d+.09],[c-.09,c]])
   k.paño('solid','#e5e7e2',pu(a-.08,.07),pv(a-.08,.07),pu(bb+.08,.07),pv(bb+.08,.07),y,z,normal)
 }
}

// Torre de ladrillo con bandas de piedra y remate volado oscuro.
function torre(k,n,cu,cv,ancho,y0,alto,{fuste=null,marcas=[],estrella=null}={}){
 const a=ancho/2,base=fuste?fuste.desde:alto
 k.caja('brick',ladrillo,cu-a,cv-a,cu+a,cv+a,'suelo',y0+base,{tapa:!fuste})
 if(n)for(let h=y0+2.2;h<y0+base-.4;h+=2.6)k.caja('solid',piedraBanda,cu-a-.05,cv-a-.05,cu+a+.05,cv+a+.05,h,h+.28,{tapa:false})
 if(fuste){
  // Fuste de vidrio esmerilado con despiece horizontal y montantes.
  k.caja('glass',esmerilado,cu-a+.25,cv-a+.25,cu+a-.25,cv+a-.25,y0+base,y0+alto,{tapa:false})
  if(n)for(let h=y0+base+1.4;h<y0+alto-.3;h+=1.4)
   k.caja('solid','#dfe8e6',cu-a+.2,cv-a+.2,cu+a-.2,cv+a-.2,h,h+.07,{tapa:false})
  if(n===2)for(const s of [-1,1])for(const t of [-1,1])
   k.caja('steel',acero,cu+s*(a-.32)-.07,cv+t*(a-.32)-.07,cu+s*(a-.32)+.07,cv+t*(a-.32)+.07,y0+base,y0+alto,{tapa:false})
 }
 // Remate: losa delgada que vuela 1,6 m sobre cuatro pies metálicos.
 const v=1.6
 k.caja('solid',remate,cu-a-v,cv-a-v,cu+a+v,cv+a+v,y0+alto+.55,y0+alto+.95,{fondo:true})
 k.caja('solid',fuste?'#e9e9e4':ladrillo,cu-a,cv-a,cu+a,cv+a,y0+alto,y0+alto+.08,{lados:[0,0,0,0]})
 if(n)for(const [s,t] of [[-1,-1],[1,-1],[1,1],[-1,1]])
  k.caja('steel','#5c5f60',cu+s*(a-.2)-.1,cv+t*(a-.2)-.1,cu+s*(a-.2)+.1,cv+t*(a-.2)+.1,y0+alto,y0+alto+.55,{tapa:false})
 for(const [nu,nv,lado] of marcas)k.rotulo('simbolo',cu+nu*a,cv+nv*a,nu,nv,y0+alto-lado-1.0,lado)
 if(estrella){
  const [nu,nv]=estrella
  k.rotulo('estrella',cu+nu*a,cv+nv*a,nu,nv,y0+alto-4.8,2.6)
  k.rotulo('cinepolis',cu+nu*a,cv+nv*a,nu,nv,y0+alto-6.6,1.5)
 }
}

// Cuerpo comercial: muros de la huella catastral, cubierta y albardilla.
// Se omiten los paños que dibujan el cine, la torre norte y el frente oeste.
function* basamento(k,n,q,y0){
 const H=12.4
 for(let i=0;i<q.length;i++){
  const [u0,v0]=q[i],[u1,v1]=q[(i+1)%q.length]
  const l=Math.hypot(u1-u0,v1-v0)
  if(l<.05)continue
  const nu=-(v1-v0)/l,nv=(u1-u0)/l,mu=(u0+u1)/2,mv=(v0+v1)/2,n2=[nu,nv]
  const oeste=nu<-.7&&mu>-2&&mu<2&&mv>-1&&mv<136
  const cine=mu>98&&mv<60&&(nv<-.7||nu>.7)
  const torreNorte=mu>7&&mu<14.5&&mv<-8
  if(oeste||cine||torreNorte)continue
  const sur=nv>.7&&mv>165,alto=mu< -33?7.6:H
  if(sur){
   // Podio de concreto hacia la calle 20 y ladrillo encima.
   k.paño('cement',concreto,u0,v0,u1,v1,'suelo',y0+.6,n2)
   k.paño('brick',ladrillo,u0,v0,u1,v1,y0+.6,y0+alto,n2)
   if(n)k.paño('solid',piedraBanda,u0+nu*.06,v0+nv*.06,u1+nu*.06,v1+nv*.06,y0+.55,y0+.85,n2)
  }else{
   k.paño('brick',ladrillo,u0,v0,u1,v1,'suelo',y0+alto,n2)
   if(n&&l>3)k.paño('solid',piedraBanda,u0+nu*.06,v0+nv*.06,u1+nu*.06,v1+nv*.06,y0+alto-.9,y0+alto-.55,n2)
  }
  if(l>1)k.paño('solid','#d9d3c6',u0+nu*.12,v0+nv*.12,u1+nu*.12,v1+nv*.12,y0+alto,y0+alto+.3,n2)
  if(i%3===2)yield
 }
 k.losa('cement','#c6c2b8',q,y0+H)
 yield
}

// Planta alta retranqueada, cubierta de dientes de sierra, linterna de la
// galería y pirámide de vidrio. Las claraboyas corren en dirección v.
function* cubiertas(k,n,y0){
 const H=12.4,A=17.2,y=y0+A
 k.caja('cement',piedra,6,2,134,172,y0+H,y)
 if(n)for(let u=10;u<132;u+=n===2?6:12){
  k.paño('solid','#c9bda7',u,1.94,u+.18,1.94,y0+H,y,N)
  k.paño('solid','#c9bda7',u,172.06,u+.18,172.06,y0+H,y,Sur)
 }
 yield
 // Dientes de sierra: cara vertical vidriada hacia -u y faldón blanco.
 for(let u=12;u<128;u+=10){
  if(u>=50&&u<=72)continue
  for(const [v0,v1] of [[8,80],[92,166]]){
   const h=2.3
   k.cara('glass',vidrioClaro,[k.P(u,v0,y),k.P(u,v1,y),k.P(u,v1,y+h),k.P(u,v0,y+h)],null,[-1,0,0])
   k.cara('solid','#eceae4',[k.P(u+6,v0,y),k.P(u+6,v1,y),k.P(u,v1,y+h),k.P(u,v0,y+h)],null,[.36,1,0])
   k.cara('solid','#e2dfd8',[k.P(u,v0,y),k.P(u,v0,y+h),k.P(u+6,v0,y)],null,[0,0,-1])
   k.cara('solid','#e2dfd8',[k.P(u,v1,y),k.P(u,v1,y+h),k.P(u+6,v1,y)],null,[0,0,1])
  }
 }
 yield
 // Linterna de la galería central, a dos aguas sobre pórticos.
 const g0=55,g1=69,gm=(g0+g1)/2,ya=y+1.1,cumbre=y+4.2
 k.caja('solid','#d8d6cf',g0,6,g1,168,y,ya,{tapa:false})
 for(const [a,s] of [[g0,-1],[g1,1]])
  k.cara('glass','#7fa3a6',[k.P(a,6,ya),k.P(a,168,ya),k.P(gm,168,cumbre),k.P(gm,6,cumbre)],null,[s*.6,1,0])
 for(const [v,s] of [[6,-1],[168,1]])
  k.cara('glass','#7fa3a6',[k.P(g0,v,ya),k.P(g1,v,ya),k.P(gm,v,cumbre)],null,[0,0,s])
 if(n)for(let v=6;v<=168;v+=n===2?4:12)for(const [a,s] of [[g0,-1],[g1,1]])
  k.cara('steel','#e9ecec',[k.P(a,v-.06,ya+.02),k.P(a,v+.06,ya+.02),k.P(gm,v+.06,cumbre+.02),k.P(gm,v-.06,cumbre+.02)],null,[s*.6,1,0])
 yield
 // Pirámide de vidrio sobre la plaza interior sur.
 const pu=96,pv=122,r=8,ys=y+.6,cima=y+6.2
 k.caja('solid','#d9d6ce',pu-r-.5,pv-r-.5,pu+r+.5,pv+r+.5,y,ys)
 const base=[[pu-r,pv-r],[pu+r,pv-r],[pu+r,pv+r],[pu-r,pv+r]]
 for(let i=0;i<4;i++){
  const a=base[i],c=base[(i+1)%4],m=[(a[0]+c[0])/2-pu,(a[1]+c[1])/2-pv]
  k.cara('glass','#5f8fa6',[k.P(...a,ys),k.P(...c,ys),k.P(pu,pv,cima)],null,[m[0],r,m[1]])
  if(n)for(let t=1;t<4;t++){
   const f=t/4,q=[a[0]+(c[0]-a[0])*f,a[1]+(c[1]-a[1])*f],e=m[0]?[0,.07]:[.07,0]
   k.cara('steel','#e3e6e6',[k.P(q[0]-e[0],q[1]-e[1],ys+.02),k.P(q[0]+e[0],q[1]+e[1],ys+.02),k.P(pu,pv,cima+.02)],null,[m[0],r,m[1]])
  }
 }
 if(n)for(const [u,v,l,d] of [[24,130,6,4],[40,20,5,3.5],[84,40,7,3],[112,150,4,4],[118,64,6,5]])
  k.caja('steel',grisMetal,u,v,u+l,v+d,y,y+1.9)
 yield
}

// Bloque de Cinépolis en la esquina de Ferrocarril con la carrera 82.
function* cine(k,n,y0){
 const u0=98.6,u1=150,v0=-23,v1=69,H=21.5
 k.caja('cement','#c9c3b5',u0+.2,v0+.2,u1-.2,v1,y0+12.4,y0+H)
 // Cara norte: zócalo oscuro y mosaico verde hasta el remate.
 k.paño('solid','#2c3330',u0,v0,u1,v0,'suelo',y0+2.2,N)
 yield* mosaico(k,n,u1,v0-.02,u0,v0-.02,y0+2.2,y0+H,N,11,[[30,37,y0+2.4,y0+10.6]])
 // Portal de acceso: marco gris claro y vidrio oscuro con travesaños.
 const pa=u1-37,pb=u1-30
 k.caja('solid','#c4c7c6',pa-.7,v0-.9,pb+.7,v0,'suelo',y0+12.5)
 k.paño('glass',vidrioOscuro,pa,v0-.93,pb,v0-.93,'suelo',y0+10.8,N)
 if(n)for(let h=y0+2.6;h<y0+10.6;h+=2.7)k.paño('solid','#d9dcdb',pa,v0-.96,pb,v0-.96,h,h+.12,N)
 k.rotulo('cinepolis',(u0+u1)/2-4,v0-.1,0,-1,y0+H-4.8,3.0)
 // Cara este: banda verde baja y ladrillo arriba con el nombre.
 k.paño('solid','#2c3330',u1,v0,u1,v1,'suelo',y0+2.2,E)
 yield* mosaico(k,n,u1+.02,v1,u1+.02,v0,y0+2.2,y0+9,E,17)
 k.paño('brick',ladrillo,u1,v0,u1,v1,y0+9,y0+H,E)
 if(n)for(let h=y0+11.5;h<y0+H-1;h+=3.1)k.paño('solid',ladrilloOscuro,u1+.05,v0,u1+.05,v1,h,h+.18,E)
 k.rotulo('cinepolis',u1,v0+26,1,0,y0+H-6,3.6)
 if(n)for(const v of [8,30])k.caja('steel','#a6aaac',u1+.1,v,u1+.9,v+.8,y0+7,y0+H+2.5)
 k.caja('solid','#dcd8cf',u0,v0,u1,v1,y0+H,y0+H+.45)
 yield
}

// Fachada oeste: volumen de piedra con el rótulo y el atrio acristalado.
function* frenteOeste(k,n,y0){
 const vp=40
 k.caja('cement',piedra,-.2,-.2,16,vp,y0+8.4,y0+19.2,{lados:[0,1,0,1]})
 if(n)for(let h=y0+9.6;h<y0+19;h+=1.2)k.paño('solid','#c5b89f',-.25,0,-.25,vp,h,h+.04,W)
 if(n)for(let v=1.2;v<vp;v+=1.6)k.paño('solid','#c5b89f',-.26,v,-.26,v+.02,y0+8.4,y0+19.2,W)
 // Banda verde con vitrinas bajo la piedra.
 k.paño('solid','#2c3330',-.03,0,-.03,vp,'suelo',y0+.4,W)
 const vitrinas=n?[[3,8],[10,15],[24,29],[31,36]].map(([a,b])=>[a,b,y0+1.0,y0+4.4]):[]
 yield* mosaico(k,n,-.05,0,-.05,vp,y0+.4,y0+8.4,W,23,vitrinas)
 // Símbolo, nombre y subtítulo; falabella. en gris oscuro sobre la piedra.
 k.rotulo('simbolo',-.2,6.4,-1,0,y0+10.6,6.4)
 k.rotulo('nombre',-.2,17.6,-1,0,y0+10.5,3.1)
 if(n)k.rotulo('subtitulo',-.2,17.3,-1,0,y0+9.62,.6)
 k.rotulo('falabella',-.2,22.0,-1,0,y0+14.7,3.0,'#5a5b5c')
 yield
 // Atrio: muro cortina de doble altura con montantes y travesaños.
 const a0=vp+6,a1=134,H=14.2
 k.paño('glass',vidrioClaro,0,a0,0,a1,'suelo',y0+H,W)
 if(n)for(let v=a0;v<=a1;v+=n===2?2.95:5.9)k.caja('steel',acero,-.12,v-.06,.06,v+.06,'suelo',y0+H,{tapa:false})
 if(n)for(const h of [3.4,6.9,10.5])k.paño('steel',acero,-.09,a0,-.09,a1,y0+h,y0+h+.1,W)
 k.caja('solid','#e8e6e1',-.3,a0,.6,a1,y0+H,y0+H+1.0)
 // Marquesina en dientes de sierra que vuela 9 m hacia la plaza.
 const vuelo=-9,paso=8
 for(let v=a0;v<a1-.5;v+=paso){
  const w=Math.min(paso,a1-v),yb=y0+H+.9,yt=y0+H+2.6
  k.cara('solid','#f0efeb',[k.P(vuelo,v,yt),k.P(vuelo,v+w,yb),k.P(1,v+w,yb),k.P(1,v,yt)],null,[0,1,.2])
  k.cara('solid','#c9ccc9',[k.P(vuelo,v,yt),k.P(vuelo,v+w,yb),k.P(1,v+w,yb),k.P(1,v,yt)].map(q=>[q[0],q[1]-.05,q[2]]),null,[0,-1,-.2])
  k.cara('glass','#8fb2b6',[k.P(vuelo,v+w,yb),k.P(vuelo,v+w,yt),k.P(1,v+w,yt),k.P(1,v+w,yb)],null,[0,0,1])
  if(n){
   k.cara('steel','#e9e9e6',[k.P(vuelo-.15,v,yt+.05),k.P(vuelo-.15,v+w,yb+.05),k.P(vuelo-.15,v+w,yb-.15),k.P(vuelo-.15,v,yt-.15)],null,[-1,0,0])
   const c=[vuelo+1.2,v+w/2]
   k.caja('steel',acero,c[0]-.18,c[1]-.18,c[0]+.18,c[1]+.18,'suelo',y0+H+1.6,{tapa:false})
  }
 }
 yield
 // Torre de ladrillo entre la piedra y el atrio, con el símbolo hacia la plaza.
 torre(k,n,-2.5,vp+3,6.2,y0,24.5,{marcas:[[-1,0,3.2],[0,-1,3.2]]})
 // Escalinata del acceso principal en el centro del atrio.
 const e0=a0+18,e1=a0+30
 for(let i=0;i<4;i++)k.caja('cement','#cfcac1',-1.2-(3-i)*.45,e0,0,e1,'suelo',Math.max(k.suelo(-1,e0),k.suelo(-1,e1))+.16*(i+1))
 yield
}

// Ala de Bodytech y Panamericana hacia la avenida Ciudad de Cali.
function* alaCali(k,n,y0){
 const u0=-64.5,u1=-34.1,v0=135.1,v1=175.7,H=7.6,T=17.4
 // Caja superior de lámina gris con nervios verticales.
 // Material mate: la lámina real no refleja el cielo como el acero pulido.
 k.caja('solid',grisMetal,u0-.04,v0-.04,u1,v1+.04,y0+H,y0+T,{tapa:false})
 if(n){
  const paso=n===2?.9:2.7
  for(let v=v0+.6;v<v1-.5;v+=paso)k.paño('solid','#7c8286',u0-.1,v,u0-.1,v+.12,y0+H+.2,y0+T-.2,W)
  for(let u=u0+.6;u<u1;u+=paso){
   k.paño('solid','#7c8286',u,v0-.1,u+.12,v0-.1,y0+H+.2,y0+T-.2,N)
   k.paño('solid','#7c8286',u,v1+.1,u+.12,v1+.1,y0+H+.2,y0+T-.2,Sur)
  }
 }
 // Banda negra con el nombre hacia la avenida.
 k.paño('solid','#151719',u0-.14,v0+4,u0-.14,v1-4,y0+12.1,y0+14.7,W)
 k.rotulo('bodytech',u0-.14,(v0+v1)/2,-1,0,y0+12.6,1.6)
 // Panamericana: panel rojo sobre el ladrillo bajo.
 k.paño('solid','#c8202a',u0-.06,v0+12,u0-.06,v0+28,y0+5.0,y0+6.6,W)
 k.rotulo('panamericana',u0-.06,v0+20,-1,0,y0+5.35,.95)
 yield
 // Cubierta inclinada con alero de 2,5 m sobre la avenida.
 const alero=2.5,ya=y0+T+2.4,yb=y0+T+.4
 const q=[[u0-alero,v0-1],[u0-alero,v1+1],[u1,v1+1],[u1,v0-1]]
 const p=q.map(([u,v])=>k.P(u,v,u<u0?ya:yb))
 k.cara('solid','#7b8083',p,null,[.2,1,0])
 k.cara('solid','#4a4e50',p.map(q=>[q[0],q[1]-.05,q[2]]),null,[-.2,-1,0])
 k.cara('solid','#4a4e50',[k.P(u0-alero,v0-1,ya-.35),k.P(u0-alero,v1+1,ya-.35),p[1],p[0]],null,[-1,0,0])
 // Faldones entre la caja y la cubierta.
 k.paño('solid',grisMetal,u0-.04,v0,u0-.04,v1,y0+T,ya-.12,W)
 k.paño('solid',grisMetal,u1,v0,u1,v1,y0+T,yb,E)
 for(const [v,lado] of [[v0-.04,N],[v1+.04,Sur]])
  k.cara('solid',grisMetal,[k.P(u1,v,y0+T),k.P(u0-.04,v,y0+T),k.P(u0-.04,v,ya-.12),k.P(u1,v,yb)],null,[lado[0],0,lado[1]])
 // Torre de ladrillo con la estrella de Cinépolis hacia la calle 20.
 torre(k,n,-16,177.4,6.4,y0,25.5,{estrella:Sur})
 yield
}

// Cajas verdes en voladizo hacia la calle 20, con ventanas y linternas.
// Cada caja vuela 2 m delante del paño catastral que tiene debajo.
function* cajasSur(k,n,y0){
 const cajas=[[-6,10,183.7],[17,37,181.8],[52,80,191.3],[100,124,181.8]]
 for(const [i,[a,b,v1]] of cajas.entries()){
  const v0=v1-9.5,y1=y0+12.4,y2=y0+21.2
  k.caja('solid',verdes[3],a,v0,b,v1,y1,y2,{fondo:true})
  const huecos=[]
  if(n)for(let t=1.4;t<b-a-1.5;t+=3.4)huecos.push([t,t+1.6,y1+4.6,y1+6.2],[t,t+1.6,y1+1.4,y1+2.8])
  yield* mosaico(k,n,a,v1+.02,b,v1+.02,y1,y2,Sur,31+i,huecos)
  if(n){
   yield* mosaico(k,1,a-.02,v0,a-.02,v1,y1,y2,W,41+i)
   yield* mosaico(k,1,b+.02,v1,b+.02,v0,y1,y2,E,51+i)
  }
  if(i%2===0||n===2){
   const c=(a+b)/2
   k.caja('steel','#585d60',c-2.4,v0+1.5,c+2.4,v0+6,y2,y2+3.2,{tapa:false})
   k.caja('solid','#3e4244',c-2.6,v0+1.3,c+2.6,v0+6.2,y2+3.2,y2+3.45,{fondo:true})
   if(n===2)for(let t=-2.2;t<2.3;t+=.55)k.caja('steel','#8a8f92',c+t,v0+6,c+t+.08,v0+6.08,y2,y2+3.2,{tapa:false})
  }
 }
}

// Frente a la carrera 82: antepecho con falabella., torre y acceso este.
function* frenteEste(k,n,y0){
 const f=139.1
 k.caja('brick',ladrillo,f-5,69.2,f,177.4,y0+12.4,y0+15.6,{lados:[0,0,1,0]})
 k.rotulo('falabella',f,94,1,0,y0+8.6,4.4)
 // Acceso: volumen blanco con vidrio y logo, caja verde encima.
 const v0=118,v1=134
 k.caja('solid','#eeeeea',f,v0,f+2.1,v1,'suelo',y0+9.2)
 k.paño('glass',vidrioOscuro,f+2.14,v0+1.2,f+2.14,v1-1.2,'suelo',y0+6.4,E)
 if(n)for(let v=v0+1.2;v<v1-1;v+=2.4)k.caja('steel',acero,f+2.1,v-.05,f+2.3,v+.05,'suelo',y0+6.4,{tapa:false})
 k.rotulo('simbolo',f+2.1,v0+3.4,1,0,y0+6.9,1.9)
 k.rotulo('nombre',f+2.1,v0+8.4,1,0,y0+7.2,1.3)
 k.caja('solid',verdes[3],f-1.8,v0-6,f+2.1,v1+8,y0+12.4,y0+19.6,{fondo:true})
 const ventanas=n?[2,6,10,14,18,22,26].map(t=>[t,t+2,y0+16,y0+17.6]):[]
 yield* mosaico(k,n,f+2.12,v1+8,f+2.12,v0-6,y0+12.4,y0+19.6,E,53,ventanas)
 torre(k,n,f-1,v0-9,6,y0,24,{marcas:[[1,0,2.6]]})
 yield
}

// Fachada norte: torre de vidrio esmerilado, señal y acceso secundario.
function* frenteNorte(k,n,y0){
 torre(k,n,10.7,-11.95,7.0,y0,26.5,{fuste:{desde:11.2},marcas:[[0,-1,3.4],[-1,0,3.4]]})
 k.paño('solid','#f2f1ec',48,-7.8,56,-7.8,y0+7.2,y0+9.4,N)
 k.rotulo('simbolo',52,-7.82,0,-1,y0+7.3,2.0)
 k.paño('glass',vidrioOscuro,74,-7.8,84,-7.8,'suelo',y0+3.6,N)
 k.caja('solid','#e4e2dc',73,-9.8,85,-7.7,y0+3.6,y0+4.1,{fondo:true})
 yield
}

// Equipamiento con colisión propia: pirámides, islas, jardineras, bancas,
// pilas de la losa y columnas del parqueadero bajo la calle 20.
const jardinesNorte=[30,42,54,66,78,90].map(u=>({u,v:-13.2}))
function equipamiento(celda){
 const lista=[]
 if(celda===celdaCentro){
  for(const {u,v} of jardinesNorte)lista.push({u,v,l:4,d:4,tipo:'piramide'})
  for(const v of [83,98,148,163])lista.push({u:158,v,l:4,d:2,tipo:'isla'})
 }
 if(celda===celdaPlaza){
  for(let v=52;v<132;v+=10)lista.push({u:-12,v,l:2.4,d:2.4,tipo:'palma'})
  for(const v of [57,77,97,117])lista.push({u:-6.5,v,l:2.2,d:.6,tipo:'banca'})
  // Pilas del separador y columnas solo bajo la losa, entre las dos bocas.
  for(const u of apoyos)lista.push({u,v:210.4,l:.9,d:.9,tipo:'pila'})
  // Borde del parqueo del centro: bajo la marquesina y bajo la losa, sin
  // invadir las dos rampas al sótano (u 64,5 y 81,4).
  for(const u of [-4,12,...apoyos.filter(u=>Math.abs(u-81.4)>3)])lista.push({u,v:195,l:.8,d:.8,tipo:'columna'})
  for(const u of apoyos)lista.push({u,v:220.8,l:.7,d:.5,tipo:'columnaSur'})
  // Muro blanco bajo la losa y cara este de la franja alta frente a Jumbo.
  for(let u=bocaOeste+1.5;u<bocaEste;u+=3)lista.push({u,v:222.95,l:3,d:.7,tipo:'muro'})
  for(let v=224.1;v<238;v+=3)lista.push({u:82.35,v,l:.7,d:3,tipo:'muro'})
  // Pie del muro de contención y franja de la plataforma por encima de
  // 0,3 m: bloquea a quien va a nivel de calle y a los vehículos. A pie
  // sobre la plataforma manda pisoHayuelos.
  for(const [u,v] of teselasPlataforma)lista.push({u,v,l:6,d:4,tipo:'plataforma'})
 }
 return lista
}
export function murosInstitucionales(celda,guardar){
 for(const {u,v,l,d} of equipamiento(celda))guardar(...L(u,v),l,d,GIRO)
}
// Retirar los árboles del inventario que caen en los paños nuevos y sembrar
// las palmas observadas en la plazoleta y el parqueo. Repetible sin duplicar.
// Las dos últimas son la plataforma de Jumbo y la franja alta frente a su
// cara norte: un árbol del inventario quedaría enterrado.
export const zonasDespejadas=[[-16,0,-8,137],[0,150,-27,-7.5],[150,176.5,-37,178],[139,176.5,69,178],[-12,82,180,226],
 [-58,22,222,346],[21,83,222,240]]
const palmas=[[-14.5,52],[-14.5,62],[-14.5,72],[-14.5,82],[-14.5,92],[-14.5,102],[-14.5,112],[-14.5,122],
 [-8,-3],[-14,8],[3,-21],[24,-21],[100,-25.5],[166,72],[166,108],[166,140],[166,170],
 [160,28],[142.8,111.3],[142.8,140.7]]
export function arboladoOnce(celda,d){
 if(celda!==celdaCentro&&celda!==celdaPlaza)return
 d[3]=d[3].filter(a=>{
  if(a[5]==='hayuelos')return true
  const [u,v]=local(a[0],a[1])
  return !zonasDespejadas.some(([u0,u1,v0,v1])=>u>u0&&u<u1&&v>v0&&v<v1)
 })
 for(const [u,v] of palmas){
  if((u<0)!==(celda===celdaPlaza))continue
  const [x,z]=L(u,v)
  if(d[3].some(a=>a[5]==='hayuelos'&&a[0]===x&&a[1]===z))continue
  d[3].push([x,z,u<0?9.5:7.5,6,0,'hayuelos'])
 }
}

function* plazaOeste(k,n){
 const r=(u,v,d=.2)=>k.suelo(u,v,d)
 const paso=n===2?4:n?8:16
 for(let v=-6;v<136;v+=paso){
  const w=Math.min(paso,136-v)
  k.losa('pavers',Math.round(v/paso)%2?adoquin:adoquinClaro,[[-15,v],[-15,v+w-.03],[-.06,v+w-.03],[-.06,v]],(u,vv)=>r(u,vv))
 }
 yield
 // Bordillo amarillo en tramos que siguen la rasante.
 for(let v=-6;v<136;v+=6){
  const w=Math.min(6,136-v)
  k.caja('solid',amarillo,-15.5,v,-15,v+w-.02,'suelo',Math.max(r(-15.2,v),r(-15.2,v+w))+.06)
  if(v%48===42)yield
 }
 if(n)for(let v=-6;v<136;v+=n===2?6:18)k.losa('pavers','#d5b48c',[[-14,v],[-14,v+2.6],[-13.5,v+2.6],[-13.5,v]],(u,vv)=>r(u,vv,.215))
 yield
 for(const [orden,{u,v,l,d,tipo}] of equipamiento(celdaPlaza).entries()){
  if(orden%5===4)yield
  const y=k.suelo(u,v)
  if(tipo==='palma'){
   k.caja('cement','#bfb7a9',u-l/2,v-d/2,u+l/2,v+d/2,'suelo',y+.55)
   k.caja('solid','#5d4a37',u-l/2+.18,v-d/2+.18,u+l/2-.18,v+d/2-.18,y+.55,y+.57,{lados:[0,0,0,0]})
   if(n)k.caja('solid',amarillo,u-l/2-.05,v-d/2-.05,u+l/2+.05,v+d/2+.05,'suelo',y+.18,{tapa:false})
  }
  if(tipo==='banca'){
   k.caja('solid','#8b6a4d',u-l/2,v-d/2,u+l/2,v+d/2,y+.42,y+.52,{fondo:true})
   for(const s of [-1,1])k.caja('steel','#4f5355',u+s*.8-.06,v-d/2+.05,u+s*.8+.06,v+d/2-.05,'suelo',y+.42,{tapa:false})
  }
 }
 yield
}
function* andenNorte(k,n){
 const r=(u,v,d=.2)=>k.suelo(u,v,d)
 const paso=n===2?5:n?10:20
 for(let u=0;u<150;u+=paso){
  const tramos=[]
  // Tres fondos: la torre, el muro largo y el cine, que llega más al norte.
  for(const [a,b,f] of [[0,7.2,-7.75],[7.2,14.2,-15.5],[14.2,98.6,-7.75],[98.6,150,-23]]){
   const x0=Math.max(u,a),x1=Math.min(u+paso,b)
   if(x1-x0>.1)tramos.push([x0,x1,f])
  }
  for(const [a,b,f] of tramos)
   k.losa('pavers',Math.round(u/paso)%2?adoquin:adoquinClaro,[[a,-25.8],[a,f-.05],[b-.03,f-.05],[b-.03,-25.8]],(uu,v)=>r(uu,v))
 }
 // Plazoleta abierta de la esquina con la carrera 82, frente al cine.
 // Las fotos de calle muestran el adoquín hasta los dos bordillos de la esquina.
 for(let v=-36.6;v<20;v+=paso){
  const w=Math.min(paso,20-v)
  k.losa('pavers',Math.round(v/paso)%2?adoquinClaro:adoquin,[[150.05,v],[150.05,v+w-.03],[173.6,v+w-.03],[173.6,v]],(uu,vv)=>r(uu,vv))
 }
 yield
 for(const {u,v,l,d} of equipamiento(celdaCentro)){
  if(l!==4||d!==4)continue
  const y=k.suelo(u,v),h=y+.45,cima=h+1.9,a=l/2-.4
  k.caja('cement','#a7a195',u-l/2,v-d/2,u+l/2,v+d/2,'suelo',h)
  // Pirámide oscura de vidrio verde sobre la jardinera.
  const q=[[u-a,v-a],[u+a,v-a],[u+a,v+a],[u-a,v+a]]
  for(let i=0;i<4;i++){
   const p=q[i],s=q[(i+1)%4],m=[(p[0]+s[0])/2-u,(p[1]+s[1])/2-v]
   k.cara('glass','#29443a',[k.P(...p,h),k.P(...s,h),k.P(u,v,cima)],null,[m[0],a,m[1]])
  }
  if(n)for(const s of [-1,1])k.caja('solid','#5f7f45',u+s*(a+.15)-.12,v-a,u+s*(a+.15)+.12,v+a,h,h+.3)
 }
 yield
}
// Frente oriental del centro: las mismas líneas de parqueoEste, un carro por cajón
// contra el edificio. Sin malla propia lejana: los pone parqueados.js.
export const parqueaderos=[{id:'hayuelos.este',suelo:.06,cupos:[]}]
for(let v=72,i=0;v+2.6<176;v+=2.6,i++){
 if(v>112.4&&v<137)continue
 const [x,z]=L(150.4,v+1.36),[X,Z]=L(149.4,v+1.36)
 parqueaderos[0].cupos.push(cupo(x,z,Math.atan2(X-x,z-Z),{ocupado:(i*7+3)%11<6}))
}
function* parqueoEste(k,n){
 for(const {u,v,l,d,tipo} of equipamiento(celdaCentro)){
  if(tipo!=='isla')continue
  const y=k.suelo(u,v)
  k.caja('solid',amarillo,u-l/2,v-d/2,u+l/2,v+d/2,'suelo',y+.18)
  k.caja('solid','#6b5a45',u-l/2+.15,v-d/2+.15,u+l/2-.15,v+d/2-.15,y+.18,y+.2,{lados:[0,0,0,0]})
 }
 if(n)for(let v=72;v<176;v+=2.6){
  if(v>115&&v<137)continue
  k.losa('paint','#e8e5d8',[[147,v],[147,v+.12],[155,v+.12],[155,v]],(u,vv)=>k.suelo(u,vv,.06))
 }
 yield
}

// Caneca doble de acero perforado sobre bastidor, como en la esquina de
// Cinépolis y en el andén de la carrera 82.
function caneca(k,n,u,v){
 const y=k.suelo(u,v,.2)
 for(const s of [-1,1])k.caja('steel','#c3c7c9',u+s*.32-.23,v-.23,u+s*.32+.23,v+.23,y+.12,y+.86,{fondo:true})
 if(n)for(const s of [-1,1])k.caja('steel','#8d9294',u+s*.62-.03,v-.03,u+s*.62+.03,v+.03,'suelo',y+.95,{tapa:false})
 if(n)k.caja('steel','#8d9294',u-.65,v-.03,u+.65,v+.03,y+.9,y+.95)
}
// Esquina de Cinépolis (pano sNTLmZAoibGCVUITGAuvSA, marzo de 2025):
// adoquín rojo con franjas de concreto gris, tapas de registro y canecas.
// Acceso este: andén de losetas grises con
// dos franjas de adoquín hacia la entrada, bordillo amarillo con bolardos
// negros frente al parqueo, jardineras bajas de ladrillo y pórtico de gálibo.
function* esquinaYAcceso(k,n){
 const r=(u,v,d)=>k.suelo(u,v,d)
 if(n){
  for(let v=-34;v<20;v+=6)k.losa('paving','#bdb8ad',[[150.3,v],[150.3,v+.45],[173.4,v+.45],[173.4,v]],(u,vv)=>r(u,vv,.215))
  for(let u=153;u<173;u+=6)k.losa('paving','#bdb8ad',[[u,-36.4],[u,19.8],[u+.45,19.8],[u+.45,-36.4]],(uu,v)=>r(uu,v,.218))
  for(const [u,v] of [[160.5,-16.5],[168.5,-4.2],[156.6,9.8]])
   k.losa('steel','#7b7e7f',[[u,v],[u,v+.9],[u+.9,v+.9],[u+.9,v]],(uu,vv)=>r(uu,vv,.225))
 }
 caneca(k,n,172.6,-33.8)
 caneca(k,n,172.6,13.5)
 yield
 // Andén de la carrera 82 frente al parqueo.
 const paso=n===2?4:n?9:27
 for(let v=69.2;v<178;v+=paso){
  const w=Math.min(paso,178-v)
  k.losa('paving','#c2beb6',[[162,v],[162,v+w-.03],[175.7,v+w-.03],[175.7,v]],(u,vv)=>r(u,vv,.2))
 }
 if(n)for(const v of [123.4,128.6])k.losa('pavers','#c7624a',[[162.1,v],[162.1,v+.6],[175.6,v+.6],[175.6,v]],(u,vv)=>r(u,vv,.212))
 yield
 // Bordillo amarillo levantado con bolardos negros cortos.
 for(const [a,b] of [[69.2,119],[131,178]]){
  for(let v=a;v<b;v+=6){
   const w=Math.min(6,b-v)
   k.caja('solid',amarillo,161.4,v,162,v+w-.02,'suelo',Math.max(r(161.7,v,.38),r(161.7,v+w,.38)))
  }
  if(n)for(let v=a+1;v<b-.5;v+=n===2?2.5:5){
   const y=r(161.7,v,.38)
   k.caja('solid','#1f2021',161.55,v-.09,161.85,v+.09,y,y+.45)
  }
  yield
 }
 caneca(k,n,163.4,100)
 caneca(k,n,163.4,135)
 yield
 // Jardineras bajas de ladrillo a lado y lado de la entrada, con palmas.
 for(const [a,b] of [[106,116.6],[135.4,146]]){
  k.caja('brick',ladrillo,141.4,a,144.2,b,'suelo',Math.max(r(141.4,a,.75),r(144.2,b,.75)))
  k.caja('solid','#5d4a37',141.6,a+.2,144,b-.2,Math.max(r(141.4,a,.76),r(144.2,b,.76)),Math.max(r(141.4,a,.78),r(144.2,b,.78)),{lados:[0,0,0,0]})
 }
 // Pórtico amarillo de gálibo en la entrada norte del parqueo.
 if(n){
  const y=r(152,74,0)
  for(const u of [146.2,157.8])k.caja('steel','#e8b819',u-.12,73.88,u+.12,74.12,'suelo',y+2.6,{tapa:false})
  k.caja('steel','#e8b819',146,73.85,158,74.15,y+2.3,y+2.6)
  for(let u=147;u<157.5;u+=1.2)k.caja('solid','#1f2021',u,73.83,u+.6,73.84,y+2.32,y+2.58,{tapa:false,lados:[0,1,0,0]})
 }
 yield
}
// Terraza del patio de comidas sobre la cubierta del basamento, entre el
// ala de Bodytech y la planta alta: plazoleta circular con pérgola anular,
// velarias blancas y jardineras (imagen satelital, 2026).
export const terraza={u:-14,v:153,r:11}
function* terrazaComidas(k,n,y0){
 const piso=y0+12.4+.06,{u:cu,v:cv,r:R}=terraza,lados=n===2?32:n?24:12
 const anillo=(rad)=>Array.from({length:lados},(_,i)=>{const a=i/lados*2*Math.PI;return [cu+rad*Math.cos(a),cv+rad*Math.sin(a)]})
 // Piso: corona clara y centro oscuro con un círculo menor.
 k.losa('paving','#d2cbbd',anillo(R+1.2),piso)
 k.losa('paving','#6f6c66',anillo(R-3.2),piso+.02)
 if(n)k.losa('paving','#a29d93',anillo(2.2),piso+.03)
 // Deck del resto de la terraza.
 k.losa('paving','#cfc8ba',[[-34,136],[-34,174.5],[5.8,174.5],[5.8,136]],piso-.02)
 yield
 // Pérgola anular: columnas, viga perimetral y listones radiales.
 const H=3.4,col=anillo(R),int=anillo(R-3.2)
 for(let i=0;i<lados;i+=n===2?2:n?3:6){
  const [u,v]=col[i]
  k.caja('steel','#eceeee',u-.1,v-.1,u+.1,v+.1,piso,piso+H,{tapa:false})
 }
 for(let i=0;i<lados;i++){
  const a=col[i],b=col[(i+1)%lados],c=int[(i+1)%lados],d=int[i]
  k.cara('solid','#f2f2ef',[k.P(...a,piso+H),k.P(...b,piso+H),k.P(...b,piso+H-.3),k.P(...a,piso+H-.3)],null,[a[0]+b[0]-2*cu,0,a[1]+b[1]-2*cv])
  if(n){
   const m=[(a[0]+d[0])/2,(a[1]+d[1])/2]
   k.cara('solid','#e4e5e2',[k.P(...a,piso+H),k.P(...d,piso+H-.15),k.P(...d,piso+H-.27),k.P(...a,piso+H-.12)],null,[-(m[1]-cv),0,m[0]-cu])
  }
  if(i%8===7)yield
 }
 yield
 // Velarias tensadas blancas al norte del círculo, como paraboloides.
 for(const [u,v,a] of [[-6,140,4.6],[-25,140.5,4.2],[2,168,3.4]]){
  const p=[k.P(u-a,v,piso+4.2),k.P(u,v-a,piso+2.4),k.P(u+a,v,piso+4.2),k.P(u,v+a,piso+2.4)]
  k.cara('solid','#f7f7f4',[p[0],p[1],p[2]],null,[0,1,0])
  k.cara('solid','#f7f7f4',[p[0],p[2],p[3]],null,[0,1,0])
  k.cara('solid','#dedfdb',[p[0],p[1],p[2]].map(q=>[q[0],q[1]-.05,q[2]]),null,[0,-1,0])
  k.cara('solid','#dedfdb',[p[0],p[2],p[3]].map(q=>[q[0],q[1]-.05,q[2]]),null,[0,-1,0])
  if(n)for(const [du,dv,h] of [[-a,0,4.2],[a,0,4.2]])k.caja('steel','#c9cccd',u+du-.07,v+dv-.07,u+du+.07,v+dv+.07,piso,piso+h,{tapa:false})
 }
 // Jardineras con arbustos oscuros hacia la cubierta principal.
 for(const [u0,v0,u1,v1] of [[-3,136.5,4.5,143],[-33,166,-27,174]]){
  k.caja('cement','#b9b2a5',u0,v0,u1,v1,piso,piso+.7)
  if(n)k.caja('solid','#3f5b33',u0+.3,v0+.3,u1-.3,v1-.3,piso+.7,piso+1.8)
 }
 // Baranda de vidrio sobre el borde norte de la terraza.
 for(const [a,b,v] of [[-34.5,-15.6,130.3],[-15.6,0.3,135.2]]){
  k.paño('glass','#bcd3d3',a,v,b,v,piso,piso+1.1,N)
  if(n)k.paño('steel','#d7dadb',a,v-.02,b,v-.02,piso+1.05,piso+1.12,N)
 }
 // Fachada vidriada del patio de comidas hacia la terraza.
 k.paño('glass',vidrioClaro,5.94,136,5.94,171,piso,y0+17.1,W)
 if(n)for(let v=136;v<=171;v+=n===2?2.5:5)k.caja('steel',acero,5.86,v-.05,5.98,v+.05,piso,y0+17.1,{tapa:false})
 yield
}

// ── Calle 20: losa entre las dos bocas, plataforma de Jumbo y muro ─────────
// Bocas confirmadas en la imagen satelital (57,6 m entre bordes) y en
// Fotos de calle de marzo de 2025: oeste y
// este en pVGbPn_RFaA16a8Ico3Rvg. Coinciden con los tramos cubiertos de OSM
// (579598286 y 579598292, de u 22,1–23 a 81,3–81,5), que son las vías del
// juego. Al oeste de la boca solo queda la marquesina del parqueo del centro.
export const cantoVigas=.45,espesorLosa=.75,galiboLibre=3.3
// cars.js asienta las ruedas a 0,187 m sobre el relieve: el gálibo se cuenta
// desde ese plano de rodadura, así pasa el camión NPR del tráfico (3,22 m).
export const rodadura=.187
export const bocaOeste=23,bocaEste=82
// Ejes y semianchos de los dos sentidos de la calle 20 en el juego (OSM).
export const carrilesCalle20=[['norte',206,2.38],['sur',215.8,3.6]]
// Pilas del separador y columnas: en las bocas y cada dos vanos.
export const apoyos=[23.6,37.75,52.5,67.25,81.4]
// Vigas transversales: cuatro bajo la marquesina y ocho vanos de 7,375 m en
// la losa. Vigas longitudinales sobre las tres líneas de apoyo.
export const vigasLosa=[-9.4,-1.3,6.8,14.9,...Array.from({length:9},(_,i)=>+(bocaOeste+i*(bocaEste-bocaOeste)/8).toFixed(3))]
const piezasLosa=[[bocaOeste,42,182,222.6],[42,bocaEste,189.4,222.6]]
const marquesina=[-9.4,bocaOeste,182,203.4]
const lineasApoyo=[195,210.4,220.8]
// Plataforma de Jumbo y McDonald's: rampa a lo largo del muro desde el
// terreno junto a la avenida Ciudad de Cali hasta la cota de la boca oeste.
export const rampaDesde=-54,rampaHasta=21.5,plataformaSur=346
// Cara norte de Jumbo ya trasladada a su huella de OSM (ver hayuelosBarrio.js).
export const caraJumbo=u=>u<41.8?237.6:u<66.8?227.6:u<73.7?230.9:238.4
export const predioJumbo=2206508553
// Traslado local del catastro de la manzana de Jumbo hacia OSM y el satélite.
export const desplazamientoJumbo=[22.5,4.5]
// Huella de McDonald's en OSM (way 403079498), dos pisos.
export const huellaMcDonalds=[[-36.6,250.9],[-7.2,250.9],[-7.1,240.7],[-13,240.7],[-13,238.8],[-36.5,238.7]]
const enMcDonalds=(u,v,m=0)=>u>-36.6-m&&u<-7.1+m&&v>240.7-m&&v<250.9+m||u>-36.6-m&&u<-13+m&&v>238.7-m&&v<250.9+m
const enJumbo=(u,v)=>u>13.5&&v>286.1||u>21.7&&v>caraJumbo(u)
const suave=x=>{const t=Math.max(0,Math.min(1,x));return t*t*(3-2*t)}
// Cajas en las que pasarelas.js consulta pisoHayuelos, en coordenadas del mundo.
export const cajaPiso=[-7180,-6985,5305,5515]

// Perfil de la losa. La rasante del juego sube 0,8 m de la boca oeste a la
// este; la losa la sigue con una pendiente constante y deja al menos 3,3 m
// libres bajo las vigas transversales sobre los dos sentidos.
const memoria=new WeakMap()
export function perfilLosa(altura){
 const clave=altura(...L(52,210)),previo=memoria.get(altura)
 if(previo&&previo.clave===clave)return previo
 const necesario=u=>{
  let m=-Infinity
  for(const [,eje,semi] of carrilesCalle20)for(let v=eje-semi;v<=eje+semi+1e-6;v+=semi/4)m=Math.max(m,altura(...L(u,v)))
  return m+rodadura+galiboLibre+cantoVigas+espesorLosa
 }
 const a=necesario(bocaOeste),b=necesario(bocaEste),l=bocaEste-bocaOeste
 let extra=0
 for(let u=bocaOeste;u<=bocaEste;u+=.5)extra=Math.max(extra,necesario(u)-a-(b-a)*(u-bocaOeste)/l)
 const top=u=>a+extra+(b-a)*Math.max(0,Math.min(1,(u-bocaOeste)/l))
 const bajo=u=>top(u)-espesorLosa
 const w=altura(...L(rampaDesde,223)),alto=top(bocaOeste)
 const plaza=u=>w+(alto-w)*Math.max(0,Math.min(1,(u-rampaDesde)/(rampaHasta-rampaDesde)))
 const r={clave,top,bajo,plaza,altura}
 memoria.set(altura,r)
 return r
}
export const cotaLosa=(altura,u=bocaOeste)=>perfilLosa(altura).top(u)
// Metros que la plataforma sube sobre el terreno. Se desvanece hacia el sur,
// donde el relieve ya alcanza la cota del parqueo.
export function alzado(pf,u,v){
 if(u<rampaDesde||u>rampaHasta+1.5||v<222.6||v>plataformaSur)return 0
 const f=v<=300?1:1-suave((v-300)/(plataformaSur-300))
 return Math.max(0,pf.plaza(u)-pf.altura(...L(u,v)))*f
}
// Cota absoluta caminable en la plataforma, en la franja frente a Jumbo y
// sobre la losa. Fuera de ellas, null.
export function cotaPeatonal(pf,u,v){
 if(u>=25.9&&u<=80.8&&v>=(u>42?189.6:182.2)&&v<=222.6)return pf.top(u)
 if(u>=rampaHasta&&u<=80.8&&v>=222.6&&v<=caraJumbo(u)-.3)return pf.top(Math.max(u,bocaOeste))
 if(v>=222.9&&!enMcDonalds(u,v,.3)&&!enJumbo(u,v)){
  const h=alzado(pf,u,v)
  if(h>0)return pf.altura(...L(u,v))+h
 }
 return null
}
// Piso peatonal sobre el terreno, consultado por pasarelas.js. Como en los
// demás pisos, un salto de más de medio metro no se sube.
export function pisoHayuelos(x,z,previo,altura){
 const pf=perfilLosa(altura),[u,v]=local(x,z),y=cotaPeatonal(pf,u,v)
 if(y===null)return 0
 const h=y-altura(x,z)
 if(h<.03)return 0
 return Math.abs(h-previo)<.49?h:0
}
// Colisiones del catastro sustituidas: McDonald's en su huella de OSM, la
// construcción menor del muro sin colisión y la manzana de Jumbo trasladada.
export const galponesJumbo=[2206934529,2206934530]
export function huellasHayuelos(id,ring){
 if(id===predioMcDonalds)return [huellaMcDonalds.map(p=>L(...p))]
 if(id===casetaMuro)return []
 if(id===predioJumbo||galponesJumbo.includes(id)){
  const [du,dv]=desplazamientoJumbo
  return [ring.map(([x,z])=>{const [u,v]=local(x,z);return L(u+du,v+dv)})]
 }
}
// Teselas de 6 × 4 m con colisión donde la plataforma sube 0,3 m o más.
// Calculadas con el relieve del juego; prueba_hayuelos las verifica.
export const teselasPlataforma=[[-45,224.6],[-39,224.6],[-33,224.6],[-27,224.6],[-21,224.6],[-15,224.6],[-9,224.6],[-3,224.6],[3,224.6],[9,224.6],[15,224.6],[21,224.6],[-45,228.6],[-39,228.6],[-33,228.6],[-27,228.6],[-21,228.6],[-15,228.6],[-9,228.6],[-3,228.6],[3,228.6],[9,228.6],[15,228.6],[21,228.6],[-45,232.6],[-39,232.6],[-33,232.6],[-27,232.6],[-21,232.6],[-15,232.6],[-9,232.6],[-3,232.6],[3,232.6],[9,232.6],[15,232.6],[21,232.6],[-45,236.6],[-3,236.6],[3,236.6],[9,236.6],[15,236.6],[21,236.6],[-45,240.6],[-3,240.6],[3,240.6],[9,240.6],[15,240.6],[21,240.6],[-45,244.6],[-3,244.6],[3,244.6],[9,244.6],[15,244.6],[21,244.6],[-45,248.6],[-3,248.6],[3,248.6],[9,248.6],[15,248.6],[21,248.6],[-3,252.6],[3,252.6],[9,252.6],[15,252.6],[21,252.6],[-39,256.6],[-33,256.6],[-27,256.6],[-21,256.6],[-15,256.6],[-9,256.6],[-3,256.6],[3,256.6],[9,256.6],[15,256.6],[21,256.6],[-39,260.6],[-33,260.6],[-27,260.6],[-21,260.6],[-15,260.6],[-9,260.6],[-3,260.6],[3,260.6],[9,260.6],[15,260.6],[21,260.6],[-39,264.6],[-33,264.6],[-27,264.6],[-21,264.6],[-15,264.6],[-9,264.6],[-3,264.6],[3,264.6],[9,264.6],[15,264.6],[21,264.6],[-39,268.6],[-33,268.6],[-27,268.6],[-21,268.6],[-15,268.6],[-9,268.6],[-3,268.6],[3,268.6],[9,268.6],[15,268.6],[21,268.6],[-33,272.6],[-27,272.6],[-21,272.6],[-15,272.6],[-9,272.6],[-3,272.6],[3,272.6],[9,272.6],[15,272.6],[21,272.6],[-33,276.6],[-27,276.6],[-21,276.6],[-15,276.6],[-9,276.6],[-3,276.6],[3,276.6],[9,276.6],[15,276.6],[21,276.6],[-27,280.6],[-21,280.6],[-15,280.6],[-9,280.6],[-3,280.6],[3,280.6],[9,280.6],[15,280.6],[21,280.6],[-27,284.6],[-21,284.6],[-15,284.6],[-9,284.6],[-3,284.6],[3,284.6],[9,284.6],[15,284.6],[-27,288.6],[-21,288.6],[-15,288.6],[-9,288.6],[-3,288.6],[3,288.6],[9,288.6],[15,288.6],[-21,292.6],[-15,292.6],[-9,292.6],[-3,292.6],[3,292.6],[9,292.6],[15,292.6],[-21,296.6],[-15,296.6],[-9,296.6],[-3,296.6],[3,296.6],[9,296.6],[15,296.6],[-21,300.6],[-15,300.6],[-9,300.6],[-3,300.6],[3,300.6],[9,300.6],[15,300.6],[-15,304.6],[-9,304.6],[-3,304.6],[3,304.6],[9,304.6],[15,304.6],[-15,308.6],[-9,308.6],[-3,308.6],[3,308.6],[9,308.6],[15,308.6],[-9,312.6],[-3,312.6],[3,312.6],[9,312.6],[15,312.6],[-3,316.6],[3,316.6],[9,316.6],[15,316.6],[3,320.6],[9,320.6],[15,320.6],[9,324.6],[15,324.6]]

// Prisma de cotas variables en u: abajo y arriba son funciones de u, cifras
// o 'suelo'. Mismas caras que caja().
function prisma(k,m,c,u0,v0,u1,v1,abajo,arriba,{tapa=true,fondo=false,lados=[1,1,1,1]}={}){
 const f=y=>typeof y==='function'?y:()=>y
 const ya=abajo==='suelo'?(u,v)=>k.suelo(u,v,-.35):(u)=>f(abajo)(u),yb=f(arriba)
 const A=k.P(u0,v1,ya(u0,v1)),B=k.P(u1,v1,ya(u1,v1)),Cc=k.P(u1,v1,yb(u1)),D=k.P(u0,v1,yb(u0))
 const E=k.P(u0,v0,ya(u0,v0)),F=k.P(u1,v0,ya(u1,v0)),G=k.P(u1,v0,yb(u1)),H=k.P(u0,v0,yb(u0))
 if(lados[0])k.cara(m,c,[A,B,Cc,D])
 if(lados[1])k.cara(m,c,[F,E,H,G])
 if(lados[2])k.cara(m,c,[B,F,G,Cc])
 if(lados[3])k.cara(m,c,[E,A,D,H])
 if(tapa)k.cara(m,c,[D,Cc,G,H])
 if(fondo)k.cara(m,c,[E,F,B,A])
}
// Paño vertical con base y remate variables a lo largo de u o de v.
function pañoVariable(k,m,c,u0,v0,u1,v1,abajo,arriba,[nu,nv]){
 const y=(f,u,v)=>f==='suelo'?k.suelo(u,v,-.35):typeof f==='function'?f(u,v):f
 const p=[k.P(u0,v0,y(abajo,u0,v0)),k.P(u1,v1,y(abajo,u1,v1)),k.P(u1,v1,y(arriba,u1,v1)),k.P(u0,v0,y(arriba,u0,v0))]
 if(p[3][1]-p[0][1]<.01&&p[2][1]-p[1][1]<.01)return
 k.cara(m,c,p,null,[nu,0,nv])
}

// Fotos de calle de marzo de 2025: retícula de vigas
// descolgadas, tubos fluorescentes en cruz, columnas azules y verdes en el
// borde del parqueo, pilas amarillas con remate gris en el separador,
// columnas grises al sur, muro blanco con franja naranja, bolardos,
// demarcación amarilla y aviso «Entrada sótano parqueo» en la boca este.
// Tubo de luz plano entre dos puntos del marco local, visto desde abajo.
function tubo(k,u0,v0,u1,v1,y,a=.07){
 const l=Math.hypot(u1-u0,v1-v0),nu=-(v1-v0)/l*a,nv=(u1-u0)/l*a
 k.cara('warm','#ffffff',[k.P(u0-nu,v0-nv,y),k.P(u1-nu,v1-nv,y),k.P(u1+nu,v1+nv,y),k.P(u0+nu,v0+nv,y)],null,[0,-1,0])
}
function* losaCalle20(k,n,pf){
 const canto=cantoVigas,tm=pf.top(bocaOeste)
 // Cotas de la marquesina (plana) y de la losa (con la rasante).
 const sup=u=>u<bocaOeste-.01?tm:pf.top(u),inf=u=>sup(u)-espesorLosa
 for(const [u0,u1,v0,v1] of [[marquesina[0],marquesina[1],marquesina[2],marquesina[3]],...piezasLosa]){
  const plana=u1<=bocaOeste,t=plana?tm:pf.top,b=plana?tm-espesorLosa:pf.bajo
  prisma(k,'cement',concreto,u0,v0,u1,v1,b,t)
  // Intradós gris en sombra; las vigas le dan profundidad.
  prisma(k,'solid','#929290',u0,v0,u1,v1,b,plana?tm-espesorLosa+.01:u=>pf.bajo(u)+.01,{tapa:false,fondo:true,lados:[0,0,0,0]})
  // Antepechos de borde: cara oeste de la marquesina con los avisos y
  // las dos bocas de la losa, con juntas de encofrado en la cara exterior.
  for(const [a,c,s] of [[u0,u0+1.2,-1],[u1-1.2,u1,1]]){
   if(!(plana&&s<0||!plana&&(s<0?a<=bocaOeste:c>=bocaEste)))continue
   const y=s<0?sup(a):sup(c)
   k.caja('cement','#c4c0b7',a,v0,c,v1,y-espesorLosa-.6,y+1.0,{fondo:true})
   if(n)for(const h of [y-espesorLosa-.2,y-espesorLosa+.35,y+.4]){
    const f=s<0?a-.03:c+.03
    k.paño('solid','#9a968d',f,v0,f,v1,h,h+.04,[s,0])
   }
  }
  // La marquesina conserva su borde con jardineras hacia la calzada.
  if(plana){
   k.caja('cement','#c4c0b7',u0,v1-1.2,u1,v1,tm-espesorLosa-.45,tm+1.0,{fondo:true})
   if(n)for(let u=u0+1;u<u1-2.5;u+=n===2?3:9)k.caja('solid','#5e7d47',u,v1-1,u+2.2,v1-.2,tm+1.0,tm+1.45)
  }
  yield
 }
 // Jardineras prefabricadas sobre el borde oeste de la losa, bajo la cubierta.
 if(n)for(let v=184;v<220;v+=n===2?3.2:6.4)k.caja('cement','#bdb8ad',24.4,v,25.7,v+2.2,pf.top(25),pf.top(25)+.9)
 yield
 // Vigas transversales descolgadas, de borde a borde.
 for(const u of vigasLosa){
  const v0=u>42?189.4:182,v1=u<bocaOeste-.01?marquesina[3]:222.6,b=inf(u)
  k.caja('solid','#a29e94',u-.25,v0,u+.25,v1,b-canto,b,{tapa:false,fondo:true})
 }
 // Vigas longitudinales sobre las líneas de apoyo.
 for(const v of lineasApoyo){
  prisma(k,'solid','#a7a399',bocaOeste,v-.4,bocaEste,v+.4,u=>pf.bajo(u)-canto-.12,pf.bajo,{tapa:false,fondo:true})
  if(v<marquesina[3])k.caja('solid','#a7a399',marquesina[0],v-.4,bocaOeste,v+.4,tm-espesorLosa-canto-.12,tm-espesorLosa,{tapa:false,fondo:true})
 }
 yield
 // Luminarias fluorescentes en cruz, una por vano de la retícula.
 if(n){
  for(let i=0;i<vigasLosa.length-1;i++){
   const a=vigasLosa[i]+.25,b=vigasLosa[i+1]-.25,cu=(a+b)/2
   const franjas=cu<bocaOeste?[[183,195],[195,marquesina[3]]]:[[183,195],[195,210.4],[210.4,220.8]]
   for(const [p,q] of franjas){
    if(cu>42&&p<189.4)continue
    const cv=(p+q)/2,r=Math.min(b-a,q-p)/2-.6,y=inf(cu)-.06
    tubo(k,cu-r,cv-r*.55,cu+r,cv+r*.55,y)
    tubo(k,cu-r,cv+r*.55,cu+r,cv-r*.55,y-.01)
    if(n===2)k.caja('steel','#6f7275',cu-.18,cv-.18,cu+.18,cv+.18,y-.08,y)
   }
   if(i%4===3)yield
  }
 }
 yield
 for(const [orden,{u,v,l,d,tipo}] of equipamiento(celdaPlaza).entries()){
  if(orden%6===5)yield
  const remate=inf(u)-canto
  if(tipo==='pila'){
   // Pila del separador: dos tercios en amarillo y remate gris.
   const y=k.suelo(u,v),corte=Math.min(y+2.4,remate-.2)
   k.caja('cement','#b8b39f',u-l/2,v-d/2,u+l/2,v+d/2,'suelo',corte,{tapa:false})
   k.caja('solid','#e0b21e',u-l/2-.01,v-d/2-.01,u+l/2+.01,v+d/2+.01,'suelo',corte-.02,{tapa:false})
   k.caja('cement','#a9a69e',u-l/2,v-d/2,u+l/2,v+d/2,corte,remate,{tapa:false})
   if(n){
    k.caja('solid',amarillo,u-1.4,v-.9,u+1.4,v+.9,'suelo',k.suelo(u,v,.2))
    for(const s of [-1,1])k.caja('solid','#1d1d1d',u+s*1.42-.06,v-.92,u+s*1.42+.06,v+.92,'suelo',k.suelo(u,v,.21))
    // Delineador de franjas amarillas y negras en la nariz de la isla.
    if(u===apoyos[0])for(let h=0;h<4;h++)k.caja('solid',h%2?'#1d1d1d':'#f2c21b',u-1.55,v-.25,u-1.5,v+.25,y+.3+h*.22,y+.52+h*.22,{tapa:false})
   }
  }
  if(tipo==='columna'){
   // Borde del parqueo bajo el centro: azules y, cada tercera, verde.
   const color=orden%3===2?'#6fae3a':'#4f7fc8'
   k.caja('solid',color,u-l/2,v-d/2,u+l/2,v+d/2,'suelo',remate,{tapa:false})
  }
  if(tipo==='columnaSur'){
   // Columnas grises del costado de Jumbo, con zócalo oscuro.
   k.caja('cement','#a6a49c',u-l/2,v-d/2,u+l/2,v+d/2,'suelo',remate,{tapa:false})
   if(n)k.caja('solid','#4d4b47',u-l/2-.01,v-d/2-.01,u+l/2+.01,v+d/2+.01,'suelo',k.suelo(u,v,.9),{tapa:false})
   // Señal de PARE hacia el oeste en la primera columna (pano U2p, rumbo 178).
   if(u===apoyos[0])k.rotulo('pare',u-l/2,v,-1,0,k.suelo(u,v,1.6),.62)
  }
 }
 yield
 // Muro del costado sur bajo la losa: blanco, zócalo gris y franja naranja
 // a 1 m. Es la cara de la plataforma de Jumbo; continúa al oeste como muro
 // de contención en paneles.
 for(let u=bocaOeste;u<bocaEste-.01;u+=(bocaEste-bocaOeste)/8){
  const w=(bocaEste-bocaOeste)/8
  pañoVariable(k,'solid','#e9e7e1',u,222.6,u+w,222.6,'suelo',uu=>pf.bajo(uu),N)
  k.paño('solid','#8d8b86',u,222.55,u+w,222.55,'suelo',k.suelo(u+w/2,222,.45),N)
  if(n)k.paño('solid','#e07b1f',u,222.54,u+w,222.54,k.suelo(u+w/2,222,.95),k.suelo(u+w/2,222,1.2),N)
 }
 // Andén del costado sur en losetas grises, continuo bajo la losa y al pie
 // del muro de contención hasta cerca de la avenida Ciudad de Cali.
 const paso=n===2?3:n?7.6:15.2
 for(let u=-50;u<bocaEste-.01;u+=paso){
  const w=Math.min(paso,bocaEste-u)
  k.losa('paving','#bdbab3',[[u,220.05],[u,222.5],[u+w-.03,222.5],[u+w-.03,220.05]],(uu,vv)=>k.suelo(uu,vv,.18))
 }
 for(let u=-50;u<bocaEste-.01;u+=7.6){
  const w=Math.min(7.6,bocaEste-u)
  k.caja('solid','#aaa79f',u,219.85,u+w-.02,220.05,'suelo',Math.max(k.suelo(u,220,.2),k.suelo(u+w,220,.2)),{tapa:true,lados:[1,1,0,0]})
 }
 yield
 // Accesos al sótano del centro desde el sentido norte (OSM 1054828967 y
 // 1054828968): boca oscura con dintel amarillo en la fachada y rampa.
 const rampas=[64.5,81.4]
 for(const u of rampas){
  const y=k.suelo(u,190)
  k.paño('solid','#1b1c1e',u-1.7,189.45,u+1.7,189.45,'suelo',y+2.4,Sur)
  k.paño('solid','#e3b622',u-1.9,189.42,u+1.9,189.42,y+2.4,y+2.75,Sur)
  if(n)k.losa('paint','#4a4a48',[[u-1.6,189.7],[u-1.6,203],[u+1.6,203],[u+1.6,189.7]],(uu,vv)=>k.suelo(uu,vv,.03))
 }
 const libre=u=>!rampas.some(r=>Math.abs(u-r)<2.1)
 if(n){
  // Bolardos amarillos con franja negra entre el parqueo y la calzada.
  for(let u=-8;u<bocaEste-1;u+=n===2?2.4:4.8){
   if(!libre(u))continue
   const y=k.suelo(u,202.9)
   k.caja('solid',amarillo,u-.08,202.82,u+.08,202.98,'suelo',y+.75,{tapa:true})
   k.caja('solid','#1d1d1d',u-.085,202.815,u+.085,202.985,y+.45,y+.58,{tapa:false})
   if(Math.round(u/2.4)%12===11)yield
  }
  yield
  // Chevrones amarillos y negros en el acceso al parqueo y bordillo amarillo.
  for(let i=0;i<8;i++){
   const u=-9+i*1.1
   k.losa('paint',i%2?'#1d1d1d':'#e9b81f',[[u,198],[u+.55,198],[u+1.35,203],[u+.8,203]],(uu,vv)=>k.suelo(uu,vv,.04))
  }
  for(let u=-9.4;u<bocaEste;u+=1.9){
   const b=Math.min(u+1.88,bocaEste)
   if(!libre(u)||!libre(b))continue
   k.caja('solid',amarillo,u,203.05,b,203.3,'suelo',Math.max(k.suelo(u,203,.18),k.suelo(b,203,.18)))
  }
  yield
  // Isla amarilla con cuadrícula antes de la boca oeste, en el separador.
  k.losa('paint','#e3b622',[[14,209.4],[bocaOeste-.6,209.4],[bocaOeste-.6,211.4],[14,211.4]],(uu,vv)=>k.suelo(uu,vv,.04))
  // Avisos «No Pase» en la cara exterior de la viga de la entrada del parqueo.
  for(const v of [184.2,188.4,192.6,196.8])k.rotulo('nopase',marquesina[0]-.3,v,-1,0,tm-espesorLosa-.55,.42)
 }
 // Aviso amarillo «Entrada sótano parqueo» en la viga de la boca este, sobre
 // el sentido norte.
 k.rotulo('sotano',bocaEste+.3,201,1,0,pf.bajo(bocaEste)-.43,.36)
 yield
 // Cubierta de lámina gris ondulada sobre postes blancos.
 const yc=u=>pf.top(u)+3.6
 for(let u=27;u<80;u+=n===2?6:12)for(const v of [186,218])
  k.caja('steel','#e9ebec',u-.1,v-.1,u+.1,v+.1,pf.top(u),yc(u),{tapa:false})
 const p=[k.P(25,185,yc(25)),k.P(80,185,yc(80)),k.P(80,219,yc(80)+.9),k.P(25,219,yc(25)+.9)]
 k.cara('steel','#9ea3a5',p,null,[0,1,-.03])
 k.cara('solid','#e4e5e2',p.map(q=>[q[0],q[1]-.05,q[2]]),null,[0,-1,.03])
 if(n)for(let u=25;u<80;u+=n===2?2:6)k.cara('solid','#fbfbfa',[k.P(u,185,yc(u)-.09),k.P(u+.12,185,yc(u+.12)-.09),k.P(u+.12,219,yc(u+.12)+.81),k.P(u,219,yc(u)+.81)],null,[0,-1,.03])
 yield
}

// Plataforma de Jumbo y McDonald's sobre el muro de contención (fotos de calle
// de marzo de 2025: muro alto de paneles desde la boca oeste, que baja hacia
// la avenida Ciudad de Cali, con reja negra encima frente a McDonald's).
// La superficie sigue el terreno más el alzado, así que no hay muros sueltos:
// el muro es el borde de la plataforma y la franja alta llega hasta Jumbo.
function* plataformaJumbo(k,n,pf){
 const paso=n===2?8:n?16:32
 const y=(u,v)=>pf.altura(...L(u,v))+alzado(pf,u,v)+.04
 const cortes=(a,b,extra)=>{
  const s=new Set(extra.filter(x=>x>a&&x<b))
  for(let x=a;x<b;x+=paso)s.add(x)
  s.add(b)
  return [...s].sort((p,q)=>p-q)
 }
 const us=cortes(rampaDesde,rampaHasta,[-36.6,-13,-7.1,13.5]),vs=cortes(222.6,plataformaSur,[226.6,238.7,240.7,250.9,286.1])
 for(let j=0;j<vs.length-1;j++){
  for(let i=0;i<us.length-1;i++){
   const u0=us[i],u1=us[i+1],v0=vs[j],v1=vs[j+1],cu=(u0+u1)/2,cv=(v0+v1)/2
   if(enMcDonalds(cu,cv)||enJumbo(cu,cv))continue
   if(Math.max(alzado(pf,u0,v0),alzado(pf,u1,v0),alzado(pf,u0,v1),alzado(pf,u1,v1))<.02)continue
   // Paseo de losetas junto al muro y asfalto del parqueo detrás.
   if(v0<226.5)k.losa('paving','#bdbab3',[[u0,v0],[u0,v1],[u1,v1],[u1,v0]],y)
   else k.losa('road','#9b9b98',[[u0,v0],[u0,v1],[u1,v1],[u1,v0]],y)
  }
  if(j%3===2)yield
 }
 // Demarcación del parqueo entre el muro y la galería de Jumbo.
 if(n===2)for(let v=258;v<342;v+=2.6)for(const [a,b] of [[-30,-25],[-5,0]])
  k.losa('paint','#ecebe4',[[a,v],[a,v+.12],[b,v+.12],[b,v]],(uu,vv)=>y(uu,vv)+.01)
 yield
 // Muro de contención en paneles de concreto, de la rampa a la boca oeste.
 const tope=u=>Math.max(pf.plaza(u),pf.altura(...L(u,222.9)))
 const panel=3
 for(let u=rampaDesde;u<bocaOeste-.01;u+=panel){
  const b=Math.min(u+panel,bocaOeste)
  if(tope(u)-k.suelo(u,222.6)<.05&&tope(b)-k.suelo(b,222.6)<.05)continue
  pañoVariable(k,'cement','#cfccc4',u,222.6,b,222.6,'suelo',uu=>tope(uu)+.04,N)
  // Remate del muro y juntas verticales y horizontales de los paneles.
  pañoVariable(k,'solid','#bdb9b0',u,222.54,b,222.54,uu=>tope(uu)-.12,uu=>tope(uu)+.08,N)
  if(n)k.paño('solid','#8f8c85',u,222.56,u+.05,222.56,'suelo',tope(u),N)
  if(n===2)for(let h=k.suelo(u,222.6,.7);h<Math.min(tope(u),tope(b))-.2;h+=.7)k.paño('solid','#b3b0a8',u,222.57,b,222.57,h,h+.03,N)
 }
 yield
 // Reja negra sobre el muro donde la caída pasa de 0,8 m.
 const alturaMuro=u=>tope(u)-k.suelo(u,222.6)
 for(let u=rampaDesde;u<rampaHasta;u+=6){
  const b=Math.min(u+6,rampaHasta)
  if(alturaMuro(u)<.8)continue
  for(const h of [.1,1.1])pañoVariable(k,'steel','#1d1f20',u,222.75,b,222.75,uu=>tope(uu)+h,uu=>tope(uu)+h+.06,N)
  if(n)for(let s=u+.3;s<b;s+=n===2?.6:1.8){
   const t=tope(s)
   k.cara('solid','#1d1f20',[k.P(s-.02,222.75,t),k.P(s+.02,222.75,t),k.P(s+.02,222.75,t+1.15),k.P(s-.02,222.75,t+1.15)],null,[0,0,-1])
  }
 }
 yield
 // Franja alta entre la losa y la cara norte de Jumbo, a la cota de la losa,
 // con su cara este de concreto y el antepecho de la boca este.
 const tramos=[[rampaHasta,bocaOeste],[bocaOeste,41.8],[41.8,66.8],[66.8,73.7],[73.7,bocaEste]]
 for(const [a,b] of tramos)
  k.losa('paving','#b9b5ac',[[a,222.6],[a,caraJumbo((a+b)/2)],[b,caraJumbo((a+b)/2)],[b,222.6]],uu=>pf.top(Math.max(uu,bocaOeste))+.02)
 pañoVariable(k,'cement','#c4c0b7',bocaEste,222.6,bocaEste,238.4,'suelo',()=>pf.top(bocaEste),E)
 k.caja('cement','#c4c0b7',bocaEste-1.2,222.6,bocaEste,238.4,pf.top(bocaEste)-.2,pf.top(bocaEste)+1.0)
 yield
 yield* mcDonalds(k,n,pf)
}

// McDonald's (OSM 403079498, dos pisos) sobre la plataforma: caja beige con
// el nombre hacia la calle 20, volumen gris con remate amarillo al oriente,
// banda de ventanas y puertas rojas.
function* mcDonalds(k,n,pf){
 const y0=pf.altura(...L(-22,245))+alzado(pf,-22,245)+.04,H=7.4
 let q=huellaMcDonalds
 const area=q.reduce((s,p,i)=>s+p[0]*q[(i+1)%q.length][1]-p[1]*q[(i+1)%q.length][0],0)
 if(area>0)q=[...q].reverse()
 for(let i=0;i<q.length;i++){
  const [u0,v0]=q[i],[u1,v1]=q[(i+1)%q.length],l=Math.hypot(u1-u0,v1-v0)
  if(l<.05)continue
  const nu=-(v1-v0)/l,nv=(u1-u0)/l
  k.paño('cement','#e7dfcd',u0,v0,u1,v1,'suelo',y0+H,[nu,nv])
  if(n&&l>4)k.paño('glass','#30393b',u0+nu*.05,v0+nv*.05,u1+nu*.05,v1+nv*.05,y0+3.1,y0+4.3,[nu,nv])
 }
 k.losa('cement','#bdb9b0',q,y0+H)
 // Volumen gris de lámina con remate amarillo sobre la entrada oriental.
 k.caja('solid','#8f9395',-13,240.5,-7.1,250.9,y0+H-.5,y0+H+1.4)
 k.caja('solid','#f2b705',-13.05,240.45,-7.05,250.95,y0+H+1.0,y0+H+1.4,{tapa:false})
 if(n)for(const [a,b] of [[-11.8,-9.6]])k.paño('solid','#c8202a',a,240.65,b,240.65,'suelo',y0+2.6,N)
 k.rotulo('mcdonalds',-24.8,238.66,0,-1,y0+5.3,1.1,'#3b3b3b')
 yield
}

export function* dibujar(b,t,n,d,altura,T,mats){
 if(!celdasHayuelos.includes(t.id))return
 materialMarca(mats,T)
 const k=taller(b,altura,T)
 const y0=altura(...L(20,20))
 if(t.id===celdaCentro){
  const casa=d[1].find(([id])=>id===predioHayuelos)
  if(!casa)return
  // Recorrer la huella con el interior a la izquierda en u,v.
  let q=casa[3].map(([x,z])=>local(x,z))
  const area=q.reduce((s,p,i)=>s+p[0]*q[(i+1)%q.length][1]-p[1]*q[(i+1)%q.length][0],0)
  if(area>0)q=q.reverse()
  yield* basamento(k,n,q,y0)
  yield* cubiertas(k,n,y0)
  yield* cine(k,n,y0)
  yield* frenteOeste(k,n,y0)
  yield* alaCali(k,n,y0)
  yield* cajasSur(k,n,y0)
  yield* frenteEste(k,n,y0)
  yield* frenteNorte(k,n,y0)
  yield* andenNorte(k,n)
  yield* parqueoEste(k,n)
  yield* esquinaYAcceso(k,n)
  yield* terrazaComidas(k,n,y0)
 }
 if(t.id===celdaPlaza){
  yield* plazaOeste(k,n)
  const pf=perfilLosa(altura)
  yield* losaCalle20(k,n,pf)
  yield* plataformaJumbo(k,n,pf)
 }
}
