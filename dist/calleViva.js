// Lo que hace que una calle parezca usada: huecos y remiendos en el asfalto, zanjas de redes tapadas, bolsas de
// basura puestas junto al sardinel y, de vez en cuando, una obra pequeña del andén con polisombra, conos y barrera.
// Los puestos de comida son de vendedores.js.
// Todo cabe en una malla de tamaño fijo con una lámina (source/calle/lamina.py): una sola llamada de dibujo, sin
// sombra y fuera de los reflejos. La malla se parte en bloques iguales; al caminar se reescriben los que cambian.
// Cada sitio sale de una semilla del lugar y de los datos de la cuadra, así que está siempre en la misma parte.
import {T,scene,mats,mobile} from './render.js'
import {plan} from './planificador.js'
import {alEntrar} from './entrada.js'
import {insistir} from './turnos.js'
import {calleCercana,bloqueo,carrilParalelo,solidoSuelto,sueltos} from './espacio.js'
import {conjuntoDe} from './sedes.js'
import {celdasCasas} from './casasIndice.js'
import {invasionTM} from './carrilTM.js'
import {hueco94} from './hundido.js'
import {excavado} from './desniveles.js'
import {offsetPuente} from './viaductos.js'
import {estacionados} from './parqueados.js'
import {ALCANCE,frenteAcceso,enJardin,cercaDePuesto} from './vendedores.js'
import {FORMAS,resaltosDe,cargarResaltos,alLlegarResaltos} from './resaltos.js'
const {sin,cos,hypot,abs,min,max,floor,round,sqrt,PI}=Math

// ---------------------------------------------------------------------------
// Cuánto hay de cada cosa. huecos: parte de los tramos de vía, cada `paso` metros en las calles locales y cada 14 en las
// avenidas. zanjas: de cada 60 m. bolsas: de cada 16 m de andén. obras: de cada 90. monton: bolsas por montón. resaltos: de cada 45 m de calle local. No depende
// de qué tan pobre es el barrio sino del uso: comercio y carga dan basura; bus, camión y ladera rompen el pavimento.
const usos={
 comercio:{huecos:.42,paso:8,zanjas:.45,bolsas:.86,obras:.16,monton:[5,10],resaltos:.068},
 carga:{huecos:.64,paso:7,zanjas:.45,bolsas:.76,obras:.12,monton:[5,10],resaltos:.030},
 barrio:{huecos:.54,paso:7,zanjas:.45,bolsas:.64,obras:.16,monton:[5,9],resaltos:.233},
 ladera:{huecos:.58,paso:7,zanjas:.35,bolsas:.32,obras:.12,monton:[4,8],resaltos:.218},
 media:{huecos:.24,paso:14,zanjas:.30,bolsas:.07,obras:.12,monton:[3,5],resaltos:.150},
 alto:{huecos:.055,paso:14,zanjas:.10,bolsas:.0125,obras:.08,monton:[2,5],resaltos:.128},
 comun:{huecos:.15,paso:14,zanjas:.20,bolsas:.043,obras:.10,monton:[3,5],resaltos:.098}
}
const deReceta=[['planaMercado','carga'],['norteIndustria','carga'],['an_talleres','carga'],['obTaller','carga'],['an_centro','comercio'],['an_cruces','comercio'],['an_santos','comercio'],['an_','media'],
 ['mediaAlta','alto'],['mediaChico','alto'],['mediaCabrera','alto'],['mediaSanta','alto'],['mediaNiza','alto'],['conjuntosBavaria','alto'],['norteNiza','alto'],
 ['conjuntosPopular','barrio'],['nortePrado','media'],['bosa','barrio'],['porvenir','barrio'],['plana','barrio'],['ob','barrio'],['ladera','ladera'],
 ...['paIndustria','paTaller','mt_','cm_talleres','nrTaller'].map(k=>[k,'carga']),['nrSantos','comercio'],['sfPerseverancia','ladera'],
 ...['paKennedy','paPopular','patio','sbFerias','sbDoce','sbModelo','sbTabora','sbEsmeralda','sfMacarena','sfPardo'].map(k=>[k,'barrio'])]
// Reflectancia de cada asfalto (la foto de la calle común y las de pieles.py) contra la más clara: el hueco se aclara y se
// oscurece con su calle, y no parece un parche de cemento.
const TONOS={comun:.62,ob_asfalto:.70,no_asfalto:.87,pl_asfalto:.94,asfaltoViejo:1}
// Vías de paso con nombre: la clase sola no las separa de la calle de reparto de un barrio.
const AVENIDA=/^(Avenida|Autopista|Av\.|Calle 1[01]\d(?!\d)|NQS|Carrera 30(?!\d))/i
export function usoDe(id){
 const r=celdasCasas.get(id)?.[1]
 return usos[r?deReceta.find(([k])=>r.startsWith(k))?.[1]??'media':'comun']
}
const hash=(x,z,k=0)=>{
 let h=Math.imul(round(x*10)^0x9e3779b1,0x85ebca6b)^Math.imul(round(z*10)+k*7919,0xc2b2ae35)
 h^=h>>>15;h=Math.imul(h,0x27d4eb2f);return (h^h>>>13)>>>0
}
function azar(s){
 return ()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296}
}

// ---------------------------------------------------------------------------
// Malla: BLOQUES trozos de V vértices y hasta C triángulos, 24 bytes por vértice. TRIANGULOS manda sobre todo lo visible:
// con tres puestos de fruta a la vez no se pasa de 20.000.
const BLOQUES=mobile?170:420,TRIANGULOS=mobile?4500:10700,V=36,C=48,LADO=512
export const topes={bloques:BLOQUES,total:TRIANGULOS,vertices:V,triangulos:C}
// Recuadros de la lámina: x, y, ancho y alto en píxeles, los mismos de source/calle/lamina.py.
export const RECUADROS={huecoA:[0,0,192,192],huecoB:[192,0,192,192],charco:[0,192,192,192],parche:[192,192,192,192],
 plastico:[386,2,124,124],carton:[386,130,124,60],polisombra:[386,194,124,188],zanja:[0,384,384,64],tierra:[2,450,380,60],
 liso:[400,400,32,32],mancha:[448,384,64,64],barrera:[386,450,124,60]}
