// Vida y mobiliario del centro histórico: palomas en bandada, la llama que
// todavía aparece en la Plaza de Bolívar, oficios del centro (fotógrafo,
// emboladores, estatuas humanas, libreros, artesanos, esmeralderos,
// cuenteros, chicha, estudiantes, policías con vallas), faroles de pared,
// postes peatonales de dos globos, bolardos y firmas de grafiti en los
// zócalos de La Candelaria. Referencia: guia-real.md, 1.8 a 1.10.
//
// Costo: lo fijo de los oficios (sillas, cajones, vallas, puestos) va por el
// constructor de la celda y se funde con el lote 'solid'. Lo repetido va en
// seis InstancedMesh para todo el frente (palomas, llama, faroles de pared,
// postes, bolardos, grafitis), con instancias solo cerca de la cámara. Las
// personas son las Rocketbox de modelosPersonas.js con su clip Idle o Walk.
import {prediosHitos} from './centroHitos.js'
import {prepararOcupacion} from './candelariaTejido.js'
import {altura} from './relieve.js'
import {reemplazosCandelaria} from './candelaria.js'
import {reemplazosOro} from './oro.js'
import {palomas} from './patrimonioCentroDatos.js'
import {palomasPueblos,celdasPalomasPueblos} from './iglesiasPueblosDatos.js'

const {sin,cos,atan2,hypot,min,max,abs,floor,PI,sqrt,round}=Math
const enNavegador=typeof globalThis.document?.createElement==='function'

// ---------------------------------------------------------------------------
// Pisos (m sobre altura(x,z)) acordados con los frentes plaza y chorro.
const PLAZA=.13,SEPTIMA=.21,CHORRO=.19,ANDEN=.315,EJE=.2

// Hash estable: la misma semilla da siempre el mismo farol o grafiti.
function azar(a,b=0){
 let h=Math.imul((a|0)^0x9e3779b9,0x85ebca6b)^Math.imul(b|0,0x27d4eb2f)
 h=Math.imul(h^h>>>15,0x2c1b3c6d);h=Math.imul(h^h>>>12,0x297a2d39)
 return ((h^h>>>15)>>>0)/4294967296
}
const semillaId=id=>Number(BigInt.asIntN(32,BigInt(id)))

// Plaza de Bolívar en el marco de losasPlaza() de candelaria.js: u crece
// del Capitolio (u=0) al Palacio de Justicia (u≈103), w de Liévano (w=0)
// a la Catedral (w≈106).
const plaza=(u,w)=>[1652.8+.0751*u+.997*w,9009.1-.997*u+.0751*w]
// Rumbo para mirar desde (x,z) hacia (X,Z): el modelo mira a +z.
const rumbo=(x,z,X,Z)=>atan2(X-x,Z-z)
// Séptima peatonal: z = s, x por la tabla del eje de septimaPeatonal.js.
const ejeSeptima=[[8185.7,1789.5],[8205,1790.9],[8347.8,1801.1],[8461,1796.2],[8466,1795.9],[8521.9,1786],[8570.2,1781.1],[8717,1770.5],[8742.6,1768.7],[8898.2,1755.2]]
function xSeptima(s){
 let k=1
 while(k+1<ejeSeptima.length&&s>ejeSeptima[k][0])k++
 const a=ejeSeptima[k-1],c=ejeSeptima[k],f=max(0,min(1,(s-a[0])/(c[0]-a[0])))
 return a[1]+(c[1]-a[1])*f
}
const septima=(s,v)=>[xSeptima(s)+v,s]

// ---------------------------------------------------------------------------
// Oficios y personas. Cada puesto: modelo Rocketbox, posición, rumbo, piso,
// pose y, si lleva, el mueble que se dibuja con el constructor de la celda.
// Las poses están definidas en posar().
const puestos=[]
function puesto(modelo,[x,z],a,piso,pose,extra={}){puestos.push({modelo,x,z,a,piso,pose,...extra})}
function hacia([x,z],[X,Z]){return rumbo(x,z,X,Z)}

// Plaza de Bolívar ----------------------------------------------------------
// Llamas: prohibidas como atractivo desde julio de 2025 (guía, 1.10), pero
// todavía aparece alguna por la Carrera 7 y la Calle 11. Una sola, con su
// cuidador. Los maiceros salieron en 2019: no hay.
const llamas=[{p:plaza(86,97),a:hacia(plaza(86,97),plaza(85,89)),color:[1,1,1],gira:.4}]
puesto('repartidor01',plaza(87.8,95.4),hacia(plaza(87.8,95.4),plaza(82,92)),PLAZA,'cuidar')
puesto('mujer08',plaza(84.4,96),hacia(plaza(84.4,96),plaza(81,91.6)),PLAZA,'posar')
puesto('hombre20',plaza(81,91.6),hacia(plaza(81,91.6),plaza(84.6,96)),PLAZA,'celular')
// Fotógrafo de plaza junto a la estatua, con su cámara sobre trípode, y una
// pareja posando con Bolívar detrás.
puesto('hombre03',plaza(42.2,48.6),hacia(plaza(42.2,48.6),plaza(32,47)),PLAZA,'fotografo',{mueble:'camara',m:plaza(41.2,47.4),ma:hacia(plaza(41.2,47.4),plaza(37,47))})
puesto('mujer05',plaza(37.6,46.3),hacia(plaza(37.6,46.3),plaza(41.2,47.4)),PLAZA,'posar')
puesto('oficina06',plaza(37.7,48.1),hacia(plaza(37.7,48.1),plaza(41.2,47.4)),PLAZA,'pie')
// Turistas alimentando palomas con su propia bolsita.
puesto('mujer04',plaza(46,55.6),hacia(plaza(46,55.6),plaza(42,52)),PLAZA,'alimentar')
puesto('hombre07',plaza(46.8,54),hacia(plaza(46.8,54),plaza(42,52)),PLAZA,'celular')
puesto('mujer14',plaza(63,73.4),hacia(plaza(63,73.4),plaza(60,70)),PLAZA,'alimentar')
puesto('mujer08',plaza(61.8,74.2),hacia(plaza(61.8,74.2),plaza(60,70)),PLAZA,'alimentar')
// Grupo de turistas frente al Capitolio.
for(const [u,w,m,pose] of [[18,40,'oficinaf04','pie'],[17.2,42.2,'hombre12','celular'],[19.4,43.4,'mujer09','pie'],[18.8,38.4,'oficina06','pie']])
 puesto(m,plaza(u,w),hacia(plaza(u,w),plaza(2,45)),PLAZA,pose)
// Emboladores junto a la Séptima, esquina de la Calle 11 (frente a la Catedral).
for(const [u,w,emb,cli] of [[95.5,97.5,'hombre05','oficina05'],[90.5,99,'repartidor01','hombre03']]){
 const silla=plaza(u,w),giro=-PI/2+.075 // la silla mira al occidente, hacia la plaza
 const f=[sin(giro),cos(giro)]
 puesto(cli,silla,giro,PLAZA,'cliente',{mueble:'silla',m:silla,ma:giro})
 const e=[silla[0]+f[0]*.98,silla[1]+f[1]*.98]
 puesto(emb,e,giro+PI,PLAZA,'embolar',{mueble:'cajon',m:[silla[0]+f[0]*.58,silla[1]+f[1]*.58],ma:giro})
}
// Seguridad: vallas y policías frente al Capitolio y al Palacio de Justicia.
const vallas=[
 [plaza(2.2,18),plaza(2.2,84)],
 [plaza(101.5,33),plaza(101.5,71)],
 // Casa de Nariño, sobre la Calle 7 (Plaza de Armas).
 [[1672,9246],[1718,9246]]
]
for(const [u,w] of [[4,22],[4.2,52],[3.8,80]])puesto('policia01',plaza(u,w),PI*.97,PLAZA,'guardia')
for(const [u,w] of [[99.5,30],[99.2,74]])puesto('policia01',plaza(u,w),0,PLAZA,'guardia')
for(const x of [1668.5,1695,1721.5])puesto('policia01',[x,9243.5],PI,ANDEN,'guardia')

// Parque Santander: emboladores en el costado de la Séptima.
for(const [z,emb,cli] of [[8382,'hombre05','hombre07'],[8391,'obrero01','oficina06'],[8400,'hombre12','mujer09']]){
 const silla=[1812.2,z],giro=-PI/2,e=[silla[0]-.98,z]
 puesto(cli,silla,giro,SEPTIMA,'cliente',{mueble:'silla',m:silla,ma:giro})
 puesto(emb,e,giro+PI,SEPTIMA,'embolar',{mueble:'cajon',m:[silla[0]-.58,z],ma:giro})
}

// Carrera Séptima peatonal: estatuas humanas, caricaturista, libreros y
// tapetes de artesanías.
puesto('hombre07',septima(8628,4.3),PI,SEPTIMA,'estatua',{tinte:[.86,.69,.3],alto:.62,mueble:'pedestal',m:septima(8628,4.3),ma:PI})
puesto('mujer11',septima(8772,-3.9),0,SEPTIMA,'estatua2',{tinte:[.78,.8,.84],alto:.62,mueble:'pedestal',m:septima(8772,-3.9),ma:0})
puesto('hombre12',septima(8702,-5.6),PI/2,SEPTIMA,'pintar',{mueble:'caballete',m:septima(8702,-4.8),ma:-PI/2})
puesto('mujer07',septima(8702,-3.3),-PI/2,SEPTIMA,'sentado',{mueble:'banquito',m:septima(8702,-3.3),ma:-PI/2})
for(const [s,v,m,a] of [[8598,-6.2,'hombre05',PI/2],[8826,-6.4,'hombre03',PI/2],[8560,10.4,'repartidor01',-PI/2]]){
 const dentro=a>0?1:-1
 puesto(m,septima(s,v),a,SEPTIMA,'sentado',{alto:.44,mueble:'libros',m:septima(s,v+dentro*1.6),ma:a})
}
for(const [s,v,m] of [[8745,9.8,'mujer11'],[8878,9.4,'mujer68']])
 puesto(m,septima(s,v),-PI/2,SEPTIMA,'sentado',{alto:.3,mueble:'tapete',m:septima(s,v-1.4),ma:-PI/2})

// Al norte de la Jiménez (Calle 13 a 17): estatua humana y libreros.
puesto('hombre20',septima(8318,-5.2),PI/2,SEPTIMA,'estatua',{tinte:[.74,.76,.8],mueble:'pedestal',m:septima(8318,-5.2),ma:PI/2})
puesto('hombre17',septima(8420,6.4),-PI/2,SEPTIMA,'sentado',{mueble:'libros',m:septima(8420,4.8),ma:-PI/2})
puesto('mujer09',septima(8262,-7),PI/2,SEPTIMA,'sentado',{mueble:'tapete',m:septima(8262,-5.6),ma:PI/2})

