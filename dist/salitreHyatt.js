// Grand Hyatt Bogotá (Calle 24A # 57-60) y los edificios altos de su entorno en
// Ciudad Salitre: Argos, las torres 7 y 8 y la torre T6 de Ciudad Empresarial,
// y los bloques de ladrillo que dan a la Carrera 59 y a la Calle 24A.
// Avianca y la Cámara de la Infraestructura conservan su modelo por foto.
import {estilos,moduloU} from './muroCortina.js'
export const hyatt=2214077961,argos=2214077959,torres78=2214077960
// Cobertizos del lote de la futura T5. El catastro les da diez pisos.
export const campamento=[2214077956,2214077957,2214077958]
const obelisco=[2214082054,2214082055,2214082056,2214082057]
const poniente=[2214077952,2214077953,2214082051,2214082053]
const oriente=[2214458880,2214458883,2214458884]
const huellas={
 '-12_22':[hyatt,argos,torres78,...campamento,...poniente.slice(0,2)],
 '-12_23':[...obelisco,...poniente.slice(2)],
 '-11_23':oriente
}
export const celdasHyatt=Object.keys(huellas)
export function sustituye(id,sector){return huellas[sector]?.includes(id)??false}

const cruz=([x,z],[a,b],[c,d])=>(a-x)*(d-z)-(b-z)*(c-x)
export const area=p=>p.reduce((s,q,i)=>s+cruz(p[0],q,p[(i+1)%p.length]),0)
export const eje=(a,b)=>{
 const l=Math.hypot(b[0]-a[0],b[1]-a[1])
 return {a,b,l,dx:(b[0]-a[0])/l,dz:(b[1]-a[1])/l}
}
// v>0 sale del predio. Desde afuera, u crece de derecha a izquierda.
export const p=(e,u,v=0)=>[e.a[0]+e.dx*u+e.dz*v,e.a[1]+e.dz*u-e.dx*v]
const orienta=q=>area(q)>0?q:[...q].reverse()
export const lados=q=>orienta(q).map((a,i,r)=>eje(a,r[(i+1)%r.length])).filter(e=>e.l>.05)

export function util(b,h,T){
 const pos=([x,z],y)=>[x,y-h(x,z),z]
 function plano(q,cota,c,m='solid'){
  const y=typeof cota==='function'?cota:()=>cota
  for(const ijk of T.ShapeUtils.triangulateShape(q.map(([x,z])=>new T.Vector2(x,z)),[])){
   const t=ijk.map(i=>q[i])
   if(area(t)>0)t.reverse()
   b.face(m,t.map(r=>pos(r,y(r))),c,t.flatMap(([x,z])=>[x*.25,z*.25]))
  }
 }
 function cara(e,q,v,c,m='solid',uv){
  const orden=area(q)>0?[3,2,1,0]:[0,1,2,3]
  b.face(m,orden.map(i=>pos(p(e,q[i][0],v),q[i][1])),c,orden.flatMap(i=>uv?uv(q[i]):[q[i][0]*.3,q[i][1]*.3]))
 }
 // Paño entre las cotas absolutas y0 e y1.
 function pano(e,u0,u1,y0,y1,v,c,m,uv){
  if(u1-u0>.02&&y1-y0>.02)cara(e,[[u0,y0],[u1,y0],[u1,y1],[u0,y1]],v,c,m,uv)
 }
 // Muro cortina del sombreador: una sola cara por lado, sin geometría de perfiles.
 function cortina(e,u0,u1,y0,y1,v,perfil,{paso=1.5,entre=4,estilo=estilos.liso,desde=0,piso=y0}={}){
  pano(e,u0,u1,y0,y1,v,perfil,'glass',([u,y])=>[moduloU(estilo,(desde+u)/paso),(y-piso)/entre+1])
 }
 // Vitrina con sala interior: coordenadas reservadas del material 'glass'.
 let sala=3
 function vitrina(e,u0,u1,y0,y1,v,c='#6d8088',ancho=3.2){
  const N=Math.max(1,Math.round((u1-u0)/ancho)),s=(sala++%97)*3
  pano(e,u0,u1,y0,y1,v,c,'glass',([u,y])=>[s+N*(u-u0)/(u1-u0),y===y0?-1024:-1023])
 }
 function banda(e,u0,u1,y0,y1,v,fondo,c,m='solid'){
  pano(e,u0,u1,y0,y1,v,c,m)
  const q=(y,sube)=>{const r=[[u0,fondo],[u1,fondo],[u1,v],[u0,v]].map(([u,w])=>p(e,u,w));b.face(m,(area(r)>0===sube?r.reverse():r).map(a=>pos(a,y)),c)}
  q(y1,true);q(y0,false)
 }
 function prisma(q,y0,y1,c,techo=c,m='solid'){
  for(const e of lados(q))pano(e,0,e.l,y0,y1,0,c,m)
  if(techo)plano(q,y1,techo)
 }
 const barra=(a,c,ya,yc,r,color,m='solid',N=5)=>b.rod(m,color,pos(a,ya),pos(c,yc),r,r,N)
 const suelo=q=>Math.min(...q.map(r=>h(...r)))
 return {b,h,pos,plano,cara,pano,cortina,vitrina,banda,prisma,barra,suelo}
}

