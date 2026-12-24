// Estación de Usaquén del antiguo Ferrocarril del Nordeste y su tramo de
// corredor férreo en el separador de la Avenida Carrera 9. Huella de
// OpenStreetMap (way 39764633), ejes OSM 329398541 y 690557057, fotos de calle
// de febrero de 2025 y fotografías de Wikimedia Commons. Las medidas de
// alturas, vanos y aleros son interpretaciones del exterior.
const {hypot,floor,min,max,abs,sin,cos,PI,round}=Math

// Marco local de la estación: s hacia el norte a lo largo de la vía principal,
// d hacia la calzada oriental de la Novena. El eje coincide con la vía del juego.
const A=[856.58,-2227.56],B=[727.119,-2035]
const largoEje=hypot(A[0]-B[0],A[1]-B[1])
const al=[(A[0]-B[0])/largoEje,(A[1]-B[1])/largoEje],nor=[-al[1],al[0]]
// Origen: proyección de (780, -2090), centro aproximado de la huella, sobre el eje.
const tOrigen=(780-B[0])*al[0]+(-2090-B[1])*al[1]
export const origenEstacion=[B[0]+tOrigen*al[0],B[1]+tOrigen*al[1]]
export const predioEstacion=542743021
export const mundo=(s,d,O=origenEstacion,u=al,v=nor)=>[O[0]+s*u[0]+d*v[0],O[1]+s*u[1]+d*v[1]]
export const local=(x,z)=>{
 const dx=x-origenEstacion[0],dz=z-origenEstacion[1]
 return [dx*al[0]+dz*al[1],dx*nor[0]+dz*nor[1]]
}
export const celdaDe=(x,z)=>floor((x+128)/256)+'_'+floor((z+243)/256)

// Paso a nivel de la calle 106: dos calzadas de un sentido cruzan la vía.
const C106=[474.67,-1639.6]
const al106=[.548/hypot(.548,.8366),-.8366/hypot(.548,.8366)],nor106=[-al106[1],al106[0]]
export const mundo106=(s,d)=>mundo(s,d,C106,al106,nor106)
// Cruces sobre el eje (s) y ángulo de la calzada con la vía. s positivo al norte.
// La calzada sur va hacia el oriente y la norte hacia el occidente. Talanquera,
// señal derecha e izquierda se ubican en las franjas libres del separador (s,d).
export const cruces106=[
 {s:0,dir:[.9975,.0712],semi:3.6,lado:-1,talanquera:[-7,-3.2],senal:[-8.2,-4],izquierda:[4,-3.4]},
 {s:14.85,dir:[.9529,.3033],semi:3.6,lado:1,talanquera:[22.3,2.7],senal:[23.7,3.3],izquierda:[8.6,2.6]}
]
export const caseta106={s0:-16.5,s1:-11,d0:-5,d1:-2.6}

const blanco=0xf2efe6,verde=0x1f5a43,verdeClaro=0x2d6b52,vidrio=0x26302d,teja=0xb4643f
const madera=0x5b3a26,gris=0x9d9a92,cemento=0xb7b2a8,amarillo=0xc9a43b,rojo=0xa3262a

// Alturas sobre la cota de la estación.
const zocalo=.78,planta=4.0,alero=7.55,cumbrera=9.95
const bloque={s0:-4.3,s1:9.0,d0:9.1,d1:15.7}
const ala={s0:-11.0,s1:-4.3,d0:9.3,d1:15.5,alero:3.45,cumbrera:5.35}
const anexo={s0:13.3,s1:18.1,d0:9.7,d1:14.3,alero:2.85,cumbrera:4.25}
const corredorOeste=[bloque.s0-.35,bloque.s1+.2]
export const cotasSuelo={anden:.2,corredor:.19,sendero:.185,tierra:.172}
// Posiciones de ménsulas y pies derechos a lo largo de un corredor.
function piesCorredor(sA,sB){
 const huecos=max(1,round((sB-sA-.9)/2.6)),paso=(sB-sA-.9)/huecos,lista=[]
 for(let i=0;i<=huecos;i++)lista.push(sA+.45+i*paso)
 return lista
}

// Distancia de la calzada occidental al eje (medida en los sectores 3_-7 y 3_-8).
const calzadaOeste=[[-60,10.3],[-50,10.5],[-40,10.8],[-30,10.5],[-20,10.3],[-10,10],[0,10],[10,9.8],
 [20,9.5],[30,9.5],[40,9.8],[50,10],[60,10.3],[70,10.5],[80,10.5],[90,10.8],[100,11],[110,11.3],[120,11.5]]
export function dBaranda(s){
 let i=0
 while(i<calzadaOeste.length-2&&s>calzadaOeste[i+1][0])i++
 const [a,p]=calzadaOeste[i],[b,q]=calzadaOeste[i+1],t=min(1,max(0,(s-a)/(b-a)))
 return -(p+(q-p)*t-5.75)
}
export const tramoBaranda=[-60,120],pasoSendero=[-33.5,-27.5]
// Vía principal tal como la dibuja el juego (vértices en el marco local):
// se aparta hasta 0,68 m del marco y gira hacia el oriente al sur de la calle 110.
const ejeJuego=[[-179.162,8.766],[-75.148,0],[-67.051,-.683],[156.885,0],[230.875,-2.244]]
export function dEje(s){
 let i=0
 while(i<ejeJuego.length-2&&s>ejeJuego[i+1][0])i++
 const [a,p]=ejeJuego[i],[b,q]=ejeJuego[i+1]
 return p+(q-p)*(s-a)/(b-a)
}
// Apartadero entre la vía principal y el andén. Se une a la principal en los extremos.
export const apartadero={s0:-100,s1:148,d:4.2,transicion:26}
export function desvioApartadero(s){
 const {s0,s1,d,transicion}=apartadero
 const t=min(1,max(0,(s-s0)/transicion),max(0,(s1-s)/transicion))
 return d*t*t*(3-2*t)
}
export const dApartadero=s=>dEje(s)+desvioApartadero(s)

