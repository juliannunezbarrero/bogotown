// Lo que le queda a una moto o bicicleta después de estrellarse: horquilla y manubrio torcidos, rueda delantera corrida y en ocho,
// farola rota, tanque hundido y el costado rayado por el pavimento. Se calcula una sola vez por golpe, sobre una copia de cada
// malla; las compartidas no se tocan. No agrega materiales ni programas de sombreado.
import * as T from './three.module.min.js'
const {sin,cos,min,max,abs,hypot,atan2,PI}=Math
const limitar=(v,a=0,b=1)=>max(a,min(b,v)),suave=(a,b,v)=>{const t=limitar((v-a)/(b-a));return t*t*(3-2*t)}
// frente: 0 entera, 1 destrozada. roce: raspón del costado `lado`. giro: hacia dónde quedó mirando el manubrio.
export const sana=()=>({frente:0,roce:0,lado:1,giro:1,mapa:new Map()})
// Suma otro golpe. fuerza en m/s; frontal de 0 a 1; roza si además cayó de lado. Devuelve si cambió algo que se vea.
export function sumarGolpe(d,{fuerza=0,frontal=1,lado=1,roza=true}){
 const f=limitar((fuerza-2)/13)*limitar(frontal,.25),r=roza?limitar(.35+fuerza/18):0
 const frente=min(1,max(d.frente,f)+.3*min(d.frente,f)),roce=min(1,max(d.roce,r)+.2*min(d.roce,r))
 if(frente-d.frente<.02&&roce-d.roce<.02)return false
 if(!d.frente)d.giro=lado
 if(r)d.lado=lado
 d.frente=frente;d.roce=roce
 return true
}
export const vaciar=d=>{for(const g of d.mapa.values())g.dispose();d.mapa.clear()}
export const torcedura=d=>.05*(d.frente>0)+.29*d.frente
const empuje=d=>.13*d.frente
// Ruido barato y fijo: la misma abolladura en la malla lejana y en la cercana.
const ruido=(x,y,z)=>sin(31*x+17*y)*sin(23*z-11*x)+.5*sin(67*y+41*z)*sin(59*x+13*z)
// M: {y,z} del manubrio, {radio,eje} de la rueda delantera (eje negativo).
export function abollar(geo,parte,d,M,color){
 let g=d.mapa.get(geo)
 if(g)return g
 g=new T.BufferGeometry()
 // La chapa trae su color en el material, no en los vértices.
 const chapa=parte==='chapa',P=geo.attributes.position,N=geo.attributes.normal,C=chapa?null:geo.attributes.color,n=P.count
 const pos=new Float32Array(3*n),nor=N&&new Float32Array(3*n),col=(C||chapa)&&new Float32Array(3*n)
 const {frente:k,roce,lado}=d,yaw=-torcedura(d)*d.giro,co=cos(yaw),si=sin(yaw),corre=empuje(d)
 // Eje de la dirección: del manubrio al centro de la rueda.
 const ey=M.y-M.radio,ez=M.z-M.eje,el=hypot(ey,ez),faro=parte==='faro',rueda=parte==='rueda'
 for(let i=0;i<n;i++){
  let x=P.getX(i),y=P.getY(i),z=P.getZ(i),nx=N?N.getX(i):0,ny=N?N.getY(i):0,nz=N?N.getZ(i):0
  const r=ruido(x,y,z)
  let tizne=0,raspa=0
  if(rueda){
   // Aro en ocho y aplastado por donde pegó.
   const t=atan2(y,-z),l=hypot(y,z)/M.radio
   x+=.055*k*l*l*sin(2*t)
   const plano=.2*k*l*suave(.35,1,cos(t));y*=1-plano;z*=1-plano
  }else{
   const ladeado=x*lado,fuera=suave(.09,.24,ladeado)
   // Hundido del costado y de las puntas: manubrio, pedales, espejo.
   if(roce){
    x-=lado*roce*(.22*max(0,ladeado-.13)+(chapa?.022*fuera*(1+r):0))
    z+=.10*roce*suave(.18,.36,ladeado);y-=(y>M.y+.07&&ladeado>.12?.7*(y-M.y-.07):.05*suave(.2,.36,ladeado))*roce
    raspa=roce*suave(.06,.17,ladeado)
   }
   if(k){
    // Todo lo que cuelga de la horquilla gira y se corre hacia atrás con la rueda.
    const atras=((z-M.eje)*ey-(y-M.radio)*ez)/el
    const w=max(1-suave(-.02,.14,atras),y>M.y-.13&&z<M.z+.2?suave(.1,.19,abs(x)):0)
    if(w){
     const cz=M.eje+(y-M.radio)*ez/ey,dz=z-cz,X=x*co+dz*si,Z=dz*co-x*si
     x+=(X-x)*w;z+=(cz+Z-z)*w+w*corre*limitar((M.y-y)/ey,0,1.25)
     const a=nx*co+nz*si;nz=nz*co-nx*si;nx=a
    }
    // La trompa se arruga: más cuanto más adelante.
    const trompa=k*suave(M.z+.12,M.eje-.05,z)
    x+=.024*trompa*r;y-=.02*trompa*abs(r);z+=.05*trompa*(.6+.4*r)
    if(chapa){
     // Tanque hundido por las rodillas y el golpe.
     const b=k*max(0,1-((y-M.y+.12)**2+(z-M.z-.24)**2)/.05);x*=1-.24*b;y-=.03*b
    }
    tizne=trompa
   }
  }
  pos[3*i]=x;pos[3*i+1]=y;pos[3*i+2]=z
  if(nor){
   const s=.75*max(tizne,chapa?raspa:.4*raspa);nx+=s*sin(47*y+29*z);ny+=s*.7*sin(53*x+31*z);nz+=s*sin(43*y-37*x)
   const l=hypot(nx,ny,nz)||1;nor[3*i]=nx/l;nor[3*i+1]=ny/l;nor[3*i+2]=nz/l
  }
  if(col){
   let a=C?C.getX(i):color.r,b=C?C.getY(i):color.g,c=C?C.getZ(i):color.b
   if(faro){const m=z<0?1-.9*suave(.2,.45,k):1;a*=m;b*=m;c*=m}
   else{
    // Rayones a lo largo: metal claro donde saltó la pintura, mugre alrededor.
    const raya=raspa*suave(-.15,.5,sin(150*y+5*sin(9*z))*.6+.5*r),mugre=1-.55*max(.8*raspa,tizne*(.5+.5*abs(r)))
    const metal=chapa?.34:.2;a=(a+(metal-a)*.8*raya)*mugre;b=(b+(metal*.96-b)*.8*raya)*mugre;c=(c+(metal*.9-c)*.8*raya)*mugre
   }
   col[3*i]=a;col[3*i+1]=b;col[3*i+2]=c
  }
 }
 g.setAttribute('position',new T.BufferAttribute(pos,3))
 if(nor)g.setAttribute('normal',new T.BufferAttribute(nor,3))
 if(col)g.setAttribute('color',new T.BufferAttribute(col,3))
 // El índice también se copia: al liberar esta malla se borra su búfer y el de la compartida debe seguir vivo.
 if(geo.index)g.setIndex(geo.index.clone())
 d.mapa.set(geo,g)
 return g
}
// La rueda delantera acompaña a la horquilla. Gira sobre su eje después de torcerse, por eso el orden.
export function correrRueda(w,d){
 w.rotation.order='YXZ';w.rotation.y=d?-torcedura(d)*d.giro:0
 if(d)w.position.z+=empuje(d)
}