// Esmeralderos en corrillo: Jiménez con Séptima y Plazoleta del Rosario.
function corrillo(c,modelos,r,piso){
 modelos.forEach((m,i)=>{
  const g=i*2*PI/modelos.length+.4,p=[c[0]+sin(g)*r*(1+.12*(i%2)),c[1]+cos(g)*r]
  puesto(m,p,hacia(p,c)+(i%3-1)*.25,piso,i%2?'charla':i%3?'pie':'cruzados')
 })
}
// En el andén sur del Eje Ambiental, de la Séptima hacia la Carrera 6.
corrillo([1816,8511.5],['hombre07','oficina05','hombre03','hombre05','oficina06'],1.05,EJE)
corrillo([1842,8512.5],['hombre03','hombre07','oficina05','hombre17'],.95,EJE)
// Estudiantes del Rosario, en la esquina de la Carrera 6.
corrillo([1866,8511],['mujer04','hombre20','mujer08'],.8,EJE)

// Avenida Jiménez, de la Sexta a Las Aguas: quienes se sientan en el brocal de las albercas, la vendedora de flores y
// los estudiantes. El brocal queda a unos 45 cm del adoquín.
for(const [x,z,X,Z,m,pose] of [[2158.6,8402.6,2160,8405.6,'obrero01','sentado'],[2160.4,8401.7,2162,8404.8,'hombre05','sentado'],[2163.2,8400.3,2165,8403.4,'mujer09','sentado'],
 [2036.2,8475.1,2035.4,8472,'hombre17','sentado'],[2038.4,8474.5,2037.6,8471.5,'mujer04','sentado']])puesto(m,[x,z],hacia([x,z],[X,Z]),EJE,pose,{alto:.44})
puesto('mujer68',[2256.8,8341.4],hacia([2256.8,8341.4],[2262,8347]),EJE,'pie',{mueble:'tapete',m:[2258.2,8343],ma:hacia([2256.8,8341.4],[2262,8347])})
puesto('hombre05',[1989.5,8489.6],PI*.95,EJE,'sentado',{mueble:'libros',m:[1990,8488],ma:PI*.95})
corrillo([2207,8323],['mujer08','hombre20','mujer04','hombre04'],.95,EJE)
corrillo([2345.5,8069.5],['hombre04','mujer08','hombre20'],.85,EJE)
corrillo([1885,8532],['hombre20','mujer04','hombre04'],.85,EJE)
// De la Décima a la Octava: vendedores de libros y de morrales en el andén ancho, junto a las palmas.
puesto('hombre03',[1526,8549.5],PI*.12,EJE,'sentado',{alto:.44,mueble:'libros',m:[1526.6,8551],ma:PI*.12})
puesto('mujer07',[1500.5,8565.5],PI*.12,EJE,'sentado',{alto:.3,mueble:'tapete',m:[1501,8566.9],ma:PI*.12})
puesto('hombre17',[1652,8472.5],PI*.9,EJE,'sentado',{alto:.44,mueble:'libros',m:[1652.5,8471],ma:PI*.9})
// San Victorino: ropa y cacharros tendidos en el piso, con quien los cuida.
for(const [x,z,m,a,t] of [[1234,8692,'mujer68',1.3,'tapete'],[1246,8722,'hombre05',.2,'libros'],[1270,8693,'mujer07',PI,'tapete'],[1284,8718,'hombre17',-1.4,'tapete'],[1300,8700,'mujer11',-PI/2,'libros']])
 puesto(m,[x,z],a,EJE,'sentado',{alto:.3,mueble:t,m:[x+sin(a)*1.5,z+cos(a)*1.5],ma:a})
corrillo([1262,8697],['hombre03','hombre07','obrero01','hombre05'],1,EJE)
puesto('mujer11',[1240,8702],1.2,EJE,'alimentar')
corrillo([1307,8697],['hombre07','obrero01','mujer07'],.9,EJE)
corrillo([1734,8474],['oficina05','hombre07','oficina06'],.9,EJE)
{ // embolador de la plazoleta del Rosario
 const silla=[1857.6,8528.4],giro=PI/2
 puesto('oficina05',silla,giro,EJE,'cliente',{mueble:'silla',m:silla,ma:giro})
 puesto('hombre12',[silla[0]+.98,silla[1]],giro+PI,EJE,'embolar',{mueble:'cajon',m:[silla[0]+.58,silla[1]],ma:giro})
}

// Chorro de Quevedo: cuentero con su corro y la mesita de chicha (zona libre
// acordada con el frente chorro: lóbulo sur de la plazoleta).
puesto('hombre12',[2370.2,8738.6],PI,CHORRO,'cuentero')
for(const [x,z,m,pose] of [[2368,8742.2,'hombre20','sentadoPiso'],[2370.4,8742.9,'mujer04','sentadoPiso'],[2372.7,8742.1,'mujer08','sentadoPiso'],[2373.6,8740.1,'hombre17','pie'],[2366.6,8740.4,'mujer14','pie']])
 puesto(m,[x,z],hacia([x,z],[2370.2,8738.6]),CHORRO,pose)
puesto('mujer68',[2375.4,8745.6],-PI*.75,CHORRO,'pie',{mueble:'chicha',m:[2374.6,8744.9],ma:-PI*.75})
// Bisutería en el piso en la franja norte de la plazoleta.
puesto('mujer07',[2377.5,8713.2],0,CHORRO,'sentado',{mueble:'tapete',m:[2377.5,8714.6],ma:0})
// Estudiantes subiendo por la Calle 12C hacia las universidades del oriente.
corrillo([2296,8606.5],['hombre20','mujer08','hombre04'],.8,ANDEN)

// Peatones que cruzan la plaza de un borde a otro (ida y vuelta).
const cruces=[
 [plaza(101,8),plaza(6,60),'hombre17'],[plaza(96,102),plaza(10,24),'mujer07'],
 [plaza(52,2),plaza(48,103),'oficina06'],[plaza(4,96),plaza(88,4),'mujer14'],
 [plaza(97,58),plaza(20,98),'hombre20'],[plaza(30,3),plaza(98,44),'oficinaf01'],
 [plaza(72,104),plaza(26,6),'hombre07'],[plaza(8,10),plaza(80,100),'mujer09']
]
cruces.forEach(([a,b,m],i)=>puestos.push({modelo:m,x:a[0],z:a[1],u:b[0],v:b[1],a:0,piso:PLAZA,pose:'caminar',
 len:hypot(b[0]-a[0],b[1]-a[1]),f:(i*.37)%1,vel:1.18+(i%4)*.07}))

export const oficios=puestos

