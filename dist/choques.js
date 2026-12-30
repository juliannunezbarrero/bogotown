// Los automóviles del jugador y los desplazados usan el suelo libre. Los
// autónomos siguen validando sus carriles en espacio.cabeAuto.
import {cars,traffic,ubicarAuto} from './cars.js'
import {bloqueo} from './espacio.js'
import {cierre,chocaCuerpo} from './calzadaCerrada.js'
import {chocaPilar} from './apoyos.js'
const {sin,cos,abs,min,max,hypot,exp}=Math
const listas=[cars,traffic],rodando=new Set(),plan=new Map()
// Un empuje sigue siendo el mismo hasta que pasan estos segundos sin tocarse.
const SUELTO=.22
let reloj=0,golpeNuevo=0
// Semidimensiones en metros. En dos ruedas cuentan el manubrio y los
// extremos de las llantas, incluido el espacio lateral para el piloto.
const ancho=c=>c.ride?(c.tipo==='bike'?.34:.42):c.sport?.99:c.semiancho?c.semiancho*c.obj.scale.x:c.taxi?.85:c.suv?.957:.917
const largo=c=>c.ride?(c.tipo==='bike'?.93:1.04):c.semilargo&&!c.sport?c.semilargo*c.obj.scale.z:c.taxi?2.04:c.bahia?2.07:2.27
const centro=c=>c.centroZ&&!c.sport?c.centroZ*c.obj.scale.z:0
const apoyos=[0,1,-1,.5,-.5]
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
  const hit=bloqueo(X,Z,r,c,true,nivel,true)
  if(hit)return hit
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
 return {d,nx,nz,lado:d1,t}
}
// Kilos en orden de marcha, redondeados. Lo que no está cae en la clase a la que pertenece.
const KILOS={picanto3:940,twingo:850,grandi10:940,hb20:1000,dolphin:1405,swift:890,polo:1080,logan2:1040,symbol:1040,corsa:1060,mazda3:1320,
 ecosport:1250,vitara:1130,spin:1230,corollacross:1400,modely:1950,duster1:1250,sportage4:1500,tucson:1500,cx5:1550,fortuner:2100,prado150:2150,
 hilux8:2000,frontier:2050,ranger:2100,kangoo:1150,h1:2150,trafic:1950,ducato:1950,n300:1050,nhr:2300,sprinter:2100,ambulancia:2600,intermunicipal:16000}
