// La Cabrera, entre la Calle 82, El Virrey, la Séptima y la Once: edificios de apartamentos de ladrillo por
// familias, con sus terrazas, miradores, porterías, jardineras y chimeneas; muros de lindero, separadores
// verdes y árboles grandes. Las fichas y los trazos salen de source/laCabrera/datos.py. Sólo usa materiales que ya tiene la cuadra.
// El detalle hundido va en los frentes a la calle hasta BAJOS; más arriba y en los costados, ventana de una pieza.
import {edificios,separadores,muros,arboles} from './laCabreraDatos.js'
import {piezas} from './casasPiezas.js'
const {hypot,max,min,round,floor,abs,atan2,ceil}=Math
const LAD='ladrilloFoto',PB=3.3,PISO=2.85,HONDO=.28,BAJOS=4
export const celdasLaCabrera=[...new Set([...Object.keys(edificios),...Object.keys(muros),...Object.keys(arboles)])]
export const sustituye=(id,celda)=>!!edificios[celda]?.[id]
export const alturaPiso=k=>k?PB+(k-1)*PISO:0
function dentro(r,x,z){let s=false;for(let i=0,j=r.length-2;i<r.length;j=i,i+=2){const a=r[i],c=r[i+1],e=r[j],g=r[j+1];if((c>z)!==(g>z)&&x<(e-a)*(z-c)/(g-c)+a)s=!s}return s}
// Lo pregunta ciudad.js: el andén que cae en un separador de la 86, la 87 o la Novena es pasto.
export const separadorVerde=(x,z)=>x>610&&x<1145&&z>570&&z<865&&separadores.some(r=>dentro(r,x,z))
export function arboladoOnce(id,d){
 for(const a of arboles[id]??[])if(!d[3].some(([x,z])=>(x-a[0])**2+(z-a[1])**2<9))d[3].push([...a])
}
// --- Colisión: muros de lindero y jardineras. El edificio choca con su huella del catastro ---
export function murosInstitucionales(id,rect){
 for(const [,x,z,X,Z] of muros[id]??[]){const l=hypot(X-x,Z-z);rect((x+X)/2,(z+Z)/2,l,.3,atan2(Z-z,X-x),0,false)}
 for(const e of Object.values(edificios[id]??{}))for(const {x,z,u,v,D,L,i} of frentes(e)){
  if(D<1.2)continue
  // La escalinata sube a una puerta cerrada: choca desde el tercer peldaño. Los dos primeros llegan a la rodilla.
  if(e[1].e&&i===principal(e)&&D>=2.4){const [a,c]=puertas(L).at(-1),o=max(.4,D-1.1);rect(x+u*(a+c)/2+v*o/2,z+v*(a+c)/2-u*o/2,c-a,o,atan2(v,u),0,false)}
  for(const [a,c] of verdes(L,i===principal(e)))rect(x+u*(a+c)/2+v*(D-.5),z+v*(a+c)/2-u*(D-.5),c-a,.8,atan2(v,u))
 }
}
function lados(r){const o=[];for(let i=0;i<r.length;i+=2){const j=(i+2)%r.length,x=r[i],z=r[i+1],L=hypot(r[j]-x,r[j+1]-z);o.push({i:i/2,x,z,L,u:(r[j]-x)/(L||1),v:(r[j+1]-z)/(L||1)})}return o}
export const frentes=([,,c,f])=>lados(c[0][2]).filter(l=>f[l.i]>=10&&l.L>3).map(l=>({...l,D:f[l.i]-10}))
// La portería y el garaje van donde se vieron (opción f, lado del contorno) o en el frente más largo a la calle.
export function principal(e){if(e[1].f!=null)return e[1].f;let m=-1,L=0;for(const f of frentes(e))if(f.L>L){L=f.L;m=f.i}return m}
const puertas=L=>L>13?[[1,6.2],[L*.56-1.9,L*.56+1.9]]:L>8?[[.5,5],[L-3.1,L-.4]]:[[L/2-1.3,L/2+1.3]]
export const verdes=(L,si)=>{if(!si)return L>1.6?[[.15,L-.15]]:[];const o=[];let t=.15;for(const [a,c] of puertas(L)){if(a-t>.7)o.push([t,a-.1]);t=c+.1}if(L-t>.85)o.push([t,L-.15]);return o}
const semillaDe=id=>{let s=Math.imul(id|0,0x9e3779b1)>>>0;return()=>{s=s+0x6d2b79f5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const HOJA=[.504,.504,.996,.504,.996,.996,.504,.996],LUZ=[[0,.98,-.18],[0,1,0],[0,1,0],[0,.98,.18]]

export function edificio(b,n,id,ficha,altura,T,mats){
 const CON=n===2?'concretoFoto':LAD // De lejos no se nota el grano: un material menos.
 const [familia,op,cuerpos,frente]=ficha,r=semillaDe(+id),base=lados(cuerpos[0][2]),pral=principal(ficha),q=base[pral]??base[0]
 const piso=altura(q.x+q.u*q.L/2,q.z+q.v*q.L/2)
 let hondo=1e9;for(const l of base)hondo=min(hondo,altura(l.x,l.z))
 const suelo=hondo-piso-.4,sobrio=familia==='sobrio',liso=sobrio||op.h,MURO=liso?CON:LAD,rgb=c=>new T.Color(c)
 const muro=rgb(op.c),sombra=muro.clone().multiplyScalar(.42),alfajia=rgb(sobrio?'#c9c6be':op.c).multiplyScalar(sobrio?1:1.16),losa=rgb('#c8c3b7'),oscuro=rgb('#2c2e30'),marco=rgb(op.m?'#e9e7e1':'#3a3c3d')
 const seto=mats['pielPopular-media']?'pielPopular-media':null,lejos=.03
 const serie=abs(+id)%3
 let cuarto=floor(r()*50)
 const pon=(m,p,c,uv,no)=>b.face(m,p.map(([x,y,z])=>[x,y-altura(x,z),z]),c,uv,no)
 const vidrio=()=>rgb('#5e737a').multiplyScalar(.8+((cuarto*37)%11)/25)
 function lado({x,z,u,v}){
  const P=(s,y,o=0)=>[x+u*s+v*o,piso+y,z+v*s-u*o]
  // Tapa vertical entre dos puntos en planta, vista desde afuera; la textura va en metros.
  const pared=(m,c,s0,o0,s1,o1,l,h)=>{const w=hypot(s1-s0,o1-o0)/3,t=s0/3;pon(m,[P(s0,l,o0),P(s0,h,o0),P(s1,h,o1),P(s1,l,o1)],c,[-t,l/3,-t,h/3,-t-w,h/3,-t-w,l/3])}
  const cara=(m,c,a,e,l,h,o=0)=>pared(m,c,a,o,e,o,l,h)
  const tapa=(m,c,a,e,y,o0,o1)=>pon(m,[P(a,y,o1),P(a,y,o0),P(e,y,o0),P(e,y,o1)],c,[a/3,o1/3,a/3,o0/3,e/3,o0/3,e/3,o1/3])
  const cielo=(m,c,a,e,y,o0,o1)=>pon(m,[P(a,y,o0),P(a,y,o1),P(e,y,o1),P(e,y,o0)],c,[a/3,o0/3,a/3,o1/3,e/3,o1/3,e/3,o0/3])
  const cristal=(s0,o0,s1,o1,l,h)=>{const i=cuarto++,k=max(1,round(hypot(s1-s0,o1-o0)/3.2));pon('glass',[P(s0,l,o0),P(s0,h,o0),P(s1,h,o1),P(s1,l,o1)],vidrio(),[i+k,-1024,i+k,-1023,i,-1023,i,-1024])}
  // Costados, media distancia y lejos: una pieza con las ventanas del sombreador de fachadas (edificios.js).
  const lisa=(L,l,h,pisos,abierta)=>{const B=max(1,round(L/3.4)),a=(2+serie)*1024+(abierta?256:512)+128,v=min(15,pisos)*512+((sobrio?8:4)+(liso?2:0))*16+.25;pon('urbano',[P(0,l),P(0,h),P(L,h),P(L,l)],muro,[a,v,a,v+min(15,pisos),a+B,v+min(15,pisos),a+B,v])}
  return {P,pared,cara,tapa,cielo,cristal,lisa}
 }
 function planta(ring,y,m,c){
  const p=[];for(let i=0;i<ring.length;i+=2)p.push([ring[i],ring[i+1]])
  for(const t of T.ShapeUtils.triangulateShape(p.map(([x,z])=>new T.Vector2(x,z)),[])){
   const g=t.map(i=>p[i]);if((g[1][0]-g[0][0])*(g[2][1]-g[0][1])-(g[1][1]-g[0][1])*(g[2][0]-g[0][0])>0)g.reverse()
   pon(m,g.map(([x,z])=>[x,piso+y,z]),c,m==='urbano'?[0,-2,0,-2,0,-2]:g.flatMap(([x,z])=>[x/3,z/3]))
  }
 }
 const caja=(m,c,x,z,y,w,h,d,g)=>b.box(m,c,x,piso+y+h/2-altura(x,z),z,w,h,d,g)
 // De lejos no se dibuja el retiro de los pisos altos: el cuerpo de abajo sube entero.
 const partes=n===2?cuerpos:[[0,cuerpos.at(-1)[1],cuerpos[0][2]]]
 partes.forEach(([k0,k1,ring],nivel)=>{
  const ultimo=nivel===partes.length-1,y0=k0?alturaPiso(k0):suelo,y1=alturaPiso(k1),pretil=ultimo?.55:.95,par=floor(r()*2),primero=max(1,k0)
  for(const l of lados(ring)){
   const {L,i}=l,F=k0?3:frente[i],calle=F>=10,abierto=F>=2;if(L<.05)continue
   const h=lado(l),{pared,cara,tapa,cielo,cristal,lisa}=h
   if(n<2||!calle&&!k0&&familia!=='rombos'){
    lisa(L,y0,n<2?y1+pretil:y1,k1-k0,abierto&&L>2.6)
    if(n===2){cara(MURO,muro,0,L,y1,y1+pretil);if(abierto)cara(MURO,sombra,L,0,y1,y1+pretil,-.2),tapa(MURO,alfajia,0,L,y1+pretil,-.2,.04)}
    continue
   }
   const rombos=familia==='rombos',esp=familia==='vanos'?.75:.22
   const c=max(1,round((L-1.2)/(familia==='cintas'?5.2:4.6))),g=(L-1.2)/c,tope=y1+pretil
   // Pisos con la ventana hundida: sólo los bajos de un frente a la calle.
   // Lo que sale del muro no pasa del antejardín: sobre el andén apenas asoma.
   const sale=t=>min(t,max(.3,F-10))
   const kh=calle&&!sobrio&&!rombos&&L>3.4?min(k1,BAJOS):primero,ym=kh>primero?alturaPiso(kh):y0
   const vano=j=>[.6+j*g+(j?esp:0),.6+(j+1)*g-(j<c-1?esp:0)]
   const mirador=j=>familia==='miradores'&&calle&&g>3&&(c<2||(j+par)%2===0),balcon=j=>familia==='terrazas'&&calle&&g>2.8&&(c<2||(j+par)%2===0)
   cara(MURO,muro,0,L,ym,tope)
   if(op.v&&abierto)cristal(.25,.04,L-.25,.04,alturaPiso(1),y1+.2)
   if(abierto&&L>2.6)for(let k=kh;k<k1;k++){
    const y=alturaPiso(k)
    if(op.v){cara('solid',oscuro,.25,L-.25,y-.05,y+.05,.06);continue}
    // Ventanas en rombo: el vano cuadrado, girado, con su sombra arriba.
    if(rombos){for(let j=0,m=max(1,floor(L/3.4)),w=L/m;j<m;j++){const s=(j+.5)*w,o=.03,q=[[s,y+.55],[s-.95,y+1.5],[s,y+2.45],[s+.95,y+1.5]],i=cuarto++;pon('glass',q.map(([a,b])=>h.P(a,b,o)),rgb('#4a5a60'),[i,-1023.5,i+.5,-1023,i+1,-1023.5,i+.5,-1024]);pon('solid',[h.P(s-.5,y+1.95,.05),h.P(s,y+2.45,.05),h.P(s+.5,y+1.95,.05)],sombra,[0,0,.5,1,1,0])}continue}
    if(!calle){cristal(.8,lejos,L-.8,lejos,y+.9,y+2.3);continue}
    if(sobrio){
     if(op.m&&!op.n)cara('solid',marco,.6,L-.6,y+.72,y+2.45,.03)
     for(let j=0;j<c;j++){const [a,e]=vano(j);if(op.n)cara('solid',marco,a-.2,e+.2,y+.5,y+2.56,.03);cristal(a,.05,e,.05,y+.83,y+2.34)}
     continue
    }
    for(let j=0;j<c;j++){if(mirador(j))continue;const [a,e]=vano(j);cristal(a,.03,e,.03,y+(balcon(j)?.1:.92),y+2.38)}
   }
   if(kh>primero){
    // Machones enteros y, entre ellos, antepechos con la ventana hundida.
    const y=alturaPiso(primero);if(!k0)cara(MURO,muro,0,L,y0,y)
    let s=0
    for(let j=0;j<c;j++){
     if(mirador(j))continue
     const [a,e]=vano(j);cara(MURO,muro,s,a,y,ym);s=e
     pared(MURO,sombra,a,0,a,-HONDO,y,ym);pared(MURO,sombra,e,-HONDO,e,0,y,ym)
     let bajo=y
     for(let k=primero;k<kh;k++){
      const Y=alturaPiso(k),l=balcon(j)?Y+.08:Y+.92,H=Y+2.38
      cara(MURO,muro,a,e,bajo,l);cristal(a,-HONDO,e,-HONDO,l,H);bajo=H
      cielo('solid',sombra,a,e,H,-HONDO,0);tapa(MURO,alfajia,a,e,l,-HONDO,0)
      if(e-a>2.6)cara('solid',marco,(a+e)/2-.035,(a+e)/2+.035,l,H,-HONDO+.03)
     }
     cara(MURO,muro,a,e,bajo,ym)
    }
    cara(MURO,muro,s,L,y,ym)
   }
   // Balcones: antepecho macizo, o losa oscura con baranda. Tres caras, y los costados sólo en los bajos.
   for(let j=0;j<c;j++)if(balcon(j))for(let k=primero;k<k1;k++){
    const Y=alturaPiso(k),[a,e]=vano(j),A=a-.18,E=e+.18,f=sale(1.35),fina=op.b==='losa',hb=fina?Y+.2:Y+(op.b==='punta'?.72:1),[bm,bc]=fina?['solid',rgb('#3b3e41')]:op.b==='concreto'?[CON,rgb('#a9a69c')]:[MURO,muro]
    if(op.b==='punta'){
     // Balcón en punta (Carrera 9 # 84-40): el antepecho quiebra hacia afuera y remata en una baranda.
     const p=[[A,0],[A+.5,sale(1.15)],[E-1,sale(2)],[E,0]];for(let i=0;i<3;i++)pared(MURO,muro,...p[i],...p[i+1],Y-.35,hb)
     pon('solid',p.map(([s,o])=>h.P(s,Y-.35,o)),sombra,[0,0,0,1,1,1,1,0]);pon(MURO,[...p].reverse().map(([s,o])=>h.P(s,Y+.05,o)),alfajia,[0,0,0,1,1,1,1,0])
     pared('solid',oscuro,...p[1],...p[2],hb+.24,hb+.3)
     if((k+j+par)%3===0)mata(h.P,(a+e)/2+.3,hb-.12,1.3,1.6,.7)
     continue
    }
    cara(bm,bc,A,E,Y-.26,hb,f);cielo('solid',losa,A,E,Y-.26,0,f);tapa(fina?'solid':MURO,fina?losa:alfajia,A,E,fina?hb:Y+.02,0,f)
    pared(bm,bc,A,0,A,f,Y-.26,hb);pared(bm,bc,E,f,E,0,Y-.26,hb)
    if(fina)cara('solid',oscuro,A,E,Y+1.02,Y+1.08,f-.04)
    if(k<BAJOS+1&&(k*5+j*3+par)%3===0)mata(h.P,(a+e)/2+(k%2?.8:-.8),hb-.12,f-.25,1.5,.75)
   }
   // Miradores con chaflán: un prisma de arriba a abajo con el vidrio encima.
   for(let j=0;j<c;j++)if(mirador(j)){
    const m=.6+(j+.5)*g,w=min(2.3,g/2-.2),f=sale(.95),p=[[m-w,0],[m-w+.8,f],[m+w-.8,f],[m+w,0]],b0=alturaPiso(primero)-.18,t=y1-.35
    for(let i=0;i<3;i++)pared(MURO,muro,...p[i],...p[i+1],b0,t)
    for(let k=primero;k<k1;k++){const Y=alturaPiso(k);cristal(p[1][0],f+.03,p[2][0],f+.03,Y+.85,min(Y+2.4,t));for(const i of [0,2]){const [a,o]=p[i],[e,O]=p[i+1],d=i?.02:-.02;cristal(a+d+(e-a)*.08,o+(O-o)*.08+.03,e+d,O+.03,Y+.85,min(Y+2.4,t))}}
    pon('solid',p.map(([s,o])=>h.P(s,b0,o)),sombra,[0,0,0,1,1,1,1,0]);pon(MURO,[...p].reverse().map(([s,o])=>h.P(s,t,o)),alfajia,[0,0,0,1,1,1,1,0])
   }
 if(!k0&&calle&&L>3)primerPiso(h,l,i===pral,F-10)
  }
  if(n<2){planta(ring,y1+pretil,'urbano',rgb('#a8a49a'));return}
  planta(ring,y1+.02,CON,rgb(ultimo?'#a8a49a':'#b98a76'))
  if(!ultimo)return
  // Cuarto de máquinas y chimeneas de ladrillo: el perfil del barrio.
  let X=0,Z=0;const N=ring.length/2;for(let i=0;i<ring.length;i+=2){X+=ring[i]/N;Z+=ring[i+1]/N}
  if(dentro(ring,X,Z))caja(MURO,muro,X,Z,y1,4.2,2.5,3.2,atan2(q.v,q.u))
  const v=lados(ring).filter(l=>l.L>3);for(let k=0;k<min(op.ch??0,v.length);k++){
   const l=v[floor((k+.4)*v.length/op.ch)%v.length],s=l.L*(.25+.5*r()),x=l.x+l.u*s-l.v*.75,z=l.z+l.v*s+l.u*.75,g=atan2(l.v,l.u),a=1.9+r()*1.1
   if(!dentro(ring,x,z))continue
   caja(MURO,muro,x,z,y1,1.25,a,.75,g);caja('solid',losa,x,z,y1+a,1.45,.14,.95,g)
  }
 })
 function mata(P,s,y,o,w,h){
  if(!mats.follaje)return
  for(const [i,j] of [[1,.35],[.5,-.5]]){const A=P(s-w/2*i,y,o-j*.5),C=P(s+w/2*i,y,o+j*.5);pon('follaje',[A,C,[C[0],C[1]+h,C[2]],[A[0],A[1]+h,A[2]]],[0x697245,0x656942,0xaabc76,0x8ea77c].map(rgb),HOJA,LUZ)}
 }
 // Portería, garaje y antejardín en jardineras escalonadas.
 function primerPiso({pared,cara,tapa,cielo,cristal},{L,x,z,u,v},si,D){
  const pasos=si?puertas(L):[],aca=s=>min(.25,max(-2.2,altura(x+u*s,z+v*s)-piso))
  for(const [a,e] of verdes(L,si))if(e-a>2)cristal(a+.45,.03,e-.45,.03,1.25,2.35)
  if(si&&pasos.length>1){
   const [[a,e],[f,t]]=pasos,y=aca((a+e)/2)
   cara('solid',oscuro,a+.2,e-.2,y,y+2.4,.03)
   for(let k=0;k<5;k++)cara('solid',rgb(op.p?'#7c4a30':'#4b4e50'),a+.25,e-.25,y+.12+k*.46,y+.42+k*.46,.05)
   porteria(f,t)
  }else if(si)porteria(...pasos[0])
  function porteria(f,t){
   const alza=op.e&&D>=2.4?.75:0,y=aca((f+t)/2)+alza;cara(CON,rgb(op.p?'#c9b48a':'#d8d2c4'),f-.45,t+.45,min(y-alza,suelo),PB-.12+alza*.6,.02);cristal(f,.05,t,.05,y+.1,y+2.55)
   const m=(f+t)/2;cara('solid',rgb('#6e452b'),m-.65,m+.65,y+.1,y+2.35,.08);cara('solid',rgb('#c7a55c'),m+.42,m+.47,y+.85,y+1.45,.1)
   const o=min(1.9,max(.6,D-.2)),A=f-.3,E=t+.3;cara('solid',losa,A,E,y+2.66,y+2.9,o);tapa('solid',losa,A,E,y+2.9,0,o);cielo('solid',losa,A,E,y+2.66,0,o);pared('solid',losa,A,0,A,o,y+2.66,y+2.9);pared('solid',losa,E,o,E,0,y+2.66,y+2.9)
  }
  if(D<1.2)return
  // Sobre el terreno: la cota la pone la cuadra.
  const Q=(s,y,o)=>[x+u*s+v*o,y,z+v*s-u*o],uno=(m,p,c,uv)=>b.face(m,p,c,uv)
  const tramo=(a,e,f)=>{const c=ceil((e-a)/6);for(let k=0;k<c;k++)f(a+(e-a)*k/c,a+(e-a)*(k+1)/c)}
  // Escalinata de ladrillo frente a la portería: descanso y cinco peldaños.
  if(op.e&&si&&D>=2.4){
   const [f,t]=pasos.at(-1),N=5,fondo=D-.15-N*.34,col=rgb('#e8d6c8')
   for(let i=0;i<=N;i++){const h=.3+.75*(1-i/N),o0=i?fondo+(i-1)*.34:0,o1=fondo+i*.34;if(i<N){uno('pavers',[Q(f,h,o1),Q(f,h,o0),Q(t,h,o0),Q(t,h,o1)],col,[f/2.6,o1/2.6,f/2.6,o0/2.6,t/2.6,o0/2.6,t/2.6,o1/2.6]);uno(LAD,[Q(f,h-.15,o1),Q(f,h,o1),Q(t,h,o1),Q(t,h-.15,o1)],alfajia,[-f/3,0,-f/3,.05,-t/3,.05,-t/3,0])}}
   uno(LAD,[Q(f,.2,0),Q(f,1.05,0),Q(f,1.05,fondo),Q(f,.2,fondo)],sombra,[0,0,0,.3,.5,.3,.5,0]);uno(LAD,[Q(t,.2,fondo),Q(t,1.05,fondo),Q(t,1.05,0),Q(t,.2,0)],sombra,[0,0,0,.3,.5,.3,.5,0])
   for(const w of [f+.1,t-.1])for(const [o,h] of [[fondo,1.95],[D-.2,1.2]])b.rod('steel',oscuro,Q(w,h-.95,o),Q(w,h,o),.025,.025,4)
   for(const w of [f+.1,t-.1])b.rod('steel',oscuro,Q(w,1.95,fondo),Q(w,1.2,D-.2),.025,.025,4)
  }
  for(const [a,e] of op.e&&si&&D>=2.4?pasos.slice(0,-1):pasos)tramo(a,e,(a,e)=>uno('pavers',[Q(a,.3,D),Q(a,.3,0),Q(e,.3,0),Q(e,.3,D)],rgb('#e8d6c8'),[a/2.6,D/2.6,a/2.6,0,e/2.6,0,e/2.6,D/2.6]))
  const c=rgb('#ffffff'),s=rgb('#8f9a86'),ladrillo=sobrio?rgb('#b5694a'):muro
  for(const [a0,e0] of verdes(L,si)){
   const gradas=D>2.7&&e0-a0>4?[[D-.1,.72],[D-1.55,1.25]]:[[D-.1,.78]]
   gradas.forEach(([o,h],g)=>{
    tramo(a0,e0,(a,e)=>{
     uno(LAD,[Q(a,-.1,o),Q(a,h,o),Q(e,h,o),Q(e,-.1,o)],ladrillo,[-a/3,0,-a/3,h/3,-e/3,h/3,-e/3,0])
     uno(LAD,[Q(a,h,o),Q(a,h,o-.3),Q(e,h,o-.3),Q(e,h,o)],alfajia,[-a/3,0,-a/3,.1,-e/3,.1,-e/3,0])
     // Seto recortado detrás del murete.
     const H=h+(g?.45:.32),f=o-.3,r=max(.05,f-.95),U=t=>7*128+64+t/1.3
     if(seto){uno(seto,[Q(a,h-.05,f),Q(a,H,f),Q(e,H,f),Q(e,h-.05,f)],[s,c,c,s],[U(a),0,U(a),.3,U(e),.3,U(e),0]);uno(seto,[Q(a,H,f),Q(a,H,r),Q(e,H,r),Q(e,H,f)],c,[U(a),0,U(a),.7,U(e),.7,U(e),0])}
     else{const t=rgb('#6d8a55');uno('grass',[Q(a,h-.05,f),Q(a,H,f),Q(e,H,f),Q(e,h-.05,f)],t);uno('grass',[Q(a,H,f),Q(a,H,r),Q(e,H,r),Q(e,H,f)],t)}
    })
    // Costados del murete: cierran la jardinera junto a los pasos.
    uno(LAD,[Q(a0,-.1,o-1.2),Q(a0,h,o-1.2),Q(a0,h,o),Q(a0,-.1,o)],sombra,[0,0,0,.3,.4,.3,.4,0]);uno(LAD,[Q(e0,-.1,o),Q(e0,h,o),Q(e0,h,o-1.2),Q(e0,-.1,o-1.2)],sombra,[0,0,0,.3,.4,.3,.4,0])
   })
  }
 }
}
// --- Muros de lindero ---
const CON='concretoFoto',estilos={ // material, color, alto, remate
 jardin:[CON,'#a39e92',2.35,'enredadera'],piedra:['piedra','#ffffff',1.75,'seto'],ladrillo:[LAD,'#b5694a',.85,'reja'],
 blanco:[CON,'#dedcd5',1.35,'reja'],oscuro:[CON,'#46494d',2.2,'reja'],viejo:[CON,'#8d8473',2.1,'enredadera']}
function* linderos(b,n,id,T,mats){
 for(const [tipo,x,z,X,Z] of muros[id]??[]){
  const [m,c,h,remate]=estilos[tipo],L=hypot(X-x,Z-z),u=(X-x)/L,v=(Z-z)/L,N=ceil(L/(n===2?3:16)),media=mats['pielPopular-media'],col=new T.Color(c),blanco=new T.Color('#ffffff')
  const Q=(s,y,o)=>[x+u*s+v*o,y,z+v*s-u*o]
  for(let k=0;k<N;k++){
   const a=L*k/N,e=L*(k+1)/N,g=.13,piel=(m,c,p,uv,capa,E)=>b.face(m,p,c,capa==null?uv.map(t=>t/3):uv.map((t,i)=>i%2?t/E:capa*128+64+t/E))
   const pared=(o,s0,s1,y0,y1,q,capa,E,c)=>piel(q,c,[Q(s0,y0,o),Q(s0,y1,o),Q(s1,y1,o),Q(s1,y0,o)],[-s0,y0,-s0,y1,-s1,y1,-s1,y0],capa,E)
   const [q,capa,E]=m==='piedra'&&media?['pielPopular-media',3,1.8]:[n<2?LAD:m==='piedra'?CON:m]
   pared(g,a,e,-.3,h,q,capa,E,col);if(n<2)continue
   pared(-g,e,a,-.3,h,q,capa,E,col)
   piel(q,col,[Q(a,h,g),Q(a,h,-g),Q(e,h,-g),Q(e,h,g)],[a,.26,a,0,e,0,e,.26],capa,E)
   if(remate==='reja'){
    const lam='carpinteria-media';if(!mats[lam])continue
    const [p,r,t,w]=piezas.bme_r1;b.face(lam,[Q(a,h,0),Q(a,h+1.25,0),Q(e,h+1.25,0),Q(e,h,0)],new T.Color('#5a5d5e'),[t,1-r,t,1-w,p,1-w,p,1-r])
   }else if(media){
    const cae=remate==='enredadera'?h*(.35+.3*abs(Math.sin(k*2.3+x))):.12,H=h+.42+.18*abs(Math.sin(k*1.7+z)),s=new T.Color('#8f9a86')
    piel('pielPopular-media',[s,blanco,blanco,s],[Q(a,h-cae,g+.09),Q(a,H,g+.04),Q(e,H,g+.04),Q(e,h-cae,g+.09)],[a,h-cae,a,H,e,H,e,h-cae],7,1.3)
    piel('pielPopular-media',blanco,[Q(a,H,g+.04),Q(a,H,-.75),Q(e,H,-.75),Q(e,H,g+.04)],[a,0,a,.9,e,.9,e,0],7,1.3)
   }
  }
  yield
 }
}
export function* dibujar(b,t,n,d,altura,T,mats){
 for(const [id,f] of Object.entries(edificios[t.id]??{})){edificio(b,n,id,f,altura,T,mats);yield}
 if(n)yield* linderos(b,n,t.id,T,mats)
}
