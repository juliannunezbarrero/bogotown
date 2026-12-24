// Avenida Jiménez, de la Carrera 13 a Las Aguas: costado norte de San Victorino, iglesias de La Veracruz y La Tercera, Palacio de San Francisco, plazoleta del Rosario, Banco de la República, La Pola, fachadas de los edificios que la definen y alturas reales de sus vecinos.
// Huellas y pisos de Catastro en avenidaJimenezDatos.js (source/jimenez/construir.mjs); fachadas vistas en fotos
// de 2010 a 2025. El agua, los pisos y las palmas son de ejeAmbiental.js.
import {lotesJimenez,carrilEje,albercas} from './avenidaJimenezDatos.js'
import {puestosVictorino} from './sanVictorinoGente.js'
const {hypot,round,max,min,floor,ceil,cos,sin,PI,abs}=Math
export const celdasJimenez=Object.keys(lotesJimenez)

// Edificios que ya tenían buena huella en el mapa: sólo cambia la fachada.
const sueltos={
 '9_33':[[359941145,[],3,2,[[2279.2,8245],[2282.8,8241],[2284.2,8235.6],[2282.8,8229.6],[2279,8225.4],[2273.5,8223.6],[2273.5,8219],[2258,8218.7],[2258.1,8260.9],[2273.6,8261.2],[2274,8247]].reverse(),[],'academia']]
}
const bancoCentral=[2220623361,2220623362]
const claves=new Map(Object.entries(lotesJimenez).map(([c,l])=>[c,new Map(l.filter(f=>f[6]).map(f=>[f[0],f[6]]))]))
export function sustituye(id,celda){return !!claves.get(celda)?.has(id)||!!sueltos[celda]?.some(l=>l[0]===id)||!!lotesJimenez[celda]?.some(l=>l[0]===id&&esCasa(l))||celda==='7_34'&&bancoCentral.includes(id)}

// Las huellas del mapa al oriente de la Sexta traían dos pisos para todo, y faltaban lotes enteros.
export function arboladoOnce(id,d){
 const lotes=lotesJimenez[id];if(!lotes)return
 const quitar=new Set(lotes.flatMap(l=>l[1]))
 // Catastro da por construida la plazoleta del Rosario: es piso.
 if(id==='7_34'){
  quitar.add(2220623414)
  // Sus dos zonas de piso y el prado se cruzaban con la losa en la pendiente: queda una sola superficie.
  d[2]=d[2].filter(([t,r])=>{if(t!==5&&t!==1)return true;const c=r.reduce(([x,z],p)=>[x+p[0]/r.length,z+p[1]/r.length],[0,0]);return !(c[0]>1846&&c[0]<1904&&c[1]>8508&&c[1]<8578)})
 }
 // El prado de San Victorino ya no está: hoy es ladrillo de lado a lado, con árboles al sur y tres palmas al norte.
 if(id==='5_34'){
  d[2]=d[2].filter(([t,r])=>!(t===1&&r.every(([x,z])=>x>1190&&x<1245&&z>8660&&z<8720)))
  const sitio=([x,z])=>x>1213&&x<1303&&z>8692&&z<8726
  d[3]=d[3].filter(a=>!sitio(a)&&!puestosVictorino.some(p=>hypot(a[0]-p.x,a[1]-p.z)<2.5))
  for(const a of [[1251,8664.5,8,6,16],[1296,8661,7.5,6,16],[1338,8651,6,6,16]])if(!d[3].some(q=>hypot(q[0]-a[0],q[1]-a[1])<2.8))d[3].push(a)
 }
 d[1]=d[1].filter(p=>!quitar.has(p[0]))
 for(const [pid,,pisos,uso,anillo,medianeras] of lotes)d[1].push([pid,min(pisos,28),uso,anillo.map(p=>[...p]),medianeras])
}

// Bordes de plaza que también cuentan como frente: plazoleta del Rosario y Parque de los Periodistas.
const plazas=[[1130,8620,1290,8655],[1290,8655,1350,8640],[1350,8640,1440,8585],[1240,8685,1310,8692],[1700,8480,1772,8486],[1690,8500,1772,8505],[1862,8522,1862,8570],[2180,8330,2235,8275]]

// --- Trazado de una fachada ---------------------------------------------------
const lejosDelEje=(x,z)=>{
 let m=1e9
 const s=(a,b,c,e)=>{const u=c-a,v=e-b,l=u*u+v*v,t=max(0,min(1,((x-a)*u+(z-b)*v)/l));m=min(m,hypot(x-a-t*u,z-b-t*v))}
 for(let i=1;i<carrilEje.length;i++)s(...carrilEje[i-1],...carrilEje[i])
 for(const a of albercas)s(...a)
 for(const a of plazas)s(...a)
 return m
}
// Un frente es una cadena de lados seguidos que casi no quiebran. u corre hacia la derecha de quien mira.
export function cadena(puntos){
 const P=puntos.slice().reverse(),s=[0]
 for(let i=1;i<P.length;i++)s.push(s[i-1]+hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]))
 const N=P.slice(1).map((b,i)=>{const a=P[i],l=s[i+1]-s[i];return [-(b[1]-a[1])/l,(b[0]-a[0])/l]})
 // Normal en cada vértice, para que lo que sobresale no se abra en las curvas.
 const M=P.map((_,i)=>{
  const a=N[max(0,i-1)],b=N[min(N.length-1,i)],x=a[0]+b[0],z=a[1]+b[1],l=hypot(x,z)||1,k=1/max(.6,(x*b[0]+z*b[1])/l)
  return [x/l*k,z/l*k]
 })
 const L=s.at(-1)
 const en=(u,v=0,lado=0)=>{
  let i=1;while(i<P.length-1&&(lado<0?s[i]<u-1e-6:s[i]<=u+1e-6))i++
  const t=(u-s[i-1])/(s[i]-s[i-1]),a=P[i-1],b=P[i],n=M[i-1],m=M[i]
  return [a[0]+(b[0]-a[0])*t+(n[0]+(m[0]-n[0])*t)*v,a[1]+(b[1]-a[1])*t+(n[1]+(m[1]-n[1])*t)*v]
 }
 const cortes=(u,w)=>[u,...s.filter(q=>q>u+.05&&q<w-.05),w]
 return {L,en,cortes,s,P,N}
}
// lejos(x,z): metros a la calle; los otros módulos del centro pasan la suya.
export function frentes(l,lejos=lejosDelEje){
 const r=l[4],n=r.length,med=new Set(l[5]),tipo=r.map((a,i)=>{
  if(med.has(i))return 0
  const b=r[(i+1)%n];return lejos((a[0]+b[0])/2,(a[1]+b[1])/2)<34?2:1
 })
 const lista=[],giro=i=>{
  const a=r[i],b=r[(i+1)%n],c=r[(i+2)%n],x=b[0]-a[0],z=b[1]-a[1],u=c[0]-b[0],v=c[1]-b[1]
  return abs((x*v-z*u)/hypot(x,z)/hypot(u,v))
 }
 let inicio=0
 for(let i=0;i<n;i++)if(tipo[i]!==tipo[(i+1)%n]||giro(i)>.6){inicio=(i+1)%n;break}
 for(let k=0;k<n;){
  const i=(inicio+k)%n,p=[r[i],r[(i+1)%n]],t=tipo[i];k++
  while(k<n){const j=(inicio+k)%n;if(tipo[j]!==t||giro((j+n-1)%n)>.6)break;p.push(r[(j+1)%n]);k++}
  lista.push([t,cadena(p)])
 }
 return lista
}

export function taller(b,altura,T,n){
 const V=([x,z],y)=>[x,y-altura(x,z),z]
 const k={b,n,altura,V}
 // Paño entre dos abscisas del frente, sacado v metros del muro.
 k.pano=(c,u,w,y,Y,v,m,color,uv)=>{
  const q=c.cortes(u,w)
  for(let i=1;i<q.length;i++){
   const A=c.en(q[i-1],v,1),B=c.en(q[i],v,-1)
   b.face(m,[V(A,y),V(B,y),V(B,Y),V(A,Y)],color,uv??[q[i-1]*.35,y*.35,q[i]*.35,y*.35,q[i]*.35,Y*.35,q[i-1]*.35,Y*.35])
  }
 }
 // Repisa o franja que sobresale: frente, cara de arriba y, si se ve desde la calle, la de abajo.
 k.repisa=(c,u,w,y,Y,v,m,color,tapas=true,abajo=true)=>{
  k.pano(c,u,w,y,Y,v,m,color)
  const q=c.cortes(u,w)
  for(let i=1;i<q.length;i++){
   const A=c.en(q[i-1],v,1),B=c.en(q[i],v,-1),C=c.en(q[i],0,-1),D=c.en(q[i-1],0,1)
   b.face(m,[V(A,Y),V(B,Y),V(C,Y),V(D,Y)],color)
   if(abajo)b.face(m,[V(D,y),V(C,y),V(B,y),V(A,y)],color)
  }
  if(tapas)for(const [e,s] of [[u,1],[w,-1]]){
   const A=c.en(e,0,s),B=c.en(e,v,s),p=[V(A,y),V(B,y),V(B,Y),V(A,Y)]
   b.face(m,s>0?p:[p[1],p[0],p[3],p[2]],color)
  }
 }
 // Pilar o nervio vertical.
 k.nervio=(c,u,an,y,Y,v,m,color)=>{
  k.pano(c,max(0,u-an/2),min(c.L,u+an/2),y,Y,v,m,color)
  for(const [e,s] of [[max(0,u-an/2),1],[min(c.L,u+an/2),-1]]){
   const A=c.en(e,0,s),B=c.en(e,v,s),p=[V(A,y),V(B,y),V(B,Y),V(A,Y)]
   b.face(m,s>0?p:[p[1],p[0],p[3],p[2]],color)
  }
 }
 k.suelo=(r,y,m,color)=>{
  for(const t of T.ShapeUtils.triangulateShape(r.map(([x,z])=>new T.Vector2(x,z)),[])){
   const q=t.map(i=>r[i]);if((q[1][0]-q[0][0])*(q[2][1]-q[0][1])-(q[1][1]-q[0][1])*(q[2][0]-q[0][0])>0)q.reverse()
   b.face(m,q.map(p=>V(p,y)),color,q.flatMap(([x,z])=>[x%64*.35,z%64*.35]))
  }
 }
 k.caja=([x,z],y,w,h,f,m,color,g=0)=>{
  const c=cos(g),s=sin(g),e=[[-w/2,-f/2],[w/2,-f/2],[w/2,f/2],[-w/2,f/2]].map(([u,v])=>[x+u*c-v*s,z+u*s+v*c])
  for(let i=0;i<4;i++){const A=e[(i+1)%4],B=e[i];b.face(m,[V(A,y),V(B,y),V(B,y+h),V(A,y+h)],color)}
  b.face(m,[e[3],e[2],e[1],e[0]].map(p=>V(p,y+h)),color)
 }
 return k
}
const vidrios=['#39474c','#41525a','#333f46','#4a5b60']
let cuentaVidrio=0
export function vidrio(k,c,u,w,y,Y,v=.05){
 const i=cuentaVidrio=(cuentaVidrio+1)%997
 k.pano(c,u,w,y,Y,v,'glass',vidrios[i%4],[i+.001,-1024,i+.999,-1024,i+.999,-1023.001,i+.001,-1023.001])
}

