import {tools} from './parquesSalitre.js'
import {caras} from './salitreCalle.js'
import {tira,entrepisos,caraLisa,hayLisa,PLANOS,SOBRA} from './salitreBPiezas.js'
// Salitre, sur de la Avenida La Esperanza entre la Diagonal 23 y la Carrera 68D: Colegio Agustiniano
// Ciudad Salitre, Parque Sauzalito y los conjuntos Almadía, Alboraia, Lucerna, las torres amarillas de
// la 69A y las grises de la 69D. Plantas: ortofoto distrital y Construcción de Catastro. Fachadas:
// Fotos de calle de 2023 a 2025.
const primaria=2210760192,coliseo=2210256392,oficinas=2210256391
const vestier=2211268098,sede=2211268099,piscina=2211268100
const amoblados=new Set([primaria,coliseo,oficinas,vestier,sede,piscina])
const almadia=[2210252298,2210252299,2210756111,2210756112,2210756113]
const alboraia=[2210756114,2210756115,2210760200,2210760201,2210760202]
const amarillas=[2210760193,2210760194,2210760195,2210760196]
const lucerna=[2210760197,2210760198,2210760199,2211268101,2211268102]
const grises=[2210252295,2210252296,2210252297]
const conjunto=new Map()
for(const [nombre,ids] of Object.entries({almadia,alboraia,amarillas,lucerna,grises}))for(const id of ids)conjunto.set(id,nombre)
export const prediosE=[...amoblados,...conjunto.keys()]
export const celdasSalitreE=['-20_20','-20_21','-19_20','-19_21','-18_21']
// De lejos las torres usan el volumen urbano de siempre; el colegio, las oficinas y el parque, el propio.
export const sustituye=(id,sector,n)=>amoblados.has(id)||n>0&&conjunto.has(id)

const {hypot,atan2,max,min,round,floor,sin,cos,PI}=Math
const ladrillo=0xc9805c,ladrilloOscuro=0xb56c4c,crema=0xd9d2bf,gris=0x8f938c,concreto=0xaaa79d,negro=0x25292b
const marco=0xd3d5d1,vidrio=0x5b6d76,zinc=0x9aa09e,verdeCubierta=0x66796c,azul=0x2b4a97,amarillo=0xd8b45c,teja=0xa9694f
const celdaDe=([x,z])=>floor((x+128)/256)+'_'+floor((z+243)/256)
const dist=(a,b)=>hypot(b[0]-a[0],b[1]-a[1])
const mezcla=(a,b,k)=>[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k]
const area=r=>r.reduce((s,[x,z],i)=>{const [u,v]=r[(i+1)%r.length];return s+x*v-z*u},0)
// Contorno con el exterior a la derecha del giro que usa el generador de caras.
const horario=r=>{const q=r.filter((p,i)=>dist(p,r[(i+1)%r.length])>.03);return area(q)<0?q:q.slice().reverse()}
const centro=r=>[0,1].map(k=>r.reduce((s,p)=>s+p[k],0)/r.length)
const dentro=([x,z],r)=>{let s=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[c,d]=r[j];if((b>z)!==(d>z)&&x<a+(c-a)*(z-b)/(d-b))s=!s}return s}

// --- Colegio: plano propio. u corre por la Transversal 69 y v hacia el sur, desde la esquina
// noroccidental del lote 006319004001. La planta de Catastro está unos 10 m corrida al sur frente a la
// ortofoto, a la reja y a las canchas; mandan las dos últimas.
const O=[-5034.5,5168.8],C=.8437,S=.5368
export const colegio=(u,v)=>[O[0]+u*C+v*S,O[1]-u*S+v*C]
const giroColegio=atan2(-S,C)
const rect=(u0,u1,v0,v1)=>[[u0,v0],[u1,v0],[u1,v1],[u0,v1]]
const loteColegio=[[-5034.5,5168.8],[-5001.9,5148],[-4783.7,5272.5],[-4779.5,5279.7],[-4783.4,5287.1],[-4908.6,5366.8]]
const portal=[[78.8,98.5],[96.7,126.1]]
// [contorno, altura]. De aquí salen también las colisiones: lo macizo es lo que se ve.
export const cuerposColegio={
 coliseo:[[[4.6,3.7],[33,3.5],[45.8,23],[34.6,48.6],[5.3,47.9]],11.5],
 aulasN:[rect(5.4,47.9,57.1,71.8),8.6],nave:[rect(9.8,52.6,71.8,88.7),8.8],aulasS:[rect(2.5,46.9,88.7,107),8.6],
 ala:[[[48.3,59.3],[64,60.7],[81.3,99.1],[60.2,103.1],[48.3,92.2]],9.6],
 vestibulo:[[[59.9,105.9],[71.6,100.6],portal[0],portal[1],[78.6,139.2],[72.8,133.7]],7.4],
 enlace:[[[68.4,143.2],[91.4,137.5],[93,143.3],[67.9,148.7]],7],
 residencia:[[[86.9,141.3],[100.7,128.6],[122,178.9],[112.1,179.4],[106.8,160.7],[92.2,152.3]],10.2],
 galeria:[rect(65.3,71.4,162.5,210.8),7.2],norte:[rect(76.2,87.7,162.8,188.7),7.6],
 salon:[rect(71.4,89.1,187.1,200.5),8],talleres:[rect(73.1,88,200.5,213),7.6],
 patio:[rect(90.6,110.8,185.2,206.2),8.2],blancas:[rect(90.1,111.5,206.2,220),8.4],
 oriente:[rect(110.8,133.8,185.2,204.8),8.4],crujia:[rect(110.8,140.2,204.8,210),8.4],aulasE:[rect(111.5,140.5,210,222),8.6],
 rincon:[rect(112.3,122.7,179.4,185.2),7.6]
}
const domo=[101,171.4,12.2,9.4]
const jardinInfantil=rect(143.8,151.5,210,226)

// --- Remates de las esquinas de Lucerna: Catastro dibuja cinco barras sueltas y son un solo edificio.
const rincones=[
 [[-4760.4,5200.7],[-4763.3,5205.9],[-4754.6,5210.8],[-4753.3,5206.4],[-4752.6,5205.1]],
 [[-4780.9,5237.3],[-4774.7,5249.6],[-4770.3,5241.8],[-4772.2,5242.2]],
 [[-4749.2,5265.5],[-4744.1,5267],[-4739.5,5259],[-4744.3,5256.8]],
 [[-4716.8,5256.9],[-4712.7,5251.1],[-4721.5,5246.2],[-4723,5247.8]],
 [[-4712.1,5218.8],[-4716.8,5227.1],[-4709.5,5225.4],[-4706.5,5220.2]]
]
// Locales de un piso sobre La Esperanza: línea del frente, fondo, alto y dónde hay vitrinas (metros).
const zocalos=[
 {tipo:'almadia',a:[-5002.6,5051.2],c:[-4940.2,5086.8],fondo:5,alto:3.5,locales:[[5,25],[45,65]]},
 {tipo:'alboraia',a:[-4931.8,5091.9],c:[-4870.6,5126.9],fondo:4.6,alto:3.5,locales:[[4,24],[42,62]]},
 {tipo:'amarillas',a:[-4835.2,5146.8],c:[-4769.6,5184.3],fondo:7.5,alto:4.3,locales:[[.8,74]]}
]
const cuadroZocalo=({a,c,fondo})=>{const L=dist(a,c),u=(c[0]-a[0])/L,v=(c[1]-a[1])/L;return [a,c,[c[0]-v*fondo,c[1]+u*fondo],[a[0]-v*fondo,a[1]+u*fondo]]}

// --- Parque Sauzalito.
const casas=[[[-4735,5370.2],[-4707.8,5355.5],[-4704.1,5361.1],[-4731.1,5376.3]],[[-4725.1,5373.2],[-4698.7,5358.4],[-4688.1,5361.2],[-4720.4,5380.9]]]
const cubierta=[[-4713.3,5381.4],[-4681.8,5361.8],[-4672.7,5364.7],[-4667.9,5373.5],[-4670.4,5379.4],[-4702.4,5396.6],[-4710.3,5393.1],[-4714,5385.9]]
const caseta=[[-4691.5,5281],[-4678.5,5273.4],[-4674.4,5280.4],[-4687.4,5288]]
const frontones=[[-4621.5,5307.2],[-4609.8,5325]]
const arenero=[[-4688.4,5262.6],[-4675.6,5255.4],[-4670.6,5264],[-4683.4,5271.2]]
const faroles=[[-4846,5358],[-4822,5343],[-4798,5328.5],[-4774,5313],[-4750,5298],[-4730,5287],[-4716,5276],
 [-4742,5340],[-4720,5338],[-4704,5350],[-4684,5351],[-4662,5362],[-4688,5306],[-4683,5330],[-4760,5352],[-4786,5372],[-4664,5396],[-4640,5386]]
const bancas=[[-4729,5328,-.55],[-4712,5341,.95],[-4697,5312,1.05],[-4690,5336,1.05],[-4668,5352,.5],[-4828,5338,.56],[-4796,5318,.56],[-4770,5302,.56]]
const parqueadero=[[-5017.7,5289.5],[-5025.6,5277],[-4994.6,5257.3],[-4983,5249.9],[-4908.6,5366.8],[-4901,5378.7],[-4901.1,5386.3],[-4905,5392.1],[-4935.6,5411.5]]
export const obras={rincones,zocalos:zocalos.map(cuadroZocalo),casas,cubierta,caseta,frontones,faroles,bancas,arenero}

