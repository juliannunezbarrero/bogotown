// Salitre, zona A: norte de La Esperanza, de la Avenida 68 a la Carrera 50. Andenes y prados de Gran Estación y
// sus cuadras vecinas, Navarra, los conjuntos de la Calle 24A, Farmatodo, Tribunales, Dislicores, Crepes & Waffles,
// el hotel Tryp, la Gobernación y la Secretaría de Educación; las rejas y porterías, en source/predios/cerramientos/salitre-*.json.
import {util,eje,lados,p,area,bloque} from './salitreHyatt.js'
import {suelos,manzanas,arboles} from './salitreASuelo.js'
import {logoCrepes,logoDislicores,logoFarmatodo,poner} from './rotulosSalitre.js'
const {min,max,round,ceil,floor,hypot,atan2,PI,cos,sin}=Math

const navarra=[2213185024,2213185025,2213185026,2213185027,2213185028,2213185030,2213185031],sedeNavarra=2213185029
const poniente=[2213635584,2214082048,2214082052]
const lumiere=2214082049,farmatodo=2214082050,casaOriente=2214458881,quioscoOriente=2214458882
const tribunales=2214462976,dislicores=2214848000,crepes=2214848001,tryp=2214848002,quioscoParque=2214848003
export const gobernacion=2214843905
const auditorio=2213180928,educacion=2213180929,porteriaSED=2213180930
const galpones=[2214454785,2214454786,2214454787]
const huellas={
 '-14_21':[auditorio,educacion,porteriaSED],'-14_22':[...navarra,sedeNavarra],'-13_23':[2213635584],
 '-12_23':[2214082048,2214082052,lumiere,farmatodo],'-11_22':galpones,'-11_23':[casaOriente,quioscoOriente],
 '-11_24':[tribunales],'-10_24':[dislicores,crepes,tryp,quioscoParque],'-10_23':[gobernacion]
}
export const celdasSalitreA=[...new Set([...Object.keys(huellas),...Object.keys(suelos)])]
export const sustituye=(id,sector)=>huellas[sector]?.includes(id)??false

const dentro=(q,x,z)=>{
 let si=false
 for(let i=0,j=q.length-1;i<q.length;j=i++){
  const [a,b]=q[i],[c,d]=q[j]
  if(b>z!==d>z&&x<(c-a)*(z-b)/(d-b)+a)si=!si
 }
 return si
}
// Acabado del andén que ciudad.js pega al bordillo: 1, franja de ladrillo y adoquín gris; 2, losas con juntas de ladrillo.
const cajas=manzanas.map(([t,q])=>[t,q,min(...q.map(r=>r[0])),max(...q.map(r=>r[0])),min(...q.map(r=>r[1])),max(...q.map(r=>r[1]))])
export function andenPropio(x,z){
 for(const [t,q,a,b,c,d] of cajas)if(x>a&&x<b&&z>c&&z<d&&dentro(q,x,z))return t
 return 0
}

// --- Pisos -----------------------------------------------------------------------------------------
// Al ras de la franja del bordillo (.287), sin escalón contra ella. Material, color, metros por repetición y altura.
const pisos=[['paving',0x9ea6ad,2.4,.3],['pavers',0xc99c8a,2.08,.306],['paving',0xb4bac0,2.9,.3],['grass',0x99d49d,6.3,.15],['road',0xb3b1aa,6.3,.17],['pavers',0xc08f7c,1.4,.312]]
function* suelo(b,id,n){
 const [i,j]=id.split('_').map(Number),X=i*256-128,Z=j*256-243
 let cuenta=0
 for(const [t,l] of Object.entries(suelos[id]??{})){
  if(+t===5&&n<2)continue
  // De lejos el adoquín va en el material del andén, con su mismo tono promedio.
  let [m,c,rep,y]=pisos[t];if(m==='pavers'&&n<2){m='paving';c=0xdc8a76}
  for(let k=0;k<l.length;k+=6){
   const q=[0,2,4].map(o=>[X+l[k+o]/100,y,Z+l[k+o+1]/100])
   b.face(m,q,c,q.flatMap(r=>[r[0]/rep,r[2]/rep]))
   if(++cuenta%300===0)yield
  }
 }
 yield
}

