// Chapinero: la Carrera 13 y la Séptima, de la 53 a la 67, predio por predio. El color, los pisos, los rasgos y los
// letreros salen de fichasChapinero.js y chapineroTreceDatos.js (lo visto en fotos de calle); los locales, puertas y
// cortinas, de las láminas de las casas por barrio, que esta cuadra ya tiene cargadas. Ni un material nuevo.
// El detalle va sólo en las caras que dan a la calle; costados, media distancia y lejos son una pieza por cara.
import {fichasChapinero,marcasChapinero} from './fichasChapinero.js'
import {rasgos} from './detalleCentro.js'
import {vistos,ajenos,letreros} from './chapineroTreceDatos.js'
import {interiores} from './chapineroTreceInterior.js'
import {puestos,plaza,eje} from './chapineroTreceAnden.js'
import {marcas,caja,trazos,deFicha} from './chapineroTreceMarcas.js'
import {marcasT,caras} from './zonaTMarcas.js'
import {piezas} from './casasPiezas.js'
import {pieles} from './casasPieles.js'
const {min,max,floor,round,hypot,abs,atan2,cos,sin,PI}=Math
const PB=3.45,PISO=2.8,ANDEN=.16,TOPE_PUESTOS=14
export const alto=p=>PB+(p-1)*PISO
const hex=c=>'#'+(c.length===3?[...c].map(x=>x+x).join(''):c)
// Rasgos de la tabla propia, con las mismas letras de detalleCentro.js.
const leer=t=>t.split(' ').filter(Boolean).map(q=>({t:q[0],c:q.slice(1)?hex(q[0]==='V'?q.slice(1).replace(/^[rao](?=.{3})/,''):q.slice(1)):''}))
// De la fila corta de los datos a la ficha que dibuja `edificio`.
export const deFila=([p,uso,m,c,ras,rot,op])=>({p,uso,m,c,ras:leer(ras),rot,op})
const tabla={}
for(const [celda,l] of Object.entries(fichasChapinero))for(const f of l){
 if(ajenos.has(f[0])||!['casa','bloque','torre'].includes(f[1]))continue
 const x=f[15];(tabla[celda]??={})[f[0]]={p:f[2],uso:f[3],m:f[10]==='vidrio'?'v':f[4]?'p':'l',c:f[6],ras:rasgos(f[0])??[],teja:f[7]==='t'?f[8]:null,
  rot:letreros[f[0]]??(x.rot??[]).map(r=>{const [n,h]=Array.isArray(r)?r:[r];return [n,...(marcasChapinero[n]??['#2a2c30','#e8e6de']),h]}),op:{pb:x.pbc,gr:x.gr,mu:x.mu}}
}
for(const [celda,l] of [...Object.entries(interiores),...Object.entries(vistos)])for(const [id,[p,uso,m,c,ras,rot,op]] of Object.entries(l))(tabla[celda]??={})[id]=deFila([p,uso,m,c,ras,rot,op])
export const celdasTrece=Object.keys(tabla)
export const predios=tabla
export const sustituye=(id,celda)=>!!tabla[celda]?.[id]
const semilla=id=>{let s=Math.imul(id|0,0x9e3779b1)>>>0;return()=>{s=s+0x6d2b79f5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const L4=[0,0,0,1,1,1,1,0]
// La huella con el interior a la izquierda, y qué lados dan a la calle.
function orientar(ring,frentes=[]){let a=0;const n=ring.length;ring.forEach(([x,z],i)=>{const [X,Z]=ring[(i+1)%n];a+=x*Z-X*z});return a>=0?[ring,new Set(frentes)]:[ring.slice().reverse(),new Set(frentes.map(j=>(2*n-2-j)%n))]}
// Los avisos de local de las láminas, en un orden fijo: dos locales de la misma cuadra y costado no repiten.
const COMERCIO=(l=>l.map((_,i)=>l[i*7%l.length]))(['ca_a_moda0','ca_a_moda1','ca_a_moda2','ca_a_celulares0','ca_a_celulares1','a1','a2','a4','a8','a10','a11','ca_a_comida0','ca_a_comida1','ca_a_comida2','ca_a_comida3','ca_a_comida4','ca_a_comida5','an_a0','an_a1','an_a2','an_a3','an_a7','ca_a_papeleria0','ca_a_papeleria1','ca_a_miscelanea0','ca_a_miscelanea1','ca_a_miscelanea2','ca_a_peluqueria0','ca_a_peluqueria1','ca_a_peluqueria2','ca_a_drogueria0','ca_a_drogueria1','ca_a_panaderia0','ca_a_panaderia1','ca_a_panaderia2','a3'])
// Turno del local según su sitio sobre la calle: cambia cada dos metros y medio; las aceras van corridas media lista.
export const avisoEn=(x,z,u,v)=>{const s=u*.33+v*.944<0?-1:1,q=floor((x*u+z*v)*s/2.5)+(s>0?18:0);return COMERCIO[(q%COMERCIO.length+COMERCIO.length)%COMERCIO.length]}
const PINTAS=Object.keys(piezas).filter(n=>/^b(ca_)?q\d+$/.test(n)),LONAS=['#8c2f2c','#23405f','#2f5c46','#b5762e','#3a3c40','#6a2f55']
const VIDRIO='#66787e',claro=h=>{const v=parseInt(h.slice(1),16);return (.3*(v>>16)+.59*(v>>8&255)+.11*(v&255))/255}

// `f.modelo` trae un frente propio de otro módulo (calle63.js); `op.mira`, el rumbo [x, z] al que mira su fachada principal; `op.lateral`, el color de sus medianeras.
export function edificio(b,n,id,f,[ring0,frentes0],altura,T,mats,libre,enVia){
 const [ring,fr]=orientar(ring0,frentes0),N=ring.length,r=semilla(+id),rgb=(c,k=1)=>new T.Color(c).multiplyScalar(k),op=f.op
 const lados=ring.map(([x,z],i)=>{const [X,Z]=ring[(i+1)%N],L=hypot(X-x,Z-z);return {i,x,z,L,u:(X-x)/(L||1),v:(Z-z)/(L||1)}})
 // El catastro no marca algunos frentes: se agregan si dan a una calle y no hay vecino delante.
 for(const l of lados)if(l.L>2.5&&!fr.has(l.i)){const x=l.x+l.u*l.L/2,z=l.z+l.v*l.L/2;if((haciaLaTrece(x,z,l.v,-l.u)||enVia(x+l.v*7,z-l.u*7)||op.mira&&l.v*op.mira[0]-l.u*op.mira[1]>.72)&&libre(x+l.v*1.2,z-l.u*1.2)&&libre(x+l.v*4,z-l.u*4))fr.add(l.i)}
 let pral=null;for(const l of lados)if(fr.has(l.i)&&(!pral||l.L>pral.L))pral=l
 // Entre los frentes manda el que mira a la 13 o a la Séptima: allá van los letreros.
 for(const l of lados)if(fr.has(l.i)&&l.L>4&&abs(l.v)>.8&&(abs(pral.v)<=.8||l.L>pral.L))pral=l
 if(op.mira){let q=0;for(const l of lados){const k=fr.has(l.i)?l.L*max(0,l.v*op.mira[0]-l.u*op.mira[1]-.5):0;if(k>q){q=k;pral=l}}}
 pral??=lados[0]
 const piso=(altura(pral.x,pral.z)+altura(pral.x+pral.u*pral.L,pral.z+pral.v*pral.L))/2
 let hondo=1e9;for(const l of lados)hondo=min(hondo,altura(l.x,l.z))
 const suelo=hondo-piso-.4,techo=alto(f.p),tope=techo+(f.p>1?.6:.9),tiene=q=>f.ras.find(e=>e.t===q)
 const color=rgb(f.c),serie=2+abs(+id)%3,lejos=f.m==='l'?0:3,bloque=op.lateral?rgb(op.lateral):f.m==='l'?color.clone().multiplyScalar(.86):color,capas=!!mats['pielPopular']&&!!mats['carpinteria']
 const pon=(m,p,c,uv)=>b.face(m,p.map(([x,y,z])=>[x,y-altura(x,z),z]),c,uv)
 let cuarto=floor(r()*60)
 function lado({x,z,u,v}){
  const P=(s,y,o=0)=>[x+u*s+v*o,piso+y,z+v*s-u*o]
  const cara=(m,c,a,e,l,h,o=0)=>{
   const q=[P(a,l,o),P(a,h,o),P(e,h,o),P(e,l,o)],k=capas&&mats['pielPopular'+(pieles[m]?.[2]??'')]&&pieles[m]
   if(!k){pon('solid',q,c,L4);return}
   const [capa,E,fam='']=k,A=capa*128+64-a/E,B=capa*128+64-e/E;pon('pielPopular'+fam,q,c,[A,l/E,A,h/E,B,h/E,B,l/E])
  }
  const poner=(k,s,y,o,w,h,c='#ffffff')=>{
   if(!capas||!mats['carpinteria'+(piezas[k][6]??'')]){pon('solid',[P(s-w/2,y,o),P(s-w/2,y+h,o),P(s+w/2,y+h,o),P(s+w/2,y,o)],rgb('#4a5054'),L4);return}
   const [a,g,e,j,,,fam='']=piezas[k];pon('carpinteria'+fam,[P(s-w/2,y,o),P(s-w/2,y+h,o),P(s+w/2,y+h,o),P(s+w/2,y,o)],rgb(c),[e,1-g,e,1-j,a,1-j,a,1-g])
  }
  // -4000 es SIN_ESPEJO de planos.js: una vitrina refleja el entorno; un espejo propio por frente volvía a dibujar media calle.
  const cristal=(a,e,l,h,o=.03)=>{const i=cuarto++-4000,k=max(1,round((e-a)/3.2));pon('glass',[P(a,l,o),P(a,h,o),P(e,h,o),P(e,l,o)],rgb(VIDRIO,.8+((cuarto*37)%11)/25),[i+k,-1024,i+k,-1023,i,-1023,i,-1024])}
  // Pieza saliente: frente, cantos, tapa y cielo.
  const cajon=(a,e,l,h,o,c,O=0,{bajo=true,sube=true}={})=>{
   const s=c.clone().multiplyScalar(.62);cara('solid',c,a,e,l,h,o)
   pon('solid',[P(a,l,O),P(a,h,O),P(a,h,o),P(a,l,o)],s,L4);pon('solid',[P(e,l,o),P(e,h,o),P(e,h,O),P(e,l,O)],s,L4)
   if(sube)pon('solid',[P(a,h,o),P(a,h,O),P(e,h,O),P(e,h,o)],c,L4);if(bajo)pon('solid',[P(a,l,O),P(a,l,o),P(e,l,o),P(e,l,O)],s,L4)
  }
  // Una cara con las ventanas del sombreador de fachadas (edificios.js). modo: 0 frente, 1 costado, 2 ciega.
  const lisa=(c,L,l,h,pisos,modo,uso=f.uso)=>{
   if(h-l<.05)return
   const B=max(1,round(L/3.3)),a=16384+serie*1024+modo*256+130,q=(uso*4+lejos)*16+.25
   for(let k=0;k<pisos;k+=14){const m=min(14,pisos-k),y0=l+(h-l)*k/pisos,y1=l+(h-l)*(k+m)/pisos,v=min(15,pisos-k)*512+q,w=k?1:0;pon('urbano',[P(0,y0),P(0,y1),P(L,y1),P(L,y0)],c,[a,v+w,a,v+w+m*.999,a+B,v+w+m*.999,a+B,v+w])}
  }
  return {P,cara,poner,cristal,cajon,lisa}
 }
 // Tablero con su marca trazada, o liso con el filete de su color si en la foto no se lee.
 function letrero(h,[nombre,fondo,tinta],s,y,w,H,o=.14){
  const c=rgb(fondo);h.cajon(s-w/2,s+w/2,y,y+H,o,c,0,{sube:false})
  if(n<2)return
  const k=nombre==='Totto'?null:deFicha[nombre]
  if(k||nombre==='Totto'){
   const lista=k?trazos(k):marcasT.totto.flatMap(caras),[a,l,e,t]=k?caja(k):[-2.1,-.1,2.1,1.5],q=min((w-.24)/(e-a),(H-.14)/(t-l)),cx=(a+e)/2,cy=(l+t)/2
   dibujarMarca(h,lista,s,y+H/2,q,cx,cy,o+.02)
  }else{
   const t=rgb(tinta);h.cara('solid',t,s-w/2+.1,s+w/2-.1,y+.07,y+.12,o+.012);if(w>1.6)h.cara('solid',t,s-w/2+.1,s+w/2-.1,y+H-.12,y+H-.07,o+.012)
  }
 }
 // La x de la marca crece hacia la derecha de quien mira; la s del lado, hacia la izquierda.
 function dibujarMarca(h,lista,s,y,q,cx,cy,o){for(const [c,p] of lista)pon('solid',p.map(([a,e])=>h.P(s-(a-cx)*q,y+(e-cy)*q,o)),rgb(typeof c==='number'?'#'+c.toString(16).padStart(6,'0'):c),L4)}

 // Letras de techo: cuerpo con contorno y canto oscuros, y detrás los parales con dos rieles.
 function enTecho(h,k,s,y0,q,borde,o=0){
  const [a,y,e,t]=caja(k),w=(e-a)*q,H=(t-y)*q,cy=y0+.55+H/2,m=max(2,round(w/2.4)),g=rgb('#4d5255')
  for(let j=0;j<=m;j++){const p=s-w/2+w*j/m;h.cajon(p-.05,p+.05,y0-.1,cy+H*.42,o-.3,g,o-.42,{sube:false,bajo:false})}
  for(const r of [-.3,.3])h.cara('solid',g,s-w/2,s+w/2,cy+H*r-.04,cy+H*r+.04,o-.28)
  dibujarMarca(h,trazos(k,.02,'#3a3f42'),s,cy,q,(a+e)/2,(y+t)/2,o-.2);dibujarMarca(h,trazos(k,.13,borde),s,cy,q,(a+e)/2,(y+t)/2,o-.03);dibujarMarca(h,trazos(k),s,cy,q,(a+e)/2,(y+t)/2,o)
 }
 function primerPiso(h,l,manda){
  const {L}=l,c=rgb(op.pb??(f.m==='l'?'#8a8378':f.c),op.pb?1:.9),aca=s=>min(.3,max(-2,altura(l.x+l.u*s,l.z+l.v*s)-piso))
  const s0=c.clone().multiplyScalar(.6);h.cara('panete',c,0,L,suelo,PB)
  h.cara('an_granito',rgb('#8f8a86'),0,L,suelo,ANDEN+.3+max(0,aca(L/2)),.012)
  if(L<2.2)return
  const m=max(1,round((L-.2)/3.05)),g=L/m,rot=manda?f.rot.filter(e=>!e[3]):[],puerta=m>1?floor(r()*m):-1,vivienda=op.res||f.uso===0&&!rot.length&&!manda
  let t=floor(r()*97)
  const paso=max(1,floor(m/max(1,rot.length)))
  for(let j=0;j<m;j++){
   const s=(j+.5)*g,y=ANDEN+aca(s),w=min(3.1,g-.26),e=r()
   if(j===puerta&&(f.p>1||vivienda)){
    h.poner(r()<.7?'an_pe0':'p4',s,y,.02,1.45,2.35);h.cajon(s-.95,s+.95,y+2.42,y+2.54,.5,rgb('#8f8d86'));if(g>2.9)h.cara('solid',s0,s-.9,s+.9,y+2.62,y+3.05,.02);continue
   }
   if(vivienda){if(op.res&&manda&&w>2.4&&j===(puerta+1)%m)h.poner('an_gs0',s,y,.02,min(2.8,w),2.3);else h.poner('v0',s,y+.9,.02,min(1.9,w),1.35);continue}
   const suyo=j%paso===0&&rot[j/paso]
   // Cerrado y pintado, vitrina de vidrio que se prende de noche, o local de la lámina.
   const cerrado=!suyo&&(op.mu||e<(op.gr?.42:.16))
   if(cerrado){h.poner(e<.3?'c0':'c2',s,y,.02,w,2.4);if(op.gr||op.mu||e<.08)h.poner(PINTAS[floor(r()*PINTAS.length)],s,y+.35,.035,min(w,2.9),1.55)}
   else if(e<.62||suyo){
    h.cristal(s-w/2,s+w/2,y+.36,y+2.42,.02);h.cara('solid',rgb('#2c2e30'),s-w/2,s+w/2,y,y+.36,.03)
    for(const q of w>2.4?[-w/2+.03,-w/6,w/6,w/2-.03]:[-w/2+.03,0,w/2-.03])h.cara('solid',rgb('#34373a'),s+q-.03,s+q+.03,y+.36,y+2.42,.045)
   }else h.poner(['an_lc0','an_lc1','t1','ca_estantes','ca_zapatos','ca_asadero','t0'][floor(r()*7)],s,y,.02,w,2.42)
   h.cara('warm',rgb('#ffffff'),s-w/2+.2,s+w/2-.2,y+2.43,y+2.47,.06)
   const Y=ANDEN+max(0,aca(s))+2.5
   if(suyo)letrero(h,suyo,s,Y,min(g*paso-.2,max(w,3.6)),.78)
   else if(!cerrado||e<.1)h.poner(avisoEn(l.x+l.u*s,l.z+l.v*s,l.u,l.v),s,Y+.03,.08,min(w+.1,3),.62)
   const q=r();if(q<.2&&!cerrado&&!suyo){const c=rgb(LONAS[floor(r()*6)]),a=s-w/2,e=s+w/2;pon('solid',[h.P(a,y+2.5,.04),h.P(e,y+2.5,.04),h.P(e,y+2.18,1.05),h.P(a,y+2.18,1.05)],c,L4);h.cara('solid',c.clone().multiplyScalar(.8),a,e,y+2,y+2.18,1.05)}
   if(q>.91&&f.p>1&&!(manda&&f.rot.some(e=>e[3]))){const o=.16,k='n'+t%4,A=h.P(s+g*.42,PB+.15,o),B=h.P(s+g*.42,PB+1.75,o),C=h.P(s+g*.42,PB+1.75,o+.52),D=h.P(s+g*.42,PB+.15,o+.52);if(capas){const [a,G,e,J]=piezas[k],d=[l.u*.012,l.v*.012];for(const [w,p] of [[-1,[A,B,C,D]],[1,[D,C,B,A]]])pon('carpinteria',p.map(([x,y,z])=>[x+d[0]*w,y,z+d[1]*w]),rgb('#ffffff'),[e,1-G,e,1-J,a,1-J,a,1-G])}}
  }
  // Marquesina de concreto corrida, como la de casi todos los edificios de los cincuenta y sesenta.
  if(f.p>2&&!tiene('Z')&&r()<.7)h.cajon(.05,L-.05,PB-.1,PB+.08,.75,rgb('#a7a398'))
  // Los cables de teléfono y luz van grapados de fachada en fachada.
  if(L>3)for(let k=0;k<2;k++){const y=PB+.2+k*.16+r()*.1,G=4,cae=.1+r()*.15;for(let j=0;j<G;j++){const q=t=>y-cae*4*t*(1-t),a=j/G,e=(j+1)/G;pon('solid',[h.P(a*L,q(a),.12),h.P(a*L,q(a)+.025,.12),h.P(e*L,q(e)+.025,.12),h.P(e*L,q(e),.12)],rgb('#1b1c1e'),L4)}}
 }
 function pisosAltos(h,l,manda){
  const {L}=l,muro=f.m==='l'?['tolete',color.clone().lerp(new T.Color('#ffffff'),.62)]:['panete',color]
  const y1=PB,clara=claro(f.c)>.72?rgb(f.c,.8):rgb('#dcd7ca'),grandes=manda?f.rot.filter(e=>e[3]):[],m=max(1,round(L/3.2)),g=L/m
  const pared=(c=muro[1],k=muro[0])=>h.cara(k,c,0,L,y1,tope)
  const Z=tiene('Z'),Lc=tiene('L')??(f.uso===2&&f.m!=='v'?{c:f.c}:null),Nc=tiene('N'),ciegos=Z&&f.p<4
  if(tiene('m')){
   // Muro pintado entero: triángulos de color a la escala del que se ve en la 58.
   const tonos=['#e8552f','#f2b632','#2f9fb5','#d8407a','#3aa06a','#5a3f95','#f0e6d0','#1f5fae'],A=max(2,round(L/2.1)),B=max(2,round((tope-y1)/2)),dx=L/A,dy=(tope-y1)/B
   for(let i=0;i<A;i++)for(let j=0;j<B;j++){const a=i*dx,e=a+dx,l=y1+j*dy,t=l+dy,c=()=>rgb(tonos[floor(r()*8)]);if((i+j)%2){pon('solid',[h.P(a,l),h.P(a,t),h.P(e,t)],c(),[0,0,0,1,1,1]);pon('solid',[h.P(a,l),h.P(e,t),h.P(e,l)],c(),[0,0,1,1,1,0])}else{pon('solid',[h.P(a,l),h.P(a,t),h.P(e,l)],c(),[0,0,0,1,1,0]);pon('solid',[h.P(e,l),h.P(a,t),h.P(e,t)],c(),[1,0,0,1,1,1])}}
  }else pared()
  if(f.p>1&&!tiene('m')&&L>2)for(let k=1;k<f.p;k++){
   const y=alto(k),cerca=k<4
   if(ciegos||Z&&k===1)continue
   if(f.m==='v'){
    h.cristal(.12,L-.12,y+.32,y+PISO-.1);if(cerca)for(let j=1;j<m*2;j++)h.cara('solid',rgb('#2b2f33'),j*g/2-.03,j*g/2+.03,y+.32,y+PISO-.1,.05)
   }else if(Lc){
    // Ventana corrida entre antepechos: la fachada de oficina de Chapinero.
    h.cristal(.35,L-.35,y+1.02,y+2.4,.02);if(cerca)for(let j=0;j<=m*2;j++){const s=min(L-.36,max(.36,j*g/2));h.cara('solid',rgb('#c9c8c2'),s-.03,s+.03,y+1.02,y+2.4,.035)}
    if(cerca)h.cajon(.1,L-.1,y+.84,y+.98,.16,Lc.c?rgb(Lc.c,1.08):clara)
   }else{
    const a=f.uso===3?1.02:.86,w=min(f.uso===0?1.75:2.2,g-.75),V=tiene('V')
    for(let j=0;j<m;j++){
     const s=(j+.5)*g,I=tiene('I')&&w>1&&(j+floor(r()*1.5))%2===0
     if(w<.6)continue
     if(cerca)h.cara('solid',V?.c?rgb(V.c):clara,s-w/2-.11,s+w/2+.11,y+a-.11,y+2.41,.015)
     h.cristal(s-w/2,s+w/2,y+(I?.12:a),y+2.3,.03)
     if(cerca)h.cara('solid',rgb('#3a3d40'),s-.025,s+.025,y+a,y+2.3,.045)
     if(I&&k<7){h.cajon(s-w/2-.3,s+w/2+.3,y-.12,y+.04,.95,rgb(tiene('I').c||'#c8c4ba'));h.cara('solid',rgb('#d6d3ca',.9),s-w/2-.3,s+w/2+.3,y+.04,y+.92,.95)}
    }
    if(k===1&&f.p>2||tiene('B'))h.cajon(0,L,y-.12,y+.1,.1,tiene('B')?.c?rgb(tiene('B').c):clara,0,{bajo:false})
   }
   if(tiene('K')&&cerca)h.cara('solid',rgb('#8a7f68'),0,L,y-.2,y+.3,.2)
  }
  if(Nc&&L>3)for(let j=0;j<=m;j++){const s=min(L-.12,max(.12,j*g)),c=rgb(Nc.c||'#8a8478'),e=[h.P(s,y1,.02),h.P(s,tope,.02),h.P(s,tope,.36),h.P(s,y1,.36)];h.cara('solid',c,s-.09,s+.09,y1,tope,.36);pon('solid',e,c.clone().multiplyScalar(.6),L4)}
  if(op.franjas)for(const q of [.08,.5,.92])h.cara('panete',rgb(op.franjas),L*q-.7,L*q+.7,y1,tope,.03)
  if(Z){const t=f.p>3?alto(2):tope-.2;h.cajon(.15,L-.15,PB+.75,t,.22,rgb(Z.c||f.c,1.06));if(!grandes.length&&L>6)h.cara('solid',rgb(Z.c||f.c,.72),.5,L-.5,PB+1,PB+1.06,.235)}
  // Coronación: remate de color, cornisa o albardilla.
  const S=tiene('S')??tiene('D')??tiene('C')??tiene('F');h.cajon(-.03,L+.03,tope-(S?.45:.12),tope+.06,S?.26:.1,S?.c?rgb(S.c):clara)
  if(tiene('J'))h.cajon(0,L,PB-.05,PB+.5,.14,rgb(tiene('J').c))
  if(tiene('P'))for(let j=0;j<=m;j++){const s=min(L-.22,max(.22,j*g));h.cara('solid',rgb(tiene('P').c),s-.18,s+.18,y1,tope-.1,.07)}
  if(tiene('A')||f.teja){const c=rgb(f.teja??'#8a5a3c');pon(capas?'pielPopular':'solid',[h.P(-.2,tope-.1,.75),h.P(-.2,tope+.5,-1),h.P(L+.2,tope+.5,-1),h.P(L+.2,tope-.1,.75)],capas?rgb('#f2e6dc'):c,capas?(([k,E])=>[k*128+64,0,k*128+64,.8,k*128+64+L/E,.8,k*128+64+L/E,0])(pieles.teja):L4)}
  if(tiene('T')&&L>3){h.cristal(.3,L-.3,tope+.1,tope+1.9,-.5);h.cajon(.1,L-.1,tope+1.9,tope+2.02,.2,rgb('#6d7174'),-3)}
  grandes.forEach((e,i)=>{const G=L/grandes.length,H=min(e[3]*1.15,1.9),w=min(G-.4,max(3.2,H*5.2));letrero(h,e,(i+.5)*G,f.p>1?PB+.32:PB+.02-min(.3,H*.2),w,H,Z?.34:.2)})
  // Aires acondicionados y una valla de lámina en la azotea.
  if(f.uso>1&&!(op.mira&&grandes.length))for(let k=1;k<min(4,f.p);k++)if(r()<.4){const s=.8+r()*max(.1,L-1.6);h.cajon(s-.4,s+.4,alto(k)+.12,alto(k)+.66,.38,rgb('#d9d8d2'))}
  if(op.valla)for(let s=.6;s<L;s+=2.2){h.cara('solid',rgb('#55585a'),s-.04,s+.04,tope,tope+4.2,-.4);if(s+2.2<L)for(const y of [1.2,2.6,4.1])h.cara('solid',rgb('#55585a'),s,s+2.2,tope+y,tope+y+.07,-.4)}
 }
 const propio=f.modelo??MODELOS[op.m]
 for(const l of lados){
  if(l.L<.06)continue
  const h=lado(l),calle=fr.has(l.i),manda=l===pral
  if(!calle){h.lisa(bloque,l.L,suelo,tope,f.p,f.p>3&&l.L>7?1:2);if(propio?.costado&&n)propio.costado({h,l,rgb,tope,f,n,pon,trazos,caja,dibujarMarca});continue}
  if(n<2){
   // De lejos y a media distancia: piso bajo de su color, pisos altos con las ventanas del sombreador y el tablero.
   const c=propio?.lejos?rgb(propio.lejos):bloque
   h.lisa(c,l.L,suelo,tope,f.p,0,propio?.uso??f.uso)
   if(n&&l.L>3){
    if(op.pb||f.ras.some(e=>e.t==='Z'||e.t==='m')||propio?.franja){const q=tiene('Z');if(q)h.cara('solid',rgb(q.c||f.c),.15,l.L-.15,PB+.75,f.p>3?alto(2):tope-.2,.12);if(propio?.franja)h.cara('solid',rgb(propio.franja),.2,l.L-.2,PB+.2,PB+2.2,.12)}
    if(manda&&f.rot.length)h.cara('solid',rgb(f.rot[0][1]),.3,min(l.L-.3,8),2.6,3.4,.12)
   }
   continue
  }
  if(!propio?.entero)primerPiso(h,l,manda)
  if(propio?.frente)propio.frente({h,l,rgb,tope,techo,f,n,manda,pon,r,trazos,caja,dibujarMarca,enTecho,letrero,T})
  else pisosAltos(h,l,manda)
 }
 // Cubierta y cuarto de máquinas.
 const placa=rgb('#a8a49a');for(const t of T.ShapeUtils.triangulateShape(ring.map(([x,z])=>new T.Vector2(x,z)),[])){
  const g=t.map(i=>ring[i]);if((g[1][0]-g[0][0])*(g[2][1]-g[0][1])-(g[1][1]-g[0][1])*(g[2][0]-g[0][0])>0)g.reverse();pon('urbano',g.map(([x,z])=>[x,piso+techo+.05,z]),placa,[0,-2,0,-2,0,-2])}
 if(propio?.torre)propio.torre({n,lado,rgb,pon,enTecho,piso,ring,pral,tope,capas,f})
 if(n<2||propio?.torre)return
 const X=ring.reduce((s,q)=>s+q[0],0)/N,Z=ring.reduce((s,q)=>s+q[1],0)/N,g=atan2(pral.v,pral.u),en=(a,c)=>[X+pral.u*a+pral.v*c,Z+pral.v*a-pral.u*c]
 const cabe=(w,d)=>[[-w,-d],[w,-d],[w,d],[-w,d]].every(([a,c])=>dentro(ring,...en(a,c)))
 if(f.p>3&&cabe(2.4,1.9))b.box('solid',placa.clone().multiplyScalar(.92),X,piso+techo+1.35-altura(X,Z),Z,4.2,2.6,3.2,g)
 else if(cabe(1.1,1.1))b.box('solid',rgb('#3f6f9f'),X,piso+techo+.8-altura(X,Z),Z,1.3,1.5,1.3,g)
}
// ¿Este punto de fachada mira al eje de la 13, a menos de 22 m?
function haciaLaTrece(x,z,nx,nz){if(z>4330||x>720||x<150)return false;const [u,v]=rumboEje(z);let k=1;while(k<eje.length-1&&eje[k][1]<z)k++;const [a,c]=eje[k-1],d=(x-a)*v-(z-c)*u;return abs(d)<22&&(d>0?-1:1)*(nx*v-nz*u)>.7}
const cercaDe=(x,z,[a,c],[e,g])=>{const u=e-a,v=g-c,t=max(0,min(1,((x-a)*u+(z-c)*v)/(u*u+v*v||1)));return hypot(x-a-u*t,z-c-v*t)}
const dentro=(p,x,z)=>{let s=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const [a,c]=p[i],[e,g]=p[j];if((c>z)!==(g>z)&&x<(e-a)*(z-c)/(g-c)+a)s=!s}return s}

// --- Edificios que se reconocen, uno por uno ---
const MODELOS={
 // Calle 59: caja negra con paños rojos entre perfiles de acero, el balcón de vidrio en la puerta y el nombre en el techo.
 cheatcron:{lejos:'#8f2024',uso:2,franja:'#c8282a',frente({h,l:{L},rgb,tope,enTecho,manda}){
  const negro=rgb('#1d1e21'),rojo=rgb('#d32a2c'),m=max(1,round(L/1.9)),g=L/m,F=(tope-PB-.6)/3
  h.cara('panete',negro,0,L,PB,tope)
  for(let k=0;k<3;k++)for(let j=0;j<m;j++)h.cara('solid',rojo.clone().multiplyScalar(.9+((j*7+k*3)%5)*.05),j*g+.09,(j+1)*g-.09,PB+.35+k*F,PB+.35+k*F+F*.68,.06)
  for(let j=0;j<=m;j++){const s=min(L-.05,max(.05,j*g));h.cara('solid',rgb('#b9bbbd'),s-.035,s+.035,PB+.1,tope-.1,.2)}
  h.cajon(0,L,tope-.25,tope+.1,.3,negro);h.cajon(0,.45,0,tope,.22,rojo);h.cajon(L-.45,L,0,tope,.22,rojo)
  if(L>16){const s=L*.5;h.cajon(s-3,s+3,PB+.1,PB+2.5,1.5,rojo);h.cristal(s-2.6,s+2.6,PB+.45,PB+2.15,1.53)}
  if(L>12)enTecho(h,'cheatcron',L*(manda?.3:.5)+2,tope,min(1.6,(L*.55)/10.5),'#17181a',.1)
 }},
 // Calle 58: tres pisos de vidrio con dos franjas naranjas; arriba, el letrero de fachada entera.
 outlet:{lejos:'#5a5f63',uso:2,franja:'#e2552e',frente({h,l:{L},rgb,tope,trazos,caja,dibujarMarca,manda}){
  const naranja=rgb('#e2552e'),m=max(2,round(L/2.2)),g=L/m
  h.cara('solid',rgb('#2b3135'),0,L,PB,tope)
  for(const [a,e] of [[PB+1.1,PB+4],[PB+6.3,tope-.3]])for(let j=0;j<m;j++)h.cristal(j*g+.05,(j+1)*g-.05,a,e,.05)
  h.cajon(0,L,PB-.05,PB+1.1,.3,naranja);h.cajon(0,L,PB+4,PB+6.3,.22,naranja)
  for(const q of [.28,.86])h.cara('solid',naranja,L*q-.45,L*q+.45,PB+1.1,PB+4,.08)
  h.cajon(0,L,tope-.3,tope+.1,.12,rgb('#8f9599'))
  if(manda&&L>6){const [a,y,e,t]=caja('outlet'),q=min(1.7,(L-1)/(e-a));dibujarMarca(h,trazos('outlet'),L/2,PB+5.15,q,(a+e)/2,(y+t)/2,.25)
   // En la franja baja van tres marcas de ropa: bloques oscuros a su escala.
   for(const [s,w] of [[.8,.16],[.52,.14],[.22,.2]])h.cara('solid',rgb('#1d2338'),L*s-L*w/2,L*s+L*w/2,PB+.3,PB+.36,.32)}
 }},
 // Torre de Seguros Bolívar: trece pisos en retícula de concreto, con antepechos azules y una culata de ladrillo al
 // occidente, retirada sobre el edificio bajo. En el techo, el nombre en letras verdes.
 bolivar:{torre({n,lado,rgb,pon,enTecho,piso}){
  const C=[272.9,3229.8],u=[.9535,-.3014],A=16,B=10.5,H=14*3+2,q=[[-A,-B],[A,-B],[A,B],[-A,B]].map(([a,c])=>[C[0]+u[0]*a-u[1]*c,C[1]+u[1]*a+u[0]*c]),con=rgb('#a99e88'),azul=rgb('#3f7f96'),y0=alto(3)
  q.forEach(([x,z],i)=>{
   const [X,Z]=q[(i+1)%4],L=hypot(X-x,Z-z),h=lado({x,z,u:(X-x)/L,v:(Z-z)/L}),culata=i===3
   if(culata){if(n<2)h.lisa(rgb('#8f4a35'),L,y0,H+1.6,12,2,0);else h.cara('tolete',rgb('#f0d6c8'),0,L,y0,H+1.6);return}
   if(n<2){h.lisa(con,L,y0,H,12,0,2);return}
   const m=round(L/3.2),g=L/m;h.cara('panete',con,0,L,y0,H)
   for(let y=y0+.35;y<H-2;y+=3){h.cristal(.2,L-.2,y+.95,y+2.35,.02);h.cara('solid',azul,.2,L-.2,y+.2,y+.9,.03);h.cajon(0,L,y-.12,y+.12,.5,con)}
   for(let j=0;j<=m;j++){const s=min(L-.12,max(.12,j*g));h.cara('solid',con,s-.12,s+.12,y0,H,.34)}
   h.cajon(0,L,H-.5,H+.5,.5,con);if(!(i%2))enTecho(h,'seguros',L*.5,H+.5,2.05,'#1f3d36',-.45)
  })
  pon('urbano',[q[0],q[3],q[2],q[1]].map(([x,z])=>[x,piso+H,z]),rgb('#9a9c9c'),[0,-2,0,-2,0,-2,0,-2])
 }},
 // Esquina de la 63: ladrillo de cuatro pisos, pilastras, ventanas hondas, terraza roja y el letrero de Lourdes en el techo.
 lourdes:{uso:3,frente({h,l:{L},rgb,tope,enTecho}){
  const lad=rgb('#f4dccd'),oscuro=rgb('#2d2a29'),m=max(1,round(L/2.6)),g=L/m
  h.cara('tolete',lad,0,L,PB,tope);h.cajon(0,L,PB-.05,PB+.55,.35,rgb('#8f5a36'))
  for(let j=0;j<m;j++){const s=(j+.5)*g;h.cristal(s-g*.32,s+g*.32,PB+.75,PB+2.9,.03);h.cara('solid',oscuro,s-g*.3,s+g*.3,PB+3.75,PB+5.4,.03);h.cristal(s-g*.24,s+g*.24,PB+3.9,PB+5.25,.05);h.cajon(s-g*.36,s+g*.36,PB+3.55,PB+3.72,.2,rgb('#b5714c'))}
  h.cajon(-.05,L+.05,PB+5.85,PB+6.2,.4,oscuro)
  if(L>7){h.cristal(.4,L-.4,PB+6.6,tope-.2,.05);h.cajon(0,L,tope-.15,tope+.15,.7,rgb('#a8282c'))
   enTecho(h,'lourdes',L/2,tope+.2,min(1.5,L*.7/8),'#33383b',.04)}
 }},
 // Antiguo Banco de Colombia, calle 61: caja de vidrio oscuro con aletas entre dos torres ciegas de ladrillo.
 bancoColombia:{lejos:'#3a3a3c',uso:2,frente({h,l:{L},rgb,tope,pon}){
  const lad=rgb('#f0d6c8'),w=L>14?3.4:1.1,m=max(2,round((L-2*w)/.95)),g=(L-2*w)/m
  h.cara('solid',rgb('#17191b'),w,L-w,PB,tope);for(let y=PB+.5;y<tope-1;y+=PISO*2)h.cristal(w+.1,L-w-.1,y,min(tope-.6,y+PISO*2-.35),.03)
  for(let j=0;j<=m;j++)h.cara('solid',rgb('#0f1011'),w+j*g-.07,w+j*g+.07,PB,tope,.32)
  h.cajon(w-.1,L-w+.1,tope-.2,tope+.35,.45,rgb('#b9b7b0'))
  for(const [a,e] of [[0,w],[L-w,L]]){h.cara('tolete',lad,a,e,0,tope+2.8,.55);h.cara('tolete',lad,e,a,tope,tope+2.8,-.6);for(const s of [a,e])pon('solid',[h.P(s,0,-.6),h.P(s,tope+2.8,-.6),h.P(s,tope+2.8,.55),h.P(s,0,.55)],rgb('#80412f'),L4)}
  h.cajon(w,L-w,PB-.1,PB+.3,1.4,rgb('#a22c2a'))
 }},
 // Calle 53: torre de oficinas de concreto, marcos en retícula con paños azules y ocres, sobre un zócalo de pilares.
 'retícula':{lejos:'#a79d86',uso:2,frente({h,l:{L},rgb,tope,f}){
  const con=rgb('#b9b09a'),m=max(1,round(L/2.7)),g=L/m;h.cara('panete',con,0,L,PB,tope);h.cajon(0,L,PB-.2,PB+.8,.6,rgb('#8d8c86'))
  for(let k=1;k<f.p;k++){const y=alto(k)+.35;for(let j=0;j<m;j++){const a=j*g+.3,e=(j+1)*g-.3;h.cristal(a,e,y+.6,y+2.1,-.0+.02);h.cara('solid',rgb((j+k)%3?'#5b7f92':'#c9a24c'),a,e,y,y+.55,.02)}if(k<5)h.cajon(0,L,y-.32,y-.08,.22,con)}
  for(let j=0;j<=m;j++){const s=min(L-.14,max(.14,j*g));h.cara('solid',rgb('#c6bda6'),s-.14,s+.14,PB+.8,tope,.24)}
 }},
 // Hotel de la 53: medianera negra con su letrero, visible desde toda la carrera.
 panorama:{lejos:'#26292f',uso:2,frente({h,l:{L},rgb,tope,f}){
  h.cara('panete',rgb('#25282f'),0,L,PB,tope);for(let k=1;k<f.p;k++){h.cristal(.5,L-.5,alto(k)+.8,alto(k)+2.2,.03);if(k<4)h.cajon(.3,L-.3,alto(k)+.62,alto(k)+.76,.14,rgb('#4a4e55'))}
  h.cajon(0,L,tope-.2,tope+.1,.2,rgb('#4a4e55'))
 },costado({h,l:{L,v},rgb,tope,n,trazos,caja,dibujarMarca}){
  if(L<8||abs(v)>.7)return
  h.cara('solid',rgb('#23262c'),.1,L-.1,PB+4,tope,.03);for(const [a,e,y,q,c] of [[.12,.3,.62,.2,'#4b3d33'],[.3,.42,.5,.18,'#6d5a48'],[.2,.36,.36,.14,'#59483b']])h.cara('solid',rgb(c),L*a,L*e,PB+4+(tope-PB-4)*y,PB+4+(tope-PB-4)*(y+q),.045)
  if(n<2)return
  const [a,y,e,t]=caja('panorama'),q=min(1.7,L*.7/(e-a));dibujarMarca(h,trazos('panorama'),L*.55,tope-2.4,q,(a+e)/2,(y+t)/2,.06)
 }}
}

// --- Puestos de la calle ---
const deCelda=(x,z)=>floor((x+128)/256)+'_'+floor((z+243)/256),porCelda={}
for(const p of puestos)(porCelda[deCelda(p[0],p[1])]??=[]).push(p)
// Un tope por celda, repartido a lo largo de la carrera y no amontonado en una cuadra.
for(const [c,l] of Object.entries(porCelda))if(l.length>TOPE_PUESTOS)porCelda[c]=l.filter((_,i)=>floor(i*TOPE_PUESTOS/l.length)!==floor((i-1)*TOPE_PUESTOS/l.length))
for(const p of plaza)(porCelda[deCelda(p[0],p[1])]??=[]).push(p)
export const puestosDe=celda=>porCelda[celda]??[]
export const rumboEje=z=>{let k=1;while(k<eje.length-1&&eje[k][1]<z)k++;const [a,c]=eje[k-1],[e,g]=eje[k],L=hypot(e-a,g-c);return [(e-a)/L,(g-c)/L]}
const TIPOS=['ropa','chaza','empanadas','fundas','jugo','zapatos','chaza','libros']
export const tipoPuesto=k=>TIPOS[k%TIPOS.length]
function puesto(b,[x,z,lado,k],n,T,capas,sombra){
 // a, a lo largo del andén; d, hacia las fachadas. El vendedor queda del lado del sardinel.
 const [u,v]=rumboEje(z),w=v*lado,q=-u*lado,P=(a,y,d)=>[x+u*a+w*d,y+.3,z+v*a+q*d],rgb=c=>new T.Color(c)
 const lam=(m,p,c='#ffffff')=>{if(!capas){b.face('solid',p,rgb('#6a5a48'),L4);return}const [a,g,e,j,,,f='']=piezas[m];b.face('carpinteria'+f,p,rgb(c),[a,1-g,a,1-j,e,1-j,e,1-g])}
 const plano=(p,c)=>b.face('solid',p,rgb(c),L4),t=tipoPuesto(k),c=LONAS[k%6]
 const cajon=(a,e,y,h,d,D,c,frente)=>{const o=rgb(c).multiplyScalar(.7).getStyle?.()??c;if(frente)lam(frente,[P(a,y,D),P(a,h,D),P(e,h,D),P(e,y,D)]);else plano([P(a,y,D),P(a,h,D),P(e,h,D),P(e,y,D)],c);plano([P(a,y,d),P(a,h,d),P(e,h,d),P(e,y,d)],o);plano([P(a,y,d),P(a,h,d),P(a,h,D),P(a,y,D)],o);plano([P(e,y,d),P(e,h,d),P(e,h,D),P(e,y,D)],o);plano([P(a,h,d),P(a,h,D),P(e,h,D),P(e,h,d)],c)}
 const sombrilla=(g=1.15)=>{plano([P(-.02,.4,0),P(-.02,2.4,0),P(.02,2.4,0),P(.02,.4,0)],'#c6c8c8');for(let i=0;i<8;i++){const t=i*PI/4,s=t+PI/4,A=P(cos(t)*g,2.05,sin(t)*g),E=P(cos(s)*g,2.05,sin(s)*g);b.face('solid',[A,P(0,2.45,0),E],rgb(i%2?c:'#d8d3c4'),[0,0,.5,1,1,0])}}
 if(n<2){cajon(-.7,.7,0,.9,-.3,.35,c);return}
 if(t==='ropa'){for(const s of [-.75,.75])plano([P(s-.02,0,0),P(s-.02,1.75,0),P(s+.02,1.75,0),P(s+.02,0,0)],'#9a9c9e');lam('bca_ropa',[P(-.75,.6,.06),P(-.75,1.74,.06),P(.75,1.74,.06),P(.75,.6,.06)]);lam(k%16?'bca_jeans':'bca_ropa',[P(.75,.6,-.06),P(.75,1.74,-.06),P(-.75,1.74,-.06),P(-.75,.6,-.06)])}
 else if(t==='zapatos'||t==='fundas'){const m=t==='fundas'?'ca_colgados':'ca_zapatos';lam(m,[P(-.75,.15,.3),P(-.75,1.7,-.05),P(.75,1.7,-.05),P(.75,.15,.3)]);lam(m,[P(.75,.15,-.4),P(.75,1.7,-.07),P(-.75,1.7,-.07),P(-.75,.15,-.4)]);if(t==='fundas')sombrilla()}
 else{cajon(-.62,.62,.12,.95,-.3,.32,t==='libros'?'#6b4a30':c,t==='jugo'?'ca_jugo':t==='chaza'?'ca_estantes':t==='libros'?'ca_zapatos':null)
  if(t==='empanadas')cajon(-.5,.5,.95,1.38,-.24,.26,'#c9cbc9','ca_empanadas')
  if(t==='libros')for(let i=0;i<4;i++)plano([P(-.55+i*.28,.97,-.25),P(-.55+i*.28,.97,.27),P(-.32+i*.28,.97,.27),P(-.32+i*.28,.97,-.25)],['#c8b98a','#7c2f35','#2f5a7c','#d8d3c4'][i])
  sombrilla()}
}
export function murosInstitucionales(id,rect){for(const [x,z] of puestosDe(id)){const [u,v]=rumboEje(z);rect(x,z,1.5,.62,atan2(v,u))}}
export function* dibujarPredios(b,t,n,d,altura,T,mats,l){
 let k=0
 for(const p of d[1]){const f=l[p[0]];if(!f)continue;edificio(b,n,p[0],f,[p[3],p[4]],altura,T,mats,(x,z)=>!d[1].some(q=>q!==p&&abs(q[3][0][0]-x)<70&&abs(q[3][0][1]-z)<70&&dentro(q[3],x,z)),(x,z)=>d[0].some(w=>w[0]>200&&w[3].some((q,i)=>i&&cercaDe(x,z,w[3][i-1],q)<w[0]/100+3)));if(++k%3===0)yield}
}
export function* dibujar(b,t,n,d,altura,T,mats){
 const l=tabla[t.id];if(!l&&!porCelda[t.id])return
 if(l)yield* dibujarPredios(b,t,n,d,altura,T,mats,l)
 if(n)for(const p of puestosDe(t.id)){puesto(b,p,n,T,!!mats['carpinteria-calle']);yield}
}
