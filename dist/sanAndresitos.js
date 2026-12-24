// Los San Andresitos: San José (calles 8 a 9 bis, carreras 19A a 21), Calle 13 con 20 y la 38 (calles 7 a 10, carreras 36 a 38).
// Los edificios que se reconocen llevan modelo propio; el resto sale por familia, con su ficha en sanAndresitosDatos.js. Los
// muros, cortinas, vitrinas y avisos corrientes son las láminas de las casas por barrio, que estas cuadras ya tienen
// cargadas; la mercancía del andén, la de casasCalle.js. Ni un material nuevo. De cerca el detalle va sólo en las caras que
// dan a la calle; costados, media distancia y lejos son una pieza por cara.
import {vistos,familia,fichaDe,localesDe,ruido} from './sanAndresitosDatos.js'
import {avisos,ancho,centroDe} from './sanAndresitosMarcas.js'
import {frentes,angostos,puestos,motos,rejas,estacionados} from './sanAndresitosAnden.js'
import {piezas} from './casasPiezas.js'
import {pieles} from './casasPieles.js'
import {instanciarAutos} from './autosQuietos.js'
import {autoReal} from './autosReales.js'
import {arrume,fondoDe} from './casasCalle.js'
import {cupo} from './cupos.js'
const {min,max,floor,round,hypot,abs,atan2,PI,cos,sin}=Math
const PB=3.5,PISO=2.85,ANDEN=.16
export const celdasAndresitos=[...new Set([...Object.keys(vistos),...Object.keys(familia)])]
export const ficha=fichaDe
export const sustituye=(id,celda)=>fichaDe(id,celda)!==undefined
export const altoDe=f=>f.h??PB+(f.p-1)*PISO+.5
const huellas=new Map(Object.values(vistos).flatMap(l=>Object.entries(l)).filter(([,f])=>f?.r).map(([id,f])=>[+id,[f.r]]))
for(const l of Object.values(vistos))for(const [id,f] of Object.entries(l))if(f===null)huellas.set(+id,[])
export const huellasCentro=id=>huellas.get(+id)
export const parqueaderos=estacionados.map(l=>({id:'sanAndresitos.'+l.id,suelo:.2,...(l.peatonal&&{peatonal:l.peatonal}),cupos:l.sitios.map(([x,z,a,o=true])=>cupo(x,z,a,{ocupado:o}))}))
const L4=[0,0,0,1,1,1,1,0],VIDRIO='#5f7178'
const dentro=(p,x,z)=>{let s=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const [a,c]=p[i],[e,g]=p[j];if((c>z)!==(g>z)&&x<(e-a)*(z-c)/(g-c)+a)s=!s}return s}
const cercaDe=(x,z,[a,c],[e,g])=>{const u=e-a,v=g-c,t=max(0,min(1,((x-a)*u+(z-c)*v)/(u*u+v*v||1)));return hypot(x-a-u*t,z-c-v*t)}
const LONAS=['#8c2f2c','#23405f','#2f5c46','#b5762e','#3a3c40','#2f58a8'],CARTELES=['#d8d6cc','#23262b','#c23a34','#2f62b0','#e0b23a','#3f8a58','#8f4a86','#e07a3a']

/** Lados de la huella con el interior a la izquierda: cuáles dan a la calle y qué vecino los tapa. Los frentes vienen ya
 *  resueltos en sanAndresitosAnden.js, porque la vía de enfrente puede estar en otra celda; sin tabla se buscan aquí. */