// --- Piezas comunes ----------------------------------------------------------------------------------
const alturaBase=(k,q)=>q.reduce((s,r)=>s+k.h(...r)/q.length,0)
// De izquierda a derecha según se mira desde la calle.
const frente=(k,e)=>(v=>(s,y)=>k.pos(p(e,e.l-s,v),y))
const logo=(k,e,l,s,y,tam,v)=>poner(k.b,l,frente(k,e)(v),s,y,tam)
const hacia=(q,x,z)=>lados(q).reduce((m,e)=>{const f=e=>(e.dz*x-e.dx*z)*min(1,e.l/9);return f(e)>f(m)?e:m})
function franjas(k,e,{u0=0,u1=e.l,y0,entre,plantas,antepecho,vidrio='#55666d',muro,v=.1,vuelo=0,cada=0,n}){
 for(let f=0;f<plantas;f++){
  const y=y0+f*entre
  k.pano(e,u0,u1,y+antepecho,y+entre,v,vidrio,'glass')
  if(vuelo&&n)k.banda(e,u0,u1,y-.1,y+antepecho,vuelo,0,muro,'cement');else k.pano(e,u0,u1,y-.1,y+antepecho,v+.04,muro,'cement')
  if(cada&&n===2)for(let u=u0+cada;u<u1-.3;u+=cada)k.pano(e,u-.05,u+.05,y+antepecho,y+entre,v+.05,'#3b4346')
 }
}

// --- Conjuntos ----------------------------------------------------------------------------------------
// Navarra: diez pisos de ladrillo salmón, con una columna clara de concreto en cada cuerpo.
const estiloNavarra={muro:'#d98f6c',remate:'#c57f5f',ancho:3.3,vano:2.3}
function* torreNavarra(k,q,pisos,n){
 yield* bloque(k,q,pisos,estiloNavarra,n)
 const base=alturaBase(k,q),alto=base+pisos*2.75+2.4
 const largos=lados(q).filter(e=>e.l>8).sort((a,b)=>b.l-a.l).slice(0,6)
 for(const e of largos){
  const u=e.l-1.9
  k.pano(e,u,e.l-.1,k.suelo(q)-.4,alto,.22,'#d6cfbd','cement')
  if(n===2)for(let f=0;f<pisos;f++)k.pano(e,u+.55,u+1.15,base+.9+f*2.75,base+1.9+f*2.75,.25,'#4f5c63','glass')
 }
 yield
}
function* casaBaja(k,q,alto,muro,n,{vidrio=0,material='brick',techo='#8d8880'}={}){
 const base=alturaBase(k,q),Y=base+alto
 k.prisma(q,k.suelo(q)-.5,Y,muro,techo,material)
 for(const e of lados(q)){
  k.pano(e,0,e.l,Y-.05,Y+.35,.12,'#b9b2a4','cement')
  if(e.l<3||!n)continue
  if(vidrio)k.vitrina(e,.6,e.l-.6,base+.35,Y-.7,.1,'#7d9199')
  else for(let u=1.4;u<e.l-1.6;u+=3.2)for(let y=base+1;y<Y-1.5;y+=2.9)k.pano(e,u,u+1.7,y,y+1.25,.1,'#5d6d75','glass')
 }
 yield
}
// Lumiere, en obra: placas, columnas y torre grúa. En la foto de marzo de 2025 asoma la grúa detrás de Farmatodo.
function* obraLumiere(k,q,n){
 const base=alturaBase(k,q),entre=2.9,N=7,concreto='#aaa79f'
 for(let f=0;f<=N;f++){
  const y=base+f*entre
  k.plano(q,y+.25,concreto,'cement')
  for(const e of lados(q))k.pano(e,0,e.l,y,y+.25,0,concreto,'cement')
  if(f===N)break
  for(const e of lados(q))for(let u=.6;u<e.l;u+=n===2?4.6:9.2){
   const a=p(e,u,-.5);k.b.box('cement',concreto,a[0],y+entre/2-k.h(...a),a[1],.5,entre,.5,atan2(e.dz,e.dx))
  }
  yield
 }
 const c=[-3191,5719],y0=k.h(...c),Y=base+N*entre+15,rojo='#c9772d'
 for(const [a,b] of n?[[-.7,-.7],[.7,-.7],[.7,.7],[-.7,.7]]:[[0,0]])k.barra([c[0]+a,c[1]+b],[c[0]+a,c[1]+b],y0,Y,n?.09:.4,rojo,'steel',4)
 if(n===2)for(let y=y0;y<Y-2;y+=2)k.barra([c[0]-.7,c[1]-.7],[c[0]+.7,c[1]-.7],y,y+2,.05,rojo,'steel',3)
 const g=[c[0]+27,c[1]-12],t=[c[0]-10,c[1]+4.5]
 k.barra(t,g,Y,Y,.22,rojo,'steel',4);k.barra(c,g,Y+4,Y+.3,.05,rojo,'steel',3);k.barra(c,t,Y+4,Y+.3,.05,rojo,'steel',3);k.barra(c,c,Y,Y+4,.2,rojo,'steel',4)
 k.b.box('cement','#8f8c85',t[0],Y-1-k.h(...t),t[1],2.4,2,1.4,-.42)
 yield
}

