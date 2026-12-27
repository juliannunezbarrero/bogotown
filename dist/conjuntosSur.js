// Conjuntos residenciales del sur: Punta del Este (Calle 13 Sur # 14-61 Este, San Cristóbal) y Plazuela de las
// Américas II etapa (Calle 22 Sur # 69-59). Plantas de los predios del Catastro; las fachadas son propias, mirando
// fotos. Los predios siguen en el índice físico: sólo cambia lo que se dibuja.
const {hypot,min,max,floor}=Math

// Cada bloque: celda, predio y planta en metros.
export const PUNTA=[
  ['12_46',2221782555,[[3113.1,11745.5],[3116.5,11743.5],[3133.9,11734.8],[3135.2,11737.5],[3136.3,11737.0],[3140.7,11745.4],[3139.5,11745.9],[3141.0,11748.6],[3120.2,11759.3],[3118.9,11756.6],[3117.7,11757.2],[3113.4,11748.8],[3114.5,11748.2]]],
  ['12_46',2221782556,[[3089.6,11757.6],[3093.0,11755.6],[3110.4,11746.9],[3111.7,11749.6],[3112.9,11749.0],[3117.2,11757.5],[3116.0,11758.0],[3117.5,11760.7],[3096.7,11771.4],[3095.4,11768.7],[3094.2,11769.3],[3089.9,11760.9],[3091.0,11760.3]]],
  ['12_46',2221782557,[[3065.2,11769.7],[3063.8,11769.4],[3066.2,11754.6],[3088.2,11758.2],[3093.0,11767.5],[3063.1,11782.8]]],
  ['12_46',2221782558,[[3075.9,11779.1],[3078.6,11777.8],[3078.1,11776.6],[3086.5,11772.3],[3087.0,11773.5],[3089.7,11772.0],[3100.4,11792.8],[3097.7,11794.1],[3098.3,11795.3],[3089.9,11799.6],[3089.3,11798.5],[3086.6,11799.9]]],
  ['12_46',2221782560,[[3142.3,11768.7],[3145.1,11767.3],[3144.5,11766.2],[3152.9,11761.8],[3153.5,11763.0],[3156.2,11761.5],[3166.9,11782.3],[3164.1,11783.7],[3164.7,11784.8],[3156.3,11789.1],[3155.7,11788.0],[3153.0,11789.4]]],
  ['12_47',2221786777,[[3113.6,11783.5],[3116.2,11782.1],[3115.6,11781.0],[3124.2,11776.6],[3124.8,11777.6],[3127.4,11776.3],[3138.1,11797.1],[3135.4,11798.5],[3136.0,11799.6],[3127.5,11803.9],[3127.0,11802.8],[3124.3,11804.2]]],
  ['12_47',2221786778,[[3098.8,11820.6],[3102.1,11818.6],[3119.5,11809.9],[3120.9,11812.6],[3122.0,11812.0],[3126.3,11820.4],[3125.2,11821.0],[3126.6,11823.7],[3105.9,11834.4],[3104.5,11831.6],[3103.4,11832.2],[3099.1,11823.8],[3100.2,11823.2]]],
  ['12_47',2221786779,[[3157.2,11790.8],[3156.6,11789.7],[3165.0,11785.3],[3165.6,11786.5],[3168.3,11785.0],[3178.9,11805.8],[3176.2,11807.1],[3176.8,11808.3],[3168.4,11812.6],[3167.8,11811.5],[3165.1,11812.9],[3156.0,11795.7],[3154.4,11792.1]]],
  ['12_47',2221786780,[[3166.5,11815.6],[3169.3,11814.3],[3168.7,11813.1],[3177.1,11808.8],[3177.7,11810.0],[3180.3,11808.5],[3191.0,11829.3],[3188.3,11830.6],[3188.9,11831.8],[3180.5,11836.1],[3179.9,11835.0],[3177.2,11836.4]]],
  ['12_47',2221786781,[[3136.8,11828.6],[3139.6,11827.3],[3139.0,11826.1],[3147.4,11821.8],[3148.0,11823.0],[3150.7,11821.5],[3161.4,11842.3],[3158.6,11843.6],[3159.2,11844.8],[3150.8,11849.1],[3150.2,11848.0],[3147.5,11849.4]]]
]
export const PLAZUELA=[
  ['-18_40',2211346006,[[-4632.7,10164.4],[-4633.5,10165.5],[-4626.8,10170.0],[-4626.0,10168.8],[-4623.3,10170.6],[-4620.9,10172.8],[-4621.5,10173.7],[-4616.8,10176.8],[-4616.3,10175.9],[-4613.1,10177.5],[-4608.1,10180.8],[-4605.7,10183.0],[-4606.3,10183.8],[-4601.6,10186.9],[-4601.0,10186.1],[-4597.9,10187.6],[-4590.5,10193.1],[-4591.0,10194.0],[-4586.4,10197.1],[-4585.8,10196.2],[-4582.6,10197.8],[-4578.1,10200.8],[-4582.2,10207.0],[-4587.7,10203.2],[-4590.0,10206.6],[-4584.4,10210.3],[-4588.5,10216.4],[-4595.7,10211.0],[-4595.1,10210.2],[-4599.8,10207.1],[-4600.4,10207.9],[-4603.3,10206.6],[-4608.3,10203.2],[-4610.9,10200.9],[-4610.4,10200.0],[-4615.0,10196.9],[-4615.6,10197.8],[-4618.5,10196.4],[-4623.5,10193.1],[-4626.1,10190.7],[-4625.6,10189.9],[-4630.2,10186.8],[-4630.8,10187.6],[-4636.5,10184.4],[-4632.4,10178.3],[-4626.8,10182.0],[-4624.6,10178.7],[-4642.4,10166.8],[-4644.6,10170.1],[-4639.0,10173.8],[-4643.1,10180.0],[-4650.3,10174.6],[-4649.8,10173.8],[-4654.4,10170.6],[-4655.0,10171.5],[-4657.9,10170.1],[-4665.6,10164.4],[-4665.0,10163.6],[-4669.7,10160.5],[-4670.2,10161.3],[-4673.1,10160.0],[-4678.1,10156.6],[-4680.8,10154.3],[-4680.2,10153.4],[-4684.9,10150.3],[-4685.4,10151.2],[-4691.1,10148.0],[-4687.0,10141.8],[-4681.4,10145.5],[-4679.2,10142.2],[-4684.8,10138.5],[-4680.7,10132.3],[-4675.5,10136.4],[-4676.1,10137.2],[-4671.4,10140.3],[-4670.9,10139.5],[-4667.7,10141.0],[-4662.7,10144.3],[-4660.3,10146.5],[-4660.9,10147.4],[-4656.2,10150.5],[-4655.7,10149.6],[-4647.5,10154.5],[-4645.1,10156.7],[-4645.7,10157.5],[-4641.0,10160.6],[-4640.5,10159.8]]],
  ['-18_40',2211346007,[[-4650.1,10192.2],[-4650.9,10191.6],[-4652.5,10194.0],[-4658.1,10190.3],[-4660.3,10193.7],[-4652.2,10199.0],[-4651.1,10197.4],[-4648.6,10199.0],[-4648.9,10201.3],[-4641.4,10206.2],[-4639.2,10202.9],[-4645.9,10198.5],[-4644.2,10196.1],[-4645.1,10195.5],[-4643.4,10193.0],[-4642.6,10193.6],[-4641.7,10192.3],[-4636.8,10195.7],[-4635.8,10196.9],[-4636.6,10198.2],[-4634.8,10199.4],[-4634.2,10198.5],[-4629.2,10201.9],[-4629.8,10202.7],[-4628.0,10203.9],[-4627.1,10202.7],[-4625.6,10203.1],[-4620.6,10206.4],[-4618.2,10208.6],[-4618.8,10209.4],[-4614.1,10212.6],[-4613.6,10211.7],[-4605.4,10216.6],[-4603.0,10218.8],[-4603.6,10219.6],[-4598.9,10222.7],[-4598.4,10221.9],[-4592.7,10225.1],[-4596.8,10231.2],[-4602.4,10227.5],[-4604.6,10230.8],[-4599.0,10234.5],[-4603.1,10240.7],[-4609.1,10236.1],[-4608.5,10235.3],[-4613.2,10232.2],[-4613.7,10233.0],[-4616.7,10231.7],[-4622.2,10228.0],[-4623.1,10226.7],[-4622.3,10225.5],[-4624.1,10224.3],[-4624.7,10225.1],[-4629.7,10221.8],[-4629.1,10220.9],[-4630.9,10219.7],[-4631.8,10221.0],[-4633.3,10220.6],[-4638.3,10217.2],[-4639.3,10216.0],[-4638.4,10214.7],[-4640.3,10213.5],[-4640.8,10214.3],[-4645.8,10211.0],[-4645.2,10210.2],[-4647.1,10209.0],[-4647.9,10210.2],[-4649.4,10209.8],[-4661.6,10201.7],[-4662.5,10200.4],[-4661.7,10199.2],[-4663.5,10198.0],[-4664.1,10198.8],[-4669.1,10195.5],[-4668.5,10194.6],[-4670.4,10193.4],[-4671.2,10194.7],[-4672.7,10194.3],[-4677.7,10190.9],[-4678.7,10189.7],[-4677.8,10188.4],[-4679.7,10187.2],[-4680.2,10188.0],[-4685.2,10184.7],[-4684.7,10183.9],[-4686.5,10182.7],[-4687.3,10183.9],[-4688.8,10183.5],[-4693.8,10180.2],[-4696.5,10177.8],[-4695.9,10177.0],[-4700.6,10173.9],[-4701.1,10174.7],[-4706.8,10171.5],[-4702.7,10165.4],[-4697.1,10169.1],[-4694.9,10165.7],[-4700.5,10162.0],[-4696.4,10155.9],[-4691.2,10159.9],[-4691.8,10160.7],[-4687.1,10163.8],[-4686.6,10163.0],[-4683.4,10164.5],[-4678.4,10167.9],[-4677.4,10169.1],[-4678.3,10170.4],[-4676.4,10171.6],[-4675.9,10170.7],[-4670.9,10174.1],[-4671.5,10174.9],[-4669.6,10176.1],[-4668.8,10174.9],[-4667.3,10175.3],[-4662.3,10178.6],[-4661.3,10179.9],[-4662.1,10181.1],[-4660.3,10182.3],[-4659.8,10181.5],[-4654.8,10184.8],[-4655.3,10185.7],[-4653.5,10186.9],[-4652.7,10185.6],[-4648.4,10187.9],[-4649.2,10189.1],[-4648.4,10189.7]]]
]
export const PARQUEADERO=['12_46',2221782559,[[3195.8,11733.7],[3182.3,11740.7],[3169.0,11714.9],[3170.5,11714.1],[3169.5,11712.2],[3173.6,11710.1],[3174.6,11712.0],[3198.3,11699.7],[3205.5,11713.5],[3204.6,11725.3],[3194.2,11730.6]]]
const ESTILOS=[
 {bloques:PUNTA,pisos:14,piso:2.6,muro:'#e09a7c',franja:'#d8d5ce',marco:'#2f7fae',torres:true,
  // Reja sobre muro azul, a lo largo de la Calle 13 Sur.
  reja:{a:[3142,11723.5],c:[3074,11758],base:'#2b93b8',alto:2.2,hueco:null},
  rotulo:0,calle:[-.45,-.89],junto:[3112,11744]},
 {bloques:PLAZUELA,pisos:4,piso:2.7,muro:'#d68a5c',franja:'#9a9c7e',marco:'#d9d2c0',
  // Reja sobre antepecho de ladrillo, a lo largo de la Calle 22 Sur, abierta en la portería.
  reja:{a:[-4688,10126.4],c:[-4580,10200.6],base:'#b06a48',alto:.6,hueco:[-4634.5,10163.4,8.5]},
  rotulo:1,calle:[.57,-.82],junto:[-4638,10160]}
]
const predios=new Map([...ESTILOS.flatMap(e=>e.bloques),PARQUEADERO].map(([celda,id])=>[id,celda]))
export const sustituye=(id,sector)=>predios.get(id)===sector