let malla,P,N,U,K,I
function armar(){
 const n=BLOQUES*V
 P=new Float32Array(3*n);N=new Int8Array(4*n);U=new Uint16Array(2*n);K=new Uint8Array(4*n);I=new Uint16Array(3*C*BLOQUES)
 const g=new T.BufferGeometry(),dato=(a,l,u)=>{const q=new T.BufferAttribute(a,l,u);q.setUsage(T.DynamicDrawUsage);return q}
 g.setAttribute('position',dato(P,3,false));g.setAttribute('normal',dato(N,4,true))
 g.setAttribute('uv',dato(U,2,true))
 // Tres datos con paso de cuatro, como empacar() en soltar.js: con cuatro el sombreador esperaría transparencia.
 const color=new T.InterleavedBuffer(K,4);color.setUsage(T.DynamicDrawUsage);g.setAttribute('color',new T.InterleavedBufferAttribute(color,3,0,true))
 ;g.setIndex(dato(I,1,false))
 g.boundingSphere=new T.Sphere(new T.Vector3(),Infinity)
 malla=new T.Mesh(g,mats.calleViva)
 malla.visible=false
 alEntrar().then(()=>insistir(()=>new T.ImageLoader().loadAsync('calle_viva.webp'))).then(i=>{const t=mats.calleViva.map;t.image=i;t.anisotropy=mats.road?.map?.anisotropy??1;t.needsUpdate=true;malla.visible=true}).catch(e=>console.warn('Sin la lámina de la calle',e))
 malla.name='Calle viva'
 malla.receiveShadow=true;malla.castShadow=false
 // Cubre siempre los alrededores del jugador: revisar si está en cuadro no ahorra nada.
 malla.frustumCulled=false;malla.matrixAutoUpdate=false
 // Antes que los vidrios, que también van con los transparentes.
 malla.renderOrder=-1
 scene.add(malla)
}
// Escritura de una pieza. v y c: por dónde va dentro del bloque.
let base=0,v=0,c=0,caja=RECUADROS.liso,tr=1,tg=1,tb=1
function abrir(b){base=b*V;v=0;c=b*3*C}
function tinte(hex,luz=1){tr=min(1,lineal(hex>>16)*luz);tg=min(1,lineal(hex>>8&255)*luz);tb=min(1,lineal(hex&255)*luz)}
const lineal=n=>{n/=255;return n<.04045?n/12.92:((n+.055)/1.055)**2.4}
function punto(x,y,z,nx,ny,nz,s,t,luz=1){
 const i=base+v,l=127/(sqrt(nx*nx+ny*ny+nz*nz)||1)
 P[3*i]=x;P[3*i+1]=y;P[3*i+2]=z
 N[4*i]=nx*l;N[4*i+1]=ny*l;N[4*i+2]=nz*l
 U[2*i]=(caja[0]+s*caja[2])/LADO*65535;U[2*i+1]=(1-(caja[1]+t*caja[3])/LADO)*65535
 K[4*i]=min(1,tr*luz)*255;K[4*i+1]=min(1,tg*luz)*255;K[4*i+2]=min(1,tb*luz)*255;K[4*i+3]=255
 return v++
}
function tri(a,b,d){I[c++]=base+a;I[c++]=base+b;I[c++]=base+d}
function red(a,filas,columnas){
 for(let i=0;i<filas;i++)for(let j=0;j<columnas;j++){
  const p=a+i*(columnas+1)+j,q=p+columnas+1
  tri(p,q,p+1);tri(p+1,q,q+1)
 }
}
// Lo que sobra del bloque queda en triángulos sin área.
function cerrar(b){const fin=(b+1)*3*C;while(c<fin)I[c++]=base}