// --- Estilos --------------------------------------------------------------------
// mat y muro: piel. mod: ancho del módulo. hb y hp: altura del bajo y de cada piso. vano: tipo de ventana.
export const estilos={
 esmeraldas:{mat:'concretoFoto',muro:'#b59b7e',mod:3.1,hb:5.6,hp:3.05,vano:'reticula',pilar:'#a58d72',antepecho:'#9d8469',nervio:.42,vuelo:.22,av:1.75,base:'#574c43'},
 piedra6:{mat:'concretoFoto',muro:'#cfc2a4',mod:2.7,hb:4.6,hp:3.05,vano:'hueco',av:1.65,hv:1.7,base:'#6e665a'},
 franjas13:{mat:'concretoFoto',muro:'#c9c6ba',mod:2.05,hb:4.8,hp:3,vano:'cinta',av:1.85,base:'#55534e'},
 esquinaSexta:{mat:'concretoFoto',muro:'#b8ab95',mod:1.72,hb:7.2,hp:3.05,vano:'reticula',pilar:'#c4b8a2',antepecho:'#9b8f7b',nervio:.26,vuelo:.2,av:1.95,base:'#8d8372',cornisa:.5},
 uribe:{mat:'concretoFoto',muro:'#dbd1b6',mod:1.28,hb:5.2,hp:3.15,vano:'grupos',grupo:4,av:1.62,base:'#5d665f',cornisa:.35,listones:3,ojos:true},
 ladrillo8:{mat:'ladrilloFoto',muro:'#8a4f42',mod:3.2,hb:4.4,hp:3,vano:'cinta',av:1.6,base:'#4c4744'},
 acero6:{mat:'concretoFoto',muro:'#8f8475',mod:3.15,hb:4.9,hp:3.05,vano:'reticula',pilar:'#9d9180',antepecho:'#81776a',nervio:.3,vuelo:.12,av:2.1,base:'#4d4842',barrotes:2},
 tolete5:{mat:'ladrilloFoto',muro:'#b4583e',mod:2.95,hb:4.9,hp:2.95,vano:'cinta',av:1.45,base:'#5a4a42'},
 marte:{mat:'concretoFoto',muro:'#dedcd4',mod:3.05,hb:6.4,hp:2.9,vano:'cinta',av:1.6,base:'#3f3b38',alero:'#b87a2c'},
 aviatur:{mat:'concretoFoto',muro:'#b9ad99',mod:2.3,hb:6.2,hp:3.1,vano:'cinta',av:2.25,base:'#23262b',base2:'#8c8172',barrotes:1,letrero:'aviatur'},
 costillas:{mat:'concretoFoto',muro:'#d6bf94',mod:2.35,hb:5.1,hp:3.05,vano:'costilla',pilar:'#c8c0ac',av:1.75,anv:1.35,base:'#2d2c2c',toldo:'#b3232b'},
 costillas6:{mat:'concretoFoto',muro:'#d2c6a8',mod:2.2,hb:4.7,hp:3,vano:'costilla',pilar:'#c6bda5',av:1.6,anv:1.3,base:'#4f4740'},
 continental:{mat:'concretoFoto',muro:'#d4bd92',mod:3.35,hb:6.2,hp:3.05,vano:'hueco',av:2.05,hv:1.55,base:'#33302f',portico:true,atico:true},
 narino:{mat:'concretoFoto',muro:'#d8cba8',mod:3.1,hb:4.9,hp:3.1,vano:'hueco',av:2.1,hv:1.75,base:'#4d443c',atico:true,listones:4,cornisa:.3},
 piedra4:{mat:'concretoFoto',muro:'#c9b48c',mod:2.6,hb:4.4,hp:3.05,vano:'hueco',av:1.5,hv:1.7,base:'#5c4f42'},
 hotel:{mat:'concretoFoto',muro:'#b58a62',mod:2.9,hb:5,hp:2.85,vano:'hueco',av:1.75,hv:1.15,base:'#6d5a48',corona:'#d9d2c2'},
 monserrate:{mat:'concretoFoto',muro:'#c4a87c',mod:2.6,hb:5.3,hp:3.1,vano:'reticula',pilar:'#cdb48a',antepecho:'#b0956c',nervio:.3,vuelo:.16,av:2.05,base:'#2f2c2a',barrotes:2,atico:true},
 lerner:{mat:'concretoFoto',muro:'#e4e3df',mod:3.05,hb:6,hp:2.95,vano:'cinta',av:1.75,base:'#29292b',vuelo:.55},
 pasaje:{mat:'concretoFoto',muro:'#e6e2d6',mod:3.6,hb:5,hp:3.05,vano:'hueco',av:1.75,hv:1.5,base:'#4a2f22',fajas:'#d3bb88',miradores:true,toldo:'#a51d33'},
 tiempo:{mat:'concretoFoto',muro:'#b09676',mod:2.9,hb:5.6,hp:3.05,vano:'hueco',av:1.55,hv:1.95,base:'#5a4c3e',marquesina:true,cornisa:.4},
}
// De la Séptima a la Décima.
Object.assign(estilos,{
 palacio:{mat:'concretoFoto',muro:'#d6c49c',mod:3.55,hb:6.2,hp:4.7,vano:'palacio',pilar:'#e0d1ac',av:2.7,base:'#cdb98f',cornisa:.55,arcos:1.75,balaustrada:true},
 pedro:{mat:'concretoFoto',muro:'#bfae8a',mod:3.3,hb:5.4,hp:3.9,vano:'pares',av:2.35,base:'#ab9a78',cornisa:.6,sobrio:true},
 faux:{mat:'concretoFoto',muro:'#c6ab72',mod:4.15,hb:7.2,hp:3.15,vano:'reticula',pilar:'#d3ba84',antepecho:'#b2975f',nervio:.55,vuelo:.42,av:2.05,base:'#8f7a50',barrotes:1,partes:4,atico:true,cornisa:.35},
 agrario:{mat:'concretoFoto',muro:'#dcd9cf',mod:2.6,hb:8,hp:3.05,vano:'cinta',av:1.95,base:'#2f3334',testero:3.4,negro:true},
 cubillos:{mat:'concretoFoto',muro:'#cdb685',mod:3.1,hb:9.2,hp:3.1,vano:'pares',av:1.75,base:'#c3a870',cornisa:.4,arcos:2.3,atico:true},
 piedra5:{mat:'concretoFoto',muro:'#cbbf9f',mod:2.7,hb:4.7,hp:3.1,vano:'hueco',av:1.7,hv:1.65,base:'#5a5046'},
 cortina10:{mat:'concretoFoto',muro:'#b5b4a4',mod:1.55,hb:5.4,hp:3.05,vano:'reticula',pilar:'#a9aaa2',antepecho:'#7c8776',nervio:.1,vuelo:.12,av:1.85,base:'#8c8577'},
 balcones9:{mat:'concretoFoto',muro:'#d2c19a',mod:2.7,hb:5.2,hp:3,vano:'cinta',av:1.55,vuelo:.75,base:'#1f2324'},
 ministerio:{mat:'concretoFoto',muro:'#dcd6c5',mod:3.35,hb:7.6,hp:3.05,vano:'pares',av:1.9,base:'#cfc8b6',sobrio:true,zocalo:'#4a5054'},
 negro9:{mat:'concretoFoto',muro:'#8d8a82',mod:2.2,hb:5.6,hp:2.95,vano:'cinta',av:2.05,base:'#26272a'},
 vertical8:{mat:'concretoFoto',muro:'#a18d6b',mod:1.75,hb:6.2,hp:3.05,vano:'hueco',anv:.78,av:.78,hv:1.75,base:'#7d6c50',cornisa:.25},
 cinta8:{mat:'concretoFoto',muro:'#b9ab8f',mod:2.9,hb:5,hp:3,vano:'cinta',av:1.65,base:'#4c463e'},
 piedra8:{mat:'concretoFoto',muro:'#c3b28d',mod:2.8,hb:5.2,hp:3,vano:'hueco',av:1.8,hv:1.6,base:'#4f473c'},
 ladrillo3:{mat:'ladrilloFoto',muro:'#b8693f',mod:3.2,hb:4.6,hp:3.1,vano:'cinta',av:1.55,base:'#54463c'},
 aluminio7:{mat:'concretoFoto',muro:'#b7b6ab',mod:4.1,hb:5.3,hp:2.95,vano:'reticula',pilar:'#ab9468',antepecho:'#c3c4bd',nervio:.42,vuelo:.25,av:1.8,base:'#3b3733',partes:3},
 cajas8:{mat:'concretoFoto',muro:'#c0b18c',mod:3,hb:5,hp:3,vano:'cinta',av:1.5,vuelo:.55,base:'#6a6256'},
 cinta6:{mat:'concretoFoto',muro:'#a99a7c',mod:3.1,hb:5.4,hp:3.05,vano:'cinta',av:1.7,base:'#574e43',barrotes:1},
 deco7:{mat:'concretoFoto',muro:'#e0d3a8',mod:2.9,hb:4.8,hp:3.05,vano:'hueco',av:1.9,hv:1.6,base:'#6f6552',cornisa:.3,listones:2},
 neos:{mat:'concretoFoto',muro:'#93a7ad',mod:2.3,hb:5,hp:3.25,vano:'cinta',av:2.75,base:'#3c474b'},
 piedra6b:{mat:'concretoFoto',muro:'#cfc09b',mod:3,hb:7.4,hp:3.05,vano:'hueco',av:1.95,hv:1.75,base:'#3a3432'},
 dorado:{mat:'concretoFoto',muro:'#ab8c58',mod:1.6,hb:6,hp:3,vano:'reticula',pilar:'#b89a63',antepecho:'#97773f',nervio:.28,vuelo:.3,av:1.55,base:'#8d774f'},
 doradoBase:{mat:'concretoFoto',muro:'#a59373',mod:4,hb:4.6,hp:3.6,vano:'cinta',av:2.4,base:'#6f6554'},
})
// San Victorino.
Object.assign(estilos,{
 vidrio14:{mat:'concretoFoto',muro:'#b9a383',mod:2.4,hb:5,hp:2.95,vano:'cinta',av:2.05,base:'#3a4146'},
 losa9:{mat:'concretoFoto',muro:'#8d8b83',mod:4.1,hb:5.2,hp:3,vano:'reticula',pilar:'#9b9991',antepecho:'#7d7b74',nervio:.35,vuelo:.5,av:1.95,base:'#3c3b39',partes:3},
 reja9:{mat:'concretoFoto',muro:'#a59a84',mod:3.3,hb:5.2,hp:3,vano:'reticula',pilar:'#b3a88f',antepecho:'#968b75',nervio:.3,vuelo:.25,av:1.85,base:'#3f3c38',partes:3,barrotes:1},
 kimberly:{mat:'solid',muro:'#23262a',mod:2.7,hb:5.5,hp:3.6,vano:'reticula',pilar:'#b3262b',antepecho:'#1f2226',nervio:1.05,vuelo:.2,av:2.75,base:'#6f2327'},
 cinta11:{mat:'concretoFoto',muro:'#b7a27c',mod:2.6,hb:5,hp:2.95,vano:'cinta',av:1.6,base:'#47423b',atico:true},
 gallo:{mat:'concretoFoto',muro:'#c6b07e',mod:3.6,hb:5.2,hp:3.05,vano:'hueco',av:2.7,hv:1.75,base:'#77694e',cornisa:.3,listones:1},
 bodega:{mat:'concretoFoto',muro:'#a8382f',mod:3.4,hb:5.4,hp:2.6,vano:'cinta',av:1.2,base:'#5d5f60'},
 fabrica7:{mat:'concretoFoto',muro:'#b09a72',mod:2.75,hb:5,hp:3,vano:'hueco',av:1.75,hv:1.6,base:'#6b5f4b'},
 rojo11:{mat:'concretoFoto',muro:'#98453a',mod:3.2,hb:5,hp:2.95,vano:'hueco',av:1.7,hv:1.5,base:'#6a3a32'},
 esquina13:{mat:'concretoFoto',muro:'#a9a28f',mod:2.7,hb:5.2,hp:2.9,vano:'cinta',av:1.65,base:'#8d3a30'},
 matiz:{mat:'concretoFoto',muro:'#d6cb9c',mod:2.55,hb:4.9,hp:3.05,vano:'pares',av:1.75,base:'#2c2e2e',atico:true,listones:1},
 ciego:{mat:'ladrilloFoto',muro:'#b3714a',mod:4,hb:4,hp:3,vano:'ninguno',av:1,base:'#a5683f'},
})
estilos.academia={mat:'concretoFoto',muro:'#d8c9a4',mod:3.6,hb:4.2,hp:4.1,vano:'costilla',pilar:'#e2d6b6',av:2.6,anv:1.35,base:'#cbbb95',cornisa:.6,sobrio:true}
const avisos=['#7d2a2c','#2b3036','#33506b','#3b342e','#b9b3a4','#23272a','#40584a','#8c5a2c','#2b3036']
const azar=(a,b)=>{const s=sin(a*127.1+b*311.7)*43758.5453;return s-floor(s)}

