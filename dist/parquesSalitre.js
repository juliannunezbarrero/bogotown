const tau=2*Math.PI
const zinc='#bfc5ba', charcoal='#30413e', brick='#9c6249', concrete='#c2b7a4'
const glass=['#8caa9e','#92ada2','#96b1a6','#8ba79a','#9bb1aa']
const mix=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t)
const len=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])
const yaw=(a,b)=>Math.atan2(b[1]-a[1],b[0]-a[0])
const ring=(q,i)=>q[(i+q.length)%q.length]
const cross=([x,z],[u,v],[r,s])=>(u-x)*(s-z)-(v-z)*(r-x)
const center=q=>q.reduce(([x,z],[a,b])=>[x+a/q.length,z+b/q.length],[0,0])

export function tools(b,altura,T,n){
 const pos=([x,z],h)=>[x,h,z]
 const absolute=([x,z],h)=>[x,h-altura(x,z),z]
 const segment=(a,y,q,h,r,c,flat=false)=>{
  const f=flat?pos:absolute
  if(Math.hypot(len(a,q),y-h)>.001)b.rod('solid',c,f(a,y),f(q,h),r,r,n===2?6:4)
 }
 function box(q,h,w,k,d,c,a=0,m='solid'){
  b.box(m,c,q[0],h+k*.5-altura(...q),q[1],w,k,d,a)
 }
 const dem=new Map()
 const zcache=(x,z)=>{
  const key=x*65536+z
  if(!dem.has(key))dem.set(key,altura(x,z))
  return dem.get(key)
 }
 function interp(x,z,step){
  const u=Math.floor((x+128)/step)*step-128,v=Math.floor((z+243)/step)*step-243
  const a=(x-u)/step,d=(z-v)/step
  const h=zcache(u,v),q=zcache(u+step,v+step)
  return a>d?h*(1-a)+zcache(u+step,v)*(a-d)+q*d:h*(1-d)+zcache(u,v+step)*(d-a)+q*a
 }
 const cota=([x,z])=>Math.max(0,interp(x,z,16)-altura(x,z),interp(x,z,8)-altura(x,z),interp(x,z,4)-altura(x,z))
 function ground(q,h,c,m='paving',conform=false){
  for(const indices of T.ShapeUtils.triangulateShape(q.map(([x,z])=>new T.Vector2(x,z)),[])){
   const tri=indices.map(i=>q[i])
   if(cross(...tri)>0)tri.reverse()
   const pending=[tri]
   while(pending.length){
    const p=pending.pop()
    const span=p.map((q,i)=>len(q,ring(p,i+1))),j=span.indexOf(Math.max(...span))
    if(conform&&span[j]>7.8){
     const A=p[j],B=ring(p,j+1),C=ring(p,j+2),M=mix(A,B,.5)
     pending.push([A,M,C],[M,B,C])
    }else{
     b.face(m,p.map(a=>pos(a,h+(conform?cota(a):0))),c,p.flatMap(([x,z])=>[(x%32)/2,(z%32)/2]))
    }
   }
  }
 }
 function skin(q,top,bottom,c,material='solid'){
  b.face(material,[absolute(q[1],bottom[1]),absolute(q[0],bottom[0]),absolute(q[0],top[0]),absolute(q[1],top[1])],c)
 }
 function strip(a,q,w,h,c,m='paving',conform=false){
  const l=len(a,q)
  if(l<.03)return
  const s=[(a[1]-q[1])*w/l/2,(q[0]-a[0])*w/l/2]
  ground([[a[0]+s[0],a[1]+s[1]],[q[0]+s[0],q[1]+s[1]],[q[0]-s[0],q[1]-s[1]],[a[0]-s[0],a[1]-s[1]]],h,c,m,conform)
 }
 return {b,n,altura,T,cota,pos,absolute,segment,box,ground,skin,strip}
}

function ccw(q){
 return q.reduce((s,[x,z],i)=>s+x*ring(q,i+1)[1]-z*ring(q,i+1)[0],0)>0?q:[...q].reverse()
}
function* rail(k,points,type,deck=false){
 const c=type==='m'?'#42677d':'#394944'
 const low=deck?.44:.22,high=deck?1.16:type==='j'?2.1:1.98
 for(let i=1;i<points.length;i++){
  const a=points[i-1],q=points[i],pieces=Math.ceil(len(a,q)/(k.n?2.7:5.8))
  for(let j=0;j<pieces;j++){
   const A=mix(a,q,j/pieces),B=mix(a,q,(j+1)/pieces)
   if(!deck){k.strip(A,B,.28,.185,brick,'solid')}
   for(const h of [low,high])k.segment(A,h,B,h,.045,c,true)
   k.segment(A,.12,A,high+.04,.053,c,true)
   const bars=k.n===2?Math.ceil(len(A,B)/(type==='m'?.3:.18)):k.n===1?4:0
   for(let s=1;s<bars;s++){
    const P=mix(A,B,s/bars)
    k.segment(P,low,P,high,.018,c,true)
   }
   if(j%6===5)yield
  }
  yield
 }
}

// Salitre Mágico. Todo el mobiliario se incorpora a los lotes de su celda.
const marfil='#f4eacf',oro='#efa72d',rojo='#bb3638',azul='#204870',acero='#303d49'
const carteles=[
 ['SALITRE MÁGICO','#763588'],['TAQUILLAS','#146353'],['RUEDA CAPITAL 360','#102d57'],
 ['avianca','#be2832'],['CHOCONES','#ab3032'],['APOCALIPSIS','#852037'],
 ['DRAKKO','#102e32'],['SILLAS VOLADORAS','#2a6279'],['MAGNUS','#1e4469'],
 ['CAFÉ','#864433'],['HELADOS','#116668'],['BOGOTÁ','#102d57'],
 ['SÚPER SHOT','#9b3733'],['DOBLE LOOP','#183761'],['SALIDA','#13654d'],['KARTS','#343d41']
]
function atlasParque(k,mats){
 if(!mats||typeof document==='undefined')return false
 if(mats.avisosMagico)return true
 const c=document.createElement('canvas')
 c.width=512;c.height=1024
 const g=c.getContext('2d')
 if(!g)return false
 g.textAlign='center';g.textBaseline='middle'
 for(const [i,[nombre,color]] of carteles.entries()){
  g.fillStyle=color;g.fillRect(0,i*64,512,64)
  g.fillStyle=i===2?'#ffdb6a':'#fffefa'
  g.font=(i===3?'bold ':'italic 900 ')+'49px Arial, sans-serif'
  g.save();g.translate(256,i*64+34)
  g.scale(458/Math.max(1,g.measureText(nombre).width),1)
  g.fillText(nombre,0,0);g.restore()
 }
 const map=new k.T.CanvasTexture(c)
 map.colorSpace=k.T.SRGBColorSpace;map.anisotropy=4
 mats.avisosMagico=new k.T.MeshBasicMaterial({map})
 return true
}
function local(k,c,f=0){
 const y=k.altura(...c),u=Math.cos(f),v=Math.sin(f)
 const p=(x,z)=>[c[0]+x*u-z*v,c[1]+x*v+z*u]
 const pt=([x,h,z])=>k.absolute(p(x,z),h+y)
 const caja=(x,h,z,w,H,d,color,a=0)=>k.box(p(x,z),y+h,w,H,d,color,f+a)
 const tubo=(a,b,r,color,s=r,N=k.n===2?7:5)=>k.b.rod('solid',color,pt(a),pt(b),r,s,N)
 function aviso(i,x,h,z,w,H,lado=1){
  caja(x,h,z,w,H,.16,carteles[i][1])
  if(!k.avisos)return
  const A=x-lado*w/2,B=x+lado*w/2,Z=z+lado*.09,V=1-i/16
  k.b.face('avisosMagico',[[A,h,Z],[B,h,Z],[B,h+H,Z],[A,h+H,Z]].map(pt),0xffffff,
   [0,V-.061,1,V-.061,1,V-.001,0,V-.001])
 }
 const chapa=(q,color)=>{
  const vs=q.map(pt)
  k.b.face('solid',vs,color)
  k.b.face('solid',vs.slice().reverse(),color)
 }
 return {p,pt,caja,tubo,aviso,chapa}
}
// El 727 se orienta con la cola y la nariz de la huella 1234739921.
const jet=[-3378.9,2960.2],rumboJet=.753
function* avion(k){
 const {caja,tubo,aviso,chapa}=local(k,jet,rumboJet)
 const blanco='#f3f0e9',motor='#c62933'
 const secciones=[[-21,4.6,.25],[-17,4.2,1.21],[-12,3.9,1.86],[13.8,3.9,1.86],[16.8,3.81,1.67],[18.65,3.44,1.26],[20.2,3.26,.73],[21,3.25,.09]]
 for(let i=1;i<secciones.length;i++){
  const [x,y,r]=secciones[i-1],[X,Y,R]=secciones[i]
  tubo([x,y,0],[X,Y,0],r,blanco,R,k.n?16:10)
 }
 for(const s of [-1,1]){
  chapa([[4,3,s*1.2],[-10.75,4.22,s*16.4],[-13.2,4.22,s*16.4],[-3,3,s*1.2]],'#c0c9cb')
  tubo([4,3,s*1.2],[-10.75,4.22,s*16.4],.18,zinc,.055)
  tubo([-3,3,s*1.2],[-13.2,4.22,s*16.4],.13,charcoal,.044)
  chapa([[-16.3,11.3,0],[-21.1,11.3,s*5.95],[-22.2,11.3,s*5.95],[-20.4,11.3,0]],motor)
  tubo([-16.5,4.95,s*2.6],[-11,4.95,s*2.6],.64,motor,.83,10)
  tubo([-11.1,4.95,s*2.6],[-10.89,4.95,s*2.6],.84,zinc,.84,10)
  tubo([-10.88,4.95,s*2.6],[-10.86,4.95,s*2.6],.8,'#262e37',.01,10)
  caja(-13.2,4.72,s*1.92,2.8,.26,1.7,zinc)
  tubo([-1.95,.68,s*3.2],[-1.95,3.12,s*3.2],.18,zinc)
  for(const x of [-2.46,-1.42])tubo([x,.75,s*2.8],[x,.75,s*3.65],.54,charcoal)
  if(k.n){
   for(let j=0;j<36;j++){
    const x=-10.5+j*.672
    if(Math.abs(x-8)<2.9)continue
    caja(x,4.04,s*1.842,.253,.36,.049,acero)
   }
   aviso(3,8,3.66,1.89*s,5.35,1.04,s)
   caja(13.44,3.48,1.77*s,1.06,1.61,.17,'#c0c6c7')
   caja(13.44,3.54,1.87*s,.91,1.46,.05,blanco)
   caja(13.44,4.27,1.91*s,.32,.32,.04,acero)
   for(let j=0;j<4;j++)caja(16.3+j*.69,4.32-j*.09,(1.58-j*.24)*s,.65,.53,.2,acero,-s*.35)
  }
  yield
 }
 chapa([[-14,5,0],[-18,11.65,0],[-21.2,11.65,0],[-20.65,4.6,0]],motor)
 tubo([-20.2,6,0],[-14.1,6,0],.83,motor,.86,10)
 tubo([-14.09,6,0],[-14.07,6,0],.76,acero,.01,10)
 tubo([14,.65,0],[14,2.55,0],.135,zinc)
 tubo([14,.64,-.41],[14,.64,.41],.45,charcoal)
 caja(13.42,3.29,-2.69,1.77,.19,1.69,zinc)
 for(let i=0;i<18;i++)caja(13.42,3.1-i*.175,-3.72-i*.31,1.73,.22,.34,marfil)
 for(const x of [12.6,14.24]){
  tubo([x,3.4,-3.53],[x,.25,-9.12],.1,acero)
  tubo([x,4.46,-3.53],[x,1.31,-9.12],.047,motor)
  for(let i=0;i<=6;i++)tubo([x,3.4-i*.525,-3.53-i*.93],[x,4.46-i*.525,-3.53-i*.93],.039,zinc)
 }
 yield
}
function* arcoMagico(k,c,f){
 const {p,caja,tubo,aviso}=local(k,c,f)
 // El corredor de taquillas desemboca en una plazoleta de ladrillo.
 k.ground([p(-9,-10),p(9,-10),p(9,18),p(-9,18)],.216,'#d8b59c','pavers',true)
 yield
 for(const s of [-1,1]){
  const x=s*6.25
  caja(x,.15,0,4.8,3.3,5.3,'#e8a13c')
  for(const dx of [-2.37,2.37]){
   tubo([x+dx,0,2.6],[x+dx,5.48,2.6],.36,'#258676')
   caja(x+dx,4.85,2.6,1.04,.41,1.02,marfil)
  }
  for(const dx of [-1.08,1.08]){
   caja(x+dx,1.09,2.69,1.85,1.54,.2,azul)
   caja(x+dx,1.01,2.93,2.1,.14,.74,marfil)
   if(k.n)for(let i=-1;i<=1;i++)caja(x+dx+i*.51,1.1,2.82,.053,1.5,.09,zinc)
  }
  aviso(1,x,2.73,2.78,3.7,.65)
 }
 caja(0,3.52,0,19,.51,6.3,'#e56c33')
 for(let j=0;j<24;j++){
  const a=j*Math.PI/24,b=(j+1)*Math.PI/24
  for(const [r,h,color] of [[9.6,3.6,'#e7712c'],[9.6,4.08,oro],[9.6,4.52,'#ed8434']]){
   const q=t=>[r*Math.cos(t),h+3.55*Math.sin(t),2.74]
   tubo(q(a),q(b),.31,color)
  }
 }
 aviso(0,0,5.55,3.27,13.2,2.02)
 aviso(11,0,4.43,3.29,4.65,1.12)
 for(const x of [-3,-1.7,1.7,3]){
  caja(x,.23,0,.35,1.15,1.22,'#308d82')
  caja(x,1.38,0,.4,.15,1.22,acero)
 }
 yield
}

// Perfil en el plano largo de la atracción. La recta baja atraviesa la
// estación, mientras el retorno pasa de canto en el lazo interior.
function* drakko(k){
 const f=1.135,{pt,caja,tubo,aviso}=local(k,[-3334,3099],f)
 const turquesa='#159a92',negro='#23333d'
 const guia=[[-14,2,0],[0,2,0],[14,2,0],[19.6,4.4,0],[22.7,10,.2],[22.9,23,2.4],
  [21.8,35,4],[18.6,42,4],[12,46,4],[0,46.6,4],[-12,46,4],[-18,43,4],[-21.4,37,4],
  [-20,28,4],[-13,20,4],[1,13,4],[8,17,4],[8,24,3.9],[1,29,2.3],[-7,26,1],[-16,18,0],[-21,11,0],[-20,5.3,0]]
 const path=new k.T.CatmullRomCurve3(guia.map(a=>new k.T.Vector3(...a)),true)
 const N=[55,91,154][k.n]
 const seccion=t=>{
  const p=path.getPointAt(t),u=path.getTangentAt(t)
  const normal=new k.T.Vector3(-u.y,u.x,0).normalize(),ancho=u.clone().cross(normal)
  const giro=p.y>41?tau*Math.max(0,Math.min(1,(10-p.x)/20)):0
  normal.applyAxisAngle(u,giro);ancho.applyAxisAngle(u,giro)
  return (x,h=0)=>pt(p.clone().addScaledVector(ancho,x).addScaledVector(normal,h).toArray())
 }
 let a=seccion(0)
 for(let i=1;i<=N;i++){
  const b=seccion(i/N)
  for(const s of [-.67,.67])k.b.rod('solid',turquesa,a(s),b(s),.115,.115,5)
  k.b.rod('solid',turquesa,a(0,-.53),b(0,-.53),.222,.222,6)
  if(k.n)for(const s of [-.67,.67])k.b.rod('solid',turquesa,a(s),a(0,-.53),.094,.094,4)
  a=b
  if(i%16===0)yield
 }
 yield
 for(const x of [-18,-9,9,18]){
  const h=Math.abs(x)===18?42.45:45.8
  for(const z of [-2.2,6.8]){
   tubo([x,0,z],[x,h,z],.31,negro)
   caja(x,0,z,1.6,.94,1.6,zinc)
   for(let i=0;i<4;i++){
    const a=[x,1+i*10,z],b=[x-Math.sign(x)*5,11+i*10,z]
    tubo(a,b,.151,negro)
    tubo([b[0],a[1],z],[x,b[1],z],.151,negro)
    tubo([x,b[1],z],b,.163,negro)
   }
   tubo([x-Math.sign(x)*5,0,z],[x-Math.sign(x)*5,41,z],.218,negro)
  }
  tubo([x,h,-2.2],[x,h,6.8],.24,negro)
  tubo([x,h-2,6.8],[x,h,4],.18,negro)
  yield
 }
 caja(0,.2,0,21,1.18,8.4,negro)
 caja(0,6.1,-.4,21,.38,9,turquesa)
 for(const u of [-9,-4,4,9])for(const v of [-4,3.3])caja(u,1.38,v,.27,4.76,.27,negro)
 aviso(6,0,4.96,-5,11,2,-1)
 for(let j=-3;j<=2;j++){
  caja(j*1.58,2.42,0,1.49,.44,1.83,rojo)
  for(const z of [-.46,.46])caja(j*1.58-.4,2.83,z,.24,.84,.73,negro)
 }
 yield
}

function* choque(k){
 const {aviso,tubo,caja}=local(k,[-3370,2825.4],1.81)
 caja(0,.07,0,26,.32,14,acero)
 caja(0,5.8,0,27,.37,15,rojo)
 for(const s of [-1,1]){
  caja(0,.39,s*6.98,26,.68,.22,oro)
  caja(0,4.82,s*7.28,27,1,.32,azul)
  for(let i=-12;i<=12;i+=4)caja(i,.12,s*6.95,.22,5.74,.22,rojo)
  if(k.n)for(let i=-13;i<=13;i++){
   caja(i,5.18,s*7.48,.94,.19,.13,marfil)
   caja(i*.99,4.95,s*7.51,.17,.17,.16,i%2?oro:rojo)
  }
  aviso(4,0,5.24,s*7.7,11,1.94,s)
  yield
 }
 if(!k.n)return
 for(let j=0;j<10;j++){
  const x=-9+(j%5)*4.5,z=3*Math.cos(2.5*j),a=j*1.92
  caja(x,.43,z,2.33,.29,1.55,charcoal,a)
  caja(x,.72,z,2,.47,1.27,[rojo,oro,'#338c94'][j%3],a)
  caja(x,1.2,z,.66,.38,1.01,acero,a)
  tubo([x,1.2,z],[x-.58,5.79,z],.028,zinc)
 }
 yield
}
function* apocalipsis(k){
 const {aviso,tubo,caja}=local(k,[-3379.5,2855.3],1.81)
 caja(0,.08,0,18,.49,14,zinc)
 for(const s of [-1,1]){
  const x=s*7.36
  for(const z of [-5.8,5.8])tubo([x,.4,z],[x,12,0],.72,rojo,.42,8)
  tubo([x-1,12,0],[x+1,12,0],1.05,oro)
  tubo([x,8.2,-6.2],[x,14.4,3.9],.48,oro)
  tubo([x,13.5,2.45],[x,14.7,4.4],1.05,rojo)
 }
 tubo([-7.6,8.2,-6.2],[7.6,8.2,-6.2],.45,acero)
 caja(0,6.99,-6.2,13.4,.43,2.5,rojo)
 for(let i=-8;i<=8;i++){
  caja(i*.75,7.4,-5.7,.65,1.4,.31,oro)
  if(k.n)tubo([i*.75,8.63,-6.01],[i*.75,7.83,-6.7],.091,rojo)
 }
 aviso(5,0,6.76,-7.6,12,1.25,-1)
 yield
}
function* sillas(k,c){
 const {tubo,aviso,caja}=local(k,c)
 tubo([0,.1,0],[0,.35,0],6.65,'#cc9c69',6.65,20)
 tubo([0,.25,0],[0,9.7,0],1.27,'#248494',.7,12)
 tubo([0,8.42,0],[0,9.45,0],5,oro,5,24)
 tubo([0,9.45,0],[0,11.2,0],5,rojo,.3,24)
 for(let i=0;i<18;i++){
  const a=i*tau/18,x=Math.cos(a),z=Math.sin(a)
  const color=[oro,'#e05349','#2086a5'][i%3]
  caja(x*5,8.52,z*5,.26,.9,1.6,color,a)
  if(!k.n)continue
  for(const s of [-.27,.27])tubo([x*4.6-z*s,8.42,z*4.6+x*s],[x*4.75-z*s,1.54,z*4.75+x*s],.022,acero)
  caja(x*4.75,1.45,z*4.75,.66,.18,.63,color,a)
  caja(x*4.99,1.56,z*4.99,.17,.55,.63,color,a)
 }
 aviso(7,0,8.38,5.29,6.5,1.24)
 yield
}
function* caballitos(k,c){
 const {tubo,caja}=local(k,c)
 tubo([0,.11,0],[0,.46,0],4.7,rojo,4.7,24)
 tubo([0,.45,0],[0,5.11,0],1.28,oro,.8,14)
 for(let j=0;j<12;j++){
  const a=j*tau/12,x=Math.cos(a)*3.16,z=Math.sin(a)*3.16
  const color=j%2?marfil:'#be7a49',h=1.44+.28*Math.sin(a*3)
  tubo([x,.45,z],[x,5.14,z],.04,oro)
  caja(x,h,z,.44,.44,1.14,color,a)
  caja(x,h+.41,z,.5,.16,.55,rojo,a)
  const p=(u,b,v)=>[x+Math.cos(a)*u-Math.sin(a)*v,h+b,z+Math.sin(a)*u+Math.cos(a)*v]
  tubo(p(0,.19,.36),p(0,.94,.61),.19,color,.13)
  tubo(p(0,.93,.61),p(0,.78,.99),.15,color,.1)
  if(k.n===2)for(const s of [-1,1])for(const d of [-1,1])tubo(p(s*.14,.1,d*.32),p(s*.14,-.48,d*.52),.071,color,.05)
 }
 yield
}

// Explanadas, bifurcaciones e islas interiores del parque, separadas por celda.
const explanadas={"-13_11":[[[[-3286.4,2623.74],[-3298.7,2648.4],[-3316.63,2649.48],[-3340.22,2672.68],[-3343.87,2701.4],[-3330.15,2718.13],[-3327.68,2728.21],[-3334.1,2737.13],[-3336.05,2755.49],[-3345.97,2772.44],[-3345.4,2789.91],[-3355.32,2809.49],[-3365.94,2813.29],[-3369.78,2829.0],[-3300.15,2829.0],[-3298.19,2818.78],[-3295.46,2793.47],[-3282.13,2753.84],[-3287.82,2751.68],[-3284.55,2741.2],[-3282.75,2712.06],[-3273.78,2686.04],[-3253.24,2663.32],[-3224.42,2665.55],[-3209.79,2657.21],[-3202.02,2643.76],[-3202.02,2628.24],[-3209.79,2614.79],[-3223.24,2607.02],[-3231.0,2606.0],[-3244.2,2608.67]],[[-3325.62,2785.97],[-3321.26,2775.0],[-3308.38,2773.72],[-3310.07,2790.65],[-3323.98,2805.57]],[[-3317.08,2746.02],[-3309.92,2744.12],[-3306.21,2736.18],[-3290.94,2734.41],[-3290.11,2747.17],[-3318.38,2755.86]],[[-3263.86,2664.5],[-3269.69,2673.22],[-3289.22,2670.47],[-3292.83,2660.04],[-3281.57,2646.4],[-3270.68,2647.07]]]],
 "-13_12":[[[[-3380.15,2871.42],[-3397.13,2881.57],[-3390.73,2894.27],[-3385.2,2893.74],[-3404.35,2899.23],[-3406.96,2902.41],[-3405.69,2905.96],[-3402.41,2906.96],[-3385.66,2902.77],[-3368.27,2893.45],[-3363.77,2894.1],[-3356.41,2917.19],[-3372.31,2932.74],[-3362.95,2965.0],[-3362.91,2980.15],[-3366.6,2994.42],[-3349.56,3011.86],[-3340.35,3032.08],[-3342.31,3047.16],[-3352.51,3059.63],[-3336.66,3077.97],[-3334.36,3085.0],[-3304.31,3085.0],[-3310.27,3060.33],[-3322.83,3027.58],[-3323.95,3003.79],[-3319.45,2987.32],[-3313.77,2980.81],[-3306.09,2955.09],[-3293.24,2955.46],[-3282.47,2960.47],[-3270.75,2975.86],[-3266.06,2991.69],[-3253.52,3017.2],[-3244.34,3025.6],[-3235.02,3038.2],[-3240.02,3058.37],[-3225.27,3060.8],[-3217.1,3031.22],[-3219.52,3017.92],[-3231.61,3014.87],[-3247.06,2995.35],[-3254.55,2972.66],[-3267.59,2963.16],[-3277.59,2945.29],[-3278.41,2932.54],[-3280.15,2932.81],[-3234.24,2906.99],[-3246.22,2897.63],[-3282.97,2915.01],[-3299.57,2917.42],[-3311.5,2926.45],[-3322.27,2919.48],[-3320.41,2906.38],[-3336.64,2907.99],[-3347.3,2893.4],[-3336.55,2890.52],[-3319.01,2892.59],[-3319.74,2900.31],[-3318.88,2892.2],[-3310.01,2880.37],[-3300.15,2829.0],[-3369.78,2829.0]],[[-3334.59,2935.61],[-3342.47,2914.75],[-3330.91,2916.08],[-3323.44,2932.21]]]],
 "-13_13":[[[[-3328.11,3104.09],[-3327.67,3119.34],[-3317.13,3141.55],[-3288.34,3128.0],[-3303.3,3089.19],[-3304.31,3085.0],[-3334.36,3085.0]]]]}
