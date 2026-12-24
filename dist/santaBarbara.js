// Santa Bárbara Occidental, de la 116 a la 127 y de la Autopista a la 15: edificios de ladrillo con balcones, jardineras y
// parqueo al frente, oficinas de vidrio, y el comercio de la 122 y la Carrera 19. Las fichas salen de source/santaBarbara/datos.py. El resto del barrio lo viste la receta mediaSantaBarbara.
// Sin materiales nuevos. El detalle va sólo en los frentes a la calle; costados, media distancia y lejos, en una pieza ('urbano').
import {edificios,arboles,muebles} from './santaBarbaraDatos.js'
import {dibujarParques} from './parques.js'
import {piezas} from './casasPiezas.js'
import {dentro,lados,pinceles,cotas,seto} from './pinceles.js'
const {hypot,max,min,round,floor,abs,atan2,cos,sin,PI,ceil}=Math
const LAD='ladrilloFoto',PB=3,PISO=2.75,TIENDA=3.7,BAJOS=3
export const celdasSantaBarbara=[...new Set([...Object.keys(edificios),...Object.keys(arboles),...Object.keys(muebles)])]
export const sustituye=(id,c)=>!!edificios[c]?.[id]
export const altoDe=([f,,pisos])=>f==='local'?TIENDA*min(2,pisos)+(pisos>2?3:0)+.7:PB+(pisos-1)*PISO+.6
export function arboladoOnce(id,d){
 for(const a of arboles[id]??[])if(!d[3].some(([x,z])=>(x-a[0])**2+(z-a[1])**2<4))d[3].push([...a])
 // Los locales con aviso genérico pegados a estos predios sobran: la vitrina ya va en el edificio.
 const mios=Object.values(edificios[id]??{}).map(e=>e[3]);if(d[6]?.length)d[6]=d[6].filter(([x,z])=>!mios.some(r=>junto(r,x/10,z/10)<1.6||dentro(r,x/10,z/10)))
}
function junto(r,x,z){let d=99;for(let i=0,j=r.length-2;i<r.length;j=i,i+=2){const a=r[i]-r[j],c=r[i+1]-r[j+1],t=max(0,min(1,((x-r[j])*a+(z-r[j+1])*c)/(a*a+c*c||1)));d=min(d,hypot(x-r[j]-a*t,z-r[j+1]-c*t))}return d}
// Frentes a la calle con su antejardín, y el lado de la entrada: el más largo.
export const frentes=([,,,r,f])=>lados(r).filter(l=>f[l.i]>=10&&l.L>3).map(l=>({...l,D:f[l.i]-10}))
export function principal(e){let m=-1,L=0;for(const f of frentes(e))if(f.L>L){L=f.L;m=f.i}return m}
// Garaje y portería; entre ellos y los extremos, las jardineras.
export const pasos=L=>L>12?[[.8,5.8],[L*.6-1.4,L*.6+1.4]]:L>7.5?[[.5,4.6],[L-2.6,L-.5]]:[[L/2-1.2,L/2+1.2]]
export function verdes(L,si){if(!si)return L>2?[[.2,L-.2]]:[];const o=[];let t=.2;for(const [a,c] of pasos(L)){if(a-t>.9)o.push([t,a-.15]);t=c+.15}if(L-t>1)o.push([t,L-.2]);return o}
export function murosInstitucionales(id,rect){
 for(const [tipo,x,z,a] of muebles[id]??[]){const [w,f]={luz:[.2,.2],gym:[1.1,.6],juego:[1.5,3]}[tipo];rect(x,z,w,f,a)}
 for(const e of Object.values(edificios[id]??{})){if(e[0]==='local')continue;const p=principal(e)
  for(const {x,z,u,v,D,L,i} of frentes(e))if(D>=1.4)for(const [a,c] of verdes(L,i===p))rect(x+u*(a+c)/2+v*(D-.6),z+v*(a+c)/2-u*(D-.6),c-a,.9,atan2(v,u))}
}
const azar=(id,k)=>{const h=sin(id%99991*12.9898+k*78.233)*43758.5453;return h-floor(h)}