// Alto de cada piso sobre el terreno. La raya de la calle va a .201 y el pavimento de los barrios a .198 (ciudad.js,
// casasPopulares.js); el andén, a .287. Dos centímetros de más no se notan y no pelean con lo de abajo.
// Detrás de las losas del andén, a 2,57 m del sardinel, el piso baja: ahí todo arranca enterrado unos centímetros.
export const PISO={calle:.218,anden:.306,fondo:.045}
let altura=()=>0
// Calca sobre el piso: rejilla de m por n que sigue el terreno. u,w: su eje largo.
function calca(recuadro,x,z,u,w,largo,ancho,m,n,alto,luz=1){
 caja=RECUADROS[recuadro]
 const p=v
 for(let i=0;i<=n;i++)for(let j=0;j<=m;j++){
  const s=j/m,t=i/n,a=(s-.5)*largo,b=(t-.5)*ancho,X=x+a*u-b*w,Z=z+a*w+b*u
  punto(X,altura(X,Z)+alto,Z,0,1,0,s,t,luz)
 }
 red(p,n,m)
}
// Cuánto levanta el resalto a lo largo de la marcha, de 0 a 1. El pompeyano sube, hace meseta y baja, que es lo que
// lo hace cómodo de cruzar; el resalto corto aplana la cresta y por eso pega seco. Perfiles de la norma del IDU 1040-18.
function perfilResalto(forma,t){
 if(forma===1){const r=.22;return t<r?t/r:t>1-r?(1-t)/r:1}
 return sin(PI*t)**(forma===3?.72:1)
}
// El lomo, cruzado a la calzada. Una sola rejilla de 5 tramos a lo largo de la marcha por 4 a lo ancho: 30 vértices
// y 40 triángulos, que es lo que cabe en un bloque (36 y 48). A lo ancho el resalto es plano y con 4 sobra; a lo
// largo son los que dibujan el perfil. Va aquí y no dentro de piezas() porque allí «v» es la dirección de la calle
// y taparía el contador de vértices del módulo.
const LARGO_R=5,ANCHO_R=4
function lomoResalto(q){
 const f=FORMAS[q.forma],u=q.u,w=q.v,nx=-w,nz=u,ancho=q.ancho??q.w+.5
 caja=RECUADROS.liso
 // Amarillo gastado de pintura de tránsito; el pompeyano va en gris claro, que es como se hacen los pasos elevados.
 tinte(q.forma===1?0xd9d3c4:0xd8b43a)
 const p=v
 for(let i=0;i<=ANCHO_R;i++)for(let j=0;j<=LARGO_R;j++){
  const t=j/LARGO_R,b=(i/ANCHO_R-.5)*ancho,a=(t-.5)*f.largo
  const y=f.alto*perfilResalto(q.forma,t)
  // La pendiente del lomo da la normal: sin ella el resalto sube pero la luz lo sigue viendo plano.
  const d=(perfilResalto(q.forma,min(1,t+.02))-perfilResalto(q.forma,max(0,t-.02)))*f.alto/(.04*f.largo)
  const X=q.x+a*u-b*nx,Z=q.z+a*w-b*nz
  // La pintura se gasta a lo ancho por donde pisan las llantas; el mini_bumps va más sucio, que nadie los repinta.
  punto(X,altura(X,Z)+PISO.calle+y,Z,-d*u,1,-d*w,t,i/ANCHO_R,(q.forma?1:.82)*(.92+.16*((i*5)%3)/2))
 }
 red(p,ANCHO_R,LARGO_R)
}
// Casi todas negras; alguna verde y alguna blanca, sin brillo.
const NEGRO=0x3a3a3f,bolsas=[NEGRO,NEGRO,NEGRO,NEGRO,NEGRO,NEGRO,NEGRO,0x34573f,0x34573f,0xb9b7ae]
// Bolsa amarrada: cuatro anillos que se cierran en el nudo, con el asiento aplastado y abollada por la semilla.
function bolsa(x,y,z,r,giro,s,color){
 caja=RECUADROS.plastico;tinte(color)
 const L=7,perfil=[[.82,0,-.4],[1.06,.42,.1],[.70,1.04,.75],[.13,1.46,.35]],lomo=[]
 for(let j=0;j<L;j++)lomo.push(.86+.28*s())
 for(let i=0;i<4;i++){
  const [k,h,ny]=perfil[i]
  for(let j=0;j<=L;j++){
   const a=giro+j/L*2*PI,q=r*k*(i<3?lomo[j%L]:1),X=cos(a),Z=sin(a)
   punto(x+X*q,y+h*r*(i>1?lomo[(j+2)%L]:1),z+Z*q,X*(1-abs(ny)*.5),ny,Z*(1-abs(ny)*.5),j/L,1-i/3,i?1:.5)
  }
 }
 red(0,3,L)
}
function prisma(recuadro,color,x,y,z,u,w,l,h,a,arriba=1){
 caja=RECUADROS[recuadro];tinte(color)
 const p=(s,t,e)=>{const k=e?arriba:1,A=s*l*.5*k,B=t*a*.5*k;return [x+A*u-B*w,y+e*h,z+A*w+B*u]}
 for(const [s,t,S,Z,nu,nw] of [[-1,1,1,1,0,1],[1,-1,-1,-1,0,-1],[1,1,1,-1,1,0],[-1,-1,-1,1,-1,0]]){
  const nx=nu*u-nw*w,nz=nu*w+nw*u,q=v
  for(const [m,o,e,cu,cv] of [[s,t,0,0,1],[S,Z,0,1,1],[S,Z,1,1,0],[s,t,1,0,0]])punto(...p(m,o,e),nx,.12,nz,cu,cv,e?1:.72)
  tri(q,q+1,q+2);tri(q,q+2,q+3)
 }
 const q=v
 for(const [m,o,cu,cv] of [[-1,1,0,1],[1,1,1,1],[1,-1,1,0],[-1,-1,0,0]])punto(...p(m,o,1),0,1,0,cu,cv)
 tri(q,q+1,q+2);tri(q,q+2,q+3)
}
// Cono naranja con franja blanca; la franja sale del color de los anillos.
function cono(x,y,z,giro){
 caja=RECUADROS.liso
 const L=5
 for(const [r,h,color] of [[.19,.0,0x2a2a2c],[.15,.05,0xe8541a],[.105,.30,0xf1eee6],[.075,.46,0xe8541a],[.03,.70,0xe8541a]]){
  tinte(color)
  for(let j=0;j<=L;j++){const a=giro+j/L*2*PI,X=cos(a),Z=sin(a);punto(x+X*r,y+h,z+Z*r,X,.25,Z,.5,.5)}
 }
 red(0,4,L)
}
// Paño de polisombra de listón a listón, un poco panzón.
function pano(x,z,X,Z,nx,nz,s){
 caja=RECUADROS.polisombra;tinte(0xffffff)
 const m=4,alto=1.18+.10*s(),panza=.05+.07*s()
 for(let i=0;i<=2;i++)for(let j=0;j<=m;j++){
  const t=j/m,e=sin(PI*t)*panza*(1-.5*abs(i-1)),a=x+(X-x)*t+nx*e,b=z+(Z-z)*t+nz*e
  punto(a,altura(a,b)+PISO.fondo+(1-i/2)*(alto+.18-(i?0:.09*sin(PI*t))),b,nx,.1,nz,t,i/2)
 }
 red(0,2,m)
 caja=RECUADROS.liso;tinte(0x9a7a52)
 const q=v,y=altura(x,z)
 for(const h of [0,1.58])for(let j=0;j<4;j++){const a=j*PI/2;punto(x+.035*cos(a),y+h,z+.035*sin(a),cos(a),0,sin(a),.5,.5,h?1:.7)}
 for(let j=0;j<4;j++){const k=(j+1)%4;tri(q+j,q+k,q+4+k);tri(q+j,q+4+k,q+4+j)}
}
function monton(x,z,u,w,l,a,h,s){
 caja=RECUADROS.tierra;tinte(0xffffff)
 const y=altura(x,z)+PISO.fondo-.02
 for(let i=0;i<=3;i++)for(let j=0;j<=5;j++){
  const S=j/5*2-1,t=i/3*2-1,r=max(0,1-S*S*.98)*max(0,1-t*t*.98),A=S*l*.5,B=t*a*.5
  punto(x+A*u-B*w,y+h*r*(.75+.5*s()),z+A*w+B*u,S*.8*u-t*w,1,S*.8*w+t*u,j/5,i/3,.75+.35*r)
 }
 red(0,3,5)
}

