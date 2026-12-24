// Calle 19 (Avenida Ciudad de Lima), de la Tercera a la Carrera 33: jardinera del separador, árboles leídos en la ortofoto,
// cerramientos pintados, Colegio de la Presentación, riel de la Sabana y los edificios que definen cada esquina.
// Huellas y pisos de Catastro en calle19Datos.js (source/calle19/construir.mjs); fachadas vistas en fotos de 2024 a 2026. El trazador es el de avenidaJimenez.js: detalle sólo hacia la calle y de cerca. A media
// distancia, de lejos y en los costados va una pieza por cara y las ventanas las pinta el material `urbano`.
import {taller,edificio,estilos,frentes,cadena,letra,letras} from './avenidaJimenez.js'
import {piezas} from './casasPiezas.js'
import {edificios,calles,jardineras,arboles,franja,muros,obra,enmontado,riel,pabellones} from './calle19Datos.js'
const {hypot,round,max,min,floor,ceil,cos,sin,PI,abs,atan2}=Math
const celdaDe=(x,z)=>floor((x+128)/256)+'_'+floor((z+243)/256)
const COLEGIO='2_31',RIEL='2_31'
export const celdas19=[...new Set([...Object.keys(edificios),...Object.keys(arboles),COLEGIO,'1_31','-3_30','-1_30'])]
const propios=new Map(Object.entries(edificios).map(([c,l])=>[c,new Set(l.map(f=>f[0]))]))
const esPabellon=id=>id>=4190000100&&id<4190000120
export const sustituye=(id,celda)=>!!propios.get(celda)?.has(id)||esPabellon(id)

// ---------- Datos de la celda ----------
export const enJardinera=(x,z)=>{
 for(const l of jardineras){
  const a=l[0],b=l.at(-1);if(x<a[0]-14||x>b[0]+14)continue
  const i=max(1,min(l.length-1,round((x-a[0])/(b[0]-a[0])*(l.length-1)))),[p,n,s]=l[i-1],[q,N,S]=l[i],t=(x-p)/(q-p)
  if(z>n+(N-n)*t-1.2&&z<s+(S-s)*t+1.2)return true
 }
 return false
}
const limites=x=>{
 const i=min(franja.length-2,max(0,floor((x+60)/10))),[a,n,s]=franja[i],[b,N,S]=franja[i+1]
 return a<=x&&x<=b+10?[n+(N-n)*(x-a)/(b-a),s+(S-s)*(x-a)/(b-a)]:null
}
const huellasColegio=()=>{
 const l=[]
 for(const [f,p] of pabellones.claustros)for(let i=0;i<4;i++)l.push([f[i],f[(i+1)%4],p[(i+1)%4],p[i]])
 for(const [r] of pabellones.alas)l.push(r)
 return l
}
// Prado a lado y lado del riel: [borde del colegio, borde de las bodegas].
const pradoRiel=[[[541.5,7864],[559,7865.5]],[[545,7880],[570.5,7880]],[[549,7895],[576.3,7895]],[[556,7915],[584.5,7915]],[[562.5,7932],[593.5,7932]],[[567,7946],[596.4,7946]],[[571,7962],[597.2,7962]],[[574,7978],[598,7978]]]
// Bordillos que se rehacen, por celda: [un punto del viejo, los nuevos], con el andén a la derecha del recorrido.
// Caracas: el separador y los andenes tapaban el cruce y los carriles de TransMilenio; en la ortofoto termina antes de cada
// cebra. Riel: andenes y separador se abren y el paso queda a nivel, como en la ortofoto.
const bordillos={
 '4_31':[[[1125.2,7923.2],[[896,7893.2],[1118.5,7922.3],[1120.7,7923],[1121.8,7925.3],[1120.9,7927.6],[1118.5,7927.9],[896,7900.6]]],[[1127.8,7930.7]],
  [[1126.8,7937.8],[[1030.5,7949],[1033.3,7927.9],[1123.3,7938.9],[1122.9,7941.6]],[[1132,7941.2],[1132.4,7938.6],[1148.3,7940.9],[1147.9,7943.5]]],
  [[1126.6,7912.9],[[1151,7914],[1150.6,7916.7],[1137,7914.6],[1137.4,7912]]]],
 '5_31':[[[1265.6,7945.2],[[1254.6,7949],[1160.6,7933.9],[1158.7,7932.8],[1158,7930.8],[1159,7928.9],[1161,7928.8],[1265.6,7945.2],[1264.9,7949]]],[[1153.4,7932.7]],[[1189.5,7949],[[1156.8,7946.4],[1157.2,7943.8],[1189.5,7949]]]],
 [COLEGIO]:[[[574.8,7842.9],[[384,7800.7],[418.7,7808.7],[535.3,7833.7],[538.2,7841.9],[445,7822],[384,7808.8]]],[[445,7822],[[640,7863.7],[543.8,7843.1],[541,7835],[574.8,7842.9],[640,7856.8]]],
  [[442.8,7832.2],[[384,7819.4],[442.8,7832.2],[542.6,7853.5],[543.5,7855.9]],[[549,7857.2],[548,7854.7],[640,7874.3]]]]
}
const mismo=(q,[x,z])=>abs(q[0]/10-x)<.3&&abs(q[1]/10-z)<.3,enDecimas=l=>l.map(p=>p.map(v=>round(v*10)))
function rehacerBordillos(id,d){
 const lista=bordillos[id];if(!lista)return
 // Los que siguen por la carrera sólo pierden la punta.
 for(const l of d[4]){
  if(id==='4_31'){const i=l.findIndex(q=>mismo(q,[1126.6,7912.9]));if(i===1){d[4].push([...enDecimas([[1128.9,7910.4],[1128.4,7913.2]]),...l.slice(1)]);break}}
  if(id==='5_31'){const i=l.findIndex(q=>mismo(q,[1201.1,7924.6]));if(i>0&&i===l.length-2){l.splice(i+1,1,...enDecimas([[1158.9,7918],[1159.3,7915.4]]));break}}
  if(id===COLEGIO){const i=l.findIndex(q=>mismo(q,[538.8,7823.9]));if(i>0){d[4].push([...enDecimas([[528.4,7819.2],[529.6,7821.9]]),...l.slice(i+1)]);l.splice(i+1,9,...enDecimas([[535.9,7823.3],[534.7,7820.6]]));break}}
 }
 for(const [viejo,...nuevos] of lista){
  const i=d[4].findIndex(l=>l.some(q=>mismo(q,viejo))&&!l.nuevo);if(i<0)continue
  d[4].splice(i,1);for(const n of nuevos){const l=enDecimas(n);l.nuevo=true;d[4].push(l)}
 }
}
const quitar=new Set(Object.values(edificios).flat().flatMap(l=>l[1]))
export function arboladoOnce(id,d){
 rehacerBordillos(id,d)
 // Sin canecas dentro de la jardinera ni en las puntas del separador.
 if(d[0])d[0].sinCaneca=enJardinera
 // El lote puede tener el centro en la celda vecina: los predios que se reemplazan salen de todas.
 d[1]=d[1].filter(p=>!quitar.has(p[0]))
 const lista=edificios[id]
 if(lista){
  // Lo que va encima de un basamento no choca aparte: lo hace el basamento.
  for(const [pid,,pisos,uso,r,med,,sobre] of lista)if(!sobre)d[1].push([pid,min(pisos,28),uso,r.map(p=>[...p]),med])
 }
 const en19=([x,z])=>{const l=x>-60&&x<2200&&limites(x);return !!l&&z>l[0]&&z<l[1]}
 // Al oriente de la Trece el prado a ras del separador es una jardinera.
 d[2]=d[2].filter(([t,r])=>!(t===1&&r.every(([x])=>x>1156)&&r.every(en19)))
 d[3]=d[3].filter(a=>!en19(a))
 for(const a of arboles[id]??[])d[3].push([...a])
 // El prado del lote demolido de la Séptima llegaba hasta el sardinel: termina en su valla, y adentro hay pocos árboles.
 if(id==='7_32'){
  const z=d[2].find(([t,r])=>t===1&&r.length===4&&r.every(([x,z])=>x>1688&&x<1777&&z>8029&&z<8125));if(z)z[1]=obra.map(p=>[...p])
  let i=0;d[3]=d[3].filter(([x,z])=>!(x>1690&&x<1776&&z>8037&&z<8120)||i++%3===0)
 }
 if(id==='3_31'||id==='2_31')if(celdaDe(...enmontado[0])===id)d[2].push([1,enmontado.map(p=>[...p])])
 if(id===COLEGIO){
  huellasColegio().forEach((r,i)=>d[1].push([4190000100+i,2,2,r.map(p=>[...p]),[]]))
 }
}
export function murosInstitucionales(id,rect){
 const tramo=(a,b,w)=>{const x=(a[0]+b[0])/2,z=(a[1]+b[1])/2;if(celdaDe(x,z)===id)rect(x,z,hypot(b[0]-a[0],b[1]-a[1]),w,atan2(b[1]-a[1],b[0]-a[0]))}
 for(const l of jardineras)for(let i=1;i<l.length;i++){const [a,n,s]=l[i-1],[b,N,S]=l[i];tramo([a,(n+s)/2],[b,(N+S)/2],(s-n+S-N)/2)}
 for(const [p] of muros)for(let i=1;i<p.length;i++)for(const [a,b] of partir(p[i-1],p[i],24))tramo(a,b,.26)
 if(id===COLEGIO)rect(530,7856.4,6,3.4,.21)
 if(id==='8_32'){rect(1971.4,8066.8,1.5,1.5,.7);rect(2002.4,8076.2,9.6,9.6,.09)}
 if(id==='-3_30')rect(...torreAgua,3.6,3.6,0)
}
const mezcla=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]
const partir=(a,b,m)=>{const n=max(1,ceil(hypot(b[0]-a[0],b[1]-a[1])/m));return Array.from({length:n},(_,i)=>[mezcla(a,b,i/n),mezcla(a,b,(i+1)/n)])}
const azar=(a,b)=>{const s=sin(a*127.1+b*311.7)*43758.5453;return s-floor(s)}