// Las aulas y el coliseo chocan con sus volúmenes; las barras de Catastro, con las suyas.
const contornosColegio=Object.values(cuerposColegio).map(([r])=>r.map(q=>colegio(...q)))
contornosColegio.push(Array.from({length:12},(_,i)=>colegio(domo[0]+domo[2]*cos(i*PI/6),domo[1]+domo[2]*sin(i*PI/6))))
export function huellasCentro(id){
 if(id===primaria)return contornosColegio
 if(id===coliseo)return []
 if(id===sede)return casas
 if(id===piscina)return [cubierta]
 if(id===vestier)return [caseta]
}
export function murosInstitucionales(id,pon){
 const cuadro=r=>{const [a,b,,d]=r,c=centro(r);if(celdaDe(c)===id)pon(...c,dist(a,b),dist(a,d),atan2(b[1]-a[1],b[0]-a[0]),0,false)}
 for(const z of zocalos)cuadro(cuadroZocalo(z))
 for(const r of rincones){const c=centro(r);if(celdaDe(c)===id)pon(...c,6,6,.52,0,false)}
 const [a,b]=frontones,m=mezcla(a,b,.5)
 if(celdaDe(m)===id)pon(...m,dist(a,b),.4,atan2(b[1]-a[1],b[0]-a[0]),0,false)
 for(const [x,z] of faroles)if(celdaDe([x,z])===id)pon(x,z,.34,.34)
 for(const [x,z,g] of bancas)if(celdaDe([x,z])===id)pon(x,z,1.8,.55,g)
}

// --- Arbolado: se quitan las copas que caen dentro de edificios, canchas y parqueadero, y se siembran
// los magnolios del andén de la Calle 23C, las yucas de la 69A y las palmas del parque.
const magnolios=Array.from({length:21},(_,i)=>[-4992+9.6*.8686*i-2.5,5143.6+9.6*.4956*i+4.3])
 .filter(([x,z])=>(x< -4932||x> -4918)&&Math.abs((x+4900.2)*.8686+(z-5216.5)*.4956)>5.5).map(([x,z],i)=>[x,z,5.5+(i*7%4)*.4,3])
const yucas=Array.from({length:8},(_,i)=>[...mezcla([-4767.5,5190],[-4797,5241.5],i/7),4.6+(i*5%3)*.6,6])
const palmas=[[-4722,5312],[-4704,5322],[-4694,5330],[-4712,5348],[-4690,5349],[-4748,5281]].map((p,i)=>[...p,4.5+i%3,6])
const sombra=[[138,228],[128,229],[118,228.5],[108,229],[98,228],[145,206],[149,229]].map(([u,v],i)=>[...colegio(u,v),9+(i*5%4),1])
export const siembra=[...magnolios,...yucas,...palmas,...sombra]
export function arboladoOnce(id,d){
 if(!celdasSalitreE.includes(id))return
 const claros=[...contornosColegio,...rincones,...obras.zocalos,...casas,cubierta,caseta,arenero,parqueadero,
  // Frente de la escalinata: el nombre del colegio se lee desde la calle.
  [colegio(91,119),colegio(83,106),colegio(95,98),colegio(103,111)],
  // Canchas de tenis, múltiple y pista de patinaje.
  [[-4670.5,5293],[-4639,5273],[-4624,5264.5],[-4604,5290],[-4605,5337],[-4610,5360],[-4624,5369],[-4654,5321]],
  [[-4680,5306],[-4674,5299],[-4668,5300],[-4642,5342],[-4648,5351]],
  [colegio(1,107),colegio(59,107),colegio(59,234),colegio(1,234)]]
 d[3]=d[3].filter(a=>{const p=[a[0],a[1]];return !claros.some(r=>dentro(p,r))&&!faroles.some(f=>dist(p,f)<1)})
 // El colegio trae sus propios prados: el jardín genérico se salía de la reja.
 d[2]=d[2].filter(([tipo,r])=>!(tipo===1&&dentro(centro(r),loteColegio)&&r.length===12))
 for(const a of siembra)if(celdaDe(a)===id&&!d[3].some(b=>dist(a,b)<3))d[3].push([round(a[0]*10)/10,round(a[1]*10)/10,a[2],a[3]])
}

// --- Piezas de dibujo ------------------------------------------------------------------------------
const uvde=(s,y,w,h,k=.53)=>[s*k,y*k,(s+w)*k,y*k,(s+w)*k,(y+h)*k,s*k,(y+h)*k]
const interior=i=>[i,-1024,i+1,-1024,i+1,-1023,i,-1023]
function equipo(b,h,T,n,base,lisas=false){
 // Hasta 60 cm sigue el terreno y de 3,3 m hacia arriba todo queda a nivel.
 const pos=([x,z],y)=>[x,y+(base-h(x,z))*min(1,max(0,(y-.6)/2.7)),z]
 function losa(r,y,m,c){
  for(const t of T.ShapeUtils.triangulateShape(r.map(([x,z])=>new T.Vector2(x,z)),[])){
   const q=t.map(i=>r[i]);if(area(q)>0)q.reverse()
   b.face(m,q.map(p=>pos(p,typeof y==='function'?y(p):y)),c,q.flatMap(([x,z])=>[x*.4,z*.4]))
  }
 }
 function cara(a,c){
  const L=dist(a,c),u=(c[0]-a[0])/L,v=(c[1]-a[1])/L,g=atan2(v,u)
  const Q=(s,y,d=0)=>pos([a[0]+u*s-v*d,a[1]+v*s+u*d],y)
  const f={L,Q,a,c,g}
  f.pa=(m,co,s,y,w,h,d=0)=>{if(w>.01&&h>.01)b.face(m,[Q(s,y,d),Q(s+w,y,d),Q(s+w,y+h,d),Q(s,y+h,d)],co,m==='glass'?interior((round(s*7+y*13+a[0])&63)+(d>9?1:0)):uvde(s,y,w,h))}
  // Pieza que sale del muro: frente, tapa, fondo y costados, sin espalda.
  f.sale=(m,co,s,y,w,h,d,d0=0)=>{
   f.pa(m,co,s,y,w,h,d)
   b.face(m,[Q(s,y+h,d),Q(s+w,y+h,d),Q(s+w,y+h,d0),Q(s,y+h,d0)],co)
   b.face(m,[Q(s,y,d0),Q(s+w,y,d0),Q(s+w,y,d),Q(s,y,d)],co)
   b.face(m,[Q(s,y,d0),Q(s,y,d),Q(s,y+h,d),Q(s,y+h,d0)],co)
   b.face(m,[Q(s+w,y,d),Q(s+w,y,d0),Q(s+w,y+h,d0),Q(s+w,y+h,d)],co)
  }
  // Lo mismo, sólo con las caras que ve quien pasa a l metros: ni tapa ni, de lejos, fondo y costados.
  f.vuela=(m,co,s,y,w,h,d,l,costados=14)=>{
   f.pa(m,co,s,y,w,h,d)
   if(n<2||l>60)return
   b.face(m,[Q(s,y,0),Q(s+w,y,0),Q(s+w,y,d),Q(s,y,d)],co)
   if(l>costados)return
   b.face(m,[Q(s,y,0),Q(s,y,d),Q(s,y+h,d),Q(s,y+h,0)],co);b.face(m,[Q(s+w,y,d),Q(s+w,y,0),Q(s+w,y+h,0),Q(s+w,y+h,d)],co)
  }
  // Ventanas iguales de varios pisos (ys, sus pies) con marco y parteluces corridos; el muro entre pisos se pinta aparte.
  // Las primeras «cerca» llevan un vidrio cada una: dejan ver el marco claro arriba y abajo, y el cuarto detrás.
  f.columna=(s,ys,w,h,k=1,cerca=0)=>{
   const g=vidrio+((round(s*7+a[0])%4+4)%4)*0x040404,alto=ys.at(-1)+h-ys[0],[dm,dv,dl]=PLANOS
   if(n<2)return b.face('glass',[Q(s,ys[0],.05),Q(s+w,ys[0],.05),Q(s+w,ys[0]+alto,.05),Q(s,ys[0]+alto,.05)],g)
   f.pa('solid',marco,s-.06,ys[0]-.06,w+.12,alto+.12,dm)
   for(const y of ys.slice(0,cerca))f.pa('glass',g,s,y,w,h,dv)
   if(cerca<ys.length)tira((m,c,x,y,w,h,d)=>b.face(m,[Q(x,y,d),Q(x+w,y,d),Q(x+w,y+h,d),Q(x,y+h,d)],c,[x*.3,y*.3,(x+w)*.3,y*.3,(x+w)*.3,(y+h)*.3,x*.3,(y+h)*.3]),s,w,ys.slice(cerca),h,g)
   for(let i=1;i<k;i++)f.pa('solid',marco,s+w*i/k-.03,ys[0],.06,alto,dl)
  }
  // Muro entre pisos por delante de una o varias columnas.
  f.entre=(m,co,s,w,ys,h)=>entrepisos(f.pa,m,co,s-SOBRA,w+2*SOBRA,ys,h,n<2?.12:PLANOS[4],n<2?0:.06)
  // Toda la cara de una pieza con ventanas del sombreador: vanos como en caraLisa.
  f.lisa=(y0,y1,vanos,pisos,piso,pie=0)=>caraLisa(b,{P:Q,alto:(s,y)=>{const p=Q(s,y);return p[1]+h(p[0],p[2])-base},L,vanos,pisos,piso,claro:true,escala:.53,urbano:lisas,cerca:n===2,vidrio},y0,y1,pie)
  // Ventana corrida: vidrio, marco claro y parteluces.
  f.ventana=(s,y,w,h,k=2,d=.05,co=marco)=>{
   if(n<2)return f.pa('glass',vidrio,s,y,w,h,d)
   f.pa('solid',co,s-.06,y-.06,w+.12,h+.12,d-.02)
   for(let i=0;i<k;i++)f.pa('glass',vidrio+((i*5+round(y*3+s))%4)*0x040404,s+w*i/k+.03,y,w/k-.06,h,d)
  }
  return f
 }
 const lados=r=>r.map((p,i)=>cara(p,r[(i+1)%r.length]))
 function volumen(r,H,m,c,techo=0x8f8c84,mt='cement'){
  const q=horario(r),l=lados(q)
  for(const f of l)f.pa(m,c,0,-1.2,f.L,H+1.2)
  losa(q,H,mt,techo)
  return l
 }
 // Cubierta de medio cañón entre a y c (eje), con ancho w. Tímpanos si se pide color.
 function boveda(a,c,w,y,flecha,m,co,timpano,tm='solid'){
  const f=cara(a,c),K=n===2?8:n?5:3,P=(s,t)=>f.Q(s,y+flecha*sin(t*PI/K),w/2*cos(t*PI/K))
  for(let t=0;t<K;t++)b.face(m,[P(0,t),P(f.L,t),P(f.L,t+1),P(0,t+1)],co,[0,t*.4,f.L*.4,t*.4,f.L*.4,t*.4+.4,0,t*.4+.4])
  if(timpano!==undefined)for(const s of [0,f.L]){
   const o=f.Q(s,y,0)
   for(let t=0;t<K;t++)b.face(tm,s?[o,P(s,t+1),P(s,t)]:[o,P(s,t),P(s,t+1)],timpano,[0,0,1,0,1,1])
  }
 }
 const caja=(m,c,[x,z],y,w,d,h,g=0)=>{const p=pos([x,z],y);b.box(m,c,x,p[1]+h/2,z,w,h,d,g)}
 const vara=(m,c,p,y,q,Y,r,N=5)=>b.rod(m,c,pos(p,y),pos(q,Y),r,r,N)
 return {b,n,T,lisas,pos,losa,cara,lados,volumen,boveda,caja,vara}
}

