// Estación Terpel frente a Jumbo y tres conjuntos vecinos del Centro
// Comercial Hayuelos: Modelia Reservado y Lantana Real al sur de la calle 19A
// y Alcázar de Modelia entre la carrera 82, la calle 21 y la carrera 81B.
// Todo se describe en el marco local de hayuelos.js (u paralelo a
// Ferrocarril, v hacia la calle 20).
import {L,local,taller,materialMarca} from './hayuelos.js'
import {autoReal} from './autosReales.js'
import {cupo,vincular} from './cupos.js'

const GIRO=Math.atan2(.3180,.9481)
const N=[0,-1],Sur=[0,1],E=[1,0],W=[-1,0]

// ── Predios del catastro que se sustituyen ─────────────────────────────────
// Estación Terpel (-28_22). El catastro dibuja la marquesina cizallada y
// corrida unos 9 m (+6,2 en u y +6,7 en v) respecto a la toma satelital y a
// OSM (way 1151039156). Los volúmenes menores del sur se redibujan donde los
// muestra la toma: la caseta gris de persianas (2206508555 y 2206508557) y el
// quiosco del parqueo (2206508556). 2206508558 no existe hoy al sur de Jumbo
// (fotos de calle de marzo de 2025) y se omite.
export const terpel={marquesina:2206508554,casetaSur:2206508555,quiosco:2206508556,caseta:2206508557,sinVolumen:2206508558}
const prediosTerpel=Object.values(terpel)
export const celdaTerpel='-28_22'
export const prediosAlcazar={'-27_21':[2206930434,2206930435,2206930436,2206930437],'-27_22':[2206934538,2206934539,2206934540,2206934541],
 '-26_21':[2207364666],'-26_22':[2207368724]}
export const prediosModelia={'-28_22':[2206508545,2206508546,2206508547,2206508548,2206508549,2206508550,2206508551,2206508552],
 '-28_23':[2206512664,2206512665,2206512666,2206512667,2206512668,2206512669,2206512670,2206512671,2206512672,2206512673,2206512674]}
export const prediosLantana={'-27_22':[2206934528],'-28_23':[2206512661,2206512662,2206512663],'-27_23':[2206938639,2206938640,2206938641]}
const conjuntos={alcazar:prediosAlcazar,modelia:prediosModelia,lantana:prediosLantana}
// Celda que dibuja y registra lo común de cada conjunto (rejas, portería,
// zonas comunes). Los edificios se dibujan en la celda de su predio.
export const celdaComun={alcazar:'-27_22',modelia:'-28_22',lantana:'-27_23'}
export const celdasConjuntos=[...new Set([celdaTerpel,...Object.values(conjuntos).flatMap(Object.keys)])]
export function conjuntoPredio(id,sector){
 for(const [nombre,lista] of Object.entries(conjuntos))if(lista[sector]?.includes(id))return nombre
 return null
}
export const sustituye=(id,sector)=>sector===celdaTerpel&&prediosTerpel.includes(id)||!!conjuntoPredio(id,sector)

// Linderos de OSM en el marco local: Alcázar de Modelia (way 42642711),
// Modelia Reservado (42723916) y Lantana Real (42723920).
export const linderos={
 alcazar:[[217.1,201.8],[218.1,103.1],[220.5,100.1],[223.5,98.8],[328.2,98.2],[333.9,100.4],[337.1,105],[337.1,199.1]],
 modelia:[[-14.2,554.2],[-26.3,513.1],[-29.9,466.2],[-26.9,458.6],[-20.6,452.3],[-8.2,448.2],[8.5,448.2],[89.8,449.1],[87.7,558]],
 lantana:[[87.7,558],[89.8,449.1],[181.2,449.6],[178.6,509],[177,558.9]]
}
// Tramos de reja: los vanos son las porterías. Alcázar abre en la carrera
// 81B, Modelia Reservado en la calle 19A
// y Lantana Real en la carrera 82.
export const rejas={
 alcazar:[[[337.1,115.8],[337.1,105],[333.9,100.4],[328.2,98.2],[223.5,98.8],[220.5,100.1],[218.1,103.1],[217.1,201.8],[337.1,199.1],[337.1,121.8]]],
 modelia:[[[55.6,448.7],[8.5,448.2],[-8.2,448.2],[-20.6,452.3],[-26.9,458.6],[-29.9,466.2],[-26.3,513.1],[-14.2,554.2],[87.7,558]],[[80.4,449],[89.8,449.1]]],
 lantana:[[[181.2,449.6],[179.6,486.6]],[[179.1,499.4],[178.6,509],[177,558.9],[87.7,558]],[[88.4,456.4],[91.8,456.4]],[[173.9,457.9],[180.9,457.9]]]
}

// ── Utilidades ─────────────────────────────────────────────────────────────
// Huella en el marco local con el interior a la derecha: la normal
// [-(dv),du]/l de cada arista mira hacia fuera, como en hayuelosBarrio.js.
function anillo(ring){
 const q=ring.map(([x,z])=>local(x,z))
 const area=q.reduce((s,a,i)=>s+a[0]*q[(i+1)%q.length][1]-a[1]*q[(i+1)%q.length][0],0)
 return area>0?q.reverse():q
}
function aristas(q){
 const r=[]
 for(let i=0;i<q.length;i++){
  const [u0,v0]=q[i],[u1,v1]=q[(i+1)%q.length],l=Math.hypot(u1-u0,v1-v0)
  if(l<.05)continue
  r.push({u0,v0,u1,v1,l,du:(u1-u0)/l,dv:(v1-v0)/l,normal:[-(v1-v0)/l,(u1-u0)/l]})
 }
 return r
}
const centro=q=>q.reduce((s,a)=>[s[0]+a[0]/q.length,s[1]+a[1]/q.length],[0,0])
const dentro=([u,v],q)=>{
 let s=false
 for(let i=0,j=q.length-1;i<q.length;j=i++){
  const [a,b]=q[i],[c,e]=q[j]
  if((b>v)!==(e>v)&&u<(c-a)*(v-b)/(e-b)+a)s=!s
 }
 return s
}
const aSegmento=([u,v],[a,b],[c,e])=>{
 const dx=c-a,dz=e-b,t=Math.max(0,Math.min(1,((u-a)*dx+(v-b)*dz)/(dx*dx+dz*dz||1)))
 return Math.hypot(u-a-t*dx,v-b-t*dz)
}
const aLindero=(p,q)=>Math.min(...q.map((a,i)=>aSegmento(p,a,q[(i+1)%q.length])))
// Retranqueo por arista: cada arista se desplaza hacia dentro su distancia y
// los vértices nuevos son los cruces de aristas consecutivas.
export function retranquear(q,dist){
 const e=q.map((a,i)=>{const b=q[(i+1)%q.length],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return {a,d:[(b[0]-a[0])/l,(b[1]-a[1])/l]}})
 return q.map((_,i)=>{
  const p=e[(i+q.length-1)%q.length],c=e[i],dp=dist[(i+q.length-1)%q.length],dc=dist[i]
  const np=[p.d[1],-p.d[0]],nc=[c.d[1],-c.d[0]]
  const A=[p.a[0]+np[0]*dp,p.a[1]+np[1]*dp],B=[c.a[0]+nc[0]*dc,c.a[1]+nc[1]*dc]
  const x=p.d[0]*c.d[1]-p.d[1]*c.d[0]
  if(Math.abs(x)<1e-6)return B
  const t=((B[0]-A[0])*c.d[1]-(B[1]-A[1])*c.d[0])/x
  return [A[0]+p.d[0]*t,A[1]+p.d[1]*t]
 })
}
// Vano con vidrio y, en detalle alto, dintel y alféizar claros.
function vano(k,n,a,b,y0,y1,normal,marco='#f1f0ea'){
 const [nu,nv]=normal,d=.05
 k.paño('glass','#4d6062',a[0]+nu*d,a[1]+nv*d,b[0]+nu*d,b[1]+nv*d,y0,y1,normal)
 if(n===2){
  const f=d+.02
  k.paño('solid',marco,a[0]+nu*f,a[1]+nv*f,b[0]+nu*f,b[1]+nv*f,y0-.08,y0,normal)
  k.paño('solid',marco,a[0]+nu*f,a[1]+nv*f,b[0]+nu*f,b[1]+nv*f,y1,y1+.08,normal)
 }
}
// Prisma apoyado en un segmento de fachada que sale prof metros por la normal.
function saliente(k,m,c,a,b,normal,prof,y0,y1,{tapa=true,fondo=false}={}){
 const [nu,nv]=normal,a2=[a[0]+nu*prof,a[1]+nv*prof],b2=[b[0]+nu*prof,b[1]+nv*prof]
 const lado=[b[0]-a[0],b[1]-a[1]],l=Math.hypot(...lado),s=[lado[0]/l,lado[1]/l]
 k.paño(m,c,a2[0],a2[1],b2[0],b2[1],y0,y1,normal)
 k.paño(m,c,a[0],a[1],a2[0],a2[1],y0,y1,[-s[0],-s[1]])
 k.paño(m,c,b2[0],b2[1],b[0],b[1],y0,y1,s)
 if(tapa)k.cara(m,c,[k.P(...a,y1),k.P(...b,y1),k.P(...b2,y1),k.P(...a2,y1)],null,[0,1,0])
 if(fondo)k.cara(m,c,[k.P(...a,y0),k.P(...b,y0),k.P(...b2,y0),k.P(...a2,y0)],null,[0,-1,0])
}
// Prisma vertical sobre un polígono cualquiera del marco local.
function prismaPoligono(k,m,c,q,y0,y1,{tapa=true,colorTapa=c,mTapa=m}={}){
 for(const e of aristas(q))k.paño(m,c,e.u0,e.v0,e.u1,e.v1,y0,y1,e.normal)
 if(tapa)k.losa(mTapa,colorTapa,q,y1)
}
// Rectángulo girado: centro, semiejes y ángulo en el marco local.
const rectangulo=(cu,cv,a,b,ang=0)=>{
 const c=Math.cos(ang),s=Math.sin(ang)
 return [[-a,-b],[a,-b],[a,b],[-a,b]].map(([x,y])=>[cu+x*c-y*s,cv+x*s+y*c])
}
// Reja negra de lanzas sobre sardinel de concreto, por una polilínea.
function* rejaLanzas(k,n,pts,{alto=2.2,base=.35,color='#1b1d1f',sardinel='#b9b5ac',pilar=null,lindero=null}={}){
 for(let i=1;i<pts.length;i++){
  const [a,b]=[pts[i-1],pts[i]],l=Math.hypot(b[0]-a[0],b[1]-a[1]),du=(b[0]-a[0])/l,dv=(b[1]-a[1])/l
  // Barandas y pilares miran hacia fuera del conjunto.
  let nn=[-dv,du]
  if(lindero&&dentro([(a[0]+b[0])/2+nn[0],(a[1]+b[1])/2+nn[1]],lindero))nn=[dv,-du]
  const tramo=n===2?6:n?12:30
  for(let t=0;t<l-.01;t+=tramo){
   const s0=t,s1=Math.min(l,t+tramo),p=s=>[a[0]+du*s,a[1]+dv*s]
   const y=Math.max(k.suelo(...p(s0)),k.suelo(...p(s1)))
   const [pa,pb]=[p(s0),p(s1)]
   // Pilares de ladrillo cada 3 m, en las mismas posiciones en todo nivel.
   if(pilar&&n)for(let s=Math.ceil(s0/3)*3;s<s1;s+=3){
    const c=p(s)
    saliente(k,'clay',pilar,[c[0]-nn[0]*.22-du*.22,c[1]-nn[1]*.22-dv*.22],[c[0]-nn[0]*.22+du*.22,c[1]-nn[1]*.22+dv*.22],nn,.44,'suelo',y+alto+.15)
   }
   k.paño(pilar?'clay':'cement',pilar||sardinel,pa[0],pa[1],pb[0],pb[1],'suelo',y+base,nn)
   if(n)k.paño(pilar?'clay':'cement',pilar||sardinel,pb[0],pb[1],pa[0],pa[1],'suelo',y+base,[-nn[0],-nn[1]])
   for(const h of [y+base+.1,y+alto-.1])k.paño('steel',color,pa[0],pa[1],pb[0],pb[1],h,h+.05,nn)
   if(n){
    const paso=n===2?.16:.6
    for(let s=s0+paso/2;s<s1;s+=paso){
     const [u,v]=p(s)
     k.cara('solid',color,[k.P(u-du*.012,v-dv*.012,y+base),k.P(u+du*.012,v+dv*.012,y+base),k.P(u+du*.012,v+dv*.012,y+alto),k.P(u-du*.012,v-dv*.012,y+alto)],null,[nn[0],0,nn[1]])
    }
   }
   yield
  }
 }
}
// Teselas de piso dentro de un polígono, siguiendo el relieve.
function* piso(k,n,q,m,c,paso,alto=.05){
 const us=q.map(p=>p[0]),vs=q.map(p=>p[1])
 let i=0
 for(let u=Math.min(...us);u<Math.max(...us);u+=paso)for(let v=Math.min(...vs);v<Math.max(...vs);v+=paso){
  if(![[u,v],[u+paso,v],[u+paso,v+paso],[u,v+paso]].every(p=>dentro(p,q)))continue
  k.losa(m,c,[[u,v],[u+paso,v],[u+paso,v+paso],[u,v+paso]],(a,b)=>k.suelo(a,b,alto))
  if(++i%100===0)yield
 }
 yield
}

