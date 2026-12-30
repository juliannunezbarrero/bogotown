// El jugador se cae de la moto o la bicicleta cuando se estrella. El vuelo y el arrastre son los de los pilotos del tráfico (rodantes.js)
// y el cuerpo es el suyo (protagonista.js). La montura queda tirada donde cayó, y él se levanta y vuelve a mandar.
import {lanzar,deslizarPiloto,volar,suave,torcer} from './rodantes.js'
import {CAIDA} from './cicloviaPoses.js'
const {sin,cos,abs,hypot,min,max,sign,exp}=Math
const ALZARSE=1.15
// Los mismos golpes, en m/s, que tumban a los demás.
const TUMBA={moto:5,bike:3.8,ebike:3.8}
export function caidaJugador({p,bloqueo,piso,altura}){
 const suelo=(x,z)=>altura(x,z)+piso.offset+piso.apoyo()
 // En un puente mandan las barandas del tablero; en la calle, lo mismo que frena a los otros pilotos.
 const choca=(x,z,r,salvo,autos,nivel)=>nivel>.3&&piso.libre?piso.libre(x,z,r):bloqueo(x,z,r,salvo,autos,nivel)
 const cabe=(x,z)=>!(piso.libre?piso.libre(x,z,.31):bloqueo(x,z,.31,null,true,p.nivel||0))
 return {
  tumba:v=>!!p.seat?.ride&&v>=(TUMBA[p.seat.tipo]??5),
  // `iba`: la velocidad que traía. (nx,nz): hacia dónde lo empujan si estaba quieto.
  tirar(fuerza,iba,nx,nz,auto){
   const q=p.seat,u=sin(p.a),w=-cos(p.a),datos=q.obj.userData,s=sign(iba)||1
   let dx=s*u,dz=s*w,rapidez=max(fuerza,abs(iba))
   if(abs(iba)<1.5&&nx!=null){const l=hypot(nx,nz)||1;dx=nx/l;dz=nz/l;rapidez=.6*fuerza}
   const giro=dx*-w+dz*u,lado=abs(giro)>.1?sign(giro):p.steer<0?-1:1,nivel=q.nivel||0
   let salida=lado
   if(choca(q.x-w*salida*1.3,q.z+u*salida*1.3,.32,null,true,nivel))salida=-salida
   // Un carro bajo se pasa volando; un bus o un furgón no.
   const bajo=auto&&fuerza>=6.5&&nivel<.3&&!auto.bus&&!auto.tm&&(auto.contorno?.largo??2.3)<2.65
   // La montura rebota un poco y queda de lado hasta que alguien la levante. El golpe ya se lo cobró juego.js.
   q.vuelco={auto:null,t:0,caida:true,golpeada:true,muerto:false,dx:-dx,dz:-dz,dist:min(.9,.06*rapidez),recorrido:0,x:q.x,z:q.z,lado,
    parqueada:true,salida,frontal:dx*u+dz*w,px:q.x,pz:q.z,altura:.2,fuerza}
   Object.assign(q,{tomado:false,ocultaCapo:false,marcha:0});q.obj.visible=true
   const r={t:0,q,anclas:datos.montura,h:datos.cadera??.84,sz:datos.montura?.sillin[2]??0,a:p.a,base:suelo(p.x,p.z),
    dx,dz,rapidez,dist:0,altura:.2,salto:bajo?auto:null,salida,px:q.x,pz:q.z,cabeceo:0,ladeo:0,guiño:0,alto:0,mira:null,alturas:null}
   lanzar(q,r,choca)
   r.yace=r.quieto+(rapidez>10?1.7:1)
   volar(r,r.h)
   Object.assign(p,{seat:null,vehiculoPrevio:null,a:p.a+p.aim,aim:0,pitch:-.22,v:0,steer:0,balance:0,empuje:0,arrastre:0,volante:0,caida:r})
  },
  paso(dt,muerto){
   const r=p.caida
   r.t+=dt
   // Sin vida se queda en el piso hasta que aparece en otra parte.
   if(muerto)r.t=min(r.t,r.yace)
   deslizarPiloto(r.q,r,choca)
   p.x=r.px;p.z=r.pz
   r.base+=(suelo(p.x,p.z)-r.base)*(1-exp(-14*dt))
   volar(r,r.h)
   const k=(r.t-r.yace)/ALZARSE
   if(k<=0)return
   const a=suave(k*1.8),b=suave((k-.5)*2),[pie,baja]=r.alturas??[.9,.5],piso0=r.alto
   r.cabeceo*=1-a;r.ladeo*=1-a
   r.alto=piso0+(baja-piso0)*a+(pie-baja)*b
   // Se pone de pie mirando hacia donde mira la cámara.
   r.mira=torcer(r.mira??r.rumbo,p.a-r.a,1-exp(-5*dt));r.guiño=r.mira
   if(b>0){r.gesto.de=CAIDA.agachado;r.gesto.a=CAIDA.paso;r.gesto.k=b}else{r.gesto.a=CAIDA.agachado;r.gesto.k=a}
   if(k<1)return
   p.caida=null
   // Si algo se le metió encima, sale al lugar libre más cercano.
   for(let d=0;d<4;d+=.3)for(let i=0;i<(d?12:1);i++){
    const x=r.px+d*sin(i*.5236),z=r.pz+d*cos(i*.5236)
    if(cabe(x,z)){p.x=x;p.z=z;return}
   }
  }
 }
}
