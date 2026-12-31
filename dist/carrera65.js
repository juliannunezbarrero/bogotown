// Carrera 65, de la Avenida Calle 72 a la Calle 70. Los índices son lados de
// las huellas que recibe casasPopulares. Cambian la ochava y el acceso al lubricentro.
import {borde,desde,entre,herramientas,recta} from './nacional.js'

const CURVA=1536793066,ACEITES=116966449,GRIS=207232796,NAVE=2214016596
const BLANCO=0xeee9dc,AZUL=0x164b96,VERDE=0x537556,HIERRO=0x4a4944
const LAD='ladrilloFoto',CAL='concretoFoto',LAMINA='talleres65'
// Frente principal, cornisa, acabado y fachadas. Hacia la 72 el lubricentro
// queda a mano izquierda. El galpón de portón azul cruza el límite de celda.
const predios={
 [CURVA]:[0,7.95,0xbb5645,LAD,esquina],
 [ACEITES]:[2,10.7,0xf5995f,LAD,lubricentro],
 1062344786:[2,6.22,0xd68862,LAD,casaVerde],
 [NAVE]:[2,7.28,0xffebc6,CAL,bodegas],
 2140895431:[3,8.95,0xdfcfb9,CAL,inmobiliaria],
 844543006:[2,11.3,0xbe9163,CAL,tallerAlto],
 1310319322:[3,6.6,0xffe7ca,LAD,pintura],
 1800440990:[1,6.28,0xc76039,CAL,terracota],
 [GRIS]:[7,3.86,0x777980,CAL,casaGris],
 702612266:[0,5.7,0xffffff,CAL,vidrieria],
 1802014036:[7,5.92,0x494946,CAL,perforada]
}
export const sustituye=(id,celda)=>Object.hasOwn(predios,id)&&celda===(id===NAVE?'-12_7':'-11_7')

// Árboles del sembrado regular en los accesos a los talleres y el garaje.
export function arboladoOnce(id,d){
 if(id==='-11_7')d[3]=d[3].filter(([x,z])=>!(x===-2929.7&&z===1792.9||x===-2925.6&&z===1772.4||
  x===-2922.5&&z===1752.9||x===-2917.6&&z===1783.9||x===-2913.3&&z===1759.3))
}

// Redondear entre las dos tangentes. Dibujo y espacio.js comparten la curva.
function redondear(p){
 const a=entre(p[6],p[5],.19),b=entre(p[0],p[1],.2)
 const q=[b,...p.slice(1,6),a]
 for(let j=1;j<8;j++){
  const t=j/8
  q.push(entre(entre(a,p[6],t),entre(p[0],b,t),t))
 }
 return q
}
// En la planta baja la bahía entra hasta la cortina del fondo. Arriba el
// volumen completo se apoya en los dos machones de la fachada.
const FONDO=3.65
function bahia(p){
 const e=borde(p[2],p[3]),a=.31,b=e.largo-1.92
 return [p[0],p[1],p[2],desde(e,a),desde(e,a,-FONDO),desde(e,b,-FONDO),desde(e,b),p[3]]
}
export function huellasCentro(id,p){
 if(id===CURVA)return [redondear(p)]
 if(id===ACEITES)return [bahia(p)]
}

function material(T,mats){
 if(mats[LAMINA])return
 const map=globalThis.document?.createElementNS?new T.TextureLoader().load('./calle/carrera65.webp?v=3ad23226'):new T.Texture()
 map.colorSpace=T.SRGBColorSpace
 map.anisotropy=4
 mats[LAMINA]=new T.MeshPhongMaterial({map,vertexColors:true,specular:0x090909})
}