// ── Estación Terpel ────────────────────────────────────────────────────────
// Imagen satelital a 70 m (vista cenital, georreferenciada con una
// coordenadas del mapa, error < 0,3 m) y fotos de calle de febrero de
// 2022 sobre la avenida Ciudad de Cali y de
// marzo de 2025 sobre la calle 19A: marquesina de 13,4 × 34 m en dos tramos, el norte
// blanco con franja roja y columnas grises, el sur azul con borde amarillo y
// columnas amarillas; tótem rojo de precios junto a la avenida; reja baja
// negra sobre el prado; caseta gris de persianas y quiosco con marquesina
// blanca y franja roja sobre la entrada al parqueo de Jumbo.
export const marquesinaTerpel=[-27.4,-14.1,373.4,407.8],corteMarquesina=390.4
export const alturaMarquesina=[4.9,5.9]
export const islasTerpel=[384.5,398.5],columnasIsla=[-24.2,-17.3]
export const totemTerpel=[-38.4,-37.8,373,374.4]
// Marquesina de la entrada al parqueo y casetas, medidas en la toma a 40 m.
// Se recorren con el mismo sentido que anillo(), así las normales de
// aristas() miran hacia fuera.
const exterior=q=>q.reduce((s,a,i)=>s+a[0]*q[(i+1)%q.length][1]-a[1]*q[(i+1)%q.length][0],0)>0?[...q].reverse():q
export const marquesinaEntrada=exterior([[-4,406.1],[7.2,403.9],[8.5,409.2],[-3.1,411.4]])
export const casetaGris=exterior([[-12.6,407.9],[-4.6,406.3],[-3.4,412.4],[-11.4,414]])
export const quiosco=[4.6,8,397,408.6],garita=[-3.4,-1.4,407.2,409.8]
// Reja baja del costado de la avenida Ciudad de Cali (borde del lote en OSM,
// way 1506412702), sin cerrar la entrada de vehículos del norte.
export const rejaTerpel=[[-48,380],[-45.3,400],[-43.6,406.5]]

