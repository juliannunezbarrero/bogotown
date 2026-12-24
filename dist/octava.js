import {T,mats} from './render.js'
import {arbustoOnce} from './arborizacion.js'

// Veta horizontal a escala de la franja de piedra, sin descargar texturas.
function materiales(){
 if(mats.travertinoOctava)return
 const tex=(w,h,pintar)=>{
  const c=document.createElement('canvas');c.width=w;c.height=h
  pintar(c.getContext('2d'))
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4
  return t
 }
 const map=tex(512,96,g=>{
  let seed=8931
  const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  for(let j=0;j<96;j++){
   const q=197+Math.floor(25*rnd()+8*Math.sin(j*.31))
   g.fillStyle='rgb('+q+','+(q-1)+','+(q-5)+')'
   g.fillRect(0,j,512,1)
   for(let k=0;k<10;k++){
    g.fillStyle=rnd()<.5?'#544b4220':'#ffffff29'
    g.fillRect(rnd()*512,j,3+rnd()*80,1)
   }
  }
  g.fillStyle='#56555399';g.fillRect(0,0,2,96)
 })
 map.wrapS=T.RepeatWrapping
 mats.travertinoOctava=new T.MeshLambertMaterial({map,vertexColors:true})
 mats.balaustreOctava=new T.MeshPhongMaterial({color:0xacc6d2,transparent:true,opacity:.28,
  depthWrite:false,side:T.DoubleSide,specular:0xcdd7e5,shininess:80})
 const placa=tex(640,128,g=>{
  g.fillStyle='#292e30';g.fillRect(0,0,640,128)
  g.fillStyle='#efe5cf';g.font='55px Arial';g.textAlign='center';g.fillText('O C T A V A',320,85)
 })
 mats.placaOctava=new T.MeshPhongMaterial({map:placa,shininess:12})
}

// Octava, apartamentos de La Cabrera (Bogle Architects / Nicolás Manrique).
// Huella predial catastral 781422197, sector 4_4. La ciudad asienta esta
// geometría sumando la altura del terreno a cada vértice al cerrar el sector.
export const reemplazosOctava=new Set([781422197])

const colores={
 piedra:0x89877f,piedraClara:0xa09b90,piedraSombra:0x77766f,
 marco:0x353a38,metal:0x444b48,vidrio:0x73817d,vidrioOscuro:0x4f5e5a,
 follaje:0x536b48,follajeClaro:0x73824e,tierra:0x453b2d,interior:0x5b5044
}
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x))

/**
 * Volumetría específica de Octava. `d` ya contiene anillos en metros de
 * juego; sus posiciones y secciones se orientan sobre la fachada a la calle.
 * El nivel 2 dibuja balcones, montantes y jardineras; 1 conserva las terrazas
 * principales; 0 resuelve el perfil escalonado a distancia.
 */