// ---------------------------------------------------------------------------
// Sitios posibles de una cuadra, sin mirar todavía si caben. Los datos de la cuadra bastan: no depende del camino.
let porCuadra=new WeakMap()
const andar=(r,cada,semilla,cb)=>{
 let s=cada*(.25+.5*(hash(r[0][0],r[0][1],semilla)%997)/997),recorrido=0
 for(let i=1;i<r.length;i++){
  const [x,z]=r[i-1],dx=r[i][0]-x,dz=r[i][1]-z,l=hypot(dx,dz)
  if(l<.01)continue
  for(;s<recorrido+l;s+=cada){const t=s-recorrido;cb(x+dx/l*t,z+dz/l*t,dx/l,dz/l)}
  recorrido+=l
 }
}
export function sitios(d){
 let lista=porCuadra.get(d)
 if(lista)return lista
 porCuadra.set(d,lista=[])
 const [vias,predios,,,bordes]=d
 // La cuadra a la que pertenecen los datos: el centro está en (256 i, 256 j - 115).
 let X=0,Z=0,n=0
 for(const r of bordes.length?bordes:vias.map(q=>q[3]))for(const p of r){X+=p[0];Z+=p[1];n++}
 if(!n)return lista
 const id=round(X/n/256)+'_'+round((Z/n+115)/256),uso=usoDe(id),mods=conjuntoDe?.(id)??[]
 const barrio=mods.find(g=>g.mod.pisoBarrio)?.mod.pisoBarrio(id,T,mats),nueva=mods.find(g=>g.mod.viaNueva)?.mod.viaNueva,propia=mods.find(g=>g.mod.viaPropia)?.mod.viaPropia,losas=mods.find(g=>g.mod.pisoVia)?.mod.pisoVia
 // En el centro histórico la calzada es de piedra y ladrillo.
 const piedra=mods.some(g=>g.mod.pisoCentro)
 const sale=(x,z,k,p)=>hash(x,z,k)%10007<p*10007
 // Los policías acostados de verdad no se sortean: están donde están, ya pegados al eje de su calle (resaltos.js).
 // Suben antes de recorrer las vías porque los que se siembran más abajo tienen que poder apartarse de ellos.
 // Si el archivo todavía no ha llegado, esta cuadra se rehace cuando llegue.
 const reales=resaltosDe(id),sembrados=[]
 for(const q of reales){
  // No se pregunta por las losas de un conjunto (pisoVia) porque eso se responde con el nombre de la calle y aquí
  // sólo hay un punto: preguntarlo sin nombre contestaría que no siempre, que es peor que no preguntar.
  if(piedra||nueva?.(q.x,q.z))continue
  // La semilla sale del sitio, como en todo lo demás de este archivo: piezas() la pide antes de mirar qué es esto,
  // y así además el día que la pintura se desgaste distinta en cada uno, se desgastará siempre igual en el mismo.
  lista.push({que:'resalto',x:q.x,z:q.z,u:q.u,v:q.v,w:q.w,forma:q.t,semilla:hash(q.x,q.z,11)})
 }
 for(const [cm,clase,nombre,r,,,nivel] of vias){
  const w=cm*.01
  if(piedra||nivel||w<2||clase>1||r.length<2||propia?.(cm,clase,nombre))continue
  const piso=barrio?.calzada(nombre,clase)
  if(piso&&!/asfalto/i.test(piso))continue
  const tono=TONOS[piso]??TONOS.comun
  // La avenida la mantienen más. En la calle local los carros parqueados tapan las orillas: el daño va por donde se rueda.
  const p=uso.huecos*(clase?.6:1),libre=clase?w*.66:max(.35,min(w*.66,w-2.5))
  andar(r,clase?14:uso.paso,1,(x,z,u,v)=>{
   // La vía se daña por cuadras: unas quedan en racimos y las del lado, casi sanas.
   const mala=!clase&&uso.paso<14&&hash(floor(x/60)*60,floor(z/60)*60,12)%100<48
   if(!sale(x,z,1,clase||uso.paso>=14?p:p*(mala?1.55:.5))||nueva?.(x,z)||losas?.(nombre,x,z))return
   const s=azar(hash(x,z,2)),o=(s()<.5?-1:1)*(clase?w*.24+(libre-w*.24)*s():libre*s()),tipo=s()
   lista.push({que:tipo<.22?'parche':'hueco',tono,x:x-v*o,z:z+u*o,u,v,w,mala,semilla:hash(x,z,3)})
  })
  if(w<5.6)andar(r,60,4,(x,z,u,v)=>{
   if(sale(x,z,4,uso.zanjas)&&!nueva?.(x,z)&&!losas?.(nombre,x,z))lista.push({que:'zanja',x,z,u,v,w,semilla:hash(x,z,5)})
  })
  // Los resaltos que el mapa no tiene, que son casi todos: OSM trae uno por cada 6,7 km de calle local y en un
  // barrio de Bogotá hay uno cada cuadra o dos. Se siembran como los huecos, por regla y según el uso de la celda,
  // y sólo en la calle local, que es donde los ponen: en la vía de paso no, y menos aún donde ya hay uno de
  // verdad. La mezcla de formas es la misma que salió del mapa, para que lo sembrado se parezca a lo contado.
  // El paso es corto a propósito. La calle local viene partida en tramos de 80 m de media, y andar() arranca con
  // un desfase de hasta tres cuartos del paso: con uno largo, el tramo corto no llega a sortearse nunca. A 120 m
  // se quedaban fuera 802 km de calle —el 18 %—, y eran justo las cuadras de barrio, que es donde más los hay.
  // A 45 m se cae al 2,7 %. La tasa va dividida en la misma proporción, así que la dosis total no cambia.
  //
  // Y no sólo la clase 0: la calle de barrio no siempre lo es. La Carrera 19D de San Francisco, que lleva cuatro
  // resaltos, es clase 1, y como ella muchas vías de reparto de barrio y de ladera. Pero la clase 1 también lleva
  // la Avenida Calle 68 y la 72, y el ancho no las distingue porque el dato es por calzada: las dos figuran con
  // 3,6 m, igual que la 19D. Se entra sólo donde la celda es de vivienda, descartando los nombres de vía de paso,
  // y a poco más de media tasa, porque por una calle de reparto pasa más gente y hay menos resaltos que en la
  // cuadra de adentro.
  const reparto=clase===1&&(uso===usos.barrio||uso===usos.ladera)&&!AVENIDA.test(nombre||'')
  if((!clase||reparto)&&w>=3.5)andar(r,45,13,(x,z,u,v)=>{
   if(!sale(x,z,13,uso.resaltos*(reparto?.55:1))||nueva?.(x,z)||losas?.(nombre,x,z))return
   for(const q of reales)if(hypot(q.x-x,q.z-z)<60)return
   // Vienen en serie de verdad, pero a media cuadra de distancia, no pegados: dos a quince metros se leerían
   // como un error. Basta mirar los de esta cuadra, que son tres o cuatro, porque es donde se juntan.
   for(const q of sembrados)if(hypot(q[0]-x,q[1]-z)<30)return
   sembrados.push([x,z])
   const t=azar(hash(x,z,14))()
   lista.push({que:'resalto',inferido:1,x,z,u,v,w,forma:t<.65?0:t<.91?3:t<.97?2:1,semilla:hash(x,z,15)})
  })
 }
 for(const r of bordes){
  if(r.length<2)continue
  andar(r,16,6,(x,z,u,v)=>{if(sale(x,z,6,uso.bolsas))lista.push({que:'bolsas',x,z,u,v,semilla:hash(x,z,7),predios,monton:uso.monton})})
  andar(r,90,8,(x,z,u,v)=>{if(sale(x,z,8,uso.obras))lista.push({que:'obra',x,z,u,v,semilla:hash(x,z,9)})})
 }
  for(const q of lista)q.estado=0
 return lista
}

