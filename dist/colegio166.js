// Colegio con parque y cerca azul de la Calle 166 con Carrera 54C, y las dos casas pegadas a él.
// Planta: ortofoto distrital 2025 (CC BY 4.0). Alturas y fachadas: fotos de calle de enero de 2025; la cámara de la foto de
// las casas se resolvió sobre el frente catastral de 8,08 m, así que sus cotas y anchos son medidos, no a ojo.
import {preparar166,materiales166,piezas166,via166,celdaDe,mezcla,dist,dentro,azar,bordes,cara} from './calle166Piezas.js'
import {prepararCelda as prepararRejas} from './cerramientos.js'
import {cupo} from './cupos.js'
const {hypot,min,max,floor,ceil,round,abs,atan2,sin,cos,PI}=Math
// La malla usa el material de las cercas del barrio, que calcula el tejido en el fragmento.
export const prepararCelda=id=>Promise.all([preparar166(),prepararRejas(id)])

// --- Trazos --------------------------------------------------------------------------------------------
// Punto del segmento p→q que queda a `o` metros del eje de la 166.
const corre=(p,q,o)=>{const a=via166.de(...p).o,b=via166.de(...q).o;return mezcla(p,q,(o-a)/(b-a))}
// En el juego la calzada es más ancha que la real: fachadas y rejas se corren hacia adentro lo mismo, para dejar el andén
// de 1,9 m que se ve en la foto. FACHADA va del eje al paño del segundo piso; REJA, de la fachada a la reja y al carport.
const FACHADA=8.1,REJA=2.6,HONDO=1.4 // HONDO: lo que se mete el primer piso de la casa oriental bajo el volado
const J=corre([-3878.6,-6854.7],[-3884.6,-6870.6],FACHADA),E=corre([-3871.1,-6857.7],[-3876.8,-6873.7],FACHADA),W=corre([-3884.8,-6849.3],[-3892.4,-6869.9],FACHADA)
const AL=dist(J,E),AO=-dist(J,W),U=[(E[0]-J[0])/AL,(E[1]-J[1])/AL]
// s hacia el oriente desde la medianera de las dos casas; o hacia la calle desde la fachada.
const sitio=(s,o)=>[J[0]+U[0]*s-U[1]*o,J[1]+U[1]*s+U[0]*o]
const casaD=[sitio(0,0),sitio(AL,0),[-3876.8,-6873.7],[-3884.6,-6870.6]],casaI=[sitio(AO,0),sitio(0,0),[-3885.4,-6872.6],[-3892.4,-6869.9]]
// Vértices de la cerca: arranca en la reja de la casa y da la vuelta por la 54C y la 166 Bis hasta el lote vecino.
const [a54,b54]=[[-3824.4,-6870.6],[-3835.9,-6900.9]]
const C0=sitio(AL+.16,REJA),C1=corre(a54,b54,5.1),C2=[-3840.7,-6913.4],C3=[-3867,-6903.4],C4=[-3873.4,-6900.85],C5=[-3877.2,-6899.35],C6=[-3900.4,-6890],C7=[-3899.4,-6887.8]
const manzana=[C0,C1,C2,C3,C6,C7,[-3896.3,-6879.8],[-3893.9,-6873.8],[-3892.4,-6869.9],[-3876.8,-6873.7]]
const PANO=2.35
// Cada tramo va de izquierda a derecha visto desde la calle; las piezas son [desde,hasta,tipo].
const tramo=(A,B,vanos=[])=>{const L=dist(A,B),r=[];let s=0
 for(const [a,b,tipo] of [...vanos,[L,L]]){const n=round((a-s)/PANO);for(let i=0;i<n;i++)r.push([s+(a-s)*i/n,s+(a-s)*(i+1)/n,'pano']);if(b>a)r.push([a,b,tipo]);s=b}
 return {A,B,L,piezas:r.map(([a,b,tipo])=>{const p=mezcla(A,B,a/L),q=mezcla(A,B,b/L);return {p,q,tipo,id:celdaDe(mezcla(p,q,.5))}})}}
export const cerca=[tramo(C0,C1,[[4.7,8.7,'porton']]),tramo(C1,C2,[[23.5,25.6,'puerta']]),tramo(C2,C4),tramo(C4,C5,[[0,dist(C4,C5),'entrada']]),{A:C5,B:C6,L:dist(C5,C6),piezas:partes(C5,C6,4,'muro')},{A:C6,B:C7,L:dist(C6,C7),piezas:partes(C6,C7,4,'muro')}]
function partes(A,B,m,tipo){const n=max(1,round(dist(A,B)/m));return Array.from({length:n},(_,i)=>{const p=mezcla(A,B,i/n),q=mezcla(A,B,(i+1)/n);return {p,q,tipo,id:celdaDe(mezcla(p,q,.5))}})}

// --- Lotes, árboles y choques --------------------------------------------------------------------------
const CASAS='-15_-26',mios=new Set([2212554244,2212554245,2212554246,2212554247,2212554269,2212554270])
export const sustituye=(id,celda,n)=>n!==0&&celda===CASAS&&mios.has(id)
// Bloques del colegio, con el alero según la ortofoto. El primero junta los lotes 2212554269 y 2212554244.
const aulas=[[-3899.2,-6887.3],[-3871.1,-6898.3],[-3868.1,-6890.7],[-3896.3,-6879.8]],oriental=[[-3872,-6885.9],[-3867.1,-6888],[-3863.9,-6879.9],[-3868.9,-6877.9]]
const central=[[-3886.8,-6879.6],[-3880.1,-6882.3],[-3877.5,-6875.7],[-3884.2,-6873.1]],bajo=[[-3893.9,-6873.8],[-3885.8,-6877],[-3884.2,-6873.1],[-3892.4,-6869.9]]
// Las casas chocan donde quedaron dibujadas, no en el borde catastral, que cae casi sobre el sardinel.
const huellas={2212554246:[[sitio(0,-HONDO-.05),sitio(AL,-HONDO-.05),casaD[2],casaD[3]]],2212554247:[[sitio(AO,REJA),sitio(.03,REJA),casaI[2],casaI[3]]],
 2212554269:[aulas],2212554244:[],2212554245:[oriental],2212554270:[central,bajo]}
export const huellasCentro=id=>huellas[id]
const siembra=[
 // El grande junto a la 166, el que tapa el portón, el del patio y el de la esquina del bloque de aulas.
 [-3856.9,-6860.9,11.8,3,12],[-3867.4,-6860,5.6,3,21],[-3871.4,-6878.3,8.4,3,4],[-3866.2,-6898.6,10.5,3,5],
 [-3850.3,-6865,5.4,3,9],[-3838.3,-6903.4,12.5,4,1],[-3846.4,-6908.6,4.6,3,23],
 // Los de la 166 Bis, entre el muro y las aulas.
 [-3897.3,-6890.1,4.6,7,13],[-3890.7,-6892.9,5,7,13],[-3888,-6893.9,5.2,7,13],[-3883.9,-6895.5,5.4,3,20],[-3879.9,-6897.2,5.6,3,23]]
const cancha0=[-3860.65,-6896.75],EU=[.9321,-.3622],EV=[.3622,.9321],AN=14.9,LA=25.3
const Q=(u,v)=>[cancha0[0]+EU[0]*u+EV[0]*v,cancha0[1]+EU[1]*u+EV[1]*v]
export function arboladoOnce(id,d){
 if(id!==CASAS&&id!=='-15_-27')return
 const medio=r=>[0,1].map(k=>r.reduce((s,p)=>s+p[k],0)/r.length)
 // La losa gris con cancha oscura del mapa: aquí va la de verdad.
 d[2]=d[2].filter(([t,r])=>t!==4||!dentro(...medio(r),manzana))
 // El censo traía cuatro árboles corridos; en la ortofoto están en otra parte.
 const viejos=[[-3901,-6891.3],[-3829.9,-6890.4],[-3858.7,-6859.9],[-3859.4,-6907.8]]
 d[3]=d[3].filter(([x,z])=>!dentro(x,z,manzana)&&!viejos.some(p=>dist(p,[x,z])<.5))
 for(const a of siembra)if(celdaDe(a)===id)d[3].push([...a])
}
const ARAUCARIA=[-3841.6,-6910.2,16.5]
const MASTIL=[-3836.9,-6891.2]
export function murosInstitucionales(id,rect){
 // El último dato en falso: no se salta por encima.
 const muro=(A,B,g)=>rect((A[0]+B[0])/2,(A[1]+B[1])/2,dist(A,B)+.06,g,atan2(B[1]-A[1],B[0]-A[0]),0,false)
 for(const {piezas} of cerca)for(let i=0;i<piezas.length;){
  let j=i;while(j<piezas.length&&piezas[j].id===piezas[i].id&&j-i<5)j++
  if(piezas[i].id===id)muro(piezas[i].p,piezas[j-1].q,.28);i=j
 }
 if(id!==CASAS)return
 muro(sitio(2.57,REJA-.08),sitio(AL+.2,REJA-.08),.2);muro(sitio(AL+.1,REJA),sitio(AL+.1,-.2),.18);muro(sitio(2.54,REJA),sitio(2.54,REJA-1.3),.08)
 rect(...MASTIL,.5,.5,0)
}
// El sedán negro de la foto, con la cola asomada por el portón abierto: el juego lo trata como cualquier carro parqueado.
// Frente al colegio y a las dos casas nadie parquea: es zona escolar y en la calle real el sardinel está libre.
export const sinParquear=[163,171,179,187,195,203,211,219].map(s=>[...via166.F(s,2.5),6])
export const parqueaderos=[{id:'casa166',quieto:true,suelo:.33,cupos:[cupo(...sitio(1.3,1.24),atan2(U[1],U[0]),{modelo:'symbol',color:0x141517,reservado:true,lejano:true})]}]