// Letras de pluma ancha: cada trazo es el recorrido de una punta inclinada, como el letrero real de
// letra cancilleresca. Unidades: 1 es el alto de la minúscula.
function curva(p){
 const r=[]
 for(let i=0;i<p.length-1;i++){
  const a=p[max(0,i-1)],b=p[i],c=p[i+1],d=p[min(p.length-1,i+2)]
  for(let k=0;k<4;k++){
   const t=k/4,e=j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t*t*t)
   r.push([e(0),e(1)])
  }
 }
 r.push(p.at(-1));return r
}
const panza=curva([[.72,.92],[.45,1],[.12,.72],[.1,.25],[.3,.02],[.55,.25],[.74,.95]])
const pluma={
 a:[.95,panza,curva([[.74,.95],[.68,.25],[.78,.02],[.95,.2]])],
 n:[.92,[[0,.8],[.16,1],[.14,0]],curva([[.15,.45],[.4,.92],[.62,.95],[.64,.6],[.6,.2],[.7,.02],[.88,.2]])],
 u:[.92,curva([[0,.85],[.14,1],[.1,.35],[.25,.02],[.5,.25],[.68,.98]]),curva([[.68,.98],[.62,.25],[.72,.02],[.9,.2]])],
 i:[.44,curva([[0,.85],[.14,1],[.1,.25],[.22,.02],[.4,.2]]),[[.12,1.42],[.2,1.34]]],
 t:[.5,curva([[.2,1.38],[.14,.3],[.25,.02],[.45,.18]]),[[-.04,.98],[.42,1]]],
 s:[.62,curva([[.52,.9],[.3,1],[.12,.8],[.3,.55],[.45,.3],[.3,.02],[0,.1]])],
 g:[.92,panza,curva([[.74,.95],[.68,0],[.5,-.6],[.2,-.65],[0,-.45]])],
 o:[.8,curva([[.4,1],[.1,.65],[.15,.15],[.4,0],[.66,.35],[.62,.85],[.4,1]])],
 d:[1,panza,curva([[.86,1.75],[.7,.25],[.8,.02],[.98,.2]])],
 l:[.44,curva([[.24,1.75],[.1,.3],[.2,.02],[.4,.18]])],
 r:[.6,[[0,.8],[.16,1],[.12,0]],curva([[.14,.5],[.34,.9],[.56,.95]])],
 e:[.7,curva([[.1,.5],[.5,.62],[.55,.88],[.35,1],[.1,.65],[.15,.15],[.38,0],[.65,.22]])],
 c:[.66,curva([[.58,.85],[.38,1],[.1,.65],[.14,.18],[.36,0],[.62,.2]])],
 A:[1.2,curva([[-.25,.12],[0,0],[.35,.7],[.86,1.7]]),[[.86,1.7],[.94,.06],[1.1,0]],[[.22,.6],[.98,.66]]],
 C:[1.14,curva([[1,1.45],[.7,1.7],[.2,1.2],[.1,.5],[.4,0],[.85,.15],[1.02,.35]])],
 S:[1.02,curva([[.95,1.5],[.65,1.72],[.3,1.4],[.5,.95],[.75,.55],[.5,.02],[.05,.15]])],
 R:[1.16,[[.22,1.62],[.14,0]],curva([[-.05,1.45],[.4,1.72],[.85,1.4],[.6,.95],[.2,.85]]),curva([[.4,.88],[.75,.2],[1.1,0]])],
 ' ':[.62]
}
export const letrasPluma=Object.keys(pluma)
function rotuloPluma(k,f,texto,s,y,alto,d){
 const ancho=[...texto].reduce((t,l)=>t+pluma[l][0]+.16,-.16)*alto,nib=[.105*alto,.085*alto]
 let x=s-ancho/2
 for(const l of texto){
  const [w,...trazos]=pluma[l]
  for(const t of trazos){
   const q=t.map(([u,v])=>[x+(u+v*.16)*alto,y+v*alto])
   for(let i=1;i<q.length;i++){
    const [A,B]=[q[i-1],q[i]],c=[[A[0]-nib[0],A[1]-nib[1]],[B[0]-nib[0],B[1]-nib[1]],[B[0]+nib[0],B[1]+nib[1]],[A[0]+nib[0],A[1]+nib[1]]]
    const giro=(c[1][0]-c[0][0])*(c[3][1]-c[0][1])-(c[1][1]-c[0][1])*(c[3][0]-c[0][0])
    k.b.face('solid',(giro<0?c.reverse():c).map(([u,v])=>f.Q(u,v,d+(i%2)*.004)),0x1d1b1a)
   }
  }
  x+=(w+.16)*alto
 }
 return ancho
}
// ALMADIA: letras de bloque anchas, negras, en relieve sobre el muro de concreto. Alto 1.
const bloque={
 A:[1.05,[[.09,0],[.09,.7],[.32,.91],[.73,.91],[.96,.7],[.96,0]],[[.09,.36],[.96,.36]]],L:[.92,[[.09,1],[.09,.09],[.92,.09]]],
 M:[1.2,[[.09,0],[.09,1]],[[.09,.93],[.6,.38],[1.11,.93]],[[1.11,1],[1.11,0]]],D:[1.05,[[.09,.09],[.09,.91],[.7,.91],[.96,.68],[.96,.32],[.7,.09],[0,.09]]],I:[.18,[[.09,0],[.09,1]]]
}
function rotuloBloque(k,f,texto,s,y,alto,d){
 const total=[...texto].reduce((t,l)=>t+bloque[l][0]+.16,-.16)*alto;let x=s-total/2
 for(const l of texto){
  const [w,...trazos]=bloque[l]
  for(const t of trazos)for(let i=1;i<t.length;i++){
   const [A,B]=[t[i-1],t[i]].map(([u,v])=>[x+u*alto,y+v*alto]),D=dist(A,B),p=(B[0]-A[0])/D*.09*alto,q=(B[1]-A[1])/D*.09*alto
   // En cada quiebre el trazo se alarga justo hasta la esquina exterior.
   const une=(a,b,c)=>{if(!a||!c)return 0;const D=dist(a,b)*dist(b,c),k=((b[0]-a[0])*(c[0]-b[0])+(b[1]-a[1])*(c[1]-b[1]))/D;return Math.sqrt((1-k)/(1+k+1e-6))}
   const e=min(1,une(t[i-2],t[i-1],t[i])),g=min(1,une(t[i-1],t[i],t[i+1]))
   k.b.face('solid',[[A[0]-p*e+q,A[1]-q*e-p],[B[0]+p*g+q,B[1]+q*g-p],[B[0]+p*g-q,B[1]+q*g+p],[A[0]-p*e-q,A[1]-q*e+p]].map(([u,v])=>f.Q(u,v,d)),0x1e1f1f)
  }
  x+=(w+.16)*alto
 }
}