// ---------- Estilos: color y ritmo contados en las fotos ----------
const C='concretoFoto',L='ladrilloFoto'
Object.assign(estilos,{
 baricharaBase:{mat:C,muro:'#a4967c',mod:2.3,hb:5.2,hp:5,vano:'cinta',partes:1,av:2.3,base:'#6b6457'},
 barichara:{mat:C,muro:'#c4ae88',mod:4.2,hb:2.9,hp:2.72,vano:'cinta',partes:1,av:1.4,base:'#c4ae88',sinBajo:true},
 blanca18:{mat:C,muro:'#d9d6cd',mod:2.9,hb:5.8,hp:2.75,vano:'cinta',partes:1,av:1.45,base:'#4a4742'},
 ladrillo17:{mat:L,muro:'#8a5344',mod:3.7,hb:5.4,hp:2.8,vano:'cinta',partes:1,av:2.05,base:'#5a4038'},
 curva21:{mat:C,muro:'#cfb193',mod:4.6,hb:6,hp:2.75,vano:'cinta',partes:1,av:1.45,base:'#8f8070'},
 curvaBase:{mat:C,muro:'#8f877b',mod:4,hb:4.6,hp:3.2,vano:'cinta',partes:1,av:1.7,base:'#4b4b4c'},
 pinos:{mat:C,muro:'#c9a992',mod:4.5,hb:4.4,hp:2.68,vano:'costilla',pilar:'#d0b29c',av:1.35,anv:2.2,base:'#b7967f',nervio:.35,vuelo:.4},
 pinosBase:{mat:C,muro:'#cbb29c',mod:3.2,hb:4.3,hp:3.1,vano:'cinta',partes:1,av:1.6,vuelo:.7,base:'#4f4540'},
 obraBase:{mat:C,muro:'#c9c5bb',mod:4.6,hb:5.2,hp:3.5,vano:'cinta',partes:1,av:2.1,base:'#4d4c4a'},
 obra:{mat:C,muro:'#b9b2a6',mod:5.4,hb:2.8,hp:2.6,vano:'cinta',partes:1,av:1.5,base:'#b9b2a6',sinBajo:true},
 vialibre:{mat:C,muro:'#d8dad5',mod:3.6,hb:4.6,hp:3.6,vano:'cinta',partes:1,av:2.2,base:'#2d3231'},
 cintas11:{mat:C,muro:'#cdc8bc',mod:1.8,hb:7.2,hp:2.85,vano:'cinta',partes:1,av:1.3,base:'#3f3a33'},
 aquiles:{mat:C,muro:'#8f8972',mod:3,hb:4.2,hp:3,vano:'cinta',partes:1,av:1.5,base:'#2f3f5e'},
 cintas12:{mat:C,muro:'#aeadA9',mod:1.35,hb:7.2,hp:2.75,vano:'cinta',av:1.5,base:'#45433f',barrotes:1},
 balcones20:{mat:C,muro:'#b8ad99',mod:3.3,hb:2.9,hp:2.75,vano:'cinta',av:1.6,vuelo:.85,base:'#b8ad99',sinBajo:true},
 balconesBase:{mat:C,muro:'#a89d88',mod:3.4,hb:4.6,hp:3,vano:'cinta',av:1.5,vuelo:.6,base:'#4b443c'},
 negra23:{mat:C,muro:'#33302e',mod:1.25,hb:5.6,hp:2.9,vano:'reticula',pilar:'#3d3937',antepecho:'#262423',nervio:.16,vuelo:.22,av:1.9,partes:1,base:'#2b2a29'},
 cintas9:{mat:C,muro:'#a39b8c',mod:2.4,hb:4.8,hp:2.85,vano:'cinta',partes:1,av:1.4,base:'#55504a'},
 oxxo:{mat:C,muro:'#e2e1dc',mod:4.2,hb:4.3,hp:3.1,vano:'hueco',av:2.4,hv:1.55,base:'#6f7677'},
 cinta3:{mat:C,muro:'#8d8778',mod:1.9,hb:4.4,hp:3,vano:'cinta',av:1.55,base:'#4c4943'},
 gris6:{mat:C,muro:'#918e86',mod:2.2,hb:4.4,hp:2.95,vano:'cinta',av:1.5,base:'#43464a',corona:'#4c6f96'},
 curvaGris:{mat:C,muro:'#a9b2b9',mod:4,hb:4.6,hp:3.05,vano:'hueco',av:2.1,hv:1.4,base:'#8c3a32',listones:1,cornisa:.25},
 curvaBeige:{mat:C,muro:'#c5b595',mod:3,hb:4.8,hp:3,vano:'hueco',av:1.9,hv:1.6,base:'#7d6f58',cornisa:.35},
 blanco4:{mat:C,muro:'#d9d8d2',mod:2.7,hb:4.6,hp:3,vano:'cinta',av:1.5,base:'#5e5c57'},
 omni:{mat:C,muro:'#2456a6',mod:3.4,hb:4.3,hp:3.3,vano:'cinta',av:1.75,base:'#28405f'},
 culata11:{mat:C,muro:'#b5ac9b',mod:1.8,hb:5.4,hp:2.8,vano:'cinta',av:1.35,base:'#5d574d'},
 novena12:{mat:C,muro:'#bfab8a',mod:1.75,hb:6.2,hp:2.85,vano:'cinta',av:1.5,base:'#8c7d63'},
 decima12:{mat:C,muro:'#dcd4bf',mod:1.6,hb:6.6,hp:2.8,vano:'cinta',av:1.45,base:'#3b3a39'},
 negro9:{mat:C,muro:'#44484d',mod:1.7,hb:5,hp:2.9,vano:'cinta',av:1.75,base:'#33373b'},
 trece8:{mat:L,muro:'#9b6152',mod:1.45,hb:4.9,hp:2.8,vano:'cinta',av:1.55,base:'#6d6a66'},
 ciega:{mat:C,muro:'#8b7b62',mod:1.6,hb:4.6,hp:2.75,vano:'costilla',pilar:'#94846a',av:1,anv:.7,base:'#4e463b',nervio:.3},
 ciegaTorre:{mat:C,muro:'#6f604d',mod:4,hb:3,hp:2.9,vano:'ninguno',av:1,base:'#6f604d',sinBajo:true},
 rojo10:{mat:L,muro:'#a5503c',mod:2.7,hb:4.6,hp:2.8,vano:'hueco',av:1.6,hv:1.3,base:'#6a5048'},
 boveda:{mat:L,muro:'#a2644c',mod:4.6,hb:4.4,hp:3,vano:'cinta',av:1.7,vuelo:.45,base:'#6b6862',partes:1},
 caracas7:{mat:C,muro:'#a08765',mod:2.9,hb:4.9,hp:2.75,vano:'cinta',av:1.55,base:'#2c6288',partes:3},
 caracas6:{mat:C,muro:'#90765f',mod:3,hb:4.6,hp:2.8,vano:'cinta',av:1.5,vuelo:.4,base:'#5b4a3f'},
 caracas10:{mat:C,muro:'#ab8d66',mod:2.7,hb:4.8,hp:2.8,vano:'hueco',av:2.1,hv:1.45,base:'#6f665b',cornisa:.3},
 caracas5:{mat:C,muro:'#9c8468',mod:3,hb:4.6,hp:2.8,vano:'hueco',av:1.7,hv:1.35,base:'#655b50'},
 refrigera:{mat:C,muro:'#2f3236',mod:3,hb:3.9,hp:3,vano:'ninguno',av:1,base:'#2f3236'},
 arco5:{mat:L,muro:'#b4553a',mod:3,hb:4.2,hp:2.9,vano:'ninguno',av:1,base:'#a34a33'},
 frio3:{mat:C,muro:'#b87a55',mod:2.9,hb:3.7,hp:2.9,vano:'hueco',av:1.15,hv:1.35,base:'#b87a55'},
 azul5:{mat:C,muro:'#35383c',mod:1.7,hb:4.6,hp:2.8,vano:'cinta',av:1.75,base:'#2b2c2f'},
 astoria8:{mat:L,muro:'#c0836c',mod:3.5,hb:3.7,hp:2.62,vano:'hueco',av:1.25,hv:1.25,base:'#8a7f77'},
 astoriaBase:{mat:C,muro:'#9b9284',mod:3.4,hb:4.6,hp:3,vano:'cinta',av:1.2,vuelo:.4,base:'#8f2f3a'},
 astoriaOro:{mat:C,muro:'#c3a35f',mod:2.5,hb:2.9,hp:2.68,vano:'hueco',av:1.2,hv:1.25,base:'#c3a35f',sinBajo:true},
 astoriaGris:{mat:C,muro:'#8f8a83',mod:2.8,hb:2.9,hp:2.68,vano:'hueco',av:1.3,hv:1.25,base:'#8f8a83',sinBajo:true},
 esquina27:{mat:C,muro:'#d6d5cd',mod:2.6,hb:4.6,hp:3.1,vano:'cinta',av:1.5,vuelo:.55,base:'#6b6a66'},
 midpoint:{mat:C,muro:'#6b6e71',mod:2.2,hb:4.6,hp:3.7,vano:'cinta',av:1.5,base:'#55585b',corona:'#2c2f32'},
})
const alturaDe=(e,pisos)=>e.hb+(pisos-1)*e.hp
// Metros a la calle más cercana: sobre la 19 el detalle llega a 20 m del borde; en las transversales, a 8.
export const lejos=(x,z)=>{
 let m=99
 for(const [a,b,c,e,w,es] of calles){const u=c-a,v=e-b,t=max(0,min(1,((x-a)*u+(z-b)*v)/(u*u+v*v||1)));m=min(m,hypot(x-a-t*u,z-b-t*v)-w+(es?14:26))}
 return m
}