// ---------------------------------------------------------------------------
// Muebles de los oficios con el constructor de la celda (material 'solid').
// Coordenadas y relativas al terreno, como en monumento.js.
function mueble(b,n,tipo,[x,z],a,piso){
 const c=cos(a),s=sin(a)
 // (l,h,f): lateral, altura, frente (hacia donde mira a).
 const P=(l,h,f)=>[x+l*c+f*s,piso+h,z-l*s+f*c]
 const caja=(l,h,f,w,alto,d,color)=>b.box('solid',color,...P(l,h+alto/2,f),w,alto,d,-a)
 const palo=(a0,a1,r,color,N=5)=>b.rod('solid',color,P(...a0),P(...a1),r,r,N)
 const N=n===2?6:4
 switch(tipo){
 case 'silla':{
  // Silla alta de embolar: asiento a 0,72 m, espaldar y apoyapiés.
  for(const [l,f] of [[-.24,-.2],[.24,-.2],[-.24,.2],[.24,.2]])palo([l,0,f],[l,.72,f],.025,'#4a2f20')
  caja(0,.7,0,.54,.06,.46,'#6d4128')
  caja(0,.73,-.22,.54,.5,.05,'#6d4128')
  caja(0,.3,.42,.36,.05,.22,'#3d2a1d')
  palo([-.15,.05,.24],[-.15,.3,.48],.02,'#3d2a1d');palo([.15,.05,.24],[.15,.3,.48],.02,'#3d2a1d')
  break}
 case 'cajon':{
  // Cajón del embolador con apoyapié y la banquita baja.
  caja(0,0,0,.38,.26,.28,'#5a3a26')
  caja(0,.26,0,.12,.07,.26,'#2a1d15')
  if(n){caja(-.12,.26,-.06,.05,.06,.05,'#c58a2c');caja(.12,.26,-.06,.05,.06,.05,'#3a2a20')}
  caja(0,0,.42,.34,.24,.3,'#6b4a2e')
  break}
 case 'camara':{
  // Cámara minutera de cajón sobre trípode, con el paño negro.
  for(const g of [0,2.1,4.2])palo([.32*cos(g),0,.32*sin(g)],[0,1.2,0],.015,'#5a4330')
  caja(0,1.18,0,.36,.34,.42,'#6a4a2f')
  b.rod('solid','#1c1c1c',P(0,1.35,.21),P(0,1.35,.3),.06,.055,N)
  b.face('solid',[P(-.19,1.52,-.21),P(.19,1.52,-.21),P(.21,.95,-.36),P(-.21,.95,-.36)],'#151515')
  break}
 case 'pedestal':caja(0,0,0,.66,.6,.66,'#b8a77a');if(n)caja(0,.6,0,.72,.04,.72,'#a8976c');break
 case 'banquito':
  for(const [l,f] of [[-.13,-.13],[.13,-.13],[-.13,.13],[.13,.13]])palo([l,0,f],[l,.4,f],.018,'#3a3a3a')
  caja(0,.38,0,.34,.04,.34,'#8a6a45');break
 case 'caballete':
  palo([-.3,0,.1],[0,1.75,0],.018,'#6d4a2c');palo([.3,0,.1],[0,1.75,0],.018,'#6d4a2c');palo([0,0,-.45],[0,1.6,0],.018,'#6d4a2c')
  caja(0,.82,.06,.62,.8,.03,'#f2ede0')
  if(n){caja(-.08,1.0,.08,.3,.36,.01,'#7a6252');caja(.12,1.3,.08,.12,.12,.01,'#3a3a3a')}
  caja(0,.78,.12,.66,.03,.08,'#6d4a2c')
  break
 case 'libros':case 'tapete':{
  // Banquito del vendedor detrás del puesto.
  const f0=tipo==='libros'?-1.6:-1.4
  for(const [l,f] of [[-.13,-.13],[.13,-.13],[-.13,.13],[.13,.13]])palo([l,0,f0+f],[l,.4,f0+f],.018,'#3a3a3a')
  caja(0,.38,f0,.34,.04,.34,'#8a6a45')
  if(tipo==='tapete'){
   b.face('solid',[P(-.9,.012,-.55),P(.9,.012,-.55),P(.9,.012,.55),P(-.9,.012,.55)],'#3b2a4a')
   const cuentas=['#e84a3a','#f2c230','#33a1c9','#e9e2d0','#5aa04a','#d0508a']
   if(n)for(let i=0;i<(n===2?20:8);i++){
    const l=-.75+(i%5)*.37,f=-.38+floor(i/5)*.25
    caja(l,.012,f,.24,.02,.06,cuentas[i%6])
   }
   break
  }
  // Plástico azul en el piso con libros en hileras y una mesita.
  b.face('solid',[P(-1.1,.012,-.6),P(1.1,.012,-.6),P(1.1,.012,.6),P(-1.1,.012,.6)],'#2f5d8a')
  const tapas=['#8a2c2c','#2c4d8a','#d8c9a3','#2f6b45','#c98a2c','#3a3a3a','#e8e2d0','#6b2c6b']
  if(n)for(let i=0;i<(n===2?24:10);i++){
   const l=-.95+(i%8)*.27,f=-.42+floor(i/8)*.4
   caja(l,.012,f,.2,.035+.02*(i%2),.28,tapas[(i*5)%8])
  }
  break}
 case 'chicha':{
  caja(0,0,0,.05,.74,.05,'#4a3324')
  caja(0,.74,0,.8,.04,.55,'#7a5a3c')
  for(const [l,f] of [[-.36,-.24],[.36,-.24],[-.36,.24],[.36,.24]])palo([l,0,f],[l,.74,f],.02,'#4a3324')
  for(const [l,f,h] of [[-.22,-.08,.34],[0,.08,.3],[.22,-.05,.36]])b.rod('solid','#e7d07a',P(l,.78,f),P(l,.78+h,f),.09,.07,N)
  if(n)for(const l of [-.3,.08,.3])b.rod('solid','#6e4b2a',P(l,.78,.2),P(l,.86,.2),.03,.07,N)
  break}
 }
}
function valla(b,n,[x0,z0],[x1,z1],piso){
 const L=hypot(x1-x0,z1-z0),k=max(1,round(L/2.3)),dx=(x1-x0)/k,dz=(z1-z0)/k
 const gris='#8f9497'
 for(let i=0;i<k;i++){
  const a=[x0+dx*i,z0+dz*i],c=[x0+dx*(i+.96),z0+dz*(i+.96)]
  const p=(t,h)=>[a[0]+(c[0]-a[0])*t,piso+h,a[1]+(c[1]-a[1])*t]
  b.rod('solid',gris,p(0,.06),p(0,1.08),.02,.02,4);b.rod('solid',gris,p(1,.06),p(1,1.08),.02,.02,4)
  b.rod('solid',gris,p(0,1.08),p(1,1.08),.02,.02,4);b.rod('solid',gris,p(0,.2),p(1,.2),.016,.016,4)
  if(n===2)for(let t=.1;t<.95;t+=.1)b.rod('solid',gris,p(t,.2),p(t,1.08),.007,.007,3)
  else b.face('solid',[p(0,.2),p(1,.2),p(1,1.08),p(0,1.08)],'#7d8285')
  // Patas en T.
  for(const t of [.06,.94]){
   const q=p(t,0),nx=-(c[1]-a[1])/L*k*.32,nz=(c[0]-a[0])/L*k*.32
   b.rod('solid',gris,[q[0]-nx,piso+.03,q[2]-nz],[q[0]+nx,piso+.03,q[2]+nz],.018,.018,4)
  }
 }
}
// Plazas con bandada pero sin el mobiliario del centro histórico.
const soloPalomas=new Set(['4_35','6_40'])
export function* dibujar(b,t,n,d){
 if(!n)return
 iniciar()
 if(soloPalomas.has(t.id))return
 // En las plazas de los pueblos sólo hay palomas.
 if(celdasPalomasPueblos.has(t.id))return
 // El mobiliario ya no bloquea la recepción de una celda ni guarda los
 // predios completos. Sólo se conserva el resultado plano de cada sector.
 if(d&&!mobiliarioCeldas.has(t.id))yield* analizarPorPartes(t.id,d)
 for(const q of puestos){
  if(!q.mueble||celdaDe(q.m[0],q.m[1])!==t.id)continue
  mueble(b,n,q.mueble,q.m,q.ma,q.piso)
 }
 yield
 for(const [a,c] of vallas){
  if(celdaDe((a[0]+c[0])/2,(a[1]+c[1])/2)!==t.id)continue
  valla(b,n,a,c,a[1]>9200?ANDEN:PLAZA)
  yield
 }
}
const celdaDe=(x,z)=>floor((x+128)/256)+'_'+floor((z+243)/256)

// ---------------------------------------------------------------------------
// Faroles, postes, bolardos y grafitis a partir de los datos de cada celda.
// Faroles y grafitis se anclan a la línea de fachada del predio del catastro
// (no a la geometría del edificio, que cambia el frente tejido).
const nucleo=(x,z)=>x>1870&&x<2700&&z>8530&&z<9420
const ocupados=new Set()
for(const lista of [reemplazosCandelaria,reemplazosOro])for(const ids of Object.values(lista))for(const id of ids)ocupados.add(id)
for(const id of prediosHitos)ocupados.add(id)
// Densidad de grafiti por zona (guía: barrio alto y el Chorro sí; plaza y
// edificios de gobierno no). Los murales del Chorro y del Embudo son de otro frente.
function densidadGrafiti(x,z){
 if(x<1900||!nucleo(x,z)&&!(x>2250&&x<2500&&z>8380&&z<8560))return 0
 // Murales del Chorro y del Embudo: son del frente chorro.
 if(hypot(x-2368,z-8722)<28||x>2328&&x<2366&&z>8636&&z<8714)return 0
 // Carrera 2 hasta la calle 12, La Concordia y alrededores del Chorro.
 if(x>2250&&x<2480&&z>8540&&z<8880)return .36
 return .24
}
function dentro(px,pz,r){
 let c=false
 for(let i=0,j=r.length-1;i<r.length;j=i++){
  const [xi,zi]=r[i],[xj,zj]=r[j]
  if((zi>pz)!==(zj>pz)&&px<(xj-xi)*(pz-zi)/(zj-zi)+xi)c=!c
 }
 return c
}
function distSeg(px,pz,[ax,az],[bx,bz]){
 const dx=bx-ax,dz=bz-az,l=dx*dx+dz*dz,t=l?max(0,min(1,((px-ax)*dx+(pz-az)*dz)/l)):0
 return hypot(px-ax-dx*t,pz-az-dz*t)
}
// Celda -> {faroles,postes,bolardos,grafitis}: arreglos planos [x,z,rumbo,...].
export const mobiliarioCeldas=new Map()
export function analizarCelda(id,d){
 const etapas=analizarPorPartes(id,d)
 let paso
 do{paso=etapas.next()}while(!paso.done)
 return paso.value
}
function* analizarPorPartes(id,d){
 const [ci,cj]=id.split('_').map(Number)
 if(!(ci>=6&&ci<=10&&cj>=33&&cj<=37))return null
 const predios=d[1]??[],vias=d[0]??[]
 const cajas=predios.map(p=>{let a=[1e9,1e9,-1e9,-1e9];for(const [x,z] of p[3]){a[0]=min(a[0],x);a[1]=min(a[1],z);a[2]=max(a[2],x);a[3]=max(a[3],z)}return a})
 const enPredio=(x,z,salvo)=>{
  for(let k=0;k<predios.length;k++){
   if(k===salvo)continue
   const c=cajas[k]
   if(x<c[0]||x>c[2]||z<c[1]||z>c[3])continue
   if(dentro(x,z,predios[k][3]))return true
  }
  return false
 }
 let nombreVia=''
 const distVia=(x,z)=>{
  let m=Infinity
  for(const v of vias)for(let i=1;i<v[3].length;i++){
   const d=distSeg(x,z,v[3][i-1],v[3][i])
   if(d<m){m=d;nombreVia=v[2]}
  }
  return m
 }
 let ocup=null
 try{ocup=yield* prepararOcupacion(id,d)}catch(e){console.warn('ocupacionTejido',e)}
 // Intervalo libre en el frente: con 'plano' menor para vanos a ras del muro
 // (ventanas, portones) que para balcones y portadas que vuelan.
 const libre=(pid,i,u,y0,y1,holgura,plano=holgura)=>{
  const lista=ocup?.get(pid)?.get(i)
  if(!lista)return true
  for(const [u0,u1,a,b,vuelo] of lista){
   const h=vuelo>.15?holgura:plano
   if(u>u0-h&&u<u1+h&&b>y0&&a<y1)return false
  }
  return true
 }
 // Aristas de frente: la normal hacia afuera da a la calle.
 const frentes=[]
 for(const [k,p] of predios.entries()){
  if(k%8===0)yield
  const r=p[3]
  if(r.length<3)continue
  for(let i=0;i<r.length;i++){
   const a=r[i],c=r[(i+1)%r.length],L=hypot(c[0]-a[0],c[1]-a[1])
   if(L<3.2)continue
   let nx=(c[1]-a[1])/L,nz=-(c[0]-a[0])/L
   const mx=(a[0]+c[0])/2,mz=(a[1]+c[1])/2
   if(dentro(mx+nx*.3,mz+nz*.3,r)){nx=-nx;nz=-nz}
   if(enPredio(mx+nx*2.6,mz+nz*2.6,k)||enPredio(mx+nx*1.2,mz+nz*1.2,k))continue
   if(distVia(mx+nx*1.5,mz+nz*1.5)>14)continue
   frentes.push({id:p[0],pisos:p[1],i,a,c,L,ux:(c[0]-a[0])/L,uz:(c[1]-a[1])/L,nx,nz,k})
  }
 }
 const faroles=[],postes=[],bolardos=[],grafitis=[]
 // Predios repetidos en la celda vecina (p. ej. el convento de La Candelaria
 // en 9_35): lo que queda lejos de la celda lo pone la otra.
 const fuera=(x,z)=>abs(x-ci*256)>150||abs(z-(cj*256-115))>150
 // Faroles: candidatos en las esquinas del frente y cada ~14 m; se aceptan
 // con separación mínima de 15 m en la misma acera y 8 m en cualquier lado.
 const candidatos=[]
 for(const f of frentes){
  const mx=(f.a[0]+f.c[0])/2,mz=(f.a[1]+f.c[1])/2
  if(!nucleo(mx,mz))continue
  const hito=ocupados.has(f.id)
  // Candidatos cada 1,5 m; primero los de las esquinas. Si un balcón tapa
  // uno, el vecino puede tomar el sitio.
  for(let u=1.2;u<f.L-1.1;u+=1.5){
   const esquina=u<2.8||u>f.L-2.8
   candidatos.push({f,u,hito,orden:(esquina?0:1)+azar(semillaId(f.id),f.i*31+round(u*2))})
  }
 }
 candidatos.sort((a,b)=>a.orden-b.orden)
 let lote=0
 const tomados=[]
 for(const {f,u,hito} of candidatos){
  if(++lote%48===0)yield
  const x=f.a[0]+f.ux*u+f.nx*(hito?.5:.035),z=f.a[1]+f.uz*u+f.nz*(hito?.5:.035)
  if(fuera(x,z))continue
  let cerca=false
  for(const [X,Z,nx,nz] of tomados){
   const d=hypot(X-x,Z-z)
   if(d<7||d<12&&nx*f.nx+nz*f.nz>.6){cerca=true;break}
  }
  if(cerca)continue
  // Frente de un hito: poste bajo en el andén. Si no, farol de pared donde
  // el tejido no tenga balcón ni portada a menos de 0,6 m.
  if(!hito&&!libre(f.id,f.i,u,ANDEN+2.6,ANDEN+3.8,.7,.3))continue
  if(!hito&&f.pisos>=6)continue
  tomados.push([x,z,f.nx,f.nz])
  ;(hito?postes:faroles).push(x,z,atan2(f.nx,f.nz),0)
 }
 // Grafiti (guía 1.9): firmas pequeñas de 0,3 a 1 m en el zócalo, a 0,5-2 m,
 // en el 20-30 % de los frentes del núcleo; ninguna en hitos ni en la plaza.
 // Una cada ~7 m de frente como máximo, solo sobre muro libre.
 for(const f of frentes){
  if(ocupados.has(f.id))continue
  const s0=semillaId(f.id)
  for(let n=0;n*7<f.L-1.2;n++){
   const u0=n*7,u1=min(f.L,u0+7),k=f.i*17+n*5
   const mx=f.a[0]+f.ux*(u0+u1)/2,mz=f.a[1]+f.uz*(u0+u1)/2,p=densidadGrafiti(mx,mz)
   if(!p||azar(s0,k+1)>p||u1-u0<1.4)continue
   const tile=floor(azar(s0,k+2)*16),ancho=.45+azar(s0,k+3)*.6
   const u=u0+.4+ancho/2+azar(s0,k+4)*max(0,u1-u0-.8-ancho),y=ANDEN+.3+azar(s0,k+5)**1.6*1.1
   if(!libre(f.id,f.i,u,y,y+ancho*.5,ancho/2+.08)||fuera(f.a[0]+f.ux*u,f.a[1]+f.uz*u))continue
   grafitis.push(f.a[0]+f.ux*u+f.nx*.04,f.a[1]+f.uz*u+f.nz*.04,atan2(f.nx,f.nz),ancho,y,tile)
  }
 }
 // Bolardos (guía 1.7): de piedra o concreto de 0,8 m al borde de los andenes
 // angostos, cada 2 m desde la esquina del bordillo hasta 7 m; negros de
 // hierro en la Calle 11 y la Carrera 7. 0,32 m hacia el andén.
 const escala=d[4]?.[0]?.[0]&&abs(d[4][0][0][0]-ci*256)>1500?.1:1
 for(const r0 of d[4]??[]){
  if(++lote%8===0)yield
  const r=r0.map(([x,z])=>[x*escala,z*escala])
  for(let i=1;i<r.length-1;i++){
   const [x,z]=r[i]
   if(!nucleo(x,z))continue
   const a=r[i-1],c=r[i+1],ax=x-a[0],az=z-a[1],bx=c[0]-x,bz=c[1]-z,la=hypot(ax,az),lb=hypot(bx,bz)
   if(la<3||lb<3)continue
   const giro=abs(atan2(ax*bz-az*bx,ax*bx+az*bz))
   if(giro<.6||giro>2.5)continue
   for(const [ux,uz,L] of [[-ax/la,-az/la,la],[bx/lb,bz/lb,lb]]){
    let nx=-uz,nz=ux
    const px=x+ux*2+nx*.6,pz=z+uz*2+nz*.6,qx=x+ux*2-nx*.6,qz=z+uz*2-nz*.6
    if(distVia(px,pz)<distVia(qx,qz)){nx=-nx;nz=-nz}
    distVia(x,z)
    const hierro=nombreVia==='Calle 11'||nombreVia==='Carrera 7'?1:0
    for(const t of [1.2,3.2,5.2,7.2]){
     if(t>L/2-.3&&t>1.2)break
     const X=x+ux*t+nx*.32,Z=z+uz*t+nz*.32
     if(enPredio(X,Z,-1))continue
     bolardos.push(X,Z,azar(round(X*10),round(Z*10))*PI,hierro)
    }
   }
  }
 }
 const res={faroles,postes,bolardos,grafitis}
 mobiliarioCeldas.set(id,res)
 sucio=true
 return res
}