// --- Colegio --------------------------------------------------------------------------------------
// Crujía de aulas: k bóvedas de eje sur a norte, testeros crema con ventana corrida por piso y ventana en
// arco arriba, y costillas de ladrillo entre módulos.
function* aulas(k,[r,H],cuantas,color,caras='NS'){
 const [[u0,v0],,[u1,v1]]=r,w=(u1-u0)/cuantas,flecha=1.5
 k.volumen(r.map(q=>colegio(...q)),H,'clay',ladrillo,color)
 for(let i=0;i<cuantas;i++){
  const u=u0+w*(i+.5)
  k.boveda(colegio(u,v1+.35),colegio(u,v0-.35),w-.5,H-.1,flecha,'steel',color,k.n?0x4a585e:color)
  yield
 }
 for(const lado of caras){
  const f=lado==='S'?k.cara(colegio(u0,v1),colegio(u1,v1)):k.cara(colegio(u1,v0),colegio(u0,v0))
  if(!k.n){f.pa('solid',crema,.4,3,f.L-.8,H-3,.05);continue}
  for(let i=0;i<cuantas;i++){
   const s=i*w
   f.pa('solid',crema,s+.4,.3,w-.8,H-.4,.05)
   for(const y of [1.1,4.1])f.ventana(s+w*.16,y,w*.68,1.55,k.n===2?4:1,.09)
   f.ventana(s+w*.12,H-1.55,w*.76,1.45,k.n===2?5:1,.09)
   if(k.n===2){
    // Juntas del panel y ventana en arco sobre la corrida del último piso.
    for(const y of [3.3,6.4])f.pa('solid',0xb7b1a1,s+.4,y,w-.8,.05,.07)
    f.pa('solid',0x5c6a5f,s+.25,H-.12,w-.5,.16,.4)
   }
  }
  for(let i=0;i<=cuantas;i++)f.sale('clay',ladrillo,min(f.L-.6,max(0,i*w-.3)),-.4,.6,H+.75,.42)
  yield
 }
}
function* dibujarColegio(k){
 const v=cuerposColegio,{b,n}=k,W=r=>r.map(q=>colegio(...q)),mundo=(a,c)=>k.cara(colegio(...a),colegio(...c))
 // Coliseo: caja de ladrillo, cubierta blanca a dos aguas y el gran ventanal hacia el prado del occidente.
 {
  const q=horario(W(v.coliseo[0])),H=v.coliseo[1]
  for(const f of k.lados(q))f.pa('clay',ladrillo,0,-1.2,f.L,H+1.2)
  const cumbre=p=>H+2.6-.115*Math.abs((p[1]-O[1])*C+(p[0]-O[0])*S-25)
  k.losa(q,cumbre,'solid',0xdfe2df)
  for(const f of k.lados(q)){
   const m=mezcla(f.a,f.c,.5)
   b.face('clay',[f.Q(0,H),f.Q(f.L,H),f.Q(f.L,cumbre(f.c)),f.Q(0,cumbre(f.a))],ladrillo,[0,0,9,0,9,1,0,1])
   b.face('clay',[f.Q(0,cumbre(f.a)),f.Q(f.L,cumbre(f.c)),f.Q(f.L/2,cumbre(m))],ladrillo,[0,0,9,0,4,1])
  }
  const f=mundo([4.6,3.7],[5.3,47.9])
  f.pa('solid',0xe6e8e6,8.6,4.4,27,7.6,.05)
  for(let i=0;i<(n===2?9:3);i++){const w=26.4/(n===2?9:3);f.pa('glass',0x73868c,8.9+i*w,4.7,w-.18,n===2?3.2:6.9,.09);if(n===2)f.pa('glass',0x7e9095,8.9+i*w,8.1,w-.18,3.6,.09)}
  // Calle 23C: paños de concreto con ventanas y cortina de vidrio entre los muros.
  const e=mundo([45.8,23],[33,3.5])
  e.ventana(1.2,.4,5.2,6.6,n===2?4:1,.09)
  e.pa('solid',concreto,8,3.6,10,8.2,.06)
  if(n)for(const [s,y,w] of [[9,9.6,8],[10.5,6.9,6],[10.5,4.3,5]])e.ventana(s,y,w,1.5,n===2?5:1,.1)
  yield
 }
 // Primaria: dos crujías de aulas y la nave entre ellas, con media cúpula de vidrio hacia la calle.
 yield* aulas(k,v.aulasN,6,verdeCubierta)
 yield* aulas(k,v.aulasS,6,verdeCubierta)
 k.volumen(W(v.nave[0]),v.nave[1],'clay',ladrillo)
 k.boveda(colegio(4,80.3),colegio(52.6,80.3),17,8.7,3.8,'steel',0x8c8f8c,0x55636a)
 yield
 // Ala de tres pisos sobre la Calle 23C, con terraza verde azulada.
 const cintas=(f,pisos,paso,alto=3.1)=>{
  const c=max(1,floor(f.L/paso)),w=f.L/c
  for(let j=0;j<pisos;j++)for(let i=0;i<c;i++){
   const s=(i+.5)*w,ancho=(i+j)%3===1?.9:1.7,y=j*alto+.9
   f.ventana(s-ancho/2,y,ancho,j===0?1.4:1.75,ancho>1?2:1,.06)
   if(n===2&&j&&ancho>1){f.pa('solid',0x3a2c28,s-ancho/2-.1,y+.08,ancho+.2,.05,.3);f.pa('solid',0x3a2c28,s-ancho/2-.1,y+.6,ancho+.2,.05,.3)
    for(let q=0;q<=6;q++)f.pa('solid',0x3a2c28,s-ancho/2-.1+q*(ancho+.17)/6,y,.03,.62,.3)}
  }
 }
 for(const [i,f] of k.volumen(W(v.ala[0]),v.ala[1],'clay',ladrillo,0x6d8b87).entries())if(n&&f.L>12){cintas(f,3,3.6);if(i%2)yield}
 yield
 // Vestíbulo: fachada baja de ladrillo con tres ventanales hondos, escalinata curva y dos bóvedas.
 {
  k.volumen(W(v.vestibulo[0]),v.vestibulo[1],'clay',ladrillo,0x6d8b87)
  // De izquierda a derecha para quien mira desde la calle.
  const f=mundo(portal[1],portal[0]),m=f.L/2,H=v.vestibulo[1]
  for(const [s,w,y,h] of [[2.2,8.6,1.2,4.3],[m-2.1,4.2,.4,4.7],[f.L-10.2,7.6,1.2,4.3]]){
   if(n===2){f.sale('clay',ladrilloOscuro,s-.5,y-.1,.5,h+.5,.14);f.sale('clay',ladrilloOscuro,s+w,y-.1,.5,h+.5,.14);f.sale('clay',ladrilloOscuro,s-.5,y+h,w+1,.45,.14)}
   f.ventana(s,y,w,h,n===2?round(w/1.3):1,.05)
   if(n===2)for(let q=0;q<w/.32&&y>1;q++)f.pa('solid',0xd9dad6,s+q*.32,y,.035,1.35,.12)
  }
  yield
  if(n===2){
   f.pa('solid',marco,m-2.1,2.75,4.2,.12,.09)
   rotuloPluma(k,f,'Agustiniano Ciudad Salitre',m-.6,6.42,.4,.06)
   rotuloPluma(k,f,'Agustinos Recoletos',m-.6,5.82,.29,.06)
  }
  yield
  // Jardineras a los lados de la escalinata y gradas en abanico, bajas para que se suba sin tropezar.
  for(const [s,w] of [[1,10],[f.L-11,10]]){f.sale('clay',ladrillo,s,-.6,w,1.65,1.5);f.pa('grass',0xb7a53e,s+.1,1.05,w-.2,.22,1.42)}
  const K=n===2?14:6
  for(let j=0;j<3;j++){
   const R=6.6-j*.8,y=.24+j*.1,P=(t,h)=>f.Q(m+R*cos(t*PI/K),h,R*.62*sin(t*PI/K)),o=f.Q(m,y,0)
   for(let t=0;t<K;t++){b.face('cement',[o,P(t+1,y),P(t,y)],0xb9a994,[0,0,1,0,1,1]);b.face('cement',[P(t+1,-.3),P(t,-.3),P(t,y),P(t+1,y)],0x9d8d7a)}
  }
  yield
  // Bóvedas del vestíbulo, con testero de vidrio y aro verde.
  const eje=(s,l,w)=>{
   const p=mezcla(f.a,f.c,s/f.L),u=(f.c[0]-f.a[0])/f.L,z=(f.c[1]-f.a[1])/f.L,q=e=>[p[0]+z*e,p[1]-u*e]
   k.boveda(q(2.6),q(l),w,H,2.9,'steel',0x7c8580,n?0x3b494f:0x7c8580)
   if(n===2){
    const g=k.cara(...[q(2.55)].flatMap(o=>[[o[0]-u*w/2,o[1]-z*w/2],[o[0]+u*w/2,o[1]+z*w/2]]))
    for(let t=1;t<7;t++){const h=2.9*sin(Math.acos(1-t*2/7));g.pa('solid',0xb9c0bb,w*t/7-.05,H,.1,h,.05)}
   }
  }
  eje(6.6,15,9.5);eje(f.L-7,15,9)
  yield
 }
 // Residencia de tres pisos y galería que la une con las canchas.
 for(const f of k.volumen(W(v.residencia[0]),v.residencia[1],'clay',ladrillo,0x6d8b87))if(f.L>14){
  if(n)cintas(f,3,3.4)
  // Cuerpo central de concreto con vidriera alta, sobre la portería del costado.
  if(f.L>40&&n){f.sale('solid',crema,f.L*.6,3.2,5.2,5.6,.3);f.ventana(f.L*.6+.5,3.8,4.2,4.6,3,.36);f.pa('solid',negro,f.L*.6,.1,5.2,2.8,.08)}
 }
 yield
 k.volumen(W(v.enlace[0]),v.enlace[1],'clay',ladrillo,0x777c79)
 k.boveda(colegio(67.6,146),colegio(92.4,140.4),6,6.9,1.6,'steel',0x777c79,0x55636a)
 // Cúpula: tambor de ladrillo, anillo verde y doce gajos metálicos con linterna.
 {
  const [u,w,R,H]=domo,K=n===2?24:12,q=(t,r)=>colegio(u+r*cos(t*2*PI/K),w+r*sin(t*2*PI/K)),pts=Array.from({length:K},(_,i)=>q(i,R))
  for(const f of k.lados(horario(pts))){f.pa('clay',ladrillo,0,-1.2,f.L,H+1.2);if(n)f.ventana(f.L*.15,H-2,f.L*.7,1.3,1,.05)}
  k.losa(horario(pts),H,'cement',0x66806f)
  const anillos=[[R-2.4,H+.1],[R-4.4,H+1.7],[4.2,H+2.9],[.6,H+3.6]]
  for(let j=0;j<3;j++)for(let i=0;i<K;i++){
   const [a,y]=anillos[j],[c,Y]=anillos[j+1]
   b.face('steel',[k.pos(q(i+1,a),y),k.pos(q(i,a),y),k.pos(q(i,c),Y),k.pos(q(i+1,c),Y)],i%2?0xa9aeb0:0xb9bdbe)
  }
  yield
 }
 // Conjunto del sur: galería sobre la cancha, bóvedas, patio cubierto y crujías de bachillerato.
 {
  k.volumen(W(v.galeria[0]),v.galeria[1],'solid',0xcfd2cd,0xe4e6e3,'solid')
  const f=mundo([65.3,162.5],[65.3,210.8])
  for(let j=0;j<2;j++)for(let i=0;i<12;i++){
   const w=f.L/12
   f.ventana(i*w+.25,j*3.4+.5,w-.5,2.4,n===2?3:1,.05)
   if(n===2)f.sale('solid',0xd8dad6,i*w-.09,-.2,.18,7.3,.25)
  }
  yield
  for(const [q,c,co] of [[v.norte,4,0x7d8280],[v.talleres,2,0x7d8280]]){
   const [[u0,v0],,[u1,v1]]=q[0],w=(u1-u0)/c
   k.volumen(W(q[0]),q[1],'clay',ladrillo)
   for(let i=0;i<c;i++)k.boveda(colegio(u0+w*(i+.5),v1),colegio(u0+w*(i+.5),v0),w,q[1],1.1,'steel',co,crema)
  }
  k.volumen(W(v.salon[0]),v.salon[1],'clay',ladrillo)
  k.boveda(colegio(71.4,193.8),colegio(89.1,193.8),13,v.salon[1],3.2,'steel',0x767a78,0x55636a)
  yield
  // Patio cubierto: teja metálica clara con lucernarios.
  k.volumen(W(v.patio[0]),v.patio[1],'solid',0xd4d6d2,0xaeb6bd,'steel')
  if(n)for(let i=0;i<10;i++){const a=colegio(91.2+i*2,185.6),c=colegio(91.2+i*2,205.8),g=k.cara(a,c);g.b;b.face('solid',[g.Q(0,8.5,-.45),g.Q(g.L,8.5,-.45),g.Q(g.L,8.5,.45),g.Q(0,8.5,.45)],0xe9ebea)}
  k.volumen(W(v.rincon[0]),v.rincon[1],'clay',ladrillo,0x6d8b87)
  k.volumen(W(v.crujia[0]),v.crujia[1],'clay',ladrillo)
  k.boveda(colegio(110.8,207.4),colegio(140.4,207.4),5.2,8.3,1.5,'steel',0x7b807e,crema)
  yield
  yield* aulas(k,v.oriente,4,verdeCubierta,'')
  yield* aulas(k,v.blancas,3,0xe2e4e1,'S')
  yield* aulas(k,v.aulasE,5,verdeCubierta,'S')
  // Testero oriental: muro de ladrillo con un panel crema ciego.
  const e=mundo([140.5,222],[140.5,210]);e.pa('solid',crema,2.4,1.6,e.L-4.8,6,.06)
 }
 // Patio de recreo del sur, jardín infantil con juegos y foso de la rampa de carros.
 if(n){
  const p=(u,w)=>colegio(u,w)
  for(const [u,w,c,h] of [[146,214,0xd9372c,1.7],[149,214,0x2f63b5,1.7],[146,222,0xe3b52b,1.3]]){
   for(const [i,j] of [[-.7,-.7],[.7,-.7],[.7,.7],[-.7,.7]])k.vara('solid',0xd9a92b,p(u+i,w+j),0,p(u+i,w+j),h+1.4,.06)
   k.caja('solid',c,p(u,w),h,1.5,1.5,.12,giroColegio);k.caja('solid',c,p(u,w),h+1.4,1.8,1.8,.18,giroColegio)
   const g=k.cara(p(u-.35,w+.7),p(u+.35,w+.7));b.face('solid',[g.Q(0,.2,2.4),g.Q(.7,.2,2.4),g.Q(.7,h,0),g.Q(0,h,0)],0xe8c231)
  }
 }
 yield
}