// Una cara con las ventanas del sombreador de fachadas. modo: 0 frente, 1 costado, 2 ciega.
export function lisa(k,A,B,y0,y1,pisos,modo,color,uso){
 const l=hypot(B[0]-A[0],B[1]-A[1]),bahias=max(1,round(l/3.1)),a=16384+3*1024+modo*256+130,q=(uso*4+3)*16+.25
 for(let i=0;i<pisos;i+=14){
  const m=min(14,pisos-i),y=y0+(y1-y0)*i/pisos,Y=y0+(y1-y0)*(i+m)/pisos,v=min(15,pisos-i)*512+q,w=i?1:0
  k.b.face('urbano',[k.V(A,y),k.V(B,y),k.V(B,Y),k.V(A,Y)],color,[a,v+w,a+bahias,v+w,a+bahias,v+w+m*.999,a,v+w+m*.999])
 }
}
function* bloque(k,l,y0){
 const [,,pisos,,r,med,clave]=l,e=estilos[clave],Y=y0+alturaDe(e,pisos)+.7,ciego=e.vano==='ninguno',M=new Set(med),n=r.length
 for(let i=0;i<n;i++){
  const B=r[i],A=r[(i+1)%n],w=hypot(A[0]-B[0],A[1]-B[1]);if(w<.4)continue
  lisa(k,A,B,min(k.altura(...A),k.altura(...B),y0)-.3,Y,pisos,ciego||M.has(i)?2:w<4?1:0,e.muro,l[3])
 }
 k.suelo(r,Y-.7,C,'#8f8b83');yield
}

