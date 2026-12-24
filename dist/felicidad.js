// Calle 82 con carrera 11. Ejes locales de la fachada de la 82 y del patio.
import {altura} from './relieve.js'
import {T,mats} from './render.js'
const u=Math.cos(.08),v=Math.sin(.08),X=565.8,Z=1154.9
const piedra=0xeee6d5,borde=0xdad1bb,negro=0x252b2d
export const reemplazosCefe=new Set([1894511491,1862066328,723400758])
const patio=[[20,21,34,20],[5.4,9,5.5,6],[33,7,6,8],[9,4.4,1.1,1.1],[22,4.4,1.1,1.1]]
export function obstaculosCefe(rect){
 for(const [a,d,w,l] of patio)rect(X+u*a-v*d,Z+v*a+u*d,w,l,.08)
 rect(X+u*31+v*1.6,Z+v*31-u*1.6,11,2.4,.08)
}
function materiales(){
 if(mats.avisos82)return
 const c=document.createElement('canvas')
 c.width=1024;c.height=512
 const g=c.getContext('2d')
 g.textAlign='center';g.textBaseline='middle'
 for(const [i,t] of ['CENTRO FELICIDAD','CHAPINERO','Hornitos','N I S S A N','e s p i r a l'].entries()){
  g.font=['bold 91px Arial','bold 91px Arial','italic bold 99px Georgia','bold 84px Arial','76px Arial'][i]
  g.fillStyle=i===2?'#f3c87f':'#ffffff'
  g.fillText(t,512,51+i*102,980)
 }
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 mats.avisos82=new T.MeshBasicMaterial({map,alphaTest:.4,side:T.DoubleSide})
 mats.cristalCefe=new T.MeshPhongMaterial({color:0x83a5a8,transparent:true,opacity:.31,depthWrite:false,side:T.DoubleSide,specular:0xbfc7ca,shininess:70})
}
// Los vértices de cada forjado comparten cota incluso en el cambio de pendiente.
function taller(b,x,z,ang){
 const U=Math.cos(ang),V=Math.sin(ang),base=altura(x,z)
 function p(a,y,d){
  const i=x+U*a-V*d,j=z+V*a+U*d
  return [i,y+(base-altura(i,j))*Math.min(1,Math.max(0,(y-.31)/3.4)),j]
 }
 function f(m,c,pts,w,h){
  b.face(m,pts,c,[0,0,0,h/3.3,w/3.3,h/3.3,w/3.3,0])
 }
 function caja(a,y,d,w,h,l,c,m='solid'){
  const i=a-w/2,j=a+w/2,k=d-l/2,r=d+l/2,t=y+h
  const A=p(i,y,k),B=p(i,t,k),C=p(j,t,k),D=p(j,y,k),
        E=p(i,y,r),F=p(i,t,r),G=p(j,t,r),H=p(j,y,r)
  f(m,c,[A,B,C,D],w,h);f(m,c,[H,G,F,E],w,h)
  f(m,c,[E,F,B,A],l,h);f(m,c,[D,C,G,H],l,h)
  f('solid',c,[B,F,G,C],w,l);f('solid',c,[E,A,D,H],w,l)
 }
 function cartel(i,a,y,d,w,h,lado=false){
  const Q=(s,t)=>lado?p(a,t,d-s):p(a+s,t,d)
  const k=1-(i+1)*102/512+.002,r=k+.194
  b.face('avisos82',[Q(-w/2,y),Q(-w/2,y+h),Q(w/2,y+h),Q(w/2,y)],0xffffff,[1,k,1,r,0,r,0,k])
 }
 function vano(a,d,l,y,h,lado=false,ritmo=1.67){
  const m=Math.max(1,Math.round(l/ritmo))
  const q=(s,t)=>lado?p(a,t,d-s):p(a+s,t,d)
  for(let i=0;i<m;i++){
   const iz=l*i/m,dr=l*(i+1)/m
   f('glass',i%3?0x858889:0x626b71,[q(iz,y),q(iz,y+h),q(dr,y+h),q(dr,y)],dr-iz,h)
   caja(a+(lado?0:iz),y,d-(lado?iz:0),.087,h,.097,negro)
  }
  for(const t of [y,y+h*.77,y+h-.09])caja(a+(lado?0:l/2),t,d-(lado?l/2:0),lado?.1:l,.083,lado?l:.1,negro)
 }
 return {p,caja,cartel,vano}
}
function* terrazas(b,n){
 const {p,caja,cartel,vano}=taller(b,X,Z,.08)
 const cerca=n===2
 const niveles=[.32,6.55,10.56,16.9,21.4,27.9,33.7,38.7,42.6]
 const volados=[0,1.3,2.35,.92,2.9,3.18,1.85,3.9,4.07]
 const antepecho=(a,d,y,l,lado=false)=>{
  const fin=a+(lado?0:l),otro=d+(lado?-l:0)
  b.face('cristalCefe',[p(a,y,d),p(a,y+1.1,d),p(fin,y+1.1,otro),p(fin,y,otro)],0xffffff)
  caja((a+fin)/2,y+1.05,(d+otro)/2,lado?.068:l,.069,lado?l:.068,0x5d6262)
  if(cerca)for(let i=1;i<l/1.65;i++){
   const s=l*i/Math.ceil(l/1.65)
   caja(a+(lado?0:s),y,d-(lado?s:0),.032,1.09,.032,0x8a9190)
  }
 }
 const balcon=(a,d,y,l)=>{
  caja(a,y,d,l,.47,.85,borde)
  if(!cerca)return
  for(let i=0;i<l*1.45;i++){
   const h=.54+.31*Math.sin(i*12.74+y)
   const s=a-l*.5+.35+i*.68
   for(const r of [-1,1]){
    const hoja=(k,t)=>p(s+k,y+.3+t,d+k*r)
    b.face('oak',[hoja(-.68,0),hoja(.68,0),hoja(.55,h+.52),hoja(-.55,h+.51)],i%3?0x688143:0x879d58)
   }
  }
 }
 // Vestíbulo porticado y locales bajo las primeras terrazas.
 for(const [a,d,w,l] of patio)caja(a,-.15,d,w,6.67,l,piedra,'cement')
 caja(19,6.12,15,36,36.35,23,0x928c7f)
 if(n){
  vano(3.04,10.93,33.83,.4,5.78)
  vano(2.94,30.92,19.9,.44,5.68,true)
  caja(18.8,4.31,10.36,16,.8,.94,0x473934)
  cartel(2,18.8,4.36,9.87,4.7,.66)
  for(const x of [10.9,15.1,19.3,23.5,27.7])caja(x,1.25,10.74,.063,.53,.076,borde)
  caja(6.55,2.6,5.96,3.08,1.51,.16,0x35393a)
  cartel(0,6.55,3.37,5.85,2.92,.42);cartel(1,6.55,2.9,5.85,2.92,.42)
  cartel(0,2.59,3.57,9,4.76,.59,true);cartel(1,2.59,2.84,9,4.76,.59,true)
 }
 for(let j=1;j<niveles.length;j++){
  const y=niveles[j],e=volados[j],techo=j===niveles.length-1
  const w=37.74+e,l=30.8+e
  caja(37.85-w*.5,y-.8,30.85-l*.5,w,.8,l,piedra,'cement')
  if(techo)break
  const h=niveles[j+1]-y-.8
  if(n){
   vano(3.8,3.44,30.6,y,h)
   vano(.95,26,21.75,y,h,true)
   caja(10.5,y,3.1,6.43,h,.95,borde,'cement')
   caja(35.7,y,3.42,3.13,h,.86,borde,'cement')
   antepecho(.28-e,.24-e,y,37.4+e)
   antepecho(.28-e,30.64,y,30.4+e,true)
   if(j%2)balcon(12.4,.84-e,y,12.36)
   else balcon(28,.79-e,y,7.33)
   if(cerca){
    for(let i=0;i<14;i++)caja(1.2+2.62*i,y-.81,1.8,.022,.016,3.42+e,0xb3aa9e)
    for(let i=0;i<8;i++)caja(1.25+4.63*i,y-.827,1.42,.15,.031,.15,0x74716a)
    for(let i=0;i<7;i++)balcon(1.03-e,6+i*3.59,y,1.48)
    // Tallos que cuelgan sobre la fascia y se recortan contra la luz.
    for(let i=0;i<43;i++){
     const s=6.6+(i*.283)%12.2,h=.33+.79*(.5+.5*Math.cos(21*i+y))
     const planta=(t,k)=>p(s+t,y+k,.09-e+.11*t)
     if(j%2)b.face('oak',[planta(-.46,-h),planta(.46,-h),planta(.39,.93),planta(-.39,.93)],i%3?0x54783b:0x73834a)
    }
   }
  }
  yield
 }
 // Escalera exterior. Las zancas siguen los tramos y los descansos
 // horizontales, con vidrio laminado y pasamanos de acero en cada cambio.
 const tramo=(x,y,z,X,Y)=>{
  const l=Math.abs(X-x),alt=Y-y,signo=Math.sign(X-x)
  const q=(s,t,d)=>p(x+(X-x)*s,y+alt*s+t,z+d)
  const quad=(m,c,A,B,C,D)=>b.face(m,signo>0?[A,B,C,D]:[D,C,B,A],c)
  quad('solid',borde,q(0,-.7,-1.12),q(1,-.7,-1.12),q(1,-.7,1.12),q(0,-.7,1.12))
  quad('solid',piedra,q(0,0,1.12),q(1,0,1.12),q(1,0,-1.12),q(0,0,-1.12))
  for(const d of [-1.12,1.12]){
   const cara=(mat,c,a,h)=>{
    const pts=[q(0,a,d),q(0,h,d),q(1,h,d),q(1,a,d)]
    if((d<0)!==(signo>0))pts.reverse()
    b.face(mat,pts,c)
   }
   cara('solid',piedra,-.7,.14)
   if(n){
    cara('cristalCefe',0xfaffff,.14,1.14)
    b.rod('solid',0x545a57,q(0,1.14,d),q(1,1.14,d),.046,.046,5)
    if(cerca)for(let k=0;k<l;k+=1.58)b.rod('solid',0x949f9e,q(k/l,.13,d),q(k/l,1.14,d),.02,.02,4)
   }
  }
  if(cerca&&alt>.1){
   const m=Math.round(alt/.172)
   for(let i=0;i<m;i++){
    const a=x+(X-x)*(i+.5)/m
    caja(a,y+alt*i/m-.06,z,l/m+.009,.067+alt/m,2.23,0xeee6d5)
   }
  }
 }
 for(let i=0;i<7;i++){
  const y=niveles[i],a=niveles[i+1],e=i%2?-1:1
  const d=-volados[i+1]-1.02,s=e===1?4:34
  let x=s
  for(let j=0;j<3;j++){
   const largo=(a-y)*.6,Y=y+(a-y)*j/3
   const X=x+e*largo
   tramo(x,Y,d,X,Y+(a-y)/3)
   if(j<2)tramo(X,Y+(a-y)/3,d,X+e*2.38,Y+(a-y)/3)
   x=X+e*2.38
  }
  x-=e*2.38
  const fin=e===1?37.8:.16
  tramo(x,a,d,fin,a)
  // El ancho del descanso absorbe el desplazamiento de las losas.
  const fondo=-volados[i+1]+.32
  caja((x+fin)*.5,a-.7,(fondo+d)*.5,Math.abs(x-fin),.7,fondo-d,piedra)
  if(i===0)tramo(1,y,d,4,y)
  else{
   const atras=-volados[i]-1.02
   caja(s,y-.69,(atras+d)*.5,3.25,.69,Math.abs(d-atras)+2.25,piedra)
  }
  yield
 }
 if(!cerca)return
 // Adoquín enmarcado, alcorques lineales, bancas de listones y bolardos.
 for(let j=0;j<8;j++){
  const a=1.75+j*4.74
  caja(a,.291,-6.04,4.7,.028,2.79,j%2?0xcac0ad:0xc7b9a8,'paving')
  caja(a,.321,-6.9,4.7,.014,.28,0xc39b56)
  for(let i=0;i<3;i++)caja(a,.337,-6.81-.09*i,4.7,.012,.026,0xe2c27e)
 }
 for(const a of [3,15,36]){
  for(const k of [-1,1])caja(a+k,.31,-5.27,.19,.4,.59,0x676563)
  for(let i=0;i<5;i++)caja(a,.71,-5.54+i*.12,2.66,.075,.106,0x835637)
 }
 for(let j=0;j<15;j++){
  const a=j*2.57
  if(j===4||j===5)continue
  b.rod('solid',0x4a4f50,p(a,.31,-7.66),p(a,1.05,-7.66),.09,.078,7)
  b.rod('solid',0xcbb788,p(a,.89,-7.66),p(a,.96,-7.66),.084,.084,7)
 }
}
// El edificio de oficinas contiguo tiene huecos de tres tamaños sobre
// ladrillo oscuro. La medianera occidental es un muro cortina completo.
function oficinas(b,n){
 const {caja,vano,cartel}=taller(b,608.2,1159.72,.08)
 caja(9.3,-.33,13.58,18.6,28.28,27.16,0x74727b,'brick')
 caja(9.3,27.96,13.58,18.9,.3,27.55,0x3b4144)
 caja(8.6,28.1,15.9,11.4,2.26,14,0x747779)
 if(!n)return
 vano(0,-.066,18.6,.26,3.94)
 vano(-.07,26.9,26.9,.37,27.5,true,2.2)
 for(let j=1;j<=9;j++)caja(-.15,j*2.78,13.44,.17,.095,27.06,negro)
 caja(9.32,4.12,-.2,18.7,1.02,.57,0xaaa9a3)
 cartel(4,4.8,4.22,-.5,4.64,.72)
 for(let j=0;j<6;j++)for(let i=0;i<7;i++){
  const y=j*3.61+6.3,a=i*2.52+1.74,k=(i*17+j*7)%5
  const w=k<2?1.73:.99,h=k<2?1.94:1.06
  caja(a,y,-.12,w+.23,h+.21,.24,0x1e1d23)
  caja(a,y+.11,-.256,w,h,.06,0x939a9e,'glass')
  if(n===2&&k===1)caja(a,y+.12,-.35,w,.088,.43,0x788183)
 }
}
function vitrina(b,n){
 const {caja,vano,cartel}=taller(b,580.1,1133,.093)
 caja(5.66,-.3,-8.9,11.22,10,17.92,0x393c40)
 caja(5.63,9.68,-8.9,11.44,.66,18.06,0x858487)
 if(!n)return
 for(let j=0;j<2;j++){
  const y=.31+j*4.57
  caja(5.64,y,0,11.29,.8,.56,0x555961)
  caja(-.18,y,-8.94,.41,.8,18,0x565860)
  vano(-.45,0,17.8,y+.82,3.78,true,2.78)
  for(let i=0;i<5;i++)caja(1.26+2.17*i,y+.83,.13,2.1,3.73,.072,0x8a9297,'glass')
 }
 for(let k=0;k<5;k++)caja(.07+k*2.76,.23,.2,.17,9.4,.19,0xbebfbe)
 caja(.04,.32,-2.23,.93,10.25,4.98,0xd1d1ce)
 caja(-.04,7.07,-2.21,1.16,3.58,4.92,0xae1d2a)
 cartel(3,-.642,8.4,-2.21,4.32,.73,true)
 caja(5.61,9.07,.33,11.24,1.27,.36,0xbebfc0)
 cartel(3,5.84,9.28,.536,6.2,.88)
}
export function* felicidad(b,t,n){
 if(t.id!=='2_5')return
 materiales()
 yield* terrazas(b,n)
 oficinas(b,n)
 yield
 vitrina(b,n)
}