// Farmatodo: marco azul, celosía plegada en tres tonos y vitrina doble sobre la Carrera 59.
function* edificioFarmatodo(k,q,n){
 const azul='#1b369c',gris='#9b9fa6',base=alturaBase(k,q),Y=base+11.6
 k.prisma(q,k.suelo(q)-.5,Y,gris,'#8f9296')
 yield
 const cra59=hacia(q,.87,-.5),esperanza=hacia(q,.5,.87)
 for(const e of [cra59,esperanza]){
  // El frente vidriado queda junto a la esquina de las dos vías.
  const largo=e===cra59?.62:1,s0=e===cra59?0:e.l*(1-largo),s1=s0+e.l*largo,a=e.l-s1,c=e.l-s0
  k.pano(e,a,c,base+.2,Y,.12,azul)
  k.vitrina(e,a+.6,c-.6,base+.25,base+3.4,.2,'#8ba3ab')
  k.pano(e,a+.8,c-.4,base+5.9,base+8.6,.2,'#6f8c94','glass')
  if(n)for(let u=a+.8;u<=c-.35;u+=2.4)k.pano(e,u-.05,u+.05,base+5.9,base+8.6,.26,'#cfd6d8')
  celosia(k,e,a+.8,c-.4,base+8.7,base+11,n)
  k.banda(e,0,e.l,Y-.2,Y+.5,1.1,-.2,azul)
  if(n)logo(k,e,logoFarmatodo(),(s0+s1)/2,base+4.05,e===cra59?1.35:1.6,.2)
 }
 // La celosía vuelve a bajar en el extremo norte de la Carrera 59.
 celosia(k,cra59,.4,4.6,base+.5,base+11,n)
 yield
}
function celosia(k,e,u0,u1,y0,y1,n){
 const tonos=['#e4e8ec','#4f9be6','#c3cad2','#2a68c4'],N=n?max(1,round((u1-u0)/1.5)):1,F=max(2,round((y1-y0)/1.15)),w=(u1-u0)/N,h=(y1-y0)/F
 for(let f=0;f<F;f++)for(let i=0;i<N;i++){
  const u=u0+i*w,y=y0+f*h,o=(i+f)%2?.18:-.0
  k.cara(e,[[u,y+o],[u+w,y+.18-o],[u+w,y+h+.18-o],[u,y+h+o]],.24+(f%2)*.05,tonos[(f+(i>>2)%2)%4])
 }
}

// Tribunales (Avenida La Esperanza con Carrera 54): cuerpo alto de concreto y vidrio verde, sobre machones de
// ladrillo rosado; torre lisa de concreto al oriente y alas más bajas hacia la Calle 24A.
const frenteTribunales=[[-2761.3,5947.3],[-2753.1,5932.1],[-2697,5961],[-2691.8,5963.9],[-2705,5983.7],[-2716.1,5970.6]]
const alasTribunales=[
 [[-2742.5,5930.7],[-2720.2,5887.9],[-2706.4,5895.1],[-2728.8,5938]],
 [[-2710.5,5909.3],[-2704.4,5897.3],[-2658.2,5921.3],[-2664.5,5933.3]],
 [[-2699.6,5953],[-2685.2,5928.1],[-2671.5,5936],[-2664.3,5943.4],[-2687.7,5984.7],[-2705,5983.7],[-2691.8,5963.9]]
]
function* edificioTribunales(k,n){
 const concreto='#aeaa9c',verde='#5f857c',rosa='#c07a64'
 const base=max(...frenteTribunales.map(r=>k.h(...r)))+.9
 for(const [i,q] of alasTribunales.entries()){
  const pl=i===1?1:4,Y=base+pl*3.7+.8
  k.prisma(q,k.suelo(q)-.6,Y,concreto,'#8f8d84','cement')
  for(const e of lados(q)){
   if(e.l<4)continue
   franjas(k,e,{u0:.4,u1:e.l-.4,y0:base,entre:3.7,plantas:pl,antepecho:1.35,vidrio:verde,muro:concreto,vuelo:.35,cada:2.4,n})
   if(n&&e.l>12)for(const u of [0,e.l-2.4])k.pano(e,u,u+2.4,base-.8,Y,.45,rosa,'brick')
  }
  yield
 }
 // Cuerpo principal: cinco pisos en voladizo, con el zócalo retirado.
 const q=[[-2761.3,5947.3],[-2753.1,5932.1],[-2697,5961],[-2705,5976.2]],y1=base+11.4,Y=y1+11.4
 const nucleo=[[-2757.6,5945.6],[-2751.4,5934.3],[-2699,5961.6],[-2705.2,5973]]
 k.prisma(nucleo,k.suelo(q)-.6,y1,'#8d8a80',null,'cement')
 for(const e of lados(nucleo)){
  if(e.l<20)continue
  franjas(k,e,{y0:base,entre:3.7,plantas:3,antepecho:1.2,vidrio:'#3f5552',muro:'#99968a',cada:2.6,n})
  // Machones de ladrillo hasta el voladizo y la caja lisa de concreto de la esquina.
  const sur=e.dz*.5-e.dx*.87>0
  for(const u of sur?[1.5,6,15.5,26,36.5,47]:[4,20,36,50])if(u+3.2<e.l)k.banda(e,u,u+(n?3.2:3),k.suelo(q)-.6,y1,1.7,0,rosa,'brick')
  if(sur)k.banda(e,e.l-12.5,e.l-5.5,k.suelo(q)-.6,base+8.6,2.4,0,'#bdb9ab','cement')
 }
 yield
 k.prisma(q,y1,Y,concreto,'#85837a','cement');k.plano([...q],y1-.02,'#77746a')
 for(const e of lados(q)){
  // Antepecho hondo, ventanal de doble altura, franja, y cinta alta de vidrio bajo la cornisa.
  k.banda(e,-.6,e.l+.6,y1-.2,y1+1.9,.9,0,concreto,'cement')
  k.pano(e,0,e.l,y1+1.9,y1+6.4,.25,verde,'glass')
  k.banda(e,-.6,e.l+.6,y1+6.4,y1+8,.75,0,concreto,'cement')
  k.pano(e,0,e.l,y1+8,y1+10,.25,verde,'glass')
  k.banda(e,-.9,e.l+.9,y1+10,Y+.4,1.2,-.3,'#99968a','cement')
  if(n===2)for(let u=1.6;u<e.l;u+=1.6)k.pano(e,u-.05,u+.05,y1+1.9,y1+6.4,.32,'#b9c6c1')
 }
 yield
 // Torre de escaleras.
 k.prisma([[-2711.5,5974.4],[-2707.8,5967.4],[-2700.4,5971.3],[-2704.1,5978.3]],k.suelo(q)-.6,Y+2,'#a9a699','#85837a','cement')
 yield
}