// ---------- Letras y placas ----------
// Contornos propios sobre una cuadrícula de 10 de alto; las que faltaban en avenidaJimenez.js.
const nuevas={
 B:[7,[[0,0,2.6,0,2.6,10,0,10],[2.6,0,5.6,0,7,1.6,2.6,2.2],[4.6,2,7,1.6,7,4.2,4.6,3.9],[2.6,4,7,4.2,5.8,5.3,2.6,6],[4.4,5.8,5.8,5.2,6.7,6.4,4.4,6.4],[4.4,6.4,6.7,6.4,6.7,8.5,4.4,8],[2.6,7.9,6.7,8.5,5.4,10,2.6,10]]],
 R:[7.2,[[0,0,2.6,0,2.6,10,0,10],[2.6,3.6,5.4,3.6,7,5,2.6,5.6],[4.5,5.3,7,5,7,8.4,4.5,8],[2.6,7.8,7,8.4,5.4,10,2.6,10],[4.6,0,7.2,0,5.4,3.7,3,3.7]]],
 H:[7.2,[[0,0,2.6,0,2.6,10,0,10],[4.6,0,7.2,0,7.2,10,4.6,10],[2.6,3.9,4.6,3.9,4.6,6.1,2.6,6.1]]],
 S:[6.8,[[0,1.6,1.6,0,5.2,0,.4,3.2],[5.2,0,6.8,1.6,2.6,2.2,.4,3.2],[4.4,2.1,6.8,1.6,6.8,4.4,4.4,4],[2.4,4,6.8,4.4,5.2,6,1.6,6],[0,5.6,2.4,4.4,2.4,7.9,0,8.4],[0,8.4,2.4,7.9,5.2,10,1.6,10],[2.4,7.9,4.4,6.8,6.8,8.2,5.2,10]]],
 U:[7.2,[[0,1.6,2.6,2.2,2.6,10,0,10],[4.6,2.2,7.2,1.6,7.2,10,4.6,10],[0,1.6,1.6,0,5.6,0,2.6,2.2],[2.6,2.2,5.6,0,7.2,1.6,4.6,2.2]]],
 X:[8,[[0,0,2.9,0,8,10,5.1,10],[5.1,0,8,0,2.9,10,0,10]]],
 Q:[7.4,[...letras.O[1],[4,2.6,6.2,-.8,8,-.2,5.6,3.4]]],
 1:[4.4,[[1.8,0,4.4,0,4.4,10,1.8,10],[0,7.2,1.8,7.6,1.8,10,1.4,9.6]]],
 9:[7,[[4.4,0,7,0,7,8.4,4.4,8],[0,5.2,2.4,5.8,2.4,8,0,8.4],[0,5.2,1.6,3.8,4.4,3.8,2.4,5.8],[2.4,5.8,4.4,3.8,4.4,5.8,4.4,5.8],[0,8.4,2.4,8,5.4,10,1.6,10],[2.4,8,4.4,8,7,8.4,5.4,10],[.4,0,4.4,0,4.4,2,.4,2]]],
}
for(const [c,g] of Object.entries(nuevas))letras[c]??=g
const anchoDe=(t,s,aire)=>[...t].reduce((w,c)=>w+(c===' '?.45*s*10:letras[c][0]*s+aire),0)
// Aviso de letras sueltas, centrado en `centro`, con base en y; v es lo que sale del muro.
export function aviso(k,c,texto,centro,y,alto,color,v){
 const s=alto/10,aire=s*1.3;let u=centro-anchoDe(texto,s,aire)/2
 for(const ch of texto){if(ch===' '){u+=s*4.5;continue}const o=u;letra(k,ch,(a,h)=>k.V(c.en(o+a,v),y+h),s,color);u+=letras[ch][0]*s+aire}
}
const alNorte=c=>c.en(c.L/2,1)[1]<c.en(c.L/2)[1]-.6,alSur=c=>c.en(c.L/2,1)[1]>c.en(c.L/2)[1]+.6
const mayor=(lados,f=()=>true)=>lados.filter(q=>q[0]===2&&f(q[1])).sort((a,b)=>b[1].L-a[1].L)[0]?.[1]