const masa=c=>KILOS[c.real]??(c.bus?11900:c.sport?1485:c.taxi?960:c.suv?1450:1100)
// Brazo del golpe respecto al centro del otro carro: fuera del eje, lo hace girar.
function brazo(c,x,z,q,X,Z,nx,nz){
 let rx=x-X,rz=z-Z;const u=sin(q.a),v=cos(q.a)
 const f=max(-largo(q),min(largo(q),rx*u-rz*v)),t=max(-ancho(q),min(ancho(q),rx*v+rz*u))
 rx=f*u+t*v;rz=-f*v+t*u
 return rx*nz-rz*nx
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
  const destino={x:X+nx*distancia,z:Z+nz*distancia,nx,nz,fuerza,masa:masa(c),brazo:brazo(c,x,z,q,X,Z,nx,nz)}
  plan.set(q,destino)
  const error=probar(q,destino.x,destino.z,q.a,piso,fuerza*.73,conductor,c)
  if(error)return error
 }
 return 0
}
function aplicar(){
 let fuerza=0
 golpeNuevo=0
 for(const [q,d] of plan){
  const previo=(q.vxGolpe||0)*d.nx+(q.vzGolpe||0)*d.nz
  fuerza=max(fuerza,d.fuerza-previo)
  if(!(reloj-q.empujado<SUELTO))golpeNuevo=max(golpeNuevo,d.fuerza-previo)
  q.desplazado=true;q.bahia=false;q.marcha=0
  const impulso=max(0,min(12,d.fuerza*.74*min(1.35,2*d.masa/(d.masa+masa(q))))-previo)
  q.vxGolpe=(q.vxGolpe||0)+d.nx*impulso
  q.vzGolpe=(q.vzGolpe||0)+d.nz*impulso
  q.wGolpe=max(-5,min(5,(q.wGolpe||0)+d.brazo*impulso/2.4))
  ubicarAuto(q,d.x,d.z,q.a)
  rodando.add(q)
 }
 return fuerza
}
export function detenerGolpe(q){
 rodando.delete(q);q.vxGolpe=q.vzGolpe=q.wGolpe=0
}
export function inercia(dt,p,piso){
 reloj+=dt
 if(!rodando.size)return
 for(const q of [...rodando]){
  const v=hypot(q.vxGolpe,q.vzGolpe)
  if(!q.desplazado||q===p.seat||v<.12||!listas.some(l=>l.includes(q))){detenerGolpe(q);continue}
  const x=q.x+dt*q.vxGolpe,z=q.z+dt*q.vzGolpe
  plan.clear()
  // Gira por el golpe mientras quepa: si al girar toca algo, este paso sigue derecho.
  let a=q.a+(q.wGolpe||0)*dt,hit=probar(q,x,z,a,piso,v,p.seat,null)
  if(hit&&a!==q.a){a=q.a;plan.clear();hit=probar(q,x,z,a,piso,v,p.seat,null)}
  if(hit){detenerGolpe(q);continue}
  aplicar()
  // El que va rodando por el golpe del jugador puede pegarle a otro: también se oye, a la mitad.
  if(p.seat&&plan.size&&reloj-q.empujado<SUELTO){p.impacto=max(p.impacto||0,golpeNuevo*.5);for(const o of plan.keys())o.empujado=reloj}
  ubicarAuto(q,x,z,a);q.wGolpe=(q.wGolpe||0)*exp(-dt*2.4)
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
  // Quien apenas se está asomando no se ve: no se puede atropellar (el mismo límite de los disparos, en vida.js).
  }else if(!q.g?.visible||q.reaccion||q.cobertura?.value<.25)return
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
   // Los policías y los matones no salen de vida.js: llevan su propia caída.
   const golpe={...rastro,a:Math.atan2(-vx,-vz),lado,fuerza}
   if(q.atropellar)q.atropellar(golpe)
   else q.reaccion=golpe
  }
  if(caida&&!parqueada&&!q.atropellar)m.registrarCaida?.(q,ruedas)
  if(!p.golpeUrbano||p.golpeUrbano.parqueada&&!parqueada||p.golpeUrbano.parqueada===parqueada&&p.golpeUrbano.fuerza<fuerza){
   p.golpeUrbano={tipo:ruedas?q.tipo:'peaton',fuerza,parqueada,caida,x:X,z:Z,armado:!!q.atropellar}
  }
  resistencia+=min(abs(p.v)*.32,fuerza*(ruedas&&!bici?.16:.08))
  // Reutilizar el canal de sonido y misiones. La velocidad relativa del
  // piloto no es la variación de velocidad del ocupante del carro.
  p.impacto=max(p.impacto||0,min(6.5,fuerza*.74))
 }
 if(m.ligeros)for(const q of m.ligeros)if(abs(q.x-x)<alcance&&abs(q.z-z)<alcance)probarPunto(q,true)
 if(m.monturas)for(const q of m.monturas)if(abs(q.x-x)<alcance&&abs(q.z-z)<alcance)probarPunto(q,true,true)
 if(m.peatones)for(const q of m.peatones)if(abs(q.px-x)<alcance&&abs(q.pz-z)<alcance)probarPunto(q,false)
 if(m.armados)for(const q of m.armados)if(abs(q.px-x)<alcance&&abs(q.pz-z)<alcance)probarPunto(q,false)
 p.v-=Math.sign(p.v)*min(abs(p.v)*.55,resistencia)
}
// El origen del articulado es el fuelle. El eje trasero, a 4,42 m,
// sigue la trayectoria de la unión, también cuando se da reversa.
function conducirArticulado(p,c,x,z,a,dt,piso){
 const b=c.b+p.v*dt*sin(a-c.b)/4.42
 const angulo=Math.atan2(sin(a-b),cos(a-b))
 if(abs(angulo)>.67)return 1
 for(const t of [-5.84,-4,-2,0,2,4,6,8,9.35]){
  const rumbo=t<0?b:a,X=x+t*sin(rumbo),Z=z-t*cos(rumbo)
  const hit=cerrada(c,X,Z)?1:bloqueo(X,Z,1.26,c,true,c.nivel)
  if(hit||chocaPilar(X,Z,1.26,c.nivel)||!piso.permiteAuto(X,Z,rumbo,c)){
   if(hit!==2)p.impacto=max(p.impacto||0,abs(p.v))
   return hit||1
  }
 }
 impactoUrbano(p,x,z,a,dt,false)
 impactoUrbano(p,x,z,b,dt,true)
 c.x=x;c.z=z;c.a=a;c.b=b;c.v=p.v
 return 0
}
// Hacia dónde queda libre el choque. Un muro, un poste o un árbol no dicen su
// normal: se tantea alrededor y se promedian los lados que sí caben.
const normal={x:0,z:0},tanteos=12
// Dónde fue el último golpe y contra qué, para que juego.js lo muestre ahí.
const lugar={x:0,z:0,nx:0,nz:0,auto:false}
function marcarAuto(p,x,z,a,q,nx,nz){
 const c=p.seat,u=sin(a),v=cos(a),dx=q.x-x,dz=q.z-z,e=centro(c)
 const f=max(-largo(c)-e,min(largo(c)-e,dx*u-dz*v)),t=max(-ancho(c),min(ancho(c),dx*v+dz*u))
 lugar.x=x+f*u+t*v;lugar.z=z-f*v+t*u;lugar.nx=nx;lugar.nz=nz;lugar.auto=true
 p.puntoGolpe=lugar
}
function marcarFijo(p,x,z,a){
 const c=p.seat,r=ancho(c)-.018,l=largo(c)-r,e=centro(c)
 // El apoyo más metido contra lo que se tocó.
 let mejor=-Infinity
 for(const t of apoyos){
  const f=t*l-e,X=x+f*sin(a),Z=z-f*cos(a)
  if(!bloqueo(X,Z,r,c,true,c.nivel||0,true)&&!chocaPilar(X,Z,r,c.nivel||0))continue
  const m=-(X*normal.x+Z*normal.z)
  if(m>mejor){mejor=m;lugar.x=X-r*normal.x;lugar.z=Z-r*normal.z}
 }
 if(mejor===-Infinity)return
 lugar.nx=normal.x;lugar.nz=normal.z;lugar.auto=false
 p.puntoGolpe=lugar
}
function buscarNormal(p,c,x,z,a,piso){
 let otro=null
 const solido=fijo(c,x,z,a,piso)
 normal.x=normal.z=0
 if(solido){
  // Cerca primero: en un paso angosto el tanteo largo toca el lado opuesto.
  for(let paso=.08;paso<.7;paso*=2){
   for(let i=0;i<tanteos;i++){
    const g=2*Math.PI*i/tanteos,u=sin(g),w=cos(g)
    if(!fijo(c,x+paso*u,z+paso*w,a,piso)){normal.x+=u;normal.z+=w}
   }
   if(hypot(normal.x,normal.z)>.5)break
   normal.x=normal.z=0
  }
 }else{
  let hondo=0
  for(const lista of listas)for(const q of lista){
   if(q===c)continue
   const g=contacto(c,x,z,a,q,q.x,q.z)
   if(!g||g.d<=hondo)continue
   hondo=g.d;otro=q;normal.x=-g.nx;normal.z=-g.nz
   // Si sólo se pisa la esquina del otro, contarla como redondeada.
   if(g.lado>g.d&&g.lado<.5){
    const k=g.t<0?.75:-.75
    normal.x+=k*cos(a);normal.z+=k*sin(a)
   }
  }
 }
 const l=hypot(normal.x,normal.z)
 if(l<.01)return false
 normal.x/=l;normal.z/=l
 if(otro)marcarAuto(p,x,z,a,otro,normal.x,normal.z)
 else if(!(c.roce>0))marcarFijo(p,x,z,a)
 return true
}
// Un roce de lado desvía el vehículo a lo largo de lo que tocó y le quita
// velocidad según el ángulo. Sólo el golpe casi de frente lo detiene.
const desvio={x:0,z:0,a:0}
function rozar(p,x,z,a,piso,dt){
 const c=p.seat,v=abs(p.v),signo=Math.sign(p.v)
 if(!dt)return false
 // Acelerando de frente contra lo mismo no hay nada nuevo que buscar: cada búsqueda son decenas de consultas.
 const f=c.frontal
 if(f&&v<1.5&&f.signo===signo&&hypot(p.x-f.x,p.z-f.z)<.05&&abs(a-f.a)<.04)return false
 if(!buscarNormal(p,c,x,z,a,piso))return false
 const u=signo*sin(a),w=-signo*cos(a),contra=-(u*normal.x+w*normal.z)
 if(contra>.9){c.frontal={x:p.x,z:p.z,a,signo};return false}
 // Si el giro mete la cola en el muro, el avance ya se aleja de él.
 const entra=max(0,contra)
 let tx=u+entra*normal.x,tz=w+entra*normal.z
 const l=hypot(tx,tz);tx/=l;tz/=l
 const seguido=c.roce>0
 const rapidez=v*(seguido?exp(-dt*(.5+2.6*entra)):1-entra*entra)
 // La trompa se abre del muro hasta quedar paralela.
 const meta=Math.atan2(signo*tx,-signo*tz),falta=Math.atan2(sin(meta-p.a),cos(meta-p.a))
 const giro=max(-1,min(1,falta/((1.1+.24*v)*dt)))*(1.1+.24*v)*dt
 for(const aparte of [.004,.03,.08])for(const g of [giro,giro*.4,0]){
  const X=p.x+tx*rapidez*dt+normal.x*aparte,Z=p.z+tz*rapidez*dt+normal.z*aparte
  plan.clear()
  if(probar(c,X,Z,p.a+g,piso,rapidez,c,null))continue
  desvio.x=X;desvio.z=Z;desvio.a=p.a+g
  p.desvio=desvio
  if(!seguido)p.impacto=max(p.impacto||0,v*entra)
  p.v=signo*rapidez;c.roce=.18
  return true
 }
 c.frontal={x:p.x,z:p.z,a,signo}
 return false
}
export function conducir(p,x,z,a,piso,dt){
 const c=p.seat
 p.desvio=null
 if(c.tm)return conducirArticulado(p,c,x,z,a,dt,piso)
 if(p.v===0)return 0
 plan.clear()
 const v=abs(p.v),hit=probar(c,x,z,a,piso,v,c,null)
 if(hit){
  if(hit!==1||!rozar(p,x,z,a,piso,dt)){
   if(hit===1)p.impacto=max(p.impacto||0,v)
   return hit
  }
  ({x,z,a}=desvio)
 }else{c.roce=max(0,(c.roce||0)-dt);c.frontal=null}
 if(plan.size){
  const fuerza=aplicar()
  // El empujado sólo recibe tres cuartos de la velocidad. Esa diferencia no es
  // otro choque: contada en cada paso, el golpe sonaba tres veces por segundo.
  for(const q of plan.keys())q.empujado=reloj
  p.impacto=max(p.impacto||0,golpeNuevo)
  for(const [q,d] of plan){marcarAuto(p,x,z,a,q,-d.nx,-d.nz);break}
  // Un solo intercambio de impulso al primer contacto. Al seguir acelerando
  // hay resistencia al empuje, sin anular la velocidad en cada subpaso.
  if(!c.contacto){
   const [q,d]=plan.entries().next().value,quita=min(.8,.64*masa(q)/(masa(c)+masa(q))*fuerza/max(.1,v))
   // Pegar con una esquina también hace girar al que pega.
   if(fuerza>2)p.wGolpe=max(-2.4,min(2.4,(p.wGolpe||0)+brazo(q,d.x,d.z,c,x,z,-d.nx,-d.nz)*quita*v/2.4))
   p.v*=1-quita
  }
  p.v*=exp(-dt*min(1.75,.43*plan.size))
  c.contacto=SUELTO
 }else c.contacto=max(0,(c.contacto||0)-dt)
 impactoUrbano(p,x,z,a,dt)
 return 0
}