function* estacionTerpel(k,n){
 const [u0,u1,v0,v1]=marquesinaTerpel,vm=corteMarquesina,y=k.suelo((u0+u1)/2,vm)
 const [hb,ht]=alturaMarquesina.map(h=>y+h)
 k.losa('cement','#bdbab3',[[u0-.6,v0-.6],[u1+.6,v0-.6],[u1+.6,v1+.6],[u0-.6,v1+.6]],(u,v)=>k.suelo(u,v,.04))
 for(const [i,vi] of islasTerpel.entries()){
  const norte=i===0,col=norte?'#d7d8d4':'#e8b81d'
  k.caja('cement','#c9c6bf',-24.8,vi-.65,-16.7,vi+.65,'suelo',y+.22)
  for(const u of [-22.4,-19.1]){
   k.caja('solid','#f2f2ef',u-.45,vi-.3,u+.45,vi+.3,y+.22,y+1.6)
   k.caja('solid',norte?'#c8202a':'#1c3f94',u-.47,vi-.32,u+.47,vi+.32,y+1.6,y+1.95)
   if(n)for(const [s,nn] of [[-1,N],[1,Sur]])k.paño('solid','#22272b',u-.25,vi+s*.31,u+.25,vi+s*.31,y+1.05,y+1.45,nn)
  }
  for(const u of columnasIsla)k.caja('solid',col,u-.22,vi-.22,u+.22,vi+.22,'suelo',hb,{tapa:false})
 }
 yield
 // Marquesina: plafón blanco, cubierta y faja de dos tramos.
 const losaPlana=(va,vb,h,c,lado)=>k.cara('solid',c,[k.P(u0,va,h),k.P(u1,va,h),k.P(u1,vb,h),k.P(u0,vb,h)],null,lado)
 losaPlana(v0,v1,hb,'#f4f4f1',[0,-1,0])
 losaPlana(v0,v1,ht,'#d9d9d6',[0,1,0])
 // Tramo norte: faja blanca con franja roja; tramo sur: faja azul con borde
 // amarillo. Las fajas de cada tramo son su cabecera y sus dos costados.
 for(const [fondo,franja,banda,fajas] of [
  ['#f3f3f0','#c62026',.55,[[u0,v0,u1,v0,N],[u0,vm,u0,v0,W],[u1,v0,u1,vm,E]]],
  ['#1c3f94','#f2c200',0,[[u1,v1,u0,v1,Sur],[u0,v1,u0,vm,W],[u1,vm,u1,v1,E]]]]){
  for(const [a,b,c,d,nn] of fajas){
   k.paño('solid',fondo,a,b,c,d,hb,ht,nn)
   const o=.03,[nu,nv]=nn
   if(banda)k.paño('solid',franja,a+nu*o,b+nv*o,c+nu*o,d+nv*o,hb+banda,hb+banda+.22,nn)
   else k.paño('solid',franja,a+nu*o,b+nv*o,c+nu*o,d+nv*o,hb,hb+.18,nn)
  }
 }
 // Logotipo de vanti en la faja azul hacia la avenida, junto al tramo blanco
 // (foto Ak8, feb. 2022, rumbo 115).
 k.rotulo('vanti',u0-.04,vm+2.6,-1,0,hb+.2,Math.min(.62,ht-hb-.26))
 if(n)for(let v=v0+1.2;v<v1;v+=n===2?3.4:6.8)k.cara('warm','#ffffff',[k.P(u0+1.5,v,hb-.02),k.P(u1-1.5,v,hb-.02),k.P(u1-1.5,v+.35,hb-.02),k.P(u0+1.5,v+.35,hb-.02)],null,[0,-1,0])
 yield
 // Tótem rojo de precios con discos de colores y el nombre en blanco.
 const [ta,tb,tc,td]=totemTerpel,yt=k.suelo((ta+tb)/2,(tc+td)/2)
 k.caja('cement','#a7a49d',ta-.2,tc-.2,tb+.2,td+.2,'suelo',yt+.4)
 // Tótem (foto Ak8, feb. 2022, rumbo 75), de arriba abajo: panel verde con el
 // disco de Jumbo, panel rojo con el de easy, panel rojo anaranjado con el sol
 // de Terpel (anillos amarillos y naranjas en espiral) y el nombre inclinado,
 // panel azul de vanti y precios en azul oscuro. Postes rojos a los lados.
 k.caja('solid','#b51f2a',ta,tc,tb,td,yt+.4,yt+8.2)
 const vc=(tc+td)/2,sol=(uu,nn,yc,R)=>{
  const anillos=n===2?5:3,sectores=n===2?12:8
  for(let i=0;i<anillos;i++){
   const r0=R*i/anillos,r1=R*(i+1)/anillos,o=uu+nn[0]*(.012+.003*i)
   for(let j=0;j<sectores;j++){
    const a0=(j+i*.35)*2*Math.PI/sectores,a1=(j+1+i*.35)*2*Math.PI/sectores
    const c=(i+j)%2?'#f7c21b':'#ef7a12',p=(a,r)=>k.P(o,vc+Math.cos(a)*r,yc+Math.sin(a)*r)
    k.cara('solid',c,i?[p(a0,r0),p(a1,r0),p(a1,r1),p(a0,r1)]:[k.P(o,vc,yc),p(a0,r1),p(a1,r1)],null,[nn[0],0,nn[1]])
   }
  }
 }
 for(const [uu,nn] of [[ta-.03,W],[tb+.03,E]]){
  k.paño('solid','#6cb33f',uu,tc+.05,uu,td-.05,yt+6.6,yt+8.2,nn)
  k.paño('solid','#e2231a',uu,tc+.05,uu,td-.05,yt+5.4,yt+6.6,nn)
  k.paño('solid','#e0451b',uu,tc+.05,uu,td-.05,yt+3.85,yt+5.4,nn)
  k.paño('solid','#1f2b55',uu,tc+.05,uu,td-.05,yt+3.3,yt+3.85,nn)
  k.paño('solid','#18213f',uu,tc+.05,uu,td-.05,yt+1.1,yt+3.3,nn)
 }
 for(const [uu,nn] of [[ta-.06,W],[tb+.06,E]]){
  k.rotulo('jumbo',uu,vc,nn[0],nn[1],yt+6.85,1.15)
  k.rotulo('easy',uu,vc,nn[0],nn[1],yt+5.45,1.1)
  if(n)sol(uu,nn,yt+4.82,.46);else k.paño('solid','#f39200',uu,vc-.4,uu,vc+.4,yt+4.4,yt+5.25,nn)
  k.rotulo('terpel',uu,vc,nn[0],nn[1],yt+3.92,.3)
  k.rotulo('vanti',uu,vc,nn[0],nn[1],yt+3.36,.44)
  // Precios: rótulo azul a un lado y cifras blancas sobre azul oscuro.
  if(n)for(let h=1.3;h<3.2;h+=.5){
   k.paño('solid','#2c4da0',uu+nn[0]*.02,tc+.12,uu+nn[0]*.02,tc+.6,yt+h,yt+h+.4,nn)
   if(n===2)for(let j=0;j<4;j++){const v=tc+.68+j*.17;k.paño('solid','#eef0f4',uu+nn[0]*.02,v,uu+nn[0]*.02,v+.11,yt+h+.06,yt+h+.34,nn)}
  }
 }
 yield
 // Reja baja negra del prado junto a la avenida.
 yield* rejaLanzas(k,n,rejaTerpel,{alto:1.15,base:.12})
 // Caseta gris de persianas: paneles lisos y cubierta con tanques blancos.
 const yc=k.suelo(...centro(casetaGris))
 prismaPoligono(k,'solid','#a9b0b4',casetaGris,'suelo',yc+3.6,{colorTapa:'#8d9296'})
 // Las persianas dan a la calle 19A: la arista cuya normal mira más a +v.
 const sur=aristas(casetaGris).reduce((m,e)=>e.normal[1]>m.normal[1]?e:m)
 for(const t of [.15,.55]){
  const a=[sur.u0+sur.du*sur.l*t,sur.v0+sur.dv*sur.l*t],b=[a[0]+sur.du*2.6,a[1]+sur.dv*2.6],o=.04
  k.paño('steel','#c3c8ca',a[0]+sur.normal[0]*o,a[1]+sur.normal[1]*o,b[0]+sur.normal[0]*o,b[1]+sur.normal[1]*o,'suelo',yc+2.6,sur.normal)
  if(n===2)for(let h=.3;h<2.6;h+=.3)k.paño('solid','#9aa0a3',a[0]+sur.normal[0]*.06,a[1]+sur.normal[1]*.06,b[0]+sur.normal[0]*.06,b[1]+sur.normal[1]*.06,yc+h,yc+h+.03,sur.normal)
 }
 if(n){
  const [cu,cv]=centro(casetaGris)
  for(const [du,dv] of [[-2,-1],[0,1],[2,-.5]])k.caja('solid','#f1f1ee',cu+du-.55,cv+dv-.55,cu+du+.55,cv+dv+.55,yc+3.6,yc+4.6)
 }
 yield
 // Entrada al parqueo de Jumbo: marquesina blanca con franja roja sobre la
 // vía de servicio, garita al oriente de la caseta y quiosco gris al otro lado.
 const ye=k.suelo(...centro(marquesinaEntrada)),eb=ye+4.3,et=ye+5.1
 const q=marquesinaEntrada
 k.cara('solid','#eeeeea',q.map(p=>k.P(...p,eb)),null,[0,-1,0])
 k.cara('cement','#a3a6a7',q.map(p=>k.P(...p,et)),null,[0,1,0])
 for(const e of aristas(q)){
  k.paño('solid','#f4f4f1',e.u0,e.v0,e.u1,e.v1,eb,et,e.normal)
  k.paño('solid','#c62026',e.u0+e.normal[0]*.03,e.v0+e.normal[1]*.03,e.u1+e.normal[0]*.03,e.v1+e.normal[1]*.03,eb+.12,eb+.3,e.normal)
 }
 const [ga,gb,gc,gd]=garita
 k.caja('solid','#9da4a8',ga,gc,gb,gd,'suelo',ye+2.5)
 vano(k,n,[ga+.3,gd],[gb-.3,gd],ye+1.1,ye+2.1,Sur)
 k.caja('steel','#9da4a8',ga+.8,gc+.6,ga+1.1,gc+.9,ye+2.5,eb,{tapa:false})
 const [qa,qb,qc,qd]=quiosco
 k.caja('solid','#a9b0b4',qa,qc,qb,qd,'suelo',ye+2.8)
 if(n)for(let v=qc+1;v<qd-1.5;v+=n===2?2.4:4.8)vano(k,n,[qa,v],[qa,v+1.6],ye+1,ye+2.2,W)
 k.caja('steel','#9da4a8',qb-.6,qd-1.1,qb-.3,qd-.8,ye+2.8,eb,{tapa:false})
 // Talanquera roja y blanca junto a la garita.
 k.caja('solid','#e9e9e6',gb,gd-.12,gb+3.3,gd+.02,ye+.95,ye+1.07)
 if(n)for(let u=gb+.3;u<gb+3.2;u+=.7)k.caja('solid','#c4262e',u,gd-.13,u+.35,gd+.03,ye+.96,ye+1.06,{tapa:false})
 yield
}
// Colisiones de la estación: la marquesina deja pasar por debajo; chocan
// columnas, islas, tótem, casetas y quiosco. La caseta del sur y el volumen
// inexistente quedan sin colisión propia.
export function huellasHayuelos(id,ring){
 if(!prediosTerpel.includes(id))return undefined
 const r=(a,b,c,d)=>[[a,c],[b,c],[b,d],[a,d]].map(p=>L(...p))
 if(id===terpel.marquesina){
  const lista=[]
  for(const vi of islasTerpel)lista.push(r(-24.8,-16.7,vi-.65,vi+.65))
  lista.push(r(...totemTerpel))
  return lista
 }
 if(id===terpel.caseta)return [casetaGris.map(p=>L(...p))]
 if(id===terpel.quiosco)return [r(...quiosco),r(...garita)]
 return []
}