// Vano de medio punto con su arquivolta.
function arco(k,c,u,w,y,h,n){
 const r=w/2,Y=y+h-r,R=n===2?8:4,P=(t,q,v)=>k.V(c.en(u-Math.cos(t)*q,v),Y+Math.sin(t)*q)
 k.pano(c,u-r-.22,u+r+.22,y,Y,.04,'solid','#e0d0a6');k.pano(c,u-r,u+r,y,Y,.07,'glass','#2b2f30')
 for(let i=0;i<R;i++){
  const a=i*PI/R,b=(i+1)*PI/R,o=k.V(c.en(u,.07),Y),q=k.V(c.en(u,.04),Y)
  k.b.face('solid',[q,P(b,r+.22,.04),P(a,r+.22,.04)],'#e0d0a6',[0,0,1,0,0,1]);k.b.face('glass',[o,P(b,r,.07),P(a,r,.07)],'#2b2f30',[0,0,1,0,0,1])
 }
 if(n===2)for(let q=-2;q<=2;q++)k.pano(c,u+q*w/5-.02,u+q*w/5+.02,y,Y+r*.55,.09,'solid','#1e2021')
}
function bajos(k,c,e,y0,Y,n,semilla){
 if(e.negro){ // granito negro con paños de vidrio de piso a techo
  const N=max(1,round(c.L/2.4)),m=c.L/N;for(let i=0;i<N;i++)vidrio(k,c,i*m+.12,(i+1)*m-.12,y0+1.7,Y-1.1,.05);return
 }
 if(e.arcos){
  const N=max(1,round(c.L/(e.arcos*2.05))),m=c.L/N
  for(let i=0;i<N;i++){const u=(i+.5)*m,y=k.altura(...c.en(u))+(e.balaustrada?1.5:.5),h=(e.balaustrada?y0+5.4:y0+5.1)-y;if(m>1.9&&h>2)arco(k,c,u,min(e.arcos,m*.62),y,h,n)}
  if(!e.balaustrada)for(let i=0;i<N;i++)for(const f of [-.24,.24])vidrio(k,c,(i+.5+f)*m-.42,(i+.5+f)*m+.42,y0+6.3,y0+7.7,.04)
  for(const q of e.balaustrada?[]:[5.7,8.6])k.repisa(c,0,c.L,y0+q,y0+q+.25,.18,e.mat,e.muro,false)
  return
 }
 if(e.zocalo)k.pano(c,0,c.L,y0-1,y0+1.2,.03,'solid',e.zocalo)
 if(e.sobrio){ // puertas altas entre pilastras, sin comercio
  const N=max(1,round(c.L/3.6)),m=c.L/N
  for(let i=0;i<N;i++){const u=(i+.5)*m,y=k.altura(...c.en(u))+.35;k.pano(c,u-.95,u+.95,y,Y-.5,.03,'solid','#efe6cf');vidrio(k,c,u-.75,u+.75,y+.2,Y-.7,.05)}
  return
 }
 // El bajo sigue el andén y termina en una sola cota: así ninguna puerta queda en el aire.
 const N=max(1,round(c.L/4.3)),m=c.L/N
 for(let i=0;i<N;i++){
  const u=i*m,w=u+m,s=azar(i,semilla),[x,z]=c.en((u+w)/2),piso=k.altura(x,z)+.3
  const alto=min(3.35,Y-piso-.9)
  if(alto<1.8)continue
  if(e.portico){
   k.nervio(c,u+.35,.7,piso-.3,Y-.5,.12,'solid','#4a4442')
   vidrio(k,c,u+.95,w-.25,piso+.5,Y-1.1,.07)
   if(n===2){k.pano(c,u+.95,w-.25,Y-1.9,Y-1.82,.09,'solid','#8d7440');k.pano(c,(u+w)/2+.3,(u+w)/2+.38,piso+.5,Y-1.1,.09,'solid','#8d7440')}
   continue
  }
  const cerrado=s<.3
  if(cerrado)k.pano(c,u+.3,w-.3,piso,piso+alto,.05,'solid',['#7f8386','#6b7072','#8c8a82'][i%3])
  else vidrio(k,c,u+.3,w-.3,piso+.05,piso+alto,.05)
  k.repisa(c,u+.25,w-.25,piso+alto+.08,piso+alto+.5+.3*azar(i+5,semilla),.08+.14*azar(i,semilla+3),'solid',e.toldo&&i%2?e.toldo:avisos[floor(s*61)%9],n===2,n===2)
  if(Y-piso-alto>2)vidrio(k,c,u+.3,w-.3,piso+alto+.95,Y-.45,.05)
  if(n===2&&!cerrado){
   k.pano(c,u+m*.62,u+m*.62+.07,piso,piso+alto,.07,'solid','#25282a')
   k.pano(c,u+.3,w-.3,piso+2.35,piso+2.42,.07,'solid','#25282a')
   if(s>.72)k.pano(c,u+.5,w-.5,piso+alto-.16,piso+alto-.06,.075,'difusorVirrey','#efe3c8')
  }
  if(n===2&&e.toldo&&i%2){
   const A=c.en(u+.4,.1,1),B=c.en(w-.4,.1,-1),C=c.en(w-.4,1.15,-1),D=c.en(u+.4,1.15,1),y=piso+alto
   k.b.face('solid',[k.V(D,y-.5),k.V(C,y-.5),k.V(B,y+.1),k.V(A,y+.1)],e.toldo)
  }
 }
}

