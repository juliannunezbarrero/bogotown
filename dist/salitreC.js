// Ciudad Salitre, zona C: sur de La Esperanza, de la Avenida 68 a la Fiscalía. Reúne la Clínica Colombia, El Refugio y
// los conjuntos residenciales, con sus porterías. Los cerramientos van por datos (source/salitre/cerramientos_c.mjs).
import {deId,bajos,conjuntos,propios} from './salitreCDatos.js'
import {lad,con,sol,vid,met,negro,marco,tapa,ventana,baranda,bandeja,horario,centro,dentroDe,seto,tonoVidrio,semilla,sinGrano} from './salitreCPiezas.js'
import {jardines,accesos} from './salitreCJardines.js'
import * as clinica from './clinicaColombia.js'
import * as refugio from './elRefugio.js'
import {dibujarPorterias,murosPorterias,puertas} from './salitreCPorterias.js'
const {hypot,max,min,round,floor,cos,sin,PI}=Math
const celdaDe=([x,z])=>floor((x+128)/256)+'_'+floor((z+243)/256)
const hitos=new Set([...clinica.predios,refugio.cuerpo,refugio.porteria])
// De lejos (n=0) los conjuntos usan la malla reducida de la ciudad; los hitos conservan su volumen.
export const sustituye=(id,sector,n)=>hitos.has(id)||n>0&&deId.has(id)

