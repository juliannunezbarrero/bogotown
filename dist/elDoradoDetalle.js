// Interior de la T1 · piezas menudas del edificio: molduras, paneles, puertas de
// servicio, señales en caja y los aparatos de muros y cielos.
// Todas trabajan en un marco propio: s a lo largo del muro, f hacia la sala.
import {F1,F2} from './elDoradoPlano.js'
import {ACABADO} from './elDoradoLuz.js'
import {acero,cartel} from './elDoradoPiezas.js'
const {PI,cos,sin,hypot,max,min,ceil,round,atan2}=Math
export const calido=0xfff0d6,frio=0xe6f3ff,verdeSalida=0x0f8a4b,rojoFuego=0xc4231f,cromo=0xc9cdce

// Lo que siga dentro de la función lleva ese acabado y ese nivel de detalle.
export function con(o,acabado,fino,dibujo){
 const a=o.acabado,f=o.fino;o.acabado=acabado;o.fino=fino;dibujo();o.acabado=a;o.fino=f
}
// Marco de un muro que pasa por (u,v) y mira hacia n. s crece hacia la derecha
// de quien lo mira de frente.
export function marco(u,v,n){
 const l=hypot(...n),a=[n[0]/l,n[1]/l],t=[a[1],-a[0]]
 return {n:a,t,a:atan2(a[1],a[0]),p:(s,f=0)=>[u+t[0]*s+a[0]*f,v+t[1]*s+a[1]*f]}
}
// Marco de un tramo A→B que mira hacia el lado de «hacia»; l es su largo.
export function tramo(A,B,hacia){
 const l=hypot(B[0]-A[0],B[1]-A[1]);let n=[(B[1]-A[1])/l,(A[0]-B[0])/l]
 if(n[0]*hacia[0]+n[1]*hacia[1]<0)n=[-n[0],-n[1]]
 let M=marco(...A,n);if(M.t[0]*(B[0]-A[0])+M.t[1]*(B[1]-A[1])<0)M=marco(...B,n)
 return {...M,l}
}
// Caja en el marco M. sin: 'a' abajo, 't' tapa, 'p' espalda, 'i' y 'd' costados.
export function pieza(o,M,s0,s1,f0,f1,y0,y1,color,sin='p',ex){
 const k=max(1,ceil((s1-s0)/6)),P=(s,f,y)=>{const [u,v]=M.p(s,f);return [u,y,v]},n=M.n,t=M.t
 for(let i=0;i<k;i++){
  const a=s0+(s1-s0)*i/k,b=s0+(s1-s0)*(i+1)/k
  if(!sin.includes('f'))o.cara('muro',[P(a,f1,y0),P(b,f1,y0),P(b,f1,y1),P(a,f1,y1)],[n[0],0,n[1]],color,ex)
  if(!sin.includes('p'))o.cara('muro',[P(a,f0,y0),P(b,f0,y0),P(b,f0,y1),P(a,f0,y1)],[-n[0],0,-n[1]],color,ex)
  if(!sin.includes('t'))o.cara('muro',[P(a,f0,y1),P(b,f0,y1),P(b,f1,y1),P(a,f1,y1)],[0,1,0],color,ex)
  if(!sin.includes('a'))o.cara('muro',[P(a,f0,y0),P(b,f0,y0),P(b,f1,y0),P(a,f1,y0)],[0,-1,0],color,ex)
 }
 if(!sin.includes('i'))o.cara('muro',[P(s0,f0,y0),P(s0,f1,y0),P(s0,f1,y1),P(s0,f0,y1)],[-t[0],0,-t[1]],color,ex)
 if(!sin.includes('d'))o.cara('muro',[P(s1,f0,y0),P(s1,f1,y0),P(s1,f1,y1),P(s1,f0,y1)],[t[0],0,t[1]],color,ex)
}
// Extruye el perfil [[f,y],…], escrito de abajo hacia arriba por el lado de la sala.
export function moldura(o,M,s0,s1,perfil,color,paso=6,tapas=false,ex){
 const k=max(1,ceil((s1-s0)/paso)),P=(s,[f,y])=>{const [u,v]=M.p(s,f);return [u,y,v]}
 for(let j=1;j<perfil.length;j++){
  const A=perfil[j-1],B=perfil[j],l=hypot(B[0]-A[0],B[1]-A[1]);if(l<1e-6)continue
  const nf=(B[1]-A[1])/l,ny=-(B[0]-A[0])/l,n=[M.n[0]*nf,ny,M.n[1]*nf]
  for(let i=0;i<k;i++){const a=s0+(s1-s0)*i/k,b=s0+(s1-s0)*(i+1)/k;o.cara('muro',[P(a,A),P(b,A),P(b,B),P(a,B)],n,color,ex)}
 }
 if(tapas)for(const [s,z] of [[s0,-1],[s1,1]])o.cara('muro',perfil.map(q=>P(s,q)),[M.t[0]*z,0,M.t[1]*z],color,ex)
}
// Cuerpo de revolución de eje vertical: perfil [[r,y],…] de abajo hacia arriba.
export function torno(o,u,v,perfil,color,k=12,ex){
 for(let j=1;j<perfil.length;j++){
  const [r,y]=perfil[j-1],[R,Y]=perfil[j],l=hypot(R-r,Y-y)||1,nr=(Y-y)/l,ny=-(R-r)/l
  for(let i=0;i<k;i++){
   const a=i/k*2*PI,b=(i+1)/k*2*PI,m=(a+b)/2,q=[[u+r*cos(a),y,v+r*sin(a)],[u+r*cos(b),y,v+r*sin(b)],[u+R*cos(b),Y,v+R*sin(b)],[u+R*cos(a),Y,v+R*sin(a)]]
   if(r<1e-4)q.splice(1,1);else if(R<1e-4)q.pop()
   o.cara('muro',q,[cos(m)*nr,ny,sin(m)*nr],color,ex)
  }
 }
}
// Disco horizontal que mira hacia arriba (ny=1) o hacia abajo (ny=-1).
export const disco=(o,u,y,v,r,ny,color,k=8,ex)=>o.cara('muro',Array.from({length:k},(_,i)=>[u+r*cos(i/k*2*PI),y,v+r*sin(i/k*2*PI)]),[0,ny,0],color,ex)
// Disco vertical en el marco de un muro.
export function redondo(o,M,s,f,y,r,color,k=10,ex){
 o.cara('muro',Array.from({length:k},(_,i)=>{const a=i/k*2*PI,[u,v]=M.p(s+r*cos(a),f);return [u,y+r*sin(a),v]}),[M.n[0],0,M.n[1]],color,ex)
}
export function flecha(o,M,s,f,y,r,a,color){ // flecha plana sobre el muro; a gira desde arriba
 const c=cos(a),e=sin(a),q=p=>p.map(([x,z])=>{const [u,v]=M.p(s+(x*c+z*e)*r,f);return [u,y+(z*c-x*e)*r,v]}),n=[M.n[0],0,M.n[1]]
 o.cara('muro',q([[-.16,-1],[.16,-1],[.16,.2],[-.16,.2]]),n,color);o.cara('muro',q([[-.62,.2],[.62,.2],[0,1]]),n,color)
}