// Un solo material: los dos nombres, uno encima del otro.
function rotulos(T,mats){
 if(mats.rotulosConjuntos||!globalThis.document)return
 const c=document.createElement('canvas');c.width=1024;c.height=256
 const g=c.getContext('2d')
 g.textAlign='center';g.textBaseline='middle'
 const tira=(y,fondo,tinta,arriba,abajo)=>{
  g.fillStyle=fondo;g.fillRect(0,y,1024,128)
  g.fillStyle=tinta;g.font='bold 56px Georgia,serif';g.fillText(arriba,512,y+48,980)
  g.font='bold 32px Arial,sans-serif';g.fillText(abajo,512,y+100,980)
 }
 tira(0,'#1f4f86','#ffffff','PUNTA DEL ESTE','CONJUNTO RESIDENCIAL · CL. 13 SUR # 14-61 ESTE')
 tira(128,'#8a4a30','#f1d99a','PLAZUELA DE LAS AMÉRICAS','II ETAPA · CL. 22 SUR # 69-59')
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 mats.rotulosConjuntos=new T.MeshBasicMaterial({map})
}

export function* dibujar(b,t,n,d,altura,T,mats){
 for(const e of ESTILOS){
  const aqui=e.bloques.filter(([celda])=>celda===t.id)
  if(!aqui.length)continue
  rotulos(T,mats)
  for(const [,,p] of aqui)yield* bloque(b,t,n,altura,T,mats,e,p)
  // La reja va con la celda del primer bloque.
  if(n&&e.bloques[0][0]===t.id)yield* reja(b,n,altura,e.reja)
 }
 if(t.id===PARQUEADERO[0]){
  yield* parqueadero(b,n,altura,T,PARQUEADERO[2])
  chimenea(b,n,altura,3149.4,11727)
  if(n)porteria(b,altura,T,3150.3,11739.6)
 }
}

