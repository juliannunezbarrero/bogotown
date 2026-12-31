// Manzana entre calles 68 y 72 y carreras 65 y 65B.
// Metros desde el cruce de la 65 con la 72. Cada frente se lee desde su andén.
import {arbustoOnce} from './arborizacion.js'
const X=-2914.9,Z=1740.6
const B=0xffffff,K=0x22242a,GR=0x727376,YESO=0xeee8d9,beige=0xf4e6c9
const dist=(a,b)=>Math.hypot(b[0]-a[0],b[1]-a[1])
const lote=k=>k===2068486233?85:k===751483127?94:k>=2214016575&&k<=2214016595?k-2214016567:0
// Clave corta del catastro, altura, lado principal, color. La 65 conserva su módulo propio.
const predios={
 8:[7.55,2,0xe8d5ba],9:[6.42,2,0xa16859],10:[6.58,0,0x373237],12:[9.5,3,0xc8855e],
 13:[15.5,3,0xb47652],14:[5.99,0,0xf1e4cb],15:[7.16,6,0xb18363],16:[7.5,3,0xb2805d],
 17:[11.9,2,0xeae5d7],18:[3.83,0,0xffefcc],19:[3.73,0,0xaaa098],21:[8.45,1,0xcb7a50],
 24:[9.61,0,0xf7e4cc],25:[12.42,0,0xe6936f],26:[6.55,2,0x282932],27:[6.75,0,0xbf8262],
 28:[9,3,0xdd9269],85:[6.32,1,0xf4e4c9],94:[12.75,2,0x292529]
}
export function sustituye(clave,id){
 const k=lote(clave)
 return !!predios[k]&&id===(k===85?'-11_7':k===94?'-11_8':'-12_7')
}
function planta(k,pol){
 const p=pol.map(([x,z])=>[x-X,z-Z])
 if(k===13)return [p[0],p[1],p[2],p.at(-1)]
 if(k===12)return [...p.slice(0,4),p[8],p[9],p[10]]
 if(k===8)return [p[0],p[1],p[2],[-66.91,64.59],[-61.4,34.06],[-59,34.5]]
 return p
}
function eje(a,b){
 const L=dist(a,b),u=(b[0]-a[0])/L,v=(b[1]-a[1])/L
 return (d,t=0)=>[a[0]+d*u-v*t,a[1]+d*v+u*t]
}
// Los mismos entrantes en espacio.js y en las fachadas, aun antes del primer dibujo.
// Inicio, ancho, alto, color de jamba, fondo ilustrado y profundidad de la bahía.
function vanos(k,i,L){
 if(k===18&&i===3)return [[.66,1.94,2.34,beige,12,1.11]]
 if(i!==predios[k][1])return []
 switch(k){
  case 27:return [[5.47,3.56,3.16,0x9c4044,11,2.81]]
  case 26:return [[.36,4.08,2.95,0x454148,13,2.23],[4.88,3.01,2.95,0x454148,10,2.23]]
  case 24:return [[1.52,L-1.73,3.22,0xdbcbac,13,2.23]]
  case 18:return [[5.83,1.46,2.43,beige,10,1.24]]
  case 17:return [[.28,L*.47,2.69,GR,11,2.23]]
  case 15:case 16:{
   const w=L*(k===16?.39:.3),c=k===16?0xf5bf25:0x194888
   return [[.25,w,3.58,c,10,1.92],[w+.51,L-w-.77,3.58,c,k===16?11:13,3.12]]
  }
  case 13:return [0,1,2].map(j=>[j*L/3+.17,L/3-.36,3.07,0xa6a59e,j===2?14:12,1.77])
  case 12:return [[L*.655,L*.245,2.78,0x9a4937,11,2.37]]
  case 10:return [[L*.52,L*.39,3.34,0xad292c,12,1.35]]
  case 9:return [[L*.435,L*.41,3.12,0x1a3b8b,13,3.27]]
  case 8:return [[L*.513,L*.182,3.19,0x60584a,10,1.11]]
  case 94:return [[.17,L-.34,2.78,K,11,1.17]]
  default:return []
 }
}
export function huellasCentro(clave,pol){
 const k=lote(clave)
 if(!predios[k])return
 const p=planta(k,pol),q=[]
 for(let i=0;i<p.length;i++){
  const a=p[i],b=p[(i+1)%p.length],pos=eje(b,a)
  q.push(a)
  for(const [u,w,,,,fondo] of vanos(k,i,dist(a,b)).reverse())
   q.push(pos(u+w),pos(u+w,-fondo),pos(u,-fondo),pos(u))
 }
 return [q.map(([x,z])=>[x+X,z+Z])]
}