// --- Materiales -------------------------------------------------------------
const tono=(rgb,t)=>{
 const f=s=>max(0,min(255,round(((rgb>>s)&255)*t)))
 return (f(16)<<16)|(f(8)<<8)|f(0)
}
const azar=(a,b=0)=>((Math.imul(a+7919,1597334677)^Math.imul(b+104729,3812015801))>>>0)/4294967296
function* textura(T,size,pintar){
 const data=new Uint8Array(size*size*4)
 for(let j=0;j<size;j++){
  for(let i=0;i<size;i++){
   const a=(j*size+i)*4,q=pintar(i,j)
   data[a]=q>>16;data[a+1]=(q>>8)&255;data[a+2]=q&255;data[a+3]=255
  }
  if(j%32===31)yield
 }
 const t=new T.DataTexture(data,size,size)
 t.colorSpace=T.SRGBColorSpace
 t.wrapS=t.wrapT=T.RepeatWrapping
 t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter
 t.generateMipmaps=true;t.anisotropy=4;t.needsUpdate=true
 return t
}
// Fila del atlas de rótulos: [texto, subtítulo, fondo, tinta, fuente].
export const rotulos=[
 ['F.C. del NORDESTE','','#f4f1e8','#1f4d3b'],
 ['USAQUEN','','#9b2328','#fbf3e4'],
 ['USAQUEN','','#f4f1e8','#1f5a43'],
 ['USAQUEN','','#f1eee6','#1f5a43'],
 ['TIQUETES AQUÍ','','#e7c43c','#2a2417'],
 ['TREN TURÍSTICO','BIENVENIDOS','#1f5a43','#f6f2e6'],
 ['PARE','','#b3202a','#ffffff']
]
const filaAtlas=128,altoAtlas=1024
function* crearMateriales(T,mats){
 if(mats.tejaEstacionUsaquen)return
 const material=(map,o={})=>new T.MeshPhongMaterial({map,vertexColors:true,specular:0x1c1814,shininess:10,side:T.DoubleSide,...o})
 const nuevos={}
 nuevos.tejaEstacionUsaquen=material(yield* textura(T,128,(x,y)=>{
  const canal=(x%16)/16,hilada=y>>5,remate=y%32
  const curva=.76+.3*sin(PI*canal)+.1*cos((canal-.24)*2*PI)
  return tono(0xc98a68,curva*(remate===0?.62:remate<3?1.12:1)*(1+.2*(azar(x>>4,hilada)-.5)+.05*(azar(x,y)-.5)))
 }))
 yield
 // Pañete con la textura suave de la cal y el balasto de piedra triturada.
 nuevos.pañeteEstacionUsaquen=material(yield* textura(T,64,(x,y)=>
  tono(0xffffff,.965+.03*azar(x>>3,y>>3)+.012*azar(x>>1,y>>1))))
 yield
 nuevos.balastoEstacionUsaquen=material(yield* textura(T,64,(x,y)=>{
  const piedra=azar(x>>2,y>>2),borde=(x%4===0||y%4===0)?.78:1
  return tono([0x8f877c,0x7d756b,0xa29a8f,0x6e675f][floor(piedra*4)],borde*(.9+.2*azar(x,y)))
 }),{shininess:4})
 if(typeof document!=='undefined'){
  yield
  const canvas=document.createElement('canvas')
  canvas.width=1024;canvas.height=altoAtlas
  const g=canvas.getContext('2d')
  if(g){
   g.textAlign='center';g.textBaseline='middle'
   for(const [i,[texto,sub,fondo,tinta]] of rotulos.entries()){
    const y=i*filaAtlas
    if(texto==='PARE'){
     // Octágono con borde blanco. Fuera del contorno queda transparente.
     const r=60,cx=64,cy=y+64
     const octo=rr=>{g.beginPath();for(let k=0;k<8;k++){const a=PI/8+k*PI/4;g.lineTo(cx+rr*cos(a),cy+rr*sin(a))}g.closePath()}
     g.fillStyle='#ffffff';octo(r);g.fill()
     g.fillStyle=fondo;octo(r-6);g.fill()
     g.fillStyle=tinta;g.font='bold 34px Arial, Helvetica, sans-serif'
     g.fillText(texto,cx,cy+2,104)
     continue
    }
    // Las letras pintadas sobre el pañete (fila 3) quedan sin fondo.
    if(i!==3){g.fillStyle=fondo;g.fillRect(0,y,1024,filaAtlas)}
    g.fillStyle=tinta
    if(i===0){
     // «del» en minúsculas y menor, como en el rótulo del frente.
     g.font='bold 76px Arial, Helvetica, sans-serif'
     const a='F.C. ',b='del ',c='NORDESTE'
     g.font='bold 76px Arial, Helvetica, sans-serif'
     const wa=g.measureText(a).width,wc=g.measureText(c).width
     g.font='bold 46px Arial, Helvetica, sans-serif'
     const wb=g.measureText(b).width
     let x=512-(wa+wb+wc)/2
     g.textAlign='left'
     g.font='bold 76px Arial, Helvetica, sans-serif';g.fillText(a,x,y+68);x+=wa
     g.font='bold 46px Arial, Helvetica, sans-serif';g.fillText(b,x,y+76);x+=wb
     g.font='bold 76px Arial, Helvetica, sans-serif';g.fillText(c,x,y+68)
     g.textAlign='center'
    }else{
     g.font=(sub?'bold 58px':'bold 84px')+' Arial, Helvetica, sans-serif'
     g.fillText(texto,512,y+(sub?44:68),980)
     if(sub){g.font='bold 44px Arial, Helvetica, sans-serif';g.fillText(sub,512,y+98,900)}
    }
    if(i===0||i===2){
     g.strokeStyle='#1f5a43';g.lineWidth=10;g.strokeRect(5,y+5,1014,filaAtlas-10)
    }
    if(i%3===2)yield
   }
   const map=new T.CanvasTexture(canvas)
   map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
   nuevos.rotulosEstacionUsaquen=material(map,{alphaTest:.4,emissive:0x1d1b17})
  }
 }
 Object.assign(mats,nuevos)
}
const pendientes=new WeakMap()
function* prepararMateriales(T,mats){
 if(!T||!mats||mats.tejaEstacionUsaquen)return
 let pasos=pendientes.get(mats)
 if(!pasos){pasos=crearMateriales(T,mats);pendientes.set(mats,pasos)}
 while(!pasos.next().done)yield
 pendientes.delete(mats)
}
// Coordenadas UV de una fila del atlas (CanvasTexture invierte la vertical).
export function uvRotulo(i,u0=0,u1=1){
 const arriba=1-i*filaAtlas/altoAtlas,abajo=arriba-filaAtlas/altoAtlas
 return [u0,abajo,u1,abajo,u1,arriba,u0,arriba]
}

// --- Geometría ---------------------------------------------------------------
// Cara orientada: si la normal no apunta hacia «fuera», se invierte el orden.
function constructor(b,altura,mundoLocal){
 const tmp=[0,0,0]
 function cara(m,pts,c,uv,fuera){
  const [a,p,q]=pts
  const ux=p[0]-a[0],uy=p[1]-a[1],uz=p[2]-a[2],vx=q[0]-a[0],vy=q[1]-a[1],vz=q[2]-a[2]
  const nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx
  if(nx*nx+ny*ny+nz*nz<1e-12)return
  if(fuera&&nx*fuera[0]+ny*fuera[1]+nz*fuera[2]<0){
   pts=pts.slice().reverse()
   if(uv){const r=[];for(let k=uv.length-2;k>=0;k-=2)r.push(uv[k],uv[k+1]);uv=r}
  }
  b.face(m,pts,c,uv??(pts.length===4?[0,0,1,0,1,1,0,1]:[0,0,1,0,1,1]))
 }
 // Punto a cota fija (base + Y) o apoyado en el relieve (Y relativo).
 const P=(s,d,Y,base)=>{
  const [x,z]=mundoLocal(s,d)
  return [x,base===undefined?Y:base+Y-altura(x,z),z]
 }
 // Dirección «fuera» en mundo a partir de una dirección local (ds,dd,dy).
 const fuera=(ds,dd,dy=0)=>{
  const [x0,z0]=mundoLocal(0,0),[x1,z1]=mundoLocal(ds,dd)
  return [x1-x0,dy,z1-z0]
 }
 // Prisma alineado con el marco local.
 function prisma(s0,s1,d0,d1,Y0,Y1,c,m,base,{tapa=true,fondo=false,uv=1.6}={}){
  if(s1-s0<.005||d1-d0<.005||Y1-Y0<.005)return
  const Q=(s,d,Y)=>P(s,d,Y,base)
  const lado=(a,e,Ya,Yb)=>[a/uv,Ya/uv,e/uv,Ya/uv,e/uv,Yb/uv,a/uv,Yb/uv]
  cara(m,[Q(s0,d1,Y0),Q(s1,d1,Y0),Q(s1,d1,Y1),Q(s0,d1,Y1)],c,lado(s0,s1,Y0,Y1),fuera(0,1))
  cara(m,[Q(s1,d0,Y0),Q(s0,d0,Y0),Q(s0,d0,Y1),Q(s1,d0,Y1)],c,lado(s0,s1,Y0,Y1),fuera(0,-1))
  cara(m,[Q(s1,d1,Y0),Q(s1,d0,Y0),Q(s1,d0,Y1),Q(s1,d1,Y1)],c,lado(d0,d1,Y0,Y1),fuera(1,0))
  cara(m,[Q(s0,d0,Y0),Q(s0,d1,Y0),Q(s0,d1,Y1),Q(s0,d0,Y1)],c,lado(d0,d1,Y0,Y1),fuera(-1,0))
  if(tapa)cara(m,[Q(s0,d0,Y1),Q(s1,d0,Y1),Q(s1,d1,Y1),Q(s0,d1,Y1)],c,lado(s0,s1,d0,d1),[0,1,0])
  if(fondo)cara(m,[Q(s0,d0,Y0),Q(s0,d1,Y0),Q(s1,d1,Y0),Q(s1,d0,Y0)],c,null,[0,-1,0])
 }
 // Losa horizontal sobre el relieve.
 function losa(s0,s1,d0,d1,y,c,m='paving',rep=1.2){
  cara(m,[P(s0,d0,y),P(s1,d0,y),P(s1,d1,y),P(s0,d1,y)],c,[s0/rep,d0/rep,s1/rep,d0/rep,s1/rep,d1/rep,s0/rep,d1/rep],[0,1,0])
 }
 return {cara,P,fuera,prisma,losa}
}

// Muro de un volumen. o: origen en planta, u: dirección de lectura vista desde fuera.
function muro(o,u,largo){
 return {o,u,largo,out:[-u[1],u[0]]}
}
// Paños y piezas sobre un muro (t a lo largo, Y altura, e saliente).
function sobreMuro(k,W,base){
 const sd=(t,e)=>[W.o[0]+t*W.u[0]+e*W.out[0],W.o[1]+t*W.u[1]+e*W.out[1]]
 const Q=(t,Y,e)=>{const [s,d]=sd(t,e);return k.P(s,d,Y,base)}
 const hacia=k.fuera(W.out[0],W.out[1])
 function paño(t0,t1,Y0,Y1,e,c,m='solid',uv=null){
  if(t1-t0<.004||Y1-Y0<.004)return
  k.cara(m,[Q(t0,Y0,e),Q(t1,Y0,e),Q(t1,Y1,e),Q(t0,Y1,e)],c,uv??[t0/1.4,Y0/1.4,t1/1.4,Y0/1.4,t1/1.4,Y1/1.4,t0/1.4,Y1/1.4],hacia)
 }
 // Pieza saliente: prisma entre e0 y e1 hacia fuera.
 function pieza(t0,t1,Y0,Y1,e0,e1,c,m='solid'){
  const [a0,b0]=sd(t0,e0),[a1,b1]=sd(t1,e1)
  k.prisma(min(a0,a1),max(a0,a1),min(b0,b1),max(b0,b1),Y0,Y1,c,m,base)
 }
 return {paño,pieza,Q,sd,hacia}
}

