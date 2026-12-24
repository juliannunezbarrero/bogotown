// Gente de la Zona T: comensales, corrillos, meseros, vendedores, músicos, filas de noche y peatones.
// Usa las mismas figuras de las estaciones (figurasTM.js), que a medio kilómetro de aquí están ociosas: ni una malla,
// textura o programa más. Lugares y rutas, en zonaTPlano.js. También lleva la música de los bares (zonaTMusica.js).
import {genteT,aforoT,suerte,enMarco,TALLO,BARRA,musicos} from './zonaTPlano.js'
import {gente13,SUR,MEDIO,NORTE} from './carrera13Plano.js'
import {ANDA,CICLO,POSE} from './figurasTM.js'
const {atan2,sin,cos,min,max,abs,floor,hypot,PI}=Math
const ALCANCE=85,TOPE=112,PISO=.355
const lineal=h=>[h>>16,h>>8&255,h&255].map(v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4})
const tela=l=>l.map(h=>[...lineal(h),1]),PROPIO=[0,0,0,0]
// Ropa de salir: más negro y más color que en el bus.
const ARRIBA=tela([0x1c1d20,0x23252a,0x2f3440,0x5a2730,0x8c2f35,0xcfcac0,0xe6e1d6,0x27324a,0x3f6480,0x47503a,0x9c8a6c,0x74445e,0xb98b3a,0x6b4e36]),ABAJO=tela([0x1a1b1e,0x202227,0x2b3547,0x34486a,0x4a6186,0x5a5a58,0x7a6a55])
const BLANCA=tela([0xe9e7e1])[0],DELANTAL=tela([0x201d1c])[0]
const QUIETAS=[POSE.izquierda,POSE.derecha,POSE.cruzados,POSE.bolsillos,POSE.celular,POSE.parado]
// Otra plaza puede traer su propio plano (sanVictorinoDatos.js): gente, aforo por hora, centro, alcance y alto del piso.
const centroT=enMarco(TALLO,18,2)
const planoT={gente:()=>[...genteT(),...gente13()],aforo:aforoT,centro:centroT,radio:165,piso:PISO,tope:TOPE,
 // Metros hasta la Zona T (con su radio) o hasta la Carrera 13 de la 82 a la 87.
 lejos:(x,z)=>min(hypot(x-centroT[0],z-centroT[1])-165,...[SUR,MEDIO,NORTE].map(m=>{const s=max(0,min(m.l,(x-m.x)*m.u+(z-m.z)*m.v));return hypot(x-m.x-m.u*s,z-m.z-m.v*s)-60})),
 fuentes:()=>[enMarco(TALLO,40,14),enMarco(BARRA,43.5,-13),enMarco(BARRA,40,10),enMarco(TALLO,60,-9),enMarco(TALLO,musicos[1],musicos[2]),
  // Bares de la 13: OSK, Cimi Bombon, Agadon, el 4.40 y Storia d'Amore.
  [297,805],[298,740],[298,727],[288,962],[311,1077]]}