// --- Piezas propias -------------------------------------------------------------------------------------
const AZUL=0x3f5a8c,TEJIDO=0x1f242c,GALVA=0xa9aeb0,CAL=0xf6f5f0
function ayudas(b,k,n,altura){
 const h={}
 // Barra plana entre dos puntos del lienzo.
 h.liston=(f,s0,y0,s1,y1,g,o,c)=>{const d=hypot(s1-s0,y1-y0)||1,i=(y1-y0)/d*g/2,j=(s1-s0)/d*g/2;b.face('solid',[f.P(s0+i,y0-j,o),f.P(s1+i,y1-j,o),f.P(s1-i,y1+j,o),f.P(s0-i,y0+j,o)],c)}
 // Tubo rectangular parado: frente y costados.
 h.tubo=(f,a,e,l,h1,o0,o1,c)=>{f.cara('solid',c,a,e,l,h1,o1);if(n<2)return;b.face('solid',[f.P(a,l,o1),f.P(a,h1,o1),f.P(a,h1,o0),f.P(a,l,o0)],c);b.face('solid',[f.P(e,l,o0),f.P(e,h1,o0),f.P(e,h1,o1),f.P(e,l,o1)],c)}
 h.barra=(f,s,y,o,S,Y,O,r,c,K=4)=>b.rod('solid',c,f.P(s,y,o),f.P(S,Y,O),r,r,K)
 // Lámina expandida: dos juegos de barras en diagonal, a 30° de la horizontal, cada 4 cm; de cerca se doblan corridas para engrosar el tejido.
 h.malla=(f,a,e,l,t,o,c=TEJIDO,m=3.1)=>{for(const [g,d] of n===2?[[.5,8],[-.5,8],[.5,8.012],[-.5,8.012]]:n?[[.5,8],[-.5,8]]:[[.5,8]]){const u=(s,y)=>((s-a)*g+(y-l)*.866)*m+d;b.face('cerca',[f.P(e,l,o),f.P(e,t,o),f.P(a,t,o),f.P(a,l,o)],c,[u(e,l),1,u(e,t),1,u(a,t),1,u(a,l),1])}}
 // Malla eslabonada clara, para las estructuras altas de la cancha.
 h.eslabon=(f,a,e,l,t,o,c)=>b.face('cerca',[f.P(e,l,o),f.P(e,t,o),f.P(a,t,o),f.P(a,l,o)],c,[e-a,16,e-a,16+t-l,0,16+t-l,0,16])
 // Reja blanca de lanzas: barrotes redondos con punta.
 h.lanzas=(f,s0,o0,s1,o1,l,t,{paso=.155,c=0xeeede8,rieles=[],r=.0125}={})=>{
  const L=hypot(s1-s0,o1-o0),m=max(1,round(L/paso)),P=i=>[s0+(s1-s0)*i/m,o0+(o1-o0)*i/m]
  for(const y of rieles)h.barra(f,s0,y,o0,s1,y,o1,.016,c)
  if(!n)return
  for(let i=0;i<=m;i+=n===2?1:3){const [s,o]=P(i);h.barra(f,s,l,o,s,t,o,n===2?r:r*1.8,c,n===2?4:3);if(n===2){b.rod('solid',c,f.P(s,t-.01,o),f.P(s,t+.075,o),.03,.002,4)}}
 }
 // Reja blanca de equis con estrella en cada cruce, como la de puertas y ventanas de la casa.
 h.estrella=(f,a,e,l,t,cols,filas,o,c=0xf2f1ec)=>{
  if(n<2)return
  const w=(e-a)/cols,q=(t-l)/filas
  for(let i=0;i<cols;i++)for(let j=0;j<filas;j++){const x=a+w*i,y=l+q*j,X=x+w/2,Y=y+q/2
   h.liston(f,x,y,x+w,y+q,.013,o,c);h.liston(f,x,y+q,x+w,y,.013,o+.002,c);h.liston(f,X-w*.17,Y,X+w*.17,Y,.011,o+.004,c);h.liston(f,X,Y-q*.17,X,Y+q*.17,.011,o+.004,c)}
 }
 // Cortina de pliegues: tiras verticales de tres tonos que no se repiten parejo.
 h.cortina=(f,a,e,l,t,tonos,o,paso=.1)=>{
  if(n<2){f.cara('solid',tonos[1],a,e,l,t,o);return}
  const R=azar(round((a+f.A[0])*31+l*7)),m=max(2,round((e-a)/paso));let x=a
  for(let i=0;i<m;i++){const X=i===m-1?e:a+(e-a)*(i+1+(R()-.5)*.5)/m;f.cara('solid',tonos[(i+floor(R()*1.7))%tonos.length],x,X,l,t,o);x=X}
 }
 // Ventana hundida: marco con parales de bulto, vidrio y cortina en cada hoja. `anchos` son cortes en metros desde a.
 h.vitral=(f,a,e,l,t,{marco,cortes=[],perfil=.06,o=-.08,tonos,caida=.86,tono=.34})=>{
  f.cara('solid',marco,a,e,l,t,o)
  const x=[a,...cortes,e]
  for(let i=1;i<x.length;i++){const p=x[i-1]+(i>1?perfil/2:perfil),q=x[i]-(i<x.length-1?perfil/2:perfil),y=l+perfil,Y=t-perfil
   f.vidrio(p,q,y,Y,o+.014,tono);if(tonos&&n)h.cortina(f,p,q,y,y+(Y-y)*(i%2?caida:caida-.05),tonos,o+.026)
   if(n===2&&i<x.length-1)f.caja('solid',marco,x[i]-perfil/2,x[i]+perfil/2,l,t,o,o+.05,{bajo:false})}
  if(n===2){f.caja('solid',marco,a,e,l,l+perfil,o,o+.05,{bajo:false});for(const [p,q] of [[a,a+perfil],[e-perfil,e]])f.caja('solid',marco,p,q,l,t,o,o+.045,{bajo:false});f.cara('solid',marco,a,e,t-perfil,t,o+.045)}
 }
 // Cara suelta en puntos [s,y,o] del lienzo, con piel y su UV en metros.
 h.plano=(f,m,c,p,uv,lado)=>cara(b,m,c,p.map(q=>f.P(...q)),uv,lado)
 // Piso que sigue el terreno: se corta con una rejilla que respeta el borde de la celda y sólo dibuja lo de ésta.
 h.suelo=(poly,m,c,y,{rep=4,id=k.id,lado=n===2?8:n?16:32}={})=>{
  const V=poly.map(([x,z])=>({x,y:z})),T=k.T
  for(const t of T.ShapeUtils.triangulateShape(V.map(p=>new T.Vector2(p.x,p.y)),[])){
   const tri=t.map(i=>poly[i]),X=tri.map(p=>p[0]),Z=tri.map(p=>p[1])
   for(let i=floor((min(...X)+3968)/lado);i<=floor((max(...X)+3968)/lado);i++)for(let j=floor((min(...Z)+6899)/lado);j<=floor((max(...Z)+6899)/lado);j++){
    const x0=i*lado-3968,z0=j*lado-6899;if(id&&celdaDe([x0+.5,z0+.5])!==id)continue
    let r=tri
    for(const [e,s,v] of [[0,1,x0],[0,-1,x0+lado],[1,1,z0],[1,-1,z0+lado]]){const w=[];for(let q=0;q<r.length;q++){const A=r[q],B=r[(q+1)%r.length],p=(A[e]-v)*s,g=(B[e]-v)*s;if(p>=0)w.push(A);if(p>0&&g<0||p<0&&g>0)w.push(mezcla(A,B,p/(p-g)))}r=w;if(r.length<3)break}
    if(r.length>2)h.tapa(r,m,c,y,rep)
   }}
 }
 // Polígono convexo tendido, siempre mirando arriba.
 h.tapa=(r,m,c,y,rep=4)=>{
  let S=0;for(let i=0;i<r.length;i++){const [a,d]=r[i],[e,g]=r[(i+1)%r.length];S+=a*g-e*d}
  if(abs(S)<.004)return;if(S>0)r=[...r].reverse()
  const X=floor(r[0][0]/12)*12,Z=floor(r[0][1]/12)*12
  for(let i=1;i<r.length-1;i+=2){const p=i+2<r.length?[r[0],r[i],r[i+1],r[i+2]]:[r[0],r[i],r[i+1]];cara(b,m,c,p.map(([x,z])=>[x,y,z]),p.flatMap(([x,z])=>[x-X,z-Z]),rep)}
 }
 h.raya=(p,q,g,c,y)=>{const L=dist(p,q),u=(q[0]-p[0])/L*g/2,v=(q[1]-p[1])/L*g/2,m=ceil(L/6);for(let i=0;i<m;i++){const A=mezcla(p,q,i/m),B=mezcla(p,q,(i+1)/m);h.tapa([[A[0]-v,A[1]+u],[B[0]-v,B[1]+u],[B[0]+v,B[1]-u],[A[0]+v,A[1]-u]],'solid',c,y)}}
 h.caja=(p,y,Y,w,l,g,c,m='solid')=>b.box(m,c,p[0],(y+Y)/2,p[1],w,Y-y,l,g)
 return h
}

// --- Cerca ----------------------------------------------------------------------------------------------
// Alturas sobre el andén: zócalo .77, marcos de .83 a 2.98, postes con la punta volteada hacia la calle.
const ZOC=.77,TOPE=2.98
function* dibujarCerca(k,h){
 const {b,n}=k,R=azar(1660);let c=0
 for(const {piezas} of cerca)for(const [i,{p,q,tipo,id}] of piezas.entries()){
  if(id!==k.id)continue
  const f=k.lienzo(p,q,{piso:(k.altura(...p)+k.altura(...q))/2+.3}),L=f.L
  if(tipo==='muro'){
   // Muro del colegio sobre la 166 Bis, donde la ortofoto ya no muestra marcos azules.
   f.cara('panete',0xe9c65a,0,L,.9,2.6,.1);f.cara('panete',0xd9d6cc,0,L,-.4,.9,.105)
   if(n){h.plano(f,'panete',0xf2f0e8,[[L,2.6,.12],[L,2.6,-.12],[0,2.6,-.12],[0,2.6,.12]],[L,.2,L,0,0,0,0,.2]);h.plano(f,'panete',0xe9c65a,[[0,-.4,-.1],[0,2.6,-.1],[L,2.6,-.1],[L,-.4,-.1]],[0,0,0,3,L,3,L,0])}
  }else if(tipo==='entrada'){
   f.caja('panete',0xe9c65a,0,.45,-.4,3,-.2,.14);f.caja('panete',0xe9c65a,L-.45,L,-.4,3,-.2,.14);f.caja('panete',0xf4f2ea,-.1,L+.1,3,3.55,-.35,.35)
   f.porton(.45,L-.45,-.05,2.98,{color:AZUL,hojas:2,paso:.19,o:0});if(n===2){f.cara('solid',0x2a3c66,L-.45,.45,-.05,2.98,-.02);f.texto('COLEGIO',L/2,3.14,.3,AZUL,{o:.37,grueso:.17})}
  }else{
   const libre=tipo!=='pano',l=libre?.06:ZOC+.06
   if(!libre){
    f.cara('panete',CAL,0,L,-.4,ZOC,.12);if(n)h.plano(f,'panete',CAL,[[L,ZOC,.12],[L,ZOC,-.12],[0,ZOC,-.12],[0,ZOC,.12]],[L,.24,L,0,0,0,0,.24])
    if(n===2){
     // Ladrillo bajo la pintura: hiladas y llagas apenas marcadas.
     for(let y=.06,j=0;y<ZOC-.04;y+=.105,j++){f.cara('solid',0xd3d1c9,0,L,y,y+.009,.1215);for(let s=.12+(j%2)*.2+R()*.12;s<L-.05;s+=.4+(R()<.3?.4:0))f.cara('solid',0xdad8d0,s,s+.008,y+.009,min(ZOC-.01,y+.105),.1215)}
    }
    if(n===2)h.plano(f,'panete',CAL,[[0,-.2,-.12],[0,ZOC,-.12],[L,ZOC,-.12],[L,-.2,-.12]],[0,0,0,.9,L,.9,L,0])
   }
   // Entre marcos queda la luz del poste.
   const hojas=tipo==='porton'?[[.12,L/2-.03],[L/2+.03,L-.12]]:[[.14,L-.14]]
   for(const [a,e] of hojas){
    h.malla(f,a,e,l,TOPE,0)
    if(!n)continue
    const m=n===2?[a,e-.05,a+(e-a)*.34,a+(e-a)*.67]:[a,e-.05]
    for(const x of m)h.tubo(f,x,x+.05,l,TOPE,-.03,.022,AZUL)
    f.cara('solid',AZUL,a,e,TOPE-.05,TOPE,.024)
    if(n===2){f.cara('solid',AZUL,a,e,l,l+.05,.024);const y=libre?1.25:l+.6;f.cara('solid',AZUL,a,e,y,y+.045,.026)}
   }
   if(n){
    // Poste a la izquierda de cada paño, y el último de la corrida.
    for(const s of i===piezas.length-1?[0,L]:[0]){const y=libre||i&&piezas[i-1].tipo!=='pano'?-.1:ZOC-.02
     h.barra(f,s,y,0,s,TOPE+.06,0,.032,GALVA,n===2?6:3);h.barra(f,s,TOPE+.05,0,s,TOPE+.36,.27,.028,GALVA,n===2?6:3)
     if(n===2&&!libre)for(const y of [l+.28,TOPE-.36])f.cara('solid',AZUL,s?s-.14:0,s?s:.14,y,y+.035,.01)}
   }
  }
  if(++c%6===0)yield
 }
 yield
}

