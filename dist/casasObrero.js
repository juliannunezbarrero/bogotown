// Barrio obrero consolidado: Kennedy, Timiza, Muzú, Restrepo, Quiroga, Galán, Ricaurte, Las Ferias, Tabora,
// Garcés Navas, Fontibón y Costa Azul. Casas terminadas de dos y tres pisos. Lo que las separa de Bosa:
// el antejardín cerrado con reja y visera, el ladrillo bien pegado, los ventanales de marco crema o
// negro, las cuadras de urbanizador con techo a dos aguas y los locales de avisos anchos.
import {popular,avisosDeBarrio} from './casasBase.js'
import {piezas} from './casasPiezas.js'
const {min,max,floor,round,abs,hypot,imul}=Math
const LAMINA='carpinteria'
// Semilla propia por predio: así el diseño no depende de cuántas veces se sorteó el color.
function azar(s){s=imul(s|0,0x9e3779b1)>>>0;return()=>{s=s+0x6d2b79f5|0;let t=imul(s^s>>>15,1|s);t=t+imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function pesa(v,l){let s=0;for(const [,p] of l)s+=p;s*=v;for(const [e,p] of l)if((s-=p)<0)return e;return l[0][0]}
// Lo que se ve por la puerta corresponde al aviso; el resto del tiempo está la cortina abajo.
const ADENTRO={ob_a0:'ob_t1',ob_a5:'ob_t1',ob_a1:'ob_t1',ob_a2:'ob_t2',ob_a3:'ob_t0',a7:'ob_t0',a3:'ob_t2',a11:'t1',a0:'t0',a1:'t0',a10:'t0',a6:'t0'}
const LISAS=new Set(['ob_g6','ob_g7'])

function vestir(q,{pisos,predio}){
 const O=q.B.obrero
 if(q.tipo==='bloque'||q.tipo==='bodega')return
 const R=azar(predio[0]^0x51ab),z=Array.from({length:14},R),[px,pz]=predio[3][0]
 const D=q.diseno={espejo:z[0]<.5,garaje:pesa(z[1],O.garajes),puerta:pesa(z[2],O.puertas),ventanal:pesa(z[3],O.ventanales),chica:pesa(z[4],O.chicas),reja:pesa(z[5],O.rejas),
  bajo:q.comercio?'local':pesa(z[6],O.bajos),visera:pesa(z[7],O.viseras),lona:pesa(z[8],O.lonas),arriba:pesa(z[9],O.arriba),baranda:z[10]<.55?'bob_0':'bob_1',remate:z[11],toldo:z[12],gas:z[13]}
 q.recerco=z[4]<O.marcos.parte?O.marcos.colores[floor(z[5]*O.marcos.colores.length)]:null
 // Cuadra de urbanizador: el mismo diseño en toda la manzana; los que reformaron van por su cuenta.
 const S=O.serie,M=azar(imul(floor(px/85),73856093)^imul(floor(pz/85),19349663)),hay=M()<(S?.parte??0),m=hay&&S.modelos[floor(M()*S.modelos.length)]
 if(m&&pisos===2&&!q.comercio&&R()<S.intactas){
  q.tipo=m.alto[0];q.alto=[m.alto[0],m.alto[1]??'#ffffff'];q.bajo=m.bajo?[m.bajo[0],m.bajo[1]??'#ffffff']:q.alto;q.placa=m.placa??'blanca';q.zocalo=null;q.vuelo=m.vuelo??0;q.recerco=m.recerco??null
  q.techo=m.techo??'eternit';q.lona='#ffffff';Object.assign(D,{ventanal:m.ventanal,arriba:m.arriba,hastial:true,espejo:floor(px+pz)%2===0});if(D.bajo==='comun')D.garaje=m.garaje??D.garaje
 }
 // Con el antejardín cerrado la planta alta queda a plomo; sin él, vuela sobre el andén.
 if(D.bajo==='garaje'||D.bajo==='reja'){if(z[12]<.72)q.vuelo=0}else D.visera=null
 if(pisos<2)q.vuelo=0
 if(q.techo==='teja'||q.techo==='eternit'&&pisos<4&&z[11]<O.aguas)D.hastial=true
 if(D.hastial)q.alerito=true
 q.cobertizo=false
}

function frente(c){
 const {n,q,L,A,E,P,b,T,poner,cara,losa,plano,col,vuelo,pisos,techo,antepecho,principal,andenEn,lejos:o,vecino,id,cotas:{ANDEN,PISO1,PISO},x,z,u,v}=c,D=q.diseno
 if(!D)return false
 // La culata pegada a otra casa se queda en muro liso.
 const f=P(L/2,0,.4);if(!principal&&vecino(f[0],f[2],id))return true
 const y1=ANDEN+PISO1,W=E-A,turno=floor(abs((x*u+z*v)*.37)+abs(x*v-z*u)*.05)
 if(!n){
  if(principal)poner(D.bajo==='local'?'ob_c0':D.garaje,L/2,ANDEN+andenEn(L/2),o,min(L*.72,5),2.2)
  for(let k=1;k<pisos;k++)poner(D.ventanal,(A+E)/2,y1+(k-1)*PISO+.74,vuelo+o,W*.72,1.45)
  return true
 }
 const cerca=n===2
 const surtido=[...q.B.avisos,...avisosDeBarrio],letrero=k=>surtido[floor(((turno+k*3)*.618034)%1*surtido.length)],puestos=[]
 // --- Primer piso ---
 const lista=[],local=D.bajo==='local'&&(principal||L>5)
 let libre=L-.24
 const cabe=(m,w)=>{if(libre<w+.12)return false;lista.push([m,w]);libre-=w+.12;return true}
 if(local){
  if(L>4.4)cabe(D.puerta,.92)
  const m=max(1,min(4,round(libre/2.9))),w=min(2.9,libre/m-.14)
  // Un aviso por local; a veces uno solo cubre dos persianas del mismo negocio.
  const doble=m===2&&D.toldo<.5
  for(let k=0;k<m;k++){const t=(turno*.381966+k*.618034+D.toldo)%1,e=letrero(doble?0:k);if(cabe(t<.56&&ADENTRO[e]||pesa(t,q.B.locales),w))lista.at(-1).push(e,doble)}
 }else if(!principal){if(L>9&&D.gas<.5)cabe(D.garaje,3.2);while(lista.length<3&&libre>2.4){cabe(D.reja,min(1.7,libre-.3));libre-=.9}}
 else if(D.bajo==='reja')cabe('ob_g4',min(L-.3,5.6))&&L>7.6&&cabe(D.reja,1.6)
 else if(D.bajo==='garaje'){
  const liso=LISAS.has(D.garaje);if(L>4.5)cabe(D.puerta,.92)
  cabe(D.garaje,min(liso?3.2:4.5,max(2,libre-.14)));if(libre>2)cabe(D.reja,min(1.7,libre-.3))
 }else{
  cabe(D.puerta,.92);if(libre>2.7&&D.gas<.62)cabe(LISAS.has(D.garaje)||D.garaje[0]==='g'?D.garaje:'ob_g0',min(2.9,libre-.3))
  while(libre>1.3&&lista.length<4)cabe(D.reja,min(1.7,libre-.25))
 }
 if(D.espejo)lista.reverse()
 const aire=(L-lista.reduce((a,e)=>a+e[1],0))/(lista.length+1);let s=aire,g0=L,g1=0
 for(const [m,w,aviso,doble] of lista){
  if(aviso)puestos.push([s+w/2,w,aviso,doble])
  const e=s+w/2,y=ANDEN+andenEn(e),ven=m===D.reja
  poner(m,e,ven?y+.82:y,o,w,ven?1.3:local?2.36:2.24)
  if(ven){if(cerca)losa(s-.06,s+w+.06,y+.74,.08,.08,col('#cfcac0'))}else if(m!==D.puerta){g0=min(g0,s);g1=max(g1,s+w)}
  s+=w+aire
 }
 if(cerca&&principal&&!local&&aire>.2&&D.gas<.6)poner(D.gas<.3?'m0':'m1',aire*.5,ANDEN+andenEn(aire/2)+(D.gas<.3?1.25:.2),o,min(.44,aire-.03),.4)
 // Visera del garaje: teja de barro, lámina ondulada o placa de concreto.
 if(D.visera&&principal&&g1>g0){
  const a=D.visera==='placa'?max(0,g0-.2):0,e=D.visera==='placa'?min(L,g1+.2):L,F=min(1.32,vuelo+(D.visera==='placa'?.62:.82)),y=2.56,Y=y+.33
  if(D.visera==='placa')losa(a,e,2.52,.16,F,col('#d9d5cb'))
  else{
   const m=D.visera,t=col(m==='teja'?'#f6e3d8':D.lona)
   plano(m,[P(a,y,F),P(a,Y,vuelo),P(e,Y,vuelo),P(e,y,F)],t,[a,0,a,.9,e,.9,e,0])
   if(cerca){
    b.face('solid',[P(e,y-.02,F),P(e,Y-.02,vuelo),P(a,Y-.02,vuelo),P(a,y-.02,F)],t.clone().multiplyScalar(.3))
    cara('solid',t.clone().multiply(col(m==='teja'?'#8a4a34':'#8f8c84')),a,e,y-.09,y+.012,F)
    // Canto ondulado de la teja y parales donde se apoya la visera.
    if(m==='teja'){const k=min(16,floor((e-a)/.42)),w=(e-a)/k;for(let i=0;i<k;i++){const s=a+(i+.5)*w;b.face('solid',[P(s-w*.3,y,F+.006),P(s,y+.1,F+.006),P(s+w*.3,y,F+.006)],t.clone().multiply(col('#9c563c')),[0,0,.5,1,1,0])}}
   }
  }
 }
 if(local){
  const alto=vuelo?y1-.3:2.5,F=vuelo?vuelo+.09:.12
  if(puestos[0]?.[3]){const [[a,w,e],[g]]=puestos,W=min(5,abs(g-a)+w);poner(e,(a+g)/2,alto,F,W,min(.9,W*.2))}
  else for(const [a,w,e] of puestos){const W=min(L-.1,w+min(.5,aire*.8));poner(e,a,alto,F,W,max(.52,W*.215))}
  if(cerca&&D.toldo<.42){
   const t=col(q.toldo),F=.98,y=2.34;b.face('solid',[P(.1,y-.12,F),P(.1,y+.28,.03),P(L-.1,y+.28,.03),P(L-.1,y-.12,F)],t);b.face('solid',[P(L-.1,y-.14,F),P(L-.1,y+.26,.03),P(.1,y+.26,.03),P(.1,y-.14,F)],t.clone().multiplyScalar(.45));cara('solid',t.clone().multiplyScalar(.82),.1,L-.1,y-.32,y-.12,F)
  }
  if(cerca&&pisos>1&&D.gas<.4)canto(c,'n'+turno%4,D.espejo?.4:L-.4,y1+.12,vuelo+.1,.55,1.7)
 }else if(cerca&&principal&&D.remate>.975)poner('a13',L/2,y1+.8,vuelo+.05,1.5,.36)
 // --- Plantas altas ---
 for(let k=1;k<pisos;k++){
  const y=y1+(k-1)*PISO+.74,ov=vuelo+o
  const V=(m,s,w,h=1.45,Y=y)=>{
   if(q.recerco)cara('solid',col(q.recerco),s-w/2-.13,s+w/2+.13,Y-.13,Y+h+.13,ov-(cerca?.009:.03))
   poner(m,s,Y,ov,w,h);if(cerca&&!q.recerco)losa(s-w/2-.08,s+w/2+.08,Y-.09,.09,vuelo+.09,col('#d2cdc2'))
  }
  if(D.arriba==='cinta'){const m=max(1,round((W-.5)/3.4)),g=(W-.5)/m;for(let j=0;j<m;j++)V(D.ventanal,A+.25+(j+.5)*g,g-.03,1.6);continue}
  const m=max(1,round(W/6.6)),g=W/m
  for(let j=0;j<m;j++){
   const a=A+j*g,F=s=>D.espejo?a+g-s:a+s
   if(D.arriba==='balcon'&&g>3.4&&(k===1||D.remate<.5)&&(principal||m<2)){
    const w=min(3.2,g*.62),c0=F(.4+w/2),p=.9,vw=w-p-.12
    V(D.ventanal,F(.4+p+.12+vw/2),vw);poner('p6',F(.4+p/2),y-.7,ov,p,2.12);if(g>5.2)V(D.chica,F(g-1),1.15)
    balcon(c,c0,y-.76,w+.3,vuelo,D.baranda)
   }else if(D.arriba==='par'&&g>3.6){const w=min(2.3,g*.36);V(D.ventanal,F(g*.27),w);V(D.ventanal,F(g*.73),w)}
   else if(g>4.3){const w=min(3.3,g*.5);V(D.ventanal,F(.55+w/2),w);V(D.chica,F(g-.5-g*.1),min(1.3,g*.2+.1))}
   else if(g>1.7)V(g>2.9?D.ventanal:D.chica,a+g/2,g>2.9?g*.68:min(1.3,g-.5))
  }
 }
 if(!cerca)return true
 // Acometidas de casa en casa.
 if(L>2)for(let k=0;k<2;k++){
  const y=y1+(pisos>1?PISO*.92:-.34)-k*.13-D.gas*.12,F=(pisos>1?vuelo:0)+.1,cae=.12+.1*D.toldo
  for(let j=0;j<3;j++){const h=t=>y-cae*4*t*(1-t),t0=j/3,t1=(j+1)/3,a=A+W*t0,e=A+W*t1;b.face('solid',[P(a,h(t0),F),P(a,h(t0)+.022,F),P(e,h(t1)+.022,F),P(e,h(t1),F)],col('#1c1d1f'))}
 }
 if(D.hastial||q.alerito&&q.techo!=='terraza'){
  const m=q.techo,t=col(m==='teja'?'#f2e6dc':q.lona),F=vuelo+.42,y=techo-.1,G=D.hastial&&!vuelo?0:vuelo-.5,Y=y+(F-G)*.3
  plano(m,[P(A-.03,y,F),P(A-.03,Y,G),P(E+.03,Y,G),P(E+.03,y,F)],t,[A,0,A,F-G,E,F-G,E,0])
  b.face('solid',[P(E,y-.02,F),P(E,Y-.02,G),P(A,Y-.02,G),P(A,y-.02,F)],t.clone().multiplyScalar(.34));cara('solid',t.clone().multiply(col(m==='teja'?'#8a4a34':'#85827a')),A,E,y-.09,y+.012,F)
 }
 if(q.techo==='terraza'){
  const y=techo+antepecho
  const H=min(3.2,q.lote/L*.42),adentro=s=>{const p=P(s,0,-H-.3);return vecino(p[0],p[2],-1)?.[0]===id}
  if(D.remate<.26&&L<9.5&&adentro(.3)&&adentro(L-.3)){// azotea techada con lámina sobre parales
   const F=vuelo-.15,t=col(D.lona),p=col('#55585b')
   for(const s of [A+.1,(A+E)/2,E-.1])cara('solid',p,s-.035,s+.035,y,y+2,F)
   plano('eternit',[P(A,y+1.98,F+.4),P(A,y+2.4,F-H),P(E,y+2.4,F-H),P(E,y+1.98,F+.4)],t,[A,0,A,H,E,H,E,0]);b.face('solid',[P(E,y+1.96,F+.4),P(E,y+2.38,F-H),P(A,y+2.38,F-H),P(A,y+1.96,F+.4)],t.clone().multiplyScalar(.4))
   cara('solid',t.clone().multiplyScalar(.7),A,E,y+1.88,y+1.99,F+.4)
  }else if(D.remate<.42){const m=max(1,round(W/2.6)),g=W/m;for(let j=0;j<m;j++)poner(D.baranda==='bob_1'?'b0':D.baranda,A+(j+.5)*g,y+.05,vuelo-.03,g,.82)}
 }
 return true
}
// Pieza de canto a la calle, por los dos lados.
function canto({b,P,T},m,s,y,o,w,h){
 const [a,g,e,k,,,f='']=piezas[m]
 for(const [A,E,d] of [[o,o+w,-.012],[o+w,o,.012]])b.face(LAMINA+f,[P(s+d,y,A),P(s+d,y+h,A),P(s+d,y+h,E),P(s+d,y,E)],new T.Color('#ffffff'),[e,1-g,e,1-k,a,1-k,a,1-g])
}
function balcon(c,s,y,w,vuelo,m){
 const {losa,poner,col,n,q}=c,F=vuelo+.68;losa(s-w/2,s+w/2,y-.16,.17,F,col(q.fuerte&&q.placa==='color'?q.fuerte:'#dedad0'));poner(m,s,y,F-.03,w,.92)
 if(n===2)for(const e of [s-w/2+.02,s+w/2-.02])canto(c,m,e,y,vuelo,.65,.92)
}

// Cubierta a dos aguas con la cumbrera paralela a la calle; el solar de atrás queda en lámina plana.
function casa(c){
 const {b,n,T,q,ring,principal,pisos,techo,col,plano,vecino,id,H}=c
 if(!q.diseno?.hastial||principal<0)return false
 const N=ring.length,[x,z]=ring[principal],[X,Z]=ring[(principal+1)%N],L=hypot(X-x,Z-z)||1,u=(X-x)/L,v=(Z-z)/L
 const Q=ring.map(([a,c])=>[(a-x)*u+(c-z)*v,(c-z)*u-(a-x)*v]),F=min(9,max(...Q.map(p=>p[1]))),C=F/2,pend=.3
 if(F<3)return false
 const alto=d=>d<=C?d*pend:max(0,(F-d)*pend),en=([s,d],h=alto(d))=>[x+u*s-v*d,H(techo)+h,z+v*s+u*d]
 const corta=(p,k,g)=>{const o=[];for(let i=0;i<p.length;i++){const a=p[i],e=p[(i+1)%p.length],A=(a[1]-k)*g,E=(e[1]-k)*g;if(A>=0)o.push(a);if(A*E<0){const t=A/(A-E);o.push([a[0]+(e[0]-a[0])*t,k])}}return o}
 const t=col(q.techo==='teja'?'#f2e6dc':q.lona),m=q.techo
 for(const [p,m2] of [[corta(Q,C,-1),m],[corta(corta(Q,C,1),F,-1),m],[corta(Q,F,1),'eternit']]){
  if(p.length<3)continue
  for(const f of T.ShapeUtils.triangulateShape(p.map(e=>new T.Vector2(...e)),[])){
   const g=f.map(i=>p[i]),k=(g[1][0]-g[0][0])*(g[2][1]-g[0][1])-(g[1][1]-g[0][1])*(g[2][0]-g[0][0]);if(abs(k)<1e-4)continue
   if(k>0)g.reverse();plano(m2,g.map(e=>en(e)),t,g.flat())
  }
 }
 if(!n)return true
 const muro=col(q.muro[1])
 for(let i=0;i<N;i++){
  if(i===principal)continue
  const a=Q[i],e=Q[(i+1)%N];if(abs(a[1]-e[1])<.4)continue
  const l=hypot(e[0]-a[0],e[1]-a[1]),M=[(a[0]+e[0])/2+(e[1]-a[1])/l*.35,(a[1]+e[1])/2-(e[0]-a[0])/l*.35],g=en(M,0),w=vecino(g[0],g[2],id)
  if(w&&round(w[1])>pisos)continue
  const p=[a,...[C,F].filter(k=>(a[1]-k)*(e[1]-k)<0).map(k=>[a[0]+(e[0]-a[0])*(k-a[1])/(e[1]-a[1]),k]),e];if(a[1]>e[1])p.splice(1,p.length-2,...p.slice(1,-1).reverse())
  for(let j=0;j+1<p.length;j++){const c=p[j],d=p[j+1],h=alto(c[1]),k=alto(d[1]);if(h+k<.05)continue;plano(q.muro[0],[en(c,0),en(c,h),en(d,k),en(d,0)],muro,[c[1],0,c[1],h,d[1],k,d[1],0])}
 }
 if(n===2&&q.diseno.gas<.5&&max(...Q.map(p=>p[1]))>F+2){const g=en([L*.5,F+1],0);b.rod('solid',q.diseno.gas<.3?0x24262a:0x2f62a0,g,[g[0],g[1]+1.1,g[2]],.52,.46,8)}
 return true
}

const obrero={...popular,familia:'-obrero',vestir,frente,casa,fijas:{'Calle 69B':'ob_asfalto','Calle 22J':'losas','Carrera 55':'ob_asfalto','Carrera 78F':'ob_asfalto'},viejas:'panete',
 acabados:{1:[['panete',4],['pelado',3],['ob_recocido',2],['obra',1]],
  2:[['ob_prensado',20],['ob_recocido',12],['panete',30],['graniplast',9],['pintado',8],['ob_liston',4],['tableta',4],['ob_crema',4],['ob_piedra',3],['juntaBlanca',3],['obra',1]],
  3:[['ob_prensado',6],['ob_liston',3],['panete',4],['tableta',3],['ob_placa',2]]},
 medianeras:[['ob_recocido',4],['bloque',3],['cemento',2.5],['tolete',1.5]],
 claros:['#e4dfd0','#dcd4bd','#e8e5dc','#d6c9a8','#cfc9bb','#ded6c4','#d9c69c','#e6e2d8'],
 vivos:['#c4a06a','#99a58f','#8b9ca8','#b37e6e','#c9b78a','#a06555','#9a9d9c','#c4a696'],parteViva:.27,
 pintado:['#a05c4e','#d8d3c4','#c4a56e','#959d90','#87939b','#b07467','#dcd8cc'],
 placas:[['blanca',7],['canto',1],['muro',2],['color',1]],
 volado:{parte:.62,min:.35,max:.6},alero:.5,cobertizo:0,
 laminas:[['terraza',30],['eternit',58],['zinc',6]],
 toldos:['#2e3035','#3b4d6e','#7d3f40','#45594b','#4d4759','#8d8a80'],
 locales:[['ob_c0',5],['c0',2],['ob_c1',2],['c2',1]],avisos:['a0','ob_a3','a1','a9','a4','a3','a2','a7','a8'],
 bloques:[['ob_prensado',5],['ob_recocido',3],['panete',2]],
 calzadas:{local:[['ob_asfalto',8],['losas',1]],principal:[['ob_asfalto',1]]},
 andenes:[['anden',7],['cemento',2],['tablon',1.2],['damero',.6]],
 franjas:{parte:.12,juegos:[['#a24a46','#cfccc2'],['#a24a46','#cfccc2','#4c7358'],['#c2a24a','#45454a']]},
 obrero:{
  bajos:[['garaje',52],['reja',14],['comun',34]],
  garajes:[['ob_g0',5],['ob_g1',3],['ob_g2',4],['ob_g3',3],['ob_g5',2],['ob_g7',1.5],['g0',2],['g1',2]],
  puertas:[['ob_p0',4],['ob_p1',3],['ob_p2',2],['p0',2],['p4',1]],
  ventanales:[['ob_u1',5],['ob_u0',3],['ob_u3',3],['ob_u2',2],['ob_u4',2]],chicas:[['ob_s1',4],['ob_s0',3],['s1',2]],rejas:[['ob_v1',3],['ob_v0',3],['v0',2],['v3',1]],
  viseras:[['teja',3],['eternit',4],['zinc',1],['placa',2],[null,2]],lonas:[['#f4f1e8',4],['#cfd6d4',2],['#a8584a',1.5],['#8fa9bd',1],['#b8b6ae',2]],
  arriba:[['ancha',6],['par',3],['balcon',2.4],['cinta',1]],marcos:{parte:.3,colores:['#ece8dc','#ddd0ac','#4a4c50','#8a4a3c']},aguas:.45}}
const con=(b,o,q={})=>({...b,...o,obrero:{...b.obrero,...q}})
// Kennedy, Timiza, Roma, Muzú, Venecia: cuadras enteras de la misma casa, dos pisos y techo a dos aguas.
const obKennedy=con(obrero,{},{serie:{parte:.62,intactas:.56,modelos:[
  {alto:['ob_prensado'],placa:'blanca',ventanal:'ob_u4',arriba:'ancha'},
  {alto:['panete','#e6e2d6'],bajo:['ob_prensado'],placa:'blanca',ventanal:'ob_u3',arriba:'cinta'},
  {alto:['ob_prensado'],bajo:['panete','#dcd6c6'],placa:'blanca',ventanal:'ob_u2',arriba:'ancha',garaje:'g4'},
  {alto:['ob_recocido'],placa:'muro',ventanal:'ob_u1',arriba:'par',recerco:'#ece8dc'},
  {alto:['ob_prensado'],placa:'gris',ventanal:'ob_u3',arriba:'balcon',techo:'teja'}]}})
// Restrepo, Quiroga, Ricaurte, Montes: calzado, cueros y repuestos; persianas, avisos anchos y piedra gris arriba.
const obTaller=con(obrero,{parteViva:.4,
 acabados:{...obrero.acabados,2:[['ob_placa',12],['ob_recocido',16],['ob_crema',12],['panete',32],['graniplast',9],['pintado',10],['ob_prensado',8],['tableta',4],['obra',1]],3:[['ob_placa',6],['ob_crema',2],['panete',4],['ob_prensado',3]]},
 vivos:['#c29b54','#95a38c','#778da0','#b37263','#c09ca0','#958a9f','#a06555','#6b6f75'],
 locales:[['ob_c0',5],['ob_c1',4],['ob_c2',1.6],['c2',1.4]],
 avisos:['ob_a0','ob_a2','a1','ob_a5','ob_a4','a3','ob_a1','a9','ob_a3','a0','a11'],
 andenes:[['ob_adoquin',5],['anden',5],['damero',1.2],['tablon',1],['cemento',1]],franjas:{...obrero.franjas,parte:.2}},
 {bajos:[['garaje',34],['reja',6],['comun',60]],arriba:[['cinta',4],['ancha',5],['par',4],['balcon',1.2]],ventanales:[['ob_u3',5],['ob_u1',5],['ob_u0',2],['u2',2]],aguas:.35})
// Las Ferias, La Estrada, Bellavista: tolete recocido, marcos crema, piso alto volado y sardinel rojo y blanco.
const obFerias=con(obrero,{volado:{parte:.88,min:.4,max:.7},
 acabados:{...obrero.acabados,2:[['ob_recocido',46],['quemado',8],['ob_prensado',12],['panete',18],['pintado',9],['ob_crema',4],['tableta',4],['laja',3],['ob_piedra',3],['obra',2]]},
 vivos:['#8aa9a8','#a05a50','#c4a56e','#99a58f','#8b9ca8','#bd8a6e'],parteViva:.36,
 andenes:[['anden',5],['tablon',4],['damero',1],['cemento',2]],franjas:{parte:.7,juegos:[['#a24a46','#cfccc2'],['#a24a46','#cfccc2'],['#a24a46','#cfccc2','#4c7358']]},
 avisos:['a0','ob_a2','a8','a9','ob_a6','a1','ob_a3','a5']},
 {bajos:[['garaje',34],['comun',66]],garajes:[['ob_g7',6],['ob_g0',2],['g0',2],['ob_g1',2],['g3',1]],viseras:[['zinc',2],['eternit',2],['placa',2],[null,5]],
  ventanales:[['ob_u0',7],['ob_u1',2],['ob_u3',2]],chicas:[['ob_s0',5],['ob_s1',1]],puertas:[['ob_p2',4],['ob_p0',2],['p0',2]],rejas:[['ob_v0',5],['v0',2]],marcos:{parte:.55,colores:['#e6dcbc','#ece8dc','#ece8dc']},arriba:[['ancha',6],['par',3],['balcon',3]]})
// Santa Helenita, Tabora, Villa Luz, Costa Azul: antejardín cerrado, visera de teja o lámina y portón a todo el ancho.
const obAntejardin=con(obrero,{parteViva:.3,
 acabados:{...obrero.acabados,2:[['panete',34],['ob_prensado',22],['ob_piedra',7],['graniplast',8],['ob_liston',7],['ob_recocido',8],['pintado',5],['tableta',3],['ob_crema',3]]},
 vivos:['#c39e58','#ad6554','#9aa8b4','#99a58f','#c9b78a','#5d6470']},
 {bajos:[['garaje',66],['reja',24],['comun',10]],viseras:[['teja',6],['eternit',4],['placa',1.5],[null,1]],garajes:[['ob_g0',5],['ob_g1',4],['ob_g2',5],['ob_g3',5],['ob_g5',2],['g1',1]],ventanales:[['ob_u1',7],['ob_u4',2],['ob_u0',2],['ob_u3',2]],aguas:.6,
  serie:{parte:.3,intactas:.5,modelos:[{alto:['ob_prensado'],placa:'muro',ventanal:'ob_u1',arriba:'ancha'},{alto:['panete','#e2ddd0'],placa:'blanca',ventanal:'ob_u1',arriba:'ancha',techo:'teja'},{alto:['ob_piedra'],placa:'blanca',ventanal:'ob_u0',arriba:'ancha'}]}})
// Garcés Navas, Villas de Granada, Los Ángeles: casas de tres metros a seis, tres pisos, colores vivos,
// enchape de listón, óvalos en la puerta y ventana azul.
const obGranada=con(obrero,{parteViva:.62,
 acabados:{...obrero.acabados,2:[['panete',44],['ob_liston',14],['graniplast',12],['ob_prensado',10],['pintado',5],['tableta',3],['juntaBlanca',4],['mosaico',3],['ob_recocido',4],['obra',2]]},
 vivos:['#6580a4','#c2954e','#9b91ae','#8fa27a','#b3bdc8','#a4584e','#7d999d','#8f9298','#cdb77e'],
 laminas:[['terraza',52],['eternit',36],['zinc',6]],volado:{parte:.86,min:.35,max:.6},placas:[['blanca',5],['muro',3],['color',2]],
 avisos:['a9','a0','a11','a1','a12','a4','a2','a6','a10','a5']},
 {bajos:[['garaje',26],['reja',5],['comun',69]],garajes:[['ob_g6',7],['ob_g0',3],['g5',2],['g0',2],['ob_g5',1.5]],puertas:[['ob_p0',5],['p0',3],['p1',2],['ob_p1',1]],viseras:[['eternit',4],['placa',2],[null,4]],
  ventanales:[['ob_u4',5],['u4',4],['ob_u1',3],['u1',3],['ob_u3',1]],chicas:[['s3',3],['s1',3],['ob_s1',3]],rejas:[['v0',4],['v3',3],['ob_v1',1]],marcos:{parte:.42,colores:['#2f4f86','#ece8dc','#ece8dc','#3c3e44','#a8433c']},arriba:[['ancha',6],['par',4],['balcon',1.6]],aguas:.2})
// Fontibón, Versalles, Belén: pueblo viejo; ladrillo crema, casas de un piso con alero de lámina, reja negra y placas de concreto en la calzada.
const obFontibon=con(obrero,{parteViva:.36,
 acabados:{...obrero.acabados,2:[['ob_crema',15],['panete',36],['ob_recocido',14],['pintado',9],['graniplast',8],['ob_liston',6],['ob_prensado',7],['obra',4]]},
 vivos:['#bd954e','#8892a4','#9e5c52','#99a58f','#bfa878','#8a9e9f'],medianeras:[['bloque',5],['ob_recocido',3],['cemento',2]],
 laminas:[['terraza',28],['eternit',48],['zinc',16]],
 calzadas:{local:[['losas',6],['ob_asfalto',4]],principal:[['ob_asfalto',1]]},andenes:[['anden',6],['cemento',4],['tablon',1.6]],
 avisos:['ob_a6','a8','a1','a0','a3','a9','a10','ob_a2']},
 {bajos:[['garaje',58],['reja',6],['comun',36]],garajes:[['ob_g2',5],['ob_g3',2],['ob_g0',3],['g0',2],['g3',2],['ob_g1',2]],viseras:[['zinc',4],['eternit',5],['teja',1.5],[null,2]],ventanales:[['ob_u0',4],['ob_u1',4],['ob_u3',3],['ob_u2',1]],aguas:.4})
// Villa del Río: casas de urbanizador de los ochenta y noventa, hoy todas reformadas. Portón o reja a ras de calle donde estuvo el
// antejardín, tejadillo de barro encima, enchape de listón o piedra, colores vivos entre casas claras y calzada de placas de concreto.
const obVillaRio=con(obrero,{parteViva:.54,viejas:'graniplast',fijas:{'Calle 55A Sur':'ob_asfalto'},
 acabados:{...obrero.acabados,2:[['panete',34],['ob_liston',17],['graniplast',12],['ob_crema',7],['ob_prensado',9],['pintado',6],['laja',5],['tableta',4],['ob_piedra',3],['juntaBlanca',3]]},
 vivos:['#c79a45','#b8674f','#6f9a72','#7f97ab','#a35a52','#c98f6a','#4f7358','#9b7f92','#8a9298'],
 volado:{parte:.4,min:.3,max:.5},laminas:[['terraza',46],['eternit',44],['zinc',6]],
 calzadas:{local:[['losas',1]],principal:[['ob_asfalto',1]]},andenes:[['cemento',6],['anden',4],['tablon',1.2],['damero',.5]],
 franjas:{...obrero.franjas,parte:.06}},
 {bajos:[['garaje',58],['reja',30],['comun',12]],
  garajes:[['ob_g0',6],['ob_g1',4],['ob_g3',4],['ob_g2',2.5],['g1',2],['g0',1.5],['ob_g5',.7]],
  viseras:[['teja',9],['eternit',2.5],['placa',1.2],[null,2]],
  ventanales:[['ob_u4',4],['ob_u1',4],['ob_u3',3],['ob_u0',2],['ob_u2',1]],arriba:[['ancha',6],['par',3],['cinta',2],['balcon',1]],
  marcos:{parte:.22,colores:['#ece8dc','#ece8dc','#4a4c50']},aguas:.28,
  serie:{parte:.3,intactas:.3,modelos:[
   {alto:['ob_liston'],placa:'blanca',ventanal:'ob_u4',arriba:'ancha'},
   {alto:['panete','#e6e2d6'],bajo:['ob_liston'],placa:'blanca',ventanal:'ob_u1',arriba:'ancha'},
   {alto:['ob_prensado'],placa:'blanca',ventanal:'ob_u3',arriba:'par',techo:'teja'}]}})
export const recetas={obKennedy,obVillaRio,obTaller,obFerias,obAntejardin,obGranada,obFontibon}