// ---------------------------------------------------------------------------
// ¿Cabe? 1 sí, 2 no, 0 todavía no se sabe porque falta cargar algo alrededor.
function lejosDeCruce(q,entorno,margen){
 for(const d of entorno)for(const [cm,,,r,,,nivel] of d[0]){
  if(nivel)continue
  const w=cm*.01+margen
  for(let i=1;i<r.length;i++){
   const [x,z]=r[i-1],dx=r[i][0]-x,dz=r[i][1]-z
   if(min(x,x+dx)-w>q.x||max(x,x+dx)+w<q.x||min(z,z+dz)-w>q.z||max(z,z+dz)+w<q.z)continue
   const l=hypot(dx,dz)||1
   if(abs(dx*q.u+dz*q.v)/l>.9)continue
   const t=max(0,min(1,((q.x-x)*dx+(q.z-z)*dz)/(l*l)))
   if(hypot(q.x-x-t*dx,q.z-z-t*dz)<w)return false
  }
 }
 // Cebras, paraderos y semáforos del inventario.
 for(const d of entorno){
  for(const [x,z,,w] of d[7]??[])if(hypot(q.x-x,q.z-z)<w+margen*.5)return false
  for(const [t,x,z] of d[5]??[])if(hypot(q.x-x,q.z-z)<(t===2?7:3))return false
 }
 return true
}
// Dónde sacan la basura en estos 14 m de andén: junto a un poste o en la línea entre dos casas, donde nunca hay puerta ni
// garaje. Mejor en la esquina y donde no se parquea, para que se vea desde el carril. Devuelve los sitios, el mejor primero.
function rincones(q,entorno){
 const l=[],largo=q.largo*.5,mirar=(a,b,poste)=>{
  const dx=a-q.x,dz=b-q.z
  if(dx>16||dx<-16||dz>16||dz<-16)return
  const s=dx*q.u+dz*q.v,f=dz*q.u-dx*q.v
  if(poste?f<.3||f>1.3:f<.8||f>8)return
  for(const o of poste?[s-largo-.3,s+largo+.3]:[s]){
   if(abs(o)>6.6)continue
   const x=q.x+q.u*o,z=q.z+q.v*o
   l.push([abs(o)*.03+(poste?-.4:f*.04)-(lejosDeCruce({x,z,u:q.u,v:q.v},entorno,8)?0:.5)+(tapan.some(([X,Z])=>abs((X-x)*q.u+(Z-z)*q.v)<2.5+largo*.6)?1.6:0),x,z])
  }
 }
 const tapan=estacionados(entorno,q.x,q.z,11).filter(([x,z])=>{const f=(z-q.z)*q.u-(x-q.x)*q.v;return f<0&&f>-2.4&&lejosDeCruce({x,z,u:q.u,v:q.v},entorno,5.1)})
 for(const p of q.predios)for(const [a,b] of p[3])mirar(a,b,false)
 for(const g of scene.children){const lista=g.userData.postes;if(lista)for(const [a,b] of lista)mirar(a,b,true)}
 return l.sort((a,b)=>a[0]-b[0])
}
const cicla=(x,z,u,v)=>carrilParalelo(x,z,u,v)||carrilParalelo(x,z,-v,u)
const impide=(x,z,u,v,r)=>invasionTM(x,z,r)||hueco94(x,z)||excavado(x,z,r)||cicla(x,z,u,v)||offsetPuente(x,z,Math.atan2(u,-v),NaN)>.13
function enCalzada(q,l,a){
 for(const s of [-1,0,1])for(const t of [-1,1]){
  const X=q.x+(s*l*q.u-t*a*q.v)*.5,Z=q.z+(s*l*q.v+t*a*q.u)*.5
  if(calleCercana(X,Z)[0]>-.12||impide(X,Z,q.u,q.v,1))return false
 }
 return true
}
// Hay que esperar los accesos de las cuadras de al lado: salen al armarlas con todo el detalle.
const nombres=new Map()
function detallada(x,z){
 const id='Sector '+floor((x+128)/256)+'_'+floor((z+243)/256)
 let g=nombres.get(id)
 if(g?.parent!==scene){g=scene.children.find(o=>o.userData.sectorEstatico&&o.name===id+' · 2');if(g)nombres.set(id,g);else nombres.delete(id)}
 return !!g
}
function enZonaDura(entorno,x,z){
 for(const d of entorno)for(const [t,r] of d[2]){
  if(t<3||t>5)continue
  let si=false
  for(let i=0,j=r.length-1;i<r.length;j=i++)if((r[i][1]>z)!==(r[j][1]>z)&&x<(r[j][0]-r[i][0])*(z-r[i][1])/(r[j][1]-r[i][1])+r[i][0])si=!si
  if(si)return true
 }
 return false
}
// Una obra tampoco va en el camino de una entrada que quede más adentro.
function accesoEnfrente(x,z){
 for(const g of scene.children)for(const [a,d,u,v,w] of g.userData.accesos??[]){
  if(abs(a-x)>24||abs(d-z)>24)continue
  const s=(x-a)*u+(z-d)*v,f=(x-a)*v-(z-d)*u
  if(abs(s)<w+4.6&&f>-1&&f<18)return true
 }
 return false
}
export function evaluar(q,entorno){
 if(bloqueo(q.x,q.z,14,null,false)===2)return 0
 if(q.que==='hueco'||q.que==='parche'){
  const s=azar(q.semilla)
  // l: ancho de lo roto. De un plato a una llanta entera; los grandes, donde la vía está mala.
  if(q.que==='parche'){q.l=1.4+1.8*s();q.a=1.1+1.1*s()}
  else q.l=q.a=.45+(q.mala?1.15:.85)*s()**(q.mala?1:1.7)
  return enCalzada(q,q.l+(q.mala?3.2:1.6),q.a+(q.mala?1.5:1))&&lejosDeCruce(q,entorno,6)?1:2
 }
 if(q.que==='resalto'){
  // Viene del sitio real y ya pegado al eje de la calle, así que no hay nada que sortear: lo único que se confirma
  // es que ahí siga habiendo calzada en el juego. Una calle que aquí se trazó distinta, o que quedó bajo un
  // conjunto, dejaría el resalto sobre el andén. No se mira si algo lo tapa: un carro parqueado encima no le
  // quita a la calle el policía acostado.
  const l=FORMAS[q.forma].largo*.5,medio=q.w*.3
  for(const t of [-1,0,1])for(const e of [-1,1]){
   const X=q.x+t*l*q.u-e*medio*q.v,Z=q.z+t*l*q.v+e*medio*q.u
   if(calleCercana(X,Z)[0]>-.12)return 2
  }
  // El ancho de OSM es el de la vía en el mapa, que en una calzada de tres carriles se queda corto: el resalto
  // salía tapando dos. Se mide de sardinel a sardinel, como la zanja, y se cruza casi entera. Casi, no entera:
  // en Bogotá el policía acostado deja un palmo a cada lado, que es por donde se arriman las motos.
  let i=0,d=0
  while(i<9&&calleCercana(q.x-q.v*(i+.25),q.z+q.u*(i+.25))[0]<-.1)i+=.25
  while(d<9&&calleCercana(q.x+q.v*(d+.25),q.z-q.u*(d+.25))[0]<-.1)d+=.25
  // El de verdad está donde está, aunque quede cerca de una esquina. El sembrado no: ahí no los ponen, y encima
  // se vería como un error. Por eso sólo al inventado se le exige separarse de cruces, cebras y semáforos.
  if(q.inferido&&!lejosDeCruce(q,entorno,7))return 2
  if(i+d>=2.5&&i<9&&d<9){
   // Queda centrado en la calzada de verdad, no en el eje que traía.
   q.x-=q.v*(i-d)/2;q.z+=q.u*(i-d)/2;q.ancho=(i+d)*.88
  }else q.ancho=q.w+.5
  return 1
 }
 if(q.que==='zanja'){
  // De sardinel a sardinel: se mide el ancho libre de verdad.
  let a=0,b=0
  while(a<6&&calleCercana(q.x-q.v*(a+.2),q.z+q.u*(a+.2))[0]<-.1)a+=.2
  while(b<6&&calleCercana(q.x+q.v*(b+.2),q.z-q.u*(b+.2))[0]<-.1)b+=.2
  if(a+b<3.6||a>5.8||b>5.8||!lejosDeCruce(q,entorno,9))return 2
  q.x-=q.v*(a-b)/2;q.z+=q.u*(a-b)/2;q.l=a+b
  for(let t=-.5;t<=.5;t+=.125)if(impide(q.x-q.v*t*q.l,q.z+q.u*t*q.l,q.u,q.v,.6))return 2
  return 1
 }
 if(q.que==='bolsas'){
  if(![[-9,-9],[9,-9],[-9,9],[9,9]].every(([a,b])=>detallada(q.x+a,q.z+b)))return 0
  const s=azar(q.semilla),[a,b]=q.monton
  q.cuantas=a+floor(s()*(b-a+1));q.largo=.44*max(2,Math.ceil(q.cuantas*.34))+.25
  // Donde el andén es angosto, una sola hilera pegada al sardinel; si ni así queda paso, ahí no va.
  for(const angosto of [false,true]){
   if(angosto){q.angosto=true;q.cuantas=min(6,q.cuantas);q.largo=.40*Math.ceil(q.cuantas*.6)+.25}
   let n=0
   for(const [,x,z] of rincones(q,entorno)){if(enAnden(q,x,z,entorno)===1){q.predios=null;return 1}if(++n>11)break}
  }
  q.predios=null
  return 2
 }
 return enAnden(q,q.x,q.z,entorno)
}
// Del sardinel al centro del montón. Sus dos hileras van de unos 20 cm a poco más de un metro: nada sale a la calzada.
const MONTON=.64,HILERA=.38
function enAnden(q,x0,z0,entorno){
 // Lo del andén: arrimar al sardinel de verdad, con la normal hacia adentro.
 const e=.5,d=calleCercana(x0,z0)[0],nx=calleCercana(x0+e,z0)[0]-calleCercana(x0-e,z0)[0],nz=calleCercana(x0,z0+e)[0]-calleCercana(x0,z0-e)[0],l=hypot(nx,nz)
 if(l<.4||abs(d)>2)return 2
 const X=nx/l,Z=nz/l,u=Z,v=-X,obra=q.que==='obra'
 const fondo=obra?3.55:q.angosto?HILERA:MONTON,medio=obra?2.7:q.largo*.5
 const x=x0+X*(fondo-d),z=z0+Z*(fondo-d)
 if(!detallada(x,z)||obra&&![[-18,-18],[18,-18],[-18,18],[18,18]].every(([a,b])=>detallada(x+a,z+b)))return 0
 if(!lejosDeCruce({x,z,u,v},entorno,obra?7:2.6))return 2
 // El sardinel sigue derecho a lado y lado y hay andén detrás: ni esquina, ni rampa, ni separador.
 for(const s of [-1,-.5,0,.5,1]){
  const A=x+u*s*(medio+(obra?1:.9)),B=z+v*s*(medio+(obra?1:.9)),f=calleCercana(A,B)[0]
  if(abs(f-fondo)>.16||calleCercana(A+X*1.7,B+Z*1.7)[0]<fondo+1.4)return 2
 }
 for(const s of [-1,-.5,0,.5,1])for(const t of obra?[-.75,0,.75]:[0]){
  const A=x+u*s*medio+X*t,B=z+v*s*medio+Z*t
  // Una ciclorruta que cruza el andén baja el sardinel hasta dos metros a cada lado.
  if(!obra&&impide(x+u*s*(medio+1.6),z+v*s*(medio+1.6),u,v,.4))return 2
  if(bloqueo(A,B,obra?.4:.24,null,false)||impide(A,B,u,v,obra?1:.4)||frenteAcceso(A,B)||enJardin(entorno,A,B))return 2
 }
 // Entre el montón y la pared queda por dónde pasar: 80 cm libres, o 65 junto a una hilera.
 if(!obra){
  const [t,r]=q.angosto?[.59,.32]:[.9,.4]
  for(const s of [-1,0,1])if(bloqueo(x+u*s*medio+X*t,z+v*s*medio+Z*t,r,null,false))return 2
 }
 // La obra va donde no hay casa detrás: así no le tapa la puerta a nadie.
 if(obra&&(cercaDePuesto(entorno,x,z,14)||accesoEnfrente(x,z)))return 2
 // Ni sobre una cancha, una plaza o un espejo de agua: sólo andén, pasto o tierra.
 if(obra)for(const s of [-1,0,1])if(enZonaDura(entorno,x+u*s*2.7+X*.7,z+v*s*2.7+Z*.7))return 2
 if(obra)for(const s of [-1,0,1])for(const t of [1.5,3,4.5])if(bloqueo(x+u*s*medio+X*t,z+v*s*medio+Z*t,.4,null,false))return 2
 Object.assign(q,{x,z,u,v,nx:X,nz:Z})
 return 1
}