// ── Alcázar de Modelia ────────────────────────────────────────────────────
// Fotos de calle de marzo de 2025 desde la carrera 82 (2098 Cra. 82), la calle
// 21 y la carrera 81B (19b75 y 19b80): hileras de casas de tres pisos en ladrillo,
// cuerpos salientes alternos con remate escalonado, franjas ocres bajo las
// ventanas del segundo piso y bajo la cornisa crema, ventanas de marco blanco
// y antejardín cerrado con muro de ladrillo, pilares y reja negra. Satélite:
// cubiertas planas grises con tanques blancos.
// La textura común de ladrillo oscurece mucho el tono: se aclara la base
// para acercarse al naranja de fotos de calle.
// Ladrillo con la textura 'clay' y tintes claros: la de 'brick' oscurece mucho
// y en foto (mar. 2025) el ladrillo de los tres conjuntos es naranja claro.
// Alcázar: en foto desde la carrera 82 (2098 Cra. 82, nublado) el ladrillo es
// salmón apagado, cerca de rgb(176,100,78); con #efb08c el juego daba al sol
// rgb(175,89,55), más naranja y saturado, y en sombra un pardo rojizo. El
// tinte rosado lleva el sol a rgb(183,109,77) y aclara la sombra; la textura
// limita el ajuste.
const ladrilloAlcazar='#ffd4c6',ocre='#ddb65e',crema='#f2e7c9'
const hpA=2.75,HA=3*hpA+.35
// Frente de una casa entre a y b: los cuerpos pares salen 0,3 m con remate
// alto y cornisa crema; los impares llevan las dos franjas ocres.
function fachadaCasa(k,n,a,b,normal,y0,j){
 const [nu,nv]=normal,w=Math.hypot(b[0]-a[0],b[1]-a[1]),du=(b[0]-a[0])/w,dv=(b[1]-a[1])/w
 const sal=j%2===0,o=sal?.3:0,q2=t=>[a[0]+du*t+nu*o,a[1]+dv*t+nv*o],f=(p,d)=>[p[0]+nu*d,p[1]+nv*d]
 k.paño('clay',ladrilloAlcazar,...a,...b,'suelo',y0+HA,normal)
 if(sal){
  saliente(k,'clay',ladrilloAlcazar,[a[0]+du*.1,a[1]+dv*.1],[b[0]-du*.1,b[1]-dv*.1],normal,.3,'suelo',y0+HA+.45)
  k.paño('solid',crema,...f(q2(.05),.06),...f(q2(w-.05),.06),y0+HA+.3,y0+HA+.55,normal)
 }else{
  k.paño('solid',crema,...f(a,.08),...f(b,.08),y0+HA-.05,y0+HA+.25,normal)
  if(n)for(const [ya,yb] of [[hpA+.05,hpA+.85],[HA-.75,HA-.08]])k.paño('solid',ocre,...f(q2(0),.03),...f(q2(w),.03),y0+ya,y0+yb,normal)
 }
 if(n&&w>4.6){
  for(let piso=1;piso<3;piso++)for(const [s,e] of [[.8,2.2],[w-2.2,w-.8]])vano(k,n,q2(s),q2(e),y0+piso*hpA+.95,y0+piso*hpA+2.2,normal)
  vano(k,n,q2(w-2.4),q2(w-1),y0+.9,y0+2.1,normal)
  const [da,db]=[q2(.9),q2(1.9)]
  k.paño('solid','#f4f3ee',...f(da,.05),...f(db,.05),'suelo',y0+2.15,normal)
 }
}
// Culata de ladrillo con una ventana por piso.
function culata(k,n,a,b,normal,y0){
 const [nu,nv]=normal,w=Math.hypot(b[0]-a[0],b[1]-a[1]),m=t=>[a[0]+(b[0]-a[0])*t/w,a[1]+(b[1]-a[1])*t/w]
 k.paño('clay',ladrilloAlcazar,...a,...b,'suelo',y0+HA,normal)
 k.paño('solid',crema,a[0]+nu*.08,a[1]+nv*.08,b[0]+nu*.08,b[1]+nv*.08,y0+HA-.05,y0+HA+.25,normal)
 if(n&&w>2.5)for(let piso=0;piso<3;piso++)vano(k,n,m(w/2-.6),m(w/2+.6),y0+piso*hpA+.95,y0+piso*hpA+2.15,normal)
}
const tanque=(k,u,v,y)=>k.caja('solid','#f2f2ee',u-.55,v-.55,u+.55,v+.55,y,y+1.2)
function* hileraAlcazar(k,n,q0,yMax){
 // Hacia la calle el antejardín ocupa 2,6 m del predio.
 const q=retranquear(q0,q0.map((a,i)=>{const b=q0[(i+1)%q0.length];return aLindero(a,linderos.alcazar)<1.6&&aLindero(b,linderos.alcazar)<1.6?2.6:0}))
 if(q.length!==4){
  // Hilera en L: una sola cota, la más alta de la huella.
  for(const e of aristas(q)){
   const p=t=>[e.u0+e.du*t,e.v0+e.dv*t]
   if(e.l>9){
    const c=Math.max(1,Math.round(e.l/5.8)),w=e.l/c
    for(let j=0;j<c;j++){fachadaCasa(k,n,p(j*w),p((j+1)*w),e.normal,yMax,j);if(j%2===1)yield}
   }else culata(k,n,p(0),p(e.l),e.normal,yMax)
   yield
  }
  k.losa('cement','#a9a7a2',q,yMax+HA)
  if(n){
   const largo=aristas(q).reduce((m,e)=>e.l>m.l?e:m),[cu,cv]=centro(q)
   for(let s=-largo.l/2+2.9;s<largo.l/2-2;s+=5.8){
    const u=cu+largo.du*s-largo.normal[0]*1.6,v=cv+largo.dv*s-largo.normal[1]*1.6
    if(dentro([u,v],q))tanque(k,u,v,yMax+HA)
   }
  }
  yield
  return
 }
 // Hilera rectangular: cada casa se apoya en su propio terreno, de modo que
 // la hilera se escalona donde el relieve sube.
 const lado=i=>Math.hypot(q[(i+1)%4][0]-q[i][0],q[(i+1)%4][1]-q[i][1])
 const i0=lado(0)>=lado(1)?0:1,A0=q[i0],A1=q[(i0+1)%4],B1=q[(i0+2)%4],B0=q[(i0+3)%4]
 const c=Math.max(1,Math.round(lado(i0)/5.8)),mezcla=(p,r,t)=>[p[0]+(r[0]-p[0])*t,p[1]+(r[1]-p[1])*t]
 for(let j=0;j<c;j++){
  const casa=[mezcla(A0,A1,j/c),mezcla(A0,A1,(j+1)/c),mezcla(B0,B1,(j+1)/c),mezcla(B0,B1,j/c)]
  const y0=Math.max(...casa.map(a=>k.suelo(...a)))
  for(const [i,e] of aristas(casa).entries()){
   const a=[e.u0,e.v0],b=[e.u1,e.v1]
   if(i===0||i===2)fachadaCasa(k,n,a,b,e.normal,y0,j)
   else if(i===1&&j===c-1||i===3&&j===0)culata(k,n,a,b,e.normal,y0)
   else k.paño('clay',ladrilloAlcazar,...a,...b,'suelo',y0+HA,e.normal)
  }
  k.losa('cement','#a9a7a2',casa,y0+HA)
  if(n){const [cu,cv]=centro(casa);tanque(k,cu,cv,y0+HA)}
  yield
 }
}
// Portería peatonal sobre la carrera 81B: vano vidriado entre pilares de
// ladrillo, rampa y dos escalones, y placa con el nombre en el pilar sur.
export const porteriaAlcazar=[337.1,115.8,121.8]
function* comunAlcazar(k,n){
 yield* piso(k,n,linderos.alcazar,'cement','#c2bbb0',n===2?4:8)
 yield* rejaLanzas(k,n,rejas.alcazar[0],{alto:2.2,base:.6,pilar:ladrilloAlcazar,lindero:linderos.alcazar})
 const [u,va,vb]=porteriaAlcazar,y=k.suelo(u,(va+vb)/2)
 k.caja('clay',ladrilloAlcazar,u-.5,va-3,u+.6,va,'suelo',y+3.2)
 k.caja('clay',ladrilloAlcazar,u-.5,vb,u+.6,vb+.6,'suelo',y+3.2)
 k.caja('solid',crema,u-.6,va-3.1,u+.7,vb+.7,y+3.2,y+3.45)
 k.paño('glass','#5d7072',u,va,u,vb,'suelo',y+2.5,E)
 k.paño('solid','#2d3134',u+.02,va,u+.02,vb,y+2.5,y+3.2,E)
 for(let i=0;i<2;i++)k.caja('cement','#bdb8ae',u-4+i*.4,va,u,vb,'suelo',y+.17*(2-i))
 k.rotulo('alcazar',u+.66,va-1.5,1,0,y+1.7,.62)
 yield
}