// ---------- Lo que distingue a cada uno ----------
const rasgos={
 // Faja de concreto corrida sobre los locales, con las letras metálicas en las dos calles.
 *baricharaBase(k,lados,y,n){
  for(const [t,c] of lados)if(t===2&&c.L>2)k.repisa(c,0,c.L,y+8.3,y+10.8,.5,C,'#b09f80',true,n===2)
  if(n<2)return
  for(const [t,c] of lados)if(t===2&&c.L>20)for(const u of c.L>40?[c.L*.3,c.L*.72]:[c.L*.45])aviso(k,c,'BARICHARA',u,y+8.95,1.15,'#5b5346',.54)
  yield
 },
 // Vía Libre: alero verde, columna y cerchas negras, y la cúpula sobre la entrada.
 *vialibre(k,lados,y,n,l){
  if(l[0]!==1751815550)return
  const verde='#1f8c78'
  for(const [t,c] of lados)if(t===2)k.repisa(c,0,c.L,y+11.4,y+12.1,.7,'solid',verde,true,n===2)
  const col=[1971.4,8066.8];k.caja(col,k.altura(...col),1.5,19,1.5,'solid','#232526',.7)
  for(const [a,b] of [[[1971.4,8066.8],[1997,8068]],[[1971.4,8066.8],[1967,8083]]])for(const h of [13.6,15.2]){k.b.rod('solid','#26292a',k.V(a,y+h),k.V(b,y+h-1.4),.13,.13,4)}
  if(n===2)for(let i=0;i<9;i++){const a=mezcla(col,[1997,8068],i/9),b=mezcla(col,[1997,8068],(i+1)/9);k.b.rod('solid','#26292a',k.V(a,y+(i%2?15.2:13.6)-1.4*i/9),k.V(b,y+(i%2?13.6:15.2)-1.4*(i+1)/9),.07,.07,4)}
  yield
  // Cúpula verde, sobre el cuerpo bajo del oriente.
  const o=[2002.4,8076.2],R=4.6,Y=k.altura(...o)+5.2,G=n===2?10:7,H=n===2?3:2
  k.caja(o,k.altura(...o)-.2,9.6,5.4,9.6,C,'#46504d',.09)
  if(n===2){ // vitrinas oscuras y marquesina verde inclinada sobre la entrada
   const f=cadena([[1998.05,8070.99],[2007.6,8071.85]]),z=k.altura(...o);k.pano(f,.4,9.2,z+.2,z+3,.05,'glass','#2a3133');k.pano(f,.2,9.4,z+3.1,z+4,.1,'solid','#23282a')
   k.b.face('solid',[k.V(f.en(0,1.7),z+3.6),k.V(f.en(f.L,1.7),z+3.6),k.V(f.en(f.L,.1),z+5.2),k.V(f.en(0,.1),z+5.2)],verde)
  }
  const P=(i,j)=>{const g=i*2*PI/G,h=j*PI/2/H;return k.V([o[0]+R*cos(h)*cos(g),o[1]+R*cos(h)*sin(g)],Y+R*.8*sin(h))}
  for(let i=0;i<G;i++)for(let j=0;j<H;j++)k.b.face('solid',j===H-1?[P(i+1,j),P(i,j),P(i,j+1)]:[P(i+1,j),P(i,j),P(i,j+1),P(i+1,j+1)],i%2?'#2a9a86':'#33a390')
  yield
  // Afiches de tiendas de discos y tatuajes en el segundo piso: sólo color.
  if(n<2)return
  const c=mayor(lados,alNorte);if(!c)return
  const m=['#1c1d22','#5b2430','#23365a','#b08a34','#2c2c30','#6a6f74']
  for(let i=0;i<floor(c.L/3.1);i++){const u=.5+i*3.1;k.pano(c,u,u+2.5,y+5.1,y+7.4,.09,'solid',m[i%6]);k.pano(c,u+.4,u+1.4,y+5.6,y+6.7,.1,'solid',['#c9c4b6','#a33a35','#d3b24a'][i%3])}
 },
 // Tablero amarillo con el nombre en azul, a la vuelta de la Quinta.
 *aquiles(k,lados,y,n){
  for(const [t,c] of lados)if(t===2&&c.L>4){k.repisa(c,0,c.L,y+6.9,y+8.1,.9,C,'#8d866c',true,n===2);if(n===2){k.repisa(c,.2,c.L-.2,y+3.1,y+4.2,.2,'solid','#e3b51f',true,false);aviso(k,c,'AQUILES',c.L/2,y+3.3,min(.72,c.L*.12),'#1d2c63',.23)}}
  yield
 },
 *oxxo(k,lados,y,n){
  const s=mayor(lados,alSur)
  for(const [t,c] of lados)if(t===2){
   k.repisa(c,0,c.L,y+3.55,y+4.35,.35,'solid','#c8202b',true,n===2);if(n===2)k.pano(c,0,c.L,y+3.5,y+3.62,.36,'solid','#e9a91c')
   // La esquina es amarilla en los pisos altos.
   if(c!==s)k.pano(c,0,c.L,y+4.4,y+4.9,.05,C,'#dd9a1f')
  }
  if(n<2||!s)return
  const u=s.L-3.2;k.pano(s,u-1.9,u+1.9,y+3.45,y+4.55,.4,'solid','#d3222c');k.pano(s,u-1.9,u+1.9,y+4.45,y+4.6,.41,'solid','#eab21e');k.pano(s,u-1.9,u+1.9,y+3.4,y+3.55,.41,'solid','#eab21e');aviso(k,s,'OXXO',u,y+3.66,.68,'#ffffff',.42)
  yield
 },
 // Pilastras rojas, faja azul y el nombre sobre la esquina de la Octava.
 *omni(k,lados,y,n){
  for(const [t,c] of lados)if(t===2&&c.L>3){
   const N=max(1,round(c.L/9))
   for(let i=0;i<=N;i++)k.nervio(c,min(c.L-.6,max(.6,c.L*i/N)),1.2,y-.2,y+9.1,.3,'solid','#c8402b')
   k.repisa(c,0,c.L,y+7.5,y+8.4,.42,'solid','#2b63b8',true,n===2)
  }
  if(n<2)return
  for(const f of [alNorte,c=>!alNorte(c)]){const c=mayor(lados,f);if(c){const u=min(c.L/2,6);k.repisa(c,u-3.6,u+3.6,y+8.2,y+9.5,.46,'solid','#c8402b');aviso(k,c,'OMNI 19',u,y+8.45,.8,'#e8c9a0',.5)}}
  yield
 },
 // Torre ciega: una sola columna de ventanas en el frente.
 *ciegaTorre(k,lados,y,n,l){
  for(const [t,c] of lados)if(t&&c.L>6&&n)for(let j=0;j<l[2];j++)k.pano(c,c.L*.72,c.L*.72+1.1,y+1+j*2.9,y+2.3+j*2.9,.05,'glass','#4a5a5e')
  yield
 },
 // Parqueadero de la Trece: bóveda de lámina a franjas sobre cerchas, abierta por los costados.
 *boveda(k,lados,y,n){
  const e=[[1206.2,7964.4],[1259.6,7972.6],[1255.6,7996.4],[1202.4,7988.6]],P=(s,t)=>mezcla(mezcla(e[0],e[1],s),mezcla(e[3],e[2],s),t)
  const base=y+10.6,f=9.2,G=n===2?10:n?5:4,N=n===2?17:n?1:1,alto=t=>base+f*sin(PI*t)**.8
  for(let i=0;i<N;i++){
   for(let g=0;g<G;g++){
    const a=i/N,b=(i+1)/N,t=g/G,T=(g+1)/G,q=[k.V(P(a,T),alto(T)),k.V(P(b,T),alto(T)),k.V(P(b,t),alto(t)),k.V(P(a,t),alto(t))],color=N>1&&i%2?'#d8cfae':N>1?'#8b7a60':'#a9997a'
    k.b.face('solid',q,color);k.b.face('solid',[q[3],q[2],q[1],q[0]],N>1&&i%2?'#c9bd94':'#57503f')
   }
   if(i%4===3)yield
  }
  if(!n)return
  for(let i=0;i<=(n===2?6:3);i++){
   const s=i/(n===2?6:3)
   for(const t of [.02,.98])k.b.rod('solid','#8f8d86',k.V(P(s,t),y+9),k.V(P(s,t),alto(t)+.2),.28,.28,n===2?6:4)
   if(n===2)for(let g=0;g<8;g++)k.b.rod('solid','#6d6a60',k.V(P(s,g/8),alto(g/8)-.5),k.V(P(s,(g+1)/8),alto((g+1)/8)-.5),.12,.12,4)
  }
  yield
  const c=n===2&&mayor(lados,alNorte);if(c){k.repisa(c,c.L*.3,c.L*.3+5.4,y+3.3,y+4.3,.3,'solid','#e2b41f');k.pano(c,c.L*.3+.4,c.L*.3+5,y+3.9,y+4.1,.32,'solid','#7a1f1c');k.pano(c,c.L*.3+1.2,c.L*.3+4.2,y+3.5,y+3.65,.32,'solid','#7a1f1c')}
 },
 // Balcones en la esquina de la Caracas, uno por piso.
 *caracas10(k,lados,y,n,l){
  const c=lados.filter(q=>q[0]===2&&!alNorte(q[1])&&!alSur(q[1])).sort((a,b)=>b[1].L-a[1].L)[0]?.[1];if(!c||!n)return
  const u=c.en(0)[1]<c.en(c.L)[1]?[.2,3.6]:[c.L-3.6,c.L-.2]
  for(let j=1;j<l[2]-1;j++){k.repisa(c,u[0],u[1],y+4.8+(j-1)*2.8,y+5.05+(j-1)*2.8,1.1,C,'#a08360',true,n===2);if(n===2)k.pano(c,u[0],u[1],y+5.05+(j-1)*2.8,y+5.95+(j-1)*2.8,1.08,'solid','#7d7564')}
  yield
 },
 // Frente blanco con un ventanal en arco sobre fajas rojas.
 *arco5(k,lados,y,n){
  const c=mayor(lados,alSur);if(!c||!n)return
  k.pano(c,.1,c.L*.62,y+3.9,y+16.4,.1,'solid','#dcdad2')
  const u=c.L*.31,w=min(1.1,c.L*.22);for(let j=0;j<4;j++){k.pano(c,u-w,u+w,y+5+j*2.6,y+7+j*2.6,.13,'glass','#414c50');k.pano(c,u-w,u+w,y+7+j*2.6,y+7.45+j*2.6,.13,'solid','#b23a2c')}
  k.b.face('glass',[k.V(c.en(u-w,.13),y+15.4),k.V(c.en(u+w,.13),y+15.4),k.V(c.en(u,.13),y+16.3)],'#414c50',[0,0,1,0,.5,1])
  yield
 },
 // Tableros azules de repuestos de nevera, sin texto.
 *refrigera(k,lados,y,n){if(n===2)for(const [t,c] of lados)if(t===2&&c.L>3){k.repisa(c,.3,c.L-.3,y+2.75,y+3.65,.16,'solid','#2f79ad');k.pano(c,.8,c.L-.8,y+3.25,y+3.4,.18,'solid','#e4e6e2');for(let u=.6;u+1.2<c.L;u+=2.2)k.pano(c,u,u+1.1,y,y+2.3,.06,'solid','#2459a8')}yield},
 *frio3(k,lados,y,n){if(n===2)for(const [t,c] of lados)if(t===2&&c.L>3){k.pano(c,0,c.L,y-.3,y+.9,.03,'solid','#2f7a3f');k.repisa(c,c.L*.25,c.L*.75,y+3,y+3.7,.12,'solid','#3c4043');k.pano(c,c.L*.3,c.L*.7,y+3.28,y+3.42,.14,'solid','#d8d6cf')}yield},
 // Columnas de alcobas salientes, azules, de piso a techo.
 *astoria8(k,lados,y,n,l){
  if(!n)return
  for(const [t,c] of lados)if(t===2&&c.L>9){
   const N=max(1,round(c.L/11)),Y=y+alturaDe(estilos.astoria8,l[2])
   for(let i=0;i<N;i++){
    const u=(i+.5)*c.L/N;k.nervio(c,u,2.3,y+3.6,Y+.9,.7,'solid','#435d80')
    if(n===2)for(let j=0;j<l[2]-1;j++)k.pano(c,u-.75,u+.75,y+4.5+j*2.62,y+5.8+j*2.62,.73,'glass','#66757c')
    if(i%4===3)yield
   }
  }
  yield
 },
}