// Coordenadas sobre el frente de izquierda a derecha, en metros desde el andén.
function fachada(k,i){
 const {p,y,n}=k,e=borde(p[i],p[(i+1)%p.length]),L=e.largo
 const P=(u,h,s=0)=>k.punto(desde(e,L-u,s),y+h)
 const plano=(u,w,h,a,c,s=.02,m='solid')=>k.paño(e,L-u-w,L-u,y+h,a,c,m,s)
 function pieza(j,u,w,h,a,s=.055,c=0xffffff,inicio=0,fin=1){
  if(n!==2)return
  const W=j<8?512:256,H=j<8?128:256
  const x=j%(1024/W)*W+6,z=j<8?Math.floor(j/2)*H+6:518+Math.floor((j-8)/4)*H
  const l=(x+(W-12)*inicio)/1024,r=(x+(W-12)*fin)/1024,t=1-z/1024,b=1-(z+H-12)/1024
  k.b.face(LAMINA,[P(u,h,s),P(u+w,h,s),P(u+w,h+a,s),P(u,h+a,s)],c,[l,b,r,b,r,t,l,t])
 }
 function saliente(u,w,h,a,c,s=.14){
  plano(u,w,h,a,c,s)
  if(n!==2)return
  k.b.face('solid',[P(u,h+a),P(u,h+a,s),P(u+w,h+a,s),P(u+w,h+a)],c)
  k.b.face('solid',[P(u,h),P(u+w,h),P(u+w,h,s),P(u,h,s)],c)
  for(const x of [u,u+w])k.b.face('solid',[P(x,h),P(x,h,s),P(x,h+a,s),P(x,h+a)],c)
 }
 function aviso(j,u,w,h,a){
  if(n!==2)return
  saliente(u-.03,w+.06,h-.035,a+.07,HIERRO,.165)
  pieza(j,u,w,h,a,.173)
 }
 function ventana(u,w,h,a,reja=false,c=BLANCO,div=3){
  plano(u-.07,w+.14,h-.07,a+.14,HIERRO,.032)
  plano(u,w,h,a,c,.048)
  if(n===2&&reja)pieza(14,u+.055,w-.11,h+.055,a-.11,.063)
  else plano(u+.055,w-.11,h+.055,a-.11,0x526575,.063,'glass')
  if(n===2){
   for(let j=1;j<div;j++)plano(u+w*j/div-.022,.044,h,a,c,.074)
   saliente(u-.08,w+.16,h-.105,.09,c,.135)
   if(reja)plano(u,w,h+a*.72,.04,c,.078)
  }
 }
 function puerta(u,w,a,c,j=9){
  plano(u-.05,w+.1,-.13,a+.19,HIERRO,.032)
  if(n===2)pieza(j,u,w,-.1,a+.1,.049,c)
  else plano(u,w,-.1,a+.1,c,.05)
 }
 function taller(u,w,a,c,abierto=false){
  if(!abierto)puerta(u,w,a,0xffffff,12)
  for(const x of [u-.105,u+w])saliente(x,.105,-.1,a+.1,c,.145)
  saliente(u-.11,w+.22,a,.15,c,.2)
  if(n===2){
   pieza(8,u,w,a-.32,.32,.085,0xadaaaa)
   plano(u+w*.22,w*.56,a-.46,.045,0xfff9e3,.06,'warm')
   if(!abierto)pieza(13,u+w*.76,w*.22,.05,a*.48,.088,0xbcb4a7)
  }
 }
 return {L,e,P,plano,pieza,saliente,aviso,ventana,puerta,taller}
}

