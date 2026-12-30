// Minijuego de baloncesto en la cancha de los dos aros del parque de Colina (colinaParques.js, rayas en canchas.js).
// El balón espera en el centro. Con E se agarra y empieza un minuto de tiros: E arranca la barra de fuerza y E otra vez
// lanza hacia el aro que se tiene al frente. Vale 2, o 3 desde fuera del triple. Al caer, se recoge caminando hasta él.
// Juego lo pide sólo cerca de la cancha. No crea nada por cuadro: el balón es una sola malla y un puñado de números.
import {aros} from './colinaParques.js'
const {sin,cos,hypot,atan2,abs,min,max,sqrt,random,PI}=Math
export const CENTRO=[-4246.6,-5421.4]
const R=.12,G=9.8,ARO=.23,ALTO=3.05,AL_ARO=1.51,AL_TABLERO=1.125,TIEMPO=60,LEJOS=80,AREA=24,AGARRE=1.4
// La barra sube y baja; el mejor tiro sale en DULCE y se perdona hasta HOLGURA a cada lado.
const DULCE=.72,HOLGURA=.09,TRIPLE=6.75,ESQUINA=5.5

// manos(): las dos manos del personaje en el mundo ({l,r} con x,y,z), o null si no se ve; sin ellas el balón va a ojo.
export function baloncesto({T,scene,p,altura,say,tr,hud,manos=()=>null}){
 const piso=(x,z)=>altura(x,z)+.17
 // Cada aro: centro del aro, tablero y hacia dónde mira la cancha (n) y su costado (t).
 const canastas=aros.map(([x,z,a])=>{
  const nx=sin(a),nz=-cos(a),cx=x+nx*AL_ARO,cz=z+nz*AL_ARO
  return {x:cx,z:cz,y:altura(cx,cz)+ALTO,bx:x+nx*AL_TABLERO,bz:z+nz*AL_TABLERO,by:altura(x,z)+3.35,nx,nz,tx:-nz,tz:nx}
 })
 const malla=new T.Mesh(new T.SphereGeometry(R,20,14),new T.MeshStandardMaterial({color:0xc8571f,roughness:.78}))
 malla.name='balón';malla.visible=false;scene.add(malla)
 const b={x:CENTRO[0],y:0,z:CENTRO[1],vx:0,vy:0,vz:0}
 let estado='suelto',juego=null,barra=null,tiro=null,lx=p.x,lz=p.z,paso=0,quieto=0
 // suelta: el lanzamiento en curso (el balón sale de las manos a SALE s); lanzo: segundos desde que empezó, para la pose.
 const SALE=.16,pose={bote:-1,carga:0,tiro:-1}
 let suelta=null,lanzo=-1
 // El récord vive en el navegador; en modo privado puede no haber dónde guardarlo.
 const record=()=>{try{return +localStorage.getItem('baloncestoRecord')||0}catch{return 0}}
 const guardar=n=>{try{localStorage.setItem('baloncestoRecord',n)}catch{}}
 const aCentro=()=>{b.x=CENTRO[0];b.z=CENTRO[1];b.y=piso(b.x,b.z)+R;b.vx=b.vy=b.vz=0;estado='suelto';tiro=null}
 aCentro()

 // Marcador: puntos, tiempo y la barra de fuerza con su franja buena.
 const panel=document.createElement('div');panel.id='baloncesto';panel.hidden=true
 panel.innerHTML='<b></b><div class="barra" hidden><i></i><span></span></div>'
 panel.style.cssText='position:absolute;top:calc(var(--top, 12px) + 64px);left:50%;transform:translateX(-50%);background:#0b1518c4;color:#fff;border-radius:12px;padding:6px 14px;font-size:14px;text-align:center;pointer-events:none;text-shadow:0 1px 2px #000;min-width:180px'
 const texto=panel.querySelector('b'),caja=panel.querySelector('.barra'),zona=caja.querySelector('i'),aguja=caja.querySelector('span')
 caja.style.cssText='position:relative;height:10px;margin-top:6px;border-radius:5px;background:#ffffff33;overflow:hidden'
 zona.style.cssText=`position:absolute;top:0;bottom:0;left:${(DULCE-HOLGURA)*100}%;width:${HOLGURA*200}%;background:#5fd35f`
 aguja.style.cssText='position:absolute;top:-2px;bottom:-2px;width:4px;margin-left:-2px;background:#fff;border-radius:2px'
 hud.appendChild(panel)
 let mostrado=''
 const marcador=()=>{
  const s=Math.ceil(juego.resta),t=tr('{n} puntos · {m}:{s}',{n:juego.puntos,m:s/60|0,s:String(s%60).padStart(2,'0')})
  if(t!==mostrado){texto.textContent=mostrado=t}
 }
 const nivelBarra=t=>{const f=(t*1.25)%2;return f<1?f:2-f}

 const terminar=razon=>{
  if(!juego)return
  const n=juego.puntos,antes=record()
  if(n>antes)guardar(n)
  say(razon==='tiempo'?(n>antes?tr('¡Nuevo récord! {n} puntos',{n}):tr('Se acabó el tiempo · {n} puntos · récord {r}',{n,r:max(n,antes)})):tr('Saliste de la cancha · {n} puntos',{n}))
  juego=null;barra=null;suelta=null;lanzo=-1;panel.hidden=true;caja.hidden=true;mostrado=''
  aCentro()
 }
 const cercaDelBalon=()=>estado!=='mano'&&hypot(p.x-b.x,p.z-b.z)<AGARRE&&b.y-piso(b.x,b.z)<1.2
 const agarrar=()=>{estado='mano';tiro=null;b.vx=b.vy=b.vz=0}

 function lanzar(m){
  const fx=sin(p.a),fz=-cos(p.a),sx=p.x+fx*.45,sz=p.z+fz*.45,sy=piso(p.x,p.z)+2.05
  // El aro de enfrente: el que queda más cerca del rumbo, si está a menos de 75°.
  let meta=null,mejor=75*PI/180
  for(const c of canastas){const d=abs(atan2(fx*(c.z-sz)-fz*(c.x-sx),fx*(c.x-sx)+fz*(c.z-sz)));if(d<mejor){mejor=d;meta=c}}
  // Se apunta un poco más allá del centro del aro: el balón baja en ángulo y el aro de adelante lo frena.
  const tx=meta?meta.x-meta.nx*.06:sx+fx*6,tz=meta?meta.z-meta.nz*.06:sz+fz*6,ty=meta?meta.y:sy+1
  // Sale de donde lo tienen las manos. Debajo del aro es una bandeja, en arco más alto.
  const ox=b.x,oz=b.z,oy=max(b.y,sy-.3)
  const cerca=meta&&hypot(tx-ox,tz-oz)<1.6
  const d=max(.5,hypot(tx-ox,tz-oz)),h=ty-oy
  // Velocidad para pasar por el aro con un arco de 52°, más alto si está muy cerca.
  let th=(cerca?78:d<2.5?62:52)*PI/180;if(d*Math.tan(th)-h<.3)th=atan2(h+.3,d)+.15
  const v0=sqrt(G*d*d/(2*cos(th)**2*(d*Math.tan(th)-h)))
  const e=m-DULCE,falla=abs(e)>HOLGURA
  // Un tiro en la franja casi siempre entra; fuera de ella, corto o largo según la barra. La distancia agrega dispersión.
  const k=1+(falla?e*.22:e*.05)+(random()-.5)*.012*d/6,giro=(random()-.5)*(falla?.05:.012)*(1+d/8)
  const ux=(tx-ox)/d,uz=(tz-oz)/d,ca=cos(giro),sa=sin(giro),hx=ux*ca-uz*sa,hz=ux*sa+uz*ca
  b.x=ox;b.y=oy;b.z=oz;b.vx=hx*v0*cos(th)*k;b.vz=hz*v0*cos(th)*k;b.vy=v0*sin(th)*k
  let puntos=2
  if(meta){const qx=p.x-meta.x,qz=p.z-meta.z;if(abs(qx*meta.tx+qz*meta.tz)>ESQUINA||hypot(qx,qz)>TRIPLE)puntos=3}
  estado='vuelo';tiro={puntos,meta,contado:false};quieto=0
 }

 function chocar(h){
  b.vy-=G*h;const py=b.y;b.x+=b.vx*h;b.y+=b.vy*h;b.z+=b.vz*h
  const suelo=piso(b.x,b.z)+R
  if(b.y<suelo){b.y=suelo;if(b.vy<0){b.vy=-b.vy*.62;b.vx*=.86;b.vz*=.86;if(b.vy<.5)b.vy=0}}
  if(b.y<=suelo+.001){const f=max(0,1-1.6*h);b.vx*=f;b.vz*=f}
  for(const c of canastas){
   // Tablero: 1,8 m por 1,05 m, de frente a la cancha.
   const qx=b.x-c.bx,qz=b.z-c.bz,dn=qx*c.nx+qz*c.nz,dt=qx*c.tx+qz*c.tz
   if(abs(dt)<.9+R&&abs(b.y-c.by)<.525+R&&dn<R&&dn>-.12){const vn=b.vx*c.nx+b.vz*c.nz;b.x+=c.nx*(R-dn);b.z+=c.nz*(R-dn);if(vn<0){b.vx-=1.55*vn*c.nx;b.vz-=1.55*vn*c.nz}}
   // Aro: el punto del anillo más cercano empuja el balón hacia afuera.
   const ax=b.x-c.x,az=b.z-c.z,ad=hypot(ax,az)||1e-6,rx=c.x+ax/ad*ARO,rz=c.z+az/ad*ARO
   const ex=b.x-rx,ey=b.y-c.y,ez=b.z-rz,el=hypot(ex,ey,ez)
   if(el<R&&el>1e-6){const nx=ex/el,ny=ey/el,nz=ez/el,vn=b.vx*nx+b.vy*ny+b.vz*nz;b.x+=nx*(R-el);b.y+=ny*(R-el);b.z+=nz*(R-el);if(vn<0){b.vx-=1.5*vn*nx;b.vy-=1.5*vn*ny;b.vz-=1.5*vn*nz}}
   // Canasta: cruza el plano del aro bajando y por dentro del anillo.
   if(tiro&&!tiro.contado&&py>c.y&&b.y<=c.y&&b.vy<0&&ad<ARO-R*.35){
    tiro.contado=true
    if(juego){juego.puntos+=tiro.puntos;say(tr(tiro.puntos===3?'¡Triple! +3':'¡Canasta! +2'))}
    b.vx*=.3;b.vz*=.3
   }
  }
 }

 return {
  etiqueta(){
   if(p.seat||hypot(p.x-CENTRO[0],p.z-CENTRO[1])>AREA+6)return null
   if(estado==='mano')return barra?tr('Lanzar'):tr('Preparar tiro')
   return cercaDelBalon()?tr(juego?'Recoger el balón':'Jugar baloncesto'):null
  },
  // Lo que el personaje necesita para moverse con el balón (protagonista.js), o null.
  get pose(){
   if(estado!=='mano'&&lanzo<0)return null
   pose.bote=estado==='mano'&&!barra&&!suelta?abs(cos(paso)):-1;pose.carga=barra?1:0;pose.tiro=lanzo
   return pose
  },
  // true si la E fue para el balón.
  usar(ahora){
   if(p.seat)return false
   if(estado==='mano'){
    if(suelta)return true
    if(!barra){barra={t0:ahora};caja.hidden=false;return true}
    if(suelta)return true
    suelta={m:nivelBarra((ahora-barra.t0)/1000),t:0};lanzo=0;barra=null;caja.hidden=true;return true
   }
   if(!cercaDelBalon())return false
   if(!juego){juego={puntos:0,resta:TIEMPO};panel.hidden=false;say(tr('¡A encestar! Tienes un minuto'))}
   agarrar();return true
  },
  actualizar(dt,ahora){
   const lejos=hypot(p.x-CENTRO[0],p.z-CENTRO[1])
   if(juego&&(p.seat||lejos>AREA))terminar('salió')
   malla.visible=lejos<LEJOS
   if(!malla.visible)return
   const v=hypot(p.x-lx,p.z-lz)/max(dt,1e-3);lx=p.x;lz=p.z
   if(juego){juego.resta-=dt;if(juego.resta<=0){terminar('tiempo');return}marcador()}
   if(lanzo>=0)lanzo+=dt
   if(lanzo>.8)lanzo=-1
   if(estado==='mano'){
    const fx=sin(p.a),fz=-cos(p.a),y0=piso(p.x,p.z),m=manos()
    if(suelta||barra){
     // Entre las dos manos, un poco adelante; sin manos, frente a la cara o por encima de la cabeza.
     if(m){b.x=(m.l.x+m.r.x)/2+fx*.13;b.y=(m.l.y+m.r.y)/2+.04;b.z=(m.l.z+m.r.z)/2+fz*.13}
     else{b.x=p.x+fx*(suelta?.45:.5);b.z=p.z+fz*(suelta?.45:.5);b.y=y0+(suelta?2.05:1.6)}
     if(barra)aguja.style.left=nivelBarra((ahora-barra.t0)/1000)*100+'%'
     if(suelta&&(suelta.t+=dt)>=SALE){const q=suelta.m;suelta=null;lanzar(q)}
    }else{
     // Bota siempre: arriba toca la mano derecha y abajo el piso.
     paso+=dt*(v>2.5?8.5:7);const k=abs(cos(paso))
     if(m){b.x=m.r.x+fx*.05;b.z=m.r.z+fz*.05;b.y=y0+R+k*max(0,m.r.y-.13-y0-R)}
     else{b.x=p.x+fx*.6+fz*.18;b.z=p.z+fz*.6-fx*.18;b.y=y0+R+k*1.05}
    }
   }else{
    if(estado==='vuelo'||b.vy||b.vx||b.vz||b.y>piso(b.x,b.z)+R+.01){for(let i=0;i<6;i++)chocar(dt/6)}
    if(estado==='vuelo'&&hypot(b.vx,b.vy,b.vz)<.15&&b.y<piso(b.x,b.z)+R+.02&&(quieto+=dt)>.3)estado='suelto'
    // Lejos de la cancha vuelve al centro; en juego se recoge solo al pasar al lado.
    if(hypot(b.x-CENTRO[0],b.z-CENTRO[1])>AREA+4)aCentro()
    else if(juego&&cercaDelBalon()&&(estado==='suelto'||b.y<piso(b.x,b.z)+.9))agarrar()
   }
   malla.position.set(b.x,b.y,b.z)
   if(estado!=='mano')malla.rotation.x+=hypot(b.vx,b.vz)*dt/R
  }
 }
}