// ---------------------------------------------------------------------------
// Todo lo que sigue sólo corre en el navegador.
let sucio=true,iniciado=false
function iniciar(){
 if(iniciado||!enNavegador)return
 iniciado=true
 Promise.all([import('./render.js'),import('./modelosPersonas.js')]).then(([render,personas])=>{
  return montar(render,personas)
 }).catch(e=>{console.warn('centroVida',e);iniciado=false})
}

// Geometría propia con colores por vértice y caras planas.
function lienzo(T){
 const pos=[],col=[],ext=[]
 const c=new T.Color()
 function tri(a,b,d,color,e=0){
  c.set(color)
  for(const p of [a,b,d]){pos.push(...p);col.push(c.r,c.g,c.b);ext.push(e)}
 }
 const quad=(a,b,d,e2,color,e)=>{tri(a,b,d,color,e);tri(a,d,e2,color,e)}
 function caja(x,y,z,w,h,d,color,e=0){
  const X=[x-w/2,x+w/2],Y=[y,y+h],Z=[z-d/2,z+d/2],v=(i,j,k)=>[X[i],Y[j],Z[k]]
  quad(v(0,0,1),v(1,0,1),v(1,1,1),v(0,1,1),color,e);quad(v(1,0,0),v(0,0,0),v(0,1,0),v(1,1,0),color,e)
  quad(v(1,0,1),v(1,0,0),v(1,1,0),v(1,1,1),color,e);quad(v(0,0,0),v(0,0,1),v(0,1,1),v(0,1,0),color,e)
  quad(v(0,1,1),v(1,1,1),v(1,1,0),v(0,1,0),color,e);quad(v(0,0,0),v(1,0,0),v(1,0,1),v(0,0,1),color,e)
 }
 // Tronco de cono a lo largo de y, o de a a b si se dan dos puntos.
 function tubo(a,b,r0,r1,lados,color,e=0,tapa=true){
  const ax=new T.Vector3(b[0]-a[0],b[1]-a[1],b[2]-a[2]).normalize()
  const u=new T.Vector3(0,0,1).cross(ax);if(u.lengthSq()<.01)u.set(1,0,0).cross(ax);u.normalize()
  const w=ax.clone().cross(u)
  const anillo=(o,r,g)=>[o[0]+(u.x*cos(g)+w.x*sin(g))*r,o[1]+(u.y*cos(g)+w.y*sin(g))*r,o[2]+(u.z*cos(g)+w.z*sin(g))*r]
  for(let i=0;i<lados;i++){
   const g0=i*2*PI/lados,g1=(i+1)*2*PI/lados
   quad(anillo(a,r0,g0),anillo(a,r0,g1),anillo(b,r1,g1),anillo(b,r1,g0),color,e)
   if(tapa&&r1>.001)tri(b,anillo(b,r1,g0),anillo(b,r1,g1),color,e)
  }
 }
 function geometria(extra='brillo'){
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  g.setAttribute('color',new T.Float32BufferAttribute(col,3))
  g.setAttribute(extra,new T.Float32BufferAttribute(ext,1))
  g.computeVertexNormals()
  return g
 }
 return {tri,quad,caja,tubo,geometria,pos,col,ext}
}

// Farol de pared (guía 1.8, foto t18): placa, brazo de hierro en L con
// tornapunta y farol negro de cuatro vidrios, más ancho arriba, con sombrero,
// sentado sobre la punta del brazo. Mira a +z (la calle); placa en z=0.
function geometriaFarol(T){
 const L=lienzo(T),hierro='#1b1d1c',vidrio='#f6dfa2'
 L.caja(0,-.32,.012,.09,.42,.024,hierro)
 L.tubo([0,0,.02],[0,0,.6],.02,.02,5,hierro)
 L.tubo([0,-.3,.02],[0,-.02,.36],.014,.014,4,hierro)
 L.tubo([0,-.02,.36],[0,0,.46],.012,.012,4,hierro)
 // Farol: base, vidrio troncopiramidal, sombrero volado y remate.
 const z=.6,y0=.05,y1=.42,r0=.075,r1=.125
 L.tubo([0,-.02,z],[0,y0,z],.03,r0+.012,4,hierro)
 L.tubo([0,y0,z],[0,y1,z],r0,r1,4,vidrio,1,false)
 for(let i=0;i<4;i++){const g=PI/4+i*PI/2,k=1.414*.72;L.tubo([r0*k*cos(g),y0,z+r0*k*sin(g)],[r1*k*cos(g),y1,z+r1*k*sin(g)],.009,.009,3,hierro)}
 L.tubo([0,y1,z],[0,y1+.03,z],r1+.012,r1+.04,4,hierro,0,false)
 L.tubo([0,y1+.03,z],[0,y1+.16,z],r1+.04,.012,4,hierro)
 L.tubo([0,y1+.15,z],[0,y1+.22,z],.014,.004,4,hierro)
 return L.geometria()
}
// Poste peatonal de dos globos (guía 1.8, foto t19): fuste negro de fundición
// con base escalonada, cruceta y dos globos opalinos. 4,3 m.
function geometriaPoste(T){
 const L=lienzo(T),hierro='#1e2221',globo='#f3f0e4'
 L.tubo([0,0,0],[0,.18,0],.3,.27,6,hierro)
 L.tubo([0,.18,0],[0,.42,0],.2,.16,6,hierro)
 L.tubo([0,.42,0],[0,.62,0],.13,.1,8,hierro)
 L.tubo([0,.62,0],[0,3.5,0],.085,.065,8,hierro)
 L.tubo([0,2.3,0],[0,2.45,0],.09,.09,8,hierro)
 L.tubo([0,3.5,0],[0,4.05,0],.05,.03,6,hierro)
 L.tubo([0,4.05,0],[0,4.18,0],.035,.008,6,hierro)
 L.tubo([-.5,3.48,0],[.5,3.48,0],.03,.03,5,hierro)
 for(const x of [-.48,.48]){
  L.tubo([x,3.48,0],[x,3.6,0],.035,.03,6,hierro)
  // Globo: dos casquetes de ocho lados.
  const c=3.79,r=.19
  for(let k=0;k<4;k++){
   const a0=-PI/2+k*PI/4,a1=a0+PI/4
   L.tubo([x,c+r*sin(a0),0],[x,c+r*sin(a1),0],max(.03,r*cos(a0)),max(.001,r*cos(a1)),8,globo,1,false)
  }
 }
 return L.geometria()
}
// Bolardo de piedra labrada con cabeza redondeada (0,8 m).
function geometriaBolardo(T){
 const L=lienzo(T),piedra='#b9b2a4'
 L.tubo([0,0,0],[0,.08,0],.17,.16,8,piedra,0,false)
 L.tubo([0,.08,0],[0,.62,0],.14,.125,8,piedra,0,false)
 L.tubo([0,.62,0],[0,.68,0],.135,.135,8,'#a9a294',0,false)
 L.tubo([0,.68,0],[0,.76,0],.125,.09,8,piedra,0,false)
 L.tubo([0,.76,0],[0,.8,0],.09,.001,8,piedra,0,false)
 return L.geometria()
}

