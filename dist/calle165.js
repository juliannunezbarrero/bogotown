// Calle 165 entre las carreras 54 y 55A: conjuntos de ladrillo, porterías, setos y pintura.
// Todo se mide sobre el eje recto de la calle: s crece hacia el occidente y o hacia el norte (el sur es negativo).
// Lotes: Catastro. Retiros, bahías, porterías, árboles y pintura: ortofoto distrital 2025 (CC BY 4.0) y fotos de calle de enero de 2025.
import {preparar166,materiales166,piezas166,cara,celdaDe,dist,azar,chocar} from './calle166Piezas.js'
import {cupo,registrarLote} from './cupos.js'
import {instanciarAutos} from './autosQuietos.js'
import {autoReal} from './autosReales.js'
const {hypot,min,max,floor,ceil,round,abs,cos,sin,sign,PI}=Math
export const prepararCelda=preparar166

// --- Marco de la calle ---------------------------------------------------------------------------------
const O=[-3712,-6776],LE=hypot(248.6,93.4),U=[-248.6/LE,93.4/LE],N=[-U[1],U[0]],S0=67.81
export const G=(s,o)=>[O[0]+U[0]*(s-S0)+N[0]*o,O[1]+U[1]*(s-S0)+N[1]*o]
export const sobre165=(x,z)=>{const X=x-O[0],Z=z-O[1];return [S0+X*U[0]+Z*U[1],X*N[0]+Z*N[1]]}
const AL_NORTE=Math.atan2(N[0],-N[1]),VIA=3.6,ANDEN=6.2 // la calzada y el andén que ya trae el juego, desde el eje

// --- Bloques de tres pisos -----------------------------------------------------------------------------
// l: 1 norte, -1 sur. o: línea de fachada. filas: [bajo, alto] sobre la calle a 14,5 m del eje y [bajo, alto] al fondo, a 61,4 m.
// La mitad de los bloques va adelantada tres metros: el catastro trae todos en la misma línea y la ortofoto no.
const bloques=[
 [2212554380,1,14.2,[[144.4,154.9,141.1,152.1],[161,171.6,158.1,168.7]]],
 [2212554381,1,11,[[180.4,191.1,177.4,188.1],[197.1,207.6,194.5,204.6]]],
 [2212554377,1,14.2,[[216.5,226.9,213.4,221.7],[232.9,243.5,227.8,238.4]]],
 [2212554378,1,11.2,[[252.3,262.8,247.2,257.7],[268.9,279.4,263.8,274.4]]],
 [2212554379,1,14.4,[[288.2,298.8,283.2,293.8],[304.9,315.4,299.8,310.3]]],
 [2212554313,-1,15.2,[[152.2,162.7,147.9,158.4],[167.7,178.2,163.4,173.9]]],
 [2212554314,-1,12,[[188.1,198.6,184,194.5],[203.6,214.1,199.4,209.9]]],
 [2212554310,-1,15,[[224.1,234.6,219.9,230.4],[239.6,250.1,235.4,245.9]]],
 [2212554311,-1,12,[[262,272.5,257.8,268.3],[277.5,288,273.3,283.8]]],
 [2212554312,-1,14.8,[[295.7,306.4,291.5,302.4],[314.9,325.6,312.8,323.5]]]
].map(([id,l,o,filas])=>({id,l,o,f:61.2,filas,celda:celdaDe(G(filas[0][1],l*o))}))
const deLado=(q,j,h)=>{const [a,b,c,d]=q,t=(h-14.5)/46.9;return j?b+(d-b)*t:a+(c-a)*t}
const enFila=(q,k,h,l)=>{const a=deLado(q,0,h),b=deLado(q,1,h);return G(a+(b-a)*k,l*h)}
const ALERO=8.35,CUMBRE=9.45,MURO=9.9,CLARO=9.25,PANEL=11
const ESTILO={
 1:{muro:['co_arena',0xffdfcb],claro:0xf8f4ea,panel:0xc9c1b0,techo:[0xf0a5a4,0xe89c9a,0xf5afab],rojo:0xb4635a},
 '-1':{muro:['co_arena',0xf0d3c0],claro:0xddd6c6,panel:0xaaa498,techo:[0xe6d8d5,0xdccdca,0xe9c6bf],rojo:0x92504a}
}
const NEGRO=0x1b1d1f,CONCRETO=0xc9c7bf

// --- Porterías -----------------------------------------------------------------------------------------
// [lado, s bajo, s alto, frente, caseta del lado bajo, caseta del lado alto]. Entre las casetas queda el pórtico con su reja.
const porterias=[
 {l:1,a:138.1,b:144.9,o:10.6,ca:0,cb:2.9,hondo:3.1,mz:true},
 {l:1,a:171.7,b:180.3,o:10.4,ca:2.1,cb:1.5},{l:1,a:207.7,b:216.4,o:10.4,ca:1.4,cb:2.3},
 {l:1,a:243.7,b:252.2,o:10.4,ca:2.1,cb:1.4},{l:1,a:279.6,b:288.1,o:10.6,ca:1.4,cb:2.1},
 {l:-1,a:143.1,b:151.4,o:12.4,ca:0,cb:3.2,hondo:2.6},{l:-1,a:178.4,b:188,o:11.2,ca:2.3,cb:1.9},
 {l:-1,a:214.3,b:224,o:11.4,ca:1.8,cb:2.6},{l:-1,a:250.3,b:261.9,o:11.2,ca:2.5,cb:2.6},{l:-1,a:288.2,b:295.6,o:11.2,ca:1.3,cb:1.5}
].map(p=>{const h=p.hondo??4.3,x0=p.a+p.ca,x1=p.b-p.cb;return {...p,hondo:h,x0,x1,celda:celdaDe(G((x0+x1)/2,p.l*p.o))}})
// Dentro del pórtico: media reja cerrada y la otra abierta contra la pared, para que se pueda entrar.
const PIL=.32,hojasDe=p=>{const a=p.x0+PIL,b=p.x1-PIL,m=(a+b)/2,h=p.o+.45;return {cerrada:[[b,h],[m,h]],abierta:[[a+.05,h],[a+.05,h+(m-a)]],libre:[a+.1,m]}}

// --- Bahías y carros quietos ---------------------------------------------------------------------------
const FONDO=11.3
const bahias=[[1,149.4,166.2,7],[1,221,240,8],[1,294.6,311.4,7],[1,104.4,121.2,7],[-1,155.4,172.2,7],[-1,228,245,7],[-1,302.2,319,7],[1,28.6,48,8]]
 .map(([l,a,b,n])=>({l,a,b,n,celda:celdaDe(G((a+b)/2,l*8))}))
const modelos=['logan2','duster1','twingo','picanto3','sportage4','symbol'],pinturas=[0xe9e9e6,0x5b6064,0x2a2c2f,0xa5a9ac,0x8e1f1f,0x27405f,0xe9e9e6,0x3d4246]
const cuposDe={}
for(const [i,{l,a,b,n,celda}] of bahias.entries()){
 const R=azar(4021+i*7)
 for(let k=0;k<n;k++){
  const lleno=R()<.66,m=floor(R()*modelos.length),c=floor(R()*pinturas.length),p=G(a+(b-a)*(k+.5)/n,l*(8.45+.15*R())),entra=R()<.6
  if(lleno)(cuposDe[celda]??=[]).push(cupo(...p,AL_NORTE+(l>0===entra?0:PI),{modelo:modelos[m],color:pinturas[c]}))
 }
}
// En los patios, dos o tres por conjunto contra el costado occidental: por el otro lado queda el paso desde la reja.
const patiosDe={},AL_OCCIDENTE=Math.atan2(U[0],-U[1])
for(const [i,p] of porterias.entries()){
 const R=azar(977+i*13),q=bloques.filter(q=>q.l===p.l).map(q=>q.filas[0]).filter(f=>f[0]>p.a+3).sort((a,b)=>a[0]-b[0])[0];if(!q)continue
 for(const H of [19,22.6,33].slice(R()<.5?0:1)){
  const c=G(deLado(q,0,H)-2.55-.2*R(),p.l*(H+.3*R()));(patiosDe[p.celda]??=[]).push(cupo(...c,AL_OCCIDENTE+(R()<.7?0:PI),{modelo:modelos[floor(R()*modelos.length)],color:pinturas[floor(R()*pinturas.length)]}))
 }
}
// Sobre la Carrera 55A el último bloque tiene su propia bahía, entre el andén y las fachadas (ortofoto de 2025).
const anden55=o=>327.2-.079*o,BAHIA55=[16.6,60],o55=[18.4,24.5,27.9,33.6,36.4,39.4,45.8,48.6,54.5]
const cupos55=o55.map((o,i)=>cupo(...G(anden55(o)-2.9,o),AL_OCCIDENTE+(i%3?PI:0),{modelo:modelos[(i*5+1)%modelos.length],color:pinturas[(i*3+2)%pinturas.length]}))
export const quietos=[...cupos55.map(q=>[q,.3]),...Object.values(cuposDe).flat().map(q=>[q,.3]),...Object.values(patiosDe).flat().map(q=>[q,.2])]
// quieto: nadie entra ni sale solo, que para eso tendría que cruzar el andén y los setos.
for(const [clave,lista,suelo] of [['bahia',cuposDe,.3],['patio',patiosDe,.2]])for(const [id,cupos] of Object.entries(lista))registrarLote({id:'calle165.'+clave+id,suelo,cupos,quieto:true})