// --- Muros --------------------------------------------------------------------
// Placas en relieve con la junta hundida. tono(i,j) da el color, o null para dejar
// el hueco; libre(s0,s1) evita puertas, avisos y gabinetes.
export function* placas(o,M,s0,s1,y0,y1,{w=2.4,h=1.6,sale=.03,junta=.018,tono,acabado=ACABADO.panel,libre=()=>true}){
 const n=max(1,round((s1-s0)/w)),m=max(1,round((y1-y0)/h)),W=(s1-s0)/n,H=(y1-y0)/m
 const antes=o.acabado;o.acabado=acabado
 for(let i=0;i<n;i++)for(let j=0;j<m;j++){
  const a=s0+i*W+junta/2,b=s0+(i+1)*W-junta/2,c=y0+j*H+junta/2,d=y0+(j+1)*H-junta/2,color=tono(i,j,n,m)
  if((i*m+j)%14===13)yield
  if(color===null||!libre(a,b,c,d))continue
  const P=(s,f,y)=>{const [u,v]=M.p(s,f);return [u,y,v]},e=.012
  // Canto biselado: el filo agarra luz y hace leer la junta.
  o.cara('muro',[P(a+e,sale,c+e),P(b-e,sale,c+e),P(b-e,sale,d-e),P(a+e,sale,d-e)],[M.n[0],0,M.n[1]],color)
  // Arriba de la mano nadie distingue el bisel: ahí basta la placa.
  if(c>F2+3.6||c>F1+4.7&&c<F2)continue
  for(const [q,x,y] of [[[P(a,0,c),P(b,0,c),P(b-e,sale,c+e),P(a+e,sale,c+e)],0,-1],[[P(a,0,d),P(b,0,d),P(b-e,sale,d-e),P(a+e,sale,d-e)],0,1],[[P(a,0,c),P(a,0,d),P(a+e,sale,d-e),P(a+e,sale,c+e)],-1,0],[[P(b,0,c),P(b,0,d),P(b-e,sale,d-e),P(b-e,sale,c+e)],1,0]])
   o.cara('muro',q,[M.t[0]*x*.93+M.n[0]*.37,y*.93,M.t[1]*x*.93+M.n[1]*.37],color)
 }
 o.acabado=antes
}
// Listones verticales de madera sobre fondo oscuro.
export function* listones(o,M,s0,s1,y0,y1,color=0x9a6f45,paso=.24,libre=()=>true){
 pieza(o,M,s0,s1,0,.012,y0,y1,0x2b241d,'pat');let k=0
 const antes=o.acabado;o.acabado=ACABADO.madera
 for(let s=s0+paso/2;s<s1;s+=paso){if(libre(s-.06,s+.06,y0,y1))pieza(o,M,s-.055,s+.055,.012,.06,y0,y1,color,'pat');if(++k%40===0)yield}
 o.acabado=antes
}
// Guardaescoba de acero con filo sombreado arriba.
export const zocalo=(o,M,s0,s1,y,h=.14,color=0x8e9496,sale=.035)=>con(o,ACABADO.metal,false,()=>moldura(o,M,s0,s1,[[sale,y],[sale,y+h],[.004,y+h+.012]],color,6,true))
export const tiraLuz=(o,M,s0,s1,f,y0,y1,color=calido)=>con(o,ACABADO.luminoso,false,()=>pieza(o,M,s0,s1,f-.02,f,y0,y1,color,'pidat'))