// --- Oficinas de la Diagonal 23 # 69-60: siete pisos, antepechos quebrados de ladrillo y machones de
// concreto inclinados en las esquinas.
function* dibujarOficinas(k,r){
 // La mella de la fachada norte es un ducto; el volumen se lee como un rectángulo.
 const q=horario([[-5024.8,5267.6],[-5039.6,5244.4],[-5007.1,5226.6],[-4993.4,5248]]),{n}=k,H=24.4,P=3.28,B=4.2
 const l=k.volumen(q,H,'clay',0xb98066,0xa7a69f)
 for(const f of l){
  const vanos=4,w=(f.L-3)/vanos
  f.pa('solid',0x4a4541,1.5,0,f.L-3,B-.3,.03)
  for(let i=0;i<=vanos;i++)if(n)f.sale('cement',concreto,1.5+i*w-.35,-.5,.7,B+.4,.5)
  f.sale('clay',0xb98066,.9,B-.5,f.L-1.8,1.25,.95)
  for(let j=0;j<6;j++){
   const y=B+.75+j*P
   if(!n){f.pa('glass',0x3a474f,1.5,y,f.L-3,1.75,.05);continue}
   for(let i=0;i<vanos;i++){
    f.ventana(1.6+i*w,y,w-.2,1.8,n===2?6:1,.08,0x3a3d3e)
    f.sale('clay',ladrilloOscuro,1.5+i*w-.12,y-.1,.24,2,.3)
    // Antepecho en dos planos, con quiebre al centro del vano.
    if(j<5){const a=1.5+i*w,Y=y+1.8,m=a+w/2
     for(const [s,t,d,e] of [[a,m,.32,.72],[m,a+w,.72,.32]]){
      k.b.face('clay',[f.Q(s,Y,d),f.Q(t,Y,e),f.Q(t,Y+1.48,e),f.Q(s,Y+1.48,d)],0xb98066,uvde(s,Y,t-s,1.48))
      k.b.face('clay',[f.Q(s,Y+1.48,d),f.Q(t,Y+1.48,e),f.Q(t,Y+1.48,0),f.Q(s,Y+1.48,0)],0xa87359)
      k.b.face('clay',[f.Q(s,Y,0),f.Q(t,Y,0),f.Q(t,Y,e),f.Q(s,Y,d)],0x7d5442)
     }}
   }
   if(n===2)yield
  }
  f.sale('cement',0xb4b2a9,0,H-.9,f.L,1.1,.45)
  // Machón de concreto de la esquina, más ancho abajo.
  for(const s of [0,f.L]){
   const e=s?-1:1,w0=2.1,w1=1.2,a=[f.Q(s-e*.9,-.6,.9),f.Q(s+e*w0,-.6,.9),f.Q(s+e*w1,H,.3),f.Q(s-e*.3,H,.3)]
   k.b.face('cement',s?a.reverse():a,concreto)
   const g=[f.Q(s+e*w0,-.6,0),f.Q(s+e*w0,-.6,.9),f.Q(s+e*w1,H,.3),f.Q(s+e*w1,H,0)]
   k.b.face('cement',s?g:g.reverse(),0x96948a)
  }
  yield
 }
 if(n)for(const [u,w] of [[.35,.5],[.68,.5]]){
  const p=mezcla(mezcla(q[0],q[1],u),mezcla(q[3],q[2],u),w);k.caja('cement',0xb7b4aa,p,H,6,6,2.6,atan2(q[1][1]-q[0][1],q[1][0]-q[0][0]))
 }
}