// --- Setos, cercas y muros bajos -----------------------------------------------------------------------
// [s, o, s, o, alto, ancho]. Los amarillos (duranta) van junto al sardinel; los verdes cierran los jardines.
const amarillos=[
 [252.6,4.05,257.4,4.05],[260.2,4,279.2,4,.72,.6],[260.2,4.68,278.6,4.68,.8,.6],[288.8,6.5,293.2,6.5,.6,.9],[182.6,4.05,192,4.05],[193.4,4.05,204.4,4.05],[217.4,4.1,219.6,4.1],[241.2,4.1,243.4,4.1],[168.4,4.1,171,4.1],[145.6,4.1,148.6,4.1],
 [189.6,-4.05,206.6,-4.05],[263.2,-4.05,276.6,-4.05],[279.2,-4.05,285.8,-4.05],[299.4,-4.1,301.6,-4.1],[151.6,-4.1,154.4,-4.1],[174.2,-4.1,177.2,-4.1],[246.4,-4.1,249.2,-4.1],[225.6,-4.1,227.4,-4.1],[139.6,-10.2,141.8,-10.8,.8,.9]
]
const verdes=[
 // Norte
 [146,11.8,167.6,11.8],[145.6,7.1,148.6,7.1],[148.8,7.2,148.8,11.5],[167.6,7.2,167.6,11.5],[167.7,7.1,171,7.1],
 [182.3,7.3,206.4,7.3],[218,11.9,242.6,11.9],[253.8,7.3,278,7.3],[289.6,11.9,314,11.9],[217.6,7.2,220,7.2],[241.4,7.2,243.2,7.2],
 // Sur
 [153.2,-11.9,176.4,-11.9],[151.6,-7.3,154.6,-7.3],[173.2,-7.3,177.4,-7.3],[189.8,-8.1,212.4,-8.1],[225.8,-11.9,248.8,-11.9],[225,-7.4,227.2,-7.4],[245.8,-7.4,249.4,-7.4],[263.6,-8.1,286.6,-8.1],[297.4,-11.9,323,-11.9],[297.6,-7.4,301.4,-7.4],
 // Frente de los edificios altos
 [52.2,7.4,71,7.4],[74,7.4,89.6,7.4],[106.6,11.12,120.6,11.12,1.1,.36],[7,7.2,19.6,7.2]
]
// Cerca negra de tubo: jardín del edificio de la portería roja, lindero del parque y esquina de la 55A.
const cercas=[[133.4,6.9,124.6,6.9,1.9],[133.4,6.9,132.6,22,1.9],[142.7,-13.4,140.9,-34,2.1],[326.3,14.6,322.4,8,1.9],[322.4,8,316,11.6,1.9]]
// Muro de ladrillo entre el patio del 54C-10 y el sendero público.
const linderos=[[137.8,10.8,134.9,61,2.3]]
const POSTE_CAMARA=[141.4,-4.25],SENAL=[133.6,-4.2],pilares=[[135.2,-10.4],[135.4,-14.2]]

// --- Árboles: [s, o, alto, tipo, taxón]. El 7 sin taxón es la conífera tupida desde abajo ---
const siembra=[
 // Araucarias, pinos y ornamentales de las aceras.
 [290.6,7,9,7],[258.8,4.75,8.6,7],[264.8,9.3,14.5,7],[274.6,9.2,10.5,7],[219,8.9,8.4,7],[248.6,4.2,1.8,8,12],
 [291.9,12.8,4.4,3,23],[313.6,12.6,5.4,3,20],[320.3,12.4,5.6,3,23],[241.9,4.2,4.6,3,20],[205.4,4.2,6.6,3,19],[199.2,4.2,3.6,3,20],[192.7,4.2,6.8,3,12],[184,4.2,7.2,3,9],
 [169.7,4.2,3.4,3,19],[159.6,13,8.6,3,22],[165.4,12.9,4.6,3,23],[135.3,9.6,1.5,8,12],[130.6,9.2,5.8,3,20],[130.2,17.5,11.5,3,12],[129.6,27,13,3,4],[126.4,8.8,5.2,3,20],[124,4.2,4.8,3,20],
 [103,4.2,4.2,3,19],[90.8,4.2,7.6,7],[91.8,9.8,5,3,12],[76.4,4.2,4.8,3,20],[69.4,9.2,7.6,3,12],[63.6,4.2,8.8,3,6],[57,9.4,3.4,3,19],[18.8,9.4,3,3,20],
 [300.4,-4.15,4.8,3,20],[287.3,-4.15,7.6,7],[277.9,-4.2,14.8,7,14],[264.2,-4.2,7.4,3,23],[248.4,-8.6,8.4,3,9],[237,-13.1,6.6,3,12],[244.2,-13,4,3,23],
 [207.8,-4.2,9,3,22],[197.2,-4.2,8.6,3,12],[190.6,-4.2,8,3,22],[174.9,-8.6,4.8,3,12],
 // Borde del parque de Mazurén.
 [131.4,-7,9,3,5],[123.4,-7.1,7.8,3,5],[127.4,-12.4,7.4,3,12],[138.2,-15.5,6.4,7],[114.6,-10.2,13,7],[108.4,-15,14.4,7,14],[103.8,-9.4,14,7],[97.6,-12.6,13,7],[92.4,-8.6,12,7,14],[86.4,-10.4,11.4,7],[81.4,-8.2,9.8,7],
 [66,-9.4,11.4,7,14],[60.4,-8,10.6,7],[54.4,-10.2,12.2,7,14],[47.6,-8.2,11,7],[41.4,-10.4,11.8,7,14],[34.8,-8.2,10.6,7],[28.4,-10,11.6,7],[21.8,-8.4,10.4,7,14]
].map(([s,o,...q])=>[...G(s,o).map(v=>round(v*10)/10),...q])
const plantados={};for(const a of siembra)(plantados[celdaDe(a)]??=[]).push(a)
// Matas de yuca: [s, o, alto mayor, cabezas].
const yucas=[[291.3,9.6,5.6,5],[241.9,9,4.4,4],[216.9,8.8,3.8,3],[299.4,-9.4,5.4,5],[268.6,-9.9,4.4,3],[250.7,-9.6,4.2,4],[224.6,-9.6,4,3],[121.9,9.6,5.2,5],[146.7,8.9,2.5,1]]
// En el andén de esta calle mandan estos árboles; los del parque que no estorban se quedan.
export function arboladoOnce(id,d){
 if(!plantados[id])return
 d[3]=d[3].filter(([x,z])=>{const [s,o]=sobre165(x,z);return !(s>6&&s<332&&o>-13&&o<14)&&!(s>330&&s<345&&o>5&&o<9)})
 for(const a of plantados[id])d[3].push([...a])
}

// --- Ganchos -------------------------------------------------------------------------------------------
const altos=[2212554382,2212554383,2212554386,2212554385,2213013013,2213013010]
export const propios=new Set([...bloques.map(b=>b.id),...altos])
// De lejos basta el genérico del juego.
export const sustituye=(id,_celda,n)=>n!==0&&propios.has(id)
// Asfalto parejo, sin las losas viejas que sortea el barrio, y andén de losa gris sin sardineles de colores.
const enTramo=(x,z)=>{const [s,o]=sobre165(x,z);return s>-2&&s<332&&abs(o)<9}
export const pisoVia=(nombre,x,z)=>nombre==='Calle 165'&&enTramo(x,z)?['road',0xfffdf8,6.3]:null
// Por dónde se entra a cada conjunto, de la calzada al patio: [s, o] (lo usa la prueba).
export const entradas=porterias.map(p=>{const [a,m]=hojasDe(p).libre;return {id:p.celda,s:(a+m)/2,l:p.l,ancho:m-a,fondo:p.o+p.hondo+3}})
export const separadorVerde=()=>0
separadorVerde.sinPintar=(x,z)=>x<-3640&&x>-4000&&z<-6650&&z>-6830&&enTramo(x,z)?2:0
export function murosInstitucionales(id,rect){
 const muro=(P,Q,g)=>{const a=G(...P),b=G(...Q);if(celdaDe([(a[0]+b[0])/2,(a[1]+b[1])/2])===id)chocar(rect,a,b,g)}
 // Lo que los bloques adelantados salen de su lote.
 for(const {l,o,filas} of bloques)if(o<13){const m=(o+14.6)/2;muro([deLado(filas[0],0,m),l*m],[deLado(filas[1],1,m),l*m],14.6-o)}
 for(const p of porterias){
  const m=p.l*(p.o+p.hondo/2),{cerrada:[c,d],abierta:[e,f]}=hojasDe(p),Y=([s,h])=>[s,p.l*h]
  if(p.ca)muro([p.a,m],[p.x0,m],p.hondo);if(p.cb)muro([p.x1,m],[p.b,m],p.hondo)
  for(const x of [p.x0,p.x1-PIL])muro([x,m],[x+PIL,m],p.hondo)
  muro(Y(d),Y(c),.12);muro(Y(e),Y(f),.12)
 }
 for(const [a,b,c,d,,w=.7] of amarillos)muro([a,b],[c,d],w)
 for(const [a,b,c,d,,w=.65] of verdes)muro([a,b],[c,d],w)
 for(const [a,b,c,d] of cercas)muro([a,b],[c,d],.12)
 for(const [a,b,c,d] of linderos)muro([a,b],[c,d],.24)
 for(const [[s,o],r] of [[POSTE_CAMARA,.3],[SENAL,.12],[[142.6,-10.9],.32],...pilares.map(p=>[p,.6]),...yucas.map(([s,o])=>[[s,o],.5])])muro([s-r/2,o],[s+r/2,o],r)
 // Reja del edificio de la portería roja: queda un paso de tres metros y medio.
 muro([91.2,11],[93.8,11],.12)
}