const ANCHO={G:3.5,V:2.5,v:1.5,D:3.7,M:3,P:3.6,B:3.9,A:3.9,F:1.4,N:1.3,R:1.3}
// Envolvente convexa, para saber qué paños están hundidos detrás de la línea del edificio.
function envolvente(r){
 const p=[...r].sort((a,b)=>a[0]-b[0]||a[1]-b[1]),g=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]),m=q=>{const h=[];for(const x of q){while(h.length>1&&g(h.at(-2),h.at(-1),x)<=0)h.pop();h.push(x)}h.pop();return h}
 return [...m(p),...m(p.reverse())]
}
function hundido(h,[x,z]){
 let d=1e9
 for(let i=0;i<h.length;i++){const [a,b]=h[i],[c,e]=h[(i+1)%h.length],l=hypot(c-a,e-b)||1;d=min(d,Math.abs((x-a)*(e-b)-(z-b)*(c-a))/l)}
 return d
}
function columnas(L,s,i){
 const libre=L-.5
 if(libre<1.1)return []
 const base=[...(L<4.6?s.corto:s.ritmo)],w=q=>q.reduce((t,l)=>t+ANCHO[l],0)
 // Paños cortos: la planta de Catastro parte la fachada en salientes de 3 a 5 m, y cada uno lleva una sola pieza.
 if(L<4.6)return [[libre<2?'v':libre>2.7?[...s.ritmo].find(l=>'GMDV'.includes(l))??base[0]:s.corto,.25,libre]]
 // Si no cabe el ritmo completo, unos paños se quedan con el centro (el balcón) y otros con los extremos.
 const q=[...base]
 while(q.length>1&&w(q)*.8>libre)i%2?q.splice(q.length>>1,1):q.length%2?q.pop():q.shift()
 for(let i=0;w(q)+ANCHO[base[i%base.length]]*.6<libre;i++)q.push(base[i%base.length])
 const e=libre/w(q);let x=.25
 return q.map(l=>{const c=[l,x,ANCHO[l]*e];x+=c[2];return c})
}
// Media distancia: una faja de vidrio por piso y, encima, los machones que la cortan en ventanas. Pinta lo mismo con
// la suma de pisos y columnas en vez de su producto.
function fachadaMedia(k,s,id,i,muro,ladrilloVisto,entrante,cols,pisos,H){
 const A=H/pisos,m0=ladrilloVisto?lad:con,vanos=[]
 for(const [l,x,w] of cols){
  const c=x+w/2,fondo=!entrante&&s.fondo?.[l]
  if(l==='N')continue
  if(l==='F'||l==='R'){k.pa(con,s.canal??muro,x,0,w,H+.4,.02);continue}
  const vw=l==='G'||l==='P'||l==='B'||l==='A'||l==='D'?w*.8:l==='v'?min(.8,w*.6):w*.62
  vanos.push([c-vw/2,c+vw/2,l,fondo])
 }
 if(!vanos.length)return
 const a=vanos[0][0],b=vanos.at(-1)[1],antepecho=s.franja??0
 if(vanos.length===1||pisos*vanos.length<=pisos+vanos.length){
  for(const [x0,x1,l,fondo] of vanos){if(fondo)k.pa(con,fondo,x0-.3,.1,x1-x0+.6,H,.015);if(antepecho&&l!=='v')k.pa(con,antepecho,x0,.9,x1-x0,H-1.5,.03)
   for(let j=0;j<pisos;j++)k.pa(vid,tonoVidrio(semilla(id,i,j,round(x0*3)),s.claro),x0,j*A+.92,x1-x0,1.45,.07)}
 }else{
  // Dos mitades de faja por piso, con tonos distintos, para que se note la mezcla de cortinas.
  const h=vanos.length>>1,mitad=vanos.length>3?(vanos[h-1][1]+vanos[h][0])/2:b
  if(antepecho)k.pa(con,antepecho,a,.9,b-a,H-1.5,.03)
  for(let j=0;j<pisos;j++)for(const [x0,x1,z] of mitad<b?[[a,mitad,0],[mitad,b,1]]:[[a,b,0]])k.pa(vid,tonoVidrio(semilla(id,i,j,z),s.claro),x0,j*A+.92,x1-x0,1.45,.06)
  for(let q=0;q<vanos.length-1;q++)k.pa(m0,muro,vanos[q][1],0,vanos[q+1][0]-vanos[q][1],H+.4,.1)
 }
 // Balcones: sólo el frente de la losa o del antepecho. Marcos claros, de a uno por ventana o por pareja.
 for(const [x0,x1,l] of vanos){
  if((l==='B'||l==='A')&&s.balcon){const {losa,tipo,vuelo,cada=1}=s.balcon;for(let j=1;j<pisos;j++)if(j%cada===0){k.pa(con,losa,x0-.2,j*A-.14,x1-x0+.4,tipo==='muro'?1.06:.3,vuelo);if(tipo!=='muro')k.pa(tipo==='vidrio'?vid:sol,tipo==='vidrio'?0xa9b9bc:s.balcon.color??negro,x0-.2,j*A+.95,x1-x0+.4,.08,vuelo)}}
  if(l==='M'&&(s.marco||s.marcoArco)){const cada=s.doble?2:s.marcoArco?3:1,alto=s.doble||s.marcoArco?A+1.95:1.9;for(let j=0;j+(cada>1?1:0)<pisos;j+=cada){const y=j*A+.7;k.pa(con,s.marco??s.marcoArco,x0-.24,y+alto-.24,x1-x0+.48,.24,.13);k.pa(con,s.marco??s.marcoArco,x0-.24,y,x1-x0+.48,.24,.13)}}
 }
}
function* fachada(k,s,n,id,i,hondo,pisos,H){
 const {L}=k,A=H/pisos,entrante=hondo>.7&&L<9
 const muro=entrante&&s.entra?s.entra:s.muro,cub=n===2
 const mat=c=>s.pañete||c!==s.muro?con:lad
 k.pa(muro===s.muro&&s.nombre!=='Parque Central Ciudad Salitre'&&s.nombre!=='Punta del Este'?lad:con,muro,0,-.3,L,H+1)
 k.pa(con,s.remate,0,H+.48,L,.24,.05)
 if(L<1.6)return
 const cols=columnas(L,s,i)
 if(!cub){fachadaMedia(k,s,id,i,muro,muro===s.muro&&s.nombre!=='Parque Central Ciudad Salitre'&&s.nombre!=='Punta del Este',entrante,cols,pisos,H);return}
 for(const [q,[l,x,w]] of cols.entries()){
  const c=x+w/2,h=(j,z=0)=>semilla(id,i,j,q*5+z),tono=(j,z)=>tonoVidrio(h(j,z),s.claro)
  const fondo=s.fondo?.[l]
  if(fondo&&!entrante)k.pa(con,fondo,x+.04,.1,w-.08,H,.015)
  if(l==='N'){continue}
  if(l==='F'||l==='R'){
   if(s.canal)k.pa(con,s.canal,x,0,w,H+.4,.02)
   if(l==='R')for(let j=0;j<pisos;j+=cub?1:2)k.pa(vid,0x4a565b,c-.22,j*A+.7,.44,(cub?1:2)*A-1,.06)
   continue
  }
  let d=0
  if(l==='P'){d=.55;const c0=mat(muro);k.cu(muro===s.muro?lad:c0,muro,x+.1,A*.98,w-.2,H-A*.98-.35,-.05,d)}
  const balcon=(l==='B'||l==='A')&&s.balcon,cada=s.balcon?.cada??1
  if(l==='A'&&s.arco){
   // Remate en medio punto sobre la columna de balcones.
   const N=cub?8:4,r=w*.42
   k.cu(lad,s.muro,x+.1,H+.4,w-.2,r*.35,-1.2,.35,s.arco)
   for(let u=0;u<N;u++){const a=u*PI/N,b=(u+1)*PI/N,p=(g,R)=>k.P(c+R*cos(g),H+.4+r*.35+R*sin(g),.35);k.cara(lad,s.arco,[k.P(c,H+.4+r*.35,.35),p(a,r+.3),p(b,r+.3)],[0,0,.5,0,.5,.5]);if(cub)k.cara(sol,0x2b2420,[k.P(c,H+.4+r*.35,.37),p(a,r*.62),p(b,r*.62)].map(v=>v),[0,0,1,0,1,1])
    const t=(g,z)=>k.P(c+(r+.3)*cos(g),H+.4+r*.35+(r+.3)*sin(g),z);k.cara(lad,s.arco,[t(a,.35),t(a,-2.6),t(b,-2.6),t(b,.35)])}
  }
  for(let j=0;j<pisos;j++){
   // Desde la sexta planta el parteluz y los barrotes (y desde la octava el marco) miden menos de un píxel vistos desde la calle.
   const y=j*A,uno=j===0,alta=j>4,nv=j>6?1:n
   if(uno&&s.bajos){k.pa(con,s.bajos,x,.05,w,A*.98,.03);k.pa(sol,0x4d5355,c-w*.3,.1,w*.6,A-.6,.05);continue}
   if(uno&&s.bajosPlaca&&q%2)k.pa(con,s.bajosPlaca,x+.1,.35,w-.2,1.7,.02)
   if(balcon&&!uno&&j%cada===0){
    const {losa,tipo,vuelo,color}=s.balcon,a=c-w*.45,z=w*.9
    ventana(k,c-w*.4,y+.14,w*.8,2.12,tono(j),.0,nv,negro,alta?1:2)
    if(tipo==='curvo'){
     bandeja(k,c,y-.12,z,.2,0,vuelo,losa,n)
     const N=cub?6:2,p=Array.from({length:N+1},(_,m)=>[a+z*m/N,vuelo*(.55+.45*sin(PI*m/N))-.05]);baranda(k,[[a,.02],...p,[a+z,.02]],y+.05,.95,n,color??negro,alta?1.3:.5,true)
    }else{
     k.cu(con,losa,a,y-.14,z,tipo==='muro'?1.06:.22,-.02,vuelo)
     if(tipo==='barrote')baranda(k,[[a,.02],[a,vuelo-.05],[a+z,vuelo-.05],[a+z,.02]],y+.06,.95,n,color??negro,alta?1.3:.5,true)
     if(tipo==='vidrio'){k.pa(vid,0xa9b9bc,a,y+.1,z,.85,vuelo-.03);k.pa(sol,negro,a,y+.95,z,.05,vuelo-.02)}
    }
    continue
   }
   if(l==='D'){for(const t of [-1,1])ventana(k,c+t*w*.23-w*.19,y+.95,w*.38,1.4,tono(j,t+2),d,nv,s.carpinteria??negro,alta?1:2);if(s.franja&&j)k.pa(con,s.franja,x+.15,y-.22,w-.3,1.1,.03);continue}
   const vw=l==='G'||l==='P'||balcon?w*.8:l==='v'?min(.8,w*.6):w*.62,vh=l==='v'?1.05:l==='G'?1.55:1.42,ya=y+(l==='v'?1.2:l==='G'?.82:.95)
   if(s.franja&&j&&l!=='v')k.pa(con,s.franja,c-vw/2-.05,y+ya-y-(A-vh)+.03,vw+.1,A-vh-.06,.03)
   const m=l==='M'?s.marco:0,suelto=s.marcoSuelto&&l==='V'&&h(j)%9===0?s.marcoSuelto:0
   if(l==='M'&&s.marcoArco){
    // Marco claro que abraza dos pisos y remata en arco rebajado.
    if(j%3===0&&j+1<pisos){k.cu(con,s.marcoArco,c-vw/2-.3,ya-.35,vw+.6,A+vh+.5,-.02,.16);const N=cub?6:3,R=vw/2+.3;for(let u=0;u<N;u++){const g=u*PI/N,f=(u+1)*PI/N,p=e=>k.P(c+R*cos(e),ya+A+vh+.15+.5*sin(e),.16);k.cara(con,s.marcoArco,[k.P(c,ya+A+vh+.15,.16),p(g),p(f)],[0,0,.3,0,.3,.3])}}
    ventana(k,c-vw/2,ya,vw,vh,tono(j),j%3===2?0:.16,nv,negro,alta?1:2);continue
   }
   if(m&&s.doble){
    if(j%2===0&&j+1<pisos)k.cu(con,m,c-vw/2-.28,ya-.3,vw+.56,A+vh+.6,-.02,.2)
    if(j%2&&cub)k.pa(lad,s.muro,c-vw/2,ya-(A-vh)+.1,vw,A-vh-.2,.21)
    ventana(k,c-vw/2,ya,vw,vh,tono(j),pisos%2&&j===pisos-1?0:.2,nv,negro,alta?1:2);continue
   }
   if(m||suelto){k.cu(con,m||suelto,c-vw/2-.24,ya-.24,vw+.48,vh+.48,-.02,suelto?.4:.18);d=suelto?.4:.18}
   ventana(k,c-vw/2,ya,vw,vh,tono(j),d,nv,s.carpinteria??negro,l==='v'||alta?1:2)
   if(m||suelto)d=0
   if(l==='G'&&s.reja&&cub&&j&&!alta)baranda(k,[[c-vw/2,.32],[c+vw/2,.32]],ya-.25,.75,n,negro,.5,true)
   if(s.pocos===l&&j>0&&j<5&&!uno){k.cu(con,s.balcon.losa,c,y-.1,w*.62,.2,-.02,s.balcon.vuelo);if(cub)k.pa(vid,0xa9b9bc,c,y+.1,w*.62,.8,s.balcon.vuelo-.03)}
  }
  if(s.pergola&&l==='B'&&cub)for(let t=0;t<5;t++)k.bo(sol,0x5e5a52,x+w*t/5,H+2.3,.12,.18,-2.6,1)
  if(q%2)yield
 }
}
// Un paño que mira a otra pared a menos de siete metros (patios de luces y pasos entre torres) sólo se ve al sesgo: le
// basta la fachada de media distancia.
const encerrado=(k,anillos)=>k.L<9&&[2,4.5,7].some(d=>{const [x,z]=k.xz(k.L/2,d);return anillos.some(r=>x>r.x0&&x<r.x1&&z>r.z0&&z<r.z1&&dentroDe(x,z,r))})
function* edificio(b,T,s,id,anillos,ring,n,altura){
 const r=horario(ring),c=centro(r),base=altura(...c),pisos=s.pisos,H=pisos*2.72+.2,h=envolvente(r)
 for(let i=0;i<r.length;i++){
  const k=marco(b,r[i],r[(i+1)%r.length],base,altura)
  yield* fachada(k,s,n===2&&encerrado(k,anillos)?1:n,id,i,hundido(h,k.xz(k.L/2)),pisos,H);yield
 }
 tapa(b,T,r,H+.3,con,0x9a978d,base,altura)
 // Cuartos de máquinas y tanque donde la cubierta tiene fondo.
 const largo=marco(b,r[0],r[1],base,altura),ancho=Math.sqrt(hypot(...[0,1].map(e=>max(...r.map(p=>p[e]))-min(...r.map(p=>p[e])))))
 const puestos=[c,...r.map(p=>[(p[0]+c[0])/2,(p[1]+c[1])/2])].filter(([x,z])=>[[3,3],[-3,3],[3,-3],[-3,-3]].every(([u,v])=>dentroDe(x+u,z+v,r)))
 for(const p of puestos.length?[puestos[0],...puestos.slice(3,4)]:[]){
  const u=largo.u,v=largo.v,k=marco(b,[p[0]-u*2,p[1]-v*2],[p[0]+u*2,p[1]+v*2],base,altura)
  k.bo(s.pisos>14?con:lad,s.pisos>14?s.canal??s.remate:s.muro,0,H+.3,4,2.7,-1.8,1.8,0x8f8c83)
 }
 yield
}
// Hotel DoubleTree, Carrera 60: machones de ladrillo más altos que el cuerpo, fajas de concreto con ventana corrida en
// los frentes largos y, en las puntas, la columna de balcones de concreto en zigzag.
function* hotel(b,T,s,id,ring,n,altura){
 const r=horario(ring),base=altura(...centro(r)),A=2.95,H=s.pisos*A+1.6,gris=0x9a978a
 for(const [i,a] of r.entries()){
  const k=marco(b,a,r[(i+1)%r.length],base,altura),{L}=k
  k.pa(lad,s.muro,0,-.3,L,H+.3)
  if(L>20){
   const x0=5.5,w=L-11
   for(const x of [0,L-5.5])k.cu(lad,s.muro,x,0,5.5,H+2.4,-.6,.5)
   k.pa(con,gris,x0,4.4,w,H-4.4,.04);k.pa(vid,0x4b565a,x0,.5,w,3.4,.05)
   k.pa(sol,0x4a4b4c,L-6.1,4.4,.5,H-4.4,.1)
   for(let j=1;j<s.pisos;j++){
    const y=1.6+j*A+.95,N=n===2?round(w/1.5):round(w/3);k.pa(sol,0xd9d9d3,x0+.2,y,w-1,1.45,.07)
    for(let q=0;q<N;q++)if(semilla(id,i,j,q)%5<2)k.pa(vid,[0x59656a,0x7d898c][q%2],x0+.25+q*(w-1)/N,y+.08,(w-1)/N-.1,1.28,.1)
    if(j%4===0)yield
   }
  }else if(L>10){
   const c=L/2
   k.cu(con,gris,c-2.2,3.2,4.4,H-3.2,-.05,.12)
   for(let j=1;j<s.pisos;j++){
    const y=1.6+j*A,p=[[c-2.1,.12],[c-.9,1.75],[c+2.1,.75],[c+2.1,.12]]
    k.pa(vid,0x465055,c-1.8,y+.1,3.6,2.2,.15)
    for(let q=0;q<3;q++){const [x,d]=p[q],[u,v]=p[q+1];k.cara(con,gris,[k.P(x,y-.25,d),k.P(u,y-.25,v),k.P(u,y+.95,v),k.P(x,y+.95,d)],[0,0,1,0,1,.4,0,.4])}
    for(const [t,o] of [[y+.95,1],[y-.25,0]]){const q=p.map(([x,d])=>k.P(x,t,d));k.cara(con,0x86847a,o?q:q.reverse(),[0,0,.4,.5,1,.3,1,0])}
    for(const x of [1.4,L-2.5])ventana(k,x,y+.9,1.1,1.35,tonoVidrio(semilla(id,i,j,x>3?2:1),.6),0,n)
    if(j%6===0)yield
   }
  }
  yield
 }
 tapa(b,T,r,H+.1,con,0x9a978d,base,altura);yield
}
// Salón comunal o portería de una planta: ladrillo, ventanal y losa.
function* salon(b,T,s,id,ring,n,altura){
 const H=bajos.get(id);if(!H)return
 const r=horario(ring),base=altura(...centro(r)),claro=s.muro===0xd8d0bf||s.pergola
 for(const [i,a] of r.entries()){
  const k=marco(b,a,r[(i+1)%r.length],base,altura)
  k.pa(claro?con:lad,s.muro,0,-.3,k.L,H+.3);k.cu(con,0xa9a69b,0,H-.12,k.L,.4,-.05,.14)
  if(k.L>3)for(let q=0,N=round(k.L/3.4);q<N;q++)ventana(k,(q+.5)*k.L/N-1,.9,2,H>4.4?1.9:1.6,0x55636a,.0,n)
 }
 tapa(b,T,r,H+.1,con,0x9a978d,base,altura);yield
}
// Hilera de casas de tres pisos: cada unidad con ventanal, balcón de baranda, ventana de marco claro en voladizo y
// cubierta a una sola caída entre culatas.
function* casas(b,T,s,id,ring,n,altura){
 const r=horario(ring),c=centro(r),base=altura(...c),H=8.1
 const ks=r.map((a,i)=>marco(b,a,r[(i+1)%r.length],base,altura)),L0=max(...ks.map(k=>k.L))
 for(const [i,k] of ks.entries()){
  k.pa(lad,s.muro,0,-.3,k.L,H+.3);k.pa(lad,0xa35538,0,H-.05,k.L,.3,.04)
  if(k.L<5||k.L<L0*.55){if(k.L>4&&n)for(let j=1;j<3;j++)ventana(k,k.L/2-.5,j*2.7+.9,1,1.2,tonoVidrio(semilla(id,i,j,0)),0,n);continue}
  const N=max(1,round(k.L/5.6)),w=k.L/N
  for(let q=0;q<N;q++){
   const x=q*w,t=(j,z)=>tonoVidrio(semilla(id,i,j,q*3+z),.5)
   if(q%2===0&&n)k.cu(lad,s.muro,x+w*.52,5.35,w*.4,H-5.35,-.05,.55)
   const d=q%2===0?.55:0
   if(n)k.cu(con,s.marco,x+w*.72-.95,5.85,1.9,1.7,d-.05,d+.12)
   ventana(k,x+w*.72-.75,6.05,1.5,1.3,t(2,0),d+.12*(n>0),n);ventana(k,x+w*.25-.6,6.05,1.2,1.3,t(2,1),0,n)
   ventana(k,x+w*.25-.95,2.85,1.9,2.15,t(1,0),0,n);ventana(k,x+w*.72-.7,3.6,1.4,1.3,t(1,1),0,n)
   if(n){k.cu(con,0x8f8b82,x+w*.25-1.2,2.62,2.4,.16,-.02,.8);baranda(k,[[x+w*.25-1.15,.75],[x+w*.25+1.15,.75]],2.8,.95,n)
    k.pa(sol,0xd8d5cc,x+w*.25-.5,.05,1,2.15,.04);k.pa(vid,0x59666b,x+w*.72-1,.5,2,1.6,.05)}
   if(n===2&&q)k.va(0x7c7a74,[x,0,.07],[x,H,.07],.05,5)
  }
  yield
 }
 // Cubierta a dos aguas sobre el eje largo si la planta es un rectángulo; si no, terraza.
 const l=ks.findIndex(k=>k.L===L0),k=ks[l]
 if(r.length===4){
  const F=ks[(l+1)%4].L,z=H+1.5
  k.losa(con,0xa86a50,[[0,H+.2,.15],[L0,H+.2,.15],[L0,z,-F/2],[0,z,-F/2]]);k.losa(con,0x955c46,[[0,z,-F/2],[L0,z,-F/2],[L0,H+.2,-F-.15],[0,H+.2,-F-.15]])
  for(const x of [0,L0])k.doble(lad,s.muro,[[x,H,0],[x,H,-F],[x,z,-F/2]])
 }else tapa(b,T,r,H,con,0xa0705c,base,altura)
 yield
}
// Antejardín detrás de la reja: pasto, setos bajos y arbustos podados en bola.
function* antejardines(b,id,n,altura){
 for(const [i,q] of (jardines[id]??[]).entries()){
  const p=[[q[0],q[1]],[q[2],q[3]],[q[4],q[5]],[q[6],q[7]]],h=q[8]
  // De cara al cielo: la reja corre hacia la derecha de quien mira desde afuera.
  b.face('grass',p.map(([x,z])=>[x,.21,z]),0xffffff,p.flatMap(([x,z])=>[x*.25,z*.25]))
  if(n<2)continue
  const k=marco(b,p[0],p[1],altura(...p[0]),altura)
  if(h<2)seto(k,.2,k.L-.4,-1.5,-.7,.1,.6,n)
  else if(h<4){const r=h===2?.75:.55,N=7,M=4,c=k.L/2,g=(i,j)=>{const a=i*2*PI/N,t=-PI/2+j*PI/M;return k.P(c+r*cos(t)*cos(a),.2+r+r*sin(t),-1.5-r*cos(t)*sin(a))}
   for(let i=0;i<N;i++)for(let j=0;j<M;j++)k.cara(sol,j>1?0x4b6b34:0x39542a,j===0?[g(i,0),g(i+1,1),g(i,1)]:j===M-1?[g(i,j),g(i+1,j),g(i,M)]:[g(i,j),g(i+1,j),g(i+1,j+1),g(i,j+1)],j===0||j===M-1?[0,0,1,0,1,1]:undefined)}
  if(i%8===7)yield
 }
}
export function* dibujar(b,t,n,d,altura,T){
 b=sinGrano(b,n)
 const anillos=n===2?d[1].filter(p=>!bajos.has(p[0])).map(p=>{const r=p[3],X=r.map(q=>q[0]),Z=r.map(q=>q[1]);return Object.assign([...r],{x0:min(...X),x1:max(...X),z0:min(...Z),z1:max(...Z)})}):[]
 for(const [id,,,ring] of d[1]){
  if(clinica.predios.has(id)||id===refugio.porteria)continue
  if(id===refugio.cuerpo){const r=horario(ring);yield* refugio.dibujarCuerpo(b,T,r,n,altura,altura(...centro(r)),tapa);continue}
  const s=n>0&&deId.get(id)
  if(!s)continue
  if(bajos.has(id))yield* salon(b,T,s,id,ring,n,altura)
  else if(s.hotel)yield* hotel(b,T,s,id,ring,n,altura)
  else if(s.casas)yield* casas(b,T,s,id,ring,n,altura)
  else yield* edificio(b,T,s,id,anillos,ring,n,altura)
 }
 if(t.id===clinica.celda)yield* clinica.dibujar(b,T,n,d,altura)
 if(t.id==='-14_23')yield* refugio.dibujarPorteria(b,n,altura)
 if(n){yield* antejardines(b,t.id,n,altura);yield}
 if(n)yield* dibujarPorterias(b,T,t.id,n,altura)
}
export function murosInstitucionales(id,rect){
 if(id===clinica.celda)clinica.muros(rect)
 if(id==='-14_23')refugio.muros(rect)
 murosPorterias(id,rect)
}
// Despeja los árboles del censo que quedan dentro de una portería.
export function arboladoOnce(id,d){
 d[3]=d[3].filter(([x,z])=>!accesos.some(a=>hypot(a[0]-x,a[1]-z)<3.6))
 const libres=puertas.filter(p=>celdaDe(p.en)===id)
 if(id==='-14_23')d[3]=d[3].filter(([x,z])=>{const [u,v]=refugio.eje,a=x-refugio.origen[0],b=z-refugio.origen[1],s=a*u+b*v,f=-a*v+b*u;return Math.abs(s)>10.5||f<-5||f>7})
 if(libres.length)d[3]=d[3].filter(([x,z])=>!libres.some(p=>p.tapa(x,z)))
}
export {conjuntos,propios}