export const trazador=taller
// calle34.js pasa sus calles y sus rasgos.
export function* edificio19(k,l,n,lejosDe=lejos,propios=rasgos){
 const e=estilos[l[6]],sobre=l[7],x=l[4].reduce((s,p)=>s+p[0]/l[4].length,0),z=l[4].reduce((s,p)=>s+p[1]/l[4].length,0)
 // Una torre arranca un poco por debajo de la cubierta de su basamento.
 const piso=sobre?k.altura(x,z)+sobre-1.6:0,q=sobre?{...k,altura:()=>piso}:k
 const lados=frentes(l,lejosDe),f=lados.filter(q=>q[0]===2).sort((a,b)=>b[1].L-a[1].L)[0]??lados[0],y0=q.altura(...f[1].en(f[1].L/2))+.3
 if(n===2){
  // Costados y culatas que no dan a la calle: muro del trazador y encima una sola pieza con ventanas del sombreador.
  const r=l[4],M=new Set(l[5]),ocultos=r.map((_,i)=>i).filter(i=>{const b=r[(i+1)%r.length];return !M.has(i)&&lejosDe((r[i][0]+b[0])/2,(r[i][1]+b[1])/2)>=34})
  yield* edificio(q,[...l.slice(0,5),[...l[5],...ocultos],...l.slice(6)],2,celdaDe(x,z),lejosDe)
  if(e.vano!=='ninguno')for(const i of ocultos){
   const B=r[i],A=r[(i+1)%r.length],w=hypot(A[0]-B[0],A[1]-B[1]);if(w<2)continue
   const o=[-(B[1]-A[1])/w*.03,(B[0]-A[0])/w*.03],Y=y0+alturaDe(e,l[2])+.65
   lisa(k,[A[0]+o[0],A[1]+o[1]],[B[0]+o[0],B[1]+o[1]],y0+.2,Y,l[2],w<4?1:0,e.muro,l[3])
  }
 }
 else yield* bloque(q,l,y0)
 yield
 if(propios[l[6]])yield* propios[l[6]](q,lados,y0,n,l)
}

// ---------- Separador ----------
function* jardinera(k,id,n){
 for(const l of jardineras){
  const p=n===2?2:4
  for(let i=0;i+1<l.length;i+=p){
   const a=l[i],b=l[min(l.length-1,i+p)],m=[(a[0]+b[0])/2,(a[1]+b[1]+a[2]+b[2])/4];if(celdaDe(...m)!==id)continue
   const N=[a[0],a[1]],E=[b[0],b[1]],S=[a[0],a[2]],Z=[b[0],b[2]],h=p=>k.altura(...p),H=.56
   // Hiedra: dos lomos con tonos distintos, un poco por encima del borde.
   const M=mezcla(N,S,.5),O=mezcla(E,Z,.5),g=(p,d)=>k.V(p,h(p)+d),t=['#5c7a45','#66824a','#557040'][i%3]
   const uv=q=>q.flatMap(([x,z])=>[(x-1100)/5.8,(z-7900)/5.8])
   k.b.face('grass',[g(M,.74),g(O,.74),g(E,H),g(N,H)],t,uv([M,O,E,N]));k.b.face('grass',[g(S,H),g(Z,H),g(O,.74),g(M,.74)],t,uv([S,Z,O,M]))
   if(!n)continue
   const lado=(A,B)=>{const w=hypot(B[0]-A[0],B[1]-A[1])*.35;k.b.face(C,[k.V(A,h(A)-.1),k.V(B,h(B)-.1),k.V(B,h(B)+H+.06),k.V(A,h(A)+H+.06)],'#a39f96',[0,0,w,0,w,.24,0,.24])}
   lado(E,N);lado(S,Z)
   if(i===0)lado(N,S);if(i+p>=l.length-1)lado(Z,E)
   if(n===2){ // borde de concreto
    const d=.2,r=(A,B,s)=>k.b.face(C,s>0?[g([A[0],A[1]+d],H+.06),g([B[0],B[1]+d],H+.06),g(B,H+.06),g(A,H+.06)]:[g(A,H+.06),g(B,H+.06),g([B[0],B[1]-d],H+.06),g([A[0],A[1]-d],H+.06)],'#b4b0a6')
    r(N,E,1);r(S,Z,-1)
   }
  }
  yield
 }
}