// ── Modelia Reservado ─────────────────────────────────────────────────────
// Fotos de calle de marzo de 2025 sobre la calle 19A (8279 Cl 19A): bloques de seis pisos en ladrillo con antepechos
// verde oliva bajo las ventanas de marco blanco, reja negra de lanzas sobre
// sardinel con seto, y portería con cubierta plana gris oscura, garita
// vidriada y portón corredizo. Satélite: cubiertas grises inclinadas, plaza
// interior de adoquín salmón con un salón comunal y una pérgola vidriada.
const ladrilloModelia='#eaa984',verde='#5d7042'
function* bloqueModelia(k,n,q,y0,pisos){
 const hp=2.6,H=pisos*hp+.5
 for(const e of aristas(q)){
  const {u0,v0,du,dv,l,normal}=e,[nu,nv]=normal,p=t=>[u0+du*t,v0+dv*t]
  k.paño('clay',ladrilloModelia,e.u0,e.v0,e.u1,e.v1,'suelo',y0+H,normal)
  k.paño('solid','#e7e3da',u0+nu*.06,v0+nv*.06,e.u1+nu*.06,e.v1+nv*.06,y0+H-.3,y0+H+.15,normal)
  if(n&&l>2.6){
   const c=Math.floor((l-.4)/2.9),t0=(l-c*2.9)/2
   for(let p_=0;p_<pisos;p_++){
    const y=y0+p_*hp
    for(let j=0;j<c;j++){
     const a=t0+j*2.9+.7,b=a+1.5
     vano(k,n,p(a),p(b),y+1,y+2.25,normal)
     if(p_>0||n===2){const [x0,z0]=p(a),[x1,z1]=p(b);k.paño('solid',verde,x0+nu*.04,z0+nv*.04,x1+nu*.04,z1+nv*.04,y+.15,y+.92,normal)}
    }
    if(p_%2===1)yield
   }
  }
 }
 // Cubierta: dos aguas bajas sobre los bloques rectangulares.
 if(q.length===4){
  const es=aristas(q),largo=es[0].l>=es[1].l?0:1,a=q[largo],b=q[largo+1],c=q[(largo+2)%4],d=q[(largo+3)%4]
  const m1=[(a[0]+d[0])/2,(a[1]+d[1])/2],m2=[(b[0]+c[0])/2,(b[1]+c[1])/2],yc=y0+H+1.3
  k.cara('solid','#686c6f',[k.P(...a,y0+H),k.P(...b,y0+H),k.P(...m2,yc),k.P(...m1,yc)],null,[0,1,0])
  k.cara('solid','#5f6366',[k.P(...c,y0+H),k.P(...d,y0+H),k.P(...m1,yc),k.P(...m2,yc)],null,[0,1,0])
  k.cara('clay',ladrilloModelia,[k.P(...b,y0+H),k.P(...c,y0+H),k.P(...m2,yc)],null,[b[0]-a[0],0,b[1]-a[1]])
  k.cara('clay',ladrilloModelia,[k.P(...d,y0+H),k.P(...a,y0+H),k.P(...m1,yc)],null,[a[0]-b[0],0,a[1]-b[1]])
 }else k.losa('cement','#6f7275',q,y0+H)
 yield
}
export const porteriaModelia={cubierta:[55.5,80.5,449,456.6],garita:[57,63.4,451.2,456.2],pilar:[63.6,65.2,449,450.8],porton:[66,79.6,449.2]}
export const salonModelia=[37.5,47.5,489.5,499.5],pergolaModelia=[38,48,506,516],plazaModelia=[[36.6,476],[64.8,476],[64.8,538.5],[36.6,538.5]]
function* comunModelia(k,n){
 yield* piso(k,n,plazaModelia,'pavers','#d6b7ae',n===2?4:8,cotaComun)
 for(const t of rejas.modelia)yield* rejaLanzas(k,n,t,{lindero:linderos.modelia})
 // Portería de la calle 19A.
 const {cubierta:[a,b,c,d],garita:[ga,gb,gc,gd],pilar:[pa,pb,pc,pd],porton:[ta,tb,tv]}=porteriaModelia,y=k.suelo((a+b)/2,(c+d)/2)
 k.caja('solid','#2b2d2f',a,c,b,d,y+3.2,y+3.75,{fondo:true})
 for(const [u,v] of [[a+.3,c+.3],[b-.3,c+.3],[a+.3,d-.3],[b-.3,d-.3]])k.caja('solid','#2b2d2f',u-.15,v-.15,u+.15,v+.15,'suelo',y+3.2,{tapa:false})
 k.caja('clay',ladrilloModelia,ga,gc,gb,gd,'suelo',y+1)
 k.caja('glass','#5b6f71',ga+.05,gc+.05,gb-.05,gd-.05,y+1,y+3.2,{tapa:false})
 k.caja('clay',ladrilloModelia,pa,pc,pb,pd,'suelo',y+3.2)
 k.paño('solid','#3a3d40',ta,tv,tb,tv,'suelo',y+2.2,N)
 if(n)for(let u=ta+.4;u<tb;u+=n===2?.5:1.5)k.paño('solid','#2a2c2e',u,tv-.02,u+.06,tv-.02,y+.1,y+2.15,N)
 if(n===2)k.cara('warm','#ffffff',[k.P(a+2,c+2,y+3.18),k.P(b-2,c+2,y+3.18),k.P(b-2,c+2.4,y+3.18),k.P(a+2,c+2.4,y+3.18)],null,[0,-1,0])
 yield
 // Salón comunal con cubierta piramidal oscura y pérgola vidriada.
 const [sa,sb,sc,sd]=salonModelia,ys=k.suelo((sa+sb)/2,(sc+sd)/2),hs=6.2
 k.caja('clay',ladrilloModelia,sa,sc,sb,sd,'suelo',ys+hs,{tapa:false})
 if(n)for(const [u0,v0,u1,v1,nn] of [[sa,sd,sb,sd,Sur],[sb,sc,sa,sc,N]])for(const h of [1,4])vano(k,n,[u0+(u1-u0)*.15,v0],[u0+(u1-u0)*.85,v1],ys+h,ys+h+1.5,nn)
 const cs=[(sa+sb)/2,(sc+sd)/2],yr=ys+hs+2.2
 for(const [p0,p1] of [[[sa,sc],[sb,sc]],[[sb,sc],[sb,sd]],[[sb,sd],[sa,sd]],[[sa,sd],[sa,sc]]])
  k.cara('solid','#3a3c3e',[k.P(...p0,ys+hs),k.P(...p1,ys+hs),k.P(...cs,yr)],null,[(p0[0]+p1[0])/2-cs[0],1,(p0[1]+p1[1])/2-cs[1]])
 const [pa2,pb2,pc2,pd2]=pergolaModelia,yp=k.suelo((pa2+pb2)/2,(pc2+pd2)/2)
 for(const [u,v] of [[pa2,pc2],[pb2,pc2],[pa2,pd2],[pb2,pd2],[(pa2+pb2)/2,pc2],[(pa2+pb2)/2,pd2]])k.caja('steel','#7d8386',u-.12,v-.12,u+.12,v+.12,'suelo',yp+3.6,{tapa:false})
 k.caja('glass','#a9c0c2',pa2,pc2,pb2,pd2,yp+3.6,yp+3.75,{fondo:true})
 if(n)for(let u=pa2;u<=pb2+.01;u+=n===2?1:2.5)k.caja('steel','#7d8386',u-.06,pc2,u+.06,pd2,yp+3.75,yp+3.9,{tapa:false})
 yield
}