// Paloma de geometría propia (~60 triángulos), 32 cm de pico a cola. Las
// alas llevan en 'ala' la distancia firmada al hombro: el vértice de la
// sombra las abre o las pliega según aAleteo (ángulo, apertura).
function geometriaPaloma(T){
 const L=lienzo(T)
 const anillos=[ // z, y, semiancho, semialto, color
  [.11,.165,.022,.024,'#5b6f69'],[.07,.135,.05,.05,'#6f6a7c'],[-.01,.125,.058,.052,'#8a9099'],
  [-.09,.13,.042,.036,'#8c929a'],[-.15,.138,.03,.012,'#6c7178'],[-.22,.142,.04,.006,'#3d4146']]
 const lados=6,punto=([z,y,a,h],i)=>{const g=i*2*PI/lados;return [a*cos(g),y+h*sin(g),z]}
 for(let k=0;k<anillos.length-1;k++)for(let i=0;i<lados;i++){
  const A=anillos[k],B=anillos[k+1]
  L.quad(punto(B,i),punto(B,i+1),punto(A,i+1),punto(A,i),A[4])
 }
 for(let i=0;i<lados;i++)L.tri(punto(anillos[5],i),[0,.142,-.225],punto(anillos[5],i+1),'#3d4146')
 // Cabeza y pico.
 const c=[0,.19,.13],r=.026
 const cab=[[r,0,0],[-r,0,0],[0,r,0],[0,-r,0],[0,0,r],[0,0,-r]].map(([x,y,z])=>[c[0]+x,c[1]+y,c[2]+z])
 for(const [a,b,d] of [[0,2,4],[2,1,4],[1,3,4],[3,0,4],[2,0,5],[1,2,5],[3,1,5],[0,3,5]])L.tri(cab[a],cab[b],cab[d],'#6d737c')
 L.tri([.008,.188,.152],[0,.182,.178],[-.008,.188,.152],'#2b2a2a');L.tri([0,.195,.15],[0,.182,.178],[.008,.188,.152],'#2b2a2a')
 L.tubo([0,.165,.11],[0,.19,.13],.024,.022,5,'#5f7a6d',0,false)
 // Patas.
 for(const x of [-.018,.018])L.caja(x,0,.0,.008,.09,.01,'#b8615a')
 // Alas (ext = distancia firmada al hombro).
 const ala=(s)=>{
  const raiz=[[s*.046,.148,.055],[s*.046,.148,-.085]]
  const pts=[[.0,.05],[.0,-.085],[.15,.045],[.16,-.11],[.31,-.07]]
  const v=pts.map(([d,z])=>[s*(.046+d),.148,z])
  const e=pts.map(([d])=>s*max(d,.0001))
  const col=['#9aa0a6','#7e858c','#4a4e54']
  const t=(i,j,k,color)=>{
   L.pos.push(...v[i],...v[j],...v[k])
   const cc=new T.Color(color);for(let q=0;q<3;q++)L.col.push(cc.r,cc.g,cc.b)
   L.ext.push(e[i],e[j],e[k])
  }
  t(0,1,3,col[0]);t(0,3,2,col[1]);t(2,3,4,col[2])
  void raiz
 }
 ala(1);ala(-1)
 return L.geometria('ala')
}

// Llama: malla reducida de dist/llama.json (enteraya, CC BY 4.0) más los
// adornos de la plaza: manta tejida, pompones en las orejas y collar.
async function geometriaLlama(T){
 const datos=await (await fetch(new URL('./llama.json',import.meta.url))).json()
 const p=datos.p.map(v=>v/1000)
 const L=lienzo(T)
 // Lana del cuerpo (parte 0) un poco más oscura que cuello y patas.
 for(let k=0;k<datos.i.length;k++){
  const v=datos.i[k]
  L.pos.push(p[v*3],p[v*3+1],p[v*3+2])
  const t=datos.l[v]?.97:.86
  L.col.push(t,t,t);L.ext.push(1)
 }
 // Caja del lomo: se mide sobre la lana para asentar la manta.
 let zMin=9,zMax=-9,yMax=0
 for(let v=0;v<datos.l.length;v++)if(!datos.l[v]){zMin=min(zMin,p[v*3+2]);zMax=max(zMax,p[v*3+2]);yMax=max(yMax,p[v*3+1])}
 const largo=zMax-zMin,zc=(zMin+zMax)/2-.04
 const franjas=['#c8202f','#f2b705','#1f6fb2','#e8509a','#2e9e57','#f07a1a']
 const n=6
 for(let i=0;i<n;i++){
  // Manta en arco sobre el lomo, de costado a costado, en franjas de color.
  const z0=zc-largo*.3+i*largo*.6/n,z1=z0+largo*.6/n
  const arco=g=>[.3*sin(g),yMax+.012-(1-cos(g))*.26,0]
  for(let j=0;j<6;j++){
   const g0=-1.25+j*2.5/6,g1=g0+2.5/6,a=arco(g0),b=arco(g1)
   L.quad([a[0],a[1],z0],[a[0],a[1],z1],[b[0],b[1],z1],[b[0],b[1],z0],franjas[i],0)
   L.quad([b[0],b[1],z0],[b[0],b[1],z1],[a[0],a[1],z1],[a[0],a[1],z0],franjas[i],0)
  }
 }
 // Borlas colgando de la manta y pompones: orejas y collar.
 const pompon=(x,y,z,r,color)=>{
  const q=[[r,0,0],[-r,0,0],[0,r,0],[0,-r,0],[0,0,r],[0,0,-r]].map(([a,b,c])=>[x+a,y+b,z+c])
  for(const [a,b,d] of [[0,2,4],[2,1,4],[1,3,4],[3,0,4],[2,0,5],[1,2,5],[3,1,5],[0,3,5]])L.tri(q[a],q[b],q[d],color,0)
 }
 for(let i=0;i<5;i++){
  const z=zc-largo*.28+i*largo*.14
  for(const s of [-1,1])pompon(s*.31,yMax-.3,z,.035,franjas[(i+(s>0?2:0))%6])
 }
 // Cabeza: los vértices más altos y adelante.
 let hz=0,hy=0,hx=0,cnt=0
 for(let v=0;v<datos.l.length;v++)if(p[v*3+1]>1.6){hx+=p[v*3];hy+=p[v*3+1];hz+=p[v*3+2];cnt++}
 hx/=cnt;hy/=cnt;hz/=cnt
 for(const s of [-1,1])pompon(hx+s*.07,hy+.06,hz-.04,.04,s>0?'#e8509a':'#f2b705')
 for(let i=0;i<7;i++){const g=i*2*PI/7;pompon(hx+.09*cos(g),hy-.42,hz-.12+.09*sin(g),.03,franjas[i%6])}
 const g=L.geometria('pelo')
 g.userData.cabeza=[hx,hy-.55,hz-.15]
 return g
}

// Atlas de grafiti pintado una vez en un lienzo de 1024×512 (4×4 piezas de
// 256×128). Sobre todo firmas de marcador y aerosol, como las de los zócalos
// del barrio; algunas letras de globo pequeñas y un personaje de plantilla.
function atlasGrafiti(T){
 const c=document.createElement('canvas');c.width=1024;c.height=512
 const x=c.getContext('2d')
 const firmas=['kaos','bta','zeta','mika','noe','toxi','luar','duke','fenix','rayo','kumbia','sek','vibra','ruta','okupa','yeso']
 const tintas=['#141414','#1d2f6b','#141414','#9b1d20','#141414','#c9ccd0','#2a2a2a','#1d5a2a']
 const globos=[['#f2f0e6','#141414'],['#c9ccd0','#1d2f6b'],['#f2c230','#141414'],['#e8509a','#141414']]
 for(let k=0;k<16;k++){
  const X=(k%4)*256,Y=floor(k/4)*128,r=i=>azar(k,i)
  x.save();x.translate(X+128,Y+64);x.rotate((r(3)-.5)*.22)
  x.lineJoin=x.lineCap='round';x.textAlign='center';x.textBaseline='middle'
  if(k<10){
   // Firma: trazo rápido, inclinado, a veces con subrayado o corona.
   const tinta=tintas[k%8],grueso=k%3?5:9
   x.font=`${k%2?'italic ':''}700 ${54+r(4)*22|0}px "Brush Script MT","Segoe Script","Marker Felt",cursive`
   x.strokeStyle=tinta;x.lineWidth=grueso
   x.setTransform(1,0,-.25+r(5)*.2,1,X+128,Y+64)
   x.strokeText(firmas[k],0,0)
   if(k%2){x.lineWidth=grueso*.7;x.beginPath();x.moveTo(-96,32);x.quadraticCurveTo(0,40+r(6)*14,104,22);x.stroke()}
   if(k%4===0){x.lineWidth=4;x.beginPath();x.moveTo(-30,-36);x.lineTo(-20,-52);x.lineTo(-8,-38);x.lineTo(4,-54);x.lineTo(14,-38);x.stroke()}
   // Neblina del aerosol.
   x.globalAlpha=.12;x.lineWidth=grueso*3;x.strokeText(firmas[k],1,1);x.globalAlpha=1
  }else if(k<14){
   // Letras de globo pequeñas, relleno claro y contorno.
   const [relleno,borde]=globos[k-10]
   x.font='900 64px Impact,"Arial Black",sans-serif'
   x.lineWidth=13;x.strokeStyle=borde;x.strokeText(firmas[k].toUpperCase(),0,0)
   x.fillStyle=relleno;x.fillText(firmas[k].toUpperCase(),0,0)
   x.fillStyle=borde;for(let i=0;i<6;i++)x.fillRect(-80+r(i+20)*160,24,2.5,8+r(i+30)*22)
  }else{
   // Personaje de plantilla, pequeño.
   x.fillStyle=k===14?'#141414':'#2a3d7a';x.beginPath();x.arc(0,0,44,0,2*PI);x.fill()
   x.fillStyle='#f2f0e6';x.beginPath();x.arc(-16,-8,10,0,2*PI);x.arc(16,-8,10,0,2*PI);x.fill()
   x.strokeStyle='#f2f0e6';x.lineWidth=6;x.beginPath();x.arc(0,10,20,.2,PI-.2);x.stroke()
   x.font='700 26px Impact,sans-serif';x.fillStyle=k===14?'#141414':'#2a3d7a';x.fillText(firmas[k].toUpperCase(),84,34)
  }
  x.restore()
 }
 const t=new T.CanvasTexture(c)
 t.colorSpace=T.SRGBColorSpace;t.anisotropy=4
 return t
}

