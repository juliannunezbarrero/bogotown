// Socoda y Oralmedic, Avenida Calle 72 #83-54. La huella y la colisión
// siguen siendo las del predio catastral; el dibujo sustituye la casa genérica.
import {anchoLetras,trazar} from './letrasCalle.js'
const ID=2208691999,CELDA='-23_4',ALTO=9.6
export const sustituye=(id,celda)=>id===ID&&celda===CELDA

export function* dibujar(b,t,n,d,altura,T){
 if(t.id!==CELDA)return
 const predio=d[1].find(p=>p[0]===ID)
 if(!predio)return
 const r=predio[3],base=r.reduce((s,[x,z])=>s+altura(x,z),0)/r.length
 const punto=(x,y,z)=>[x,base+y-altura(x,z),z]
 const fachada=(a,c)=>{
  const dx=c[0]-a[0],dz=c[1]-a[1],l=Math.hypot(dx,dz),nx=dz/l,nz=-dx/l
  const P=(u,y,s=0)=>punto(a[0]+dx*u/l+nx*s,y,a[1]+dz*u/l+nz*s)
  const pano=(u,v,y,h,color,s=.012)=>b.face('solid',[P(v,y,s),P(u,y,s),P(u,y+h,s),P(v,y+h,s)],color)
  // El material compartido de la ciudad aporta reflejos al cristal. La
  // codificación de UV evita las persianas de una fachada residencial.
  const cristal=(y,h,color)=>b.face('glass',[P(l,y,0),P(0,y,0),P(0,y+h,0),P(l,y+h,0)],color,[2,-1024,0,-1024,0,-1023,2,-1023])
  return {l,nx,nz,P,pano,cristal}
 }
 for(let i=0;i<r.length;i++){
  const a=r[i],c=r[(i+1)%r.length],f=fachada(a,c)
  if(f.l<.05)continue
  const frente=f.nz>.28&&(a[1]+c[1])*.5>884
  if(!frente||!n){f.pano(0,f.l,0,ALTO,frente?0x68797c:0x989a99,0);continue}
  // Tres plantas acristaladas y las franjas azul y roja de los locales.
  if(n===2)f.cristal(0,2.75,0x819ba0)
  else f.pano(0,f.l,0,2.75,0x718c90,0)
  f.pano(0,f.l,2.75,.76,(a[0]+c[0])*.5< -6015?0x27538b:0xa52b3b,0)
  if(n===2)f.cristal(3.51,2.32,0xb3c6c7)
  else f.pano(0,f.l,3.51,2.32,0xa9c0c2,0)
  f.pano(0,f.l,5.83,.72,0x27568e,0)
  if(n===2)f.cristal(6.55,3.05,0xa4bcbf)
  else f.pano(0,f.l,6.55,3.05,0x9eb7ba,0)
  // Pilares oscuros con canto visible: separan las vitrinas y sostienen
  // la banda del aviso, sin salirse de la huella hacia los lados.
  const pilar=(u,v)=>{
   const P=f.P,y=.02,h=2.73,s=.09
   f.pano(u,v,y,h,0x1d2426,s)
   b.face('solid',[P(u,y,0),P(u,y+h,0),P(u,y+h,s),P(u,y,s)],0x303638)
   b.face('solid',[P(v,y,0),P(v,y,s),P(v,y+h,s),P(v,y+h,0)],0x303638)
  }
  pilar(0,Math.min(.28,f.l))
  if(i===6)pilar(Math.max(0,f.l-.28),f.l)
  if(n===2){
   // Montantes planos sobre el vidrio; no se crean materiales ni objetos por cuadro.
   for(let u=.08;u<f.l;u+=1.18){
    f.pano(u,Math.min(u+.055,f.l),.05,2.65,0x313a3c,.025)
    f.pano(u,Math.min(u+.045,f.l),3.55,2.24,0xaab9b8,.025)
    f.pano(u,Math.min(u+.045,f.l),6.6,2.94,0xaab9b8,.025)
   }
   // Los rótulos se dibujan como trazos vectoriales, sin usar la fotografía.
   const texto=i===3?'SOCODA':i===6?'ORTODONCIA':null
   if(texto){
    const alto=texto==='SOCODA'?.48:.42,y=texto==='SOCODA'?2.89:5.98
    const ancho=anchoLetras(texto,.12)*alto,inicio=(f.l-ancho)/2
    if(inicio>0)for(const forma of trazar(texto,alto,{grueso:.12,sep:.12,pasos:6})){
     const pts=forma.map(([u,v])=>f.P(f.l-inicio-u,y+v,.035))
     const A=pts[0],B=pts[1],C=pts[2],nx=(B[1]-A[1])*(C[2]-A[2])-(B[2]-A[2])*(C[1]-A[1]),nz=(B[0]-A[0])*(C[1]-A[1])-(B[1]-A[1])*(C[0]-A[0])
     if(nx*f.nx+nz*f.nz<0)pts.reverse()
     b.face('solid',pts,0xf0f1ee)
    }
   }
  }
  yield
 }
 // Cubierta triangulada dentro de la huella irregular.
 for(const tri of T.ShapeUtils.triangulateShape(r.map(([x,z])=>new T.Vector2(x,z)),[])){
  const p=tri.map(i=>r[i]),[a,c,e]=p
  if((c[0]-a[0])*(e[1]-a[1])-(c[1]-a[1])*(e[0]-a[0])>0)p.reverse()
  b.face('solid',p.map(([x,z])=>punto(x,ALTO,z)),0x878987)
 }
}