// Ventana de guillotina con marco verde, retícula de cuarterones y alféizar.
function ventana(M,t,Y,w,h,n,{flores=false,puerta=false}={}){
 const a=t-w/2,e=t+w/2
 M.paño(a,e,Y,Y+h,.012,puerta?0x24392f:vidrio,'solid')
 if(!n)return
 const marco=.13
 M.pieza(a-marco,a,Y-.02,Y+h+marco,0,.07,verde)
 M.pieza(e,e+marco,Y-.02,Y+h+marco,0,.07,verde)
 M.pieza(a,e,Y+h,Y+h+marco,0,.07,verde)
 if(!puerta)M.pieza(a-marco-.05,e+marco+.05,Y-.1,Y,0,.12,verde)
 if(n<2)return
 if(puerta){
  // Tableros de la puerta de dos hojas.
  M.pieza(t-.025,t+.025,Y,Y+h,.012,.05,0x173026)
  for(const [p,q] of [[a+.12,t-.12],[t+.12,e-.12]]){
   M.pieza(p,q,Y+.25,Y+h*.42,.012,.04,0x2d4a3d)
   M.pieza(p,q,Y+h*.5,Y+h-.18,.012,.04,0x2d4a3d)
  }
  return
 }
 const columnas=w>1?3:2,filas=h>1.5?4:3
 for(let i=1;i<columnas;i++){const x=a+w*i/columnas;M.pieza(x-.022,x+.022,Y,Y+h,.012,.045,verde)}
 for(let j=1;j<filas;j++){const y=Y+h*j/filas;M.pieza(a,e,y-.022,y+.022,.012,.045,verde)}
 if(flores){
  M.pieza(a+.05,e-.05,Y-.08,Y+.14,.1,.34,0xa0532f)
  for(let i=0;i<5;i++)M.pieza(a+.12+i*(w-.3)/4-.06,a+.12+i*(w-.3)/4+.06,Y+.14,Y+.27,.16,.3,i%2?0xc8323b:0x3e6b34)
 }
}
// Recuadro verde de molduras finas sobre el pañete de la planta baja.
function recuadro(M,t0,t1,Y0,Y1){
 const g=.075
 M.pieza(t0,t1,Y0,Y0+g,0,.03,verde);M.pieza(t0,t1,Y1-g,Y1,0,.03,verde)
 M.pieza(t0,t0+g,Y0+g,Y1-g,0,.03,verde);M.pieza(t1-g,t1,Y0+g,Y1-g,0,.03,verde)
}
// Esquinales verdes alternos en las aristas del muro.
function esquinales(M,largo,Y0,Y1,n){
 if(!n)return
 const paso=.42
 for(let y=Y0,i=0;y<Y1-.05;y+=paso,i++){
  const ancho=i%2?.34:.56,top=min(Y1,y+paso-.06)
  M.pieza(0,ancho,y,top,0,.045,verde)
  M.pieza(largo-ancho,largo,y,top,0,.045,verde)
 }
}

// Cubierta a dos aguas con cumbrera paralela a s.
function cubiertaS(k,base,{s0,s1,d0,d1},Yalero,Ycumbre,vuelo,vueloHastial,n,m){
 const dc=(d0+d1)/2,S0=s0-vueloHastial,S1=s1+vueloHastial
 const pend=(Ycumbre-Yalero)/(dc-d0)
 const Ye=Yalero-vuelo*pend
 const D0=d0-vuelo,D1=d1+vuelo
 const ancho=hypot(dc-D0,Ycumbre-Ye)
 const uv=[S0/1.85,0,S1/1.85,0,S1/1.85,ancho/1.18,S0/1.85,ancho/1.18]
 k.cara(m,[k.P(S0,D1,Ye,base),k.P(S1,D1,Ye,base),k.P(S1,dc,Ycumbre,base),k.P(S0,dc,Ycumbre,base)],teja,uv,[0,1,0])
 k.cara(m,[k.P(S1,D0,Ye,base),k.P(S0,D0,Ye,base),k.P(S0,dc,Ycumbre,base),k.P(S1,dc,Ycumbre,base)],tono(teja,.9),uv,[0,1,0])
 // Cara inferior del vuelo y cumbrera.
 k.cara('solid',[k.P(S0,D1,Ye-.05,base),k.P(S0,dc,Ycumbre-.05,base),k.P(S1,dc,Ycumbre-.05,base),k.P(S1,D1,Ye-.05,base)],0xe7e1d4,null,[0,-1,0])
 k.cara('solid',[k.P(S1,D0,Ye-.05,base),k.P(S1,dc,Ycumbre-.05,base),k.P(S0,dc,Ycumbre-.05,base),k.P(S0,D0,Ye-.05,base)],0xe7e1d4,null,[0,-1,0])
 if(n)k.prisma(S0,S1,dc-.11,dc+.11,Ycumbre-.02,Ycumbre+.13,tono(teja,.78),'solid',base)
 if(!n)return
 // Tapacanes verdes en aleros y hastiales.
 k.prisma(S0,S1,D1-.06,D1+.04,Ye-.24,Ye+.02,verde,'solid',base,{tapa:false})
 k.prisma(S0,S1,D0-.04,D0+.06,Ye-.24,Ye+.02,verde,'solid',base,{tapa:false})
 for(const s of [S0,S1]){
  const signo=s===S0?-1:1
  for(const [da,db] of [[D0,dc],[D1,dc]]){
   const pasos=6
   for(let i=0;i<pasos;i++){
    const t0=i/pasos,t1=(i+1)/pasos
    const dA=da+(db-da)*t0,dB=da+(db-da)*t1,yA=Ye+(Ycumbre-Ye)*t0,yB=Ye+(Ycumbre-Ye)*t1
    k.cara('solid',[k.P(s,dA,yA-.26,base),k.P(s,dB,yB-.26,base),k.P(s,dB,yB+.03,base),k.P(s,dA,yA+.03,base)],verde,null,k.fuera(signo,0))
   }
  }
 }
}
// Hastial triangular sobre el muro de un extremo.
function hastial(k,base,s,d0,d1,Y0,Y1,signo,c){
 const dc=(d0+d1)/2
 k.cara('pañete',[k.P(s,d0,Y0,base),k.P(s,d1,Y0,base),k.P(s,dc,Y1,base)],c,[d0/1.4,Y0/1.4,d1/1.4,Y0/1.4,dc/1.4,Y1/1.4],k.fuera(signo,0))
}

// Rótulo del atlas sobre un muro.
function rotulo(M,mats,i,t,Y,w,h,e){
 if(!mats?.rotulosEstacionUsaquen)return
 M.paño(t-w/2,t+w/2,Y,Y+h,e,0xffffff,'rotulosEstacionUsaquen',uvRotulo(i))
}