// --- Torres de vivienda ---------------------------------------------------------------------------
// Almadía y Alboraia: ladrillo con cintas de ventana y tablero gris; esquinas en panel, crema o verde.
// Metros de los ojos de quien pasa por la calle a la cara i de un predio, a la altura y.
const lejosDe=(id,i)=>{const c=+(caras[id]?.[i]??0);return y=>c>4?99:hypot(c*8+4,y)}
function* torreCintas(k,r,crema0,id){
 const {n}=k,pisos=9,B=3.6,P=2.55,H=B+pisos*P+.9,panel=crema0?0xd8c48e:0x9a9a83,tablero=crema0?0x9aa3a4:0x8f938a
 const q=horario(r),l=k.lados(q),ys=Array.from({length:pisos},(_,j)=>B+j*P+.85)
 for(const [i,f] of l.entries()){
  const largo=f.L>12,testero=f.L>6&&f.L<12,lejos=lejosDe(id,i),cerca=n===2?ys.filter(y=>lejos(y)<50).length:0
  f.pa(largo||testero?'clay':'solid',largo||testero?ladrillo:panel,0,-1.2,f.L,H+1.2)
  if(!largo&&!testero){
   f.pa('clay',ladrillo,0,-1.2,f.L,B+1.2,.02)
   // Hiladas del panel prefabricado y la ventana angosta del paño de esquina.
   if(n===2&&f.L>3&&lejos(0)<40)for(let j=0;j<=pisos;j++)f.pa('solid',crema0?0xb9a878:0x7d7e6b,0,B+j*P,f.L,.05,.09)
   if(n&&f.L>3){f.columna(f.L*.28,ys,1.35,1.3,1,cerca);f.entre('solid',panel,f.L*.28-.06,1.47,ys,1.3)}
   continue
  }
  if(largo){
   const a=2.9,c=f.L-1.4,modulos=[2.3,1.1,2.6,1,2.6,1.1,2.3],hueco=(c-a-modulos.reduce((s,m)=>s+m,0))/6,y=ys[0]-.03,alto=ys.at(-1)+1.33-y
   // Tablero gris y ventanas de abajo arriba; las cintas de ladrillo pasan por delante.
   f.pa('solid',tablero,a,y,c-a,alto,n<2?.03:.01)
   if(n<2)f.pa('glass',vidrio,a,y+.15,c-a,alto-.3,.05)
   else{f.columna(.7,ys,1.3,1.3,1,cerca);let s=a;for(const m of modulos){f.columna(s,ys,m,1.3,m>2?3:2,cerca);s+=m+hueco}}
   entrepisos(f.pa,'clay',ladrillo,n<2?a:.64,n<2?c-a:c-.58,ys,1.3,n<2?.12:PLANOS[4],n<2?.1:.03)
   yield
  }else{
   for(const s of [f.L*.08,f.L*.53])f.columna(s,ys,f.L*.39,1.35,2,cerca)
   if(n===2)f.pa('solid',0x8b9294,f.L*.49,ys[0]-.2,.12,ys.at(-1)+1.9-ys[0],.06)
   f.entre('clay',ladrillo,f.L*.08-.06,f.L*.84+.12,ys,1.35)
  }
  yield
 }
 k.losa(q,H,'cement',0x8a8b86)
 if(n){
  const m=centro(q),e=l.find(f=>f.L>12);k.caja('clay',ladrillo,m,H,5.6,4.4,2.6,e.g)
  // Persiana de listones oscuros de la planta baja y alero de concreto, hacia la Calle 23C.
  for(const f of l)if(f.L>6){
   f.sale('cement',concreto,0,B-.35,f.L,.3,.75)
   f.pa('solid',0x2e2421,.3,.25,f.L-.6,2.7,.03)
   if(n===2)for(let y=.35;y<2.9;y+=.3)f.pa('solid',0x55403a,.3,y,f.L-.6,.17,.09)
  }
 }
 yield
}
// Torres de la 69A: extremos amarillos, centro gris con dos fajas azules, vidriera y balcones.
function* torreAmarilla(k,r,id){
 const {n}=k,pisos=9,B=4.3,P=2.62,H=B+pisos*P+.8,q=horario(r),l=k.lados(q),ys=Array.from({length:pisos},(_,j)=>B+j*P+.9)
 for(const [i,f] of l.entries()){
  const largo=f.L>20,lejos=lejosDe(id,i),cerca=n===2?ys.filter(y=>lejos(y)<50).length:0
  f.pa('solid',f.L<5?gris:amarillo,0,-1.2,f.L,H+1.2)
  if(largo){
   const a=5,w=f.L-10,m=f.L/2
   f.pa('solid',gris,a,B,w,H-B,.01)
   for(const s of [m-3.6,m+2.6])f.sale('solid',azul,s,B,1,H-B+.9,.35)
   if(n)f.pa('glass',0x7b8b90,m-2.6,B+.2,5.2,H-B-.7,.12)
   if(n){
    for(const s of [a+.7,f.L-a-2.2]){f.columna(s,ys,1.5,1.35,2,cerca);f.entre('solid',gris,s-.06,1.62,ys,1.35)}
    if(n===2)for(const x of [-2.6,-1.3,0,1.3,2.55])f.pa('solid',marco,m+x-.02,B+.15,.08,pisos*P,.15)
    // Puertas de los balcones, a cada lado de las fajas azules.
    const yb=ys.map(y=>y-.7);for(const s of [m-6.1,m+3.9]){f.pa('glass',vidrio,s,yb[0],2.2,yb.at(-1)+2.1-yb[0],.045);entrepisos(f.pa,'solid',gris,s-SOBRA,2.2+2*SOBRA,yb,2.1,PLANOS[4],0)}
    yield
   }
   for(let j=0;j<pisos&&n;j++){
    const y=B+j*P,d=lejos(y)
    if(n===2)f.pa('solid',gris,m-2.6,y,5.2,.5,.14)
    // Balcón amarillo a cada lado de la faja azul.
    for(const s of [m-6.3,m+3.7]){
     f.vuela('solid',amarillo,s,y,2.6,.32,1.15,d,20)
     if(n===2){
      for(const h of d<30?[.62,.95]:[.95])f.pa('solid',0xc9ccca,s,y+h,2.6,.05,1.12)
      const N=d<18?5:d<26?3:d<40?1:0;for(let v=0;v<=N&&N;v++)f.pa('solid',0xc9ccca,s+v*2.55/N,y+.3,.045,.7,1.1)
     }else f.pa('solid',0xa7aaa6,s,y+.35,2.6,.5,1.1)
    }
    if(n===2&&j%3===2)yield
   }
   // Ventanas de marco azul, sólo en los pisos de arriba del extremo.
   if(n)for(const s of [1.9,f.L-3])for(let j=0;j<3;j++)f.vuela('solid',azul,s,H-3.2-j*1.5,.9,1.1,.25,lejos(H),40)
  }else if(f.L>5){
   if(n){f.columna(f.L*.32,ys,1.5,1.35,1,cerca);f.entre('solid',amarillo,f.L*.32-.06,1.62,ys,1.35)}
   if(n===2&&f.L<7.4)for(const y of ys)f.vuela('solid',azul,f.L*.3,y-.45,2,.22,.55,lejos(y),20)
   f.pa('solid',gris,0,B,f.L*.24,H-B,.03)
  }
  if(n===2&&lejos(0)<40)for(let j=1;j<pisos*2;j++)f.pa('solid',0xb89a4d,largo?0:f.L*.24,B+j*P/2,largo?5:f.L*.76,.03,.012),largo&&f.pa('solid',0xb89a4d,f.L-5,B+j*P/2,5,.03,.012)
  yield
 }
 k.losa(q,H,'cement',0x9a6b56)
 if(n){
  for(const f of l){f.pa('clay',ladrillo,0,-1.2,f.L,B+.2,.05);if(f.L>5)f.sale('clay',ladrillo,0,B-1,f.L,1,.5)}
  const e=l.find(f=>f.L>20);k.caja('solid',gris,centro(q),H,7,4,2.6,e.g)
 }
 yield
}
// Rectángulo que envuelve una planta dentada, a lo largo de su lado mayor.
function envolvente(r){
 const q=horario(r);let m=0
 q.forEach((p,i)=>{if(dist(p,q[(i+1)%q.length])>dist(q[m],q[(m+1)%q.length]))m=i})
 const a=q[m],c=q[(m+1)%q.length],L=dist(a,c),u=(c[0]-a[0])/L,v=(c[1]-a[1])/L
 const e=q.map(([x,z])=>[(x-a[0])*u+(z-a[1])*v,(z-a[1])*u-(x-a[0])*v]),b=[min(...e.map(p=>p[0])),max(...e.map(p=>p[0])),min(...e.map(p=>p[1])),max(...e.map(p=>p[1]))]
 return [[b[0],b[2]],[b[1],b[2]],[b[1],b[3]],[b[0],b[3]]].map(([s,t])=>[a[0]+u*s-v*t,a[1]+v*s+u*t])
}
// Lucerna: barras de ladrillo con pilastras claras que rematan en chimenea y balcones a sus lados.
function* barraLucerna(k,r,pisos,comercio,id){
 const {n}=k,B=comercio?4.6:3,P=2.6,H=B+(pisos-1)*P+.7,q=horario(envolvente(r)),l=k.lados(q),claro=0xd9b98a
 const p0=comercio?1:0,pies=Array.from({length:pisos-1},(_,j)=>B+j*P),alta=Array.from({length:pisos-1},(_,j)=>B+j*P+.9)
 for(const [i0,f] of l.entries()){
  const calle=+(caras[id]?.[i0]??0),lejos=lejosDe(id,i0),lisa=f.L>=12&&n&&(n<2||calle>4),cerca=n===2?alta.filter(y=>lejos(y)<50).length:0
  if(!lisa)f.pa('clay',ladrillo,0,-1.2,f.L,H+1.2)
  if(f.L<5)continue
  if(f.L<12){
   if(n){f.ventana(f.L*.45,1,.8,.95,1,.05);const ys=pies.map(y=>y+1);f.columna(f.L*.45,ys,.8,.95);f.entre('clay',ladrillo,f.L*.45-.06,.92,ys,.95)}
   continue
  }
  const c=max(1,round(f.L/9)),w=f.L/c
  // Hacia la avenida y la plazoleta la planta baja es de locales, bajo una viga ancha de ladrillo.
  const m0=mezcla(f.a,f.c,.5),N=f.Q(f.L/2,0,2),fuera=hypot(N[0]+4741,N[2]-5237)>hypot(m0[0]+4741,m0[1]-5237)
  if(comercio&&fuera){
   f.sale('clay',ladrillo,-.3,B-1.3,f.L+.6,1.3,1.7)
   const v=round(f.L/4.4),a=f.L/v
   for(let i=0;i<v;i++){f.pa('solid',negro,i*a+.2,.1,a-.4,B-1.5,.04);f.ventana(i*a+.35,.3,a-.7,1.9,n===2?2:1,.07,0x6d7376);f.pa('solid',avisos[(i*3+1)%8],i*a+.3,2.3,a-.6,.7,.1)}
  }
  if(lisa){
   // Patios y distancia media: cuatro vanos por módulo, con los balcones en su sitio.
   const vanos=Array.from({length:c*4},(_,j)=>[j%4===1||j%4===2?'B':'V',ladrillo,'clay']),abajo=comercio?[['·',ladrillo,'clay']]:vanos.map(()=>['V',ladrillo,'clay'])
   f.lisa(-1.2,B,abajo,1,B);f.lisa(B,H,vanos,pisos-1,P,B)
  }
  for(let i=0;i<c;i++){
   const m=(i+.5)*w
   if(!n){f.pa('clay',claro,m-.6,B,1.2,H-B,.1);continue}
   f.sale('clay',claro,m-.55,comercio?B:-.4,1.1,H-(comercio?B:-.4)+1.9,.75)
   if(n===2)k.caja('solid',negro,[(f.a[0]+(f.c[0]-f.a[0])*m/f.L),(f.a[1]+(f.c[1]-f.a[1])*m/f.L)],H+1.9,1.2,.9,.45,f.g)
   if(!lisa){
    if(!comercio){f.ventana(m-w*.5+.5,.9,1.7,1.4,2,.06);f.ventana(m+w*.5-1.5,.9,1,1.4,1,.06);for(const s of [m-2.4,m+.75])f.ventana(s,.35,1.65,1.95,2,.06)}
    // Entre un módulo y el siguiente, un solo antepecho para las dos ventanas vecinas.
    f.columna(m-w*.5+.5,alta,1.7,1.4,2,cerca);f.columna(m+w*.5-1.5,alta,1,1.4,1,cerca)
    if(!i)f.entre('clay',ladrillo,.44,1.82,alta,1.4)
    f.entre('clay',ladrillo,m+w*.5-1.56,i<c-1?3.82:1.12,alta,1.4)
    const yb=pies.map(y=>y+.35);for(const s of [m-2.4,m+.75]){f.columna(s,yb,1.65,1.95,2,cerca);f.entre('clay',ladrillo,s-.06,1.77,yb,1.95)}
   }
   for(let j=p0;j<pisos;j++){
    const y=j?B+(j-1)*P:0,d=lisa?99:lejos(y)
    for(const e of [-1,1]){
     const s=e<0?m-2.6:m+.55
     // Se alternan antepecho macizo y baranda.
     if((i+j+(e>0))%2){f.vuela('clay',claro,s,y-.05,2.05,1.05,.95,d,30);continue}
     f.vuela('clay',claro,s,y-.05,2.05,.25,.95,d)
     if(n<2)continue
     for(const h of d<30?[.6,.95]:[.95])f.pa('solid',negro,s,y+h,2.05,.05,.92)
     const N=d<16?5:d<26?3:d<40?1:0;for(let v=0;v<=N&&N;v++)f.pa('solid',negro,s+v*2/N,y+.2,.035,.8,.92)
    }
    if(n===2&&j%4===3)yield
   }
  }
  yield
 }
 k.losa(q,H,'cement',teja)
}
// Torres grises de la 69D: fajas amarillas verticales y miradores terracota.
function* torreGris(k,r,id){
 const {n}=k,pisos=10,P=2.62,H=pisos*P+1.2,q=horario(r),muro=0x8d9191,ys=Array.from({length:pisos},(_,j)=>j*P+.95)
 for(const [i,f] of k.volumen(q,H,'solid',muro,0x8d8a83).entries()){
  if(f.L<6||!n)continue
  const c=f.L>9||f.L<8,lejos=lejosDe(id,i),cerca=n===2?ys.filter(y=>lejos(y)<50).length:0
  f.columna(f.L*.1,ys,1.5,1.35,2,cerca)
  if(c){f.columna(f.L*.68,ys,1.7,1.35,2,cerca);f.entre('solid',muro,f.L*.1-.06,f.L*.58+1.82,ys,1.35);f.pa('solid',amarillo,f.L*.36,2.6,1.25,H-3.6,n<2?.17:.09)}
  else{f.entre('solid',muro,f.L*.1-.06,1.62,ys,1.35);for(const y of ys){f.vuela('solid',teja,f.L*.42,y-.75,3.6,1.1,.6,lejos(y),30);f.pa('glass',vidrio,f.L*.42,y+.35,3.6,1.15,.5)}}
  yield
 }
 if(n)k.caja('clay',teja,centro(q),H,4.6,4.6,3,.52)
}

