// Dibujo del Jardín Botánico de Bogotá. La planta, los datos por celda y las colisiones están en
// jardinBotanicoPlano.js.
import {tools} from './parquesSalitre.js'
import {arbustoOnce} from './arborizacion.js'
import {cargarPagina} from './relieve.js'
import {R,plazaPorteria,estacionamiento,casaDe,carpa,choza,herbal,maloka,rellano,rotonda,aLinea,acceso,aguas,recortar,altoVano,aula,bancas,camas,cascada,celdaDe,celdasJardin,centro,costados,dentro,domos,edificios,fuente,giroRosas,graderia,guia,huertas,lados,letreroGiro,llegadaTropicario,macizos,marco,octagono,pasillos,petalos,plazaPiedra,pretil,puentes,rampa,rueda,senales,senderos,tablero,vano,dist,mix} from './jardinBotanicoPlano.js'
export {arboladoOnce,pisoMuelle,murosInstitucionales} from './jardinBotanicoPlano.js'
const {hypot,min,max,floor,ceil,round,cos,sin,atan2,abs,sqrt,PI}=Math
// El borde entre dos páginas del relieve pasa por x=-4224, junto al Tropicario. Sin la vecina, la orilla
// de la celda se asienta con la cota del horizonte y queda una zanja de metro y medio.
export async function prepararCelda(id){
 const [i,j]=id.split('_').map(Number)
 await Promise.all([-1,1].flatMap(u=>[-1,1].map(v=>cargarPagina(i*256+u*140,j*256-115+v*140))))
}
// --- Dibujo ------------------------------------------------------------------------------------
const vidrio=['#8caa9e','#92ada2','#96b1a6','#8ba79a','#9bb1aa'],hierro='#2f3836',corten='#5b3f35',concreto='#b9b3a4',guadua='#a98a55',paja='#a08a62',hojas=['#5f7d3d','#718f47','#4f6b36','#839a52']
function* sendero(k,id,[w,[material,color],linea]){
 const g=guia(linea,k.n?3.6:7.2);let piezas=0
 for(let i=1;i<g.length;i++){
  const [a,na]=g[i-1],[b,nb]=g[i]
  if(celdaDe(mix(a,b,.5))!==id)continue
  const L=(p,n,s)=>[p[0]+n[0]*s,p[1]+n[1]*s]
  const banda=(s,t,h,c,m)=>k.ground([L(a,na,s),L(b,nb,s),L(b,nb,t),L(a,na,t)],h,c,m,true)
  banda(-w/2,w/2,.2,color,material)
  if(k.n===2&&w>2)for(const s of [-1,1])banda(s*w/2-.08,s*w/2+.08,.214,material==='pavers'?'#b7a99b':'#a9a498','solid')
  if(++piezas%8===0||lleno())yield
 }
 yield
}
// Cuenta los trazos para ceder el turno antes de que una cuadra trabe el cuadro.
let trazos=0
const contado=b=>({face:(...a)=>{trazos++;b.face(...a)},box:(...a)=>{trazos+=6;b.box(...a)},rod:(...a)=>{trazos+=6;b.rod(...a)}})
const lleno=()=>trazos>150&&!(trazos=0)
const cara=(k,m,q,c)=>k.b.face(m,q,c)
// Espejo sobre un fondo opaco, ajustado al relieve, y orilla de pasto alto o piedra.
function* espejoAgua(k,id,nombre,anillo){
 // En la loma del páramo el prado se ondula más.
 const h=nombre==='paramo'?.27:.17
 if(!recortar(anillo,id))return
 // Por franjas de 12 m, para no triangular el lago de una vez.
 const zs=anillo.map(p=>p[1])
 for(let z=min(...zs);z<max(...zs);z+=12){
  const banda=recortar(anillo,id,[-1e5,z,1e5,z+12])
  if(!banda)continue
  k.ground(banda,h,'#4c6a68','solid',true)
  if(k.estanque)k.ground(banda,h+.025,0xffffff,'estanque',true)
  if(lleno())yield
 }
 if(!k.n)return
 const piedra=nombre==='espejo'||nombre==='foso',g=[...anillo,anillo[0]],ancho=piedra?.4:.8
 const giro=anillo.reduce((s,[x,z],i)=>{const [a,b]=anillo[(i+1)%anillo.length];return s+x*b-z*a},0)>0?1:-1
 for(let i=1;i<g.length;i++){
  const a=g[i-1],b=g[i]
  // El corte que abre la isla se recorre dos veces y no es orilla.
  if(g.some((p,j)=>j&&dist(g[j-1],b)<.01&&dist(p,a)<.01))continue
  const m=max(1,ceil(dist(a,b)/6))
  for(let j=0;j<m;j++){const p=mix(a,b,j/m),e=mix(a,b,(j+1)/m);if(celdaDe(mix(p,e,.5))!==id)continue
   k.strip(p,e,ancho,h+.04,piedra?'#55524b':'#6f7a4c','solid',true)
   // Cara de afuera, para que la orilla baje hasta el prado.
   const l=dist(p,e),n=[(e[1]-p[1])/l*giro*ancho/2,-(e[0]-p[0])/l*giro*ancho/2],[A,B]=[p,e].map(q=>[q[0]+n[0],q[1]+n[1]])
   cara(k,'solid',[k.pos(A,-.1),k.pos(B,-.1),k.pos(B,h+.04+k.cota(B)),k.pos(A,h+.04+k.cota(A))],piedra?'#45423c':'#5a6840')
  }
  if(i%12===0)yield
 }
 yield
}
function* invernadero(k,d){
 const l=lados(d),n=l.length,base=max(...d.planta.map(p=>k.altura(...p)))
 const fila=(t,h)=>l.map(([p])=>[mix(p,d.c,t),base+h])
 // Zócalo de concreto que se abre hacia arriba, vidrio vertical y faldón inclinado.
 const alto=d.zocalo>1,anillos=[fila(alto?.13:0,-1),fila(alto?.13:0,.1),fila(0,d.zocalo),fila(0,d.muro),fila(d.mete,d.h*(alto?.94:.985))]
 const pt=([p,y])=>k.absolute(p,y)
 const paneles=[0,k.n===2?ceil((d.muro-d.zocalo)/2.3):1,k.n===2&&!alto?3:1]
 for(let i=0;i<n;i++){
  const j=(i+1)%n,puerta=l[i][1],largo=dist(l[i][0],l[j][0])
  if(!puerta){cara(k,alto?'cement':'solid',[pt(anillos[1][j]),pt(anillos[1][i]),pt(anillos[2][i]),pt(anillos[2][j])],alto?'#bdb5a2':'#4d4a44')
   cara(k,'solid',[pt(anillos[0][j]),pt(anillos[0][i]),pt(anillos[1][i]),pt(anillos[1][j])],'#5b584f')}
  const montantes=puerta?1:max(1,round(largo/(k.n===2?1.9:4)))
  for(const tramo of [1,2]){
   const [A,D]=[anillos[tramo+1],anillos[tramo+2]],m=paneles[tramo]
   for(let u=0;u<montantes;u++)for(let v=0;v<m;v++){
    const q=(s,t)=>{const a=[mix(A[i][0],A[j][0],s),A[i][1]],b=[mix(D[i][0],D[j][0],s),D[i][1]];return [mix(a[0],b[0],t),a[1]+(b[1]-a[1])*t]}
    let t0=v/m;const t1=(v+1)/m
    // El vano de la puerta queda libre hasta 2,7 m.
    if(puerta&&tramo===1){const s=(altoVano-A[i][1]+base)/(D[i][1]-A[i][1]);if(t1<=s)continue;t0=max(t0,s)}
    const a=q(u/montantes,t0),b=q((u+1)/montantes,t0),c=q((u+1)/montantes,t1),e=q(u/montantes,t1)
    cara(k,'glass',[pt(b),pt(a),pt(e),pt(c)],vidrio[(i+u+v+tramo)%5])
    if(k.n){k.segment(a[0],a[1],e[0],e[1],.05,hierro);if(k.n===2||!v)k.segment(a[0],a[1],b[0],b[1],.045,hierro)}
    if(lleno())yield
   }
  }
  const [e,f]=[anillos[4][i],anillos[4][j]]
  k.segment(e[0],e[1],f[0],f[1],.08,hierro)
  cara(k,'glass',[pt(f),pt(e),k.absolute(d.c,base+d.h)],alto?'#a9bdb8':'#c5d0cd')
  if(k.n===2)k.segment(e[0],e[1],d.c,base+d.h,.05,hierro)
  if(i%2)yield
 }
 yield
 if(!k.n)return
 // Adentro: tierra, o piso de eventos en el Biodiversario, y la senda del circuito.
 k.ground(d.planta.map(p=>mix(p,d.c,.02)),.2,d.senda?'#6d5a45':'#c3b7a2',d.senda?'solid':'paving',true)
 if(d.senda){
  const g=guia(d.senda,2.4)
  for(let i=1;i<g.length;i++){
   const [a,na]=g[i-1],[b,nb]=g[i],L=(p,q,s)=>[p[0]+q[0]*s,p[1]+q[1]*s]
   k.ground([L(a,na,-1),L(b,nb,-1),L(b,nb,1),L(a,na,1)],.225,'#c9bfa9','paving',true)
   if(k.n===2&&i>1&&i<g.length-1)for(const s of [-1.05,1.05]){k.segment(L(a,na,s),1,L(b,nb,s),1,.035,hierro,true);k.segment(L(a,na,s),.2,L(a,na,s),1,.03,hierro,true)}
   if(lleno())yield
  }
 }
 // Portales de lámina oxidada.
 for(const p of d.puertas){
  const i=l.findIndex(([a,ok],i)=>ok&&dist(mix(a,l[(i+1)%n][0],.5),p)<.6);if(i<0)continue
  const a=l[i][0],b=l[(i+1)%n][0],f=atan2(b[1]-a[1],b[0]-a[0]),y=k.altura(...p)
  for(const q of [a,b])k.box(q,y,.16,altoVano,1.1,corten,f)
  k.box(mix(a,b,.5),y+altoVano-.1,vano+.3,.22,1.1,corten,f)
 }
 yield
}
function pasillo(k,[a,b]){
 const y=k.altura(...a),l=dist(a,b),f=atan2(b[1]-a[1],b[0]-a[0]),m=mix(a,b,.5)
 k.box(m,y+.05,l,.17,vano,'#c9bfa9',f,'paving');k.box(m,y+altoVano,l+.2,.14,vano+.2,corten,f)
 for(const [p,q] of costados(a,b,vano/2))k.box(mix(p,q,.5),y,l,altoVano,.1,corten,f)
}
function* puente(k,id,[nombre,w,l]){
 const L=l.reduce((s,p,i)=>i?s+dist(p,l[i-1]):0,0),h=s=>.19+(tablero-.19)*max(0,min(1,s/rampa,(L-s)/rampa))
 const g=guia(l,k.n===2?.8:3);let s=0
 for(let i=1;i<g.length;i++){
  const [a,na]=g[i-1],[b,nb]=g[i],e=s+dist(a,b),P=(p,n,t)=>[p[0]+n[0]*t*w/2,p[1]+n[1]*t*w/2]
  if(celdaDe(mix(a,b,.5))===id){
   const q=[[a,na,-1,s],[b,nb,-1,e],[b,nb,1,e],[a,na,1,s]].map(([p,n,t,u])=>k.pos(P(p,n,t),h(u)+.02))
   cara(k,'paving',q.slice().reverse(),i%3?'#cfc2a4':'#bfb193')
   for(const t of [-1,1])cara(k,'solid',[k.pos(P(a,na,t),-.3),k.pos(P(b,nb,t),-.3),k.pos(P(b,nb,t),h(e)+.02),k.pos(P(a,na,t),h(s)+.02)],nombre==='lago'?'#6f5d3f':'#4e4b45')
   if(k.n)for(const t of [-.95,.95]){
    const A=P(a,na,t),B=P(b,nb,t)
    // El Tropicario lleva antepecho de lámina a un lado y pasamanos al otro; el del lago es de guadua.
    if(nombre==='tropicario'&&t>0)cara(k,'solid',[k.pos(A,h(s)),k.pos(B,h(e)),k.pos(B,h(e)+1),k.pos(A,h(s)+1)],corten)
    else{
     const c=nombre==='lago'?guadua:hierro,r=nombre==='lago'?.055:.03
     for(const y of [.5,1])k.segment(A,h(s)+y,B,h(e)+y,r,c,true)
     if(i%2||k.n<2)k.segment(A,h(s),A,h(s)+1.02,r,c,true)
    }
   }
  }
  s=e
  if(lleno())yield
 }
 // El paso del lago es cubierto, con techo verde a dos aguas sobre guaduas.
 if(nombre==='lago'&&celdaDe(l[0])===id){
  const [a,b]=l,f=atan2(b[1]-a[1],b[0]-a[0]),c=mix(a,b,.5),P=marco(c,f),y=k.altura(...c)+tablero,D=dist(a,b)/2
  for(const s of [-1,1]){
   const q=[[-D,2.5*s,2.5],[D,2.5*s,2.5],[D,0,3.7],[-D,0,3.7]].map(([u,v,h])=>k.absolute(P(u,v),y+h))
   cara(k,'solid',s>0?q:q.reverse(),'#5e7560')
   if(k.n)for(let u=-D+.6;u<D;u+=3)k.segment(P(u,1.6*s),y,P(u,1.6*s),y+2.95,.07,guadua)
  }
 }
 yield
}
// Techo de paja o teja verde en punta sobre una planta redonda o estrellada.
function cono(k,c,r,alero,cumbre,color,n,estrella=0,giro=0){
 const y=k.altura(...c),q=i=>{const a=giro+i*2*PI/n,s=estrella&&i%2?r-estrella:r;return [c[0]+cos(a)*s,c[1]+sin(a)*s]}
 for(let i=0;i<n;i++){
  const e=estrella?(i%2?.35:0):0,f=estrella?(i%2?0:.35):0
  cara(k,'solid',[k.absolute(q(i+1),y+alero+f),k.absolute(q(i),y+alero+e),k.absolute(c,y+cumbre)],i%2?color[0]:color[1])
 }
}
function* construccion(k,[nombre,c,f,l,d,h,muro,techo,tipo]){
 const P=marco(c,f),y=max(...casaDe(['',c,f,l,d]).map(p=>k.altura(...p)))+.05
 const m={brick:['brick','#c08a72'],claro:['cement','#d8d3c7'],vidrio:['glass','#9fb0ab']}[muro]
 k.box(c,y-1,l,h+1,d,m[1],f,m[0])
 if(tipo==='agua'){
  const H=muro==='vidrio'?d*.2:1.3,o=.35
  for(const s of [-1,1]){
   const q=[[-l/2-o,s*(d/2+o),0],[l/2+o,s*(d/2+o),0],[l/2+o,0,H],[-l/2-o,0,H]].map(([u,v,t])=>k.absolute(P(u,v),y+h+t))
   cara(k,'solid',s>0?q:q.reverse(),techo)
   cara(k,'solid',[k.absolute(P(s*l/2,-d/2),y+h),k.absolute(P(s*l/2,d/2),y+h),k.absolute(P(s*l/2,0),y+h+H)],techo)
  }
 }else{
  k.box(c,y+h,l+.3,.28,d+.3,techo,f)
  if(tipo==='franjas'&&k.n)for(let u=-l/2+1.2;u<l/2;u+=2.4)k.box(P(u,0),y+h+.28,1.1,.05,d,'#5f8f6c',f)
  if(tipo==='piramide'){
   const r=min(l,d)*.36,q=[[-r,-r],[r,-r],[r,r],[-r,r]].map(p=>P(...p))
   for(let i=0;i<4;i++)cara(k,'glass',[k.absolute(q[(i+1)%4],y+h+.28),k.absolute(q[i],y+h+.28),k.absolute(c,y+h+2.4)],vidrio[i])
  }
 }
 if(!k.n)return
 if(muro==='vidrio')for(let u=-l/2;u<=l/2+.1;u+=l/ceil(l/3.6))for(const s of [-1,1])k.segment(P(u,s*(d/2+.03)),y,P(u,s*(d/2+.03)),y+h,.06,'#8d9794')
 else{
  for(const s of [-1,1]){
   const n=max(1,floor(l/3.2))
   for(let i=0;i<n;i++){const u=-l/2+(i+.5)*l/n;k.box(P(u,s*(d/2+.02)),y+.95,l/n-1,1.5,.1,'#33413f',f,'glass')}
   if(k.n===2&&d>7)for(const v of [-d/4,d/4])k.box(P(s*(l/2+.02),v),y+.95,.1,1.5,d/2-1.6,'#33413f',f,'glass')
  }
  k.box(P(l*.12,d/2+.05),y,1.4,2.2,.12,nombre==='taquilla'?'#2f6a44':'#4b3a30',f)
 }
 if(nombre==='taquilla')for(const [u,v,w,c] of [[-1.6,-4.4,6,'#4f9a62'],[8.4,-3,4.6,'#eceeea']]){
  const T=P(u,v),r=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>P(u+a*w/2,v+b*1.9)),y=k.altura(...T)
  for(let i=0;i<4;i++){cara(k,'solid',[k.absolute(r[(i+1)%4],y+2.4),k.absolute(r[i],y+2.4),k.absolute(T,y+3.2)],c);k.segment(r[i],y,r[i],y+2.4,.04,'#d8dbd8')}
 }
 yield
}
function* centroVisitante(k){
 const y=k.altura(-4275,3360),blanco='#edeeea'
 for(const [r,tipo] of petalos){
  const n=r.length,c=centro(r),bajo=tipo?3.2:3.4,alto=tipo===2?5.1:tipo?4.5:4.1
  for(let i=0;i<n;i++){
   const a=r[i],b=r[(i+1)%n]
   k.skin([a,b],[y+alto,y+alto],[y+bajo,y+bajo],blanco)
   if(tipo===1)k.skin([mix(a,c,.06),mix(b,c,.06)],[y+bajo,y+bajo],[y-.6,y-.6],i%3?'#8fa5a0':blanco,i%3?'glass':'solid')
   if(k.n===2&&tipo)for(const h of [.15,.32,.49])k.segment(a,y+bajo+h,b,y+bajo+h,.03,'#c3c7c4')
   if(tipo!==1&&i%2)k.segment(mix(a,c,.14),y,mix(a,c,.14),y+bajo,.17,blanco)
  }
  if(tipo){
   // La losa no conserva la terraza: el piso alto no es transitable.
   const cubrir=(h,color,abajo)=>{for(const q of k.T.ShapeUtils.triangulateShape(r.map(p=>new k.T.Vector2(...p)),[])){const t=q.map(i=>r[i]),s=(t[1][0]-t[0][0])*(t[2][1]-t[0][1])-(t[1][1]-t[0][1])*(t[2][0]-t[0][0]);if(s>0!==!!abajo)t.reverse();cara(k,'cement',t.map(p=>k.absolute(p,y+h)),color)}}
   cubrir(alto-(tipo===2?.9:.1),tipo===2?'#cfc4b0':'#d3d2cb');if(k.n)cubrir(bajo,'#cfd0cb',true)
  }
  yield
 }
 if(!k.n)return
 // Celosía blanca que une los pétalos y el brazo de la entrada.
 for(const [a,b] of [[[-4284,3350],[-4280.5,3352.2]],[[-4275,3349.6],[-4276,3352.4]],[[-4274.4,3355],[-4272.5,3355]],[[-4280.5,3361],[-4279,3366]],[[-4277,3358.5],[-4274.5,3361]],[[-4270,3358.5],[-4272.6,3362]],[[-4266,3361.5],[-4268.6,3366]],[[-4272.5,3352],[-4271.5,3347]]])k.segment(a,y+3.5,b,y+3.5,.09,blanco)
 const brazo=[[[-4271.5,3348.6],[-4269.4,3350.4]],[[-4269,3346.4],[-4266.4,3348]],[[-4268.8,3342.4],[-4265,3344]],[[-4270.4,3338.6],[-4263.8,3341]],[[-4271,3337.4],[-4264,3336]]]
 brazo.forEach(([a,b],i)=>{k.segment(a,y+3.4,b,y+3.4,.08,blanco);if(i){const [c,d]=brazo[i-1];k.segment(c,y+3.4,a,y+3.4,.08,blanco);k.segment(d,y+3.4,b,y+3.4,.08,blanco);k.segment(c,y+3.4,b,y+3.4,.05,blanco)}if(i%2===0)for(const p of [a,b])k.segment(p,y,p,y+3.4,.09,blanco)})
 yield
 // Escalera del pétalo sur e invernadero de vidrio de la terraza.
 const f=1.2,P=marco([-4274,3371],f)
 for(let i=0;i<12;i++)k.box(P(-4+i*.55,-1.2),y+.2+i*.27,.6,.08,1.3,'#d9dcd9',f)
 for(const s of [-1.9,-.5])k.segment(P(-4,s),y+1.1,P(2.4,s),y+4.3,.04,blanco)
 k.box(P(5.4,1.6),y+5.1,6,1.9,2.4,'#b9d3d3',f,'glass')
 for(const s of [-1,1])for(const t of [-1,1])k.segment(P(5.4+s*3,1.6+t*1.2),y+4.2,P(5.4+s*3,1.6+t*1.2),y+7.1,.06,blanco)
 yield
}
function* aulaAmbiental(k){
 const y=k.altura(...aula)
 k.ground(rueda(aula,5.6,12),.21,'#a9a294','paving',true)
 cono(k,aula,7.4,2.5,4.9,['#5e7560','#6b826b'],16,1.5,PI/16)
 if(!k.n)return
 const r=rueda(aula,4.7,8)
 for(const [i,p] of r.entries()){
  if(i%4)k.box(p,y,.55,.6,.55,concreto)
  for(const t of [-.8,.8]){const q=[aula[0]+cos(i*PI/4+t*.28)*5.9,aula[1]+sin(i*PI/4+t*.28)*5.9];k.segment(p,y+.4,q,y+2.75,.075,guadua)}
  if(lleno())yield
  if(k.n===2){k.segment(p,y+2.3,aula,y+4.6,.07,guadua);if(i%4&&(i+1)%4)k.segment(p,y+.5,r[(i+1)%8],y+.5,.2,concreto)}
 }
}
function* domoHerbal(k){
 const [x,z]=herbal,y=k.altura(x,z),n=16,g=-PI/16,A=(r,i)=>[x+cos(g+i*2*PI/n)*r,z+sin(g+i*2*PI/n)*r]
 const perfil=[[5,0],[5.2,2],[4.2,3.7],[1.1,4.7]]
 for(let i=0;i<n;i++){
  for(let v=0;v<3;v++){
   if(!v&&i===4){k.box(A(5.1,i+.5),y,1.7,2,.15,'#4a4038',g+(i+.5)*2*PI/n+PI/2);continue}
   const [r,h]=perfil[v],[s,t]=perfil[v+1]
   cara(k,'glass',[k.absolute(A(r,i+1),y+h),k.absolute(A(r,i),y+h),k.absolute(A(s,i),y+t),k.absolute(A(s,i+1),y+t)],vidrio[(i*2+v)%5])
   if(k.n)k.segment(A(r,i),y+h,A(s,i),y+t,.045,'#8d9896')
   if(lleno())yield
  }
  cara(k,'solid',[k.absolute(A(1.1,i+1),y+4.7),k.absolute(A(1.1,i),y+4.7),k.absolute(herbal,y+5)],'#aab4b1')
 }
 yield
 // Anillos de ladrillo y camas radiales de plantas medicinales.
 const N=32,B=(r,i)=>[x+cos(i*2*PI/N)*r,z+sin(i*2*PI/N)*r]
 for(let i=0;i<N;i++){
  for(const [r,s] of [[5.2,6.4],[11.6,13.2],[18.4,19.4]])k.ground([B(r,i),B(r,i+1),B(s,i+1),B(s,i)],.205,'#b98a74','pavers',true)
  // El acceso por el sur parte las camas.
  if(i>=7&&i<=8)continue
  for(const [r,s,o] of [[6.6,11.4,0],[13.4,18.2,1]]){
   k.ground([B(r,i+.12),B(r,i+.88),B(s,i+.88),B(s,i+.12)],.215,['#5a4a38',...hojas][(i*3+o*2)%5],'solid',true)
   if(k.n===2&&(i+o)%2){const p=B((r+s)/2,i+.5);arbustoOnce(k.b,...p,.6+.3*sin(i*2.1)**2,.2)}
   if(lleno())yield
  }
 }
 yield
}
// Mata con flores: de cerca, ramaje del atlas vegetal y corolas sueltas; de lejos, un bulto de color.
function mata(k,p,h,flor,hoja,i,n=3){
 const y=k.altura(...p)
 if(k.n<2){k.box(p,y+.2,.7,h,.66,hoja,i);if(flor)k.box(p,y+.2+h,.5,.08,.46,flor,i);return}
 arbustoOnce(k.b,...p,h*1.35,.18)
 if(flor)for(let j=0;j<n;j++){
  const a=i*1.7+j*2.39996,s=.12+.16*(j%3),[x,z]=[p[0]+cos(a)*s,p[1]+sin(a)*s],t=y+.2+h*(1.05+.12*(j%2)),e=.085
  cara(k,'solid',[k.absolute([x-e,z],t),k.absolute([x,z-e],t+.05),k.absolute([x+e,z],t),k.absolute([x,z+e],t-.03)],flor)
 }
}
function* rosaleda(k){
 const y=k.altura(...fuente)
 for(const [s,t,l,d] of camas){
  k.ground([R(s-l/2,t-d/2),R(s+l/2,t-d/2),R(s+l/2,t+d/2),R(s-l/2,t+d/2)],.21,'#57432f','solid',true)
  if(lleno())yield
  if(!k.n)continue
  for(const [u,v,a,b] of [[s,t-d/2,l,.14],[s,t+d/2,l,.14],[s-l/2,t,.14,d],[s+l/2,t,.14,d]]){const q=R(u,v);k.box(q,k.altura(...q)+.1,a+.1,.22,b+.1,'#a5664e',giroRosas)}
 }
 yield
 // Rosales: mata y flores de color sobre la cama.
 const flor=['#c9324a','#e58aa4','#f0d9d2','#e4a13c','#b8213a','#f3efe6']
 if(k.n)for(const [i,[s,t,l,d]] of camas.entries()){
  const paso=k.n===2?1.5:3
  for(let u=-l/2+.7,a=0;u<l/2-.2;u+=paso,a++)for(let v=-d/2+.7,b=0;v<d/2-.2;v+=paso,b++){
   mata(k,R(s+u,t+v),.5+.25*sin(i*7+a*3+b*5)**2,flor[(i+a)%6],hojas[(i+a+b)%4],i+a*3+b*5,5)
   if(lleno())yield
  }
 }
 for(const [r,h] of [[3,.4],[1.2,.9],[.55,1.4]])k.b.rod('cement',concreto,k.absolute(fuente,y),k.absolute(fuente,y+h),r,r,12)
 if(k.n)for(let i=0;i<6;i++){const a=i*PI/3,q=r=>[fuente[0]+cos(a)*r,fuente[1]+sin(a)*r];k.segment(q(.05),y+1.4,q(.4),y+2.1,.03,'#dfe9ea');k.segment(q(.4),y+2.1,q(1),y+.9,.025,'#dfe9ea')}
 yield
}
function* ornamentales(k){
 for(const [i,[c,a,b,f,color,redonda]] of macizos.entries()){
  const P=marco(c,f),r=redonda?Array.from({length:14},(_,j)=>P(cos(j*PI/7)*a,sin(j*PI/7)*b)):[P(-a,-b),P(a,-b),P(a,b),P(-a,b)]
  k.ground(r,.21,'#4f4030','solid',true)
  if(k.n)for(let j=0,m=round(a*b*(k.n===2?.55:.2));j<m;j++){
   const t=sqrt((j+.5)/m)*.86,g=j*2.39996,p=P(cos(g)*t*a*(redonda?1:.92),sin(g)*t*b*(redonda?1:.92)),h=.35+.3*sin(j*5+i)**2
   mata(k,p,h,color,j%3?color:hojas[j%4],j,6)
   if(lleno())yield
  }
 }
 // Pérgola curva: machones de ladrillo en pares con vigas de madera y enredaderas.
 const g=guia(senderos.find(s=>s[0]===3.6)[2],3.1).slice(3,-2)
 let previo
 for(const [i,[p,n]] of g.entries()){
  const y=k.altura(...p),A=[-1.9,1.9].map(s=>[p[0]+n[0]*s,p[1]+n[1]*s]),f=atan2(n[1],n[0])
  for(const q of A)k.box(q,y,.42,2.5,.42,'#a06a52',f,'brick')
  k.box(p,y+2.5,4.9,.2,.2,'#6a5a48',f)
  if(previo&&k.n)A.forEach((q,s)=>k.segment(previo[s],k.altura(...previo[s])+2.62,q,y+2.62,.09,'#6a5a48'))
  if(k.n===2&&i%2)k.box(A[i%4===1?0:1],y+.9,.62,1.7,.62,hojas[i%4],f)
  previo=A
  if(lleno())yield
 }
 // Carpa blanca de cinco puntas.
 cono(k,carpa,5.6,2.3,4.6,['#eef0ee','#dfe3e2'],10,2.2)
 if(k.n)for(let i=0;i<5;i++){const a=i*2*PI/5,q=[carpa[0]+cos(a)*5.5,carpa[1]+sin(a)*5.5];k.segment(q,k.altura(...q),q,k.altura(...carpa)+2.3,.06,'#c9cdcb')}
 yield
}