// Dislicores Mega Store (antes TGI Fridays): galpón negro de un agua, con dos pantallas.
function* tiendaDislicores(k,q,n){
 const negro='#2a2b2e',base=alturaBase(k,q),sur=eje([-2674.1,5989.6],[-2662,6005.2])
 // El techo sube hacia la avenida, como se ve desde La Esperanza.
 const subir=([x,z])=>base+4.7+max(0,min(1,((x+2674)*.61+(z-5989.6)*.79)/19))*2.7
 for(const e of lados(q))k.cara(e,[[0,k.suelo(q)-.4],[e.l,k.suelo(q)-.4],[e.l,subir(e.b)],[0,subir(e.a)]],0,negro)
 k.plano(q,subir,'#3a3b3f')
 if(n)for(const e of lados(q))k.cara(e,[[0,subir(e.a)-.12],[e.l,subir(e.b)-.12],[e.l,subir(e.b)+.12],[0,subir(e.a)+.12]],.16,'#17181a')
 yield
 // Fachada recta hacia la avenida, delante del borde quebrado de la planta.
 const f=area([sur.a,sur.b,[-2655,5990]])>0?sur:eje(sur.b,sur.a),ya=subir(f.a),yb=subir(f.b)
 k.cara(f,[[0,base-.4],[f.l,base-.4],[f.l,yb],[0,ya]],.7,negro)
 k.cara(f,[[0,ya],[f.l,yb],[f.l,yb+.02],[0,ya+.02]],.72,'#17181a')
 const s=(a,c,y0,y1,v,m,mat)=>k.pano(f,f.l-c,f.l-a,base+y0,base+y1,v,m,mat)
 s(4.2,10.8,.2,1.9,.76,'#4d5a5e','glass')
 for(const [a,c,fondo,fig] of [[4.2,10.8,'#4c4034','#8fae3d'],[13,17.2,'#c97a45','#4f8f5c']]){
  s(a-.12,c+.12,2.28,4.62,.76,'#c9c9c4');s(a,c,2.4,4.5,.79,fondo)
  if(n){s(a+.5,c-.5,2.7,3.3,.81,fig);for(let i=0;i<3;i++)s((a+c)/2-.7+i*.6,(a+c)/2-.42+i*.6,2.9,4-.2*(i%2),.83,'#d8c56a')}
 }
 if(n)logo(k,f,logoDislicores(),f.l-5.2,base+4.78,1.02,.8)
 yield
}
// Crepes & Waffles: volumen bajo de ladrillo ocre con tablero oscuro y patio de madera.
function* restauranteCrepes(k,q,n){
 yield* casaBaja(k,q,5.2,'#b98f66',n)
 const e=hacia(q,-.35,.94),base=alturaBase(k,q)
 k.pano(e,e.l*.12,e.l*.88,base+3.5,base+4.7,.22,'#2b2926')
 if(n)logo(k,e,logoCrepes(),e.l/2,base+3.75,min(1.05,e.l*.7/9.6),.26)
 yield
}