// --- Parque ---------------------------------------------------------------------------------------------
const PASTO=.325
const canchaBorde=[Q(-1.5,-1.9),Q(16.6,-1.9),Q(16.6,27.4),Q(-1.5,27.4)]
const patio=[[-3875.6,-6875.6],[-3862.4,-6881.2],[-3856,-6865.2],[-3868.8,-6860]]
function* suelos(k,h){
 const {n}=k
 // Todo el lote en pasto y, encima, lo duro: patio del colegio, andenes de la cancha y corredor.
 h.suelo(manzana,'grass',0x9fbb79,PASTO,{rep:7});yield
 const oeste=[C3,[-3862.7,-6899.4],Q(-1.5,0),Q(-1.5,27.4),[-3855.2,-6866.6],[-3853.6,-6863.4],sitio(AL+9.4,REJA-.2),sitio(AL+.2,REJA-.2),[-3876.8,-6873.7],[-3892.4,-6869.9],[-3893.9,-6873.8],[-3896.3,-6879.8],C7,C6]
 h.suelo(oeste,'losas',0xd3cdc2,PASTO+.02,{rep:4});yield
 if(!n)return
 h.suelo(canchaBorde,'losas',0xb9b2a8,PASTO+.035);h.suelo([Q(16.6,2),Q(21.2,2.4),Q(21.2,19.6),Q(16.6,19.6)],'losas',0xa89f92,PASTO+.02);yield
}
const VERDE=0x7f9270,AZULC=0x5f9ad4,ROJO=0xa9525c,BLANCO=0xe9e9e4,ORO=0xc99a3e,Y=PASTO+.06
function* cancha(k,h){
 const {b,n}=k
 if(!n){h.tapa([Q(0,0),Q(AN,0),Q(AN,LA),Q(0,LA)],'solid',0x5d86ad,Y);h.tapa([Q(2.9,3.7),Q(11.9,3.7),Q(11.9,21.6),Q(2.9,21.6)],'solid',0x748468,Y+.03);return}
 const X=[-1.2,0,2.9,5,9.8,11.9,AN,16.1],Z=[-1.4,0,3.7,5.8,9.7,12.65,15.6,19.5,21.6,LA,26.7]
 for(let i=1;i<X.length;i++)for(let j=1;j<Z.length;j++){
  const u=(X[i]+X[i-1])/2,v=(Z[j]+Z[j-1])/2,fuera=u<0||u>AN||v<0||v>LA,rojo=u>5&&u<9.8&&(v<5.8||v>19.5)
  h.tapa([Q(X[i-1],Z[j-1]),Q(X[i],Z[j-1]),Q(X[i],Z[j]),Q(X[i-1],Z[j])],'panete',fuera?0x748564:rojo?ROJO:u>2.9&&u<11.9&&v>3.7&&v<21.6?VERDE:AZULC,Y)
 }
 yield
 const y=Y+.012,m=AN/2,r=(a,c,g=.07,d=BLANCO)=>h.raya(Q(...a),Q(...c),g,d,y)
 for(const [a,c] of [[[0,0],[AN,0]],[[AN,0],[AN,LA]],[[AN,LA],[0,LA]],[[0,LA],[0,0]],[[0,LA/2],[AN,LA/2]]])r(a,c)
 // Voleibol en ocre: el borde de la zona verde y las líneas de ataque.
 for(const [a,c] of [[[2.9,3.7],[11.9,3.7]],[[11.9,3.7],[11.9,21.6]],[[11.9,21.6],[2.9,21.6]],[[2.9,21.6],[2.9,3.7]],[[2.9,9.65],[11.9,9.65]],[[2.9,15.65],[11.9,15.65]]])r(a,c,.05,ORO)
 const N=n===2?24:12,arco=(u,v,R,a,e,p,c=BLANCO)=>{for(let i=0;i<p;i++){const A=a+(e-a)*i/p,B=a+(e-a)*(i+1)/p;r([u+R*cos(A),v+R*sin(A)],[u+R*cos(B),v+R*sin(B)],.07,c)}}
 const disco=[];for(let i=0;i<16;i++)disco.push(Q(m+1.8*cos(i*PI/8),LA/2+1.8*sin(i*PI/8)));h.tapa(disco,'solid',0x8f4a52,Y+.006)
 arco(m,LA/2,2.87,0,2*PI,N);yield
 // Área de fútbol sala: dos cuartos de círculo y su recta.
 for(const [v,g] of [[0,1],[LA,-1]]){arco(m+1.4,v,4.35,0,g*PI/2,N/3);arco(m-1.4,v,4.35,g*PI,g*PI/2,N/3);r([m-1.4,v+g*4.35],[m+1.4,v+g*4.35])}
 if(n===2)for(const [v,g] of [[0,1],[LA,-1]])arco(m,v+g*1.2,6.6,g*.02,g*(PI-.02),12,0x9c4f58)
 yield
 const T=k.b,V=(u,v)=>Q(u,v),tubo=k.barra
 for(const [v,g] of [[0,1],[LA,-1]]){
  // Arco de tres metros con su red, y tablero en ménsula.
  const a=V(m-1.5,v-g*.05),e=V(m+1.5,v-g*.05),A=V(m-1.5,v-g*1),B=V(m+1.5,v-g*1)
  for(const [p,q] of [[a,A],[e,B]]){tubo(p,Y,p,Y+2.05,.04,BLANCO);if(n===2){tubo(p,Y+2.05,q,Y+.05,.022,BLANCO);tubo(p,Y+.04,q,Y+.04,.022,BLANCO)}}
  tubo(a,Y+2.05,e,Y+2.05,.04,BLANCO);if(n===2)tubo(A,Y+.05,B,Y+.05,.022,BLANCO)
  if(n===2){const f=k.lienzo(...(g>0?[e,a]:[a,e]));T.face('cerca',[[...A],[...B],[...e],[...a]].map(([x,z],i)=>[x,i<2?Y+.05:Y+2.05,z]),0xe6e6e2,[0,16,3,16,3,18.2,0,18.2])}
  const P=V(m,v-g*1.5),R=V(m,v+g*1.05),c=g>0?0x2b2f33:0xb8bcbd
  tubo(P,.3,P,3.5,.09,c);tubo(P,3.45,R,3.55,.06,c);if(n===2)tubo(P,2.3,V(m,v-g*.2),3.5,.04,c)
  const f=k.lienzo(V(m+g*.9,v+g*1.1),V(m-g*.9,v+g*1.1),{piso:k.altura(...R)})
  f.caja('solid',0xf1f1ec,0,1.8,2.95,4,-.05,0,{atras:true});if(n===2){for(const [a,e,l,t] of [[.02,1.78,2.97,3.03],[.02,1.78,3.92,3.98],[.02,.08,2.97,3.98],[1.72,1.78,2.97,3.98],[.6,1.2,3.1,3.14],[.6,1.2,3.5,3.54],[.6,.64,3.1,3.54],[1.16,1.2,3.1,3.54]])f.cara('solid',0x2c3038,a,e,l,t,.012)
   let p=null;for(let i=0;i<=10;i++){const t=i*PI/5,q=f.P(.9+.23*cos(t),3.12,.36+.23*sin(t));if(p)b.rod('solid',0xd1602c,p,q,.014,.014,4);p=q}}
 }
 yield
 // Estructuras verdes de cabecera: cinco vanos con doble equis, disco en el cruce y malla.
 for(const v of [-2.6,LA+2.6]){
  const f=k.lienzo(...(v<0?[Q(15.3,v),Q(-.3,v)]:[Q(-.3,v),Q(15.3,v)]),{piso:k.altura(...Q(m,v))+.3}),C=0x1f5b45,L=f.L,w=L/5
  for(let i=0;i<=5;i++)h.caja(f.punto(w*i),0,6.75,.11,.11,f.giro,C)
  for(const y of [.35,3.4,6.45])f.cara('solid',C,0,L,y-.035,y+.035,.02)
  h.eslabon(f,0,L,.35,6.45,0,0x5e8f86)
  if(n===2)for(let i=0;i<5;i++)for(const l of [.35,3.4]){const a=w*i,e=a+w,t=l+3.05;h.liston(f,a,l,e,t,.05,.03,C);h.liston(f,a,t,e,l,.05,.034,C);f.cara('solid',C,a+w/2-.02,a+w/2+.02,l,t,.026)
   const d=[];for(let q=0;q<8;q++)d.push(f.P(a+w/2+.2*cos(q*PI/4),l+1.525+.2*sin(q*PI/4),.04));T.face('solid',[d[0],d[1],d[2],d[3]],C);T.face('solid',[d[0],d[3],d[4],d[7]],C);T.face('solid',[d[4],d[5],d[6],d[7]],C)}
  yield
 }
}
function* mobiliario(k,h){
 const {b,n}=k,R=azar(5421)
 // Graderías en concreto: tres escalones a lado y lado de la cancha.
 const grada=(u,v0,v1,g)=>{const a=atan2(EV[1],EV[0]);for(let i=0;i<3;i++)h.caja(Q(u+g*(.45+.8*i),(v0+v1)/2),.3,.75+.42*i,v1-v0,.9,a,[0xb3ada2,0xa7a196,0xb0aa9e][i],'cement')}
 grada(17,.8,4.4,1);grada(17.4,7.1,18.6,1);grada(-1.9,10.4,16.6,-1);yield
 // Mástil con reflectores y luminarias de la cancha.
 const [x,z]=MASTIL
 b.rod('concretoFoto',0xd5d2c8,[x,.2,z],[x,11.4,z],.19,.12,n===2?8:4);h.caja(MASTIL,11.4,11.5,1.7,1.7,.38,0x3a3d40)
 if(n===2)for(let i=0;i<8;i++){const a=i*PI/4+.2,p=[x+.72*cos(a),z+.72*sin(a)];h.caja(p,11.55,11.95,.34,.16,a+PI/2,0x585c60);h.caja([x+.81*cos(a),z+.81*sin(a)],11.6,11.9,.28,.02,a+PI/2,0xdfe3e4)}
 for(const [u,v,g] of [[18.4,3.9,-1],[17.7,18.9,-1],[-1.9,8.4,1],[-1.9,21.4,1]]){const p=Q(u,v),q=Q(u+g*1.7,v);b.rod('concretoFoto',0xcfccc2,[p[0],.3,p[1]],[p[0],8.6,p[1]],.11,.075,n===2?6:3);k.barra(p,8.3,q,8.9,.03,0x9da2a4);if(n===2)h.caja(q,8.82,8.96,.6,.2,atan2(EU[1],EU[0]),0xc9cdce)}
 yield
 // Carpas azules entre el patio y la cancha.
 for(const [p,w] of [[[-3863.3,-6892.1],2.9],[[-3861.5,-6889.5],2.1],[[-3860.9,-6886.8],3],[[-3858,-6878.9],3],[[-3856.2,-6876.3],2.1]]){
  const V=(i,j,t=1)=>[p[0]+(EU[0]*i+EV[0]*j)*w/2*t,p[1]+(EU[1]*i+EV[1]*j)*w/2*t],q=[V(-1,-1),V(1,-1),V(1,1),V(-1,1)]
  for(let i=0;i<4;i++){const a=q[i],c=q[(i+1)%4],C=[0x2d5fb0,0x2a58a4,0x3468bb,0x275098][i];b.face('solid',[[a[0],2.35,a[1]],[c[0],2.35,c[1]],[p[0],3.15,p[1]]],C)
   if(n){b.face('solid',[[a[0],2.1,a[1]],[c[0],2.1,c[1]],[c[0],2.35,c[1]],[a[0],2.35,a[1]]],C);k.poste(a,.3,2.35,.025,0xd9dcdd)}}
 }
 yield
 // Torre de madera con techo a dos aguas y rodadero azul, junto a la esquina.
 const M=0x7d5a3a,MO=0xb98f4c,t=[-3829.7,-6874.6],G=1.95,T=(i,j)=>[t[0]+(cos(G)*i-sin(G)*j)*.75,t[1]+(sin(G)*i+cos(G)*j)*.75]
 for(const [i,j] of [[-1,-1],[1,-1],[1,1],[-1,1]])h.caja(T(i,j),.3,2.9,.13,.13,G,M)
 h.caja(t,1.55,1.66,1.6,1.6,G,M)
 if(n){const cum=[T(0,-1.35),T(0,1.35)],al=[T(-1.35,-1.35),T(-1.35,1.35),T(1.35,1.35),T(1.35,-1.35)],v=(p,y)=>[p[0],y,p[1]]
  b.face('solid',[v(al[0],2.75),v(al[1],2.75),v(cum[1],3.65),v(cum[0],3.65)],MO);b.face('solid',[v(al[2],2.75),v(al[3],2.75),v(cum[0],3.65),v(cum[1],3.65)],0xa87f42)
  for(const [p,q] of [[T(-1,-1),T(-1,1)],[T(1,-1),T(1,1)],[T(-1,1),T(1,1)]])for(const y of [1.95,2.3])k.barra(p,y,q,y,.035,M)
  for(let i=0;i<4;i++)k.barra(T(-1,-1),.6+i*.3,T(1,-1),.6+i*.3,.03,M)}
 const cima=[-3831.7,-6881.4],pie=[-3831.95,-6876.7],AZ=0x27407a,cruz=[.55,-.03],B=(p,s,y)=>[p[0]+cruz[0]*s,y,p[1]+cruz[1]*s]
 b.face('solid',[B(pie,-.45,.55),B(pie,.45,.55),B(cima,.45,2.55),B(cima,-.45,2.55)],AZ)
 for(const s of [-.45,.45])b.face('solid',[B(pie,s,.5),B(cima,s,2.5),B(cima,s,2.78),B(pie,s,.78)],0x20366a)
 if(n)for(const s of [-.5,.5]){const p=[cima[0]+cruz[0]*s,cima[1]-.55],q=[p[0],p[1]-1.1];k.barra(p,2.5,q,.3,.03,0x2a2f3a);k.barra(p,2.5,p,3.4,.022,0x2a2f3a);k.barra([p[0],p[1]+.5],2.55,[p[0],p[1]+.5],3.4,.022,0x2a2f3a);k.barra(p,3.4,[p[0],p[1]+.5],3.4,.022,0x2a2f3a)
  k.barra(p,.3,p,2.5,.03,0x2a2f3a)}
 if(n===2)for(let i=1;i<7;i++){const z1=cima[1]-.55-1.1*(1-i/7);k.barra([cima[0]-.28,z1],.3+2.2*i/7,[cima[0]+.28,z1],.3+2.2*i/7,.02,0x2a2f3a)}
 yield
 // Columpio y viga de equilibrio de madera.
 const c0=[-3834.6,-6888.8],c1=[-3833.3,-6885.4];if(n){for(const p of [c0,c1])for(const g of [-.7,.7])k.barra([p[0]+g*.93,p[1]-g*.36],.3,p,2.5,.06,M);k.barra(c0,2.5,c1,2.5,.06,M)
  if(n===2)for(const f of [.32,.68]){const p=mezcla(c0,c1,f),u=[(c1[0]-c0[0])/3.64*.2,(c1[1]-c0[1])/3.64*.2];for(const g of [-1,1])k.barra([p[0]+u[0]*g,p[1]+u[1]*g],2.5,[p[0]+u[0]*g,p[1]+u[1]*g],.85,.012,0x33373a);h.caja(p,.8,.86,.5,.2,1.2,0x2b2f35)}
  for(const [p,q] of [[[-3835.4,-6883.6],[-3834.4,-6880.8]],[[-3834.6,-6883.9],[-3833.6,-6881.1]]])k.barra(p,.55,q,.55,.07,M)}
 yield
 // Mata baja detrás del zócalo, como la que llena la foto, y las matas de flor amarilla.
 const fila=(A,B,g,alto,ancho)=>{
  const L=dist(A,B),u=(B[0]-A[0])/L,v=(B[1]-A[1])/L,m=round(L/(n===2?1.5:4)),st=i=>{const s=L*i/m,q=alto*(.78+.34*R()),d=g+(R()-.5)*.3,V=(o,y)=>[A[0]+u*s+v*(d+o*ancho),PASTO+y*q,A[1]+v*s-u*(d+o*ancho)];return [V(-.5,-.1),V(-.42,.7),V(-.12,1),V(.24,.94),V(.44,.6),V(.5,-.1)]}
  let p=st(0);for(let i=1;i<=m;i++){const q=st(i);for(let j=0,w=0;j<5;j++){const e=hypot(ancho*.3,j%4?.2:alto);cara(b,'co_seto',[0xdfe8c8,0xf4ffd8,0xffffe6,0xf4ffd8,0xdfe8c8][j],[p[j],p[j+1],q[j+1],q[j]],[0,w,0,w+e,L/m,w+e,L/m,w]);w+=e}
   if(n===2){const c=mezcla([p[2][0],p[2][2]],[q[3][0],q[3][2]],.5);k.arbusto(c,{r:.5+.35*R(),alto:.45+.3*R(),verde:[0x93b05c,0x7f9c4e,0xa7bd6c][i%3],y:p[2][1]-.22})}p=q}
 }
 const g166=mezcla(C0,C1,9.4/dist(C0,C1));fila(mezcla(C0,C1,.36),C1,1.35,1.12,2);fila(mezcla(C0,C1,.56),mezcla(C0,C1,.84),3.3,1.2,2.2);fila(g166,mezcla(C0,C1,.36),1,.75,1.3);yield
 fila(C1,mezcla(C1,C2,.52),1.3,1.05,1.9);fila(mezcla(C1,C2,.6),C2,1.2,.95,1.6);yield
 if(n===2)fila(C2,C3,1,.7,1.2)
}
// Conífera de pisos: cada rama es un caballete de dos plumas, así se ve de frente, de lado y desde abajo.
const PLUMA=[781/1024,1-1017/1024,1003/1024,1-955/1024]
function araucaria(b,n,[x,z,alto]){
 b.rod('trunk',0x8f8371,[x,.2,z],[x,alto,z],.24,.05,n===2?8:4)
 if(!n){for(const [u,v] of [[1,0],[0,1]])b.face('solid',[[x-u*2.6,2.6,z-v*2.6],[x+u*2.6,2.6,z+v*2.6],[x,alto,z]],0x4a5f3c);return}
 const R=azar(1015),pisos=n===2?20:11,[a0,a1,a2,a3]=PLUMA,am=(a1+a3)/2
 for(let i=0;i<pisos;i++){const f=i/(pisos-1),y=alto*(.13+.85*f),r=2.9*(1-f)**.75*(.86+.22*R())+.2,m=f>.8?5:n===2?8:6,g=R()*6
  for(let j=0;j<m;j++){const a=g+j*2*PI/m+(R()-.5)*.35,u=cos(a),v=sin(a),l=r*(.82+.3*R()),w=(n===2?.18:.34)+.17*l,sube=l*(.02+.3*f)-.12,c=R()<.35?0x7f9660:0x5f7d52,M=[u*.4,.85,v*.4],nn=[M,M,M,M]
   for(const d of [-1,1])b.face('follaje',[[x,y,z],[x+u*l,y+sube,z+v*l],[x+u*l-v*w*d,y+sube-w*.75,z+v*l+u*w*d],[x-v*w*d*.7,y-w*.75,z+u*w*d*.7]],[0x4a5f3a,c,c,0x4a5f3a],[a0,am,a2,am,a2,d>0?a3:a1,a0,d>0?a3:a1],nn)}}
}
// Matas y agaves, cada una en su celda.
const AMARILLO=0xe2c02c
function* matas(k,h){
 const {b,n}=k,R=azar(977);if(celdaDe(ARAUCARIA)===k.id)araucaria(b,n,ARAUCARIA);if(!n)return
 for(const [x,z,r,a,c] of [[-3830.7,-6882.9,1.25,2.75,AMARILLO],[-3850.6,-6863.9,.8,1.9,AMARILLO],[-3841.4,-6867.9,.8,1.7,AMARILLO],[-3867.6,-6858.7,.7,1.5,AMARILLO],[-3837.6,-6899.9,1.1,2.4,AMARILLO],[-3864.6,-6903.1,.7,1.3,0xe8e6cf],[-3848.6,-6907.8,1.4,2.3,0x6d8a4e],[-3835.4,-6896.3,.9,1.3,0x5d7a45]])
  if(celdaDe([x,z])===k.id){k.arbusto([x,z],{r,alto:a,flor:c,y:PASTO});if(n===2){k.arbusto([x+.2*r,z+.25*r],{r:r*.8,alto:a*.72,flor:c,y:PASTO});k.arbusto([x-.35*r,z-.2*r],{r:r*.75,alto:a*.6,verde:0x76884a,y:PASTO})}}
 yield
 if(n===2)for(const [x,z,r] of [[-3838.9,-6868.2,1.5],[-3836.6,-6869,1.2],[-3845.6,-6865.9,.9],[-3832.1,-6871.4,1]]){if(celdaDe([x,z])!==k.id)continue
  for(let i=0;i<20;i++){const a=i*2.399,q=.35+.6*((i%5)/5),u=cos(a),v=sin(a),w=.055*r,l=r*(.55+.45*q),y=PASTO+.25+r*(1.2-q*.9);b.face('solid',[[x-v*w,PASTO+.1,z+u*w],[x+v*w,PASTO+.1,z-u*w],[x+u*l,y,z+v*l]],i%3?0x5f7a55:0x4c6646)}}
 yield
}
function* patioJuegos(k,h){
 const {b,n}=k,[A,B,C,D]=patio,P=(u,v)=>mezcla(mezcla(A,B,u),mezcla(D,C,u),v),L=dist(A,B),H=dist(A,D),y=PASTO+.045
 if(!n)return
 h.suelo(patio,'adoquin',0xe8a18c,y,{rep:2});h.suelo([P(.2,.04),P(.8,.04),P(.8,.9),P(.2,.9)],'losas',0xa39d94,y+.018,{rep:4});yield
 const r=(a,c,d,g=.06)=>h.raya(P(...a),P(...c),g,d,y+.032)
 for(const [a,c] of [[[.03,.05],[.97,.05]],[[.03,.42],[.97,.42]],[[.03,.05],[.03,.42]],[[.97,.05],[.97,.42]],[[.36,.05],[.36,.42]],[[.64,.05],[.64,.42]]])r(a,c,ORO)
 for(const [a,c] of [[[.07,.62],[.95,.62]],[[.07,.96],[.95,.96]],[[.07,.62],[.07,.96]],[[.95,.62],[.95,.96]],[[.18,.62],[.18,.96]],[[.51,.62],[.51,.96]],[[.84,.62],[.84,.96]]])r(a,c,BLANCO)
 yield
 // Parque infantil de parales azules y barandas amarillas: dos plataformas, puente, escalera y rodadero.
 const AZ=0x3a57c4,AM=0xe0aa2e,g=atan2(B[1]-A[1],B[0]-A[0]),u=[cos(g),sin(g)],Pl=([x,z],i,j)=>[x+u[0]*i-u[1]*j,z+u[1]*i+u[0]*j]
 const t1=[-3864.7,-6869.1],t2=[-3867.6,-6867.4]
 for(const [t,w,alto] of [[t1,.62,1.5],[t2,.55,1.15]]){
  for(const [i,j] of [[-1,-1],[1,-1],[1,1],[-1,1]])k.poste(Pl(t,i*w,j*w),PASTO,2.75,.075,AZ)
  h.caja(t,alto-.08,alto,w*2,w*2,g,0x4c5563)
  for(const [p,q] of [[[-1,-1],[1,-1]],[[-1,1],[1,1]],[[1,-1],[1,1]]]){const a=Pl(t,p[0]*w,p[1]*w),e=Pl(t,q[0]*w,q[1]*w);for(const y of [alto+.45,alto+.95,2.62])k.barra(a,y,e,y,.028,AM);if(n===2)for(let s=1;s<6;s++){const m=mezcla(a,e,s/6);k.barra(m,alto,m,alto+.95,.014,AM)}}
 }
 yield
 const a1=Pl(t1,-.62,.2),a2=Pl(t2,.55,-.2);for(const y of [0,.8])for(const s of [-.3,.3])k.barra(Pl(a1,0,s),1.45+y,Pl(a2,0,s),1.12+y,.025,AM)
 const e0=Pl(t1,0,-.62),e1=Pl(t1,0,-1.7);for(const s of [-.28,.28]){k.barra(Pl(e0,s,0),1.5,Pl(e1,s,0),PASTO,.025,AM);k.barra(Pl(e0,s,0),2.3,Pl(e1,s,0),1.1,.022,AM)}
 if(n===2)for(let i=1;i<6;i++){const p=mezcla(e1,e0,i/6),y=PASTO+(1.5-PASTO)*i/6;k.barra(Pl(p,-.28,0),y,Pl(p,.28,0),y,.022,AM)}
 const s0=Pl(t1,.25,.62),s1=Pl(t1,.62,2.7),q=(p,s,y)=>{const w=Pl(p,s,0);return [w[0],y,w[1]]}
 b.face('solid',[q(s1,-.24,.5),q(s1,.24,.5),q(s0,.24,1.5),q(s0,-.24,1.5)],0xe8eaec);for(const s of [-.24,.24])b.face('solid',[q(s1,s,.45),q(s0,s,1.45),q(s0,s,1.7),q(s1,s,.68)],0xdfe2e4)
 // Mesa y toldo blancos junto a la puerta.
 const w=[-3868.7,-6858.9];h.caja(w,2.3,2.38,1.5,1.5,g,0xeceded);for(const [i,j] of [[-1,-1],[1,-1],[1,1],[-1,1]])k.poste(Pl(w,i*.68,j*.68),PASTO,2.3,.025,0xe4e6e6)
}