// --- Ayudas de dibujo ----------------------------------------------------------------------------------
function ayudas(k,T){
 const {b,altura,n}=k
 // Cara con y absoluta sobre `piso`, siempre mirando arriba si es techo.
 const alto=(m,c,pts,uv,lado)=>{
  const [[[ax,az]],[[bx,bz]],[[cx,cz]]]=pts,l=pts.map((v,i)=>[v,i]);if((bz-az)*(cx-ax)-(bx-ax)*(cz-az)<0)l.reverse()
  cara(b,m,c,l.map(([[[x,z],y]])=>[x,y-altura(x,z),z]),l.flatMap(([,i])=>[uv[2*i],uv[2*i+1]]),lado)
 }
 // Piso pegado al terreno entre dos s y dos o, partido para seguir la pendiente.
 const suelo=(m,c,s0,s1,o0,o1,y,lado)=>{
  if(o0>o1)[o0,o1]=[o1,o0];const g=n===2?8:n?20:40,ns=max(1,ceil((s1-s0)/g)),no=max(1,ceil((o1-o0)/g))
  for(let i=0;i<ns;i++)for(let j=0;j<no;j++){
   const a=s0+(s1-s0)*i/ns,e=s0+(s1-s0)*(i+1)/ns,p=o0+(o1-o0)*j/no,q=o0+(o1-o0)*(j+1)/no,l=[[a,p],[e,p],[e,q],[a,q]]
   poli(m,c,l,y,lado)
  }
 }
 // La piel va empacada en ±64 repeticiones alrededor de su capa: lejos del origen se pasaría a la capa vecina. 72 m es múltiplo de todas.
 const poli=(m,c,l,y,lado)=>{
  const q=l.map(([s,o])=>{const [x,z]=G(s,o);return [x,y,z]});let S=0;for(let i=0;i<q.length;i++){const a=q[i],e=q[(i+1)%q.length];S+=a[0]*e[2]-e[0]*a[2]}
  const base=72*round(l[0][0]/72),w=l.map(([s,o])=>[s-base,o]);if(S>0){q.reverse();w.reverse()}
  cara(b,m,c,q,w.flat(),lado)
 }
 // Lienzo entre dos puntos que mira al lado contrario de `dentro`.
 const pared=(P,Q,dentro,piso)=>{const u=Q[0]-P[0],v=Q[1]-P[1],fuera=-v*((P[0]+Q[0])/2-dentro[0])+u*((P[1]+Q[1])/2-dentro[1]);return fuera>0?k.lienzo(P,Q,{piso}):k.lienzo(Q,P,{piso})}
 // Disco u óvalo sobre un lienzo.
 const disco=(f,m,c,s,y,rx,ry,o,N=12,desde=0,hasta=2*PI)=>{const q=i=>{const a=desde+(hasta-desde)*min(i,N)/N;return [s+rx*cos(a),y+ry*sin(a)]};for(let i=0;i<N;i+=2){const l=[[s,y],q(i),q(i+1),q(i+2)];cara(b,m,c,l.map(([u,w])=>f.P(u,w,o)),l.flat())}}
 return {alto,suelo,poli,pared,disco}
}

// --- Fachada de una fila sobre la calle ----------------------------------------------------------------
// u va de la punta libre hacia el patio: franja clara con ventanas, ladrillo, nicho con el cuerpo rojo, ladrillo, franja, ladrillo y franja.
function remateFila(f,h,x0,d,w,E,l){
 const n=f.n,R=(a,e)=>{const p=x0+d*a,q=x0+d*e;return p<q?[p,q]:[q,p]},[mu,cu]=E.muro
 const muro=(a,e)=>{const r=R(a,e);f.cara(mu,cu,...r,-.3,MURO);if(n===2)f.cara('solid',0x8d4a38,...r,MURO-.07,MURO,.02)}
 const claro=(a,e,H=CLARO)=>f.cara('panete',E.claro,...R(a,e),-.3,H)
 const persiana=(a,e,y,Y,hoja=1)=>{const r=R(a,e);f.cara('solid',NEGRO,...r,y,Y,.02);if(n<2)return
  f.vidrio(r[0]+.05,r[1]-.05,y+.05,y+.34,.034,.42);f.cara('solid',0xdcdad2,r[0]+.05,r[1]-.05,y+.34,Y-.05,.034)
  for(let q=y+.52;q<Y-.1;q+=.19)f.cara('solid',0xaeaba2,r[0]+.05,r[1]-.05,q,q+.025,.046)
  if(hoja)f.cara('solid',NEGRO,r[0]-.05,r[1]+.05,y-.07,y,.04)}
 const conReja=(a,e,y,Y)=>{const r=R(a,e);f.cara('solid',NEGRO,...r,y,Y,.02);if(n<2)return
  f.vidrio(r[0]+.05,r[1]-.05,y+.05,Y-.05,.034,.38);f.reja(...r,y,Y,{o:.1,paso:.16,color:NEGRO,rieles:[0,.5,1]})}
 claro(0,2.15);muro(2.15,3.45)
 for(const [y,Y] of [[5.25,6.85],[2.9,4.45]])persiana(.7,1.5,y,Y)
 conReja(.7,1.5,.5,2)
 // Nicho: dos costillas claras y un panel gris que se levanta sobre el muro, con ventana ovalada.
 claro(3.45,5.75,7.4);f.cara('panete',E.panel,...R(3.85,5.35),7.4,PANEL-.1)
 for(const [a,e] of [[3.45,3.85],[5.35,5.75]])f.cara('panete',E.claro,...R(a,e),7.4,PANEL)
 if(n){f.caja('panete',E.claro,...R(3.45,5.75),MURO-.1,PANEL,-.35,-.012,{bajo:false,atras:true})}
 if(n===2){const c=x0+d*4.6;h.disco(f,'solid',NEGRO,c,9.35,.5,.42,.02);h.disco(f,'solid',0x8b9ba4,c,9.35,.43,.35,.034);f.cara('solid',NEGRO,c-.02,c+.02,9,9.7,.046)}
 conReja(4.05,5.15,.55,1.95)
 const rojo=E.rojo,osc=0x74332d
 if(l>0){
  // Norte: un solo cuerpo de lámina roja con dos ventanas corridas hacia la punta.
  f.caja('solid',rojo,...R(3.62,5.58),2.25,7.62,0,.95)
  if(n===2){
   for(const [y,Y] of [[6.15,7.2],[3.75,4.75]]){const r=R(3.72,4.95);f.cara('solid',0x2a2c2e,r[0]-.04,r[1]+.04,y-.09,Y+.03,.965);f.cara('solid',0xe8e6dd,...r,y,Y,.98);const m=(r[0]+r[1])/2;f.vidrio(r[0]+.05,m-.03,y+.05,Y-.05,.995,.5);f.vidrio(m+.03,r[1]-.05,y+.05,Y-.05,.995,.55)}
   for(let u=3.86;u<5.5;u+=.24)f.cara('solid',osc,...R(u,u+.014),2.3,3.6,.965)
  }
 }else{
  // Sur: dos vitrinas con persiana entre antepechos rojos, y un alero rojo encima.
  for(const [y,Y,o] of [[2.25,3.4,.95],[4.8,5.95,.95],[7.25,7.55,1.05]])f.caja('solid',rojo,...R(3.55,5.65),y,Y,0,o)
  for(const [y,Y] of [[3.4,4.8],[5.95,7.25]]){
   f.caja('solid',0xdad8d0,...R(3.75,5.45),y,Y,0,.72,{bajo:false})
   if(n===2){for(let q=y+.12;q<Y;q+=.17)f.cara('solid',0xb1aea4,...R(3.75,5.1),q,q+.025,.735);const r=R(5.1,5.45);f.cara('solid',NEGRO,...r,y,Y,.735);f.cara('solid',NEGRO,...R(3.7,5.5),y,y+.06,.75)}
  }
 }
 muro(5.75,7.1);claro(7.1,8.25);muro(8.25,9.55);claro(9.55,w)
 for(const [y,Y] of [[5.4,6.7],[2.95,4.25]])persiana(8.5,9.3,y,Y)
 conReja(8.5,9.3,.6,1.95)
 // Remate de las franjas claras y del ladrillo, para que el muro tenga canto desde arriba.
 if(n===2)for(const [a,e,y,c] of [[0,2.15,CLARO,E.claro],[2.15,3.45,MURO,0x9a5643],[5.75,7.1,MURO,0x9a5643],[7.1,8.25,CLARO,E.claro],[8.25,9.55,MURO,0x9a5643],[9.55,w,CLARO,E.claro]])f.hoja('solid',c,...R(a,e),-.24,y,0,y)
}
function patioFrente(f,h,a,e,E){
 // Entre las dos filas: muro claro de un piso, cuerpo de ladrillo de dos con cornisa oscura y un tercero retirado.
 const n=f.n,m=(a+e)/2,[mu,cu]=E.muro
 f.cara('panete',E.claro,a,m-.2,-.3,2.85);f.cara(mu,cu,m-.2,e,-.3,2.85)
 f.cara(mu,cu,a,e,2.85,5.75)
 if(!n)return
 f.hoja('solid',0x2f2c2a,a,e,-1.3,5.98,.28,5.78);f.cara(mu,cu,a,e,5.7,8.2,-1.3);f.hoja('solid',0x3a3836,a,e,-1.9,8.5,-.6,8.2)
 if(n<2)return
 f.cara('solid',0x2f2c2a,a,e,5.68,5.8,.28);f.cara('solid',0x9a5643,a,e,2.78,2.9,.02)
 f.ventana(a+.5,m-.4,3.6,5,{marco:0x2a2623,hojas:2,cortina:0xd8d2c4,caida:1});f.ventana(m+.4,e-.5,3.6,5,{marco:0x2a2623,hojas:2})
 f.ventana(a+.4,e-.4,6.6,7.9,{marco:0x2a2623,hojas:4,o:-1.28})
 f.porton(a+.6,a+1.5,.05,2.15,{color:0x34383a,ranuras:'h',paso:.18});f.lamina('k0',m+.9,.5,.45,.34,.03)
}
// --- Un bloque: dos filas de cuatro casas con techo a dos aguas y un patio en medio ---------------------
function* bloque(k,h,q){
 const {n,altura}=k,{l,o,f:fin,filas}=q,E=ESTILO[l],[mu,cu]=E.muro,R=azar(q.id)
 const izq=l>0?enFila(filas[1],1,o,l):enFila(filas[0],0,o,l),der=l>0?enFila(filas[0],0,o,l):enFila(filas[1],1,o,l)
 const F=k.lienzo(izq,der),piso=F.piso,ancho=r=>deLado(r,1,o)-deLado(r,0,o),wi=ancho(filas[l>0?1:0]),wd=ancho(filas[l>0?0:1])
 remateFila(F,h,0,1,wi,E,l);if(n===2)yield
 remateFila(F,h,F.L,-1,wd,E,l);if(n===2)yield
 patioFrente(F,h,wi,F.L-wd,E)
 yield
 const casas=4,paso=(fin-o)/casas
 for(const [i,fila] of filas.entries()){
  const V=(j,H,Y)=>[enFila(fila,j,H,l),piso+Y],medio=enFila(fila,.5,(o+fin)/2,l)
  for(const j of [0,1]){
   const w=h.pared(enFila(fila,j,o,l),enFila(fila,j,fin,l),medio,piso),fuera=(j===0)===(i===0),delante=dist(w.A,enFila(fila,j,o,l))<.1,X=(a,e)=>delante?[a,e]:[w.L-e,w.L-a]
   w.cara(mu,cu,0,w.L,-.4,ALERO);if(!n)continue
   if(!fuera){if(n===2)for(let c=0;c<casas;c++)for(const y of [3.7,6.2])w.lamina('co_v0',X(c*paso+3.6,0)[delante?0:1],y,1.5,1.25,.03);continue}
   for(let c=0;c<casas;c++){
    const x=c*paso
    if(!c){
     // La primera casa le da a la calle una culata ciega: ventana en arco, panel en T y cordón de ladrillo.
     const [a,e]=X(1.5,3.3),m=(a+e)/2;w.cara('panete',E.panel,a,e,4.7,7.2,.03);h.disco(w,'panete',E.panel,m,7.2,.9,.9,.03,n===2?10:6,0,PI)
     w.cara('panete',E.panel,...X(6.3,8),6.9,8.1,.03);w.cara('panete',E.panel,...X(6.8,7.5),3.2,6.9,.03)
     w.cara(mu,cu,...X(0,3.9),ALERO,MURO)
     if(n===2){w.ventana(a+.2,e-.2,4.85,6.1,{marco:0x2a2c2e,hojas:2,o:.045,cortina:0xd8d6cf,caida:.8});w.cara('solid',0x8d4a38,0,w.L,2.72,2.82,.02)
      for(const u of [4.6,9.3]){h.disco(w,'solid',NEGRO,X(u,u)[0],1.35,.32,.32,.03,8);h.disco(w,'solid',0x54616a,X(u,u)[0],1.35,.25,.25,.044,8)}}
     continue
    }
    // Las demás, puerta y ventanas parejas con una franja clara por casa.
    w.cara('panete',E.claro,...X(x+.2,x+1.9),-.3,ALERO,.02)
    if(n<2)continue
    for(const y of [.8,3.5,6.1])w.lamina('co_v6',X(x+1.05,0)[delante?0:1],y,1.1,1.25,.045)
    w.lamina('co_v0',X(x+4.6,0)[delante?0:1],6.1,1.6,1.3,.03);w.lamina('co_v0',X(x+4.6,0)[delante?0:1],3.5,1.6,1.3,.03);w.lamina('co_v9',X(x+4.2,0)[delante?0:1],.8,1.6,1.3,.03)
    const [a,e]=X(x+7.3,x+9.5);w.caja('solid',E.rojo,a,e,3,7.4,0,.7);for(const y of [3.7,6.1])w.lamina('co_v6',(a+e)/2,y,1.5,1,.72);w.porton((a+e)/2-.5,(a+e)/2+.5,.1,2.25,{color:0x4a3a30})
   }
   if(n===2)yield
  }
  // Culata del fondo.
  const a=V(0,fin,0)[0],e=V(1,fin,0)[0],z=h.pared(a,e,medio,piso);z.cara(mu,cu,0,z.L,-.4,ALERO);cara(k.b,mu,cu,[z.P(z.L,ALERO),z.P(z.L/2,CUMBRE),z.P(0,ALERO)],[z.L,ALERO,z.L/2,CUMBRE,0,ALERO])
  // Techo por casa: cada una con su tono de teja y un muro cortafuego entre las dos.
  const trozos=n===2?casas:n?2:1,p=(fin-o-.05)/trozos
  for(let c=0;c<trozos;c++)for(const j of [-1,1]){
   const H0=o+.05+c*p,H1=H0+p,al=j<0?-.035:1.035,lado=5.4,t=E.techo[floor(R()*3)]
   h.alto('eternit',t,[V(al,H0,ALERO-.05),V(.5,H0,CUMBRE),V(.5,H1,CUMBRE),V(al,H1,ALERO-.05)],[H0,0,H0,lado,H1,lado,H1,0])
  }
  if(n===2)for(let c=1;c<casas;c++)for(const j of [0,1]){
   const H=o+c*paso,Y=.24,b0=j?1:0
   h.alto('solid',0xcfcbc2,[V(b0,H-.12,ALERO+Y),V(.5,H-.12,CUMBRE+Y),V(.5,H+.12,CUMBRE+Y),V(b0,H+.12,ALERO+Y)],[0,0,0,1,1,1,1,0])
   for(const g of [-.12,.12])cara(k.b,'solid',0xb9b5ab,[V(b0,H+g,ALERO-.05),V(.5,H+g,CUMBRE-.02),V(.5,H+g,CUMBRE+Y),V(b0,H+g,ALERO+Y)].map(([[x,z],y])=>[x,y-altura(x,z),z]),[0,0,1,0,1,1,0,1])
  }
  // Claraboyas sueltas.
  if(n===2)for(let c=0;c<7;c++){const H=o+2+R()*(fin-o-4),kk=.14+R()*.22,g=R()<.5?kk:1-kk,Y=u=>ALERO+(CUMBRE-ALERO)*(1-abs(u-.5)*2)+.05,w=.045;h.alto('solid',0x5d6a72,[V(g-w,H,Y(g-w)),V(g+w,H,Y(g+w)),V(g+w,H+.9,Y(g+w)),V(g-w,H+.9,Y(g-w))],[0,0,1,0,1,1,0,1])}
  yield
 }
 // Cubiertas sueltas del patio.
 const m=n===2?9:n?3:1,PA=[0x9b9a94,0x77787a,0xb4b3ac,0x8a8178,0xc9cac6]
 for(let c=0;c<m;c++){
  const H0=o+1.4+(fin-o-2)*c/m,H1=o+1.4+(fin-o-2)*(c+1)/m,g=n===2?2:1
  for(let j=0;j<g;j++){const P=(u,H)=>{const a=deLado(filas[0],1,H),e=deLado(filas[1],0,H);return G(a+(e-a)*u,l*H)},Y=piso+2.6+R()*.9,y=Y+.25;h.alto(R()<.5?'eternit':'zinc',PA[floor(R()*5)],[[P(j/g,H0),Y],[P((j+1)/g,H0),Y],[P((j+1)/g,H1),y],[P(j/g,H1),y]],[0,H0,3,H0,3,H1,0,H1])}
 }
 yield
}