// ---------- Muros pintados ----------
// Fondos gastados por el sol y, encima, las mismas firmas y grafitis que ya usan las casas por barrio.
const fondos=['#6f8f95','#c2a368','#9c5a4c','#d5cdb9','#4b5a63','#7f9270','#b3936f','#5f6f8c','#a98a93','#cfc3a6']
const PINTAS=Object.keys(piezas).filter(q=>/^b(ca_)?q\d+$/.test(q))
function* cerramiento(k,id,n,mats){
 if(!n)return
 let s=0
 for(const [p,alto,color,mural] of muros){
  for(let i=1;i<p.length;i++)for(const [a,b] of partir(p[i-1],p[i],n===2?6:18)){
   s++
   if(celdaDe((a[0]+b[0])/2,(a[1]+b[1])/2)!==id)continue
   const w=hypot(b[0]-a[0],b[1]-a[1]),u=(b[0]-a[0])/w,v=(b[1]-a[1])/w,h=(k.altura(...a)+k.altura(...b))/2+.1
   // El lado de la calle queda a la izquierda del recorrido: o negativo.
   const P=(q,o)=>[a[0]+u*q-v*o,a[1]+v*q+u*o],fondo=mural===2?fondos[floor(azar(s,2)*10)]:color
   for(const [o,c] of n===2?[[.12,color],[-.12,fondo]]:[[-.12,fondo]]){
    const A=o>0?P(w,o):P(0,o),B=o>0?P(0,o):P(w,o)
    k.b.face(C,[k.V(B,h-.9),k.V(A,h-.9),k.V(A,h+alto),k.V(B,h+alto)],c,[0,0,w*.35,0,w*.35,1,0,1])
   }
   if(n<2)continue
   k.b.face(C,[k.V(P(0,.14),h+alto),k.V(P(w,.14),h+alto),k.V(P(w,-.14),h+alto),k.V(P(0,-.14),h+alto)],'#8d8a82')
   if(!mural)continue
   // Vista desde la calle, la derecha es el comienzo del tramo.
   const Q=(q,y,o)=>k.V(P(w-q,-o),h+y)
   if(mural===2){ // dos campos de color de borde quebrado
    const t=fondos[floor(azar(s,7)*10)],r=fondos[floor(azar(s,11)*10)],y=[0,1,2,3].map(j=>alto*(.25+.5*azar(s,j+20)))
    for(let j=0;j<3;j++)k.b.face(C,[Q(w*j/3,0,.135),Q(w*(j+1)/3,0,.135),Q(w*(j+1)/3,y[j+1],.135),Q(w*j/3,y[j],.135)],t,[0,0,.7,0,.7,.4,0,.4])
    const g=w*(.15+.5*azar(s,5));k.b.face(C,[Q(g,.1,.145),Q(g+w*.22,.1,.145),Q(min(w,g+w*.34),alto-.1,.145),Q(g+w*.12,alto-.1,.145)],r,[0,0,.5,0,.5,.8,0,.8])
   }
   if(PINTAS.length)for(let j=0;j<(mural===2?2:1);j++){
    const [A,G,E,J,,,fam='']=piezas[PINTAS[floor(azar(s,j+31)*PINTAS.length)]],m='carpinteria'+fam;if(!mats?.[m]||azar(s,j+40)>(mural===2?.9:.62))continue
    const W=min(w/2-.2,2.7),H=min(alto-.6,1.6),q=w*(j+.5)/(mural===2?2:1)-W/2,y=.25+azar(s,j+50)*(alto-H-.4)
    k.b.face(m,[Q(q,y,.16),Q(q+W,y,.16),Q(q+W,y+H,.16),Q(q,y+H,.16)],'#ffffff',[A,1-G,E,1-G,E,1-J,A,1-J])
   }
  }
  yield
 }
}