// --- Colegio --------------------------------------------------------------------------------------------
const PAJIZO=0xe8bd3f,TECHO=0xf1f2f2
// Cubierta blanca por aguas: cada agua es un cuadrilátero [x,z,y] con y sobre la placa; costillas de lámina de cerca.
function agua(k,h,q,piso,c=TECHO){
 const {b,n,altura}=k,v=([x,z,y])=>[x,piso+y-altura(x,z),z],L=hypot(q[1][0]-q[0][0],q[1][1]-q[0][1]),F=hypot(q[3][0]-q[0][0],q[3][1]-q[0][1])
 cara(b,'panete',c,[v(q[0]),v(q[3]),v(q[2]),v(q[1])],[0,0,0,F,L,F,L,0])
 // Por debajo se ve el alero en sombra.
 b.face('solid',[q[0],q[1],q[2],q[3]].map(p=>v([p[0],p[1],p[2]-.09])),0xb9bab6);b.face('solid',[v([...q[0].slice(0,2),q[0][2]-.24]),v([...q[1].slice(0,2),q[1][2]-.24]),v(q[1]),v(q[0])],0xe4e5e2)
 if(n<2)return
 const m=round(L/1.05),e=(a,c,t)=>a.map((w,i)=>w+(c[i]-w)*t)
 for(let i=1;i<m;i++){const t=i/m,d=.018/L,A=e(q[0],q[1],t-d),B=e(q[0],q[1],t+d),C=e(q[3],q[2],t+d),D=e(q[3],q[2],t-d);b.face('solid',[A,D,C,B].map(p=>v([p[0],p[1],p[2]+.03])),0xcdd0d0)}
}
function* colegio(k,h){
 const {b,n,altura}=k;if(!n)return
 // Corre un borde hacia afuera d metros.
 const saca=(p,q,d)=>{const l=dist(p,q),u=(q[0]-p[0])/l,v=(q[1]-p[1])/l;return [[p[0]+v*d,p[1]-u*d],[q[0]+v*d,q[1]-u*d]]}
 const piso=altura(-3882,-6886)+.32
 // Aulas: dos pisos bajo una cubierta a dos aguas, con el corredor abierto hacia el patio.
 {
  const [a,c,d,e]=aulas,ALERO=5.55,CUM=7
  const N=k.lienzo(c,a,{piso}),S=k.lienzo(e,d,{piso}),O=k.lienzo(d,c,{piso}),P=k.lienzo(a,e,{piso})
  // Costado de la 166 Bis: ventanas en franja en los dos pisos.
  const vanos=[],m=8,w=N.L/m;for(let i=0;i<m;i++)for(const y of [1.35,4.15])vanos.push([w*i+.35,w*(i+1)-.35,y,y+1.15])
  N.muro('panete',PAJIZO,0,N.L,-.6,ALERO+.1,vanos);for(const [p,q,y,t] of vanos)N.ventana(p,q,y,t,{marco:0xeeeeea,hojas:4,o:-.06})
  N.cara('panete',0xf0efe8,0,N.L,2.75,2.95,.03);yield
  for(const f of [O,P]){f.cara('panete',PAJIZO,0,f.L,-.6,ALERO+.1,0);const M=f.L/2;h.plano(f,'panete',PAJIZO,[[f.L,ALERO+.1,0],[M,CUM-.05,0],[0,ALERO+.1,0]],[f.L,5.6,M,7,0,5.6])}
  // Corredor: antepecho amarillo, baranda y columnas blancas; el fondo queda en sombra.
  const r=S.L/8;S.cara('panete',PAJIZO,0,S.L,2.5,3.75,0);S.cara('panete',0xc79f34,0,S.L,-.6,2.6,-1.7);S.cara('panete',0xb7922f,0,S.L,2.7,5.8,-1.7)
  h.plano(S,'losas',0xb9b4aa,[[S.L,2.7,0],[S.L,2.7,-1.7],[0,2.7,-1.7],[0,2.7,0]],[S.L,1.7,S.L,0,0,0,0,1.7]);S.cara('solid',0xf4f4ef,0,S.L,3.98,4.04,0)
  for(let i=0;i<=8;i++){const s=min(S.L-.1,max(.1,r*i));S.caja('panete',i%2?0xf2f1ea:PAJIZO,s-.13,s+.13,-.6,2.5,-.26,.02,{bajo:false});S.cara('panete',0xf4f3ec,s-.06,s+.06,3.75,ALERO,0)
   if(i<8&&n===2){S.ventana(r*i+.4,r*(i+1)-1.5,1,2.2,{o:-1.66,hojas:3,marco:0xeeeeea});S.porton(r*(i+1)-1.3,r*(i+1)-.4,0,2.15,{o:-1.67,color:0x3a5a9c});S.ventana(r*i+.4,r*(i+1)-1.5,3.75,5,{o:-1.66,hojas:3,marco:0xeeeeea});S.porton(r*(i+1)-1.3,r*(i+1)-.4,2.72,4.85,{o:-1.67,color:0x3a5a9c})}}
  yield
  const [n0,n1]=saca(a,c,.45),[s0,s1]=saca(d,e,.75),cu=[mezcla(a,e,.47),mezcla(c,d,.47)],pu=(p,q,g)=>{const l=dist(p,q);return [p[0]-(q[0]-p[0])/l*g,p[1]-(q[1]-p[1])/l*g]}
  const X=(p,q)=>[pu(p,q,.35),pu(q,p,.35)],[A,B]=X(n0,n1),[C,D]=X(s0,s1),[E,F]=X(...cu)
  agua(k,h,[[...B,ALERO],[...A,ALERO],[...E,CUM],[...F,CUM]],piso);agua(k,h,[[...D,ALERO-.05],[...C,ALERO-.05],[...F,CUM],[...E,CUM]],piso);yield
 }
 // Bloque oriental, frente a la cancha: corredor alto y cubierta que sube hacia el occidente.
 {
  const [a,c,d,e]=oriental,F=k.lienzo(d,c,{piso}),S=k.lienzo(e,d,{piso}),N=k.lienzo(c,a,{piso}),O=k.lienzo(a,e,{piso}),r=F.L/4
  F.cara('panete',PAJIZO,0,F.L,2.45,3.65,0);F.cara('panete',0xb7922f,0,F.L,2.6,5.4,-1.5);F.cara('panete',PAJIZO,0,F.L,-.6,2.5,-.9);F.cara('solid',0xf4f4ef,0,F.L,3.9,3.96,0)
  h.plano(F,'losas',0xb9b4aa,[[F.L,2.6,0],[F.L,2.6,-1.5],[0,2.6,-1.5],[0,2.6,0]],[F.L,1.5,F.L,0,0,0,0,1.5])
  for(let i=0;i<=4;i++){const s=min(F.L-.1,max(.1,r*i));F.cara('panete',0xf4f3ec,s-.07,s+.07,3.65,5.2,0);F.caja('panete',PAJIZO,s-.14,s+.14,-.6,2.45,-.28,.02,{bajo:false});if(i<4&&n===2){F.ventana(r*i+.3,r*(i+1)-.3,1,2.1,{o:-.86,hojas:3,marco:0xeeeeea});F.ventana(r*i+.3,r*(i+1)-.3,3.7,4.8,{o:-1.46,hojas:3,marco:0xeeeeea})}}
  for(const [f,y0,y1] of [[S,6.05,5.2],[N,5.2,6.05]]){f.cara('panete',PAJIZO,0,f.L,-.6,5.2,0);h.plano(f,'panete',PAJIZO,y0>y1?[[f.L,5.2,0],[0,6.05,0],[0,5.2,0]]:[[f.L,5.2,0],[f.L,6.05,0],[0,5.2,0]],y0>y1?[f.L,5.2,0,6,0,5.2]:[f.L,5.2,f.L,6,0,5.2])}
  O.cara('panete',PAJIZO,0,O.L,-.6,6.05,0);if(n===2)S.ventana(1.2,S.L-1.2,3.9,4.9,{hojas:3,marco:0xeeeeea})
  const [f0,f1]=saca(c,d,.7),[o0,o1]=saca(e,a,.3);agua(k,h,[[...f1,5.15],[...f0,5.15],[...o1,6.15],[...o0,6.15]],piso);yield
 }
 // Bloques del fondo, unidos a las aulas por un paso cubierto.
 for(const [ring,t0,t1] of [[central,5.3,5.9],[bajo,4.4,4.9]]){
  const l=bordes(ring).map(([A,B])=>k.lienzo(A,B,{piso}))
  for(const f of l){const m=max(1,round(f.L/2.6)),w=f.L/m,v=[];for(let i=0;i<m;i++)for(const y of [1.2,3.6])v.push([w*i+.4,w*(i+1)-.4,y,min(y+1,t0-.2)]);f.cara('panete',PAJIZO,0,f.L,-.6,t0+.05,0);if(n===2)for(const q of v)f.ventana(...q,{hojas:2,marco:0xeeeeea})}
  const [a,c,d,e]=ring;agua(k,h,[[...e,t0],[...d,t0],[...c,t1],[...a,t1]].reverse(),piso);yield
 }
 const pa=[[-3881.8,-6884.9],[-3879.5,-6885.8],[-3878.3,-6881.6],[-3880.6,-6880.7]];h.tapa(pa,'solid',0xdfe3e4,3.05);b.face('solid',pa.map(([x,z])=>[x,2.95,z]),0xb4b8b8);for(const p of pa)k.poste(p,.3,3,.05,0xe6e6e2)
 // Cuarto de tanques.
 const cu=[[-3896,-6879],[-3893.5,-6880],[-3891.7,-6875.3],[-3894.1,-6874.4]],v=k.volumen(cu,{piso,alto:3,muro:['panete',0xdcd9cf],techo:['plancha',0x6b6c70],antepecho:.25});if(n===2){k.tanque([-3894.3,-6877.9],v.techo,{color:0x20262c,r:.7,alto:1.3});k.tanque([-3893.4,-6875.9],v.techo,{color:0x20262c,r:.7,alto:1.3})}
 yield
 // Cobertizo angosto pegado al muro de la 166 Bis.
 const [m0,m1]=[mezcla(C5,C6,.2),mezcla(C5,C6,.98)],[q0,q1]=saca(m0,m1,-1.9);h.tapa([m0,m1,q1,q0],'panete',0xeceae2,2.72);if(n===2)for(let i=0;i<=6;i++)k.poste(mezcla(q0,q1,i/6),.3,2.7,.04,0x9a9d9e)
}