function* pisoParque(k,id){
 for(const [exterior,...huecos] of explanadas[id]??[]){
  const anillo=r=>r.map(a=>new k.T.Vector2(...a)),puntos=[exterior,...huecos].flat()
  const indices=k.T.ShapeUtils.triangulateShape(anillo(exterior),huecos.map(anillo))
  let lote=0
  for(const t of indices){
   const pendiente=[t.map(i=>puntos[i])]
   while(pendiente.length){
    const q=pendiente.pop(),d=q.map((a,i)=>len(a,ring(q,i+1)))
    const j=d.indexOf(Math.max(...d))
    if(d[j]>9){
     const a=q[j],b=ring(q,j+1),c=ring(q,j+2),m=mix(a,b,.5)
     pendiente.push([a,m,c],[m,b,c])
     continue
    }
    if(cross(...q)>0)q.reverse()
    k.b.face('road',q.map(p=>k.pos(p,.19+k.cota(p))),0xe1deda,q.flatMap(([x,z])=>[x/6.3,z/6.3]))
    if(++lote%72===0)yield
   }
  }
  yield
 }
}
function* carpa(k,c,r,tono=marfil){
 const {tubo,chapa}=local(k,c)
 const N=32
 const borde=j=>{
  const a=tau*j/N,d=r*(.91+.09*Math.cos(a*8))
  return [d*Math.cos(a),r*.31+.54*Math.cos(a*8),d*Math.sin(a)]
 }
 for(let i=0;i<N;i++){
  const a=borde(i),b=borde(i+1)
  const sube=([x,y,z])=>[x*.48,y*.5+r*.23,z*.48]
  const color=tono===marfil?tono:(i%8<4?tono:oro)
  chapa([a,b,sube(b),sube(a)],color)
  chapa([sube(a),sube(b),[0,r*.65,0]],color)
  if(i%4===0)tubo([a[0],.08,a[2]],a,.11,acero)
  if(i%16===15)yield
 }
}
function* quiosco(k,q,f,i){
 const {caja,aviso,tubo}=local(k,q,f)
 const color=i===9?'#ba5640':'#26878c'
 caja(0,.17,0,5.6,1.05,3.6,color)
 caja(0,1.22,0,5.9,.16,4.1,marfil)
 caja(0,1.38,-1.6,5.5,2,.28,acero)
 for(const s of [-1,1])caja(2.61*s,1.38,1.64,.18,1.86,.18,marfil)
 for(let j=-5;j<=5;j++)caja(j*.58,3.17,0,.58,.36,4.5,j%2?color:marfil)
 aviso(i,0,3.5,2.04,4.32,.93)
 if(k.n)for(let j=0;j<7;j++)tubo([j*.36-1.1,1.38,1],[j*.36-1.1,1.82,1],.12,[rojo,oro,azul][j%3])
 yield
}
function* terraza(k,c,f){
 const {p,caja,tubo}=local(k,c,f)
 for(let i=-1;i<=1;i++)for(const v of [-3,3]){
  const u=i*5.45
  caja(u,.17,v,5.43,.11,5.96,'#c6986a')
  tubo([u,.22,v],[u,2.84,v],.055,acero)
  tubo([u,1.01,v],[u,1.1,v],.97,marfil,.97,12)
  tubo([u,2.58,v],[u,3.22,v],1.94,i%2?oro:marfil,.04,12)
  for(const s of [-1,1]){
   const q=p(u+s*1.22,v)
   k.box(q,k.altura(...q)+.23,.46,.57,1.54,rojo,f)
  }
 }
 yield
}
function* pistaKarts(k){
 const traza=[[-3293,2994],[-3281,2984],[-3272,2982],[-3268,2988],[-3272,2997],[-3269,3005],[-3254,3016],[-3251,3024],[-3256,3031],[-3264,3028],[-3275,3019],[-3283,3018],[-3296,3021],[-3302,3016],[-3301,3005]]
 const path=new k.T.CatmullRomCurve3(traza.map(([x,z])=>new k.T.Vector3(x,0,z)),true)
 const N=k.n===2?112:60
 const q=(i,s)=>{
  const a=path.getPointAt(i/N),u=path.getTangentAt(i/N)
  return [a.x-u.z*s,a.z+u.x*s]
 }
 for(let i=0;i<N;i++){
  const panel=[q(i,-2.72),q(i,2.72),q(i+1,2.72),q(i+1,-2.72)]
  k.b.face('road',panel.map(p=>k.pos(p,.244+k.cota(p))),0xffffff,panel.flatMap(([x,z])=>[x/6.3,z/6.3]))
  for(const s of [-2.86,2.86])k.segment(q(i,s),.38,q(i+1,s),.38,.19,i%4<2?rojo:marfil,true)
  if(i%20===19)yield
 }
 yield
}
// Recorridos interiores por las explanadas. Los resuelve el sistema de
// peatones del barrio contra los mismos obstáculos que encuentra el jugador.
const paseosMagico={
 '-13_11':[
  [[-3247,2620],[-3216,2650]],[[-3291,2675],[-3303,2711]],
  [[-3330,2755],[-3338,2786],[-3347,2815]],[[-3296,2762],[-3304,2798],[-3311,2826]]
 ],
 '-13_12':[
  [[-3359,2830],[-3363,2860],[-3366,2884]],[[-3313,2830],[-3317,2867]],
  [[-3360,2881],[-3354,2902]],[[-3361,2937],[-3353,2962],[-3342,2988]],
  [[-3341,2958],[-3301,2939]],[[-3344,2943],[-3327,2980]],
  [[-3338,3002],[-3331,3028],[-3329,3050]],[[-3320,3057],[-3318,3081]],
  [[-3279,2958],[-3262,2981]],[[-3230,3042],[-3231,3058]]
 ],
 '-13_13':[[[-3319,3087],[-3304,3115]]]
}
const lucesParque={
 '-13_11':[[-3336,2687],[-3286,2682],[-3328,2739],[-3341,2773],[-3301,2785],[-3350,2812]],
 '-13_12':[[-3362,2841],[-3363,2872],[-3334,2883],[-3356,2931],[-3349,2977],[-3320,2950],[-3337,3017],[-3320,3045],[-3266,2970],[-3232,3040]],
 '-13_13':[[-3306,3110]]
}
function* mobiliarioMagico(k,id){
 if(!k.n)return
 for(const q of lucesParque[id]){
  const {caja,tubo}=local(k,q,-.474)
  tubo([0,.05,0],[0,5.67,0],.108,acero,.07)
  tubo([0,.15,0],[0,.53,0],.21,zinc,.18)
  for(const s of [-1,1]){
   tubo([0,5.6,0],[s*.94,6.12,0],.054,acero)
   caja(s*.93,6.1,0,.65,.16,.36,acero)
   caja(s*.93,6.044,0,.55,.061,.32,marfil)
  }
  if(k.n===2){
   for(let j=0;j<4;j++)caja(-1.77,.65,j*.142,2,.081,.113,'#995438')
   for(const x of [-2.5,-1.04])caja(x,.18,.2,.116,.47,.49,acero)
   tubo([.85,.2,0],[.85,1.07,0],.28,'#29616b',.31,10)
   tubo([.85,1.07,0],[.85,1.15,0],.33,acero,.31,10)
  }
  yield
 }
}
function* cubierta(k,c,f,w,d,h,color){
 const {caja,chapa,tubo}=local(k,c,f)
 for(const s of [-1,1]){
  const v=d*.5*s
  chapa([[-w/2,h,v],[w/2,h,v],[w/2,h+2.1,0],[-w/2,h+2.1,0]],color)
  caja(0,h-.35,v,w,.38,.18,color)
  for(let j=0;j<=8;j++){
   const x=w*(j/8-.5)
   tubo([x,0,v],[x,h,v],.102,zinc)
   tubo([x,h+.03,v],[x,h+2.14,0],.08,zinc)
  }
 }
 yield
}
function* dobleLoop(k){
 // Dos inversiones desplazadas. Se conserva el camino de regreso hacia
 // la estación por el lado de la avenida.
 const {pt,caja,aviso,tubo}=local(k,[-3359,3030],1.196)
 const amarillo='#edbd4b',negro='#363f49'
 const pasos=[28,42,60][k.n]
 const seccion=t=>{
  const a=t*tau*2,r=9.32
  return (w,h=0)=>pt([-19+38*t+r*Math.sin(a),3.15+r-(r-h)*Math.cos(a),-3+w+(t-.5)*6.8])
 }
 let a=seccion(0)
 for(let i=1;i<=pasos;i++){
  const b=seccion(i/pasos)
  for(const s of [-.63,.63])k.b.rod('solid',amarillo,a(s),b(s),.119,.119,6)
  k.b.rod('solid',amarillo,a(0,-.48),b(0,-.48),.16,.16,5)
  if(k.n)k.b.rod('solid',amarillo,a(-.68),a(.68),.075,.075,4)
  a=b
  if(i%22===0)yield
 }
 yield
 for(const s of [-1,1]){
  for(const z of [-5.4,-.6]){
   tubo([s*9.5,.1,z],[s*9.5,22.3,z],.19,negro)
   tubo([s*17,.1,z],[s*9.5,19.5,z],.15,negro)
   tubo([s*9.5,22.3,z],[s*9.5,22.3,-3],.16,negro)
  }
  for(let i=0;i<14;i++){
   const p=(j,w)=>{
    const r=7-w-s*1.7
    return [s*(19+r*Math.sin(j*Math.PI/14)),3.15+(j/14)*5,4+s*1.7-r*Math.cos(j*Math.PI/14)]
   }
   for(const w of [-.63,.63])tubo(p(i,w),p(i+1,w),.119,amarillo)
   if(k.n)tubo(p(i,-.66),p(i,.66),.072,amarillo)
   if(i%4===2)tubo(p(i,0),[p(i,0)[0],0,p(i,0)[2]],.163,negro)
  }
 }
 for(const w of [-.63,.63])tubo([-19,8.15,11+w],[19,8.15,11+w],.119,amarillo)
 for(let x=-18;x<=18;x+=3){
  tubo([x,8.15,10.34],[x,8.15,11.66],.085,amarillo)
  if(x%9===0)tubo([x,0,11],[x,8.15,11],.18,negro)
 }
 caja(0,1.1,-6.1,13,1.21,4.2,acero)
 for(const x of [-6,6])caja(x,2.3,-7.9,.15,4.6,.15,negro)
 caja(0,6.81,-6,14,.31,6,'#258664')
 aviso(13,0,5.52,-9.1,10,1.4,-1)
 yield
}

function* plazas(k,id){
 yield* mobiliarioMagico(k,id)
 yield* pisoParque(k,id)
 if(id==='-13_11'){
  yield* carpa(k,[-3301,2668],6,azul)
  yield* carpa(k,[-3314,2715],6,azul)
  yield* carpa(k,[-3305,2763],6,acero)
  yield* terraza(k,[-3320,2789],-.45)
  yield* quiosco(k,[-3311,2784],1.9,10)
  const {tubo}=local(k,[-3231,2636])
  for(let i=0;i<44;i++){
   const a=i*tau/44,b=(i+1)*tau/44
   tubo([10*Math.cos(a),.21,10*Math.sin(a)],[10*Math.cos(b),.21,10*Math.sin(b)],.18,oro)
  }
  yield
 }
 if(id==='-13_12'){
  yield* avion(k)
  yield* cubierta(k,[-3276,2913],-.464,38,17,5.7,'#e9e8dd')
  yield* cubierta(k,[-3297,2824],1.81,34,12,4.7,'#9c7363')
  yield* dobleLoop(k)
  yield* choque(k)
  yield* apocalipsis(k)
  yield* carpa(k,[-3337,2832],18.1)
  yield* carpa(k,[-3349,2900],5.2,acero)
  yield* quiosco(k,[-3349,2886],.16,9)
  yield* quiosco(k,[-3328,2902],1.8,10)
  yield* terraza(k,[-3326,2861],-.51)
  yield* pistaKarts(k)
  const {caja,tubo}=local(k,[-3349,2872])
  // En el anillo infantil, los vástagos nacen del disco bajo el tejadillo.
  tubo([0,.56,0],[0,4.44,0],.68,oro)
  tubo([0,3.18,0],[0,4.55,0],10.12,rojo,.32,24)
  for(let i=0;i<20;i++){
   const a=i*tau/20,x=Math.cos(a)*9,z=Math.sin(a)*9
   tubo([x,.1,z],[x,2.9,z],.09,zinc)
   caja(x,.82,z,1.45,.84,1.95,i%2?rojo:marfil,a)
  }
  tubo([0,.13,0],[0,.61,0],10.8,'#d9c9b6',10.8,24)
  yield
 }
 if(id==='-13_13')yield* drakko(k)
}

function* rueda(k,q){
 const c=mix(q[0],q[3],.5), f=yaw(q[1],q[2]),base=k.altura(...c)
 const pos=(u,v=0)=>[c[0]+u*Math.cos(f)-v*Math.sin(f),c[1]+u*Math.sin(f)+v*Math.cos(f)]
 const r=19.6,cy=base+23.1
 const N=k.n===2?64:k.n===1?40:28
 const spot=(a,s,radius=r)=>[pos(Math.cos(a)*radius,s),cy+Math.sin(a)*radius]
 const rod=(a,b,s,c=zinc)=>k.segment(a[0],a[1],b[0],b[1],s,c)
 for(const s of [-1,1]){
  for(const u of [-10,10])rod([pos(u,s*7),base-.4],[pos(0,s*1.23),cy],.58)
  for(let i=0;i<N;i++){
   const a=i*tau/N,b=(i+1)*tau/N
   rod(spot(a,s*1.28),spot(b,s*1.28),.115)
   rod(spot(a,s*1.28,r-.73),spot(b,s*1.28,r-.73),.083)
   if(k.n>0)rod(spot(a,s*1.28),spot(b,-s*1.28,r-.73),.065)
   if(i%2===0)rod([pos(0,s*1.28),cy],spot(a,s*1.28),.078)
   if(i%16===15)yield
  }
 }
 rod([pos(0,-2.25),cy],[pos(0,2.25),cy],.94,'#a4b0aa')
 for(let i=0;i<24;i++){
  const [p,y]=spot(i*tau/24,0),cap=k.n===2?10:6
  rod([p,y],[p,y-.58],.1)
  rod([p,y-2.5],[p,y-2.14],.97,charcoal)
  rod([p,y-.76],[p,y-.51],.96,zinc)
  k.b.rod('solid','#465c61',k.absolute(p,y-2.15),k.absolute(p,y-.75),.84,.84,cap)
  if(k.n===2)for(let j=0;j<10;j++){
   const a=j*tau/10,P=[p[0]+Math.cos(a)*.856,p[1]+Math.sin(a)*.856]
   rod([P,y-2.14],[P,y-.78],.026,zinc)
  }
  if(i%6===5)yield
 }
 const {aviso,tubo,caja}=local(k,c,f)
 for(const s of [-1,1]){
  aviso(2,0,21.75,s*2.64,13.6,2.84,s)
  aviso(11,0,20.1,s*2.64,6.8,1.64,s)
  tubo([s*5,0,9],[s*5,4.8,9],.24,azul)
  for(const u of [-10,10])caja(u,-.1,s*7,2,1,2,marfil)
 }
 aviso(2,0,4.2,9,11,1.67)
 k.box(c,base+.24,13,.6,8,'#99a9a6',f)
 for(const v of [-5.3,5.3])yield* rail(k,[pos(-9,v),pos(9,v)],'m',true)
}

// Ejes OSM de las atracciones. El perfil de alturas está interpolado
// por distancia sobre la vía. Los cambios de nivel son aproximados.
const rieles=[
 ['-13_11','#dda538',[4,12,23,28,17,10,5,12,8,5,4],[
  [-3370.33,2780.81],[-3360.97,2757.41],[-3358.36,2742.44],[-3356.52,2729.48],[-3358.23,2724.79],[-3358.34,2722.08],
  [-3357.18,2720.41],[-3353.91,2719.51],[-3350.64,2719.48],[-3346.49,2721.02],[-3343.9,2723.28],[-3342.61,2725.65],
  [-3342.33,2727.52],[-3343.83,2731.3],[-3347.16,2735.69],[-3355.31,2753.63],[-3362.03,2768.97],[-3368.25,2788.05],
  [-3370.74,2789.71],[-3373.43,2790.33],[-3376.94,2788.82],[-3378.78,2787.48],[-3379.12,2784.8],[-3366.48,2723.53],
  [-3364.41,2718.77],[-3362.16,2716.19],[-3359.49,2715.02],[-3356.77,2714.3],[-3353.56,2714.05],[-3350.75,2714.13],
  [-3345.62,2715.66],[-3341.08,2717.54],[-3338.31,2719.74],[-3336.33,2722.98],[-3335.47,2726.76],[-3336.01,2730.41],
  [-3337.75,2733.49],[-3343.28,2736.4],[-3346.0,2738.77],[-3347.06,2742.3],[-3345.59,2745.11],[-3338.45,2752.84],
  [-3337.55,2755.56],[-3338.26,2758.3],[-3340.39,2759.95],[-3348.47,2764.72],[-3350.15,2766.87],[-3351.15,2769.72],
  [-3349.62,2772.75],[-3346.57,2776.03],[-3344.05,2780.94],[-3343.45,2787.33],[-3345.22,2792.71],[-3347.86,2798.45],
  [-3351.57,2803.05],[-3356.91,2806.52],[-3362.68,2806.91],[-3367.27,2804.33],[-3370.25,2800.62],[-3371.8,2795.2],
  [-3371.68,2789.39],
 ]],
 ['-13_12','#378ab5',[3,7,12,6,4,13,17,20,15,9,3],[
  [-3223.84,2991.84],[-3219.85,2997.46],[-3215.1,2998.97],[-3211.87,2996.65],[-3210.26,2992.56],[-3212.02,2982.28],
  [-3211.99,2975.9],[-3208.63,2970.43],[-3203.39,2967.74],[-3196.21,2966.67],[-3192.77,2969.07],[-3189.55,2974.44],
  [-3189.42,2979.85],[-3191.2,2986.25],[-3194.12,2993.03],[-3197.47,3000.24],[-3199.52,3006.56],[-3201.99,3013.75],
  [-3203.42,3020.41],[-3201.69,3026.76],[-3198.25,3030.03],[-3193.15,3030.91],[-3185.9,3028.27],[-3183.89,3026.11],
  [-3182.89,3020.77],[-3184.33,3016.25],[-3186.66,3011.3],[-3188.36,3008.01],[-3198.89,2987.98],[-3202.74,2980.09],
  [-3204.63,2974.27],[-3205.93,2966.6],[-3204.39,2961.86],[-3199.78,2959.26],[-3195.22,2958.66],[-3188.89,2960.68],
  [-3185.15,2965.77],[-3181.55,2976.2],[-3181.88,2987.12],[-3182.14,2996.47],[-3181.91,3003.82],[-3183.17,3008.63],
  [-3188.14,3012.72],[-3193.56,3014.2],[-3203.5,3011.21],[-3206.9,3004.61],[-3206.2,2994.38],[-3204.68,2987.02],
  [-3206.07,2979.61],[-3210.11,2969.63],[-3215.48,2967.35],[-3219.77,2968.46],[-3225.34,2972.21],[-3228.35,2979.25],
  [-3226.88,2985.94],
 ]],
 ['-13_12','#a45646',[2,3,4,5,4,3,2],[
  [-3304.81,2919.28],[-3305.35,2914.65],[-3305.47,2910.21],[-3304.89,2907.59],[-3302.53,2904.38],[-3300.95,2902.24],
  [-3300.27,2900.31],[-3300.82,2898.11],[-3305.46,2888.61],[-3306.84,2887.73],[-3309.16,2887.6],[-3311.01,2888.71],
  [-3312.32,2890.56],[-3312.41,2891.69],[-3311.94,2893.1],[-3310.65,2895.59],[-3310.47,2897.91],[-3312.44,2913.9],
  [-3313.15,2918.84],[-3312.74,2920.62],[-3311.6,2922.69],[-3309.62,2923.41],[-3307.87,2923.27],[-3306.25,2922.17],
  [-3305.13,2920.94],
 ]],
 ['-13_12','#429f9b',[3,5,7,6,4,3],[
  [-3258.92,2945.11],[-3261.34,2948.08],[-3262.44,2951.34],[-3262.74,2954.96],[-3261.52,2957.96],[-3258.96,2960.79],
  [-3255.21,2962.36],[-3251.64,2963.02],[-3248.02,2962.5],[-3202.53,2934.04],[-3200.31,2931.24],[-3198.95,2928.07],
  [-3198.91,2924.4],[-3200.48,2920.9],[-3202.89,2918.12],[-3206.22,2916.15],[-3209.93,2915.88],[-3213.44,2916.65],
 ]],

]
function* montana(k,color,perfil,traza){
 const path=new k.T.CatmullRomCurve3(traza.map(([x,z])=>new k.T.Vector3(x,0,z)),true)
 const N=Math.max(20,Math.ceil(path.getLength()/(k.n===2?2.55:k.n===1?4.4:6.1)))
 const ref=k.altura(...traza[0])
 const apoyo=Math.max(2,Math.round(14*N/path.getLength()))
 const segmento=(a,b,r,c)=>k.segment(a[0],a[1],b[0],b[1],r,c)
 function seccion(t){
  const {x,z}=path.getPointAt(t),u=path.getTangentAt(t)
  const v=t*(perfil.length-1),j=Math.min(Math.floor(v),perfil.length-2),r=v-j
  const y=ref+perfil[j]+(perfil[j+1]-perfil[j])*r*r*(3-2*r)
  return (s,h=0)=>[[x-u.z*s,z+u.x*s],y+h]
 }
 let a=seccion(0)
 for(let i=1;i<=N;i++){
  const b=seccion(i/N)
  for(const s of [-.59,.59])segmento(a(s),b(s),.11,color)
  segmento(a(0,-.41),b(0,-.41),.18,color)
  if(k.n){
   segmento(a(-.64),a(.64),.067,zinc)
   if(k.n===2)segmento(a(0),a(0,-.43),.09,color)
  }
  if(i%apoyo===0){
   const [p,y]=a(0,-.55)
   for(const d of y-ref>12?[-1.8,1.8]:[0]){
    const [q]=a(d)
    segmento([q,k.altura(...q)-.07],[p,y],.18,'#405978')
   }
  }
  a=b
  if(i%14===0)yield
 }
 yield
}
function* torre(k){
 const q=[-3315.84,2669.94],y=k.altura(...q)
 const o=[[q[0]-1.6,q[1]-1.6],[q[0]+1.6,q[1]-1.6],[q[0]+1.6,q[1]+1.6],[q[0]-1.6,q[1]+1.6]]
 for(const p of o)k.segment(p,y-.3,p,y+44.6,.21,'#c5a445')
 for(let h=0;h<44;h+=k.n===0?6:2.2){
  for(let i=0;i<4;i++){
   const a=o[i],b=ring(o,i+1)
   k.segment(a,y+h,b,y+h,.11,'#977d36')
   k.segment(a,y+h,b,y+h+2.2,.075,'#b29639')
  }
  if(k.n===2&&Math.round(h/2.2)%6===5)yield
 }
 k.box(q,y+43.5,4.15,2.2,4.15,'#ba9637')
 const {aviso,caja,tubo}=local(k,q,-.47)
 aviso(12,0,43.37,3.08,8.4,2.41)
 for(const s of [-1,1])for(let i=-2;i<=2;i++){
  caja(i,4.8,s*2.52,.8,1.53,.34,rojo)
  tubo([i,6.21,s*2.73],[i,5.39,s*3.26],.09,oro)
 }
 k.box(q,y+3.8,5.8,1.1,5.8,'#8d3430')
 k.box(q,y+.05,9.6,.27,8.1,'#a6a3a0',0,'paving')
}
function* carrusel(k,q,alto){
 const c=center(q),base=k.altura(...c),r=Math.max(...q.map(p=>len(p,c)))
 const N=k.n===2?24:12,top=base+alto
 const pick=(i,s)=>[c[0]+Math.cos(i*tau/N)*s,c[1]+Math.sin(i*tau/N)*s]
 for(let i=0;i<N;i++){
  const a=pick(i,r),b=pick(i+1,r),h=top-1.64
  k.b.face('solid',[k.absolute(b,h),k.absolute(a,h),k.absolute(c,top)],i%2?'#dfc2a0':'#a44b47')
  k.segment(a,h,b,h,.12,'#b1733d')
  if(i%(N/6)===0){
   const p=pick(i,r*.8)
   k.segment(p,base,p,h,.10,zinc)
   const s=pick(i+.8,r*.64)
   k.segment(s,base+.7,s,h,.041,'#b59951')
   if(k.n)k.box(s,base+.76,.58,.46,.32,'#bb7d3c',i*tau/N)
  }
 }
 yield
}
function* cola(k,c,f){
 const y=k.altura(...c)
 const at=(u,v)=>[c[0]+u*Math.cos(f)-v*Math.sin(f),c[1]+u*Math.sin(f)+v*Math.cos(f)]
 k.box(c,y+.14,14,.19,9,'#a9a79c',f,'paving')
 for(let j=-2;j<=2;j++)yield* rail(k,[at(-6+(j%2===0?1.4:0),j*1.55),at(6-(j%2===0?0:1.4),j*1.55)],'m',true)
}

export function* cancha(k,q,sport){
 const l=len(q[0],q[1]),m=len(q[1],q[2]),a=l>=m?q[0]:q[1],b=l>=m?q[1]:q[2],c=l>=m?q[3]:q[0],d=l>=m?q[2]:q[3]
 const A=(x,z)=>mix(mix(a,b,x),mix(c,d,x),z)
 const field=sport==='soccer'||sport==='archery', tennis=sport==='tennis'||sport==='arcilla'||sport==='dura'
 const surf=field?'#6f915c':sport==='arcilla'?'#b0694c':sport==='dura'?'#a5a9ac':tennis?'#638b78':'#a06e55',line='#dbdcd0'
 const X=Math.ceil(len(a,b)/9),Y=Math.ceil(len(a,c)/9)
 for(let i=0;i<X;i++){
  for(let j=0;j<Y;j++)k.ground([A(i/X,j/Y),A((i+1)/X,j/Y),A((i+1)/X,(j+1)/Y),A(i/X,(j+1)/Y)],.32,i%2===0?surf:field?'#75995e':surf,'solid',true)
  yield
 }
 // Tenis de superficie dura del Centro de Alto Rendimiento: campo rojo sobre un contorno gris.
 if(sport==='dura')for(let i=0;i<4;i++)k.ground([A(.17+i*.165,.2),A(.335+i*.165,.2),A(.335+i*.165,.8),A(.17+i*.165,.8)],.35,'#a8453c','solid',true)
 // El campo de tiro con arco es un prado segado, sin demarcación.
 if(sport==='archery')return
 for(const [P,Q] of [[A(.035,.07),A(.965,.07)],[A(.035,.93),A(.965,.93)],[A(.035,.07),A(.035,.93)],[A(.965,.07),A(.965,.93)],[A(.5,.07),A(.5,.93)]]){
  const steps=Math.ceil(len(P,Q)/7)
  for(let i=0;i<steps;i++){
   k.strip(mix(P,Q,i/steps),mix(P,Q,(i+1)/steps),.075,.38,line,'solid',true)
   if(i%4===3)yield
  }
  yield
 }
 if(field||sport==='basketball'||sport==='futsal'){
  const r=field?8.5:1.8,origin=A(.5,.5)
  const pt=i=>[origin[0]+r*Math.cos(i*tau/24),origin[1]+r*Math.sin(i*tau/24)]
  for(let i=0;i<24;i++)k.strip(pt(i),pt(i+1),.09,.38,line,'solid',true)
 }
 for(const u of [.035,.965]){
  const sz=field?.12:.18, U=u<.5?u+.1:u-.1
  const P=A(u,.5-sz),Q=A(u,.5+sz),h=field?2.42:1.85,w=k.altura(...A(u,.5))
  if(!tennis){
   k.segment(P,k.altura(...P),P,w+h,.07,line)
   k.segment(Q,k.altura(...Q),Q,w+h,.07,line)
   k.segment(P,w+h,Q,w+h,.06,line)
   for(const [a,b] of [[A(u,.23),A(U,.23)],[A(U,.23),A(U,.77)],[A(U,.77),A(u,.77)]])k.strip(a,b,.08,.38,line,'solid',true)
  }
 }
 if(tennis){
  const a=A(.5,.054),b=A(.5,.946)
  k.segment(a,.95,b,.95,.04,line,true)
  k.segment(a,.16,a,1.06,.06,charcoal,true);k.segment(b,.16,b,1.06,.06,charcoal,true)
 }
 yield
}

// Pista reglamentaria de 400 m: rectas de 84,39 m, radio interior de 36,5 m y ocho carriles
// de 1,22 m de tartán, centrada en la cancha interior y orientada por su eje largo.
function* atletismo(k,c,f){
 const at=(u,v)=>[c[0]+u*Math.cos(f)-v*Math.sin(f),c[1]+u*Math.sin(f)+v*Math.cos(f)]
 // Las rectas se parten en tramos de 7 m para repartir la carga entre turnos.
 const lazo=r=>{
  const p=[]
  for(const lado of [1,-1]){
   for(let i=0;i<16;i++){const a=lado*-Math.PI/2+Math.PI*i/16;p.push(at(lado*42.195+r*Math.cos(a),r*Math.sin(a)))}
   for(let i=0;i<12;i++)p.push(at(lado*(42.195-84.39*i/12),lado*r))
  }
  return p
 }
 const dentro=lazo(36.5),fuera=lazo(36.5+8*1.22)
 for(let i=0;i<dentro.length;i++){
  const j=(i+1)%dentro.length
  k.ground([dentro[i],dentro[j],fuera[j],fuera[i]],.33,i%2?'#a5583f':'#a85b42','solid',true)
  if(i%4===3)yield
 }
 if(k.n===0)return
 for(let carril=0;carril<=8;carril++){
  const l=lazo(36.5+carril*1.22)
  for(let i=0;i<l.length;i++){
   k.strip(l[i],l[(i+1)%l.length],.05,.36,'#dbdcd0','solid',true)
   if(i%14===13)yield
  }
  yield
 }
}

function* pabellon(k,foot,palacio){
 const q=ccw(foot),c=center(q),base=k.altura(...c)
 const h=palacio?8.8:11.2, roof=palacio?11.5:4.8
 const top=base+h,red=palacio?'#9c8774':'#b99876'
 for(let i=0;i<q.length;i++){
  const a=q[i],b=ring(q,i+1),l=len(a,b)
  if(l<.1)continue
  const dir=yaw(a,b),out=[Math.sin(dir),-Math.cos(dir)]
  const point=(v,s)=>[v[0]+out[0]*s,v[1]+out[1]*s]
  k.skin([a,b],[top,top],[base-2,base-2],red)
  const A=point(a,.38),B=point(b,.38)
  for(const y of [base+1.25,top-.9,top+.14])k.segment(A,y,B,y,palacio?.19:.23,concrete)
  const pieces=Math.max(1,Math.round(l/(palacio?6.6:7.9)))
  for(let j=0;j<pieces;j++){
   const P=mix(A,B,j/pieces),Q=mix(A,B,(j+1)/pieces),W=mix(P,Q,.13),V=mix(P,Q,.95)
   const low=base+(palacio?4.1:2.25),high=top-(palacio?1.68:1.25)
   k.skin([W,V],[high,high],[low,low],glass[(i+j)%5],'glass')
   if(j>0||l>3)k.box(P,base+.3,palacio?.41:.63,h+.54,.63,concrete,dir)
   if(k.n>0&&len(W,V)>2){
    const deep=k.n===2?4:2
    for(let m=1;m<deep;m++){
     const M=mix(W,V,m/deep)
     k.segment(M,low,M,high,.055,charcoal)
    }
    if(palacio||k.n===2)k.segment(W,low+(high-low)*.6,V,low+(high-low)*.6,.052,charcoal)
   }
   if(j%9===8)yield
  }
  if(i%3===2)yield
 }
 const roofq=q.map(p=>mix(p,c,.027))
 const quant=palacio?0:1
 const z0=Math.min(...q.map(a=>a[1])),z1=Math.max(...q.map(a=>a[1]))
 const high=p=>top+roof*(1-(quant?Math.abs(Math.sin((p[1]-z0)/(z1-z0)*Math.PI*4))*.42:0))
 if(palacio){
  // The hip reads from Calle 63 as a low, uninterrupted metal pyramid.
  for(let i=0;i<q.length;i++){
   const a=roofq[i],b=ring(roofq,i+1)
   k.b.face('solid',[k.absolute(b,top-.1),k.absolute(a,top-.1),k.absolute(c,top+roof)],i%2?'#a3a9a6':'#8b9491')
  }
 }else{
  const vec=q.map(p=>new k.T.Vector2(...p))
  for(const ids of k.T.ShapeUtils.triangulateShape(vec,[])){
   const tri=ids.map(i=>q[i]);if(cross(...tri)>0)tri.reverse()
   k.b.face('solid',tri.map(p=>k.absolute(p,high(p))),'#a4aaa3')
  }
  for(let i=0;i<q.length;i++){
   const a=q[i],b=ring(q,i+1)
   k.skin([a,b],[high(a),high(b)],[top,top],'#aeb5ac')
  }
  for(let v=.16;v<.92;v+=.13){
   const z=z0+(z1-z0)*v, hits=[]
   for(let i=0;i<q.length;i++){
    const a=q[i],b=ring(q,i+1)
    if((z>a[1])!==(z>b[1]))hits.push(mix(a,b,(z-a[1])/(b[1]-a[1])))
   }
   hits.sort((a,b)=>a[0]-b[0])
   for(let i=1;i<hits.length;i+=2)k.segment(hits[i-1],high(hits[i-1])+.7,hits[i],high(hits[i])+.7,.135,zinc)
  }
 }
 yield
}

function* acceso(k,c,f,type){
 const y=k.altura(...c),tile=type==='n'
 const W=6.35
 const at=(u,v=0)=>[c[0]+u*Math.cos(f)-v*Math.sin(f),c[1]+u*Math.sin(f)+v*Math.cos(f)]
 const roof=tile?'#9d5841':'#a3aba2'
 const facade=tile?'#cec7b8':'#ba7360'
 const front=tile?3.56:-1.0
 for(const s of [-1,1]){
  const p=at(s*(W*.5+2.4),1.3)
  k.box(p,y-.24,4.8,2.78,4.45,facade,f)
  k.box(at(s*(W*.5+2.34),front),y+1.02,2.35,1.14,.09,charcoal,f,'solid')
  if(k.n===2)for(let j=1;j<4;j++)k.box(at(s*(W*.5+1.15+j*.49),front+(tile?.056:-.056)),y+1.03,.048,1.14,.09,zinc,f)
  const a=at(s*(W*.5+.18),-1),b=at(s*(W*.5+.18),3.5)
  for(let h=.27;h<2.3;h+=.18){k.segment(a,y+h,b,y+h,.025,facade)}
 }
 for(let u=-W*.5-4.8;u<W*.5+4.75;u+=1.2){
  k.strip(at(u,-4),at(u,3.8),1.23,.176,'#b69b84','pavers')
 }
 {
  const R=W*.5+5.12
  for(const s of [-1,1]){
   const A=at(-R,1+s*2.75),B=at(R,1+s*2.75),C=at(R-2.05,1),D=at(-R+2.05,1)
   const h=y+2.53,H=h+(tile?1.65:.45)
   const coords=[k.absolute(A,h),k.absolute(B,h),k.absolute(C,H),k.absolute(D,H)]
   k.b.face(tile?'clay':'solid',s===1?coords:coords.reverse(),roof)
   const step=k.n===2?.37:1.5
   if(tile)for(let u=0;u<R*2;u+=step){
    const f=u/(2*R),a=mix(A,B,f),b=mix(D,C,f)
    k.segment(a,h+.065,b,H+.065,.045,'#925640')
   }
  }
  for(const s of [-1,1]){
   const A=at(s*R,-1.75),B=at(s*R,3.75),C=at(s*(R-2.05),1)
   const verts=[k.absolute(A,y+2.53),k.absolute(B,y+2.53),k.absolute(C,y+(tile?4.18:2.98))]
   k.b.face(tile?'clay':'solid',s===1?verts:verts.reverse(),roof)
  }
 }
 yield
}