const lamina='manzana65'
function material(T,mats){
 if(mats[lamina])return
 const map=globalThis.document?.createElementNS?new T.TextureLoader().load('./calle/manzana65.webp?v=b29164da'):new T.Texture()
 map.colorSpace=T.SRGBColorSpace
 map.anisotropy=4
 mats[lamina]=new T.MeshPhongMaterial({map,vertexColors:true,specular:0x090909,alphaTest:.41})
}
function recuadro(k,a=0,b=1){
 const aviso=k>=100,i=k%100,w=aviso?384:192,h=aviso?96:192,o=aviso?4:2
 const x=i%(1536/w)*w+o,y=(aviso?0:1152)+Math.floor(i*w/1536)*h+o
 const l=(x+(w-o*2)*a)/1536,r=(x+(w-o*2)*b)/1536,t=1-y/1536,f=1-(y+h-o*2)/1536
 return [l,f,r,f,r,t,l,t]
}

export function* dibujar(b,t,n,d,altura,T,mats){
 const id=t.id
 if(n===2&&id!=='-12_8')material(T,mats)
 const suelo=([x,z])=>altura(X+x,Z+z)+.297
 // ciudad.js apoya los vértices en el relieve al terminar la celda.
 function cara(m,c,p,uv){
  b.face(m,p.map(([x,y,z])=>[X+x,y-altura(X+x,Z+z),Z+z]),c,uv)
 }
 function techo(p,y,c){
  for(const tri of T.ShapeUtils.triangulateShape(p.map(([x,z])=>new T.Vector2(x,z)),[]))
   cara('solid',c,tri.map(i=>[p[i][0],y,p[i][1]]))
 }
 function varilla(a,b,r,c,m='solid',n=6){
  const va=new T.Vector3(...a),vb=new T.Vector3(...b),e=vb.clone().sub(va).normalize()
  const u=e.clone().cross(Math.abs(e.y)>.96?new T.Vector3(1,0,0):new T.Vector3(0,1,0)).normalize()
  const v=e.clone().cross(u)
  const q=(p,k)=>p.clone().addScaledVector(u,r*Math.cos(k*2*Math.PI/n)).addScaledVector(v,r*Math.sin(k*2*Math.PI/n)).toArray()
  for(let j=0;j<n;j++)cara(m,c,[q(va,j),q(va,j+1),q(vb,j+1),q(vb,j)])
 }
 function frente(a,b,y){
  const L=dist(a,b),pos=eje(a,b)
  const P=(u,h,s=0)=>{const [x,z]=pos(u,s);return [x,y+h,z]}
  const esquinas=(u,w,h,v,s)=>[P(u,h,s),P(u+w,h,s),P(u+w,h+v,s),P(u,h+v,s)]
  const pa=(u,w,h,v,c,s=.025,m='solid',uv=null)=>{
   if(n<2&&m!=='glass')m='solid'
   const esc=m==='ladrilloFoto'?2:4
   cara(m,c,esquinas(u,w,h,v,s),uv??[0,0,w/esc,0,w/esc,v/esc,0,v/esc])
  }
  const pieza=(k,u,w,h,v,c=B,s=.059)=>n===2?pa(u,w,h,v,c,s,lamina,recuadro(k)):pa(u,w,h,v,c===B?0x495765:c,s)
  const caja=(u,w,h,v,c,s=.17,base=.035,m='solid')=>{
   if(n<2)return pa(u,w,h,v,c,s)
   const p=esquinas(u,w,h,v,s),q=esquinas(u,w,h,v,base)
   pa(u,w,h,v,c,s,m)
   for(let i=0;i<4;i++){const j=(i+1)%4;cara('solid',c,[p[i],q[i],q[j],p[j]])}
  }
  function aviso(k,u,w,h,v,s=.18,fondo=K){
   if(n<2)return
   if(fondo)caja(u-.022,w+.044,h-.026,v+.052,fondo,s)
   pa(u,w,h,v,B,s+.012,lamina,recuadro(100+k))
  }
  function ventana(u,w,h,v,div=3,c=YESO,k=-1,s=.09){
   if(n<2)return pa(u,w,h,v,0x526575,s+.015,'glass')
   caja(u-.042,w+.084,h-.055,v+.11,c,s)
   if(k>=0)pieza(k,u,w,h,v,B,s+.015)
   else pa(u,w,h,v,0x435566,s+.015,'glass')
   for(let i=1;i<div;i++)pa(u+w*i/div-.024,.048,h,v,c,s+.027)
   pa(u,w,h+v*.78,.036,c,s+.028)
   caja(u-.09,w+.18,h-.105,.086,GR,s+.086)
  }
  function puerta(u,w,h,c,k=6){
   if(n<2)return pa(u,w,-.16,h+.18,c,.054)
   pa(u-.054,w+.108,-.22,h+.31,K)
   pieza(k,u,w,-.16,h+.18,c,.054)
   caja(u-.07,w+.14,h+.03,.075,GR,.134)
  }
  function vano(u,w,h,c,estante=10,prof=2.23){
   // La losa debe acompañar el desnivel del andén en ambos extremos.
   const losa=(x,s,h=0)=>{
    const [a,b]=pos(x,s)
    return [a,suelo([a,b])+.024+h,b]
   }
   for(const x of [u,u+w]){
    cara('solid',c,[P(x,-.24),P(x,-.24,-prof),P(x,h,-prof),P(x,h)])
    caja(x-.075,.15,-.18,h+.31,c,.14)
   }
   cara('concretoFoto',0x646569,[losa(u,0),losa(u+w,0),losa(u+w,-prof),losa(u,-prof)],[0,0,w/3,0,w/3,prof/3,0,prof/3])
   cara('solid',0x6e6d68,[P(u,h),P(u+w,h),P(u+w,h,-prof),P(u,h,-prof)])
   pa(u,w,-.16,h+.2,0x1e2024,-prof)
   if(n!==2)return
   pieza(estante,u+.1,w-.2,.08,h*.8,0xc3c6c6,-prof+.035)
   if(estante===10||estante===12)for(let j=0;j<5;j++){
    const nivel=.08+h*.8*(1-(62+j*42)/256)
    pa(u+.1,w-.2,nivel-.022,.044,0x919595,-prof+.18)
   }
   pieza(7,u,w,h-.32,.32,0xb1aba2,.082)
   caja(u-.1,w+.2,h,.175,c,.173)
   for(let j=0;j<2;j++)pa(u+w*.2,w*.6,h-.4,.045,0xffffe6,-.31-j*.86,'warm')
   if(prof>=2)for(const x of [u+w*.19,u+w*.81])
    cara('solid',0xf0be45,[losa(x,0,.006),losa(x+.057,0,.006),losa(x+.057,-prof,.006),losa(x,-prof,.006)])
  }
  return {P,L,pa,pieza,caja,aviso,ventana,puerta,vano,pos}
 }
 function* edificio(k,p){
  const [H,principal,color]=predios[k],gris=0x79726c,verde=0x29623d
  const material=[8,10,14,17,19,24,26,85,94].includes(k)?'concretoFoto':'ladrilloFoto'
  const media=p.reduce((s,a)=>s+suelo(a),0)/p.length
  const f=i=>frente(p[(i+1)%p.length],p[i],media)
  techo(p,media+H+.005,0x7a7470)
  for(let i=0;i<p.length;i++){
   const e=f(i),W=e.L
   let x=0
   if(n)for(const abertura of vanos(k,i,W)){
    const [u,w,h]=abertura
    if(u>x)e.pa(x,u-x,-.85,H+.85,color,0,material)
    e.pa(u,w,h,H-h,color,0,material)
    e.vano(...abertura)
    x=u+w
   }
   if(x<W)e.pa(x,W-x,-.85,H+.85,color,0,material)
   if(i===principal&&n===2)e.caja(0,W,H-.08,.124,k===8?K:0x726865,.148,-.012)
   if(x)yield
  }
  if(!n)return
  const {L,P,pa,pieza,caja,aviso,ventana,puerta}=f(principal)
  const ventanal=(nivel,n=2,tinte=K,tipo=2,alto=1.45,s=.1)=>{
   for(let j=0;j<n;j++)ventana((j+.12)*L/n,L*.76/n,nivel,alto,3,tinte,tipo,s)
  }
  // Calle 72, desde la esquina roja hacia la 65B.
  if(k===85){
   pa(0,L,-.25,3.35,0xba4c36,.022,'concretoFoto')
   caja(0,L,3.01,3.23,beige,.4,0,'concretoFoto')
   puerta(.54,2.95,2.33,0xd9ba8e);puerta(3.99,.92,2.81,0xc8b790)
   ventana(5.15,1.3,1,1.15,3,beige,0)
   puerta(6.61,2.58,2.36,0xccad82)
   aviso(0,.75,2.65,3.18,.52,.43);aviso(1,5.32,3.45,2.38,.58)
   ventana(1.1,2.9,4.17,1.42,3,beige,2,.414);ventana(6.7,1.66,4.17,1.42,2,beige,2,.414)
   ventana(4.23,2.25,5.02,.49,2,beige,5,.413)
  }
  if(k===28){
   for(const [x,w] of [[.22,3.34],[3.85,1],[5.54,.95],[6.81,2.75]])puerta(x,w,2.8,verde,8)
   caja(.03,L-.06,3.08,5.27,color,.35,0,'ladrilloFoto')
   for(const [x,w] of [[.56,1.6],[2.91,.64],[4.3,.65],[5.91,3.17]])ventana(x,w,3.81,1.51,w>1?3:1,K,1,.38)
   for(const [x,w] of [[.6,1.71],[3.51,1.25],[6.16,2.98]])ventana(x,w,6.47,1.43,2,K,5,.38)
  }
  if(k===27){
   puerta(1.05,2.91,2.57,0xbc2b35,7)
   aviso(3,1.02,3.1,2.64,.51);aviso(2,3.94,2.55,3.32,1.14)
   ventana(1.24,1.86,4.21,1.96,2,K,1);ventana(6.48,1.84,4.21,1.96,2,K,1)
  }
  if(k===26){
   const rosa=0xb33561
   puerta(8.16,1.52,2.78,0x342f35,7)
   for(const x of [.04,L*.5-.36,L-.32])caja(x,.29,-.15,6.61,rosa,.19)
   ventana(.42,4.04,4.48,1.69,3,K,-1);ventana(4.97,4.55,4.48,1.69,3,K,-1)
   aviso(4,2.09,4.33,3.12,1.24,.22);aviso(5,7,2.28,3.17,1.05,.23)
   aviso(30,5,2.8,2.71,.29,.22)
   yield
   for(let a=0;a<20;a++){
    if(a===10)yield
    const u=L*a/20,v=L*(a+1)/20,r=x=>H+1.36*Math.sin(x/L*Math.PI)
    cara('solid',0x364560,[P(u,H-.08),P(v,H-.08),P(v,r(v)),P(u,r(u))])
    varilla(P(u,r(u)),P(v,r(v)),.085,0xaea99b)
    if(a%4===2)pa(u,.057,H-.12,r(u)-H+.1,K,.08)
   }
  }
  if(k===25){
   puerta(.21,.81,3.15,B,8);puerta(1.14,L-1.33,3.27,0x124fbb,8)
   for(const h of [3.97,6.83,9.57]){
    yield
    ventana(.48,L-.96,h,1.92,3,K,h<5?1:5)
    caja(.07,L-.14,h-.48,.71,0xe78f63,.57,0,'ladrilloFoto')
    caja(.07,.28,h-.1,2.41,0xb16b4d,.54)
    caja(L-.35,.28,h-.1,2.41,0xb16b4d,.54)
   }
   aviso(6,1.34,L-1.61,3.46,.68,.62);aviso(24,.15,1,3.47,.55,.62)
  }
  if(k===24){
   puerta(.29,1.02,3.24,0xafa68c,8)
   aviso(7,.56,L-1.1,3.45,1.05);ventana(.5,L-1,4.86,1.43,4,K,5)
   ventanal(7.11)
  }
  if(k===21){
   puerta(.19,.87,2.6,0xc3b18d);puerta(L-1.2,.95,2.66,0x998365)
   ventana(1.24,L-2.64,1,1.32,2,beige,0)
   caja(.06,L-.12,2.85,3.32,0x007367,.46,0,'concretoFoto')
   ventanal(3.72,2,0x325957,5,1.28,.49);ventanal(6.7,2,K,-1,1.14)
   caja(.1,L-.2,5.98,.31,0x146959,.64)
  }
  if(k===19){
   puerta(.19,.84,2.61,0x535453,6);ventana(2.22,1.42,1.1,.93,2,K,4)
   for(let j=0;j<5;j++)pa(.06+j*L/5,L/5-.09,2.43,1.07,0x98938a,.055,'concretoFoto')
   caja(0,L,2.23,.11,gris);pa(0,L,-.21,1.21,0x746f68,.04,'concretoFoto')
  }
  if(k===18){
   for(let i of [0,3,4]){
    const t=f(i)
    t.pa(0,t.L,-.19,.39,0xf5b823)
    if(i===4)t.aviso(45,.21,.61,.65,1.61,.09,0xd7cfb9)
   }
   puerta(.18,.96,2.61,beige,9);ventana(1.75,1.8,1.12,1.33,3,beige,0)
   aviso(28,6.41,1.14,2.91,.3);aviso(25,6.41,1.14,2.57,.3)
  }
  // Carrera 65B, compresores, lavadero y panadería.
  if(k===17){
   puerta(L*.57,L*.34,2.69,0xe2ded3)
   aviso(8,.15,L-.3,2.91,1.05)
   for(const h of [4.51,7.06,9.67]){
    ventanal(h,2,0x6e7d72,2,1.23)
    caja(0,L,h-.51,.093,0xb8aea2,.24)
    pa(.12,L-.24,h-.36,.057,0x2d6246)
   }
  }
  if(k===16||k===15){
   const lavado=k===16,c=lavado?0xf5bf25:0x194888
   const w=L*(lavado?.39:.3)
   for(const x of [.03,w+.27,L-.25])caja(x,.22,-.21,4.42,c,.21)
   for(let j=0;j<Math.floor(L/.45);j++)pa(.1+j*.45,.451,3.65,.36,j%2?K:c,.19)
   if(lavado)aviso(9,.31,L-.66,3.92,1.17,.258)
   else{aviso(10,w+.13,L-w-.27,3.78,1.12,.28);aviso(11,.19,w-.06,2.44,1.11,.26)}
   ventanal(5.34,3,0x56433b,5,1.3,.15)
   caja(.04,L-.08,5.07,.18,0xb9b3a9,.32)
  }
  if(k===14){
   pa(0,L,-.24,1.07,0xde937b,.021)
   puerta(.32,2.04,2.77,0xdad2bd,7);puerta(4.03,1.05,2.62,YESO,9)
   puerta(L-2.57,2.24,2.73,YESO)
   for(const x of [2.72,5.68])ventana(x,.87,1.1,1.41,2,YESO,0)
   ventanal(3.73,2,YESO,0,1.31)
   aviso(12,L-2.87,2.64,2.84,.83)
   caja(-.07,L+.14,H,.18,0xab5a40,.41)
  }

  if(k===13){
   for(let j=0;j<3;j++){
    const u=j*L/3
    for(let a=0;a<4;a++)ventana(u+.33,L/3-.63,4.14+a*2.82,1.48,3,a?K:YESO,a?5:2)
    yield
    aviso(44,u+.64,L/3-1.28,4.55,.44)
   }
   aviso(13,L*.56,L*.425,3.09,1.03)
   const e=f(2),W=e.L
   e.puerta(.27,W*.35,3.22,B,9);e.puerta(W*.41,1.52,3.25,YESO,8);e.puerta(W*.61,W*.34,3.19,B,9)
   e.aviso(14,.18,W*.41,3.23,1.07)
   for(const j of [0,1,2,3]){
    yield
    for(const x of [.032,.223,.614,.798])e.ventana(x*W,.155*W,4.31+j*2.83,1.55,2,j?K:GR,5)
   }
   e.caja(W*.402,W*.175,3.28,H-2.7,K,.39)
   for(let j=0;j<5;j++)e.ventana(W*.413,W*.153,3.41+j*2.49,2.38,3,K,-1,.42)
   e.caja(W*.4,W*.178,H+.55,.18,GR,.54)
   e.aviso(26,.2,1.04,2.7,.3)
  }
  // Calle 68, desde las motos hasta la tienda de la esquina.
  if(k===12){
   puerta(.17,L*.28,2.78,YESO,8);puerta(L*.33,L*.29,2.78,0xc95c40,7)
   aviso(15,L*.61,L*.35,2.91,.85)
   ventanal(3.99,3,YESO,0,1.46)
   caja(.08,L-.16,6.04,3.25,color,.38,0,'ladrilloFoto')
   ventanal(6.86,3,gris,2,1.53,.41)
   caja(L*.34,L*.64,5.94,.2,gris,.56)
  }
  if(k===10){
   puerta(.15,L*.315,2.76,0x2f2d30,7);puerta(L*.36,L*.118,2.76,0x444540,6)
   aviso(16,.14,L*.44,2.92,1.06)
   pieza(12,.25,L*.4,4.31,1.7)
   aviso(38,.26,L*.4,4.31,1.65,.12)
   for(let i=0;i<4;i++)pa(L*(.52+.128*i),.067,0,3.15,0xad292c,.146)
   pa(L*.52,L*.39,1.67,.065,0xbd2427,.148)
   aviso(17,L*.51,L*.48,3.54,2.31)
  }
  if(k===9){
   caja(.07,L-.14,3.54,2.79,0x893b33,.14)
   puerta(.18,L*.37,2.59,0x164fbb,7);aviso(46,.17,L*.37,2.71,.43)
   ventanal(4.27,2,GR,5,1.48,.21)
   aviso(18,.89,L-1.06,3.21,1.09,.25)
   cara(n===2?'ladrilloFoto':'solid',color,[P(0,H),P(L,H),P(L/2,H+.98)],[0,0,2.6,0,1,.5])
   for(const u of [0,L])varilla(P(u,H,.1),P(L/2,H+.98,.1),.1,0xb64631)
  }
  if(k===8){
   const v=0x215448
   for(let j=0;j<4;j++)pieza(15,.11+L*.123*j,.12*L,-.17,3.64)
   for(let j=0;j<6;j++)caja(L*.098*j,.112,-.25,3.88,beige,.15)
   for(let j=0;j<4;j++)pa(L*(.512+.061*j),.077,.02,3.24,0xbdb7ac,.131)
   for(let j=0;j<3;j++)aviso(32+j,L*(.706+j*.097),L*.094,.25,2.84,.084,0xe1dbca)
   caja(-.04,L+.08,4.98,2.64,v,.16)
   yield
   if(n===2)for(let u=0;u<L;u+=.83){
    caja(u,.062,5.01,2.6,0x142e28,.237)
    if(u<17&&u+.83>=17)yield
   }
   for(const h of [5,7.56])pa(0,L,h,.064,K,.246)
   caja(L*.48,L*.24,3.42,.176,0x263d32,1.04)
   yield
   aviso(19,L*.304,L*.403,5.15,2.05,.39,0)
   aviso(47,L*.432,L*.246,3.74,1,.096,0x978670)
   if(n===2)for(const x of [.26,.48,.7]){
    varilla(P(L*x,7.49,.08),P(L*x,7.75,.78),.035,K)
    caja(L*x-.18,.36,7.69,.22,K,.81,.69)
   }
  }
  if(k===94){
   for(const i of [1,2,3]){
    const e=f(i),W=e.L,N=Math.round(W/1.72)
    if(i!==2)e.pa(0,W,-.22,3.52,K)
    for(let j=0;j<N;j++){
     if(j%3===0)yield
     const u=W*j/N,w=W/N
     e.caja(u,w-.028,3.32,H-3.32,0x302c2a,.2)
     for(let a=0;a<3;a++){
      e.pa(u+.038,w-.088,3.43+a*3.08,2.91,[0x453935,0x615149,0x473937][(j+a)%3],.221,'glass')
      if(n===2)for(let b=1;b<4;b++)e.pa(u,w,3.45+a*3.08+b*.72,.025,K,.233)
     }
     e.caja(u,.083,3.24,H-3.12,0x211e23,.36)
    }
    e.caja(0,W,3.18,.17,K,.4)
    e.caja(0,W,H,.126,K,.4)
    if(i===1){
     for(let j=0;j<3;j++)e.aviso(35+j,W*(.04+j*.207),W*.187,.52,2.03,.11)
     e.puerta(W*.716,W*.21,2.84,0x503733,8)
     e.aviso(27,W*.75,1.12,2.91,.28)
    }
    if(i===2){
     e.aviso(21,-.08,W+.14,3.34,1.39,.46)
    }
    if(i===3){
     e.puerta(W*.12,1.01,2.5,0x3f3a3f);e.puerta(W*.25,1.76,2.64,0x48403f)
     e.aviso(22,W*.21,2.64,2.48,.72)
     e.aviso(23,W*.49,W*.44,.27,2.33)
     e.aviso(20,W*.74,W*.236,3.37,1.17,.43)
    }
   }
  }
 }
 for(const [clave,,,pol] of d[1]){
  if(!sustituye(clave,id))continue
  const k=lote(clave)
  yield* edificio(k,planta(k,pol))
  yield
 }
 if(!n)return

 // La ciudad dibuja los semáforos y los pasos de los cruces principales.
 // Sólo añadimos la demarcación que falta en los ramales interiores.
 const Y=(x,z,h)=>[x,altura(x+X,z+Z)+h,z]
 function piso(r,a,b,c,d,h,color,m='paint'){
  const p=[r(a,c),r(a,d),r(b,d),r(b,c)]
  cara(m,color,p.map(q=>Y(...q,h)),[0,0,0,(d-c)/2,(b-a)/2,(d-c)/2,(b-a)/2,0])
 }
 for(const [a,fin,ancho,verde,siembra] of jardines[id]??[]){
  const L=dist(a,fin),r=eje(a,fin)
  for(let i=0;i<L;i+=3){
   const j=Math.min(L,i+3)
   piso(r,i,j,-ancho,ancho,.346,verde?0x91a768:0xb4aba0,verde?'grass':'paving')
   if(n===2)for(const k of [-1,1]){
    const t=k*ancho
    piso(r,i,j,t-.09,t+.09,.368,0xb2afa2,'solid')
    piso(r,i,j,t+k*.285-.045,t+k*.285+.045,.223,0xffcf35)
    const p=r(i,t+k*.09),q=r(j,t+k*.09)
    cara('solid',0x8c8981,[Y(...p,.15),Y(...q,.15),Y(...q,.368),Y(...p,.368)])
   }
   if(i%24===0)yield
  }
  if(n===2)for(const d of siembra){
   if(!verde)piso(r,d-1.8,d+1.8,-ancho+.13,ancho-.13,.36,0x91a768,'grass')
   for(const s of [-1,1]){
    const [x,z]=r(d+s*1.16,.32*s)
    arbustoOnce(b,X+x,Z+z,.87,.35)
    yield
   }
  }
 }
 if(n!==2)return
 function palo(x,z,h,c=0x888478,r=.105){
  varilla(Y(x,z,.19),Y(x,z,h),r,c)
 }
 for(const [puntos,lado] of tendido[id]??[]){
  for(let i=1;i<puntos.length;i++){
   const p=puntos[i],q=puntos[i-1]
   for(const [s,h] of [[-.81,8.22],[.82,8.22],[.14,7.65],[0,6.88]]){
    const cable=t=>Y(p[0]+(q[0]-p[0])*t+s*lado[0],p[1]+(q[1]-p[1])*t+s*lado[1],h-.5*Math.sin(t*Math.PI))
    for(let j=0;j<4;j++)varilla(cable(j/4),cable((j+1)/4),.014,0x322d2f,'hilo',3)
   }
   yield
  }
 }
 for(const [x,z,[u,v]] of postes[id]??[]){
  palo(x,z,8.71)
  varilla(Y(x-u,z-v,8.12),Y(x+u,z+v,8.12),.048,0x5b5249)
 }
 yield
 for(const [x,z,ang,k,h=2.58] of placas[id]??[]){
  const u=Math.cos(ang)*.36,v=Math.sin(ang)*.36
  const f=frente([x-u,z-v],[x+u,z+v],suelo([x,z]))
  palo(x,z,h+.36,0x858587,.044)
  const l=k===40?8:16
  for(let i=0;i<l;i++){
   const borde=j=>f.P(.36+.349*Math.cos(j*Math.PI*2/l),h+.34*Math.sin(j*Math.PI*2/l),.051)
   cara('solid',0x92979a,[f.P(.36,h,.051),borde(i+.5),borde(i+1.5)])
  }
  f.pa(0,.72,h-.35,.7,B,.068,lamina,recuadro(100+k,.375,.625))
 }
 yield
 if(id==='-12_7'){
  // Caja de no bloqueo de la 72 con la 65B.
  const r=eje([-94.79,-16.28],[-29.1,-5])
  for(const s of [-1,1])for(let k=-8;k<=8;k+=2.25){
   const a=Math.max(-5.28,k-3.42),b=Math.min(5.28,k+3.42)
   if(b<=a)continue
   const p=[[a,s*(a-k)],[b,s*(b-k)],[b,s*(b-k-.2)],[a,s*(a-k-.2)]]
   cara('paint',0xe9b843,(s>0?p:p.reverse()).map(q=>Y(...r(...q),.229)))
  }
  for(const k of [-1,1])piso(r,-5.31,5.31,k*3.32,k*3.32+.13,.232,0xe4b440)
  piso(via,6.74,7.08,-3.48,3.48,.232,B)
  piso(via,60.31,60.63,.07,3.44,.232,B)
  for(const q of bolardos){
   palo(...q,.93,0xd46b25,.053)
   varilla(Y(...q,.66),Y(...q,.78),.055,B)
  }
 }
 if(id==='-11_7'){
  const r=eje([0,0],[-29.1,-5])
  for(let i=-3.31;i<3.25;i+=.86)piso(r,5.25,7.32,i,i+.43,.231,0xeeeae1)
  piso(r,8.39,8.67,-3.49,3.49,.228,0xeae8dd)
 }
 if(id==='-11_8'){
  const r=eje([-11.8,64.4],[-18.2,99.3])
  for(let i=-3.22;i<3.14;i+=.83)piso(r,2.04,3.61,i,i+.41,.234,0xeabd41)
 }
}