// compartir(lista): cuando una estación cercana tiene ocupadas las figuras, la gente se dibuja en su mismo lote.
export function zonaTVida({altura,figuras,movil=figuras.CERCA<4,plano=planoT,compartir=null}){
 let gente=null,dibuja=false,reloj=0,presentes=0,cercanos=0
 const lista=[]
 // Lo que oye paisajeSonoro.js: rumor de 0 a 1, y música con su lado.
 const sonido={rumor:0,musica:0,x:0,z:0}
 const {centro}=plano,fuentes=plano.fuentes?.()??[];let invitada=false
 function crear(){
  gente=plano.gente().map((g,i)=>{
   const r=k=>suerte(i+1,k+11),sirve=g.clase==='mesero'||g.mesero,q={...g,id:i,m:floor(r(1)*figuras.claves.length)%figuras.claves.length,
    pend:0,lado:0,antes:0,faseAntes:0,cambio:1,cabeza:0,mira:0,vistazo:r(2)*4,fase:r(3),escala:.955+.085*r(4),ancho:.965+.075*r(5),alfa:0,borde:1,brillo:.93+.14*r(6),
    sup:sirve?BLANCA:r(7)<.2?PROPIO:ARRIBA[floor(r(8)*ARRIBA.length)],inf:sirve?DELANTAL:r(9)<.22?PROPIO:ABAJO[floor(r(10)*ABAJO.length)],
    morral:g.clase==='camina'&&!sirve&&r(12)<.3,bolso:lineal([0x2a2c31,0x26314a,0x3a1d22,0x5a4632][floor(r(13)*4)]),d2:0,v:0}
   q.pose=g.clase==='sentado'||g.clase==='percusion'?(r(14)<.24&&g.clase==='sentado'?POSE.sentadoCelular:POSE.sentado):g.clase==='camina'?(r(14)<.16&&!sirve?POSE.marchaCelular:POSE.marcha):g.clase==='musico'?POSE.correa:sirve||g.clase==='atiende'?POSE.parado:QUIETAS[floor(r(15)*QUIETAS.length)]
   if(g.ruta){
    q.tramos=[];q.largo=0
    for(let k=1;k<g.ruta.length;k++){const [x,z]=g.ruta[k-1],[X,Z]=g.ruta[k],l=hypot(X-x,Z-z);q.tramos.push([x,z,(X-x)/l,(Z-z)/l,l]);q.largo+=l}
    q.s=q.largo*(g.parte??r(16));q.va=r(17)<.5?1:-1;q.pausa=0
   }
   return q
  })
 }
 function caminar(q,dt,p){
  if(q.pausa>0){q.pausa-=dt;q.v=0}
  else{
   // Cede el paso: frena si el jugador le queda justo adelante.
   const x=p.x-q.x,z=p.z-q.z,cerca=x*x+z*z<1.1&&x*sin(q.a)+z*cos(q.a)>0
   q.v+=((cerca?0:q.vel)-q.v)*min(1,dt*5);q.s+=q.va*q.v*dt
   if(q.s<=0||q.s>=q.largo){q.s=max(0,min(q.largo,q.s));q.va=-q.va;q.pausa=q.mesero?4+3*suerte(q.id,floor(reloj)):.4}
  }
  let s=q.s,k=0;while(k<q.tramos.length-1&&s>q.tramos[k][4])s-=q.tramos[k++][4]
  const [x,z,u,v]=q.tramos[k];q.x=x+u*s;q.z=z+v*s
  const meta=atan2(u*q.va,v*q.va),g=atan2(sin(meta-q.a),cos(meta-q.a));q.a+=q.nace?g:g*min(1,dt*5);q.nace=false
  // Entra y sale por los extremos sin aparecer de golpe.
  q.borde=q.mesero?1:min(1,.05+min(q.s,q.largo-q.s)/2.2)
  const pose=q.v<.12?POSE.parado:q.morral||q.mesero||q.id%6?POSE.marcha:POSE.marchaCelular
  if(q.pose!==pose){q.antes=q.pose;q.faseAntes=q.fase;q.pose=pose;q.cambio=0}
 }
 function actualizar(p,dt,hora,libre){
  const d=plano.lejos?.(p.x,p.z)??hypot(p.x-centro[0],p.z-centro[1])-plano.radio
  if(!libre&&!compartir||d>0||abs(p.nivel??0)>9){if(invitada){compartir(null);invitada=false}if(dibuja){figuras.ocultar();dibuja=false}lista.length=0;cercanos=0;sonido.rumor=sonido.musica=0;return}
  dt=min(dt,.1);reloj+=dt
  if(!libre&&dibuja)dibuja=false
  if(libre&&invitada){compartir(null);invitada=false}
  if(!figuras.completo&&libre)figuras.construir(dibuja?1.2:3)
  if(!gente)crear()
  const lleno=plano.aforo(hora*24),noche=hora*24>=19||hora*24<2.5,a=(p.a??0)+(p.aim||0),u=sin(a),v=-cos(a),tope=min(movil?40:plano.tope??TOPE,libre?1e9:movil?24:80)
  lista.length=presentes=0
  for(const q of gente){
   const esta=q.clase==='fila'?noche:q.desde<=lleno
   if(!esta&&q.alfa<=0)continue
   if(q.tramos)caminar(q,dt,p)
   const x=q.x-p.x,z=q.z-p.z;q.d2=x*x+z*z
   // Quien llega o se va con la hora lo hace poco a poco.
   q.alfa=max(0,min(1,q.alfa+(esta?dt:-dt)*1.4))
   if(q.d2<400)presentes+=q.alfa
   if(q.d2>ALCANCE*ALCANCE||q.d2>90&&x*u+z*v<-5)continue
   q.fase=q.pose>=ANDA?(q.fase+q.v*dt/((figuras.modelos[q.m]?.zancada??1.3)*q.escala))%1:(q.fase+dt/CICLO*(q.clase==='percusion'?2.6:1))%1
   if(q.cambio<1)q.cambio=min(1,q.cambio+dt/.4)
   if((q.vistazo-=dt)<0){q.vistazo=1.4+4*suerte(q.id,floor(reloj*3));q.mira=(suerte(q.id,floor(reloj*5)+1)-.5)*(q.clase==='camina'?.7:1.3)}
   q.cabeza+=(q.mira-q.cabeza)*min(1,dt*3.5)
   q.cota=altura(q.x,q.z)+plano.piso+(q.alto??=q.y??0)
   lista.push(q)
  }
  lista.sort((m,n)=>m.d2-n.d2)
  const n=min(lista.length,tope);let nc=0,nm=0
  for(let i=0;i<n;i++){const q=lista[i];q.y=q.cota;if(q.d2<49&&nc<figuras.CERCA)nc++;else if(q.d2<400&&nm<figuras.MEDIA)nm++}
  cercanos=n
  if(libre){figuras.dibujar(lista,n,nc,nm,p.x,altura(p.x,p.z),p.z,n?Math.sqrt(lista[n-1].d2)+4:1);dibuja=true}
  else{lista.length=n;compartir(lista);invitada=true}
  // Música: manda el bar más cercano; de día queda apenas insinuada.
  let mejor=1e9;for(const [x,z] of fuentes){const e=hypot(x-p.x,z-p.z);if(e<mejor){mejor=e;sonido.x=x;sonido.z=z}}
  sonido.rumor=min(1,presentes/34);sonido.musica=!fuentes.length?0:max(0,1-mejor/46)**1.6*(noche?1:lleno>.4?.42:.12)
 }
 // Nadie atraviesa a quien está quieto.
 function bloqueo(x,z,r=.24){
  for(let i=0;i<cercanos;i++){const q=lista[i];if(q.d2>9)break;if(q.tramos||q.alfa<.6)continue;const a=q.x-x,c=q.z-z,d=a*a+c*c;if(d<(r+.14)**2&&d<q.d2)return true}
  return false
 }
 return {actualizar,bloqueo,sonido,estado:()=>({dibujadas:cercanos,presentes})}
}