function* deportesEntrada(k){
 const a=[-2081.6,3849.2],b=[-2071.5,3852],c=[-2059.4,3853.8],d=[-2053.58,3855.76],e=[-2035.5,3857.3]
 yield* rail(k,[a,b,c],'n')
 yield* rail(k,[d,e],'n')
 const f=yaw(c,d),p=[-2065.8,3848.5],T=k.altura(...p)
 k.box(p,T-.18,3.3,2.6,2.85,'#c9c4b9',f)
 k.box(p,T+2.42,3.68,.18,3.23,charcoal,f)
 k.box([p[0]-.3,p[1]+1.39],T+1.04,1.08,.74,.24,'#51605d',f,'glass')
 for(let j=0;j<5;j++){
  const q=[-2049+j*.2,3852-j*.77]
  k.box(q,k.altura(...q)+.12,.1+6.3,.17+j*.09,.95,'#aab0a7',f,'paving')
 }
 for(const q of [[-2082,3835],[-2041,3836],[-2014,3804]]){
  const y=k.altura(...q),z=y+13.7
  k.segment(q,y,q,z,.125,charcoal)
  for(let j=0;j<3;j++){
   const a=j*tau/3,Q=[q[0]+Math.cos(a)*1.16,q[1]+Math.sin(a)*1.16]
   k.segment(q,z,Q,z+.27,.087,charcoal)
   k.box(Q,z+.24,.6,.13,.31,'#b8b6a3',a)
  }
 }
 yield
}
function* juegos(k,q){
 const C=center(q)
 for(let j=0;j<4;j++){
  const c=[C[0]+(j%2)*10-5,C[1]+Math.floor(j/2)*11-5],y=k.altura(...c)
  const h=j===0?4.2:3.2
  for(const s of [-1,1])for(const t of [-1,1]){
   const a=[c[0]+s*1.8,c[1]+t*.8],b=[c[0]+s*1.8,c[1]+t*.25]
   k.segment(a,y,b,y+h,.10,'#568078')
  }
  k.segment([c[0]-1.9,c[1]],y+h,[c[0]+1.9,c[1]],y+h,.1,'#bd853e')
  for(const s of [-1,1]){
   const a=[c[0]+s*.65,c[1]]
   k.segment(a,y+.5,a,y+h,.017,charcoal)
   k.box(a,y+.46,.55,.09,.33,'#9b5938')
  }
  yield
 }
}