// ── Lantana Real ──────────────────────────────────────────────────────────
// Fotos de calle de marzo de 2025 sobre la calle 19A (8213 Cl 19A) y de septiembre de 2025 al final de la carrera 82
// (172 Cra. 82): torres de ocho pisos en ladrillo con columnas de balcones de
// baranda negra, locales con avisos en el primer piso de la barra de la
// calle 19A frente a una plazoleta de adoquín con jardineras, portería baja
// de ladrillo con cubierta plana oscura. Satélite: salón comunal de cubierta
// roja y una cancha azul en el patio.
const ladrilloLantana='#eeae88'
const avisos=['#c62828','#f4f4f0','#1f2a44','#2e7d32','#f2b705','#e8e1d0']
function* bloqueLantana(k,n,q,y0,pisosCatastro,comercial){
 // En la barra comercial el primer piso del catastro es el de los locales.
 const hp=2.6,base=comercial?3.4:0,pisos=comercial?pisosCatastro-1:pisosCatastro,H=base+pisos*hp+.6
 for(const [i,e] of aristas(q).entries()){
  const {u0,v0,du,dv,l,normal}=e,[nu,nv]=normal,p=t=>[u0+du*t,v0+dv*t]
  // Los locales dan a la calle 19A, en la cara norte de la barra.
  // La cara norte del catastro está partida en tramos cortos: todos llevan local.
  const tienda=comercial&&nv<-.9&&l>1.5
  k.paño('clay',ladrilloLantana,e.u0,e.v0,e.u1,e.v1,tienda?y0+base:'suelo',y0+H,normal)
  if(tienda){
   k.paño('glass','#3e4c4f',e.u0,e.v0,e.u1,e.v1,'suelo',y0+base-.6,normal)
   const c=Math.max(1,Math.round(l/5.6)),w=l/c
   for(let j=0;j<c;j++){
    const [x0,z0]=p(j*w+.15),[x1,z1]=p(j*w+w-.15)
    k.paño('solid',avisos[(j*7+i)%avisos.length],x0+nu*.08,z0+nv*.08,x1+nu*.08,z1+nv*.08,y0+base-.6,y0+base,normal)
    if(n)k.paño('solid','#cfcbc2',x1+nu*.02,z1+nv*.02,x1+du*.3+nu*.02,z1+dv*.3+nv*.02,'suelo',y0+base-.6,normal)
   }
   yield
  }
  k.paño('solid','#ebe7de',u0+nu*.06,v0+nv*.06,e.u1+nu*.06,e.v1+nv*.06,y0+H-.25,y0+H+.15,normal)
  if(n&&l>2.6){
   const c=Math.floor((l-.4)/2.8),t0=(l-c*2.8)/2
   for(let p_=0;p_<pisos;p_++){
    const y=y0+base+p_*hp
    for(let j=0;j<c;j++){
     const a=t0+j*2.8+.6,b=a+1.6,balcon=l>15&&j%3===1&&(p_>0||!comercial)
     vano(k,n,p(a),p(b),balcon?y+.1:y+1,y+2.25,normal)
     if(balcon&&p_>0){
      saliente(k,'cement','#cfcac0',p(a-.5),p(b+.5),normal,1.1,y-.05,y+.1,{fondo:true})
      const [x0,z0]=p(a-.5),[x1,z1]=p(b+.5)
      k.paño('steel','#1d1f20',x0+nu*1.1,z0+nv*1.1,x1+nu*1.1,z1+nv*1.1,y+.1,y+1.05,normal)
     }
    }
    yield
   }
  }
  yield
 }
 k.losa('cement','#8e8c87',q,y0+H)
 if(n){const [cu,cv]=centro(q);if(dentro([cu,cv],q))k.caja('cement','#b5b1a8',cu-2,cv-1.5,cu+2,cv+1.5,y0+H,y0+H+2.4)}
 yield
}
export const porteriaLantana={cuerpo:[175.6,179.4,489.6,496],cubierta:[174.6,181.4,486.6,499.4],porton:[[181.1,486.8,489.4],[181.1,496.4,499.2]]}
export const salonLantana=[111.8,119.7,475.5,486.6],canchaLantana=[121,133.5,483,492]
export const jardinerasLantana=[100,115,130,145,160].map(u=>[u-1.8,u+1.8,450.9,452.1])
function* comunLantana(k,n){
 for(const t of rejas.lantana)yield* rejaLanzas(k,n,t,{lindero:linderos.lantana})
 const {cuerpo:[a,b,c,d],cubierta:[ca,cb,cc,cd],porton}=porteriaLantana,y=k.suelo((a+b)/2,(c+d)/2)
 k.caja('clay',ladrilloLantana,a,c,b,d,'suelo',y+3)
 vano(k,n,[b,c+1],[b,d-1],y+1.1,y+2.4,E)
 k.caja('solid','#2e3032',ca,cc,cb,cd,y+3.1,y+3.6,{fondo:true})
 for(const [u,va,vb] of porton){
  k.paño('steel','#25282a',u,va,u,vb,'suelo',y+2.1,E)
  if(n)for(let v=va+.2;v<vb;v+=n===2?.25:.8)k.paño('solid','#1b1d1f',u+.02,v,u+.02,v+.04,y+.1,y+2.05,E)
 }
 yield
 // Plazoleta de los locales: jardineras bajas de ladrillo con seto.
 for(const [ja,jb,jc,jd] of jardinerasLantana){
  k.caja('clay',ladrilloLantana,ja,jc,jb,jd,'suelo',k.suelo(ja,jc,.55))
  k.caja('solid','#4f7a37',ja+.1,jc+.1,jb-.1,jd-.1,k.suelo(ja,jc,.55),k.suelo(ja,jc,.95))
 }
 // Salón comunal de cubierta roja y cancha azul con malla verde.
 const [sa,sb,sc,sd]=salonLantana,ys=k.suelo((sa+sb)/2,(sc+sd)/2)
 k.caja('clay',ladrilloLantana,sa,sc,sb,sd,'suelo',ys+3.3,{tapa:false})
 if(n)vano(k,n,[sb,sc+2],[sb,sd-2],ys+1,ys+2.4,E)
 const cu=(sa+sb)/2,yr=ys+5
 for(const [x,s] of [[sa-.3,-1],[sb+.3,1]])k.cara('clay','#a4493a',[k.P(x,sc-.3,ys+3.3),k.P(x,sd+.3,ys+3.3),k.P(cu,sd+.3,yr),k.P(cu,sc-.3,yr)],null,[s*.6,1,0])
 for(const [v,s] of [[sc,-1],[sd,1]])k.cara('clay',ladrilloLantana,[k.P(sa,v,ys+3.3),k.P(sb,v,ys+3.3),k.P(cu,v,yr)],null,[0,0,s])
 const [ka,kb,kc,kd]=canchaLantana
 k.losa('paint','#3f6fb6',[[ka,kc],[kb,kc],[kb,kd],[ka,kd]],(u,v)=>k.suelo(u,v,cotaComun+.01))
 if(n){
  for(const [x0,z0,x1,z1] of [[ka+.5,kc+.5,kb-.5,kc+.6],[ka+.5,kd-.6,kb-.5,kd-.5],[ka+.5,kc+.5,ka+.6,kd-.5],[kb-.6,kc+.5,kb-.5,kd-.5],[(ka+kb)/2-.05,kc+.5,(ka+kb)/2+.05,kd-.5]])
   k.losa('paint','#f4f4f0',[[x0,z0],[x1,z0],[x1,z1],[x0,z1]],(u,v)=>k.suelo(u,v,cotaComun+.03))
  for(const [x0,z0,x1,z1,nn] of [[ka,kc,kb,kc,N],[kb,kd,ka,kd,Sur],[ka,kd,ka,kc,W],[kb,kc,kb,kd,E]]){
   k.paño('steel','#3f7a45',x0,z0,x1,z1,k.suelo(x0,z0,2.6),k.suelo(x0,z0,2.7),nn)
   for(let t=0;t<=1;t+=.25)k.caja('steel','#3f7a45',x0+(x1-x0)*t-.05,z0+(z1-z0)*t-.05,x0+(x1-x0)*t+.05,z0+(z1-z0)*t+.05,'suelo',k.suelo(x0,z0,2.7),{tapa:false})
  }
 }
 yield
}

// ── Parqueos interiores de Modelia Reservado y Lantana Real ───────────────
// Digitalizados sobre la imagen satelital (imágenes 2026 de Airbus y Maxar, a
// 90 y 150 m) con la superposición del especialista: huellas del catastro y
// linderos de OSM en el marco local, escala de la barra de Maps. Los techos
// altos se ven corridos por la inclinación de la toma; se midió lo que está a
// ras de suelo: autos, asfalto y bordes de las zonas verdes.
// Modelia: calle de asfalto que entra por detrás de la portería de la calle
// 19A, al oriente del bloque 2206508551, y baja junto al lindero con Lantana
// (sin reja entre los dos conjuntos) con una hilera de cajones en batería
// contra los bloques 2206512670 y 2206512672 y el pasillo hacia el bloque
// 2206512661 de Lantana. Autos vistos en 13 cajones. El tramo bajo la cubierta
// de la portería no se ve (techo y portón cerrado en foto de marzo de 2025) y
// conserva su suelo.
// Lantana: bahía de asfalto al norte del bloque 2206938662, entre la cancha y
// el bloque: dos autos en línea junto a la cancha y dos en batería al oriente.
// Asfalto y cajones son rectángulos [u0,u1,v0,v1]; en todos el auto va a lo
// largo de u, en batería salvo los marcados 'línea'. autos: índice del cajón
// ocupado y color observado (blanco, rojo, gris o negro).
export const parqueos={
 modelia:{
  asfalto:[[81.4,90.3,457.4,474.6],[82.9,90.3,474.6,553]],
  cajones:Array.from({length:30},(_,k)=>[82.9,87.7,478+k*2.5,480.5+k*2.5]),
  autos:{1:'#d3d4d0',2:'#d3d4d0',3:'#d3d4d0',5:'#8f2427',7:'#8f2427',10:'#d3d4d0',14:'#d3d4d0',17:'#d3d4d0',19:'#4c5155',22:'#d3d4d0',24:'#3d4246',27:'#d3d4d0',28:'#b9bcbd'}
 },
 lantana:{
  asfalto:[[119.5,146.5,498,509.3]],
  cajones:[[122.5,127.7,498.4,500.8,'línea'],[127.7,132.9,498.4,500.8,'línea'],[138.5,143.5,501.2,503.7],[138.5,143.5,503.7,506.2],[138.5,143.5,506.2,508.7]],
  autos:{0:'#3d4246',1:'#4c5155',2:'#d3d4d0',4:'#3d4246'}
 }
}
// Auto estacionado a lo largo de u: [u, v, color]. Largo 4,2 m, ancho 1,76 m.
export const autosParqueos=Object.fromEntries(Object.entries(parqueos).map(([n,p])=>
 [n,Object.entries(p.autos).map(([i,c])=>{const [u0,u1,v0,v1]=p.cajones[i];return [(u0+u1)/2,(v0+v1)/2,c]})]))