// --- Las dos casas --------------------------------------------------------------------------------------
// Cotas sobre el andén y anchos medidos en la foto. s=0 es la medianera.
const CREMA=0xd8cfb4,LAD_D=0xf4d6c6,LAD_I=0xffe2c6,BLANCA=0xf1f1ee,BEIGE=0xaa9d7c,BRONCE=0x7f7357
const PARDAS=[0x8f7b5a,0x826f50,0x998560],OLIVAS=[0x85867a,0x777a6e,0x939180],MORADAS=[0x6f5f6e,0x5c4f5d,0x82707e]
function* casaOriental(k,h){
 const {b,n,altura}=k,piso=altura(...sitio(4,0))+.3,f=k.lienzo(J,E,{piso}),L=AL,D='co_arena'
 const v1=[.49,3.62,3.42,4.9],v2=[4.16,7.56,3.42,4.9]
 f.muro(D,LAD_D,0,L,2.61,4.96,n?[v1,v2]:[])
 for(const v of [v1,v2])f.jambas(D,LAD_D,...v,.09)
 h.vitral(f,...v1,{marco:BLANCA,cortes:[.93,2.06,3.23],tonos:PARDAS,caida:.88});h.vitral(f,...v2,{marco:BLANCA,cortes:[4.56,5.84,7.1],perfil:.08,tonos:OLIVAS,caida:.84,tono:.3})
 if(n===2)for(const [a,e] of [[.45,3.66],[4.12,7.6]])f.caja('solid',BLANCA,a,e,3.37,3.42,-.09,.035)
 // Bandas de concreto y antepecho, más alto en la punta occidental.
 f.caja('panete',CREMA,0,L,4.96,5.21,0,.05);f.cara(D,LAD_D,0,L,5.21,5.8,0);f.caja('panete',CREMA,0,L,2.45,2.61,-.05,.05)
 h.plano(f,D,0xd8cabc,[[0,5.05,-.2],[0,5.8,-.2],[L,5.8,-.2],[L,5.05,-.2]],[0,0,0,.75,L,.75,L,0]);h.plano(f,'cemento',0xb9a99b,[[L,5.8,0],[L,5.8,-.2],[0,5.8,-.2],[0,5.8,0]],[L,.2,L,0,0,0,0,.2])
 f.caja(D,LAD_D,0,.48,5.8,6.63,-1.75,.004,{atras:true,bajo:false,tapa:'cemento',ctapa:0xb0a498});f.caja(D,LAD_D,7.25,L,5.8,5.93,-.2,.004,{atras:true,bajo:false});yield
 // Primer piso metido bajo el volado.
 const o=-HONDO,g=[.06,2.57,-.05,2.26],p=[2.87,3.9,-.05,2.25],w=[4.54,7.83,.9,2.25]
 f.muro(D,LAD_D,0,L,-.45,2.46,[g,p,w],o);h.plano(f,'panete',0xcfc7b0,[[0,2.45,.05],[0,2.45,o],[L,2.45,o],[L,2.45,.05]],[0,1.4,0,0,L,0,L,1.4])
 for(const [s,i] of [[0,1],[L,-1]])h.plano(f,D,LAD_D,(q=>i>0?q:q.reverse())([[s,-.45,0],[s,2.45,0],[s,2.45,o],[s,-.45,o]]),i>0?[0,0,0,2.9,1.4,2.9,1.4,0]:[1.4,0,1.4,2.9,0,2.9,0,0])
 // Puerta-ventana de tres hojas, puerta y ventana, todas blancas y con la misma reja de equis.
 f.cara('solid',BLANCA,...g,o-.03);const zoc=.9
 for(const [a,e] of [[.15,.79],[.98,1.63],[1.81,2.45]]){f.vidrio(a,e,zoc,2.1,o-.018,.36);if(n)h.cortina(f,a,e,zoc,2.0,[0x6d6a55,0x57563f,0x7d7862],o-.006,.13);h.estrella(f,a,e,zoc,2.1,2,4,o+.012);if(n===2){f.cara('solid',BLANCA,(a+e)/2-.012,(a+e)/2+.012,zoc,2.1,o+.014);f.cara('solid',BLANCA,a,e,1.46,1.485,o+.013);for(const s of [.2,.5,.8])f.cara('solid',0xc5c6c3,a+(e-a)*s-.05,a+(e-a)*s+.05,.08,zoc-.12,o-.02)}}
 if(n===2)for(const s of [.88,1.72])f.cara('solid',0xb9bab7,s-.008,s+.008,-.05,2.24,o-.02)
 f.cara('solid',BLANCA,...p,o-.03);f.vidrio(3,3.77,.92,2.1,o-.018,.32);h.estrella(f,3,3.77,.92,2.1,2,4,o+.012)
 if(n===2){f.cara('solid',BLANCA,3.37,3.4,.92,2.1,o+.014);f.cara('solid',BLANCA,3,3.77,1.44,1.47,o+.013);for(const s of [3.12,3.27,3.5,3.65])f.cara('solid',0xbfc1be,s-.028,s+.028,.1,.8,o-.02);h.barra(f,3.83,1.05,o+.02,3.83,1.2,o+.02,.012,0x9a9c9c)}
 h.vitral(f,...w,{marco:BLANCA,cortes:[5.1,6.42,7.3],o:o-.05,perfil:.07,tonos:[0xa9a99f,0x989a90,0xb7b6ab],caida:1,tono:.4});h.estrella(f,w[0]+.05,w[1]-.05,.94,2.22,12,5,o+.02)
 if(n===2){f.cara('solid',0x24443a,3.2,3.5,2.32,2.41,o+.02);f.cara('solid',0xc08a2e,4.08,4.32,2.12,2.24,o+.02);h.plano(f,'solid',BLANCA,[[.03,1.15,-.72],[.03,1.8,-.72],[.03,1.8,-1.28],[.03,1.15,-1.28]],[0,0,0,1,1,1,1,0]);for(let i=0;i<4;i++)h.plano(f,'solid',0x3b3a36,[[.04,1.2,-.77-i*.12],[.04,1.75,-.77-i*.12],[.04,1.75,-.84-i*.12],[.04,1.2,-.84-i*.12]],[0,0,0,1,1,1,1,0])}
 yield
 // Costados y espalda; el que da al parque es ladrillo liso.
 const c=k.lienzo(casaD[1],casaD[2],{piso}),e=k.lienzo(casaD[2],casaD[3],{piso}),m=k.lienzo(casaD[3],casaD[0],{piso})
 for(const [q,x,a] of [[c,0xeedfd2,HONDO],[e,0xdccfc4,0],[m,LAD_D,0]]){q.cara(D,x,a,q.L,-.5,5.8,0);if(a)q.cara(D,x,0,a,2.45,5.8,0)}
 if(n===2){c.cara('panete',CREMA,0,.05,4.96,5.21,.02);e.ventana(1.5,3.4,3.4,4.6,{hojas:3});e.ventana(4.8,6.6,3.4,4.6,{hojas:3})}
 // Cubierta: lámina de asbesto en la mitad occidental y placa en la otra.
 const M=t=>mezcla(casaD[0],casaD[1],t),N=t=>mezcla(casaD[3],casaD[2],t),q=(p,y)=>[p[0],piso+y-altura(...p),p[1]]
 for(const [a,z,x,d,y] of [[0,.5,'eternit',0xe2dfd8,5.2],[.5,1,'plancha',0xc9c4b8,5.1]])cara(b,x,d,[q(M(a),y),q(N(a),y),q(N(z),y-.12),q(M(z),y-.12)],[a*8,0,a*8,17,z*8,17,z*8,0])
 yield
 // Tubo blanco que sale de la banda, antena y varillas.
 b.rod('solid',0xeeefec,f.P(6.41,5.19,.12),f.P(10.4,5.02,.14),.032,.032,n===2?8:4)
 if(n===2){
  for(const s of [7.02,7.12,7.24,7.36])h.barra(f,s,5.8,-.1,s,6.28,-.1,.008,0x6a5a4c,3)
  const A=[-.1,6.98,-.12],T=(u,v,w)=>f.P(A[0]+u*.8-w*.55,A[1]+v*.9+w*.28,A[2]+w*.7+u*.5-v*.3),C=[];h.barra(f,.12,6.6,-.12,-.02,6.95,-.16,.016,0x7c8082)
  for(let i=0;i<12;i++){const t=i*PI/6;C.push(T(.36*cos(t),.36*sin(t),0))}const cen=T(0,0,-.09);for(let i=0;i<12;i++)b.face('solid',[cen,C[i],C[(i+1)%12]],i%2?0x8c9295:0x9da3a6)
  b.rod('solid',0x5b6062,T(0,-.34,0),T(0,-.06,.36),.01,.01,3);b.rod('solid',0x2f3335,T(0,-.06,.33),T(0,-.06,.42),.03,.03,5)
 }
 yield
 yield* antejardin(k,h,f,altura)
}
// Trazo azul del muro, copiado de la foto: [s,y] sobre el lienzo.
const TRAZO=[[[4.29,1.05],[4.42,.94],[4.55,.8],[4.68,.76]],[[4.66,.72],[4.78,.7],[4.92,.77],[5.05,.8]],[[4.72,.83],[4.83,.88],[4.98,.95]],[[4.68,.42],[4.8,.53],[4.93,.68]],
 [[5.07,.78],[5.09,1.02],[5.17,1.06],[5.27,.99]],[[5.08,.83],[5.14,.66],[5.22,.62],[5.24,.8],[5.27,.86]],[[5.27,.86],[5.33,.7],[5.4,.42],[5.52,.36],[5.62,.4],[5.68,.62],[5.67,.82]],[[5.12,.6],[5.24,.36],[5.34,.12],[5.4,.08]],[[5.26,.56],[5.33,.42],[5.45,.36]],
 [[5.4,.72],[5.5,.78],[5.6,.6],[5.63,.42]],[[5.46,.44],[5.53,.6],[5.56,.5]],[[5.68,.5],[5.77,.44],[5.82,.26],[5.88,.14]],[[5.86,.3],[5.92,.5],[6,.46],[6.05,.24],[6.12,.12]]]