// --- Estación ----------------------------------------------------------------
function* estacion(b,n,altura,mats){
 const k=constructor(b,altura,(s,d)=>mundo(s,d))
 const [cx,cz]=mundo(5,12.4)
 const base=altura(cx,cz)
 const pañete=mats?.pañeteEstacionUsaquen?'pañeteEstacionUsaquen':'solid'
 const tejas=mats?.tejaEstacionUsaquen?'tejaEstacionUsaquen':'solid'
 const kk={...k,cara:(m,...r)=>k.cara(m==='pañete'?pañete:m,...r)}
 const {s0,s1,d0,d1}=bloque
 const largo=s1-s0,ancho=d1-d0
 const muros={
  este:muro([s0,d1],[1,0],largo),oeste:muro([s1,d0],[-1,0],largo),
  norte:muro([s1,d1],[0,-1],ancho),sur:muro([s0,d0],[0,1],ancho)
 }
 // Volumen de dos plantas: zócalo verde, pañete blanco y cornisa.
 for(const [nombre,W] of Object.entries(muros)){
  const M=sobreMuro(kk,W,base)
  M.paño(0,W.largo,-.6,zocalo,0,verde)
  M.paño(0,W.largo,zocalo,alero,0,blanco,pañete)
  if(n)M.pieza(-.05,W.largo+.05,zocalo-.06,zocalo+.04,0,.06,verdeClaro)
  if(n)M.pieza(0,W.largo,planta-.12,planta+.05,0,.08,verde)
  esquinales(M,W.largo,zocalo,alero-.1,n)
  yield
  if(nombre==='este'){
   // Tres vanos altos, el central bajo el frontón; puertas y ventanas en la planta baja.
   const c=largo/2
   for(const t of [c-4.05,c,c+4.05])ventana(M,t,5.0,t===c?1.12:1.22,1.78,n,{flores:n===2})
   ventana(M,c-4.05,.95,1.42,2.45,n,{puerta:true})
   ventana(M,c,1.25,1.25,1.8,n)
   ventana(M,c+4.05,.95,1.42,2.45,n,{puerta:true})
   if(n){
    for(const t of [c-2.05,c+2.05,c-5.8,c+5.8])M.pieza(t-.22,t+.22,zocalo,planta-.15,0,.04,verde)
    for(const [p,q] of [[c-1.62,c-.95],[c+.95,c+1.62],[c-3.3,c-2.45],[c+2.45,c+3.3]])recuadro(M,p,q,1.25,2.95)
   }
   rotulo(M,mats,0,c,4.28,3.5,.44,.13)
   if(n){
    M.pieza(c-1.95,c+1.95,4.18,4.28,0,.16,verde)
    M.pieza(c-1.95,c-1.75,4.18,4.95,0,.18,verde);M.pieza(c+1.75,c+1.95,4.18,4.95,0,.18,verde)
    M.pieza(c-1.95,c+1.95,4.72,4.82,0,.16,verde)
   }
   if(n===2){
    // Bandera de Colombia en asta inclinada desde el vano central: amarillo
    // en la mitad superior, azul y rojo en cuartos.
    const raiz=M.Q(c-.5,5.55,.12),punta=M.Q(c-.95,6.5,.95)
    b.rod('steel',0x6b6b66,raiz,punta,.02,.02,5)
    const ux=raiz[0]-punta[0],uz=raiz[2]-punta[2],l=hypot(ux,uz),largoB=.9
    const fin=[punta[0]+ux/l*largoB,punta[1],punta[2]+uz/l*largoB]
    let y=0
    for(const [alto,color] of [[.3,0xf3cb1d],[.15,0x1f3f8e],[.15,0xc8202c]]){
     k.cara('solid',[[punta[0],punta[1]-y-alto,punta[2]],[fin[0],fin[1]-y-alto,fin[2]],[fin[0],fin[1]-y,fin[2]],[punta[0],punta[1]-y,punta[2]]],color,null,[-uz,0,ux])
     y+=alto
    }
   }
  }else if(nombre==='oeste'){
   const c=largo/2
   for(const t of [c-4.05,c,c+4.05])ventana(M,t,5.0,1.2,1.78,n,{flores:n===2})
   for(const t of [c-4.6,c+1.3])ventana(M,t,.95,1.42,2.45,n,{puerta:true})
   for(const t of [c-1.6,c+4.4])ventana(M,t,1.25,1.2,1.75,n)
   if(n===2)for(const t of [c-2.9,c+2.9]){
    // Carteleras del andén.
    M.pieza(t-.55,t+.55,1.35,2.25,0,.05,0x3b2b20)
    M.pieza(t-.47,t+.47,1.43,2.17,.05,.06,0xe8e0cc)
   }
  }else{
   const c=W.largo/2
   ventana(M,c,5.05,1.15,1.72,n,{flores:n===2})
   if(nombre==='norte'){
    ventana(M,W.largo-1.65,1.15,1.05,1.65,n)
    rotulo(M,mats,3,c-.9,2.55,3.3,.62,.02)
   }else ventana(M,c,1.15,1.05,1.65,n)
  }
  yield
 }
 // Hastiales y cubierta principal.
 hastial(kk,base,s1,d0,d1,alero,cumbrera,1,blanco)
 hastial(kk,base,s0,d0,d1,alero,cumbrera,-1,blanco)
 cubiertaS(k,base,bloque,alero,cumbrera,.62,.5,n,tejas)
 yield
 // Frontón sobre el vano central del frente oriental.
 const c=(s0+s1)/2,mf=1.85,Ycf=9.05
 const pend=(cumbrera-alero)/((d1-d0)/2)
 const dValle=y=>(d0+d1)/2+(cumbrera-y)/pend
 k.cara(pañete,[k.P(c-mf+.25,d1,alero,base),k.P(c+mf-.25,d1,alero,base),k.P(c,d1,Ycf-.2,base)],blanco,[0,0,1,0,.5,.6],k.fuera(0,1))
 for(const lado of [-1,1]){
  const se=c+lado*(mf+.25)
  const pts=[k.P(c,dValle(Ycf),Ycf,base),k.P(c,d1+.68,Ycf,base),k.P(se,d1+.68,alero-.18,base),k.P(se,dValle(alero-.18),alero-.18,base)]
  k.cara(tejas,pts,lado<0?teja:tono(teja,.9),[0,0,1.4,0,1.4,1.6,0,1.6],[0,1,0])
  if(n)for(let i=0;i<4;i++){
   const t0=i/4,t1=(i+1)/4,sA=c+(se-c)*t0,sB=c+(se-c)*t1,yA=Ycf+(alero-.18-Ycf)*t0,yB=Ycf+(alero-.18-Ycf)*t1
   k.cara('solid',[k.P(sA,d1+.7,yA-.24,base),k.P(sB,d1+.7,yB-.24,base),k.P(sB,d1+.7,yB+.03,base),k.P(sA,d1+.7,yA+.03,base)],verde,null,k.fuera(0,1))
  }
 }
 if(n)k.prisma(c-.1,c+.1,dValle(Ycf)-.1,d1+.68,Ycf-.02,Ycf+.12,tono(teja,.78),'solid',base)
 yield
 // Corredores cubiertos con alero de teja: oeste sobre el andén y oriente hacia la Novena.
 const corredor=(dPared,dBorde,sA,sB)=>{
  const signo=dBorde>dPared?1:-1,Ypared=planta+.02,Yborde=3.12
  const pts=[k.P(sA,dPared,Ypared,base),k.P(sB,dPared,Ypared,base),k.P(sB,dBorde,Yborde,base),k.P(sA,dBorde,Yborde,base)]
  const ancho=hypot(dBorde-dPared,Ypared-Yborde)
  k.cara(tejas,pts,signo>0?teja:tono(teja,.92),[sA/1.85,ancho/1.18,sB/1.85,ancho/1.18,sB/1.85,0,sA/1.85,0],[0,1,0])
  k.cara('solid',[k.P(sA,dPared,Ypared-.07,base),k.P(sA,dBorde,Yborde-.07,base),k.P(sB,dBorde,Yborde-.07,base),k.P(sB,dPared,Ypared-.07,base)],0xe9e3d6,null,[0,-1,0])
  if(!n)return
  k.prisma(sA,sB,dBorde-.05,dBorde+.05,Yborde-.24,Yborde+.03,verde,'solid',base,{tapa:false})
  for(const s of [sA,sB]){
   const sg=s===sA?-1:1
   k.cara('solid',[k.P(s,dPared,Ypared-.26,base),k.P(s,dBorde,Yborde-.26,base),k.P(s,dBorde,Yborde+.03,base),k.P(s,dPared,Ypared+.03,base)],verde,null,k.fuera(sg,0))
  }
  // Ménsulas diagonales hacia la Novena; pies derechos con tornapuntas en el andén.
  for(const s of piesCorredor(sA,sB)){
   if(signo>0){
    if(n===2)b.rod('solid',verde,k.P(s,dPared+.05,planta-1.3,base),k.P(s,dBorde-.25,Yborde-.12,base),.055,.055,4)
    continue
   }
   const pie=dBorde+.3
   k.prisma(s-.09,s+.09,pie-.09,pie+.09,0,Yborde-.08,verde,'solid',base)
   if(n===2){
    b.rod('solid',verde,k.P(s,pie,Yborde-.85,base),k.P(s,pie+.75,Yborde-.1,base),.04,.04,4)
    b.rod('solid',verde,k.P(s,dPared+.05,planta-1.2,base),k.P(s,pie+.1,Yborde-.1,base),.045,.045,4)
   }
  }
 }
 corredor(d0,d0-2.8,...corredorOeste)
 corredor(d1,d1+2.15,s0-.15,s1+.35)
 if(mats?.rotulosEstacionUsaquen&&n){
  // Letrero rojo colgado bajo el alero oriental y tablero blanco sobre el andén.
  const Me=sobreMuro(kk,muro([s0,d1+2.18],[1,0],largo),base)
  Me.paño(c-s0-1.35,c-s0+1.35,2.5,2.98,0,0xffffff,'rotulosEstacionUsaquen',uvRotulo(1))
  Me.pieza(c-s0-1.42,c-s0+1.42,2.45,2.5,-.03,.03,0x5d1b1b)
  const Mo=sobreMuro(kk,muro([s1,d0-1.6],[-1,0],largo),base)
  const co=s1-c
  Mo.paño(co-1.2,co+1.2,3.72,4.25,0,0xffffff,'rotulosEstacionUsaquen',uvRotulo(2))
  Mo.pieza(co-1.28,co-1.16,3.45,4.33,-.12,0,verde);Mo.pieza(co+1.16,co+1.28,3.45,4.33,-.12,0,verde)
  Mo.pieza(co-1.28,co+1.28,4.25,4.36,-.12,0,verde)
 }
 yield
 // Ala sur de una planta, con hastial hacia la calle 110.
 {
  const {s0:a0,s1:a1,d0:e0,d1:e1,alero:ya,cumbrera:yc}=ala
  const W={
   este:muro([a0,e1],[1,0],a1-a0),oeste:muro([a1,e0],[-1,0],a1-a0),sur:muro([a0,e0],[0,1],e1-e0)
  }
  for(const [nombre,w] of Object.entries(W)){
   const M=sobreMuro(kk,w,base)
   M.paño(0,w.largo,-.6,zocalo,0,verde)
   M.paño(0,w.largo,zocalo,ya,0,blanco,pañete)
   esquinales(M,w.largo,zocalo,ya-.08,n)
   if(n){
    // Recuadros verdes del pañete.
    for(let t=.9;t<w.largo-.9;t+=1.65){
     const libre=nombre==='sur'?abs(t+.57-w.largo*.3)>1.1:nombre==='este'?abs(t+.57-1.7)>1.2&&abs(t+.57-4.6)>1.0:abs(t+.57-3.3)>1.2
     if(libre)recuadro(M,t,t+1.15,1.2,2.55)
    }
   }
   if(nombre==='sur'){
    ventana(M,w.largo*.3,1.1,1.0,1.6,n)
    rotulo(M,mats,3,w.largo/2,ya+.35,3.0,.56,.02)
   }else if(nombre==='este'){
    ventana(M,1.7,.95,1.35,2.35,n,{puerta:true})
    ventana(M,4.6,1.15,1.05,1.6,n)
   }else ventana(M,3.3,.95,1.35,2.35,n,{puerta:true})
   yield
  }
  hastial(kk,base,a0,e0,e1,ya,yc,-1,blanco)
  cubiertaS(k,base,{s0:a0,s1:a1-.05,d0:e0,d1:e1},ya,yc,.55,.45,n,tejas)
 }
 yield
 // Anexo norte, con la cumbrera perpendicular a la vía y puerta hacia el andén.
 {
  const {s0:a0,s1:a1,d0:e0,d1:e1,alero:ya,cumbrera:yc}=anexo
  const W={oeste:muro([a1,e0],[-1,0],a1-a0),este:muro([a0,e1],[1,0],a1-a0),norte:muro([a1,e1],[0,-1],e1-e0),sur:muro([a0,e0],[0,1],e1-e0)}
  for(const [nombre,w] of Object.entries(W)){
   const M=sobreMuro(kk,w,base)
   M.paño(0,w.largo,-.6,.55,0,verde)
   M.paño(0,w.largo,.55,ya,0,blanco,pañete)
   if(n)M.pieza(-.03,w.largo+.03,ya-.22,ya,0,.05,verde)
   esquinales(M,w.largo,.55,ya-.25,n)
   if(nombre==='oeste')ventana(M,w.largo/2,.1,1.5,2.25,n,{puerta:true})
   if(nombre==='este')ventana(M,w.largo/2,1.1,1.0,1.2,n)
   if(n===2&&(nombre==='oeste'||nombre==='norte'))for(let t=.6;t<w.largo-.4;t+=.8){
    if(nombre==='oeste'&&abs(t-w.largo/2)<1.1)continue
    M.pieza(t-.15,t+.15,1.75,2.0,.02,.28,0x9e5531)
    M.pieza(t-.13,t+.13,2.0,2.14,.04,.26,t%1.6<.8?0xc8323b:0x3f6c33)
   }
  }
  // Hastiales al oeste y al este.
  const mc=(a0+a1)/2
  for(const [d,sg] of [[e0,-1],[e1,1]])kk.cara('pañete',[k.P(a0,d,ya,base),k.P(a1,d,ya,base),k.P(mc,d,yc,base)],blanco,[0,0,1,0,.5,.6],k.fuera(0,sg))
  const vu=.45,pend2=(yc-ya)/((a1-a0)/2)
  for(const [sa,sg] of [[a0-vu,-1],[a1+vu,1]]){
   const Ye=ya-vu*pend2,pts=[k.P(sa,e0-.45,Ye,base),k.P(sa,e1+.45,Ye,base),k.P(mc,e1+.45,yc,base),k.P(mc,e0-.45,yc,base)]
   k.cara(tejas,pts,sg<0?teja:tono(teja,.9),[0,0,1.6,0,1.6,2,0,2],[0,1,0])
   k.cara('solid',[k.P(sa,e0-.45,Ye-.05,base),k.P(mc,e0-.45,yc-.05,base),k.P(mc,e1+.45,yc-.05,base),k.P(sa,e1+.45,Ye-.05,base)],0xe7e1d4,null,[0,-1,0])
   if(n){
    k.prisma(min(sa,sa+sg*.1),max(sa,sa+sg*.1),e0-.45,e1+.45,Ye-.22,Ye+.02,verde,'solid',base,{tapa:false})
    for(const d of [e0-.45,e1+.45])k.cara('solid',[k.P(sa,d,Ye-.24,base),k.P(mc,d,yc-.24,base),k.P(mc,d,yc+.03,base),k.P(sa,d,Ye+.03,base)],verde,null,k.fuera(0,d<e0?-1:1))
   }
  }
  if(n)k.prisma(mc-.1,mc+.1,e0-.45,e1+.45,yc-.02,yc+.12,tono(teja,.78),'solid',base)
 }
 yield
}