// Puerta de servicio con marco, hoja, manija, brazo, rejilla, zócalo y letrero.
export function puertaServicio(o,R,M,s,y,{w=.95,h=2.12,color=0x8b9396,texto='Solo personal autorizado',ingles='Staff only',picto,f=.0,doble=false,rejilla=true}={}){
 const W=doble?w*2:w,a=s-W/2,b=s+W/2
 con(o,ACABADO.metal,false,()=>{
  for(const [c,d] of [[a-.09,a],[b,b+.09]])pieza(o,M,c,d,f,f+.075,y,y+h+.09,0x6d7477,'pa')
  pieza(o,M,a,b,f,f+.075,y+h,y+h+.09,0x6d7477,'pid')
 })
 con(o,ACABADO.laminado,false,()=>pieza(o,M,a,b,f,f+.028,y+.012,y+h,color,'pida'))
 con(o,ACABADO.metal,true,()=>{
  pieza(o,M,a+.02,b-.02,f+.028,f+.034,y+.02,y+.22,cromo,'pa')
  if(doble)pieza(o,M,s-.006,s+.006,f+.028,f+.031,y+.02,y+h,0x2a2d2f,'patid')
  for(const d of doble?[-1,1]:[1]){
   const m=doble?s+d*.09:b-.09,x=doble?d:-1
   pieza(o,M,m-.025,m+.025,f+.028,f+.036,y+.92,y+1.14,cromo,'p');pieza(o,M,min(m,m+x*.13),max(m,m+x*.13),f+.06,f+.08,y+1.03,y+1.055,cromo,'');pieza(o,M,m-.012,m+.012,f+.036,f+.06,y+1.03,y+1.055,cromo,'p')
  }
  // Brazo cierrapuertas y bisagras.
  pieza(o,M,a+.08,a+.34,f+.028,f+.075,y+h-.1,y+h-.03,0x9ba1a3,'p')
  for(const q of [.2,1.05,1.85])pieza(o,M,a-.006,a+.014,f+.028,f+.045,y+q,y+q+.1,cromo,'p')
  if(rejilla)for(let i=0;i<5;i++)pieza(o,M,s-.2,s+.2,f+.028,f+.036,y+.32+i*.05,y+.35+i*.05,0x5d6467,'p')
 })
 if(texto){const [u,v]=M.p(s,f+.031);cartel(o,u,y+1.62,v,M.a,.5,.16,R.placa(texto,ingles),false)}
 if(picto){const [u,v]=M.p(b+.36,f+.02);cartel(o,u,y+1.62,v,M.a,.3,.3,R.picto(picto),false)}
}
// Gabinete contra incendios con vidrio, manguera y su señal; f es el paño del muro.
export function gabinete(o,R,M,s,y,f=0){
 con(o,ACABADO.metal,true,()=>{
  const a=s-.4,b=s+.4,c=y+.75,d=y+1.65
  pieza(o,M,a,b,f,f+.05,c,d,0x30100e,'pidat')
  for(const [e,g,h,i] of [[a-.05,b+.05,c-.05,c],[a-.05,b+.05,d,d+.05],[a-.05,a,c,d],[b,b+.05,c,d]])pieza(o,M,e,g,f,f+.16,h,i,rojoFuego,'p')
  // Manguera enrollada, boquilla y válvula.
  redondo(o,M,s-.08,f+.07,y+1.2,.27,0xcdbf9b,12);redondo(o,M,s-.08,f+.075,y+1.2,.19,0xb3a37d,12);redondo(o,M,s-.08,f+.08,y+1.2,.08,rojoFuego,10)
  pieza(o,M,s+.24,s+.3,f+.05,f+.11,y+.85,y+1.3,cromo,'p');redondo(o,M,s+.27,f+.12,y+1.42,.06,rojoFuego,8)
  pieza(o,M,b-.05,b-.03,f+.15,f+.175,y+1.12,y+1.28,cromo,'p')
 })
 con(o,ACABADO.liso,true,()=>{const p=(q,h)=>{const [u,v]=M.p(q,f+.15);return [u,h,v]};o.cara('tabique',[p(s-.4,y+.75),p(s+.4,y+.75),p(s+.4,y+1.65),p(s-.4,y+1.65)],[M.n[0],0,M.n[1]],0xa9bdba,{luz:[1,1,1,1],alfa:.12})})
 const [u,v]=M.p(s,f+.03);con(o,0,true,()=>cartel(o,u,y+2.02,v,M.a,.26,.26,R.picto('manguera'),false))
}
export function extintor(o,R,M,s,y,f=0){
 const [u,v]=M.p(s,f+.12)
 con(o,ACABADO.metal,true,()=>{
  torno(o,u,v,[[.0001,y+.42],[.08,y+.43],[.08,y+.86],[.024,y+.96],[.02,y+1.01]],rojoFuego,8)
  pieza(o,M,s-.02,s+.09,f+.1,f+.14,y+1.01,y+1.045,0x1d1f21,'')
  o.barra([...[u,y+.99,v]],[M.p(s-.1,f+.12)[0],y+.62,M.p(s-.1,f+.12)[1]],.012,0x1d1f21,4)
  pieza(o,M,s-.03,s+.03,f,f+.05,y+.8,y+.9,0x8d9395,'p')
 })
 const [a,b]=M.p(s,f+.012);con(o,0,true,()=>cartel(o,a,y+1.5,b,M.a,.24,.24,R.picto('extintor'),false))
}
// Aviso de salida encendido, de una o dos caras; techo: cota de donde cuelga.
export function salidaVerde(o,R,u,y,v,a,techo,dir){
 const M=marco(u,v,[cos(a),sin(a)]),r=R.salida(dir)
 con(o,ACABADO.metal,true,()=>{pieza(o,M,-.29,.29,-.04,.04,y-.12,y+.12,0xd9dbd8,'');if(techo)for(const s of [-.2,.2]){const [x,z]=M.p(s);o.barra([x,y+.12,z],[x,techo,z],.008,acero,3)}})
 con(o,ACABADO.luminoso,true,()=>{for(const [f,b] of techo?[[.045,a],[-.045,a+PI]]:[[.045,a]]){const [x,z]=M.p(0,f);cartel(o,x,y,z,b,.54,.2,f>0?r:R.salida(dir==='derecha'?'izquierda':dir==='izquierda'?'derecha':dir),false)}})
}
export function reloj(o,R,u,y,v,a,techo){
 const M=marco(u,v,[cos(a),sin(a)]),r=.36
 con(o,ACABADO.metal,true,()=>{
  for(let i=0;i<16;i++){const p=(j,f)=>{const b=j/16*2*PI,[x,z]=M.p(r*cos(b),f);return [x,y+r*sin(b),z]},m=(i+.5)/16*2*PI;o.cara('muro',[p(i,-.07),p(i+1,-.07),p(i+1,.07),p(i,.07)],[M.t[0]*cos(m),sin(m),M.t[1]*cos(m)],0x2b2e30)}
  o.barra([u,y+r,v],[u,techo,v],.02,acero,5)
 })
 for(const [f,b] of [[.071,a],[-.071,a+PI]]){
  const n=[cos(b),0,sin(b)],t=[n[2],-n[0]],uv=R.reloj(),q=[],w=[]
  for(let i=0;i<16;i++){const c=i/16*2*PI,x=cos(c),z=sin(c);q.push([u+n[0]*.071+t[0]*x*r*.96,y+z*r*.96,v+n[2]*.071+t[1]*x*r*.96]);w.push(uv[0]+(uv[2]-uv[0])*(.5+x*.5),uv[1]+(uv[3]-uv[1])*(.5+z*.5))}
  con(o,0,true,()=>o.cara('rotulo',q,n,0xffffff,{luz:[1,1,1,1],uv:w}))
 }
}
// Toma doble de corriente con su placa.
export const toma=(o,M,s,y,f=0)=>con(o,ACABADO.laminado,true,()=>{pieza(o,M,s-.075,s+.075,f,f+.014,y-.045,y+.045,0xe9e7e0,'pida');for(const d of [-.035,.035])pieza(o,M,s+d-.022,s+d+.022,f+.014,f+.0155,y-.024,y+.024,0x2a2c2e,'pidat')})