// Cada línea comparte el último poste con la que sigue, incluso entre celdas.
const tendido={
 '-12_7':[
  [[[-9.12,5.39],[-30.52,1.04],[-59.64,-3.92],[-88.07,-8.95]],[.16,-.94]],
  [[[-88.07,-8.95],[-93.66,14.26],[-99.72,43.96]],[.94,.19]]],
 '-12_8':[[[[-99.72,43.96],[-76.45,61.04],[-52.75,73.74],[-27.11,86.95]],[.48,-.86]]],
 '-11_8':[[[[-27.11,86.95],[-20.55,84.71],[-16.61,66.21]],[-.94,-.19]]]
}
const postes={}
for(const [id,lineas] of Object.entries(tendido)){
 postes[id]=lineas.flatMap(([puntos,lado],i)=>puntos.slice(i||id!=='-12_7'?1:0).map(p=>[...p,lado]))
}
const placas={
 '-12_7':[[-90.65,-11.18,Math.PI+.19,41,2.06],[-91.63,-9.03,.19,40],[-102.7,46.51,Math.PI+.19,40],[-90.31,-5.41,.19,42,1.93]],
 '-11_8':[[-16.94,69.29,.179,42]]
}
const via=eje([-94.79,-16.28],[-108.2,50.6])
const bolardos=[16,25,35,44,54].map(d=>via(d,-3.23))
export function murosFaroles(id,rect){
 for(const [x,z] of postes[id]??[])rect(X+x,Z+z,.21,.21)
 for(const [x,z] of placas[id]??[])rect(X+x,Z+z,.09,.09)
 if(id==='-12_7')for(const [x,z] of bolardos)rect(X+x,Z+z,.106,.106)
}
const jardines={
 '-12_7':[[[-87.1,-20.61],[-9.26,-7.04],1.52,true,[3,17,34,51,65]]],
 '-12_8':[[[-101.9,60.07],[-83,70.19],1.46,false,[6.3]],[[-82.83,70.28],[-29.65,98.94],.87,false,[17.5,42.3]]]
}
// Quitar sólo los árboles automáticos delante de los portones. El índice de
// espacio.js y el dibujo de arborizacion.js reciben los mismos troncos.
const puertas=[[-3013.8,1771.8],[-3006.3,1734.5],[-2984.8,1734.1],[-2959.2,1738.5],[-2953.3,1822.8],[-2976.2,1810.5],[-2934.9,1821.7],[-2932.7,1807.8]]
export function arboladoOnce(id,d){
 d[3]=d[3].filter(([x,z])=>!puertas.some(([u,v])=>x===u&&z===v))
 for(const [a,b,,,siembra] of jardines[id]??[]){
  const r=eje(a,b)
  for(const s of siembra){
   const [x,z]=r(s)
   if(!d[3].some(([u,v])=>(X+x-u)**2+(Z+z-v)**2<9))d[3].push([X+x,Z+z,7+s%3,1])
  }
 }
}