// ---------- Colegio de la Presentación ----------
function* colegio(k,n){
 const muro='#b9715a',teja='#a9583f',alero=n?.8:0
 const pared=(A,B,h,H,pisos,modo)=>lisa(k,A,B,h,H,pisos,modo,muro,2)
 const agua=(p,u)=>k.b.face('clay',p,teja,u)
 for(const [f,p,alto,pisos] of pabellones.claustros){
  const h=min(...f.map(q=>k.altura(...q)))-.3,H=max(...f.map(q=>k.altura(...q)))+alto,cumbre=H+2.3
  const crece=(r,d)=>{const c=[r.reduce((s,q)=>s+q[0]/4,0),r.reduce((s,q)=>s+q[1]/4,0)];return r.map(([x,z])=>{const l=hypot(x-c[0],z-c[1]);return [x+(x-c[0])/l*d,z+(z-c[1])/l*d]})}
  const F=crece(f,alero*1.4),D=crece(p,-alero*.6),m=f.map((q,i)=>mezcla(q,p[i],.5))
  for(let i=0;i<4;i++){
   const j=(i+1)%4;pared(f[j],f[i],h,H,pisos,0);if(n)pared(p[i],p[j],h,H,pisos,0)
   const w=hypot(f[j][0]-f[i][0],f[j][1]-f[i][1])*.35
   agua([k.V(F[j],H-.15),k.V(F[i],H-.15),k.V(m[i],cumbre),k.V(m[j],cumbre)],[0,0,w,0,w,2.2,0,2.2])
   if(n)agua([k.V(D[i],H-.1),k.V(D[j],H-.1),k.V(m[j],cumbre),k.V(m[i],cumbre)],[0,0,w,0,w,2.2,0,2.2])
   if(n===2)k.b.face('solid',[k.V(F[i],H-.18),k.V(F[j],H-.18),k.V(f[j],H-.05),k.V(f[i],H-.05)],'#6b4a3a')
  }
  yield
 }
 for(const [r,alto,pisos] of pabellones.alas){
  const h=min(...r.map(q=>k.altura(...q)))-.3,H=max(...r.map(q=>k.altura(...q)))+alto,largo=hypot(r[1][0]-r[0][0],r[1][1]-r[0][1])>hypot(r[2][0]-r[1][0],r[2][1]-r[1][1]),q=largo?r:[r[1],r[2],r[3],r[0]]
  const W=hypot(q[2][0]-q[1][0],q[2][1]-q[1][1]),l=hypot(q[1][0]-q[0][0],q[1][1]-q[0][1]),a=mezcla(mezcla(q[0],q[3],.5),mezcla(q[1],q[2],.5),W/2/l),b=mezcla(mezcla(q[1],q[2],.5),mezcla(q[0],q[3],.5),W/2/l),Y=H+W*.24
  for(let i=0;i<4;i++)pared(r[(i+1)%4],r[i],h,H,pisos,0)
  agua([k.V(q[1],H),k.V(q[0],H),k.V(a,Y),k.V(b,Y)],[0,0,l*.35,0,l*.3,2,1,2]);agua([k.V(q[3],H),k.V(q[2],H),k.V(b,Y),k.V(a,Y)],[0,0,l*.35,0,l*.3,2,1,2])
  agua([k.V(q[2],H),k.V(q[1],H),k.V(b,Y)],[0,0,W*.35,0,W*.17,2]);agua([k.V(q[0],H),k.V(q[3],H),k.V(a,Y)],[0,0,W*.35,0,W*.17,2])
  yield
 }
 // Portería de ladrillo en la esquina del riel.
 const o=[530,7856.4],y=k.altura(...o)-.2
 k.caja(o,y,6,3.6,3.4,L,'#b5563f',.21);if(n===2){k.caja([529.6,7854.6],y,2.6,2.7,.12,'solid','#7a2f2a',.21);k.caja(o,y+3.6,6.4,.25,3.8,C,'#8f8a80',.21)}
}
// ---------- Riel del Ferrocarril de la Sabana, a ras en la calzada ----------
function* rieles(k,n){
 if(!n)return
 for(let i=1;i<pradoRiel.length;i++){const [a,b]=pradoRiel[i-1],[c,d]=pradoRiel[i],q=[c,d,b,a];k.b.face('grass',q.map(([x,z])=>[x,.13,z]),'#8fae74',q.flatMap(([x,z])=>[(x-500)/5.8,(z-7800)/5.8]))}
 for(let i=1;i<riel.length;i++){
  const [A,B]=[riel[i-1],riel[i]];if(max(A[1],B[1])>7984||min(A[1],B[1])<(n===2?7700:7815))continue
  // Pasos cortos para seguir la pendiente y cambiar de piso en cada borde.
  for(const [a,b] of partir(A,B,n===2?3:14)){
   const l=hypot(b[0]-a[0],b[1]-a[1]);if(l<.05)continue
   const u=(b[0]-a[0])/l,v=(b[1]-a[1])/l,s=(p,d,y)=>[p[0]-v*d,y,p[1]+u*d],m=(a[1]+b[1])/2
   const paso=m>7819&&m<7858,via=paso&&!(m>7834.4&&m<7842.4),ancho=via?1.5:paso?2.2:1.3
   const tira=(m,c,d,e,h)=>k.b.face(m,[s(a,e,h),s(b,e,h),s(b,d,h),s(a,d,h)],c)
   // En la calzada, faja de concreto; en el separador y los andenes, tierra apisonada; afuera, balasto.
   tira('road',via?'#c9c6bd':paso?'#d6c7ae':'#7a7064',-ancho,ancho,paso?.205:.175)
   for(const q of [-.46,.46])tira('steel','#6b6a6d',q-.045,q+.045,paso?.222:.24)
   if(via&&n===2)for(const q of [-.36,.36])tira('solid','#4a4a4a',q-.035,q+.035,.215)
   if(n===2&&!paso)for(let q=.4;q<l;q+=1.1){const p=mezcla(a,b,q/l),r=mezcla(a,b,min(1,(q+.2)/l));k.b.face('solid',[s(p,.8,.2),s(r,.8,.2),s(r,-.8,.2),s(p,-.8,.2)],'#5f5146')}
  }
  if(i%3===0)yield
 }
 yield
}
// ---------- Puntas del separador y asfalto del cruce con la Caracas ----------
// Remate de una pieza, un dedo por encima de la losa: [tapa redondeada, desde la punta hacia adentro].
const puntas=[
 ['7_32',[[1694.6,8010.8],[1689.6,8010.25],[1688.4,8010.9],[1688,8012.2],[1688,8013.2],[1688.8,8014.35],[1694.6,8014.95]]],
 ['7_32',[[1674.8,8012.9],[1679.6,8013.5],[1680.8,8012.7],[1681.05,8011.4],[1681,8010.4],[1680,8009.2],[1674.8,8008.65]]],
 ['4_31',[[1114.5,7927.4],[1118.5,7927.9],[1120.9,7927.6],[1121.8,7925.3],[1120.7,7923],[1118.5,7922.3],[1114.5,7921.8]]],
 ['5_31',[[1165,7929.45],[1161,7928.8],[1159,7928.9],[1158,7930.8],[1158.7,7932.8],[1160.6,7933.9],[1165,7934.6]]]
]
function* cruces(k,id,n,T){
 if(id==='4_31'||id==='5_31'){
  // Donde estaba el separador sigue la calzada: borde norte y borde sur, cada tres metros.
  const N=x=>7922.2+(x-1118)*.153,S=x=>x<1121.5?7928.2+(x-1118)*.139:7930.6+(x-1124)*.139,[x0,x1]=id==='4_31'?[1118,1152]:[1152,1162],g=n===2?3:12
  for(let x=x0;x<x1-.01;x+=g){const X=min(x1,x+g);for(let j=0;j<(n===2?2:1);j++){const J=n===2?2:1,h=(x,t)=>[x,N(x)+(S(x)-N(x))*t],q=[h(x,(j+1)/J),h(X,(j+1)/J),h(X,j/J),h(x,j/J)];k.b.face('road',q.map(([x,z])=>[x,.184,z]),0xbcbcbf,q.flatMap(([x,z])=>[(x-1100)/6.3,(z-7900)/6.3]))}}
 }
 if(!n)return
 for(const [c,r] of puntas)if(c===id){
  const y=.225,m=r.length
  for(const t of T.ShapeUtils.triangulateShape(r.map(([x,z])=>new T.Vector2(x,z)),[])){
   const q=t.map(i=>r[i]);if((q[1][0]-q[0][0])*(q[2][1]-q[0][1])-(q[1][1]-q[0][1])*(q[2][0]-q[0][0])>0)q.reverse()
   k.b.face('paving',q.map(([x,z])=>[x,y,z]),'#c3cad1',q.flatMap(([x,z])=>[(x-1100)/2.7,(z-7900)/2.7]))
  }
  for(let i=0;i<m-1;i++){const A=r[i],B=r[i+1],w=hypot(B[0]-A[0],B[1]-A[1]);k.b.face('paving',[[A[0],-.05,A[1]],[B[0],-.05,B[1]],[B[0],y,B[1]],[A[0],y,A[1]]],'#aab4be',[0,0,w/1.4,0,w/1.4,.2,0,.2]);k.b.face('paving',[[B[0],-.05,B[1]],[A[0],-.05,A[1]],[A[0],y,A[1]],[B[0],y,B[1]]],'#aab4be',[0,0,w/1.4,0,w/1.4,.2,0,.2])}
 }
 yield
}
// Tanque cilíndrico de la esquina de la 32, blanco, con gorro de teja de zinc.
const torreAgua=[-765.2,7543.6]
function tanque(k,n){
 const y=k.altura(...torreAgua)-.2,G=n===2?14:7;k.b.rod('solid','#d6d8d5',k.V(torreAgua,y),k.V(torreAgua,y+6.6),1.75,1.75,G);k.b.rod('solid','#7b7d7c',k.V(torreAgua,y+6.6),k.V(torreAgua,y+7.1),2.05,.1,G)
}
// Baldes de flores contra el muro de Paloquemao.
function* flores(k,n){
 if(n<2)return
 const t=['#c23a4a','#e6b93a','#e8e2ea','#d9739a','#8a55a8','#e07a35']
 for(let i=0;i<21;i++){
  // Tres ventas de siete baldes, en dos hileras.
  const o=mezcla([-150,7708],[-124,7713.3],floor(i/7)/2),f=i%7,p=[o[0]+(f>>1)*.52+(f%2)*.2,o[1]+(f>>1)*.105+(f%2)*.5-.35],y=k.altura(...p)+.17,h=.75+azar(i,3)*.35
  k.b.rod('solid',i%3?'#2b2d30':'#3f6f9a',k.V(p,y),k.V(p,y+.38),.17,.21,6);k.b.rod('solid','#4f7a3f',k.V(p,y+.38),k.V(p,y+h-.12),.12,.26,5);k.b.rod('solid',t[i%6],k.V(p,y+h-.12),k.V(p,y+h+.08),.3,.16,6)
 }
 yield
}

export function* dibujar(b,t,n,d,altura,T,mats){
 const k=taller(b,altura,T,n),id=t.id
 for(const l of edificios[id]??[]){yield* edificio19(k,l,n);yield}
 yield* jardinera(k,id,n)
 yield* cruces(k,id,n,T)
 yield* cerramiento(k,id,n,mats)
 if(id===COLEGIO){yield* colegio(k,n);yield* rieles(k,n)}
 if(id==='-3_30')tanque(k,n)
 if(id==='-1_30')yield* flores(k,n)
}