export function ladosDe(p,f,d,calles=frentes[p[0]]){
 const base=f.r??p[3],area=base.reduce((s,[x,z],i)=>{const [X,Z]=base[(i+1)%base.length];return s+x*Z-X*z},0),ring=area>=0?base:base.slice().reverse(),N=ring.length
 const marcados=f.r?new Set():new Set((p[4]??[]).map(j=>area>=0?j:(2*N-2-j)%N)),otros=d[1].filter(q=>q!==p&&!(huellas.get(q[0])?.length===0)&&hypot(q[3][0][0]-ring[0][0],q[3][0][1]-ring[0][1])<120)
 const en=(x,z)=>otros.find(q=>dentro(huellas.get(q[0])?.[0]??q[3],x,z)),enVia=(x,z)=>d[0].some(w=>w[0]>200&&w[3].some((q,i)=>i&&cercaDe(x,z,w[3][i-1],q)<w[0]/100+3))
 return ring.map(([x,z],i)=>{
  const [X,Z]=ring[(i+1)%N],L=hypot(X-x,Z-z)||1e-6,u=(X-x)/L,v=(Z-z)/L,l={i,x,z,L,u,v,nx:v,nz:-u,ring},P=(s,o)=>[x+u*s+v*o,z+v*s-u*o]
  l.calle=calles?calles.includes(i):L>1&&!en(...P(L/2,1.2))&&!en(...P(L/2,4))&&(marcados.has(i)||enVia(...P(L/2,7))||!!f.mira&&l.nx*f.mira[0]+l.nz*f.mira[1]>.7)
  l.vecino=l.calle?null:[.15,.5,.85].map(t=>en(...P(L*t,.4)))
  return l
 })
}
function edificio(b,n,p,f,d,altura,T,mats){
 const id=+p[0],lados=ladosDe(p,f,d),{ring}=lados[0]
 let pral=null;for(const l of lados)if(l.calle&&(!pral||l.L>pral.L))pral=l
 pral??=lados[0]
 const rgb=(c,k=1)=>new T.Color(c).multiplyScalar(k),capas=!!mats.pielPopular&&!!mats.carpinteria
 const piso=(altura(pral.x,pral.z)+altura(pral.x+pral.u*pral.L,pral.z+pral.v*pral.L))/2
 let hondo=1e9;for(const [x,z] of ring)hondo=min(hondo,altura(x,z))
 const suelo=hondo-piso-.4,tope=altoDe(f),liso=f.m==='tolete'?rgb(f.c==='#ffffff'?'#a4573c':f.c).multiply(rgb('#a85c40')):f.m==='zinc'?rgb(f.c,.9):rgb(f.c),b0=rgb(f.b??(f.m==='tolete'?'#9a7a66':f.c),f.b?1:.92)
 const pon=(m,q,c,uv)=>b.face(m,q.map(([x,y,z])=>[x,y-altura(x,z),z]),c,uv)
 let turno=floor(ruido(id%997,5)*60)
 function lado(l){
  const {x,z,u,v,L}=l,P=(s,y,o=0)=>[x+u*s+v*o,piso+y,z+v*s-u*o]
  const cara=(m,c,a,e,y,h,o=0)=>{
   const q=[P(a,y,o),P(a,h,o),P(e,h,o),P(e,y,o)],k=capas&&pieles[m];if(!k){pon('solid',q,c,L4);return}
   const [capa,E,fam='']=k,A=capa*128+64-a/E,B=capa*128+64-e/E;pon('pielPopular'+fam,q,c,[A,y/E,A,h/E,B,h/E,B,y/E])
  }
  const sale=(angostos[id+'_'+l.i]??9)-.35
  const poner=(k,s,y,o,w,h,c='#ffffff')=>{if(!capas){pon('solid',[P(s-w/2,y,o),P(s-w/2,y+h,o),P(s+w/2,y+h,o),P(s+w/2,y,o)],rgb('#4a5054'),L4);return}const [a,g,e,j,,,fam='']=piezas[k];pon('carpinteria'+fam,[P(s-w/2,y,o),P(s-w/2,y+h,o),P(s+w/2,y+h,o),P(s+w/2,y,o)],rgb(c),[e,1-g,e,1-j,a,1-j,a,1-g])}
  const cristal=(a,e,y,h,o=.03,c=f.V??VIDRIO)=>{const i=turno++,k=max(1,round((e-a)/3.2));pon('glass',[P(a,y,o),P(a,h,o),P(e,h,o),P(e,y,o)],rgb(c,.85+((turno*37)%11)/30),[i+k,-1024,i+k,-1023,i,-1023,i,-1024])}
  // Pieza saliente: frente, cantos, tapa y cielo.
  const cajon=(a,e,y,h,o,c,{bajo=true,sube=true,lados=true}={})=>{o=min(o,max(.06,sale+.2))
   const s=c.clone().multiplyScalar(.62);cara('solid',c,a,e,y,h,o)
   if(lados){pon('solid',[P(a,y),P(a,h),P(a,h,o),P(a,y,o)],s,L4);pon('solid',[P(e,y,o),P(e,h,o),P(e,h),P(e,y)],s,L4)}
   if(sube)pon('solid',[P(a,h,o),P(a,h),P(e,h),P(e,h,o)],c,L4);if(bajo)pon('solid',[P(a,y),P(a,y,o),P(e,y,o),P(e,y)],s,L4)
  }
  // Una cara con las ventanas del sombreador de fachadas (edificios.js). modo: 0 frente, 1 costado, 2 ciega.
  const lisa=(c,y,h,pisos,modo)=>{const B=max(1,round(L/3.3)),a=16384+(2+id%3)*1024+modo*256+130,w=min(15,pisos)*512+(f.v==='vidrio'?3:2)*64+(modo===2?0:3)*16+.25;pon('urbano',[P(0,y),P(0,h),P(L,h),P(L,y)],c,[a,w,a,w+pisos*.999,a+B,w+pisos*.999,a+B,w])}
  // Toldo o alero inclinado, visto por encima y por debajo, con su faldón.
  const toldo=(a,e,y,c,{o=1,cae=.35,falda=.2}={})=>{o=min(o,sale);if(o<.35)return;const q=[P(a,y,.03),P(e,y,.03),P(e,y-cae,o),P(a,y-cae,o)];pon('solid',q,c,L4);pon('solid',[...q].reverse(),c.clone().multiplyScalar(.55),L4);if(falda)cara('solid',c.clone().multiplyScalar(.82),a,e,y-cae-falda,y-cae,o)}
  // Letrero trazado: u se mide desde la izquierda de quien mira; y es la base y H, el alto de la letra.
  const letrero=(k,u0,y,H,o=.1,W=99)=>{
   const q=min(H,W/ancho(k)),m=centroDe(k)
   for(const [c,r,z=0] of avisos[k]){let s=0;for(let i=0;i<r.length;i++){const [a,e]=r[i],[g,j]=r[(i+1)%r.length];s+=a*j-g*e}if(abs(s)<1e-4)continue
    pon('solid',(s>0?r:[...r].reverse()).map(([a,e])=>P(L-u0-(a-m)*q,y+e*q,o+z*.02)),rgb(c),r.length===3?[0,0,1,0,1,1]:L4)}
  }
  return {l,L,P,cara,poner,cristal,cajon,lisa,toldo,letrero,rgb,pon}
 }
 // Planta baja: local tras local, con su cortina o su vitrina, el aviso encima y uno que otro toldo.
 function planta(h,l,{y=PB,avisos:av=true,libre=[],lona=true}={}){
  const {L}=l,aca=s=>min(.3,max(-2,altura(l.x+l.u*s,l.z+l.v*s)-piso)),zoc=b0.clone().multiplyScalar(.55)
  h.cara(f.b?'panete':f.m,f.b?b0:rgb(f.c,.95),0,L,suelo,y);h.cara('solid',f.z&&!f.b?rgb(f.z,.9):zoc,0,L,suelo,ANDEN+.45+max(0,aca(L/2)),.012)
  for(const [j,q] of localesDe(id,l).entries()){
   const {s,w,rubro}=q,Y=ANDEN+aca(s);if(libre.some(([a,e])=>s+w/2>a&&s-w/2<e))continue
   const cortina=()=>h.poner(q.q*50%1<.5?'c0':'c2',s,Y,.02,w,2.45)
   if(rubro==='cerrado')cortina()
   else if(rubro==='vitrina'||rubro==='moda'&&q.q<.4){
    h.cristal(s-w/2,s+w/2,Y+.3,Y+2.45,.02,VIDRIO);h.cara('solid',rgb('#2c2e30'),s-w/2,s+w/2,Y,Y+.3,.03);h.cara('solid',rgb('#c9cac6'),s-.03,s+.03,Y+.3,Y+2.45,.045);if(rubro==='moda')h.poner('bca_ropa',s+w*.24,Y+.75,.035,w*.46,1.3)
   }else{
    // Local abierto: el fondo es la estantería, y a un lado cuelga la mercancía.
    h.poner(rubro==='moda'?'t1':rubro==='zapatos'?'t0':rubro==='comida'?'ca_asadero':'ca_estantes',s,Y,.02,w,2.45)
    if(rubro==='cajas')for(let k=0;k<3;k++)h.poner('ca_carton',s-w*.3,Y+k*.52,.05+k*.004,.86,.52)
    if(rubro==='zapatos')h.poner('ca_zapatos',s+w*.2,Y+.25,.04,w*.52,1.8)
    if(rubro==='celulares')h.poner('ca_colgados',s-w*.22,Y+.3,.04,w*.5,1.9)
    if(rubro==='moda')h.poner(j%2?'bca_jeans':'bca_ropa',s-w*.2,Y+.9,.05,w*.55,1.35)
   }
   if(rubro!=='cerrado')h.cara('warm',rgb('#ffffff'),s-w/2+.2,s+w/2-.2,Y+2.46,Y+2.5,.06)
   if(av&&(rubro!=='cerrado'||j%3===0))h.poner(q.aviso,s,Y+2.53,.09,min(w+.2,3.1),.66)
   if(lona&&(j*7+id)%5===0)h.toldo(s-w/2-.05,s+w/2+.05,Y+2.52,rgb(LONAS[(j+id)%6]),{o:1.05})
   // Aviso de bandera, de los que asoman sobre el andén.
   if(av&&f.p>1&&(j*5+id)%7===2&&capas){const k='n'+(j+id)%4,[a,G,e,J]=piezas[k],t=s+w/2+.08,A=h.P(t,y+.1,.2),B=h.P(t,y+1.7,.2),C=h.P(t,y+1.7,.72),D=h.P(t,y+.1,.72);for(const [w,r] of [[-.012,[A,B,C,D]],[.012,[D,C,B,A]]])pon('carpinteria',r.map(([x,y,z])=>[x+l.u*w,y,z+l.v*w]),rgb('#ffffff'),[e,1-G,e,1-J,a,1-J,a,1-G])}
  }
  if(L>4)for(let j=0;j<4;j++){const cae=.16,t=k=>y+.12-cae*4*k*(1-k),a=j/4,e=(j+1)/4;pon('solid',[h.P(a*L,t(a),.12),h.P(a*L,t(a)+.03,.12),h.P(e*L,t(e)+.03,.12),h.P(e*L,t(e),.12)],rgb('#1b1c1e'),L4)}
 }
 // Pisos altos según la ventana de la ficha. En los dos primeros, vidrios tapados con afiches.
 function altos(h,l){
  const {L}=l,color=rgb(f.c),m=max(1,round(L/3)),g=L/m,paso=(tope-.5-PB)/max(1,f.p-1),claro=rgb('#d9d6cb')
  h.cara(f.m,color,0,L,PB,tope)
  if(L<1.8){if(f.z)h.cara('solid',rgb(f.z),0,L,tope-.5,tope,.06);return}
  const afiche=(s,w,y,H,q)=>{const c=CARTELES[floor(q*97)%8];h.cara('solid',rgb(c),s-w/2,s+w/2,y,y+H,.06);h.cara('solid',rgb(c==='#d8d6cc'?'#3a3d42':'#e6e3d8'),s-w*.36,s+w*(.1+q*.25),y+H*.5,y+H*(.62+q*.1),.075)}
  if(f.v!=='nada')for(let k=1;k<f.p;k++){
   const y=PB+(k-1)*paso,H=paso,cerca=k<3,c=f.v==='vidrio'?[.12,H-.14]:[.92,H-.22]
   if(f.v==='vanos')for(let j=0;j<m;j++){const s=(j+.5)*g,w=min(2.3,g-.7);if(w<.6)continue;if(cerca)h.cara('solid',f.a?rgb(f.a):claro,s-w/2-.1,s+w/2+.1,y+.82,y+H-.28,.02);h.cristal(s-w/2,s+w/2,y+.92,y+H-.38,.035);if(cerca)h.cara('solid',rgb('#3a3d40'),s-.025,s+.025,y+.92,y+H-.38,.05)}
   else if(f.v==='arcos')for(let j=0;j<m;j++){
    // Pilares de ladrillo y paño de color bajo cada ventana; en el segundo piso remata en arco.
    const s=(j+.5)*g,w=g-.7,t=y+H-.3;if(f.z)h.cara('solid',rgb(f.z),s-w/2,s+w/2,y-.05,y+.9,.03);if(k>1){h.cristal(s-w/2,s+w/2,y+.95,t,.035);continue}
    h.cristal(s-w/2,s+w/2,y+.95,t-.5,.035);const R=i=>{const a=PI*i/4;return h.P(s-w/2*cos(a),t-.5+.62*sin(a),.035)};for(let i=1;i<4;i++)pon('solid',[h.P(s,t-.5,.035),R(i-1),R(i)],rgb(f.V??'#8c9a9e',.8),[0,0,1,0,1,1]);pon('solid',[h.P(s,t-.5,.035),R(3),R(4)],rgb(f.V??'#8c9a9e',.8),[0,0,1,0,1,1])
   }else{
    h.cristal(.3,L-.3,y+c[0],y+c[1]);if(cerca)for(let j=0;j<=m*(f.v==='vidrio'?2:1);j++){const s=min(L-.34,max(.34,j*g/(f.v==='vidrio'?2:1)));h.cara('solid',f.a&&f.v==='vidrio'?rgb(f.c):rgb('#c4c4be'),s-.04,s+.04,y+c[0],y+c[1],.05)}
    if(f.z)cerca?h.cajon(0,L,y-.12,y+.84,.12,rgb(f.z),{sube:false}):h.cara('solid',rgb(f.z),0,L,y-.12,y+.84,.05)
    if(f.v==='vidrio')for(let j=0;j<m;j++)if(ruido(id%991+j,k)<.2)h.cara('solid',rgb(f.a??'#c9c8c2'),j*g+.3,j*g+g-.3,y+c[0],y+c[1]*(j%2?1:.5),.045)
   }
   if(k<3&&f.k!=='principe')for(let j=0;j<m;j++){const q=ruido(id%983+j*3,k+l.i);if(q<(k===1?.42:.14)&&g>1.8)afiche((j+.5)*g,min(2.2,g-.75),y+(f.v==='vidrio'?.5:1),H-1.45,q)}
  }
  h.cajon(-.03,L+.03,tope-(f.z?.42:.14),tope+.05,f.z?.2:.1,f.z?rgb(f.z):claro)
  if(f.g)hastial(h,L)
 }
 // Remate en dos aguas de la bodega, con la viga de su color.
 function hastial(h,L){
  const c=f.m==='pintado'||f.m==='tolete'||f.m==='panete',[k,E]=pieles[c&&capas?f.m:'panete'],A=s=>k*128+64-s/E;pon(capas?'pielPopular':'solid',[h.P(0,tope),h.P(L/2,tope+f.g),h.P(L,tope)],rgb(f.c),[A(0),tope/E,A(L/2),(tope+f.g)/E,A(L),tope/E])
  const z=rgb(f.z??'#8d8f8d');for(const [a,e] of [[0,1],[1,0]]){const p=(t,y)=>h.P(t*L/2+(a?L/2:0),tope+f.g*(a?1-t:t)+y,.08);pon('solid',[p(0,-.32),p(0,.08),p(1,.08),p(1,-.32)],z,L4)}
 }
 // Una bodega de un piso: muro corrido con reja alta, alero de lámina y los locales debajo.
 function bodega(h,l,manda){
  const {L}=l;planta(h,l,{y:min(PB,tope-.4)});h.cara(f.m,rgb(f.c),0,L,min(PB,tope-.4),tope)
  if(L<2.4)return
  if(tope>4.9&&L>5)for(let j=0,m=max(1,round(L/6));j<m;j++){const s=(j+.5)*L/m,w=min(3.6,L/m-1);h.cristal(s-w/2,s+w/2,3.75,min(tope-.35,4.75),.03,'#4c565a');h.cara('solid',rgb('#cfcfc8'),s-.03,s+.03,3.75,min(tope-.35,4.75),.05);if(ruido(id%977,j)<.4)h.cara('solid',rgb(CARTELES[floor(ruido(j,id%971)*8)]),s-w*.45,s+w*.1,3.8,min(tope-.4,4.7),.07)}
  if(manda)h.toldo(.1,L-.1,3.62,rgb(ruido(id%13,2)<.5?'#8c8f90':LONAS[id%6]),{o:1.25,cae:.32,falda:.12})
  h.cajon(0,L,tope-.3,tope+.05,.12,rgb(f.z??'#8d8f8d'));if(f.g&&manda)hastial(h,L)
 }
 const propio=MODELOS[f.k]
 for(const l of lados){
  if(l.L<.06)continue
  const h=lado(l),manda=l===pral
  if(!l.calle){
   // Contra el vecino sólo se ve lo que le sobra de alto.
   const y=min(...l.vecino.map(q=>{if(!q)return suelo;const g=fichaDe(q[0],p.celda,q[1]);return (g?altoDe(g):2.7+(max(1,round(q[1]))-1)*2.5)-.5}))
   if(y<tope-.1)h.lisa(liso.clone().multiplyScalar(.9),max(suelo,y),tope,max(1,round((tope-max(0,y))/3)),2);continue
  }
  const c={unico:!lados.some(q=>q!==l&&q.calle&&q.nx*l.nx+q.nz*l.nz>.8&&q.L>l.L),h,l,L:l.L,f,n,id,tope,manda,rgb,pon,planta,altos,bodega,altura,piso,suelo,T}
  if(n===2){if(propio?.frente)propio.frente(c);else if(f.p<2)bodega(h,l,manda);else{planta(h,l);altos(h,l);propio?.sobre?.(c)}continue}
  h.lisa(liso,suelo,tope,f.p,f.v==='nada'?2:0)
  if(n&&l.L>3){if(f.v==='nada'&&!propio?.lejos)h.cara('solid',b0.clone().multiplyScalar(.45),.3,l.L-.3,.2,2.9,.06);if(f.z&&f.p<4)h.cara('solid',rgb(f.z),0,l.L,tope-.5,tope,.06)}
  propio?.lejos?.(c)
 }
 // Cubierta: dos aguas en las bodegas de cuatro lados, que es lo que se ve desde el aire; en las demás, plana.
 const techo=rgb(f.t??(f.p<3?['#8f9088','#7c7f7b','#a5a59d','#8a8d8f','#47659c'][floor(ruido(id%967,4)*4.6)]:'#a3a098')),alto=piso+tope
 if(n&&f.g&&ring.length===4){
  const a=lados.indexOf(pral),[A,B,C,D]=[0,1,2,3].map(i=>ring[(a+i)%4]),m=(p,q)=>[(p[0]+q[0])/2,(p[1]+q[1])/2],M=m(A,B),N=m(C,D),Q=([x,z],y=alto)=>[x,y,z],r=alto+f.g
  pon('urbano',[Q(A),Q(D),Q(N,r),Q(M,r)],techo,[0,-2,0,-2,0,-2,0,-2]);pon('urbano',[Q(M,r),Q(N,r),Q(C),Q(B)],techo,[0,-2,0,-2,0,-2,0,-2]);if(n<2)pon('urbano',[Q(A),Q(M,r),Q(B)],liso,[0,-2,0,-2,0,-2]);pon('urbano',[Q(C),Q(N,r),Q(D)],liso,[0,-2,0,-2,0,-2])
 }else for(const t of T.ShapeUtils.triangulateShape(ring.map(([x,z])=>new T.Vector2(x,z)),[])){const g=t.map(i=>ring[i]);if((g[1][0]-g[0][0])*(g[2][1]-g[0][1])-(g[1][1]-g[0][1])*(g[2][0]-g[0][0])>0)g.reverse();pon('urbano',g.map(([x,z])=>[x,alto-.08,z]),techo,[0,-2,0,-2,0,-2])}
 propio?.techo?.({n,b,ring,alto,rgb,pon,altura,pral,lados})
 if(n===2&&f.p>2){const X=ring.reduce((s,q)=>s+q[0],0)/ring.length,Z=ring.reduce((s,q)=>s+q[1],0)/ring.length;if([[-2,-2],[2,-2],[2,2],[-2,2]].every(([a,c])=>dentro(ring,X+a,Z+c))){b.box('solid',techo.clone().multiplyScalar(.9),X,alto+1.1-altura(X,Z),Z,3.4,2.3,2.8,atan2(pral.v,pral.u));b.box('solid',rgb('#33363a'),X+1,alto+2.9-altura(X,Z),Z,1.2,1.3,1.2,0)}}
}