// ---------------------------------------------------------------------------
let T,scene,camera,mobile,modelos
const tope={faroles:0,postes:0,bolardos:0,grafitis:0}
const lotes={}
function lote(nombre,geo,mat,capacidad){
 const m=new T.InstancedMesh(geo,mat,capacidad)
 m.count=0;m.visible=activo;m.frustumCulled=false;m.name='centroVida '+nombre
 m.instanceMatrix.setUsage(T.DynamicDrawUsage)
 scene.add(m)
 lotes[nombre]=m
 return m
}
// Material con brillo cálido en el vidrio de los faroles (atributo 'brillo').
function materialHierro(){
 const m=new T.MeshPhongMaterial({vertexColors:true,specular:0x222222,shininess:30})
 m.onBeforeCompile=s=>{
  s.vertexShader='attribute float brillo;\nvarying float vBrillo;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvBrillo=brillo;')
  s.fragmentShader='varying float vBrillo;\n'+s.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=vBrillo*vec3(.55,.42,.2);')
 }
 m.customProgramCacheKey=()=>'centroVida-hierro'
 return m
}
async function montar(render,personas){
 ({T,scene,camera,mobile}=render)
 modelos=personas
 const hierro=materialHierro()
 lote('faroles',geometriaFarol(T),hierro,mobile?90:280)
 lote('postes',geometriaPoste(T),hierro,mobile?16:40)
 const piedra=new T.MeshLambertMaterial({vertexColors:true})
 const bol=lote('bolardos',geometriaBolardo(T),piedra,mobile?200:600)
 bol.setColorAt(0,new T.Color(1,1,1))
 // Grafitis: un cuadro por pieza, la pieza del atlas por instancia.
 const quad=new T.PlaneGeometry(1,.5).translate(0,.25,0)
 quad.setAttribute('pieza',new T.InstancedBufferAttribute(new Float32Array(mobile?200:500),1))
 const pintura=new T.MeshLambertMaterial({map:atlasGrafiti(T),alphaTest:.42,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2})
 pintura.onBeforeCompile=s=>{
  s.vertexShader='attribute float pieza;\n'+s.vertexShader.replace('#include <uv_vertex>','#include <uv_vertex>\nvMapUv=(vMapUv+vec2(mod(pieza,4.),3.-floor(pieza/4.)))/4.;')
 }
 pintura.customProgramCacheKey=()=>'centroVida-grafiti'
 lote('grafitis',quad,pintura,mobile?200:500)
 // Palomas.
 const paloma=geometriaPaloma(T)
 paloma.setAttribute('aAleteo',new T.InstancedBufferAttribute(new Float32Array(2*maxPalomas()),2).setUsage(T.DynamicDrawUsage))
 const plumas=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
 plumas.onBeforeCompile=s=>{
  s.vertexShader='attribute float ala;\nattribute vec2 aAleteo;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
   if(abs(ala)>0.){
    float d=abs(ala),sg=sign(ala),g=aAleteo.x*(1.+.6*d);
    transformed.x=sg*(.046+d*aAleteo.y*cos(g));
    transformed.y=.148+d*aAleteo.y*sin(g)*1.15;
    transformed.z=mix(transformed.z*.55-.02,transformed.z,aAleteo.y);
   }`)
 }
 plumas.customProgramCacheKey=()=>'centroVida-paloma'
 lote('palomas',paloma,plumas,maxPalomas())
 crearPalomas()
 // Llamas.
 geometriaLlama(T).then(geo=>{
  geo.setAttribute('aGiro',new T.InstancedBufferAttribute(new Float32Array(llamas.length),1).setUsage(T.DynamicDrawUsage))
  const lana=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
  const [cx,cy,cz]=geo.userData.cabeza
  lana.onBeforeCompile=s=>{
   s.vertexShader='attribute float pelo;\nattribute float aGiro;\n'+s.vertexShader
    .replace('#include <color_vertex>',`vColor=vec3(color);
     #ifdef USE_INSTANCING_COLOR
      vColor*=mix(vec3(1.),instanceColor.rgb,pelo);
     #endif`)
    .replace('#include <begin_vertex>',`#include <begin_vertex>
     {float w=smoothstep(${(cy-.25).toFixed(3)},${(cy+.35).toFixed(3)},position.y)*step(${(cz-.25).toFixed(3)},position.z);
      float g=aGiro*w;vec3 q=transformed-vec3(${cx.toFixed(3)},${cy.toFixed(3)},${cz.toFixed(3)});
      transformed=vec3(${cx.toFixed(3)},${cy.toFixed(3)},${cz.toFixed(3)})+vec3(q.x*cos(g)+q.z*sin(g),q.y,-q.x*sin(g)+q.z*cos(g));}`)
  }
  lana.customProgramCacheKey=()=>'centroVida-llama'
  const m=lote('llamas',geo,lana,llamas.length)
  m.castShadow=true
  const c=new T.Color()
  llamas.forEach((l,i)=>m.setColorAt(i,c.setRGB(...l.color)))
 }).catch(e=>console.warn('llama',e))
 scene.userData.vidaCentro=cuadro
 scene.userData.oficiosCentro=vivas
}