function* trazadoBmx(k,q){
 for(let i=0;i<q.length-1;i++){
  const a=q[i],b=q[i+1],n=Math.ceil(len(a,b)/3.8)
  for(let j=0;j<n;j++){
   const A=mix(a,b,j/n),B=mix(a,b,(j+1)/n)
   k.strip(A,B,5.5,.43,'#9e785d','solid',true)
   if(k.n>0&&j===Math.floor(n/2)){
    const f=yaw(A,B),side=[-Math.sin(f)*2.73,Math.cos(f)*2.73]
    const shift=(p,s)=>[p[0]+side[0]*s,p[1]+side[1]*s]
    const y=([x,z],h)=>k.pos([x,z],h)
    for(let t=0;t<6;t++){
     const P=mix(A,B,t/6),Q=mix(A,B,(t+1)/6)
     const h=.44+.42*Math.sin(Math.PI*t/6)**2,H=.44+.42*Math.sin(Math.PI*(t+1)/6)**2
     k.b.face('solid',[y(shift(Q,-1),H),y(shift(P,-1),h),y(shift(P,1),h),y(shift(Q,1),H)],'#9d7758')
    }
   }
  }
  yield
 }
}
function* pista(k,q,bmx){
 if(bmx){
  for(let i=0;i<baseBmx.length;i++){
   k.ground(baseBmx[i],.307,'#aa8868','solid',true)
   if(i%16===15)yield
  }
  for(const line of tramosBmx)yield* trazadoBmx(k,line)
  return
 }
 const c=center(q)
 const r=q.map(a=>mix(a,c,bmx?.16:.1))
 for(let i=0;i<q.length;i++){
  const a=q[i],b=ring(q,i+1),d=r[i],e=ring(r,i+1),N=Math.ceil(len(a,b)/6)
  for(let j=0;j<N;j++){
   const s=j/N,t=(j+1)/N
   k.ground([mix(a,b,s),mix(a,b,t),mix(d,e,t),mix(d,e,s)],.32,'#a17162','solid',true)
   k.strip(mix(a,b,s),mix(a,b,t),.09,.36,'#dccbc0','solid',true)
  }
  yield
 }
}
// Huellas OSM recortadas por celda y predios oficiales del complejo deportivo.
const datos={
// Centro de Alto Rendimiento y sede del IDRD: canchas de OSM y pista atlética
// (node source/parques/simonBolivar.mjs --canchas). Tenis: tres canchas de polvo de ladrillo y seis duras.
"-10_13":{"canchas":[["basketball",[[-2619.9,3219.93],[-2589.3,3203.97],[-2575.01,3231.38],[-2605.62,3247.33]]],["soccer",[[-2497.5,3108.98],[-2509.55,3077.55],[-2572.2,3101.67],[-2560.15,3133.1]]],["soccer",[[-2506.75,3115.86],[-2440.01,3089.62],[-2401.7,3187.38],[-2468.44,3213.63]]],["soccer",[[-2484.65,3297.25],[-2453.24,3287.05],[-2468.16,3240.74],[-2499.58,3250.96]]],["soccer",[[-2568.73,3173.39],[-2582.45,3106.19],[-2618.8,3113.73],[-2605.08,3180.94]]]]},
"-10_14":{"canchas":[["soccer",[[-2595.96,3346.84],[-2546.93,3436.89],[-2490.38,3406.12],[-2539.43,3316.08]]]],"atletismo":[[-2543.17,3376.48,1.0722]]},
"-8_13":{"canchas":[["soccer",[[-2198.19,3278.88],[-2159.92,3258.62],[-2126.83,3321.12],[-2165.1,3341.37]]]]},
"-9_13":{"canchas":[["arcilla",[[-2310.91,3310.67],[-2293.29,3345.7],[-2275.83,3336.91],[-2293.45,3301.87]]],["soccer",[[-2330.91,3218.35],[-2264.09,3182.59],[-2214.08,3276.03],[-2280.89,3311.77]]],["soccer",[[-2443.89,3208.67],[-2399.74,3189.38],[-2373.82,3251.92],[-2419.71,3270.26]]],["soccer",[[-2364.25,3230.68],[-2418.4,3134.72],[-2360.3,3101.97],[-2306.15,3197.93]]],["soccer",[[-2297.39,3293.93],[-2333.55,3225.88],[-2371.58,3246.07],[-2335.4,3314.12]]]]},
"-9_14":{"canchas":[["dura",[[-2368.96,3513.65],[-2349.99,3550.47],[-2330.29,3540.33],[-2349.26,3503.5]]],["arcilla",[[-2293.13,3345.2],[-2275.51,3380.23],[-2258.04,3371.44],[-2275.66,3336.41]]],["dura",[[-2322.66,3388.71],[-2305.04,3423.74],[-2287.57,3414.96],[-2305.19,3379.92]]],["dura",[[-2296.73,3388.96],[-2279.11,3423.99],[-2261.64,3415.21],[-2279.26,3380.18]]],["dura",[[-2323.29,3464.14],[-2305.66,3499.17],[-2288.2,3490.38],[-2305.83,3455.36]]],["dura",[[-2341.26,3428.25],[-2323.64,3463.28],[-2306.16,3454.48],[-2323.79,3419.46]]],["arcilla",[[-2314.5,3354.13],[-2296.88,3389.16],[-2279.41,3380.38],[-2297.03,3345.34]]],["dura",[[-2304.38,3423.4],[-2286.75,3458.43],[-2269.28,3449.64],[-2286.9,3414.61]]],["soccer",[[-2270.76,3317.43],[-2203.95,3281.67],[-2153.93,3375.12],[-2220.74,3410.86]]],["archery",[[-2273.73,3502.21],[-2207.43,3399.56],[-2167.7,3413.02],[-2235.23,3524.95]]]]},
"-11_12":{"canchas":[["soccer",[[-2884.22,3040.27],[-2819.41,3030.85],[-2834.27,2931.35],[-2898.77,2941.06]]],["basketball",[[-2713.1,3046.82],[-2715.61,3015.95],[-2742.07,3018.23],[-2739.56,3049.09]]],["basketball",[[-2944.93,2928.79],[-2949.51,2915.3],[-2928.12,2908.0],[-2923.53,2921.48]]]]},
"-11_13":{"canchas":[["soccer",[[-2835.0,3190.14],[-2784.53,3182.55],[-2797.43,3094.38],[-2847.9,3101.97]]],["soccer",[[-2954.55,3148.07],[-2886.7,3138.13],[-2900.64,3033.99],[-2968.96,3044.17]]],["basketball",[[-2727.87,3109.89],[-2725.79,3138.44],[-2710.19,3137.23],[-2712.26,3108.68]]],["basketball",[[-2729.78,3110.04],[-2745.64,3111.27],[-2743.56,3139.82],[-2727.71,3138.59]]],["futsal",[[-2731.04,3306.97],[-2720.07,3281.82],[-2733.13,3276.21],[-2744.11,3301.36]]],["futsal",[[-2717.8,3312.65],[-2706.81,3287.5],[-2720.07,3281.82],[-2731.04,3306.97]]]],"plantas":[[24546996,[[-2919.96,3201.78],[-2893.45,3290.0],[-2891.16,3294.94],[-2887.51,3300.27],[-2883.67,3304.3],[-2878.71,3307.08],[-2873.84,3308.8],[-2868.39,3309.76],[-2864.05,3309.68],[-2817.63,3301.96],[-2811.61,3300.23],[-2804.45,3296.87],[-2799.52,3292.9],[-2795.44,3288.52],[-2792.12,3283.42],[-2790.34,3277.74],[-2789.36,3272.18],[-2789.88,3265.48],[-2791.31,3258.15],[-2793.57,3252.74],[-2797.71,3247.33],[-2870.77,3175.25],[-2875.36,3171.35],[-2881.59,3168.39],[-2890.4,3167.42],[-2897.83,3168.03],[-2904.74,3170.75],[-2910.68,3174.64],[-2915.65,3180.24],[-2919.1,3186.98],[-2920.11,3194.32]]]]},
"-12_11":{"plantas":[[713409276,[[-3181.97,2655.4],[-3185.34,2679.24],[-3202.46,2789.98],[-3149.6,2798.88],[-3138.81,2798.41],[-3128.96,2796.09],[-3120.01,2790.09],[-3113.48,2782.0],[-3096.71,2665.06]]]]},
"-12_12":{"canchas":[["soccer",[[-2896.78,3026.65],[-2906.55,2961.74],[-3004.62,2976.09],[-2994.61,3041.47]]],["basketball",[[-3027.91,2905.56],[-3020.05,2893.64],[-3001.15,2905.95],[-3009.01,2917.87]]],["basketball",[[-3003.47,2920.64],[-2998.17,2907.39],[-2977.16,2915.61],[-2982.45,2928.87]]],["basketball",[[-2973.54,2930.6],[-2974.08,2916.93],[-2952.27,2915.96],[-2951.72,2929.63]]]]},
"-12_13":{"canchas":[["tennis",[[-2986.4,3273.33],[-2976.52,3268.19],[-2965.05,3290.27],[-2974.93,3295.41]]],["tennis",[[-3018.72,3290.89],[-3008.51,3285.54],[-2997.2,3307.09],[-3007.42,3312.44]]],["tennis",[[-3002.56,3282.15],[-2992.48,3276.8],[-2980.93,3298.54],[-2991.01,3303.89]]],["tennis",[[-3034.59,3298.99],[-3024.38,3293.64],[-3013.08,3315.19],[-3023.29,3320.54]]]]},
"-12_14":{"canchas":[["soccer",[[-2975.03,3329.99],[-2952.54,3341.41],[-2959.75,3355.41],[-2982.25,3344.01]]]]},
"-13_11":{"vallas":[["m",[[-3344.0,2609.94],[-3345.47,2616.19]]],["m",[[-3347.93,2626.53],[-3358.02,2667.95],[-3365.11,2692.51],[-3386.49,2811.2],[-3389.81,2829.0]]]],"plantas":[[1001807033,[[-3185.34,2679.24],[-3201.07,2676.91],[-3218.22,2787.63],[-3202.46,2789.98]]],[669452820,[[-3324.19,2742.35],[-3323.1,2741.22],[-3321.68,2740.52],[-3319.91,2740.37],[-3318.4,2740.81],[-3316.94,2741.95],[-3316.15,2743.31],[-3315.9,2744.45],[-3316.04,2746.02],[-3316.9,2747.7],[-3318.1,2748.74],[-3319.54,2749.31],[-3321.11,2749.35],[-3322.9,2748.69],[-3324.06,2747.62],[-3324.89,2745.81],[-3324.92,2744.23]]]]},
"-13_12":{"vallas":[["m",[[-3370.43,3069.93],[-3365.78,3085.0]]],["m",[[-3389.81,2829.0],[-3402.51,2897.14]]],["m",[[-3403.92,2905.43],[-3404.64,2910.77],[-3402.06,2966.15],[-3370.43,3069.93]]]],"orillas":[[1573478611,[[-3267.07,2945.47],[-3257.73,2939.76],[-3254.45,2945.11],[-3264.0,2950.94],[-3260.32,2956.94],[-3254.93,2958.37],[-3230.93,2944.99],[-3229.19,2932.52],[-3235.94,2922.25],[-3246.6,2920.21],[-3265.64,2932.19],[-3269.08,2942.21],[-3267.07,2945.47]]]],"agua":[[1573478611,[[-3265.64,2932.19],[-3268.66,2941.0],[-3264.0,2941.0]]],[1573478611,[[-3264.0,2941.0],[-3264.0,2931.16],[-3265.64,2932.19]]],[1573478611,[[-3264.0,2943.59],[-3264.0,2941.0],[-3268.66,2941.0]]],[1573478611,[[-3264.0,2943.59],[-3269.08,2942.21],[-3267.07,2945.47]]],[1573478611,[[-3269.08,2942.21],[-3264.0,2943.59],[-3268.66,2941.0]]],[1573478611,[[-3254.21,2925.0],[-3248.0,2925.0],[-3248.0,2921.09]]],[1573478611,[[-3257.73,2939.76],[-3256.97,2941.0],[-3248.0,2941.0]]],[1573478611,[[-3248.0,2941.0],[-3248.0,2925.0],[-3254.21,2925.0]]],[1573478611,[[-3259.76,2941.0],[-3264.0,2931.16],[-3264.0,2941.0]]],[1573478611,[[-3264.0,2931.16],[-3259.76,2941.0],[-3257.73,2939.76]]],[1573478611,[[-3257.73,2939.76],[-3248.0,2941.0],[-3254.21,2925.0]]],[1573478611,[[-3264.0,2931.16],[-3257.73,2939.76],[-3254.21,2925.0]]],[1573478611,[[-3259.76,2941.0],[-3264.0,2941.0],[-3264.0,2943.59]]],[1573478611,[[-3260.09,2957.0],[-3264.0,2950.94],[-3260.32,2956.94]]],[1573478611,[[-3254.45,2945.11],[-3260.09,2957.0],[-3252.47,2957.0]]],[1573478611,[[-3254.45,2945.11],[-3248.0,2954.51],[-3248.0,2941.0]]],[1573478611,[[-3248.0,2941.0],[-3256.97,2941.0],[-3254.45,2945.11]]],[1573478611,[[-3264.0,2950.94],[-3260.09,2957.0],[-3254.45,2945.11]]],[1573478611,[[-3248.0,2954.51],[-3254.45,2945.11],[-3252.47,2957.0]]],[1573478611,[[-3254.93,2958.37],[-3252.47,2957.0],[-3260.09,2957.0]]],[1573478611,[[-3248.0,2925.0],[-3246.6,2920.21],[-3248.0,2921.09]]],[1573478611,[[-3235.94,2922.25],[-3248.0,2925.0],[-3234.13,2925.0]]],[1573478611,[[-3246.6,2920.21],[-3248.0,2925.0],[-3235.94,2922.25]]],[1573478611,[[-3232.0,2928.24],[-3248.0,2925.0],[-3248.0,2941.0]]],[1573478611,[[-3248.0,2941.0],[-3232.0,2941.0],[-3232.0,2928.24]]],[1573478611,[[-3248.0,2925.0],[-3232.0,2928.24],[-3234.13,2925.0]]],[1573478611,[[-3232.0,2945.59],[-3232.0,2941.0],[-3248.0,2941.0]]],[1573478611,[[-3248.0,2941.0],[-3248.0,2954.51],[-3232.0,2945.59]]],[1573478611,[[-3229.19,2932.52],[-3232.0,2928.24],[-3232.0,2941.0]]],[1573478611,[[-3232.0,2941.0],[-3230.37,2941.0],[-3229.19,2932.52]]],[1573478611,[[-3230.93,2944.99],[-3230.37,2941.0],[-3232.0,2941.0]]],[1573478611,[[-3232.0,2941.0],[-3232.0,2945.59],[-3230.93,2944.99]]]],"plantas":[[669453730,[[-3319.92,2877.37],[-3319.63,2876.81],[-3319.45,2876.19],[-3319.36,2875.56],[-3319.39,2874.92],[-3319.55,2874.24],[-3319.84,2873.61],[-3320.21,2873.09],[-3320.67,2872.63],[-3321.19,2872.27],[-3321.77,2872.0],[-3322.4,2871.84],[-3323.05,2871.79],[-3323.68,2871.85],[-3324.3,2872.02],[-3324.98,2872.36],[-3325.56,2872.82],[-3326.31,2873.84],[-3326.56,2874.51],[-3326.68,2875.21],[-3326.54,2876.46],[-3326.18,2877.32],[-3325.6,2878.05],[-3325.11,2878.45],[-3324.55,2878.76],[-3323.65,2879.04],[-3322.69,2879.07],[-3321.47,2878.74],[-3320.91,2878.41],[-3320.42,2878.0]]],[1175378305,[[-3398.02,2911.96],[-3394.21,2910.91],[-3360.69,2901.63],[-3356.39,2917.33],[-3393.73,2927.66]]]]},
"-13_13":{"vallas":[["m",[[-3365.78,3085.0],[-3361.16,3100.0]]]]},
"-6_13":{"orillas":[[24559371,[[-1615.75,3341.0],[-1615.12,3338.39],[-1614.53,3330.27],[-1616.34,3324.92],[-1619.66,3318.92],[-1623.93,3316.27],[-1629.43,3314.9],[-1635.7,3315.71],[-1654.79,3322.51],[-1664.0,3327.64]]]],"agua":[[24559371,[[-1654.79,3322.51],[-1659.26,3325.0],[-1648.0,3325.0]]],[24559371,[[-1648.0,3325.0],[-1648.0,3320.09],[-1654.79,3322.51]]],[24559371,[[-1659.26,3325.0],[-1664.0,3341.0],[-1648.0,3341.0]]],[24559371,[[-1648.0,3341.0],[-1648.0,3325.0],[-1659.26,3325.0]]],[24559371,[[-1664.0,3341.0],[-1659.26,3325.0],[-1664.0,3327.64]]],[24559371,[[-1635.7,3315.71],[-1648.0,3320.09],[-1648.0,3325.0]]],[24559371,[[-1635.7,3315.71],[-1632.0,3325.0],[-1632.0,3315.23]]],[24559371,[[-1632.0,3325.0],[-1635.7,3315.71],[-1648.0,3325.0]]],[24559371,[[-1648.0,3325.0],[-1648.0,3341.0],[-1632.0,3341.0]]],[24559371,[[-1632.0,3341.0],[-1632.0,3325.0],[-1648.0,3325.0]]],[24559371,[[-1632.0,3325.0],[-1619.66,3318.92],[-1623.93,3316.27]]],[24559371,[[-1632.0,3325.0],[-1629.43,3314.9],[-1632.0,3315.23]]],[24559371,[[-1616.34,3324.92],[-1632.0,3325.0],[-1616.31,3325.0]]],[24559371,[[-1619.66,3318.92],[-1632.0,3325.0],[-1616.34,3324.92]]],[24559371,[[-1629.43,3314.9],[-1632.0,3325.0],[-1623.93,3316.27]]],[24559371,[[-1616.0,3325.92],[-1632.0,3325.0],[-1632.0,3341.0]]],[24559371,[[-1632.0,3341.0],[-1616.0,3341.0],[-1616.0,3325.92]]],[24559371,[[-1632.0,3325.0],[-1616.0,3325.92],[-1616.31,3325.0]]],[24559371,[[-1615.12,3338.39],[-1614.53,3330.27],[-1616.0,3325.92]]],[24559371,[[-1615.12,3338.39],[-1616.0,3341.0],[-1615.75,3341.0]]],[24559371,[[-1616.0,3341.0],[-1615.12,3338.39],[-1616.0,3325.92]]]]},
"-6_14":{"orillas":[[24559371,[[-1628.55,3597.0],[-1636.11,3585.73],[-1638.16,3581.05],[-1638.18,3577.85],[-1637.28,3574.92],[-1635.4,3571.75],[-1610.2,3528.85],[-1608.21,3523.1],[-1606.71,3516.42],[-1606.52,3510.02],[-1608.41,3504.1],[-1608.93,3499.0],[-1607.93,3496.69],[-1607.04,3494.64],[-1602.88,3489.74],[-1600.03,3486.16],[-1600.01,3482.95],[-1603.34,3456.71],[-1605.72,3453.52],[-1610.12,3452.13],[-1616.38,3450.7],[-1623.73,3446.43],[-1629.76,3442.56],[-1635.41,3437.48],[-1643.61,3427.66],[-1647.13,3419.58],[-1648.7,3412.53],[-1648.79,3407.02],[-1646.6,3401.11],[-1643.29,3394.46],[-1616.81,3345.4],[-1615.75,3341.0]]],[24559371,[[-1664.0,3454.97],[-1656.55,3454.05],[-1649.65,3453.32],[-1642.88,3453.79],[-1635.49,3455.45],[-1631.45,3456.76],[-1628.39,3458.24],[-1625.97,3460.25],[-1624.1,3463.13],[-1623.74,3465.78],[-1622.42,3491.98],[-1622.21,3493.27],[-1622.09,3494.07],[-1622.53,3496.77],[-1623.89,3498.49],[-1627.23,3500.49],[-1633.82,3502.48],[-1644.7,3503.24],[-1655.4,3501.69],[-1664.0,3501.19]]]],"agua":[[24559371,[[-1664.0,3341.0],[-1664.0,3357.0],[-1648.0,3357.0]]],[24559371,[[-1648.0,3357.0],[-1648.0,3341.0],[-1664.0,3341.0]]],[24559371,[[-1664.0,3357.0],[-1664.0,3373.0],[-1648.0,3373.0]]],[24559371,[[-1648.0,3373.0],[-1648.0,3357.0],[-1664.0,3357.0]]],[24559371,[[-1664.0,3373.0],[-1664.0,3389.0],[-1648.0,3389.0]]],[24559371,[[-1648.0,3389.0],[-1648.0,3373.0],[-1664.0,3373.0]]],[24559371,[[-1648.0,3404.89],[-1648.0,3389.0],[-1664.0,3389.0]]],[24559371,[[-1648.0,3404.89],[-1664.0,3405.0],[-1648.04,3405.0]]],[24559371,[[-1664.0,3405.0],[-1648.0,3404.89],[-1664.0,3389.0]]],[24559371,[[-1648.79,3407.02],[-1648.04,3405.0],[-1664.0,3405.0]]],[24559371,[[-1648.0,3415.67],[-1664.0,3421.0],[-1648.0,3421.0]]],[24559371,[[-1664.0,3421.0],[-1648.0,3415.67],[-1648.7,3412.53]]],[24559371,[[-1648.7,3412.53],[-1648.79,3407.02],[-1664.0,3405.0]]],[24559371,[[-1664.0,3421.0],[-1648.7,3412.53],[-1664.0,3405.0]]],[24559371,[[-1664.0,3421.0],[-1664.0,3437.0],[-1648.0,3437.0]]],[24559371,[[-1648.0,3437.0],[-1648.0,3421.0],[-1664.0,3421.0]]],[24559371,[[-1664.0,3437.0],[-1664.0,3453.0],[-1648.0,3453.0]]],[24559371,[[-1648.0,3453.0],[-1648.0,3437.0],[-1664.0,3437.0]]],[24559371,[[-1649.65,3453.32],[-1648.0,3453.43],[-1648.0,3453.0]]],[24559371,[[-1664.0,3453.0],[-1664.0,3454.97],[-1656.55,3454.05]]],[24559371,[[-1664.0,3453.0],[-1649.65,3453.32],[-1648.0,3453.0]]],[24559371,[[-1649.65,3453.32],[-1664.0,3453.0],[-1656.55,3454.05]]],[24559371,[[-1655.4,3501.69],[-1664.0,3501.19],[-1664.0,3517.0]]],[24559371,[[-1655.4,3501.69],[-1648.0,3517.0],[-1648.0,3502.76]]],[24559371,[[-1648.0,3517.0],[-1655.4,3501.69],[-1664.0,3517.0]]],[24559371,[[-1664.0,3517.0],[-1664.0,3533.0],[-1648.0,3533.0]]],[24559371,[[-1648.0,3533.0],[-1648.0,3517.0],[-1664.0,3517.0]]],[24559371,[[-1664.0,3533.0],[-1664.0,3549.0],[-1648.0,3549.0]]],[24559371,[[-1648.0,3549.0],[-1648.0,3533.0],[-1664.0,3533.0]]],[24559371,[[-1664.0,3549.0],[-1664.0,3565.0],[-1648.0,3565.0]]],[24559371,[[-1648.0,3565.0],[-1648.0,3549.0],[-1664.0,3549.0]]],[24559371,[[-1664.0,3565.0],[-1664.0,3581.0],[-1648.0,3581.0]]],[24559371,[[-1648.0,3581.0],[-1648.0,3565.0],[-1664.0,3565.0]]],[24559371,[[-1664.0,3581.0],[-1664.0,3597.0],[-1648.0,3597.0]]],[24559371,[[-1648.0,3597.0],[-1648.0,3581.0],[-1664.0,3581.0]]],[24559371,[[-1648.0,3341.0],[-1648.0,3357.0],[-1632.0,3357.0]]],[24559371,[[-1632.0,3357.0],[-1632.0,3341.0],[-1648.0,3341.0]]],[24559371,[[-1648.0,3357.0],[-1648.0,3373.0],[-1632.0,3373.0]]],[24559371,[[-1632.0,3373.0],[-1632.0,3357.0],[-1648.0,3357.0]]],[24559371,[[-1632.0,3373.54],[-1632.0,3373.0],[-1648.0,3373.0]]],[24559371,[[-1648.0,3373.0],[-1648.0,3389.0],[-1640.34,3389.0]]],[24559371,[[-1640.34,3389.0],[-1632.0,3373.54],[-1648.0,3373.0]]],[24559371,[[-1643.29,3394.46],[-1640.34,3389.0],[-1648.0,3389.0]]],[24559371,[[-1648.0,3389.0],[-1648.0,3404.89],[-1646.6,3401.11]]],[24559371,[[-1646.6,3401.11],[-1643.29,3394.46],[-1648.0,3389.0]]],[24559371,[[-1647.13,3419.58],[-1648.0,3415.67],[-1648.0,3421.0]]],[24559371,[[-1648.0,3421.0],[-1646.51,3421.0],[-1647.13,3419.58]]],[24559371,[[-1643.61,3427.66],[-1646.51,3421.0],[-1648.0,3421.0]]],[24559371,[[-1648.0,3437.0],[-1635.81,3437.0],[-1643.61,3427.66]]],[24559371,[[-1643.61,3427.66],[-1648.0,3421.0],[-1648.0,3437.0]]],[24559371,[[-1635.41,3437.48],[-1635.81,3437.0],[-1648.0,3437.0]]],[24559371,[[-1632.0,3440.55],[-1648.0,3453.0],[-1632.0,3453.0]]],[24559371,[[-1648.0,3453.0],[-1632.0,3440.55],[-1635.41,3437.48]]],[24559371,[[-1648.0,3453.0],[-1635.41,3437.48],[-1648.0,3437.0]]],[24559371,[[-1635.49,3455.45],[-1632.0,3456.58],[-1632.0,3453.0]]],[24559371,[[-1642.88,3453.79],[-1648.0,3453.0],[-1648.0,3453.43]]],[24559371,[[-1642.88,3453.79],[-1635.49,3455.45],[-1632.0,3453.0]]],[24559371,[[-1648.0,3453.0],[-1642.88,3453.79],[-1632.0,3453.0]]],[24559371,[[-1644.7,3503.24],[-1648.0,3502.76],[-1648.0,3517.0]]],[24559371,[[-1633.82,3502.48],[-1632.0,3517.0],[-1632.0,3501.93]]],[24559371,[[-1632.0,3517.0],[-1644.7,3503.24],[-1648.0,3517.0]]],[24559371,[[-1644.7,3503.24],[-1632.0,3517.0],[-1633.82,3502.48]]],[24559371,[[-1648.0,3517.0],[-1648.0,3533.0],[-1632.0,3533.0]]],[24559371,[[-1632.0,3533.0],[-1632.0,3517.0],[-1648.0,3517.0]]],[24559371,[[-1648.0,3533.0],[-1648.0,3549.0],[-1632.0,3549.0]]],[24559371,[[-1632.0,3549.0],[-1632.0,3533.0],[-1648.0,3533.0]]],[24559371,[[-1648.0,3549.0],[-1648.0,3565.0],[-1632.0,3565.0]]],[24559371,[[-1632.0,3565.0],[-1632.0,3549.0],[-1648.0,3549.0]]],[24559371,[[-1632.0,3565.0],[-1635.4,3571.75],[-1632.0,3565.96]]],[24559371,[[-1635.4,3571.75],[-1632.0,3565.0],[-1648.0,3565.0]]],[24559371,[[-1638.18,3577.85],[-1648.0,3581.0],[-1638.16,3581.0]]],[24559371,[[-1635.4,3571.75],[-1648.0,3565.0],[-1637.28,3574.92]]],[24559371,[[-1637.28,3574.92],[-1648.0,3581.0],[-1638.18,3577.85]]],[24559371,[[-1648.0,3581.0],[-1637.28,3574.92],[-1648.0,3565.0]]],[24559371,[[-1638.16,3581.05],[-1638.16,3581.0],[-1648.0,3581.0]]],[24559371,[[-1632.0,3591.85],[-1648.0,3597.0],[-1632.0,3597.0]]],[24559371,[[-1648.0,3597.0],[-1632.0,3591.85],[-1636.11,3585.73]]],[24559371,[[-1636.11,3585.73],[-1638.16,3581.05],[-1648.0,3581.0]]],[24559371,[[-1648.0,3597.0],[-1636.11,3585.73],[-1648.0,3581.0]]],[24559371,[[-1632.0,3341.0],[-1616.0,3342.04],[-1616.0,3341.0]]],[24559371,[[-1623.07,3357.0],[-1632.0,3341.0],[-1632.0,3357.0]]],[24559371,[[-1632.0,3341.0],[-1623.07,3357.0],[-1616.81,3345.4]]],[24559371,[[-1616.0,3342.04],[-1632.0,3341.0],[-1616.81,3345.4]]],[24559371,[[-1631.71,3373.0],[-1632.0,3357.0],[-1632.0,3373.0]]],[24559371,[[-1632.0,3357.0],[-1631.71,3373.0],[-1623.07,3357.0]]],[24559371,[[-1631.71,3373.0],[-1632.0,3373.0],[-1632.0,3373.54]]],[24559371,[[-1629.76,3442.56],[-1632.0,3440.55],[-1632.0,3453.0]]],[24559371,[[-1616.38,3450.7],[-1616.0,3453.0],[-1616.0,3450.79]]],[24559371,[[-1623.73,3446.43],[-1629.76,3442.56],[-1632.0,3453.0]]],[24559371,[[-1623.73,3446.43],[-1616.0,3453.0],[-1616.38,3450.7]]],[24559371,[[-1616.0,3453.0],[-1623.73,3446.43],[-1632.0,3453.0]]],[24559371,[[-1623.74,3465.78],[-1623.58,3469.0],[-1616.0,3469.0]]],[24559371,[[-1628.39,3458.24],[-1616.0,3453.0],[-1632.0,3453.0]]],[24559371,[[-1632.0,3453.0],[-1632.0,3456.58],[-1631.45,3456.76]]],[24559371,[[-1624.1,3463.13],[-1623.74,3465.78],[-1616.0,3469.0]]],[24559371,[[-1632.0,3453.0],[-1631.45,3456.76],[-1628.39,3458.24]]],[24559371,[[-1616.0,3453.0],[-1624.1,3463.13],[-1616.0,3469.0]]],[24559371,[[-1616.0,3453.0],[-1628.39,3458.24],[-1625.97,3460.25]]],[24559371,[[-1624.1,3463.13],[-1616.0,3453.0],[-1625.97,3460.25]]],[24559371,[[-1622.77,3485.0],[-1616.0,3485.0],[-1616.0,3469.0]]],[24559371,[[-1616.0,3469.0],[-1623.58,3469.0],[-1622.77,3485.0]]],[24559371,[[-1627.23,3500.49],[-1628.92,3501.0],[-1616.0,3501.0]]],[24559371,[[-1622.42,3491.98],[-1616.0,3485.0],[-1622.77,3485.0]]],[24559371,[[-1616.0,3485.0],[-1622.42,3491.98],[-1622.21,3493.27]]],[24559371,[[-1623.89,3498.49],[-1627.23,3500.49],[-1616.0,3501.0]]],[24559371,[[-1622.09,3494.07],[-1616.0,3485.0],[-1622.21,3493.27]]],[24559371,[[-1622.53,3496.77],[-1623.89,3498.49],[-1616.0,3501.0]]],[24559371,[[-1616.0,3485.0],[-1622.09,3494.07],[-1616.0,3501.0]]],[24559371,[[-1622.09,3494.07],[-1622.53,3496.77],[-1616.0,3501.0]]],[24559371,[[-1628.92,3501.0],[-1632.0,3517.0],[-1616.0,3517.0]]],[24559371,[[-1616.0,3517.0],[-1616.0,3501.0],[-1628.92,3501.0]]],[24559371,[[-1632.0,3517.0],[-1628.92,3501.0],[-1632.0,3501.93]]],[24559371,[[-1632.0,3517.0],[-1632.0,3533.0],[-1616.0,3533.0]]],[24559371,[[-1616.0,3533.0],[-1616.0,3517.0],[-1632.0,3517.0]]],[24559371,[[-1616.0,3538.72],[-1616.0,3533.0],[-1632.0,3533.0]]],[24559371,[[-1632.0,3533.0],[-1632.0,3549.0],[-1622.04,3549.0]]],[24559371,[[-1622.04,3549.0],[-1616.0,3538.72],[-1632.0,3533.0]]],[24559371,[[-1631.43,3565.0],[-1632.0,3549.0],[-1632.0,3565.0]]],[24559371,[[-1632.0,3549.0],[-1631.43,3565.0],[-1622.04,3549.0]]],[24559371,[[-1631.43,3565.0],[-1632.0,3565.0],[-1632.0,3565.96]]],[24559371,[[-1632.0,3591.85],[-1632.0,3597.0],[-1628.55,3597.0]]],[24559371,[[-1615.75,3341.0],[-1616.0,3341.0],[-1616.0,3342.04]]],[24559371,[[-1610.12,3452.13],[-1616.0,3450.79],[-1616.0,3453.0]]],[24559371,[[-1616.0,3453.0],[-1607.37,3453.0],[-1610.12,3452.13]]],[24559371,[[-1603.34,3456.71],[-1605.72,3453.52],[-1607.37,3453.0]]],[24559371,[[-1607.37,3453.0],[-1616.0,3453.0],[-1616.0,3469.0]]],[24559371,[[-1616.0,3469.0],[-1601.78,3469.0],[-1603.34,3456.71]]],[24559371,[[-1603.34,3456.71],[-1607.37,3453.0],[-1616.0,3469.0]]],[24559371,[[-1600.01,3482.95],[-1601.78,3469.0],[-1616.0,3469.0]]],[24559371,[[-1600.01,3482.95],[-1616.0,3485.0],[-1600.02,3485.0]]],[24559371,[[-1616.0,3485.0],[-1600.01,3482.95],[-1616.0,3469.0]]],[24559371,[[-1600.02,3485.0],[-1602.88,3489.74],[-1600.03,3486.16]]],[24559371,[[-1602.88,3489.74],[-1600.02,3485.0],[-1616.0,3485.0]]],[24559371,[[-1608.93,3499.0],[-1616.0,3501.0],[-1608.73,3501.0]]],[24559371,[[-1602.88,3489.74],[-1616.0,3485.0],[-1607.04,3494.64]]],[24559371,[[-1607.93,3496.69],[-1616.0,3501.0],[-1608.93,3499.0]]],[24559371,[[-1607.93,3496.69],[-1607.04,3494.64],[-1616.0,3485.0]]],[24559371,[[-1616.0,3501.0],[-1607.93,3496.69],[-1616.0,3485.0]]],[24559371,[[-1616.0,3517.0],[-1606.52,3510.02],[-1608.41,3504.1]]],[24559371,[[-1608.41,3504.1],[-1608.73,3501.0],[-1616.0,3501.0]]],[24559371,[[-1606.71,3516.42],[-1616.0,3517.0],[-1606.84,3517.0]]],[24559371,[[-1616.0,3517.0],[-1606.71,3516.42],[-1606.52,3510.02]]],[24559371,[[-1616.0,3517.0],[-1608.41,3504.1],[-1616.0,3501.0]]],[24559371,[[-1616.0,3517.0],[-1608.21,3523.1],[-1606.84,3517.0]]],[24559371,[[-1610.2,3528.85],[-1616.0,3517.0],[-1616.0,3533.0]]],[24559371,[[-1616.0,3533.0],[-1612.64,3533.0],[-1610.2,3528.85]]],[24559371,[[-1616.0,3517.0],[-1610.2,3528.85],[-1608.21,3523.1]]],[24559371,[[-1612.64,3533.0],[-1616.0,3533.0],[-1616.0,3538.72]]]]},
"-6_15":{"orillas":[[1424884790,[[-1628.35,3734.87],[-1628.31,3733.75],[-1627.75,3732.71],[-1626.93,3731.54],[-1617.56,3716.65],[-1613.13,3709.42],[-1610.76,3704.43],[-1609.61,3697.88],[-1609.28,3692.27],[-1609.55,3680.77],[-1609.22,3679.51],[-1608.43,3678.3],[-1621.15,3676.33],[-1620.57,3677.61],[-1620.11,3678.87],[-1619.99,3680.57],[-1619.2,3690.34],[-1619.86,3696.97],[-1621.4,3703.3],[-1625.43,3710.27],[-1635.49,3723.94],[-1636.38,3724.99],[-1637.28,3725.54],[-1637.98,3725.64],[-1638.46,3725.62],[-1634.28,3729.74],[-1628.35,3734.87]]],[24559371,[[-1664.0,3797.7],[-1651.31,3795.1],[-1638.65,3789.64],[-1630.63,3785.02],[-1622.71,3779.71],[-1616.02,3772.2],[-1613.55,3766.23],[-1613.16,3757.79],[-1616.36,3749.71],[-1620.53,3744.2],[-1627.13,3736.92],[-1627.93,3735.82],[-1628.35,3734.87],[-1634.28,3729.74],[-1638.46,3725.62],[-1638.94,3725.25],[-1656.54,3708.26],[-1664.0,3699.87]]],[24559371,[[-1664.0,3674.69],[-1661.73,3674.18],[-1644.1,3673.73],[-1627.16,3674.29],[-1623.43,3675.2],[-1622.16,3675.53],[-1621.15,3676.33],[-1608.43,3678.3],[-1606.95,3677.64],[-1603.68,3676.72],[-1599.31,3674.15],[-1595.85,3669.57],[-1595.47,3666.13],[-1595.82,3661.67],[-1605.18,3635.39],[-1606.71,3630.04],[-1606.83,3625.83],[-1605.53,3622.1],[-1598.98,3611.76],[-1598.88,3607.95],[-1600.28,3603.63],[-1602.63,3600.95],[-1605.67,3600.63],[-1611.57,3601.92],[-1616.9,3603.46],[-1621.03,3603.01],[-1624.88,3601.37],[-1626.68,3599.78],[-1628.55,3597.0]]]],"agua":[[1424884790,[[-1636.38,3724.99],[-1636.4,3725.0],[-1632.0,3725.0]]],[1424884790,[[-1632.0,3725.0],[-1632.0,3719.2],[-1635.49,3723.94]]],[1424884790,[[-1635.49,3723.94],[-1636.38,3724.99],[-1632.0,3725.0]]],[1424884790,[[-1637.98,3725.64],[-1638.46,3725.62],[-1634.28,3729.74]]],[1424884790,[[-1634.28,3729.74],[-1632.0,3731.71],[-1632.0,3725.0]]],[1424884790,[[-1634.28,3729.74],[-1636.4,3725.0],[-1637.28,3725.54]]],[1424884790,[[-1637.28,3725.54],[-1637.98,3725.64],[-1634.28,3729.74]]],[1424884790,[[-1636.4,3725.0],[-1634.28,3729.74],[-1632.0,3725.0]]],[1424884790,[[-1621.15,3676.33],[-1620.85,3677.0],[-1616.82,3677.0]]],[1424884790,[[-1616.82,3677.0],[-1620.85,3677.0],[-1620.57,3677.61]]],[1424884790,[[-1616.0,3677.13],[-1619.2,3690.34],[-1616.0,3693.0]]],[1424884790,[[-1619.2,3690.34],[-1619.46,3693.0],[-1616.0,3693.0]]],[1424884790,[[-1619.99,3680.57],[-1616.82,3677.0],[-1620.11,3678.87]]],[1424884790,[[-1616.82,3677.0],[-1620.57,3677.61],[-1620.11,3678.87]]],[1424884790,[[-1619.2,3690.34],[-1616.0,3677.13],[-1619.99,3680.57]]],[1424884790,[[-1616.82,3677.0],[-1619.99,3680.57],[-1616.0,3677.13]]],[1424884790,[[-1621.4,3703.3],[-1624.7,3709.0],[-1616.0,3709.0]]],[1424884790,[[-1619.86,3696.97],[-1616.0,3693.0],[-1619.46,3693.0]]],[1424884790,[[-1619.86,3696.97],[-1621.4,3703.3],[-1616.0,3709.0]]],[1424884790,[[-1616.0,3693.0],[-1619.86,3696.97],[-1616.0,3709.0]]],[1424884790,[[-1624.7,3709.0],[-1616.0,3714.1],[-1616.0,3709.0]]],[1424884790,[[-1616.0,3714.1],[-1624.7,3709.0],[-1625.43,3710.27]]],[1424884790,[[-1622.81,3725.0],[-1632.0,3719.2],[-1632.0,3725.0]]],[1424884790,[[-1632.0,3719.2],[-1622.81,3725.0],[-1617.56,3716.65]]],[1424884790,[[-1616.0,3714.1],[-1625.43,3710.27],[-1617.56,3716.65]]],[1424884790,[[-1632.0,3719.2],[-1617.56,3716.65],[-1625.43,3710.27]]],[1424884790,[[-1632.0,3725.0],[-1626.93,3731.54],[-1622.81,3725.0]]],[1424884790,[[-1626.93,3731.54],[-1632.0,3725.0],[-1632.0,3731.71]]],[1424884790,[[-1632.0,3731.71],[-1628.35,3734.87],[-1628.31,3733.75]]],[1424884790,[[-1626.93,3731.54],[-1632.0,3731.71],[-1627.75,3732.71]]],[1424884790,[[-1632.0,3731.71],[-1628.31,3733.75],[-1627.75,3732.71]]],[1424884790,[[-1609.22,3679.51],[-1608.43,3678.3],[-1616.0,3677.13]]],[1424884790,[[-1609.28,3692.27],[-1616.0,3693.0],[-1609.32,3693.0]]],[1424884790,[[-1616.0,3693.0],[-1609.28,3692.27],[-1609.55,3680.77]]],[1424884790,[[-1609.55,3680.77],[-1609.22,3679.51],[-1616.0,3677.13]]],[1424884790,[[-1616.0,3693.0],[-1609.55,3680.77],[-1616.0,3677.13]]],[1424884790,[[-1616.0,3693.0],[-1609.61,3697.88],[-1609.32,3693.0]]],[1424884790,[[-1610.76,3704.43],[-1616.0,3693.0],[-1616.0,3709.0]]],[1424884790,[[-1616.0,3709.0],[-1612.93,3709.0],[-1610.76,3704.43]]],[1424884790,[[-1616.0,3693.0],[-1610.76,3704.43],[-1609.61,3697.88]]],[1424884790,[[-1613.13,3709.42],[-1612.93,3709.0],[-1616.0,3709.0]]],[1424884790,[[-1616.0,3709.0],[-1616.0,3714.1],[-1613.13,3709.42]]],[24559371,[[-1664.0,3597.0],[-1664.0,3613.0],[-1648.0,3613.0]]],[24559371,[[-1648.0,3613.0],[-1648.0,3597.0],[-1664.0,3597.0]]],[24559371,[[-1664.0,3613.0],[-1664.0,3629.0],[-1648.0,3629.0]]],[24559371,[[-1648.0,3629.0],[-1648.0,3613.0],[-1664.0,3613.0]]],[24559371,[[-1664.0,3629.0],[-1664.0,3645.0],[-1648.0,3645.0]]],[24559371,[[-1648.0,3645.0],[-1648.0,3629.0],[-1664.0,3629.0]]],[24559371,[[-1664.0,3645.0],[-1664.0,3661.0],[-1648.0,3661.0]]],[24559371,[[-1648.0,3661.0],[-1648.0,3645.0],[-1664.0,3645.0]]],[24559371,[[-1661.73,3674.18],[-1648.0,3673.83],[-1648.0,3661.0]]],[24559371,[[-1661.73,3674.18],[-1664.0,3661.0],[-1664.0,3674.69]]],[24559371,[[-1664.0,3661.0],[-1661.73,3674.18],[-1648.0,3661.0]]],[24559371,[[-1656.54,3708.26],[-1664.0,3699.87],[-1664.0,3709.0]]],[24559371,[[-1664.0,3709.0],[-1655.77,3709.0],[-1656.54,3708.26]]],[24559371,[[-1655.77,3709.0],[-1664.0,3709.0],[-1664.0,3725.0]]],[24559371,[[-1664.0,3725.0],[-1648.0,3725.0],[-1648.0,3716.5]]],[24559371,[[-1648.0,3716.5],[-1655.77,3709.0],[-1664.0,3725.0]]],[24559371,[[-1664.0,3725.0],[-1664.0,3741.0],[-1648.0,3741.0]]],[24559371,[[-1648.0,3741.0],[-1648.0,3725.0],[-1664.0,3725.0]]],[24559371,[[-1664.0,3741.0],[-1664.0,3757.0],[-1648.0,3757.0]]],[24559371,[[-1648.0,3757.0],[-1648.0,3741.0],[-1664.0,3741.0]]],[24559371,[[-1664.0,3757.0],[-1664.0,3773.0],[-1648.0,3773.0]]],[24559371,[[-1648.0,3773.0],[-1648.0,3757.0],[-1664.0,3757.0]]],[24559371,[[-1664.0,3773.0],[-1664.0,3789.0],[-1648.0,3789.0]]],[24559371,[[-1648.0,3789.0],[-1648.0,3773.0],[-1664.0,3773.0]]],[24559371,[[-1651.31,3795.1],[-1648.0,3793.67],[-1648.0,3789.0]]],[24559371,[[-1651.31,3795.1],[-1664.0,3789.0],[-1664.0,3797.7]]],[24559371,[[-1664.0,3789.0],[-1651.31,3795.1],[-1648.0,3789.0]]],[24559371,[[-1648.0,3597.0],[-1648.0,3613.0],[-1632.0,3613.0]]],[24559371,[[-1632.0,3613.0],[-1632.0,3597.0],[-1648.0,3597.0]]],[24559371,[[-1648.0,3613.0],[-1648.0,3629.0],[-1632.0,3629.0]]],[24559371,[[-1632.0,3629.0],[-1632.0,3613.0],[-1648.0,3613.0]]],[24559371,[[-1648.0,3629.0],[-1648.0,3645.0],[-1632.0,3645.0]]],[24559371,[[-1632.0,3645.0],[-1632.0,3629.0],[-1648.0,3629.0]]],[24559371,[[-1648.0,3645.0],[-1648.0,3661.0],[-1632.0,3661.0]]],[24559371,[[-1632.0,3661.0],[-1632.0,3645.0],[-1648.0,3645.0]]],[24559371,[[-1644.1,3673.73],[-1632.0,3674.13],[-1632.0,3661.0]]],[24559371,[[-1644.1,3673.73],[-1648.0,3661.0],[-1648.0,3673.83]]],[24559371,[[-1648.0,3661.0],[-1644.1,3673.73],[-1632.0,3661.0]]],[24559371,[[-1648.0,3716.5],[-1648.0,3725.0],[-1639.2,3725.0]]],[24559371,[[-1648.0,3725.0],[-1638.46,3725.62],[-1638.94,3725.25]]],[24559371,[[-1638.94,3725.25],[-1639.2,3725.0],[-1648.0,3725.0]]],[24559371,[[-1634.28,3729.74],[-1648.0,3741.0],[-1632.0,3741.0]]],[24559371,[[-1632.0,3741.0],[-1632.0,3731.71],[-1634.28,3729.74]]],[24559371,[[-1648.0,3741.0],[-1638.46,3725.62],[-1648.0,3725.0]]],[24559371,[[-1638.46,3725.62],[-1648.0,3741.0],[-1634.28,3729.74]]],[24559371,[[-1648.0,3741.0],[-1648.0,3757.0],[-1632.0,3757.0]]],[24559371,[[-1632.0,3757.0],[-1632.0,3741.0],[-1648.0,3741.0]]],[24559371,[[-1648.0,3757.0],[-1648.0,3773.0],[-1632.0,3773.0]]],[24559371,[[-1632.0,3773.0],[-1632.0,3757.0],[-1648.0,3757.0]]],[24559371,[[-1637.54,3789.0],[-1632.0,3773.0],[-1648.0,3773.0]]],[24559371,[[-1648.0,3773.0],[-1648.0,3789.0],[-1637.54,3789.0]]],[24559371,[[-1632.0,3773.0],[-1637.54,3789.0],[-1632.0,3785.81]]],[24559371,[[-1638.65,3789.64],[-1637.54,3789.0],[-1648.0,3789.0]]],[24559371,[[-1648.0,3789.0],[-1648.0,3793.67],[-1638.65,3789.64]]],[24559371,[[-1626.68,3599.78],[-1628.55,3597.0],[-1632.0,3597.0]]],[24559371,[[-1621.03,3603.01],[-1632.0,3613.0],[-1616.0,3613.0]]],[24559371,[[-1616.0,3613.0],[-1616.0,3603.2],[-1616.9,3603.46]]],[24559371,[[-1632.0,3613.0],[-1626.68,3599.78],[-1632.0,3597.0]]],[24559371,[[-1616.0,3613.0],[-1616.9,3603.46],[-1621.03,3603.01]]],[24559371,[[-1626.68,3599.78],[-1632.0,3613.0],[-1624.88,3601.37]]],[24559371,[[-1632.0,3613.0],[-1621.03,3603.01],[-1624.88,3601.37]]],[24559371,[[-1632.0,3613.0],[-1632.0,3629.0],[-1616.0,3629.0]]],[24559371,[[-1616.0,3629.0],[-1616.0,3613.0],[-1632.0,3613.0]]],[24559371,[[-1632.0,3629.0],[-1632.0,3645.0],[-1616.0,3645.0]]],[24559371,[[-1616.0,3645.0],[-1616.0,3629.0],[-1632.0,3629.0]]],[24559371,[[-1632.0,3645.0],[-1632.0,3661.0],[-1616.0,3661.0]]],[24559371,[[-1616.0,3661.0],[-1616.0,3645.0],[-1632.0,3645.0]]],[24559371,[[-1622.16,3675.53],[-1621.15,3676.33],[-1616.82,3677.0]]],[24559371,[[-1616.82,3677.0],[-1616.0,3677.0],[-1616.0,3661.0]]],[24559371,[[-1627.16,3674.29],[-1632.0,3661.0],[-1632.0,3674.13]]],[24559371,[[-1622.16,3675.53],[-1616.82,3677.0],[-1616.0,3661.0]]],[24559371,[[-1632.0,3661.0],[-1627.16,3674.29],[-1616.0,3661.0]]],[24559371,[[-1623.43,3675.2],[-1622.16,3675.53],[-1616.0,3661.0]]],[24559371,[[-1616.0,3661.0],[-1627.16,3674.29],[-1623.43,3675.2]]],[24559371,[[-1616.0,3677.13],[-1616.0,3677.0],[-1616.82,3677.0]]],[24559371,[[-1632.0,3741.0],[-1628.35,3734.87],[-1632.0,3731.71]]],[24559371,[[-1627.13,3736.92],[-1632.0,3741.0],[-1623.43,3741.0]]],[24559371,[[-1628.35,3734.87],[-1632.0,3741.0],[-1627.93,3735.82]]],[24559371,[[-1627.93,3735.82],[-1632.0,3741.0],[-1627.13,3736.92]]],[24559371,[[-1632.0,3741.0],[-1620.53,3744.2],[-1623.43,3741.0]]],[24559371,[[-1620.53,3744.2],[-1632.0,3741.0],[-1632.0,3757.0]]],[24559371,[[-1632.0,3757.0],[-1616.0,3757.0],[-1616.0,3750.62]]],[24559371,[[-1632.0,3757.0],[-1616.36,3749.71],[-1620.53,3744.2]]],[24559371,[[-1616.36,3749.71],[-1632.0,3757.0],[-1616.0,3750.62]]],[24559371,[[-1632.0,3757.0],[-1616.0,3772.15],[-1616.0,3757.0]]],[24559371,[[-1616.0,3772.15],[-1632.0,3757.0],[-1632.0,3773.0]]],[24559371,[[-1616.0,3772.15],[-1616.73,3773.0],[-1616.02,3772.2]]],[24559371,[[-1616.73,3773.0],[-1616.0,3772.15],[-1632.0,3773.0]]],[24559371,[[-1632.0,3773.0],[-1622.71,3779.71],[-1616.73,3773.0]]],[24559371,[[-1630.63,3785.02],[-1632.0,3773.0],[-1632.0,3785.81]]],[24559371,[[-1622.71,3779.71],[-1632.0,3773.0],[-1630.63,3785.02]]],[24559371,[[-1600.28,3603.63],[-1602.63,3600.95],[-1605.67,3600.63]]],[24559371,[[-1616.0,3613.0],[-1611.57,3601.92],[-1616.0,3603.2]]],[24559371,[[-1611.57,3601.92],[-1600.0,3613.0],[-1600.0,3604.49]]],[24559371,[[-1605.67,3600.63],[-1600.0,3604.49],[-1600.28,3603.63]]],[24559371,[[-1600.0,3604.49],[-1605.67,3600.63],[-1611.57,3601.92]]],[24559371,[[-1600.0,3613.0],[-1611.57,3601.92],[-1616.0,3613.0]]],[24559371,[[-1616.0,3613.0],[-1600.0,3613.37],[-1600.0,3613.0]]],[24559371,[[-1605.53,3622.1],[-1616.0,3613.0],[-1616.0,3629.0]]],[24559371,[[-1616.0,3629.0],[-1606.74,3629.0],[-1606.83,3625.83]]],[24559371,[[-1600.0,3613.37],[-1616.0,3613.0],[-1605.53,3622.1]]],[24559371,[[-1616.0,3629.0],[-1606.83,3625.83],[-1605.53,3622.1]]],[24559371,[[-1606.71,3630.04],[-1606.74,3629.0],[-1616.0,3629.0]]],[24559371,[[-1605.18,3635.39],[-1616.0,3645.0],[-1601.76,3645.0]]],[24559371,[[-1605.18,3635.39],[-1606.71,3630.04],[-1616.0,3629.0]]],[24559371,[[-1616.0,3645.0],[-1605.18,3635.39],[-1616.0,3629.0]]],[24559371,[[-1600.0,3649.93],[-1616.0,3645.0],[-1616.0,3661.0]]],[24559371,[[-1616.0,3661.0],[-1600.0,3661.0],[-1600.0,3649.93]]],[24559371,[[-1616.0,3645.0],[-1600.0,3649.93],[-1601.76,3645.0]]],[24559371,[[-1603.68,3676.72],[-1600.0,3674.56],[-1600.0,3661.0]]],[24559371,[[-1604.68,3677.0],[-1616.0,3661.0],[-1616.0,3677.0]]],[24559371,[[-1600.0,3661.0],[-1604.68,3677.0],[-1603.68,3676.72]]],[24559371,[[-1604.68,3677.0],[-1600.0,3661.0],[-1616.0,3661.0]]],[24559371,[[-1606.95,3677.64],[-1604.68,3677.0],[-1616.0,3677.0]]],[24559371,[[-1616.0,3677.0],[-1616.0,3677.13],[-1608.43,3678.3]]],[24559371,[[-1608.43,3678.3],[-1606.95,3677.64],[-1616.0,3677.0]]],[24559371,[[-1616.0,3750.62],[-1616.0,3757.0],[-1613.47,3757.0]]],[24559371,[[-1616.0,3757.0],[-1613.16,3757.79],[-1613.47,3757.0]]],[24559371,[[-1613.55,3766.23],[-1616.0,3757.0],[-1616.0,3772.15]]],[24559371,[[-1613.16,3757.79],[-1616.0,3757.0],[-1613.55,3766.23]]],[24559371,[[-1600.0,3613.0],[-1598.88,3607.95],[-1600.0,3604.49]]],[24559371,[[-1598.98,3611.76],[-1600.0,3613.0],[-1599.77,3613.0]]],[24559371,[[-1600.0,3613.0],[-1598.98,3611.76],[-1598.88,3607.95]]],[24559371,[[-1599.77,3613.0],[-1600.0,3613.0],[-1600.0,3613.37]]],[24559371,[[-1600.0,3649.93],[-1600.0,3661.0],[-1596.06,3661.0]]],[24559371,[[-1600.0,3661.0],[-1595.85,3669.57],[-1595.47,3666.13]]],[24559371,[[-1600.0,3661.0],[-1595.82,3661.67],[-1596.06,3661.0]]],[24559371,[[-1599.31,3674.15],[-1600.0,3661.0],[-1600.0,3674.56]]],[24559371,[[-1600.0,3661.0],[-1599.31,3674.15],[-1595.85,3669.57]]],[24559371,[[-1595.82,3661.67],[-1600.0,3661.0],[-1595.47,3666.13]]]],"plantas":[[561902912,[[-1604.78,3755.58],[-1604.4,3760.24],[-1602.96,3764.73],[-1599.61,3773.09],[-1599.02,3776.67],[-1599.26,3780.12],[-1599.61,3781.95],[-1600.34,3783.81],[-1600.13,3787.02],[-1599.67,3788.65],[-1598.84,3790.27],[-1597.24,3791.13],[-1595.58,3791.38],[-1591.46,3789.94],[-1587.73,3787.75],[-1584.35,3784.88],[-1581.97,3781.56],[-1580.17,3777.69],[-1579.29,3772.76],[-1581.83,3769.03],[-1584.16,3768.85],[-1586.03,3768.05],[-1587.25,3764.75],[-1587.77,3761.28],[-1588.76,3757.84],[-1590.51,3754.81],[-1592.69,3752.39],[-1595.47,3751.05],[-1598.13,3751.16],[-1600.86,3751.88],[-1603.05,3753.27]]]]},
"-7_13":{"orillas":[[24559371,[[-1664.0,3327.64],[-1675.79,3334.21],[-1684.73,3341.0]]]],"agua":[[24559371,[[-1684.73,3341.0],[-1680.0,3341.0],[-1680.0,3337.41]]],[24559371,[[-1675.79,3334.21],[-1680.0,3337.41],[-1680.0,3341.0]]],[24559371,[[-1675.79,3334.21],[-1664.0,3341.0],[-1664.0,3327.64]]],[24559371,[[-1664.0,3341.0],[-1675.79,3334.21],[-1680.0,3341.0]]]]},
"-7_14":{"orillas":[[24559371,[[-1684.73,3341.0],[-1704.93,3356.33],[-1727.33,3376.53],[-1747.32,3396.5],[-1749.77,3399.87],[-1749.19,3406.88],[-1747.2,3413.62],[-1743.15,3419.79],[-1738.52,3426.39],[-1728.48,3439.76],[-1723.73,3444.46],[-1717.36,3448.51],[-1711.25,3451.02],[-1697.62,3456.54],[-1689.78,3457.57],[-1679.91,3456.01],[-1669.23,3455.62],[-1664.0,3454.97]]],[24559371,[[-1664.0,3501.19],[-1668.18,3500.94],[-1672.99,3499.55],[-1678.65,3497.1],[-1685.63,3494.02],[-1690.13,3492.7],[-1695.68,3492.15],[-1701.24,3492.79],[-1705.0,3494.21],[-1707.33,3495.97],[-1708.87,3498.39],[-1711.12,3500.77],[-1713.48,3502.31],[-1715.1,3504.6],[-1716.28,3506.87],[-1716.98,3507.53],[-1717.73,3507.9],[-1718.68,3508.09],[-1719.98,3508.62],[-1720.65,3509.32],[-1721.04,3510.35],[-1720.47,3512.03],[-1720.15,3514.6],[-1719.25,3517.34],[-1719.69,3522.72],[-1720.58,3536.24],[-1719.54,3545.54],[-1720.18,3550.6],[-1723.71,3557.67],[-1735.03,3571.62],[-1741.46,3578.37],[-1747.17,3581.59],[-1754.46,3582.84],[-1764.92,3583.61],[-1772.67,3583.52],[-1779.65,3582.63],[-1782.37,3583.22],[-1785.54,3585.34],[-1787.66,3589.17],[-1789.07,3595.01],[-1789.13,3597.0]]]],"agua":[[24559371,[[-1776.0,3597.0],[-1785.54,3585.34],[-1787.66,3589.17]]],[24559371,[[-1776.0,3597.0],[-1787.66,3589.17],[-1789.07,3595.01]]],[24559371,[[-1789.07,3595.01],[-1789.13,3597.0],[-1776.0,3597.0]]],[24559371,[[-1776.0,3597.0],[-1776.0,3583.1],[-1779.65,3582.63]]],[24559371,[[-1785.54,3585.34],[-1776.0,3597.0],[-1782.37,3583.22]]],[24559371,[[-1782.37,3583.22],[-1776.0,3597.0],[-1779.65,3582.63]]],[24559371,[[-1772.67,3583.52],[-1776.0,3583.1],[-1776.0,3597.0]]],[24559371,[[-1764.92,3583.61],[-1760.0,3597.0],[-1760.0,3583.25]]],[24559371,[[-1764.92,3583.61],[-1772.67,3583.52],[-1776.0,3597.0]]],[24559371,[[-1760.0,3597.0],[-1764.92,3583.61],[-1776.0,3597.0]]],[24559371,[[-1744.0,3405.0],[-1749.77,3399.87],[-1749.35,3405.0]]],[24559371,[[-1747.32,3396.5],[-1744.0,3405.0],[-1744.0,3393.18]]],[24559371,[[-1749.77,3399.87],[-1744.0,3405.0],[-1747.32,3396.5]]],[24559371,[[-1744.0,3405.0],[-1747.2,3413.62],[-1744.0,3418.5]]],[24559371,[[-1749.19,3406.88],[-1744.0,3405.0],[-1749.35,3405.0]]],[24559371,[[-1744.0,3405.0],[-1749.19,3406.88],[-1747.2,3413.62]]],[24559371,[[-1746.12,3581.0],[-1744.0,3581.0],[-1744.0,3579.8]]],[24559371,[[-1754.46,3582.84],[-1760.0,3583.25],[-1760.0,3597.0]]],[24559371,[[-1747.17,3581.59],[-1744.0,3597.0],[-1744.0,3581.0]]],[24559371,[[-1744.0,3581.0],[-1746.12,3581.0],[-1747.17,3581.59]]],[24559371,[[-1744.0,3597.0],[-1754.46,3582.84],[-1760.0,3597.0]]],[24559371,[[-1754.46,3582.84],[-1744.0,3597.0],[-1747.17,3581.59]]],[24559371,[[-1739.81,3389.0],[-1728.0,3389.0],[-1728.0,3377.2]]],[24559371,[[-1744.0,3393.18],[-1744.0,3405.0],[-1728.0,3405.0]]],[24559371,[[-1728.0,3405.0],[-1728.0,3389.0],[-1739.81,3389.0]]],[24559371,[[-1739.81,3389.0],[-1744.0,3393.18],[-1728.0,3405.0]]],[24559371,[[-1743.15,3419.79],[-1742.3,3421.0],[-1728.0,3421.0]]],[24559371,[[-1744.0,3418.5],[-1728.0,3405.0],[-1744.0,3405.0]]],[24559371,[[-1728.0,3421.0],[-1744.0,3418.5],[-1743.15,3419.79]]],[24559371,[[-1744.0,3418.5],[-1728.0,3421.0],[-1728.0,3405.0]]],[24559371,[[-1728.0,3421.0],[-1730.55,3437.0],[-1728.0,3437.0]]],[24559371,[[-1738.52,3426.39],[-1728.0,3421.0],[-1742.3,3421.0]]],[24559371,[[-1730.55,3437.0],[-1728.0,3421.0],[-1738.52,3426.39]]],[24559371,[[-1728.48,3439.76],[-1728.0,3440.23],[-1728.0,3437.0]]],[24559371,[[-1728.0,3437.0],[-1730.55,3437.0],[-1728.48,3439.76]]],[24559371,[[-1729.66,3565.0],[-1728.0,3565.0],[-1728.0,3562.96]]],[24559371,[[-1741.46,3578.37],[-1744.0,3579.8],[-1744.0,3581.0]]],[24559371,[[-1735.03,3571.62],[-1728.0,3581.0],[-1728.0,3565.0]]],[24559371,[[-1728.0,3565.0],[-1729.66,3565.0],[-1735.03,3571.62]]],[24559371,[[-1728.0,3581.0],[-1741.46,3578.37],[-1744.0,3581.0]]],[24559371,[[-1728.0,3581.0],[-1735.03,3571.62],[-1741.46,3578.37]]],[24559371,[[-1744.0,3581.0],[-1744.0,3597.0],[-1728.0,3597.0]]],[24559371,[[-1728.0,3597.0],[-1728.0,3581.0],[-1744.0,3581.0]]],[24559371,[[-1723.42,3373.0],[-1712.0,3373.0],[-1712.0,3362.71]]],[24559371,[[-1727.33,3376.53],[-1728.0,3377.2],[-1728.0,3389.0]]],[24559371,[[-1723.42,3373.0],[-1712.0,3389.0],[-1712.0,3373.0]]],[24559371,[[-1712.0,3389.0],[-1723.42,3373.0],[-1727.33,3376.53]]],[24559371,[[-1712.0,3389.0],[-1727.33,3376.53],[-1728.0,3389.0]]],[24559371,[[-1728.0,3389.0],[-1728.0,3405.0],[-1712.0,3405.0]]],[24559371,[[-1712.0,3405.0],[-1712.0,3389.0],[-1728.0,3389.0]]],[24559371,[[-1728.0,3405.0],[-1728.0,3421.0],[-1712.0,3421.0]]],[24559371,[[-1712.0,3421.0],[-1712.0,3405.0],[-1728.0,3405.0]]],[24559371,[[-1728.0,3421.0],[-1728.0,3437.0],[-1712.0,3437.0]]],[24559371,[[-1712.0,3437.0],[-1712.0,3421.0],[-1728.0,3421.0]]],[24559371,[[-1712.0,3437.0],[-1717.36,3448.51],[-1712.0,3450.71]]],[24559371,[[-1723.73,3444.46],[-1712.0,3437.0],[-1728.0,3437.0]]],[24559371,[[-1728.0,3437.0],[-1728.0,3440.23],[-1723.73,3444.46]]],[24559371,[[-1712.0,3437.0],[-1723.73,3444.46],[-1717.36,3448.51]]],[24559371,[[-1712.0,3517.0],[-1715.1,3504.6],[-1716.28,3506.87]]],[24559371,[[-1720.65,3509.32],[-1720.47,3512.03],[-1719.98,3508.62]]],[24559371,[[-1720.47,3512.03],[-1720.65,3509.32],[-1721.04,3510.35]]],[24559371,[[-1712.0,3517.0],[-1720.15,3514.6],[-1719.36,3517.0]]],[24559371,[[-1715.1,3504.6],[-1712.0,3517.0],[-1712.0,3501.34]]],[24559371,[[-1715.1,3504.6],[-1712.0,3501.34],[-1713.48,3502.31]]],[24559371,[[-1719.98,3508.62],[-1720.47,3512.03],[-1718.68,3508.09]]],[24559371,[[-1716.98,3507.53],[-1712.0,3517.0],[-1716.28,3506.87]]],[24559371,[[-1718.68,3508.09],[-1720.47,3512.03],[-1717.73,3507.9]]],[24559371,[[-1712.0,3517.0],[-1720.47,3512.03],[-1720.15,3514.6]]],[24559371,[[-1712.0,3517.0],[-1717.73,3507.9],[-1720.47,3512.03]]],[24559371,[[-1717.73,3507.9],[-1712.0,3517.0],[-1716.98,3507.53]]],[24559371,[[-1712.0,3533.0],[-1719.69,3522.72],[-1720.37,3533.0]]],[24559371,[[-1719.69,3522.72],[-1712.0,3533.0],[-1712.0,3517.0]]],[24559371,[[-1712.0,3517.0],[-1719.36,3517.0],[-1719.25,3517.34]]],[24559371,[[-1719.69,3522.72],[-1712.0,3517.0],[-1719.25,3517.34]]],[24559371,[[-1719.54,3545.54],[-1719.98,3549.0],[-1712.0,3549.0]]],[24559371,[[-1720.58,3536.24],[-1712.0,3533.0],[-1720.37,3533.0]]],[24559371,[[-1712.0,3533.0],[-1720.58,3536.24],[-1719.54,3545.54]]],[24559371,[[-1712.0,3533.0],[-1719.54,3545.54],[-1712.0,3549.0]]],[24559371,[[-1723.71,3557.67],[-1728.0,3562.96],[-1728.0,3565.0]]],[24559371,[[-1720.18,3550.6],[-1712.0,3565.0],[-1712.0,3549.0]]],[24559371,[[-1712.0,3549.0],[-1719.98,3549.0],[-1720.18,3550.6]]],[24559371,[[-1712.0,3565.0],[-1723.71,3557.67],[-1728.0,3565.0]]],[24559371,[[-1712.0,3565.0],[-1720.18,3550.6],[-1723.71,3557.67]]],[24559371,[[-1728.0,3565.0],[-1728.0,3581.0],[-1712.0,3581.0]]],[24559371,[[-1712.0,3581.0],[-1712.0,3565.0],[-1728.0,3565.0]]],[24559371,[[-1728.0,3581.0],[-1728.0,3597.0],[-1712.0,3597.0]]],[24559371,[[-1712.0,3597.0],[-1712.0,3581.0],[-1728.0,3581.0]]],[24559371,[[-1704.93,3356.33],[-1705.67,3357.0],[-1696.0,3357.0]]],[24559371,[[-1696.0,3357.0],[-1696.0,3349.55],[-1704.93,3356.33]]],[24559371,[[-1712.0,3362.71],[-1712.0,3373.0],[-1696.0,3373.0]]],[24559371,[[-1696.0,3373.0],[-1696.0,3357.0],[-1705.67,3357.0]]],[24559371,[[-1705.67,3357.0],[-1712.0,3362.71],[-1696.0,3373.0]]],[24559371,[[-1712.0,3373.0],[-1712.0,3389.0],[-1696.0,3389.0]]],[24559371,[[-1696.0,3389.0],[-1696.0,3373.0],[-1712.0,3373.0]]],[24559371,[[-1712.0,3389.0],[-1712.0,3405.0],[-1696.0,3405.0]]],[24559371,[[-1696.0,3405.0],[-1696.0,3389.0],[-1712.0,3389.0]]],[24559371,[[-1712.0,3405.0],[-1712.0,3421.0],[-1696.0,3421.0]]],[24559371,[[-1696.0,3421.0],[-1696.0,3405.0],[-1712.0,3405.0]]],[24559371,[[-1712.0,3421.0],[-1712.0,3437.0],[-1696.0,3437.0]]],[24559371,[[-1696.0,3437.0],[-1696.0,3421.0],[-1712.0,3421.0]]],[24559371,[[-1696.0,3437.0],[-1706.36,3453.0],[-1696.0,3453.0]]],[24559371,[[-1706.36,3453.0],[-1696.0,3437.0],[-1712.0,3437.0]]],[24559371,[[-1712.0,3437.0],[-1712.0,3450.71],[-1711.25,3451.02]]],[24559371,[[-1706.36,3453.0],[-1712.0,3437.0],[-1711.25,3451.02]]],[24559371,[[-1697.62,3456.54],[-1696.0,3456.75],[-1696.0,3453.0]]],[24559371,[[-1696.0,3453.0],[-1706.36,3453.0],[-1697.62,3456.54]]],[24559371,[[-1696.0,3501.0],[-1707.33,3495.97],[-1708.87,3498.39]]],[24559371,[[-1711.12,3500.77],[-1711.47,3501.0],[-1696.0,3501.0]]],[24559371,[[-1696.0,3501.0],[-1696.0,3492.19],[-1701.24,3492.79]]],[24559371,[[-1707.33,3495.97],[-1696.0,3501.0],[-1705.0,3494.21]]],[24559371,[[-1708.87,3498.39],[-1711.12,3500.77],[-1696.0,3501.0]]],[24559371,[[-1705.0,3494.21],[-1696.0,3501.0],[-1701.24,3492.79]]],[24559371,[[-1711.47,3501.0],[-1712.0,3517.0],[-1696.0,3517.0]]],[24559371,[[-1696.0,3517.0],[-1696.0,3501.0],[-1711.47,3501.0]]],[24559371,[[-1712.0,3517.0],[-1711.47,3501.0],[-1712.0,3501.34]]],[24559371,[[-1712.0,3517.0],[-1712.0,3533.0],[-1696.0,3533.0]]],[24559371,[[-1696.0,3533.0],[-1696.0,3517.0],[-1712.0,3517.0]]],[24559371,[[-1712.0,3533.0],[-1712.0,3549.0],[-1696.0,3549.0]]],[24559371,[[-1696.0,3549.0],[-1696.0,3533.0],[-1712.0,3533.0]]],[24559371,[[-1712.0,3549.0],[-1712.0,3565.0],[-1696.0,3565.0]]],[24559371,[[-1696.0,3565.0],[-1696.0,3549.0],[-1712.0,3549.0]]],[24559371,[[-1712.0,3565.0],[-1712.0,3581.0],[-1696.0,3581.0]]],[24559371,[[-1696.0,3581.0],[-1696.0,3565.0],[-1712.0,3565.0]]],[24559371,[[-1712.0,3581.0],[-1712.0,3597.0],[-1696.0,3597.0]]],[24559371,[[-1696.0,3597.0],[-1696.0,3581.0],[-1712.0,3581.0]]],[24559371,[[-1696.0,3349.55],[-1696.0,3357.0],[-1680.0,3357.0]]],[24559371,[[-1680.0,3357.0],[-1680.0,3341.0],[-1684.73,3341.0]]],[24559371,[[-1684.73,3341.0],[-1696.0,3349.55],[-1680.0,3357.0]]],[24559371,[[-1696.0,3357.0],[-1696.0,3373.0],[-1680.0,3373.0]]],[24559371,[[-1680.0,3373.0],[-1680.0,3357.0],[-1696.0,3357.0]]],[24559371,[[-1696.0,3373.0],[-1696.0,3389.0],[-1680.0,3389.0]]],[24559371,[[-1680.0,3389.0],[-1680.0,3373.0],[-1696.0,3373.0]]],[24559371,[[-1696.0,3389.0],[-1696.0,3405.0],[-1680.0,3405.0]]],[24559371,[[-1680.0,3405.0],[-1680.0,3389.0],[-1696.0,3389.0]]],[24559371,[[-1696.0,3405.0],[-1696.0,3421.0],[-1680.0,3421.0]]],[24559371,[[-1680.0,3421.0],[-1680.0,3405.0],[-1696.0,3405.0]]],[24559371,[[-1696.0,3421.0],[-1696.0,3437.0],[-1680.0,3437.0]]],[24559371,[[-1680.0,3437.0],[-1680.0,3421.0],[-1696.0,3421.0]]],[24559371,[[-1696.0,3437.0],[-1696.0,3453.0],[-1680.0,3453.0]]],[24559371,[[-1680.0,3453.0],[-1680.0,3437.0],[-1696.0,3437.0]]],[24559371,[[-1689.78,3457.57],[-1680.0,3456.02],[-1680.0,3453.0]]],[24559371,[[-1689.78,3457.57],[-1696.0,3453.0],[-1696.0,3456.75]]],[24559371,[[-1696.0,3453.0],[-1689.78,3457.57],[-1680.0,3453.0]]],[24559371,[[-1696.0,3501.0],[-1690.13,3492.7],[-1695.68,3492.15]]],[24559371,[[-1695.68,3492.15],[-1696.0,3492.19],[-1696.0,3501.0]]],[24559371,[[-1685.63,3494.02],[-1680.0,3501.0],[-1680.0,3496.5]]],[24559371,[[-1690.13,3492.7],[-1696.0,3501.0],[-1685.63,3494.02]]],[24559371,[[-1680.0,3501.0],[-1685.63,3494.02],[-1696.0,3501.0]]],[24559371,[[-1696.0,3501.0],[-1696.0,3517.0],[-1680.0,3517.0]]],[24559371,[[-1680.0,3517.0],[-1680.0,3501.0],[-1696.0,3501.0]]],[24559371,[[-1696.0,3517.0],[-1696.0,3533.0],[-1680.0,3533.0]]],[24559371,[[-1680.0,3533.0],[-1680.0,3517.0],[-1696.0,3517.0]]],[24559371,[[-1696.0,3533.0],[-1696.0,3549.0],[-1680.0,3549.0]]],[24559371,[[-1680.0,3549.0],[-1680.0,3533.0],[-1696.0,3533.0]]],[24559371,[[-1696.0,3549.0],[-1696.0,3565.0],[-1680.0,3565.0]]],[24559371,[[-1680.0,3565.0],[-1680.0,3549.0],[-1696.0,3549.0]]],[24559371,[[-1696.0,3565.0],[-1696.0,3581.0],[-1680.0,3581.0]]],[24559371,[[-1680.0,3581.0],[-1680.0,3565.0],[-1696.0,3565.0]]],[24559371,[[-1696.0,3581.0],[-1696.0,3597.0],[-1680.0,3597.0]]],[24559371,[[-1680.0,3597.0],[-1680.0,3581.0],[-1696.0,3581.0]]],[24559371,[[-1680.0,3341.0],[-1680.0,3357.0],[-1664.0,3357.0]]],[24559371,[[-1664.0,3357.0],[-1664.0,3341.0],[-1680.0,3341.0]]],[24559371,[[-1680.0,3357.0],[-1680.0,3373.0],[-1664.0,3373.0]]],[24559371,[[-1664.0,3373.0],[-1664.0,3357.0],[-1680.0,3357.0]]],[24559371,[[-1680.0,3373.0],[-1680.0,3389.0],[-1664.0,3389.0]]],[24559371,[[-1664.0,3389.0],[-1664.0,3373.0],[-1680.0,3373.0]]],[24559371,[[-1680.0,3389.0],[-1680.0,3405.0],[-1664.0,3405.0]]],[24559371,[[-1664.0,3405.0],[-1664.0,3389.0],[-1680.0,3389.0]]],[24559371,[[-1680.0,3405.0],[-1680.0,3421.0],[-1664.0,3421.0]]],[24559371,[[-1664.0,3421.0],[-1664.0,3405.0],[-1680.0,3405.0]]],[24559371,[[-1680.0,3421.0],[-1680.0,3437.0],[-1664.0,3437.0]]],[24559371,[[-1664.0,3437.0],[-1664.0,3421.0],[-1680.0,3421.0]]],[24559371,[[-1680.0,3437.0],[-1680.0,3453.0],[-1664.0,3453.0]]],[24559371,[[-1664.0,3453.0],[-1664.0,3437.0],[-1680.0,3437.0]]],[24559371,[[-1664.0,3453.0],[-1669.23,3455.62],[-1664.0,3454.97]]],[24559371,[[-1669.23,3455.62],[-1664.0,3453.0],[-1680.0,3453.0]]],[24559371,[[-1680.0,3453.0],[-1680.0,3456.02],[-1679.91,3456.01]]],[24559371,[[-1669.23,3455.62],[-1680.0,3453.0],[-1679.91,3456.01]]],[24559371,[[-1678.65,3497.1],[-1680.0,3496.5],[-1680.0,3501.0]]],[24559371,[[-1680.0,3501.0],[-1667.16,3501.0],[-1668.18,3500.94]]],[24559371,[[-1672.99,3499.55],[-1678.65,3497.1],[-1680.0,3501.0]]],[24559371,[[-1680.0,3501.0],[-1668.18,3500.94],[-1672.99,3499.55]]],[24559371,[[-1667.16,3501.0],[-1680.0,3501.0],[-1680.0,3517.0]]],[24559371,[[-1667.16,3501.0],[-1664.0,3517.0],[-1664.0,3501.19]]],[24559371,[[-1664.0,3517.0],[-1667.16,3501.0],[-1680.0,3517.0]]],[24559371,[[-1680.0,3517.0],[-1680.0,3533.0],[-1664.0,3533.0]]],[24559371,[[-1664.0,3533.0],[-1664.0,3517.0],[-1680.0,3517.0]]],[24559371,[[-1680.0,3533.0],[-1680.0,3549.0],[-1664.0,3549.0]]],[24559371,[[-1664.0,3549.0],[-1664.0,3533.0],[-1680.0,3533.0]]],[24559371,[[-1680.0,3549.0],[-1680.0,3565.0],[-1664.0,3565.0]]],[24559371,[[-1664.0,3565.0],[-1664.0,3549.0],[-1680.0,3549.0]]],[24559371,[[-1680.0,3565.0],[-1680.0,3581.0],[-1664.0,3581.0]]],[24559371,[[-1664.0,3581.0],[-1664.0,3565.0],[-1680.0,3565.0]]],[24559371,[[-1680.0,3581.0],[-1680.0,3597.0],[-1664.0,3597.0]]],[24559371,[[-1664.0,3597.0],[-1664.0,3581.0],[-1680.0,3581.0]]]]},
"-7_15":{"orillas":[[561902753,[[-1815.92,3757.84],[-1815.79,3765.91],[-1809.42,3773.8],[-1795.63,3772.87],[-1800.69,3765.24],[-1804.74,3756.09],[-1811.04,3756.92],[-1815.92,3757.84]]],[24559371,[[-1766.13,3623.75],[-1766.0,3625.49],[-1767.07,3629.14],[-1766.62,3632.76],[-1769.45,3639.89],[-1780.44,3653.15],[-1789.37,3660.24],[-1796.12,3667.6],[-1798.65,3673.9],[-1799.64,3681.85],[-1800.58,3704.31],[-1800.68,3710.42],[-1799.98,3722.92],[-1798.81,3736.73],[-1796.19,3748.48],[-1791.4,3757.46],[-1785.33,3765.81],[-1779.54,3772.12],[-1774.87,3776.59],[-1769.94,3779.91],[-1763.7,3783.31],[-1749.58,3790.78],[-1734.13,3797.46],[-1722.47,3800.44],[-1705.93,3800.85],[-1665.18,3797.94],[-1664.0,3797.7]]],[24559371,[[-1664.0,3699.87],[-1670.13,3692.98],[-1672.22,3688.83],[-1673.05,3684.3],[-1671.99,3679.97],[-1669.18,3676.77],[-1665.61,3675.05],[-1664.0,3674.69]]],[24559371,[[-1789.13,3597.0],[-1789.31,3602.45],[-1788.69,3606.76],[-1787.78,3610.67],[-1784.04,3614.98],[-1770.26,3621.0],[-1767.51,3621.97],[-1766.13,3623.75]]],[24559371,[[-1774.66,3704.84],[-1769.96,3700.71],[-1761.43,3698.35],[-1754.45,3700.0],[-1749.69,3702.62],[-1746.77,3712.55],[-1748.29,3721.87],[-1751.26,3734.69],[-1751.19,3737.62],[-1749.85,3739.75],[-1747.88,3740.48],[-1745.29,3739.89],[-1743.92,3737.92],[-1742.77,3732.07],[-1739.97,3728.74],[-1735.2,3727.3],[-1731.54,3729.41],[-1729.39,3732.83],[-1729.04,3736.68],[-1729.67,3740.56],[-1730.9,3742.67],[-1733.49,3744.75],[-1737.27,3745.96],[-1740.86,3745.26],[-1744.34,3744.85],[-1746.43,3745.81],[-1747.88,3747.41],[-1750.61,3753.81],[-1752.82,3756.47],[-1757.05,3759.03],[-1763.28,3758.02],[-1767.02,3754.47],[-1771.56,3749.06],[-1774.3,3743.24],[-1775.5,3738.37],[-1774.89,3733.06],[-1777.46,3720.53],[-1776.54,3710.86],[-1774.66,3704.84]]],[24559371,[[-1760.59,3601.6],[-1746.97,3603.25],[-1746.47,3608.91],[-1746.08,3613.19],[-1745.54,3619.26],[-1739.28,3618.68],[-1740.27,3623.31],[-1740.7,3625.44],[-1741.5,3627.09],[-1744.3,3628.41],[-1747.36,3628.01],[-1750.14,3627.41],[-1754.26,3625.84],[-1759.47,3623.3],[-1764.49,3619.86],[-1768.07,3616.52],[-1771.4,3613.01],[-1774.04,3608.69],[-1774.08,3605.52],[-1772.25,3602.69],[-1769.3,3601.1],[-1766.53,3601.14],[-1760.59,3601.6]]]],"agua":[[561902753,[[-1811.04,3756.92],[-1811.46,3757.0],[-1808.0,3757.0]]],[561902753,[[-1808.0,3757.0],[-1808.0,3756.52],[-1811.04,3756.92]]],[561902753,[[-1815.79,3765.91],[-1810.07,3773.0],[-1808.0,3773.0]]],[561902753,[[-1815.79,3765.91],[-1808.0,3757.0],[-1811.46,3757.0]]],[561902753,[[-1811.46,3757.0],[-1815.92,3757.84],[-1815.79,3765.91]]],[561902753,[[-1808.0,3757.0],[-1815.79,3765.91],[-1808.0,3773.0]]],[561902753,[[-1809.42,3773.8],[-1808.0,3773.7],[-1808.0,3773.0]]],[561902753,[[-1808.0,3773.0],[-1810.07,3773.0],[-1809.42,3773.8]]],[561902753,[[-1804.74,3756.09],[-1808.0,3756.52],[-1808.0,3757.0]]],[561902753,[[-1808.0,3757.0],[-1804.34,3757.0],[-1804.74,3756.09]]],[561902753,[[-1800.69,3765.24],[-1804.34,3757.0],[-1808.0,3757.0]]],[561902753,[[-1800.69,3765.24],[-1808.0,3773.0],[-1797.56,3773.0]]],[561902753,[[-1797.56,3773.0],[-1795.63,3772.87],[-1800.69,3765.24]]],[561902753,[[-1808.0,3773.0],[-1800.69,3765.24],[-1808.0,3757.0]]],[561902753,[[-1797.56,3773.0],[-1808.0,3773.0],[-1808.0,3773.7]]],[24559371,[[-1792.0,3677.0],[-1798.65,3673.9],[-1799.04,3677.0]]],[24559371,[[-1796.12,3667.6],[-1792.0,3677.0],[-1792.0,3663.11]]],[24559371,[[-1792.0,3677.0],[-1796.12,3667.6],[-1798.65,3673.9]]],[24559371,[[-1799.64,3681.85],[-1800.11,3693.0],[-1792.0,3693.0]]],[24559371,[[-1799.64,3681.85],[-1792.0,3677.0],[-1799.04,3677.0]]],[24559371,[[-1792.0,3677.0],[-1799.64,3681.85],[-1792.0,3693.0]]],[24559371,[[-1800.58,3704.31],[-1800.66,3709.0],[-1792.0,3709.0]]],[24559371,[[-1800.58,3704.31],[-1792.0,3693.0],[-1800.11,3693.0]]],[24559371,[[-1792.0,3693.0],[-1800.58,3704.31],[-1792.0,3709.0]]],[24559371,[[-1792.0,3725.0],[-1799.98,3722.92],[-1799.8,3725.0]]],[24559371,[[-1799.98,3722.92],[-1792.0,3725.0],[-1792.0,3709.0]]],[24559371,[[-1792.0,3709.0],[-1800.66,3709.0],[-1800.68,3710.42]]],[24559371,[[-1799.98,3722.92],[-1792.0,3709.0],[-1800.68,3710.42]]],[24559371,[[-1798.81,3736.73],[-1797.86,3741.0],[-1792.0,3741.0]]],[24559371,[[-1798.81,3736.73],[-1792.0,3725.0],[-1799.8,3725.0]]],[24559371,[[-1792.0,3725.0],[-1798.81,3736.73],[-1792.0,3741.0]]],[24559371,[[-1796.19,3748.48],[-1792.0,3756.34],[-1792.0,3741.0]]],[24559371,[[-1792.0,3741.0],[-1797.86,3741.0],[-1796.19,3748.48]]],[24559371,[[-1785.76,3613.0],[-1788.69,3606.76],[-1787.78,3610.67]]],[24559371,[[-1788.69,3606.76],[-1785.76,3613.0],[-1776.0,3613.0]]],[24559371,[[-1789.31,3602.45],[-1776.0,3597.0],[-1789.13,3597.0]]],[24559371,[[-1776.0,3597.0],[-1789.31,3602.45],[-1788.69,3606.76]]],[24559371,[[-1788.69,3606.76],[-1776.0,3613.0],[-1776.0,3597.0]]],[24559371,[[-1784.04,3614.98],[-1776.0,3618.49],[-1776.0,3613.0]]],[24559371,[[-1776.0,3613.0],[-1785.76,3613.0],[-1784.04,3614.98]]],[24559371,[[-1776.0,3661.0],[-1789.37,3660.24],[-1790.07,3661.0]]],[24559371,[[-1776.0,3661.0],[-1776.0,3647.79],[-1780.44,3653.15]]],[24559371,[[-1789.37,3660.24],[-1776.0,3661.0],[-1780.44,3653.15]]],[24559371,[[-1792.0,3663.11],[-1792.0,3677.0],[-1776.0,3677.0]]],[24559371,[[-1776.0,3677.0],[-1776.0,3661.0],[-1790.07,3661.0]]],[24559371,[[-1790.07,3661.0],[-1792.0,3663.11],[-1776.0,3677.0]]],[24559371,[[-1792.0,3677.0],[-1792.0,3693.0],[-1776.0,3693.0]]],[24559371,[[-1776.0,3693.0],[-1776.0,3677.0],[-1792.0,3677.0]]],[24559371,[[-1792.0,3693.0],[-1792.0,3709.0],[-1776.0,3709.0]]],[24559371,[[-1776.0,3709.0],[-1776.0,3693.0],[-1792.0,3693.0]]],[24559371,[[-1776.54,3710.86],[-1776.0,3709.13],[-1776.0,3709.0]]],[24559371,[[-1777.46,3720.53],[-1792.0,3709.0],[-1792.0,3725.0]]],[24559371,[[-1792.0,3725.0],[-1776.54,3725.0],[-1777.46,3720.53]]],[24559371,[[-1792.0,3709.0],[-1776.54,3710.86],[-1776.0,3709.0]]],[24559371,[[-1792.0,3709.0],[-1777.46,3720.53],[-1776.54,3710.86]]],[24559371,[[-1776.0,3727.65],[-1792.0,3725.0],[-1792.0,3741.0]]],[24559371,[[-1792.0,3741.0],[-1776.0,3741.0],[-1776.0,3727.65]]],[24559371,[[-1792.0,3725.0],[-1776.0,3727.65],[-1776.54,3725.0]]],[24559371,[[-1792.0,3756.34],[-1776.0,3757.0],[-1776.0,3741.0]]],[24559371,[[-1776.0,3741.0],[-1792.0,3741.0],[-1792.0,3756.34]]],[24559371,[[-1776.0,3757.0],[-1792.0,3756.34],[-1791.65,3757.0]]],[24559371,[[-1776.0,3757.0],[-1785.33,3765.81],[-1779.54,3772.12]]],[24559371,[[-1779.54,3772.12],[-1778.62,3773.0],[-1776.0,3773.0]]],[24559371,[[-1791.4,3757.46],[-1776.0,3757.0],[-1791.65,3757.0]]],[24559371,[[-1776.0,3757.0],[-1791.4,3757.46],[-1785.33,3765.81]]],[24559371,[[-1776.0,3757.0],[-1779.54,3772.12],[-1776.0,3773.0]]],[24559371,[[-1776.0,3775.51],[-1776.0,3773.0],[-1778.62,3773.0]]],[24559371,[[-1769.3,3601.1],[-1760.0,3597.0],[-1776.0,3597.0]]],[24559371,[[-1776.0,3613.0],[-1771.41,3613.0],[-1774.04,3608.69]]],[24559371,[[-1760.0,3597.0],[-1760.59,3601.6],[-1760.0,3601.67]]],[24559371,[[-1774.08,3605.52],[-1776.0,3613.0],[-1774.04,3608.69]]],[24559371,[[-1760.0,3597.0],[-1766.53,3601.14],[-1760.59,3601.6]]],[24559371,[[-1776.0,3613.0],[-1774.08,3605.52],[-1776.0,3597.0]]],[24559371,[[-1760.0,3597.0],[-1769.3,3601.1],[-1766.53,3601.14]]],[24559371,[[-1776.0,3597.0],[-1774.08,3605.52],[-1772.25,3602.69]]],[24559371,[[-1772.25,3602.69],[-1769.3,3601.1],[-1776.0,3597.0]]],[24559371,[[-1766.0,3625.49],[-1767.03,3629.0],[-1760.0,3629.0]]],[24559371,[[-1766.13,3623.75],[-1764.49,3619.86],[-1767.51,3621.97]]],[24559371,[[-1771.4,3613.01],[-1771.41,3613.0],[-1776.0,3613.0]]],[24559371,[[-1768.07,3616.52],[-1776.0,3618.49],[-1770.26,3621.0]]],[24559371,[[-1760.0,3622.94],[-1766.0,3625.49],[-1760.0,3629.0]]],[24559371,[[-1776.0,3618.49],[-1768.07,3616.52],[-1771.4,3613.01]]],[24559371,[[-1776.0,3618.49],[-1771.4,3613.01],[-1776.0,3613.0]]],[24559371,[[-1768.07,3616.52],[-1767.51,3621.97],[-1764.49,3619.86]]],[24559371,[[-1766.0,3625.49],[-1760.0,3622.94],[-1766.13,3623.75]]],[24559371,[[-1767.51,3621.97],[-1768.07,3616.52],[-1770.26,3621.0]]],[24559371,[[-1764.49,3619.86],[-1766.13,3623.75],[-1760.0,3622.94]]],[24559371,[[-1769.45,3639.89],[-1773.69,3645.0],[-1760.0,3645.0]]],[24559371,[[-1767.07,3629.14],[-1760.0,3629.0],[-1767.03,3629.0]]],[24559371,[[-1760.0,3629.0],[-1767.07,3629.14],[-1766.62,3632.76]]],[24559371,[[-1766.62,3632.76],[-1769.45,3639.89],[-1760.0,3645.0]]],[24559371,[[-1760.0,3629.0],[-1766.62,3632.76],[-1760.0,3645.0]]],[24559371,[[-1776.0,3647.79],[-1776.0,3661.0],[-1760.0,3661.0]]],[24559371,[[-1760.0,3661.0],[-1760.0,3645.0],[-1773.69,3645.0]]],[24559371,[[-1773.69,3645.0],[-1776.0,3647.79],[-1760.0,3661.0]]],[24559371,[[-1776.0,3661.0],[-1776.0,3677.0],[-1760.0,3677.0]]],[24559371,[[-1760.0,3677.0],[-1760.0,3661.0],[-1776.0,3661.0]]],[24559371,[[-1776.0,3677.0],[-1776.0,3693.0],[-1760.0,3693.0]]],[24559371,[[-1760.0,3693.0],[-1760.0,3677.0],[-1776.0,3677.0]]],[24559371,[[-1761.43,3698.35],[-1760.0,3698.69],[-1760.0,3693.0]]],[24559371,[[-1774.66,3704.84],[-1776.0,3709.0],[-1775.96,3709.0]]],[24559371,[[-1769.96,3700.71],[-1761.43,3698.35],[-1760.0,3693.0]]],[24559371,[[-1776.0,3709.0],[-1774.66,3704.84],[-1776.0,3693.0]]],[24559371,[[-1769.96,3700.71],[-1760.0,3693.0],[-1776.0,3693.0]]],[24559371,[[-1776.0,3693.0],[-1774.66,3704.84],[-1769.96,3700.71]]],[24559371,[[-1775.96,3709.0],[-1776.0,3709.0],[-1776.0,3709.13]]],[24559371,[[-1775.5,3738.37],[-1774.89,3733.06],[-1776.0,3727.65]]],[24559371,[[-1776.0,3741.0],[-1774.85,3741.0],[-1775.5,3738.37]]],[24559371,[[-1775.5,3738.37],[-1776.0,3727.65],[-1776.0,3741.0]]],[24559371,[[-1774.3,3743.24],[-1774.85,3741.0],[-1776.0,3741.0]]],[24559371,[[-1776.0,3757.0],[-1764.35,3757.0],[-1767.02,3754.47]]],[24559371,[[-1776.0,3757.0],[-1774.3,3743.24],[-1776.0,3741.0]]],[24559371,[[-1776.0,3757.0],[-1767.02,3754.47],[-1771.56,3749.06]]],[24559371,[[-1774.3,3743.24],[-1776.0,3757.0],[-1771.56,3749.06]]],[24559371,[[-1763.28,3758.02],[-1764.35,3757.0],[-1776.0,3757.0]]],[24559371,[[-1763.28,3758.02],[-1776.0,3773.0],[-1760.0,3773.0]]],[24559371,[[-1760.0,3773.0],[-1760.0,3758.55],[-1763.28,3758.02]]],[24559371,[[-1776.0,3773.0],[-1763.28,3758.02],[-1776.0,3757.0]]],[24559371,[[-1760.0,3773.0],[-1769.94,3779.91],[-1763.7,3783.31]]],[24559371,[[-1763.7,3783.31],[-1760.0,3785.27],[-1760.0,3773.0]]],[24559371,[[-1774.87,3776.59],[-1776.0,3773.0],[-1776.0,3775.51]]],[24559371,[[-1776.0,3773.0],[-1774.87,3776.59],[-1769.94,3779.91]]],[24559371,[[-1776.0,3773.0],[-1769.94,3779.91],[-1760.0,3773.0]]],[24559371,[[-1744.0,3613.0],[-1746.47,3608.91],[-1746.1,3613.0]]],[24559371,[[-1746.97,3603.25],[-1744.0,3613.0],[-1744.0,3597.0]]],[24559371,[[-1746.97,3603.25],[-1760.0,3597.0],[-1760.0,3601.67]]],[24559371,[[-1744.0,3613.0],[-1746.97,3603.25],[-1746.47,3608.91]]],[24559371,[[-1760.0,3597.0],[-1746.97,3603.25],[-1744.0,3597.0]]],[24559371,[[-1746.08,3613.19],[-1745.54,3619.26],[-1744.0,3619.12]]],[24559371,[[-1746.08,3613.19],[-1744.0,3613.0],[-1746.1,3613.0]]],[24559371,[[-1744.0,3613.0],[-1746.08,3613.19],[-1744.0,3619.12]]],[24559371,[[-1759.47,3623.3],[-1760.0,3622.94],[-1760.0,3629.0]]],[24559371,[[-1744.0,3629.0],[-1744.0,3628.27],[-1744.3,3628.41]]],[24559371,[[-1754.26,3625.84],[-1759.47,3623.3],[-1760.0,3629.0]]],[24559371,[[-1747.36,3628.01],[-1744.0,3629.0],[-1744.3,3628.41]]],[24559371,[[-1750.14,3627.41],[-1754.26,3625.84],[-1760.0,3629.0]]],[24559371,[[-1744.0,3629.0],[-1747.36,3628.01],[-1760.0,3629.0]]],[24559371,[[-1747.36,3628.01],[-1750.14,3627.41],[-1760.0,3629.0]]],[24559371,[[-1760.0,3629.0],[-1760.0,3645.0],[-1744.0,3645.0]]],[24559371,[[-1744.0,3645.0],[-1744.0,3629.0],[-1760.0,3629.0]]],[24559371,[[-1760.0,3645.0],[-1760.0,3661.0],[-1744.0,3661.0]]],[24559371,[[-1744.0,3661.0],[-1744.0,3645.0],[-1760.0,3645.0]]],[24559371,[[-1760.0,3661.0],[-1760.0,3677.0],[-1744.0,3677.0]]],[24559371,[[-1744.0,3677.0],[-1744.0,3661.0],[-1760.0,3661.0]]],[24559371,[[-1760.0,3677.0],[-1760.0,3693.0],[-1744.0,3693.0]]],[24559371,[[-1744.0,3693.0],[-1744.0,3677.0],[-1760.0,3677.0]]],[24559371,[[-1749.69,3702.62],[-1747.81,3709.0],[-1744.0,3709.0]]],[24559371,[[-1754.45,3700.0],[-1760.0,3693.0],[-1760.0,3698.69]]],[24559371,[[-1749.69,3702.62],[-1744.0,3709.0],[-1744.0,3693.0]]],[24559371,[[-1760.0,3693.0],[-1754.45,3700.0],[-1744.0,3693.0]]],[24559371,[[-1754.45,3700.0],[-1749.69,3702.62],[-1744.0,3693.0]]],[24559371,[[-1748.29,3721.87],[-1749.02,3725.0],[-1744.0,3725.0]]],[24559371,[[-1744.0,3709.0],[-1747.81,3709.0],[-1746.77,3712.55]]],[24559371,[[-1746.77,3712.55],[-1748.29,3721.87],[-1744.0,3725.0]]],[24559371,[[-1744.0,3725.0],[-1744.0,3709.0],[-1746.77,3712.55]]],[24559371,[[-1747.88,3740.48],[-1751.19,3737.62],[-1749.85,3739.75]]],[24559371,[[-1744.0,3738.04],[-1747.88,3740.48],[-1745.29,3739.89]]],[24559371,[[-1751.26,3734.69],[-1744.0,3738.04],[-1744.0,3725.0]]],[24559371,[[-1744.0,3725.0],[-1749.02,3725.0],[-1751.26,3734.69]]],[24559371,[[-1747.88,3740.48],[-1744.0,3738.04],[-1751.19,3737.62]]],[24559371,[[-1751.19,3737.62],[-1744.0,3738.04],[-1751.26,3734.69]]],[24559371,[[-1744.0,3744.89],[-1746.43,3745.81],[-1747.88,3747.41]]],[24559371,[[-1752.82,3756.47],[-1753.7,3757.0],[-1744.0,3757.0]]],[24559371,[[-1746.43,3745.81],[-1744.0,3744.89],[-1744.34,3744.85]]],[24559371,[[-1744.0,3757.0],[-1747.88,3747.41],[-1750.61,3753.81]]],[24559371,[[-1750.61,3753.81],[-1752.82,3756.47],[-1744.0,3757.0]]],[24559371,[[-1744.0,3744.89],[-1747.88,3747.41],[-1744.0,3757.0]]],[24559371,[[-1757.05,3759.03],[-1760.0,3758.55],[-1760.0,3773.0]]],[24559371,[[-1753.7,3757.0],[-1744.0,3773.0],[-1744.0,3757.0]]],[24559371,[[-1744.0,3773.0],[-1753.7,3757.0],[-1757.05,3759.03]]],[24559371,[[-1744.0,3773.0],[-1757.05,3759.03],[-1760.0,3773.0]]],[24559371,[[-1752.94,3789.0],[-1744.0,3789.0],[-1744.0,3773.0]]],[24559371,[[-1752.94,3789.0],[-1760.0,3773.0],[-1760.0,3785.27]]],[24559371,[[-1760.0,3773.0],[-1752.94,3789.0],[-1744.0,3773.0]]],[24559371,[[-1749.58,3790.78],[-1744.0,3793.19],[-1744.0,3789.0]]],[24559371,[[-1744.0,3789.0],[-1752.94,3789.0],[-1749.58,3790.78]]],[24559371,[[-1744.0,3597.0],[-1744.0,3613.0],[-1728.0,3613.0]]],[24559371,[[-1728.0,3613.0],[-1728.0,3597.0],[-1744.0,3597.0]]],[24559371,[[-1728.0,3629.0],[-1740.27,3623.31],[-1740.7,3625.44]]],[24559371,[[-1741.5,3627.09],[-1744.0,3628.27],[-1744.0,3629.0]]],[24559371,[[-1739.28,3618.68],[-1728.0,3613.0],[-1744.0,3613.0]]],[24559371,[[-1744.0,3613.0],[-1744.0,3619.12],[-1739.28,3618.68]]],[24559371,[[-1741.5,3627.09],[-1744.0,3629.0],[-1728.0,3629.0]]],[24559371,[[-1728.0,3613.0],[-1739.28,3618.68],[-1728.0,3629.0]]],[24559371,[[-1740.7,3625.44],[-1741.5,3627.09],[-1728.0,3629.0]]],[24559371,[[-1740.27,3623.31],[-1728.0,3629.0],[-1739.28,3618.68]]],[24559371,[[-1744.0,3629.0],[-1744.0,3645.0],[-1728.0,3645.0]]],[24559371,[[-1728.0,3645.0],[-1728.0,3629.0],[-1744.0,3629.0]]],[24559371,[[-1744.0,3645.0],[-1744.0,3661.0],[-1728.0,3661.0]]],[24559371,[[-1728.0,3661.0],[-1728.0,3645.0],[-1744.0,3645.0]]],[24559371,[[-1744.0,3661.0],[-1744.0,3677.0],[-1728.0,3677.0]]],[24559371,[[-1728.0,3677.0],[-1728.0,3661.0],[-1744.0,3661.0]]],[24559371,[[-1744.0,3677.0],[-1744.0,3693.0],[-1728.0,3693.0]]],[24559371,[[-1728.0,3693.0],[-1728.0,3677.0],[-1744.0,3677.0]]],[24559371,[[-1744.0,3693.0],[-1744.0,3709.0],[-1728.0,3709.0]]],[24559371,[[-1728.0,3709.0],[-1728.0,3693.0],[-1744.0,3693.0]]],[24559371,[[-1744.0,3709.0],[-1744.0,3725.0],[-1728.0,3725.0]]],[24559371,[[-1728.0,3725.0],[-1728.0,3709.0],[-1744.0,3709.0]]],[24559371,[[-1729.67,3740.56],[-1729.93,3741.0],[-1728.0,3741.0]]],[24559371,[[-1742.77,3732.07],[-1744.0,3738.04],[-1743.92,3737.92]]],[24559371,[[-1729.04,3736.68],[-1729.67,3740.56],[-1728.0,3741.0]]],[24559371,[[-1744.0,3738.04],[-1742.77,3732.07],[-1744.0,3725.0]]],[24559371,[[-1728.0,3725.0],[-1729.04,3736.68],[-1728.0,3741.0]]],[24559371,[[-1744.0,3725.0],[-1742.77,3732.07],[-1739.97,3728.74]]],[24559371,[[-1729.04,3736.68],[-1728.0,3725.0],[-1729.39,3732.83]]],[24559371,[[-1735.2,3727.3],[-1744.0,3725.0],[-1739.97,3728.74]]],[24559371,[[-1731.54,3729.41],[-1729.39,3732.83],[-1728.0,3725.0]]],[24559371,[[-1744.0,3725.0],[-1735.2,3727.3],[-1728.0,3725.0]]],[24559371,[[-1735.2,3727.3],[-1731.54,3729.41],[-1728.0,3725.0]]],[24559371,[[-1744.0,3757.0],[-1740.86,3745.26],[-1744.0,3744.89]]],[24559371,[[-1737.27,3745.96],[-1744.0,3757.0],[-1728.0,3757.0]]],[24559371,[[-1730.9,3742.67],[-1728.0,3741.0],[-1729.93,3741.0]]],[24559371,[[-1744.0,3757.0],[-1737.27,3745.96],[-1740.86,3745.26]]],[24559371,[[-1728.0,3741.0],[-1730.9,3742.67],[-1728.0,3757.0]]],[24559371,[[-1733.49,3744.75],[-1737.27,3745.96],[-1728.0,3757.0]]],[24559371,[[-1728.0,3757.0],[-1730.9,3742.67],[-1733.49,3744.75]]],[24559371,[[-1744.0,3757.0],[-1744.0,3773.0],[-1728.0,3773.0]]],[24559371,[[-1728.0,3773.0],[-1728.0,3757.0],[-1744.0,3757.0]]],[24559371,[[-1744.0,3773.0],[-1744.0,3789.0],[-1728.0,3789.0]]],[24559371,[[-1728.0,3789.0],[-1728.0,3773.0],[-1744.0,3773.0]]],[24559371,[[-1734.13,3797.46],[-1728.0,3799.03],[-1728.0,3789.0]]],[24559371,[[-1734.13,3797.46],[-1744.0,3789.0],[-1744.0,3793.19]]],[24559371,[[-1744.0,3789.0],[-1734.13,3797.46],[-1728.0,3789.0]]],[24559371,[[-1728.0,3597.0],[-1728.0,3613.0],[-1712.0,3613.0]]],[24559371,[[-1712.0,3613.0],[-1712.0,3597.0],[-1728.0,3597.0]]],[24559371,[[-1728.0,3613.0],[-1728.0,3629.0],[-1712.0,3629.0]]],[24559371,[[-1712.0,3629.0],[-1712.0,3613.0],[-1728.0,3613.0]]],[24559371,[[-1728.0,3629.0],[-1728.0,3645.0],[-1712.0,3645.0]]],[24559371,[[-1712.0,3645.0],[-1712.0,3629.0],[-1728.0,3629.0]]],[24559371,[[-1728.0,3645.0],[-1728.0,3661.0],[-1712.0,3661.0]]],[24559371,[[-1712.0,3661.0],[-1712.0,3645.0],[-1728.0,3645.0]]],[24559371,[[-1728.0,3661.0],[-1728.0,3677.0],[-1712.0,3677.0]]],[24559371,[[-1712.0,3677.0],[-1712.0,3661.0],[-1728.0,3661.0]]],[24559371,[[-1728.0,3677.0],[-1728.0,3693.0],[-1712.0,3693.0]]],[24559371,[[-1712.0,3693.0],[-1712.0,3677.0],[-1728.0,3677.0]]],[24559371,[[-1728.0,3693.0],[-1728.0,3709.0],[-1712.0,3709.0]]],[24559371,[[-1712.0,3709.0],[-1712.0,3693.0],[-1728.0,3693.0]]],[24559371,[[-1728.0,3709.0],[-1728.0,3725.0],[-1712.0,3725.0]]],[24559371,[[-1712.0,3725.0],[-1712.0,3709.0],[-1728.0,3709.0]]],[24559371,[[-1728.0,3725.0],[-1728.0,3741.0],[-1712.0,3741.0]]],[24559371,[[-1712.0,3741.0],[-1712.0,3725.0],[-1728.0,3725.0]]],[24559371,[[-1728.0,3741.0],[-1728.0,3757.0],[-1712.0,3757.0]]],[24559371,[[-1712.0,3757.0],[-1712.0,3741.0],[-1728.0,3741.0]]],[24559371,[[-1728.0,3757.0],[-1728.0,3773.0],[-1712.0,3773.0]]],[24559371,[[-1712.0,3773.0],[-1712.0,3757.0],[-1728.0,3757.0]]],[24559371,[[-1728.0,3773.0],[-1728.0,3789.0],[-1712.0,3789.0]]],[24559371,[[-1712.0,3789.0],[-1712.0,3773.0],[-1728.0,3773.0]]],[24559371,[[-1722.47,3800.44],[-1712.0,3800.7],[-1712.0,3789.0]]],[24559371,[[-1722.47,3800.44],[-1728.0,3789.0],[-1728.0,3799.03]]],[24559371,[[-1728.0,3789.0],[-1722.47,3800.44],[-1712.0,3789.0]]],[24559371,[[-1712.0,3597.0],[-1712.0,3613.0],[-1696.0,3613.0]]],[24559371,[[-1696.0,3613.0],[-1696.0,3597.0],[-1712.0,3597.0]]],[24559371,[[-1712.0,3613.0],[-1712.0,3629.0],[-1696.0,3629.0]]],[24559371,[[-1696.0,3629.0],[-1696.0,3613.0],[-1712.0,3613.0]]],[24559371,[[-1712.0,3629.0],[-1712.0,3645.0],[-1696.0,3645.0]]],[24559371,[[-1696.0,3645.0],[-1696.0,3629.0],[-1712.0,3629.0]]],[24559371,[[-1712.0,3645.0],[-1712.0,3661.0],[-1696.0,3661.0]]],[24559371,[[-1696.0,3661.0],[-1696.0,3645.0],[-1712.0,3645.0]]],[24559371,[[-1712.0,3661.0],[-1712.0,3677.0],[-1696.0,3677.0]]],[24559371,[[-1696.0,3677.0],[-1696.0,3661.0],[-1712.0,3661.0]]],[24559371,[[-1712.0,3677.0],[-1712.0,3693.0],[-1696.0,3693.0]]],[24559371,[[-1696.0,3693.0],[-1696.0,3677.0],[-1712.0,3677.0]]],[24559371,[[-1712.0,3693.0],[-1712.0,3709.0],[-1696.0,3709.0]]],[24559371,[[-1696.0,3709.0],[-1696.0,3693.0],[-1712.0,3693.0]]],[24559371,[[-1712.0,3709.0],[-1712.0,3725.0],[-1696.0,3725.0]]],[24559371,[[-1696.0,3725.0],[-1696.0,3709.0],[-1712.0,3709.0]]],[24559371,[[-1712.0,3725.0],[-1712.0,3741.0],[-1696.0,3741.0]]],[24559371,[[-1696.0,3741.0],[-1696.0,3725.0],[-1712.0,3725.0]]],[24559371,[[-1712.0,3741.0],[-1712.0,3757.0],[-1696.0,3757.0]]],[24559371,[[-1696.0,3757.0],[-1696.0,3741.0],[-1712.0,3741.0]]],[24559371,[[-1712.0,3757.0],[-1712.0,3773.0],[-1696.0,3773.0]]],[24559371,[[-1696.0,3773.0],[-1696.0,3757.0],[-1712.0,3757.0]]],[24559371,[[-1712.0,3773.0],[-1712.0,3789.0],[-1696.0,3789.0]]],[24559371,[[-1696.0,3789.0],[-1696.0,3773.0],[-1712.0,3773.0]]],[24559371,[[-1705.93,3800.85],[-1696.0,3800.14],[-1696.0,3789.0]]],[24559371,[[-1705.93,3800.85],[-1712.0,3789.0],[-1712.0,3800.7]]],[24559371,[[-1712.0,3789.0],[-1705.93,3800.85],[-1696.0,3789.0]]],[24559371,[[-1696.0,3597.0],[-1696.0,3613.0],[-1680.0,3613.0]]],[24559371,[[-1680.0,3613.0],[-1680.0,3597.0],[-1696.0,3597.0]]],[24559371,[[-1696.0,3613.0],[-1696.0,3629.0],[-1680.0,3629.0]]],[24559371,[[-1680.0,3629.0],[-1680.0,3613.0],[-1696.0,3613.0]]],[24559371,[[-1696.0,3629.0],[-1696.0,3645.0],[-1680.0,3645.0]]],[24559371,[[-1680.0,3645.0],[-1680.0,3629.0],[-1696.0,3629.0]]],[24559371,[[-1696.0,3645.0],[-1696.0,3661.0],[-1680.0,3661.0]]],[24559371,[[-1680.0,3661.0],[-1680.0,3645.0],[-1696.0,3645.0]]],[24559371,[[-1696.0,3661.0],[-1696.0,3677.0],[-1680.0,3677.0]]],[24559371,[[-1680.0,3677.0],[-1680.0,3661.0],[-1696.0,3661.0]]],[24559371,[[-1696.0,3677.0],[-1696.0,3693.0],[-1680.0,3693.0]]],[24559371,[[-1680.0,3693.0],[-1680.0,3677.0],[-1696.0,3677.0]]],[24559371,[[-1696.0,3693.0],[-1696.0,3709.0],[-1680.0,3709.0]]],[24559371,[[-1680.0,3709.0],[-1680.0,3693.0],[-1696.0,3693.0]]],[24559371,[[-1696.0,3709.0],[-1696.0,3725.0],[-1680.0,3725.0]]],[24559371,[[-1680.0,3725.0],[-1680.0,3709.0],[-1696.0,3709.0]]],[24559371,[[-1696.0,3725.0],[-1696.0,3741.0],[-1680.0,3741.0]]],[24559371,[[-1680.0,3741.0],[-1680.0,3725.0],[-1696.0,3725.0]]],[24559371,[[-1696.0,3741.0],[-1696.0,3757.0],[-1680.0,3757.0]]],[24559371,[[-1680.0,3757.0],[-1680.0,3741.0],[-1696.0,3741.0]]],[24559371,[[-1696.0,3757.0],[-1696.0,3773.0],[-1680.0,3773.0]]],[24559371,[[-1680.0,3773.0],[-1680.0,3757.0],[-1696.0,3757.0]]],[24559371,[[-1696.0,3773.0],[-1696.0,3789.0],[-1680.0,3789.0]]],[24559371,[[-1680.0,3789.0],[-1680.0,3773.0],[-1696.0,3773.0]]],[24559371,[[-1680.0,3799.0],[-1680.0,3789.0],[-1696.0,3789.0]]],[24559371,[[-1696.0,3789.0],[-1696.0,3800.14],[-1680.0,3799.0]]],[24559371,[[-1680.0,3597.0],[-1680.0,3613.0],[-1664.0,3613.0]]],[24559371,[[-1664.0,3613.0],[-1664.0,3597.0],[-1680.0,3597.0]]],[24559371,[[-1680.0,3613.0],[-1680.0,3629.0],[-1664.0,3629.0]]],[24559371,[[-1664.0,3629.0],[-1664.0,3613.0],[-1680.0,3613.0]]],[24559371,[[-1680.0,3629.0],[-1680.0,3645.0],[-1664.0,3645.0]]],[24559371,[[-1664.0,3645.0],[-1664.0,3629.0],[-1680.0,3629.0]]],[24559371,[[-1680.0,3645.0],[-1680.0,3661.0],[-1664.0,3661.0]]],[24559371,[[-1664.0,3661.0],[-1664.0,3645.0],[-1680.0,3645.0]]],[24559371,[[-1665.61,3675.05],[-1664.0,3674.69],[-1664.0,3661.0]]],[24559371,[[-1669.18,3676.77],[-1680.0,3661.0],[-1680.0,3677.0]]],[24559371,[[-1680.0,3677.0],[-1669.38,3677.0],[-1669.18,3676.77]]],[24559371,[[-1669.18,3676.77],[-1665.61,3675.05],[-1664.0,3661.0]]],[24559371,[[-1680.0,3661.0],[-1669.18,3676.77],[-1664.0,3661.0]]],[24559371,[[-1671.99,3679.97],[-1669.38,3677.0],[-1680.0,3677.0]]],[24559371,[[-1680.0,3693.0],[-1670.11,3693.0],[-1670.13,3692.98]]],[24559371,[[-1673.05,3684.3],[-1671.99,3679.97],[-1680.0,3677.0]]],[24559371,[[-1672.22,3688.83],[-1680.0,3693.0],[-1670.13,3692.98]]],[24559371,[[-1680.0,3693.0],[-1673.05,3684.3],[-1680.0,3677.0]]],[24559371,[[-1673.05,3684.3],[-1680.0,3693.0],[-1672.22,3688.83]]],[24559371,[[-1670.11,3693.0],[-1680.0,3693.0],[-1680.0,3709.0]]],[24559371,[[-1680.0,3709.0],[-1664.0,3709.0],[-1664.0,3699.87]]],[24559371,[[-1664.0,3699.87],[-1670.11,3693.0],[-1680.0,3709.0]]],[24559371,[[-1680.0,3709.0],[-1680.0,3725.0],[-1664.0,3725.0]]],[24559371,[[-1664.0,3725.0],[-1664.0,3709.0],[-1680.0,3709.0]]],[24559371,[[-1680.0,3725.0],[-1680.0,3741.0],[-1664.0,3741.0]]],[24559371,[[-1664.0,3741.0],[-1664.0,3725.0],[-1680.0,3725.0]]],[24559371,[[-1680.0,3741.0],[-1680.0,3757.0],[-1664.0,3757.0]]],[24559371,[[-1664.0,3757.0],[-1664.0,3741.0],[-1680.0,3741.0]]],[24559371,[[-1680.0,3757.0],[-1680.0,3773.0],[-1664.0,3773.0]]],[24559371,[[-1664.0,3773.0],[-1664.0,3757.0],[-1680.0,3757.0]]],[24559371,[[-1680.0,3773.0],[-1680.0,3789.0],[-1664.0,3789.0]]],[24559371,[[-1664.0,3789.0],[-1664.0,3773.0],[-1680.0,3773.0]]],[24559371,[[-1665.18,3797.94],[-1664.0,3797.7],[-1664.0,3789.0]]],[24559371,[[-1665.18,3797.94],[-1680.0,3789.0],[-1680.0,3799.0]]],[24559371,[[-1680.0,3789.0],[-1665.18,3797.94],[-1664.0,3789.0]]]],"plantas":[[479586960,[[-1685.04,3806.22],[-1686.58,3796.39],[-1672.26,3794.07],[-1673.18,3788.22],[-1667.8,3787.36],[-1666.87,3793.2],[-1665.33,3803.04]]]],"edificios":[[2215974401,[[-1847.8,3795.3],[-1852.7,3796.0],[-1851.5,3809.9],[-1886.9,3814.4],[-1888.0,3802.5],[-1907.9,3804.3],[-1908.1,3801.8],[-1937.0,3804.4],[-1939.8,3772.5],[-1911.0,3769.9],[-1912.2,3756.0],[-1918.2,3756.5],[-1918.7,3751.5],[-1912.7,3751.0],[-1913.9,3737.1],[-1919.9,3737.6],[-1920.4,3732.6],[-1914.4,3732.1],[-1915.6,3718.1],[-1921.6,3718.7],[-1922.1,3713.7],[-1916.1,3713.2],[-1917.3,3699.2],[-1923.3,3699.8],[-1923.8,3694.8],[-1911.8,3693.7],[-1912.3,3688.7],[-1898.3,3687.5],[-1898.9,3680.5],[-1863.4,3677.3],[-1855.5,3764.9],[-1850.5,3764.5]]]]},
"-7_16":{"plantas":[[573298269,[[-1714.43,3870.05],[-1710.83,3869.76],[-1706.99,3869.43],[-1707.44,3863.58],[-1712.05,3864.0],[-1714.88,3864.2]]]]},
"-8_15":{"canchas":[["volleyball",[[-1932.92,3830.72],[-1929.44,3862.94],[-1948.85,3865.12],[-1952.33,3832.91]]]],"edificios":[[2215585280,[[-2022.8,3759.2],[-2026.3,3749.4],[-2004.7,3704.1],[-1995.0,3700.7],[-1964.2,3715.6],[-1960.7,3725.4],[-1970.7,3746.5],[-1965.8,3749.0],[-1967.2,3752.2],[-1972.4,3749.7],[-1982.4,3770.5],[-1992.0,3774.1]]]]},
"-8_16":{},
}