// Caja o cilindro apoyado en una cota fija.
function herramientas(b,altura,base){
 const cara=(m,c,q,uv)=>b.face(m,q.map(([x,y,z])=>[x,base+y-altura(x,z),z]),c,uv)
 // Lado de a a c, mirando hacia afuera en un contorno horario en planta.
 const lado=(a,c,y,h,co,m='solid',v=0)=>{
  const L=hypot(c[0]-a[0],c[1]-a[1])||1e-6,nx=(c[1]-a[1])/L*v,nz=(a[0]-c[0])/L*v,e=m==='ladrilloFoto'?1/3:.52
  cara(m,co,[[c[0]+nx,y,c[1]+nz],[a[0]+nx,y,a[1]+nz],[a[0]+nx,y+h,a[1]+nz],[c[0]+nx,y+h,c[1]+nz]],[L*e,y*e,0,y*e,0,(y+h)*e,L*e,(y+h)*e])
 }
 const tapa=(q,y,co)=>{
  let [a,c,f]=q.map(([x,z])=>[x,y,z])
  if((c[0]-a[0])*(f[2]-a[2])-(c[2]-a[2])*(f[0]-a[0])>0)[c,f]=[f,c]
  cara('solid',co,[a,c,f])
 }
 const anillo=(x,z,r,k,f=0)=>Array.from({length:k},(_,i)=>[x+r*Math.cos(f+i*2*Math.PI/k),z+r*Math.sin(f+i*2*Math.PI/k)])
 const horario=p=>p.reduce((s,[x,z],i)=>{const [u,w]=p[(i+p.length-1)%p.length];return s+u*z-x*w},0)>0?p:[...p].reverse()
 const prisma=(p,y,h,co,techo=co,m='solid')=>{
  const q=horario(p)
  for(let i=0;i<q.length;i++)lado(q[i],q[(i+1)%q.length],y,h,co,m)
  for(let i=1;i<q.length-1;i++)tapa([q[0],q[i],q[i+1]],y+h,techo)
 }
 return {cara,lado,tapa,anillo,horario,prisma}
}
function*reja(b,n,altura,r){
 const {a,c,hueco}=r,L=hypot(c[0]-a[0],c[1]-a[1]),tramos=floor(L/4)
 const punto=u=>[a[0]+(c[0]-a[0])*u/L,a[1]+(c[1]-a[1])*u/L]
 for(let i=0;i<tramos;i++){
  const u=i*L/tramos,p=punto(u),q=punto(u+L/tramos),m=punto(u+L/tramos/2)
  if(hueco&&hypot(m[0]-hueco[0],m[1]-hueco[1])<hueco[2])continue
  // Cada tramo sigue el terreno.
  const y0=min(altura(...p),altura(...q))
  const {lado}=herramientas(b,altura,y0)
  for(const [x,y] of[[p,q],[q,p]]){
   lado(x,y,-.4,r.alto+.4,r.base,r.base==='#b06a48'?'ladrilloFoto':'solid',.08)
   for(const h of[r.alto+.18,r.alto+1.45])lado(x,y,h,.07,'#1c1d1f','solid',.02)
  }
  if(n===2){
   const barras=floor(L/tramos/.3)
   for(let k=0;k<barras;k++){
    const s=u+(k+.5)*L/tramos/barras,v=punto(s-.025),w=punto(s+.025),gorda=!k
    for(const [x,y] of[[v,w],[w,v]])lado(x,y,r.alto,gorda?1.95:1.75,'#1c1d1f')
   }
  }
  if(i%8===7)yield
 }
}
// Cuatro niveles abiertos con antepechos azules y carros en la azotea.
function*parqueadero(b,n,altura,T,p){
 const cotas=p.map(([x,z])=>altura(x,z)),y0=max(...cotas)
 const {cara,lado,horario,anillo,prisma}=herramientas(b,altura,y0),q=horario(p),hondo=y0-min(...cotas)+1
 for(let i=0;i<q.length;i++){
  const a=q[i],c=q[(i+1)%q.length]
  lado(a,c,-hondo,hondo+12,'#25292e','solid',-.35)
  for(let k=0;k<4;k++){
   lado(a,c,k*3+(k?-.35:-hondo),k?1.35:hondo+1,'#2569b4')
   if(n===2)lado(a,c,k*3+1.55,.08,'#d9dbd6')
  }
  lado(a,c,11.65,1.2,'#2569b4')
  if(n){
   const L=hypot(c[0]-a[0],c[1]-a[1]),k=floor(L/5)
   for(let j=0;j<=k;j++){
    const f=(j+.02)/(k+.04),u=[a[0]+(c[0]-a[0])*f,a[1]+(c[1]-a[1])*f],v=[u[0]+(c[0]-a[0])/L*.35,u[1]+(c[1]-a[1])/L*.35]
    lado(u,v,0,11.7,'#cfc3a8','solid',.02)
   }
  }
 }
 for(const t of T.ShapeUtils.triangulateShape(q.map(v=>new T.Vector2(...v)),[])){
  let [a,c,f]=t.map(i=>[q[i][0],11.7,q[i][1]])
  if((c[0]-a[0])*(f[2]-a[2])-(c[2]-a[2])*(f[0]-a[0])>0)[c,f]=[f,c]
  cara('solid','#8d8f90',[a,c,f])
 }
 yield
 // Torre de la escalera en una esquina.
 prisma(anillo(p[0][0]*.9+3185*.1,p[0][1]*.9+11719*.1,2.4,4,.3),11.7,3,'#d8cdb4','#8d8f90')
 if(n<2)return
 // Carros de la azotea: caja y cabina.
 const colores=['#c5332c','#e8e8e6','#1f2328','#e2b720','#8e9298','#2c4f8f','#e8e8e6','#7c1f22']
 const [u,v]=[[.5,-.866],[.866,.5]]
 colores.forEach((c,i)=>{
  const x=3185+u[0]*(i%4*3.2-4.8)+v[0]*(i<4?-4:4),z=11719+u[1]*(i%4*3.2-4.8)+v[1]*(i<4?-4:4)
  const caja=(a,c2)=>[[1,1],[-1,1],[-1,-1],[1,-1]].map(([s,t])=>[x+u[0]*a*s+v[0]*c2*t,z+u[1]*a*s+v[1]*c2*t])
  prisma(caja(.85,2),11.95,.7,c)
  prisma(caja(.78,1),12.65,.55,'#33424c',c)
 })
}
// La chimenea de ladrillo que quedó junto a la portería.
function chimenea(b,n,altura,x,z){
 const {lado,tapa,anillo,horario}=herramientas(b,altura,altura(x,z))
 const k=n===2?14:8,tramos=n?6:2,H=33
 for(let j=0;j<tramos;j++){
  const y=j*H/tramos-(j?0:1),h=H/tramos+(j?0:1),q=horario(anillo(x,z,1.9-.75*(j+.5)/tramos,k))
  for(let i=0;i<k;i++)lado(q[i],q[(i+1)%k],y,h,'#c58a66','ladrilloFoto')
 }
 const boca=horario(anillo(x,z,1.35,k))
 for(let i=0;i<k;i++)lado(boca[i],boca[(i+1)%k],H,.9,'#3a2e29')
 for(let i=1;i<k-1;i++)tapa([boca[0],boca[i],boca[i+1]],H+.9,'#1b1716')
}
// Portería: caseta clara bajo una cubierta redonda de borde azul.
function porteria(b,altura,T,x,z){
 const {prisma,anillo}=herramientas(b,altura,altura(x,z))
 prisma(anillo(x,z,3.1,4,.3),-.6,3.8,'#d9d2bd','#8d8f90')
 prisma(anillo(x,z,2.25,4,.3),.1,2.1,'#55707c','#55707c')
 prisma(anillo(x,z,4.3,14),3.2,.22,'#2f7fae','#c9ccc9')
 prisma(anillo(x,z,3.9,14),3.42,.16,'#e4e4df','#c9ccc9')
}