function* huerta(k){
 const surco=function*(pts,w,i){for(let j=1;j<pts.length;j++){const a=pts[j-1],b=pts[j],m=mix(a,b,.5);if(!dentro(m,huertas[0])&&!dentro(m,huertas[1]))continue
  k.strip(a,b,w,.225,'#4a3a2b','solid',true)
  if(k.n===2)for(let l=dist(a,b),q=ceil(l/1.15),t=0;t<q;t++)mata(k,mix(a,b,(t+.5)/q),.26+.2*sin(i*3+j)**2,i%4===1?'#d8b34a':null,'',i+t,2)
  else if(k.n)k.box(m,k.altura(...m)+.2,dist(a,b)*.94,.24,w*.6,hojas[(i+j)%4],atan2(b[1]-a[1],b[0]-a[0]))
  if(lleno())yield}}
 // En espiga a los dos lados de un eje.
 const eje=marco([-4246,3388],-.47)
 for(let i=0;i<11;i++)for(const s of [-1,1])yield* surco([eje(-13+i*2.5,s*1.2),eje(-13+i*2.5+(s<0?3.4:0),s*4.6),eje(-13+i*2.5+(s<0?6.6:0),s*8)],1.1,i)
 yield
 // En arco alrededor de la choza y del mirador de aromáticas.
 for(const [c,r0,n,a0,a1] of [[[-4299,3392],4.2,5,.2,4.4],[[-4262,3420],15,8,-2.6,-1.5]])for(let i=0;i<n;i++){
  const r=r0+i*2.5,m=ceil(r*(a1-a0)/3.4)
  yield* surco(Array.from({length:m+1},(_,j)=>{const a=a0+(a1-a0)*j/m;return [c[0]+cos(a)*r,c[1]+sin(a)*r]}),1.1,i)
  if(lleno())yield
 }
 cono(k,choza,4.8,2.2,4.4,[paja,'#8f7a55'],8)
 if(k.n)for(const p of rueda(choza,3.7,8)){const y=k.altura(...choza);k.segment(p,y,p,y+2.8,.09,'#6d5a40')}
 yield
}
function* malokaDibujo(k){
 // Planta casi redonda y techo de palma hasta media altura, con cumbrera corta.
 const [x,z]=maloka,y=k.altura(x,z),n=16,f=.05,P=marco(maloka,f),q=i=>{const a=i*2*PI/n;return P(cos(a)*8.6,sin(a)*8.2)},c=i=>P(max(-2.6,min(2.6,cos(i*2*PI/n)*8)),0)
 for(let i=0;i<n;i++){
  const v=[k.absolute(q(i+1),y+1.5),k.absolute(q(i),y+1.5),k.absolute(c(i),y+8)]
  if(dist(c(i),c(i+1))>.02)v.push(k.absolute(c(i+1),y+8))
  cara(k,'solid',v,i%2?paja:'#93805a')
  if(k.n){const a=mix(q(i),maloka,.14),b=mix(q(i+1),maloka,.14);if(i%8!==4)k.skin([a,b],[y+2.4,y+2.4],[y-.3,y-.3],'#75604a')}
 }
 k.segment(P(-2.8,0),y+8.05,P(2.8,0),y+8.05,.16,'#7a6846')
 yield
}
function* rotondaSur(k){
 const [x,z]=rotonda
 k.ground(rueda(rotonda,7.6,20),.21,'#a7a39b','paving',true)
 // Bancas de ladrillo en ocho lados, abiertas hacia los tres caminos.
 for(let i=0;i<8;i++){
  if(i===0||i===6)continue
  const a=i*PI/4+PI/8,p=[x+cos(a)*5.6,z+sin(a)*5.6]
  k.box(p,k.altura(...p)+.1,3.2,.5,.9,'#a5664e',a+PI/2,'brick')
 }
 // Senderos en arco del prado y terrazas de piedra y ladrillo.
 for(const [r,a0,a1] of [[17,1.2,4.6],[28,.5,4.6]]){
  const m=ceil(r*(a1-a0)/3.2)
  for(let j=0;j<m;j++){const q=t=>[x+cos(a0+(a1-a0)*t/m)*r,z+sin(a0+(a1-a0)*t/m)*r];if(celdaDe(q(j))===k.id)k.strip(q(j),q(j+1),1,.205,'#bdb8ac','paving',true)}
  yield
 }
 for(let i=0;i<8;i++){const p=mix([-4349,3376],[-4369,3387],i/7);k.ground([[-2.2,-1.3],[2.2,-1.3],[2.2,1.3],[-2.2,1.3]].map(q=>marco(p,.5)(...q)),.215,i%2?'#a5705c':'#cbc5b8','paving',true)}
 yield
}
function* jardinHelechos(k){
 // Cascada: muro de piedra con la lámina de agua que cae al pozo.
 const [x,z]=cascada,y=k.altura(x,z)
 k.box([x,z-1],y-.5,7,3.4,1.2,'#4b4a41',0,'cement')
 k.box([x,z-.9],y+2.85,3,.12,1.4,'#6b675a')
 for(let i=0;i<9;i++){const a=[x-1.3+i*.325,z-.36];k.segment(a,y+2.85,[a[0],a[1]+.3+.08*(i%3)],y+.15,.05+.03*(i%2),i%2?'#cfdde0':'#e8f0f1')}
 if(!k.n)return
 for(let i=0;i<14;i++){const a=i*2.4,p=[x+cos(a)*(4.4+i%3),z+4+sin(a)*(7+i%2)];if(!dentro(p,rellano)&&!dentro(p,aguas.cascada)&&aLinea(p,senderos[8][2])>2)k.box(p,k.altura(...p)-.1,.9+.5*(i%3),.5+.3*(i%2),.8,i%2?'#77736a':'#67645b',a)}
 for(const [u,v] of [[-3.4,-1.4],[3.2,-1.6],[3.6,1.2]]){const p=[-4006+u,3320+v];k.box(p,k.altura(...p)+.1,1.1,.55,.8,'#7d786d',u)}
 if(k.n===2)for(let i=0;i<18;i++){const s=i%2?1:-1,p=[x+s*(3.4+.8*(i%3)),z+.6+i*.62];if(!dentro(p,aguas.cascada))arbustoOnce(k.b,...p,.9+.5*sin(i*3)**2,.1);if(lleno())yield}
 yield
}
function porteriaDibujo(k){
 // Plazoleta: busto de Mutis sobre pedestal de ladrillo y astas.
 const p=[-3972,3183],y=k.altura(...p)
 k.box(p,y+.1,1,1.35,1,'#8d4f3e',.3,'brick');k.box(p,y+1.45,.5,.34,.34,'#3a3f3c',.3)
 k.b.rod('solid','#3a3f3c',k.absolute(p,y+1.75),k.absolute(p,y+2.12),.17,.14,8)
 for(const q of [[-3963.6,3176.4],[-3962,3179.4]])k.segment(q,k.altura(...q),q,k.altura(...q)+7,.06,'#c4c8c6')
 // Pérgola de casetones entre la administración y las oficinas.
 const f=-.6,P=marco([-3994,3196.4],f),h=k.altura(-3994,3196)
 for(const s of [-1,1])for(const t of [-1,1])k.box(P(s*3.6,t*3.1),h,.35,3,.35,concreto,f)
 for(let i=-3;i<=3;i++){k.box(P(i*1.25,0),h+3,.14,.4,7,concreto,f);if(k.n)k.box(P(0,i*1.1),h+3,8,.4,.14,concreto,f)}
}
// --- Letrero de la Calle 63 -----------------------------------------------------------------------
// Letras metálicas sueltas en dos renglones y placa cuadrada con la palma calada, trazadas a mano
// sobre la foto de marzo de 2025. Cada letra es una lista de trazos en una caja de 10 de alto.
const arco=(x,y,rx,ry,a,b,n=7)=>Array.from({length:n+1},(_,i)=>[x+cos(a+(b-a)*i/n)*rx,y+sin(a+(b-a)*i/n)*ry])
const O=[7.4,[arco(3.7,5,2.6,3.9,0,2*PI,14)]],D=[6.4,[[[1.1,0],[1.1,10]],[[1.1,8.9],[2.4,8.9],...arco(2.2,5,3.1,3.9,PI/2,-PI/2,8),[1.1,1.1]]]],N=[7,[[[1.1,0],[1.1,10]],[[5.9,0],[5.9,10]],[[1.2,9.4],[5.8,.6]]]],A=[6.8,[[[1,0],[3.4,9.6]],[[5.8,0],[3.4,9.6]],[[1.9,2.8],[4.9,2.8]]]],T=[5.8,[[[2.9,0],[2.9,9]],[[.2,8.9],[5.6,8.9]]]],I=[2.4,[[[1.2,0],[1.2,10]]]]
const tilde=(g,x)=>[g[0],[...g[1],[[x-.4,11.1],[x+1.3,14]]]]
const glifos={J:[4.4,[[[3.2,10],[3.2,2.4],...arco(1.6,2.2,1.6,1.7,0,-PI*.75,5)]]],A,'Á':tilde(A,3.4),R:[6.3,[[[1.1,0],[1.1,10]],[[1.1,8.9],...arco(3,6.8,2.1,2.1,PI/2,-PI/2,6),[1.1,4.7]],[[3,4.6],[5.4,0]]]],D,'Í':tilde(I,1.2),I,N,
 B:[6.2,[[[1.1,0],[1.1,10]],[[1.1,8.9],...arco(2.9,7.1,1.9,1.8,PI/2,-PI/2,6),[1.1,5.3]],[[1.1,5.3],...arco(3,3.2,2.2,2.1,PI/2,-PI/2,6),[1.1,1.1]]]],O,T,C:[6.4,[arco(3.8,5,2.7,3.9,.8,2*PI-.8,11)]],E:[5.2,[[[1.1,0],[1.1,10]],[[1.1,8.9],[4.8,8.9]],[[1.1,5],[4.4,5]],[[1.1,1.1],[4.8,1.1]]]],G:[7.2,[[...arco(3.8,5,2.7,3.9,.8,2*PI-.55,11),[6.1,4.6],[4.2,4.6]]]]}