// --- Portería: pórtico de ladrillo con reja negra y casetas a los lados -------------------------------------
function rejaNegra(k,P,Q,piso,alto=2.45){
 const f=k.lienzo(P,Q,{piso}),n=k.n,L=f.L
 for(const [a,e] of [[0,.08],[L-.08,L],[L/2-.03,L/2+.03]])f.cara('solid',NEGRO,a,e,.3,alto)
 const p=n===2?.15:.5;for(let y=.36;y<alto;y+=p)f.cara('solid',0x24272a,0,L,y,y+(n===2?.062:.2),.012)
}
function* porteria(k,h,p,E){
 const {n}=k,{l,o,hondo,x0,x1,a,b}=p,piso=k.altura(...G((x0+x1)/2,l*o)),Q=(s,H)=>G(s,l*H),[mu,cu]=E.muro
 const f=l>0?k.lienzo(Q(x1,o),Q(x0,o),{piso}):k.lienzo(Q(x0,o),Q(x1,o),{piso}),W=f.L,ALTO=3.7,luz=2.75
 // Pilastras a todo el fondo, dinteles adelante y atrás, y cubierta de teja gris con caballete.
 for(const u of p.mz?[l>0?0:W-PIL]:[0,W-PIL])f.caja(mu,cu,u,u+PIL,-.2,ALTO,-hondo,0,{atras:true})
 if(p.mz)k.b.rod('cement',0xbab7ae,...(([x,z])=>[[x,.1,z],[x,luz,z]])(Q(x0+.32,o+.3)),.3,.3,n===2?10:6)
 f.caja(mu,cu,p.mz?PIL:0,W,luz,ALTO,-.32,.05,{atras:true});if(!p.mz)f.caja(mu,cu,PIL,W-PIL,luz,ALTO,-hondo,-hondo+.3,{atras:true})
 if(!p.mz){f.hoja('eternit',0xb9b7b0,PIL,W/2,-.3,3.52,-hondo+.3,3.52);f.hoja('eternit',0xaeaca6,W/2,W-PIL,-.3,3.52,-hondo+.3,3.52);if(n===2){f.hoja('solid',0xdedcd5,W/2-.1,W/2+.1,-.3,3.56,-hondo+.3,3.56);f.cara('solid',0xdedcd5,0,W,ALTO,ALTO+.05,.05)}}
 else if(n)f.cara('solid',0xe4e2da,0,W,luz-.07,luz+.03,.07)
 // Casetas de techo blanco.
 for(const [u,v] of [[a,x0],[x1,b]])if(v-u>.5){
  const r=[Q(u,o+.15),Q(v,o+.15),Q(v,o+hondo),Q(u,o+hondo)],H=p.mz?3.55:2.95,{lienzos}=k.volumen(r,{piso,alto:H,muro:E.muro,techo:['plancha',0xf2f0ea],antepecho:.3,remate:0xd9d6cd})
  const m=lienzos.map(w=>({w,c:dist([(w.A[0]+w.B[0])/2,(w.A[1]+w.B[1])/2],G((u+v)/2,l*2))})).sort((x,y)=>x.c-y.c)[0].w
  if(n===2&&!p.mz){m.ventana(m.L/2-.42,m.L/2+.42,1.35,2.35,{marco:NEGRO,hojas:1,tono:.4});m.reja(m.L/2-.42,m.L/2+.42,1.35,2.35,{o:.08,paso:.14,color:NEGRO})}
  if(p.mz){
   // La portería de la foto: remate más alto a la izquierda, paño rojo hundido y ojo de buey negro.
   m.caja(mu,cu,0,1.35,3.8,4.2,-.35,.03,{atras:true});m.cara('solid',0x9c3a35,1.5,m.L-.15,3.05,3.78,.03)
   if(n===2){h.disco(m,'solid',NEGRO,m.L-.75,1.55,.52,.52,.03);h.disco(m,'solid',0x3b4347,m.L-.75,1.55,.4,.4,.045)}
  }
 }
 yield
 const {cerrada:[c,d],abierta:[e,g]}=hojasDe(p)
 rejaNegra(k,Q(...c),Q(...d),piso);rejaNegra(k,Q(...e),Q(...g),piso)
 if(n===2&&p.mz){f.texto('54C 10',W*.3,3.0,.27,0x3a2a22,{o:.075,grueso:.17});f.texto('MZ. 6',W*.68,3.0,.24,0x3a2a22,{o:.075,grueso:.17})}
 if(n===2)f.caja('solid',0xe9e7e0,W*.12,W*.12+.28,3.42,3.58,.05,.3)
 yield
}

