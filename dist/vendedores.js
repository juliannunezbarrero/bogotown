// Vendedores ambulantes. Cada puesto sale de una regla sobre lo que el juego ya
// sabe del sitio: paraderos del SITP, cruces regulados, bordes de parques,
// frentes de oficinas y andenes comerciales anchos. Una semilla por lugar
// deja siempre el mismo vendedor en la misma esquina; la hora cambia lo que
// vende (tinto en la mañana, fruta al mediodía, mazorca y arepas en la tarde).
// Los puestos y la mercancía en la mano van en un solo BatchedMesh; el
// vendedor es una persona realista con la capa de reposo de personajes.js.
import {T,scene,mobile,horaLocal} from './render.js'
import {calleCercana,bloqueo,carrilParalelo,solidoSuelto,sueltos} from './espacio.js'
import {sueloDePie,reposo} from './personajes.js'
import {modeloPersona} from './modelosPersonas.js'
import {traffic} from './cars.js'
import {fase} from './movilidad.js'
import {mergeGeometries} from './BufferGeometryUtils.js'
import {floristas} from './plazasVirrey.js'
import {gentePlazas} from './plazasMercadoDatos.js'
import {genteRevisados,puestosRevisados} from './centrosRevisadosGente.js'
import {genteVictorino,puestosVictorino} from './sanVictorinoGente.js'
import {gente19,puestos19} from './calle19Gente.js'
import {puestos34} from './calle34Gente.js'
import {genteNorteOriental,genteServicios} from './norteOrientalGente.js'
import {vendedoresPueblos} from './iglesiasPueblosDatos.js'
import {genteJusticia,puestosJusticia} from './justiciaDatos.js'
import {genteAndresitos} from './sanAndresitosAnden.js'
import {puestosCalle} from './puestosCalle.js'
import {genteCentros,puestosCentros} from './centrosRestantesGente.js'
import {pieEnCapa} from './pisosCerro.js'
import {alturaGente} from './genteAltura.js'
import {zonasGente} from './genteZonas.js'
const {sin,cos,atan2,hypot,abs,min,max,floor,round,PI}=Math

// Tope de puestos cargados, personas que atienden y clientes.
const TOPE=mobile?6:12,ATIENDEN=mobile?3:5,CLIENTES=1,SEMAFOROS=mobile?1:2
// Gente a la vez en una plaza de mercado.
const GENTE=mobile?5:14
export const ALCANCE=mobile?80:110
const RADIO_PERSONA=mobile?38:60
const hash=(x,z,k=0)=>{
 let h=Math.imul(round(x*10)^0x9e3779b1,0x85ebca6b)^Math.imul(round(z*10)+k*7919,0xc2b2ae35)
 h^=h>>>15;h=Math.imul(h,0x27d4eb2f);return (h^h>>>13)>>>0
}
function azar(s){
 return ()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296}
}