function* lubricentro(k,f){
 const {L,e,P,plano,ventana,puerta,taller,aviso,saliente,pieza}=f
 puerta(.29,1.27,3.33,0xb2b5b8)
 ventana(.29,1.27,3.42,.54,true,HIERRO)
 const w=L-2.23
 taller(1.92,w,3.88,HIERRO,true)
 plano(1.92,w,-.1,3.97,0x272829,.025-FONDO)
 pieza(12,1.92,w,.02,3.8,.04-FONDO,0x999999)
 const piso=(u,d,h,c)=>k.b.face('solid',[P(u,h,0),P(u+d,h,0),P(u+d,h,-FONDO),P(u,h,-FONDO)],c)
 piso(1.92,w,.025,0x1a4d93)
 // El umbral enlaza la losa horizontal del local con la pendiente del andén.
 const anden=u=>{const [x,,z]=P(u,0,1.44);return [x,.31,z]}
 k.b.face('paving',[anden(1.92),anden(1.92+w),P(1.92+w,.025),P(1.92,.025)],0x99938b,[0,0,w/2,0,w/2,.72,0,.72])
 plano(1.92,w,-.5,.52,0x444446,.004)
 k.piso(recta(e,L-1.92-w/2,-FONDO/2,w,FONDO),0x454443,()=>k.y+3.87,'solid',true)
 if(k.n===2){
  for(const lado of [3,5]){
   piso(lado,1.48,.033,0x27384a)
   for(const x of [lado,lado+1.4])piso(x,.08,.04,0xffbf22)
   for(const v of [.83,2.57]){
    const luz=recta(e,L-lado-.72,-v,1.11,.13)
    k.piso(luz,0xfff9ef,()=>k.y+3.84,'warm',true)
   }
  }
  for(const i of [3,5]){
   const lado=fachada({...k,p:bahia(k.p)},i)
   lado.plano(0,FONDO,0,3.83,0x575859)
   lado.pieza(13,.15,FONDO-.3,.13,2.13,.04,0xaca8a4)
   for(const h of [.08,.63,1.17,1.71,2.25])lado.saliente(.14,FONDO-.28,h,.045,0x888c90,.095)
  }
  yield
 }
 aviso(0,1.64,L-2,4.03,1.16)
 for(const h of [5.62,8.35]){
  ventana(.47,1.72,h,1.54,false,BLANCO,2)
  ventana(L/2-1.21,2.42,h-.16,1.72)
  ventana(L-2.2,1.74,h,1.54,false,BLANCO,2)
  yield
 }
 // Cuarto piso retranqueado, con cerramiento azul y alero de lámina.
 const terraza=recta(e,L/2,-3.58,L-.28,6.6)
 k.prisma(terraza,k.y+10.7,1.98,0x527cb4,0x6f7982)
 saliente(0,L,10.52,.18,0xcb8459)
 for(let j=0;j<=6;j++)plano(.12+j*(L-.3)/6,.06,10.7,2,0x969ba0,-.24)
 k.prisma(recta(e,L/2,-3.6,L+.1,7.43),k.y+12.68,.105,0x7b8790)
}

function* esquina(k,f){
 const {L,plano,ventana,puerta,taller,aviso,pieza}=f
 plano(0,L,-.35,3.48,BLANCO)
 plano(0,L,-.35,1.33,AZUL,.026)
 puerta(.17,1.02,2.68,0xa6a695,10)
 taller(1.68,L-2.1,2.61,BLANCO)
 aviso(1,1.49,L-1.71,2.81,.38)
 aviso(4,1.02,L-1.34,3.36,.77)
 ventana(.86,L-1.69,4.55,1.45,true)
 ventana(.98,1.79,6.49,1.09,true)
 yield
 // Balcón y antepecho de calados siguiendo la ochava, desde la 65 hasta la 72.
 for(let j=0;j<8;j++){
  const r=fachada(k,13-j),w=r.L
  r.plano(0,w,-.33,3.55,BLANCO)
  r.plano(0,w,-.33,1.37,AZUL,.026)
  r.plano(0,w,.01,2.67,0x242729,.04)
  r.pieza(13,-.01,w+.02,.02,2.65,.055,0x77726a,j%4/4,(j%4+1)/4)
  r.pieza(13,-.024,w+.048,.02,1.07,.127,0xeee9dd,j%4/4,(j%4+1)/4)
  r.plano(-.03,w+.06,1.08,.055,BLANCO,.142)
  r.plano(0,.036,.02,1.06,BLANCO,.135)
  r.pieza(0,-.014,w+.028,2.72,.67,.08,0xffffff,j/8,(j+1)/8)
  r.saliente(-.035,w+.07,3.46,.15,0x4c565d,.42)
  r.plano(0,w,4,1.86,0x68757c,.038,'glass')
  r.plano(0,.048,4,1.86,BLANCO,.058)
  r.saliente(-.035,w+.07,6.18,.16,0xa48c74,.29)
  r.pieza(15,-.01,w+.02,6.53,1.15,.044,0xffffff,0,.29)
  if(k.n===2){
   for(const a of [3.69,4.53])r.plano(-.08,w+.16,a,.038,BLANCO,.39)
   for(const u of [-.035,w*.5])r.plano(u,.026,3.61,.94,BLANCO,.39)
   for(const s of [-1,1]){
    const a=w*.5-s*w*.42,b=w*.5+s*w*.42
    k.b.face('solid',[r.P(a,3.7,.39),r.P(a+.022,3.7,.39),r.P(b+.022,4.52,.39),r.P(b,4.52,.39)],BLANCO)
   }
  }
  if(j%2)yield
 }
 const lado=fachada(k,5)
 lado.plano(0,lado.L,-.27,1.27,AZUL)
 lado.puerta(.28,1.24,2.85,0x80322b)
 lado.aviso(7,1.72,1.08,2.72,.31)
 lado.ventana(1.69,2.16,4.27,1.45,true)
 lado.ventana(4.28,1.55,4.27,1.45,true)
 lado.pieza(15,0,3.75,6.52,1.16)
 pieza(15,L-1.17,1.17,6.52,1.16)
 k.prisma(recta(f.e,L*.42,-3.36,3.9,4.21),k.y+7.95,1.22,0x949da0,0x40748d)
}