// --- Suelo: entradas, bahías, jardines, setos y pintura ---------------------------------------------------
const TINTA=.212,BLANCO=0xd9d8d0,AMARILLO=0xd9a232,RAYAS=[0xe0ae2c,0x26272a]
function* piso(k,h){
 const {n,b,id}=k,aqui=(s,o)=>celdaDe(G(s,o))===id,tramo=(m,c,a,e,o,O,y,lado)=>{if(aqui((a+e)/2,(o+O)/2))h.suelo(m,c,a,e,o,O,y,lado)}
 for(const p of porterias){
  if(p.celda!==id)continue
  const {l,o,x0,x1}=p,g=l>0?bloques.filter(q=>q.l>0):bloques.filter(q=>q.l<0)
  // Entrada en concreto de la calzada a la reja, con su cuña al asfalto, y patio en adoquín hasta el fondo.
  h.suelo('losas',0xd9d6cc,x0-.1,x1+.1,l*VIA,l*(o+.4),.312)
  if(n)h.poli('losas',0xcac7bd,[[x0-.3,l*(VIA-.42)],[x1+.3,l*(VIA-.42)],[x1+.1,l*(VIA+.03)],[x0-.1,l*(VIA+.03)]],.31) // el borde bajo se hunde en el asfalto
  const lado=j=>H=>{const q=g.map(q=>q.filas[j?1:0]).map(r=>deLado(r,j,H)).filter(v=>j?v<=p.x1:v>=p.x0);return q.length?(j?max(...q):min(...q)):j?p.a-.3:p.b+.3}
  const bajo=lado(1),altoS=lado(0),m=n===2?6:n?2:1
  for(let i=0;i<m;i++){const H0=o+.4+(61-o)*i/m,H1=o+.4+(61-o)*(i+1)/m,B=H=>max(bajo(H),p.a-6),A=H=>min(altoS(H),p.b+2);h.poli('adoquin',l>0?0xf6c4ae:0xeebba8,[[B(H0),l*H0],[A(H0),l*H0],[A(H1),l*H1],[B(H1),l*H1]],.2)}
 }
 yield
 // Jardines entre el andén y las fachadas.
 for(const q of bloques){
  if(q.celda!==id)continue
  const a=deLado(q.filas[0],0,q.o)-.1,e=deLado(q.filas[1],1,q.o)+.1,bah=bahias.find(v=>v.l===q.l&&v.a<e&&v.b>a)
  if(q.o<13){h.suelo('losas',0xcfccc3,a,e,q.l*ANDEN,q.l*7,.296);h.suelo('co_seto',0x9fc17c,a,e,q.l*7,q.l*q.o,.25)}
  else if(bah){h.suelo('co_seto',0x9fc17c,a,e,q.l*FONDO,q.l*q.o,.25);for(const [u,v] of [[a,bah.a],[bah.b,e]])if(v-u>.4)h.suelo(u>310?'losas':'co_seto',u>310?0xd2cfc5:0x9fc17c,u,v,q.l*ANDEN,q.l*FONDO,.25)}
  if(n===2)yield
 }
 for(const {l,a,b:e,n:c,celda} of bahias){
  if(celda!==id)continue
  h.suelo(l>0?'losas':'adoquin',l>0?0xd2cfc5:0xb9a79b,a,e,l*ANDEN,l*FONDO,.3)
  if(n)h.poli('losas',0xcac7bd,[[a,l*(VIA-.4)],[e,l*(VIA-.4)],[e,l*(VIA+.03)],[a,l*(VIA+.03)]],.309)
  if(n===2)for(let i=0;i<=c;i++){const s=a+(e-a)*i/c;h.poli('paint',AMARILLO,[[s-.05,l*6.35],[s+.05,l*6.35],[s+.05,l*11.05],[s-.05,l*11.05]],.311)}
  if(n)h.poli('paint',AMARILLO,[[a,l*11.02],[e,l*11.02],[e,l*11.12],[a,l*11.12]],.311)
  yield
 }
 // Bahía de la Carrera 55A en adoquín, prado hasta las fachadas y jardín cercado en la esquina.
 if(aqui(320,38)||aqui(323,50)){
  const q=bloques.find(q=>q.id===2212554379),muro=o=>deLado(q.filas[1],1,o)+.05,m=n===2?6:n?2:1,[A,B]=BAHIA55
  for(let i=0;i<m;i++){const H0=A+(B-A)*i/m,H1=A+(B-A)*(i+1)/m;if(!aqui(anden55((H0+H1)/2)-4,(H0+H1)/2))continue
   h.poli('adoquin',0xe6b09a,[[anden55(H0)-5.6,H0],[anden55(H0)+.05,H0],[anden55(H1)+.05,H1],[anden55(H1)-5.6,H1]],.3)
   h.poli('co_seto',0x9fc17c,[[muro(H0),H0],[anden55(H0)-5.6,H0],[anden55(H1)-5.6,H1],[muro(H1),H1]],.25)}
  if(aqui(320,12))for(const l of [[[316,11.6],[322.4,8],[326.2,14.5],[muro(14.6),14.6]],[[muro(14.6),14.6],[326.2,14.5],[325.8,A],[muro(A),A]]])h.poli('co_seto',0x9fc17c,l,.31)
  yield
 }
 // Prado y patio de los edificios altos.
 tramo('co_seto',0x9fc17c,51.8,90,ANDEN,12.6,.25);tramo('co_seto',0x9fc17c,6,27,ANDEN,12.4,.25);tramo('co_seto',0x9fc17c,121.4,133.6,ANDEN,24,.25);tramo('co_seto',0x9fc17c,103.6,121.4,FONDO,12.4,.25)
 tramo('adoquin',0xf6c4ae,91,97.8,VIA,11,.312);tramo('adoquin',0xf6c4ae,90.6,101,11,34,.2)
 tramo('losas',0xcfccc3,134.2,137.4,ANDEN,40,.2)
 yield
}
// Sardinel a rayas negras y amarillas: el borde de la calzada junto a cada entrada y la media luna que lleva a la reja.
function* sardineles(k){
 const {n,b,id}=k;if(n<2)return
 const franja=(p,q,P,Q,c)=>{b.face('solid',[[P[0],.355,P[1]],[Q[0],.355,Q[1]],[q[0],.355,q[1]],[p[0],.355,p[1]]],c);b.face('solid',[[p[0],.2,p[1]],[q[0],.2,q[1]],[q[0],.355,q[1]],[p[0],.355,p[1]]],c)}
 const medias=porterias.flatMap(p=>[[p.x1+.1,1,p.l,p.celda],[p.x0-.1,-1,p.l,p.celda]])
 let c=0
 for(const [s,d,l,celda] of medias){
  if(celda!==id)continue
  // Cuarto de óvalo de la reja al sardinel, y metro y medio más por el borde de la calzada.
  const A=t=>[s+d*2*(1-cos(t)),l*(ANDEN+.6-(ANDEN+.6-VIA)*sin(t))],m=9
  for(let i=0;i<m;i++){const t=PI/2*i/m,T=PI/2*(i+1)/m,p=A(t),q=A(T),g=(r,a)=>G(r[0]+d*.17*cos(a),r[1]+l*.17*sin(a));franja(G(...p),G(...q),g(p,t),g(q,T),RAYAS[i%2])}
  for(let i=0;i<4;i++){const u=s+d*(2+i*.42),v=u+d*.42;franja(G(u,l*(VIA-.045)),G(v,l*(VIA-.045)),G(u,l*(VIA+.17)),G(v,l*(VIA+.17)),RAYAS[(i+1)%2])}
  // Bolardo rayado donde la media luna llega a la calzada.
  const [x,z]=G(s+d*1.95,l*(VIA+.42));for(let i=0;i<4;i++)b.rod('solid',RAYAS[i%2],[x,.28+i*.2,z],[x,.48+i*.2,z],.055,.055,5)
  if(++c%6===0)yield
 }
 yield
}
function* setos(k){
 const {n,b,id}=k
 if(!n)return
 let c=0
 const ORO=n===2?[0xb9a62f,0xc2ab35,0xa99a2c,0xbfa93a]:[0xd2b034,0xdfc046,0xbf9c2a,0xd8bb50],BROTE=[705/1024,1-650/1024,818/1024,1-548/1024]
 for(const [a,o,e,O,alto=.72,ancho=.7] of amarillos){
  const p=G(a,o),q=G(e,O);if(celdaDe([(p[0]+q[0])/2,(p[1]+q[1])/2])!==id)continue
  // Duranta: bulto amarillo de alturas disparejas.
  const l=dist(p,q),u=(q[0]-p[0])/l,v=(q[1]-p[1])/l,R=azar(round(a*31+o)),m=max(1,round(l/(n===2?.9:3.5))),w=ancho/2,Q=(s,t,y)=>[p[0]+u*s-v*t,y,p[1]+v*s+u*t]
  let h0=alto*(.85+.25*R()),w0=w*(.82+.3*R());const S=0x6f6a25,z=n===2?.74:1,T=[[0,1,0],[0,1,0],[0,1,0],[0,1,0]],F=(q,a,c,g=0)=>b.face('follaje',q,[a,a,c,c],[BROTE[g?2:0],BROTE[1],BROTE[g?0:2],BROTE[1],BROTE[g?0:2],BROTE[3],BROTE[g?2:0],BROTE[3]],T)
  b.face('solid',[Q(0,-w0,.1),Q(0,w0,.1),Q(0,w0*.8,h0*z),Q(0,-w0*.8,h0*z)],[S,S,ORO[2],ORO[2]])
  for(let i=0;i<m;i++){
   const s=l*i/m,t=l*(i+1)/m,h1=alto*(.82+.32*R()),w1=w*(.8+.34*R()),C=ORO[floor(R()*4)],d=.8
   const H=h0*z,J=h1*z
   b.face('solid',[Q(t,-w1,.1),Q(s,-w0,.1),Q(s,-w0*d,H),Q(t,-w1*d,J)],[S,S,C,C]);b.face('solid',[Q(s,w0,.1),Q(t,w1,.1),Q(t,w1*d,J),Q(s,w0*d,H)],[S,S,C,C]);b.face('solid',[Q(s,w0*d,H),Q(t,w1*d,J),Q(t,-w1*d,J),Q(s,-w0*d,H)],C)
   if(n===2){
    // Hojas doradas pegadas al bulto por los dos lados y paradas encima en zigzag: rompen el canto recto.
    const g=i%2,W=w*1.12,A=0xd9b64a,B=0xffdc62
    F([Q(s-.06,-W,.12),Q(t+.06,-W,.12),Q(t+.06,-W*.86,h1*1.06),Q(s-.06,-W*.86,h0*1.06)],A,B,g);F([Q(s-.06,W,.12),Q(t+.06,W,.12),Q(t+.06,W*.86,h1*1.06),Q(s-.06,W*.86,h0*1.06)],A,B,!g)
    F([Q(s,-w*.8,h0*.6),Q(t,w*.8,h1*.6),Q(t,w*.7,h1*1.2),Q(s,-w*.7,h0*1.2)],B,0xfff08c,g);F([Q(s,w*.8,h0*.6),Q(t,-w*.8,h1*.6),Q(t,-w*.7,h1*1.15),Q(s,w*.7,h0*1.15)],B,0xffe67a,!g)
    F([Q(s-.1,-w*1.05,h0*.86),Q(t+.1,-w*1.05,h1*.88),Q(t+.1,w*1.05,h1*.96),Q(s-.1,w*1.05,h0*.92)],0xffe67a,0xffe67a,g)
   }
   h0=h1;w0=w1
  }
  b.face('solid',[Q(l,w0,.1),Q(l,-w0,.1),Q(l,-w0*.8,h0*z),Q(l,w0*.8,h0*z)],[S,S,ORO[2],ORO[2]])
  if(n===2)for(const [x,H] of [[-.12,alto],[l+.12,h0]]){F([Q(x,-w*1.15,.1),Q(x,w*1.15,.1),Q(x,w,H*1.12),Q(x,-w,H*1.12)],0xd9b64a,0xffe67a);F([Q(x*.96,w*1.1,.05),Q(x*.96,-w*1.1,.05),Q(x*.96,-w*.9,H*.95),Q(x*.96,w*.9,H*.95)],0xd9b64a,0xffe67a,1)}
  if(n===2||++c%6===0)yield
 }
 yield
 for(const [a,o,e,O,alto=.95,ancho=.65] of verdes){
  const p=G(a,o),q=G(e,O);if(celdaDe([(p[0]+q[0])/2,(p[1]+q[1])/2])!==id)continue
  k.seto(p,q,{alto,ancho,verdes:[0x66804a,0x6f8a50,0x5d7644],pie:0x445437})
  if(n===2){
   // La tapa del seto común es lisa: encima va la piel de seto, partida para seguir la pendiente.
   const L=dist(p,q),c=ceil(L/8),U=(q[0]-p[0])/L,V=(q[1]-p[1])/L,w=ancho*.44,Q=(s,t)=>[p[0]+U*s-V*t,alto*1.01,p[1]+V*s+U*t]
   for(let i=0;i<c;i++){const x=L*i/c,X=L*(i+1)/c;cara(b,'co_seto',0xc4d8a4,[Q(x,w),Q(X,w),Q(X,-w),Q(x,-w)],[x,ancho,X,ancho,X,0,x,0])}
   const l=L,u=(q[0]-p[0])/l*.02,v=(q[1]-p[1])/l*.02,g=ancho*24;for(const [[x,z],d] of [[p,-1],[q,1]])cara(b,'co_seto',0xc4d8a4,[[x+u*d-v*g,0,z+v*d+u*g],[x+u*d+v*g,0,z+v*d-u*g],[x+u*d+v*g,alto*.95,z+v*d-u*g],[x+u*d-v*g,alto*.95,z+v*d+u*g]],[0,0,ancho,0,ancho,alto,0,alto])}
  if(++c%4===0)yield
 }
 yield
 for(const [a,o,e,O,alto] of cercas){
  const p=G(a,o),q=G(e,O);if(celdaDe([(p[0]+q[0])/2,(p[1]+q[1])/2])!==id)continue
  const f=k.lienzo(p,q);f.reja(0,f.L,.28,alto+.25,{o:0,paso:.17,color:NEGRO,grueso:.02,puntas:.1,rieles:[.06,.88]})
  for(let s=0;s<=f.L+.01;s+=f.L/max(1,round(f.L/2.6)))k.poste(f.punto(s),.1,alto+.35,.035,NEGRO)
  yield
 }
 for(const [a,o,e,O,alto] of linderos){
  const p=G(a,o),q=G(e,O);if(celdaDe([(p[0]+q[0])/2,(p[1]+q[1])/2])!==id)continue
  const f=k.lienzo(p,q);f.caja('co_arena',0xffc3a0,0,f.L,-.2,alto,-.12,.12,{atras:true,tapa:'solid',ctapa:0xe4e1d8});yield
 }
}
function* matas(k,h){
 const {n,b,id}=k;if(!n)return
 // Yucas: varios troncos torcidos, cada uno con su penacho de hojas en punta y la falda seca debajo.
 for(const [s,o,alto,m] of yucas){
  const [x,z]=G(s,o);if(celdaDe([x,z])!==id)continue
  const R=azar(round(s*13+o*7))
  for(let i=0;i<m;i++){
   const g=i*2*PI/m+R()*.8,r=m>1?.35+.75*R():0,H=alto*(i?.55+.38*R():1)-.7,a=[x+cos(g)*.18*min(1,r),.1,z+sin(g)*.18*min(1,r)],c=[x+cos(g)*r,H,z+sin(g)*r]
   b.rod('trunk',0xa8977d,a,c,.13,.08,n===2?5:3)
   const hojas=n===2?26:9
   for(let j=0;j<hojas;j++){
    const w=j*2.39996+g,e=-.55+1.95*(j/(hojas-1)),L=.78+.24*R(),q=.055*(n===2?1:2.4),ce=cos(e),u=cos(w),v=sin(w),P=[c[0]+u*ce*L,H+.18+sin(e)*L,c[2]+v*ce*L],y=H+.1
    const C=e<-.1?0x5d7340:j%3?0x7f9a55:0x93ab66;b.face('solid',[[c[0]-v*q,y,c[2]+u*q],[c[0]+v*q,y,c[2]-u*q],P],[0x44582f,0x44582f,C])
   }
   if(n===2)for(let j=0;j<8;j++){const w=j*PI/4+.3,u=cos(w),v=sin(w);b.face('solid',[[c[0]-v*.11,H+.1,c[2]+u*.11],[c[0]+v*.11,H+.1,c[2]-u*.11],[c[0]+u*.34,H-.62-.2*R(),c[2]+v*.34]],j%2?0xa58c5c:0x8d774d)}
  }
  yield
 }
 // Arbustos y rosales pegados a las fachadas.
 const VERDES=[0x6f8a52,0x86a35c,0x5f7a48]
 let c=0
 for(const q of bloques){
  if(q.celda!==id)continue
  const R=azar(q.id>>3),a=deLado(q.filas[0],0,q.o),e=deLado(q.filas[1],1,q.o),d=q.o<13?q.o-3:q.o-1.6
  for(let i=0,m=n===2?11:5;i<m;i++){
   const s=a+1+(e-a-2)*(i+.5*R())/m,H=d+R()*(q.o-d-.7),p=G(s,q.l*H),flor=R()
   if(flor<.4)k.arbusto(p,{r:.6+.3*R(),alto:.9+.7*R(),verde:VERDES[i%3],flor:flor<.2?0xf08aa0:flor<.3?0xe05a86:0xf4e27a,y:.2})
   else{const r=.5+.35*R();k.arbusto(p,{r:r*1.25,alto:r*2,verde:VERDES[i%3],y:.2})}
  }
  if(++c%3===0)yield
 }
 // Buganvil junto a la portería del 54C-84.
 {const p=G(279,8.6);if(celdaDe(p)===id)for(let i=0;i<4;i++)k.arbusto([p[0]+cos(i*1.9)*.7,p[1]+sin(i*1.9)*.7],{r:1.1,alto:1.7+.3*i,verde:0xd84a6a,flor:0xf0567e,y:.2})}
 // Flor amarilla sobre las copas de los alcaparros y de los dos árboles del borde del parque.
 if(n===2)for(const [x,z,alto,,taxon] of plantados[id]??[]){
  if(taxon!==22&&(taxon!==5||alto<7))continue
  const R=azar(round(x*10)),w=alto*(taxon===5?.33:.17)
  for(let i=0;i<84;i++){
   const g=R()*2*PI,e=-.15+1.25*R(),u=cos(g)*cos(e),v=sin(g)*cos(e),q=.74+.36*R(),X=x+u*w*q,Z=z+v*w*q,Y=alto*.64+sin(e)*alto*.27*q,t=.06+.08*R(),C=i%3?0xeca21c:0xf8bd34
   for(const g of [0,1.4])b.face('solid',[[X-v*t+u*t*g,Y-t*.7,Z+u*t+v*t*g],[X+v*t+u*t*g,Y-t*.2,Z-u*t+v*t*g],[X-u*t*.3+v*t*g,Y+t*1.1,Z-v*t*.3-u*t*g]],C,undefined,[[u,.8,v],[u,.8,v],[u,.8,v]])
  }
  yield
 }
 yield
}
// Ramas tupidas de las araucarias y mechones colgantes del pino llorón, sobre el árbol que ya pone el arbolado. [s, o, alto, radio].
const araucarias=[[290.6,7,9,3.1],[274.6,9.2,10.5,2.7],[264.8,9.3,14.5,4],[258.8,4.75,8.6,2.2],[219,8.9,8.4,2.2]],llorones=[[277.9,-4.2,14.8,5.6]]
const AGUJA=[526/1024,1-660/1024,668/1024,1-520/1024]
function* ramas(k){
 const {n,b,id}=k;if(n<2)return
 const [p,q,P,Q]=AGUJA,uv=[p,q,P,q,P,Q,p,Q],m=(q+Q)/2
 for(const [s,o,alto,radio] of araucarias){
  const [x,z]=G(s,o);if(celdaDe([x,z])!==id)continue
  const R=azar(round(s*17)),pisos=round(alto*1.15)
  for(let i=0;i<pisos;i++){
   const f=i/(pisos-1),y=alto*(.15+.83*f),r=radio*(1-f)**.72*(.86+.24*R())+.18,M=f>.8?6:9,g=R()*6
   for(let j=0;j<M;j++){
    // Cada rama es un caballete de dos láminas: se ve de frente, de lado y desde abajo.
    const a=g+j*2*PI/M+(R()-.5)*.4,u=cos(a),v=sin(a),q=(u*N[0]+v*N[1])*-sign(o),largo=r*(.82+.3*R()),l=y<5.4&&q>-.3?min(largo,(abs(o)-VIA-.75)/max(.05,q)):largo,w=.3+.2*l,sube=l*(.02+.34*f)-.12,c=R()<.35?0xd9dc8c:0xa9bb78,H=[u*.4,.85,v*.4],nn=[H,H,H,H]
    if(l>.55)for(const d of [-1,1])b.face('follaje',[[x,y,z],[x+u*l,y+sube,z+v*l],[x+u*l-v*w*d,y+sube-w*.75,z+v*l+u*w*d],[x-v*w*d*.7,y-w*.75,z+u*w*d*.7]],[0x6d7c52,c,c,0x6d7c52],[m,m,P,m,P,d>0?Q:AGUJA[1],m,d>0?Q:AGUJA[1]],nn)
   }
  }
  yield
 }
 for(const [s,o,alto,radio] of llorones){
  const [x,z]=G(s,o);if(celdaDe([x,z])!==id)continue
  const R=azar(round(s*11))
  for(let i=0;i<120;i++){
   const a=i*2.39996,q=radio*(.35+.68*R()),y=alto*(.42+.4*R())*(1-.12*q/radio),L=1.7+1.3*R(),w=.55+.35*R(),X=x+cos(a)*q,Z=z+sin(a)*q,g=R()*PI,c=R()<.4?0xbccba0:0x93a888,M=[cos(a)*.6,.7,sin(a)*.6]
   if(y-L<4.5&&abs(sobre165(X,Z)[1])<VIA+1.25)continue // nada cuelga sobre los carros
   for(const t of [g,g+1.6]){const u=cos(t)*w,v=sin(t)*w;b.face('follaje',[[X-u,y,Z-v],[X-u*1.3,y-L,Z-v*1.3],[X+u*1.3,y-L,Z+v*1.3],[X+u,y,Z+v]],[0x66785c,c,c,0x66785c],uv,[M,M,M,M])}
  }
  yield
 }
}
function* pintura(k,h){
 const {n,id}=k;if(!n)return
 const aqui=s=>celdaDe(G(s,0))===id
 // Doble línea amarilla: se corta en las placas de concreto y no existe frente al parque.
 for(const [a,e] of [[18.4,49.4],[136.4,185],[189.2,222.7],[226.4,260.6],[262.2,321.4]]){
  const m=ceil((e-a)/(n===2?6:16));for(let i=0;i<m;i++){const s=a+(e-a)*i/m,t=a+(e-a)*(i+1)/m;if(aqui((s+t)/2))for(const o of [-.17,.17])h.poli('paint',AMARILLO,[[s,o-.06],[t,o-.06],[t,o+.06],[s,o+.06]],TINTA)}
 }
 // Placas de concreto que cruzan la calzada, con su reductor pintado.
 for(const [a,e] of [[185.2,189],[222.9,226.2],[260.8,262]])if(aqui(a)){h.suelo('losas',0xb9b7af,a,e,-VIA+.05,VIA-.05,.2075);if(n===2)for(let o=-3.3;o<3.2;o+=.9)h.poli('paint',AMARILLO,[[a+.1,o],[a+.35,o],[a+.35,o+.5],[a+.1,o+.5]],TINTA+.003)}
 yield
 if(aqui(10)){h.suelo('losas',0xc2c0b8,5.4,15,-VIA+.05,VIA-.05,.2075);for(const [a,e] of [[5.4,7.2],[13.2,15]])h.poli('paint',AMARILLO,[[a,-3.5],[e,-3.5],[e,3.5],[a,3.5]],TINTA+.003);h.poli('paint',BLANCO,[[17.6,-3.4],[18,-3.4],[18,-.3],[17.6,-.3]],TINTA)}
 if(n<2){yield;return}
 const occ=[U[0],U[1]]
 if(aqui(267)){
  // El 30 en su óvalo, para quien va al occidente.
  const c=[267.2,1.82],m=28;for(let i=0;i<m;i++){const P=(r,j)=>{const t=2*PI*j/m;return [c[0]+2.3*r*cos(t),c[1]+1.08*r*sin(t)]};h.poli('paint',BLANCO,[P(1,i),P(1,i+1),P(.86,i+1),P(.86,i)],TINTA)}
  k.letrero('30',G(266.1,1.82),occ,2.2,1.05,BLANCO,TINTA+.002)
  yield
 }
 if(aqui(282)){h.poli('paint',AMARILLO,[[279.9,1.82],[282,.82],[284.1,1.82],[282,2.82]],TINTA);h.poli('paint',0x35363a,[[280.5,1.82],[282,1.08],[283.5,1.82],[282,2.56]],TINTA+.003)
  // Peatón del aviso de paso.
  for(const q of [[[281.6,1.75],[282.4,1.75],[282.4,1.9],[281.6,1.9]],[[282.45,1.74],[282.75,1.74],[282.75,1.92],[282.45,1.92]],[[281,1.55],[281.65,1.78],[281.65,1.86],[281,1.65]],[[281,2],[281.65,1.8],[281.65,1.88],[281,2.1]]])h.poli('paint',AMARILLO,q,TINTA+.006)}
 if(aqui(318)){
  k.letrero('PARE',G(317.2,1.85),occ,2.3,2.2,BLANCO,TINTA);h.poli('paint',BLANCO,[[321.8,.35],[322.3,.35],[322.3,3.45],[321.8,3.45]],TINTA)
  // Flecha a los dos lados.
  h.poli('paint',BLANCO,[[308.4,1.75],[312,1.75],[312,1.92],[308.4,1.92]],TINTA);for(const j of [-1,1]){h.poli('paint',BLANCO,[[311.8,1.84],[312.2,1.84],[312.9,1.84+j*.6],[312.5,1.84+j*.6]],TINTA+.001);h.poli('paint',BLANCO,[[312.1,1.84+j*.5],[313.4,1.84+j*.62],[312.6,1.84+j*1.2]],TINTA+.002)}
 }
 yield
 // Filas de estoperoles.
 let i=0;for(const s of [321,314.6,315.15,308.2,299,299.55,268.8])if(aqui(s))for(let o=-3.35+(i++%2)*.26;o<3.4;o+=.52)h.poli('solid',0xf0f0ec,[[s-.055,o-.055],[s+.055,o-.055],[s+.055,o+.055],[s-.055,o+.055]],.216)
 yield
}
function* mobiliario(k,h,T){
 const {n,b,id,altura}=k
 if(!n||celdaDe(G(...POSTE_CAMARA))!==id)return
 // Poste de la cámara: gabinete blanco arriba y domo colgando.
 const [x,z]=G(...POSTE_CAMARA),giro=Math.atan2(U[1],U[0]);b.rod('cement',0xb3b1a9,[x,.1,z],[x,9.4,z],.15,.1,n===2?10:5)
 b.box('solid',0xdfe0db,x,9.85,z,.55,.8,.5,giro);if(n===2){b.box('solid',0xb9bbb6,x,9.85,z,.57,.06,.52,giro);const [u,v]=G(POSTE_CAMARA[0],POSTE_CAMARA[1]-.55);b.rod('solid',0x2b2d2f,[x,8.9,z],[u,8.7,v],.025,.025,5);b.rod('solid',0xe4e5e1,[u,8.72,v],[u,8.48,v],.09,.11,8);b.rod('solid',0x2a2d30,[u,8.48,v],[u,8.36,v],.1,.05,8);const w=G(POSTE_CAMARA[0]-.17,POSTE_CAMARA[1]);b.box('solid',0xe6e5df,w[0],2.9,w[1],.02,1,.95,giro)}
 // No parquear: mira hacia quien viene del occidente.
 const [a,c]=G(...SENAL);b.rod('solid',0xe3e3df,[a,.2,c],[a,2.95,c],.03,.03,6)
 const s0=G(SENAL[0]+.045,SENAL[1]+.32),s1=G(SENAL[0]+.045,SENAL[1]-.32),f=k.lienzo(s0,s1),m=f.L/2
 h.disco(f,'solid',0xb3201f,m,2.72,.34,.34,.002);h.disco(f,'solid',0xf1f0ea,m,2.72,.27,.27,.014)
 if(n===2){f.texto('P',m,2.53,.36,NEGRO,{o:.026,grueso:.2});const g=.03;b.face('solid',[f.P(m-.2-g,2.92-g,.038),f.P(m-.2+g,2.92+g,.038),f.P(m+.2+g,2.52+g,.038),f.P(m+.2-g,2.52-g,.038)],0xb3201f);f.cara('solid',0xf1f0ea,m-.27,m+.27,2.02,2.3,.01);for(const y of [2.1,2.19])f.cara('solid',0x3a3c3e,m-.2,m+.2,y,y+.03,.022)}
 yield
 // Luminaria de concreto, algo ladeada y con el pie blanco.
 {const p=G(142.6,-10.9),q=G(142.9,-10.7),c=G(142.1,-8.6);b.rod('solid',0xe6e4dc,[p[0],.1,p[1]],[p[0],1.1,p[1]],.15,.145,8);b.rod('cement',0xb0aea4,[p[0],1.1,p[1]],[q[0],8.8,q[1]],.145,.09,n===2?8:5);b.rod('solid',0x9a9c9a,[q[0],8.6,q[1]],[c[0],9.1,c[1]],.035,.035,4);b.box('solid',0x7b7e7e,c[0],9.1,c[1],.3,.12,.6,giro)}
 // Pilares de la entrada al parque.
 for(const p of pilares){const [x,z]=G(...p);b.box('cement',0x6f6c66,x,.95,z,.55,1.7,.55,giro);b.box('solid',0xd8a72e,x,1.98,z,.57,.36,.57,giro);b.box('cement',0xc9c6bd,x,2.24,z,.74,.16,.74,giro)}
 yield
}