// --- Los que se reconocen, uno por uno ---
// Muro blanco de ladrillo pintado con zócalo, remate y bajantes de su color: las bodegas fundadoras de San José.
function muroBlanco({h,L,f,rgb,tope,suelo},zocalo=.75){const z=rgb(f.z);h.cara(f.m,rgb(f.c),0,L,suelo,tope);h.cara(f.m,z,0,L,suelo,zocalo,.02);h.cajon(0,L,tope-.3,tope+.06,.16,z);return z}
// Entrada numerada: vano hondo con mercancía, machones de color y marquesina con el número en un disco.
function entrada({h,L,rgb},s,c,num,w=5.4){
 const oscuro=c
 h.cara('solid',rgb('#1d1f21'),s-w/2,s+w/2,0,3.1,.03);h.poner('t1',s-w*.2,.16,.05,w*.42,2.6);h.poner('ca_estantes',s+w*.24,.16,.05,w*.36,2.6)
 for(const k of [-1,1])h.cajon(s+k*(w/2+.35)-.35,s+k*(w/2+.35)+.35,-.2,3.2,.35,c)
 h.cajon(s-w/2-.8,s+w/2+.8,3.2,4.05,.3,oscuro);h.pon('solid',[h.P(s-w/2-.8,4.05,.3),h.P(s-w/2+.4,4.65,.1),h.P(s+w/2-.4,4.65,.1),h.P(s+w/2+.8,4.05,.3)],oscuro,L4)
 h.toldo(s-w/2-.6,s+w/2+.6,3.12,rgb('#9b9d9c'),{o:1,cae:.06,falda:.06});h.letrero('entradaN',L-s,3.42,.44,.33);h.letrero('n'+num,L-s,4.12,.32,.38)
 const q=Array.from({length:10},(_,i)=>h.P(s+.3*cos(i*PI/5),4.28+.3*sin(i*PI/5),.36));for(let i=1;i<9;i++)h.pon('solid',[q[0],q[i+1],q[i]],rgb('#1b1c1d'),[0,0,1,0,1,1])
}
const banda=(k,y0,y1,c)=>({h,L,rgb,l})=>{if(l.L>3)h.cara('solid',rgb(c),0,L,y0,y1,.1)}
const tablero=({h,rgb},a,e,y,H,c,o=.16)=>h.cajon(a,e,y,y+H,o,rgb(c),{lados:false})
const MODELOS={
 // Bodegas Azules: muro blanco, cortinas y toldos azules, «ENTRADA» sobre cada puerta.
 azules:{lejos:banda('',2.6,3.6,'#2350b5'),frente(c){
  const {h,L,rgb,tope}=c,z=muroBlanco(c,.6);h.cara('solid',rgb('#3b3d3f'),0,L,-.6,.75,.03);h.cara('solid',rgb('#a89c86'),0,L,.75,1.35,.03)
  const m=max(1,round(L/7.2)),g=L/m;for(let j=0;j<m;j++){const s=(j+.5)*g,w=3.6
   if(j%2){h.cara('solid',rgb('#1b1d20'),s-w/2,s+w/2,.1,2.75,.05);h.poner('ca_estantes',s,.16,.07,w-.5,2.5)}else h.poner('c0',s,.16,.05,w,2.6,'#5f8be0')
   h.cara('solid',rgb('#23407f'),s-w/2,s+w/2,2.76,3.3,.06);h.letrero('entrada',L-s-.3,2.87,.34,.09);h.letrero(j%2?'n3':'n4',L-s+1.35,2.87,.34,.09)
   h.toldo(s-w/2-.8,s+w/2+.8,4.15,rgb('#2343a8'),{o:1.25,cae:.5,falda:.5});h.letrero('azules',L-s,3.23,.34,1.28,w+1)
   h.cara('solid',z,j*g+.06,j*g+.24,0,tope,.09)}
 }},
 amarillas:{lejos:banda('',.1,2.9,'#c89222'),frente(c){
  const {h,L,rgb}=c;muroBlanco(c);h.cara('solid',rgb('#7d807e'),.6,L-.6,5.9,6.7,.03)
  const m=max(1,round(L/11)),g=L/m;for(let j=0;j<m;j++){const s=(j+.5)*g;h.poner('c0',s,.16,.05,4,2.9,'#ffc64a');for(const k of [-1,1])h.cajon(s+k*2.4-.35,s+k*2.4+.35,-.2,3.3,.3,rgb('#e0a51f'));h.cajon(s-3,s+3,3.3,4.1,.35,rgb('#e0a51f'));h.toldo(s-2.8,s+2.8,3.4,rgb('#9b9d9c'),{o:1.2,cae:.2,falda:0})}
 }},
 // Carrera 19A: tres niveles de ladrillo blanco entre vigas verdes, con las entradas 8 y 10.
 verdes:{lejos:({h,L,rgb})=>{for(const y of [3.9,6.6])h.cara('solid',rgb('#2f6b3f'),0,L,y,y+.4,.08)},frente(c){
  const {h,L,rgb,tope}=c,z=muroBlanco(c),m=max(1,round(L/6)),g=L/m
  for(const y of [3.9,6.6])h.cajon(0,L,y,y+.4,.14,z);for(let j=0;j<=m;j++){const s=min(L-.16,max(.16,j*g));h.cara('solid',z,s-.16,s+.16,3.9,tope,.16)}
  for(let j=0;j<m;j++){h.cristal(j*g+.6,j*g+g-.6,5.1,6.3,.04,'#5b6468');h.cristal(j*g+.4,j*g+g-.4,7.4,9,.04,'#4f6272');for(const t of [.35,.65])h.cara('solid',rgb('#2f6b3f'),j*g+g*t-.04,j*g+g*t+.04,7.4,9,.06)}
  if(L>20){entrada(c,L-4.4,z,10);entrada(c,L-23,z,8)}
 }},
 fundadores:{lejos:banda('',.1,.8,'#d2482a'),frente(c){
  const {h,L,l}=c,z=muroBlanco(c);if(L<4)return
  for(let s=5;s<L-12;s+=7)h.cara('solid',z,s-.12,s+.12,0,c.tope,.1)
  if(L>20){entrada(c,L-8.5,z,14);h.letrero('sanjose',9,5.35,.72,.14,14);h.letrero('fundadores',9.6,4.78,.42,.14,9)}else if(l.nz>.5)entrada(c,L/2,z,11)
  for(let s=2.4;s<L-14;s+=5.5)h.poner(s%2<1?'g3':'c2',s,.7,.04,2.4,1.9)
 }},
 // Calle 8A: segundo piso de vidrio negro inclinado entre costillas crema, sobre una viga azul con rombos.
 inclinado:{lejos:banda('',4.6,7.6,'#25282d'),frente(c){
  const {h,L,rgb,planta,l,tope}=c;planta(h,l);const m=max(2,round(L/1.25)),g=L/m,crema=rgb('#c7b48a');h.cajon(0,L,PB,4.6,.5,rgb('#2747a8'))
  for(let j=0;j<m;j+=2)h.cara('solid',crema,j*g+.2,j*g+g*1.2,4.05,4.13,.52)
  h.cristal(0,L,4.6,6.9,.5,'#2b3036');h.pon('glass',[h.P(0,6.9,.5),h.P(0,tope,-.7),h.P(L,tope,-.7),h.P(L,6.9,.5)],rgb('#3a4048'),[m,-1024,m,-1023,0,-1023,0,-1024])
  for(let j=0;j<=m;j++){const s=min(L-.06,max(.06,j*g));h.cara('solid',crema,s-.06,s+.06,4.6,6.9,.54);h.pon('solid',[h.P(s-.06,6.9,.54),h.P(s-.06,tope+.04,-.68),h.P(s+.06,tope+.04,-.68),h.P(s+.06,6.9,.54)],crema,L4)}
 }},
 teo:{sobre({h,L,l,rgb}){h.cajon(0,L,PB-.05,PB+.2,.35,rgb('#d8d8d3'));if(L>12&&l.nx>.5)h.letrero('teo',L/2,PB+.24,.72,.4,L-2)}},
 balcones:{sobre({h,L,rgb}){if(L>4)for(let k=0;k<3;k++){const s=L*.3,y=PB+.1+k*2.85;h.cajon(s-1.9,s+1.9,y,y+.95,.7,rgb('#a3323a'))}}},
 canada:{sobre({h,L,rgb,l}){
  if(L<8)return
  h.cajon(0,L,PB-.1,PB+.55,.25,rgb('#2b2c2f'));h.toldo(.3,L-.3,PB-.1,rgb('#26272a'),{o:1.2,cae:.4});h.letrero('canada',L*.45,PB+1.05,.6,.16)
  for(const s of [.3,L-.3])h.cajon(s-.3,s+.3,0,PB+4*2.85,.2,rgb('#a85c40'))
 }},
 florida:{sobre({h,L,l,rgb}){if(L<6)return;h.cajon(0,L,PB-.35,PB+.5,.35,rgb('#e4e4df'));if(l.nz<-.5)h.letrero('florida',L*.35,PB-.12,.45,.38)}},
 babilonia:{sobre({h,L,l,rgb}){if(L<8)return;h.toldo(.2,L-.2,PB-.2,rgb('#3f6a62'),{o:1.5,cae:.3});h.cajon(L*.3,L*.7,PB+.2,PB+2.3,.3,rgb('#c23a34'));for(const [a,e,c] of [[.34,.45,'#e0b23a'],[.48,.66,'#e6e3d8']])h.cara('solid',rgb(c),L*a,L*e,PB+.6,PB+1.9,.32)}},
 golden:{sobre({h,L,rgb,tope}){if(L>10)h.cajon(L-1.7,L,PB,tope,.2,rgb('#8d7f6c'));if(L>6)h.toldo(.2,L-.2,PB-.35,rgb('#a5533f'),{o:1.3,cae:.25})}},
 textil:{sobre({h,L,rgb}){if(L<8)return;h.cajon(0,L,PB+2.3,PB+3.75,.24,rgb('#e4e5e6'));h.letrero('textil',L/2-.8,PB+2.65,.66,.27,L-3.4);h.toldo(0,L,PB,rgb('#2a2b2d'),{o:1.2,cae:.35})}},
 bury:{sobre({h,L,rgb}){if(L<8)return;h.toldo(.2,L-.2,PB-.1,rgb('#26272a'),{o:1,cae:.3});h.letrero('bury',L/2,PB+.12,.42,.1,L-1.6)}},
 vallarta:{sobre({h,L,l,rgb}){if(L<20)return;const s=L-9;tablero({h,rgb},s-3.6,s+3.6,PB+.9,2.1,'#232528');h.letrero('textiles',9,PB+1.02,.74,.2,6.6);h.cajon(s-3.6,s+3.6,PB-.6,PB+.75,.2,rgb('#e6e3d8'));h.cara('solid',rgb('#1c1d1f'),s-3.2,s+3.2,0,2.85,.06);h.poner('t1',s+1.6,.16,.08,2.6,2.6)}},
 cintas:{sobre({h,L,f,rgb,tope}){for(let y=PB-.1;y<tope-1;y+=2.85)h.cajon(0,L,y,y+.38,.2,rgb(f.z))}},
 // Puerto Príncipe: caja de lámina perforada dorada sobre un primer piso negro, con su ronda de cinco figuras.
 principe:{lejos:banda('',0,4.3,'#26272a'),frente({h,L,l,rgb,tope,suelo}){
  const oro=rgb('#c9942f');h.cara('solid',rgb('#26272a'),0,L,suelo,4.3)
  for(let s=4;s<L-3;s+=7.5)h.poner('c0',s,.16,.05,4.6,3,'#55585c')
  h.cara('graniplast',oro,-.3,L+.3,4.3,tope,.3);h.pon('solid',[h.P(0,4.3),h.P(0,4.3,.3),h.P(L,4.3,.3),h.P(L,4.3)],rgb('#3a3020'),L4)
  const m=max(1,round(L/6)),g=L/m;for(let j=1;j<m;j++)h.cara('solid',oro.clone().multiplyScalar(.8),j*g-.03,j*g+.03,4.3,tope,.32);for(const y of [8.3,12.3])h.cara('solid',oro.clone().multiplyScalar(.8),0,L,y-.03,y+.03,.32)
  for(let s=16;s<L-15;s+=19){h.cristal(s-2.2,s+2.2,6,10.5,.35,'#3c4247');for(const t of [-2.2,0,2.2])h.cara('solid',rgb('#2a2622'),s+t-.08,s+t+.08,6,10.5,.38)}
  if(l.nz>.5)for(const u of [7.5,L-7.5]){h.letrero('ronda',u,10.4,1.45,.42);h.letrero('principe',u,7.1,1.35,.42)}
 }},
 // «San Andresito» de la Calle 13: paño crema en el centro, cornisa amarilla, los dos pinos y la bóveda detrás.
 andresito:{lejos:({h,L,rgb,n,l})=>{if(l.nz>.5){h.cara('solid',rgb('#ded2b0'),L*.32,L*.66,3.7,6.2,.05);h.cara('solid',rgb('#2f8f55'),0,L,2.9,3.7,.1)}},frente(c){
  const {h,L,rgb,planta,l,tope,altos}=c;planta(h,l,{avisos:false,lona:false});h.cara('panete',rgb('#59666e'),0,L,PB,tope);if(l.nz<.5||L<12){h.cajon(0,L,tope-.25,tope+.05,.2,rgb('#e2a01f'));return}
  const u=v=>L-v;h.cara('panete',rgb('#ded2b0'),u(L*.68),u(L*.34),3.7,tope,.03);h.cajon(0,L,tope-.24,tope+.06,.24,rgb('#e2a01f'))
  for(let s=0;s<=L;s+=L/7)h.cara('solid',rgb('#4f6a68'),max(0,s-.25),min(L,s+.25),0,2.8,.12);h.toldo(0,L,3.85,rgb('#1f7a5c'),{o:1.6,cae:.55,falda:.12})
  h.letrero('andresito',L*.52,4.15,1.08,.1,L*.8);h.letrero('pinos',L*.52,tope+.42,.76,.27)
 },techo({n,ring,alto,rgb,pon,lados}){
  if(!n)return
  // Bóveda de cañón a lo largo del lote, más angosta que el frente.
  const s=lados.reduce((a,l)=>l.nz>a.nz&&l.L>12?l:a,lados.find(l=>l.L>12)),fondo=48,m=n===2?10:5,r=s.L*.36,M=s.L*.5,P=(a,y,d)=>[s.x+s.u*(M+a)-s.v*d,alto+y,s.z+s.v*(M+a)+s.u*d],c=rgb('#d6ccb2'),Q=(i,d)=>P(-r*cos(PI*i/m),3.1*sin(PI*i/m),d)
  for(let i=0;i<m;i++){pon('urbano',[Q(i,1.2),Q(i,fondo),Q(i+1,fondo),Q(i+1,1.2)],c,[0,-2,0,-2,0,-2,0,-2]);pon('solid',[P(0,0,1.2),Q(i,1.2),Q(i+1,1.2)],c,[0,0,1,0,1,1])}
 }},
 mina:{lejos:({h,L,rgb,l})=>{if(l.nz>.5)h.cara('solid',rgb('#c9963a'),L*.25,L*.75,6.2,6.9,.08)},frente(c){
  const {h,L,rgb,planta,l,tope}=c;planta(h,l,{avisos:false,lona:false});h.cara('zinc',rgb('#4f86c8'),0,L,PB,tope);if(L<9)return
  const m=max(1,round(L/3.4)),g=L/m;for(let j=0;j<m;j++){const q=ruido(j,l.i+7),C=CARTELES[floor(q*8)];h.cara('solid',rgb('#20262e'),j*g+.12,j*g+g-.12,PB+.35,PB+1.85,.05);h.cara('solid',rgb(C),j*g+.4,j*g+g-.4,PB+.5,PB+1.7,.1);h.cara('solid',rgb(C==='#d8d6cc'?'#2f62b0':'#eceae2'),j*g+.8,j*g+g*.66,PB+.95,PB+1.2,.115)}
  h.toldo(0,L,PB+.2,rgb('#23344f'),{o:1.7,cae:.5});h.letrero('comercial',L*.48,tope-1.15,.7,.12,L-2);h.letrero('mina',L*.48,tope-2.25,.85,.12)
 }},
 // Edificio de franjas rosadas de la 21: culata rosada, losas abiertas y machón negro.
 franjas:{sobre({h,L,l,rgb,tope}){if(abs(l.nx)>.7&&L>20){h.cara('panete',rgb('#d9616b'),2,L*.8,PB+2.8,tope-.4,.18);for(let y=PB+3.5;y<tope-1;y+=2.85)h.cristal(L*.35,L*.4,y,y+1.6,.2)}else if(L>14)h.cajon(L*.02,L*.16,0,tope+1.6,.4,rgb('#232527'))}},
 // ---------- La 38 ----------
 bahia:{sobre({h,L,rgb,tope,l}){
  if(L<15)return
  for(const s of L>50?[L*.36,L*.7]:[])h.cajon(s-.9,s+.9,PB+3,tope+.6,.3,rgb('#6b7076'))
  h.cajon(0,L,PB+2.85,PB+5,.35,rgb('#e8eaec'));const trozo=min(9,L/3);for(const u of [trozo/2,L-trozo/2,...L>50?[L/2]:[]]){h.cara('solid',rgb('#2f6fbe'),L-u-trozo/2,L-u+trozo/2,PB+2.9,PB+4.95,.37);h.letrero('tecno',u,PB+3.45,.92,.39)}
  if(L>50){h.letrero('bahia',L*.71,PB+3.6,1,.38)}else h.letrero('bahia',L/2,PB+3.65,.55,.38,L/3-.6)
 }},
 caribe:{sobre({h,L,l,rgb,tope,unico}){
  if(L<2.4)return
  const verde=rgb('#6ab04a');h.cajon(0,L,tope-2.2,tope+.05,.3,verde);h.cajon(0,L,PB-.05,PB+.95,.25,verde)
  if(L>12){if(!unico)return;h.letrero('caribe',l.nz>.5?L*.62:L*.4,tope-1.6,1,.33);h.letrero('oppo',l.nz>.5?L*.2:L*.8,PB+3.4,.9,.12)}else if(L>4){h.cajon(0,L,tope,tope+1.5,.3,verde);h.letrero('oppo',L/2,tope-.7,1.1,.34,L-1);h.cajon(0,L,PB-.5,PB+.3,.5,rgb('#c8302c'));h.cara('solid',rgb('#e8b23a'),0,L,PB-.34,PB-.24,.52)}
 }},
 renovacion:{sobre({h,L,rgb,tope}){if(L<12){h.cajon(0,L,0,tope+.8,.2,rgb('#c13a40'));return}h.cajon(0,L,PB-.5,PB+.1,1.6,rgb('#8c3034'));for(const s of [1.8,L-1.8])h.cajon(s-1.8,s+1.8,PB+.1,tope+1,.6,rgb('#c13a40'))}},
 islas:{sobre({h,L,l,rgb}){if(L<10)return;h.letrero(l.nx>.5?'islasA':'islasB',l.nx>.5?L/2:9,PB+2.88,.72,.16,L-1)}},
 cepocol:{lejos:banda('',3,6.4,'#8d2b26'),frente(c){
  const {h,L,l,rgb,tope,planta}=c;planta(h,l,{avisos:false,lona:false});h.cara('tolete',rgb('#e8a094'),0,L,PB,tope);h.cajon(0,L,PB-.2,PB+1.35,.12,rgb('#8d2b26'));h.letrero('cepocol',L*.5,PB+.15,.95,.15,L-1.6)
  for(const s of [L*.27,L*.73]){h.cristal(s-2.1,s+2.1,PB+1.5,tope-.45,.03);for(const t of [-2.1,-.7,.7,2.1])h.cara('solid',rgb('#cfc9b0'),s+t-.05,s+t+.05,PB+1.5,tope-.45,.06)}
  h.cajon(0,L,tope-.2,tope+.05,.12,rgb('#5b2420'))
 }},
 apecol:{lejos:banda('',3.4,4.6,'#7a4632'),frente(c){
  const {h,L,l,rgb,tope,planta,altos,f}=c,v=rgb(f.z);planta(h,l,{avisos:false,lona:false});altos(h,l);h.cajon(0,L,PB-.35,PB-.1,.2,v);h.letrero('apecol',L*.5,PB+.02,.95,.12,L-2)
  h.cristal(.6,L-.6,PB+1.2,tope-.35,.04);for(let s=.6;s<=L-.55;s+=(L-1.2)/8)h.cara('solid',rgb('#dcdcd4'),s-.03,s+.03,PB+1.2,tope-.35,.06);h.cajon(0,L,tope-.32,tope-.05,.14,v);for(const s of [.12,L-.12])h.cara('solid',v,s-.12,s+.12,0,tope,.1)
 }},
 rosada:{lejos:banda('',.2,3.6,'#c4504c'),frente(c){
  const {h,L,l,rgb,tope,altos,planta}=c;planta(h,l,{lona:false});altos(h,l);h.cara('panete',rgb('#cf5a54'),0,L,PB-.4,PB+.9,.03);h.toldo(0,L,PB+1.2,rgb('#b8433c'),{o:1.3,cae:.35,falda:.1});for(const s of [-1.1,-.35,.35,1.1])h.cristal(L/2+s-.28,L/2+s+.28,tope-.5,tope+.7,.04,'#4a4f52')
 }},
 bacal:{lejos:banda('',.2,3,'#33517f'),frente(c){
  const {h,L,l,rgb,tope,altos,planta}=c;planta(h,l,{lona:false});altos(h,l);h.letrero('bacal',L*.45,PB+1.55,.72,.1);for(const s of [L*.2,L*.8]){h.cara('solid',rgb('#d8cfa0'),s-.62,s+.62,PB+.4,PB+1.95,.04);h.cristal(s-.5,s+.5,PB+.5,PB+1.85,.06)}
 }},
 asocoin:{lejos:({h,L,rgb})=>{if(L>8)h.cara('solid',rgb('#e4e5e6'),1.2,L-1.2,5.2,7,.12)},frente(c){
  const {h,L,l,rgb,planta,altos}=c;planta(h,l,{avisos:false,lona:false});altos(h,l);if(L<8)return
  h.toldo(0,L,PB+.7,rgb('#b9bdbd'),{o:1.7,cae:.45});h.cajon(1,L-1,5.1,7.1,.22,rgb('#e6e7e8'));h.letrero('asocoin',L/2,5.5,1.15,.25,L-3)
 }},
 // Marimar: losas de parqueadero a la vista con antepecho morado, y la torre gris con «Parqueadero» de arriba abajo.
 marimar:{lejos:({h,L,rgb,tope})=>{for(let y=PB+3;y<tope-1;y+=2.85)h.cara('solid',rgb('#2f3134'),0,L,y+1,y+2.5,.06)},frente(c){
  const {h,L,l,rgb,tope,planta}=c,mor=rgb('#b878b8'),con=rgb('#a7a8aa'),torre=L>14?L-6:0
  planta(h,l,{libre:L>14?[[L-9,L]]:[]});h.cara('panete',con,0,L,PB,tope)
  for(let y=PB+2.85,k=0;y<tope-1.5;y+=2.85,k++){h.cara('solid',rgb('#26282b'),.2,L-.2,y+1,y+2.6,.03);h.cajon(0,L,y,y+1,.25,k%2?con:mor,{lados:false})}
  h.cristal(.4,L-.4,PB+.5,PB+2.7,.04,'#5d5650');for(let s=.4;s<L;s+=1.9)h.cara('solid',rgb('#3a3632'),s-.04,min(L,s+.04),PB+.5,PB+2.7,.06);if(L<14)return
  h.cajon(torre-1.4,torre+1.4,PB,tope+1.2,.7,rgb('#8f9195'));for(const s of [-1.55,1.55])h.cara('solid',mor,torre+s-.15,torre+s+.15,PB,tope,.6);h.letrero('parqueadero',L-torre,tope-1,.98,.74)
  h.cajon(0,L-9.2,PB+2.7,PB+3.7,.35,mor);h.letrero('marimar',9.2+(L-9.2)/2,PB+2.95,.58,.38,L-11)
  h.cara('solid',rgb('#17181a'),L-8.6,L-.6,-.2,2.9,.05);h.cajon(L-9,L-.2,2.9,3.55,.4,rgb('#e0b23a'))
 }},
 // Providencia: muro blanco con pilastras azules, aletas naranja, el nombre en rojo y el parqueadero al frente.
 providencia:{lejos:({h,L,l,rgb})=>{if(L>9)h.cara('solid',rgb('#2a57b8'),0,L,3.7,4,.1)},frente(c){
  const {h,L,l,rgb,tope,planta}=c;planta(h,l,{y:PB+.3});h.cara('solid',rgb(c.f.c),0,L,PB+.3,tope);const z=rgb('#2a57b8');h.cajon(0,L,tope-.3,tope,.25,z);if(L<3)return
  const m=max(1,round(L/6)),g=L/m;h.cajon(0,L,6,6.3,.2,z,{lados:false});for(let j=0;j<=m;j++){const s=min(L-.25,max(.25,j*g));h.cajon(s-.25,s+.25,PB+.3,6.2,.3,z,{bajo:false})}
  for(let j=0;j<m;j++){h.cristal(j*g+1.2,j*g+g-1.2,PB+1.2,PB+2.3,.04);if(j%3===1)h.toldo(j*g+.5,j*g+g-.5,PB+.7,rgb('#c9583c'),{o:1.6,cae:.3,falda:.25});if(j%4===0)for(const t of [0,.8,1.6])h.cajon(j*g+t+.4,j*g+t+.95,6.6,tope+.5,.4,rgb('#e2603a'))}
  if(L>13&&l.nz<-.5&&c.unico){h.letrero('providencia',L*.5,6.85,1.55,.12,L-7);h.letrero('bolas',L*.5-6,7,.75,.12);h.letrero('bolas',L*.5+6,7,.75,.12)}
 }},
 provicentro:{sobre({h,L,l,rgb,tope}){if(L<12)return;const s=L/2+(l.nz<-.5?0:3);h.cajon(s-5,s+5,0,tope+1,.6,rgb('#e2703a'));h.cristal(s-4.2,s+4.2,.3,tope-.4,.63,'#6f8b94');for(const t of [-2,0,2])h.cara('solid',rgb('#e6e6e2'),s+t-.06,s+t+.06,.3,tope-.4,.66);h.cara('solid',rgb('#e6e6e2'),s-4.2,s+4.2,3.4,3.6,.66);h.cajon(s-3.2,s+3.2,tope-.6,tope+1.9,.8,rgb('#e9e9e6'));h.letrero('provicentro',L-s,tope+.05,1.1,.84,6)}},
 // Puerto Libre: paneles blancos en dos cuerpos, ladrillo de vidrio y locales oscuros. En la foto no se lee el nombre.
 puertolibre:{lejos:banda('',.2,3.8,'#34373b'),frente(c){
  const {h,L,rgb,tope,planta,l}=c,bl=rgb('#eeeeeb');planta(h,l);h.cara('solid',bl,0,L,PB,tope);if(L<3)return
  for(const y of [6.4,9.2])h.cara('solid',rgb('#b9bbba'),0,L,y,y+.05,.02);h.cajon(0,L,tope-2.3,tope-.2,.7,bl);h.cara('solid',rgb('#4a4c4f'),0,L,tope-2.75,tope-2.3,.05)
  if(L>12)for(let s=5;s<L-4;s+=13){h.cristal(s-3.6,s+3.6,4.6,7.6,.05,'#8fa3a3');for(let t=-3;t<3.5;t+=1.2)h.cara('solid',rgb('#d8dcd8'),s+t-.03,s+t+.03,4.6,7.6,.07);for(const y of [5.6,6.6])h.cara('solid',rgb('#d8dcd8'),s-3.6,s+3.6,y,y+.05,.07)}
 }},
 ladrillo:{sobre({h,L,rgb}){if(L>8)h.toldo(.2,L-.2,PB+.05,rgb('#8a5a44'),{o:1.5,cae:.25})}},
 torreon:{sobre({h,L,rgb,tope}){if(L<9)return;h.cara('panete',rgb('#b7b1a6'),0,L*.55,PB,tope,.04);const s=L*.55;for(let i=0;i<6;i++){const a=PI*i/6,e=PI*(i+1)/6,p=(t,y)=>h.P(s-1.1*cos(t),y,.05+1.1*sin(t));h.pon('solid',[p(a,PB),p(a,tope+2),p(e,tope+2),p(e,PB)],rgb(i%2?'#8f9ea3':'#a9b4b6'),L4)}}}
}