// Locales de La Esperanza: un piso, alero de concreto corrido y, entre vitrinas, muro de ladrillo.
const avisos=[0x5a2a78,0xd8a32a,0x2c7a45,0xe7e5de,0x23507f,0xc23a34,0x2f8f86,0x6b6a66]
function zocaloComercial(k,o,i){
 const {n}=k,r=cuadroZocalo(o),l=k.volumen(r,o.alto,'clay',ladrillo,0x8f8c84)
 const f=k.cara(o.c,o.a),columnas=o.tipo==='amarillas'
 f.sale(columnas?'clay':'cement',columnas?ladrillo:concreto,0,o.alto-(columnas?.8:.35),f.L,columnas?1:.4,columnas?1.1:1.25)
 for(const [de,ha] of o.locales){
  const a=f.L-ha,c=f.L-de
  const m=round((c-a)/(columnas?5.2:4.6)),w=(c-a)/m
  for(let j=0;j<m;j++){
   const s=a+j*w
   f.pa('solid',negro,s+.25,.15,w-.5,2.95,.03)
   f.ventana(s+.35,.3,w-.7,2,n===2?3:1,.06,0x6d7376)
   f.pa('solid',avisos[(j*3+i*2)%8],s+.3,2.42,w-.6,.62,.09)
   if(columnas&&n)f.sale('clay',ladrillo,s-.3,-.4,.6,o.alto-.3,1.05)
  }
 }
 return l
}
// Porterías, cada una con su cuerpo: la de Almadía es el vestíbulo de la torre, con gradas y nombre.
function porteriaAlmadia(k,ring){
 // La cara larga que mira a la Calle 23C.
 const {n}=k,f=k.lados(horario(ring)).filter(f=>f.L>12).sort((a,b)=>b.a[1]+b.c[1]-a.a[1]-a.c[1])[0],m=f.L-15
 f.pa('solid',negro,m,.45,12,2.6,.14);f.ventana(m+.2,.5,11.6,2.45,n===2?7:1,.18)
 f.sale('cement',concreto,m-.6,3,13.2,.32,1.5)
 for(let j=0;j<3;j++)f.sale('clay',ladrillo,m,-.4,12,.52+(2-j)*.1,1.2+j*.45)
}
function* porterias(k,id){
 const {n}=k
 {
  // Muro de concreto con el nombre, al lado del vestíbulo.
  const c=[-4975.6,5143.2]
  if(celdaDe(c)===id&&n){
   const f=k.cara([-4978.6,5141.3],[-4972.8,5144.6]);f.sale('cement',0x9da08f,0,-.4,f.L,1.65,.32);k.cara(f.c,f.a).pa('cement',0x9da08f,0,-.4,f.L,1.65)
   f.pa('cement',0xb2b4a4,f.L-3.4,.5,3.1,.62,.335);rotuloBloque(k,f,'ALMADIA',f.L-1.85,.63,.36,.345)
  }
 }
 if(id==='-19_21'&&n){
  // Torres de la 69A: portería de ladrillo con marquesina azul sobre la Carrera 69B.
  let r=[[-4854.9,5178.3],[-4849.9,5169.7],[-4844.3,5172.9],[-4849.3,5181.5]],l=k.volumen(r,3.3,'clay',ladrillo,0x9a6b56)
  for(const f of l)if(f.L>8){f.ventana(1,.5,3.2,2.1,3,.05);f.ventana(5.6,1,3.2,1.5,2,.05);f.sale('solid',azul,.6,2.75,8.6,.3,1.5)}
  yield
  // Lucerna: garita de ladrillo con cubierta oscura en la esquina de la 23C con 69A.
  r=[[-4795.6,5250.4],[-4793.6,5251.6],[-4794.8,5253.7],[-4796.8,5252.5]]
  k.caja('clay',ladrillo,centro(r),-.3,2.3,2.3,1.4,.52);k.caja('glass',vidrio,centro(r),1.1,2.1,2.1,1.1,.52);k.caja('solid',negro,centro(r),2.2,2.9,2.9,.3,.52)
  yield
 }
}