// Letras de trazo recto para los avisos volumétricos: nada de atlas ni material.
const trazos={
 A:[[0,0,.5,1],[.5,1,1,0],[.2,.38,.8,.38]],D:[[0,0,0,1],[0,1,.6,1],[.6,1,1,.7],[1,.7,1,.3],[1,.3,.6,0],[.6,0,0,0]],
 G:[[1,.85,.8,1],[.8,1,.2,1],[.2,1,0,.8],[0,.8,0,.2],[0,.2,.2,0],[.2,0,1,0],[1,0,1,.48],[1,.48,.55,.48]],
 H:[[0,0,0,1],[1,0,1,1],[0,.5,1,.5]],N:[[0,0,0,1],[0,1,1,0],[1,0,1,1]],
 O:[[0,.2,0,.8],[0,.8,.2,1],[.2,1,.8,1],[.8,1,1,.8],[1,.8,1,.2],[1,.2,.8,0],[.8,0,.2,0],[.2,0,0,.2]],
 R:[[0,0,0,1],[0,1,.85,1],[.85,1,1,.86],[1,.86,1,.6],[1,.6,.85,.48],[.85,.48,0,.48],[.45,.48,1,0]],
 S:[[1,1,.15,1],[.15,1,0,.85],[0,.85,0,.62],[0,.62,.15,.5],[.15,.5,.85,.5],[.85,.5,1,.38],[1,.38,1,.15],[1,.15,.85,0],[.85,0,0,0]],
 T:[[0,1,1,1],[.5,0,.5,1]],Y:[[0,1,.5,.5],[1,1,.5,.5],[.5,.5,.5,0]],
 6:[[1,1,.2,1],[.2,1,0,.8],[0,.8,0,.2],[0,.2,.2,0],[.2,0,.8,0],[.8,0,1,.2],[1,.2,1,.55],[1,.55,0,.55]]
}
function letra(k,e,signo,u,y,w,h,v,color){
 const g=h*.075
 for(const [a,c,d,f] of trazos[signo]??[]){
  const x0=u-a*w,x1=u-d*w,y0=y+c*h,y1=y+f*h,l=Math.hypot(x1-x0,y1-y0),s=(x1-x0)/l*g,t=(y1-y0)/l*g
  k.cara(e,[[x0-s-t,y0-t+s],[x0-s+t,y0-t-s],[x1+s+t,y1+t-s],[x1+s-t,y1+t+s]],v,color)
 }
}
function letrero(k,e,texto,centro,y,h,v,color){
 const w=h*.62,paso=h*.95
 let u=centro+paso*texto.length/2
 for(const s of texto){letra(k,e,s,u,y,w,h,v,color);u-=paso}
}

// ---------------------------------------------------------------------------
// Grand Hyatt. Marco propio: u a lo largo de la torre hacia el oriente, v hacia
// la Calle 24A. La torre es un lente con simetría de punto: cada fachada curva
// de vidrio envuelve una punta y remata en la otra contra un muro de piedra.
const centro=[-2966,5637],du=.894,dv=.447
export const enHotel=([u,v])=>[centro[0]+u*du-v*dv,centro[1]+u*dv+v*du]
const aHotel=([x,z])=>[(x-centro[0])*du+(z-centro[1])*dv,(z-centro[1])*du-(x-centro[0])*dv]
const giroHotel=Math.atan2(dv,du)
const concha=u=>18.7-.0021*u*u,ejeLente=1.25
const piedra='#d8cab2',oscura='#59514c',bronce='#54463b',madera='#8f5a35',perfilHotel='#7c8a90'
function anilloTorre(){
 const medio=[]
 const us=[-58,-48,-38,-28,-18,-8,2,12,22,33,44]
 for(const u of us)medio.push([u,concha(u),u===44?'piedra':'vidrio'])
 medio.push([52,concha(52),'piedra'],[60,concha(60),'piedra'],[62,4.8,'metal'],[58.5,4.4,'ranura'],[59.3,.4,'metal'],
  [63.2,0,'piedra'],[64.6,-3.4,'vidrio'],[65.4,-6,'vidrio'],[64.6,-9,'vidrio'],[62,-11,'vidrio'])
 const todo=[...medio,...medio.map(([u,w,t])=>[-u,-w,t])]
 return todo.map(([u,w,t])=>[enHotel([u,w+ejeLente]),t])
}
const filoPortal=u=>27.4-.0014*(u+6)**2
const tramos=(a,c,n)=>Array.from({length:n+1},(_,i)=>a+(c-a)*i/n)
const cinta=(a,c,n,v0,v1)=>{
 const us=tramos(a,c,n)
 return [...us.map(u=>enHotel([u,v0(u)])),...us.reverse().map(u=>enHotel([u,v1(u)]))]
}
const caja4=(u0,u1,v0,v1)=>[[u0,v0],[u1,v0],[u1,v1],[u0,v1]].map(enHotel)
const elipse=(u,v,a,c,n)=>Array.from({length:n},(_,i)=>enHotel([u+a*Math.cos(i*2*Math.PI/n),v+c*Math.sin(i*2*Math.PI/n)]))
export const columnasPortal=[-24,-12,0,12].map(u=>[u,25])
export const materasPortal=[[-28,-9],[-1,19]]
export const arcosPaseo=[8,17,26,35,44,53,62,71]
export const astas=[0,1,2,3].map(i=>[77,9+i*2.6])