// --- Edificios altos ---------------------------------------------------------------------------------------
const NARANJA=['co_arena',0xffd9c2],PISO=2.66
function* edificios(k,h){
 const {id,n}=k
 if(!n)return
 if(id==='-15_-26'){
  yield* mazuren382(k,h)
  // Portería de ladrillo con techo blanco volado y reja negra.
  const r=[G(98.3,6.2),G(103.2,6.3),G(102.9,11.1),G(97.9,11)],{piso}=k.volumen(r,{alto:2.9,muro:NARANJA,techo:['plancha',0xf2f0ea],antepecho:.25,remate:0xd9d6cd})
  h.alto('plancha',0xf4f2ec,[[G(91,10.4),piso+3.3],[G(105.2,10.4),piso+3.3],[G(105.2,12.4),piso+3.3],[G(91,12.4),piso+3.3]],[0,0,14,0,14,2,0,2])
  const f=k.lienzo(G(105.2,10.4),G(91,10.4),{piso});f.cara('solid',0xe9e7df,0,f.L,3.05,3.34,.01)
  if(n===2){for(const s of [91.2,97.5])k.poste(G(s,11.2),.1,3.2,.09,0xb9b7af,'cement');const g=k.lienzo(G(102.2,6.27),G(99.3,6.2),{piso});g.ventana(.3,2.6,1,2.2,{marco:NEGRO,hojas:3})}
  rejaNegra(k,G(93.8,11),G(91.2,11),piso,2.3);yield
 }
 for(const [celda,ring,s0] of altosLargos)if(celda===id){
  const {lienzos,piso}=k.volumen(ring,{alto:5*PISO,muro:NARANJA,techo:['plancha',0xc3c4c4],antepecho:.7,remate:0xa65f48});yield
  for(const f of lienzos){if(f.L<14)continue;const m=[(f.A[0]+f.B[0])/2,(f.A[1]+f.B[1])/2],alFrente=sobre165(...m)[1]<14;yield* moduloLargo(k,f,alFrente)}
 }
 for(const [celda,ring] of blancos)if(celda===id){
  // Bloques blancos de atrás: casi no se ven desde la calle.
  const {lienzos}=k.volumen(ring,{alto:5*2.55,muro:['panete',0xe9e6dd],techo:['eternit',0xc9c7c0],antepecho:.2});yield
  for(const f of lienzos){if(f.L<14)continue;for(let p=0;p<5;p++){f.cara('solid',0x3d4448,.4,f.L-.4,p*2.55+1.05,p*2.55+2.2,.02);if(n===2)for(let x=2.6;x<f.L-.5;x+=2.6)f.cara('panete',0xe9e6dd,x-.18,x+.18,p*2.55+1.05,p*2.55+2.2,.035)}yield}
 }
}
const altosLargos=[
 ['-15_-26',[[30.9,27.5],[30.9,15.4],[32.1,15.4],[32.1,12.8],[49.6,12.8],[49.6,15.5],[51.9,15.5],[51.9,12.8],[69.5,12.9],[69.4,15.7],[71.7,15.7],[71.7,12.9],[89.2,13.1],[89.2,15.7],[90.4,15.8],[90.4,27.5],[89.2,27.6],[89.1,30.2],[71.6,30.2],[71.6,27.4],[69.4,27.4],[69.3,30.1],[51.8,30],[51.9,27.3],[49.5,27.3],[49.6,30],[32.1,30],[32.1,27.5]]],
 ['-14_-26',[[11.3,15.4],[11.3,12.6],[29.6,12.8],[29.5,15.4],[30.7,15.4],[30.7,27.5],[29.5,27.5],[29.4,29.9],[11.2,29.8],[11.2,27.1],[10,27.1],[10,24.2],[8.5,24.2],[8.5,18.2],[10,18.2],[10,15.4]]]
].map(([c,r])=>[c,r.map(p=>G(...p))])
const blancos=[['-15_-26',[[62.5,44.6],[62.5,37.1],[81.9,37.1],[81.9,44.7]]],['-14_-26',[[62.1,37.1],[62.1,44.7],[28.4,44.7],[28.4,44.1],[20.6,43.8],[20.6,36.9]]]].map(([c,r])=>[c,r.map(p=>G(...p))])
// Frente de dieciocho metros: ventanas a los lados y balcones con antepecho de ladrillo al centro.
function* moduloLargo(k,f,detalle){
 const {n}=k,L=f.L,[m,c]=NARANJA,a=L*.29,e=L*.71
 for(let p=0;p<5;p++){
  const y=p*PISO
  if(!detalle||n<2){f.cara('solid',0x46525a,1,a-.6,y+1,y+2.3,.02);f.cara('solid',0x46525a,a+.2,e-.2,y+1,y+2.3,.02);f.cara('solid',0x46525a,e+.6,L-1,y+1,y+2.3,.02);continue}
  for(const [u,v] of [[1,a-.6],[e+.6,L-1]])f.ventana(u,v,y+.95,y+2.35,{marco:0x34383a,hojas:3,cortina:p%2?0xd9d6cc:0xc9c4b6,caida:p===2?.4:1})
  // Balcón: vano oscuro, antepecho volado, y pilastra al medio.
  f.cara('solid',0x3c4246,a,e,y+.9,y+2.45,.02);f.ventana(a+.15,(a+e)/2-.35,y+.95,y+2.4,{marco:0xd4d1c7,hojas:3,o:.035});f.ventana((a+e)/2+.35,e-.15,y+.95,y+2.4,{marco:0xd4d1c7,hojas:3,o:.035})
  f.caja(m,c,a-.1,e+.1,y-.05,y+.92,0,.55)
  if(p%2)yield
 }
 if(n===2&&detalle)for(const x of [a-.25,(a+e)/2-.15,e-.05])f.caja(m,c,x,x+.3,-.2,5*PISO+.7,0,.6,{bajo:false})
 yield
}
// Edificio de cinco pisos sobre la bahía: dos cuerpos con miradores y un patio de vidrio entre ellos.
function* mazuren382(k,h){
 const {n}=k,[m,c]=NARANJA,H=5*PISO,P=(u,o)=>{const t=(o-11.3)/42.8;return G(103+23*u-3*t,o)}
 const izq=[P(1,11.4),P(.6,11.4),P(.6,54),P(1,54)],der=[P(.4,11.4),P(0,11.4),P(0,54),P(.4,54)],patio=[P(.6,14.2),P(.4,14.2),P(.4,54),P(.6,54)]
 for(const [r,frente] of [[izq,[P(1,11.4),P(.6,11.4)]],[der,[P(.4,11.4),P(0,11.4)]]]){
  const {lienzos}=k.volumen(r,{alto:H,muro:NARANJA,techo:['eternit',0xb5b3ac],antepecho:.9,remate:0xa65f48});yield
  for(const f of lienzos){
   if(f.L>30){
    // Costados largos: hileras de ventanas y bajantes negras.
    for(let p=0;p<5;p++){const y=p*PISO+.95;if(n<2){f.cara('solid',0x4a555c,2,f.L-2,y,y+1.3,.02);continue}for(const [i,x] of [2.2,5.6,9.6,14,18.6,23.4,28,32.6,37,40.8].entries())f.lamina(i%3===1?'co_v5':i%3?'co_v0':'co_v1',x,y,i%3?1.5:2.1,1.35,.03)}
    if(n===2)for(const x of [7.4,20.8,34.8])f.caja('solid',0x2b2d2f,x,x+.1,0,H+.8,0,.1,{bajo:false})
    yield
   }else if(dist(f.A,frente[0])<.2){
    for(let p=0;p<5;p++){
     const y=p*PISO,L=f.L
     f.ventana(.6,2.3,y+1,y+2.35,{marco:0x2f3335,hojas:2,cortina:0xdcd9cf,caida:p%2?.5:1})
     // Mirador de vidrio volado sobre su antepecho, con alero de ladrillo.
     f.cara('solid',0x33393c,3.3,L-.8,y+.3,y+2.42,.02);f.caja(m,c,3.2,L-.7,y-.12,y+.86,0,.75)
     if(n===2){f.caja('solid',0xdfddd4,5.1,L-.9,y+.86,y+2.4,.05,.62,{bajo:false});for(let i=0;i<3;i++){const w=(L-6)/3;f.vidrio(5.1+i*w+.06,5.1+(i+1)*w-.06,y+.93,y+2.32,.635,.4+.1*((i+p)%3))}f.reja(3.3,5.1,y+.86,y+1.2,{o:.7,paso:.3,color:NEGRO,rieles:[1]})}
     if(p%2)yield
    }
    f.caja(m,c,3.2,f.L-.7,H-.1,H+.9,0,.75)
   }
  }
 }
 // Cuerpo del medio: ascensores y la marquesina de vidrio.
 const {lienzos,piso}=k.volumen(patio,{alto:H-1.4,muro:NARANJA,techo:['plancha',0xb9bdbf],antepecho:0,sin:(i,A,B)=>dist(A,B)>9})
 const f=lienzos.find(f=>dist(f.A,P(.6,14.2))<.2);if(f)for(let p=0;p<5;p++)f.cara('solid',0x46525a,.8,f.L-.8,p*PISO+.6,p*PISO+2.3,.02)
 h.alto('solid',0x8ea1a8,[[P(.6,14.4),piso+H+.1],[P(.5,14.4),piso+H+1.1],[P(.5,53.5),piso+H+1.1],[P(.6,53.5),piso+H+.1]],[0,0,1,0,1,1,0,1]);h.alto('solid',0x9fb0b6,[[P(.4,14.4),piso+H+.1],[P(.5,14.4),piso+H+1.1],[P(.5,53.5),piso+H+1.1],[P(.4,53.5),piso+H+.1]],[0,0,1,0,1,1,0,1])
 yield
}

// --- Celda -------------------------------------------------------------------------------------------------
export function* dibujar(b,t,n,d,altura,T,mats){
 materiales166(T,mats)
 const k=piezas166(b,altura,T,n),h=ayudas(k,T);k.id=t.id
 yield* piso(k,h)
 if(!n)return
 for(const q of bloques)if(q.celda===t.id)yield* bloque(k,h,q)
 for(const p of porterias)if(p.celda===t.id)yield* porteria(k,h,p,ESTILO[p.l])
 yield* edificios(k,h)
 yield* pintura(k,h)
 yield* sardineles(k)
 yield* setos(k)
 yield* matas(k,h)
 yield* ramas(k)
 yield* mobiliario(k,h,T)
 const autos=quietos.filter(([q])=>celdaDe([q.x,q.z])===t.id&&q.ocupado&&autoReal(q.modelo,false)).map(([q,y])=>[q.x,q.z,q.a,y,q.modelo,q.color,0,q])
 if(autos.length)yield* instanciarAutos(b,T,mats,altura,autos,n,null,'Bahías de la Calle 165')
}