// Entorno inmediato: andén, corredores pavimentados, jardineras, bancas,
// taquilla con forma de locomotora, carro de bienvenida y caseta de servicios.
function* entorno(b,n,altura,mats){
 const k=constructor(b,altura,(s,d)=>mundo(s,d))
 const concreto=0xc6c2b8
 // Las zonas verdes del juego quedan a 14 cm y los senderos a unos 16 cm del
 // relieve. El andén y los pavimentos quedan por encima, sin coincidir.
 const {anden:yAnden,corredor:yCorredor,sendero:ySendero,tierra:yTierra}=cotasSuelo
 const anden=[-12.2,19.4,5.95,bloque.d0]
 k.losa(anden[0],anden[1],anden[2],anden[3],yAnden,concreto,'paving',1.5)
 k.cara('solid',[k.P(anden[0],anden[2],-.05),k.P(anden[1],anden[2],-.05),k.P(anden[1],anden[2],yAnden),k.P(anden[0],anden[2],yAnden)],0x8d877c,[0,0,1,0,1,1,0,1],k.fuera(0,-1))
 if(n)for(let s=anden[0]+.3;s<anden[1];s+=1.5)k.losa(s,s+.04,anden[2]+.5,anden[3]-.02,yAnden+.004,0x8e897f,'solid')
 if(n)k.losa(anden[0],anden[1],anden[2]+.05,anden[2]+.45,yAnden+.004,0xd8c04a,'solid')
 // Corredor oriental y senderos hacia la Novena (vistos en fotos de calle).
 k.losa(ala.s0-.4,bloque.s1+.6,ala.d1+.1,18.1,yCorredor,0xa9a399,'paving',1.2)
 for(const [s,ancho] of [[1.2,1.7],[-8.2,1.5]])k.losa(s-ancho/2,s+ancho/2,18.1,24.2,ySendero,0x9e6a52,'paving',.6)
 // Explanada entre el bloque y el anexo.
 k.losa(bloque.s1+.05,anexo.s0,bloque.d0,anexo.d1,yAnden,concreto,'paving',1.5)
 yield
 // Sendero de tierra que cruza la vía al sur de la estación.
 const tierra=0xa0896a
 const tramoSendero=(dA,dB)=>{
  const sA=(pasoSendero[0]+pasoSendero[1])/2
  k.cara('solid',[k.P(sA-1.1+dA*.35,dA,yTierra),k.P(sA+1.1+dA*.35,dA,yTierra),k.P(sA+1.1+dB*.35,dB,yTierra),k.P(sA-1.1+dB*.35,dB,yTierra)],tierra,null,[0,1,0])
 }
 tramoSendero(dBaranda(-30)-.3,-1.4)
 tramoSendero(1.4,dApartadero(-30)-1.4)
 tramoSendero(dApartadero(-30)+1.4,9.0)
 yield
 if(!n)return
 // Jardineras bajas con arbustos de flor amarilla frente a la Novena.
 for(const [sA,sB] of [[ala.s0+.3,-5.6],[-3.4,.2],[2.2,6.0],[7.0,bloque.s1+.3]]){
  k.prisma(sA,sB,18.35,19.05,0,.48,0x6c7a69,'solid',altura(...mundo((sA+sB)/2,18.7)))
  // Follaje en matas de altura variable, con flores amarillas encima.
  const pasoMata=n===2?.42:.9
  for(let s=sA+.25;s<sB-.15;s+=pasoMata){
   const q=round(s*10),h=.3+.16*azar(q,7),base=altura(...mundo(s,18.7)),r=pasoMata*.62
   const dm=18.7+.12*(azar(q,5)-.5)
   k.prisma(s-r,s+r,dm-.3,dm+.3,.48,.48+h,azar(q,2)<.5?0x56702b:0x4b6427,'solid',base)
   if(n===2){
    for(let f=0;f<3;f++){
     const fs=s-r*.6+f*r*.6,fd=dm-.18+.36*azar(q,f+11)
     k.prisma(fs-.09,fs+.09,fd-.09,fd+.09,.46+h,.58+h,azar(q,f)<.7?0xd9bd2e:0xe8d45a,'solid',base)
    }
   }
  }
 }
 yield
 // Bancas de madera contra los muros.
 const banca=(s,d,giro)=>{
  const base=altura(...mundo(s,d))+(d<bloque.d0?yAnden:yCorredor)
  const ds=giro?.24:.85,dd=giro?.85:.24
  k.prisma(s-ds,s+ds,d-dd,d+dd,.42,.48,madera,'solid',base)
  if(n===2){
   for(const e of [-.7,.7])k.prisma(s+(giro?0:e)-.05,s+(giro?0:e)+.05,d+(giro?e:0)-.05,d+(giro?e:0)+.05,0,.42,0x2c2a27,'solid',base)
  }
 }
 for(const s of [-2.8,0.6,4.1,7.6])banca(s,bloque.d0-.45,false)
 for(const s of [-2.5,5.2])banca(s,bloque.d1+.45,false)
 for(const s of [-9.3,-6.4])banca(s,ala.d1+.45,false)
 yield
 // Taquilla roja con frente de locomotora y su tablero amarillo.
 {
  const s=-16.8,d=12.2,base=altura(...mundo(s,d))
  k.prisma(s-.9,s+1.1,d-1.0,d+1.0,0,.25,0x2b2b2b,'solid',base)
  k.prisma(s-.8,s+1.0,d-.95,d+.95,.25,2.35,rojo,'solid',base)
  k.prisma(s-1.0,s+1.2,d-1.1,d+1.1,2.35,2.55,0x2c5f45,'solid',base)
  const [x0,z0]=mundo(s-.85,d),[x1,z1]=mundo(s-1.35,d)
  const caldera=[[x0,base+1.45-altura(x0,z0),z0],[x1,base+1.45-altura(x1,z1),z1]]
  b.rod('solid',0x2c6b47,caldera[0],caldera[1],.78,.78,n===2?16:8)
  b.rod('solid',rojo,[x1,caldera[1][1],z1],[x1+(x1-x0)*.08,caldera[1][1],z1+(z1-z0)*.08],.5,.5,n===2?16:8)
  if(n===2){
   const [xc,zc]=mundo(s-.3,d)
   b.rod('solid',0x232323,[xc,base+2.55-altura(xc,zc),zc],[xc,base+3.05-altura(xc,zc),zc],.16,.24,8)
   for(const dd of [-.75,.75]){
    const [xr,zr]=mundo(s-.4,d+dd),[xq,zq]=mundo(s-.4,d+dd+(dd>0?.12:-.12))
    b.rod('solid',0x2a2a2a,[xr,base+.45-altura(xr,zr),zr],[xq,base+.45-altura(xq,zq),zq],.45,.45,10)
   }
   k.prisma(s-.82,s-.78,d-.55,d+.55,1.25,1.95,0x1c2422,'solid',base)
  }
  if(mats?.rotulosEstacionUsaquen){
   const st=-19.2,dt=13.6,bt=altura(...mundo(st,dt))
   const M=sobreMuro(k,muro([st,dt-.75],[0,1],1.5),bt)
   M.paño(0,1.5,.55,.95,.03,0xffffff,'rotulosEstacionUsaquen',uvRotulo(4))
   M.pieza(.05,.12,0,.95,-.04,0,0x3a3127);M.pieza(1.38,1.45,0,.95,-.04,0,0x3a3127)
  }
 }
 yield
 // Carro de vía de bienvenida junto al apartadero.
 {
  const s=-21.5,d=7.6,base=altura(...mundo(s,d))
  k.prisma(s-.9,s+.9,d-.55,d+.55,.32,.48,0x262626,'solid',base)
  for(const [ds,dd] of [[-.6,-.6],[.6,-.6],[-.6,.6],[.6,.6]]){
   const [xa,za]=mundo(s+ds,d+dd),[xb,zb]=mundo(s+ds,d+dd+(dd>0?.1:-.1))
   b.rod('solid',0xd9b52a,[xa,base+.3-altura(xa,za),za],[xb,base+.3-altura(xb,zb),zb],.28,.28,n===2?12:6)
  }
  k.prisma(s-.05,s+.05,d-.5,d-.4,.48,1.9,0x262626,'solid',base);k.prisma(s-.05,s+.05,d+.4,d+.5,.48,1.9,0x262626,'solid',base)
  if(mats?.rotulosEstacionUsaquen){
   const M=sobreMuro(k,muro([s-.08,d-.62],[0,1],1.24),base)
   M.paño(0,1.24,1.32,1.86,0,0xffffff,'rotulosEstacionUsaquen',uvRotulo(5))
  }
 }
 // Contenedor verde oscuro al norte del anexo.
 k.prisma(19.6,22.0,10.6,13.0,0,2.45,0x24453a,'solid',altura(...mundo(20.8,11.8)))
 if(n===2)for(let s=19.75;s<21.9;s+=.3)k.prisma(s,s+.08,13.0,13.05,.1,2.35,0x1d392f,'solid',altura(...mundo(20.8,11.8)))
 yield
}