function* piel(k,c,e,y0,pisos,n,fino,semilla){
 const base=y0+e.hb,cuerpo=e.atico?pisos-2:pisos-1,techo=base+cuerpo*e.hp
 const o0=e.testero&&c.L>12?e.testero:0,largo=c.L-2*o0,N=max(1,round(largo/e.mod)),m=largo/N
 if(n===2)k.pano(c,0,c.L,base-.35,base,.1,e.mat,e.muro)
 if(e.vano==='ninguno')return
 if(!fino||n<2){
  // De lejos, o hacia una calle lateral: una franja por piso con el color promedio del vano.
  const tono=e.vano==='cinta'||e.vano==='reticula'?'#4c5759':'#6b6a62'
  if(!n&&(c.L<7||!fino)||n===1&&!fino&&c.L<14)return
  for(let j=0;j<cuerpo;j++){
   const y=base+j*e.hp+.85
   if(n===2)for(let i=0;i<N;i++)vidrio(k,c,o0+i*m+m*.2,o0+i*m+m*.8,y,y+(e.hv??e.av),.04)
   // Lejos bastan franjas de dos en dos pisos.
   else if(n||j%2===0)k.pano(c,o0+.5,c.L-o0-.5,y,y+(e.hv??e.av)*.82+(n?0:.6),.05,n?'glass':'solid',tono)
  }
  return
 }
 for(let j=0;j<cuerpo;j++){
  const y=base+j*e.hp,cerca=j<4,yv=y+.85
  if(e.fajas)k.pano(c,0,c.L,yv-.1,yv+(e.hv??1.5)+.1,.02,e.mat,e.fajas)
  if(e.vano==='cinta'||e.vano==='reticula'){
   for(let i=0;i<N;i++){
    vidrio(k,c,o0+i*m+.06,o0+(i+1)*m-.06,yv,yv+e.av,.03)
    if(!cerca)continue
    for(let q=1;q<(e.partes??2);q++)k.pano(c,o0+(i+q/(e.partes??2))*m-.025,o0+(i+q/(e.partes??2))*m+.025,yv,yv+e.av,.05,'solid','#3a3c3b')
    if(e.barrotes)for(let q=1;q<=e.barrotes;q++)k.pano(c,o0+i*m+.06,o0+(i+1)*m-.06,yv+e.av*q/(e.barrotes+1)-.02,yv+e.av*q/(e.barrotes+1)+.02,.05,'solid','#3a3c3b')
   }
   if(e.vano==='cinta')k.repisa(c,o0,c.L-o0,yv-(e.vuelo?.85:.16),yv,e.vuelo??.1,e.mat,e.muro,true,cerca)
   else k.pano(c,0,c.L,y+.05,yv,.05,e.mat,e.antepecho)
  }else if(e.vano==='pares'||e.vano==='palacio'){
   // Dos hojas altas por módulo; en el palacio, una sola con frontón, balaustre y dintel.
   const par=e.vano==='pares',an=par?m*.29:1.3
   for(let i=0;i<N;i++)for(const f of par?[.29,.71]:[.5]){
    const u=(i+f)*m
    vidrio(k,c,u-an/2,u+an/2,yv,yv+e.av,.03)
    if(!cerca)continue
    k.pano(c,u-.03,u+.03,yv,yv+e.av,.045,'solid','#e4dcc6');k.pano(c,u-an/2,u+an/2,yv+e.av*.68,yv+e.av*.68+.05,.045,'solid','#e4dcc6')
    k.repisa(c,u-an/2-.1,u+an/2+.1,yv-.18,yv-.04,.16,'solid',e.muro,true,false)
    if(!par){k.repisa(c,u-an/2-.3,u+an/2+.3,yv+e.av+.12,yv+e.av+.42,.32,'solid','#dccba2');k.pano(c,u-an/2-.16,u-an/2,yv,yv+e.av+.1,.06,'solid','#e2d4ae');k.pano(c,u+an/2,u+an/2+.16,yv,yv+e.av+.1,.06,'solid','#e2d4ae');if(!j)k.pano(c,u-an/2,u+an/2,yv-.8,yv-.2,.08,'solid','#c4b183')}
   }
   if(j)k.repisa(c,0,c.L,y+.05,y+.2,.14,e.mat,e.muro,false,cerca)
  }else if(e.vano==='grupos'){
   // Grupos de ventanas altas separadas por machones; los listones corren entre piso y piso.
   for(let i=0;i<N;i++){
    if(i%(e.grupo+1)===e.grupo){
     if(e.ojos&&cerca&&i<N/3){const a=c.en((i+.5)*m,.06);k.pano(c,(i+.5)*m-.33,(i+.5)*m+.33,yv+.45,yv+1.1,.05,'solid','#4d5452');void a}
     continue
    }
    vidrio(k,c,i*m+.16,(i+1)*m-.16,yv,yv+e.av,.04)
    if(cerca)k.pano(c,i*m+.16,(i+1)*m-.16,yv+e.av*.6,yv+e.av*.6+.05,.055,'solid','#42463f')
   }
   k.repisa(c,0,c.L,yv-.14,yv-.02,.1,e.mat,'#e6dec7',false,cerca)
  }else{
   const an=e.anv??e.av,hv=e.hv??e.av
   for(let i=0;i<N;i++){
    const u=(i+.5)*m
    if(cerca)k.pano(c,u-an/2-.09,u+an/2+.09,yv-.09,yv+hv+.09,.025,'solid','#8d8371')
    vidrio(k,c,u-an/2,u+an/2,yv,yv+hv,.045)
    if(cerca){
     k.pano(c,u-.03,u+.03,yv,yv+hv,.06,'solid','#e0dccd')
     k.pano(c,u-an/2,u+an/2,yv+hv*.62,yv+hv*.62+.045,.06,'solid','#e0dccd')
     if(j<3)k.repisa(c,u-an/2-.12,u+an/2+.12,yv-.17,yv-.06,.14,'solid',e.muro,true,false)
    }
   }
  }
  if(e.listones&&cerca)for(let q=0;q<e.listones;q++)k.pano(c,0,c.L,y+.12+q*.17,y+.15+q*.17,.03,'solid','#a99d80')
  if(j%2)yield
 }
 if(e.vano==='reticula'||e.vano==='costilla'||e.vano==='palacio'&&c.L>4)for(let i=0;i<=N;i++)k.nervio(c,i*m,e.nervio??.3,base-.1,techo-.1,e.vuelo??.24,e.mat,e.pilar)
 yield
 if(e.cornisa)k.repisa(c,0,c.L,techo-.45,techo-.1,e.cornisa,e.mat,e.muro)
 if(e.balaustrada){k.pano(c,0,c.L,techo+.75,techo+.95,.1,e.mat,'#dccba2');for(let i=0;i<=N;i++)k.nervio(c,i*m,.6,techo-.1,techo+1.05,.14,e.mat,'#dccba2')}
 if(e.corona)k.pano(c,0,c.L,techo-1.1,techo+.6,.06,e.mat,e.corona)
 if(e.alero){ // cajón de lámina acanalada dorada sobre los locales
  k.repisa(c,0,c.L,base-1.55,base-.2,1.15,'solid',e.alero)
  for(let u=.3;u<c.L;u+=.6)k.pano(c,u,u+.1,base-1.55,base-.2,1.165,'solid','#96601f')
 }
 if(e.marquesina){ // balcón corrido con materas
  k.repisa(c,0,c.L,base-.25,base+.05,1.25,e.mat,'#8d7a62')
  k.pano(c,0,c.L,base+.05,base+.55,1.24,'solid','#4f6238')
  k.pano(c,0,c.L,base+.95,base+1.0,1.24,'solid','#4a4a46')
 }
 if(e.miradores)for(const f of c.L>30?[.34,.66]:[]){ // cuerpos salientes del Pasaje, en rosa pálido
  const u=c.L*f
  k.nervio(c,u,2.9,base,techo-1.2,.75,e.mat,'#e3cfc0')
  for(let j=0;j<cuerpo-1;j++)vidrio(k,c,u-.85,u+.85,base+j*e.hp+.85,base+j*e.hp+2.35,.78)
 }
}