function*bloque(b,t,n,altura,T,mats,e,p){
 // Todo el bloque arranca en la cota más baja de su planta; en ladera, el zócalo tapa el resto.
 const cotas=p.map(([x,z])=>altura(x,z)),base=min(...cotas),piso0=max(...cotas)
 const alto=piso0-base+e.pisos*e.piso
 const cara=(m,c,q,uv)=>b.face(m,q.map(([x,y,z])=>[x,base+y-altura(x,z),z]),c,uv)
 const giro=p.reduce((s,[x,z],i)=>{const [u,w]=p[(i+p.length-1)%p.length];return s+u*z-x*w},0)>0
 let k=0
 for(let i=0;i<p.length;i++){
  let a=p[i],c=p[(i+1)%p.length]
  if(!giro)[a,c]=[c,a]
  const L=hypot(c[0]-a[0],c[1]-a[1])
  if(L<.05)continue
  const nx=(c[1]-a[1])/L,nz=(a[0]-c[0])/L
  const P=(u,y,v=0)=>[a[0]+(c[0]-a[0])*u/L+nx*v,y,a[1]+(c[1]-a[1])*u/L+nz*v]
  const pano=(u,v,y,h,m,co,s=0)=>{
   const esc=m==='ladrilloFoto'?1/3:.52
   cara(m,co,[P(v,y,s),P(u,y,s),P(u,y+h,s),P(v,y+h,s)],[v*esc,y*esc,u*esc,y*esc,u*esc,(y+h)*esc,v*esc,(y+h)*esc])
  }
  pano(0,L,-1,alto+1,'ladrilloFoto',e.muro)
  pano(0,L,alto,.7,'solid',e.franja,.04)
  if(!n||L<2.4)continue
  const zocalo=piso0-base
  if(n===1){
   // De lejos, una franja de vidrio por piso.
   for(let j=0;j<e.pisos;j++)pano(.6,L-.6,zocalo+j*e.piso+1,1.2,'glass','#5f7b88',.04)
  }else if(e.torres){
   // Torres: ventanas sueltas y, en los muros largos, un cuerpo claro de balcones con cajones azules.
   const ancho=L>=9?min(5.2,L*.34):0,x0=(L-ancho)/2,x1=x0+ancho
   const vanos=ancho?[[0,x0],[x1,L]]:[[0,L]]
   for(const [de,a] of vanos){
    const k=max(1,floor((a-de)/2.5)),paso=(a-de)/k
    if(paso<1.7)continue
    for(let v=0;v<k;v++)for(let j=0;j<e.pisos;j++){
     const u=de+(v+.5)*paso,y=zocalo+j*e.piso+.95
     pano(u-.68,u+.68,y-.07,1.34,'solid','#e9e7e1',.05)
     pano(u-.6,u+.6,y,1.2,'glass','#5f7b88',.07)
    }
   }
   if(ancho){
    const alto2=e.pisos*e.piso
    pano(x0,x1,zocalo,alto2,'solid',e.franja,.06)
    for(let j=0;j<e.pisos;j++){
     const y=zocalo+j*e.piso
     pano(x0+.3,x1-.3,y+.55,1.75,'glass','#62808c',.09)
     pano(L/2-.06,L/2+.06,y+.55,1.75,'solid','#e9e7e1',.11)
     if(j>=7&&j%2){
      // Cajón azul que sobresale: frente, tapa, fondo y costados.
      const q=(u,h,v)=>P(u,h,v),a0=x0-.25,a1=x1+.25,h0=y+2.15,h1=h0+.85
      cara('solid',e.marco,[q(a1,h0,.95),q(a0,h0,.95),q(a0,h1,.95),q(a1,h1,.95)])
      cara('solid',e.marco,[q(a0,h1,.95),q(a0,h1,.06),q(a1,h1,.06),q(a1,h1,.95)])
      cara('solid',e.marco,[q(a0,h0,.06),q(a0,h0,.95),q(a1,h0,.95),q(a1,h0,.06)])
      cara('solid',e.marco,[q(a0,h0,.95),q(a0,h0,.06),q(a0,h1,.06),q(a0,h1,.95)])
      cara('solid',e.marco,[q(a1,h0,.06),q(a1,h0,.95),q(a1,h1,.95),q(a1,h1,.06)])
     }
    }
    // Portal azul de los primeros pisos.
    for(const u of[x0,x1])pano(u-.3,u+.3,0,zocalo+e.piso*4.3,'solid',e.marco,.3)
    pano(x0-.3,x1+.3,zocalo+e.piso*4.3,.6,'solid',e.marco,.32)
   }
  }else{
   // Plazuela: placas claras en cada piso, ventanas anchas y, alternando, cuerpos con antepecho verde.
   for(let j=1;j<=e.pisos;j++)pano(0,L,zocalo+j*e.piso-.12,.2,'solid',e.marco,.03)
   const vanos=max(1,floor(L/2.7)),ancho=L/vanos
   for(let v=0;v<vanos;v++){
    const u=(v+.5)*ancho,verde=(v+i)%2===0,m=min(verde?.75:1.05,ancho/2-.18)
    if(m<.45)continue
    for(let j=0;j<e.pisos;j++){
     const y=zocalo+j*e.piso+1
     if(verde)pano(u-m-.06,u+m+.06,y-.92,.84,'solid',e.franja,.05)
     pano(u-m-.06,u+m+.06,y-.06,1.47,'solid','#e9e7e1',.04)
     pano(u-m,u+m,y,1.35,'glass','#6d8791',.07)
     pano(u-.03,u+.03,y,1.35,'solid','#e9e7e1',.09)
     // Rejas del primer piso.
     if(!j)for(let s=-m+.25;s<m;s+=.3)pano(u+s-.02,u+s+.02,y,1.35,'solid','#1c1d1f',.12)
    }
   }
  }
  if(++k%6===0)yield
 }
 // Cubierta plana.
 for(const q of T.ShapeUtils.triangulateShape(p.map(v=>new T.Vector2(...v)),[])){
  let [a,c,f]=q.map(i=>[p[i][0],alto,p[i][1]])
  if((c[0]-a[0])*(f[2]-a[2])-(c[2]-a[2])*(f[0]-a[0])>0)[c,f]=[f,c]
  cara('solid','#8b8a84',[a,c,f])
 }
 if(n)letrero(cara,mats,e,p,giro,piso0-base)
 yield
}

