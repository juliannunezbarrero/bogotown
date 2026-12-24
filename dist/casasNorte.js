// Recetas de norte: bodegas y talleres de Puente Aranda y Paloquemao, el comercio popular de Prado
// Veraniego, las casas de ladrillo de Ciudad Jardín y las de antejardín de Niza. Ver source/casas/README.md.
import {popular} from './casasBase.js'
import {pieles} from './casasPieles.js'
const {min,max,floor,round,hypot,abs,sin,PI}=Math
const FAM='-norte',L4=[0,0,0,1,1,1,1,0]
const azarDe=k=>{let s=Math.imul(k|0,0x9e3779b1)>>>0;return()=>{s=s+0x6d2b79f5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const toma=(r,l)=>l[floor(r()*l.length)]
const peso=(r,l)=>{let s=0;for(const [,p] of l)s+=p;s*=r();for(const [v,p] of l)if((s-=p)<0)return v;return l[0][0]}
const gris='#dcd6ca'
const dentro=(R,x,z)=>{let s=false;for(let i=0,j=R.length-1;i<R.length;j=i++){const [a,c]=R[i],[e,g]=R[j];if((c>z)!==(g>z)&&x<(e-a)*(z-c)/(g-c)+a)s=!s}return s}
const largoMayor=ring=>{let m=0;for(let i=0;i<ring.length;i++){const [x,z]=ring[i],[X,Z]=ring[(i+1)%ring.length];m=max(m,hypot(X-x,Z-z))}return m}
// La piel cabe unas 29 veces a lo largo de un muro; en lados más largos se pasa a una de paño más grande.
const holgado=f=>(q,a)=>{f(q,a);const l=largoMayor(a.predio[3]);for(const k of ['alto','bajo','muro'])if(l>pieles[q[k][0]][1]*28)q[k]=l<84&&/ladrillo|tolete|tableta|quemado/.test(q[k][0])?['no_fabrica',q[k][1]]:['panete',/^#f/.test(q[k][1])?'#c9b7a4':q[k][1]]}
// Medio plano a·c >= k (o <= k con signo -1): corta el polígono para sentar cada agua del techo.
function cortar(R,k,signo){
 const o=[]
 for(let i=0,j=R.length-1;i<R.length;j=i++){
  const A=R[j],B=R[i],a=(A[0]-k)*signo,b=(B[0]-k)*signo
  if(a<0!==b<0){const t=a/(a-b);o.push([k,A[1]+(B[1]-A[1])*t])}
  if(b>=0)o.push(B)
 }
 return o
}
// Aguas de la cubierta como tramos [desde, alto, hasta, alto] sobre el eje que cruza las cumbreras.
function aguas(tipo,a,e,alto,vanos){
 const w=(e-a)/vanos,o=[]
 for(let k=0;k<vanos;k++){
  const x=a+k*w
  if(tipo==='sierra')o.push([x,0,x+w,alto])
  else if(tipo==='arco')for(let j=0;j<5;j++)o.push([x+w*j/5,alto*sin(PI*j/5),x+w*(j+1)/5,alto*sin(PI*(j+1)/5)])
  else if(tipo==='una')o.push([x,alto,x+w,0])
  else o.push([x,0,x+w/2,alto],[x+w/2,alto,x+w,0])
 }
 return o
}
// Cubierta de verdad, con pendiente: suben los muros hasta el techo y los dientes de sierra llevan vidrio.
// base(i) es la altura hasta donde ya hay muro en el lado i.
function tejado({b,n,T,ring,principal,H,plano,col},{tipo,eje,alto,vano,piel,tinte,y0,base,muro,vidrio,remate}){
 const N=ring.length,p=max(0,principal),[ox,oz]=ring[p],[ex,ez]=ring[(p+1)%N],l=hypot(ex-ox,ez-oz)||1,u=(ex-ox)/l,v=(ez-oz)/l
 // a cruza las cumbreras y c va a lo largo; fondo es hacia adentro del predio.
 const de=eje==='frente'?(x,z)=>[(x-ox)*u+(z-oz)*v,-(x-ox)*v+(z-oz)*u]:(x,z)=>[-(x-ox)*v+(z-oz)*u,-(x-ox)*u-(z-oz)*v]
 const a_=eje==='frente'?(a,c)=>[ox+u*a-v*c,oz+v*a+u*c]:(a,c)=>[ox-v*a-u*c,oz+u*a-v*c]
 const R=ring.map(([x,z])=>de(x,z));let A=1e9,E=-1e9;for(const [a] of R){A=min(A,a);E=max(E,a)}
 const m=min(9,max(1,round((E-A)/vano))),S=aguas(tipo,A,E,alto,m),c=col(tinte)
 for(const [s,h,e,g] of S){
  let q=cortar(cortar(R,s,1),e,-1);q=q.filter((k,i)=>{const w=q[(i+1)%q.length];return hypot(k[0]-w[0],k[1]-w[1])>.03});if(q.length<3)continue
  for(const t of T.ShapeUtils.triangulateShape(q.map(k=>new T.Vector2(k[0],k[1])),[])){
   const f=t.map(i=>q[i]),area=(f[1][0]-f[0][0])*(f[2][1]-f[0][1])-(f[1][1]-f[0][1])*(f[2][0]-f[0][0]);if(abs(area)<.02)continue
   if(area>0)f.reverse()
   plano(piel,f.map(([a,k])=>{const [x,z]=a_(a,k);return [x,H(y0+h+(g-h)*(a-s)/(e-s)),z]}),c,f.flatMap(([a,k])=>[k,a-A]))
  }
  if(tipo!=='sierra')continue
  // El salto del diente: una franja de vidrio por cada tramo de la nave que cruza.
  const x=[];for(let i=0,j=N-1;i<N;j=i++){const B=R[j],D=R[i],k=e-.02;if(B[0]<k!==D[0]<k)x.push(B[1]+(D[1]-B[1])*(k-B[0])/(D[0]-B[0]))}
  x.sort((i,j)=>i-j)
  for(let i=0;i+1<x.length;i+=2){const F=(k,y)=>{const [X,Z]=a_(e-.01,k);return [X,H(y),Z]},w=x[i+1]-x[i];if(w>.6)plano(vidrio,[F(x[i],y0+.1),F(x[i],y0+g-.08),F(x[i+1],y0+g-.08),F(x[i+1],y0+.1)],col('#ffffff'),[0,0,0,1.5,w,1.5,w,0])}
 }
 const alturaEn=a=>{for(const [s,h,e,g] of S)if(a>=s-.001&&a<=e+.001)return h+(g-h)*(a-s)/(e-s);return 0}
 for(let i=0;i<N;i++){
  const B=R[i],D=R[(i+1)%N],[x,z]=ring[i],[X,Z]=ring[(i+1)%N],L=hypot(X-x,Z-z);if(L<.08)continue
  const y=base(i),da=D[0]-B[0],cortes=[0,1],[mat,color]=muro(i)
  if(abs(da)>.3)for(const [s,,e] of S)for(const k of [s,e]){const t=(k-B[0])/da;if(t>.002&&t<.998)cortes.push(t)}
  cortes.sort((a,c)=>a-c)
  const dentroA=B[0]+da/2
  for(let k=0;k+1<cortes.length;k++){
   const t=cortes[k],w=cortes[k+1];if(w-t<.003)continue
   const e=(w-t)*.004,h0=abs(da)>.3?alturaEn(B[0]+da*(t+e)):alturaEn(min(E-.02,max(A+.02,dentroA))),h1=abs(da)>.3?alturaEn(B[0]+da*(w-e)):h0
   if(y0+max(h0,h1)<y+.03)continue
   const P=(f,q)=>[x+(X-x)*f,H(q),z+(Z-z)*f],s0=L*t,s1=L*w
   plano(mat,[P(t,y),P(t,y0+h0),P(w,y0+h1),P(w,y)],color,[-s0,y,-s0,y0+h0,-s1,y0+h1,-s1,y])
   // Viga de concreto que sigue la pendiente del hastial.
   if(remate?.(i)&&h0+h1>.1){const o=.05,G=(f,q)=>[x+(X-x)*f+(Z-z)/L*o,H(q),z+(Z-z)*f-(X-x)/L*o];plano('cemento',[G(t,y0+h0-.26),G(t,y0+h0+.05),G(w,y0+h1+.05),G(w,y0+h1-.26)],col('#d6d0c4'),[s0,0,s0,.3,s1,.3,s1,0])}
  }
 }
}
// --- Bodegas ---------------------------------------------------------------------------------------
const pinturas=['#b4b7b7','#a3adb1','#c6bda6','#d3cec2','#939b9b','#b0b3a0','#bfa88b','#93a0a8','#dad7ce','#c9c4b6','#b0958a']
const laminas=['#7d9a86','#9aa4a8','#b9bcb8','#7b94ab','#c4beac','#a35d4c','#cfd1cd']
const portones=['no_m0','no_m1','no_m2','no_m3','no_m5','no_m6','no_m1','no_m4','no_m5'],avisosBodega=['no_a0','no_a1','no_a2','no_a3','no_a4','no_a5','no_a6','no_a7','no_a8','no_a9'],grafitis=['bno_g0','bno_g3','bq0','bno_g3','bno_g1','bq2','bno_g3','bno_g2','bq1','bca_q0','bca_q2','bca_q4','bca_q5','bca_q7']
// Lote grande y bajo, o taller mediano: nave. Una planta de Catastro en una bodega mide entre 4 y 7 m.
function vestirBodega(q,{r,pisos,lote,predio}){
 const z=azarDe(predio[0]^0x51a7),taller=lote<=420
 if(q.tipo==='bloque'){q.cinta={banda:toma(z,['#d9d2c2','#cfc9bd','#b9bdbd','#c9b79a']),muro:z()<.55?'no_fabrica':'panete'};q.muro=[q.cinta.muro==='panete'?'panete':'cemento',q.muro[1]];return}
 if(taller&&(pisos>2||z()>(pisos<2?lote>85?.85:.45:lote>150?.5:.2)))return
 const largo=largoMayor(predio[3]),clase=peso(z,[['ladrillo',52],['pintada',25],['lamina',16],['gris',7]])
 // Más de 80 m de lado no caben en la piel de ladrillo: pañete, que se repite cada 4 m.
 const m=largo>80?'panete':clase==='ladrillo'?'no_fabrica':clase==='pintada'?(z()<.42?'no_bloque':'panete'):clase==='gris'?'cemento':z()<.72?'no_fabrica':'no_bloque',c=m==='no_fabrica'?toma(z,['#ffffff','#f0e2d6','#e6d6cc','#fff0e2']):m==='cemento'?'#ffffff':toma(z,pinturas)
 q.tipo='bodega';q.alto=q.bajo=[m,c];q.muro=largo>80?['panete','#b9b4a8']:z()<.5?[m,c]:['cemento','#ffffff'];q.vuelo=0;q.zocalo=null;q.recerco=null;q.cobertizo=false;q.techo='no_cubierta';q.alerito=true;q.placa='gris';q.lona='#ffffff'
 q.sucio=.56+z()*.18
 const suelo=2.88+(pisos-1)*2.5,h=pisos<2?(taller?3.7+z()*1.1:4.7+min(1.5,lote/1400)+z()*1.3):pisos<3?6+z()*1.4:suelo+.5+z()*.6
 const forma=taller?peso(z,[['aguas',5],['una',4],['lado',3]]):peso(z,[['sierra',30],['aguas',34],['lado',18],['arco',14]])
 q.nave={ring:predio[3],clase,h:max(h,suelo+.35),lamina:clase==='lamina'?toma(z,laminas):null,pinta:toma(z,laminas),taller,forma,vano:forma==='sierra'?5.5+z()*2.5:forma==='arco'?13+z()*5:14+z()*6,monte:forma==='sierra'?1.5+z()*.35:taller?.9:1.3+z()*.6,teja:peso(z,[['no_cubierta',6],['eternit',4],['zinc',2]]),tinte:toma(z,['#ffffff','#e8e6e0','#dfe4e6','#f2ece2']),oficina:!taller&&z()<.42,ofi:toma(z,[['panete','#e2ddd0'],['laja','#ffffff'],['tableta','#ffffff'],['panete','#8fa3b0'],['no_bloque','#d8d3c6']]),viga:z()<.7}
}
function cintas(ctx){// bloque bajo de oficinas o apartamentos: franjas de ventana entre bandas de concreto
 const {n,L,q,cara,poner,losa,col,lejos,andenEn,pisos,techo,principal,i}=ctx,{muro,banda}=q.cinta,z=azarDe(q.semilla*7+i),o=lejos,k0=.14,m=max(1,round(L/3.4)),g=L/m
 for(let k=0;k<pisos;k++){
  const y=k?k0+2.72+(k-1)*2.5+.78:k0+andenEn(L/2)+.95
  if(k&&n)cara('panete',col(banda),0,L,y-.95,y-.62,.03)
  if(!n){if(k)poner('no_w1',L/2,y,o,L*.88,1.4);continue}
  for(let j=0;j<m;j++){const s=(j+.5)*g;if(!k&&principal&&j===floor(m/2)){poner(q.B.portal??'no_d1',s,k0+andenEn(s),o,min(2.2,g-.3),2.35);continue}
   if(!k&&principal&&j%3===0&&g>2.9){poner(q.B.portal?'no_g1':'no_m1',s,k0+andenEn(s),o,min(2.9,g-.2),2.25);continue}
   poner(q.B.portal&&(j+k)%2?'no_h1':'no_w1',s,y,o,min(3,g-.35),1.35)}
 }
 if(n===2)losa(0,L,techo-.12,.3,.08,col(banda));z();return true
}
function frenteBodega(ctx){
 const {b,n,L,q,i,cara,poner,losa,plano,col,P,lejos,andenEn,techo,pisos,principal}=ctx
 if(q.cinta)return cintas(ctx)
 if(!q.nave)return
 const N=q.nave,H=N.h,Y=.16,z=azarDe(Math.imul(q.semilla,31)+i*977),o=lejos,c=col(q.alto[1]),conc=col('#d6d0c4')
 // De techo (altura de Catastro) al alero de la nave. Si pasa de 54 m la piel de 2 m se sale de su capa.
 cara(N.lamina?'no_lamina':q.alto[0],N.lamina?col(N.lamina):c,0,L,techo,H,N.lamina?.05:0)
 if(n&&N.viga){cara('cemento',conc,0,L,techo-.16,techo+.14,.056);if(!N.lamina)cara('cemento',conc,0,L,H-.28,H+.02,.03)}
 const ofi=N.oficina&&principal&&L>15?min(9.5,L*.4):0,lado=z()<.5,a0=ofi&&lado?ofi:0,a1=ofi&&!lado?L-ofi:L,W=a1-a0,m=max(1,round(W/5.8)),g=W/m
 if(n===2&&W>5)for(let j=0;j<=m;j++){const s=min(a1-.17,max(a0+.17,a0+j*g));cara('cemento',conc,s-.17,s+.17,0,N.lamina?techo:H,.045)}
 // Portones: al menos uno en el frente principal y, en frentes largos, uno cada tres vanos.
 const M=min(4.3,H-.75),porton=toma(z,portones),turno=(q.semilla>>>0)*2;let dibujo=0
 const cual=principal?floor(z()*m):-1,ventanaAlta=z()<.8,baja=z()<.5,tipoAlta=peso(z,[['no_w0',6],['no_vidrio',3],['no_w1',2]])
 const y1=H-1.65,altaCabe=H>4.9&&ventanaAlta
 if(!n){if(principal){const s=a0+(cual+.5)*g;poner(porton,s,Y+andenEn(s),o,min(4.6,g-.5),M)}if(altaCabe)poner(tipoAlta==='no_vidrio'?'no_w0':tipoAlta,(a0+a1)/2,y1,o+.05,W*.86,1.2)}
 else for(let j=0;j<m;j++){
  const s=a0+(j+.5)*g,y=Y+andenEn(s),t=z(),u=z(),f=z(),hay=j===cual||principal&&t<.3||!principal&&t<.07,w=min(4.8,g-.6)
  if(hay&&g>2.6){
   const p=u<.7?porton:toma(z,portones);if(u<.7)z()
   poner(p,s,y,o,w,M)
   if(n===2){cara('cemento',conc,s-w/2-.12,s+w/2+.12,y+M,min(H-.05,y+M+.24),.06)
    if(f<.34){const e=1.15,Q=[P(s-w/2-.3,y+M+.34,.03),P(s-w/2-.3,y+M+.06,e),P(s+w/2+.3,y+M+.06,e),P(s+w/2+.3,y+M+.34,.03)];plano('no_lamina',[Q[1],Q[0],Q[3],Q[2]],col(N.pinta),[0,0,0,e,w,e,w,0]);b.face('solid',Q.map(([x,k,v])=>[x,k-.02,v]),col('#5d5f5e'),L4)}
    if(g-w>1.5)poner('no_d0',s-w/2-.62,y,o,.9,2.1);else if(f>.6)poner('no_x1',s+w/2+.02,y+1.7,o+.05,1,.55)}
  }else{
   if(altaCabe&&M>0)tipoAlta==='no_vidrio'?cara('no_vidrio',col('#ffffff'),s-g/2+.42,s+g/2-.42,y1,y1+1.2,o+.04):poner(tipoAlta,s,y1,o+.05,min(5,g-.8),1.2)
   if(n===2&&altaCabe)losa(s-g/2+.35,s+g/2-.35,y1-.1,.1,.13,conc,'cemento')
   // Bajo la ventana: segunda fila de oficinas, calados o muro ciego con grafiti.
   if(pisos>1&&baja){poner(u<.6?'no_w1':'no_w2',s,y+1.05,o,min(3.6,g-1),1.15)}
   else if(n===2&&u<.24)poner('no_w3',s,y+2.1,o,min(3.4,g-1),.5)
   else if(n===2&&u<.36)poner('no_x0',s,y+1.9,o,.9,.9)
   if(n===2&&!(pisos>1&&baja)&&f<(principal?.26:.42)&&dibujo<2){poner(grafitis[(turno+(dibujo++,q.pintas=(q.pintas??0)+1))%14],s,y+.18,o+.012,min(5.4,g-.3),u<.24?1.75:min(2,H-2.6))}
  }
 }
 if(principal&&n&&W>5&&z()<.62){const w=min(6.2,W*.62);poner(avisosBodega[(q.semilla>>>0)%10],a0+(cual+.5)*g<a0+w/2?a0+w/2+.2:min(a1-w/2-.2,a0+(cual+.5)*g),min(H-1.12,Y+M+.32),o+.12,w,w*.2)}
 if(ofi)oficinas(ctx,N,lado?0:L-ofi,lado?ofi:L,z)
 return true
}
function oficinas({b,n,cara,poner,losa,plano,col,P,lejos,andenEn,q,pisos},N,a,e,z){
 const [m,t]=N.ofi,c=col(t),o=.32,h=max(N.h+.9,6.6),w=e-a,cabe=f=>[a+.2,(a+e)/2,e-.2].every(s=>{const [x,,z]=P(s,0,-f);return dentro(N.ring,x,z)}),F=[5.5,3.5,1.8].find(cabe)??.1,pi=floor((h-.9)/2.75),uso=z()<.5?'no_w1':'no_h1'
 cara(m,c,a,e,-.4,h,o)
 for(const [s,x,y] of [[a,-F,o],[e,o,-F]])plano(m,[P(s,-.4,x),P(s,h,x),P(s,h,y),P(s,-.4,y)],c,[x,0,x,h,y,h,y,0])
 plano('plancha',[P(a,h-.3,o),P(a,h-.3,-F),P(e,h-.3,-F),P(e,h-.3,o)],col(gris),[a,0,a,F,e,F,e,0]);plano(m,[P(e,N.h-1,-F),P(e,h,-F),P(a,h,-F),P(a,N.h-1,-F)],c,[0,0,0,3,w,3,w,0])
 if(!n){poner('no_w1',(a+e)/2,h-2,o+lejos,w*.9,1.3);return}
 for(let k=0;k<pi;k++){
  const y=k?.16+k*2.75+.95:.16+andenEn((a+e)/2)
  if(k){poner(uso,(a+e)/2,y,o+lejos,w-.5,1.35);if(n===2){losa(a,e,y-.98,.14,o+.06,col('#cfc9bc'))}}
  else{poner('no_d1',a+w*.3,y,o+lejos,1.8,2.35);poner(uso,a+w*.72,y+.9,o+lejos,w*.42,1.35)}
 }
 if(n===2)losa(a-.05,e+.05,h-.02,.1,o+.07,col('#cfc9bc'))
}
function casaBodega(ctx){
 const {n,q,ring,frentes,techo,plano,H,b,col,altura,piso}=ctx,N=q.nave;if(!N)return false
 const lar=i=>{const [x,z]=ring[i],[X,Z]=ring[(i+1)%ring.length];return hypot(X-x,Z-z)},hecho=i=>frentes.includes(i)&&lar(i)>=(n?1.5:3)
 const m=[q.muro[0],col(q.muro[1])],f=[N.lamina?'no_lamina':q.alto[0],col(N.lamina??q.alto[1])]
 tejado(ctx,{tipo:N.forma==='lado'?'aguas':N.forma,eje:N.forma==='lado'||N.forma==='una'?'fondo':'frente',alto:N.monte,vano:N.vano,piel:N.teja,tinte:N.tinte,y0:N.h,base:i=>hecho(i)?N.h:techo,muro:i=>hecho(i)?f:m,vidrio:'no_vidrio',remate:n===2&&!N.lamina?hecho:null})
 if(n===2&&!N.taller){// extractores eólicos en la cumbrera
  let x=0,z=0;for(const p of ring){x+=p[0];z+=p[1]}x/=ring.length;z/=ring.length;const y=H(N.h+N.monte*.8);b.rod('solid',0xa9adac,[x,y-.6,z],[x,y+.55,z],.2,.2,6);b.rod('solid',0xc3c6c4,[x,y+.55,z],[x,y+1,z],.36,.22,7)
 }
 return true
}
const industria={...popular,familia:FAM,parteViva:.34,fijas:{},
 acabados:{1:[['no_bloque',4],['panete',4],['pelado',3],['obra',2]],2:[['panete',22],['no_bloque',9],['no_fabrica',26],['pintado',14],['graniplast',8],['quemado',6],['tableta',5],['pelado',4],['laja',3]],3:[['no_fabrica',5],['tableta',3],['laja',2],['panete',3],['graniplast',2]]},
 claros:['#c9c2ae','#d6d1c3','#bfc3c2','#c6b896','#aeb3b2','#d9d6cc','#b9a98c'],vivos:['#97a3a9','#a77560','#b8a06c','#8b988e','#9ba7a3','#a06a5c','#8795a0'],
 pintado:['#a9705c','#b0a184','#97989a','#8b9a9c','#cfc9ba','#9aa18e','#9c6c5e','#d3cdbd'],toldos:['#8f4a40','#5f7488','#657a66','#c9c4b4','#a98a5a'],
 medianeras:[['cemento',4],['no_bloque',3],['no_fabrica',3]],
 puertas:['no_d0','p4','p6','no_d0','p0'],garajes:['g3','no_m5','no_m0','g5','no_m3','c0','no_m6'],rejas:['no_w2','v0','no_w0'],ventanales:['no_w1','no_w0','u2','no_w1','u0'],ventanas:['s2','s1','no_w1'],
 locales:[['c0',5],['c2',3],['c1',2],['c3',1],['no_m1',3],['t0',1]],avisos:['no_a4','no_a1','a3','no_a2','no_a0','a7','no_a6','no_a9','no_a3'],
 placas:[['blanca',2],['muro',4],['canto',2],['color',1]],recercos:{...popular.recercos,parte:.12},volado:{parte:.55,min:.3,max:.6},alero:.4,cobertizo:.1,laminas:[['terraza',34],['eternit',44],['zinc',22]],
 calzadas:{local:[['no_asfalto',8],['losas',2],['asfaltoViejo',1]],principal:[['no_asfalto',4],['asfaltoViejo',1]]},
 andenes:[['no_anden',6],['cemento',3],['anden',2]],franjas:null,
 vestir:holgado(vestirBodega),frente:frenteBodega,casa:casaBodega}
// --- Casas -----------------------------------------------------------------------------------------
// Calado de arcilla en la baranda: la terraza de Ciudad Jardín y Prado Veraniego.
function calado({n,E,A,poner,techo,antepecho,vuelo,q}){
 if(!n||!q.calado)return
 const m=max(1,round((E-A)/2.7)),g=(E-A)/m;for(let j=0;j<m;j++)poner('bno_c',A+(j+.5)*g,techo+antepecho+.06,vuelo-.03,g,.78)
}
const conCalado=(q,z)=>{q.techo='plancha';q.alerito=false;q.cobertizo=false;q.lona='#ffffff';q.calado=true}
const cintasDe=(q,z)=>{q.cinta={banda:toma(z,['#e2ddd0','#d8d0be','#ddd8cd']),muro:'no_ladrillo'};q.alto=q.bajo=z()<.7?['no_ladrillo',toma(z,['#ffffff','#f4e6da','#ead8cc'])]:['panete','#dcd5c4'];q.muro=q.alto}
function vestirPrado(q,{pisos,predio}){
 const z=azarDe(predio[0]^0x2b1d);if(q.tipo==='bloque')return cintasDe(q,z)
 if(q.tipo==='bodega')return vestirBodega(q,{pisos,predio,lote:q.lote||500})
 if(pisos>1&&q.techo==='terraza'&&q.tipo!=='obra'&&z()<.45)conCalado(q,z)
}
const frenteCasa=ctx=>{if(ctx.q.cinta)return cintas(ctx);if(ctx.q.nave)return frenteBodega(ctx);calado(ctx)}
const prado={...popular,familia:FAM,parteViva:.24,fijas:{},portal:'no_p0',
 acabados:{1:[['obra',4],['panete',4],['pelado',2]],2:[['no_ladrillo',30],['panete',24],['graniplast',12],['tolete',8],['tableta',7],['pintado',6],['laja',5],['quemado',3],['mosaico',2]],3:[['no_ladrillo',5],['tableta',3],['laja',2],['panete',3]]},
 claros:['#cdb27c','#d8cfb6','#dedacd','#c9bda0','#c7c3b8','#d9c79c','#e0dbcc'],vivos:['#c79a56','#a8b08a','#8aa0ac','#c08468','#b98f86'],
 medianeras:[['no_ladrillo',4],['bloque',3],['cemento',2]],
 puertas:['p0','p4','p6','p0','no_p0','p5'],garajes:['g3','g6','no_g0','g5','g0','g1'],rejas:['v0','v1','v0','v3'],ventanales:['u0','u2','u1','no_h1','u0','no_w1'],ventanas:['s0','s2','s1'],
 locales:[['t0',4],['t1',4],['c0',3],['c2',2],['c1',1]],recercos:{...popular.recercos,parte:.12},placas:[['blanca',6],['canto',1],['muro',3],['color',1]],volado:{parte:.8,min:.4,max:.7},toldos:['#97584c','#6b8090','#6f8470','#cfc9ba','#b0966a'],
 laminas:[['terraza',52],['eternit',38],['zinc',10]],
 calzadas:{local:[['asfaltoViejo',6],['losas',4],['adoquin',1]],principal:[['asfaltoViejo',2],['losas',1]]},andenes:[['anden',5],['tablon',2],['cemento',2],['baldosa',.6]],franjas:null,
 vestir:holgado(vestirPrado),frente:frenteCasa,casa:casaBodega}
// Ciudad Jardín, Canódromo y San José del Prado: hilera de ladrillo con portón café y calado en la terraza.
const jardin={...prado,medianeras:[['no_ladrillo',5],['cemento',2],['tolete',1]],parteViva:.1,
 claros:['#d8cfb6','#dedacd','#cfc3a6','#c7c3b8','#e0dbcc','#c4b79c'],vivos:['#a8b09a','#9aa8ae','#bb8d76','#bfa677'],
 acabados:{1:[['no_ladrillo',4],['panete',4],['obra',2]],2:[['no_ladrillo',52],['tolete',10],['panete',16],['graniplast',8],['tableta',6],['laja',4],['quemado',4]],3:[['no_ladrillo',7],['tableta',2],['panete',2],['laja',1]]},
 puertas:['no_p0','p3','p4','p6','p0'],garajes:['no_g0','g6','g4','no_g0','g3','no_g1'],rejas:['v0','no_h0','v1'],ventanales:['no_h1','u0','no_h0','u2','u1'],ventanas:['s0','s2','s1'],
 calzadas:null,andenes:null,
 vestir:holgado((q,a)=>{
  const z=azarDe(a.predio[0]^0x77c3);vestirPrado(q,a);if(q.cinta||q.nave)return
  if(q.alto[0]==='no_ladrillo'&&z()<.7)q.bajo=q.alto
 })}
// Niza, Batán y Las Villas: dos pisos de ladrillo o blanco y ladrillo, techo inclinado y matas al frente.
function vestirNiza(q,{pisos,predio,lote}){
 const z=azarDe(predio[0]^0x1f35);if(q.tipo==='bloque'||pisos>3){q.tipo='bloque';q.vuelo=0;q.techo='plancha';q.alerito=false;q.placa='gris';return cintasDe(q,z)}
 const l=['no_ladrillo',toma(z,['#ffffff','#f4e6da','#ead8cc','#fff0e4'])],w=['panete',toma(z,['#e4e0d5','#dcd6c8','#e6e2d8'])],t=z()
 if(t<.52)q.alto=q.bajo=l;else if(t<.78){q.alto=w;q.bajo=l}else if(t<.92){q.alto=l;q.bajo=w}else q.alto=q.bajo=w
 // Como 'bodega' toda cara con aire es frente: la viste frenteNiza y no le caen grafitis de costado.
 q.tipo='bodega';q.muro=z()<.6?l:w;for(const [k,l] of [['puerta','puertas'],['garaje','garajes'],['reja','rejas'],['ventanal','ventanales']])q[k]??=toma(z,q.B[l]);q.vuelo=pisos>1&&z()<.4?.35+z()*.25:0;q.recerco=null;q.zocalo=null;q.placa='blanca';q.cobertizo=false;q.comercio=q.comercio&&lote<220?q.comercio:0
 q.techo=z()<.62?'teja':'eternit';q.lona=q.techo==='teja'?'#ffffff':toma(z,['#c97a62','#dcdad4','#c0654f','#ffffff']);q.alerito=true
 q.sucio=.84+z()*.1;q.aguas={tipo:z()<.7?'aguas':'una',alto:1.1+z()*.5};q.seto=z()
}
function frenteNiza(ctx){
 const {q,n,L,A,E,vuelo,pisos,poner,losa,col,lejos,andenEn,principal,i}=ctx;if(q.cinta)return cintas(ctx)
 const z=azarDe(Math.imul(q.semilla,13)+i*577),o=lejos,Y=.16,alto=k=>Y+2.72+(k-1)*2.5+.82,w=E-A
 if(!principal){// costado con aire: una que otra ventana
  const m=max(1,round(L/4.2)),g=L/m;if(n)for(let k=0;k<pisos;k++)for(let j=0;j<m;j++){const t=z();if(t<.42)poner(t<.2?'s1':q.ventanal,(j+.5)*g,k?alto(k):Y+.95,o+(k?vuelo:0),min(t<.2?1.2:2.4,g-.6),1.15)}
  return true
 }
 const lista=[],mete=(m,a,h=2.2)=>{if(lista.reduce((t,e)=>t+e[1]+.35,a+.35)<=L)lista.push([m,a,h])}
 if(q.comercio){mete('no_p0',1);mete(z()<.5?'t1':'t0',2.6,2.3);mete('c0',2.6,2.3)}
 else{mete(q.garaje,2.6);mete(q.puerta,1.05);if(L>11.5&&z()<.45)mete(q.garaje,2.6);for(let k=0;k<3;k++)mete(q.reja,min(2.8,max(1.4,L*.24)),0)}
 if(z()<.5)lista.reverse()
 if(!n){const e=lista[0];if(e)poner(e[0],L*.3,Y+andenEn(L*.3),o,e[1],2.2)}
 else{
  const aire=(L-lista.reduce((t,e)=>t+e[1],0))/(lista.length+1);let s=aire
  for(const [m,a,h] of lista){
   const c=s+a/2,y=Y+andenEn(c)
   if(h)poner(m,c,y,o,a,h);else{poner(m,c,y+.85,o,a,1.25);if(n===2){losa(c-a/2-.06,c+a/2+.06,y+.77,.08,.09,col('#dcd6ca'));if(q.seto<.8&&a>1.3){losa(c-a/2,c+a/2,y-.05,.4,.62,col('#a4694f'));poner('bno_s',c,y+.28,.56,a,.72)}}}
   if(n===2&&h&&a>2&&q.seto>.35&&!vuelo)losa(c-a/2-.2,c+a/2+.2,y+2.36,.13,.85,col('#e0dbcf'))
   s+=a+aire
  }
  if(q.comercio)poner('a'+[2,9,4,1][q.semilla&3],L/2,Y+2.42,o+.05+vuelo,min(2.8,L*.5),.5)
 }
 const vanos=n?max(1,round(w/3.7)):1,g=w/vanos
 for(let k=1;k<pisos;k++)for(let j=0;j<vanos;j++){const s=A+(j+.5)*g,a=n?min(3.5,g*(q.seto<.55?.86:.62)):w*.8;poner(q.ventanal,s,alto(k),vuelo+o,a,1.28);if(n===2)losa(s-a/2-.06,s+a/2+.06,alto(k)-.1,.1,vuelo+.09,col('#e0dbcf'))}
 return true
}
function chimenea({n,q,ring,H,plano,col,techo}){
 if(!n||q.seto>.42)return
 let x=0,z=0;for(const p of ring){x+=p[0];z+=p[1]}x/=ring.length;z/=ring.length
 const y=techo+.4,h=techo+q.aguas.alto+.95,a=.42,c=col('#e8d8cc'),K=[[-a,-a],[a,-a],[a,a],[-a,a]].map(([i,j])=>[x+i,z+j])
 for(let i=0;i<4;i++){const e=K[i],f=K[(i+1)%4];plano('no_ladrillo',[[e[0],H(y),e[1]],[e[0],H(h),e[1]],[f[0],H(h),f[1]],[f[0],H(y),f[1]]],c,[0,y,0,h,.84,h,.84,y])}
 plano('cemento',K.map(e=>[e[0],H(h),e[1]]),col('#b9b4a8'),[0,0,1,0,1,1,0,1])
}
const niza={...jardin,jardin:true,portal:'no_p0',parteViva:.05,
 puertas:['no_p0','no_p0','p3','p6'],garajes:['no_g0','no_g1','no_g0','no_g1','g6'],rejas:['no_h0','no_h0','no_h1'],ventanales:['no_h0','no_h1','no_h0','u1'],ventanas:['s1','s0'],placas:[['blanca',1]],acometidas:false,
 vestir:holgado(vestirNiza),
 frente:frenteNiza,
 casa(ctx){
  const {q,techo,col}=ctx;if(!q.aguas||!ctx.n)return false
  const c=col(q.muro[1])
  tejado(ctx,{tipo:q.aguas.tipo,eje:'fondo',alto:q.aguas.alto,vano:60,piel:q.techo,tinte:q.techo==='teja'?'#f2e6dc':q.lona,y0:techo,base:()=>techo,muro:()=>[q.muro[0],c],vidrio:'eternit'})
  chimenea(ctx)
  return true
 }}
export const recetas={norteIndustria:industria,nortePrado:prado,norteJardin:jardin,norteNiza:niza}