// Hotel Tryp Bogotá Embajada: diez pisos de ladrillo oscuro con ventanas cuadradas en retícula, y contra La Esperanza
// un prisma de vidrio negro.
const vidrioTryp=[[-2593.1,6044.1],[-2580.8,6022.8],[-2550,6039.8],[-2562.3,6061]]
const brazosTryp=[[[-2568.5,6001.5],[-2556.2,5980.3],[-2492.9,6015.3],[-2505.2,6036.6]],[[-2505.2,6036.6],[-2525.9,6025.1],[-2538.2,6046.4],[-2517.5,6057.9]],[[-2550,6039.8],[-2538.2,6046.4],[-2517.5,6057.9],[-2529.8,6079.1],[-2562.3,6061]]]
function* hotelTryp(k,n){
 const base=alturaBase(k,brazosTryp[0]),entre=3.15,Y=base+4.2+9*entre,muro='#a2826a'
 for(const q of brazosTryp){
  k.prisma(q,k.suelo(q)-.6,Y+.9,muro,'#8b8d86','brick')
  for(const e of lados(q)){
   if(e.l<8)continue
   k.vitrina(e,.8,e.l-.8,max(k.h(...e.a),k.h(...e.b))+.4,base+3.7,.1,'#66777d')
   const N=max(1,round(e.l/3.4)),m=e.l/N
   for(let f=0;f<9;f++){
    const y=base+4.2+f*entre
    if(!n){k.pano(e,.8,e.l-.8,y+.7,y+2.5,.08,'#4a4f50','glass');continue}
    for(let i=0;i<N;i++){
     const u=i*m+.55,w=m-1.1
     k.pano(e,u,u+w,y+.55,y+2.65,.07,'#46525a','glass')
     if(n===2){k.pano(e,u-.12,u+w+.12,y+2.65,y+2.85,.2,'#8a6c57');k.pano(e,u+w/2-.05,u+w/2+.05,y+.55,y+2.65,.11,'#2e3335')}
    }
    if(f%3===2)yield
   }
  }
  yield
 }
 const q=vidrioTryp,H=Y+3.4,b0=alturaBase(k,q)
 k.prisma(q,k.suelo(q)-.6,b0+4.2,'#2a3032','#3d4244')
 for(const e of lados(q)){
  k.vitrina(e,.5,e.l-.5,max(k.h(...e.a),k.h(...e.b))+.35,b0+3.9,.06,'#5f7479')
  k.banda(e,-.4,e.l+.4,b0+4.2,b0+4.6,.5,0,'#24292b')
  // Lámina perforada oscura: paños mates con juntas, apenas algo de reflejo.
  const N=n?max(1,round(e.l/3)):1,F=n?10:1,w=e.l/N,h=(H-b0-4.6)/F
  for(let f=0;f<F;f++)for(let i=0;i<N;i++){
   const brilla=n&&(i*5+f*3)%6===0
   k.pano(e,i*w,(i+1)*w,b0+4.6+f*h,b0+4.6+(f+1)*h,.4,brilla?'#3c474c':['#33393c','#383f42','#2f3538'][(i+f*2)%3],brilla?'glass':'solid')
  }
 }
 k.plano(q,H,'#4a4e4f')
 yield
}