function* granHyatt(k,q,n){
 const y0=-3.5,abajo=k.suelo(q)-.5,azotea=y0+13.6
 // Podio de tres niveles: piedra volcánica, vidrio alto y aletas de bronce.
 k.prisma(q,abajo,azotea,oscura,'#6d6c66')
 yield
 for(const e of lados(q)){
  if(e.l<4)continue
  const [,v]=aHotel(p(e,e.l/2)),N=Math.max(1,Math.round(e.l/(n?7:28))),m=e.l/N
  k.banda(e,0,e.l,azotea-.5,azotea+.35,.25,-.3,bronce)
  if(v>10)continue
  for(let i=0;i<N;i++){
   const a=i*m+.7,c=(i+1)*m-.7,piso=Math.max(k.h(...p(e,a)),k.h(...p(e,c)))+.35
   if(y0+6.2-piso>1.4)k.vitrina(e,a,c,piso,y0+6.2,.08)
   k.vitrina(e,a,c,Math.max(piso,y0+7.6),y0+12.4,.08,'#7b8f97')
   if(n===2)for(let u=a;u<=c+.01;u+=(c-a)/4)k.pano(e,u-.07,u+.07,piso,y0+12.4,.3,bronce)
  }
  yield
 }
 // Cubierta verde del bloque de salones.
 for(const [a,c,v0,v1] of [[-58,-12,-35.5,-30.5],[-58,-12,-29,-24.5],[-52,-12,-23,-19.5]])
  k.plano(caja4(a,c,v0,v1),azotea+.3,'#6f8547')
 yield
 // Torre.
 let puntos=anilloTorre()
 if(area(puntos.map(([r])=>r))<0){
  // Al invertir el recorrido, cada lado conserva la etiqueta de su inicio original.
  const r=[...puntos].reverse()
  puntos=r.map(([q0],i)=>[q0,r[(i+1)%r.length][1]])
 }
 const anillo=puntos.map(([r])=>r),b0=y0+17.2,b1=b0+44,corona=b1+3.4
 let largo=0
 for(let i=0;i<anillo.length;i++){
  const e=eje(anillo[i],anillo[(i+1)%anillo.length]),tipo=puntos[i][1]
  if(tipo==='vidrio'){
   k.pano(e,0,e.l,azotea-.2,b0-.9,0,'#9fb2b8','glass')
   k.banda(e,0,e.l,b0-.9,b0,.35,-.2,bronce)
   k.cortina(e,0,e.l,b0,b1,.12,perfilHotel,{desde:largo})
   if(n)for(let f=1;f<11;f++)k.pano(e,0,e.l,b0+f*4-.2,b0+f*4+.2,.24,'#66767d')
   k.pano(e,0,e.l,b1,corona,.2,piedra,'cement')
  }else if(tipo==='ranura'){
   k.pano(e,0,e.l,abajo,b0-4,.05,'#4b4a48')
   k.cortina(e,0,e.l,b0-4,b1,.05,'#59615f',{piso:b0})
  }else k.pano(e,0,e.l,abajo,corona,0,tipo==='metal'?'#8c8170':piedra,tipo==='metal'?'solid':'cement')
  largo+=e.l
  if(i%6===5)yield
 }
 k.plano(anillo,b1+2,'#b9b5aa')
 // Baranda técnica que ronda la coronación.
 if(n)for(let i=0;i<anillo.length;i++){
  const [a,c]=[anillo[i],anillo[(i+1)%anillo.length]],fuera=r=>{const [u,v]=aHotel(r);return enHotel([u*1.016,ejeLente+(v-ejeLente)*1.07])}
  if(puntos[i][1]==='metal'||puntos[i][1]==='ranura')continue
  k.barra(fuera(a),fuera(c),corona+1.1,corona+1.1,.09,'#a9a9a4','steel')
  k.barra(a,fuera(a),corona-.2,corona+1.1,.07,'#a9a9a4','steel')
 }
 yield
 // Núcleo, lucarnas del atrio y helipuerto.
 k.prisma(caja4(-24,16,-7,9),b1+2,b1+5.2,'#a5a39b','#8b8a84')
 k.plano(cinta(18,42,4,()=>-2.5,u=>7-.12*(u-18)),b1+2.2,'#39505c','glass')
 k.plano(cinta(-46,-26,4,u=>-3-.05*(u+46),()=>5),b1+2.2,'#39505c','glass')
 const pista=elipse(-4,1.25,11,11,n===2?28:16),yp=b1+7.4
 k.prisma(pista,yp-.5,yp,'#3d4c74','#234a9c')
 for(const u of [-11,3])for(const v of [-5,7.5])k.barra(enHotel([u,v]),enHotel([u,v]),b1+5,yp-.4,.35,'#8b8a84')
 if(n){
  for(let i=0,N=n===2?28:14;i<N;i++){
   const r=(t,s)=>enHotel([-4+s*Math.cos(t*2*Math.PI/N),1.25+s*Math.sin(t*2*Math.PI/N)])
   k.plano([r(i,9.2),r(i+1,9.2),r(i+1,9.8),r(i,9.8)],yp+.05,'#f3f3ee')
  }
  for(const c of [[-6.6,-5.8,-1.75,4.25],[-2.2,-1.4,-1.75,4.25],[-5.8,-2.2,.85,1.65]])k.plano(caja4(...c),yp+.05,'#f3f3ee')
 }
 yield
 // Avisos de letras cobrizas sobre la corona: hacia la 24A y hacia el paseo.
 for(const [texto,desde,lado] of [['GRAND HYATT',50,1],['GRAND HYATT',-52,-1]]){
  // El texto se reparte letra a letra para seguir la curva.
  const paso=2.35,s=lado
  for(let i=0;i<texto.length;i++){
   if(texto[i]===' ')continue
   const u=lado>0?desde-paso*(texto.length-1-i):-desde-paso*i,f=w=>enHotel([w,ejeLente+s*concha(w)])
   const e=lado>0?eje(f(u+1),f(u-1)):eje(f(u-1),f(u+1))
   const recto=(e.dz*dv*-lado)+(-e.dx*du*lado)>0?e:eje(e.b,e.a)
   letra(k,recto,texto[i],1.75,b1+.75,1.45,2,.42,'#a4492f')
  }
 }
 yield
 // Motor lobby: gran portal de piedra oscura con cielo de madera, marquesina
 // baja, columnas de bronce y vidriera de doble altura.
 const borde=()=>21.2,partes=n?8:4,cielo=y0+9.6
 const dintel=cinta(-46,34,partes,borde,filoPortal)
 k.prisma(dintel,cielo,azotea+.2,oscura,'#6f8547')
 k.plano(dintel,cielo-.02,madera)
 for(const [a,c] of [[-46,-32],[22,34]])k.prisma(cinta(a,c,1,()=>14,filoPortal),abajo-.5,cielo+.1,oscura,null)
 const marquesina=cinta(-31,21,partes,borde,u=>filoPortal(u)+1.1)
 k.prisma(marquesina,y0+5,y0+5.6,bronce,'#5e5751')
 k.plano(marquesina,y0+4.98,madera)
 const fondo=lados([[-32,20],[22,20],[22,21.2],[-32,21.2]].map(enHotel)).filter(e=>aHotel(p(e,e.l/2))[1]>21)[0]
 for(let i=0,N=n?9:2,m=fondo.l/N;i<N;i++){
  const a=i*m+.12,c=(i+1)*m-.12,piso=Math.max(k.h(...p(fondo,a)),k.h(...p(fondo,c)))+.15
  if(y0+4.9-piso>.8)k.vitrina(fondo,a,c,piso,y0+4.9,.1,'#8a8478',2.6)
  k.vitrina(fondo,a,c,y0+5.7,cielo,.1,'#7e939b',2.6)
 }
 for(const r of columnasPortal){const c=enHotel(r);k.barra(c,c,k.h(...c)-.3,cielo,.5,'#4a3329','solid',n===2?12:6)}
 yield
 // Bahía de adoquín, materas con flores y jardín de la punta oriental.
 for(let u=-46;u<34;u+=10)for(const [a,c] of [[21.2,26],[26,31]])k.plano(caja4(u,u+10,a,c),r=>k.h(...r)+.07,'#b49a86','pavers')
 for(const [a,c] of materasPortal)for(let u=a;u<c;u+=5){
  const r=caja4(u,Math.min(c,u+5),28.9,30.6),alto=Math.max(...r.map(s=>k.h(...s)))
  k.prisma(r,alto-.9,alto+.55,'#a9a39a','#53703a')
  if(n)k.plano(caja4(u+.3,Math.min(c,u+5)-.3,29.2,30.3),alto+.72,(u-a)%10?'#b5475a':'#c9b23e')
 }
 for(const [u,v,a,c,color] of [[83,3,6,2.4,'#743a5e'],[46,-26,9,2.6,'#cf8a2c'],[64,-27,7,2.4,'#d2a83a']]){
  const r=elipse(u,v,a,c,n?16:8)
  for(const e of lados(r))k.cara(e,[[0,k.h(...e.a)-.2],[e.l,k.h(...e.b)-.2],[e.l,k.h(...e.b)+.4],[0,k.h(...e.a)+.4]],0,'#4d6636')
  k.plano(r,s=>k.h(...s)+.4,color)
 }
 if(!n)return
 // Costillas curvas del paseo peatonal y astas de la entrada.
 for(const u of arcosPaseo){
  const pie=enHotel([u,-46]),alto=enHotel([u,-45.2]),punta=enHotel([u,-41]),y=k.h(...pie)
  k.barra(pie,pie,y-.3,y+3.3,.16,'#8f9290','steel')
  k.barra(pie,alto,y+3.3,y+4.1,.15,'#8f9290','steel')
  k.barra(alto,punta,y+4.1,y+4.6,.13,'#8f9290','steel')
  k.plano(caja4(u-1.6,u+1.6,-45,-41),y+4.75,'#c7cac7')
 }
 const banderas=[['#f5cf1c','#1f4796','#c8202f'],['#f3f1ea','#f3f1ea','#b98b43'],['#c8202f','#f3f1ea','#1f4796'],['#f3d11f','#f3d11f','#c8202f']]
 for(let i=0;i<astas.length;i++){
  const a=enHotel(astas[i]),y=k.h(...a)
  k.barra(a,a,y,y+8.5,.06,'#d4d6d5','steel')
  const e=eje(a,enHotel([astas[i][0]+2.2,astas[i][1]+.2]))
  banderas[i].forEach((c,j)=>k.pano(e,0,e.l,y+8.3-.5*(j+1),y+8.3-.5*j,0,c))
 }
 yield
}