// ---------------------------------------------------------------------------
// Piezas de cada sitio: cada una ocupa un bloque.
// Lo de un sitio, [triángulos, escribir]. Un bloque aguanta un hueco con dos hijos.
function piezas(q){
 const de=q.de??q,s=azar(de.semilla),{x,z,u,v}=de
 if(q.que==='hueco'){
  // Lo roto ocupa algo más de la mitad del recuadro; el resto es polvo y piedra suelta.
  const luz=q.tono*(.88+.22*s()),clases=['huecoA','huecoB','huecoA','huecoB','charco'],l=[[x,z,q.l,3]],g=[]
  const hijos=q.mala?1+floor(s()*3.6):s()<.4?1:0
  for(let i=0;i<hijos;i++){const o=(i%2?-1:1)*(q.l*.5+.35+1*s()),t=(s()-.5)*1.5;l.push([x+u*o-v*t,z+v*o+u*t,.26+.5*s()*(q.mala?1.2:.7),2])}
  const datos=l.map(([X,Z,D,m],i)=>{const a=s()*2*PI,k=.78+.4*s();return [clases[floor(s()*5)],X,Z,cos(a),sin(a),D/.56,D/.56*k,m,m,PISO.calle+i*.001,luz]})
  for(let i=0;i<datos.length;i+=3){const t=datos.slice(i,i+3);g.push([t.reduce((n,d)=>n+2*d[7]*d[8],0),()=>{tinte(0xffffff);for(const d of t)calca(...d)}])}
  return g
 }
 if(q.que==='resalto')return [[LARGO_R*ANCHO_R*2,()=>lomoResalto(q)]]
 if(q.que==='parche'){const g=(s()-.5)*.09,luz=.8+.5*s();return [[18,()=>{tinte(0xffffff);calca('parche',x,z,u*cos(g)-v*sin(g),v*cos(g)+u*sin(g),q.l,q.a,3,3,PISO.calle-.004,luz)}]]}
 if(q.que==='zanja'){const luz=.55+.4*s(),a=.62+.3*s();return [[44,()=>{tinte(0xffffff);calca('zanja',x,z,-v,u,q.l,a,11,2,PISO.calle-.006,luz)}]]}
 if(q.que==='bolsas'||q.que==='resto'){
  // Dos hileras contra el sardinel y otras encima. De lejos basta la mitad, la que hace el bulto; el resto llega al acercarse.
  const n=de.cuantas,uno=de.angosto,f=uno?Math.ceil(n*.6):max(2,Math.ceil(n*.34)),paso=uno?.40:.44,g=[],resto=[],E=(a,b)=>[x+u*a+de.nx*b,z+v*a+de.nz*b]
  g.push([4,()=>{tinte(0xffffff);calca('mancha',...E(0,uno?.08:.02),u,v,de.largo+.7,uno?.6:.84,2,1,PISO.anden+.007)}])
  for(let i=0;i<n;i++){
   const fila=i<f?0:i<2*f&&!uno?1:2,k=i%f,arriba=fila===2,t=(k-(f-1)/2+(fila===1?.32:arriba?.5:0))*paso,r=uno?.16+.05*s():arriba?.19+.06*s():.19+.11*s()
   const [X,Z]=E(t+.08*(s()-.5),(arriba||uno?.02:fila?.15:-.15)+.06*(s()-.5)),a=s()*6.28,m=floor(s()*1e9),color=bolsas[floor(s()*bolsas.length)],h=arriba?.25+.07*s():-.03
   ;(n>4&&i%2?resto:g).push([42,()=>bolsa(X,altura(X,Z)+PISO.anden+h,Z,r,a,azar(m),color)])
  }
  const caja=(o,b,h,a)=>{const [X,Z]=E(o,b);resto.push([10,()=>prisma('carton',0xb3a797,X,altura(X,Z)+PISO.anden-.02,Z,u*cos(a)-v*sin(a),v*cos(a)+u*sin(a),.46,h,.34)])}
  if(s()<.55)caja(de.largo*.5+.22,-.08,.24+.2*s(),s()-.5)
  // Un cartón desarmado en el piso.
  if(n>4&&s()<.5)caja(-de.largo*.5-.3,.1,.045,s()*3)
  return q.que==='resto'?resto:g
 }
 // Obra: cerco de 5 por 1,3 m con la tierra adentro, dos conos y una barrera del lado de la calle.
 const E=(a,b)=>[x+u*a+q.nx*b,z+v*a+q.nz*b],g=[],esquinas=[[-2.5,-.62],[0,-.62],[2.5,-.62],[2.5,.62],[0,.62],[-2.5,.62]]
 for(let i=0;i<6;i++){
  const A=esquinas[i],B=esquinas[(i+1)%6],[a,b]=E(...A),[p,r]=E(...B),k=floor(s()*1e9),h=i===2?[u,v]:i===5?[-u,-v]:i<2?[-q.nx,-q.nz]:[q.nx,q.nz]
  g.push([24,()=>pano(a,b,p,r,...h,azar(k))])
 }
 const m=floor(s()*1e9),[mx,mz]=E(-.5,0),[bx,bz]=E(3.15,-.1),[cx,cz]=E(-2.95,-.5),[dx,dz]=E(3.95,.3)
 g.push([30,()=>monton(mx,mz,u,v,3.6,1.1,.86,azar(m))])
 g.push([10,()=>prisma('barrera',0xffffff,bx,altura(bx,bz)+PISO.fondo,bz,q.nx,q.nz,1.05,.82,.36,.72)])
 g.push([40,()=>cono(cx,altura(cx,cz)+PISO.fondo,cz,0)]);g.push([40,()=>cono(dx,altura(dx,dz)+PISO.fondo,dz,1)])
 return g
}