// --- Gobernación de Cundinamarca --------------------------------------------------------------------------
// Cuatro edificios de ladrillo alrededor de una plaza de ladrillo, y la Asamblea bajo una pirámide de vidrio.
// El catastro los trae como un solo bloque de tres pisos que tapaba la plaza. Contornos de OpenStreetMap (ODbL).
export const edificiosGob=[
 [6,[[-2585.2,5845.9],[-2599.6,5838.2],[-2570.8,5784.8],[-2556.4,5792.5]]],
 [7,[[-2589.8,5878.7],[-2591,5873.3],[-2582.7,5859],[-2577.1,5857.5],[-2537.9,5879.8],[-2541.1,5885.3],[-2537.6,5887.3],[-2544.1,5898.7],[-2549.4,5901.7]]],
 [5,[[-2516,5892.7],[-2531.2,5882.9],[-2510.3,5850.5],[-2495,5860.3]]],
 [5,[[-2490.4,5855.2],[-2506.1,5846.2],[-2486.9,5813.4],[-2471.2,5822.4]]]
]
export const asamblea=[[-2529.3,5780.9],[-2510.1,5747.4],[-2478.1,5765.6],[-2497.4,5799]]
const claraboyas=[[-2538,5828],[-2529,5813],[-2547,5843],[-2523,5836],[-2553,5820]]
function* sedeGobernacion(k,n){
 const muro='#b5745a',vidrio='#4c6a6a',plazaY=alturaBase(k,edificiosGob.flatMap(([,q])=>q))
 for(const [pl,q] of edificiosGob){
  const base=max(alturaBase(k,q),plazaY-.5),entre=3.6,Y=base+pl*entre
  k.prisma(q,k.suelo(q)-.8,Y+1.1,muro,null,'brick');k.plano(q,Y+.7,'#7a3b34')
  for(const e of lados(q)){
   if(e.l<6)continue
   for(let f=0;f<pl;f++){
    const y=base+f*entre
    // Último piso con ventanas angostas y verticales; los demás, ventanas corridas verdes.
    if(f===pl-1&&pl>5){
     if(n)for(let u=1.6;u<e.l-1.4;u+=2.5)k.pano(e,u,u+1.05,y+.7,y+2.9,.1,vidrio,'glass')
     else k.pano(e,1.5,e.l-1.5,y+1,y+2.5,.1,'#6a5c50')
     continue
    }
    const a=1.6,c=e.l-1.6,N=n?max(1,round((c-a)/11)):1,m=(c-a)/N
    for(let i=0;i<N;i++){
     k.pano(e,a+i*m+.5,a+(i+1)*m-.5,y+1.15,y+2.75,.1,vidrio,'glass')
     if(n===2)for(let u=a+i*m+2.2;u<a+(i+1)*m-.6;u+=1.7)k.pano(e,u-.04,u+.04,y+1.15,y+2.75,.14,'#2f3a3a')
    }
   }
   if(n===2)for(let f=1;f<pl;f++)k.pano(e,0,e.l,base+f*entre-.12,base+f*entre+.12,.07,'#a5684f','brick')
  }
  yield
 }
 // Asamblea: zócalo de ladrillo con tres vanos por cara y pirámide de vidrio azulado.
 const q=asamblea,b0=alturaBase(k,q),y1=b0+5.2,c=[0,1].map(i=>q.reduce((s,r)=>s+r[i]/4,0)),Y=y1+13.5
 k.prisma(q,k.suelo(q)-.8,y1,'#9a6250','#8a5a4a','brick')
 for(const e of lados(q)){
  k.pano(e,0,e.l,y1-.5,y1+.2,.15,'#a86c58','brick')
  if(n)for(const u of [.2,.44,.7])k.pano(e,e.l*u-1,e.l*u+4.2,b0+.6,b0+2.7,.1,'#323c3f','glass')
  const m=r=>[r[0]+(c[0]-r[0])*.1,r[1]+(c[1]-r[1])*.1],[a,d]=[m(e.a),m(e.b)],N=n===2?7:1
  // Por filas, para que se lea la retícula de los paneles.
  for(let f=0;f<N;f++){
   const L=(r,t)=>[r[0]+(c[0]-r[0])*t,r[1]+(c[1]-r[1])*t],y=t=>y1+(Y-y1)*t,t0=f/N,t1=(f+1)/N
   const pts=[k.pos(L(d,t0),y(t0)),k.pos(L(a,t0),y(t0)),k.pos(L(a,t1),y(t1)),k.pos(L(d,t1),y(t1))]
   const r=f===N-1?pts.slice(0,3):pts
   k.b.face('solid',r,f%2?'#5f97a3':'#6da5af')
   if(n===2)k.barra(L(a,t0),L(d,t0),y(t0)+.04,y(t0)+.04,.05,'#dfe9ea','steel',3)
  }
  if(n)k.barra(a,c,y1,Y,.12,'#e3eaea','steel',4)
 }
 yield
 // Claraboyas azules de la plaza.
 if(n)for(const [x,z] of claraboyas){
  const r=[[-2.6,-1.5],[2.6,-1.5],[2.6,1.5],[-2.6,1.5]].map(([a,d])=>[x+a*.87-d*.5,z+a*.5+d*.87])
  k.plano(r,s=>k.h(...s)+.36,'#7fb0bd')
 }
 yield
}