// --- Señales colgantes ----------------------------------------------------------
// Caja negra con borde metálico; filas son uv de R.fila, de arriba hacia abajo.
// atras: filas de la otra cara. techo: de dónde cuelgan los cables.
export function colgante(o,u,v,y,a,w,filas,atras,techo){
 const M=marco(u,v,[cos(a),sin(a)]),h=w*96/560,H=h*max(filas.length,atras.length),d=.07
 con(o,ACABADO.metal,false,()=>pieza(o,M,-w/2-.035,w/2+.035,-d,d,y-H/2-.035,y+H/2+.035,0x1a1c1e,''))
 con(o,ACABADO.metal,true,()=>{
  // Perfil de borde en las dos caras y tensores con su grapa.
  for(const f of [-1,1])for(const [s,t,b,c] of [[-w/2-.05,w/2+.05,y+H/2+.02,y+H/2+.05],[-w/2-.05,w/2+.05,y-H/2-.05,y-H/2-.02],[-w/2-.05,-w/2-.02,y-H/2-.02,y+H/2+.02],[w/2+.02,w/2+.05,y-H/2-.02,y+H/2+.02]])pieza(o,M,s,t,f>0?d:-d-.012,f>0?d+.012:-d,b,c,0x8f9699,f>0?'p':'f')
  for(const s of [-w*.38,w*.38]){const [x,z]=M.p(s);pieza(o,M,s-.05,s+.05,-.03,.03,y+H/2+.05,y+H/2+.11,acero,'a');o.barra([x,y+H/2+.1,z],[x,techo,z],.011,acero,4);torno(o,x,z,[[.045,techo-.03],[.045,techo]],acero,6)}
 })
 for(const [lista,b,f] of [[filas,a,d+.004],[atras,a+PI,-d-.004]])for(const [i,uv] of lista.entries()){const [x,z]=M.p(0,f);cartel(o,x,y+H/2-h*(i+.5)-(H-h*lista.length)/2,z,b,w,h,uv,false)}
}
// Marco de aluminio y caja de luz detrás de un aviso plano.
export function cajaAviso(o,M,s,y,w,h,f0,f1,color=0x2a2d30,borde=.07){
 con(o,ACABADO.metal,false,()=>{
  pieza(o,M,s-w/2,s+w/2,f0,f1-.02,y-h/2,y+h/2,color,'pidat')
  for(const [a,b,c,d] of [[-w/2-borde,w/2+borde,h/2,h/2+borde],[-w/2-borde,w/2+borde,-h/2-borde,-h/2],[-w/2-borde,-w/2,-h/2,h/2],[w/2,w/2+borde,-h/2,h/2]])pieza(o,M,s+a,s+b,f0,f1+.03,y+c,y+d,color,'p')
 })
}