// Cota del asfalto sobre el relieve: el concreto de fondo de estas celdas
// (ciudad.js, celdas sin relieve alto) va a +0,083 m y taparía una capa más baja.
export const cotaParqueo=.15
// Adoquín, prado, plaza y cancha de Modelia y Lantana: por encima del mismo
// concreto de fondo (+0,083 m) y por debajo del asfalto.
export const cotaComun=.11
const enRect=([u,v],[a,b,c,d])=>u>a&&u<b&&v>c&&v<d
const enParqueo=p=>Object.values(parqueos).some(q=>q.asfalto.some(r=>enRect(p,r)))
function* asfaltoParqueos(k,n,id,real){
 const paso=n===2?3:6
 let i=0
 for(const [nombre,p] of Object.entries(parqueos)){
  if(!conjuntos[nombre][id])continue
  for(const [u0,u1,v0,v1] of p.asfalto){
   const nu=Math.ceil((u1-u0)/paso),nv=Math.ceil((v1-v0)/paso),du=(u1-u0)/nu,dv=(v1-v0)/nv
   for(let a=0;a<nu;a++)for(let b=0;b<nv;b++){
    const ua=u0+a*du,va=v0+b*dv
    if(celdaDeLocal(ua+du/2,va+dv/2)!==id)continue
    k.losa('road','#a8a8a4',[[ua,va],[ua+du,va],[ua+du,va+dv],[ua,va+dv]],(x,z)=>k.suelo(x,z,cotaParqueo))
    if(++i%40===0)yield
   }
  }
  // Líneas blancas: en batería, separadores a lo largo de u; en línea,
  // marcas transversales en los extremos del cajón.
  const linea=(a,b,c,d)=>k.losa('paint','#e8e5d8',[[a,c],[b,c],[b,d],[a,d]],(x,z)=>k.suelo(x,z,cotaParqueo+.02))
  for(const [j,[u0,u1,v0,v1,tipo]] of p.cajones.entries()){
   if(celdaDeLocal((u0+u1)/2,(v0+v1)/2)!==id)continue
   if(tipo==='línea'){linea(u0-.06,u0+.06,v0,v1);linea(u1-.06,u1+.06,v0,v1);linea(u0,u1,v1-.06,v1+.06)}
   else{
    linea(u0+.2,u1,v0-.06,v0+.06)
    if(p.cajones[j+1]?.[2]!==v1)linea(u0+.2,u1,v1-.06,v1+.06)
   }
   if(++i%40===0)yield
  }
  const instancias=n===2&&real?.b.g?[]:null
  for(const [u,v,c] of autosParqueos[nombre]){
   if(celdaDeLocal(u,v)!==id)continue
   // Detalle alto: la malla real del juego si está cargada; si no, el
   // volumen propio con ruedas y luces.
   const clave=modeloParqueo(u,v),tono=tonoParqueo(c,u,v)
   if(instancias&&autoReal(clave,false))instancias.push([clave,u,v,tono])
   else autoEstacionado(k,n,u,v,tono)
   if(++i%(n===2?2:6)===0)yield
  }
  if(instancias?.length)yield* autosReales(real,instancias,k)
 }
 yield
}
// Modelos reales del juego (source/autos, nivel lejano) de hasta 4,18 m de
// largo, dentro de la colisión de 4,2 × 1,76 m y del cajón: compactos,
// hatchbacks, un sedán pequeño y un crossover. Reparto repetible por cajón.
export const modelosParqueo=['picanto3','grandi10','swift','hb20','corsa','polo','dolphin','vitara']
const azarParqueo=(u,v,s)=>{let h=Math.imul(Math.round(u*10)*73856093^Math.round(v*10)*19349663^s*83492791,2654435761)>>>0;h^=h>>>15;return (h>>>0)/4294967296}
export const modeloParqueo=(u,v)=>modelosParqueo[Math.floor(azarParqueo(u,v,1)*modelosParqueo.length)]
// Color observado con una variación natural de ±6 % de luz por auto.
export function tonoParqueo(c,u,v){
 const f=.94+azarParqueo(u,v,2)*.12,n=parseInt(c.slice(1),16)
 return '#'+[16,8,0].map(s=>Math.min(255,Math.round((n>>s&255)*f)).toString(16).padStart(2,'0')).join('')
}
// Rumbo del juego (atan2(dx,-dz)) con el frente hacia -u, contra los bloques.
const rumboParqueo=(u,v)=>{const [x0,z0]=L(u,v),[x1,z1]=L(u-1,v);return Math.atan2(x1-x0,-(z1-z0))}
// Todos los cajones, también los vacíos. El auto va centrado en el suyo.
const claveCajon=(u,v)=>Math.round(u*20)*1e5+Math.round(v*20),cuposParqueo=new Map()
export const parqueaderos=Object.entries(parqueos).map(([n,p])=>({id:'hayuelos.'+n,suelo:cotaParqueo,
 cupos:p.cajones.map(([u0,u1,v0,v1],i)=>{
  const u=(u0+u1)/2,v=(v0+v1)/2,c=p.autos[i],modelo=modeloParqueo(u,v)
  const q=cupo(...L(u,v),rumboParqueo(u,v),{ocupado:!!c,modelo,color:c?parseInt(tonoParqueo(c,u,v).slice(1),16):undefined})
  q.centrado=true;cuposParqueo.set(claveCajon(u,v),q)
  return q
 })}))
// Mismas mallas que el tráfico y El Dorado: una InstancedMesh por modelo y
// pieza; la geometría es compartida y la celda no la libera. Chapa y
// moldura a dos caras, como en cars.js: algunas mallas lejanas (BYD Dolphin)
// traen caras con el orden invertido y se verían huecas.
function* autosReales({b,T,mats},lista,k){
 mats.autosParqueos??={
  chapa:new T.MeshStandardMaterial({vertexColors:true,roughness:.32,metalness:.30,side:T.DoubleSide}),
  moldura:new T.MeshStandardMaterial({vertexColors:true,roughness:.83,side:T.DoubleSide}),
  luna:new T.MeshStandardMaterial({vertexColors:true,color:0xb1c0c7,roughness:.23,metalness:.44})
 }
 const grupos=new Map(),matriz=new T.Matrix4(),color=new T.Color()
 for(const [clave,u,v,c] of lista){
  const a=rumboParqueo(u,v),cz=autoReal(clave,false).centroZ,[x,z]=L(u,v)
  if(!grupos.has(clave))grupos.set(clave,[])
  grupos.get(clave).push([x+Math.sin(a)*cz,z-Math.cos(a)*cz,a,k.suelo(u,v,cotaParqueo),c,cuposParqueo.get(claveCajon(u,v))])
 }
 for(const [clave,poses] of grupos){
  for(const [parte,geometria] of Object.entries(autoReal(clave,false).partes)){
   const material=mats.autosParqueos[parte]
   if(!material)continue
   const malla=new T.InstancedMesh(geometria,material,poses.length)
   malla.userData.geometriaCompartida=true
   malla.name='Hayuelos · parqueo · '+clave+' · '+parte
   for(const [i,[x,z,a,y,c,q]] of poses.entries()){
    malla.setMatrixAt(i,matriz.makeRotationY(-a).setPosition(x,y,z))
    if(q)vincular(q,malla,i,matriz)
    if(parte==='chapa')malla.setColorAt(i,color.set(c))
   }
   b.g.add(malla)
  }
  yield
 }
}
// Volumen propio, a lo largo de u con el frente hacia -u. Detalle medio:
// carrocería, cabina de vidrios oscuros con parabrisas inclinados y techo
// (unas 10 caras). Detalle alto, cuando no hay malla real: faldón y
// parachoques oscuros, carrocería en dos niveles, ruedas con rin, faros,
// pilotos, rejilla y placas amarillas. 'glass' no sirve: simula interiores
// de edificio.
function autoEstacionado(k,n,u,v,c){
 const y=k.suelo(u,v,cotaParqueo),w=.88,vid='#1f262a',P=(du,dv,h)=>k.P(u+du,v+dv,y+h)
 const b0=.86,b1=.74,[f0,r0,f1,r1]=[-1.25,1.1,-.6,.72]
 const yb=n===2?.86:.92,yt=n===2?1.42:1.44
 if(n===2){
  const anillo=(h,a,f,r)=>[P(-f,-a,h),P(r,-a,h),P(r,a,h),P(-f,a,h)],lados=[[0,0,-1],[1,0,0],[0,0,1],[-1,0,0]]
  const banda=(A,B,col)=>{for(let i=0;i<4;i++){const j=(i+1)%4;k.cara('solid',col,[A[i],A[j],B[j],B[i]],null,lados[i])}}
  const pie=anillo(.2,.8,2,2.02),base=anillo(.5,.88,2.1,2.1),capo=anillo(yb,.86,2.02,2.04)
  banda(pie,base,'#2e3032')
  banda(base,capo,c)
  k.cara('solid',c,capo,null,[0,1,0])
  for(const s of [-1,1]){
   for(const q of [-1.3,1.3]){
    // Llanta octogonal en tres cuadriláteros y rin cuadrado girado.
    const rueda=(r,d,l)=>Array.from({length:l},(_,i)=>P(q+r*Math.cos(i*2*Math.PI/l),s*d,.31+r*Math.sin(i*2*Math.PI/l)))
    const o=rueda(.31,.89,8)
    for(const t of [[0,1,2,3],[3,4,7,0],[4,5,6,7]])k.cara('solid','#1b1c1e',t.map(j=>o[j]),null,[0,0,s])
    k.cara('solid','#8e9294',rueda(.17,.9,4),null,[0,0,s])
   }
   const placa=(e,a,b,h0,h1,col)=>k.cara('solid',col,[P(e,s*a,h0),P(e,s*b,h0),P(e,s*b,h1),P(e,s*a,h1)],null,[Math.sign(e),0,0])
   placa(-2.09,.45,.8,.62,.74,'#f1ead5')
   placa(2.09,.5,.82,.62,.76,'#a32a26')
  }
  k.cara('solid','#2a2c2e',[P(-2.09,-.4,.56),P(-2.09,.4,.56),P(-2.09,.4,.7),P(-2.09,-.4,.7)],null,[-1,0,0])
  for(const e of [-2.11,2.11])k.cara('solid','#e2bd2c',[P(e,-.26,.36),P(e,.26,.36),P(e,.26,.47),P(e,-.26,.47)],null,[Math.sign(e),0,0])
 }else k.caja('solid',c,u-2.1,v-w,u+2.1,v+w,y+.12,y+yb)
 k.cara('solid',vid,[P(f0,-b0,yb),P(f0,b0,yb),P(f1,b1,yt),P(f1,-b1,yt)],null,[-1,.8,0])
 k.cara('solid',vid,[P(r0,b0,yb),P(r0,-b0,yb),P(r1,-b1,yt),P(r1,b1,yt)],null,[1,.8,0])
 for(const s of [-1,1])k.cara('solid',vid,[P(f0,s*b0,yb),P(r0,s*b0,yb),P(r1,s*b1,yt),P(f1,s*b1,yt)],null,[0,.2,s])
 k.cara('solid',c,[P(f1,-b1,yt),P(f1,b1,yt),P(r1,b1,yt),P(r1,-b1,yt)],null,[0,1,0])
}