function* letrero(k){
 const c=[-3964.2,3134.6],P=marco(c,letreroGiro),y=k.altura(...c)+.2
 // Mira a la calle: quien lee, parado al norte, tiene el oriente a la izquierda.
 const plano=(u,h,d=0)=>k.absolute(P(-u,-d),y+h)
 const quad=(q,d,color)=>{cara(k,'solid',q.map(([u,h])=>plano(u,h,d)),color)}
 const trazo=(l,g,X,Y,e)=>{for(let i=1;i<l.length;i++){
  const [a,b]=[l[i-1],l[i]],m=hypot(b[0]-a[0],b[1]-a[1]),n=[-(b[1]-a[1])/m*g,(b[0]-a[0])/m*g],s=l.length>3?.12*g:0,v=[(b[0]-a[0])/m*s,(b[1]-a[1])/m*s]
  const q=[[a[0]-v[0]+n[0],a[1]-v[1]+n[1]],[b[0]+v[0]+n[0],b[1]+v[1]+n[1]],[b[0]+v[0]-n[0],b[1]+v[1]-n[1]],[a[0]-v[0]-n[0],a[1]-v[1]-n[1]]].map(([u,h])=>[X+u*e,Y+h*e])
  quad(q,.09,'#b9b2a9')
  if(k.n===2){quad(q,-.03,'#8f8880');for(const [s,t] of [[0,1],[2,3]])cara(k,'solid',[plano(...q[s],.09),plano(...q[t],.09),plano(...q[t],-.03),plano(...q[s],-.03)],'#857e76')}
 }}
 const ancho=t=>[...t].reduce((s,ch)=>s+(ch===' '?3:glifos[ch][0]+.7),-.7)
 for(const [texto,e,Y,X] of [['JARDÍN BOTÁNICO',.058,.98,-2.75],['DE BOGOTÁ',.056,.2,-1.5]]){
  let u=X
  for(const ch of texto){if(ch!==' '){const [w,l]=glifos[ch];for(const t of l){trazo(t,1.02,u,Y,e);if(lleno())yield}u+=(w+.7)*e}else u+=3*e}
  if(k.n)for(let s=X+.3;s<X+ancho(texto)*e;s+=1.1)k.segment(P(-s,.02),y-.3,P(-s,.02),y+Y+.1,.025,hierro)
 }
 // Placa de la palma: tronco curvo y siete hojas oscuras.
 const L=2.95,B=.9,S=.78
 quad([[L,B],[L+S,B],[L+S,B+S],[L,B+S]],.03,'#b9b2a9')
 const osc='#26302a',h=(u,v)=>[L+u*S,B+v*S]
 quad([h(.24,.02),h(.33,.02),h(.37,.6),h(.32,.6)],.045,osc)
 for(const [u,v,g] of [[.02,.42,.03],[.03,.66,.035],[.14,.88,.035],[.34,.97,.04],[.53,.88,.035],[.64,.66,.035],[.62,.42,.03]]){
  const m=[(u+.345)/2,(v+.6)/2+.09],n=(a,b)=>{const l=hypot(b[0]-a[0],b[1]-a[1]);return [-(b[1]-a[1])/l*g,(b[0]-a[0])/l*g]},p=n([.345,.6],[u,v])
  quad([h(.345,.6),h(m[0]+p[0],m[1]+p[1]),h(u,v),h(m[0]-p[0],m[1]-p[1])],.045,osc)
 }
 k.segment(P(-L-.4,.02),y-.3,P(-L-.4,.02),y+B,.04,hierro)
 yield
 // Jardinera de hojas grandes al pie y detrás, contra la reja.
 if(k.n===2)for(let i=0;i<16;i++){arbustoOnce(k.b,...P(3-i*.42,i%2?.75:1.7+(i%3)*.5),i%2?.55:1.1+.25*(i%4),.15);if(lleno())yield}
}
function* mobiliario(k){
 for(const [x,z,f] of bancas)if(celdaDe([x,z])===k.id){
  const c=[x,z],P=marco(c,f),y=k.altura(x,z)+.15
  for(const s of [-.65,.65])k.box(P(s,0),y,.08,.42,.45,'#2d302e',f)
  for(const t of [-.16,0,.16])k.box(P(0,t),y+.42,1.7,.05,.13,'#5a4030',f)
  if(k.n===2)for(const h of [.62,.8])k.box(P(0,.24),y+h,1.7,.12,.05,'#5a4030',f)
  if(lleno())yield
 }
 for(const [x,z,f] of senales)if(celdaDe([x,z])===k.id){
  const y=k.altura(x,z)
  k.segment([x,z],y,[x,z],y+2,.045,'#26342c');k.box([x,z],y+1.35,.62,.6,.07,'#1f4d35',f)
  if(k.n===2){k.box([x,z],y+1.42,.5,.18,.09,'#e6e8df',f);k.box([x,z],y+.85,.46,.32,.07,'#e6e8df',f)}
 }
}
export function* dibujar(b,t,n,_d,altura,T,mats={}){
 if(!celdasJardin.includes(t.id))return
 const k=tools(contado(b),altura,T,n),aqui=c=>celdaDe(c)===t.id
 k.id=t.id;k.estanque=!!mats.estanque
 for(const [nombre,r] of Object.entries(aguas))yield* espejoAgua(k,t.id,nombre,r)
 // Plazas de ladrillo rojo; las celdas traen el piso base, más claro.
 for(const r of [plazaPorteria,acceso,rellano,estacionamiento]){const q=recortar(r,t.id);if(q)k.ground(q,.19,r===rellano?'#a89c8b':'#cf937c','pavers',true);if(lleno())yield}
 for(const s of senderos)yield* sendero(k,t.id,s)
 for(const p of puentes)yield* puente(k,t.id,p)
 for(const d of domos)if(aqui(d.c))yield* invernadero(k,d)
 if(n)for(const p of pasillos)if(aqui(mix(...p,.5)))pasillo(k,p)
 yield
 for(const e of edificios)if(aqui(e[1]))yield* construccion(k,e)
 if(aqui([-4275,3360]))yield* centroVisitante(k)
 if(aqui(aula)){
  yield* aulaAmbiental(k);yield
  k.ground(rueda(octagono,4.7,8,PI/8),.212,'#a59f95','paving',true)
  yield* rosaleda(k);yield* ornamentales(k);yield* jardinHelechos(k)
  porteriaDibujo(k);yield;yield* letrero(k);yield
  // Gradería y plaza de piedra. En la realidad quedan hundidas; aquí van a nivel del terreno.
  for(let i=0;i<9;i++){const [a,b,c,d]=graderia,q=(s,v)=>mix(mix(a,b,s),mix(d,c,s),v);for(const s of [0,.5])k.ground([q(s,i/9),q(s+.5,i/9),q(s+.5,(i+.86)/9),q(s,(i+.86)/9)],.225,i%2?'#c9bda3':'#d3c8b0','paving',true);if(n)k.strip(q(0,(i+.93)/9),q(1,(i+.93)/9),.16,.226,'#7d7567','solid',true);if(lleno())yield}
  k.ground(plazaPiedra,.205,'#b6aa94','paving',true);yield;k.ground(llegadaTropicario,.206,'#cfc8ba','paving',true)
  for(const [a,b] of pretil())k.box(mix(a,b,.5),k.altura(...mix(a,b,.5)),dist(a,b)+.3,.62,.5,'#4a4742',atan2(b[1]-a[1],b[0]-a[0]),'cement')
  yield
  if(n)for(const [x,z,r,h] of [[-4061.5,3216.5,1.1,1.9],[-4092,3251,.9,1.4]])for(let i=0;i<8;i++){
   const a=i*PI/4,q=s=>[x+cos(a)*s,z+sin(a)*s],y=altura(x,z)+.2
   k.segment(q(.05),y,q(r*.35),y+h,.035,'#dfe9ea');k.segment(q(r*.35),y+h,q(r),y,.025,'#dfe9ea')
  }
  // Materas de concreto y redondas con lotos en el espejo de agua.
  if(n)for(const [x,z,r] of [[-4193,3326,.9],[-4186,3326.4,1.1],[-4171.4,3318,1],[-4173.6,3324.4,1.2],[-4166,3325.6,1.6],[-4205,3337.6,1],[-4219,3341,1.2]]){if(aqui([x,z])){const y=altura(x,z);b.rod('solid','#2d3230',k.absolute([x,z],y),k.absolute([x,z],y+.42),r,r*1.08,10);b.rod('solid','#5f8a4c',k.absolute([x,z],y+.4),k.absolute([x,z],y+.44),r*.9,r*.7,8)}}
  yield
 }
 if(aqui(herbal))yield* domoHerbal(k)
 if(aqui([-4265,3400]))yield* huerta(k)
 if(aqui(maloka))yield* malokaDibujo(k)
 if(t.id==='-17_14')yield* rotondaSur(k)
 // Islote de la laguna subxerofítica.
 if(n&&aqui([-4484,3367])){const q=rueda([-4484,3367],2.3,10);k.ground(q,.23,'#6f7a4c','solid',true);if(n===2)for(let i=0;i<5;i++)arbustoOnce(k.b,-4484+cos(i*2.4)*1.2,3367+sin(i*2.4)*1.2,.9+.2*i,.3);yield}
 if(n===2&&aqui([-3958,3230]))for(const [z0,l] of [[3218.4,5],[3226,5],[3232.4,5],[3239,5]])for(let i=0;i<7;i++){const x=-3964+i*2.5,z=z0+i*.55;k.strip([x,z],[x-.4,z+l],.12,.2,'#d8b548','solid',true)}
 if(n){yield* mobiliario(k);yield}
}
