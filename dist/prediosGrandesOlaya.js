// Parque y estadio Olaya Herrera, en el Restrepo: tres graderías cubiertas de cerchas blancas, grama, gradas bajas alrededor
// de la cancha, torres de luz, cancha sintética, canchas de colores, juegos infantiles y plazoletas de adoquín.
// Las sendas y plazoletas son zonas de la celda; las mallas y sus entradas, cerramientos de source/predios.
import {borde,desde,entre} from './nacional.js'
import {aLinea,cara,dentro} from './prediosGrandesPiezas.js'
import {olaya} from './prediosGrandesDatos.js'
const {hypot,cos,sin,PI,ceil,round,floor,max,min,atan2}=Math
const celdaDe=([x,z])=>floor((x+128)/256)+'_'+floor((z+243)/256)
const {grama,sintetica,gradas,estadio}=olaya,acero='#d3d7d5',concreto='#b5b1a6'
// Eje de cada gradería: el frente mira a la grama, al nororiente. gradas = [frente norte, fondo norte, fondo sur, frente sur].
const frentes=gradas.map(([a,,,d])=>borde(a,d)),HONDO=11.3
// Torres de luz: dos detrás de la línea oriental, dos entre las graderías y la grama, tres en la sintética.
export const torres=[[-621,11941.5],[-600.5,11968.5],[-719.6,11945.2],[-655,12034.6],[-672.4,12052.9],[-741.5,12028.8],[-722.5,12106.5]]
// Canchas de color: [esquinas, fondo, recuadro, líneas].
const colores=[
 {q:[[-757.6,11977.6],[-741.9,11965.5],[-722.7,11990.3],[-738.4,12002.4]],fondo:'#d2bd35',dentro:'#a8473c',margen:3.2,raya:'#ece6da',red:true},
 {q:[[-780.6,11994],[-762.8,11980.4],[-743.6,12005.2],[-761.4,12018.8]],fondo:'#cdb838',dentro:'#cdb838',margen:2,raya:'#e9e3d0',aros:['#b8562f','#cdb838','#b8562f','#cdb838']},
 {q:[[-816.8,11985.5],[-804,11977],[-791,11996.8],[-803.8,12005.3]],fondo:'#b4452f',dentro:'#a63d30',margen:2.2,raya:'#ece6da',red:true},
 {q:[[-607.4,11937],[-600.1,11931],[-583.5,11951.4],[-590.8,11957.4]],fondo:'#c2623f',dentro:'#c2623f',margen:1,raya:'#ece6da',red:true}
]
const multiple=[[-600.1,11930.7],[-583.5,11951.2],[-549.9,11924.2],[-566.5,11903.7]]
// Suelos blandos de los juegos: [centro, manchas]. Cada mancha es [dx, dz, radio, color].
const juegos=[
 [[-778.5,11976],[[-3.6,-2.4,4.6,'#d9a637'],[6.4,-1.8,4.6,'#d9a637'],[1,3.4,5.4,'#d08a33'],[0,0,2.8,'#e6dfca'],[6,-2,2.2,'#efe9db'],[-4,-2.5,2.4,'#c56a2f'],[-3.6,6.4,3.2,'#dbab3c']]],
 [[-780.5,12070],[[0,0,11.6,'#d8cdb2'],[0,0,8.6,'#b0564a'],[0,0,5.4,'#cf9a78'],[0,0,3.2,'#7c3f38'],[13.4,6.6,4.6,'#54479a'],[17.4,3.4,3.6,'#5a4ea3'],[15.4,12,4,'#c1535c']]],
 [[-753.5,12092.5],[[-3.4,4,5,'#c07157'],[2.4,-2.4,5,'#4f7f92'],[5.2,2,3.4,'#4a6f8e'],[-2,-3.4,2.4,'#d6cdb8']]],
 [[-553.4,11853.5],[[-1,-3,5.6,'#d79a92'],[1.6,3.4,5.2,'#cf6f6c'],[2,-5.4,2.6,'#e4dcc8'],[-2.2,8,3.8,'#d9a59a']]]
]
// Lomas de colores en ondas, junto a la grama.
const ondas=[[-634.5,11904],[-627.5,11892.5],[-616,11884.6],[-604,11880.2],[-595,11879.4],[-593.6,11882.4],[-601.6,11892],[-609.6,11899.6],[-620.4,11912.4],[-630.8,11917.8]]
// Borde interior de las gradas bajas que rodean la grama.
const vuelta=[[-720.8,11943.5],[-662.8,11897.2],[-655.5,11898.2],[-589.9,11984.2],[-592,11992],[-640.3,12029.2]]
export const libreOlaya=()=>true
export function murosOlaya(pon){
 for(const g of frentes){const f=atan2(g.uz,g.ux);pon(...desde(g,g.largo/2,-HONDO/2-.6),g.largo,HONDO-1.2,f)}
 for(let i=1;i<vuelta.length;i++){
  // Por tramos cortos: cada celda recibe los suyos.
  const g=borde(vuelta[i-1],vuelta[i]),m=ceil(g.largo/24);for(let j=0;j<m;j++)pon(...desde(g,(j+.5)*g.largo/m,1.7),g.largo/m,3.4,atan2(g.uz,g.ux))
 }
 for(const p of torres)pon(...p,.7,.7,0)
 for(const [c] of juegos)pon(c[0],c[1],1.4,1.4,0)
}
function* graderia(k,g){
 const n=k.n,Y=k.altura(...desde(g,g.largo/2,-HONDO/2))+.12,L=g.largo,M=n===2?6:n?2:1,filas=n===2?9:n?3:1,fr=[g.uz,0,-g.ux],at=[-g.uz,0,g.ux]
 const P=(u,v,h)=>k.punto(desde(g,u,-v),Y+h),v0=.6,v1=9.4,h0=1.3,h1=5.2
 for(let f=0;f<filas;f++){
  const v=v0+(v1-v0)*f/filas,V=v0+(v1-v0)*(f+1)/filas,h=h0+(h1-h0)*f/filas,H=h0+(h1-h0)*(f+1)/filas
  cara(k,[P(0,v,f?h:-1.5),P(L,v,f?h:-1.5),P(L,v,H),P(0,v,H)],'#8d897f',fr);cara(k,[P(0,v,H),P(L,v,H),P(L,V,H),P(0,V,H)],concreto,[0,1,0])
 }
 yield
 // Costados escalonados como un solo plano y respaldo pintado hacia la senda.
 for(const [u,s] of [[0,-1],[L,1]]){cara(k,[P(u,v0,-1.5),P(u,v1,-1.5),P(u,v1,h1),P(u,v0,h0)],'#a5a196',[g.ux*s,0,g.uz*s])}
 cara(k,[P(0,v1,-1.5),P(L,v1,-1.5),P(L,v1,h1+1),P(0,v1,h1+1)],'#cfccc2',at)
 if(n){
  const tonos=['#c8a52f','#b4433a','#dcd9cf','#3b6d58','#c8a52f','#dcd9cf','#b4433a'],m=n===2?7:3
  for(let i=0;i<m;i++)cara(k,[P(L*(i+.12)/m,v1+.06,.3),P(L*(i+.88)/m,v1+.06,.3),P(L*(i+.88)/m,v1+.06,2.7),P(L*(i+.12)/m,v1+.06,2.7)],tonos[i],at)
  for(const s of n===2?[0,.5,1]:[]){const u=min(L-1,max(1,L*s));for(let f=0;f<9;f++){const v=v0+(v1-v0)*f/9,h=h0+(h1-h0)*(f+1)/9;cara(k,[P(u-.5,v-.02,h-.2),P(u+.5,v-.02,h-.2),P(u+.5,v-.02,h),P(u-.5,v-.02,h)],'#c9a63a',fr)}}
 }
 yield
 // Cubierta en curva: sube del respaldo hacia la cancha.
 const N=n===2?6:n?3:2,arco=t=>[10.4-12*t,7.2+3.1*sin(t*PI*.42)]
 for(let i=0;i<N;i++){
  const [v,h]=arco(i/N),[V,H]=arco((i+1)/N)
  cara(k,[P(-.6,v,h),P(L+.6,v,h),P(L+.6,V,H),P(-.6,V,H)],'#f0f1ee',[0,1,0]);if(n)cara(k,[P(-.6,v,h-.12),P(L+.6,v,h-.12),P(L+.6,V,H-.12),P(-.6,V,H-.12)],'#b9c0bd',[0,-1,0])
 }
 {const [v,h]=arco(1);cara(k,[P(-.6,v,h-.35),P(L+.6,v,h-.35),P(L+.6,v,h+.05),P(-.6,v,h+.05)],'#e3e6e3',fr)}
 yield
 // Cerchas: puntal inclinado por detrás, mástil quebrado y tirante a la punta de la cubierta.
 if(n)for(let i=0;i<=M;i++){
  const u=L*i/M,q=(v,h)=>P(u,v,h),r=n===2?.17:.2,c=n===2?6:4,b=(A,B,R=r)=>k.b.rod('solid',acero,A,B,R,R,c)
  b(q(10.9,-.6),q(10.9,6.9),.15);b(q(6.8,3.6),q(12.2,7.4),.24);b(q(12.2,7.4),q(8.8,12.4),.24)
  if(n===2){b(q(12,.2),q(8.6,4.6),.13);b(q(8.8,12.3),q(...arco(.72)),.07);b(q(10.4,7.1),q(...arco(.98)),.1)}
  yield
 }
}
function* campo(k,s,id,q,tonos,base){
 // Franjas del corte de la grama a lo largo; la cancha es más angosta que su prado.
 const [a,b,c,d]=q,N=k.n?10:2,P=(u,v)=>entre(entre(a,b,u),entre(d,c,u),v)
 for(let i=0;i<N;i++){
  const m=P((i+.5)/N,.5);if(celdaDe(m)!==id)continue
  for(let j=0;j<2;j++)k.suelo.ground([P(i/N,j/2),P((i+1)/N,j/2),P((i+1)/N,(j+1)/2),P(i/N,(j+1)/2)],base,tonos[i%2],'grass',true)
  yield
 }
 if(k.n&&celdaDe(P(.5,.5))===id)yield* s.cancha(k.suelo,['futbol',[P(.03,.05),P(.97,.05),P(.97,.95),P(.03,.95)]])
}
// Dos escalones de concreto alrededor de la grama, por fuera de la línea.
function* anillo(k,id){
 const l=vuelta
 for(let i=1;i<l.length;i++){
  const g=borde(l[i-1],l[i]),M=max(1,round(g.largo/(k.n===2?11:32)))
  for(let j=0;j<M;j++){
   const a=g.largo*j/M,b=g.largo*(j+1)/M;if(celdaDe(desde(g,(a+b)/2))!==id)continue
   const Y=[a,b].map(u=>k.altura(...desde(g,u))),P=(e,v,h)=>k.punto(desde(g,e?b:a,v),Y[e]+h),dir=[-g.uz,0,g.ux]
   // El lado de la cancha queda a la derecha del recorrido: v crece hacia afuera.
   for(const [v,V,h,H] of k.n===2?[[0,1.1,-.4,.45],[1.1,3.4,.45,.95]]:[[0,3.4,-.4,.9]]){cara(k,[P(0,v,h),P(1,v,h),P(1,v,H),P(0,v,H)],'#8f8c83',dir);cara(k,[P(0,v,H),P(1,v,H),P(1,V,H),P(0,V,H)],concreto,[0,1,0])}
   cara(k,[P(0,3.4,-.5),P(1,3.4,-.5),P(1,3.4,.92),P(0,3.4,.92)],'#a19d93',dir.map(v=>-v))
  }
  yield
 }
}
function* torreLuz(k,p){
 const y=k.altura(...p),n=k.n,c=[-655,11970],f=atan2(c[1]-p[1],c[0]-p[0]),e=[-sin(f),cos(f)]
 k.b.rod('solid','#a9b1b0',k.punto(p,y-.4),k.punto(p,y+20),.3,.14,n===2?7:4);if(!n)return
 for(let j=0;j<3;j++){
  const h=y+17.6+j*1.1,A=s=>[p[0]+e[0]*s+cos(f)*.3,p[1]+e[1]*s+sin(f)*.3];k.b.rod('solid','#8d9695',k.punto(A(-1.9),h),k.punto(A(1.9),h),.06,.06,4)
  if(n===2)for(const s of [-1.6,-.55,.55,1.6]){const q=k.punto(A(s),h+.3);k.b.box('solid','#d9dedb',...q,.22,.5,.72,f)}
 }
 yield
}
function* pintadas(k,s,id){
 const {ground,strip}=k.suelo,n=k.n
 for(const {q,fondo,dentro:c,margen,raya,aros,red} of colores){
  const o=entre(q[0],q[2],.5);if(celdaDe(o)!==id)continue
  ground(q,.21,fondo,'solid',true);if(!n)continue
  const L=hypot(q[2][0]-q[1][0],q[2][1]-q[1][1]),W=hypot(q[1][0]-q[0][0],q[1][1]-q[0][1]),f=atan2(q[2][1]-q[1][1],q[2][0]-q[1][0]),P=(u,v)=>[o[0]+cos(f)*u-sin(f)*v,o[1]+sin(f)*u+cos(f)*v],l=L/2-margen,w=W/2-margen
  if(c!==fondo)ground([P(-l,-w),P(l,-w),P(l,w),P(-l,w)],.225,c,'solid',true)
  for(const [i,a] of (aros??[]).entries())ground(Array.from({length:n===2?16:8},(_,j,m=n===2?16:8)=>P(cos(2*PI*j/m)*(6.4-i*1.55),sin(2*PI*j/m)*(6.4-i*1.55))),.24+i*.012,a,'solid',true)
  yield
  if(n<2)continue
  for(const [a,b,A,B] of [[-l,-w,l,-w],[l,-w,l,w],[l,w,-l,w],[-l,w,-l,-w],[0,-w,0,w]])strip(P(a,b),P(A,B),.08,.262,raya,'solid',true)
  if(red){for(const e of [-1,1])k.suelo.segment(P(0,e*(w+.4)),0,P(0,e*(w+.4)),1.6,.05,'#39423f',true);for(const h of [.6,1.1,1.55])k.suelo.segment(P(0,-w-.4),h,P(0,w+.4),h,.018,'#e6e5dc',true)}
  else for(const e of [-1,1]){for(const v of [-1.5,1.5])k.suelo.segment(P(e*l,v),0,P(e*l,v),2,.05,'#e6e5dc',true);k.suelo.segment(P(e*l,-1.5),2,P(e*l,1.5),2,.05,'#e6e5dc',true)}
  yield
 }
 if(celdaDe(multiple[0])===id)yield* s.cancha(k.suelo,['asfalto',multiple])
}
function* infantiles(k,id){
 const n=k.n,{ground}=k.suelo
 for(const [c,m] of juegos){
  if(celdaDe(c)!==id)continue
  const N=n===2?14:7
  for(const [i,[x,z,r,t]] of m.entries())ground(Array.from({length:N},(_,j)=>[c[0]+x+cos(2*PI*j/N)*r,c[1]+z+sin(2*PI*j/N)*r]),.2+i*.012,t,'solid',true)
  yield;if(n<2)continue
  // Juego de trepar: mástil central, plataforma, techo y rodadero.
  const y=k.altura(...c),p=(x,z,h)=>[c[0]+x,y+h-k.altura(c[0]+x,c[1]+z),c[1]+z]
  for(const [a,b] of [[-.7,-.7],[.7,-.7],[.7,.7],[-.7,.7]])k.b.rod('solid','#2f6c9e',p(a,b,0),p(a,b,3),.06,.06,5)
  k.b.box('solid','#d8a832',...p(0,0,1.5),1.7,.1,1.7,0);const A=p(0,0,3.9)
  for(const [a,b,d,e] of [[-1,-1,1,-1],[1,-1,1,1],[1,1,-1,1],[-1,1,-1,-1]])cara(k,[p(a,b,3),p(d,e,3),A],'#c2423a',[a+d,1,b+e])
  cara(k,[p(.8,-.35,1.55),p(.8,.35,1.55),p(3.4,.35,.35),p(3.4,-.35,.35)],'#e0b63b',[.3,1,0]);yield
 }
 if(celdaDe(ondas[2])!==id)return
 ground(ondas,.2,'#c99a9b','solid',true);if(!n)return
 for(const [i,[x,z,r]] of [[-627,11905,3.4],[-619.6,11897.4,2.8],[-622,11889.6,2.4],[-612.6,11890.6,3],[-604,11885.4,2.3],[-611,11897,1.8],[-598.6,11882.4,1.5]].entries()){
  // Lomas bajas: casquetes de caucho gris y rosado.
  const y=k.altura(x,z),N=n===2?8:5,q=(t,a,h)=>k.punto([x+cos(t)*r*a,z+sin(t)*r*a],y+h)
  for(let j=0;j<N;j++){const a=2*PI*j/N,b=2*PI*(j+1)/N,d=[cos((a+b)/2)*.3,1,sin((a+b)/2)*.3];cara(k,[q(a,1,.18),q(b,1,.18),q(b,.55,.75),q(a,.55,.75)],i%2?'#6d6a70':'#8b7f86',d);cara(k,[q(a,.55,.75),q(b,.55,.75),q(0,0,.95)],i%2?'#8b8389':'#d3a9a9',[0,1,0])}
  yield
 }
}
export function* dibujarOlaya(k,suelo,id,s,piezas){
 k.suelo=suelo;const p={...s,...piezas}
 yield* campo(k,p,id,[[-714.6,11944.4],[-657,11900],[-591,11986],[-649.4,12030.2]].map((q,i,a)=>a[(i+1)%4]).map(q=>q),['#a6cf97','#8fbd84'],.17)
 yield* campo(k,p,id,sintetica.map((q,i,a)=>a[(i+1)%4]),['#5d7a58','#557250'],.17)
 for(const g of frentes)if(celdaDe(desde(g,g.largo/2,-5))===id)yield* graderia(k,g)
 yield* anillo(k,id);yield* pintadas(k,p,id);yield* infantiles(k,id)
 for(const t of torres)if(celdaDe(t)===id)yield* torreLuz(k,t)
}