// En la fachada que mira a la calle del bloque más cercano a la portería.
export function frente(e){
 let mejor=null
 for(const [,,p] of e.bloques){
  const giro=p.reduce((s,[x,z],i)=>{const [u,w]=p[(i+p.length-1)%p.length];return s+u*z-x*w},0)>0
  p.forEach((v,i)=>{
   let a=v,c=p[(i+1)%p.length]
   if(!giro)[a,c]=[c,a]
   const L=hypot(c[0]-a[0],c[1]-a[1]),nx=(c[1]-a[1])/L,nz=(a[0]-c[0])/L
   if(L<6||nx*e.calle[0]+nz*e.calle[1]<.85)return
   const d=hypot((a[0]+c[0])/2-e.junto[0],(a[1]+c[1])/2-e.junto[1])
   if(!mejor||d<mejor.d)mejor={d,p,a,c,L,nx,nz}
  })
 }
 return mejor
}
function letrero(cara,mats,e,p,giro,zocalo){
 const f=frente(e)
 if(!mats.rotulosConjuntos||f?.p!==p)return
 const {a,c,L,nx,nz}=f,ancho=min(L-.6,11),h=ancho/8
 const P=(u,y,v)=>[a[0]+(c[0]-a[0])*u/L+nx*v,y,a[1]+(c[1]-a[1])*u/L+nz*v]
 const u=(L-ancho)/2,w=u+ancho,y=zocalo+(e.torres?5.4:2.9),v1=1-e.rotulo*.5,v0=v1-.5
 cara('rotulosConjuntos',0xffffff,[P(w,y,.3),P(u,y,.3),P(u,y+h,.3),P(w,y+h,.3)],[0,v0,1,v0,1,v1,0,v1])
 if(e.torres)return
 // Portería bajo el nombre: puerta de vidrio a un lado y portón del parqueadero al otro.
 const hoja=(x0,x1,y0,h,m,c,v)=>cara(m,c,[P(x1,y0,v),P(x0,y0,v),P(x0,y0+h,v),P(x1,y0+h,v)])
 const medio=L/2
 hoja(u,w,zocalo,2.75,'solid','#4a3b33',.12)
 hoja(u+.3,medio-.3,zocalo,2.45,'glass','#6d8a96',.16)
 hoja(medio+.3,w-.3,zocalo,2.45,'solid','#1d1f22',.16)
 for(let j=1;j<6;j++)hoja(medio+.3,w-.3,zocalo+j*.4,.05,'solid','#5b5f63',.19)
}