// ---------------------------------------------------------------------------
// Modelos de los puestos, por código y con medidas reales. Origen en el piso
// del andén; x a lo largo del sardinel, -z hacia la gente y la calzada.
const M=new T.Matrix4(),Qt=new T.Quaternion(),E=new T.Euler(),V=new T.Vector3(),U=new T.Vector3(),C=new T.Color(),Y=new T.Vector3(0,1,0)
let piezas
function pintar(g,c){
 C.setHex(c)
 const n=g.attributes.position.count,a=new Float32Array(3*n)
 for(let i=0;i<3*n;i+=3){a[i]=C.r;a[i+1]=C.g;a[i+2]=C.b}
 g.setAttribute('color',new T.BufferAttribute(a,3))
 piezas.push(g)
}
function poner(g,c,x,y,z,ry=0,rx=0,rz=0,sx=1,sy=1,sz=1){
 if(g.index)g=g.toNonIndexed()
 g.deleteAttribute('uv')
 g.applyMatrix4(M.compose(V.set(x,y,z),Qt.setFromEuler(E.set(rx,ry,rz,'YXZ')),U.set(sx,sy,sz)))
 pintar(g,c)
}
const caja=(c,x,y,z,w,h,d,ry=0,rx=0,rz=0)=>poner(new T.BoxGeometry(w,h,d),c,x,y,z,ry,rx,rz)
const tubo=(c,x,y,z,r,h,n=8,ry=0,rx=0,rz=0,arriba=r)=>poner(new T.CylinderGeometry(arriba,r,h,n),c,x,y,z,ry,rx,rz)
const bola=(c,x,y,z,r,sy=1,ry=0,n=5,m=3)=>poner(new T.SphereGeometry(r,n,m),c,x,y,z,ry,0,0,1,sy,1)
// Rueda con el eje a lo largo de z: llanta, rin y manzana.
function rueda(x,y,z,r,ancho=.04,rin=0x9b9d9e){
 tubo(0x1d1d1d,x,y,z,r,ancho,14,0,PI/2)
 tubo(rin,x,y,z+(z>0?.004:-.004),r*.72,ancho+.006,10,0,PI/2)
 tubo(0x4a4a48,x,y,z,r*.18,ancho+.04,6,0,PI/2)
}
// Tubo entre dos puntos.
function barra(c,a,b,r,n=5){
 const d=new T.Vector3(b[0]-a[0],b[1]-a[1],b[2]-a[2]),l=d.length()
 let g=new T.CylinderGeometry(r,r,l,n).toNonIndexed()
 g.deleteAttribute('uv')
 g.applyQuaternion(Qt.setFromUnitVectors(Y,d.normalize()))
 g.translate((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2)
 pintar(g,c)
}
// Triángulos sueltos con normal de cara.
function caras(lista){
 const pos=[],col=[]
 for(const [c,...p] of lista){C.setHex(c);for(const v of p){pos.push(...v);col.push(C.r,C.g,C.b)}}
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 g.setAttribute('color',new T.Float32BufferAttribute(col,3))
 g.computeVertexNormals()
 piezas.push(g)
}
const oscuro=c=>C.setHex(c).multiplyScalar(.62).getHex()
// Sombrilla de paños alternos con quiebre a media falda, vista por arriba y por debajo.
function sombrilla(x,y,z,r,caida,colores,ladeo=0,n=8){
 const lista=[],p=(i,k)=>{
  const a=i*2*PI/n,rr=k?r:r*.52,h=k?caida:caida*.36
  return [x+rr*cos(a),y-h+ladeo*rr*cos(a),z+rr*sin(a)]
 }
 const A=[x,y+.03,z]
 for(let i=0;i<n;i++){
  const c=colores[i%colores.length],B=p(i,0),D=p(i+1,0),F=p(i,1),G=p(i+1,1)
  lista.push([c,A,D,B],[c,B,D,G],[c,B,G,F])
  const o=oscuro(c)
  lista.push([o,A,B,D],[o,B,G,D],[o,B,F,G])
  // Puntera del varillaje.
  lista.push([0x2a2a2a,F,[F[0],F[1]-.03,F[2]],[F[0]+.01,F[1],F[2]+.01]])
 }
 caras(lista)
 tubo(0x2c2c2c,x,y+.06,z,.012,.1,5)
}
// Frutas en montón: filas sobre la cama del carro, la de arriba más corta.
function monton(x0,x1,z0,z1,y,r,colores,sy=1,semilla=1){
 const s=azar(semilla)
 for(let capa=0;capa<3;capa++){
  const e=capa*r*.95,nx=max(1,floor((x1-x0-2*e)/(2*r))),nz=max(1,floor((z1-z0-2*e)/(2*r)))
  for(let i=0;i<nx;i++)for(let k=0;k<nz;k++){
   const X=x0+e+r+i*(x1-x0-2*e-2*r)/max(1,nx-1)*(nx>1?1:0)+(s()-.5)*r*.3
   const Z=z0+e+r+k*(z1-z0-2*e-2*r)/max(1,nz-1)*(nz>1?1:0)+(s()-.5)*r*.3
   bola(colores[floor(s()*colores.length)],X,y+r*sy*(.85+capa*1.55),Z,r*(.9+.2*s()),sy,s()*6)
  }
 }
}
function silla(x,z,c){
 caja(c,x,.43,z,.32,.03,.32)
 for(const [a,b] of [[-1,-1],[1,-1],[-1,1],[1,1]])barra(c,[x+a*.14,.42,z+b*.14],[x+a*.17,0,z+b*.17],.014,4)
}

// 0 carrito de tinto con termos, vasos y empanadas.
function tinto(v){
 const acero=0xb3b8ba
 caja(acero,0,.6,0,.8,.42,.46)
 caja(0x8d9295,0,.4,0,.78,.02,.44)
 caja(0xd9d9d4,0,.815,0,.82,.02,.48)
 // Aviso del frente: blanco con franja roja.
 caja(0xefebe1,0,.64,-.236,.66,.26,.012)
 caja(v?0x2c55a0:0xbf2a26,0,.6,-.243,.66,.06,.006)
 rueda(.28,.17,.27,.17);rueda(.28,.17,-.27,.17)
 barra(0x7b7f81,[.28,.17,-.27],[.28,.17,.27],.012)
 for(const z of [-.18,.18])barra(0x5d6163,[-.34,.4,z],[-.36,0,z],.015)
 barra(0x5d6163,[-.4,.8,-.2],[-.58,.98,-.2],.014);barra(0x5d6163,[-.4,.8,.2],[-.58,.98,.2],.014)
 barra(0x2b2b2b,[-.58,.98,-.21],[-.58,.98,.21],.02)
 // Termos: rojo, verde y azul, con tapa y bomba.
 const termos=[[-.25,.07,0xb3282a],[-.07,.1,0x2e7a48],[.11,.07,0x2b4f98]]
 for(const [x,z,c] of termos){
  tubo(c,x,.99,z,.076,.34,12)
  tubo(0xe4e0d6,x,1.17,z,.064,.035,12)
  caja(0x2f2f2f,x,1.21,z,.05,.05,.05)
  caja(0x2f2f2f,x+.05,1.21,z,.06,.016,.02)
  tubo(0xece8dc,x,.94,z,.078,.04,12)
 }
 // Vasos plásticos apilados, azucareras y bandeja de empanadas.
 tubo(0xf3f2ee,.3,.93,.12,.038,.22,8,0,0,0,.045)
 tubo(0xf3f2ee,.3,.89,.02,.038,.14,8,0,0,0,.045)
 caja(0xe8dcc0,.27,.85,-.13,.2,.05,.14)
 caja(0xc7b48a,-.1,.835,-.15,.36,.02,.15)
 for(let i=0;i<5;i++)poner(new T.CylinderGeometry(.045,.045,.025,8,1,false,0,PI),0xd1963a,-.24+i*.07,.86,-.15,PI/2+.2*(i%2),PI/2)
 // Sombrilla pequeña sobre el carrito.
 barra(0x7b7f81,[.38,.82,.22],[.38,1.95,.22],.013)
 sombrilla(.38,2.02,.22,.72,.3,v?[0x2c55a0,0xf1ede2]:[0xc8322d,0xf1ede2],0,8)
}
// 1 carro de frutas: aguacates, naranjas y mangos con sombrilla playera.
function frutas(v){
 const madera=0x8a5a33,borde=v?0x2f6fb0:0xd2a12a
 caja(madera,0,.78,0,1.5,.06,.86)
 for(const z of [-.43,.43])caja(borde,0,.86,z,1.52,.14,.035)
 for(const x of [-.76,.76])caja(borde,x,.86,0,.035,.14,.86)
 caja(0x6a4426,0,.73,0,1.3,.05,.12)
 rueda(.05,.33,.5,.33,.05,0xc23a2c);rueda(.05,.33,-.5,.33,.05,0xc23a2c)
 barra(0x5a5a58,[.05,.33,-.5],[.05,.33,.5],.016)
 for(const z of [-.36,.36]){
  barra(madera,[-.7,.75,z],[-.72,0,z],.025,6)
  barra(madera,[.72,.8,z],[1.12,.86,z],.022,6)
 }
 // Tres secciones de fruta y un aviso de precio.
 monton(-.72,-.24,-.4,.4,.81,.058,[0x2c4520,0x34512a,0x263d1b],1.28,11)
 monton(-.22,.26,-.4,.4,.81,.06,[0xe7881c,0xec9524,0xd97618],1,12)
 monton(.28,.74,-.4,.4,.81,.062,[0xe8b23a,0xd4552c,0xc9a032,0x7ea33a],1.15,13)
 caja(0xf4f1e6,-.48,1.18,-.36,.26,.17,.012,0,-.25)
 barra(0x7a5532,[-.48,.86,-.38],[-.48,1.1,-.37],.008,4)
 barra(0x5a5a58,[.7,.84,.38],[.7,2.2,.38],.016)
 sombrilla(.7,2.28,.38,1.15,.42,v?[0xd02f2a,0xf2c22e,0x2f66b3,0x3e9a4a]:[0xe0622a,0xf1ede2,0x2c8fb8,0xf1ede2],0,8)
}
// 2 parrilla de mazorcas y arepas con mesa, mantequilla y sombrilla azul.
function parrilla(){
 // Medio tambor abierto arriba, brasas, rejilla y cuatro patas.
 poner(new T.CylinderGeometry(.25,.25,.86,14,1,false,PI,PI),0x2b2826,0,.84,0,0,0,PI/2)
 caja(0x2b2826,0,.84,-.25,.86,.02,.012);caja(0x2b2826,0,.84,.25,.86,.02,.012)
 caja(0xe2561c,0,.79,0,.8,.03,.38)
 for(let i=0;i<9;i++)caja(i%2?0xff7a22:0x9a2c10,-.36+i*.09,.81,(i%3-1)*.1,.07,.03,.07)
 for(let i=-4;i<=4;i++)caja(0x5f605e,i*.095,.845,0,.008,.008,.5)
 caja(0x5f605e,0,.845,-.24,.84,.01,.01);caja(0x5f605e,0,.845,.24,.84,.01,.01)
 for(const [x,z] of [[-.36,-.17],[.36,-.17],[-.36,.17],[.36,.17]])barra(0x2a2a28,[x,.66,z],[x*1.12,0,z*1.35],.016)
 caja(0x6a6b69,.55,.8,0,.26,.02,.42)
 for(let i=0;i<5;i++){
  tubo(i%2?0xe0b43a:0xd59f28,-.32+i*.11,.87,-.08,.036,.21,8,0,PI/2)
  caja(0x5d3d14,-.32+i*.11,.905,-.08,.03,.008,.1)
 }
 for(let i=0;i<4;i++){
  tubo(0xe7cf8a,-.27+i*.17,.85,.15,.072,.022,10)
  tubo(0xb98a45,-.27+i*.17,.862,.15,.05,.004,10)
 }
 // Mesa plástica con mantequilla, sal, servilletas y arepas listas.
 caja(0xf0efea,-.86,.7,-.05,.52,.03,.52)
 for(const [a,b] of [[-1,-1],[1,-1],[-1,1],[1,1]])barra(0xe6e5e0,[-.86+a*.22,.69,-.05+b*.22],[-.86+a*.24,0,-.05+b*.24],.018,5)
 tubo(0xf3d24a,-.96,.76,-.15,.06,.09,10)
 tubo(0xffffff,-.78,.75,-.16,.025,.07,6)
 caja(0xfbfbf8,-.76,.74,.06,.16,.05,.12)
 for(let i=0;i<4;i++)tubo(0xe6cc85,-.97,.725+i*.022,.07,.07,.02,10)
 silla(.55,.45,0xc52e2a)
 barra(0x5a5a58,[-.86,.72,.15],[-.86,2.12,.15],.016)
 sombrilla(-.86,2.2,.15,1.05,.38,[0x2d5fa8,0x2d5fa8,0xe9e6dc,0x2d5fa8],0,8)
}
// 3 carrito de paletas; con globos en los parques.
function helados(globos){
 caja(0xf2f1ec,0,.62,0,.86,.5,.52)
 caja(0x4ea4d8,0,.6,-.262,.86,.2,.01)
 caja(0x4ea4d8,0,.6,.262,.86,.2,.01)
 caja(0xd23b33,0,.73,-.264,.86,.03,.01)
 caja(0xe9e8e2,0,.885,0,.88,.03,.54)
 for(const x of [-.2,.2])caja(0x9aa0a3,x,.91,0,.18,.02,.03)
 rueda(.3,.15,.29,.15);rueda(.3,.15,-.29,.15)
 for(const z of [-.2,.2])barra(0x6e7275,[-.36,.38,z],[-.38,0,z],.015)
 barra(0x6e7275,[-.43,.8,-.22],[-.62,1.02,-.22],.014);barra(0x6e7275,[-.43,.8,.22],[-.62,1.02,.22],.014)
 barra(0x2b2b2b,[-.62,1.02,-.23],[-.62,1.02,.23],.02)
 // Paletas de muestra sobre la tapa.
 for(let i=0;i<4;i++)caja([0xe9567a,0xf3c63c,0x8b4a2a,0x6fc06a][i],-.3+i*.08,.96,-.15,.05,.09,.02)
 barra(0x6e7275,[.38,.88,.24],[.38,1.98,.24],.013)
 sombrilla(.38,2.05,.24,.78,.28,[0xf3f1ea,0x2f86c9],0,8)
 if(!globos)return
 const c=[0xd8252b,0xf2c52a,0x2f72d0,0x3aa64e,0xe86aa8,0xf07a22,0xd8252b,0x8a4fd1]
 const s=azar(7)
 for(let i=0;i<8;i++){
  const a=i*2.4,r=.18+.1*(i%3),X=-.62+r*cos(a),Z=r*sin(a),H=2.05+.32*s()
  bola(c[i],X,H,Z,.15,1.18,a,8,6)
  barra(0xe8e8e8,[-.62,1.03,0],[X,H-.16,Z],.003,3)
 }
}
// 4 chaza de dulces y cigarrillos; en el parque, obleas con arequipe.
function chaza(obleas,v){
 for(const k of [-1,1]){
  barra(0x343434,[-.3,.82,k*.18],[.3,0,k*.2],.013)
  barra(0x343434,[.3,.82,k*.18],[-.3,0,k*.2],.013)
 }
 caja(0x7a4b2a,0,.86,0,.74,.08,.48)
 for(const z of [-.235,.235])caja(0x6a3f22,0,.92,z,.74,.08,.02)
 for(const x of [-.36,.36])caja(0x6a3f22,x,.92,0,.02,.08,.48)
 // Tapa abierta con bolsitas colgadas.
 caja(0x6a3f22,0,1.13,.26,.74,.46,.02,0,-.18)
 const dulces=[0xe23b3b,0xf2c12e,0x3b8fe2,0x41b55a,0xf06aa8,0xfafafa,0x8b4fd1,0xf28c28]
 const s=azar(obleas?3:5)
 for(let i=0;i<6;i++)for(let k=0;k<2;k++)caja(dulces[floor(s()*8)],-.3+i*.12,1.02+k*.17,.235-k*.03,.09,.13,.012,0,-.18)
 if(obleas){
  for(let i=0;i<3;i++)tubo(0xe6d3a2,-.22,.92+i*.012,-.06,.1,.01,12)
  for(let i=0;i<3;i++)tubo(0xe6d3a2,.0,.92+i*.012,-.06,.1,.01,12)
  tubo(0x7a3f1a,.22,.96,-.08,.05,.1,10);tubo(0x7d1a2a,.22,.96,.08,.045,.09,10);tubo(0xf4f1e8,.22,1.015,-.08,.05,.01,10)
  tubo(0xece2c6,-.1,.95,.12,.04,.1,8)
 }else{
  for(let i=0;i<5;i++)for(let k=0;k<3;k++)caja(dulces[floor(s()*8)],-.28+i*.14,.92,-.15+k*.13,.11,.035,.1)
  for(let i=0;i<4;i++)caja(i%2?0xf5f4f0:0xc7322c,.28,.95+i*.03,-.15,.08,.028,.05)
  for(let i=0;i<6;i++){
   const X=-.27+(i%3)*.05,Z=.12+floor(i/3)*.05
   barra(0xf5f5f0,[X,.95,Z],[X,1.07,Z],.003,3)
   bola(dulces[i],X,1.09,Z,.022)
  }
 }
 silla(.05,.48,v?0x2f5fb0:0x3a9a5a)
 barra(0x5a5a58,[-.38,.86,.28],[-.38,1.9,.28],.013)
 sombrilla(-.38,1.98,.28,.72,.26,obleas?[0xe8b62e,0xf1ede2]:v?[0x2f8f55,0xf1ede2]:[0xc8322d,0xf1ede2],0,8)
}
// 5 canasta del vendedor de semáforo; 6 y 7 lo que lleva en la mano.
function canasta(){
 caja(0x2f6bc4,0,.15,0,.5,.3,.36)
 caja(0x24529a,0,.31,0,.52,.03,.38)
 monton(-.22,.22,-.15,.15,.3,.045,[0xf07d1a,0xe8891e,0xf39a2c],1,21)
}
function mandarinas(){
 // Malla roja con mandarinas, colgada de la mano (el origen es la palma).
 const s=azar(4)
 for(let i=0;i<7;i++)bola(0xef861c,(s()-.5)*.09,-.12-s()*.12,(s()-.5)*.09,.038)
 caja(0xb42a22,0,-.05,0,.02,.1,.02)
}
function flores(){
 // Ramo de rosas envuelto en papel, sostenido de pie.
 const s=azar(9)
 poner(new T.CylinderGeometry(.09,.025,.32,8,1,true),0xeef0e8,0,.1,0)
 for(let i=0;i<7;i++){
  const a=i*2.4,r=.04*(i%3)
  barra(0x3c6b2c,[0,-.02,0],[r*cos(a),.25,r*sin(a)],.004,3)
  bola(i%3?0xb8192c:0xd42a3c,r*cos(a),.27+s()*.03,r*sin(a),.03,1.2)
 }
}
// Ramo mixto en papel, para las floristerías. El origen es donde lo toman las manos.
function ramo(papel,tonos){
 const s=azar(papel)
 poner(new T.CylinderGeometry(.13,.03,.34,9,1,true),papel,0,.1,0)
 poner(new T.CylinderGeometry(.125,.028,.33,9,1,true).scale(-1,1,1),oscuro(papel),0,.1,0)
 tubo(0x3f6a30,0,-.13,0,.02,.16,6)
 for(let i=0;i<15;i++){
  const a=i*2.4,r=.032*Math.sqrt(i),y=.3-.35*r+.03*s()
  bola(tonos[i%tonos.length],r*cos(a),y,r*sin(a),.03+.012*s(),.8,a)
 }
 for(let i=0;i<6;i++)bola(0x4d7a3a,.12*cos(i*1.05),.22,.12*sin(i*1.05),.03,1.3)
}
// Delantal: 10 columnas por 9 filas de tela la pretina que rodea la cintura y dos tiras al cuello.
const COLUMNAS=10,FILAS_D=9,PRETINA=20,VERTICES_D=6*(COLUMNAS*FILAS_D+PRETINA+6)
function vacio(){
 const g=new T.BufferGeometry()
 for(const k of ['position','normal','color'])g.setAttribute(k,new T.Float32BufferAttribute(new Float32Array(3*VERTICES_D),3))
 piezas.push(g)
}
// Se corta sobre el cuerpo de cada modelo en reposo, a dos centímetros de la ropa, y de la
// cadera hacia abajo cae recto. Devuelve la tela y la espalda que la lleva.
function cortarDelantal(modelo,color){
 const escena=modelo.scene,hueso=n=>escena.getObjectByName(n)
 escena.updateMatrixWorld(true)
 const alto=n=>hueso(n).getWorldPosition(new T.Vector3()),cadera=alto('Hips'),cuello=alto('Neck'),eje=alto('Spine')
 const puntos=[]
 escena.traverse(m=>{
  if(!m.isSkinnedMesh)return
  const {position:p,skinIndex:si,skinWeight:sw}=m.geometry.attributes,brazo=m.skeleton.bones.map(b=>/Arm|Hand|Head/.test(b.name))
  for(let i=0;i<p.count;i++){
   let w=0
   for(let k=0;k<4;k++)if(brazo[si.getComponent(i,k)])w+=sw.getComponent(i,k)
   if(w>.35)continue
   const v=new T.Vector3().fromBufferAttribute(p,i).applyMatrix4(m.matrixWorld)
   puntos.push([v.y,atan2(v.x-eje.x,v.z-eje.z),hypot(v.x-eje.x,v.z-eje.z)])
  }
 })
 const radio=(y,a)=>{
  let r=.09
  for(const [Y,A,R] of puntos)if(abs(Y-y)<.085&&abs(atan2(sin(A-a),cos(A-a)))<.3&&R>r)r=R
  return r+.02
 }
 const arriba=cuello.y-.17,cintura=cadera.y+.1,abajo=cadera.y-.4,r0=[]
 const nudo=(f,c)=>{
  const y=arriba+(abajo-arriba)*f/FILAS_D,k=2*c/COLUMNAS-1
  const medio=y>cintura?.48+.5*min(1,(arriba-y)/(arriba-cintura))**2:1.02,a=k*medio
  let r=radio(max(y,cadera.y-.04),a)
  // La tela cuelga: nunca vuelve hacia adentro por debajo del pecho.
  r=max(r,(r0[c]??0)-(y>cadera.y?.02:0));r0[c]=r
  return [eje.x+r*sin(a),y,eje.z+r*cos(a)]
 }
 const malla=Array.from({length:FILAS_D+1},(_,f)=>Array.from({length:COLUMNAS+1},(_,c)=>nudo(f,c)))
 const pos=[],col=[]
 const cara=(A,B,D,G,c)=>{C.setHex(c);for(const v of [A,B,D,A,D,G]){pos.push(...v);col.push(C.r,C.g,C.b)}}
 for(let f=0;f<FILAS_D;f++)for(let c=0;c<COLUMNAS;c++){
  // Bolsillo frontal en un tono más oscuro.
  const bolsillo=(f===5||f===6)&&c>1&&c<8
  cara(malla[f][c],malla[f+1][c],malla[f+1][c+1],malla[f][c+1],bolsillo?oscuro(color):color)
 }
 const aro=(i,y)=>{const a=i*2*PI/PRETINA,r=radio(cintura,a)+.006;return [eje.x+r*sin(a),y,eje.z+r*cos(a)]}
 for(let i=0;i<PRETINA;i++)cara(aro(i,cintura+.02),aro(i,cintura-.02),aro(i+1,cintura-.02),aro(i+1,cintura+.02),oscuro(color))
 // Tiras de las esquinas del peto hacia el cuello, siguiendo el pecho.
 for(const k of [-1,1])for(let j=0;j<3;j++){
  const t=(i,o)=>{const y=arriba+(cuello.y-.02-arriba)*i/3,a=k*(.44+.12*i/3)+o,r=radio(y,a);return [eje.x+r*sin(a),y,eje.z+r*cos(a)]}
  cara(t(j+1,-.09),t(j,-.09),t(j,.09),t(j+1,.09),oscuro(color))
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 g.setAttribute('color',new T.Float32BufferAttribute(col,3))
 g.computeVertexNormals()
 return {g,reposo:hueso('Spine').matrixWorld.clone().invert()}
}
// Zorra de plaza: plataforma de madera con dos ruedas, manubrio y bultos trabados. El que empuja va en +z.
function zorra(){
 const s=azar(31)
 caja(0x7a5a38,0,.36,-.1,.72,.05,1.25)
 for(const x of [-.3,.3]){barra(0x8c2f28,[x,.34,.5],[x,1.02,.78],.018);rueda3(x*1.12)}
 barra(0x8c2f28,[-.3,1.02,.78],[.3,1.02,.78],.018)
 for(let h=0;h<4;h++)for(let i=0;i<2;i++)caja([0xc9b48a,0xb99f70,0xd8d3c0,0xc4563c][floor(s()*4)],(s()-.5)*.05,.49+h*.23,-.42+i*.6,.66,.21,.54,(s()-.5)*.12)
}
function rueda3(x){tubo(0x1d1d1d,x,.17,-.35,.17,.06,12,0,0,PI/2);tubo(0x9b9d9e,x,.17,-.35,.09,.07,8,0,0,PI/2)}
const modelos=[
 ()=>tinto(0),()=>tinto(1),()=>frutas(0),()=>frutas(1),()=>parrilla(),()=>helados(false),()=>helados(true),
 ()=>chaza(false,0),()=>chaza(false,1),()=>chaza(true,0),()=>canasta(),()=>mandarinas(),()=>flores(),
 ()=>ramo(0xe9dfc8,[0xd84a8c,0xf4efe2,0x8e56b8]),()=>ramo(0xd7c39a,[0xf0c53a,0xe8792c,0xf4efe2]),()=>ramo(0xf1eef0,[0xf09fb8,0xc62f3c,0xf4efe2]),
 ...floristas.filter(q=>q.delantal).map(()=>vacio),()=>zorra()
]
// Índices de modelo por tipo de puesto (variante por semilla).
const TIPOS={tinto:[0,1],frutas:[2,3],parrilla:[4],helados:[5],globos:[6],chaza:[7,8],obleas:[9]}
const CANASTA=10,EN_MANO=[11,12],RAMOS=[13,14,15],DELANTALES=16,ZORRA=DELANTALES+floristas.filter(q=>q.delantal).length
function construir(){
 const geos=modelos.map(f=>{piezas=[];f();const g=mergeGeometries(piezas);for(const p of piezas)p.dispose();return g})
 let nv=0
 for(const g of geos)nv+=g.attributes.position.count
 const material=new T.MeshLambertMaterial({vertexColors:true})
 const lote=new T.BatchedMesh(TOPE+2*SEMAFOROS+4+2*floristas.length+GENTE,nv,0,material)
 // Three r178 contrasta colorTexture (que no existe) con la clave hecha con
 // _colorsTexture: sin este alias reevalúa el programa en cada dibujo.
 if(!('colorTexture' in lote)&&'_colorsTexture' in lote)
  Object.defineProperty(lote,'colorTexture',{get(){return this._colorsTexture}})
 lote.name='Vendedores'
 lote.castShadow=lote.receiveShadow=true
 lote.sortObjects=false
 // La esfera de todo el lote no se recalcula al mover instancias: cada una se recorta sola.
 lote.frustumCulled=false
 const ids=geos.map(g=>lote.addGeometry(g))
 for(const g of geos)g.dispose()
 scene.add(lote)
 return {lote,ids}
}

// ---------------------------------------------------------------------------
// Qué vende cada lugar según la hora: pesos por franja (mañana, mediodía, tarde).
const MEZCLA={
 paradero:[{tinto:7,chaza:3},{chaza:5,frutas:3,tinto:2},{tinto:4,chaza:4,parrilla:2}],
 oficina:[{tinto:8,frutas:2},{frutas:6,chaza:2,tinto:2},{tinto:4,frutas:3,chaza:3}],
 parque:[{obleas:4,tinto:3,helados:3},{helados:4,globos:3,obleas:3},{parrilla:5,globos:3,obleas:2}],
 estacion:[{tinto:7,parrilla:2,chaza:2},{chaza:4,frutas:4,tinto:3},{parrilla:5,tinto:4,chaza:3}],
 universidad:[{tinto:6,parrilla:2,chaza:3},{frutas:4,chaza:4,tinto:3},{parrilla:4,tinto:4,chaza:3}],
 comercial:[{tinto:4,chaza:3,frutas:3},{frutas:5,chaza:5},{chaza:4,frutas:3,parrilla:3}]
}
const franja=()=>{const h=horaLocal<0?12:horaLocal;return h<10.5?0:h<14.5?1:2}
function elegir(l,f){
 const pesos=MEZCLA[l.cat][f]
 let total=0
 for(const k in pesos)total+=pesos[k]
 // Mezcla independiente por franja: el mismo lugar no repite la misma suerte.
 let r=hash(l.semilla%100003,f,11)%total
 for(const k in pesos)if((r-=pesos[k])<0){const v=TIPOS[k];return v[l.semilla%v.length]}
}
// Prioridad cuando dos lugares quedan a menos de SEPARACION metros.
const CLASES=['estacion','universidad','comercial']
const PESO={parque:4,comercial:3,estacion:3,universidad:3,paradero:3,oficina:2,local:1}
const SEPARACION=24

// Lugares fijos donde el juego no tiene nodos: bordes del Parque de la 93,
// El Virrey y el andén comercial de la Carrera 15 (núcleo hecho a mano).
// x,z sobre el andén que se quiere (del lado del parque, por ejemplo); los
// desplazamientos van a lo largo del andén.
const FIJOS=[
 // Parque de la 93: entradas de los cuatro costados, en el andén del parque.
 ...[[402,-148],[455,-148],[510,-148],[402,-229],[455,-229],[510,-229],[397,-190],[537,-188]].map(([x,z])=>({x,z,cat:'parque'})),
 // Carrera 15 entre las calles 93 y 93B, a ambos lados.
 ...[-40,-95,-150,-205].map(z=>({x:84,z,cat:'comercial'})),...[-65,-175].map(z=>({x:108,z,cat:'comercial'})),
 // Colina norte: el puesto de sombrilla del andén de la Boyacá con 152B (ene 2025) y la portería de Mazurén XVII, Carrera 56.
 {x:-4427,z:-5552,cat:'comercial'},{x:-3752,z:-5583,cat:'comercial'},
 // El Virrey: bordes de la franja del parque (calles 87 y 88), lejos del CAI de la 15.
 ...[[105,505],[86,505]].map(([x,z])=>({x,z,cat:'parque'})),
 // Plaza de San Victorino.
 ...puestosVictorino,
 // Plazas de los pueblos: el puesto va en medio del ladrillo, sin andén que lo alinee.
 ...vendedoresPueblos,
 // Hospitales del sur: tinto, fruta y dulces frente a Kennedy, El Tunal, San Blas, La Victoria, Meissen y el antiguo Bosa.
 ...[[-6844,11025],[-6802,11044],[-6892,11058],[-2152,14212],[-2179,14237],[2348,12109],[2236,14393],[-2495,15888],[-9563,13688]].map(([x,z])=>({x,z,cat:'comercial'})),
 // Centros comerciales del sur y el occidente.
 ...puestosCentros,
 // Complejo judicial, La Modelo y La Picota.
 ...puestosJusticia,
 // Calle 19, de la Tercera a la Trece.
 ...puestos19,
 // Calle 34, en la Séptima, la Trece y la Caracas.
 ...puestos34,
 // Centros comerciales revisados.
 ...puestosRevisados,
 // Estaciones de TransMilenio, universidades y avenidas de comercio.
 ...puestosCalle.map(([x,z,k,cm])=>({x,z,piso:cm*.01,cat:CLASES[k],desplazar:[0,1.5,-1.5]}))
]

// ---------------------------------------------------------------------------
// Datos derivados de cada sector: paraderos, oficinas, cebras, franjas de
// retiro y nodos que no se pueden tapar.
const derivados=new WeakMap()
function distSeg(x,z,a,b){
 const dx=b[0]-a[0],dz=b[1]-a[1],l=dx*dx+dz*dz,t=l?max(0,min(1,((x-a[0])*dx+(z-a[1])*dz)/l)):0
 return hypot(x-a[0]-t*dx,z-a[1]-t*dz)
}
function viaCercana(vias,x,z){
 let mejor=Infinity,via=null
 for(const v of vias){
  const l=v[3]
  for(let i=1;i<l.length;i++){const d=distSeg(x,z,l[i-1],l[i]);if(d<mejor){mejor=d;via=v}}
 }
 return [mejor,via]
}
export function derivar(d){
 let s=derivados.get(d)
 if(s)return s
 const [vias,predios,,,bordes,nodos=[],,pasos=[],franjas=[]]=d
 // Celda del sector: el centro está en (256 i, 256 j - 115).
 let sx=0,sz=0,n=0
 for(const r of bordes)for(const [x,z] of r){sx+=x;sz+=z;n++}
 const i=round(sx/max(1,n)/256),j=round((sz/max(1,n)+115)/256)
 const rect=franjas.map(([a,c,dx,dz,w])=>{
  const L=hypot(dx,dz)*.01
  return {X:i*256+a*.01,Z:j*256-115+c*.01,u:dx*.01/L,v:dz*.01/L,L,W:w*.1}
 })
 const lugares=[],fijos=nodos.map(([t,x,z])=>[t,x,z])
 for(const [t,x,z] of nodos){
  if(t!==2)continue
  const [,via]=viaCercana(vias,x,z),avenida=via&&via[1]>0
  const semilla=hash(x,z,2)
  // Los paraderos de avenida siempre; de los locales, uno de cada tres.
  if(!avenida&&semilla%3)continue
  lugares.push({x,z,cat:'paradero',peso:avenida?PESO.paradero:PESO.local,desplazar:[6.5,-6.5,9,-9,11.5,-11.5],semilla})
 }
 for(const [id,pisos,,ring] of predios){
  if(pisos<8||ring.length<3)continue
  // Frente más cercano a una vía principal: allí sale la gente de la oficina.
  let mejor=Infinity,px=0,pz=0
  for(let k=0;k<ring.length;k++){
   const a=ring[k],b=ring[(k+1)%ring.length],mx=(a[0]+b[0])/2,mz=(a[1]+b[1])/2
   if(hypot(b[0]-a[0],b[1]-a[1])<8)continue
   const [dv,via]=viaCercana(vias,mx,mz)
   const coste=dv-(via?.[1]>0?6:0)
   if(coste<mejor){mejor=coste;px=mx;pz=mz}
  }
  const semilla=hash(px,pz,3)
  if(mejor>22||semilla%3)continue
  lugares.push({x:px,z:pz,cat:'oficina',peso:PESO.oficina,desplazar:[0,4,-4,8,-8],semilla,id})
 }
 s={lugares,fijos,pasos,rect}
 derivados.set(d,s)
 return s
}
function enFranja(rect,x,z){
 for(const f of rect){
  const dx=x-f.X,dz=z-f.Z,s=dx*f.u+dz*f.v,r=-dx*f.v+dz*f.u
  if(s>-.3&&s<f.L+.3&&r>-.3&&r<f.W+.3)return true
 }
 return false
}
export const enJardin=(datos,x,z)=>datos.some(d=>enFranja(derivar(d).rect,x,z))
// Algún puesto podría quedar a menos de r metros: basta con el sitio posible, sin esperar a que se acomode.
export function cercaDePuesto(datos,x,z,r){
 const toca=l=>hypot(l.x-x,l.z-z)<r
 return FIJOS.some(toca)||datos.some(d=>derivar(d).lugares.some(toca))
}
// Puertas y garajes de los predios: el vano y su prolongación hasta el sardinel.
export function frenteAcceso(x,z){
 for(const g of scene.children){
  const lista=g.userData.accesos
  if(!lista)continue
  for(const [a,d,u,v,w,l] of lista){
   if(abs(a-x)>16||abs(d-z)>16)continue
   const s=(x-a)*u+(z-d)*v,f=(x-a)*v-(z-d)*u
   if(abs(s)<w+1.1&&f>-1.2&&f<l+3.4)return true
  }
 }
 return false
}

// Normal del andén: hacia donde crece la distancia a la calzada.
function normal(x,z){
 const e=.6,gx=calleCercana(x+e,z)[0]-calleCercana(x-e,z)[0],gz=calleCercana(x,z+e)[0]-calleCercana(x,z-e)[0]
 const l=hypot(gx,gz)
 return l<.4||!Number.isFinite(l)?null:[gx/l,gz/l]
}
// Busca a lo largo del andén un sitio con fondo libre de al menos 4,1 m: el
// puesto queda a 3,3-3,75 m del sardinel, detrás de la franja por la que
// caminan los peatones (hasta 2,6 m), y nunca frente a una puerta, una
// rampa, una cebra, un paradero o una ciclorruta. null: aún no cargó.
export function ubicar(l,datos){
 if(l.fija!=null){const nx=sin(l.fija),nz=cos(l.fija);return bloqueo(l.x,l.z,.5,null,false)===2?null:{x:l.x,z:l.z,nx,nz,ux:nz,uz:-nx,y:sueloDePie(altura,l.x,l.z)}}
 const [d]=calleCercana(l.x,l.z)
 if(!Number.isFinite(d)||d>30)return false
 const n=normal(l.x,l.z)
 if(!n)return false
 const [nx,nz]=n,ux=nz,uz=-nx
 for(const s of l.desplazar??[0,3,-3,6,-6]){
  let x0=l.x-nx*d+ux*s,z0=l.z-nz*d+uz*s
  const d0=calleCercana(x0,z0)[0]
  if(!Number.isFinite(d0)||abs(d0)>2.5)continue
  x0-=nx*d0;z0-=nz*d0
  let fondo=0
  for(let k=.45;k<=6.2;k+=.35){
   const X=x0+nx*k,Z=z0+nz*k,b=bloqueo(X,Z,.3,null,false)
   if(b===2)return null
   if(b||calleCercana(X,Z)[0]<k-1.2||carrilParalelo(X,Z,ux,uz)||datos.some(q=>enFranja(q.rect,X,Z)))break
   fondo=k
  }
  if(fondo<4.1)continue
  const o=min(3.75,fondo-.55),x=x0+nx*o,z=z0+nz*o
  let libre=true
  // Huella del puesto con el vendedor a un lado y un cliente al otro.
  for(const t of [-1.6,-1,-.4,.4,1,1.3])for(const f of [-.35,.35]){
   const X=x+ux*t+nx*f,Z=z+uz*t+nz*f
   if(bloqueo(X,Z,.32,null,false)||calleCercana(X,Z)[0]<2.6)libre=false
  }
  if(!libre||frenteAcceso(x,z))continue
  for(const q of datos){
   for(const [a,c,ang,w] of q.pasos)if(hypot(x-a,z-c)<w+4.5)libre=false
   // Ni dentro del paradero ni contra el poste del semáforo o la banca.
   for(const [t,a,c] of q.fijos)if(hypot(x-a,z-c)<(t===2?5.5:3.5))libre=false
  }
  if(!libre)continue
  return {x,z,nx,nz,ux,uz,y:l.piso===undefined?sueloDePie(altura,x,z):altura(x,z)+l.piso}
 }
 return false
}
let altura=()=>0

// ---------------------------------------------------------------------------
// Personas: la misma persona realista y la capa de reposo de los personajes.
const VENDEDORES=mobile?['hombre20','hombre17','mujer07','mujer14']:['hombre20','hombre17','hombre07','mujer07','mujer14','mujer04','hombre05','obrero01','mujer11']
const COMPRADORES=mobile?['oficina06','hombre03']:['oficina06','oficinaf04','mujer05','hombre03','mujer09']
const esfera=new T.Sphere(new T.Vector3(0,.9,0),1.25)
let cargando=false
// Se viste una persona a la vez; tras una falla, espera.
export const porVestir=(q,now)=>!q.cuerpo&&!cargando&&now>q.fallo
export async function vestir(q){
 cargando=q.cargando=true
 try{
  const modelo=await modeloPersona(q.archivo)
  if(q.retirada)return
  const extras=modelo.asset?.extras||{},r=azar(q.semilla)
  const c=modelo.clone(modelo.scene)
  c.scale.setScalar(extras.realista?.97+.06*r():1)
  c.traverse(o=>{if(o.isMesh){o.castShadow=true;if(o.isSkinnedMesh)o.boundingSphere=esfera}})
  const mix=new T.AnimationMixer(c)
  const idle=modelo.animations.find(a=>a.name==='Idle'),walk=modelo.animations.find(a=>a.name==='Walk')
  if(idle){q.idle=mix.clipAction(idle).play();q.idle.time=r()*idle.duration;q.idle.timeScale=.85+.3*r()}
  if(walk&&q.camina){q.walk=mix.clipAction(walk).play();q.walk.weight=0;q.duracion=walk.duration}
  q.g.add(c);q.cuerpo=c;q.mix=mix
  q.vida=reposo(T,q.g,c,mix,r)
  q.mano=c.getObjectByName('Hand_R')
  if(q.florista||q.malabar){
   q.huesos=Object.fromEntries(['UpperArm_L','LowerArm_L','UpperArm_R','LowerArm_R','Hand_L','Spine','Head'].map(n=>[n,c.getObjectByName(n)]))
   q.ropa=q.florista?.delantal?cortarDelantal(modelo,q.florista.delantal):null
  }
  scene.add(q.g)
 }catch(e){console.warn('Vendedor',e);q.fallo=performance.now()+10000}
 finally{cargando=q.cargando=false}
}
export function persona(archivo,semilla,x,y,z,a,camina=false){
 const g=new T.Group()
 g.position.set(x,y,z);g.rotation.y=a
 g.userData.peaton=g.userData.vendedor=g.userData.figuraSol=true
 return {archivo,semilla,g,camina,cuerpo:null,cargando:false,fallo:0,acumulado:0}
}
export function soltar(q){
 if(!q)return
 q.retirada=true
 if(!q.cuerpo)return
 q.mix.stopAllAction();q.mix.uncacheRoot(q.cuerpo)
 scene.remove(q.g)
 const sk=new Set();q.cuerpo.traverse(m=>{if(m.skeleton)sk.add(m.skeleton)});for(const s of sk)s.dispose()
 q.cuerpo=null
}
const envolver=a=>atan2(sin(a),cos(a))
export function animar(q,dt,t,p){
 if(!q?.cuerpo)return
 const g=q.g,d=hypot(g.position.x-p.x,g.position.z-p.z)
 q.cuerpo.visible=d<(q.alcance??RADIO_PERSONA)+10
 if(!q.cuerpo.visible)return
 q.acumulado+=dt
 if(d>28&&q.acumulado<.09)return
 const paso=min(.1,q.acumulado);q.acumulado=0
 let mira=null
 if(d<9&&!p.seat&&!q.cliente&&!q.ocupada){
  const ojo=altura(p.x,p.z)+(p.height??1.9)-g.position.y-1.5
  mira={yaw:envolver(atan2(p.x-g.position.x,p.z-g.position.z)-g.rotation.y),pitch:-atan2(ojo,max(d,.5)),cerca:false}
 }else if(q.mirar!=null)mira={yaw:envolver(q.mirar-g.rotation.y),pitch:q.bajar??.08,cerca:false}
 // El malabarista sigue al jugador con la cabeza, sin girar los pies.
 if(q.malabar)mira.yaw=max(-1.2,min(1.2,mira.yaw))
 q.vida(paso,t,null,mira)
 if(q.florista&&!g.userData.alarma)gesto(q,t)
}

// ---------------------------------------------------------------------------
// Floristerías del Virrey: puestos fijos de plazasVirrey.js. El gesto va encima del reposo,
// con los mismos ejes de brazo de centroVida.js: x negativo adelanta el brazo.
const PISO_PLAZA=.247
const ejeCodo=[1,-1].map(k=>new T.Vector3(cos(.68),k*sin(.68),0))
export function brazo(q,lado,x,z,codo,y=0){
 const k=lado==='L'?1:-1
 q.huesos['UpperArm_'+lado].rotation.set(x,k*y,k*(-.64+z),'XZY')
 q.huesos['LowerArm_'+lado].quaternion.setFromAxisAngle(ejeCodo[k>0?0:1],-codo)
}
function gesto(q,t){
 const s=t+q.semilla%9
 switch(q.florista.gesto){
 // Arma el ramo sobre la mesa: una mano sostiene y la otra acomoda tallos.
 case 'arma':brazo(q,'L',-.3,.02,1.08,-.42);brazo(q,'R',-.38+.09*sin(s*1.7),.04+.05*sin(s*1.1),1.02+.14*sin(s*2.3),-.4);break
 case 'ofrece':brazo(q,'R',-.3+.03*sin(s*.8),.03,1.2,-.5);brazo(q,'L',-.25+.03*sin(s*.8),.03,1.14,-.55);break
 case 'atiende':brazo(q,'R',-.55-.13*sin(s*1.6),.12,1.02+.26*sin(s*2.2),-.25);brazo(q,'L',-.2,.03,1.05,-.6);break
 case 'lleva':brazo(q,'R',-.2+.02*sin(s*.9),.02,1.2,-.35);break
 // Las dos manos al manubrio de la zorra.
 case 'empuja':brazo(q,'R',-.62,.05,.62,-.12);brazo(q,'L',-.62,.05,.62,-.12);break
 // Estira la mano hacia los baldes, mira y la recoge.
 case 'escoge':{const e=.5+.5*sin(s*.7);brazo(q,'R',-.45-.6*e,.06,.95-.55*e,-.15);break}
 }
}
const Mf=new T.Matrix4(),Va=new T.Vector3(),Vb=new T.Vector3(),Qf=new T.Quaternion(),Uf=new T.Vector3(.86,.86,.86)

// ---------------------------------------------------------------------------
// Vendedor de semáforo: espera en la esquina de un acceso regulado y, con el
// rojo para ese acceso, baja junto a la ventanilla del primer carro detenido
// en el carril derecho; vuelve al andén antes del verde o si el carro arranca.
export function rojoRestante(t,e,principal){
 if(fase(t,e,principal)!==0)return 0
 let s=0
 while(s<40&&fase(t+s+.5,e,principal)===0)s+=.5
 return s
}
// Accesos por los que de verdad llegan carros: se cuentan unos segundos antes
// de elegir la esquina (las vías de un solo sentido tienen sólo uno o dos).
function contarAccesos(o){
 const {e,votos}=o
 for(const a of traffic){
  if(!a.obj?.visible)continue
  const dx=a.x-e.x,dz=a.z-e.z
  if(abs(dx)>e.radio+32||abs(dz)>e.radio+32)continue
  for(let i=0;i<4;i++){
   const b=atan2(-e.u,-e.v)+i*PI/2,sa=sin(b),ca=cos(b),al=dx*sa+dz*ca,la=dx*ca-dz*sa
   if(al>e.radio&&al<e.radio+30&&la>0&&la<e.radio+2&&-sin(a.a)*sa+cos(a.a)*ca>.9)votos[i]++
  }
 }
}
function crearEsquina(e,semilla,votos){
 for(let k=0;k<4;k++){
  const i=(semilla>>>4)+k&3
  if(!votos[i])continue
  const a=atan2(-e.u,-e.v)+i*PI/2,sa=sin(a),ca=cos(a),nx=ca,nz=-sa
  // Sardinel de este acceso: donde la distancia a la calzada cruza cero.
  let lat=null
  for(let o=2;o<e.radio+6;o+=.25){
   const X=e.x+sa*(e.radio+4)+nx*o,Z=e.z+ca*(e.radio+4)+nz*o
   if(calleCercana(X,Z)[0]>.05){lat=o;break}
  }
  if(lat==null)continue
  const x=e.x+sa*(e.radio+3.5)+nx*(lat+.45),z=e.z+ca*(e.radio+3.5)+nz*(lat+.45)
  const b=bloqueo(x,z,.35,null,false)
  if(b===2)return undefined
  if(b||carrilParalelo(x,z,sa,ca))continue
  const principal=abs(e.u*sa+e.v*ca)>.71
  const q={e,semilla,sa,ca,nx,nz,lat,principal,x,z,y:sueloDePie(altura,x,z),
   cx:x+sa*1.3-nx*.15,cz:z+ca*1.3-nz*.15,estado:'andén',tx:x,tz:z,px:x,pz:z,auto:null,persona:null,instancia:-1,mano:-1}
  return q
 }
 return null
}
function autoDetenido(q,p){
 const {e,sa,ca,nx,nz,lat}=q
 let mejor=null,orden=Infinity
 const lista=p.seat?[...traffic,p.seat]:traffic
 for(const a of lista){
  if(a!==p.seat&&(!a.obj?.visible||a.tomado))continue
  const dx=a.x-e.x,dz=a.z-e.z,al=dx*sa+dz*ca,la=dx*nx+dz*nz
  if(al<e.radio||al>e.radio+14||la<0||la>lat)continue
  // Debe ir hacia el cruce y estar quieto.
  if(-sin(a.a)*sa+cos(a.a)*ca<.9)continue
  const v=a===p.seat?abs(p.v):a.marcha??1
  if(v>.15)continue
  const ancho=a.contorno?.ancho??a.semiancho??.95,hueco=lat-(la+ancho)
  if(hueco<.75||hueco>1.9)continue
  if(al<orden){orden=al;mejor={a,al,la,ancho}}
 }
 return mejor
}
function moverSemaforo(q,dt,reloj,p,t){
 const v=q.persona
 if(!v?.cuerpo)return
 const rojo=rojoRestante(reloj,q.e,q.principal)
 if(q.estado==='andén'){
  q.tx=q.x;q.tz=q.z
  if(rojo>9&&!v.g.userData.alarma){
   const m=autoDetenido(q,p)
   if(m){
    q.auto=m.a;q.estado='sale'
    // Junto a la ventanilla del copiloto, a medio hueco del sardinel.
    const o=m.la+m.ancho+.42,al=m.al+.35
    q.tx=q.e.x+q.sa*al+q.nx*o;q.tz=q.e.z+q.ca*al+q.nz*o
   }
  }
 }else{
  const a=q.auto,movio=!a||(a===p.seat?abs(p.v):a.marcha??1)>.2
  const lejos=hypot(q.px-q.x,q.pz-q.z)
  if(movio||v.g.userData.alarma||rojo<lejos/1.1+3.5){q.estado='vuelve';q.tx=q.x;q.tz=q.z}
 }
 const dx=q.tx-q.px,dz=q.tz-q.pz,d=hypot(dx,dz)
 const g=v.g
 if(d>.05){
  const vel=1.25,s=min(d,vel*dt)
  q.px+=dx/d*s;q.pz+=dz/d*s
  g.rotation.y+=envolver(atan2(dx,dz)-g.rotation.y)*min(1,dt*8)
  v.walk.weight=1;v.idle.weight=0;v.walk.timeScale=vel*v.duracion/1.45
  v.mix.update(dt)
  v.caminando=true
 }else{
  if(q.estado==='vuelve')q.estado='andén'
  if(v.caminando){v.caminando=false;v.walk.weight=0;v.idle.weight=1}
  // En la calzada mira hacia la ventanilla; en el andén, hacia los carros que llegan.
  v.mirar=q.estado==='andén'?atan2(-q.sa,-q.ca)+.6:atan2(-q.nx,-q.nz)
  animar(v,dt,t,p)
 }
 const enCalle=hypot(q.px-q.x,q.pz-q.z)>.3
 g.position.set(q.px,enCalle?altura(q.px,q.pz)+.19:q.y,q.pz)
}

// ---------------------------------------------------------------------------
export function vendedores({altura:a}){
 altura=a
 let lote=null,ids=null
 const lugares=new Map(),activos=new Map(),esquinas=new Map(),fijos=[...FIJOS]
 let costo=0,jugador=null,entornoPrevio=null,cx=Infinity,cz=Infinity,periodo=-1,reintentar=false,pendientes=[],datos=[],espera=0
 const matriz=new T.Matrix4(),giro=new T.Quaternion(),pos=new T.Vector3(),uno=new T.Vector3(1,1,1)
 function colocar(id,x,y,z,a){
  lote.setMatrixAt(id,matriz.compose(pos.set(x,y,z),giro.setFromAxisAngle(Y,a),uno))
 }
 function recolectar(entorno){
  datos=entorno.map(derivar)
  const vistos=new Set()
  const agregar=l=>{
   const k=round(l.x)+','+round(l.z)
   if(vistos.has(k))return
   vistos.add(k)
   if(!lugares.has(k))lugares.set(k,{...l,clave:k,semilla:l.semilla??hash(l.x,l.z,1),peso:l.peso??PESO[l.cat],estado:null})
  }
  for(const s of datos)for(const l of s.lugares)agregar(l)
  for(const l of fijos)agregar(l)
  for(const [k] of lugares)if(!vistos.has(k)&&!activos.has(k))lugares.delete(k)
 }
 // Lugar aceptado: ninguno de mayor prioridad, ya ubicado, a menos de SEPARACION.
 function aceptado(l){
  for(const o of lugares.values()){
   // En San Victorino los puestos van uno al lado del otro.
   if(o===l||!o.pos||!l.pos||o.victorino&&l.victorino)continue
   if(hypot(o.pos.x-l.pos.x,o.pos.z-l.pos.z)>=SEPARACION)continue
   if(o.peso>l.peso||o.peso===l.peso&&o.semilla>l.semilla)return false
  }
  return true
 }
 function retirarPuesto(l){
  const a=activos.get(l.clave)
  if(!a)return
  lote.deleteInstance(a.id)
  soltar(a.vendedor);soltar(a.cliente);a.solido?.()
  activos.delete(l.clave)
 }
 function actualizar(dt,p,entorno,now){
  if(!lote)({lote,ids}=construir())
  jugador=p
  const t=now/1000
  if(entorno&&entorno!==entornoPrevio){
   entornoPrevio=entorno;recolectar(entorno);cx=Infinity
   // Con sectores nuevos cambian las calles y obstáculos: reintentar los descartados.
   for(const l of lugares.values())if(l.estado==='no')l.estado=null
  }
  if(genteAntes!==p.gente){genteAntes=p.gente;cx=Infinity}
  const f=franja()
  if(f!==periodo){
   periodo=f
   for(const [k,a] of activos){const l=lugares.get(k);lote.setGeometryIdAt(a.id,ids[elegir(l,f)])}
  }
  // Cada 10 m, ordenar los lugares por cercanía; ubicar pocos por cuadro.
  espera-=dt
  if(hypot(p.x-cx,p.z-cz)>10||espera<0&&reintentar){
   cx=p.x;cz=p.z;espera=1;reintentar=false
   pendientes=[...lugares.values()].filter(l=>l.estado===null&&hypot(l.x-p.x,l.z-p.z)<ALCANCE+20)
    .sort((a,b)=>hypot(a.x-p.x,a.z-p.z)-hypot(b.x-p.x,b.z-p.z))
   seleccionar(p)
  }
  const inicio=performance.now()
  for(let n=0;n<3&&pendientes.length&&performance.now()-inicio<1.5;n++){
   const l=pendientes.shift()
   sueltos.fuera=true
   const r=ubicar(l,datos)
   sueltos.fuera=false
   if(r===null){reintentar=true;if(!pendientes.length)seleccionar(p);continue}
   l.estado=r?'si':'no';l.pos=r||null
   if(!pendientes.length)seleccionar(p)
  }
  costo=max(costo,performance.now()-inicio)
  // Personas: vendedores de los puestos más cercanos y un par de clientes.
  const cerca=[...activos.values()]
  const ang=(p.a||0)+(p.aim||0),ux=sin(ang),uz=-cos(ang)
  const extra=p.seat?min(mobile?22:32,abs(p.v||0)*1.2):0
  for(const a of cerca){
   const x=a.l.pos.x-p.x,z=a.l.pos.z-p.z
   a.d=hypot(x,z)
   // El mueble choca. Si el jugador llegó de viaje al mismo sitio, espera a que se quite.
   if(!a.solido&&a.d>1.9){const q=a.l.pos;a.solido=solidoSuelto(q.x,q.z,1.5,.85,q.ux===undefined?0:atan2(q.uz,q.ux))}
   a.extra=x*ux+z*uz>a.d*.45?extra:0
   a.alcance=max(RADIO_PERSONA+a.extra,a.vendedor?.alcance||0)
   a.orden=a.d-(a.vendedor?7:0)
  }
  cerca.sort((a,b)=>a.orden-b.orden)
  let atienden=0,clientes=0,enCalle=0
  for(const a of cerca){
   // De los puestos de la calle atiende sólo el más cercano, sin cliente y en el cupo de un caminante (vida.js).
   const calle=a.l.piso!==undefined,quiere=a.d<a.alcance&&atienden<ATIENDEN&&!(calle&&enCalle)
   if(calle&&quiere)enCalle=1
   if(quiere){
    atienden++
    if(!a.vendedor){
     const {x,z,nx,nz,ux,uz,y}=a.l.pos,s=a.l.semilla
     a.vendedor=persona(VENDEDORES[s%VENDEDORES.length],s,x+ux*.98+nx*.12,y,z+uz*.98+nz*.12,atan2(-nx,-nz)-.35)
     a.vendedor.mirar=atan2(-nx,-nz)-.2
    }
    a.vendedor.alcance=a.alcance
   }else if(a.vendedor){soltar(a.vendedor);a.vendedor=null}
   const flujo=a.l.cat!=='parque'||periodo===2
   // Un cliente conserva su puesto al frenar. Si el único cupo se
   // desocupa junto al jugador, esperar al siguiente puesto lejano.
   if(quiere&&flujo&&!calle&&(a.cliente||a.d<min(RADIO_PERSONA,46)+a.extra&&
      (a.d>24+a.extra*.65||!dt))&&clientes<CLIENTES&&(a.l.semilla>>>3)%3!==0){
    clientes++
    if(!a.cliente){
     // Al lado opuesto del vendedor; en la parrilla, pasando la mesa.
     const {x,z,nx,nz,ux,uz,y}=a.l.pos,s=a.l.semilla>>>5,o=elegir(a.l,periodo)===TIPOS.parrilla[0]?1.48:1.02
     a.cliente=persona(COMPRADORES[s%COMPRADORES.length],s,x-ux*o-nx*.18,y,z-uz*o-nz*.18,atan2(ux,uz)-.3)
     a.cliente.mirar=atan2(ux,uz);a.cliente.cliente=true
    }
    a.cliente.alcance=a.alcance
   }else if(a.cliente){soltar(a.cliente);a.cliente=null}
   for(const q of [a.vendedor,a.cliente])if(q&&!q.cuerpo&&!cargando&&now>q.fallo)vestir(q)
   animar(a.vendedor,dt,t,p);animar(a.cliente,dt,t,p)
  }
  p.atienden=enCalle
  floristerias(dt,p,t,now)
  plazas(dt,p,t,now)
  semaforos(dt,p,t)
 }
 // De noche atienden pocos: los mismos lugares, a la misma hora (pulsoCiudad.js).
 const atiende=(l,p)=>!(p.gente<1)||l.semilla%97/97<p.gente
 let genteAntes
 function seleccionar(p){
  const elegidos=[...lugares.values()].filter(l=>l.estado==='si'&&hypot(l.pos.x-p.x,l.pos.z-p.z)<ALCANCE&&aceptado(l)&&atiende(l,p))
   .sort((a,b)=>hypot(a.pos.x-p.x,a.pos.z-p.z)-hypot(b.pos.x-p.x,b.pos.z-p.z)).slice(0,TOPE)
  const quedan=new Set(elegidos.map(l=>l.clave))
  for(const [k] of activos)if(!quedan.has(k))retirarPuesto(lugares.get(k)??{clave:k})
  for(const l of elegidos){
   if(activos.has(l.clave))continue
   const id=lote.addInstance(ids[elegir(l,periodo)])
   const {x,y,z,nx,nz}=l.pos
   colocar(id,x,y,z,atan2(nx,nz))
   activos.set(l.clave,{l,id,d:Infinity,vendedor:null,cliente:null,solido:null})
  }
 }
 // Quienes atienden y compran en las floristerías. Aparecen sólo cerca del jugador.
 const puestosFlor=floristas.map((f,i)=>({f,i,persona:null,ramo:-1,tela:-1}))
 function floristerias(dt,p,t,now){
  let prenda=0
  for(const q of puestosFlor){
   const {f}=q,d=hypot(f.x-p.x,f.z-p.z),tela=f.delantal?DELANTALES+prenda++:-1
   if(d>RADIO_PERSONA+(q.persona?8:0)){retirarFlorista(q);continue}
   if(!q.persona){
    const v=q.persona=persona(f.modelo,hash(f.x,f.z,7),f.x,altura(f.x,f.z)+PISO_PLAZA,f.z,f.a)
    v.florista=f;v.mirar=f.a;v.alcance=RADIO_PERSONA+8
    v.cliente=!f.delantal;v.ocupada=f.gesto==='arma'
    if(f.gesto==='arma')v.bajar=.42
    if(f.gesto==='escoge')v.bajar=.3
   }
   const v=q.persona
   v.g.position.y=altura(f.x,f.z)+PISO_PLAZA
   if(!v.cuerpo){if(!cargando&&now>v.fallo)vestir(v);continue}
   animar(v,dt,t,p)
   v.g.updateMatrixWorld(true)
   if(v.ropa){
    if(q.tela<0){lote.setGeometryAt(ids[tela],v.ropa.g);v.ropa.g.dispose();q.tela=lote.addInstance(ids[tela])}
    lote.setMatrixAt(q.tela,Mf.multiplyMatrices(v.huesos.Spine.matrixWorld,v.ropa.reposo))
   }
   if(f.gesto==='atiende'||f.gesto==='escoge')continue
   if(q.ramo<0)q.ramo=lote.addInstance(ids[RAMOS[q.i%3]])
   // Entre las dos manos, o en la derecha si va en una sola; un poco delante de la muñeca.
   v.mano.getWorldPosition(Va)
   if(f.gesto!=='lleva')Va.lerp(v.huesos.Hand_L.getWorldPosition(Vb),.5)
   const a=v.g.rotation.y
   Va.x+=sin(a)*.05;Va.z+=cos(a)*.05
   lote.setMatrixAt(q.ramo,Mf.compose(Va,Qf.setFromEuler(E.set(f.gesto==='arma'?.75:.28,a,0,'YXZ')),Uf))
  }
 }
 function retirarFlorista(q){
  if(!q.persona)return
  if(q.ramo>=0){lote.deleteInstance(q.ramo);q.ramo=-1}
  if(q.tela>=0){lote.deleteInstance(q.tela);q.tela=-1}
  soltar(q.persona);q.persona=null
 }
 // Gente de las plazas de mercado: atiende, compra o lleva la zorra. Sólo los más cercanos, hasta GENTE.
 const enPie=f=>alturaGente[f.x+','+f.z]!==-1,puesta=(f,i)=>({f,i,persona:null,ramo:-1,tela:-1,zorra:-1,px:f.x,pz:f.z,s:0,ida:1,pausa:0,d:0})
 const puestosPlaza=[...gentePlazas,...genteVictorino,...gente19,...genteRevisados,...genteNorteOriental,...genteServicios,...genteJusticia,...genteAndresitos,...genteCentros].filter(enPie).map(puesta)
 // `capa`: está sobre un piso levantado (pisosCerro.js), no sobre el terreno.
 const pieDe=({f,px,pz})=>f.capa?pieEnCapa(px,pz,altura(px,pz)):altura(px,pz)+.2+(alturaGente[f.x+','+f.z]??0)
 let elegidos=new Set(),repaso=0
 // Las listas de una zona llegan con el jugador a menos de CERCA de ella: a 100 km/h, unos veinte segundos antes de verse.
 const CERCA=600,zonas=zonasGente.map(z=>({z,desde:0}))
 function traerZonas(p,now){
  for(let k=zonas.length;k--;){
   const q=zonas[k],[x0,z0,x1,z1,cargar,gente,puestos]=q.z
   if(q.desde>now||p.x<x0-CERCA||p.x>x1+CERCA||p.z<z0-CERCA||p.z>z1+CERCA)continue
   // Si no llega, otra vez a los quince segundos.
   q.desde=Infinity
   cargar().then(m=>{
    zonas.splice(zonas.indexOf(q),1)
    for(const f of m[gente]??[])if(enPie(f))puestosPlaza.push(puesta(f,puestosPlaza.length))
    if(puestos){fijos.push(...m[puestos]);if(entornoPrevio){recolectar(entornoPrevio);cx=Infinity}}
   },e=>{console.warn('Gente de la zona',e);q.desde=now+15000})
  }
 }
 function plazas(dt,p,t,now){
  repaso-=dt
  if(repaso<=0){
   repaso=.4;traerZonas(p,now)
   const cerca=[]
   const madrugada=horaLocal>=0&&horaLocal<9
   // Quien trabaja de madrugada no llega más tarde; el que ya estaba a la vista se queda hasta que uno se aleje.
   for(const q of puestosPlaza){if(q.f.madrugada&&!madrugada&&!q.persona)continue;const d=hypot(q.px-p.x,q.pz-p.z);q.d=d-(q.persona?6:0)-(q.f.zorra?18:0);if(d<RADIO_PERSONA+(q.persona?8:0))cerca.push(q)}
   elegidos=new Set(cerca.sort((a,b)=>a.d-b.d).slice(0,GENTE))
   for(const q of puestosPlaza)if(q.persona&&!elegidos.has(q)){if(q.zorra>=0){lote.deleteInstance(q.zorra);q.zorra=-1}retirarFlorista(q)}
  }
  for(const q of elegidos){
   const {f}=q
   if(!q.persona){
    const v=q.persona=persona(f.modelo,hash(f.x,f.z,7),q.px,pieDe(q),q.pz,f.a,!!f.ruta)
    if(f.gesto||f.zorra)v.florista=f.zorra?{gesto:'empuja'}:f
    v.mirar=f.ruta?null:f.a;v.alcance=RADIO_PERSONA+8;v.cliente=f.gesto==='escoge'||f.gesto==='lleva'||!!f.ruta;v.ocupada=f.gesto==='arma'
    if(f.gesto==='arma')v.bajar=.42
    if(f.gesto==='escoge')v.bajar=.3
   }
   const v=q.persona,g=v.g
   if(!v.cuerpo){if(!cargando&&now>v.fallo)vestir(v);continue}
   if(f.ruta){
    // Ida y vuelta: descansa en las puntas y le cede el paso al jugador.
    const [a,b,c,d]=f.ruta,L=hypot(c-a,d-b),ux=(c-a)/L*q.ida,uz=(d-b)/L*q.ida,lejos=(p.x-q.px)*ux+(p.z-q.pz)*uz
    const cede=lejos>0&&lejos<2.4&&abs((p.x-q.px)*uz-(p.z-q.pz)*ux)<1
    q.pausa-=dt
    const anda=q.pausa<=0&&!cede,vel=f.zorra?1:1.2
    if(anda){
     q.s+=q.ida*vel*dt
     if(q.s<0||q.s>L){q.s=max(0,min(L,q.s));q.ida*=-1;q.pausa=3+q.i%4}
     q.px=a+(c-a)*q.s/L;q.pz=b+(d-b)*q.s/L
    }
    g.position.x=q.px;g.position.z=q.pz
    g.rotation.y+=envolver(atan2((c-a)*q.ida,(d-b)*q.ida)-g.rotation.y)*min(1,dt*3)
    if(v.walk){v.walk.weight=anda?1:0;v.idle.weight=anda?0:1;v.walk.timeScale=vel*v.duracion/1.45}
    if(anda)v.mix.update(dt)
   }
   g.position.y=pieDe(q)
   if(!f.ruta||q.pausa>0)animar(v,dt,t,p)
   else if(f.zorra)gesto(v,t)
   if(f.zorra){
    if(q.zorra<0)q.zorra=lote.addInstance(ids[ZORRA])
    const a=g.rotation.y;colocar(q.zorra,q.px+sin(a)*1.12,g.position.y-.02,q.pz+cos(a)*1.12,a+PI)
   }else if(f.ramo&&(f.gesto==='ofrece'||f.gesto==='arma'||f.gesto==='lleva')){
    g.updateMatrixWorld(true)
    if(q.ramo<0)q.ramo=lote.addInstance(ids[RAMOS[q.i%3]])
    v.mano.getWorldPosition(Va)
    if(f.gesto!=='lleva')Va.lerp(v.huesos.Hand_L.getWorldPosition(Vb),.5)
    const a=g.rotation.y;Va.x+=sin(a)*.05;Va.z+=cos(a)*.05
    lote.setMatrixAt(q.ramo,Mf.compose(Va,Qf.setFromEuler(E.set(f.gesto==='arma'?.75:.28,a,0,'YXZ')),Uf))
   }
  }
 }
 // Esquinas con semáforo regulado cerca del jugador.
 function semaforos(dt,p,t){
  const m=p.movilidad
  if(!m)return
  const vigentes=new Set()
  for(const e of m.cruces){
   if(hypot(e.x-p.x,e.z-p.z)>ALCANCE)continue
   const k=round(e.x)+','+round(e.z)
   vigentes.add(k)
   if(!esquinas.has(k)){
    const semilla=hash(e.x,e.z,5)
    // Los cruces de la 15 siempre; de los demás regulados, dos de cada cinco.
    esquinas.set(k,e.peatonal||semilla%5<2?{observa:true,e,semilla,votos:[0,0,0,0],desde:t}:null)
   }
   const o=esquinas.get(k)
   if(o?.observa){
    contarAccesos(o)
    if(t-o.desde>6&&o.votos.some(Boolean)){
     const q=crearEsquina(e,o.semilla,o.votos)
     if(q!==undefined)esquinas.set(k,q)
    }
   }
  }
  let n=0
  for(const [k,q] of esquinas){
   if(!vigentes.has(k)||!q||q.observa){
    if(q&&!q.observa)quitarEsquina(q)
    if(!vigentes.has(k))esquinas.delete(k)
    continue
   }
   const d=hypot(q.x-p.x,q.z-p.z)
   if(n>=SEMAFOROS||d>ALCANCE){quitarEsquina(q);continue}
   n++
   if(q.instancia<0){
    q.instancia=lote.addInstance(ids[CANASTA])
    colocar(q.instancia,q.cx,q.y,q.cz,atan2(q.sa,q.ca))
   }
   if(d<RADIO_PERSONA+15){
    if(!q.persona){
     q.persona=persona(VENDEDORES[(q.semilla>>>3)%VENDEDORES.length],q.semilla,q.x,q.y,q.z,atan2(-q.sa,-q.ca),true)
     q.px=q.x;q.pz=q.z;q.estado='andén'
    }
    if(!q.persona.cuerpo&&!cargando&&performance.now()>q.persona.fallo)vestir(q.persona)
    moverSemaforo(q,dt,m.reloj,p,t)
    const v=q.persona
    if(v.cuerpo&&v.mano){
     if(q.mano<0)q.mano=lote.addInstance(ids[EN_MANO[q.semilla%2]])
     v.mano.updateWorldMatrix(true,false)
     v.mano.getWorldPosition(pos)
     lote.setMatrixAt(q.mano,matriz.compose(pos,giro.setFromAxisAngle(Y,v.g.rotation.y),uno))
    }
   }else if(q.persona){soltar(q.persona);q.persona=null;if(q.mano>=0){lote.deleteInstance(q.mano);q.mano=-1}}
  }
 }
 function quitarEsquina(q){
  if(q.instancia>=0){lote.deleteInstance(q.instancia);q.instancia=-1}
  if(q.mano>=0){lote.deleteInstance(q.mano);q.mano=-1}
  soltar(q.persona);q.persona=null
 }
 // Para pruebas y el reporte: puestos activos con su lugar y tipo.
 function estado(){
  return {
   costo:+costo.toFixed(2),
   jugador:jugador&&[+jugador.x.toFixed(1),+jugador.z.toFixed(1),+jugador.a.toFixed(2)],
   puestos:[...activos.values()].map(a=>({cat:a.l.cat,tipo:Object.keys(TIPOS).find(k=>TIPOS[k].includes(elegir(a.l,periodo))),x:+a.l.pos.x.toFixed(1),z:+a.l.pos.z.toFixed(1),persona:!!a.vendedor?.cuerpo,cliente:!!a.cliente?.cuerpo})),
   floristas:puestosFlor.filter(q=>q.persona).map(q=>({x:+q.f.x.toFixed(2),z:+q.f.z.toFixed(2),gesto:q.f.gesto,cuerpo:!!q.persona.cuerpo,ramo:q.ramo>=0,delantal:q.tela>=0})),
   plaza:puestosPlaza.filter(q=>q.persona).map(q=>({x:+q.px.toFixed(1),z:+q.pz.toFixed(1),gesto:q.f.gesto,zorra:q.zorra>=0,cuerpo:!!q.persona.cuerpo})),
   cruces:jugador?.movilidad?.cruces.map(e=>[round(e.x),round(e.z),e.radio,hash(e.x,e.z,5)%5,!!e.peatonal]),
   esquinas:[...esquinas.values()].filter(q=>q&&!q.observa).map(q=>({x:+q.x.toFixed(1),z:+q.z.toFixed(1),estado:q.estado,persona:!!q.persona?.cuerpo,
    rojo:jugador?.movilidad&&rojoRestante(jugador.movilidad.reloj,q.e,q.principal),fuera:+hypot(q.px-q.x,q.pz-q.z).toFixed(2),
    // Distancia al carro en movimiento más cercano (marcha > 0,5 m/s).
    movil:+min(99,...traffic.filter(a=>a.obj?.visible&&(a.marcha??0)>.5).map(a=>hypot(a.x-q.px,a.z-q.pz))).toFixed(1)})),
   lugares:[...lugares.values()].map(l=>({cat:l.cat,x:round(l.x),z:round(l.z),estado:l.estado,aceptado:l.pos?aceptado(l):null}))
  }
 }
 // Para medir el costo: oculta el frente entero sin descargarlo.
 function mostrar(v){
  if(lote)lote.visible=v
  for(const a of activos.values())for(const q of [a.vendedor,a.cliente])if(q)q.g.visible=v
  for(const q of esquinas.values())if(q?.persona)q.persona.g.visible=v
  for(const q of [...puestosFlor,...puestosPlaza])if(q.persona)q.persona.g.visible=v
 }
 // Puesto atendido más cercano a menos de r metros, para comprarle.
 function cercano(x,z,r){
  let mejor=null,d2=r*r
  for(const a of activos.values()){
   if(!a.vendedor?.cuerpo||!a.l.pos)continue
   const d=(a.l.pos.x-x)**2+(a.l.pos.z-z)**2
   if(d<d2){d2=d;mejor=a}
  }
  if(!mejor)return null
  const modelo=elegir(mejor.l,periodo)
  return {tipo:Object.keys(TIPOS).find(k=>TIPOS[k].includes(modelo)),x:mejor.l.pos.x,z:mejor.l.pos.z}
 }
 function alarmar(x,z){
  let oido=false
  for(const a of activos.values())for(const q of [a.vendedor,a.cliente]){
   if(!q?.cuerpo||!q.g.visible||hypot(q.g.position.x-x,q.g.position.z-z)>38)continue
   if(!q.g.userData.alarma||q.g.userData.alarma<2.6)q.g.userData.alarma=3
   oido=true
  }
  for(const q of [...esquinas.values(),...puestosFlor,...puestosPlaza]){
   const g=q?.persona?.g
   if(!g?.visible||!q.persona.cuerpo||hypot(g.position.x-x,g.position.z-z)>38)continue
   if(!g.userData.alarma||g.userData.alarma<2.6)g.userData.alarma=3
   oido=true
  }
  return oido
 }
 const api={actualizar,estado,mostrar,cercano,alarmar}
 globalThis.__vendedores=api
 return api
}