// Argos: L de nueve pisos con testero terracota de ranuras, franjas blancas
// voladas, pantalla de vidrio al oriente y alero naranja sobre la 24A.
function* edificioArgos(k,q,n){
 const y0=2,abajo=k.suelo(q)-.5,entre=4.05,alto=y0+4.8+8*entre,terracota='#a84a31',blanco='#dcddd8'
 k.prisma(q,abajo,alto,'#4d5558','#d5d5cf')
 yield
 for(const e of lados(q)){
  if(e.l<4)continue
  const nx=e.dz,nz=-e.dx,al24A=e.l>60,poniente=nx<-.7&&e.l>28,oriental=nx>.7
  const franjas=(a,c)=>{
   for(let f=0;f<9;f++){
    const y=f?y0+4.8+(f-1)*entre:y0,Y=y0+4.8+f*entre
    k.pano(e,a,c,Math.max(y+(f?1:.2),k.h(...p(e,a))+.2),Y-.1,.1,'#55686f','glass')
    if(f&&n)k.banda(e,a,c,y-.15,y+1,.75,0,blanco)
    else if(f)k.pano(e,a,c,y-.15,y+1,.3,blanco)
    if(f&&n===2)for(const g of [1.45,1.8])k.pano(e,a,c,y+g,y+g+.12,.7,'#c3c7c5')
   }
  }
  if(poniente){
   k.pano(e,0,e.l,abajo,alto+1,.12,terracota)
   for(let f=0;f<8;f++)for(let j=0;j<3;j++){
    const u=3+((f*5+j*9.3)%(e.l-8)),y=y0+5.6+f*entre
    k.pano(e,u,u+3.6,y,y+.95,.2,'#263137','glass')
   }
  }else if(al24A){
   // u=0 queda del lado que resulte del recorrido: la mitad de franjas mira a la Kr 59.
   const oriente0=e.a[0]>e.b[0],corte=oriente0?e.l*.46:e.l*.54
   const [a,c,g,h]=oriente0?[0,corte,corte,e.l]:[corte,e.l,0,corte]
   franjas(a+3,c-3)
   for(const u of [a,c-3])k.pano(e,u,u+3,abajo,alto,.8,'#85837d','cement')
   k.cortina(e,g,h,y0+4.8,alto-.4,.5,blanco,{paso:1.4,entre})
   k.vitrina(e,g+.5,h-.5,y0+.9,y0+4.4,.12)
   k.banda(e,-1,e.l+1,alto+.3,alto+1,3,-6,'#b4532f')
   letrero(k,e,'ARGOS',oriente0?g+8:h-8,y0+4.95,1.5,.75,'#f1efe6')
  }else if(oriental&&e.l>20){
   k.cortina(e,0,e.l,y0+4.8,alto+1.6,.9,'#c9cecd',{paso:1.2,entre})
   k.vitrina(e,.6,e.l-.6,y0+1.2,y0+4.5,.1)
  }else franjas(.3,e.l-.3)
  yield
 }
 // Equipos y paneles solares de la cubierta.
 const m=[-3099,5583],g=Math.atan2(-43,-74.4)
 k.b.box('solid','#8d8f8c',m[0],alto+1.6-k.h(...m),m[1],30,3.2,9,g)
 yield
}

