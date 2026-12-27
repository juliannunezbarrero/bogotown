// Los automóviles del jugador y los desplazados usan el suelo libre. Los
// autónomos siguen validando sus carriles en espacio.cabeAuto.
import {cars,traffic,ubicarAuto} from './cars.js'
import {bloqueo,roce} from './espacio.js'
import {cierre,chocaCuerpo} from './calzadaCerrada.js'
import {chocaPilar} from './apoyos.js'
import {posteEn} from './postes.js'
const {sin,cos,abs,min,max,hypot,exp}=Math
const listas=[cars,traffic],rodando=new Set(),plan=new Map()
// Semidimensiones en metros. En dos ruedas cuentan el manubrio y los
// extremos de las llantas, incluido el espacio lateral para el piloto.
const ancho=c=>c.ride?(c.tipo==='bike'?.34:.42):c.sport?.99:c.semiancho?c.semiancho*c.obj.scale.x:c.taxi?.85:c.suv?.957:.917
const largo=c=>c.ride?(c.tipo==='bike'?.93:1.04):c.semilargo&&!c.sport?c.semilargo*c.obj.scale.z:c.taxi?2.04:c.bahia?2.07:2.27
const centro=c=>c.centroZ&&!c.sport?c.centroZ*c.obj.scale.z:0
const apoyos=[0,1,-1,.5,-.5],apoyosTM=[-5.84,-4,-2,0,2,4,6,8,9.35]
// Un poste que el carro ya tenía encima antes de moverse (se cargó el sector o
// estaba parqueado contra él) no lo deja atrapado: cuenta otra vez al salir.
function encima(c,o){
 const r=ancho(c)-.018+o.radio,l=largo(c)-ancho(c)+.018,k=centro(c),u=sin(c.a),v=-cos(c.a)
 for(const t of apoyos)if((c.x+u*(t*l-k)-o.x)**2+(c.z+v*(t*l-k)-o.z)**2<r*r)return true
 return false
}
function encimaArticulado(c,o){
 for(const t of apoyosTM){
  const g=t<0?c.b:c.a
  if((c.x+t*sin(g)-o.x)**2+(c.z-t*cos(g)-o.z)**2<(1.26+o.radio)**2)return true
 }
 return false
}
// A la ciclovía no se entra con motor. Quien ya estaba adentro cuando abrió puede salir.
const cerrada=(c,x,z)=>cierre.dentro&&c.tipo!=='bike'&&(c.nivel||0)<1&&cierre.dentro(x,z)&&!cierre.dentro(c.x,c.z)
function fijo(c,x,z,a,piso){
 const nivel=c.nivel||0
 if(piso&&!piso.permiteAuto(x,z,a,c))return 1
 if(cierre.gente&&c.tipo==='bike'&&nivel<1&&chocaCuerpo(x,z,.42,c.x,c.z))return 1
 const r=ancho(c)-.018,l=largo(c)-r,u=sin(a)*l,v=-cos(a)*l
 x-=sin(a)*centro(c);z+=cos(a)*centro(c)
 for(const t of apoyos){
  const X=x+t*u,Z=z+t*v
  if(cerrada(c,X,Z))return 1
  const hit=bloqueo(X,Z,r,c,true,nivel,true,null,false,true)
  if(hit)return hit
  const poste=abs(nivel)<.58&&posteEn(X,Z,r,encima,c)
  if(poste){roce.tronco=poste;return 1}
  if(chocaPilar(X,Z,r,nivel))return 1
 }
 return 0
}
// Rectángulos orientados. El eje con menor solape da la normal de contacto.
// Los cuatro ejes son necesarios cuando se empuja el costado de otro carro.
// Dos buses de carretera en fila se tocan con los centros a casi 13 m.
const alcance=(c,q)=>largo(c)+largo(q)>8?14:9
function contacto(c,x,z,a,q,X,Z){
 const lejos=alcance(c,q)
 if(abs(X-x)>lejos||abs(Z-z)>lejos||abs((c.nivel||0)-(q.nivel||0))>2.4)return
 const u=sin(a),v=cos(a),U=sin(q.a),V=cos(q.a)
 const dx=X-x+centro(c)*u-centro(q)*U,dz=Z-z-centro(c)*v+centro(q)*V
 const s=abs(u*V-v*U),b=abs(v*V+u*U)
 const w=ancho(c),l=largo(c),W=ancho(q),L=largo(q)
 const f=dx*u-dz*v,t=dx*v+dz*u,F=dx*U-dz*V,T=dx*V+dz*U
 const d0=l+L*b+W*s-abs(f),d1=w+W*b+L*s-abs(t)
 const d2=L+l*b+w*s-abs(F),d3=W+w*b+l*s-abs(T)
 const d=min(d0,d1,d2,d3)
 if(d<=0)return
 let nx,nz
 if(d===d0){nx=f<0?-u:u;nz=f<0?v:-v}
 else if(d===d1){nx=t<0?-v:v;nz=t<0?-u:u}
 else if(d===d2){nx=F<0?-U:U;nz=F<0?V:-V}
 else {nx=T<0?-V:V;nz=T<0?-U:U}
 return {d,nx,nz}
}
// Armar toda la cadena antes de moverla. Si el último está contra una
// pared, ninguna carrocería atraviesa la que tiene delante.
function probar(c,x,z,a,piso,vel,conductor,origen){
 const hit=fijo(c,x,z,a,piso)
 if(hit)return hit
 for(const lista of listas)for(const q of lista){
  if(q===c||q===origen||abs(q.x-x)>14||abs(q.z-z)>14)continue
  const otro=plan.get(q)
  const X=otro?.x??q.x,Z=otro?.z??q.z
  const golpe=contacto(c,x,z,a,q,X,Z)
  if(!golpe)continue
  const {d,nx,nz}=golpe
  // Un vecino que se metió en el espacio del jugador no le impide salir.
  const antes=contacto(c,c.x,c.z,c.a,q,X,Z)?.d||0
  if(antes>0&&d<=antes+.000001)continue
  // Al topar con un carro, el vehículo ligero se detiene sin empujarlo.
  if(c.ride)return 1
  if(otro||q===conductor||plan.size>=10)return 1
  const distancia=min(.48,d+.003)
  if(d>.48&&antes<.4)return 1
  const avance=hypot(x-c.x,z-c.z)
  const frontal=avance>0?min(1,((x-c.x)*nx+(z-c.z)*nz)/avance):0
  const fuerza=max(0,vel*frontal)
  const destino={x:X+nx*distancia,z:Z+nz*distancia,nx,nz,fuerza}
  plan.set(q,destino)
  const error=probar(q,destino.x,destino.z,q.a,piso,fuerza*.73,conductor,c)
  if(error)return error
 }
 return 0
}
function aplicar(){
 let fuerza=0
 for(const [q,d] of plan){
  const previo=(q.vxGolpe||0)*d.nx+(q.vzGolpe||0)*d.nz
  fuerza=max(fuerza,d.fuerza-previo)
  q.desplazado=true;q.bahia=false;q.marcha=0
  const impulso=max(0,min(12,d.fuerza*(q.suv?.63:.74))-previo)
  q.vxGolpe=(q.vxGolpe||0)+d.nx*impulso
  q.vzGolpe=(q.vzGolpe||0)+d.nz*impulso
  ubicarAuto(q,d.x,d.z,q.a)
  rodando.add(q)
 }
 return fuerza
}
export function detenerGolpe(q){
 rodando.delete(q);q.vxGolpe=q.vzGolpe=0
}
export function inercia(dt,p,piso){
 if(!rodando.size)return
 for(const q of [...rodando]){
  const v=hypot(q.vxGolpe,q.vzGolpe)
  if(!q.desplazado||q===p.seat||v<.12||!listas.some(l=>l.includes(q))){detenerGolpe(q);continue}
  const x=q.x+dt*q.vxGolpe,z=q.z+dt*q.vzGolpe
  plan.clear()
  if(probar(q,x,z,q.a,piso,v,p.seat,null)){detenerGolpe(q);continue}
  aplicar()
  ubicarAuto(q,x,z,q.a)
  const friccion=exp(-dt*(plan.size?3.2:1.1))*max(0,1-1.7*dt/v)
  q.vxGolpe*=friccion;q.vzGolpe*=friccion
 }
}
// Sólo para el carro conducido. Los demás vehículos conservan las reglas
// de cesión de movilidad. Las personas se miden donde se dibujaron, no en
// el origen de su ruta. Cada subpaso de control dura a lo sumo 16 ms.
function impactoUrbano(p,x,z,a,dt,cola=false){
 const c=p.seat,m=p.movilidad
 if(!m||c.ride||!dt)return
 const anterior=cola?c.b:c.a
 const u=sin(a),v=cos(a),U=sin(anterior),V=cos(anterior)
 const w=c.tm?1.29:ancho(c),l=c.tm?(cola?3.54:5.3):largo(c),h=c.tm?(cola?l:-l):centro(c)
 const nivel=c.nivel??p.nivel??0,alcance=l+abs(h)+2
 let resistencia=0
 function probarPunto(q,ruedas,parqueada=false){
  if(ruedas){
   if(!q.obj.visible||q.vuelco||(parqueada?q.tomado:!q.activo))return
  }else if(!q.g?.visible||q.reaccion)return
  if(abs((q.nivel||0)-nivel)>1.1)return
  const X=ruedas?q.x:q.px,Z=ruedas?q.z:q.pz
  const dx=X-x,dz=Z-z
  const bici=ruedas&&q.tipo==='bike',r=ruedas?(bici?.33:.41):max(.28,.28*q.g.scale.y)
  const eje=ruedas?(bici?.60:.63):0
  const ex=ruedas?sin(q.a):0,ez=ruedas?-cos(q.a):0
  let fuerza=0,nx,nz
  // Cápsula de dos ruedas contra la caja orientada del vehículo. Probar
  // también los extremos para reconocer el contacto con una rueda de lado.
  for(let i=ruedas?-2:0;i<=(ruedas?2:0);i++){
   const A=dx+i*.5*eje*ex,B=dz+i*.5*eje*ez
   const f=A*u-B*v+h,t=A*v+B*u
   if(abs(f)>l+r||abs(t)>w+r)continue
   const df=f-min(l,max(-l,f)),dl=t-min(w,max(-w,t))
   const d2=df*df+dl*dl
   if(d2>r*r)continue
   const D=A+x-c.x,E=B+z-c.z
   const avance=(D*U-E*V+h-f),costado=D*V+E*U-t
   // Al retirarse o rozar en paralelo no aplicar un segundo empujón.
   const d=Math.sqrt(d2)
   const frontal=l-abs(f)<w-abs(t)
   const F=d>1e-6?df/d:frontal?Math.sign(f):0
   const L=d>1e-6?dl/d:frontal?0:Math.sign(t)
   const cierre=(avance*F+costado*L)/dt
   if(cierre<=.01)continue
   const N=F*u+L*v,M=-F*v+L*u
   const relativa=cierre-(ruedas?q.marcha||0:0)*(N*ex+M*ez)
   if(relativa<=fuerza)continue
   fuerza=relativa;nx=N;nz=M
  }
  if(!fuerza)return
  const caida=fuerza>=(bici?2.6:ruedas?3.6:3)
  const lado=dx*v+dz*u<0?-1:1
  // El frente desvía hacia el borde más cercano. Conservar también
  // parte de la marcha propia de la bicicleta o moto en un cruce.
  const lateral=abs(nx*u-nz*v)*(caida?.55:.85)*lado
  const rodar=ruedas?min(4,(q.marcha||0)*.45):0
  const impulso=min(10,max(1.4,fuerza*.72))
  const vx=(nx+lateral*v)*impulso+ex*rodar,vz=(nz+lateral*u)*impulso+ez*rodar
  const velocidad=hypot(vx,vz)||1
  const dist=caida?min(4.8,velocidad*.4):min(1.15,.38+velocidad*.18)
  const rastro={auto:c,t:0,caida,dx:vx/velocidad,dz:vz/velocidad,dist,recorrido:0}
  if(ruedas){
   const giro=vx*cos(q.a)+vz*sin(q.a)
   const ladoPiloto=abs(giro)>.1?Math.sign(giro):lado
   const frontal=nx*ex+nz*ez
   // El chasis y la cadera conservan velocidades distintas. Elegir el
   // costado libre antes de soltar el manillar, incluso junto a un muro.
   let salida=ladoPiloto
   if(caida&&!parqueada&&bloqueo(X-ez*salida*1.3,Z+ex*salida*1.3,.32,c,true,nivel))salida=-salida
   q.vuelco={...rastro,x:X,z:Z,lado:ladoPiloto,parqueada,salida,frontal,
    px:X,pz:Z,desliz:0,altura:min(.34,fuerza*.018),fuerza}
   q.marcha=0;q.hueco=null
  }else{
   q.reaccion={...rastro,a:Math.atan2(-vx,-vz),lado,fuerza}
  }
  if(caida&&!parqueada)m.registrarCaida?.(q,ruedas)
  if(!p.golpeUrbano||p.golpeUrbano.parqueada&&!parqueada||p.golpeUrbano.parqueada===parqueada&&p.golpeUrbano.fuerza<fuerza){
   p.golpeUrbano={tipo:ruedas?q.tipo:'peaton',fuerza,parqueada,caida,x:X,z:Z}
  }
  resistencia+=min(abs(p.v)*.32,fuerza*(ruedas&&!bici?.16:.08))
  // Reutilizar el canal de sonido y misiones. La velocidad relativa del
  // piloto no es la variación de velocidad del ocupante del carro.
  p.impacto=max(p.impacto||0,min(6.5,fuerza*.74))
 }
 if(m.ligeros)for(const q of m.ligeros)if(abs(q.x-x)<alcance&&abs(q.z-z)<alcance)probarPunto(q,true)
 if(m.monturas)for(const q of m.monturas)if(abs(q.x-x)<alcance&&abs(q.z-z)<alcance)probarPunto(q,true,true)
 if(m.peatones)for(const q of m.peatones)if(abs(q.px-x)<alcance&&abs(q.pz-z)<alcance)probarPunto(q,false)
 p.v-=Math.sign(p.v)*min(abs(p.v)*.55,resistencia)
}
// El origen del articulado es el fuelle. El eje trasero, a 4,42 m,
// sigue la trayectoria de la unión, también cuando se da reversa.
function conducirArticulado(p,c,x,z,a,dt,piso){
 const b=c.b+p.v*dt*sin(a-c.b)/4.42
 const angulo=Math.atan2(sin(a-b),cos(a-b))
 if(abs(angulo)>.67)return 1
 for(const t of apoyosTM){
  const rumbo=t<0?b:a,X=x+t*sin(rumbo),Z=z-t*cos(rumbo)
  const hit=cerrada(c,X,Z)?1:bloqueo(X,Z,1.26,c,true,c.nivel,false,null,false,true)
  if(hit||abs(c.nivel||0)<.58&&posteEn(X,Z,1.26,encimaArticulado,c)||chocaPilar(X,Z,1.26,c.nivel)||!piso.permiteAuto(X,Z,rumbo,c)){
   if(hit!==2)p.impacto=max(p.impacto||0,abs(p.v))
   return hit||1
  }
 }
 impactoUrbano(p,x,z,a,dt,false)
 impactoUrbano(p,x,z,b,dt,true)
 pasarPorEncima(p,c,x,z,a,dt)
 c.x=x;c.z=z;c.a=a;c.b=b;c.v=p.v
 return 0
}
// Las matas ceden: un solo golpe de suspensión al tocarlas, y frenan mientras
// están debajo.
function pasarPorEncima(p,c,x,z,a,dt){
 const q=roce.cede
 if(!q){c.cede=c.cedeAntes=null;return}
 const v=abs(p.v),liviano=c.ride?1.5:c.bus||c.tm?.45:1
 // Entre dos matas pegadas el contacto alterna: cada una golpea una sola vez.
 if(c.cede!==q&&c.cedeAntes!==q){
  c.cedeAntes=c.cede;c.cede=q
  const salto=min(1.9,.5+v*.12)*(.7+.1*q.mata)
  p.bacheVel=min(2.2,(p.bacheVel||0)+salto*liviano)
  // La rueda que sube es la del lado de lo que se pisa.
  p.bacheLado=max(-1,min(1,((q.x-x)*cos(a)+(q.z-z)*sin(a))/ancho(c)))
  p.roce=max(p.roce||0,v)
  p.v*=1-min(.3,.05*q.mata*liviano)
 }
 p.v*=exp(-dt*.35*q.mata)
}
// Velocidad con la que el choque devuelve el carro. Contra un tronco o un poste
// rebota más que contra un muro. De refilón, si corriéndose un poco habría paso, no rebota.
export function rebotar(p,x,z,a,piso){
 const c=p.seat,v=abs(p.v),tronco=roce.tronco,sentido=Math.sign(p.v)
 if(v<1.6||c.tm)return null
 if(!tronco)for(const g of [-.35,.35]){
  const A=a+g
  if(!fijo(c,x+sentido*.3*sin(A),z-sentido*.3*cos(A),a,piso))return null
 }
 const e=(tronco?.34:.22)*(c.bus?.4:c.ride?.6:1)
 // Un tronco fuera del centro empuja la punta hacia el otro lado.
 const lado=tronco?max(-1,min(1,((tronco.x-x)*cos(a)+(tronco.z-z)*sin(a))/ancho(c))):0
 return {v:-sentido*min(4.2,.5+v*e),giro:-sentido*lado*min(.9,v*.07)*(c.bus?.3:1)}
}
export function conducir(p,x,z,a,piso,dt){
 const c=p.seat
 roce.cede=roce.tronco=null
 if(c.tm)return conducirArticulado(p,c,x,z,a,dt,piso)
 if(p.v===0)return 0
 plan.clear()
 const v=abs(p.v),hit=probar(c,x,z,a,piso,v,c,null)
 if(hit){
  if(hit===1)p.impacto=max(p.impacto||0,v)
  return hit
 }
 if(plan.size){
  const fuerza=aplicar()
  p.impacto=max(p.impacto||0,fuerza)
  // Un solo intercambio de impulso al primer contacto. Al seguir acelerando
  // hay resistencia al empuje, sin anular la velocidad en cada subpaso.
  if(!c.contacto)p.v*=1-min(.48,.32*fuerza/max(.1,v))
  p.v*=exp(-dt*min(1.75,.43*plan.size))
  c.contacto=.22
 }else c.contacto=max(0,(c.contacto||0)-dt)
 impactoUrbano(p,x,z,a,dt)
 pasarPorEncima(p,c,x,z,a,dt)
 return 0
}