// ---------------------------------------------------------------------------
// Palomas: bandadas que picotean y caminan en el piso; levantan vuelo juntas
// si el jugador (o un peatón) se acerca y aterrizan en otro punto de la plaza.
const bandadas=[]
let mallaColor
const nidos=[ // centro, radio, cantidad (escritorio), piso
 [plaza(42,52),3.2,24,PLAZA],[plaza(28,60),3,20,PLAZA],[plaza(60,70),3.4,26,PLAZA],
 [plaza(72,86),3,20,PLAZA],[plaza(50,84),3,18,PLAZA],[plaza(64,54),3,16,PLAZA],[plaza(18,36),2.4,10,PLAZA],
 [[1860,8410],2.4,12,SEPTIMA],[[2376,8727.5],1.6,8,CHORRO],
 [[1866,8534],2.2,10,EJE],[[2226,8331],2.4,12,EJE],[[1243,8711],3.4,26,EJE],[[1268,8710],3.2,22,EJE],[[1290,8703],3,18,EJE],
 // Plaza de los Mártires y parque de Las Cruces.
 ...palomas,
 ...palomasPueblos
]
const aterrizajes=[[42,52],[28,60],[60,70],[72,86],[50,84],[64,54],[44,68],[78,72],[56,40],[86,58]].map(([u,w])=>plaza(u,w))
function maxPalomas(){return nidos.reduce((t,n)=>t+n[2],0)}
function crearPalomas(){
 let k=0
 for(const [[x,z],r,cantidad,piso] of nidos){
  const n=mobile?Math.ceil(cantidad*.45):cantidad
  const b={x,z,r,piso,aves:[],estado:'suelo',t:0,espera:30+azar(k,9)*60,enPlaza:piso===PLAZA}
  for(let i=0;i<n;i++,k++){
   const g=azar(k,1)*2*PI,d=sqrt(azar(k,2))*r
   const tono=azar(k,3)
   b.aves.push({i:k,x:x+sin(g)*d,z:z+cos(g)*d,y:0,a:azar(k,4)*2*PI,pitch:0,acc:'quieta',t:azar(k,5)*2,
    vx:0,vz:0,fase:azar(k,6)*9,aleteo:0,abre:0,
    tinte:tono<.08?[1.75,1.75,1.7]:tono<.2?[1.25,1.05,.85]:tono<.35?[.75,.75,.78]:[1,1,1]})
  }
  bandadas.push(b)
 }
 mallaColor=new T.Color()
 lotes.palomas.count=0
}
const amenazas=[]
function despegar(b,lejos){
 b.estado='vuelo';b.t=0
 // Aterrizar en otro punto de la plaza lejos de la amenaza (o regresar).
 let destino=[b.x,b.z]
 if(b.enPlaza){
  let mejor=-1
  for(const [x,z] of aterrizajes){
   const d=min(...amenazas.map(([X,Z])=>hypot(X-x,Z-z)),99)+azar(bandadas.indexOf(b),round(x))*6
   if(hypot(x-b.x,z-b.z)>8&&d>mejor){mejor=d;destino=[x,z]}
  }
 }
 b.destino=destino
 const dx=b.x-lejos[0],dz=b.z-lejos[1],l=hypot(dx,dz)||1
 b.huida=[dx/l,dz/l]
 b.dur=6.5+azar(b.aves.length,round(b.x))*3
 for(const p of b.aves){
  p.acc='vuelo';p.t=-azar(p.i,11)*.45
  p.p0=[p.x,p.y,p.z]
  const g=azar(p.i,12)*2*PI,d=sqrt(azar(p.i,13))*b.r
  p.p3=[destino[0]+sin(g)*d,0,destino[1]+cos(g)*d]
  const alto=5+azar(p.i,14)*5,lado=(azar(p.i,15)-.5)*8
  p.p1=[p.x+b.huida[0]*7-b.huida[1]*lado,alto,p.z+b.huida[1]*7+b.huida[0]*lado]
  p.p2=[p.p3[0]+b.huida[1]*10+lado,alto+2,p.p3[2]-b.huida[0]*10]
 }
}
const bez=(a,b,c,d,t)=>{const s=1-t;return s*s*s*a+3*s*s*t*b+3*s*t*t*c+t*t*t*d}
let tmp=null
function moverPalomas(dt,t,cx,cz){
 tmp??={M:new T.Matrix4(),q:new T.Quaternion(),e:new T.Euler(0,0,0,'YXZ'),s:new T.Vector3(1,1,1),v:new T.Vector3()}
 const m=lotes.palomas,{M,q,e,s,v}=tmp
 const ale=m.geometry.attributes.aAleteo
 let visibles=0,cambio=false
 for(const b of bandadas){
  const d=hypot(b.x-cx,b.z-cz)
  if(d>160){b.inicio=-1;continue}
  // Compactar las bandadas visibles sin enviar matrices nulas a la GPU.
  if(b.inicio!==visibles){
   b.inicio=visibles;cambio=true
   for(const [i,p] of b.aves.entries())m.setColorAt(visibles+i,mallaColor.setRGB(...p.tinte))
  }
  const paso=d>60?2:1
  if(b.estado==='suelo'){
   b.espera-=dt
   let amenaza=null
   for(const a of amenazas){
    for(const p of b.aves){
     const r=hypot(p.x-a[0],p.z-a[1])
     if(r<(a[2]>2.6?4.5:1.6)){amenaza=a;break}
     // Escapar a pasitos del peatón que pasa cerca.
     if(r<2.4&&p.acc!=='huir'){p.acc='huir';p.t=.5+azar(p.i,round(t))*.5;const g=atan2(p.x-a[0],p.z-a[1])+(azar(p.i,7)-.5);p.vx=sin(g)*1.1;p.vz=cos(g)*1.1;p.a=g}
    }
    if(amenaza)break
   }
   if(amenaza||b.espera<0){despegar(b,amenaza??[b.x+1,b.z]);b.espera=40+azar(round(t),b.aves.length)*70}
  }else{
   b.t+=dt
   if(b.t>b.dur+.8){b.estado='suelo';b.x=b.destino[0];b.z=b.destino[1]}
  }
  for(const p of b.aves){
   if(p.acc==='vuelo'){
    p.t+=dt
    const f=max(0,min(1,p.t/b.dur))
    const x=bez(p.p0[0],p.p1[0],p.p2[0],p.p3[0],f),y=bez(p.p0[1],p.p1[1],p.p2[1],0,f),z=bez(p.p0[2],p.p1[2],p.p2[2],p.p3[2],f)
    const g=min(1,f+.01),nx=bez(p.p0[0],p.p1[0],p.p2[0],p.p3[0],g),ny=bez(p.p0[1],p.p1[1],p.p2[1],0,g),nz=bez(p.p0[2],p.p1[2],p.p2[2],p.p3[2],g)
    if(hypot(nx-x,nz-z)>1e-4)p.a=atan2(nx-x,nz-z)
    p.pitch=-atan2(ny-y,hypot(nx-x,nz-z)||1e-4)*.6
    p.x=x;p.y=y;p.z=z
    // Aleteo rápido al despegar y al posarse; planeo en el medio.
    const planeo=f>.3&&f<.78&&sin(p.fase+p.t*1.3)>-.2
    p.aleteo=planeo?.12+.05*sin(p.t*3):sin(p.t*2*PI*(f<.3?8.5:6.5)+p.fase)*1.0
    p.abre=min(1,p.abre+dt*6)
    if(p.t>=b.dur){p.acc='quieta';p.t=.3+azar(p.i,round(t*3))*1.5;p.y=0;p.pitch=0}
    if(p.t<0){p.x=p.p0[0];p.z=p.p0[2]}
   }else{
    p.t-=dt*paso
    p.abre=max(0,p.abre-dt*4);p.aleteo=p.abre>0?.6:0
    p.y=0
    if(p.t<=0){
     // Nueva acción en el piso: picotear, caminar un poco o mirar.
     const r=azar(p.i,round(t*10))
     const dx=b.x-p.x,dz=b.z-p.z,lejos=hypot(dx,dz)>b.r
     if(lejos||r<.35){p.acc='caminar';const g=lejos?atan2(dx,dz)+(r-.5):p.a+(r-.17)*3;p.a=g;const v=.25+r*.3;p.vx=sin(g)*v;p.vz=cos(g)*v;p.t=.6+r*1.6}
     else if(r<.75){p.acc='picar';p.t=.8+r*1.5}
     else{p.acc='quieta';p.t=.5+r*2}
    }
    if(p.acc==='caminar'||p.acc==='huir'){
     p.x+=p.vx*dt*paso;p.z+=p.vz*dt*paso
     p.pitch=.12*max(0,sin(t*14+p.fase))
     if(p.acc==='huir'){p.abre=.5;p.aleteo=sin(t*40)*.6;p.y=.06*max(0,sin(p.t*PI*2))}
    }else if(p.acc==='picar')p.pitch=.55*max(0,sin(t*9+p.fase))**2
    else p.pitch=0
   }
   const y=altura(p.x,p.z)+b.piso+p.y
   e.set(p.pitch,p.a,0);q.setFromEuler(e)
   M.compose(v.set(p.x,y,p.z),q,s)
   m.setMatrixAt(visibles,M)
   ale.setXY(visibles++,p.aleteo,p.abre)
  }
 }
 m.count=visibles
 if(cambio)m.instanceColor.needsUpdate=true
 if(visibles){m.instanceMatrix.needsUpdate=true;ale.needsUpdate=true}
}

// ---------------------------------------------------------------------------
// Instancias fijas cerca de la cámara.
let negro,gris
function actualizarFijos(cx,cz){
 negro??=new T.Color(.17,.18,.18);gris??=new T.Color(1,1,1)
 const M=new T.Matrix4(),q=new T.Quaternion(),Y=new T.Vector3(0,1,0),v=new T.Vector3(),s=new T.Vector3()
 const radio=mobile?95:150
 const i0=floor((cx+128)/256),j0=floor((cz+243)/256)
 const cuenta={faroles:0,postes:0,bolardos:0,grafitis:0}
 const pieza=lotes.grafitis.geometry.attributes.pieza
 for(let i=i0-1;i<=i0+1;i++)for(let j=j0-1;j<=j0+1;j++){
  const c=mobiliarioCeldas.get(i+'_'+j)
  if(!c)continue
  for(const tipo of ['faroles','postes','bolardos']){
   const L=c[tipo],m=lotes[tipo]
   for(let k=0;k<L.length;k+=4){
    const x=L[k],z=L[k+1]
    if(cuenta[tipo]>=m.instanceMatrix.count||abs(x-cx)>radio||abs(z-cz)>radio)continue
    if(tipo==='bolardos'&&hypot(x-cx,z-cz)>radio*.6)continue
    const y=altura(x,z)+(tipo==='faroles'?ANDEN+3.05:ANDEN-.005)
    q.setFromAxisAngle(Y,L[k+2]);M.compose(v.set(x,y,z),q,s.set(1,1,1))
    if(tipo==='bolardos')m.setColorAt(cuenta[tipo],L[k+3]?negro:gris)
    m.setMatrixAt(cuenta[tipo]++,M)
   }
  }
  const G=c.grafitis,m=lotes.grafitis
  for(let k=0;k<G.length;k+=6){
   const x=G[k],z=G[k+1]
   if(cuenta.grafitis>=m.instanceMatrix.count||hypot(x-cx,z-cz)>radio*.7)continue
   q.setFromAxisAngle(Y,G[k+2]);M.compose(v.set(x,altura(x,z)+G[k+4],z),q,s.set(G[k+3],G[k+3],1))
   pieza.setX(cuenta.grafitis,G[k+5])
   m.setMatrixAt(cuenta.grafitis++,M)
  }
 }
 for(const tipo in cuenta){lotes[tipo].count=cuenta[tipo];lotes[tipo].instanceMatrix.needsUpdate=true}
 if(lotes.bolardos.instanceColor)lotes.bolardos.instanceColor.needsUpdate=true
 pieza.needsUpdate=true
 Object.assign(tope,cuenta)
}