// ── Suelo de las zonas comunes de Modelia Reservado y Lantana Real ─────────
// Imagen satelital (imágenes 2026, 90 y 150 m) e interiores vistos desde las
// porterías: entre bloques hay plazoletas y senderos de adoquín salmón y, junto
// a la reja, franjas de prado con seto. Se teselan en 3 m (6 m en detalle
// medio) a cotaComun sobre el relieve, solo fuera de las huellas, de las piezas comunes
// ya dibujadas y de los parqueos (el asfalto va más alto y tapa las teselas
// que lo pisan en parte).
const comunesDibujados={
 modelia:[[plazaModelia[0][0],plazaModelia[1][0],plazaModelia[0][1],plazaModelia[2][1]],salonModelia,pergolaModelia,porteriaModelia.cubierta],
 lantana:[salonLantana,canchaLantana,porteriaLantana.cubierta,...jardinerasLantana]
}
const celdaDeLocal=(u,v)=>{const [x,z]=L(u,v);return Math.floor((x+128)/256)+'_'+Math.floor((z+243)/256)}
function* suelosComunes(k,n,id,huellas,real){
 if(!n)return
 const paso=n===2?3:6
 for(const nombre of ['modelia','lantana']){
  // Solo en las celdas donde el conjunto tiene predios.
  if(!conjuntos[nombre][id])continue
  const q=linderos[nombre],us=q.map(p=>p[0]),vs=q.map(p=>p[1])
  let i=0
  for(let u=Math.min(...us);u<Math.max(...us);u+=paso)for(let v=Math.min(...vs);v<Math.max(...vs);v+=paso){
   const c=[u+paso/2,v+paso/2]
   if(celdaDeLocal(...c)!==id)continue
   const cuadro=[[u,v],[u+paso,v],[u+paso,v+paso],[u,v+paso]]
   if(!cuadro.every(p=>dentro(p,q)))continue
   if(huellas.some(h=>cuadro.some(p=>dentro(p,h))||dentro(c,h)))continue
   if(comunesDibujados[nombre].some(([a,b,e,f])=>c[0]>a-paso/2&&c[0]<b+paso/2&&c[1]>e-paso/2&&c[1]<f+paso/2))continue
   if(cuadro.every(enParqueo))continue
   const prado=aLindero(c,q)<3.2
   k.losa(prado?'grass':'pavers',prado?'#6f8a4c':'#d6b7ae',cuadro,(a,b)=>k.suelo(a,b,cotaComun))
   if(++i%25===0)yield
  }
 }
 yield* asfaltoParqueos(k,n,id,real)
}

// ── Colisiones propias y arbolado ─────────────────────────────────────────
// Rejas, portones, garitas, salones comunales y autos estacionados. Los
// edificios conservan la colisión de su huella catastral.
function segmentos(pts){
 const r=[]
 for(let i=1;i<pts.length;i++){
  const [a,b]=pts[i-1],[c,e]=pts[i],l=Math.hypot(c-a,e-b)
  for(let t=0;t<l-.01;t+=8){const s=Math.min(8,l-t),m=t+s/2;r.push([a+(c-a)*m/l,b+(e-b)*m/l,s,Math.atan2(e-b,c-a)])}
 }
 return r
}
export function figurasConjunto(nombre){
 const lista=[],caja=(a,b,c,d)=>lista.push([(a+b)/2,(c+d)/2,b-a,d-c,0])
 for(const t of rejas[nombre])for(const [u,v,l,ang] of segmentos(t))lista.push([u,v,l,.3,ang])
 if(nombre==='alcazar'){
  const [u,va,vb]=porteriaAlcazar
  lista.push([u,(va+vb)/2,vb-va,.3,Math.PI/2]);caja(u-.5,u+.6,va-3,va);caja(u-.5,u+.6,vb,vb+.6)
 }
 if(nombre==='modelia'){
  const {garita,pilar,porton:[ta,tb,tv]}=porteriaModelia
  caja(...garita);caja(...pilar);lista.push([(ta+tb)/2,tv,tb-ta,.3,0]);caja(...salonModelia)
 }
 if(nombre==='lantana'){
  const {cuerpo,porton}=porteriaLantana
  caja(...cuerpo);for(const [u,va,vb] of porton)lista.push([u,(va+vb)/2,vb-va,.3,Math.PI/2]);caja(...salonLantana)
 }
 return lista
}
export function murosInstitucionales(celda,guardar){
 for(const [nombre,c] of Object.entries(celdaComun)){
  if(c!==celda)continue
  for(const [u,v,l,d,ang] of figurasConjunto(nombre))guardar(...L(u,v),l,d,GIRO+ang)
 }
 // Autos estacionados de los parqueos, en la celda donde quedan.
 for(const lista of Object.values(autosParqueos))for(const [u,v] of lista)if(celdaDeLocal(u,v)===celda)guardar(...L(u,v),4.2,1.76,GIRO,0,undefined,cuposParqueo.get(claveCajon(u,v)))
}
// Árboles del inventario que quedarían dentro de las piezas nuevas.
export const zonasSinArbol=[[-28.6,-12.9,372.2,409],[-13.5,9,396,415],[-39,-37,372.5,375],
 [55,81,448.5,457],[37,48,489,500],[174,182,486,500],[111,134,475,493],[336,338.5,112,123]]
export function arboladoOnce(celda,d){
 if(!celdasConjuntos.includes(celda))return
 d[3]=d[3].filter(a=>{const [u,v]=local(a[0],a[1]);return !zonasSinArbol.some(([u0,u1,v0,v1])=>u>u0&&u<u1&&v>v0&&v<v1)})
}

export function* dibujar(b,t,n,d,altura,T,mats){
 if(!celdasConjuntos.includes(t.id))return
 materialMarca(mats,T)
 const k=taller(b,altura,T)
 const huellas=d[1].filter(p=>{const c=conjuntoPredio(p[0],t.id);return c==='modelia'||c==='lantana'}).map(p=>anillo(p[3]))
 for(const p of d[1]){
  const nombre=conjuntoPredio(p[0],t.id)
  if(!nombre)continue
  // El relieve del juego varía varios metros bajo una misma hilera: el
  // edificio se apoya en la cota más alta de su huella y los muros bajan
  // hasta el terreno, así ninguna ventana queda enterrada.
  const q=anillo(p[3]),y0=Math.max(k.suelo(...centro(q)),...q.map(a=>k.suelo(...a)))
  if(nombre==='alcazar')yield* hileraAlcazar(k,n,q,y0)
  if(nombre==='modelia')yield* bloqueModelia(k,n,q,y0,p[1])
  if(nombre==='lantana')yield* bloqueLantana(k,n,q,y0,p[1],p[0]===2206934528)
 }
 if(t.id===celdaTerpel)yield* estacionTerpel(k,n)
 if(t.id===celdaComun.alcazar)yield* comunAlcazar(k,n)
 if(t.id===celdaComun.modelia)yield* comunModelia(k,n)
 if(t.id===celdaComun.lantana)yield* comunLantana(k,n)
 yield* suelosComunes(k,n,t.id,huellas,{b,T,mats})
}