export function* edificio(k,l,n,id,lejos){
 if(l[6]==='veracruz'||l[6]==='tercera'){yield* propias[l[6]](k,null,{y0:k.altura(1788,l[6]==='veracruz'?8367:8347)+.25},n,l);return}
 const [pid,,plantas,,anillo,,clave]=l,e=estilos[clave],pisos=plantas-(e.pisosBase??1)+1,lados=frentes(l,lejos),semilla=pid%977
 const f=lados.filter(q=>q[0]===2).sort((a,b)=>b[1].L-a[1].L)[0]??lados[0]
 const y0=k.altura(...f[1].en(f[1].L/2))+.3,top=y0+e.hb+(pisos-1)*e.hp,borde=e.atico?top-e.hp:top
 for(const [t,c] of lados){
  // Muro de una pieza por lado, del terreno a la cubierta.
  for(let i=1;i<c.s.length;i++){
   const A=c.P[i-1],B=c.P[i],a=k.altura(...A)-.3,q=k.altura(...B)-.3,u=c.s[i-1]*.35,w=c.s[i]*.35
   const Y=t?y0+e.hb:borde+.7
   if(t)k.b.face(e.mat,[k.V(A,a),k.V(B,q),k.V(B,Y),k.V(A,Y)],t===2?e.base:e.muro,[u,a*.35,w,q*.35,w,Y*.35,u,Y*.35])
   k.b.face(e.mat,[k.V(A,t?Y:a),k.V(B,t?Y:q),k.V(B,borde+.7),k.V(A,borde+.7)],e.muro,[u,0,w,0,w,(borde-Y)*.35,u,(borde-Y)*.35])
  }
  if(t===0)continue
  yield* piel(k,c,e,y0,pisos,n,t===2,semilla)
  if(t===2&&n===2&&!e.sinBajo)bajos(k,c,e,y0,y0+e.hb-.35,n,semilla)
  yield
 }
 k.suelo(anillo,borde+(e.atico?.02:0),'concretoFoto','#8f8b83')
 const cx=anillo.reduce((s,p)=>s+p[0]/anillo.length,0),cz=anillo.reduce((s,p)=>s+p[1]/anillo.length,0)
 if(e.atico){ // último piso retirado
  const r=anillo.map(([x,z])=>{const d=hypot(cx-x,cz-z),q=min(.3,2.4/d);return [x+(cx-x)*q,z+(cz-z)*q]})
  for(let i=0;i<r.length;i++){
   const c=cadena([r[i],r[(i+1)%r.length]])
   k.pano(c,0,c.L,borde,top,0,e.mat,e.muro)
   if(n===2&&c.L>4||n&&c.L>14)k.pano(c,.5,c.L-.5,borde+1,borde+2.4,.04,'glass','#3f4d52')
  }
  k.suelo(r,top,'concretoFoto','#8f8b83')
 }
 if(n===2)k.caja([cx,cz],top,4.6,2.8,3.6,'concretoFoto','#a39d92',.4)
 yield
 yield* propias[clave]?.(k,lados,{y0,top,borde,e,pisos},n,l)??[]
}