// De lejos sobran los quiebres de uno o dos metros: el contorno pierde esos vértices.
function simple(r,f,t){
 r=[...r];f=[...f]
 for(let k=0,N=r.length/2;N>4&&k<N;){const a=(k+N-1)%N*2,c=(k+1)%N*2,b=k*2,L=hypot(r[c]-r[a],r[c+1]-r[a+1])||1,d=abs((r[c]-r[a])*(r[b+1]-r[a+1])-(r[c+1]-r[a+1])*(r[b]-r[a]))/L
  if(d<t){f[a/2]=max(f[a/2],f[k]);r.splice(b,2);f.splice(k,1);N--;k=max(0,k-1)}else k++}
 return [r,f]
}
// También levanta los de bellaSuiza.js.
export function edificio(b,n,id,ficha,altura,T,mats){
 const [familia,op,pisos,,,atico]=ficha,[ring,frente]=n<2?simple(ficha[3],ficha[4],n?1.2:2.2):[ficha[3],ficha[4]],[piso,suelo]=cotas(ring,altura),cuenta={n:abs(id)%50},{rgb,pon,lado,planta,caja}=pinceles(b,altura,T,piso,cuenta)
 const local=familia==='local',CON=n===2?'concretoFoto':LAD,MURO=op.h||local?CON:LAD,muro=rgb(op.c),sombra=muro.clone().multiplyScalar(.42),alfajia=muro.clone().multiplyScalar(1.14)
 const oscuro=rgb('#26282a'),losa=rgb(op.b?.[0]==='#'?op.b:'#cfccc3'),techo=rgb('#a9a69c'),VID=op.v??(familia==='cinta'?'#7d8b8e':'#5e737a'),serie=abs(id)%3,S=lados(ring),pral=principal(ficha)
 const cuerpo=atico?pisos-1:pisos,Y=k=>k?PB+(k-1)*PISO:0,y1=local?altoDe(ficha)-.7:Y(cuerpo),tope=y1+(local?.7:.6)
 const lisa=(h,L,l,t,p,abierta)=>{
  if(!abierta){pon('urbano',[h.P(0,l),h.P(0,t),h.P(L,t),h.P(L,l)],muro,[0,-2,0,-2,0,-2,0,-2]);return}
  const B=max(1,round(L/3.4)),a=(2+serie)*1024+256+128,k=min(15,p),v=k*512+((familia==='vidrio'?8:4)+(op.h||local?2:0))*16+.25
  pon('urbano',[h.P(0,l),h.P(0,t),h.P(L,t),h.P(L,l)],muro,[a,v,a,v+k,a+B,v+k,a+B,v])
 }
 const nivel=local?min(2,pisos):cuerpo
 if(n<2){
  for(const l of S)if(l.L>.05)lisa(lado(l),l.L,suelo,tope,nivel,frente[l.i]>1&&l.L>2.6)
  planta(ring,tope-.05,'urbano',techo)
  const alto=n&&atico&&simple(atico,atico,2)[0];if(alto)for(const l of lados(alto))if(l.L>.05)lisa(lado(l),l.L,y1,Y(pisos)+.3,1,false)
  if(alto)planta(alto,Y(pisos)+.3,'urbano',techo)
  return
 }
 for(const l of S){
  const {L,i}=l,F=frente[i],h=lado(l),{cara,tapa}=h;if(L<.05)continue
  if(F<10||L<2.2){
   if(F>1&&L>2.6)lisa(h,L,suelo,y1,nivel,true),cara(MURO,muro,0,L,y1,tope);else cara(MURO,muro,0,L,suelo,tope)
   if(F>1)cara(MURO,sombra,L,0,y1,tope,-.18);continue
  }
  cara(MURO,muro,0,L,suelo,tope);tapa(MURO,alfajia,0,L,tope,-.2,.05);cara(MURO,sombra,L,0,y1,tope,-.2)
  if(local){tienda(h,l,F-10,i===pral);continue}
  ({balcon,cinta,franja,suelta,vidrio,reticula})[familia](h,L,min(1.15,max(.35,F-10)))
  bajos(h,l,F-10,i===pral)
 }
 planta(ring,y1+.02,CON,techo)
 // Cubo de color sobre el local (Carrera 18 # 121-56), al borde de la calle.
 if(op.k){const q=S[pral],x=q.x+q.u*q.L*.6-q.v*2.7,z=q.z+q.v*q.L*.6+q.u*2.7;if(dentro(ring,x,z))caja('solid',rgb(op.k),x,z,y1,5,3.6,4.6,atan2(q.v,q.u))}
 if(atico)ultimo();else{let X=0,Z=0;const m=ring.length/2;for(let i=0;i<ring.length;i+=2){X+=ring[i]/m;Z+=ring[i+1]/m}const q=S[max(0,pral)];if(!local&&dentro(ring,X,Z))caja(MURO,muro,X,Z,y1,4,2.4,3,atan2(q.v,q.u))}
 // Vano con marco oscuro en los pisos bajos; arriba, el vidrio solo.
 function ventana({cara,tapa,cristal},a,e,l,t,k,o=.035){
  if(k<=BAJOS)cara('solid',oscuro,a-.06,e+.06,l-.06,t+.06,o-.015);cristal(a,e,l,t,o,VID)
  if(k<=BAJOS){if(e-a>1.5)cara('solid',oscuro,(a+e)/2-.03,(a+e)/2+.03,l,t,o+.02);tapa(MURO,alfajia,a-.1,e+.1,l-.06,0,.1)}
 }
 function baranda({P,cara,pared,cristal},a,e,y,o,k){
  if(op.b==='vidrio'){cristal(a,e,y+.05,y+1,o,'#8fa6ad');cara('solid',oscuro,a,e,y+1,y+1.05,o+.01);return}
  for(const q of k<=BAJOS?[.3,.55,.8,1.02]:[.5,1.02]){cara('solid',oscuro,a,e,y+q-.022,y+q+.022,o);if(k<=BAJOS)pared('solid',oscuro,a,0,a,o,y+q-.022,y+q+.022),pared('solid',oscuro,e,o,e,0,y+q-.022,y+q+.022)}
 }
 function balcon(h,L,sale){
  const c=max(1,round((L-.8)/3.7)),g=(L-.8)/c,par=serie%2,macizo=op.b==='ladrillo'
  for(let j=0;j<c;j++){
   const s=.4+(j+.5)*g,w=min(1.35,g/2-.35),es=c<2||(j+par)%2===0
   for(let k=1;k<cuerpo;k++){
    const y=Y(k);if(!es){ventana(h,s-w*.82,s+w*.82,y+.75,y+2.25,k);continue}
    const a=s-w-.2,e=s+w+.2;h.cara('solid',oscuro,s-w-.05,s+w+.05,y,y+2.32,.02);h.cristal(s-w,s+w,y+.06,y+2.26,.035,VID)
    if(macizo){h.repisa(MURO,muro,a,e,y-.22,y+.85,sale,alfajia);continue}
    h.repisa('solid',losa,a,e,y-.2,y+.04,sale);baranda(h,a+.04,e-.04,y,sale-.05,k)
   }
  }
 }
 function cinta(h,L){
  const {cara,tapa,cristal,repisa}=h,a=.3,e=L-.3,faja=op.h?muro.clone().multiplyScalar(1.05):muro
  for(let k=1;k<cuerpo;k++){
   const y=Y(k);if(k<=BAJOS)repisa(MURO,faja,a-.1,e+.1,y-.3,y+.7,.2,alfajia);else{cara(MURO,faja,a-.1,e+.1,y-.3,y+.7,.2);tapa(MURO,alfajia,a-.1,e+.1,y+.7,0,.2)}
   cristal(a,e,y+.7,y+2.45,.05,VID);if(op.r)cara('solid',oscuro,a,e,y+.98,y+1.03,.19)
   if(k<=BAJOS){const m=max(2,round((e-a)/1.9));for(let j=0;j<=m;j++){const s=a+(e-a)*j/m;cara('solid',oscuro,s-.03,s+.03,y+.7,y+2.45,.08)}}
  }
  repisa(MURO,faja,a-.1,e+.1,y1-.3,tope+.02,.2,alfajia)
 }
 function franja(h,L){
  const {cara}=h,c=max(1,round(L/3.3)),g=L/c,tono=rgb(op.f)
  for(let j=0;j<c;j++){
   const ancha=(j+serie)%3===1||c<2,s=(j+.5)*g;if(ancha)cara('concretoFoto',tono,j*g+.1,(j+1)*g-.1,PB-.2,tope,.07)
   for(let k=1;k<cuerpo;k++){const y=Y(k),w=ancha?g/2-.3:min(.75,g/2-.4);ventana(h,s-w,s+w,y+(ancha?.55:.8),y+2.25,k,ancha?.1:.035)}
  }
 }
 function suelta(h,L){
  const c=max(1,round((L-1)/3.1)),g=(L-1)/c
  for(let k=1;k<cuerpo;k++){
   const y=Y(k);if(op.e)for(const [a,e] of [[0,1.7],[L-1.7,L]])h.cristal(a,e,y+.5,y+2.3,.04,VID) // Esquina en vidrio.
   for(let j=op.e?1:0;j<c-(op.e?1:0);j++){const s=.5+(j+.5)*g,w=(j+serie)%3===0?.55:min(1.15,g/2-.35);ventana(h,s-w,s+w,y+.8,y+2.2,k)}
   if(k<=BAJOS)h.cara(MURO,alfajia,0,L,y-.12,y+.02,.03)
  }
 }
 function vidrio(h,L){
  const {cara,cristal,tapa}=h,a=.55,e=L-.55,y0=op.z?PB+.9:PB
  for(let k=1;k<cuerpo;k++){const y=Y(k),l=max(y0,y);cristal(a,e,l,y+PISO-.12,.05,VID);cara('solid',oscuro,a,e,y+PISO-.12,y+PISO,.06);if(op.z){cara(CON,muro,a,e,y+.95,y+1.03,.35);tapa(CON,muro,a,e,y+1.03,.05,.35)}}
  const m=max(2,round((e-a)/1.6));for(let j=0;j<=m;j++){const s=a+(e-a)*j/m;cara('solid',oscuro,s-.03,s+.03,y0,y1,.075)}
 }
 function reticula(h,L){
  const c=max(1,round(L/3)),g=L/c;for(let k=1;k<cuerpo;k++)for(let j=0;j<c;j++)ventana(h,j*g+.3,(j+1)*g-.3,Y(k)+.5,Y(k)+2.3,k)
  for(let k=1;k<=cuerpo;k++)h.cara(CON,alfajia,0,L,Y(k)-.16,Y(k)+.05,.06)
 }
 // Primer piso: garaje de listones, portería de vidrio bajo una losa, vidrios altos y jardineras.
 function bajos(h,{x,z,u,v,L},D,si){
  const {cara,cristal,repisa}=h,cota=s=>min(.5,max(-1.6,altura(x+u*s,z+v*s)-piso+.12))
  if(op.z&&L>5){// Zócalo comercial: vitrina corrida y faja.
   const c=max(1,round(L/4.6)),g=L/c;repisa(CON,op.h?alfajia:muro,0,L,PB-.05,PB+.75,.55);for(let j=0;j<c;j++){const y=cota((j+.5)*g);cara('solid',oscuro,j*g+.2,(j+1)*g-.2,y,PB-.1,.02);cristal(j*g+.3,(j+1)*g-.3,y+.15,PB-.2,.04,'#55666c')}
   piso1(x,z,u,v,0,L,D);return
  }
  for(const [a,e] of verdes(L,si))if(e-a>1.6)cristal(a+.35,e-.35,1.35,2.35,.03,VID)
  if(!si){jardin(x,z,u,v,L,D,false);return}
  const p=pasos(L),puerta=p.at(-1),listones=rgb(serie?'#7a4a2f':'#3c3f42')
  if(p.length>1){const [a,e]=p[0],y=cota((a+e)/2);cara('solid',oscuro,a,e,y,y+2.4,.03);for(let k=0;k<6;k++)cara('solid',listones,a+.06,e-.06,y+.07+k*.39,y+.4+k*.39,.05)}
  const [a,e]=puerta,y=cota((a+e)/2),m=(a+e)/2
  cara('solid',oscuro,a,e,y,y+2.5,.03);cristal(a+.07,e-.07,y+.06,y+2.42,.05,'#55666c');for(const s of [-.45,.45])cara('solid',oscuro,m+s-.03,m+s+.03,y,y+2.42,.07)
  repisa('solid',losa,a-.3,e+.3,y+2.58,y+2.8,min(1.5,max(.5,D-.2)))
  jardin(x,z,u,v,L,D,true)
 }
 // Piso duro del antejardín, sobre el terreno.
 function piso1(x,z,u,v,a,e,D,tono='#e8d6c8'){
  if(D<.5)return
  const Q=(s,o)=>[x+u*s+v*o,.3,z+v*s-u*o],m=ceil((e-a)/7);for(let k=0;k<m;k++){const p=a+(e-a)*k/m,q=a+(e-a)*(k+1)/m;b.face('pavers',[Q(p,D),Q(p,0),Q(q,0),Q(q,D)],rgb(tono),[p/2.6,D/2.6,p/2.6,0,q/2.6,0,q/2.6,D/2.6])}
 }
 function jardin(x,z,u,v,L,D,si){
  if(si)for(const [a,e] of pasos(L))piso1(x,z,u,v,a,e,D)
  if(D<1.4)return
  // Jardinera de ladrillo al borde del andén con seto dorado o verde.
  const f=D-.18,Q=(s,y,o)=>[x+u*s+v*o,y,z+v*s-u*o],lad=op.h?rgb('#a86a50'):muro,reja=op.q==='reja'&&mats['carpinteria-media']&&piezas.bme_r1,piedra=op.q==='piedra'&&mats['pielPopular-media'],alto=op.q==='alta'||op.q==='piedra'?1.15:reja?.6:.45+.35*azar(id,7),tono=azar(id,8)<.55&&!op.q?'#e8d45c':'#a9bd8a'
  for(const [a,e] of verdes(L,si)){
   const m=ceil((e-a)/7);for(let k=0;k<m;k++){const p=a+(e-a)*k/m,q=a+(e-a)*(k+1)/m;const w=[Q(p,-.1,f),Q(p,alto,f),Q(q,alto,f),Q(q,-.1,f)];if(piedra){const A=448-p/1.8,E=448-q/1.8;b.face('pielPopular-media',w,rgb('#e8dcc4'),[A,0,A,alto/1.8,E,alto/1.8,E,0])}else b.face(LAD,w,lad,[-p/3,0,-p/3,alto/3,-q/3,alto/3,-q/3,0]);b.face(LAD,[Q(p,alto,f),Q(p,alto,f-.28),Q(q,alto,f-.28),Q(q,alto,f)],alfajia,[-p/3,0,-p/3,.1,-q/3,.1,-q/3,0])
    // Reja negra sobre el murete, con una hoja de la lámina por tramo.
    if(reja){const [A,G,E,L]=reja,c=max(1,round((q-p)/2.6));for(let j=0;j<c;j++){const s=p+(q-p)*j/c,t=p+(q-p)*(j+1)/c;b.face('carpinteria-media',[Q(s,alto,f-.14),Q(s,alto+1.35,f-.14),Q(t,alto+1.35,f-.14),Q(t,alto,f-.14)],rgb('#3c3f42'),[E,1-G,E,1-L,A,1-L,A,1-G])}}
    const [X,,Z]=Q(p,0,f-.62),[X2,,Z2]=Q(q,0,f-.62);seto(b,T,mats,X,Z,X2,Z2,.66,alto+.38,tono)}
   for(const [s,w] of [[a,1],[e,-1]]){const p=[Q(s,-.1,f-.95),Q(s,alto,f-.95),Q(s,alto,f),Q(s,-.1,f)];b.face(LAD,w>0?p:p.reverse(),sombra,[0,0,0,.2,.3,.2,.3,0])}
  }
 }
 function ultimo(){
  const y2=Y(pisos);let N=0
  for(const l of lados(atico)){
   const h=lado(l);if(l.L<.05)continue
   h.cara(MURO,muro,0,l.L,y1,y2+.3);h.cara(MURO,sombra,l.L,0,y2,y2+.3,-.18);if(l.L<4)continue
   h.cristal(.5,l.L-.5,y1+.2,y1+2.35,.04,VID)
   if(N++<1&&serie){const a=.7,e=l.L*.6;for(const s of [a,e])h.cara('solid',oscuro,s-.05,s+.05,y1,y1+2.4,1.9);for(let j=0;j<5;j++){const s=a+(e-a)*j/4;h.tapa('solid',oscuro,s-.05,s+.05,y1+2.48,0,2);h.cielo('solid',oscuro,s-.05,s+.05,y1+2.4,0,2)}}
  }
  planta(atico,y2+.02,CON,techo)
  let X=0,Z=0;const m=atico.length/2;for(let i=0;i<atico.length;i+=2){X+=atico[i]/m;Z+=atico[i+1]/m}
  const q=S[max(0,pral)];if(dentro(atico,X,Z))caja(MURO,muro,X,Z,y2,3.4,1.8,2.8,atan2(q.v,q.u))
 }
 // Comercio: vitrinas entre machones, faja de color que sobresale y segundo piso en vidrio o ciego.
 function tienda(h,{x,z,u,v,L},D,si){
  const {cara,cristal,repisa,tapa}=h,c=max(1,round(L/5)),g=L/c,y=min(.4,max(-1.4,altura(x+u*L/2,z+v*L/2)-piso+.12)),faja=rgb(op.a)
  piso1(x,z,u,v,0,L,D,serie?'#e8d6c8':'#d8d5cc')
  if(op.d&&si){({yei,kanu,arco})[op.d](h,L,y);return}
  for(let j=0;j<c;j++){
   const a=j*g+.3,e=(j+1)*g-.3;cara('solid',oscuro,a,e,y,2.85,.02);cristal(a+.07,e-.07,y+.12,2.78,.04,'#6c7c80')
   if(j===(serie%c))for(const s of [-.8,0,.8])cara('solid',oscuro,(a+e)/2+s-.03,(a+e)/2+s+.03,y,2.4,.06)
   if(pisos>1&&(j+serie)%4!==3){cara('solid',oscuro,a,e,TIENDA+.7,TIENDA+2.9,.02);cristal(a+.06,e-.06,TIENDA+.76,TIENDA+2.84,.04,VID);cara('solid',oscuro,(a+e)/2-.03,(a+e)/2+.03,TIENDA+.7,TIENDA+2.9,.06)}
  }
  if(op.a===op.c)repisa(MURO,muro,0,L,2.95,3.15,.6);else repisa('solid',faja,.15,L-.15,2.95,3.9,.22)
 }
 // --- Avisos vistos en la 122 (ene 2025), en trazos: x crece a la derecha de quien mira. ---
 function trazo(h,s0,y0,p,w,c,o){
  const m=p.length,N=p.map((q,i)=>{const a=p[max(0,i-1)],e=p[min(m-1,i+1)],l=hypot(e[0]-a[0],e[1]-a[1])||1;return [-(e[1]-a[1])/l*w/2,(e[0]-a[0])/l*w/2]}),V=(x,y)=>h.P(s0-x,y0+y,o),col=rgb(c)
  const tri=(...q)=>{const [A,B,C]=q;pon('solid',((B[0]-A[0])*(C[1]-A[1])-(B[1]-A[1])*(C[0]-A[0])>0?q:q.reverse()).map(k=>V(...k)),col,[0,0,1,0,1,1])}
  for(let i=1;i<m;i++){const a=p[i-1],e=p[i],n=N[i-1],r=N[i],A=[a[0]+n[0],a[1]+n[1]],B=[a[0]-n[0],a[1]-n[1]],C=[e[0]-r[0],e[1]-r[1]],D=[e[0]+r[0],e[1]+r[1]];tri(A,B,C);tri(A,C,D)}
  for(const [q,k] of [[p[0],N[0]],[p[m-1],N[m-1]]]){const t=atan2(k[1],k[0]);for(let j=0;j<8;j++){const a=t+j*PI/4,e=t+(j+1)*PI/4;tri(q,[q[0]+w/2*cos(a),q[1]+w/2*sin(a)],[q[0]+w/2*cos(e),q[1]+w/2*sin(e)])}}
 }
 function yei(h,L,y){
  // Fachada de ondas de color, óvalo negro y las tres letras redondas.
  const {P,cara,cristal}=h,a=.4,e=L-.4,y0=3.1,y9=y1+.5,K=14,tonos=['#1f2326','#7fb6bd','#d65a3c','#e9e6dc','#e2bf5a','#d65a3c','#7fb6bd','#e9e6dc','#3f8f9c'],onda=(t,k)=>max(y0,min(y9,y0-1.6+k*.85+2.6*sin(t*2.3-.5)))
  for(let j=0;j<K;j++)for(let k=0;k<tonos.length;k++){const t=j/K,q=(j+1)/K,p=[[t,k?onda(t,k):y0],[t,k<8?onda(t,k+1):y9],[q,k<8?onda(q,k+1):y9],[q,k?onda(q,k):y0]];if(p[1][1]-p[0][1]<.01&&p[2][1]-p[3][1]<.01)continue;pon('solid',p.map(([t,y])=>P(a+(e-a)*t,y,.06)),rgb(tonos[k]),[0,0,0,1,1,1,1,0])}
  cara('solid',oscuro,a+.3,e-1,y,2.95,.03);cristal(a+.4,e-1.1,y+.1,2.85,.05,'#8b9a9d')
  const m=L/2,H=(y0+y9)/2+.2,E=22;for(let i=0;i<E;i++){const q=t=>P(m-1.75*cos(t),H+.95*sin(t),.1);pon('solid',[P(m,H,.1),q(i*2*PI/E),q((i+1)*2*PI/E)],rgb('#141618'),[0,0,1,0,1,1])}
  const arco=(x,y,r,a,e,s=1)=>Array.from({length:11},(_,i)=>{const t=a+(e-a)*i/10;return [x+r*cos(t),y+r*s*sin(t)]}),B='#f4f2ec',s0=m+1.1,yb=H-.35
  trazo(h,s0,yb,[[0,.62],[0,.3],...arco(.27,.3,.27,PI,2*PI),[.54,.62]],.2,B,.12);trazo(h,s0,yb,[[.54,.4],[.54,-.12],...arco(.29,-.12,.25,0,-2.6)],.2,B,.12)
  trazo(h,s0,yb,[[.86,.3],[1.36,.3],...arco(1.11,.3,.27,.1,5.5)],.18,B,.12);trazo(h,s0,yb,[[1.68,.05],[1.68,.56]],.2,B,.12);trazo(h,s0,yb,[[1.68,.86],[1.69,.86]],.21,B,.12)
  trazo(h,s0,yb,[[2.0,.36],[2.03,.92]],.19,B,.12);trazo(h,s0,yb,[[1.99,.04],[2,.04]],.21,B,.12)
 }
 function kanu(h,L,y){
  // Fachada naranja con el nombre en blanco, inclinado, y la puerta con marco.
  const {cara,cristal}=h,B='#f6f3ea',k=1.75,s0=min(L-.4,L/2+3.3),yb=4.3,g=(x,p)=>p.map(([a,c])=>[(x+a+c*.12)*k,c*k])
  const arco=(x,y,r,a,e)=>Array.from({length:11},(_,i)=>{const t=a+(e-a)*i/10;return [x+r*cos(t),y+r*sin(t)]})
  cara('solid',oscuro,.5,L*.48,y,2.6,.03);cristal(.6,L*.48-.1,y+.1,2.5,.05,'#8b9a9d');cara('solid',rgb('#b9481c'),L*.55,L*.55+2.6,y,2.7,.03);cristal(L*.55+.25,L*.55+2.35,y+.05,2.45,.05,'#6f6256')
  for(const p of [g(0,[[0,0],[0,1.3]]),g(0,[[.75,1.3],[.12,.62],[.8,0]]),g(1.05,arco(.3,.36,.33,0,2*PI)),g(1.05,[[.64,.74],[.64,0]]),g(2.05,[[0,0],[0,.74]]),g(2.05,[[0,.42],...arco(.29,.44,.29,PI,0),[.58,0]]),g(2.95,[[0,.74],[0,.3],...arco(.29,.3,.29,PI,2*PI),[.58,.74]]),g(2.95,[[.58,.74],[.58,0]]),g(2.95,[[.26,1.02],[.48,1.28]])])trazo(h,s0,yb,p,.4,B,.09)
 }
 function arco(h,L,y){
  // Tres locales: vitrina en arco rosado, faja roja con toldo negro y cubo blanco de vidrio.
  const {P,cara,cristal,repisa}=h,w=L/3,m=w/2,r=min(2.1,m-.35),yc=min(2.1,y1-r),E=12
  for(let i=0;i<E;i++){const q=t=>P(m-r*cos(t),yc+r*.75*sin(t),.05);pon('glass',[P(m,yc,.05),q(i*PI/E),q((i+1)*PI/E)],rgb('#b79a80'),[1.5,-1023.5,1,-1024,2,-1024])}
  cristal(m-r,m+r,y+.1,yc,.05,'#b79a80')
  cara('solid',oscuro,w+.2,2*w-.2,y,2.7,.03);cristal(w+.3,2*w-.3,y+.1,2.6,.05,'#6c6258');repisa('solid',rgb('#b8302c'),w+.1,2*w-.1,3,3.9,.2);repisa('solid',oscuro,w+.1,2*w-.1,2.62,2.72,1.5)
  cara('concretoFoto',rgb('#d9d7d0'),2*w,L,suelo,tope,.04);cara('solid',oscuro,2*w+.2,L-.2,y,3,.05);cristal(2*w+.3,L-.3,y+.1,2.9,.07,'#6c7c80');repisa('solid',rgb('#6d3b2a'),2*w+.1,L-.1,3.05,3.8,.25)
 }
}
export function* dibujar(b,t,n,d,altura,T,mats){
 for(const [id,f] of Object.entries(edificios[t.id]??{})){edificio(b,n,+id,f,altura,T,mats);yield}
 yield* dibujarParques(b,t.id,n,altura,muebles[t.id]??[])
}