// Apartadero con balasto, durmientes y rieles; se dibuja por celdas.
function* apartaderoCelda(b,id,n,altura,balasto){
 const k=constructor(b,altura,(s,d)=>mundo(s,d))
 const {s0,s1}=apartadero,paso=2
 let caras=0
 for(let s=s0;s<s1;s+=paso){
  const e=min(s1,s+paso),[xm,zm]=mundo((s+e)/2,dApartadero((s+e)/2))
  if(celdaDe(xm,zm)!==id)continue
  const da=dApartadero(s),de=dApartadero(e)
  // Donde el desvío aún coincide con la vía principal no se repiten rieles.
  const sepA=desvioApartadero(s),sepE=desvioApartadero(e)
  if(sepA<.12&&sepE<.12)continue
  const banda=(w0,w1,y,c,m)=>k.cara(m,[k.P(s,da+w0,y),k.P(e,de+w0,y),k.P(e,de+w1,y),k.P(s,da+w1,y)],c,[s/1.6,w0/1.6,e/1.6,w0/1.6,e/1.6,w1/1.6,s/1.6,w1/1.6],[0,1,0])
  if(sepA>.6||sepE>.6)banda(-1.3,1.3,.19,0x8d857a,balasto)
  for(const lado of [-.49,.49])banda(lado-.031,lado+.031,.245,0x656369,'steel')
  if(n)for(let t=s+.25;t<e-.1;t+=.66){
   const dt=dApartadero(t)
   k.cara('solid',[k.P(t,dt-.85,.215),k.P(t+.16,dt-.85,.215),k.P(t+.16,dt+.85,.215),k.P(t,dt+.85,.215)],0x5f5246,null,[0,1,0])
  }
  if(++caras%10===0)yield
 }
}

// Baranda amarilla sobre un sardinel de concreto entre la calzada y la vía.
function* barandaCelda(b,id,n,altura){
 const k=constructor(b,altura,(s,d)=>mundo(s,d))
 const [sa,sb]=tramoBaranda,paso=2.5
 let i=0
 for(let s=sa;s<sb;s+=paso){
  const e=min(sb,s+paso),m=(s+e)/2
  if(e>pasoSendero[0]&&s<pasoSendero[1])continue
  const [xm,zm]=mundo(m,dBaranda(m))
  if(celdaDe(xm,zm)!==id)continue
  const da=dBaranda(s),de=dBaranda(e)
  const tira=(w0,w1,y0,y1,c)=>{
   k.cara('solid',[k.P(s,da+w0,y1),k.P(e,de+w0,y1),k.P(e,de+w1,y1),k.P(s,da+w1,y1)],c,null,[0,1,0])
   k.cara('solid',[k.P(s,da+w0,y0),k.P(e,de+w0,y0),k.P(e,de+w0,y1),k.P(s,da+w0,y1)],c,null,k.fuera(0,-1))
   k.cara('solid',[k.P(e,de+w1,y0),k.P(s,da+w1,y0),k.P(s,da+w1,y1),k.P(e,de+w1,y1)],c,null,k.fuera(0,1))
  }
  tira(-.14,.14,-.1,.42,0xa7a297)
  if(n){
   const poste=(t,dt)=>{
    const [x,z]=mundo(t,dt),[x1,z1]=mundo(t,dt)
    b.rod('solid',amarillo,[x,.42,z],[x1,1.45,z1],.035,.035,6)
   }
   poste(s+.1,da)
   for(const y of [.82,1.4]){
    const [xa,za]=mundo(s+.1,da),[xb,zb]=mundo(e+.1,de)
    b.rod('solid',amarillo,[xa,y,za],[xb,y,zb],.028,.028,n===2?6:4)
   }
  }
  if(++i%12===0)yield
 }
}