export const celdasParquesSalitre=Object.keys(datos)
// Triángulos de agua de una celda, para que parqueNovios.js los vuelva mapa y colisión.
export const laminasDeAgua=id=>(datos[id]?.agua??[]).map(([,q])=>q)
export function sustituye(id,sector){
 return sector==='-13_11'&&id===2213586433||Boolean(datos[sector]?.edificios?.some(([pid])=>pid===id))
}

// The larger rides and the greenhouse complex can be seen several cells away.
const aparatos={
 '-8_16':deportesEntrada,
 '-13_11':torre,
}
const entradas={
 '-13_12':[[-3229,3068],-.46,'m'],
 '-7_16':[[-1711,3867.5],-.136,'n'],
}
function contiene(r,x,z){
 let d=false
 for(let i=0,j=r.length-1;i<r.length;j=i++){
  const [a,b]=r[i],[c,e]=r[j]
  if((b>z)!==(e>z)&&x<(c-a)*(z-b)/(e-b)+a)d=!d
 }
 return d
}
const basesMagico={
 '-13_11':[[-3320.28,2744.85,6.4,6.4,0],[-3315.84,2669.94,5.7,5.7,0],[-3311,2784,5.6,3.6,1.9]],
 '-13_12':[[-3370,2825.4,26,14,1.81],[-3379.5,2855.3,17.8,13.8,1.81],[-3322.7,2875.24,8,8,0],
  [-3349,2886,5.6,3.6,.16],[-3328,2902,5.6,3.6,1.8],[-3349,2872,15,15,0],
  [-3377.2,2914.65,13,8,-.27],[-3364.85,2964.7,1.65,6.4,rumboJet],[-3353.3,3027.8,13,4.2,1.196]],
 '-13_13':[[-3334,3099,21,8,1.135]]
}
export function arboladoOnce(id,d){
 const t=datos[id]
 if(!t)return
 if(paseosMagico[id])d.paseos=paseosMagico[id]
 const claros=[...(t.plantas??[]).filter(([pid])=>pid===713409276).map(([,q])=>q),...(t.agua??[]).map(([,q])=>q),
  ...(t.edificios??[]).map(([,q])=>q),...(t.canchas??[]).map(([,q])=>q)]
 d[3]=d[3].filter(([x,z])=>{
  if(explanadas[id]){
   if(x> -3308&&x< -3245&&z>2977&&z<3036)return false
   if(x> -3241&&x< -3210&&z>3055&&z<3087)return false
   if(x> -3386&&x< -3337&&z>2998&&z<3063)return false
   for(const [q,...islas] of explanadas[id])if(contiene(q,x,z)&&!islas.some(h=>contiene(h,x,z)))return false
   if(x>-3401&&x< -3353&&z>2938&&z<2979||x>-3358&&x< -3313&&z>3072&&z<3126)return false
   for(const [u,v,w,d] of basesMagico[id])if(Math.hypot(x-u,z-v)<Math.max(w,d)*.65)return false
  }
  if(x> -3385&&x< -3175&&z>2700&&z<3130){
   for(const [,,,r] of rieles)for(let i=0;i<r.length;i++){
    const [a,b]=r[i],[u,v]=r[(i+1)%r.length],dx=u-a,dz=v-b
    if(x<Math.min(a,u)-3||x>Math.max(a,u)+3||z<Math.min(b,v)-3||z>Math.max(b,v)+3)continue
    const t=Math.max(0,Math.min(1,((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz||1)))
    if((x-a-t*dx)**2+(z-b-t*dz)**2<9)return false
   }
  }
  if(id==='-13_12'&&Math.hypot(x+3377,z-2915)<16)return false
  return !claros.some(q=>contiene(q,x,z))
 })
}
export function murosInstitucionales(id,poner){
 for(const r of basesMagico[id]??[])poner(...r)
 const p=entradas[id]
 if(!p)return
 const [c,f,t]=p
 for(const s of [-1,1]){
  if(t==='m'){
   for(const d of [1.7,3])poner(c[0]+Math.cos(f)*s*d,c[1]+Math.sin(f)*s*d,.36,1.24,f)
   poner(c[0]+Math.cos(f)*s*6.25,c[1]+Math.sin(f)*s*6.25,4.8,5.3,f)
   continue
  }
  const u=s*(6.35*.5+2.4)
  poner(c[0]+Math.cos(f)*u-Math.sin(f)*1.3,c[1]+Math.sin(f)*u+Math.cos(f)*1.3,4.8,4.45,f)
 }
}

export function* dibujar(b,t,n,_d,altura,T,mats={}){
 const data=datos[t.id]
 if(!data)return
 const k=tools(b,altura,T,n)
 if(explanadas[t.id]){
  k.avisos=atlasParque(k,mats)
  yield* plazas(k,t.id)
 }
 const water=mats.estanque?'estanque':'solid'
 for(let i=0;i<(data.agua?.length??0);i++){
  const [id,q]=data.agua[i]
  k.ground(q,.32,'#4c7378','solid',true)
  if(water==='estanque')k.ground(q,.348,0xffffff,water,true)
  if(i%4===3)yield
 }
 for(const [id,path] of data.orillas??[]){
  if(n>0)for(let i=1;i<path.length;i++){
   k.strip(path[i-1],path[i],.67,.367,'#7b7b62','solid',true)
   if(i%38===0)yield
  }
  yield
 }
 for(const [type,points] of data.vallas??[])yield* rail(k,points,type)
 for(const [sport,q] of data.canchas??[])yield* cancha(k,q,sport)
 for(const [x,z,f] of data.atletismo??[])yield* atletismo(k,[x,z],f)
 for(const [id,q] of data.edificios??[])yield* pabellon(k,q,id===2215585280)
 for(const [id,q] of data.plantas??[]){
  if(id===1175378305){yield* rueda(k,q);yield* cola(k,[-3350,2920],1.31)}
  if(id===669452820){yield* carrusel(k,q,6.7);yield* caballitos(k,center(q))}
  if(id===669453730)yield* sillas(k,center(q))
  if(id===561902912)yield* juegos(k,q)
  if(id===713409276||id===24546996)yield* pista(k,q,id===713409276)
 }
 if(t.id==='-13_12')yield* arcoMagico(k,...entradas[t.id])
 else if(entradas[t.id])yield* acceso(k,...entradas[t.id])
 for(const [id,c,h,q] of rieles)if(id===t.id)yield* montana(k,c,h,q)
 if(aparatos[t.id])yield* aparatos[t.id](k)
}

// Carriles internos de la pista registrados en OpenStreetMap.
const tramosBmx=[[[-3169.88,2663.29],[-3174.79,2691.11],[-3176.3,2768.85],[-3175.96,2773.61],[-3174.57,2777.84],[-3171.99,2781.2],[-3167.83,2783.73],[-3161.99,2782.19],[-3160.17,2779.31],[-3159.4,2775.66],[-3157.9,2760.07],[-3151.21,2709.62],[-3144.79,2692.44],[-3142.53,2686.8],[-3139.61,2681.81],[-3134.72,2678.72],[-3127.79,2678.91],[-3123.27,2684.48],[-3122.19,2691.83],[-3122.19,2699.07],[-3122.84,2706.31],[-3127.17,2739.25],[-3134.3,2773.6],[-3132.51,2779.41],[-3128.23,2782.28],[-3122.58,2780.93],[-3118.56,2776.45],[-3105.45,2670.62]],[[-3161.99,2782.19],[-3158.6,2780.72],[-3155.24,2776.84],[-3153.23,2771.97],[-3144.3,2717.49],[-3143.74,2713.05],[-3143.4,2707.88],[-3143.39,2701.4],[-3142.89,2691.32],[-3142.53,2686.8]],[[-3123.27,2684.48],[-3127.0,2691.29],[-3129.11,2700.19],[-3134.27,2738.93],[-3135.47,2752.51],[-3135.76,2763.31],[-3134.3,2773.6]],[[-3158.5,2663.95],[-3171.62,2752.18],[-3173.92,2762.01],[-3175.96,2773.61]]]
const baseBmx=[[[-3199.68,2772.0],[-3199.0,2772.0],[-3199.0,2767.6]],[[-3199.68,2772.0],[-3199.0,2779.0],[-3199.0,2772.0]],[[-3199.0,2779.0],[-3199.68,2772.0],[-3200.76,2779.0]],[[-3200.76,2779.0],[-3199.0,2786.0],[-3199.0,2779.0]],[[-3199.0,2786.0],[-3200.76,2779.0],[-3201.84,2786.0]],[[-3202.46,2789.98],[-3199.0,2790.56],[-3199.0,2786.0]],[[-3199.0,2786.0],[-3201.84,2786.0],[-3202.46,2789.98]],[[-3192.11,2723.0],[-3192.0,2723.0],[-3192.0,2722.32]],[[-3192.11,2723.0],[-3192.0,2730.0],[-3192.0,2723.0]],[[-3192.0,2730.0],[-3192.11,2723.0],[-3193.19,2730.0]],[[-3193.19,2730.0],[-3192.0,2737.0],[-3192.0,2730.0]],[[-3192.0,2737.0],[-3193.19,2730.0],[-3194.27,2737.0]],[[-3194.27,2737.0],[-3192.0,2744.0],[-3192.0,2737.0]],[[-3192.0,2744.0],[-3194.27,2737.0],[-3195.35,2744.0]],[[-3195.35,2744.0],[-3192.0,2751.0],[-3192.0,2744.0]],[[-3192.0,2751.0],[-3195.35,2744.0],[-3196.43,2751.0]],[[-3196.43,2751.0],[-3192.0,2758.0],[-3192.0,2751.0]],[[-3192.0,2758.0],[-3196.43,2751.0],[-3197.52,2758.0]],[[-3197.52,2758.0],[-3192.0,2765.0],[-3192.0,2758.0]],[[-3192.0,2765.0],[-3197.52,2758.0],[-3198.6,2765.0]],[[-3199.0,2767.6],[-3199.0,2772.0],[-3192.0,2772.0]],[[-3199.0,2767.6],[-3192.0,2765.0],[-3198.6,2765.0]],[[-3192.0,2765.0],[-3199.0,2767.6],[-3192.0,2772.0]],[[-3199.0,2772.0],[-3199.0,2779.0],[-3192.0,2779.0]],[[-3192.0,2779.0],[-3192.0,2772.0],[-3199.0,2772.0]],[[-3199.0,2779.0],[-3199.0,2786.0],[-3192.0,2786.0]],[[-3192.0,2786.0],[-3192.0,2779.0],[-3199.0,2779.0]],[[-3199.0,2790.56],[-3192.0,2786.0],[-3199.0,2786.0]],[[-3192.0,2786.0],[-3199.0,2790.56],[-3192.0,2791.74]],[[-3185.34,2679.24],[-3185.61,2681.0],[-3185.0,2681.0]],[[-3185.0,2681.0],[-3185.0,2676.83],[-3185.34,2679.24]],[[-3185.61,2681.0],[-3185.0,2688.0],[-3185.0,2681.0]],[[-3185.0,2688.0],[-3185.61,2681.0],[-3186.69,2688.0]],[[-3186.69,2688.0],[-3185.0,2695.0],[-3185.0,2688.0]],[[-3185.0,2695.0],[-3186.69,2688.0],[-3187.78,2695.0]],[[-3187.78,2695.0],[-3185.0,2702.0],[-3185.0,2695.0]],[[-3185.0,2702.0],[-3187.78,2695.0],[-3188.86,2702.0]],[[-3188.86,2702.0],[-3185.0,2709.0],[-3185.0,2702.0]],[[-3185.0,2709.0],[-3188.86,2702.0],[-3189.94,2709.0]],[[-3189.94,2709.0],[-3185.0,2716.0],[-3185.0,2709.0]],[[-3185.0,2716.0],[-3189.94,2709.0],[-3191.02,2716.0]],[[-3192.0,2722.32],[-3192.0,2723.0],[-3185.0,2723.0]],[[-3185.0,2723.0],[-3185.0,2716.0],[-3191.02,2716.0]],[[-3191.02,2716.0],[-3192.0,2722.32],[-3185.0,2723.0]],[[-3192.0,2723.0],[-3192.0,2730.0],[-3185.0,2730.0]],[[-3185.0,2730.0],[-3185.0,2723.0],[-3192.0,2723.0]],[[-3192.0,2730.0],[-3192.0,2737.0],[-3185.0,2737.0]],[[-3185.0,2737.0],[-3185.0,2730.0],[-3192.0,2730.0]],[[-3192.0,2737.0],[-3192.0,2744.0],[-3185.0,2744.0]],[[-3185.0,2744.0],[-3185.0,2737.0],[-3192.0,2737.0]],[[-3192.0,2744.0],[-3192.0,2751.0],[-3185.0,2751.0]],[[-3185.0,2751.0],[-3185.0,2744.0],[-3192.0,2744.0]],[[-3192.0,2751.0],[-3192.0,2758.0],[-3185.0,2758.0]],[[-3185.0,2758.0],[-3185.0,2751.0],[-3192.0,2751.0]],[[-3192.0,2758.0],[-3192.0,2765.0],[-3185.0,2765.0]],[[-3185.0,2765.0],[-3185.0,2758.0],[-3192.0,2758.0]],[[-3192.0,2765.0],[-3192.0,2772.0],[-3185.0,2772.0]],[[-3185.0,2772.0],[-3185.0,2765.0],[-3192.0,2765.0]],[[-3192.0,2772.0],[-3192.0,2779.0],[-3185.0,2779.0]],[[-3185.0,2779.0],[-3185.0,2772.0],[-3192.0,2772.0]],[[-3192.0,2779.0],[-3192.0,2786.0],[-3185.0,2786.0]],[[-3185.0,2786.0],[-3185.0,2779.0],[-3192.0,2779.0]],[[-3192.0,2791.74],[-3185.0,2786.0],[-3192.0,2786.0]],[[-3185.0,2786.0],[-3192.0,2791.74],[-3185.0,2792.92]],[[-3181.97,2655.4],[-3178.0,2660.0],[-3178.0,2655.85]],[[-3178.0,2660.0],[-3181.97,2655.4],[-3182.62,2660.0]],[[-3182.62,2660.0],[-3178.0,2667.0],[-3178.0,2660.0]],[[-3178.0,2667.0],[-3182.62,2660.0],[-3183.61,2667.0]],[[-3183.61,2667.0],[-3178.0,2674.0],[-3178.0,2667.0]],[[-3178.0,2674.0],[-3183.61,2667.0],[-3184.6,2674.0]],[[-3185.0,2676.83],[-3185.0,2681.0],[-3178.0,2681.0]],[[-3185.0,2676.83],[-3178.0,2674.0],[-3184.6,2674.0]],[[-3178.0,2674.0],[-3185.0,2676.83],[-3178.0,2681.0]],[[-3185.0,2681.0],[-3185.0,2688.0],[-3178.0,2688.0]],[[-3178.0,2688.0],[-3178.0,2681.0],[-3185.0,2681.0]],[[-3185.0,2688.0],[-3185.0,2695.0],[-3178.0,2695.0]],[[-3178.0,2695.0],[-3178.0,2688.0],[-3185.0,2688.0]],[[-3185.0,2695.0],[-3185.0,2702.0],[-3178.0,2702.0]],[[-3178.0,2702.0],[-3178.0,2695.0],[-3185.0,2695.0]],[[-3185.0,2702.0],[-3185.0,2709.0],[-3178.0,2709.0]],[[-3178.0,2709.0],[-3178.0,2702.0],[-3185.0,2702.0]],[[-3185.0,2709.0],[-3185.0,2716.0],[-3178.0,2716.0]],[[-3178.0,2716.0],[-3178.0,2709.0],[-3185.0,2709.0]],[[-3185.0,2716.0],[-3185.0,2723.0],[-3178.0,2723.0]],[[-3178.0,2723.0],[-3178.0,2716.0],[-3185.0,2716.0]],[[-3185.0,2723.0],[-3185.0,2730.0],[-3178.0,2730.0]],[[-3178.0,2730.0],[-3178.0,2723.0],[-3185.0,2723.0]],[[-3185.0,2730.0],[-3185.0,2737.0],[-3178.0,2737.0]],[[-3178.0,2737.0],[-3178.0,2730.0],[-3185.0,2730.0]],[[-3185.0,2737.0],[-3185.0,2744.0],[-3178.0,2744.0]],[[-3178.0,2744.0],[-3178.0,2737.0],[-3185.0,2737.0]],[[-3185.0,2744.0],[-3185.0,2751.0],[-3178.0,2751.0]],[[-3178.0,2751.0],[-3178.0,2744.0],[-3185.0,2744.0]],[[-3185.0,2751.0],[-3185.0,2758.0],[-3178.0,2758.0]],[[-3178.0,2758.0],[-3178.0,2751.0],[-3185.0,2751.0]],[[-3185.0,2758.0],[-3185.0,2765.0],[-3178.0,2765.0]],[[-3178.0,2765.0],[-3178.0,2758.0],[-3185.0,2758.0]],[[-3185.0,2765.0],[-3185.0,2772.0],[-3178.0,2772.0]],[[-3178.0,2772.0],[-3178.0,2765.0],[-3185.0,2765.0]],[[-3185.0,2772.0],[-3185.0,2779.0],[-3178.0,2779.0]],[[-3178.0,2779.0],[-3178.0,2772.0],[-3185.0,2772.0]],[[-3185.0,2779.0],[-3185.0,2786.0],[-3178.0,2786.0]],[[-3178.0,2786.0],[-3178.0,2779.0],[-3185.0,2779.0]],[[-3184.52,2793.0],[-3178.0,2793.0],[-3178.0,2786.0]],[[-3184.52,2793.0],[-3185.0,2786.0],[-3185.0,2792.92]],[[-3185.0,2786.0],[-3184.52,2793.0],[-3178.0,2786.0]],[[-3178.0,2794.1],[-3178.0,2793.0],[-3184.52,2793.0]],[[-3171.0,2656.64],[-3178.0,2660.0],[-3171.0,2660.0]],[[-3178.0,2660.0],[-3171.0,2656.64],[-3178.0,2655.85]],[[-3178.0,2660.0],[-3178.0,2667.0],[-3171.0,2667.0]],[[-3171.0,2667.0],[-3171.0,2660.0],[-3178.0,2660.0]],[[-3178.0,2667.0],[-3178.0,2674.0],[-3171.0,2674.0]],[[-3171.0,2674.0],[-3171.0,2667.0],[-3178.0,2667.0]],[[-3178.0,2674.0],[-3178.0,2681.0],[-3171.0,2681.0]],[[-3171.0,2681.0],[-3171.0,2674.0],[-3178.0,2674.0]],[[-3178.0,2681.0],[-3178.0,2688.0],[-3171.0,2688.0]],[[-3171.0,2688.0],[-3171.0,2681.0],[-3178.0,2681.0]],[[-3178.0,2688.0],[-3178.0,2695.0],[-3171.0,2695.0]],[[-3171.0,2695.0],[-3171.0,2688.0],[-3178.0,2688.0]],[[-3178.0,2695.0],[-3178.0,2702.0],[-3171.0,2702.0]],[[-3171.0,2702.0],[-3171.0,2695.0],[-3178.0,2695.0]],[[-3178.0,2702.0],[-3178.0,2709.0],[-3171.0,2709.0]],[[-3171.0,2709.0],[-3171.0,2702.0],[-3178.0,2702.0]],[[-3178.0,2709.0],[-3178.0,2716.0],[-3171.0,2716.0]],[[-3171.0,2716.0],[-3171.0,2709.0],[-3178.0,2709.0]],[[-3178.0,2716.0],[-3178.0,2723.0],[-3171.0,2723.0]],[[-3171.0,2723.0],[-3171.0,2716.0],[-3178.0,2716.0]],[[-3178.0,2723.0],[-3178.0,2730.0],[-3171.0,2730.0]],[[-3171.0,2730.0],[-3171.0,2723.0],[-3178.0,2723.0]],[[-3178.0,2730.0],[-3178.0,2737.0],[-3171.0,2737.0]],[[-3171.0,2737.0],[-3171.0,2730.0],[-3178.0,2730.0]],[[-3178.0,2737.0],[-3178.0,2744.0],[-3171.0,2744.0]],[[-3171.0,2744.0],[-3171.0,2737.0],[-3178.0,2737.0]],[[-3178.0,2744.0],[-3178.0,2751.0],[-3171.0,2751.0]],[[-3171.0,2751.0],[-3171.0,2744.0],[-3178.0,2744.0]],[[-3178.0,2751.0],[-3178.0,2758.0],[-3171.0,2758.0]],[[-3171.0,2758.0],[-3171.0,2751.0],[-3178.0,2751.0]],[[-3178.0,2758.0],[-3178.0,2765.0],[-3171.0,2765.0]],[[-3171.0,2765.0],[-3171.0,2758.0],[-3178.0,2758.0]],[[-3178.0,2765.0],[-3178.0,2772.0],[-3171.0,2772.0]],[[-3171.0,2772.0],[-3171.0,2765.0],[-3178.0,2765.0]],[[-3178.0,2772.0],[-3178.0,2779.0],[-3171.0,2779.0]],[[-3171.0,2779.0],[-3171.0,2772.0],[-3178.0,2772.0]],[[-3178.0,2779.0],[-3178.0,2786.0],[-3171.0,2786.0]],[[-3171.0,2786.0],[-3171.0,2779.0],[-3178.0,2779.0]],[[-3178.0,2786.0],[-3178.0,2793.0],[-3171.0,2793.0]],[[-3171.0,2793.0],[-3171.0,2786.0],[-3178.0,2786.0]],[[-3178.0,2794.1],[-3171.0,2793.0],[-3178.0,2793.0]],[[-3171.0,2793.0],[-3178.0,2794.1],[-3171.0,2795.28]],[[-3164.0,2657.44],[-3171.0,2660.0],[-3164.0,2660.0]],[[-3171.0,2660.0],[-3164.0,2657.44],[-3171.0,2656.64]],[[-3171.0,2660.0],[-3171.0,2667.0],[-3164.0,2667.0]],[[-3164.0,2667.0],[-3164.0,2660.0],[-3171.0,2660.0]],[[-3171.0,2667.0],[-3171.0,2674.0],[-3164.0,2674.0]],[[-3164.0,2674.0],[-3164.0,2667.0],[-3171.0,2667.0]],[[-3171.0,2674.0],[-3171.0,2681.0],[-3164.0,2681.0]],[[-3164.0,2681.0],[-3164.0,2674.0],[-3171.0,2674.0]],[[-3171.0,2681.0],[-3171.0,2688.0],[-3164.0,2688.0]],[[-3164.0,2688.0],[-3164.0,2681.0],[-3171.0,2681.0]],[[-3171.0,2688.0],[-3171.0,2695.0],[-3164.0,2695.0]],[[-3164.0,2695.0],[-3164.0,2688.0],[-3171.0,2688.0]],[[-3171.0,2695.0],[-3171.0,2702.0],[-3164.0,2702.0]],[[-3164.0,2702.0],[-3164.0,2695.0],[-3171.0,2695.0]],[[-3171.0,2702.0],[-3171.0,2709.0],[-3164.0,2709.0]],[[-3164.0,2709.0],[-3164.0,2702.0],[-3171.0,2702.0]],[[-3171.0,2709.0],[-3171.0,2716.0],[-3164.0,2716.0]],[[-3164.0,2716.0],[-3164.0,2709.0],[-3171.0,2709.0]],[[-3171.0,2716.0],[-3171.0,2723.0],[-3164.0,2723.0]],[[-3164.0,2723.0],[-3164.0,2716.0],[-3171.0,2716.0]],[[-3171.0,2723.0],[-3171.0,2730.0],[-3164.0,2730.0]],[[-3164.0,2730.0],[-3164.0,2723.0],[-3171.0,2723.0]],[[-3171.0,2730.0],[-3171.0,2737.0],[-3164.0,2737.0]],[[-3164.0,2737.0],[-3164.0,2730.0],[-3171.0,2730.0]],[[-3171.0,2737.0],[-3171.0,2744.0],[-3164.0,2744.0]],[[-3164.0,2744.0],[-3164.0,2737.0],[-3171.0,2737.0]],[[-3171.0,2744.0],[-3171.0,2751.0],[-3164.0,2751.0]],[[-3164.0,2751.0],[-3164.0,2744.0],[-3171.0,2744.0]],[[-3171.0,2751.0],[-3171.0,2758.0],[-3164.0,2758.0]],[[-3164.0,2758.0],[-3164.0,2751.0],[-3171.0,2751.0]],[[-3171.0,2758.0],[-3171.0,2765.0],[-3164.0,2765.0]],[[-3164.0,2765.0],[-3164.0,2758.0],[-3171.0,2758.0]],[[-3171.0,2765.0],[-3171.0,2772.0],[-3164.0,2772.0]],[[-3164.0,2772.0],[-3164.0,2765.0],[-3171.0,2765.0]],[[-3171.0,2772.0],[-3171.0,2779.0],[-3164.0,2779.0]],[[-3164.0,2779.0],[-3164.0,2772.0],[-3171.0,2772.0]],[[-3171.0,2779.0],[-3171.0,2786.0],[-3164.0,2786.0]],[[-3164.0,2786.0],[-3164.0,2779.0],[-3171.0,2779.0]],[[-3171.0,2786.0],[-3171.0,2793.0],[-3164.0,2793.0]],[[-3164.0,2793.0],[-3164.0,2786.0],[-3171.0,2786.0]],[[-3171.0,2795.28],[-3164.0,2793.0],[-3171.0,2793.0]],[[-3164.0,2793.0],[-3171.0,2795.28],[-3164.0,2796.46]],[[-3157.0,2658.23],[-3164.0,2660.0],[-3157.0,2660.0]],[[-3164.0,2660.0],[-3157.0,2658.23],[-3164.0,2657.44]],[[-3164.0,2660.0],[-3164.0,2667.0],[-3157.0,2667.0]],[[-3157.0,2667.0],[-3157.0,2660.0],[-3164.0,2660.0]],[[-3164.0,2667.0],[-3164.0,2674.0],[-3157.0,2674.0]],[[-3157.0,2674.0],[-3157.0,2667.0],[-3164.0,2667.0]],[[-3164.0,2674.0],[-3164.0,2681.0],[-3157.0,2681.0]],[[-3157.0,2681.0],[-3157.0,2674.0],[-3164.0,2674.0]],[[-3164.0,2681.0],[-3164.0,2688.0],[-3157.0,2688.0]],[[-3157.0,2688.0],[-3157.0,2681.0],[-3164.0,2681.0]],[[-3164.0,2688.0],[-3164.0,2695.0],[-3157.0,2695.0]],[[-3157.0,2695.0],[-3157.0,2688.0],[-3164.0,2688.0]],[[-3164.0,2695.0],[-3164.0,2702.0],[-3157.0,2702.0]],[[-3157.0,2702.0],[-3157.0,2695.0],[-3164.0,2695.0]],[[-3164.0,2702.0],[-3164.0,2709.0],[-3157.0,2709.0]],[[-3157.0,2709.0],[-3157.0,2702.0],[-3164.0,2702.0]],[[-3164.0,2709.0],[-3164.0,2716.0],[-3157.0,2716.0]],[[-3157.0,2716.0],[-3157.0,2709.0],[-3164.0,2709.0]],[[-3164.0,2716.0],[-3164.0,2723.0],[-3157.0,2723.0]],[[-3157.0,2723.0],[-3157.0,2716.0],[-3164.0,2716.0]],[[-3164.0,2723.0],[-3164.0,2730.0],[-3157.0,2730.0]],[[-3157.0,2730.0],[-3157.0,2723.0],[-3164.0,2723.0]],[[-3164.0,2730.0],[-3164.0,2737.0],[-3157.0,2737.0]],[[-3157.0,2737.0],[-3157.0,2730.0],[-3164.0,2730.0]],[[-3164.0,2737.0],[-3164.0,2744.0],[-3157.0,2744.0]],[[-3157.0,2744.0],[-3157.0,2737.0],[-3164.0,2737.0]],[[-3164.0,2744.0],[-3164.0,2751.0],[-3157.0,2751.0]],[[-3157.0,2751.0],[-3157.0,2744.0],[-3164.0,2744.0]],[[-3164.0,2751.0],[-3164.0,2758.0],[-3157.0,2758.0]],[[-3157.0,2758.0],[-3157.0,2751.0],[-3164.0,2751.0]],[[-3164.0,2758.0],[-3164.0,2765.0],[-3157.0,2765.0]],[[-3157.0,2765.0],[-3157.0,2758.0],[-3164.0,2758.0]],[[-3164.0,2765.0],[-3164.0,2772.0],[-3157.0,2772.0]],[[-3157.0,2772.0],[-3157.0,2765.0],[-3164.0,2765.0]],[[-3164.0,2772.0],[-3164.0,2779.0],[-3157.0,2779.0]],[[-3157.0,2779.0],[-3157.0,2772.0],[-3164.0,2772.0]],[[-3164.0,2779.0],[-3164.0,2786.0],[-3157.0,2786.0]],[[-3157.0,2786.0],[-3157.0,2779.0],[-3164.0,2779.0]],[[-3164.0,2786.0],[-3164.0,2793.0],[-3157.0,2793.0]],[[-3157.0,2793.0],[-3157.0,2786.0],[-3164.0,2786.0]],[[-3164.0,2796.46],[-3157.0,2793.0],[-3164.0,2793.0]],[[-3157.0,2793.0],[-3164.0,2796.46],[-3157.0,2797.63]],[[-3150.0,2659.02],[-3157.0,2660.0],[-3150.0,2660.0]],[[-3157.0,2660.0],[-3150.0,2659.02],[-3157.0,2658.23]],[[-3157.0,2660.0],[-3157.0,2667.0],[-3150.0,2667.0]],[[-3150.0,2667.0],[-3150.0,2660.0],[-3157.0,2660.0]],[[-3157.0,2667.0],[-3157.0,2674.0],[-3150.0,2674.0]],[[-3150.0,2674.0],[-3150.0,2667.0],[-3157.0,2667.0]],[[-3157.0,2674.0],[-3157.0,2681.0],[-3150.0,2681.0]],[[-3150.0,2681.0],[-3150.0,2674.0],[-3157.0,2674.0]],[[-3157.0,2681.0],[-3157.0,2688.0],[-3150.0,2688.0]],[[-3150.0,2688.0],[-3150.0,2681.0],[-3157.0,2681.0]],[[-3157.0,2688.0],[-3157.0,2695.0],[-3150.0,2695.0]],[[-3150.0,2695.0],[-3150.0,2688.0],[-3157.0,2688.0]],[[-3157.0,2695.0],[-3157.0,2702.0],[-3150.0,2702.0]],[[-3150.0,2702.0],[-3150.0,2695.0],[-3157.0,2695.0]],[[-3157.0,2702.0],[-3157.0,2709.0],[-3150.0,2709.0]],[[-3150.0,2709.0],[-3150.0,2702.0],[-3157.0,2702.0]],[[-3157.0,2709.0],[-3157.0,2716.0],[-3150.0,2716.0]],[[-3150.0,2716.0],[-3150.0,2709.0],[-3157.0,2709.0]],[[-3157.0,2716.0],[-3157.0,2723.0],[-3150.0,2723.0]],[[-3150.0,2723.0],[-3150.0,2716.0],[-3157.0,2716.0]],[[-3157.0,2723.0],[-3157.0,2730.0],[-3150.0,2730.0]],[[-3150.0,2730.0],[-3150.0,2723.0],[-3157.0,2723.0]],[[-3157.0,2730.0],[-3157.0,2737.0],[-3150.0,2737.0]],[[-3150.0,2737.0],[-3150.0,2730.0],[-3157.0,2730.0]],[[-3157.0,2737.0],[-3157.0,2744.0],[-3150.0,2744.0]],[[-3150.0,2744.0],[-3150.0,2737.0],[-3157.0,2737.0]],[[-3157.0,2744.0],[-3157.0,2751.0],[-3150.0,2751.0]],[[-3150.0,2751.0],[-3150.0,2744.0],[-3157.0,2744.0]],[[-3157.0,2751.0],[-3157.0,2758.0],[-3150.0,2758.0]],[[-3150.0,2758.0],[-3150.0,2751.0],[-3157.0,2751.0]],[[-3157.0,2758.0],[-3157.0,2765.0],[-3150.0,2765.0]],[[-3150.0,2765.0],[-3150.0,2758.0],[-3157.0,2758.0]],[[-3157.0,2765.0],[-3157.0,2772.0],[-3150.0,2772.0]],[[-3150.0,2772.0],[-3150.0,2765.0],[-3157.0,2765.0]],[[-3157.0,2772.0],[-3157.0,2779.0],[-3150.0,2779.0]],[[-3150.0,2779.0],[-3150.0,2772.0],[-3157.0,2772.0]],[[-3157.0,2779.0],[-3157.0,2786.0],[-3150.0,2786.0]],[[-3150.0,2786.0],[-3150.0,2779.0],[-3157.0,2779.0]],[[-3157.0,2786.0],[-3157.0,2793.0],[-3150.0,2793.0]],[[-3150.0,2793.0],[-3150.0,2786.0],[-3157.0,2786.0]],[[-3157.0,2797.63],[-3150.0,2793.0],[-3157.0,2793.0]],[[-3150.0,2793.0],[-3157.0,2797.63],[-3150.0,2798.81]],[[-3143.0,2659.82],[-3150.0,2660.0],[-3143.0,2660.0]],[[-3150.0,2660.0],[-3143.0,2659.82],[-3150.0,2659.02]],[[-3150.0,2660.0],[-3150.0,2667.0],[-3143.0,2667.0]],[[-3143.0,2667.0],[-3143.0,2660.0],[-3150.0,2660.0]],[[-3150.0,2667.0],[-3150.0,2674.0],[-3143.0,2674.0]],[[-3143.0,2674.0],[-3143.0,2667.0],[-3150.0,2667.0]],[[-3150.0,2674.0],[-3150.0,2681.0],[-3143.0,2681.0]],[[-3143.0,2681.0],[-3143.0,2674.0],[-3150.0,2674.0]],[[-3150.0,2681.0],[-3150.0,2688.0],[-3143.0,2688.0]],[[-3143.0,2688.0],[-3143.0,2681.0],[-3150.0,2681.0]],[[-3150.0,2688.0],[-3150.0,2695.0],[-3143.0,2695.0]],[[-3143.0,2695.0],[-3143.0,2688.0],[-3150.0,2688.0]],[[-3150.0,2695.0],[-3150.0,2702.0],[-3143.0,2702.0]],[[-3143.0,2702.0],[-3143.0,2695.0],[-3150.0,2695.0]],[[-3150.0,2702.0],[-3150.0,2709.0],[-3143.0,2709.0]],[[-3143.0,2709.0],[-3143.0,2702.0],[-3150.0,2702.0]],[[-3150.0,2709.0],[-3150.0,2716.0],[-3143.0,2716.0]],[[-3143.0,2716.0],[-3143.0,2709.0],[-3150.0,2709.0]],[[-3150.0,2716.0],[-3150.0,2723.0],[-3143.0,2723.0]],[[-3143.0,2723.0],[-3143.0,2716.0],[-3150.0,2716.0]],[[-3150.0,2723.0],[-3150.0,2730.0],[-3143.0,2730.0]],[[-3143.0,2730.0],[-3143.0,2723.0],[-3150.0,2723.0]],[[-3150.0,2730.0],[-3150.0,2737.0],[-3143.0,2737.0]],[[-3143.0,2737.0],[-3143.0,2730.0],[-3150.0,2730.0]],[[-3150.0,2737.0],[-3150.0,2744.0],[-3143.0,2744.0]],[[-3143.0,2744.0],[-3143.0,2737.0],[-3150.0,2737.0]],[[-3150.0,2744.0],[-3150.0,2751.0],[-3143.0,2751.0]],[[-3143.0,2751.0],[-3143.0,2744.0],[-3150.0,2744.0]],[[-3150.0,2751.0],[-3150.0,2758.0],[-3143.0,2758.0]],[[-3143.0,2758.0],[-3143.0,2751.0],[-3150.0,2751.0]],[[-3150.0,2758.0],[-3150.0,2765.0],[-3143.0,2765.0]],[[-3143.0,2765.0],[-3143.0,2758.0],[-3150.0,2758.0]],[[-3150.0,2765.0],[-3150.0,2772.0],[-3143.0,2772.0]],[[-3143.0,2772.0],[-3143.0,2765.0],[-3150.0,2765.0]],[[-3150.0,2772.0],[-3150.0,2779.0],[-3143.0,2779.0]],[[-3143.0,2779.0],[-3143.0,2772.0],[-3150.0,2772.0]],[[-3150.0,2779.0],[-3150.0,2786.0],[-3143.0,2786.0]],[[-3143.0,2786.0],[-3143.0,2779.0],[-3150.0,2779.0]],[[-3150.0,2786.0],[-3150.0,2793.0],[-3143.0,2793.0]],[[-3143.0,2793.0],[-3143.0,2786.0],[-3150.0,2786.0]],[[-3149.6,2798.88],[-3143.0,2798.59],[-3143.0,2793.0]],[[-3149.6,2798.88],[-3150.0,2793.0],[-3150.0,2798.81]],[[-3150.0,2793.0],[-3149.6,2798.88],[-3143.0,2793.0]],[[-3143.0,2659.82],[-3143.0,2660.0],[-3141.37,2660.0]],[[-3141.37,2660.0],[-3143.0,2660.0],[-3143.0,2667.0]],[[-3141.37,2660.0],[-3136.0,2667.0],[-3136.0,2660.61]],[[-3136.0,2667.0],[-3141.37,2660.0],[-3143.0,2667.0]],[[-3143.0,2667.0],[-3143.0,2674.0],[-3136.0,2674.0]],[[-3136.0,2674.0],[-3136.0,2667.0],[-3143.0,2667.0]],[[-3143.0,2674.0],[-3143.0,2681.0],[-3136.0,2681.0]],[[-3136.0,2681.0],[-3136.0,2674.0],[-3143.0,2674.0]],[[-3143.0,2681.0],[-3143.0,2688.0],[-3136.0,2688.0]],[[-3136.0,2688.0],[-3136.0,2681.0],[-3143.0,2681.0]],[[-3143.0,2688.0],[-3143.0,2695.0],[-3136.0,2695.0]],[[-3136.0,2695.0],[-3136.0,2688.0],[-3143.0,2688.0]],[[-3143.0,2695.0],[-3143.0,2702.0],[-3136.0,2702.0]],[[-3136.0,2702.0],[-3136.0,2695.0],[-3143.0,2695.0]],[[-3143.0,2702.0],[-3143.0,2709.0],[-3136.0,2709.0]],[[-3136.0,2709.0],[-3136.0,2702.0],[-3143.0,2702.0]],[[-3143.0,2709.0],[-3143.0,2716.0],[-3136.0,2716.0]],[[-3136.0,2716.0],[-3136.0,2709.0],[-3143.0,2709.0]],[[-3143.0,2716.0],[-3143.0,2723.0],[-3136.0,2723.0]],[[-3136.0,2723.0],[-3136.0,2716.0],[-3143.0,2716.0]],[[-3143.0,2723.0],[-3143.0,2730.0],[-3136.0,2730.0]],[[-3136.0,2730.0],[-3136.0,2723.0],[-3143.0,2723.0]],[[-3143.0,2730.0],[-3143.0,2737.0],[-3136.0,2737.0]],[[-3136.0,2737.0],[-3136.0,2730.0],[-3143.0,2730.0]],[[-3143.0,2737.0],[-3143.0,2744.0],[-3136.0,2744.0]],[[-3136.0,2744.0],[-3136.0,2737.0],[-3143.0,2737.0]],[[-3143.0,2744.0],[-3143.0,2751.0],[-3136.0,2751.0]],[[-3136.0,2751.0],[-3136.0,2744.0],[-3143.0,2744.0]],[[-3143.0,2751.0],[-3143.0,2758.0],[-3136.0,2758.0]],[[-3136.0,2758.0],[-3136.0,2751.0],[-3143.0,2751.0]],[[-3143.0,2758.0],[-3143.0,2765.0],[-3136.0,2765.0]],[[-3136.0,2765.0],[-3136.0,2758.0],[-3143.0,2758.0]],[[-3143.0,2765.0],[-3143.0,2772.0],[-3136.0,2772.0]],[[-3136.0,2772.0],[-3136.0,2765.0],[-3143.0,2765.0]],[[-3143.0,2772.0],[-3143.0,2779.0],[-3136.0,2779.0]],[[-3136.0,2779.0],[-3136.0,2772.0],[-3143.0,2772.0]],[[-3143.0,2779.0],[-3143.0,2786.0],[-3136.0,2786.0]],[[-3136.0,2786.0],[-3136.0,2779.0],[-3143.0,2779.0]],[[-3143.0,2786.0],[-3143.0,2793.0],[-3136.0,2793.0]],[[-3136.0,2793.0],[-3136.0,2786.0],[-3143.0,2786.0]],[[-3138.81,2798.41],[-3136.0,2797.75],[-3136.0,2793.0]],[[-3138.81,2798.41],[-3143.0,2793.0],[-3143.0,2798.59]],[[-3143.0,2793.0],[-3138.81,2798.41],[-3136.0,2793.0]],[[-3129.0,2661.4],[-3136.0,2667.0],[-3129.0,2667.0]],[[-3136.0,2667.0],[-3129.0,2661.4],[-3136.0,2660.61]],[[-3136.0,2667.0],[-3136.0,2674.0],[-3129.0,2674.0]],[[-3129.0,2674.0],[-3129.0,2667.0],[-3136.0,2667.0]],[[-3136.0,2674.0],[-3136.0,2681.0],[-3129.0,2681.0]],[[-3129.0,2681.0],[-3129.0,2674.0],[-3136.0,2674.0]],[[-3136.0,2681.0],[-3136.0,2688.0],[-3129.0,2688.0]],[[-3129.0,2688.0],[-3129.0,2681.0],[-3136.0,2681.0]],[[-3136.0,2688.0],[-3136.0,2695.0],[-3129.0,2695.0]],[[-3129.0,2695.0],[-3129.0,2688.0],[-3136.0,2688.0]],[[-3136.0,2695.0],[-3136.0,2702.0],[-3129.0,2702.0]],[[-3129.0,2702.0],[-3129.0,2695.0],[-3136.0,2695.0]],[[-3136.0,2702.0],[-3136.0,2709.0],[-3129.0,2709.0]],[[-3129.0,2709.0],[-3129.0,2702.0],[-3136.0,2702.0]],[[-3136.0,2709.0],[-3136.0,2716.0],[-3129.0,2716.0]],[[-3129.0,2716.0],[-3129.0,2709.0],[-3136.0,2709.0]],[[-3136.0,2716.0],[-3136.0,2723.0],[-3129.0,2723.0]],[[-3129.0,2723.0],[-3129.0,2716.0],[-3136.0,2716.0]],[[-3136.0,2723.0],[-3136.0,2730.0],[-3129.0,2730.0]],[[-3129.0,2730.0],[-3129.0,2723.0],[-3136.0,2723.0]],[[-3136.0,2730.0],[-3136.0,2737.0],[-3129.0,2737.0]],[[-3129.0,2737.0],[-3129.0,2730.0],[-3136.0,2730.0]],[[-3136.0,2737.0],[-3136.0,2744.0],[-3129.0,2744.0]],[[-3129.0,2744.0],[-3129.0,2737.0],[-3136.0,2737.0]],[[-3136.0,2744.0],[-3136.0,2751.0],[-3129.0,2751.0]],[[-3129.0,2751.0],[-3129.0,2744.0],[-3136.0,2744.0]],[[-3136.0,2751.0],[-3136.0,2758.0],[-3129.0,2758.0]],[[-3129.0,2758.0],[-3129.0,2751.0],[-3136.0,2751.0]],[[-3136.0,2758.0],[-3136.0,2765.0],[-3129.0,2765.0]],[[-3129.0,2765.0],[-3129.0,2758.0],[-3136.0,2758.0]],[[-3136.0,2765.0],[-3136.0,2772.0],[-3129.0,2772.0]],[[-3129.0,2772.0],[-3129.0,2765.0],[-3136.0,2765.0]],[[-3136.0,2772.0],[-3136.0,2779.0],[-3129.0,2779.0]],[[-3129.0,2779.0],[-3129.0,2772.0],[-3136.0,2772.0]],[[-3136.0,2779.0],[-3136.0,2786.0],[-3129.0,2786.0]],[[-3129.0,2786.0],[-3129.0,2779.0],[-3136.0,2779.0]],[[-3136.0,2786.0],[-3136.0,2793.0],[-3129.0,2793.0]],[[-3129.0,2793.0],[-3129.0,2786.0],[-3136.0,2786.0]],[[-3129.0,2796.1],[-3129.0,2793.0],[-3136.0,2793.0]],[[-3136.0,2793.0],[-3136.0,2797.75],[-3129.0,2796.1]],[[-3122.0,2662.19],[-3129.0,2667.0],[-3122.0,2667.0]],[[-3129.0,2667.0],[-3122.0,2662.19],[-3129.0,2661.4]],[[-3129.0,2667.0],[-3129.0,2674.0],[-3122.0,2674.0]],[[-3122.0,2674.0],[-3122.0,2667.0],[-3129.0,2667.0]],[[-3129.0,2674.0],[-3129.0,2681.0],[-3122.0,2681.0]],[[-3122.0,2681.0],[-3122.0,2674.0],[-3129.0,2674.0]],[[-3129.0,2681.0],[-3129.0,2688.0],[-3122.0,2688.0]],[[-3122.0,2688.0],[-3122.0,2681.0],[-3129.0,2681.0]],[[-3129.0,2688.0],[-3129.0,2695.0],[-3122.0,2695.0]],[[-3122.0,2695.0],[-3122.0,2688.0],[-3129.0,2688.0]],[[-3129.0,2695.0],[-3129.0,2702.0],[-3122.0,2702.0]],[[-3122.0,2702.0],[-3122.0,2695.0],[-3129.0,2695.0]],[[-3129.0,2702.0],[-3129.0,2709.0],[-3122.0,2709.0]],[[-3122.0,2709.0],[-3122.0,2702.0],[-3129.0,2702.0]],[[-3129.0,2709.0],[-3129.0,2716.0],[-3122.0,2716.0]],[[-3122.0,2716.0],[-3122.0,2709.0],[-3129.0,2709.0]],[[-3129.0,2716.0],[-3129.0,2723.0],[-3122.0,2723.0]],[[-3122.0,2723.0],[-3122.0,2716.0],[-3129.0,2716.0]],[[-3129.0,2723.0],[-3129.0,2730.0],[-3122.0,2730.0]],[[-3122.0,2730.0],[-3122.0,2723.0],[-3129.0,2723.0]],[[-3129.0,2730.0],[-3129.0,2737.0],[-3122.0,2737.0]],[[-3122.0,2737.0],[-3122.0,2730.0],[-3129.0,2730.0]],[[-3129.0,2737.0],[-3129.0,2744.0],[-3122.0,2744.0]],[[-3122.0,2744.0],[-3122.0,2737.0],[-3129.0,2737.0]],[[-3129.0,2744.0],[-3129.0,2751.0],[-3122.0,2751.0]],[[-3122.0,2751.0],[-3122.0,2744.0],[-3129.0,2744.0]],[[-3129.0,2751.0],[-3129.0,2758.0],[-3122.0,2758.0]],[[-3122.0,2758.0],[-3122.0,2751.0],[-3129.0,2751.0]],[[-3129.0,2758.0],[-3129.0,2765.0],[-3122.0,2765.0]],[[-3122.0,2765.0],[-3122.0,2758.0],[-3129.0,2758.0]],[[-3129.0,2765.0],[-3129.0,2772.0],[-3122.0,2772.0]],[[-3122.0,2772.0],[-3122.0,2765.0],[-3129.0,2765.0]],[[-3129.0,2772.0],[-3129.0,2779.0],[-3122.0,2779.0]],[[-3122.0,2779.0],[-3122.0,2772.0],[-3129.0,2772.0]],[[-3129.0,2779.0],[-3129.0,2786.0],[-3122.0,2786.0]],[[-3122.0,2786.0],[-3122.0,2779.0],[-3129.0,2779.0]],[[-3122.0,2791.42],[-3122.0,2786.0],[-3129.0,2786.0]],[[-3129.0,2786.0],[-3129.0,2793.0],[-3124.35,2793.0]],[[-3124.35,2793.0],[-3122.0,2791.42],[-3129.0,2786.0]],[[-3128.96,2796.09],[-3124.35,2793.0],[-3129.0,2793.0]],[[-3129.0,2793.0],[-3129.0,2796.1],[-3128.96,2796.09]],[[-3115.0,2662.99],[-3122.0,2667.0],[-3115.0,2667.0]],[[-3122.0,2667.0],[-3115.0,2662.99],[-3122.0,2662.19]],[[-3122.0,2667.0],[-3122.0,2674.0],[-3115.0,2674.0]],[[-3115.0,2674.0],[-3115.0,2667.0],[-3122.0,2667.0]],[[-3122.0,2674.0],[-3122.0,2681.0],[-3115.0,2681.0]],[[-3115.0,2681.0],[-3115.0,2674.0],[-3122.0,2674.0]],[[-3122.0,2681.0],[-3122.0,2688.0],[-3115.0,2688.0]],[[-3115.0,2688.0],[-3115.0,2681.0],[-3122.0,2681.0]],[[-3122.0,2688.0],[-3122.0,2695.0],[-3115.0,2695.0]],[[-3115.0,2695.0],[-3115.0,2688.0],[-3122.0,2688.0]],[[-3122.0,2695.0],[-3122.0,2702.0],[-3115.0,2702.0]],[[-3115.0,2702.0],[-3115.0,2695.0],[-3122.0,2695.0]],[[-3122.0,2702.0],[-3122.0,2709.0],[-3115.0,2709.0]],[[-3115.0,2709.0],[-3115.0,2702.0],[-3122.0,2702.0]],[[-3122.0,2709.0],[-3122.0,2716.0],[-3115.0,2716.0]],[[-3115.0,2716.0],[-3115.0,2709.0],[-3122.0,2709.0]],[[-3122.0,2716.0],[-3122.0,2723.0],[-3115.0,2723.0]],[[-3115.0,2723.0],[-3115.0,2716.0],[-3122.0,2716.0]],[[-3122.0,2723.0],[-3122.0,2730.0],[-3115.0,2730.0]],[[-3115.0,2730.0],[-3115.0,2723.0],[-3122.0,2723.0]],[[-3122.0,2730.0],[-3122.0,2737.0],[-3115.0,2737.0]],[[-3115.0,2737.0],[-3115.0,2730.0],[-3122.0,2730.0]],[[-3122.0,2737.0],[-3122.0,2744.0],[-3115.0,2744.0]],[[-3115.0,2744.0],[-3115.0,2737.0],[-3122.0,2737.0]],[[-3122.0,2744.0],[-3122.0,2751.0],[-3115.0,2751.0]],[[-3115.0,2751.0],[-3115.0,2744.0],[-3122.0,2744.0]],[[-3122.0,2751.0],[-3122.0,2758.0],[-3115.0,2758.0]],[[-3115.0,2758.0],[-3115.0,2751.0],[-3122.0,2751.0]],[[-3122.0,2758.0],[-3122.0,2765.0],[-3115.0,2765.0]],[[-3115.0,2765.0],[-3115.0,2758.0],[-3122.0,2758.0]],[[-3122.0,2765.0],[-3122.0,2772.0],[-3115.0,2772.0]],[[-3115.0,2772.0],[-3115.0,2765.0],[-3122.0,2765.0]],[[-3122.0,2772.0],[-3122.0,2779.0],[-3115.0,2779.0]],[[-3115.0,2779.0],[-3115.0,2772.0],[-3122.0,2772.0]],[[-3115.0,2783.88],[-3115.0,2779.0],[-3122.0,2779.0]],[[-3122.0,2779.0],[-3122.0,2786.0],[-3116.71,2786.0]],[[-3116.71,2786.0],[-3115.0,2783.88],[-3122.0,2779.0]],[[-3120.01,2790.09],[-3116.71,2786.0],[-3122.0,2786.0]],[[-3122.0,2786.0],[-3122.0,2791.42],[-3120.01,2790.09]],[[-3108.0,2663.78],[-3115.0,2667.0],[-3108.0,2667.0]],[[-3115.0,2667.0],[-3108.0,2663.78],[-3115.0,2662.99]],[[-3115.0,2667.0],[-3115.0,2674.0],[-3108.0,2674.0]],[[-3108.0,2674.0],[-3108.0,2667.0],[-3115.0,2667.0]],[[-3115.0,2674.0],[-3115.0,2681.0],[-3108.0,2681.0]],[[-3108.0,2681.0],[-3108.0,2674.0],[-3115.0,2674.0]],[[-3115.0,2681.0],[-3115.0,2688.0],[-3108.0,2688.0]],[[-3108.0,2688.0],[-3108.0,2681.0],[-3115.0,2681.0]],[[-3115.0,2688.0],[-3115.0,2695.0],[-3108.0,2695.0]],[[-3108.0,2695.0],[-3108.0,2688.0],[-3115.0,2688.0]],[[-3115.0,2695.0],[-3115.0,2702.0],[-3108.0,2702.0]],[[-3108.0,2702.0],[-3108.0,2695.0],[-3115.0,2695.0]],[[-3115.0,2702.0],[-3115.0,2709.0],[-3108.0,2709.0]],[[-3108.0,2709.0],[-3108.0,2702.0],[-3115.0,2702.0]],[[-3115.0,2709.0],[-3115.0,2716.0],[-3108.0,2716.0]],[[-3108.0,2716.0],[-3108.0,2709.0],[-3115.0,2709.0]],[[-3115.0,2716.0],[-3115.0,2723.0],[-3108.0,2723.0]],[[-3108.0,2723.0],[-3108.0,2716.0],[-3115.0,2716.0]],[[-3115.0,2723.0],[-3115.0,2730.0],[-3108.0,2730.0]],[[-3108.0,2730.0],[-3108.0,2723.0],[-3115.0,2723.0]],[[-3115.0,2730.0],[-3115.0,2737.0],[-3108.0,2737.0]],[[-3108.0,2737.0],[-3108.0,2730.0],[-3115.0,2730.0]],[[-3108.0,2743.79],[-3108.0,2737.0],[-3115.0,2737.0]],[[-3108.0,2743.79],[-3115.0,2744.0],[-3108.03,2744.0]],[[-3115.0,2744.0],[-3108.0,2743.79],[-3115.0,2737.0]],[[-3109.03,2751.0],[-3115.0,2744.0],[-3115.0,2751.0]],[[-3115.0,2744.0],[-3109.03,2751.0],[-3108.03,2744.0]],[[-3110.04,2758.0],[-3115.0,2751.0],[-3115.0,2758.0]],[[-3115.0,2751.0],[-3110.04,2758.0],[-3109.03,2751.0]],[[-3111.04,2765.0],[-3115.0,2758.0],[-3115.0,2765.0]],[[-3115.0,2758.0],[-3111.04,2765.0],[-3110.04,2758.0]],[[-3112.05,2772.0],[-3115.0,2765.0],[-3115.0,2772.0]],[[-3115.0,2765.0],[-3112.05,2772.0],[-3111.04,2765.0]],[[-3113.05,2779.0],[-3115.0,2772.0],[-3115.0,2779.0]],[[-3115.0,2772.0],[-3113.05,2779.0],[-3112.05,2772.0]],[[-3113.48,2782.0],[-3113.05,2779.0],[-3115.0,2779.0]],[[-3115.0,2779.0],[-3115.0,2783.88],[-3113.48,2782.0]],[[-3101.0,2664.57],[-3108.0,2667.0],[-3101.0,2667.0]],[[-3108.0,2667.0],[-3101.0,2664.57],[-3108.0,2663.78]],[[-3108.0,2667.0],[-3108.0,2674.0],[-3101.0,2674.0]],[[-3101.0,2674.0],[-3101.0,2667.0],[-3108.0,2667.0]],[[-3108.0,2674.0],[-3108.0,2681.0],[-3101.0,2681.0]],[[-3101.0,2681.0],[-3101.0,2674.0],[-3108.0,2674.0]],[[-3108.0,2681.0],[-3108.0,2688.0],[-3101.0,2688.0]],[[-3101.0,2688.0],[-3101.0,2681.0],[-3108.0,2681.0]],[[-3101.0,2694.97],[-3101.0,2688.0],[-3108.0,2688.0]],[[-3101.0,2694.97],[-3108.0,2695.0],[-3101.0,2695.0]],[[-3108.0,2695.0],[-3101.0,2694.97],[-3108.0,2688.0]],[[-3102.01,2702.0],[-3108.0,2695.0],[-3108.0,2702.0]],[[-3108.0,2695.0],[-3102.01,2702.0],[-3101.0,2695.0]],[[-3103.01,2709.0],[-3108.0,2702.0],[-3108.0,2709.0]],[[-3108.0,2702.0],[-3103.01,2709.0],[-3102.01,2702.0]],[[-3104.02,2716.0],[-3108.0,2709.0],[-3108.0,2716.0]],[[-3108.0,2709.0],[-3104.02,2716.0],[-3103.01,2709.0]],[[-3105.02,2723.0],[-3108.0,2716.0],[-3108.0,2723.0]],[[-3108.0,2716.0],[-3105.02,2723.0],[-3104.02,2716.0]],[[-3106.02,2730.0],[-3108.0,2723.0],[-3108.0,2730.0]],[[-3108.0,2723.0],[-3106.02,2730.0],[-3105.02,2723.0]],[[-3107.03,2737.0],[-3108.0,2730.0],[-3108.0,2737.0]],[[-3108.0,2730.0],[-3107.03,2737.0],[-3106.02,2730.0]],[[-3107.03,2737.0],[-3108.0,2737.0],[-3108.0,2743.79]],[[-3096.99,2667.0],[-3101.0,2664.57],[-3101.0,2667.0]],[[-3101.0,2664.57],[-3096.99,2667.0],[-3096.71,2665.06]],[[-3097.99,2674.0],[-3101.0,2667.0],[-3101.0,2674.0]],[[-3101.0,2667.0],[-3097.99,2674.0],[-3096.99,2667.0]],[[-3099.0,2681.0],[-3101.0,2674.0],[-3101.0,2681.0]],[[-3101.0,2674.0],[-3099.0,2681.0],[-3097.99,2674.0]],[[-3100.0,2688.0],[-3101.0,2681.0],[-3101.0,2688.0]],[[-3101.0,2681.0],[-3100.0,2688.0],[-3099.0,2681.0]],[[-3100.0,2688.0],[-3101.0,2688.0],[-3101.0,2694.97]]]