// --- Piezas únicas ------------------------------------------------------------------
// Letras de aviso: contornos propios sobre una cuadrícula de 10 de alto, en polígonos convexos.
const I=[[0,0,3,0,3,10,0,10]]
export const letras={
 C:[7,[[0,1.6,2.6,1.6,2.6,8.4,0,8.4],[0,1.6,1.6,0,5.4,0,2.6,1.6],[2.6,1.6,5.4,0,7,1.6,4.6,2.2],[4.6,2.2,7,1.6,7,3.4,4.6,3.4],[0,8.4,2.6,8.4,5.4,10,1.6,10],[2.6,8.4,4.6,7.8,7,8.4,5.4,10],[4.6,6.6,7,6.6,7,8.4,4.6,7.8]]],
 O:[7.4,[[0,1.6,2.6,2.2,2.6,7.8,0,8.4],[4.8,2.2,7.4,1.6,7.4,8.4,4.8,7.8],[0,1.6,1.6,0,5.8,0,2.6,2.2],[2.6,2.2,5.8,0,7.4,1.6,4.8,2.2],[2.6,7.8,5.8,10,1.6,10,0,8.4],[2.6,7.8,4.8,7.8,7.4,8.4,5.8,10]]],
 N:[7.4,[[0,0,2.4,0,2.4,10,0,10],[5,0,7.4,0,7.4,10,5,10],[5,0,5,3.4,2.4,10,2.4,6.6]]],
 T:[7,[[2.2,0,4.8,0,4.8,7.8,2.2,7.8],[0,7.8,7,7.8,7,10,0,10]]],
 I:[3,I],
 E:[6.2,[[0,0,2.6,0,2.6,10,0,10],[2.6,0,6.2,0,6.2,2.2,2.6,2.2],[2.6,4,5.6,4,5.6,6.1,2.6,6.1],[2.6,7.8,6.2,7.8,6.2,10,2.6,10]]],
 A:[7.8,[[0,0,2.6,0,5,10,2.9,10],[5.2,0,7.8,0,5,10,3.9,7.2],[2,2.2,5.6,2.2,5.2,4.1,2.4,4.1]]],
 L:[6,[[0,0,2.6,0,2.6,10,0,10],[2.6,0,6,0,6,2.2,2.6,2.2]]],
 M:[9,[[0,0,2.4,0,2.4,10,0,10],[6.6,0,9,0,9,10,6.6,10],[2.4,6.4,4.5,2.6,4.5,6,2.4,10],[4.5,2.6,6.6,6.4,6.6,10,4.5,6]]],
 P:[7,[[0,0,2.6,0,2.6,10,0,10],[2.6,3.4,5.4,3.4,7,5,2.6,5.4],[4.5,5.2,7,5,7,8.4,4.5,8],[2.6,7.8,7,8.4,5.4,10,2.6,10]]],
}
export function letra(k,ch,p,s,color,m='solid'){ // p(a,b): punto del mundo a metros a la derecha y b arriba
 for(const q of letras[ch][1]){
  const v=[];for(let i=0;i<q.length;i+=2)v.push(p(q[i]*s,q[i+1]*s))
  k.b.face(m,v,color)
 }
 return letras[ch][0]*s
}
// Las cuatro esquinas de una nave: empieza en la de atrás al norte y sigue por el frente (el lado más cercano a x).
function puntas(r,x){const f=[...r].sort((a,b)=>Math.abs(a[0]-x)-Math.abs(b[0]-x)),g=(q)=>q.sort((a,b)=>a[1]-b[1]),[b,c]=g(f.slice(0,2)),[a,d]=g(f.slice(2,4));return [a,b,c,d]}
// Nave a dos aguas (o con el frente en faldón) con alero de madera.
function* nave(k,[a,b,c,d],y0,h,H,muro,n,faldon=false){
 const R=[[a,b],[b,c],[c,d],[d,a]],m=(p,q,t=.5)=>[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t],A=m(a,d),B=m(m(b,c),A,faldon?.16:0)
 for(const [i,[p,q]] of R.entries()){
  const f=cadena([p,q]);k.b.face('concretoFoto',[k.V(f.P[0],k.altura(...f.P[0])-.3),k.V(f.P[1],k.altura(...f.P[1])-.3),k.V(f.P[1],h),k.V(f.P[0],h)],muro,[0,0,f.L*.35,0,f.L*.35,3.5,0,3.5])
  if(i%2&&!(faldon&&i===1))k.b.face('concretoFoto',[k.V(f.P[0],h),k.V(f.P[1],h),k.V(i===1?B:A,H)],muro,[0,0,f.L*.35,0,f.L*.17,1.4])
 }
 yield
 const e=.7,s=(p,q)=>{const l=hypot(p[0]-q[0],p[1]-q[1]);return [p[0]+(p[0]-q[0])/l*e,p[1]+(p[1]-q[1])/l*e]},c1=(p,q,t,u)=>k.b.face('clay',[k.V(p,h-.2),k.V(q,h-.2),k.V(t,H),...u?[k.V(u,H)]:[]],'#a65f45',u?[0,0,8,0,8,2.6,0,2.6]:[0,0,4,0,2,2.6])
 c1(s(b,c),s(a,d),A,B);c1(s(d,a),s(c,b),B,A);if(faldon)c1(s(c,d),s(b,a),B)
 yield
}
// Cuerpos cuadrados de un campanario con un vano por cara.
function* campanario(k,t,w,partes,yv,n){
 for(const [y,Y,color] of partes)k.caja(t,y,w+(Y-y<1?.5:0),Y-y,w+(Y-y<1?.5:0),'concretoFoto',color)
 if(!n||!yv)return
 const q=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>[t[0]+a*w/2,t[1]+b*w/2])
 for(let i=0;i<4;i++){const c=cadena([q[i],q[(i+1)%4]]);arco(k,c,c.L/2,w*.34,yv+(n?.3:0),min(2.9,w*.8),n===2?2:1)}
 yield
}
const propias={
 *palacio(k,lados,{y0,top},n){
  // Tres cuerpos salientes sobre la avenida, cada uno con columnas pareadas y remate con escudo.
  if(!n)return
  for(const [t,c] of lados)if(t===2&&c.L>5.5&&c.L<19&&c.N[0][1]>.8&&c.en(c.L/2)[1]>8464){
   const u=c.L/2,w=min(4.6,c.L/2-.4)
   for(const f of n===2?[-w,-w+1,w-1,w]:[-w,w])k.b.rod('concretoFoto','#e2d3ab',k.V(c.en(u+f,.42),y0+6.4),k.V(c.en(u+f,.42),top-.7),.3,.26,n===2?8:5)
   k.repisa(c,u-w-.6,u+w+.6,top-.7,top+.1,.85,'concretoFoto','#dccba2')
   const A=k.V(c.en(u-w*.62,.5),top+.1),B=k.V(c.en(u+w*.62,.5),top+.1),C=k.V(c.en(u,.5),top+2.3)
   k.b.face('concretoFoto',[A,B,C],'#d3c094',[0,0,2,0,1,.8]);k.b.face('concretoFoto',[B,A,C],'#b8a57b',[0,0,2,0,1,.8])
   if(n===2)for(const [f,h,r] of [[0,1.5,.62],[-1.5,.75,.42],[1.5,.75,.42],[0,2.5,.34]])k.b.rod('concretoFoto','#cbb88c',k.V(c.en(u+f,.35),top+h-r),k.V(c.en(u+f,.35),top+h+r),r*.8,r*.45,6)
   yield
  }
 },
 *matiz(k,lados,{y0},n){
  // Balcones curvos en la esquina de la Décima, uno por piso.
  if(!n)return
  const c=lados.filter(q=>q[0]===2&&q[1].L>4).sort((a,b)=>b[1].en(b[1].L/2)[0]-a[1].en(a[1].L/2)[0])[0]?.[1];if(!c)return
  for(let j=0;j<6;j++){k.repisa(c,.3,min(c.L-.3,4.6),y0+4.9+j*3.05,y0+5.8+j*3.05,.85,'concretoFoto','#cfc18c',true,n===2);if(j%2)yield}
 },
 *ciego(k,lados,{y0,top},n){
  // Culata de ladrillo con faja roja y pantalla de avisos hacia la plaza.
  const c=lados.filter(q=>q[1].N[0][0]<-.7).sort((a,b)=>b[1].L-a[1].L)[0]?.[1];if(!c)return
  k.pano(c,c.L*.47,c.L*.53,y0,top+.6,.05,'solid','#7a2630')
  if(n){k.repisa(c,c.L*.2,c.L*.66,y0+17,y0+23,.35,'solid','#1d2024');if(n===2)for(let i=0;i<4;i++)k.pano(c,c.L*(.21+.11*i),c.L*(.21+.11*(i+1)),y0+17.2,y0+22.8,.37,'difusorVirrey',['#3a78a8','#c9682d','#d9b23f','#4d8a5a'][i])}
  yield
 },
 *pedro(k,lados,{y0,top},n){
  // Pórtico de cuatro columnas corintias sobre la avenida y ático encima de la cornisa.
  const c=lados.filter(q=>q[0]===2&&q[1].N[0][1]<-.8).sort((a,b)=>b[1].L-a[1].L)[0]?.[1];if(!c||!n)return
  for(const f of [.3,.43,.57,.7]){const u=c.L*f;k.b.rod('concretoFoto','#cdbd98',k.V(c.en(u,.55),y0+5.6),k.V(c.en(u,.55),top-4.6),.5,.42,n===2?10:6);if(n===2)k.repisa(c,u-.62,u+.62,top-4.6,top-3.7,1.05,'concretoFoto','#d6c7a2')}
  k.repisa(c,c.L*.25,c.L*.75,top-3.7,top-2.9,1.15,'concretoFoto','#cbbb95');yield
 },
 *cubillos(k,lados,{borde},n){
  // Friso de arquitos bajo la cornisa.
  if(n<2)return
  for(const [t,c] of lados)if(t===2){const N=round(c.L/1.5);for(let i=0;i<N;i++)arco(k,c,(i+.5)*c.L/N,.62,borde-2.2,1.6,1);yield}
 },
 *veracruz(k,lados,{y0},n,l){
  const [a,b,c,d]=puntas(l[4],1787),h=y0+8.6,H=y0+12.6
  yield* nave(k,[a,b,c,d],y0,h,H,'#ece8de',n)
  // Portada de piedra amarilla con nicho, en el eje de la nave.
  const f=cadena([b,c]),u=f.L/2
  if(n){
   k.pano(f,u-2.2,u+2.2,y0-.4,y0+5.6,.18,'concretoFoto','#c9a766');arco(k,{...f,en:(s,v=0,q=0)=>f.en(s,v+.2,q)},u,2.3,y0-.3,4.6,n)
   k.repisa(f,u-2.7,u+2.7,y0+5.5,y0+6.1,.5,'concretoFoto','#bf9d5e');arco(k,{...f,en:(s,v=0,q=0)=>f.en(s,v+.05,q)},u,1.2,y0+6.5,2.4,1);k.pano(f,0,f.L,y0-.5,y0+.6,.03,'concretoFoto','#b79a62')
   const s=cadena([c,d]);for(let i=1;i<5;i++)arco(k,s,s.L*i/5,1.1,y0+5.2,1.9,1)
  }
  yield
  // Campanario blanco con chapitel de teja.
  const t=[a[0]+(b[0]-a[0])*.72,a[1]+(b[1]-a[1])*.72+4.6]
  yield* campanario(k,t,3.9,[[H-4,H+4.6,'#ece8de'],[H+4.6,H+5.1,'#d9d2c2']],H-.4,n)
  for(let i=0;i<4;i++){const q=j=>[t[0]+2.1*[-1,1,1,-1][j%4],t[1]+2.1*[-1,-1,1,1][j%4]];k.b.face('clay',[k.V(q(i+1),H+5.1),k.V(q(i),H+5.1),k.V(t,H+9.4)],'#a65a3d',[0,0,1.4,0,.7,1.6])}
  if(n){k.b.rod('solid','#2f2b27',k.V(t,H+9.3),k.V(t,H+11.2),.05,.05,4);k.b.rod('solid','#2f2b27',k.V([t[0],t[1]-.5],H+10.6),k.V([t[0],t[1]+.5],H+10.6),.05,.05,4)}
  yield
 },
 *tercera(k,lados,{y0},n,l){
  const r=[[1734.8,8337.6],[1779.9,8341],[1779.5,8352.3],[1734.4,8349.7]],h=y0+10.6,H=y0+13.6
  yield* nave(k,r,y0,h,H,'#a58a68',n,true)
  const f=cadena([r[1],r[2]]),u=f.L*.55
  if(n){
   k.pano(f,u-1.7,u+1.7,y0-.4,y0+4.4,.15,'concretoFoto','#9c8362');arco(k,{...f,en:(s,v=0,q=0)=>f.en(s,v+.16,q)},u,2.1,y0-.3,4,n)
   k.repisa(f,u-2.3,u+2.3,y0+4.5,y0+4.95,.4,'concretoFoto','#8d7556');k.pano(f,u-.85,u+.85,y0+6.2,y0+8.8,.05,'solid','#4a3428')
   if(n===2)for(let j=0;j<14;j++)k.pano(f,0,f.L,y0+.7*j,y0+.7*j+.03,.02,'solid','#7d674c')
  }
  yield
  const t=[1782.4,8343.8],w='#e9e6de'
  yield* campanario(k,t,5,[[y0-.6,y0+11.6,'#97805f'],[y0+11.6,y0+12.4,'#cfc7b6']],0,n)
  yield* campanario(k,t,3.7,[[y0+12.4,y0+16.6,w],[y0+16.6,y0+17,'#d5d0c4']],y0+13,n)
  yield* campanario(k,t,2.7,[[y0+17,y0+19.6,w]],y0+17.2,n)
  const G=n===2?8:5;for(let j=0;j<3;j++)k.b.rod('solid',w,k.V(t,y0+19.6+j*.62),k.V(t,y0+20.22+j*.62),[1.35,1.15,.7][j],[1.15,.7,.05][j],G)
  if(n)k.b.rod('solid','#2f2b27',k.V(t,y0+21.4),k.V(t,y0+23),.05,.05,4)
  yield
 },
 *continental(k,lados,{y0,borde},n){
  // Bandera vertical en el extremo oriental: caja oscura, letras claras apiladas por las dos caras.
  if(!n)return
  const c=lados.filter(q=>q[0]===2).sort((a,b)=>b[1].L-a[1].L)[0][1],u=c.L-1.1
  const A=c.en(u,.15,-1),B=c.en(u,2.05,-1),y=y0+7.4,Y=borde-1.6,dx=B[0]-A[0],dz=B[1]-A[1],l=hypot(dx,dz),t=[-dz/l,dx/l]
  k.caja([(A[0]+B[0])/2,(A[1]+B[1])/2],y,l,Y-y,.36,'solid','#4b4a45',Math.atan2(dz,dx))
  yield
  if(n<2)return
  const T='CONTINENTAL',paso=(Y-y-.8)/T.length,s=paso*.078
  for(const lado of [1,-1])for(let i=0;i<T.length;i++){
   const an=letras[T[i]][0]*s,b=Y-.4-(i+1)*paso+paso*.1
   letra(k,T[i],(a,h)=>{
    const v=lado>0?l/2+an/2-a:l/2-an/2+a
    return k.V([A[0]+dx/l*v-t[0]*.2*lado,A[1]+dz/l*v-t[1]*.2*lado],b+h)
   },s,'#efe6cc','difusorVirrey')
  }
 },
 *tiempo(k,lados,{top},n){
  // EL TIEMPO, en letras sueltas sobre la cubierta, mirando a la avenida.
  if(n<2)return
  const q=lados.filter(q=>q[0]===2&&q[1].L>17&&q[1].N[0][1]<-.8)[0];if(!q)return
  const c=q[1],s=.2;let u=1.2
  for(const ch of 'EL TIEMPO'){
   if(ch===' '){u+=1.1;continue}
   const o=u;letra(k,ch,(a,h)=>k.V(c.en(o+a,-.4),top+1+h),s,'#4a4742');k.pano(c,o+.2,o+.28,top+.6,top+1.1,-.42,'solid','#4a4742');u+=letras[ch][0]*s+.32
  }
 },
 *zaragoza(k,lados,{y0},n){
  const c=lados.filter(q=>q[0]===2).sort((a,b)=>b[1].L-a[1].L)[0]?.[1];if(!c)return
  // Torre central con ranura, balcones curvos a la derecha: azul celeste y zócalos blancos.
  const u=c.L*.52,az='#7fa9d8',bl='#e9eef2'
  k.nervio(c,u,2.5,y0-.2,y0+16.4,.75,'solid',az)
  if(!n)return
  k.pano(c,u-.55,u+.55,y0+5,y0+15,.77,'solid',bl);k.pano(c,u-.3,u+.3,y0+5.4,y0+14.6,.79,'solid','#3d4a52')
  for(let j=0;j<3;j++){
   const y=y0+4.4+j*3.05,a=u+1.6,z=c.L-.3
   k.repisa(c,a,z,y,y+.95,1.15,'solid',az);k.pano(c,a,z,y+.95,y+1.05,1.16,'solid',bl)
   vidrio(k,c,a+.5,z-.6,y+1.1,y+2.6,.06)
   if(n===2){for(const x of [u-2.2,u-4.2])if(x>.8){k.pano(c,x-.75,x+.75,y+.75,y+2.3,.03,'solid',bl);vidrio(k,c,x-.6,x+.6,y+.9,y+2.15,.05)}}
   yield
  }
 },
 *emerald(k,lados,{y0},n){
  // Cuerpo bajo de tres pisos con placas voladas sobre la esquina de la Sexta.
  for(const [t,c] of lados)if(t===2&&c.L>5)for(let j=0;j<3;j++){
   k.repisa(c,0,c.L,y0+4.2+j*3.3,y0+5+j*3.3,1,'concretoFoto','#b9b4a9',true,n===2);yield
  }
 },
}
estilos.zaragoza={mat:'solid',muro:'#7fa9d8',mod:4,hb:4.2,hp:3.05,vano:'ninguno',av:1,base:'#8db3de'}
estilos.emerald={mat:'concretoFoto',muro:'#c3c7c6',mod:1.9,hb:14,hp:3.15,vano:'cinta',av:2.2,base:'#5f625f',pisosBase:3}