// --- Secretaría de Educación ------------------------------------------------------------------------------
// Antejardín duro, sede de cinco franjas claras de concreto, auditorio circular y edificio anexo de cubierta azul.
const sedeSED=[[-3509.3,5185.5],[-3485.6,5157.1],[-3442.6,5193.9],[-3466.3,5222.3]]
const anexoSED=[[-3488.7,5230.9],[-3466.1,5250.8],[-3488.4,5276.2],[-3514.9,5252.4],[-3502,5239.5]]
function* sedeEducacion(k,n){
 const claro='#d3d0c5',base=alturaBase(k,sedeSED)
 const nucleo=lados(sedeSED).map(e=>p(e,0)).map(([x,z])=>[x+(-3476-x)*.07,z+(5190-z)*.07])
 k.prisma(nucleo,k.suelo(sedeSED)-.5,base+18,'#4a4744','#9a988f')
 for(let f=0;f<5;f++){
  const y=base+2.9+f*3.3
  for(const e of lados(nucleo)){
   k.banda(e,-1.4,e.l+1.4,y,y+1.55,1.5,0,claro,'cement')
   k.pano(e,0,e.l,y+1.55,y+3.3,.12,'#6b5c4f','glass')
   if(n===2)for(let u=2;u<e.l;u+=2)k.pano(e,u-.05,u+.05,y+1.55,y+3.3,.17,'#3a3733')
  }
  yield
 }
 k.b.box('cement',claro,-3474,base+20.6-k.h(-3474,5192),5192,13,4,9,.71)
 for(const [x,z,h] of [[-3470,5196,7],[-3480,5186,5]])k.barra([x,z],[x,z],base+20,base+22+h,.1,'#b34a3a','steel',4)
 const b1=alturaBase(k,anexoSED),Y=b1+9.6
 k.prisma(anexoSED,k.suelo(anexoSED)-.5,Y,'#e0ded6','#c8c6bd','cement')
 for(const e of lados(anexoSED))if(e.l>8)franjas(k,e,{u0:1,u1:e.l-1,y0:b1,entre:3.2,plantas:3,antepecho:1.5,vidrio:'#55636a',muro:'#d9d6cc',cada:2.5,n})
 const t=[[-3499,5243],[-3487,5232.5],[-3474,5247.5],[-3486,5258]]
 k.prisma(t,Y,Y+1,'#2d50a8','#2f57b4')
 // Pasillo cubierto hacia el parqueadero.
 k.b.box('steel','#b9bcb8',-3532,b1+3-k.h(-3532,5271),5271,58,.18,2.6,atan2(-45,40))
 if(n)for(let i=0;i<8;i++){const c=[-3512-i*5.4,5248.5+i*6.1];k.barra(c,c,k.h(...c),b1+3,.09,'#8f938f','steel',4)}
 yield
}
function* auditorioSED(k,q,n){
 const c=[-3529.4,5217.6],base=k.h(...c),N=n===2?24:12,A=(r,m)=>Array.from({length:N},(_,i)=>[c[0]+r*cos(i*2*PI/N),c[1]+r*sin(i*2*PI/N)])
 k.prisma(A(14.5),base-.8,base+4.6,'#8f8b81',null,'cement')
 k.prisma(A(17),base+4.6,base+6.6,'#dedbd1','#c9c6bb','cement');k.plano(A(17),base+4.58,'#8a877e')
 k.prisma(A(5),base+6.6,base+8.2,'#d2cfc5','#bcb9ae','cement')
 yield
}

// Obelisco a Virgilio Barco, en el parque de la Avenida La Esperanza.
const obelisco=[-2997.3,5779.7]
function monumento(k){
 const [x,z]=obelisco,y=k.h(x,z),g=.52,q=(a,c)=>[[-a,-c],[a,-c],[a,c],[-a,c]].map(([u,v])=>[x+u*cos(g)-v*sin(g),z+u*sin(g)+v*cos(g)])
 k.prisma(q(7.5,6),y-.3,y+.62,'#cfccc3','#dbd8cf','cement');k.prisma(q(1.5,.55),y+.6,y+19,'#b9b6ac','#a9a69c','cement')
}
// Parada Gran Estación del Tren de la Sabana: andén cubierto en medio del corredor férreo (OSM 1318466475).
export const paradaTren=[[-3543.5,5421],[-3417.8,5275.2]]
function* parada(k,id,n){
 const e=eje(...paradaTren),N=round(e.l/8),m=e.l/N,g=atan2(e.dz,e.dx),verde='#7d8370'
 for(let i=0;i<=N;i++){
  const a=p(e,min(e.l,i*m)),y=k.h(...a)
  if(floor((a[0]+128)/256)+'_'+floor((a[1]+243)/256)!==id)continue
  if(i<N){
   const c=p(e,(i+.5)*m),h=k.h(...c)
   k.b.box('cement','#b4b1a8',c[0],.28,c[1],m+.02,.56,3.6,g)
   k.b.box('steel','#aeb3ac',c[0],4.1,c[1],m+.02,.12,4.6,g)
   if(n===2)for(const v of [-2.2,2.2]){const d=p(e,(i+.5)*m,v);k.b.box('steel','#8d938b',d[0],4,d[1],m+.02,.2,.1,g)}
  }
  if(!n)continue
  k.b.box('steel',verde,a[0],2.2,a[1],.3,3.4,.3,g)
  k.b.box('steel',verde,a[0],3.85,a[1],.2,.25,3.8,g)
  if(n===2)k.b.box('cement','#c3c0b6',a[0],.8,a[1],1.9,.45,.8,g)
  if(i%6===5)yield
 }
 yield
}
const cajaSolida=e=>[...p(e,e.l/2),e.l,.3,atan2(e.dz,e.dx)]
export function murosInstitucionales(id,rect){
 const enCelda=(x,z)=>floor((x+128)/256)+'_'+floor((z+243)/256)===id
 if(id==='-10_23')for(const q of [...edificiosGob.map(r=>r[1]),asamblea])for(const e of lados(q))rect(...cajaSolida(e))
 const e=eje(...paradaTren),N=round(e.l/8)
 for(let i=0;i<=N;i++){const a=p(e,i*e.l/N);if(enCelda(...a))rect(a[0],a[1],1.9,.8,atan2(e.dz,e.dx))}
 if(enCelda(...obelisco))rect(...obelisco,15,12,.52)
 if(id==='-10_24')rect(...cajaSolida(eje([-2674.1,5989.6],[-2662,6005.2])))
}