// --- Parque ----------------------------------------------------------------------------------------
function* dosAguas(k,r,H,alto,muro){
 // Casa de ladrillo de cubierta a dos aguas, con la cumbrera a lo largo.
 const q=horario(r),l=k.lados(q),i=l[0].L>l[1].L?0:1,{n}=k
 for(const f of l)f.pa('clay',muro,0,-.8,f.L,H+.8)
 const [A,B]=[l[i],l[(i+2)%4]],a=mezcla(B.c,A.a,.5),c=mezcla(A.c,B.a,.5)
 for(const f of [A,B]){
  const [p,s]=f===A?[a,c]:[c,a]
  k.b.face('steel',[f.Q(-.4,H-.15,.7),f.Q(f.L+.4,H-.15,.7),k.pos(s,H+alto),k.pos(p,H+alto)],f===A?0x7f8583:zinc)
  for(let j=0;j<floor(f.L/4);j++)f.ventana(1+j*4,1.1,2.2,1.3,n===2?3:1,.05,0x4a4d4c)
 }
 for(const f of [l[(i+1)%4],l[(i+3)%4]])k.b.face('clay',[f.Q(0,H),f.Q(f.L,H),k.pos(mezcla(f.a,f.c,.5),H+alto)],muro,[0,0,2,0,1,1])
 yield
}
function* parque(k){
 const {b,n}=k
 for(const r of casas)yield* dosAguas(k,r,3.1,1.7,0xbb7a5c)
 yield* dosAguas(k,caseta,2.7,1.3,0xbb7a5c)
 // Piscina: lona blanca en cinco tramos sobre arcos, con faldones grises.
 {
  const q=horario(cubierta),A=mezcla(cubierta[7],cubierta[5],.38),D=mezcla(cubierta[1],cubierta[3],.52)
  for(const f of k.lados(q)){f.pa('solid',0xb9beb9,0,-.5,f.L,3.7);if(n)for(let s=0;s<f.L;s+=3.2)f.pa('solid',0x5a605d,s,0,.09,3.2,.05)}
  const eje=k.cara(A,D),K=n===2?8:4,Z=n===2?12:6
  const P=(s,t)=>{const e=min(1,min(s,1-s)*7+.35),W=9.4*(.72+.28*e);return eje.Q(eje.L*s,3.1+3.4*Math.sqrt(e)*sin(t*PI/K),W*cos(t*PI/K))}
  for(let i=0;i<Z;i++)for(let t=0;t<K;t++)b.face('solid',[P(i/Z,t),P((i+1)/Z,t),P((i+1)/Z,t+1),P(i/Z,t+1)],i%2?0xe3e5e1:0xd6d9d5)
  k.losa(q,3.08,'solid',0xcfd3cf)
  yield
 }
 // Frontón de dos canchas: muro negro con línea blanca, aletas y malla encima.
 {
  const f=k.cara(...frontones),g=k.cara(f.c,f.a),h=3.6
  for(const c of [f,g])c.pa('solid',0x232625,0,-.4,c.L,h+.4,.16)
  b.face('cement',[f.Q(0,h,.16),f.Q(f.L,h,.16),f.Q(f.L,h,-.16),f.Q(0,h,-.16)],0x9b978d)
  if(n){
   // Se juega por el costado de la carrera.
   for(const c of [f,g])if(c===g?0:1)c.pa('solid',0xe7e6df,0,1,c.L,.06,.18)
   for(let s=0;s<=f.L;s+=2.2)k.vara('solid',0x2c3b34,mezcla(f.a,f.c,s/f.L),h,mezcla(f.a,f.c,s/f.L),h+1.9,.035,4)
   for(const s of [0,.5,1]){const p=mezcla(f.a,f.c,s),e=[p[0]+sin(f.g)*1.1,p[1]-cos(f.g)*1.1];k.caja('solid',0x232625,e,-.3,.3,2,s===.5?2.6:2.9,f.g)}
  }
  yield
 }
 if(!n)return
 // Faroles de poste oscuro con base de concreto, y bancas de listones.
 for(const [x,z] of faroles){
  k.caja('cement',0x9b978d,[x,z],-.2,.34,.34,1.1)
  k.vara('solid',0x26332f,[x,z],.8,[x,z],5.6,.055,n===2?6:4)
  k.caja('solid',0x26332f,[x+.22,z],5.5,.62,.26,.14)
 }
 yield
 for(const [x,z,g] of bancas){
  k.caja('solid',0x6a4b35,[x,z],.42,1.8,.5,.07,g)
  k.caja('solid',0x6a4b35,[x-sin(g)*.24,z+cos(g)*.24],.62,1.8,.06,.36,g)
  if(n===2)for(const s of [-.7,.7])k.caja('solid',negro,[x+cos(g)*s,z+sin(g)*s],0,.07,.5,.44,g)
 }
 // Juegos: piso de caucho azul, torre con rodadero y columpio naranja junto a la caseta; otro en el prado.
 const juego=([x,z],c)=>{
  for(const [i,j] of [[-.8,-.8],[.8,-.8],[.8,.8],[-.8,.8]])k.vara('solid',0x3b6f4d,[x+i,z+j],0,[x+i,z+j],2.9,.06,5)
  k.caja('solid',c,[x,z],1.4,1.7,1.7,.1);k.caja('solid',0x2f7d56,[x,z],2.9,2,2,.2)
  const f=k.cara([x-.35,z+.85],[x+.35,z+.85]);b.face('solid',[f.Q(0,.25,2.6),f.Q(.7,.25,2.6),f.Q(.7,1.5,0),f.Q(0,1.5,0)],0xe0b52a)
 }
 const columpio=([x,z],c)=>{
  for(const s of [-1.6,1.6])for(const e of [-.9,.9])k.vara('solid',c,[x+s,z+e],0,[x+s,z],2.6,.06,5)
  k.vara('solid',c,[x-1.6,z],2.6,[x+1.6,z],2.6,.06,5)
  for(const s of [-.7,.7]){for(const e of [-.2,.2])k.vara('solid',0x6b6f6e,[x+s+e,z],.6,[x+s+e,z],2.6,.015,3);k.caja('solid',negro,[x+s,z],.55,.5,.24,.05)}
 }
 juego([-4682,5263],0xd9372c);columpio([-4676.5,5262],0xe07b26);juego([-4773.6,5361.4],0x2f63b5);columpio([-4767,5358],0xd9a92b)
 yield
}

// --- Suelos: prados, patios de ladrillo y caucho, que siguen el terreno.
const pasto=0x7d9a55,adobe=0xc08a70
export const suelos=[
 // Antejardín, patio de recreo, jardín infantil y corredor del colegio.
 ['grass',pasto,[colegio(38.8,2.5),colegio(91.6,96),colegio(82.5,97),colegio(66,59),colegio(48,21)]],
 ['grass',pasto,[colegio(104.8,132.5),colegio(154,218),colegio(142,218),colegio(123,176)]],
 ['grass',pasto,[colegio(89,227),colegio(142,227),colegio(150,231),colegio(149,232.6),colegio(89,232.6)]],
 ['paving',adobe,[colegio(89,220),colegio(141,220),colegio(141,227),colegio(89,227)]],
 ['paving',adobe,[colegio(2.4,48),colegio(48,48),colegio(48,57),colegio(2.4,57)]],
 ['paving',adobe,[colegio(51,107),colegio(66,107),colegio(68,141),colegio(51,139.5)]],
 ['paving',adobe,[colegio(97.6,125.2),colegio(80.2,97.8),colegio(87.8,97.4),colegio(103.6,126.4)]],
 ['paving',0xb79a63,jardinInfantil.map(q=>colegio(...q))],
 // Conjuntos: prado entre las torres, por dentro de la reja.
 ['grass',pasto,[[-5019.6,5081.6],[-5003.6,5054.4],[-4940.6,5089.7],[-4971.4,5143],[-4998.5,5127.6],[-5012.3,5120],[-5015.4,5118.6],[-5033.6,5107.9]]],
 ['grass',pasto,[[-4933,5092.6],[-4872.6,5127.2],[-4903.4,5181.6],[-4964.6,5146.8]]],
 ['grass',pasto,[[-4835.3,5147.2],[-4868.5,5203.4],[-4836.6,5220.9],[-4802.3,5240.4],[-4770,5185.5]]],
 ['grass',pasto,[[-4762.4,5190.2],[-4793.4,5244.8],[-4755.5,5266.8],[-4742,5274.6],[-4716.3,5257.9],[-4711,5219.5]]],
 ['paving',adobe,[[-4756,5211.8],[-4773,5241.6],[-4745.5,5257.6],[-4724.5,5245.5],[-4709,5222]]],
 ['grass',pasto,[[-5019.8,5043.6],[-5050.5,5096.8],[-5091.4,5074.2],[-5080.4,5025],[-5077,5020.6],[-5072.8,5017.4],[-5067.4,5015.4]]],
 ['paving',0x5f8db0,arenero],
 ['paving',0xa3a39b,[frontones[0],frontones[1],[-4602.6,5319.4],[-4612.6,5302]]]
]
// Senderos de ladrillo y concreto de los conjuntos: puntos y ancho.
export const senderos=[
 [[-4854.5,5176.3],[-4829,5191],[-4813,5189],2.6],[[-4829,5191],[-4838,5207],1.8],[[-4813,5189],[-4807,5178],2],[[-4813,5189],[-4823,5206],2],
 [[-4947,5113],[-4960,5106],[-4986,5120],2],[[-4960,5106],[-4972,5112],2],[[-4896,5133],[-4930,5153],2.4],[[-4905,5139],[-4895,5157],2],
 [[-4756.5,5268],[-4751,5259],2.4],[[-5047,5089],[-5052,5082],[-5041,5060],3]
]
function* pisosE(b,t,n,altura,T){
 let k
 for(const [m,c,r] of suelos)if(celdaDe(centro(r))===t.id){k??=tools(b,altura,T,n);k.ground(r,m==='grass'?.17:.19,c,m,true);yield}
 if(n)for(const s of senderos){
  const l=s.slice(0,-1),w=s.at(-1);if(celdaDe(l[0])!==t.id)continue
  k??=tools(b,altura,T,n)
  for(let i=1;i<l.length;i++)k.strip(l[i-1],l[i],w,.2+i*.004,0xb59a83,'paving',true)
 }
}

// Las caras de una torre, en el orden en que se dibujan: con él se mide la cercanía a la calle (salitreCalle.js).
export const carasDe=(id,ring)=>conjunto.has(id)?horario(conjunto.get(id)==='lucerna'?envolvente(ring):ring).map((a,i,r)=>[a,r[(i+1)%r.length]]):undefined
export function* dibujar(b,t,n,d,altura,T,mats){
 yield* pisosE(b,t,n,altura,T)
 for(const [id,,,ring] of d[1]){
  if(!sustituye(id,t.id,n))continue
  if(id===coliseo||id===sede||id===piscina||id===vestier)continue
  // Todo el colegio cuelga de su predio mayor, a una sola cota.
  const k=equipo(b,altura,T,n,altura(...(id===primaria?colegio(80,150):centro(ring))),hayLisa(b,n,mats))
  if(id===primaria)yield* dibujarColegio(k)
  else if(id===oficinas)yield* dibujarOficinas(k,ring)
  else{
   const c=conjunto.get(id)
   if(c==='almadia'||c==='alboraia')yield* torreCintas(k,ring,c==='alboraia',id)
   else if(c==='amarillas')yield* torreAmarilla(k,ring,id)
   else if(c==='grises')yield* torreGris(k,ring,id)
   else yield* barraLucerna(k,ring,id===2210760197||id===2211268101?10:9,id===2210760197||id===2211268101,id)
   if(id===2210756112&&n)porteriaAlmadia(k,ring)
  }
  yield
 }
 if(n)for(const [i,o] of zocalos.entries()){
  const m=mezcla(o.a,o.c,.5);if(celdaDe(m)!==t.id)continue
  zocaloComercial(equipo(b,altura,T,n,altura(...m)),o,i);yield
 }
 for(const [i,r] of rincones.entries()){
  const c=centro(r);if(celdaDe(c)!==t.id)continue
  const k=equipo(b,altura,T,n,altura(...c)),H=i===0||i>2?25:23.4
  for(const f of k.volumen(r,H,'clay',ladrillo,teja))if(n&&f.L>3)for(let j=0;j<8;j++)f.ventana(f.L*.4,j*2.7+1.2,.7,.8,1,.05)
  yield
 }
 if(t.id==='-18_21')yield* parque(equipo(b,altura,T,n,altura(-4710,5372)))
 yield* porterias(equipo(b,altura,T,n,altura(-4852,5174)),t.id)
}