// --- Andén: mercancía, puestos, motos y barandas ---
const celdaDe=(x,z)=>floor((x+128)/256)+'_'+floor((z+243)/256),repartir=l=>{const o={};for(const p of l)(o[celdaDe(p[0],p[1])]??=[]).push(p);return o}
const porCelda=repartir(puestos),motosDe=repartir(motos),rejasDe=repartir(rejas)
export const puestosDe=c=>porCelda[c]??[]
export function murosInstitucionales(c,rect){
 for(const [x,z,u,v,lado,,t] of porCelda[c]??[]){const [w,D]=fondoDe(t),k=D/2*lado;rect(x+v*k,z-u*k,w,D,atan2(v,u))}
 for(const [x,z,a] of motosDe[c]??[])rect(x,z,.6,1.7,a)
 for(const [x,z,X,Z] of rejasDe[c]??[])rect((x+X)/2,(z+Z)/2,hypot(X-x,Z-z),.12,atan2(Z-z,X-x))
}
const MOTOS=['boxer','crypton','pulsar','nmax'],TINTAS=[0x8c2226,0x1c1e22,0x2b4c86,0x55585c,0x1c1e22]
export function* dibujar(b,t,n,d,altura,T,mats){
 let k=0
 for(const p of d[1]){const f=fichaDe(p[0],t.id,p[1]);if(!f)continue;p.celda=t.id;edificio(b,n,p,f,d,altura,T,mats);if(++k%3===0)yield}
 if(n<2)return
 for(const p of porCelda[t.id]??[]){if(mats['carpinteria-calle'])arrume(b,p,.3,altura,T);yield}
 for(const [x,z,X,Z] of rejasDe[t.id]??[])for(const y of [.55,.95])b.rod('solid',0x9a9d9e,[x,y,z],[X,y,Z],.035,.035,4)
 for(const l of estacionados)if(l.peatonal)for(const [x,z,a] of l.sitios)if(celdaDe(x,z)===t.id){const u=[cos(a),sin(a)],w=[sin(a),-cos(a)],P=(s,d)=>[x+u[0]*s+w[0]*d,.226,z+u[1]*s+w[1]*d];b.face('solid',[P(-1.42,-2.4),P(-1.42,2.4),P(-1.32,2.4),P(-1.32,-2.4)],0xc9a53a,L4)}
 const m=(motosDe[t.id]??[]).map(([x,z,a],i)=>[x,z,a,.3,MOTOS[(i*3+k)%4],TINTAS[i%5],0]).filter(q=>autoReal(q[4],false))
 if(m.length&&b.g)yield* instanciarAutos(b,T,mats,altura,m,2,null,'Motos de San Andresito')
}
