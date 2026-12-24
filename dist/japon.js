// Parque Japón y frente de La Tavola Rústica. Piezas propias a escala peatonal;
// la posición se fija al catastro del sector 2_3; el rótulo se dibuja en canvas.
import {arbustoOnce} from './arborizacion.js'
import {T,mats} from './render.js'
const TAU=Math.PI*2
export const reemplazosJapon=new Set([1362419950])

function box(b,col,x,y,z,w,h,d,a=0,mat='solid'){
 b.box(mat,col,x,y,z,w,h,d,a)
}
function rod(b,col,a,c,r=.035,s=r,n=7){b.rod('solid',col,a,c,r,s,n)}
function planta(b,x,z,tipo=0,base=.287){
 // Jardinera de ladrillo bajo, tierra oscura, hojas facetadas y gramíneas.
 box(b,0x8b6550,x,base+.19,z,.78,.38,.78)
 box(b,0x403b30,x,base+.39,z,.67,.06,.67)
 const paleta=[0x42653e,0x658047,0x829351,0x9a9b5a]
 for(let k=0;k<5;k++){
  const a=k*TAU/5+tipo*.8,xx=x+Math.cos(a)*(.12+(k%2)*.08),zz=z+Math.sin(a)*(.12+(k%2)*.08)
  rod(b,paleta[(k+tipo)%paleta.length],[xx,base+.42,zz],[xx+Math.cos(a)*.09,base+.8+(k%3)*.11,zz+Math.sin(a)*.09],.07,.025,5)
 }
}
function parque(b){
 // Pista/cancha que ya existe como polígono OSM. Se realza sin ocultar su borde.
 const a=1.075,cx=584.35,cz=558.1
 const g=.287
 box(b,0x547658,cx,g+.035,cz,23.1,.035,13.4,a)
 // Líneas laterales y perímetro, alineados con la cancha OSM.
 const p=(u,w,y=g+.067)=>[cx+Math.cos(a)*u-Math.sin(a)*w,y,cz+Math.sin(a)*u+Math.cos(a)*w]
 const p3=(u,w,y)=>p(u,w,g+y)
 const line=(u1,w1,u2,w2,col=0xd5d2c0,r=.035)=>rod(b,col,p(u1,w1),p(u2,w2),r,r,5)
 for(const w of [-6.51,6.51])line(-11.4,w,11.4,w)
 for(const u of [-11.4,11.4])line(u,-6.51,u,6.51)
 line(0,-6.51,0,6.51)
 // Arcos de microfútbol con redes de malla sugeridas y postes redondeados.
 for(const u of [-11.15,11.15]){
  for(const w of [-1.5,1.5])rod(b,0xe0ded2,p3(u,w,.067),p3(u,w,2.07),.045,.045,7)
  rod(b,0xe0ded2,p3(u,-1.5,2.07),p3(u,1.5,2.07),.045,.045,7)
  const fondo=u+Math.sign(u)*.8
  for(const w of [-1.5,1.5])rod(b,0xd3d5ca,p3(u,w,2.07),p3(fondo,w,.09),.03,.03,5)
  for(let k=0;k<=10;k++)rod(b,0xaab2a5,p3(u,-1.5+k*.3,2.07),p3(fondo,-1.5+k*.3,.09),.012,.012,4)
  for(let k=1;k<=7;k++)rod(b,0xbabeb5,p3(u+(fondo-u)*k/7,-1.5,2.07-1.98*k/7),p3(u+(fondo-u)*k/7,1.5,2.07-1.98*k/7),.012,.012,4)
  for(const w of [-3.4,3.4])line(u,w,u*.72,w)
  line(u*.72,-3.4,u*.72,3.4)
 }
 // Bancas de tablones con respaldos y patas; fuera de los senderos principales.
 const benches=[[553,598,-.08],[601,593,-.08],[553,576,.05],[606,582,.05],[572,605,0]]
 for(const [x,z,ang] of benches){
  for(let k=-2;k<=2;k++)box(b,0x9b7652,x, g+.48,z+k*.105,1.55,.075,.08,ang)
  for(const h of [.72,.89])box(b,0x97704e,x,g+h,z-.27,1.55,.125,.065,ang)
  for(const u of [-.59,.59]){
   const q=(v,y,w)=>[x+Math.cos(ang)*v-Math.sin(ang)*w,y,z+Math.sin(ang)*v+Math.cos(ang)*w]
   rod(b,0x424943,q(u,g+.04,0),q(u,g+.49,0),.045,.045,5)
   rod(b,0x424943,q(u,g+.45,-.26),q(u,g+.45,.26),.04,.04,5)
   rod(b,0x9b7652,q(u,g+.45,-.23),q(u,g+.97,-.3),.05,.05,5)
  }
 }
 // Pérgola ligera de estancia: vigas color madera, con mesón y luminarias.
 const gx=558,gz=587
 for(const x of [gx-2.8,gx+2.8])for(const z of [gz-2,gz+2])rod(b,0x453b32,[x,g,z],[x,g+2.75,z],.10,.10,6)
 for(let x=-3;x<=3;x+=.5)box(b,0x785b42,gx+x,g+2.81,gz,0.10,.12,4.35,0)
 for(const z of [-2,2])box(b,0x483a30,gx,g+2.88,gz+z,5.8,.16,.16)
 for(const x of [gx-1,gx+1])box(b,0x514536,x,g+.5,gz,.12,1,.5)
 box(b,0x765b43,gx,g+1.03,gz,2.8,.12,.68)
 // Papelera doble y soportes de bicicleta junto a la salida sur.
 for(const x of [602,604]){
  box(b,0x414b46,x,g+.36,611,.36,.72,.36)
  box(b,0x59655e,x,g+.75,611,.44,.08,.44)
  box(b,0x242b27,x,g+.81,611,.19,.025,.19)
 }
 for(const x of [609,610.05,611.1]){
  rod(b,0x626966,[x-.2,g,610],[x-.2,g+.82,610],.035,.035,6)
  rod(b,0x626966,[x-.2,g+.82,610],[x+.2,g+.82,610],.035,.035,6)
  rod(b,0x626966,[x+.2,g+.82,610],[x+.2,g,610],.035,.035,6)
 }
 // Tótem bajo de entrada y placa esmaltada azul, con letras geométricas.
 box(b,0x343d3c,598,g+.8,607,.20,1.6,.20)
 box(b,0x7b563a,598,g+1.78,607,1.9,.66,.12)
 box(b,0x253b45,598,g+1.78,607.08,1.68,.44,.035)
 for(let k=0;k<4;k++)box(b,0xd9cfad,597.46+k*.16,g+1.79,607.105,.085,.22,.02)
 // Pequeñas manchas de arbusto en las esquinas, sin cerrar el paso.
 planta(b,552,601,1,g);planta(b,602,602,2,g);planta(b,555,535,0,g)
}