// ---------------------------------------------------------------------------
// Personas: las más cercanas de los puestos se visten con su modelo
// Rocketbox (compartido con vida.js por modelosPersonas.js), el clip Idle o
// Walk y una capa de pose propia del oficio.
const vivas=new Set()
let cargando=null,siguienteRevision=0
function modeloMovil(nombre){
 if(!mobile||nombre==='policia01')return nombre
 const r=modelos.realistas.find(r=>r[0]===nombre)
 return r?modelos.personaDe(r[1],nombre.length*7+nombre.charCodeAt(0)):nombre
}
async function vestir(q){
 cargando=q
 try{
  const modelo=await modelos.modeloPersona(modeloMovil(q.modelo))
  if(!q.quiere){vivas.delete(q);return}
  const g=modelo.clone(modelo.scene)
  const r=k=>azar(round(q.x*10+q.z*7),k)
  g.scale.setScalar(.97+.06*r(1))
  const esfera=new T.Sphere(new T.Vector3(0,.9,0),1.3)
  g.traverse(o=>{
   if(!o.isMesh)return
   o.castShadow=!mobile
   if(o.isSkinnedMesh)o.boundingSphere=esfera
   if(q.tinte){o.material=estatua(o.material,q.tinte)}
  })
  const huesos={}
  g.traverse(o=>{if(o.isBone)huesos[o.name]=o})
  q.huesos=huesos
  q.cadera0=huesos.Hips.position.clone()
  const clip=modelo.animations.find(a=>a.name===(q.pose==='caminar'?'Walk':'Idle'))
  if(clip&&!q.pose.startsWith('estatua')){
   q.mix=new T.AnimationMixer(g)
   const acc=q.mix.clipAction(clip);acc.play();acc.time=r(2)*clip.duration
   acc.timeScale=q.pose==='caminar'?q.vel/1.3:.85+.3*r(3)
  }
  q.g=g;g.visible=!q.agente;q.fase=r(4)*9
  scene.add(g)
  colocar(q,0)
  if(q.mix)q.mix.update(0)
  posar(q,0)
 }catch(e){retirar(q);q.reintento=reloj+10;console.warn('centroVida persona',e)}finally{cargando=null}
}
// Material de prueba para el enlace inicial, sin descargar la figura.
export function anticipoEstatua(three){
 return acabadoEstatua(new three.MeshStandardMaterial({map:new three.Texture(),alphaTest:.45}))
}
function acabadoEstatua(m){
 m.onBeforeCompile=s=>{
  s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
   diffuseColor.rgb=vec3(.35+.75*dot(diffuseColor.rgb/max(diffuse,vec3(.01)),vec3(.3,.59,.11)))*diffuse;`)
 }
 m.customProgramCacheKey=()=>'centroVida-estatua'
 return m
}
const tintes=new Map()
function estatua(material,tinte){
 const clave=material.uuid+tinte.join(),previo=tintes.get(clave)
 if(previo)return previo
 const m=material.clone()
 m.color.setRGB(...tinte);m.roughness=.45;m.metalness=.35
 acabadoEstatua(m)
 tintes.set(clave,m)
 return m
}
function retirar(q){
 q.quiere=false;q.alarma=0
 vivas.delete(q)
 if(!q.g)return
 q.mix?.stopAllAction();q.mix?.uncacheRoot(q.g)
 scene.remove(q.g)
 const sk=new Set();q.g.traverse(m=>{if(m.skeleton)sk.add(m.skeleton)});for(const s of sk)s.dispose()
 q.g=q.mix=q.huesos=null
}
function colocar(q,dt){
 let x=q.x,z=q.z,a=q.a
 if(q.pose==='caminar'){
  q.f=(q.f+dt*q.vel/q.len)%2
  const t=q.f<1?q.f:2-q.f
  // Media vuelta pausada en cada extremo.
  x=q.x+(q.u-q.x)*t;z=q.z+(q.v-q.z)*t
  a=atan2(q.u-q.x,q.v-q.z)+(q.f<1?0:PI)
  q.px=x;q.pz=z
 }
 q.g.position.set(x,altura(x,z)+q.piso+desnivel(q.pose),z)
 const r=a-q.g.rotation.y
 q.g.rotation.y+=dt?atan2(sin(r),cos(r))*min(1,dt*4):r
}
// Altura de la cadera respecto a la de pie: sentados, en cuclillas, en pedestal.
const desniveles={estatua:.6,estatua2:.6,sentado:-.37,cliente:-.04,embolar:-.52,sentadoPiso:-.68}
const desnivel=pose=>desniveles[pose]??0
// Para revisar las poses fuera del juego (source/centro_vida/poses.html).
export function probarPose(lib,q,t){T??=lib;posar(q,t);return desnivel(q.pose)}
// Capa de pose sobre el clip (ejes del esqueleto de 17 huesos en reposo
// identidad, modelo mirando a +z): x negativo adelanta muslo o brazo.
const E=[0,0,0]
function brazo(q,lado,x,z,codo,y=0){
 const k=lado==='L'?1:-1,h=q.huesos['UpperArm_'+lado],c=q.huesos['LowerArm_'+lado]
 h.rotation.set(x,k*y,k*(-.64+z),'XZY')
 c.quaternion.setFromAxisAngle(ejeCodo(k),-codo)
}
const ejes=new Map()
function ejeCodo(k){if(!ejes.has(k))ejes.set(k,new T.Vector3(cos(.68),k*sin(.68),0));return ejes.get(k)}
function piernas(q,muslo,rodilla,abrir=.08){
 for(const [lado,k] of [['L',1],['R',-1]]){
  q.huesos['UpperLeg_'+lado].rotation.set(muslo,0,k*abrir)
  q.huesos['LowerLeg_'+lado].rotation.set(rodilla,0,0)
  q.huesos['Foot_'+lado].rotation.set(-muslo-rodilla,0,0)
 }
}
function posar(q,t){
 const h=q.huesos,s=t+q.fase
 switch(q.pose){
 case 'pie':case 'caminar':break
 default:if(q.pose.startsWith('b:')){const [,x,z,c,y]=q.pose.split(':').map(Number);brazo(q,'L',x,z,c,y);brazo(q,'R',x,z,c,y)}break
 case 'guardia':brazo(q,'L',-.3,.1,1.1,-.9);brazo(q,'R',-.3,.1,1.1,-.9);break
 case 'cruzados':case 'cuidar':brazo(q,'L',-.2,.05,1.4,-1.2);brazo(q,'R',-.2,.05,1.4,-1.2);break
 case 'posar':brazo(q,'R',-.15,.55,.5);brazo(q,'L',-.3,.1,1.1,-.9);break
 case 'celular':brazo(q,'L',-.95,.2,1.55,-.6);brazo(q,'R',-.95,.2,1.55,-.6);h.Head.rotation.x+=.12;break
 case 'fotografo':brazo(q,'R',-.7,.15,.8+.06*sin(s),-.3);brazo(q,'L',-.2,0,.4);break
 case 'alimentar':{
  const lanzar=max(0,sin(s*1.7))**3
  brazo(q,'R',-.9-.35*lanzar,.1,.35+.25*lanzar,-.2);brazo(q,'L',-.35,.05,1.3,-.6)
  h.Spine.rotation.x+=.1;h.Head.rotation.x+=.3;break}
 case 'charla':brazo(q,'R',-.55-.15*sin(s*1.9),.15,1.0+.3*sin(s*2.7),-.3);break
 case 'cuentero':
  brazo(q,'R',-.6-.35*sin(s*1.3),.3+.2*sin(s*.9),1.1+.4*sin(s*2.1),.6)
  brazo(q,'L',-.5-.3*sin(s*1.1+1),.3,1.0+.35*sin(s*1.7),.6);h.Spine.rotation.y+=.25*sin(s*.4);break
 case 'pintar':brazo(q,'R',-1.05+.08*sin(s*3),.05,.9+.1*sin(s*2.3),-.3);brazo(q,'L',-.4,.05,1.4,-.5);break
 case 'estatua':brazo(q,'R',-2.5,.15,.3);brazo(q,'L',-.4,0,1.6,-1.4);h.Head.rotation.set(-.15,.2,0);break
 case 'estatua2':brazo(q,'L',-1.3,-.4,.1,-.3);brazo(q,'R',-.25,.35,.5);h.Head.rotation.set(-.1,.45,0);break
 case 'sentado':piernas(q,-1.5,1.5);brazo(q,'L',-.55,.05,.9,-.5);brazo(q,'R',-.55,.05,.9,-.5);h.Spine.rotation.x+=.12;break
 case 'sentadoPiso':piernas(q,-2,2.6,.3);brazo(q,'L',-.75,.1,1.2,-.7);brazo(q,'R',-.75,.1,1.2,-.7);h.Spine.rotation.x+=.15;break
 case 'cliente':
  piernas(q,-1.5,1.35);h.UpperLeg_R.rotation.x=-1.25;h.LowerLeg_R.rotation.x=.75;h.Foot_R.rotation.x=.5
  brazo(q,'L',-.35,.05,.9,-.3);brazo(q,'R',-.35,.05,.9,-.3);break
 case 'embolar':{
  piernas(q,-1.9,2.3,.25)
  h.Spine.rotation.x+=.45;h.Chest.rotation.x+=.2;h.Head.rotation.x-=.25
  const frote=sin(s*9)
  brazo(q,'R',-.9+.15*frote,.1,.6+.25*frote,-.4);brazo(q,'L',-.9,.1,.6,-.4);break}
 }
}

function cuadroPersonas(dt,t,cx,cz){
 const limite=mobile?6:12,radio=mobile?45:70
 if(t>siguienteRevision){
  siguienteRevision=t+.4
  const orden=puestos.map(q=>{
   const x=q.pose==='caminar'?(q.px??q.x):q.x,z=q.pose==='caminar'?(q.pz??q.z):q.z
   q.d=hypot(x-cx,z-cz);return q
  }).filter(q=>q.d<radio).sort((a,b)=>a.d-b.d).slice(0,limite)
  for(const q of [...vivas])if(!orden.includes(q))retirar(q)
  for(const q of orden){
   q.quiere=true
   if(!vivas.has(q)&&!cargando&&t>=(q.reintento??0)){vivas.add(q);vestir(q)}
  }
 }
 // Los caminantes siguen su ruta aunque no se vean (para no saltar al volver).
 for(const q of puestos)if(q.pose==='caminar'&&!q.g){
  q.f=(q.f+dt*q.vel/q.len)%2
  const f=q.f<1?q.f:2-q.f
  q.px=q.x+(q.u-q.x)*f;q.pz=q.z+(q.v-q.z)*f
 }
 amenazas.length=0
 for(const q of vivas){
  if(!q.g||q.agente)continue
  if(q.pose==='caminar')amenazas.push([q.px,q.pz,1.3])
  const cerca=q.d<35
  q.acumulado=(q.acumulado||0)+dt
  if(!cerca&&q.acumulado<.1)continue
  const paso=q.acumulado;q.acumulado=0
  colocar(q,paso)
  if(q.mix)q.mix.update(paso)
  if(q.huesos){
   posar(q,t)
   if(q.alarma>0){
    q.alarma=max(0,q.alarma-paso)
    const cubrir=min(1,q.alarma/.45,(3-q.alarma)/.18)
    // Algunas poses carecen de clip Idle. No acumular el giro entre cuadros.
    q.huesos.Chest.rotation.x=.3*cubrir+(q.pose==='embolar'?.2:0)
    for(const lado of ['L','R'])brazo(q,lado,-1.38*cubrir,.25*cubrir,.35+1.2*cubrir)
   }
  }
 }
}

// ---------------------------------------------------------------------------
let EJE_Y=null,reloj=0,activo=false,cx0=Infinity,cz0=Infinity,px=0,pz=0,vel=0
function cuadro(dt){
 const t=reloj+=dt
 const cx=camera.position.x,cz=camera.position.z
 // Lejos del centro no se hace nada.
 const cerca=cx>1500&&cx<2800&&cz>8200&&cz<9600||palomas.some(([[x,z]])=>hypot(x-cx,z-cz)<170)||palomasPueblos.some(([[x,z]])=>hypot(x-cx,z-cz)<170)
 if(cerca!==activo){
  activo=cerca
  for(const m of Object.values(lotes))m.visible=cerca
  if(!cerca)for(const q of vivas)retirar(q)
  else{px=cx;pz=cz;vel=0;siguienteRevision=0;sucio=true}
 }
 if(!cerca)return
 vel=dt?vel+(hypot(cx-px,cz-pz)/dt-vel)*min(1,dt*4):vel;px=cx;pz=cz
 if(sucio||hypot(cx-cx0,cz-cz0)>12){sucio=false;cx0=cx;cz0=cz;actualizarFijos(cx,cz)}
 cuadroPersonas(dt,t,cx,cz)
 amenazas.push([cx,cz,vel])
 if(lotes.palomas)moverPalomas(dt,t,cx,cz)
 const ll=lotes.llamas
 if(ll&&tmp){
  EJE_Y??=new T.Vector3(0,1,0)
  const {M,q,v,s}=tmp,Y=EJE_Y
  const giro=ll.geometry.attributes.aGiro
  llamas.forEach((l,i)=>{
   const [x,z]=l.p
   q.setFromAxisAngle(Y,l.a+.03*sin(t*.4+i));M.compose(v.set(x,altura(x,z)+PLAZA,z),q,s)
   ll.setMatrixAt(i,M)
   giro.setX(i,.45*sin(t*.23+l.gira)+.25*sin(t*.61+l.gira*2))
  })
  ll.count=llamas.length;ll.instanceMatrix.needsUpdate=true;giro.needsUpdate=true
 }
 // Brillo de los faroles: más al atardecer.
}
export const estadoCentroVida=()=>({tope:{...tope},personas:[...vivas].filter(q=>q.g).length,palomas:lotes.palomas?.count??0})