// Torres 7 y 8 de Ciudad Empresarial: L de dieciséis pisos. Hacia la 26, un
// cuerpo verde y otro azul violeta más alto, separados por una ranura cobriza.
function* torresSieteOcho(k,q,n){
 const y0=.4,abajo=k.suelo(q)-.5,entre=3.75
 const P=[-2950.6,5499.7],E=[-2928.5,5514.7],F=[-2949.2,5550.4],O=[-2972.5,5537.2]
 const mezcla=(s,t)=>{
  const a=[P[0]+(E[0]-P[0])*s,P[1]+(E[1]-P[1])*s],c=[O[0]+(F[0]-O[0])*s,O[1]+(F[1]-O[1])*s]
  return [a[0]+(c[0]-a[0])*t,a[1]+(c[1]-a[1])*t]
 }
 const quad=(a,c,t0,t1)=>[mezcla(a,t0),mezcla(c,t0),mezcla(c,t1),mezcla(a,t1)]
 // Antepecho opaco de color en cada planta: el reflejo del vidrio borra el tinte.
 const verde=['#4c7a6d','#2f4d46'],violeta=['#5c6293','#3b3f60']
 const cuerpo=(r,desde,hasta,perfil,techo)=>{
  const N=Math.max(1,Math.round((hasta-desde)/entre)),m=(hasta-desde)/N
  for(const e of lados(r))for(let f=0;f<N;f++){
   const y=desde+f*m
   k.pano(e,0,e.l,y,y+1.35,.03,perfil[1])
   k.pano(e,0,e.l,y+1.35,y+m,0,perfil[0],'glass')
   if(n===2)k.pano(e,0,e.l,y+1.3,y+1.4,.06,'#9fb0ac')
  }
  k.plano(r,hasta,techo)
  if(n)for(const e of lados(r))k.banda(e,0,e.l,hasta-.1,hasta+.7,.12,-.3,'#4a5254')
 }
 // Zócalo de doble altura sobre toda la huella.
 k.prisma(q,abajo,y0+4.6,'#3b4446','#77766f')
 for(const e of lados(q))if(e.l>5)k.vitrina(e,.5,e.l-.5,Math.max(k.h(...e.a),k.h(...e.b))+.3,y0+4.2,.08)
 yield
 cuerpo(quad(.5,1,0,1),y0+4.6,y0+58,verde,'#7c5d4b')
 cuerpo(quad(.62,1,.06,1),y0+58,y0+61.8,verde,'#8a8579')
 yield
 cuerpo(quad(0,.43,.04,1),y0+4.6,y0+19,verde,'#565b5b')
 k.prisma(quad(0,.43,-.02,1),y0+18.4,y0+19.2,'#23282b',null)
 cuerpo(quad(0,.43,-.02,1),y0+19.2,y0+66,violeta,'#6e4b45')
 yield
 // Ranura con losas cobrizas.
 const ranura=quad(.43,.5,.05,.97)
 k.prisma(ranura,y0+4.6,y0+60,'#33312f')
 for(const e of lados(ranura))if(e.l<4&&e.l>1)for(let f=1;f<16;f+=n?1:2)k.pano(e,0,e.l,y0+4.6+f*entre-.7,y0+4.6+f*entre+.35,.2,'#a8562f')
 yield
 // Torre 8, atrás y más baja.
 cuerpo([[-2950.8,5556.7],[-2961.6,5575.1],[-2998.6,5553.5],[-2987.8,5535]],y0+4.6,y0+53.4,verde,'#5f6b63')
 cuerpo([[-2956,5553.6],[-2950.8,5556.7],[-2974.4,5542.9],[-2971.4,5537.8]].sort((a,b)=>Math.atan2(a[1]-5547,a[0]+2963)-Math.atan2(b[1]-5547,b[0]+2963)),y0+4.6,y0+50,['#5d7a70','#5d7a70'],'#6a6f6b')
 yield
}