export function* octava(b,t,n,d){
 const predio=d?.[1]?.find?.(p=>p[0]===781422197)
 const ring=predio?.[3]
 if(!ring||ring.length<4)return

 // El frente sur del lote mira a la calle 84C. Los primeros dos vértices de
 // este predio definen su eje: 23 m de ancho, 35 m de profundidad.
 const A=ring[0],B=ring[1]
 let ang=Math.atan2(A[1]-B[1],A[0]-B[0])
 if(Math.cos(ang)<0)ang+=Math.PI
 const u=[Math.cos(ang),Math.sin(ang)],v=[-u[1],u[0]]
 const cx=ring.reduce((s,p)=>s+p[0],0)/ring.length
 const cz=ring.reduce((s,p)=>s+p[1],0)/ring.length
 let W=0,D=0
 for(const p of ring){
  const x=(p[0]-cx)*u[0]+(p[1]-cz)*u[1]
  const z=(p[0]-cx)*v[0]+(p[1]-cz)*v[1]
  W=Math.max(W,Math.abs(x)*2);D=Math.max(D,Math.abs(z)*2)
 }
 W=clamp(W,20,27);D=clamp(D,30,40)
 const angulo=ang,base=.287
 const punto=(a,s)=>[cx+a*u[0]+s*v[0],cz+a*u[1]+s*v[1]]
 const caja=(m,c,a,y,s,w,h,dep,rot=angulo)=>{
  const [x,z]=punto(a,s);b.box(m,c,x,y,z,w,h,dep,rot)
 }

 if(n===0){
  // Silueta remota: tres cuerpos escalonados mantienen la lectura del retranqueo.
  const planta=3.04
  for(const [desde,cantidad,retro,ancho] of [[0,5,0,0],[5,6,2.2,1.3],[11,8,5.2,2.5]]){
   const prof=D-retro,centro=-retro*.5
   caja('cement',colores.piedraClara,0,base+(desde+cantidad/2)*planta,centro,
        W-ancho, cantidad*planta,prof)
   yield
  }
  return
 }

 materiales()
 const cantidad=18,planta=3.04
 // Basamento abierto: el volumen opaco queda detrás del vestíbulo y libera
 // una franja de 2 m hacia la calle para el pórtico, el vidrio y el garaje.
 caja('cement',colores.piedraSombra,0,base+1.53,-.72,W,3.06,D-2.15)
 caja('cement',colores.piedraClara,-W*.46,base+1.52,D*.5-.28,.86,3.04,.56)
 caja('cement',colores.piedraClara,W*.46,base+1.52,D*.5-.28,.86,3.04,.56)
 caja('glass',colores.vidrioOscuro,-W*.13,base+1.53,D*.5-.18,W*.52,2.45,.12)
 caja('solid',colores.marco,-W*.39,base+1.54,D*.5-.12,.12,2.51,.19)
 caja('solid',colores.marco,W*.12,base+1.54,D*.5-.12,.12,2.51,.19)
 // Acceso vehicular oscuro independiente del lobby; deja ver el umbral.
 caja('solid',0x171a18,W*.33,base+1.48,D*.5-.22,W*.25,2.68,.16)
 caja('cement',colores.piedraClara,0,base+3.14,D*.5-.30,W,.28,.68)
 caja('cement',colores.piedraClara,0,base+.18,D*.5-.22,W,.36,.48)

 const P=(a,y,s)=>{const [x,z]=punto(a,s);return [x,y,z]}
 const panel=(mat,x,X,y,Y,s,c,rep=1)=>b.face(mat,[P(x,y,s),P(X,y,s),P(X,Y,s),P(x,Y,s)],c,[0,0,rep,0,rep,1,0,1])
 const vegetacion=(x,z,h,y)=>arbustoOnce(b,...punto(x,z),h,y)
 if(n===2){
  const z=D*.5
  // Marquesina del vestíbulo, plafón de madera, perfilería y portón.
  caja('solid',0x343839,-W*.13,base+2.82,z+.55,W*.57,.16,1.86)
  for(let j=0;j<10;j++)caja('solid',0x805b42,-W*.13,base+2.723,z-.23+.177*j,W*.56,.045,.15)
  for(let j=-4;j<=4;j++)caja('steel',0x54514b,W*(-.13+j*.065),base+1.50,z-.064,.075,2.52,.14)
  for(const j of [-1,1])caja('steel',0xcead7c,-W*.13+j*.135,base+1.26,z+.079,.042,.94,.061)
  for(let j=0;j<22;j++)caja('solid',0x474542,W*(.21+j*.0113),base+1.5,z-.118,.093,2.61,.104)
  caja('cement',0xaaa69e,W*.163,base+1.54,z-.14,W*.074,3.08,.75)
  panel('placaOctava',W*.13,W*.196,base+1.52,base+1.88,z+.245,0xffffff)
  for(const k of [-1,1]){
   const q=-W*.13+k*W*.18
   caja('cement',0x938e83,q,base+.23,z+.58,4.54,.51,.96)
   caja('solid',colores.tierra,q,base+.49,z+.58,4.41,.045,.8)
   for(let j=-4;j<=4;j++)vegetacion(q+j*.48,z+.58,.51+.21*Math.sin(j+2*k),base+.51)
  }
 }
 yield
 // Los retiros mayores se concentran en los pisos superiores. La losa
 // del cambio de sección ocupa la huella de la planta que cubre.
 const retiro=f=>f<5?0:f<10?.85:f<14?2.15:2.15+(f-13)*1.02
 const recorte=f=>f<5?0:f<10?.42:f<14?1.08:1.08+(f-13)*.46
 for(let f=1;f<=cantidad;f++){
  const ancho=W-recorte(f),w=ancho/2
  const y=base+3.06+(f-1)*planta,z=D*.5-retiro(f),fondo=-D*.5
  const terraza=D*.5-retiro(f-1)+.71,r=(W-recorte(f-1))*.5+.4
  const saliente=terraza-z>.95
  const color=f%3===0?0xb0a99f:0xa39e95
  // Núcleo cerrado, cristal continuo en las esquinas y fajas de travertino.
  caja('solid',0x51483f,0,y+1.55,(z+fondo)/2-.48,ancho-1.16,2.8,z-fondo-2.01)
  caja('cement',color,0,y+.08,(terraza+fondo-.4)/2,2*r,.43,terraza-fondo+.4)
  panel('travertinoOctava',-r,r,y-.152,y+.304,terraza+.012,color,Math.round(r))
  const frente=z-1.12
  caja('glass',0x76838b,0,y+1.55,(fondo+.23+frente)/2,ancho-.72,2.58,frente-fondo-.23)
  for(const lado of [-1,1]){
   const x=lado*(w-.33)
   for(let j=0;j<7;j++){
    const s=fondo+.04+(frente-fondo)*j/7
    caja('cement',j===4?0x99796b:color,x,y+1.55,s,.27,2.66,j===3?1.95:.72)
    if(n===2)caja('steel',0x4e4948,x,y+1.55,s+2.16,.17,2.6,.058)
   }
   if(n===2){
    const a=lado*r
    b.face('balaustreOctava',[P(a,y+.3,terraza),P(a,y+.3,frente-5),P(a,y+1.35,frente-5),P(a,y+1.35,terraza)],0xffffff)
    caja('steel',0x596064,a,y+1.35,(terraza+frente-5)/2,.044,.042,terraza-frente+5)
   }
  }
  for(const q of [-.24,.11,.36]){
   caja('cement',q===.36?0xaa8375:color,q*ancho,y+1.55,frente+.16,q===.11?1.36:.72,2.7,.44)
  }
  for(let j=-3;j<=3;j++)caja('solid',colores.marco,j*ancho*.126,y+1.55,fondo+.19,.095,2.62,.16)
  const jardin=saliente||f%3!==0
  if(n===2){
   for(let j=-6;j<=6;j++){
    const x=j*(ancho-.84)/12
    caja('steel',0x555450,x,y+1.56,frente+.058,.054,2.57,.11)
    if((j+f)%4===0)caja('solid',0x9c8c7a,x+.27,y+1.55,frente+.036,.39,2.52,.048)
   }
   panel('balaustreOctava',-r,r,y+.3,y+1.35,terraza-.04,0xffffff)
   caja('steel',0x505557,0,y+1.35,terraza-.04,r*2,.037,.046)
   for(let j=-5;j<=5;j++)caja('steel',0x677077,j*r/5,y+.82,terraza-.045,.028,1.06,.037)
   for(const k of [-1,1]){
    const largo=jardin?(saliente?.94:.68)*r:.28*r
    const x=k*(r-.24-largo/2)
    caja('solid',0x534c45,x,y+.486,terraza-.47,largo,.38,.71)
    caja('solid',colores.tierra,x,y+.68,terraza-.47,largo-.12,.03,.56)
    if(saliente){
     caja('solid',0x655749,k*(r-.42),y+.49,terraza-3.5,.59,.4,5.34)
     for(let j=0;j<10;j++)vegetacion(k*(r-.42),terraza-1.08-j*.53,.74+.24*Math.sin(f+j),y+.69)
    }
    const m=Math.ceil(largo/(saliente?.45:.635))
    for(let j=0;j<m;j++){
     const a=x+largo*((j+.5)/m-.5),h=(saliente?.84:.64)+.24*Math.sin(4.6*j+f)+.13*((j+f)%3)
     vegetacion(a,terraza-.44,h,y+.7)
     if((f*7+j)%(saliente?4:7)===0)for(let i=0;i<4;i++)
      vegetacion(a+.11*i,terraza+.09,.65-i*.06,y-.14-i*.15)
    }
   }
  }else if(jardin)caja('solid',colores.follaje,0,y+.68,terraza-.48,ancho-.55,.73,.68)
  yield
 }

 // Cubierta-jardín: pérgola metálica ligera, parapeto y jardineras al borde.
 const roof=base+3.06+cantidad*planta
 const lastDepth=D-retiro(cantidad),back=-retiro(cantidad)/2
 caja('cement',colores.piedraClara,0,roof+.18,back,W-recorte(cantidad)+.64,.36,lastDepth+.94)
 if(n===2){
  caja('solid',colores.follaje,0,roof+.55,back+.25,W-5,.28,lastDepth-2.0)
  for(const side of [-1,1]){
   const x=side*(W*.35)
   caja('solid',colores.piedraSombra,x,roof+.62,back+2.5,1.1,.8,1.6)
   caja('solid',colores.follajeClaro,x,roof+1.16,back+2.5,.88,.36,1.28)
  }
  for(const x of [-W*.3,-W*.1,W*.1,W*.3]){
   caja('solid',colores.metal,x,roof+1.55,back+2.1,.075,2.75,.075)
  }
  for(const z of [back+1.4,back+2.8,back+4.2])caja('solid',colores.metal,0,roof+2.85,z,W*.64,.08,.08)
 }
}
