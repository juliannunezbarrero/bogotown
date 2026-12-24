// Terminal 1: muros de Catastro y cubierta de OSM, partidos por celda.
// La fachada pública de Salidas y Llegadas sigue en elDorado.js.
import {techoAlto,techoT1} from './elDoradoDatos.js'
import {repartir,superficie,triangulos} from './elDoradoAire.js'
const {hypot,cos,sin,min,max,floor,abs}=Math
// Cota del relieve en la esquina de la fachada (-9847, 2443,9). Es fija para que
// todas las celdas compartan cubierta aunque falte la página de esa esquina.
export const cotaT1=()=>-1.13
export const muelleAlto=13.2,naveAlta=18.4
const chapa=[0xc3c9ca,0xbcc3c5],solares=[0x435d71,0x536b7e]
const giro=.1668,ox=-9300,oz=2400,gu=cos(giro),gv=sin(giro)
// Campos solares medidos sobre la cubierta: [a lo largo, a través].
const campos=[[-585,-378,4,86],[-370,-14,13,37],[-693,-612,114,233],[-862,-790,-4,19],[-853,-790,366,391]]
const borde=(r,x,z)=>{
 let d=1/0
 for(let i=0,j=r.length-2;i<r.length;j=i,i+=2){
  const u=r[i]-r[j],v=r[i+1]-r[j+1],t=max(0,min(1,((x-r[j])*u+(z-r[j+1])*v)/(u*u+v*v||1)))
  d=min(d,hypot(x-r[j]-t*u,z-r[j+1]-t*v))
 }
 return d
}
// Restar la nave alta de la huella baja dejó tiras de 5 a 45 cm y hasta 107 m de
// largo. Una flotaba frente a la fachada, como dos cables. Ancho medio en decímetros.
const astilla=r=>{let a=0,p=0;for(let i=0,j=r.length-2;i<r.length;j=i,i+=2){a+=r[j]*r[i+1]-r[i]*r[j+1];p+=hypot(r[i]-r[j],r[i+1]-r[j+1])}return abs(a)/p<5}
// La chapa sube en curva desde el alero hacia el centro.
const comba=(alta,x,z)=>{const d=min(1,borde(alta?techoAlto:techoT1,x,z)/(alta?34:13));return (alta?3.1:1.3)*(1-(1-d)**2)}
export function* dibujarT1(b,o,id,n,altura,T,mats){
 if(!o.w&&!o.h&&!o.k&&!o.f&&!o.u)return
 const [ci,cj]=id.split('_').map(Number),X=ci*256-128,Z=cj*256-243,h0=cotaT1(altura)
 const Y=(h,x,z)=>h+h0-altura(x,z),P=(x,h,z)=>[x,Y(h,x,z),z]
 const pared=(m,c,x,z,u,v,y0,y1)=>b.face(m,[P(u,y0,v),P(x,y0,z),P(x,y1,z),P(u,y1,v)],c)
 let k=0
 // --- Cubierta en paños de 8 m alineados con el edificio
 const paso=n?8:16
 for(const [lista,alta] of [[o.h,1],[o.k,0]])for(const r of lista??[]){
  if(astilla(r))continue
  const H=alta?naveAlta:muelleAlto
  for(const t of triangulos(T,[r.map((v,i)=>v/10+(i%2?Z:X))])){
   const g=t.map(([x,z])=>[(x-ox)*gu+(z-oz)*gv,-(x-ox)*gv+(z-oz)*gu])
   repartir(g,paso,-1104,-240,1200/paso,(p,i,j)=>{
    if(abs(superficie(p))<.01)return
    const s=-1104+(i+.5)*paso,d=-240+(j+.5)*paso
    const solar=n&&campos.some(c=>s>c[0]&&s<c[1]&&d>c[2]&&d<c[3])&&i%7!==0&&j%5!==4
    const c=solar?solares[(i+j)%2]:i%9===0?0xaab2b5:chapa[j%2]
    if(superficie(p)>0)p.reverse()
    const q=p.map(([a,e])=>{const x=ox+a*gu-e*gv,z=oz+a*gv+e*gu;return P(x,H+comba(alta,x,z)+(solar?.12:0),z)})
    for(let l=2;l<q.length;l++)b.face('solid',[q[0],q[l-1],q[l]],c)
   })
   // Cielo raso oscuro bajo el alero.
   const f=t.map(([x,z])=>P(x,H-1.3,z));if(superficie(t)<0)f.reverse()
   b.face('solid',f,0x596065)
   if(++k%6===0)yield
  }
 }
 for(const [x,z,dx,dz,alta] of o.f??[]){
  const a=x/10+X,e=z/10+Z,u=a+dx/10,v=e+dz/10,H=alta?naveAlta:muelleAlto
  pared('solid',0xc9cecf,a,e,u,v,H-1.02,H+.03);pared('solid',0x7f888c,a,e,u,v,H-1.32,H-1.02)
 }
 yield
 // --- Muros en módulos de 8 m
 for(const [x,z,dx,dz,alta] of o.w??[]){
  const a=x/10+X,e=z/10+Z,l=hypot(dx,dz)/10,u=dx/10/l,v=dz/10/l,A=a+dx/10,E=e+dz/10,nx=v,nz=-u,h=round8(a+e),tope=(alta?naveAlta:muelleAlto)-1.3
  const S=(s,f=0)=>[a+s*u+f*nx,e+s*v+f*nz]
  const corte=(m,c,s0,s1,y0,y1,f=0)=>pared(m,c,...S(s0,f),...S(s1,f),y0,y1)
  // Primer nivel de servicio: concreto, persianas y muelles de equipaje.
  corte('solid',0xa3a6a3,0,l,-3.2,4.6)
  if(n&&l>5){
   if(h%3===0){corte('solid',0x3b4448,l*.14,l*.86,.1,3.7,.05);if(n===2)for(let y=.6;y<3.6;y+=.5)corte('solid',0x566166,l*.14,l*.86,y,y+.07,.07)}
   else if(h%3===1)corte('cristalDorado',0x344845,l*.08,l*.92,2.3,3.7,.05)
   else corte('solid',0x858d8f,l*.3,l*.62,.1,2.6,.05)
  }
  corte('solid',0xcdd1d0,0,l,4.6,5.25,.12)
  // Ventanal verdoso corrido con parteluces de acero.
  const vidrio=[0x46625a,0x3f5b54,0x4c6961][h%3],Y1=tope-.5
  corte('cristalDorado',vidrio,0,l,5.25,Y1);corte('solid',0xb9c0c1,0,l,Y1,tope+.2,.06)
  if(n){
   const m=n===2?max(1,Math.round(l/2.05)):max(1,Math.round(l/4.1)),c=0xc4cbcb
   for(let i=0;i<m;i++){const s=l*i/m;b.rod('solid',c,P(...mezcla(S(s,.09),5.25)),P(...mezcla(S(s,.09),Y1)),.055,.055,4)}
   for(let y=7.4;y<Y1-.5;y+=n===2?2.15:4.3)corte('solid',c,0,l,y,y+.09,.07)
   // Columnas inclinadas que reciben el alero.
   if(l>5&&h%2===0){const p=S(l/2,.7),q=S(l/2,alta?4.4:2.9);b.rod('solid',0x8f989c,P(p[0],.1,p[1]),P(q[0],tope+.1,q[1]),.36,.27,n===2?10:6)}
  }
  if(++k%8===0)yield
 }
 for(const [x,z,dx,dz] of o.u??[]){
  const a=x/10+X,e=z/10+Z,l=hypot(dx,dz),nx=dz/l*2.6,nz=-dx/l*2.6
  pared('cristalDorado',0x425f57,a-nx,e-nz,a+dx/10-nx,e+dz/10-nz,muelleAlto,naveAlta-1.25)
  if(++k%8===0)yield
 }
}
const round8=v=>abs(Math.round(v/8))
const mezcla=([x,z],y)=>[x,y,z]