// T6, de Rafael de La-Hoz: prisma de dieciséis pisos con aletas verticales en
// los costados largos y cajas de marco negro apiladas en los testeros.
export const huellaT6=[[-3120.9,5477.7],[-3148,5462.4],[-3117.1,5408.2],[-3089.3,5422.3]]
export const cercaT5=[[-3109,5486],[-3152,5562],[-3197.5,5541],[-3153,5463.5]]
function* torreT6(k,n){
 const q=huellaT6,y0=.6,entre=3.85,alto=y0+5+15*entre
 k.prisma(q,k.suelo(q)-.6,y0+5,'#2c3133','#6f7371')
 for(const e of lados(q)){
  k.vitrina(e,.8,e.l-.8,Math.max(k.h(...e.a),k.h(...e.b))+.25,y0+4.5,.1,'#80929a')
  if(e.l>45)k.cortina(e,0,e.l,y0+5,alto,.5,'#d9dcda',{estilo:estilos.parrilla,paso:1.35,entre})
  else for(let j=0;j<5;j++){
   const a=y0+5+j*3*entre,c=a+3*entre,v=j%2?.4:2.2,m=e.l/2
   for(const [u0,u1,w] of [[0,m-.8,v],[m+.8,e.l,2.6-v]]){
    k.cortina(e,u0+.5,u1-.5,a+.6,c-.5,w,'#8ea3ad',{entre,piso:a})
    k.banda(e,u0,u1,a,a+.6,w+.1,0,'#24282a');k.banda(e,u0,u1,c-.5,c,w+.1,0,'#24282a')
    for(const u of [u0,u1-.5])k.pano(e,u,u+.5,a,c,w+.1,'#24282a')
    if(n)for(const u of [u0,u1])k.b.face('solid',[[u,0,a],[u,w+.1,a],[u,w+.1,c],[u,0,c]].map(([s,d,y])=>k.pos(p(e,s,d),y)),'#24282a')
   }
   k.pano(e,m-.8,m+.8,a,c,.1,'#1d2123')
  }
  k.pano(e,0,e.l,alto,alto+1.6,.5,'#c9cdca')
  if(e.l>45)letrero(k,e,'T6',e.l/2,y0+5.2,2.4,.9,'#eef0ea')
  yield
 }
 k.plano(q,alto+.6,'#8d8f8a')
 k.b.box('solid','#a2a5a1',-3119,alto+2.2-k.h(-3119,5443),5443,12,3.2,24,Math.atan2(-14.7,27.5))
 // Lote vecino de la T5, cerrado con lámina.
 for(let i=0;i<cercaT5.length;i++){
  const e=eje(cercaT5[i],cercaT5[(i+1)%cercaT5.length]),N=Math.ceil(e.l/(n?6:20))
  for(let j=0;j<N;j++){
   const u=j*e.l/N,w=e.l/N,a=k.h(...p(e,u)),c=k.h(...p(e,u+w))
   k.cara(e,[[u,a-.2],[u+w,c-.2],[u+w,c+2.5],[u,a+2.5]],0,j%2?'#a3a9aa':'#959c9e')
  }
 }
 yield
}
function* cobertizo(k,q,id,n){
 const base=k.suelo(q),alto=Math.max(...q.map(r=>k.h(...r)))+(id===2214077958?8.4:3)
 k.prisma(q,base-.3,alto,id===2214077958?'#b8785a':'#a9adab',id===2214077958?'#8d8b84':'#c4c9c8')
 if(n)for(const e of lados(q))if(e.l>5)for(let u=1.2;u<e.l-2;u+=4.5)k.pano(e,u,u+1.5,alto-1.7,alto-.8,.06,'#44535a','glass')
 yield
}