// Paso a nivel de la calle 106: losas de concreto, talanqueras, cruces de
// San Andrés con señal de pare y caseta del guardavía.
function* pasoNivel106(b,n,altura,mats){
 const k=constructor(b,altura,mundo106)
 const concreto=0xa29d93
 for(const {s,dir,semi} of cruces106){
  // Proyección del ancho de la calzada sobre la vía.
  const cosA=abs(dir[0]*al106[0]+dir[1]*al106[1]),sinA=Math.sqrt(1-cosA*cosA)
  const medio=semi/sinA+.6,sesgo=cosA/sinA
  const sgn=Math.sign(dir[0]*al106[0]+dir[1]*al106[1])||1
  for(const [w0,w1] of [[-1.45,-.55],[-.43,.43],[.55,1.45]]){
   const sh0=sgn*sesgo*w0,sh1=sgn*sesgo*w1
   k.cara('road',[k.P(s-medio+sh0,w0,.226),k.P(s+medio+sh0,w0,.226),k.P(s+medio+sh1,w1,.226),k.P(s-medio+sh1,w1,.226)],concreto,[0,0,1,0,1,1,0,1],[0,1,0])
  }
  if(n){
   const sh=sgn*sesgo
   for(const w of [-1.45,-.55,-.43,.43,.55,1.45])k.cara('solid',[k.P(s-medio+sh*w,w,.229),k.P(s+medio+sh*w,w,.229),k.P(s+medio+sh*w,w+.03,.229),k.P(s-medio+sh*w,w+.03,.229)],0x5e5a54,null,[0,1,0])
  }
  yield
 }
 // Señales y talanqueras por cada calzada de un sentido.
 for(const {dir,lado,talanquera,senal,izquierda} of cruces106){
  // Sentido de marcha hacia la vía y su derecha.
  const avance=[dir[0]*lado*-1,dir[1]*lado*-1]
  const derecha=[-avance[1],avance[0]]
  const poste=([ps,pd],alto)=>{
   const [x,z]=mundo106(ps,pd)
   for(let y=0,i=0;y<alto;y+=.3,i++)b.rod('solid',i%2?0x1d1d1d:0xf2f2ee,[x,y,z],[x,min(alto,y+.3),z],.045,.045,6)
   return [x,z]
  }
  const cruz=(x,z,mirando)=>{
   const y=2.55,u=[-mirando[1],mirando[0]]
   for(const sg of [-1,1]){
    const a=[x-u[0]*.62,y-sg*.38,z-u[1]*.62],e=[x+u[0]*.62,y+sg*.38,z+u[1]*.62]
    const off=[mirando[0]*(.06+(sg>0?.02:0)),mirando[1]*(.06+(sg>0?.02:0))]
    b.rod('solid',0x151515,[a[0]+off[0],a[1],a[2]+off[1]],[e[0]+off[0],e[1],e[2]+off[1]],.1,.1,4)
    b.rod('solid',0xf6f6f1,[a[0]+off[0]*1.4,a[1],a[2]+off[1]*1.4],[e[0]+off[0]*1.4,e[1],e[2]+off[1]*1.4],.075,.075,4)
   }
  }
  const pare=(x,z,mirando)=>{
   if(!mats?.rotulosEstacionUsaquen){
    const u=[-mirando[1],mirando[0]]
    k.cara('solid',[[x-u[0]*.36+mirando[0]*.06,1.55,z-u[1]*.36+mirando[1]*.06],[x+u[0]*.36+mirando[0]*.06,1.55,z+u[1]*.36+mirando[1]*.06],[x+u[0]*.36+mirando[0]*.06,2.27,z+u[1]*.36+mirando[1]*.06],[x-u[0]*.36+mirando[0]*.06,2.27,z-u[1]*.36+mirando[1]*.06]],0xb3202a,null,[mirando[0],0,mirando[1]])
    return
   }
   const u=[-mirando[1],mirando[0]],q=[x+mirando[0]*.07,z+mirando[1]*.07]
   const v=uvRotulo(6,0,.125)
   k.cara('rotulosEstacionUsaquen',[[q[0]-u[0]*.38,1.5,q[1]-u[1]*.38],[q[0]+u[0]*.38,1.5,q[1]+u[1]*.38],[q[0]+u[0]*.38,2.26,q[1]+u[1]*.38],[q[0]-u[0]*.38,2.26,q[1]-u[1]*.38]],0xffffff,v,[mirando[0],0,mirando[1]])
  }
  // Las señales miran a los vehículos que se acercan.
  const mirando=[avance[0]*-1,avance[1]*-1]
  const [px,pz]=poste(senal,2.95)
  cruz(px,pz,mirando);pare(px,pz,mirando)
  if(n){
   const [qx,qz]=poste(izquierda,2.95)
   cruz(qx,qz,mirando)
  }
  // Talanquera levantada con caja amarilla.
  const [tx,tz]=mundo106(...talanquera)
  {
   const u=derecha,a=avance
   const esq=(su,sa,y)=>[tx+u[0]*su*.28+a[0]*sa*.28,y,tz+u[1]*su*.28+a[1]*sa*.28]
   const quad=(p,q,out)=>k.cara('solid',[esq(...p,0),esq(...q,0),esq(...q,1.15),esq(...p,1.15)],amarillo,null,[out[0],0,out[1]])
   quad([-1,-1],[1,-1],[-a[0],-a[1]])
   quad([1,1],[-1,1],a)
   quad([1,-1],[1,1],u)
   quad([-1,1],[-1,-1],[-u[0],-u[1]])
   k.cara('solid',[esq(-1,-1,1.15),esq(-1,1,1.15),esq(1,1,1.15),esq(1,-1,1.15)],amarillo,null,[0,1,0])
   // Brazo levantado, a franjas rojas y blancas.
   for(let y=1.0,i=0;y<6.2;y+=.5,i++)b.rod('solid',i%2?0xc4262e:0xf3f1ec,[tx,y,tz],[tx,min(6.2,y+.5),tz],.055,.05,6)
  }
  yield
 }
 // Caseta del guardavía entre la vía y la calzada occidental, al sur de la calle 106.
 {
  const {s0,s1,d0,d1}=caseta106,base=altura(...mundo106((s0+s1)/2,(d0+d1)/2))
  k.prisma(s0,s1,d0,d1,-.4,2.55,0xece9e1,'solid',base,{tapa:false})
  k.prisma(s0-.05,s1+.05,d0-.05,d1+.05,-.4,.45,0x8d8a83,'solid',base,{tapa:false})
  // Cubierta de fibrocemento ondulado a un agua.
  const Y0=2.75,Y1=2.5
  k.cara('solid',[k.P(s0-.35,d1+.3,Y0,base),k.P(s1+.35,d1+.3,Y0,base),k.P(s1+.35,d0-.3,Y1,base),k.P(s0-.35,d0-.3,Y1,base)],0x9b9a95,null,[0,1,0])
  k.cara('solid',[k.P(s0-.35,d1+.3,Y0-.06,base),k.P(s0-.35,d0-.3,Y1-.06,base),k.P(s1+.35,d0-.3,Y1-.06,base),k.P(s1+.35,d1+.3,Y0-.06,base)],0xd7d4cc,null,[0,-1,0])
  if(n===2)for(let s=s0-.3;s<s1+.3;s+=.18)k.cara('solid',[k.P(s,d1+.3,Y0+.02,base),k.P(s+.06,d1+.3,Y0+.02,base),k.P(s+.06,d0-.3,Y1+.02,base),k.P(s,d0-.3,Y1+.02,base)],0x84837e,null,[0,1,0])
  const M=sobreMuro(k,muro([s0,d1],[1,0],s1-s0),base)
  ventana(M,1.6,1.1,1.3,1.0,n)
  ventana(M,4.1,0,.9,2.1,n,{puerta:true})
  const Mo=sobreMuro(k,muro([s1,d0],[-1,0],s1-s0),base)
  ventana(Mo,2.8,1.1,1.6,1.0,n)
  const Mn=sobreMuro(k,muro([s1,d1],[0,-1],d1-d0),base)
  ventana(Mn,(d1-d0)/2,1.2,.9,.8,n)
 }
 yield
}