// --- Casas del costado sur, de la Quinta a Las Aguas --------------------------------------
const cal=['#ece6d8','#c98f45','#e4d7ae','#9c4238','#5b7fa6','#d9d2c4','#7f9a86','#d7b36a'],maderas=['#5b3524','#3f5a49','#7a4a2c','#2f4658']
const recorte=(r,f)=>{const q=[];for(let i=0;i<r.length;i++){const a=r[i],b=r[(i+1)%r.length],A=f(a),B=f(b);if(A>=0)q.push(a);if(A*B<0)q.push([a[0]+(b[0]-a[0])*A/(A-B),a[1]+(b[1]-a[1])*A/(A-B)])}return q}
function esCasa(l){
 if(l[6]||l[2]>2||l[4].reduce((s,p)=>s+p[0],0)/l[4].length<2145)return false
 return l.casa??=l[4].some((a,i)=>{const b=l[4][(i+1)%l[4].length];return !l[5].includes(i)&&lejosDelEje((a[0]+b[0])/2,(a[1]+b[1])/2)<24})
}
function* casa(k,l,n){
 const [pid,,pisos,,r]=l,s=pid%97,lados=frentes(l),f=lados.filter(q=>q[0]===2).sort((a,b)=>b[1].L-a[1].L)[0]
 if(!f)return
 const c=f[1],y0=k.altura(...c.en(c.L/2))+.3,alto=y0+(pisos>1?6:3.7),muro=cal[s%8],madera=maderas[s%4],zocalo=s%3?'#6b4a3c':'#4f5c63'
 for(const [t,q] of lados){
  for(let i=1;i<q.s.length;i++){
   const A=q.P[i-1],B=q.P[i];k.b.face('concretoFoto',[k.V(A,k.altura(...A)-.3),k.V(B,k.altura(...B)-.3),k.V(B,alto),k.V(A,alto)],t?muro:'#a59a8a',[q.s[i-1]*.35,0,q.s[i]*.35,0,q.s[i]*.35,1.3,q.s[i-1]*.35,1.3])
   if(n===2&&t===2)k.b.face('solid',[k.V(q.en(q.s[i-1],.03,1),k.altura(...A)-.2),k.V(q.en(q.s[i],.03,-1),k.altura(...B)-.2),k.V(q.en(q.s[i],.03,-1),k.altura(...B)+1),k.V(q.en(q.s[i-1],.03,1),k.altura(...A)+1)],zocalo)
  }
  if(!n||t!==2)continue
  if(n===1){k.pano(q,.8,q.L-.8,y0+1,y0+2.7,.05,'solid','#7d6f60');continue}
  const N=max(1,round(q.L/2.9)),m=q.L/N
  for(let j=0;j<pisos;j++)for(let i=0;i<N;i++){
   const u=(i+.5)*m,y=j?y0+3.3:k.altura(...q.en(u))+.32,puerta=!j&&(i*3+s)%4===0,b=y+(puerta?0:.75),Y=y+2.45
   k.pano(q,u-.68,u+.68,b-.08,Y+.1,.04,'solid','#ddd3bd')
   if(puerta||(i+s)%3===0)k.pano(q,u-.56,u+.56,b,Y,.06,'solid',madera);else vidrio(k,q,u-.56,u+.56,b,Y,.06)
   k.pano(q,u-.03,u+.03,b,Y,.075,'solid','#2f221b')
   if(!puerta)for(const h of [.33,.66])k.pano(q,u-.56,u+.56,b+(Y-b)*h-.02,b+(Y-b)*h+.02,.075,'solid','#2f221b')
   if(j)k.repisa(q,u-.8,u+.8,b-.75,b-.65,.5,'solid',madera)
  }
  yield
 }
 // Teja a dos aguas, con la cumbrera a media casa y alero sobre el andén.
 const o=c.en(0),z=c.en(c.L),L=hypot(z[0]-o[0],z[1]-o[1]),d=p=>((p[0]-o[0])*(z[1]-o[1])-(p[1]-o[1])*(z[0]-o[0]))/L
 const signo=Math.sign(r.reduce((a,p)=>a+d(p),0))||1,D=p=>d(p)*signo,fondo=max(...r.map(D))
 const medio=min(fondo/2,6.5),Y=p=>{const q=D(p);return alto+.05+max(0,q<medio?q*.42:medio*.42-(q-medio)*.42*(medio/max(.1,fondo-medio)))}
 for(const q of [recorte(r,p=>medio-D(p)),recorte(r,p=>D(p)-medio)])if(q.length>2)k.tejado(q,Y)
 if(n===2){
  const w=c.cortes(0,c.L)
  for(let i=1;i<w.length;i++){
   const A=c.en(w[i-1],.65,1),B=c.en(w[i],.65,-1),C=c.en(w[i],0,-1),E=c.en(w[i-1],0,1)
   k.b.face('clay',[k.V(A,alto-.2),k.V(B,alto-.2),k.V(C,alto+.06),k.V(E,alto+.06)],'#a8654c');k.b.face('solid',[k.V(E,alto-.02),k.V(C,alto-.02),k.V(B,alto-.26),k.V(A,alto-.26)],'#5b4030')
  }
 }
 yield
}