function* antejardin(k,h,f){
 const {b,n}=k,R=REJA,Lf=AL+.18,B='co_arena',P='juntaBlanca',LB=0xffeee6
 h.suelo([sitio(.02,-HONDO),sitio(3.9,-HONDO),sitio(3.9,R),sitio(.02,R)],'cemento',0xbdb4a6,PASTO+.01,{rep:3})
 // Muro bajo con remate de concreto, machón y retorno contra el parque.
 f.caja(B,LB,3.84,Lf,-.45,1.18,R-.15,R,{atras:true,bajo:false});f.caja('cemento',0xd3cabb,3.84,Lf,1.18,1.25,R-.17,R+.015,{atras:true})
 f.caja(P,0xfff0e6,2.57,2.87,-.45,1.16,R-.3,R,{atras:true,bajo:false});f.caja('cemento',0xcfc6b6,2.55,2.89,1.16,1.23,R-.32,R+.02,{atras:true})
 h.plano(f,B,LB,[[Lf,-.4,R],[Lf,1.25,R],[Lf,1.25,0],[Lf,-.4,0]],[0,0,0,1.65,R,1.65,R,0]);h.plano(f,B,LB,[[Lf-.15,-.4,0],[Lf-.15,1.25,0],[Lf-.15,1.25,R],[Lf-.15,-.4,R]],[0,0,0,1.65,R,1.65,R,0]);h.plano(f,'cemento',0xd3cabb,[[Lf,1.25,R],[Lf,1.25,0],[Lf-.15,1.25,0],[Lf-.15,1.25,R]],[0,0,R,0,R,.15,0,.15])
 yield
 if(!n)return
 const o=R-.075
 h.lanzas(f,3.96,o,Lf-.08,o,1.25,2.03,{rieles:[1.95,1.32]});h.lanzas(f,Lf-.075,o,Lf-.075,.08,1.25,2.03,{rieles:[1.95,1.32],paso:.19})
 h.lanzas(f,2.68,o,2.79,o,1.23,2.0,{paso:.11,rieles:[1.9]})
 // Portón de una hoja con su faja de rombos.
 for(const s of [2.9,3.81])h.caja(f.punto(s,o),.36,2.24,.045,.045,f.giro,0xeeede8)
 h.lanzas(f,3.03,o,3.68,o,.1,2.0,{paso:.13});for(const y of [.1,1.9])f.cara('solid',0xf0efea,2.9,3.82,y-.025,y+.025,o+.022)
 if(n===2)for(let i=0;i<7;i++){const s=2.93+i*.124;for(const [a,c] of [[1.01,1.12],[1.01,.9]]){h.liston(f,s,a,s+.062,c,.016,o+.026,0xf4f3ee);h.liston(f,s+.062,c,s+.124,a,.016,o+.026,0xf4f3ee)}}
 // Las dos hojas del garaje, abiertas hacia adentro.
 h.lanzas(f,2.52,o,2.52,o-1.28,.1,2.0,{paso:.14,rieles:[.12,1.9]});h.caja(f.punto(2.52,o),.33,2.4,.05,.05,f.giro,0xf2f1ec)
 f.caja(P,0xf4e2d6,.0,.2,-.45,1.12,R-.28,R-.02,{atras:true,bajo:false});h.lanzas(f,.1,o-.1,.1,.1,1.02,2.0,{rieles:[1.05,1.9],paso:.135});h.plano(f,B,LB,[[.12,-.4,0],[.12,1.02,0],[.12,1.02,R-.3],[.12,-.4,R-.3]].reverse(),[2.3,0,2.3,1.4,0,1.4,0,0])
 yield
 // Era sembrada: tierra alta, armario de contadores, cayeno amarillo y rosas.
 h.plano(f,'cemento',0x5b4433,[[Lf-.15,.72,R-.15],[Lf-.15,.72,o-HONDO-R+.075],[3.98,.72,o-HONDO-R+.075],[3.98,.72,R-.15]],[4,2.5,4,-1.4,0,-1.4,0,2.5]);h.plano(f,B,0xd9ab90,[[3.98,-.4,-HONDO],[3.98,.78,-HONDO],[3.98,.78,R-.15],[3.98,-.4,R-.15]],[0,0,0,1.2,3.9,1.2,3.9,0])
 f.caja('solid',0xe3e4e1,5.12,5.86,.7,1.32,-.55,-.2);if(n===2)for(let i=0;i<4;i++)f.cara('solid',0x6f7271,5.2,5.78,.8+i*.12,.84+i*.12,-.19)
 if(n<2){k.arbusto(f.punto(6.1,1.2),{r:1.6,alto:3.1,verde:0x4f6a35,flor:0x8a8b45,y:1});return}
 const r=azar(166),VE=[0xa3b872,0x87a05c,0xb3c684,0x768f4e],raiz=f.P(6.45,.7,.95),rama=(q,g)=>b.rod('trunk',0xb09c7e,raiz,f.P(...q),g,g*.4,4)
 // Ramas abiertas en abanico y manojos chicos de hoja con aire entre ellos.
 const puntas=[];for(let i=0;i<60;i++){const u=(i*.618)%1,s=3.95+3.75*u,techo=2.25+1.2*sin(PI*min(1,.18+u*.72)),y=max(1.45,techo-1.7*r()**1.5);puntas.push([s,y,.55+1.45*r()])}
 for(const [i,q] of puntas.entries()){if(i%4===0)rama([q[0],q[1]-.1,q[2]],.018);const w=.22+.13*r(),g=r()*3,H=.32+.2*r(),[x,y,z]=f.P(...q),c=VE[i%4],e=VE[(i+3)%4]
  for(const t of [g,g+1.35]){const u=w*cos(t),v=w*sin(t),K=[[.004,.504,.496,.996],[.504,.504,.996,.996]][floor(r()*2)],[a,m,d,s]=K;b.face('follaje',[[x-u,y-H*.62,z-v],[x+u,y-H*.62,z+v],[x+u,y+H*.5,z+v],[x-u,y+H*.5,z-v]],[e,e,c,c],[a,m,d,m,d,s,a,s],[[0,1,0],[0,1,0],[0,1,0],[0,1,0]])}
  // Ramitos que siguen hacia afuera: le dan a la mata su borde despeinado.
  const D=[q[0]-6.45,(q[1]-.7)*.9,q[2]-.95],l=hypot(...D),[a0,a1,a2,a3]=PLUMA
  for(let j=0;j<3;j++){const L=.22+.18*r(),e1=D.map((v,m)=>q[m]+v/l*L+(r()-.5)*.42),dx=e1[0]-q[0],dy=e1[1]-q[1],m=hypot(dx,dy)||1,X=dy/m*.06,Y=dx/m*.06
   b.face('follaje',[f.P(q[0]-X,q[1]+Y,q[2]),f.P(e1[0]-X,e1[1]+Y,e1[2]),f.P(e1[0]+X,e1[1]-Y,e1[2]),f.P(q[0]+X,q[1]-Y,q[2])],[e,VE[(i+j)%4],VE[(i+j)%4],e],[a0,a1,a2,a1,a2,a3,a0,a3],[[0,.8,.3],[0,.8,.3],[0,.8,.3],[0,.8,.3]])}}
 yield
 // Flores: cinco pétalos abiertos hacia la calle, con el centro rojo.
 const flor=(s,y,o,g,c,cen)=>{const P=(u,v,w=0)=>f.P(s+u,y+v+w*.25,o+w-v*.35),t0=r()*2;for(let i=0;i<5;i++){const t=t0+i*2*PI/5,d=.52;b.face('solid',[P(0,0),P(g*cos(t-d),g*sin(t-d),g*.35),P(g*1.12*cos(t),g*1.12*sin(t),g*.42),P(g*cos(t+d),g*sin(t+d),g*.35)],i%2?c:cen[1])}
  b.face('solid',[P(-g*.2,-g*.16,.03),P(g*.2,-g*.16,.03),P(0,g*.24,.03)],cen[0])}
 for(const [i,q] of puntas.entries())if(i%5<3)flor(q[0]+(r()-.5)*.3,q[1]+(r()-.2)*.25,q[2]+.26+.08*r(),.075+.022*r(),r()<.75?0xf4e6a0:0xe9bf4a,[0xb23a2a,0xefdb8c])
 // Rosal contra el parque.
 for(const [s,y,o] of [[7.55,1.5,1.7],[7.75,2.1,1.2],[7.9,2.6,.8],[7.3,1.35,1.9],[7.6,1.9,.6]]){k.arbusto(f.punto(s,o),{r:.42,alto:.75,verde:0xa3b271,y:y+.15});flor(s-.1,y+.55,o+.25,.075,0xd8436a,[0x8e2140,0xc43358]);flor(s+.18,y+.35,o+.3,.065,0xe77b97,[0x9b2c4a,0xd8607f])}
 yield
 // Grafiti y chorreado de pintura.
 for(const t of TRAZO)for(let i=1;i<t.length;i++)h.liston(f,...t[i-1],...t[i],.024,R+.014,0x5f8cc0)
 for(const [a,c,g] of [[[5.12,1.07],[5.7,1.04],.012],[[5.7,1.04],[5.98,1.09],.014],[[5.98,1.09],[6.27,1.03],.02],[[6.27,1.03],[6.28,.88],.035]])h.liston(f,...a,...c,g,R+.016,0xe4e0d8)
 h.liston(f,5.6,1.08,5.8,.86,.03,R+.015,0x4a2b22);yield
}
function* casaOccidental(k,h){
 const {b,n,altura}=k,piso=altura(...sitio(-3.9,0))+.3,f=k.lienzo(J,E,{piso}),A=AO,D='co_salmon',R=REJA
 const v1=[-7.32,-4.24,3.56,4.96],v2=[-3.82,-.38,3.56,4.96]
 f.muro(D,LAD_I,A,0,2.5,4.96,n?[v1,v2]:[]);f.cara(D,0xe0ae92,A,0,-.5,2.5,0)
 for(const v of [v1,v2])f.jambas(D,LAD_I,...v,.07)
 h.vitral(f,...v1,{marco:BRONCE,cortes:[-7.07,-5.99,-5.62,-4.56],perfil:.045,o:-.06,tonos:MORADAS,caida:.72,tono:.42});h.vitral(f,...v2,{marco:BRONCE,cortes:[-3.46,-2.38,-2.03,-.72],perfil:.045,o:-.06,tonos:MORADAS,caida:.9,tono:.3})
 if(n){f.caja('solid',0xe9e7e1,-7.4,-4.18,3.47,3.56,-.06,.06);f.caja('solid',0xe9e7e1,-3.9,-.32,3.47,3.56,-.06,.06)}
 // Celosía de rombos que se adivina detrás del vidrio.
 if(n===2)for(const [a,e,t] of [v1,v2].map(v=>[v[0]+.05,v[1]-.05,v]))for(const g of [1,-1])for(let s=a-1.3;s<e;s+=.24){const p=max(a,s),q=min(e,s+.74);if(q-p<.05)continue;const y=x=>g>0?t[2]+.05+(x-s)*1.76:t[3]-.05-(x-s)*1.76;h.liston(f,p,y(p),q,y(q),.009,-.028,0x5d5348)}
 // Alero blanco con su remate café.
 f.caja('panete',0xf4f4f1,A,0,4.96,5.42,0,.14);f.caja(D,0xb9826a,A,0,5.42,5.5,-.2,.12,{atras:true});yield
 const c=k.lienzo(casaI[3],casaI[0],{piso}),e=k.lienzo(casaI[2],casaI[3],{piso});c.cara('panete',0xcdc6b8,0,c.L,-.5,5.44,0);e.cara('panete',0xcdc6b8,0,e.L,-.5,5.44,0)
 const q=(p,y)=>[p[0],piso+y-altura(...p),p[1]];cara(b,'eternit',0xe6e3dc,[q(casaI[0],5.3),q(casaI[3],4.95),q(casaI[2],4.95),q(casaI[1],5.3)],[0,0,0,18,7.7,18,7.7,0])
 // Carport: portal de tubo beige, portón, reja con faja de equis sobre muro bajo y marquesina de lámina blanca.
 const a0=A+.03,vi=.35
 f.caja('solid',BEIGE,A-.12,-.28,2.54,2.87,R-.32,R+.03);if(n===2){f.cara('solid',0xb9ad8a,A-.12,-.28,2.72,2.76,R+.042);f.caja('solid',0x8d815f,A-.12,-.28,2.83,2.87,R,R+.07)}
 for(const [s,g] of [[a0,vi],[-4.0,.2],[-.52,.26]])f.caja('solid',BEIGE,s,s+g,-.35,2.56,R-.26,R,{atras:true,bajo:false})
 const barras=(a,e,l,t,m)=>{const w=(e-a)/m;for(let i=0;i<m;i+=n===2?1:2){const s=a+w*(i+.5),g=n===2?.024:.034;h.tubo(f,s-g,s+g,l,t,R-.13,R-.08,BEIGE)}}
 const faja=(a,e,m)=>{for(const y of [1.42,1.63])f.cara('solid',BEIGE,a,e,y-.024,y+.024,R-.068);if(n<2)return;const w=(e-a)/m;for(let i=0;i<m;i++){h.liston(f,a+w*i,1.44,a+w*(i+1),1.61,.02,R-.07,0xb9ad8a);h.liston(f,a+w*i,1.61,a+w*(i+1),1.44,.02,R-.066,0xb9ad8a)}}
 if(!n){f.cara('solid',0x6d644d,a0,-.3,.9,2.56,R-.1);f.cara(D,LAD_I,-3.8,-.3,-.35,.9,R);return}
 // Portón de dos hojas al occidente.
 const P0=a0+vi+.03,P1=-4.03;barras(P0,P1,.08,2.54,n===2?23:22);faja(P0,P1,11);for(const y of [.05,2.5])f.cara('solid',BEIGE,P0,P1,y-.045,y+.045,R-.07);f.caja('solid',BEIGE,(P0+P1)/2-.045,(P0+P1)/2+.045,.03,2.54,R-.14,R-.06,{bajo:false});yield
 f.caja('juntaBlanca',0xffeade,-3.8,-.52,-.4,.88,R-.16,R-.01,{atras:true});f.caja('solid',0xefeee9,-3.8,-.52,.88,.925,R-.18,R+.005);f.caja('solid',BEIGE,-3.8,-.52,.93,1.04,R-.14,R-.05)
 barras(-3.8,-.52,1.03,2.54,21);faja(-3.8,-.52,10);yield
 // Costado hacia la casa vecina: mismos barrotes; al otro lado, muro medianero.
 const l=k.lienzo(sitio(-.38,R-.2),sitio(-.38,0),{piso});for(let i=0;i<(n===2?15:7);i++){const s=.12+i*2.2/(n===2?15:7);l.cara('solid',BEIGE,s,s+.05,.9,2.62,0)}l.cara('solid',BEIGE,0,l.L,2.55,2.72,.01);l.cara('solid',BEIGE,0,l.L,.86,.94,.01);l.cara(D,LAD_I,0,l.L,-.4,.88,.02)
 const w=k.lienzo(sitio(A+.02,0),sitio(A+.02,R-.2),{piso});w.cara('panete',0xd5cfc2,0,w.L,-.4,2.6,0);h.plano(w,'panete',0xc9c2b3,[[0,-.4,-.06],[0,2.6,-.06],[w.L,2.6,-.06],[w.L,-.4,-.06]],[0,0,0,3,2.4,3,2.4,0])
 h.suelo([sitio(A+.05,.02),sitio(-.02,.02),sitio(-.02,R-.1),sitio(A+.05,R-.1)],'tablon',0xe8c2b2,PASTO+.01,{rep:2.4})
 // Marquesina: cae de la fachada a la viga y su punta oriental sigue de largo hasta la medianera.
 const T=(s0,s1,y0,y1,o0,o1)=>{h.plano(f,'zinc',0xf6f7f7,[[s1,y1,o1],[s1,y0,o0],[s0,y0,o0],[s0,y1,o1]],[s1-A,0,s1-A,2.6,s0-A,2.6,s0-A,0]);h.plano(f,'solid',0xb8bab8,[[s0,y1-.012,o1],[s0,y0-.012,o0],[s1,y0-.012,o0],[s1,y1-.012,o1]],[0,0,0,1,1,1,1,0])}
 T(A-.05,.0,3.14,2.93,.01,R-.05);f.cara('solid',0xeceeee,A-.05,0,2.9,2.95,R-.045)
 if(n===2){f.cara('solid',0xe4e6e5,-7.7,-.05,3.1,3.17,.02)
  // Al fondo, la puerta de la casa, su ventana y las matas en materas.
  f.lamina('g6',-5.7,.03,2.7,2.25,.03);f.ventana(-3.4,-1.6,.95,2.15,{marco:BRONCE,hojas:3,cortina:MORADAS[1],caida:.9});f.lamina('p5',-.95,.03,.95,2.15,.03)
  for(const [s,o] of [[-3.3,.6],[-2.2,.5],[-1.3,.7]]){const p=f.punto(s,o);b.rod('clay',0xd9a083,[p[0],.33,p[1]],[p[0],.75,p[1]],.16,.2,7);k.arbusto(p,{r:.45,alto:1.15,verde:0x6d8f4e,y:.72})}}
 yield
}

export function* dibujar(b,t,n,d,altura,T,mats){
 materiales166(T,mats)
 const k=piezas166(b,altura,T,n),h=ayudas(b,k,n,altura);k.id=t.id;k.T=T
 yield* suelos(k,h);yield* dibujarCerca(k,h);yield* matas(k,h)
 if(t.id!==CASAS)return
 yield* cancha(k,h);yield* mobiliario(k,h);yield* patioJuegos(k,h);yield* colegio(k,h)
 if(n){yield* casaOriental(k,h);yield* casaOccidental(k,h)}
}