// Bodega del predio catastral 2031660331, unos 50 m al norte de la estación,
// entre el apartadero y la calzada oriental de la Av. 9 (revisión, tanda 1).
// Imagen satelital de 2026: nave con cubierta de teja de barro a dos aguas en el
// extremo sur, con un hueco oscuro, y recinto sin cubierta al norte. Fotos de calle
// 11020 Ak 9, rumbo 290 (feb. 2025): un piso, teja medio caída y muros de unos
// 3 m cubiertos de grafiti. La distribución interior y la altura exacta son estimadas.
export const predioBodega=2031660331
const bodegaA=[815.4,-2153.4],bodegaU=[-.5268,.85],bodegaV=[.8509,.5253]
export const bodega={largo:25.06,ancho:9.52,nave:[10.5,25.06],muro:3.05,cumbrera:4.7}
const mundoBodega=(s,d)=>[bodegaA[0]+s*bodegaU[0]+d*bodegaV[0],bodegaA[1]+s*bodegaU[1]+d*bodegaV[1]]
const grafiti=[0x3d7ea8,0x2b2c30,0xd8d2c2,0x6f9a43,0xb6466c,0x5bb3b0,0xe0b43a]
function* bodegaNorte(b,n,altura){
 const k=constructor(b,altura,mundoBodega)
 const {largo,ancho,nave,muro:H,cumbrera}=bodega
 const base=min(...[[0,0],[largo,0],[largo,ancho],[0,ancho]].map(([s,d])=>altura(...mundoBodega(s,d))))
 const e=.22
 // Muros perimetrales de bloque pañetado, gris sucio, desde bajo el relieve.
 k.prisma(0,largo,0,e,-.4,H,0x7b7d78,'solid',base,{tapa:true})
 k.prisma(0,largo,ancho-e,ancho,-.4,H,0x7b7d78,'solid',base,{tapa:true})
 k.prisma(0,e,e,ancho-e,-.4,H,0x777974,'solid',base,{tapa:true})
 k.prisma(largo-e,largo,e,ancho-e,-.4,H,0x777974,'solid',base,{tapa:true})
 // Tabique entre la nave y el recinto descubierto.
 k.prisma(nave[0]-e/2,nave[0]+e/2,e,ancho-e,-.4,H,0x777974,'solid',base,{tapa:true})
 yield
 // Nave: teja de barro a dos aguas con cumbrera a lo largo.
 cubiertaS(k,base,{s0:nave[0],s1:nave[1],d0:0,d1:ancho},H+.05,cumbrera,.35,.25,0,'solid')
 if(n){
  // Hueco de la teja caída, vigas a la vista y piso de tierra del recinto.
  const dc=ancho/2,p=(cumbrera-H)/dc
  const y=d=>H+.05+(d)*p+.03
  k.cara('solid',[k.P(15.5,1.6,y(1.6),base),k.P(19.5,1.6,y(1.6),base),k.P(19.5,4.2,y(4.2),base),k.P(15.5,4.2,y(4.2),base)],0x1d1a17,null,[0,1,0])
  if(n===2)for(const s of [16.3,17.5,18.7])k.prisma(s-.06,s+.06,1.4,dc,H,y(dc)-.05,0x4a3a2c,'solid',base)
  k.losa(e,nave[0]-e/2,e,ancho-e,.04,0x6a5b48,'solid')
 }
 yield
 // Grafiti: paños de color a 0,3–2,8 m en las dos caras largas.
 if(n){
  for(const [d0,lado] of [[-.012,-1],[ancho+.012,1]]){
   const M=sobreMuro(k,muro(lado<0?[largo,d0]:[0,d0],lado<0?[-1,0]:[1,0],largo),base)
   let t=.4,i=lado<0?2:5
   while(t<largo-1){
    const w=1.4+((i*37)%17)/10,h=1.2+((i*13)%14)/10,y0=.25+((i*7)%5)/10
    M.paño(t,min(largo-.3,t+w),y0,min(H-.1,y0+h),.006,grafiti[i%grafiti.length])
    if(n===2&&i%2)M.paño(t+.3,min(largo-.4,t+w-.3),y0+.35,min(H-.2,y0+h-.4),.01,grafiti[(i+3)%grafiti.length])
    t+=w+.15+((i*11)%6)/10;i++
   }
   yield
  }
 }
 yield
}

// Obstáculos (rectángulos centrados en planta) por celda.
export function solidos(id){
 const lista=[]
 const rect=(s0,s1,d0,d1,mundoLocal=mundo)=>{
  const [x0,z0]=mundoLocal(s0,d0),[x1,z1]=mundoLocal(s1,d0),[x2,z2]=mundoLocal(s1,d1)
  const cx=(x0+x2)/2,cz=(z0+z2)/2,ancho=hypot(x1-x0,z1-z0),largo=hypot(x2-x1,z2-z1)
  lista.push([cx,cz,ancho,largo,Math.atan2(z1-z0,x1-x0)])
 }
 if(id==='3_-8'){
  const {s0,s1,d0,d1}=bloque
  rect(s0,s1,d0,d1)
  rect(ala.s0,ala.s1,ala.d0,ala.d1)
  rect(anexo.s0,anexo.s1,anexo.d0,anexo.d1)
  rect(19.6,22.0,10.6,13.0)
  rect(-17.7,-15.7,11.2,13.2)
  rect(-22.4,-20.6,7.05,8.15)
  // Pies derechos del corredor oeste.
  for(const s of piesCorredor(...corredorOeste))rect(s-.12,s+.12,d0-2.5-.12,d0-2.5+.12)
  for(const [sA2,sB2] of [[ala.s0+.3,-5.6],[-3.4,.2],[2.2,6.0],[7.0,s1+.3]])rect(sA2,sB2,18.35,19.05)
 }
 // Baranda: un rectángulo delgado por tramo.
 const [sa,sb]=tramoBaranda
 for(let s=sa;s<sb;s+=2.5){
  const e=min(sb,s+2.5),m=(s+e)/2
  if(e>pasoSendero[0]&&s<pasoSendero[1])continue
  const [xm,zm]=mundo(m,dBaranda(m))
  if(celdaDe(xm,zm)!==id)continue
  const [xa,za]=mundo(s,dBaranda(s)),[xb,zb]=mundo(e,dBaranda(e))
  lista.push([(xa+xb)/2,(za+zb)/2,hypot(xb-xa,zb-za),.3,Math.atan2(zb-za,xb-xa)])
 }
 if(id==='2_-6'){
  const {s0,s1,d0,d1}=caseta106
  rect(s0,s1,d0,d1,mundo106)
  for(const {talanquera,senal,izquierda} of cruces106){
   const [ts,td]=talanquera
   rect(ts-.3,ts+.3,td-.3,td+.3,mundo106)
   for(const [ps,pd] of [senal,izquierda])rect(ps-.08,ps+.08,pd-.08,pd+.08,mundo106)
  }
 }
 return lista
}

// Obstáculos de la celda en el formato de espacio.js: rectangulo(x,z,ancho,largo,giro).
export function obstaculosFerroviarios(id,rectangulo){
 for(const [x,z,ancho,largo,giro] of solidos(id))rectangulo(x,z,ancho,largo,giro)
}
// La bodega conserva la colisión de su predio catastral: el recinto está cerrado.
export const sustituye=(id,sector)=>sector==='3_-8'&&(id===predioEstacion||id===predioBodega)
// El predio catastral conserva su lugar en el mapa y cede la colisión a la huella modelada.
export const huellaPropia=id=>id===predioEstacion

// Ningún árbol estimado dentro de las piezas modeladas ni sobre el apartadero.
export function arboladoOnce(id,d){
 if(id!=='3_-8'&&id!=='3_-7'&&id!=='2_-6')return
 const cajas=solidos(id).map(([x,z,ancho,largo,giro])=>({x,z,u:cos(giro),v:sin(giro),a:ancho/2+.8,l:largo/2+.8}))
 d[3]=d[3].filter(([x,z])=>{
  for(const c of cajas){
   const dx=x-c.x,dz=z-c.z
   if(abs(dx*c.u+dz*c.v)<c.a&&abs(-dx*c.v+dz*c.u)<c.l)return false
  }
  const [s,dd]=local(x,z)
  if(s>apartadero.s0&&s<apartadero.s1&&dd>dEje(s)-1.8&&dd<dApartadero(s)+1.8)return false
  if(id==='3_-8'&&s>-13&&s<25&&dd>5&&dd<20)return false
  return true
 })
}

export const celdasEstacion=['3_-8','3_-7','2_-6']
export function* dibujar(b,t,n,_d,altura,T,mats){
 const id=t.id
 if(!celdasEstacion.includes(id))return
 yield* prepararMateriales(T,mats)
 if(id==='3_-8'){
  yield* estacion(b,n,altura,mats)
  yield* entorno(b,n,altura,mats)
  yield* bodegaNorte(b,n,altura)
 }
 if(id==='3_-8'||id==='3_-7'){
  yield* apartaderoCelda(b,id,n,altura,mats?.balastoEstacionUsaquen?'balastoEstacionUsaquen':'solid')
  yield* barandaCelda(b,id,n,altura)
 }
 if(id==='2_-6')yield* pasoNivel106(b,n,altura,mats)
}