// Vivienda de Ciudad Salitre: ladrillo naranja; los testeros y remates cambian
// por conjunto, según se ven desde la Calle 24A.
const vivienda={
 obelisco:{muro:'#d99a7d',testero:'#cfc6a6',remate:'#cfc6a6',ancho:3.1,vano:1.65},
 poniente:{muro:'#e39c74',remate:'#c98a68',ancho:3.4,vano:1.8,balcones:true},
 oriente:{muro:'#cf8f78',testero:'#a9aba0',corte:.72,remate:'#8f9488',ancho:2.7,vano:1.35}
}
export function* bloque(k,q,pisos,estilo,n){
 const {muro,testero,remate,ancho,vano,balcones,corte=1}=vivienda[estilo]??estilo
 const base=q.reduce((s,r)=>s+k.h(...r)/q.length,0),abajo=k.suelo(q)-.5,entre=2.75,alto=base+pisos*entre+1.2
 const todos=lados(q),mayor=todos.reduce((a,c)=>a.l>c.l?a:c)
 k.prisma(q,abajo,alto,muro,'#8d8880','brick')
 yield
 let conteo=0
 for(const e of todos){
  k.pano(e,0,e.l,alto-.45,alto+.25,.1,remate)
  if(e.l<2.2)continue
  const esTestero=testero&&e.l>5&&Math.abs(e.dx*mayor.dx+e.dz*mayor.dz)<.4
  if(esTestero)k.pano(e,0,e.l,abajo,base+(alto-base)*corte-.45,.06,testero,'cement')
  const w=esTestero?.9:Math.min(vano,e.l*.6),N=Math.max(1,Math.floor(e.l/(esTestero?5.5:ancho))),m=e.l/N
  for(let j=0;j<N;j++){
   const u=(j+.5)*m
   if(!n){k.pano(e,u-w*.4,u+w*.4,base+1,alto-1.4,.12,esTestero?'#aaa48c':'#86604f');continue}
   const balcon=balcones&&m>2.8&&(j+conteo)%3===1
   for(let f=0;f<pisos;f++){
    const y=base+.35+f*entre,a=y+(balcon&&f?.1:.95),c=y+2.2
    k.pano(e,u-w/2,u+w/2,a,c,.1,'#5d6d75','glass')
    if(n<2)continue
    k.pano(e,u-w/2-.08,u+w/2+.08,a-.14,a,.14,'#d3ccbd')
    k.pano(e,u-.03,u+.03,a,c,.13,'#d5d6d2')
    if(balcon&&f){
     k.banda(e,u-w/2-.3,u+w/2+.3,y-.12,y+.06,.95,0,'#c6beb0')
     k.pano(e,u-w/2-.3,u+w/2+.3,y+.06,y+.95,.93,'#5b5a56')
    }
   }
   if(j%8===7)yield
  }
  if(++conteo%4===0)yield
 }
 // Cuarto de máquinas en la mitad de la cubierta.
 const [x,z]=p(mayor,mayor.l/2,-4)
 k.b.box('brick',muro,x,alto+1.2-k.h(x,z),z,5,2.6,4,Math.atan2(mayor.dz,mayor.dx))
 yield
}