function* casaVerde(k,{L,plano,ventana,puerta,saliente}){
 plano(0,L,-.21,3.1,VERDE)
 saliente(-.05,L+.1,2.92,.27,VERDE,.34)
 for(let i=0;i<4;i++)puerta(.25+.785*i,.75,2.58,BLANCO,10)
 puerta(3.73,1.08,2.58,BLANCO,10)
 ventana(4.96,2.46,1.09,1.46,true)
 ventana(.76,2.05,3.91,1.37,true)
 ventana(4.04,2.87,3.91,1.37,true)
}

function* bodegas(k,{L,ventana,puerta,taller,plano,saliente,pieza}){
 const w=L*.53
 taller(.28,w-.59,4.69,AZUL)
 // Hojas corredizas por delante de la cortina enrollable.
 for(const [u,d] of [[.29,1.31],[w-2.72,2.41]]){
  plano(u,d,-.1,4.76,AZUL,.105)
  pieza(9,u,d,-.1,4.76,.119,0x3079d1)
 }
 ventana(.81,w-1.62,5.21,1.61,true,HIERRO,6)
 saliente(w-.13,.21,0,7.21,0xc5ae8e)
 plano(w,L-w,-.18,3.8,0xd0ad88)
 puerta(w+.19,3.5,3.34,0x21406b,8)
 puerta(w+3.99,1.01,3.34,0x293d61)
 for(const u of [w+.43,w+2.95])ventana(u,1.86,4.46,1.45,true,HIERRO,2)
}

function* inmobiliaria(k,{L,ventana,puerta,aviso,saliente}){
 for(let j=0;j<2;j++){
  const x=j*L/2
  puerta(x+.22,L/2-.44,2.71,0x65544a,8)
  ventana(x+.72,2,3.65,1.55,true)
  ventana(x+.72,2,6.57,1.37)
 }
 saliente(.04,L-.08,5.82,.14,AZUL)
 aviso(6,L/2-1.13,2.26,6.35,1.52)
}

function* tallerAlto(k,{L,ventana,puerta,plano,saliente}){
 puerta(.23,2.43,4.36,0xd07a46)
 puerta(3.11,L-4.5,2.8,0xbd7848)
 puerta(L-1.22,1,2.8,0xb55b38)
 ventana(3.11,L-3.61,3.81,1.18,false,HIERRO)
 for(const h of [6.08,9.03]){
  plano(.12,L-.24,h-.1,1.76,HIERRO)
  for(const u of [.29,L*.53])ventana(u,L*.41,h,1.53,false,HIERRO)
  saliente(0,L,h-.3,.16,0x95714e,.26)
 }
}

function* pintura(k,{L,taller,plano,ventana,aviso}){
 plano(0,L,-.2,3.68,0x39383b)
 taller(L*.34,4.41,3.01,HIERRO)
 aviso(5,L*.34,4.4,3.21,.93)
 for(let j=0;j<4;j++)ventana(.47+L*j/4,2.08,4.48,1.23,true,HIERRO)
}

function* terracota(k){
 for(const i of [1,2]){
  const {L,plano,ventana,puerta,aviso}=fachada(k,i)
  plano(0,L,-.33,1.48,VERDE)
  ventana(.44,1.75,1.31,1.26,true,VERDE)
  ventana(.57,1.63,4.23,1.34,false,VERDE,2)
  ventana(L-2.82,2.12,4.03,1.62,false,VERDE)
  puerta(L-2.63,2.22,2.6,0x498375,10)
  if(i===1)aviso(7,.32,1.24,2.93,.34)
  yield
 }
}