// Jardines interiores: los árboles que dibuja suelo_A.py, y fuera los que caían dentro de lo construido aquí.
export function arboladoOnce(id,d){
 const nuevos=arboles[id],libres=id==='-10_23'?[...edificiosGob.map(r=>r[1]),asamblea]:[]
 if(libres.length)d[3]=d[3].filter(([x,z])=>!libres.some(q=>dentro(q,x,z)||lados(q).some(e=>{const u=max(0,min(e.l,(x-e.a[0])*e.dx+(z-e.a[1])*e.dz));return hypot(x-e.a[0]-u*e.dx,z-e.a[1]-u*e.dz)<2.5})))
 const e=eje(...paradaTren)
 d[3]=d[3].filter(([x,z])=>{const u=(x-e.a[0])*e.dx+(z-e.a[1])*e.dz,v=(z-e.a[1])*e.dx-(x-e.a[0])*e.dz;return !(u>-2&&u<e.l+2&&Math.abs(v)<4)&&hypot(x-obelisco[0],z-obelisco[1])>9})
 if(!nuevos)return
 for(const a of nuevos)if(d[3].every(([x,z])=>hypot(x-a[0],z-a[1])>4))d[3].push([...a])
}

export function* dibujar(b,t,n,d,altura,T){
 if(!celdasSalitreA.includes(t.id))return
 yield* suelo(b,t.id,n)
 const k=util(b,altura,T)
 for(const [id,pisos,,q] of d[1]){
  if(!sustituye(id,t.id))continue
  if(navarra.includes(id))yield* torreNavarra(k,q,pisos,n)
  else if(id===sedeNavarra)yield* casaBaja(k,q,6.4,'#d08a68',n)
  else if(poniente.includes(id))yield* bloque(k,q,pisos,id===2213635584?{muro:'#dcb193',remate:'#d6cdbd',ancho:3.3,vano:1.9,balcones:true}:'poniente',n)
  else if(id===lumiere)yield* obraLumiere(k,q,n)
  else if(id===farmatodo)yield* edificioFarmatodo(k,q,n)
  else if(id===casaOriente)yield* casaBaja(k,q,8.4,'#c98a72',n,{vidrio:1})
  else if(id===quioscoOriente)yield* casaBaja(k,q,3.2,'#d8d5cc',n,{vidrio:1,material:'cement'})
  else if(id===quioscoParque)yield* casaBaja(k,q,3.4,'#a9705a',n)
  else if(id===tribunales)yield* edificioTribunales(k,n)
  else if(id===dislicores)yield* tiendaDislicores(k,q,n)
  else if(id===crepes)yield* restauranteCrepes(k,q,n)
  else if(id===tryp)yield* hotelTryp(k,n)
  else if(id===gobernacion)yield* sedeGobernacion(k,n)
  else if(id===educacion)yield* sedeEducacion(k,n)
  else if(id===auditorio)yield* auditorioSED(k,q,n)
  else if(id===porteriaSED)yield* casaBaja(k,q,3.1,'#d9d6cc',n,{material:'cement'})
  else yield* casaBaja(k,q,3.4,'#8b9186',n,{material:'cement',techo:'#3f5a4c'})
 }
 if(t.id==='-12_23'){monumento(k);yield}
 if(t.id==='-14_21'||t.id==='-14_22'||t.id==='-13_21')yield* parada(k,t.id,n)
}
