// Gente de la Carrera 13 de Chapinero y de las calles 63, 53 y 45 (calle63Anden.js, calle53Anden.js, calle45Anden.js): ríos de peatones por los dos andenes, quien atiende cada puesto y quien se para a
// mirar. Usa las mismas figuras de las estaciones (figurasTM.js): ni una malla, textura o programa más. La lista entra
// a pasajerosTM.js por figuras.calle, así conviven con los pasajeros de la Caracas, que queda a dos cuadras.
import {rutas,cruzan} from './chapineroTreceAnden.js'
import {rutas63} from './calle63Anden.js'
import {rutas53} from './calle53Anden.js'
import {rutas45} from './calle45Anden.js'
import {puestosDe,rumboEje,celdasTrece} from './chapineroTrece.js'
import {ANDA,CICLO,POSE} from './figurasTM.js'
import {genteClubes,abierto,clubes} from './clubesPlano.js'
const {atan2,sin,cos,min,max,abs,floor,hypot}=Math
const ALCANCE=85,PISO=.3
export const suerte=(i,k)=>{let h=Math.imul(i+1,0x9e3779b1)^Math.imul(k+7,0x85ebca6b);h=Math.imul(h^h>>>15,0x2c1b3c6d);return ((h^h>>>13)>>>0)/4294967296}
// Cuánta gente hay según la hora: madruga el comercio, llena al mediodía y a la salida, y de noche quedan los bares.
const HORAS=[[0,.3],[2,.12],[4.5,.05],[7,.4],[10,.7],[12.5,1],[15,.85],[17.5,1],[19.5,.8],[21.5,.5],[24,.3]]
export function aforo(h){for(let i=1;i<HORAS.length;i++){const [a,x]=HORAS[i-1],[b,y]=HORAS[i];if(h<=b)return x+(y-x)*(h-a)/(b-a)}return .3}
export function genteChapinero(){
 const l=[]
 ;[...rutas,...cruzan].forEach((r,i)=>{
  let L=0;for(let k=1;k<r.length;k++)L+=hypot(r[k][0]-r[k-1][0],r[k][1]-r[k-1][1])
  const n=min(34,max(2,floor(L/2.4)))
  for(let k=0;k<n;k++){const d=(suerte(k,i*3+1)-.5)*1.7,p=r.map(([x,z,a])=>{const [u,v]=rumboEje(z);return [x+v*d*a,z-u*d*a]});l.push({clase:'camina',ruta:k%2?p:p.reverse(),desde:.04+.92*k/n,vel:.95+.45*suerte(k,i+9),parte:suerte(k,i+5)})}
 })
 // La 63, la 53 y la 45 se caminan con menos gente: uno cada seis metros y medio de andén.
 ;[...rutas63,...rutas53,...rutas45].forEach((r,i)=>{
  const Z=r.at(-1),l0=hypot(Z[0]-r[0][0],Z[1]-r[0][1]),u=(Z[0]-r[0][0])/l0,v=(Z[1]-r[0][1])/l0,n=min(16,max(2,floor(l0/6.5))),q=i+400
  for(let k=0;k<n;k++){const d=(suerte(k,q*3+1)-.5)*1.7,p=r.map(([x,z,a])=>[x+v*d*a,z-u*d*a]);l.push({clase:'camina',ruta:k%2?p:p.reverse(),desde:.04+.92*k/n,vel:.95+.45*suerte(k,q+9),parte:suerte(k,q+5)})}
 })
 for(const c of celdasTrece)for(const [x,z,s,k] of puestosDe(c)){
  const [u,v]=rumboEje(z),n=(a,d,clase,desde,mira)=>l.push({clase,desde,x:x+u*a+v*s*d,z:z+v*a-u*s*d,a:atan2(v*s*mira,-u*s*mira)})
  // Quien atiende queda al lado del puesto, no en la calzada; los clientes, del lado de las fachadas.
  n(1.15,-.1,'atiende',.06,1)
  if(suerte(k,3)<.6)n(-.2,1.05,'pie',.3+.5*suerte(k,4),-1)
  if(suerte(k,5)<.3)n(.45,1.15,'pie',.5+.4*suerte(k,6),-1)
 }
 return l
}
const lineal=h=>[h>>16,h>>8&255,h&255].map(v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4})
const tela=l=>l.map(h=>[...lineal(h),1]),PROPIO=[0,0,0,0]
const ARRIBA=tela([0x1c1d20,0x2f3440,0x8c2f35,0xd8d4c8,0x27324a,0x3f6480,0x47503a,0xb0874a,0x74445e,0x5d6166,0xc4563c]),ABAJO=tela([0x1a1b1e,0x2b3547,0x34486a,0x4a6186,0x5a5a58,0x7a6a55])
const QUIETAS=[POSE.izquierda,POSE.derecha,POSE.cruzados,POSE.bolsillos,POSE.celular,POSE.parado]
export function chapineroVida({altura,figuras,movil=figuras.CERCA<4}){
 let gente=null,reloj=0
 const lista=figuras.calle=[],tope=movil?26:64
 // La Carrera 13 y una franja alrededor de cada camino de las otras calles.
 const franjas=[...rutas63,...rutas53,...rutas45].map(r=>{const X=r.map(p=>p[0]),Z=r.map(p=>p[1]);return [min(...X)-ALCANCE,max(...X)+ALCANCE,min(...Z)-ALCANCE,max(...Z)+ALCANCE]})
 const cerca=(x,z)=>z>2800&&z<4360&&x>120&&x<760||franjas.some(([a,b,c,d])=>x>a&&x<b&&z>c&&z<d)
 function crear(){
  // Y quien baila o hace fila en Video Club y O.D.E.M.: todas las figuras son adultas.
  gente=[...genteChapinero(),...genteClubes(altura)].map((g,i)=>{
   const r=k=>suerte(i+31,k+11),q={...g,id:9000+i,vivo:true,calle:true,m:floor(r(1)*min(6,figuras.claves.length)),pend:0,lado:0,antes:0,faseAntes:0,cambio:1,cabeza:0,mira:0,vistazo:r(2)*4,fase:r(3),
    escala:.955+.085*r(4),ancho:.965+.075*r(5),alfa:0,borde:1,brillo:.93+.14*r(6),sup:r(7)<.3?PROPIO:ARRIBA[floor(r(8)*ARRIBA.length)],inf:r(9)<.25?PROPIO:ABAJO[floor(r(10)*ABAJO.length)],
    morral:g.clase==='camina'&&r(12)<.35,bolso:lineal([0x2a2c31,0x26314a,0x3a1d22,0x5a4632][floor(r(13)*4)]),d2:0,v:0}
   q.pose=g.ruta?(r(14)<.18?POSE.marchaCelular:POSE.marcha):g.clase==='atiende'?POSE.parado:QUIETAS[floor(r(15)*6)]
   if(g.ruta){q.tramos=[];q.largo=0;for(let k=1;k<g.ruta.length;k++){const [x,z]=g.ruta[k-1],[X,Z]=g.ruta[k],l=hypot(X-x,Z-z);if(l>.01){q.tramos.push([x,z,(X-x)/l,(Z-z)/l,l]);q.largo+=l}}q.s=q.largo*g.parte;q.va=1;q.nace=true}
   return q
  })
 }
 function caminar(q,dt,p){
  // Cede el paso si el jugador le queda justo adelante.
  const x=p.x-(q.x??1e9),z=p.z-(q.z??1e9),frena=x*x+z*z<1.2&&x*sin(q.a)+z*cos(q.a)>0
  q.v+=((frena?0:q.vel)-q.v)*min(1,dt*5);q.s+=q.va*q.v*dt
  if(q.s<=0||q.s>=q.largo){q.s=max(0,min(q.largo,q.s));q.va=-q.va}
  let s=q.s,k=0;while(k<q.tramos.length-1&&s>q.tramos[k][4])s-=q.tramos[k++][4]
  const [a,c,u,v]=q.tramos[k];q.x=a+u*s;q.z=c+v*s
  const meta=atan2(u*q.va,v*q.va);if(q.nace){q.a=meta;q.nace=false}else q.a+=atan2(sin(meta-q.a),cos(meta-q.a))*min(1,dt*5)
  q.asoma=min(1,.05+min(q.s,q.largo-q.s)/2.2)
 }
 function actualizar(p,dt,hora,libre=true){
  lista.length=0
  if(!libre||!cerca(p.x,p.z)||abs(p.nivel??0)>12)return
  if(!gente)crear()
  dt=min(dt,.1);reloj+=dt
  // Dentro de un club sólo se ve la gente del mismo piso; desde la calle, la que se asoma en las terrazas.
  const pies=altura(p.x,p.z)+(p.nivel??0),dentro=(p.nivel??0)>.32&&clubes.find(c=>p.x>c.X0&&p.x<c.X1&&p.z>c.Z0&&p.z<c.Z1)||null
  const lleno=aforo(hora*24),a=(p.a??0)+(p.aim||0),u=sin(a),v=-cos(a)
  for(const q of gente){
   if(q.x!==undefined&&(abs(q.z-p.z)>ALCANCE+60||abs(q.x-p.x)>ALCANCE+60))continue
   const esta=q.club?abierto(q.club,hora*24)>0&&(q.cota===undefined||(dentro===q.club?abs(q.cota-pies)<2.4:!dentro&&q.cota-altura(q.x,q.z)>5.5)):q.desde<=lleno;if(!esta&&q.alfa<=0&&q.x!==undefined)continue
   if(q.tramos)caminar(q,dt,p)
   const x=q.x-p.x,z=q.z-p.z;q.d2=x*x+z*z;q.alfa=max(0,min(1,q.alfa+(esta?dt:-dt)*1.4));q.borde=q.asoma??1
   if(q.d2>ALCANCE*ALCANCE||q.d2>90&&x*u+z*v<-5)continue
   q.fase=q.pose>=ANDA?(q.fase+q.v*dt/((figuras.modelos[q.m]?.zancada??1.3)*q.escala))%1:(q.fase+dt/CICLO)%1
   if((q.vistazo-=dt)<0){q.vistazo=1.4+4*suerte(q.id,floor(reloj*3));q.mira=(suerte(q.id,floor(reloj*5)+1)-.5)*(q.tramos?.7:1.3)}
   q.cabeza+=(q.mira-q.cabeza)*min(1,dt*3.5);q.y=q.cota??altura(q.x,q.z)+PISO;lista.push(q)
  }
  lista.sort((m,n)=>m.d2-n.d2);if(lista.length>tope)lista.length=tope
 }
 // Nadie atraviesa a quien está quieto.
 function bloqueo(x,z,r=.24){for(const q of lista){if(q.d2>9)break;if(q.tramos||q.alfa<.6||q.cota!==undefined)continue;const a=q.x-x,c=q.z-z,d=a*a+c*c;if(d<(r+.14)**2&&d<q.d2)return true}return false}
 return {actualizar,bloqueo,lista}
}