// ---------------------------------------------------------------------------
// Dónde hay un hueco, para quien lo siente al volante (suspension.js). Sólo los que están dibujados: los de menos de
// ALCANCE metros, que son los únicos por donde el jugador puede ir pasando. La lista se rehace cuando cambia lo
// dibujado, no en cada cuadro, y los hijos de un hueco malo no cuentan: el golpe lo da el roto del medio.
const huecos=[]
export function huecoEn(x,z,margen=0){
 for(const q of huecos){
  const r=q.l*.5+margen,dx=x-q.x,dz=z-q.z
  if(dx*dx+dz*dz<r*r)return q
 }
 return null
}

// ---------------------------------------------------------------------------
const resaltos=[]
// Caja que encierra todo lo dibujado, para salir en cuatro comparaciones. ubicarAuto() pregunta por esto cuatro
// veces por vehículo y en cada cuadro, con todo el tráfico a la vez: casi siempre la respuesta es que no hay nada.
let cajaX0=Infinity,cajaX1=-Infinity,cajaZ0=Infinity,cajaZ1=-Infinity
function encerrarResaltos(){
 cajaX0=cajaZ0=Infinity;cajaX1=cajaZ1=-Infinity
 for(const q of resaltos){
  const r=(FORMAS[q.forma].largo+(q.ancho??q.w+.5))*.5
  cajaX0=min(cajaX0,q.x-r);cajaX1=max(cajaX1,q.x+r)
  cajaZ0=min(cajaZ0,q.z-r);cajaZ1=max(cajaZ1,q.z+r)
 }
}
// Cuánto levanta el suelo el resalto en un punto, con el mismo perfil que se dibuja: la rueda pisa exactamente lo
// que se ve. Esto es rasante, no suspensión. Sólo depende de dónde está el punto, así que se le puede preguntar
// desde ubicarAuto() sin realimentar nada.
export function alturaResalto(x,z){
 if(x<cajaX0||x>cajaX1||z<cajaZ0||z>cajaZ1)return 0
 for(const q of resaltos){
  const dx=x-q.x,dz=z-q.z,f=FORMAS[q.forma],m=f.largo*.5
  const a=dx*q.u+dz*q.v
  if(a<=-m||a>=m)continue
  const b=dx*q.v-dz*q.u
  if(abs(b)>(q.ancho??q.w+.5)*.5)continue
  return f.alto*perfilResalto(q.forma,a/f.largo+.5)
 }
 return 0
}
// Un resalto cruza la calle de lado a lado: no basta con la distancia al centro como en un hueco. Se mira cuánto
// falta a lo largo de la marcha —ahí es donde golpea— y si la rueda va por dentro de la calzada.
export function resaltoEn(x,z,margen=0){
 for(const q of resaltos){
  const dx=x-q.x,dz=z-q.z,a=dx*q.u+dz*q.v,b=dx*q.v-dz*q.u
  if(abs(a)<FORMAS[q.forma].largo*.5+margen&&abs(b)<(q.ancho??q.w+.5)*.5)return q
 }
 return null
}
export function calleViva({altura:a}){
 altura=a;armar()
 const puestos=new Map(),libres=[],cola=[],sucios=new Set(),sinCerco=new Set()
 for(let i=BLOQUES-1;i>=0;i--)libres.push(i)
 let cx=Infinity,cz=Infinity,previo=null,porVer=[],nuevas=[],falta=false,espera=0,costo=0
 // El archivo de resaltos llega después del arranque: las cuadras que se calcularon sin él se rehacen una vez.
 alLlegarResaltos(()=>{porCuadra=new WeakMap();previo=null;cx=Infinity})
 cargarResaltos()
 function quitar(q){
  const e=puestos.get(q)
  if(!e)return
  e.bloques.forEach((b,i)=>{if(i<e.escritos){abrir(b);cerrar(b);sucios.add(b)}libres.push(b)})
  e.quitarSolido?.();sinCerco.delete(e)
  e.bloques=null;puestos.delete(q)
 }
 function escoger(p){
  const cerca=[]
  for(const d of previo)for(const q of sitios(d)){
   if(q.estado!==1)continue
   const e=hypot(q.x-p.x,q.z-p.z)
   if(e<ALCANCE+(puestos.has(q)?8:0)){q.d=e;cerca.push(q)}
   if(q.que!=='bolsas')continue
   const r=q.resto??={que:'resto',de:q,x:q.x,z:q.z}
   if(e<ALCANCE*.45+(puestos.has(r)?6:0)){r.d=e+.01;cerca.push(r)}
  }
  cerca.sort((a,b)=>a.d-b.d)
  // Al llenarse, lo más lejano se queda por fuera.
  let cupo=BLOQUES,caras=TRIANGULOS;const quedan=new Set()
  for(const q of cerca){
   if(!q.n){const g=piezas(q);q.n=g.length;q.t=g.reduce((n,e)=>n+e[0],0);if(!q.n)continue}
   if((cupo-=q.n)<0||(caras-=q.t)<0)break
   quedan.add(q)
  }
  for(const q of [...puestos.keys()])if(!quedan.has(q))quitar(q)
  for(const q of quedan)if(!puestos.has(q)){
   const e={q,bloques:[],escritos:0,quitarSolido:null}
   for(let i=0;i<q.n;i++)e.bloques.push(libres.pop())
   puestos.set(q,e);cola.push(e)
   if(q.que==='obra')sinCerco.add(e)
  }
  // Lo que se siente al manejar sale de lo que quedó dibujado.
  huecos.length=0;resaltos.length=0
  for(const q of quedan){
   if(q.que==='hueco')huecos.push(q)
   else if(q.que==='resalto')resaltos.push(q)
  }
  encerrarResaltos()
 }
 function subir(){
  if(!sucios.size)return
  const g=malla.geometry,l=[...sucios].sort((a,b)=>a-b),A=g.attributes
  for(const [q,k] of [[A.position,3*V],[A.normal,4*V],[A.uv,2*V],[A.color.data,4*V],[g.index,3*C]]){
   // Si el cuadro anterior no se dibujó, lo que faltaba por subir sigue en la lista.
   for(let i=0,j;i<l.length;i=j){for(j=i+1;j<l.length&&l[j]===l[j-1]+1;j++);q.addUpdateRange(l[i]*k,(j-i)*k)}
   q.needsUpdate=true
  }
  sucios.clear()
 }
 function escribir(tope){
  let n=0
  while(cola.length&&n<tope){
   const e=cola[0]
   if(!e.bloques){cola.shift();continue}
   const g=e.piezas??=piezas(e.q),b=e.bloques[e.escritos]
   abrir(b);g[e.escritos][1]();cerrar(b);sucios.add(b);n++
   if(++e.escritos===g.length){e.piezas=null;cola.shift()}
  }
 }
 // Quien camina busca otra línea del andén donde hay un montón (vida.js, al trazar su ruta).
 scene.userData.bultos=(x,z,r)=>{
  for(const q of puestos.keys())if(q.que==='bolsas'&&hypot(q.x-x,q.z-z)<4){
   const s=abs((x-q.x)*q.u+(z-q.z)*q.v),f=abs((x-q.x)*q.nx+(z-q.z)*q.nz)
   if(s<q.largo*.5+.1+r&&f<(q.angosto?.24:.42)+r)return true
  }
  return false
 }
 // entorno: los datos de las cuadras a menos de 135 m (ciudad.js). El trabajo va por turnos del planificador.
 function actualizar(p,entorno,now){
  if(!entorno)return
  if(entorno!==previo){previo=entorno;cx=Infinity;nuevas=entorno.filter(d=>!porCuadra.has(d))}
  // Una cuadra por cuadro: sacar sus sitios cuesta menos de un milisegundo.
  if(nuevas.length){const inicio=performance.now();sitios(nuevas.pop());plan.gastar(performance.now()-inicio);if(nuevas.length)return subir()}
  if(hypot(p.x-cx,p.z-cz)>9||falta&&now>espera){
   cx=p.x;cz=p.z;espera=now+1000;falta=false;porVer.length=0
   for(const d of entorno)for(const q of sitios(d))if(!q.estado&&hypot(q.x-p.x,q.z-p.z)<ALCANCE+14)porVer.push(q)
   porVer.sort((a,b)=>hypot(b.x-p.x,b.z-p.z)-hypot(a.x-p.x,a.z-p.z))
   if(!porVer.length)escoger(p)
  }
  if(porVer.length){
   const inicio=performance.now(),turno=plan.turno(.8,.15)
   sueltos.fuera=true
   do{const q=porVer.pop();if(!(q.estado=evaluar(q,entorno)))falta=true}while(porVer.length&&performance.now()-inicio<turno)
   sueltos.fuera=false
   const ms=performance.now()-inicio;plan.gastar(ms);costo=max(costo,ms)
   if(!porVer.length)escoger(p)
  }
  if(cola.length)escribir(10)
  // El cerco de la obra choca. Si el jugador quedó adentro al llegar, espera a que salga.
  if(sinCerco.size)for(const e of sinCerco){
   const {x,z,u,v}=e.q,dx=p.x-x,dz=p.z-z
   if(abs(dx*u+dz*v)>3.2||abs(dx*v-dz*u)>1.3){e.quitarSolido=solidoSuelto(x,z,5.05,1.3,Math.atan2(v,u));sinCerco.delete(e)}
  }
  subir()
 }
 function estado(){
  const cuenta={},lista=[]
  for(const {q} of puestos.values()){if(q.de)continue;cuenta[q.que]=(cuenta[q.que]??0)+1;lista.push([q.que,+q.x.toFixed(1),+q.z.toFixed(1)])}
  let triangulos=0
  for(let i=0;i<I.length;i+=3)if(I[i]!==I[i+1])triangulos++
  return {costo:+costo.toFixed(2),cuenta,lista,bloques:BLOQUES-libres.length,triangulos,bytes:P.byteLength+N.byteLength+U.byteLength+K.byteLength+I.byteLength,pendientes:nuevas.length+porVer.length+cola.length}
 }
 return globalThis.__calleViva={actualizar,estado,malla,mostrar:si=>{malla.visible=si}}
}
