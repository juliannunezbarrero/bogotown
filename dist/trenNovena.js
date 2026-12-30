// Tren de La Sabana por la Carrera 9: pasa cada tanto, cierra los pasos a nivel y frena ante quien esté en la vía.
// La marcha no toca la escena, para probarla sola. Lo carga pisos.js al acercarse. Modelo y colores, estimados.
import {via,cruces,senales,talanqueras,marco} from './carrileraNovena.js'
import {pasosTren} from './calzadaCerrada.js'
const {abs,sin,cos,min,max,hypot,atan2,sqrt,PI}=Math

// La vía por metros recorridos, de sur a norte.
const tramos=via.slice(1).map((b,i)=>{const a=via[i],l=hypot(b[0]-a[0],b[1]-a[1]);return {a,l,u:(b[0]-a[0])/l,v:(b[1]-a[1])/l,s:0}})
for(let i=1;i<tramos.length;i++)tramos[i].s=tramos[i-1].s+tramos[i-1].l
export const LARGO=tramos.at(-1).s+tramos.at(-1).l
export function enVia(s){
 let t=tramos[0];for(const q of tramos)if(q.s<=s)t=q
 return [t.a[0]+t.u*(s-t.s),t.a[1]+t.v*(s-t.s)]
}
// Punto de la vía más cercano: metros recorridos y a cuánto queda.
export function proyectar(x,z){
 let d=Infinity,s=0
 for(const t of tramos){
  const k=max(0,min(t.l,(x-t.a[0])*t.u+(z-t.a[1])*t.v)),e=hypot(x-t.a[0]-t.u*k,z-t.a[1]-t.v*k)
  if(e<d){d=e;s=t.s+k}
 }
 return [s,d]
}
// Del primero al último: medio largo y centro, en metros detrás de la trompa.
export const COCHES=[['locomotora',6],['vagon',7.5],['vagon',7.5],['vagon',7.5]].map(([tipo,semi])=>({tipo,semi,atras:0}))
{let l=0;for(const c of COCHES){c.atras=l+c.semi;l+=2*c.semi+.9}}
export const TREN=COCHES.at(-1).atras+COCHES.at(-1).semi,ANCHO=1.35
export const VEL=11,AVISO=150
const LEJOS=330,CERCA=260,FRENO=1.7
export const pasos=cruces.map(({a,b,medio})=>{
 let s=0,mejor=Infinity
 for(let k=0;k<=400;k++){const [q,d]=proyectar(a[0]+(b[0]-a[0])*k/400,a[1]+(b[1]-a[1])*k/400);if(d<mejor){mejor=d;s=q}}
 const [x,z]=enVia(s),[X,Z]=enVia(s+1),l=hypot(X-x,Z-z)
 return {x,z,u:(X-x)/l,v:(Z-z)/l,s,semi:medio+2.9,cerrado:false}
})
// Un tren a la vez. `obstaculos` son círculos [x,z,radio] cerca de la vía.
export function crearMarcha(primero=18){
 const m={activo:false,sentido:1,trompa:0,v:0,parado:0,espera:primero,frenado:false,salir,avanzar}
 function salir(s,sentido){
  m.activo=true;m.sentido=sentido;m.v=VEL;m.parado=0
  m.trompa=max(0,min(LARGO,s-sentido*LEJOS))
 }
 function terminar(){m.activo=m.frenado=false;m.v=0;m.espera=70+(m.trompa*7|0)%35;for(const c of pasos)c.cerrado=false}
 function avanzar(dt,x,z,obstaculos=[]){
  const [s,d]=proyectar(x,z)
  if(d>CERCA+120){if(m.activo)terminar();return}
  if(!m.activo){
   if(d>CERCA||(m.espera-=dt)>0)return
   // Alterna el sentido, pero nunca nace cerca del jugador.
   let g=-m.sentido
   if((g>0?s:LARGO-s)<280)g=s>LARGO/2?1:-1
   salir(s,g)
  }
  const g=m.sentido
  let libre=Infinity
  for(const [X,Z,r] of obstaculos){
   const [q,e]=proyectar(X,Z);if(e>ANCHO+r+.25)continue
   let falta=(q-m.trompa)*g-r
   // A quien está en un cruce se le espera por fuera de la calle.
   for(const c of pasos){const borde=(c.s-m.trompa)*g-c.semi;if(abs(q-c.s)<c.semi+r&&borde>0)falta=min(falta,borde)}
   if(falta>-1.5&&falta<libre)libre=falta
  }
  const tope=min(VEL,sqrt(2*FRENO*max(0,libre-3)))
  m.v=m.v>tope?max(tope,m.v-dt*3.4):min(tope,m.v+dt*.9)
  // Pase lo que pase, la trompa no llega a tocar a nadie.
  const paso=max(0,min(m.v*dt,libre-1.2));if(paso<m.v*dt)m.v=0
  m.trompa+=g*paso;m.frenado=libre<40
  m.parado=m.v<.2?m.parado+dt:0
  for(const c of pasos){
   const falta=(c.s-m.trompa)*g,encima=falta<c.semi&&falta>-TREN-c.semi
   // Si algo lo tiene quieto antes del cruce más de un turno del semáforo, abre un rato.
   c.cerrado=encima||falta>0&&falta<AVISO&&m.parado%80<60
  }
  const cola=m.trompa-g*TREN
  if(cola*g>(g>0?LARGO:0)||(cola-s)*g>LEJOS)terminar()
 }
 return m
}