// --- Aparatos del cielo raso ------------------------------------------------------
export const rociador=(o,u,y,v)=>con(o,ACABADO.metal,true,()=>{disco(o,u,y-.006,v,.045,-1,0xe4e4df,7);torno(o,u,v,[[.026,y-.055],[.012,y-.05],[.012,y-.006]],0xb98a35,5)})
export const detector=(o,u,y,v)=>con(o,ACABADO.laminado,true,()=>{torno(o,u,v,[[.0001,y-.055],[.05,y-.05],[.065,y]],0xf1f0ec,7);disco(o,u+.03,y-.057,v,.007,-1,0xd8231c,4,{acabado:ACABADO.luminoso})})
export const parlante=(o,u,y,v)=>con(o,ACABADO.perforado,true,()=>{torno(o,u,v,[[.105,y-.012],[.135,y]],0xf1f0ec,9);disco(o,u,y-.011,v,.108,-1,0x9a9d9c,9)})
export function difusor(o,u,y,v,l=.3){
 con(o,ACABADO.metal,true,()=>{
  // Aletas en cuadro, cada una más hundida, como un difusor de cuatro vías.
  for(const [r,R,a,b,c] of [[l*.94,l,y-.012,y-.012,0xf0efea],[l*.72,l*.94,y+.02,y-.012,0xc9cbc8],[l*.66,l*.72,y-.01,y-.01,0xf0efea],[l*.44,l*.66,y+.02,y-.01,0xc0c3c0],[l*.38,l*.44,y-.008,y-.008,0xf0efea]])
   for(const [x,z] of [[1,0],[-1,0],[0,1],[0,-1]]){const p=(q,g,h)=>[u+x*q+z*g,h,v+z*q+x*g];o.cara('muro',[p(r,-r,a),p(r,r,a),p(R,R,b),p(R,-R,b)],[-x*(a>b?.7:0),-1,-z*(a>b?.7:0)],c)}
  o.cara('muro',[[u-l*.38,y+.015,v-l*.38],[u+l*.38,y+.015,v-l*.38],[u+l*.38,y+.015,v+l*.38],[u-l*.38,y+.015,v+l*.38]],[0,-1,0],0x3c4042)
 })
}
// Cámara domo colgada del cielo o de un brazo.
export const domo=(o,u,y,v)=>{con(o,ACABADO.laminado,true,()=>torno(o,u,v,[[.078,y-.05],[.088,y]],0xeeede8,8));con(o,ACABADO.metal,true,()=>torno(o,u,v,[[.0001,y-.125],[.05,y-.105],[.074,y-.05]],0x14171a,8))}
export const registro=(o,u,y,v,l=.3)=>con(o,ACABADO.metal,true,()=>{for(const [a,b,c,d] of [[-l,-l,l,-l+.02],[-l,l-.02,l,l],[-l,-l,-l+.02,l],[l-.02,-l,l,l]])o.cara('muro',[[u+a,y-.004,v+b],[u+c,y-.004,v+b],[u+c,y-.004,v+d],[u+a,y-.004,v+d]],[0,-1,0],0x9da09e);disco(o,u+l*.8,y-.006,v,.02,-1,0x55595b,5)})
// Rejilla lineal de aire.
export function rejilla(o,M,s0,s1,f,y0,y1,color=0xcfd1cd){
 con(o,ACABADO.metal,true,()=>{
  pieza(o,M,s0,s1,f,f+.006,y0,y1,0x24282a,'pidat');const n=max(2,round((y1-y0)/.045))
  for(let i=0;i<n;i++){const y=y0+(y1-y0)*(i+.5)/n;pieza(o,M,s0,s1,f+.006,f+.022,y-.009,y+.009,color,'pida')}
  for(const [a,b,c,d] of [[s0-.03,s1+.03,y0-.03,y0],[s0-.03,s1+.03,y1,y1+.03],[s0-.03,s0,y0,y1],[s1,s1+.03,y0,y1]])pieza(o,M,a,b,f,f+.026,c,d,color,'p')
 })
}