let cartel=null
function materialCartel(){
 if(cartel)return
 const c=document.createElement('canvas');c.width=768;c.height=256
 const g=c.getContext('2d');g.fillStyle='#28342f';g.fillRect(0,0,c.width,c.height)
 g.strokeStyle='#b49a6a';g.lineWidth=8;g.strokeRect(14,14,c.width-28,c.height-28)
 g.fillStyle='#f0e4c8';g.textAlign='center';g.font='bold 92px Georgia,serif';g.fillText('LA TAVOLA',384,132)
 g.fillStyle='#cbb88f';g.font='28px Georgia,serif';g.fillText('RÚSTICA',384,190)
 cartel=new T.CanvasTexture(c);cartel.colorSpace=T.SRGBColorSpace;cartel.anisotropy=4
 mats.japonCartel ||= new T.MeshBasicMaterial({map:cartel,side:T.DoubleSide,toneMapped:false})
}
// Patio de la casa de la 86A. El frente oscuro y los muebles corresponden al
// pabellón del jardín. Los dos portones laterales dejan libres sus umbrales.
const casa=[574,651,14.6,11.4,-2.856]
const [xT,zT,,,angulo]=casa,cu=Math.cos(angulo),su=Math.sin(angulo)
const sitio=(u,y,v)=>[xT+cu*u-su*v,y,zT+su*u+cu*v]
const muros=[
 [-10.65,19.2,16.7,.32],[8.45,19.2,12.3,.32],
 [-19,-.2,.32,12.4],[-19,14.6,.32,9.2],
 [14.6,6.4,.32,25.6],[-2.2,-6.4,33.6,.32]
]
export function murosTavola(rect){
 for(const [u,v,w,d] of muros){
  const [x,,z]=sitio(u,0,v)
  rect(x,z,w,d,angulo)
 }
}
export function obstaculosJapon(rect){
 // El jardín entra al zaguán a través de un vano central de 2,4 m.
 for(const [u,v,w,d] of [[0,-1.42,14.6,8.56],[-4.25,4.28,6.1,2.84],[4.25,4.28,6.1,2.84]]){
  const [x,,z]=sitio(u,0,v)
  rect(x,z,w,d,angulo)
 }
}
function* tavola(b,d,n){
 if(!d[1].some(p=>p[0]===1362419950))return
 const p=sitio
 const bx=(c,u,y,v,w,h,r,mat='solid',a=0)=>box(b,c,...p(u,y,v),w,h,r,angulo+a,mat)
 const vara=(u,v,y,s,q,h,r,c)=>rod(b,c,p(u,y,v),p(s,h,q),r,r,5)
 const mata=(u,v,h,y=.25)=>{const [x,,z]=p(u,0,v);arbustoOnce(b,x,z,h,y)}
 const madera=0x49382e,metal=0x272825,cal=0xd0bea1
 for(const [u,v,w,r] of muros){
  bx(0xc0b39a,u,1.12,v,w,1.87,r)
  bx(0x81756a,u,.4,v,w+.062,.37,r+.062)
  bx(0x725b47,u,2.09,v,w+.11,.13,r+.11)
  if(n===2){
   const lon=Math.max(w,r),N=Math.ceil(lon/1.06),a=w>r
   for(let k=0;k<N;k++){
    const s=((k+.5)/N-.5)*lon,xx=a?u+s:u+.39*(u<0?1:-1),zz=a?v-.37*Math.sign(v):v+s
    mata(xx,zz,2.35+1.18*Math.sin(k*2.34)**2)
    if(k%4===0)bx(0x998370,a?u+s:u,1.13,a?v:v+s,.46,2.01,.46)
   }
   yield
  }
 }
 // Volumen posterior de la casa y pabellón de terraza con dintel de listones.
 bx(0x4a3930,0,2.23,-1.43,14.6,4.06,8.54)
 bx(0x5c4535,0,4.41,0,14.96,.35,11.77)
 bx(0x3e332e,0,4.7,0,15.11,.25,11.94)
 for(const t of [-1,1]){
  bx(madera,t*4.25,2.25,3.94,6.1,4.03,2.14)
  bx(0x49605c,t*4.19,2.13,5.39,5.41,3.61,.044,'glass')
  for(const j of [1.26,7.04])bx(metal,t*j,2.23,5.43,.37,4.06,.64)
  bx(madera,t*7.22,2.2,3.78,.17,4.1,3.53)
 }
 bx(madera,0,4.19,5.4,14.62,.77,.84)
 if(n!==2)return
 materialCartel()
 for(let k=0;k<9;k++)bx([0x493a32,0x554136,0x40332d][k%3],0,3.87+k*.11,5.84,14.71,.097,.076)
 for(const t of [-1,1]){
  for(let j=0;j<=5;j++)bx(metal,t*(1.52+j*1.063),2.125,5.46,.064,3.49,.11)
  for(const y of [.48,1.5,2.61,3.56])bx(metal,t*4.19,y,5.465,5.39,.057,.105)
  // Hojas abiertas hacia el interior y franja acristalada sobre el paso.
  bx(0x976b42,t*1.035,1.73,4.84,.1,2.77,1.14)
  bx(0x485b55,t*.97,2.05,4.84,.03,1.75,.9,'glass')
  bx(0xc5984a,t*.92,1.43,4.38,.05,.25,.045)
  bx(0xe2c287,t*1.08,3.36,5.68,.19,.32,.19,'warm')
 }
 bx(0x372d27,0,1.89,2.96,2.4,3.16,.12)
 bx(0x9f7755,0,.315,4.42,2.36,.082,3.24)
 for(let k=-3;k<=3;k++)bx(0x725239,k*.32,2.02,3.042,.13,2.86,.06)
 bx(0x372e25,0,3.53,5.6,2.41,.66,.2)
 const placa=(u,v,y,w,h)=>b.face('japonCartel',[p(u-w/2,y,v),p(u+w/2,y,v),p(u+w/2,y+h,v),p(u-w/2,y+h,v)],0xffffff,[0,0,1,0,1,1,0,1])
 placa(0,5.72,3.23,2.25,.58)
 // Puerta del muro hacia el parque. Hojas plegadas y marco con faroles.
 for(const t of [-1,1]){
  bx(0x90745a,t*2.27,1.52,19.17,.48,2.61,.56)
  bx(0x503f33,t*2.27,2.87,19.17,.61,.12,.64)
  bx(0x463e32,t*2.25,2.25,19.56,.27,.48,.27)
  bx(0xf3d59d,t*2.25,2.25,19.71,.19,.32,.04,'warm')
  for(let k=0;k<12;k++)bx(madera,t*2.04,1.37,18.83-k*.151,.10,2.09,.14)
  bx(metal,t*2.04,2.44,17.97,.14,.092,1.93)
  bx(0x705846,-18.94,1.43,8+t*2,.55,2.46,.49)
  mata(t*3.22,18.4,2.72)
 }
 bx(madera,0,2.94,19.18,5.14,.22,.67)
 bx(0x28382f,0,2.86,19.54,2.89,.69,.1)
 placa(0,19.61,2.54,2.77,.62)
 // Deck y camino al comedor. Los tablones siguen la fachada, las losas giran al acceso.
 bx(0x866951,0,.274,9.7,16.8,.085,8.38)
 for(let k=0;k<47;k++)bx([0x977861,0xa18165,0x88694f][k%3],0,.32,5.65+k*.177,16.78,.028,.17)
 for(let k=0;k<9;k++)for(let j=-1;j<=1;j++)bx(k%2?0xb7ad97:0xbeb49f,j*1.02,.28,14.32+k*.86,1.005,.054,.847)
 for(let k=0;k<11;k++)bx(k%2?0xab9c8b:0xb8ab95,-8.95-k*.98,.29,8,.965,.06,2.74)
 for(const t of [-1,1]){
  for(const v of [6.3,10.12])bx(madera,t*7.92,2.23,v,.14,3.88,.14)
  bx(madera,t*7.92,4.12,8,.19,.19,4.91)
  for(let k=0;k<8;k++)mata(t*(2.65+k*1.16),15.39+.47*Math.sin(k),1.32+(k%4)*.43)
  for(let k=0;k<4;k++)mata(t*8.6,9.8+k*1.23,1.33+k*.27)
 }
 bx(madera,0,4.13,10.14,16.12,.18,.18)
 for(let k=-24;k<=24;k++)bx(0x6d5341,k*.33,4.28,8,.073,.14,4.79)
 for(let k=-5;k<=5;k++){
  bx(0x342c22,k*1.42,3.86,10.12,.029,.52,.029)
  bx(0xffddaa,k*1.42,3.57,10.12,.125,.15,.125,'warm')
 }
 yield
 for(const u of [-6,-3,3,6])for(const v of [7.46,11.54]){
  // Mosaico claro, borde de latón y sillas de varilla con cojines de lino.
  bx(0x403931,u,.759,v,.105,.84,.105)
  bx(0x534438,u,.386,v,.66,.096,.52)
  bx(0x917653,u,1.147,v,1.31,.086,.95)
  bx(0xe1d9c6,u,1.21,v,1.29,.053,.93)
  bx(0x577048,u,1.34,v,.106,.235,.106)
  for(const t of [-1,1]){
   const q=v+t*.91
   bx(0xd3c8b1,u,.84,q,.635,.127,.52)
   bx(0xcfc3ad,u,1.145,q+t*.288,.612,.48,.11)
   for(const l of [-.294,.294]){
    vara(u+l,q-t*.21,.342,u+l,q-t*.21,.855,.022,metal)
    vara(u+l,q+t*.21,.342,u+l,q+t*.37,1.46,.022,metal)
    vara(u+l,q-t*.2,.79,u+l,q+t*.29,.79,.022,metal)
   }
   vara(u-.302,q+t*.37,1.46,u+.302,q+t*.37,1.46,.024,metal)
  }
 }
 for(const u of [-7.2,-1.76,1.76,7.2]){
  bx(0x975938,u,.71,6.04,.7,.78,.7)
  mata(u,6.04,1.46,1.06)
 }
}
function balconesVecinos(b,d){
 const ring=d[1]?.find(p=>p[0]===1390083519)?.[3]
 if(!ring)return
 // La fachada norte mira a la casa. Las coordenadas de baranda se miden
 // en el mismo marco que la losa, con origen sobre el lindero y no en el centro.
 const [x,z]=ring[1],[X,Z]=ring[2],a=Math.atan2(Z-z,X-x),c=Math.cos(a),v=Math.sin(a)
 const p=(s,y,d)=>[x+c*s+v*d,y,z+v*s-c*d]
 const pieza=(col,s,y,d,w,h,r)=>box(b,col,...p(s,y,d),w,h,r,a)
 for(const s of [5,15,25]){
  pieza(0x804b38,s-3,.287+17,.14,.5,34,.32)
  for(let k=1;k<=10;k++){
   const y=.287+k*3.05
   pieza(0xc2afa0,s,y,.58,5.8,.22,1.23)
   pieza(0x333c3d,s,y+1.14,1.16,5.74,.06,.065)
   pieza(0x475352,s,y+.34,1.16,5.74,.045,.065)
   for(const u of [-2.8,-1.4,0,1.4,2.8])pieza(0x384343,s+u,y+.61,1.16,.056,1.05,.056)
   for(const t of [-1,1])pieza(0x384343,s+t*2.8,y+1.14,.58,.06,.06,1.16)
   if(k%3===1)pieza(0x5e763e,s-.9,y+.43,.79,2,.57,.47)
  }
 }
}

export function* japon(b,t,n,d){
 if(t.id!=='2_3')return
 yield* tavola(b,d,n)
 if(n!==2)return
 parque(b)
 yield
 balconesVecinos(b,d)
}