// ---------- Modelo: trompa hacia -z, riel en y=0 ----------
function caja(b,m,c,x0,x1,y0,y1,z0,z1){
 const p=(x,y,z)=>[x,y,z]
 b.face(m,[p(x0,y0,z1),p(x1,y0,z1),p(x1,y1,z1),p(x0,y1,z1)],c);b.face(m,[p(x1,y0,z0),p(x0,y0,z0),p(x0,y1,z0),p(x1,y1,z0)],c)
 b.face(m,[p(x1,y0,z1),p(x1,y0,z0),p(x1,y1,z0),p(x1,y1,z1)],c);b.face(m,[p(x0,y0,z0),p(x0,y0,z1),p(x0,y1,z1),p(x0,y1,z0)],c)
 b.face(m,[p(x0,y1,z1),p(x1,y1,z1),p(x1,y1,z0),p(x0,y1,z0)],c)
}
const ROJO='#a12d28',CREMA='#e9dcb8',NEGRO='#232527',GRIS='#6d7071',VENTANA='#20292e'
function bogies(b,z){
 for(const c of [-z,z]){
  caja(b,'solid',NEGRO,-.75,.75,.35,.8,c-1.25,c+1.25)
  for(const e of [-.8,.8])for(const x of [-.49,.49])b.rod('solid','#3b3d3f',[x-.07,.42,c+e],[x+.07,.42,c+e],.42,.42,10)
 }
}
// Vidrio pegado al costado, de los dos lados.
function ventana(b,x,y0,y1,z0,z1,c=VENTANA,m='solid'){
 for(const g of [-1,1]){const X=g*x;b.face(m,g>0?[[X,y0,z1],[X,y0,z0],[X,y1,z0],[X,y1,z1]]:[[X,y0,z0],[X,y0,z1],[X,y1,z1],[X,y1,z0]],c)}
}
const frente=(b,m,c,x0,x1,y0,y1,z,g)=>b.face(m,g<0?[[x1,y0,z],[x0,y0,z],[x0,y1,z],[x1,y1,z]]:[[x0,y0,z],[x1,y0,z],[x1,y1,z],[x0,y1,z]],c)
export function locomotora(b){
 bogies(b,3.6)
 caja(b,'solid',NEGRO,-1.3,1.3,.8,1.15,-5.8,5.8);caja(b,'solid',GRIS,-.95,.95,.45,.8,-1.7,1.7)
 // Capó largo adelante, cabina y capó corto atrás.
 caja(b,'solid',ROJO,-.92,.92,1.15,3,-5.5,1.6);caja(b,'solid',ROJO,-1.32,1.32,1.15,3.45,1.6,4.1);caja(b,'solid',ROJO,-.92,.92,1.15,2.5,4.1,5.5)
 caja(b,'solid',NEGRO,-1.38,1.38,3.45,3.58,1.45,4.25)
 ventana(b,.93,1.75,2.05,-5.5,1.6,CREMA);ventana(b,1.33,1.75,2.05,1.6,4.1,CREMA);ventana(b,.93,1.75,2.05,4.1,5.5,CREMA)
 frente(b,'solid',CREMA,-.92,.92,1.75,2.05,-5.51,-1);frente(b,'solid',CREMA,-.92,.92,1.75,2.05,5.51,1)
 for(let z=-5;z<1.2;z+=1.05)ventana(b,.935,2.2,2.8,z,z+.8,'#7c211d')
 ventana(b,1.335,2.35,3.15,1.85,2.75);ventana(b,1.335,2.35,3.15,2.95,3.85)
 for(const x of [-1.2,.95])frente(b,'solid',VENTANA,x,x+.25,2.35,3.15,1.59,-1)
 frente(b,'solid',VENTANA,-1.1,1.1,2.6,3.2,4.11,1)
 for(const z of [-4,-2.2])b.rod('solid',NEGRO,[0,3,z],[0,3.35,z],.22,.18,8)
 for(const [z,g] of [[-5.52,-1],[5.52,1]]){
  frente(b,'warm','#ffe9b8',-.17,.17,g<0?2.5:2.2,g<0?2.8:2.42,z,g)
  // Defensa con franjas, enganche y barandas de la plataforma.
  for(let k=0;k<6;k++)frente(b,'solid',k%2?NEGRO:'#e0b52a',-1.3+k*.4333,-1.3+(k+1)*.4333,.45,1.15,g*5.82,g)
  caja(b,'solid',NEGRO,-.12,.12,.62,.86,g>0?5.8:-6.2,g>0?6.2:-5.8)
 }
 for(const x of [-1.25,1.25]){b.rod('solid',CREMA,[x,2.05,-5.7],[x,2.05,1.6],.022,.022,4);for(let z=-5.7;z<1.6;z+=1.4)b.rod('solid',CREMA,[x,1.15,z],[x,2.05,z],.02,.02,4)}
}
export function vagon(b){
 bogies(b,5)
 caja(b,'solid',NEGRO,-1.25,1.25,.8,1.05,-7.4,7.4);caja(b,'solid',GRIS,-.8,.8,.45,.8,-2,2)
 caja(b,'solid',ROJO,-1.33,1.33,1.05,3.3,-7.3,7.3)
 // Techo de tres aguas.
 const q=[[-1.4,3.28],[-.8,3.66],[.8,3.66],[1.4,3.28]]
 for(let i=1;i<4;i++){const [x,y]=q[i-1],[X,Y]=q[i];b.face('solid',[[x,y,7.4],[X,Y,7.4],[X,Y,-7.4],[x,y,-7.4]],'#b9b8b0')}
 for(const g of [-1,1])b.face('solid',(g>0?q:[...q].reverse()).map(([x,y])=>[x,y,g*7.4]),'#a5a49c')
 ventana(b,1.335,1.95,3.05,-6.1,6.1,CREMA)
 for(let z=-5.95;z<5.6;z+=1.2)ventana(b,1.345,2.08,2.92,z,z+.98)
 for(const g of [-1,1]){ventana(b,1.34,1.12,3.1,min(g*6.35,g*7.1),max(g*6.35,g*7.1),'#7c211d');ventana(b,1.35,2.15,2.9,min(g*6.5,g*6.95),max(g*6.5,g*6.95))
  frente(b,'solid','#7c211d',-.4,.4,1.1,3.05,g*7.31,g);caja(b,'solid',NEGRO,-.12,.12,.62,.86,g>0?7.4:-7.95,g>0?7.95:-7.4)}
}
// Brazo levantado desde su eje: franjas hacia la calle y larguero con amarres por detrás.
export const BRAZO=4.6
export function brazo(b){
 for(let h=0,i=0;h<BRAZO-.05;h+=.46,i++)b.rod('solid',i%2?'#f3f1ec':'#c4262e',[0,h,.08],[0,min(BRAZO,h+.46),.08],.06,.06,5)
 b.rod('solid','#eceae4',[-.22,0,-.08],[-.03,BRAZO,-.08],.035,.03,4)
 for(let h=.8;h<BRAZO;h+=1.1)b.rod('solid','#eceae4',[-.2*(BRAZO-h)/BRAZO,h,-.08],[0,h,.08],.022,.022,4)
 b.rod('solid','#2b2d2f',[0,-.75,0],[0,-.2,0],.16,.16,6)
}
// ---------- En la escena ----------
export function trenNovena({T,scene,altura,Batch,mobile=false,estatica=false,autos=[]}){
 const marcha=crearMarcha(),RIEL=.238,avisos=[]
 const armar=(f,nombre)=>{const g=new T.Group(),b=new Batch(g,false);f(b);b.finish();g.name='Tren · '+nombre;for(const o of g.children){o.castShadow=!mobile;o.receiveShadow=true}return g}
 let coches=null
 const obstaculos=[],caja={x:0,z:0}
 const brazos=talanqueras.map(({p,avance})=>{
  const pie=new T.Group(),g=armar(brazo,'talanquera'),[x,,z]=marco(p,avance)(0,0,0)
  pie.position.set(x,altura(x,z)+1.6,z);pie.rotation.y=atan2(-avance[0],-avance[1]);pie.add(g);scene.add(pie);return g
 })
 // Dos luces rojas por señal, que se turnan.
 const rojo=new T.MeshBasicMaterial({color:0xff2d1e}),lente=new T.CircleGeometry(.12,12)
 const luces=senales.filter(s=>!s.sola).flatMap(({p,avance})=>[-.19,.19].map((d,i)=>{
  const o=new T.Mesh(lente,rojo),[x,y,z]=marco(p,avance)(d,3.02,.16);o.position.set(x,y+altura(x,z),z);o.rotation.y=atan2(-avance[0],-avance[1]);o.visible=false;o.userData.turno=i;scene.add(o);return o
 }))
 pasosTren.length=0;pasosTren.push(...pasos)
 const calle=pasos[0]
 let baja=0,reloj=0,campana=0,golpe=0,pito=0,antes=false
 function buscar(p){
  obstaculos.length=0
  const [x,z]=enVia(marcha.trompa);caja.x=x;caja.z=z
  const cerca=(X,Z)=>abs(X-x)<65&&abs(Z-z)<65
  if(!p.seat&&abs(p.nivel||0)<2&&cerca(p.x,p.z))obstaculos.push([p.x,p.z,.45])
  for(const lista of autos)for(const q of lista){
   if(!cerca(q.x,q.z)||q!==p.seat&&q.obj?.visible===false||abs(q.nivel||0)>2)continue
   const l=q.contorno?.largo??2.24,c=q.contorno?.centro??0,r=q.contorno?.ancho??.98
   for(let k=-l+.9;k<l;k+=1.3)obstaculos.push([q.x+sin(q.a)*(k-c),q.z-cos(q.a)*(k-c),r])
  }
  for(const q of p.movilidad?.peatones??[])if(q.g?.visible&&cerca(q.g.position.x,q.g.position.z))obstaculos.push([q.g.position.x,q.g.position.z,.4])
  for(const q of p.movilidad?.ligeros??[])if(q.activo&&cerca(q.x,q.z))obstaculos.push([q.x,q.z,.9])
 }
 function poner(){
  coches??=COCHES.map(c=>{const g=c.tipo==='vagon'&&armar.vagon?armar.vagon.clone():armar(c.tipo==='vagon'?vagon:locomotora,c.tipo);if(c.tipo==='vagon')armar.vagon??=g;scene.add(g);return g})
  for(const [i,g] of coches.entries()){
   const c=COCHES[i],s=marcha.trompa-marcha.sentido*c.atras
   g.visible=marcha.activo&&s>c.semi&&s<LARGO-c.semi
   if(!g.visible)continue
   // Apoyado en sus dos bogies, para que tome la curva.
   const k=c.semi*.63*marcha.sentido,[x,z]=enVia(s-k),[X,Z]=enVia(s+k),y=altura(x,z),Y=altura(X,Z)
   g.position.set((x+X)/2,(y+Y)/2+RIEL,(z+Z)/2);g.rotation.order='YXZ'
   g.rotation.y=-atan2(X-x,z-Z);g.rotation.x=atan2(Y-y,2*abs(k))
  }
 }
 function actualizar(p,dt){
  dt=min(dt,.1);reloj+=dt
  if(!estatica){if(marcha.activo)buscar(p);else obstaculos.length=0;marcha.avanzar(dt,p.x,p.z,obstaculos)}
  if(marcha.activo||coches)poner()
  const c=calle.cerrado
  baja=c?min(1,baja+dt/4.5):max(0,baja-dt/4)
  const e=baja*baja*(3-2*baja)
  for(const g of brazos)g.rotation.z=e*(PI/2-.04)
  for(const o of luces)o.visible=c&&(reloj*1.6|0)%2===o.userData.turno
  // Sonidos: campana del paso, pito al acercarse o ante un estorbo, y el golpe de las ruedas.
  if(c&&reloj>=campana){campana=reloj+.72;avisos.push(['campana',calle])}
  if(marcha.activo){
   const [x,z]=enVia(marcha.trompa),q={x,z}
   if(c&&!antes||marcha.frenado&&reloj>=pito){pito=reloj+6;avisos.push(['pito',q])}
   if(marcha.v>1&&reloj>=golpe){golpe=reloj+min(1.4,7/marcha.v);avisos.push(['ruedas',q])}
  }
  antes=c
 }
 // Choca con todos, como un bus: cada coche es un rectángulo.
 function bloqueo(x,z,r,nivel=0){
  if(!marcha.activo||!coches||abs(nivel)>2.4)return false
  for(const [i,g] of coches.entries()){
   if(!g.visible)continue
   const dx=x-g.position.x,dz=z-g.position.z,l=COCHES[i].semi+r
   if(abs(dx)>l+2||abs(dz)>l+2)continue
   const a=-g.rotation.y,u=sin(a),v=-cos(a)
   if(abs(dx*u+dz*v)<l&&abs(dx*v-dz*u)<ANCHO+r)return true
  }
  return false
 }
 return {actualizar,bloqueo,marcha,sonar(f){if(f)for(const [q,pos] of avisos)f(q,pos);avisos.length=0}}
}
