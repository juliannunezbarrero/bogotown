// Autopista con 125. Las cuatro huellas son las del atlas, en metros.
import {volumen,emitirModelo,rectangulosFrente} from './frentes85.js'

const sapiencia=994648653,ala=1978850512,restaurante=1824078781,quiosco=699055957
const grafito=0x2c3031,aluminio=0xa7b0b3,crema=0xe3e1d9,tierra=0x9b6349
function rotulos(T,mats){
 if(mats.avisos125)return
 const c=document.createElement('canvas')
 c.width=1024;c.height=512
 const g=c.getContext('2d')
 g.textAlign='center';g.textBaseline='middle'
 for(const [i,texto,fondo,tinta] of [
  [0,'JAVERIANA','#192e47','#ffffee'],[1,'TORRE    SAPIENCIA','#4b352e','#fff7e5'],
  [2,'McDonald’s','#302c2b','#ffffff'],[3,'AutoMac','#b12826','#ffffff']
 ]){
  g.fillStyle=fondo;g.fillRect(0,i*128,1024,128)
  g.fillStyle=tinta;g.font='bold '+(i===1?73:96)+'px Arial';g.fillText(texto,512,i*128+65)
 }
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 mats.avisos125=new T.MeshPhongMaterial({map,specular:0x181818,emissive:0x080807})
}
function aviso(f,k,x,y,w,h,d){
 const top=1-k*.25-.004,bot=top-.242
 f.placa(x-w/2,x+w/2,y,y+h,d,0xffffff,'avisos125',[1,bot,1,top,0,top,0,bot])
}
function frente(b,nivel,r,i){
 const [x,z]=r[i],[X,Z]=r[(i+1)%r.length]
 const L=Math.hypot(X-x,Z-z)
 return volumen(b,nivel,x,z,(X-x)/L,(Z-z)/L,L)
}
function techo(T,b,r,h){
 const t=T.ShapeUtils.triangulateShape(r.map(([x,z])=>new T.Vector2(x,z)),[])
 for(const a of t)b.face('solid',a.reverse().map(i=>[r[i][0],h,r[i][1]]),0x737374)
}
const bolardos=[.48,.67,.86,.95],escalera=w=>[w*.34,w*.66],totem=[-1506.3,-2757.2]
export function obstaculosAutoNorte(rectangulo,id,r){
 if(id===sapiencia){
  const {w,caja}=rectangulosFrente(rectangulo,r,2)
  // Bajo el descanso queda paso libre. Bloquear únicamente el tramo
  // descendente donde los escalones y sus barandas llegan a la acera.
  caja(...escalera(w),3.23,9.84)
 }
 if(id!==restaurante)return
 const {w,caja}=rectangulosFrente(rectangulo,r,4)
 for(const k of bolardos)caja(w*k-.07,w*k+.07,3.97,4.11)
 caja(.19*w,.43*w,4.83,5.75)
 caja(.07*w-.81,.07*w+.81,4.8,5.72)
 for(const j of [w*.09+.13,w*.43-.13])caja(j-.052,j+.052,4.48,4.59)
 for(let j=w*.09+1;j<w*.43-.5;j+=2.53)caja(j-.97,j+.97,2.27,3.33)
 rectangulo(...totem,.42,.36,Math.atan2(.312,-.95))
}
function* universidad(T,b,nivel,r,anexo){
 const alto=34.4
 techo(T,b,r,alto)
 for(let i=0;i<r.length;i++){
  yield
  if(i===(anexo?2:3))continue // medianera común de las dos huellas
  const f=frente(b,nivel,r,i)
  const {w,placa,caja,vidrio,cerca}=f
  const n=Math.max(3,Math.round(w/2.82)),m=w/n
  placa(0,w,-.4,alto,0,tierra,'brick',[0,0,0,14,w/2,14,w/2,0])
  // Basamento acristalado de dos niveles y antepechos en gran formato.
  for(let j=0;j<2;j++){
   const y=.18+j*3.9
   vidrio(.04,w-.04,y,y+3.49,.08,n*2)
   caja(-.07,w+.07,y+3.49,y+3.9,.28,.03,0x6f5243)
  }
  for(let j=0;j<8;j++){
   if(j===4)yield
   const y=7.98+j*3.24
   placa(0,w,y,y+.31,.12,0x865640)
   for(let k=0;k<n;k++){
    const a=k*m+.21,e=(k+1)*m-.19
    placa(a,e,y+.34,y+3.16,.087,0x354953,'glass')
    if(cerca){
     placa(a+m*.39,a+m*.39+.057,y+.36,y+3.16,.13,grafito)
     placa(a,e,y+2.35,y+2.41,.14,grafito)
    }
   }
   if(cerca)placa(0,w,y+.24,y+.295,.18,0x614638)
  }
  // Machones profundos con caras de distinto tono al pasar por la vía.
  for(let k=0;k<=n;k++){
   const a=Math.max(0,k*m-.21),e=Math.min(w,k*m+.21)
   caja(a,e,7.78,alto,.56,.02,k%3?0xaa775a:0x976248)
   if(cerca)placa(a,a+.055,7.78,alto,.57,0xcd9d76)
   if(k%2===0)caja(a,e,.16,7.78,.31,0,0x73523e)
  }
  caja(-.08,w+.08,alto-.52,alto+.11,.61,-.11,tierra)
  placa(0,w,alto+.11,alto+1.03,-.15,0x64818b,'glass')
  if(anexo){
   if(i===3){
    caja(.12,w-.12,3.76,4.08,3.24,0,0xb08a71)
    caja(.38,w-.38,4.08,4.64,3.25,2.02,tierra)
    caja(.48,w-.48,4.64,5.19,3.09,2.11,0x50693a)
    if(cerca)for(let j=.6;j<w-.5;j+=.35)
     placa(j,j+.46,4.86,5.46+.25*Math.cos(j*3),3.17,0x819c57,'ash')
    f.acceso(w*.4,4,3.1,.36)
   }
   continue
  }
  if(i!==2)continue
  aviso(f,0,w*.48,30.48,9.8,1.52,.63)
  aviso(f,1,w*.5,6.88,7.94,.92,.59)
  f.acceso(w*.24,3.4,3.01,.38)
  yield
  // Balcón de acceso, jardineras y escalera de subida al segundo nivel.
  caja(.12,w-.12,3.76,4.08,3.24,0,0xb08a71)
  vidrio(w*.31,w*.69,4.1,6.86,.41,6)
  const [a,e]=escalera(w)
  for(let k=0;k<22;k++){
   const y=4.08-(k+1)*3.9/22
   caja(a,e,y,y+3.9/22,3.54+k*.30,3.23+k*.30,0xc3b8a6)
  }
  // Pasamanos a ambos lados de la escalera de la terraza.
  for(const s of [a+.18,e-.18]){
   for(let j=0;j<22;j+=3){
    const y=4.08-j*3.9/22
    caja(s-.032,s+.032,y-.07,y+.96,3.34+j*.3,3.28+j*.3,aluminio,'steel')
   }
   const rail=[f.p(s,5.05,3.24),f.p(s,5.13,3.24),f.p(s,1.23,9.84),f.p(s,1.15,9.84)]
   f.cara(rail,aluminio,'steel')
   f.cara(rail.slice().reverse(),aluminio,'steel')
  }
  for(const [s,t] of [[.4,a-.16],[e+.16,w-.4]]){
   caja(s,t,4.08,4.64,3.25,2.05,tierra)
   caja(s+.08,t-.08,4.64,5.17,3.12,2.16,0x49633a)
   if(cerca)for(let j=s+.1;j<t-.18;j+=.32)
    placa(j,j+.4,4.79,5.36+.28*Math.cos(j*4),3.18,0x839f55,'ash')
  }
 }
}
function arcos(f,x,y,w,h,d){
 // Dos arcos segmentados, visibles también desde el reverso del tótem.
 for(const lado of [-1,1])for(let i=0;i<16;i++){
  const arco=(j,r)=>f.p(x+w*(lado*.235-r*Math.cos(j*Math.PI/16)),y+h*Math.sin(j*Math.PI/16)**.64,d)
  const a=arco(i,.235),b=arco(i+1,.235)
  const v=f.p(w*.079,y,d),o=f.p(0,y,d)
  const borde=p=>p.map((t,j)=>t+v[j]-o[j])
  const q=[a,b,borde(b),borde(a)]
  f.cara(q,0xffbd05)
  f.cara(q.slice().reverse(),0xffbd05)
 }
}
function* local(T,b,nivel,r,pequeno){
 const h=pequeno?3.15:4.69
 techo(T,b,r,h)
 for(let i=0;i<r.length;i++){
  yield
  const f=frente(b,nivel,r,i)
  const {placa,caja,vidrio,w,cerca}=f
  placa(0,w,-.35,h,0,0x8e5138,'brick',[0,0,0,2,w/2,2,w/2,0])
  placa(0,w,.14,.47,.07,grafito)
  caja(-.06,w+.06,h-.89,h,.19,-.08,grafito)
  if(w<3)continue
  const n=Math.ceil(w/1.63)
  vidrio(.35,w-.35,.51,h-1.11,.12,n)
  caja(.21,w-.21,h-1.24,h-1.08,.8,.02,crema)
  if(pequeno){
   arcos(f,w*.48,h-.83,1.12,.73,.24)
   continue
  }
  if(w<7)continue
  for(let a=.08;a<w-.22;a+=5.28)caja(a,a+.21,.16,h-.89,.25,.04,0x9b6347)
  aviso(f,2,w*.50,h-.87,Math.min(w*.49,7.16),.82,.25)
  arcos(f,w*.17,h-.82,1.22,.77,.29)
  if(i!==4)continue
  f.acceso(w*.58,3.6,3.18,.41)
  yield
  // Borde de la terraza, jardineras y estacionamiento frente al local.
  f.jardin(w*.31,w*.24,5.28)
  f.jardin(w*.07,1.62,5.25)
  caja(w*.47,w*.97,.058,.123,14.04,8.33,0x62676b)
  for(let j=0;j<6;j++){
   const t=w*.51+j*2.53
   caja(t,t+.09,.122,.131,13.75,8.68,0xd8d7c4)
   if(j!==5)caja(t+.55,t+1.97,.123,.26,9.35,9.1,0xe7a521)
  }
  for(const k of bolardos){
   const x=w*k
   caja(x-.07,x+.07,.13,1.02,4.11,3.97,grafito)
   placa(x-.07,x+.07,.79,.88,4.12,0xf5b512)
  }
  // Terraza con lona clara, mástiles y bancos en el frente sur.
  const s=w*.09,e=w*.43
  caja(s,e,3.01,3.16,4.6,.2,0xeee8d9)
  for(const j of [s+.13,e-.13])caja(j-.052,j+.052,.14,3.52,4.59,4.48,aluminio)
  if(cerca)for(let j=s+1;j<e-.5;j+=2.53){
   caja(j-.39,j+.39,.77,.85,3.27,2.29,0xb08c68)
   caja(j-.06,j+.06,.18,.77,2.81,2.69,grafito)
   for(const k of [-.76,.76])caja(j+k-.21,j+k+.21,.18,.53,3.33,2.27,0x87533b)
  }
 }
 if(pequeno)return
 // Tótem de dos caras orientado al flujo de la Autopista.
 const f=volumen(b,nivel,...totem,-.95,.312)
 f.caja(-.21,.21,.15,8.6,.18,-.18,0x434543)
 f.caja(-1.58,1.58,6.12,8.98,.21,-.21,0xa82b28)
 for(const lado of [1,-1]){
  const g=volumen(b,nivel,...totem,-.95*lado,.312*lado)
  arcos(g,-.1,6.87,2.35,1.87,.25)
  aviso(g,3,0,6.22,2.61,.56,.27)
 }
}
export function autoNorte(T,mats,b,id,nivel,ring,diferir=false){
 if(id!==sapiencia&&id!==ala&&id!==restaurante&&id!==quiosco)return false
 if(!ring||ring.length<4)return false
 rotulos(T,mats)
 const pasos=id===sapiencia||id===ala?universidad(T,b,nivel,ring,id===ala):local(T,b,nivel,ring,id===quiosco)
 return emitirModelo(pasos,diferir)
}