// --- Banco de la República --------------------------------------------------------------------
// Base de piedra clara con pórtico sobre la Séptima y lámina de vidrio entre testeros macizos.
function* banco(k,n){
 const Q=[[1811.5,8480.3],[1812.9,8444.3],[1872.9,8446.8],[1871.4,8482.8]],piedra='#d3cbb8',m='concretoFoto',y0=k.altura(1812,8462)+.2
 const lado=(r,i)=>cadena([r[i],r[(i+1)%4]]),H=y0+10.4,T=y0+43
 for(let i=0;i<4;i++){
  const c=lado(Q,i)
  k.b.face(m,[k.V(c.P[0],k.altura(...c.P[0])-.3),k.V(c.P[1],k.altura(...c.P[1])-.3),k.V(c.P[1],H),k.V(c.P[0],H)],piedra,[0,0,c.L*.35,0,c.L*.35,3.6,0,3.6])
  if(!n)continue
  if(i===0){ // pórtico: seis columnas de granito, puertas de bronce y dos relieves
   k.pano(c,7.6,c.L-7.6,y0,y0+6.9,.03,'solid','#2b211d')
   for(let j=0;j<6;j++)k.nervio(c,7.9+j*(c.L-15.8)/5,.8,y0-.2,y0+6.4,.7,'solid','#5a3b30')
   k.repisa(c,7.2,c.L-7.2,y0+6.3,y0+7.1,.9,'solid','#4a322a')
   for(const u of [3.6,c.L-3.6]){k.pano(c,u-1.7,u+1.7,y0+1.7,y0+5.3,.05,m,'#a89f8c');if(n===2)for(let j=0;j<9;j++)k.repisa(c,u-1.4+j%3*1,u-.7+j%3*1,y0+2+floor(j/3)*1.1,y0+2.7+floor(j/3)*1.1,.12,m,'#bdb39d',true,false)}
   k.pano(c,2,6.2,y0+7.6,y0+8.8,.04,'glass','#39474c');k.pano(c,c.L-6.2,c.L-2,y0+7.6,y0+8.8,.04,'glass','#39474c')
  }else{
   k.pano(c,2,c.L-2,y0+1.6,y0+4.9,.04,'glass','#2c3134')
   if(n===2)for(let u=2;u<=c.L-2;u+=1.5)k.pano(c,u-.05,u+.05,y0+1.6,y0+4.9,.07,'solid','#26292a')
   for(const y of [6.4,8.4])k.pano(c,2,c.L-2,y0+y,y0+y+1.15,.04,'glass','#39474c')
  }
  yield
 }
 k.suelo(Q,H,m,'#9b958a')
 const t=(a,b,f)=>[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f],R=[t(Q[0],Q[3],.03),t(t(Q[1],Q[0],.16),t(Q[2],Q[3],.16),.03),t(t(Q[1],Q[0],.16),t(Q[2],Q[3],.16),.9),t(Q[0],Q[3],.9)]
 for(let i=0;i<4;i++){
  const c=lado(R,i),largo=i%2===1
  k.b.face(m,[k.V(c.P[0],H),k.V(c.P[1],H),k.V(c.P[1],T),k.V(c.P[0],T)],piedra,[0,0,c.L*.35,0,c.L*.35,11,0,11])
  if(!n){k.pano(c,2.4,c.L-2.4,H+1,T-1.6,.06,'solid','#4c5a64');continue}
  const a=largo?1.2:3.6,b=c.L-a,N=round((b-a)/(n===2?3.05:b-a)),q=(b-a)/N
  for(let j=0;j<12;j++){
   const y=H+.6+j*2.58
   for(let g=0;g<N;g++)vidrio(k,c,a+g*q,a+(g+1)*q,y+.75,y+2.45,.05)
   k.pano(c,a,b,y,y+.75,.05,'solid','#33485a')
   if(j%4===3)yield
  }
  if(n===2)for(let g=0;g<=N;g++)k.nervio(c,a+g*q,.26,H+.6,T-1.5,.3,m,'#dcd6c8')
  k.repisa(c,a-.2,b+.2,T-1.5,T-.9,.4,m,piedra)
  yield
 }
 k.suelo(R,T-.6,m,'#9b958a')
}

// --- Plazoleta del Rosario ----------------------------------------------------------------------
function* rosario(k,n){
 if(!n)return
 // Una sola losa de piedra; encima, a cuatro centímetros, las cintas de ladrillo que salen en estrella del monumento.
 const c=[1874,8546],x0=1849,x1=1901,z0=8523,z1=8577,paso=n===2?2:6.5
 const rayos=Array.from({length:8},(_,i)=>{const g=i*PI/4+.39;return [cos(g),sin(g)]})
 for(let x=x0,i=0;x<x1;x+=paso,i++){
  for(let z=z0;z<z1;z+=paso){
   const X=min(x1,x+paso),Z=min(z1,z+paso),q=[[x,Z],[X,Z],[X,z],[x,z]]
   k.b.face('piedraCentro',q.map(([a,b])=>[a,.19,b]),'#b9ad9b',q.flatMap(([a,b])=>[(a-x0)/6.2,20480+(b-z0)/6.2]))
  }
  if(i%6===5)yield
 }
 if(n===2)for(const u of rayos){
  let L=8;while(L<44&&c[0]+u[0]*L>x0+.6&&c[0]+u[0]*L<x1-.6&&c[1]+u[1]*L>z0+.6&&c[1]+u[1]*L<z1-.6)L+=1
  for(let s=6.2;s<L-1;s+=2){const e=min(L-1,s+2),P=(r,w)=>[c[0]+u[0]*r-u[1]*w,.235,c[1]+u[1]*r+u[0]*w];k.b.face('piedraCentro',[P(s,.32),P(e,.32),P(e,-.32),P(s,-.32)],'#9a5746',[.3,s/2,.3,e/2,0,e/2,0,s/2])}
 }
 yield
 // Gradas octogonales y pedestal. La estatua de Jiménez de Quesada fue derribada en mayo de 2021 y no ha vuelto.
 const oct=r=>Array.from({length:8},(_,i)=>[c[0]+r*cos(i*PI/4+.39),c[1]+r*sin(i*PI/4+.39)]),y=max(...[0,1,2,3].map(i=>k.altura(c[0]+6*cos(i*PI/2),c[1]+6*sin(i*PI/2))))-.35
 const cuerpo=(r,a,b,color)=>{const p=oct(r);for(let i=0;i<8;i++){const q=cadena([p[i],p[(i+1)%8]]);k.pano(q,0,q.L,y+a,y+b,0,'concretoFoto',color)}k.suelo(p,y+b,'concretoFoto',color)}
 cuerpo(6,-1.6,.55,'#a9a091');cuerpo(4.2,.55,1.05,'#b3aa9a')
 k.caja(c,y+1.05,2.9,.7,2.9,'concretoFoto','#a79b86',.1);k.caja(c,y+1.75,2.15,3,2.15,'concretoFoto','#c4b592',.1);k.caja(c,y+4.75,2.6,.32,2.6,'concretoFoto','#b3a588',.1);k.caja(c,y+5.07,2,.3,2,'concretoFoto','#c4b592',.1)
 if(n===2)for(const g of [.1,.1+PI/2,.1+PI,.1-PI/2])k.caja([c[0]+1.1*sin(g),c[1]+1.1*cos(g)],y+2.2,1.5,1.9,.1,'concretoFoto','#a8966f',-g)
 // Sombrillas y mesas de los cafés.
 for(const [x,z] of [[1851.6,8532],[1851.2,8539],[1850.6,8548],[1850,8556]]){
  const h=k.altura(x,z)+.2,P=(a,r,v)=>k.V([x+r*cos(a),z+r*sin(a)],h+v)
  k.b.rod('solid','#d8d4c8',P(0,0,0),P(0,0,2.5),.03,.03,4)
  for(let i=0;i<6;i++)k.b.face('solid',[P((i+1)*PI/3,1.35,2.15),P(i*PI/3,1.35,2.15),P(0,0,2.65)],'#a51d33',[0,0,1,0,.5,1])
  if(n===2){k.caja([x,z],h+.68,.75,.05,.75,'solid','#4a3a30');for(const d of [-.75,.75])k.caja([x+d,z],h,.4,.45,.4,'solid','#5f4636')}
 }
 yield
}
// La Pola, en la entrada de la Calle 18: sentada, con las manos atadas atrás.
function pola(k,n){
 const x=2359.94,z=8182.57,y=k.altura(x,z)-.1,v='#5e5a4c',P=(a,h,b)=>k.V([x+a,z+b],y+h)
 k.caja([x,z],y,2.6,.45,2.6,'concretoFoto','#a59c8c');k.caja([x,z],y+.45,1.5,2.1,1.5,'concretoFoto','#bdb39f');k.caja([x,z],y+2.55,1.75,.18,1.75,'concretoFoto','#a59c8c')
 if(!n)return
 k.caja([x+.1,z],y+2.73,.55,.62,.6,'solid',v)
 k.b.rod('solid',v,P(.12,3.3,0),P(.02,4.15,0),.3,.2,7);k.b.rod('solid',v,P(-.02,4.15,0),P(-.06,4.32,0),.08,.08,5)
 k.b.rod('solid',v,P(-.07,4.28,0),P(-.09,4.58,0),.13,.12,7)
 for(const s of [-1,1]){k.b.rod('solid',v,P(.05,3.42,.13*s),P(-.5,3.36,.15*s),.19,.17,6);k.b.rod('solid',v,P(-.5,3.4,.15*s),P(-.6,2.75,.15*s),.18,.24,6);k.b.rod('solid',v,P(.03,4.05,.24*s),P(.32,3.6,.2*s),.075,.06,5)}
}
export function murosInstitucionales(id,rect){
 if(id==='7_34'){rect(1874,8546,11,5,0);rect(1874,8546,5,11,0)}
 if(id==='9_33')rect(2359.94,8182.57,2.6,2.6,0)
}

export function* dibujar(b,t,n,d,altura,T){
 const k=taller(b,altura,T,n)
 k.tejado=(r,Y)=>{
  for(const t of T.ShapeUtils.triangulateShape(r.map(([x,z])=>new T.Vector2(x,z)),[])){
   const q=t.map(i=>r[i]);if((q[1][0]-q[0][0])*(q[2][1]-q[0][1])-(q[1][1]-q[0][1])*(q[2][0]-q[0][0])>0)q.reverse()
   b.face('clay',q.map(p=>k.V(p,Y(p))),'#b06a4e',q.flatMap(([x,z])=>[x%64*.35,z%64*.35]))
  }
 }
 for(const l of [...lotesJimenez[t.id]??[],...sueltos[t.id]??[]]){
  if(l[6])yield* edificio(k,l,n,t.id)
  else if(esCasa(l))yield* casa(k,l,n)
  else continue
  yield
 }
 if(t.id==='7_34'){yield* banco(k,n);yield* rosario(k,n)}
 if(t.id==='9_33')pola(k,n)
}