function* casaGris(k,{L,P,plano,puerta,ventana,saliente}){
 for(let j=0;j<12;j++)plano(j*L/12,.016,.06,3.62,0x9d968c)
 for(const a of [.83,2.96])plano(0,L,a,.027,0x898279)
 saliente(0,L,3.63,.18,0xb5b0a8,.16)
 for(let j=0;j<3;j++)puerta(.42+j*.92,.89,2.47,0xe2e4e3,10)
 puerta(5.08,1.09,2.45,0xb3afaa)
 ventana(8.81,2.36,1.16,1.41,true,0x908c84,6)
 if(k.n!==2)return
 yield
 // El adoquín sigue la pendiente del andén. La rampa baja hacia el bordillo.
 const punto=(u,s,h)=>{const [x,,z]=P(u,0,s);return [x,h,z]}
 for(let j=0;j<20;j++)for(let i=0;i<5;i++){
  const u=j*L/20,v=(j+1)*L/20,s=.02+i*.624,t=s+.624
  const h=j<6?.4-s*.026:.317,g=j<6?.4-t*.026:.317
  const gris=j===5||j>6&&(i===2||j%4===2&&i>0&&i<4)
  k.b.face(gris?'paving':'pavers',[punto(u,t,g),punto(v,t,g),punto(v,s,h),punto(u,s,h)],gris?0x666565:0xab7969,
   [u/3,t/3,v/3,t/3,v/3,s/3,u/3,s/3])
  if(i===4&&j%5===4)yield
 }
}

function* vidrieria(k,{L,ventana,puerta,taller,plano,aviso,saliente}){
 plano(0,L,-.31,1.91,AZUL)
 ventana(.51,2.52,1.13,1.72,true,0x27528a,5)
 puerta(3.41,1,2.9,0x30579d,10)
 aviso(2,.37,3.72,3.56,1.38)
 taller(4.95,L-5.21,3.55,AZUL,true)
 plano(4.95,L-5.21,-.1,3.64,0x23242b,.041)
 if(k.n===2)for(const u of [5.04,L-1.46]){
  for(let j=0;j<3;j++){
   const x=u+j*.12,s=.058+j*.018
   plano(x,1.06,.04,2.46-j*.24,0xc6c7c7,s)
   plano(x+.04,.98,.09,2.36-j*.24,0x537484,s+.006,'glass')
  }
  saliente(u,1.3,.07,.1,HIERRO,.14)
 }
 aviso(3,4.88,L-5.13,3.92,1.26)
}

function* perforada(k){
 const tonos=[0x353337,0xaaaaa9,0xfaf6ed,0x737278]
 for(const i of [7,6,5]){
  const {L,plano,pieza}=fachada(k,i),m=Math.round(L/2.88)
  for(let j=0;j<m;j++)for(let a=0;a<4;a++){
   const w=L/m,h=1.34,c=tonos[(j*3+a*2+(a>1?1:0))%4]
   if(k.n===2)pieza(11,w*j,w-.018,.31+a*h,h-.015,.038,c)
   else plano(w*j,w,.31+a*h,h,c)
  }
  yield
 }
}

export function* dibujar(b,t,n,d,altura,T,mats){
 if(n===2)material(T,mats)
 const herramientas65=herramientas(b,altura,T)
 for(const [id,,,ring] of d[1]){
  if(!sustituye(id,t.id))continue
  const [i,h,c,m,vestir]=predios[id],p=id===CURVA?redondear(ring):ring
  const y=altura(...entre(p[i],p[(i+1)%p.length],.5))+.29
  const k={...herramientas65,n,p,y}
  // Las medianeras y cubiertas salen del mismo contorno, incluidos los patios.
  const base=Math.min(y,...p.map(q=>altura(...q)))-.65
  const materialMuro=n===2?m:'solid'
  if(id===ACEITES&&n){
   k.prisma(bahia(p),base,y+3.88-base,c,0x46413c,materialMuro)
   k.prisma(p,y+3.88,h-3.88,c,0x89847b,materialMuro)
  }else k.prisma(p,base,y+h-base,c,0x89847b,materialMuro)
  if(n)yield* vestir(k,fachada(k,i))
  else if(id===ACEITES)k.prisma(recta(borde(p[2],p[3]),4,-3.58,7.8,6.6),y+h,2.08,0x527cb4)
  yield
 }
}