export function* dibujar(b,t,n,d,altura,T){
 if(!huellas[t.id])return
 const k=util(b,altura,T)
 for(const [id,pisos,,q] of d[1]){
  if(!sustituye(id,t.id))continue
  if(id===hyatt)yield* granHyatt(k,q,n)
  else if(id===argos)yield* edificioArgos(k,q,n)
  else if(id===torres78)yield* torresSieteOcho(k,q,n)
  else if(campamento.includes(id))yield* cobertizo(k,q,id,n)
  else yield* bloque(k,q,pisos,obelisco.includes(id)?'obelisco':oriente.includes(id)?'oriente':'poniente',n)
 }
 if(t.id==='-12_22')yield* torreT6(k,n)
}

// Ningún árbol dentro de la T6, del lote cerrado ni del portal del hotel.
const dentro=(q,x,z)=>{
 let si=false
 for(let i=0,j=q.length-1;i<q.length;j=i++){
  const [a,b]=q[i],[c,d]=q[j]
  if(b>z!==d>z&&x<(c-a)*(z-b)/(d-b)+a)si=!si
 }
 return si
}
export function arboladoOnce(id,d){
 if(!huellas[id])return
 d[3]=d[3].filter(([x,z])=>{
  const [u,v]=aHotel([x,z])
  return !(dentro(huellaT6,x,z)||dentro(cercaT5,x,z)||u>-47&&u<35&&v>12&&v<32)
 })
}
// Lo construido por fuera de la huella catastral también detiene al jugador.
export function murosInstitucionales(id,rect){
 if(id!=='-12_22')return
 const enMarco=(u,v,w,l)=>rect(...enHotel([u,v]),w,l,giroHotel)
 enMarco(-39,20,14,12.5);enMarco(28,20,12,12)
 for(const [u,v] of columnasPortal)enMarco(u,v,.95,.95)
 for(const [a,c] of materasPortal)enMarco((a+c)/2,29.75,c-a,1.7)
 for(const u of arcosPaseo)enMarco(u,-46,.34,.34)
 for(const [u,v] of astas)enMarco(u,v,.2,.2)
 const [A,B,C]=huellaT6,a=eje(A,B),c=eje(B,C)
 rect((A[0]+C[0])/2,(A[1]+C[1])/2,a.l,c.l,Math.atan2(a.dz,a.dx))
 for(let i=0;i<cercaT5.length;i++){
  const e=eje(cercaT5[i],cercaT5[(i+1)%cercaT5.length])
  rect(...p(e,e.l/2),e.l,.2,Math.atan2(e.dz,e.dx))
 }
}
