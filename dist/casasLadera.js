// Barrios de ladera: Ciudad Bolívar, Usme, Rafael Uribe, San Cristóbal, Cerro Norte y los cerros de Suba.
// Casas que crecen por pisos sobre una calle inclinada: bloque a la vista arriba, pañete abajo, techo de
// zinc con piedras y llantas, y puertas que se resuelven con descansos y gradas sobre el andén.
// El frente entero se dibuja aquí porque el común supone un andén casi plano. Ver source/casas/README.md.
import {popular,porNegocio,avisosDeBarrio} from './casasBase.js'
import {piezas} from './casasPiezas.js'
const {min,max,floor,ceil,round,hypot,abs}=Math
const ANDEN=.16,PISO1=2.72,PISO=2.5,L4=[0,0,0,1,1,1,1,0]
const azar=s=>{s=Math.imul(s|0,0x9e3779b1)>>>0;return()=>{s=s+0x6d2b79f5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const toma=(r,l)=>l[floor(r()*l.length)]
const peso=(r,l)=>{let s=0;for(const [,p] of l)s+=p;s*=r();for(const [v,p] of l)if((s-=p)<0)return v;return l[0][0]}
const dentro=(g,x,z)=>{let s=false;for(let i=0,j=g.length-1;i<g.length;j=i++){const [a,c]=g[i],[e,h]=g[j];if((c>z)!==(h>z)&&x<(e-a)*(z-c)/(h-c)+a)s=!s}return s}
// Las láminas de zinc casi nunca se pintan: gris, gris verdoso, alguna azul o terracota desteñida.
const ZINC=['#f4f1ea','#e6e6e2','#d6d4cc','#ffffff','#ded8cc','#c3d0d4','#dcb8a4','#cdd6c8']
const pintables=new Set(['panete','pelado','graniplast','pintado','adobe'])
// Todo lo que no debe cambiar al acercarse se sortea una vez por casa y viaja en q.la.
function vestir(q,{r,pisos,ficha,predio}){
 const B=q.B
 if(q.tipo==='bloque'||q.tipo==='bodega')return
 const la=q.la={sem:floor(r()*1e9),cuesta:.05+r()*.07,alza:r()<B.gradas?.19*(1+floor(r()*4)):0,orden:r(),huella:peso(r,B.huellas),base:peso(r,B.bases),garaje:r()<B.conGaraje,franja:null,ring:predio[3],ropa:r(),filo:r()}
 const cambia=e=>{if(e[0]==='bloque'&&r()<.6)e[0]='la_bloque';else if(e[0]==='cemento'&&r()<.7){e[0]='la_crudo';e[1]='#ffffff'}}
 cambia(q.alto);if(q.bajo!==q.alto)cambia(q.bajo)
 // Barrios pintados: la cuadra comparte dos o tres tonos y cada casa escoge entre ellos.
 if(B.temas&&r()<B.temas.parte){
  const [x,z]=predio[3][0],t=B.temas.juegos[floor(abs(Math.sin(floor(x/70)*12.9898+floor(z/70)*78.233)*43758.5453)%1*B.temas.juegos.length)],c=toma(r,t)
  if(pintables.has(q.tipo)||r()<.6){const cual=pintables.has(q.tipo)?q.tipo:'panete';q.tipo=cual;q.alto=[cual,c];q.bajo=r()<.72?q.alto:[cual,toma(r,t)];q.abajo=c;q.fuerte=toma(r,B.temas.filos);q.recerco=r()<.6?q.fuerte:null;q.placa=r()<.5?'color':'muro';if(r()<B.temas.rombos)la.franja=r()<.6?'bla_fr0':'bla_fr1'}
 }
 if(B.obrera&&pisos<3&&(ficha[1]===4||ficha[3]&&ficha[3]<1972&&r()<.75)){
  // Casa obrera: un color arriba, zócalo fuerte, madera y teja de barro con alero.
  la.obrera=true;q.techo='teja';q.alerito=true;q.vuelo=0;q.puerta=toma(r,['la_pw0','la_pw1','la_pw1']);q.reja='la_vw';q.ventana='la_vw';q.tipo='panete';q.alto=['panete',toma(r,B.obrera.muros)];q.bajo=q.alto;q.zocalo=null;q.recerco=null;la.zocalo=toma(r,B.obrera.zocalos);la.garaje=false;q.placa='muro';q.muro=r()<.6?['panete',q.alto[1]]:q.muro
 }
}
// De lejos no se dibujan las gradas, pero la cuadra registra ahí sus choques: se arma el frente sin pintar.
const nada=()=>{},mudo={n:1,b:{face:nada,box:nada,rod:nada},poner:nada,losa:nada,cara:nada,plano:nada}
function frente(ctx){
 const {choca,b,n,T,q,i,L,A,E,P,vuelo,pisos,piso,techo,antepecho,principal,altura,cara,poner,losa,plano,col,x,z,u,v}=ctx,la=q.la
 if(!la)return false
 const B=q.B,R=azar(la.sem+i*977),D=azar(la.sem+i*977+31),y1=ANDEN+PISO1,o=n===2?.035:ctx.lejos,cem=col('#e4e0d8'),lamina=q.techo!=='terraza'
 // Cota del andén en s, a f metros de la fachada, medida desde el piso de la casa.
 const a=(s,f=0)=>altura(x+u*s+v*f,z+v*s-u*f)-piso+ANDEN,ini=a(0),fin=a(L),sube=fin-ini,tope=pisos>1?y1-.17:techo-.1
 // --- Primer piso ---
 const lista=[];let libre=L-.3,locales=0
 const cabe=(t,m,w)=>{if(libre<w+.2)return false;lista.push({t,m,w});libre-=w+.2;return true}
 if(principal||L>4.5)cabe('p',q.puerta,la.obrera?1.15:.95)
 if(q.comercio)while(libre>2.2&&locales<4){cabe('l',peso(R,B.locales),min(2.7,max(2,libre-.2)));locales++}
 else{
  if(libre>2.5&&la.garaje)cabe('g',q.garaje,min(2.6,libre-.2))
  for(let k=0;k<L/2.4&&libre>1.1;k++)if(libre>4&&R()<.25&&abs(sube)<1)cabe('g',q.garaje,2.6);else cabe('v',q.reja,min(la.obrera?1.05:1.5,libre-.2))
 }
 // El garaje va en la parte baja de la cuesta y la puerta en la alta: así lo resuelve cada quien.
 // Si el frente cae más de medio piso, arriba ya no cabe: la puerta también baja.
 const rango=e=>e.t==='p'?abs(sube)>1.3?-1:2:e.t==='v'?1:0
 if(abs(sube)>.45){lista.sort((a,e)=>rango(a)-rango(e));if(la.orden<.35&&lista.length>2&&abs(sube)<1.3)lista.splice(1,0,lista.pop());if(sube<0)lista.reverse()}else if(R()<.5)lista.reverse()
 const aire=(L-lista.reduce((a,e)=>a+e.w,0))/(lista.length+1)
 {let s=aire;for(const e of lista){e.s=s;e.e=s+e.w;e.c=s+e.w/2;e.lo=min(a(s),a(e.e));e.hi=max(a(s),a(e.e));s=e.e+aire}}
 const huella=la.huella,hc=col(huella==='tablon'?'#f0e2da':'#e8e4dc'),hs=hc.clone().multiplyScalar(.8)
 // Descanso o grada: tapa, frente que baja hasta el andén y los costados que se vean.
 const caja=(s0,s1,y,d,l0=true,l1=true)=>{
  const f0=a(s0,d)-.2,f1=a(s1,d)-.2
  plano(huella,[P(s0,y,d),P(s0,y,0),P(s1,y,0),P(s1,y,d)],hc,[s0,d,s0,0,s1,0,s1,d]);plano('cemento',[P(s0,f0,d),P(s0,y,d),P(s1,y,d),P(s1,f1,d)],hs,[s0,f0,s0,y,s1,y,s1,f1])
  for(const [s,si] of [[s0,l0],[s1,l1]])if(si&&y>a(s)+.03)plano('cemento',[P(s,a(s)-.2,0),P(s,y,0),P(s,y,d),P(s,a(s,d)-.2,d)],hs,[0,a(s),0,y,d,y,d,a(s)])
 }
 // Una pieza cuyo pie sigue la cuesta: yerba, franjas.
 const alPie=(m,s0,s1,h,f)=>{const [p0,g,p1,k,,,fam='']=piezas[m],e=(s1-s0)/2.6*(p1-p0);b.face('carpinteria'+fam,[P(s0,a(s0,f)-.03,f),P(s0,a(s0,f)+h,f),P(s1,a(s1,f)+h,f),P(s1,a(s1,f)-.03,f)],new T.Color('#ffffff'),[p0+e,1-g,p0+e,1-k,p0,1-k,p0,1-g])}
 const bajo=min(ini,fin)
 if(n&&bajo<ANDEN-.5)cara(la.base,col(la.base==='la_piedra'?'#ffffff':'#d8d4cc'),0,L,bajo-.45,ANDEN-.06,.02)
 if(!n&&principal)frente({...ctx,...mudo})
 if(!n){if(principal&&lista.length){const e=lista.reduce((a,e)=>e.w>a.w?e:a);poner(e.m,L/2,max(e.hi,a(L/2)),o,min(L*.7,4.2),2)}}
 else for(const e of lista){
  const {t,m,w,c,lo,hi}=e
  if(t==='v'){
   const y=max(ANDEN+(la.obrera?.72:.86),hi+.5),h=min(piezas[m][5],tope-y)
   if(h>.5){if(q.recerco&&n)cara('solid',col(q.recerco),e.s-.1,e.e+.1,y-.1,y+h+.1,o-(n===2?.01:.03));poner(m,c,y,o,w,h);if(n===2)losa(e.s-.06,e.e+.06,y-.08,.08,.1,cem,'cemento')}
   // La cuesta dejó medio piso debajo: ahí queda otra pieza con su ventanita.
   if(hi<ANDEN-2.05)poner('la_s0',c,hi+.8,o,.9,.75)
   if(n===2&&D()<.16&&abs(a(e.e)-a(e.s))<.12)poner('bla_mata',c,hi-.02,.3,min(1.5,w),.62)
   continue
  }
  let y=t==='p'?hi:lo+(hi-lo)*.45,h=min(piezas[m][5],2.25)
  const meta=min(max(hi+la.alza,min(ANDEN,hi+1.6)),tope-1.9);
  if(t==='p'&&meta>hi+.1){
   // Subir la puerta al piso de la casa si caben las gradas: a lo largo de la fachada o de frente.
   const k=lista.indexOf(e),d=.74
   let mejor=null
   for(const g of [1,-1]){
    let tope=g>0?L-e.e:e.s;for(let j=k+g;lista[j];j+=g)if(lista[j].t!=='v'){tope=g>0?lista[j].s-e.e:e.s-lista[j].e;break}
    let N=0,p=g>0?e.e+.12:e.s-.12;while(meta-(N+1)*.185>a(p+g*.14,d/2)+.04&&N<9){N++;p+=g*.29}
    if(N*.29+.1<=tope&&(!mejor||N<mejor.N))mejor={g,N,d}
   }
   if(!mejor){const N=ceil((meta-a(c,.6))/.185)-1;if(N<=2)mejor={g:0,N:max(0,N),d:.5}}
   if(mejor){y=meta;e.grada=mejor}
  }
  if(t!=='p'&&tope-lo<1.8)continue // el terreno ya tapó ese pedazo
  if(y+1.85>tope)y=max(lo,tope-1.85)
  h=min(h,tope-y);poner(m,c,y,o,w,h);
  // Las gradas suben a una puerta cerrada: chocan enteras cuando pasan de un escalón.
  if(e.grada&&y-lo>.35){const {g,N,d}=e.grada,l=g?N*.29:0;choca(e.s-.12-(g<0?l:0),e.e+.12+(g>0?l:0),0,g?d:d+N*.27)}
  if(n<2)continue
  if(e.grada){
   const {g,N,d}=e.grada,s0=e.s-.12,s1=e.e+.12
   caja(s0,s1,y,d,g>=0||!N,g<=0||!N)
   for(let k=1;k<=N;k++)if(g){const p=g>0?s1+(k-1)*.29:s0-(k-1)*.29,f=p+g*.29,Y=y-k*.185;caja(min(p,f),max(p,f),Y,d,g<0,g>0);const s=p;plano(huella,[P(s,Y,0),P(s,Y+.185,0),P(s,Y+.185,d),P(s,Y,d)],hs,[0,0,0,.185,d,.185,d,0])}
   else{const f=d+k*.27,Y=y-k*.185;caja(s0,s1,Y,f)}
   if(y-lo>.75&&D()<.7)poner('bla_pas',c,y,d-.03,s1-s0,.82)
  }else if(y-lo>.07)caja(e.s-.1,e.e+.1,y,t==='p'?.55:.62)
  if(t==='p'){if(D()<.62&&aire>.3)poner(D()<.45?'la_med':'m0',e.e+aire/2,max(y,a(e.e+aire/2))+1.0,o,min(.6,aire-.06),.5);if(la.obrera)losa(e.s-.1,e.e+.1,y+h,.1,.06,col(la.zocalo))}
 }
 if(locales&&n){
  const k=floor(abs((x*u+z*v)*.37)+abs(x*v-z*u)*.05),van=lista.some(e=>e.m==='t1')?['a11','a2','a12',...porNegocio.moda,...porNegocio.peluqueria]:lista.some(e=>e.m==='t0')?['a0','a6','a10','a1',...porNegocio.tienda,...porNegocio.panaderia]:['a0','a1','a3','a4','a5','a6','a8','a10','a12',...avisosDeBarrio],cual=van[floor(k*.618034%1*van.length)],W=min(L-.3,2.8)
  if(vuelo)poner(cual,L/2,y1-.3,vuelo+.09,W,.58);else if(tope-hiLocal(lista)>2.7)poner(cual,L/2,tope-.44,o+.06,W,.42)
  const g=lista.find(e=>e.t==='l');if(n===2&&g&&D()<.55){const y=min(g.hi,tope-2.3),t=[P(g.s,y+2.34,.03),P(g.s,y+2.04,.95),P(g.e,y+2.04,.95),P(g.e,y+2.34,.03)];b.face('solid',[t[1],t[0],t[3],t[2]],col(q.toldo),L4);b.face('solid',t,col(q.toldo).multiplyScalar(.55),L4);cara('solid',col(q.toldo).multiplyScalar(.85),g.s,g.e,y+1.88,y+2.04,.95)}
 }
 if(n===2){
  if(la.zocalo)cara('panete',col(la.zocalo),0,L,bajo-.4,max(ANDEN,max(ini,fin))+.95,.018)
  if(D()<B.yerba)alPie('bla_yer',aire*.3,min(L,aire*.3+2.6),.24,.05)
 }
 // --- Pisos altos ---
 const w=E-A,obra=q.tipo==='obra',vanos=n?max(1,round(w/(obra?3:3.5))):1,paso=w/vanos,mixta=R()<.5
 for(let k=1;k<pisos;k++)for(let j=0;j<vanos;j++){
  const s=A+(j+.5)*paso,y=y1+(k-1)*PISO+.78,f=vuelo+(n===2?.02:ctx.lejos),sin=obra&&k===pisos-1&&la.filo<.3
  const V=(m,c,W)=>{const h=min(1.4,piezas[m][5]);if(q.recerco&&n&&!obra)cara('solid',col(q.recerco),c-W/2-.12,c+W/2+.12,y-.12,y+h+.12,f-(n===2?.009:.03));poner(m,c,y,f,W,h);if(n===2)losa(c-W/2-.08,c+W/2+.08,obra?y+h:y-.09,obra?.14:.09,vuelo+(obra?.03:.1),cem,'cemento')}
  if(sin&&(j+k)%2===0)V('la_s2',s,min(1.2,paso-.5))
  else if(paso<2.2||obra&&(j%2===0||mixta))V(q.ventana,s,min(1.25,paso-.5))
  else if(mixta&&n===2&&paso>3){const g=j%2?1:-1;V(q.ventanal,s+g*paso*.13,min(2.3,paso*.55));V(q.ventana,s-g*paso*.33,min(1,paso*.24))}
  else V(q.ventanal,s,n?min(2.7,paso-.6):paso-.9)
  if(n===2&&obra&&D()<.35)poner('la_cal',s+paso/2-.32,y+.5,f,.36,.54)
 }
 if(la.franja&&n&&pisos>1){const m=max(1,round(w/3)),g=w/m;for(let j=0;j<m;j++)poner(la.franja,A+(j+.5)*g,y1+.17,vuelo+.03,g,.3)}
 if(n===2&&L>2)for(let c=0;c<2;c++){
  const h=pisos>1?PISO*.98:0,y=y1-.28-c*.13+h-D()*.12,f=pisos>1?vuelo+.09:.09,cae=.1+D()*.18,g=t=>y-cae*4*t*(1-t)
  if(pisos<2&&y>techo)continue
  for(let j=0;j<3;j++){const t=j/3,t1=t+1/3;b.face('solid',[P(A+w*t,g(t),f),P(A+w*t,g(t)+.022,f),P(A+w*t1,g(t1)+.022,f),P(A+w*t1,g(t1),f)],col('#1c1d1f'),L4)}
 }
 // --- Remate ---
 if(lamina){
  if(vuelo&&!(q.alerito&&principal)&&n)plano('plancha',[P(A,techo,vuelo),P(A,techo,0),P(E,techo,0),P(E,techo,vuelo)],cem,[A,vuelo,A,0,E,0,E,vuelo])
  if(principal&&q.alerito&&n){
   const m=q.techo==='teja'?.4:la.cuesta,f=vuelo+(la.obrera?.55:.42),y=t=>techo+.03-t*m,c=colorTecho(q,col),e=E+.06,d=A-.06,H0=min(.3,f*m)
   // El alero sigue la caída del techo; en la teja empinada se acorta para no tapar la ventana.
   plano(q.techo,[P(d,techo+.03-H0,f),P(d,techo+.03,0),P(e,techo+.03,0),P(e,techo+.03-H0,f)],c,[d,-f,d,0,e,0,e,-f])
   if(n===2){plano('la_crudo',[P(d,techo,0),P(d,techo-.02-H0,f),P(e,techo-.02-H0,f),P(e,techo,0)],col('#6a5a4a'),[d,0,d,f,e,f,e,0]);cara('solid',c.clone().multiplyScalar(q.techo==='teja'?.42:.55),d,e,techo-.05-H0,techo+.05-H0,f+.004)}
  }
 }else if(n===2){
  const y=techo+antepecho
  if(obra||la.filo<.22){// Columnas con varilla, y a veces el piso que va a medio levantar.
   const mitad=principal&&!A&&q.lote/L>6&&la.filo>.12&&la.filo<.5
   for(const s of [A+.16,(A+E)/2,E-.16]){const h=mitad?1.5:.7;cara('cemento',cem,s-.13,s+.13,y,y+h,vuelo-.03);plano('cemento',[P(s+.13,y,vuelo-.03),P(s+.13,y+h,vuelo-.03),P(s+.13,y+h,vuelo-.29),P(s+.13,y,vuelo-.29)],cem,[0,0,0,h,.26,h,.26,0]);for(const e of [-.07,.07])cara('solid',col('#6b4a38'),s+e-.012,s+e+.012,y+h,y+h+.85,vuelo-.14)}
   if(mitad){const m=q.muro[0],c=col(q.muro[1]),f=vuelo-.1,g=(A+E)/2;cara(m,c,A+.05,g,y,y+1.9,f);poner('la_s2',(A+g)/2,y+.6,f+.02,min(1.1,(g-A)*.5),1.1);cara(m,c,g,g+(E-g)*.5,y,y+1.05,f);let d=0;for(const h of [1.9,1.45,.8]){const t=min(1.2,q.lote/L*.1),[X,,Z]=P(A+.3,0,f-d-t);if(!dentro(la.ring,X,Z))break;plano(m,[P(A+.05,y,f-d),P(A+.05,y+h,f-d),P(A+.05,y+h,f-d-t),P(A+.05,y,f-d-t)],c,[d,0,d,h,d+t,h,d+t,0]);d+=t}}
  }else if(la.filo<.7){const m=max(1,round(w/2.6)),g=w/m;for(let j=0;j<m;j++)poner(la.filo<.45?'b0':'b1',A+(j+.5)*g,y+.05,vuelo-.03,g,.82)}
  if(principal&&q.cobertizo&&q.lote/L>4){
   const f=vuelo-.1,D=min(2.8,q.lote/L*.3),p=col('#5a4a3a'),A=.05,E=L-.05
   for(const s of [A+.12,E-.12])for(const e of [f,f-D])cara('solid',p,s-.04,s+.04,y,y+(e===f?2:2.35),e)
   const Q=(s,d,h)=>P(s,y+2+(f+.2-d)*.11+h,d),g=f+.2,k=f-D-.1,t=q.techo==='terraza'?'la_zinc':q.techo;plano(t,[Q(A,g,0),Q(A,k,0),Q(E,k,0),Q(E,g,0)],t==='la_zinc'?col(ZINC[floor(la.orden*ZINC.length)]):col(q.lona),[A,0,A,D,E,D,E,0]);plano(t,[Q(E,g,-.02),Q(E,k,-.02),Q(A,k,-.02),Q(A,g,-.02)],col('#ffffff').multiplyScalar(2.4),[E,0,E,D,A,D,A,0])
  }
  if(principal&&la.ropa<.3&&q.lote/L>4)poner('bla_ropa',(A+E)/2,y+.75,vuelo-1.3,min(3,w-.6),1.05)
  else if(principal&&la.ropa>.86)poner('bla_ant',A+w*.3,y,vuelo-.8,1.1,1.4)
 }
 return true
}
const hiLocal=l=>max(...l.filter(e=>e.t==='l').map(e=>e.hi))
const colorTecho=(q,col)=>col(q.techo==='teja'?'#f2e6dc':q.techo==='la_zinc'?ZINC[floor((q.la?.orden??0)*ZINC.length)]:q.lona)
// Corta un polígono y se queda con el lado donde f(p)>=0.
function cortar(g,f){
 const o=[];for(let i=0;i<g.length;i++){const p=g[i],q=g[(i+1)%g.length],a=f(p),e=f(q);if(a>=0)o.push(p);if(a>=0!==e>=0){const t=a/(a-e);o.push([p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t])}}
 return o
}
function casa({b,n,T,q,ring,frentes,principal,pisos,piso,techo,altura,col,plano,vecino,id,H}){
 const N=ring.length,la=q.la,muro=col(q.muro[1])
 if(!la||principal<0)return false
 const [ox,oz]=ring[principal],[ex,ez]=ring[(principal+1)%N],l0=hypot(ex-ox,ez-oz)||1,ux=(ex-ox)/l0,uz=(ez-oz)/l0,hondo=(x,z)=>-(x-ox)*uz+(z-oz)*ux,largo=(x,z)=>(x-ox)*ux+(z-oz)*uz
 let D=0,sale=0;for(const [x,z] of ring){const d=hondo(x,z);D=max(D,d);if(d>1.5)sale=max(sale,(altura(x,z)-piso+.55-techo)/d)}
 // Si el terreno del fondo sube más que el techo, el techo sube con él.
 if(q.techo==='terraza'&&sale<=0||D<1.5)return false
 const teja=q.techo==='teja'&&sale<=0,m=teja?min(.4,4.4/D):min(.6,max(min(la.cuesta,1.3/D),sale)),piel=q.techo==='terraza'?'la_zinc':q.techo,alto=q.techo==='terraza'?.24:q.alerito?0:.32
 const y=d=>techo+.03+(teja?min(max(d,0),D-d):max(d,0))*m,c=q.techo==='terraza'?col('#f4f1ea'):colorTecho(q,col)
 const partes=teja?[cortar(ring,p=>D/2-hondo(...p)),cortar(ring,p=>hondo(...p)-D/2)]:[ring]
 for(const g of partes){
  if(g.length<3)continue
  for(const t of T.ShapeUtils.triangulateShape(g.map(([x,z])=>new T.Vector2(x,z)),[])){
   const p=t.map(i=>{const [x,z]=g[i];return [x,H(y(hondo(x,z))),z]}),a=(p[1][0]-p[0][0])*(p[2][2]-p[0][2])-(p[1][2]-p[0][2])*(p[2][0]-p[0][0]);if(a>0)p.reverse()
   plano(piel,p,c,p.flatMap(e=>{const d=hondo(e[0],e[2]);return [largo(e[0],e[2]),teja&&d>D/2?D-d:d]}))
  }
  if(n)for(let i=0;i<g.length;i++){// Cuña de muro entre la culata y el techo inclinado.
   const [x,z]=g[i],[X,Z]=g[(i+1)%g.length],d0=hondo(x,z),d1=hondo(X,Z),t=techo+alto-.02,h0=max(t,y(d0)),h1=max(t,y(d1));if(h0+h1-2*t<.12||teja&&abs(d0-D/2)+abs(d1-D/2)<.02)continue
   plano(q.muro[0],[[x,H(t),z],[x,H(h0),z],[X,H(h1),Z],[X,H(t),Z]],muro,[d0,t,d0,h0,d1,h1,d1,t])
  }
 }
 if(n!==2)return true
 const r=azar(la.sem+7),donde=()=>{for(let k=0;k<6;k++){const s=(.12+.76*r())*l0,d=(.12+.76*r())*D,x=ox+ux*s-uz*d,z=oz+uz*s+ux*d;if(dentro(ring,x,z)&&dentro(ring,x+.4,z+.4)&&dentro(ring,x-.4,z-.4))return [x,z,d]}}
 const S=(p,c)=>b.face('solid',p,c,L4)
 if(!teja){
  // Lo que sujeta las láminas cuando sopla el viento: piedras, bloques, una llanta, un palo.
  for(let k=2+floor(r()*3);k--;){
   const e=donde();if(!e)continue
   const [x,z,d]=e,h=H(y(d)),g=.13+r()*.12,f=.09+r()*.09,w=r()*3,c=col(r()<.3?'#a8674a':toma(r,['#8d877b','#77736a','#9c9588'])),K=(t,s,y)=>[x+Math.cos(w+t*1.5708)*g*s,y,z+Math.sin(w+t*1.5708)*g*s]
   S([K(3,.7,h+f),K(2,.7,h+f),K(1,.7,h+f),K(0,.7,h+f)],c);for(let t=0;t<4;t++)S([K(t,1,h-.04),K(t,.7,h+f),K(t+1,.7,h+f),K(t+1,1,h-.04)],c.clone().multiplyScalar(t%2?.62:.8))
  }
  if(r()<.3){const e=donde();if(e){const [x,z,d]=e,h=H(y(d))+.17,g=.33,[a,k,p,s,,,fam='']=piezas.la_lla;b.rod('solid',0x222224,[x,h-.24,z],[x,h,z],g,g,8);b.face('carpinteria'+fam,[[x-g,h+.004,z-g],[x-g,h+.004,z+g],[x+g,h+.004,z+g],[x+g,h+.004,z-g]],new T.Color('#ffffff'),[a,1-k,a,1-s,p,1-s,p,1-k])}}
  if(r()<.35){const e=donde();if(e){const [x,z,d]=e,h=H(y(d))+.05,g=min(1.3,l0*.3),K=(s,f,y)=>[x+ux*s-uz*f,y,z+uz*s+ux*f],c=col('#6f5a44');S([K(-g,-.05,h+.05),K(-g,.05,h+.05),K(g,.05,h+.05),K(g,-.05,h+.05)],c);S([K(-g,-.05,h-.06),K(-g,-.05,h+.05),K(g,-.05,h+.05),K(g,-.05,h-.06)],c.clone().multiplyScalar(.7))}}
 }
 if(!la.obrera&&r()<.45){const e=donde();if(e){const [x,z,d]=e,h=H(y(d)),f=r()<.75?0x24262a:0x2f62a0;b.rod('solid',f,[x,h-.1,z],[x,h+1,z],.5,.46,7);b.rod('solid',f,[x,h+1,z],[x,h+1.14,z],.46,.14,7)}}
 return true
}
// --- La Mariposa ---
// Macromural de los cerros de Usaquén, calles 160A a 164B: siete barrios pintados que vistos desde el occidente
// forman las dos alas, con la quebrada por cuerpo. Borde y venas en amarillo limón; adentro, azul afuera,
// turquesa en medio y manchas naranja y magenta cerca del cuerpo. Las alas son el contorno de las casas del mapa.
const ALAS=[[[94,-7569],[122,-7493],[203,-7482],[223,-7469],[245,-7470],[255,-7458],[281,-7467],[319,-7462],[350,-7444],[387,-7450],[402,-7440],[426,-7450],[443,-7425],[487,-7433],[502,-7420],[534,-7422],[590,-7439],[639,-7392],[698,-7395],[764,-7374],[788,-7383],[812,-7409],[861,-7390],[880,-7401],[929,-7396],[937,-7415],[961,-7417],[977,-7439],[995,-7437],[1004,-7407],[975,-7379],[994,-7345],[981,-7321],[995,-7313],[1003,-7282],[1066,-7293],[1075,-7309],[1103,-7312],[1100,-7336],[1112,-7348],[1099,-7422],[1025,-7423],[1007,-7455],[1034,-7481],[1062,-7471],[1071,-7496],[1109,-7504],[1103,-7593],[1136,-7608],[1131,-7627],[1110,-7633],[1108,-7653],[1083,-7656],[1072,-7668],[1081,-7687],[1107,-7682],[1106,-7697],[1062,-7700],[1052,-7722],[1023,-7736],[979,-7727],[922,-7732],[777,-7693],[762,-7674],[708,-7697],[685,-7669],[628,-7691],[600,-7681],[586,-7696],[442,-7656],[427,-7636],[375,-7654],[337,-7635],[294,-7630],[238,-7599],[211,-7607],[157,-7595]],[[331,-7198],[465,-7129],[471,-7106],[515,-7104],[520,-7072],[770,-7037],[782,-7024],[782,-7002],[804,-7003],[820,-6987],[826,-7001],[813,-7013],[814,-7040],[832,-7082],[852,-7088],[865,-7073],[851,-7042],[878,-7019],[961,-7001],[985,-6967],[1009,-6957],[1011,-6980],[1029,-6990],[1011,-7011],[1012,-7039],[1017,-7071],[1043,-7116],[1009,-7125],[1003,-7173],[980,-7178],[972,-7203],[948,-7215],[948,-7249],[919,-7257],[911,-7273],[884,-7273],[874,-7289],[814,-7305],[800,-7324],[745,-7321],[723,-7344],[698,-7329],[683,-7355],[630,-7378],[600,-7386],[551,-7370],[490,-7401],[415,-7406],[398,-7338],[362,-7294],[360,-7263],[344,-7247]]]
const CUERPO=[[560,-7404],[540,-7392]],LIMON=['#d9d33f','#e2cd45','#c8d350','#dcd968'],AZUL=['#2f6cad','#3f87bf','#2b5c9c','#4a93c4'],TURQUESA=['#2f9fa3','#45b8b0','#2a8f9c','#58c0b4'],NARANJA=['#dc7434','#d2602f','#e08a3c'],MAGENTA=['#bb4279','#a43a72','#c95a88']
export function colorMariposa(x,z){
 const k=ALAS.findIndex(a=>dentro(a,x,z));if(k<0)return null
 const h=azar(floor(x*3)*7919+floor(z*3)),R=ALAS[k],[cx,cz]=CUERPO[k];let borde=1e9
 for(let i=0;i<R.length;i++){const [a,c]=R[i],[e,g]=R[(i+1)%R.length],l=(e-a)**2+(g-c)**2,t=max(0,min(1,((x-a)*(e-a)+(z-c)*(g-c))/l));borde=min(borde,hypot(x-a-(e-a)*t,z-c-(g-c)*t))}
 const d=hypot(x-cx,z-cz),g=Math.atan2(z-cz,x-cx),paso=k?.36:.3,n=g/paso,vena=abs(n-round(n))*paso*d,anillo=170,q=d/anillo,aro=abs(q-round(q))*anillo
 let l
 if(borde<19||vena<8&&d>60||aro<7&&d>90)l=LIMON
 else{const c=floor(n)*3+floor(q)*5+k,m=((c%4)+4)%4;l=borde<50?AZUL:[TURQUESA,NARANJA,TURQUESA,MAGENTA][m];if(h()<.16)l=h()<.6?TURQUESA:AZUL}
 return {muro:toma(h,l),techo:h()<.34?toma(h,h()<.55?['#d4623a','#c9542f']:['#2f62a8','#3b74b8']):null}
}
function vestirMariposa(q,a){
 vestir(q,a);let x=0,z=0;const g=a.predio[3];for(const e of g){x+=e[0]/g.length;z+=e[1]/g.length}
 const c=colorMariposa(x,z);if(!c)return
 // Se pintaron todas las caras que se ven desde abajo, medianeras incluidas.
 q.tipo=q.tipo==='bloque'||q.tipo==='bodega'?q.tipo:'panete';q.alto=['panete',c.muro];q.bajo=q.alto;q.muro=q.alto;q.abajo=c.muro;q.zocalo=null;q.placa='muro';q.uso=1;q.sucio=.9
 q.recerco=q.recerco?'#ece6d6':null;if(q.la){q.la.obrera=false;q.la.zocalo=null}
 if(c.techo){q.techo='eternit';q.lona=c.techo}
}
// --- Recetas ---
const comun={...popular,familia:'-ladera',fijas:{},vestir,frente,casa,viejas:'la_crudo',
 medianeras:[['la_bloque',6],['bloque',3],['la_crudo',2]],
 gradas:.8,conGaraje:.42,yerba:.4,
 huellas:[['cemento',6],['la_crudo',3],['tablon',2]],bases:[['la_piedra',4],['cemento',4],['la_crudo',2]],
 laminas:[['terraza',22],['la_zinc',50],['eternit',22]],
 puertas:['la_p0','la_p1','la_p2','la_p3','la_p5','p0','p4','p5','p1','la_p4','la_p2'],garajes:['la_g0','la_g1','la_g2','la_g3','g3','g6','la_g1','la_g4','g0'],
 rejas:['la_v0','la_v1','la_v3','v0','la_v2','la_v3','v1'],ventanales:['la_u0','la_u1','la_u2','la_u3','la_u1','la_u0','u0'],ventanas:['la_s0','la_s1','la_s3','la_s0'],
 locales:[['t0',3],['la_c0',3],['c0',3],['t1',1]],
 volado:{parte:.62,min:.35,max:.65},alero:.8,cobertizo:.3,
 recercos:{parte:.22,colores:['#83503f','#5a6f88','#647a5e','#e2dccd','#8f5f70','#577f78']},
 pintado:['#a8665a','#96504a','#76999c','#b59a6c','#8b9a74','#8292a6','#dcd8cc'],
 vivos:['#97a883','#83a5a3','#b0845c','#bd9f62','#8d9fb2','#a86d64','#c9a585','#b3a27c'],
 claros:['#c9bfa6','#d6cfba','#dcd9ce','#bdb3a0','#d8c9a8','#cbb594'],
 calzadas:{local:[['la_placa',7],['losas',4],['asfaltoViejo',2]],principal:[['losas',1],['asfaltoViejo',2]]},
 andenes:[['la_anden',7],['anden',4],['cemento',2],['tablon',.7]],
 franjas:{parte:.3,juegos:[['#8f4a48','#7f8790'],['#a24a46','#cfccc2'],['#c9b058','#45454a'],['#4c7358','#cfccc2']]}
}
export const recetas={
 get laderaMariposa(){return {...this.laderaColor,vestir:vestirMariposa,grafiti:.12,franjas:{parte:1,juegos:[['#3f74a8','#dcd8cc']]}}},
 // Bordes altos de Ciudad Bolívar, Usme y San Cristóbal: uno o dos pisos, bloque y lata, casi todo sin pintar.
 ladera:{...comun,parteViva:.45,
  acabados:{1:[['obra',6],['la_lata',2],['la_crudo',3],['panete',2]],2:[['obra',46],['la_crudo',18],['panete',20],['pelado',6],['graniplast',4],['la_lata',2.5],['pintado',4],['la_liston',2]],3:[['panete',3],['tolete',2],['la_liston',2]]}},
 // Diana Turbay, Marruecos, Virrey, Perdomo: la misma ladera con treinta años más de obra encima.
 laderaSur:{...comun,parteViva:.5,conGaraje:.55,yerba:.25,laminas:[['terraza',38],['la_zinc',26],['eternit',34]],
  acabados:{1:[['obra',5],['la_crudo',4],['panete',3]],2:[['obra',28],['la_crudo',12],['panete',22],['graniplast',9],['pintado',8],['la_liston',8],['tolete',8],['quemado',4],['pelado',4],['tableta',2]],3:[['tolete',3],['la_liston',3],['panete',2]]},
  volado:{parte:.78,min:.4,max:.75}},
 // Los barrios que se pintaron por cuadras: Juan Pablo II, El Rocío, Santa Cecilia, Buenavista.
 laderaColor:{...comun,parteViva:.9,conGaraje:.4,
  acabados:{1:[['panete',5],['obra',3],['pintado',2]],2:[['panete',34],['graniplast',12],['pintado',14],['obra',22],['tolete',8],['quemado',4],['la_crudo',6]],3:popular.acabados[3]},
  temas:{parte:.74,rombos:.3,juegos:[['#c79a45','#c48c4c','#cbb47c'],['#6f9fab','#8ab2b8','#5f9090'],['#bd835c','#c79a45','#a9645a'],['#8ea272','#76a08f','#cbb47c'],['#8d9cb8','#8ab2b8','#cfc6ae'],['#b0777a','#bd835c','#d2c9b4']],filos:['#8f5670','#e2dccd','#83483f','#467873','#b98a4c','#5d6b8e']},
  recercos:{parte:.6,colores:['#8f5670','#e2dccd','#83483f','#467873']},
  huellas:[['cemento',4],['tablon',5],['la_crudo',2]],franjas:{...comun.franjas,parte:.55}},
 // Belén, Girardot y el borde de La Perseverancia: casa obrera de teja, dos colores y madera.
 laderaPerseverancia:{...comun,parteViva:.6,conGaraje:.25,viejas:'panete',
  puertas:['la_pw1','p3','p5','la_p3','la_pw0','p4'],rejas:['la_vw','v1','la_v1','v0'],ventanales:['la_u2','la_u1','u0','la_u1'],ventanas:['la_vw','la_s3','s2'],
  obrera:{muros:['#e4dfd0','#dcd3bb','#c9ab5e','#8fb0b8','#c98a72','#a9b58a','#d8d6cc','#b98a94'],zocalos:['#c08a30','#7a3f36','#3f5f80','#4f6f54','#6a5a4c','#a2543c','#54585c']},
  bodegas:[['tolete',3],['cemento',2],['panete',2]],
  acabados:{1:[['panete',4],['la_crudo',3],['obra',2]],2:[['panete',36],['graniplast',12],['pintado',12],['tolete',12],['pelado',10],['obra',10],['la_crudo',6]],3:popular.acabados[3]},
  laminas:[['teja',34],['terraza',24],['eternit',28],['la_zinc',12]],volado:{parte:.35,min:.3,max:.5},cobertizo:.12,yerba:.2,
  andenes:[['anden',5],['la_anden',4],['tablon',2]],franjas:{...comun.franjas,parte:.12}},
 // San Cristóbal Norte y los cerros de Suba: más ladrillo, más garaje y andén de tablón.
 laderaNorte:{...comun,parteViva:.5,conGaraje:.62,yerba:.15,laminas:[['terraza',40],['eternit',36],['la_zinc',16],['teja',8]],medianeras:[['bloque',5],['la_crudo',3],['tolete',3]],
  acabados:{1:[['obra',4],['panete',3],['la_crudo',2]],2:[['tolete',26],['quemado',9],['panete',20],['graniplast',9],['pintado',10],['obra',13],['la_crudo',5],['juntaBlanca',4],['laja',3],['tableta',3]],3:popular.acabados[3]},
  puertas:['la_p3','la_p0','p0','la_p2','p3','la_p5'],garajes:['la_g2','la_g0','g0','g4','la_g1','g6'],ventanales:['la_u2','la_u0','la_u1','u0','u2'],
  vivos:['#869c63','#98ae78','#649690','#99504a','#bd9f62','#8d9fb2','#b98570'],huellas:[['tablon',6],['cemento',4]],
  volado:{parte:.8,min:.4,max:.72},calzadas:{local:[['losas',6],['la_placa',2],['asfaltoViejo',4]],principal:[['asfaltoViejo',1]]},
  andenes:[['tablon',5],['anden',5],['la_anden',2],['cemento',1]],franjas:{parte:.4,juegos:[['#a24a46','#cfccc2'],['#a24a46','#d8d4c8','#45454a'],['#c9b058','#45454a']]}}
}
