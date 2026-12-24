// Fiscalía General de la Nación (Diagonal 22B # 52-01) y Embajada de Estados Unidos
// (Carrera 45 # 24B-27). Exteriores vistos desde la calle: cada cuerpo ocupa su huella
// catastral y conserva su colisión. Los cerramientos van por datos en
// source/predios/cerramientos/fiscalia.json y embajada.json.
const huellas={
 '-10_24':{2214848004:'bunker',2214848005:'acceso'},
 '-11_24':{2214462981:'anexo',2214462982:'cupula'},
 '-11_25':{2214467076:'torre'},
 '-9_24':{2215233024:'servicio',2215233025:'servicio'},
 '-8_24':{2215622144:'embajada',2215622145:'pabellon',2215622146:'garita',2215622147:'patio'},
 '-8_25':{2215626293:'bodega',2215626294:'bodega',2215626295:'galpon'}
}
export const sustituye=(id,sector)=>Object.hasOwn(huellas[sector]??{},id)
export const celdasFiscaliaEmbajada=[...Object.keys(huellas),'-10_25','-9_25']
const celdaDe=([x,z])=>Math.floor((x+128)/256)+'_'+Math.floor((z+243)/256)

const area=q=>q.reduce((s,a,i)=>{const b=q[(i+1)%q.length];return s+a[0]*b[1]-b[0]*a[1]},0)
function eje(a,b){
 const l=Math.hypot(b[0]-a[0],b[1]-a[1])
 return {a,l,dx:(b[0]-a[0])/l,dz:(b[1]-a[1])/l}
}
// u recorre el lado y v>0 sale del cuerpo.
const p=(e,u,v=0)=>[e.a[0]+e.dx*u+e.dz*v,e.a[1]+e.dz*u-e.dx*v]
const lados=q=>(area(q)>0?q:[...q].reverse()).map((a,i,r)=>eje(a,r[(i+1)%r.length])).filter(e=>e.l>.05)

// Paleta de las fotos de calle (2012-2025): concreto gris en la Fiscalía y pañete claro en la Embajada.
const concreto='#bdbab1',piedra='#8f9389',placa='#8b8a84',vidrio='#4f8583',oscuro='#30383a',metal='#4b545a'
const blanco='#dcdad2',azotea='#aaa79f',marco='#34383a',verde='#3c5a35'

function util(b,h,T){
 const pos=([x,z],y)=>[x,y-h(x,z),z]
 function plano(q,cota,c,m='solid'){
  for(const ids of T.ShapeUtils.triangulateShape(q.map(([x,z])=>new T.Vector2(x,z)),[])){
   const t=ids.map(i=>q[i]);if(area(t)>0)t.reverse()
   b.face(m,t.map(r=>pos(r,cota(r))),c,t.flatMap(([x,z])=>[x*.25,z*.25]))
  }
 }
 function franja(e,u,w,y,al,v,c,m='solid',uv){
  if(w<.02||al<.02)return
  const A=p(e,u,v),B=p(e,u+w,v)
  b.face(m,[pos(B,y),pos(A,y),pos(A,y+al),pos(B,y+al)],c,uv??[(u+w)*.3,y*.3,u*.3,y*.3,u*.3,(y+al)*.3,(u+w)*.3,(y+al)*.3])
 }
 function caja(e,u,w,y,al,v0,v1,c,m='solid'){
  const [x,z]=p(e,u+w/2,(v0+v1)/2)
  b.box(m,c,x,y+al/2-h(x,z),z,w,al,Math.abs(v1-v0),Math.atan2(e.dz,e.dx))
 }
 function cuerpo(q,y0,y1,c,techo,m='solid'){
  for(const e of lados(q)){
   const N=Math.ceil(e.l/12)
   for(let i=0;i<N;i++)franja(e,e.l*i/N,e.l/N,y0,y1-y0,0,c,m)
  }
  plano(q,()=>y1,techo)
 }
 return {b,h,pos,plano,franja,caja,cuerpo}
}
const base=(k,q)=>Math.min(...q.map(r=>k.h(...r)))

// Filas de ventanas de un lado. De lejos queda una banda por piso.
function vanos(k,e,y,{pisos,alto,paso=3.4,ancho=2.2,al=1.7,antepecho=1.3,desde=0,margen=1.2,vidrio:tono=vidrio,marco:borde=marco,pares=false},n){
 const util=e.l-2*margen
 if(util<ancho)return
 const N=Math.max(1,Math.floor(util/paso)),m=util/N
 for(let i=desde;i<pisos;i++){
  const v=y+i*alto+antepecho
  if(n===0){k.franja(e,margen,util,v,al,.04,tono);continue}
  for(let j=0;j<N;j++){
   const u=margen+j*m+(m-ancho)/2
   if(n===2){
    k.caja(e,u-.1,ancho+.2,v-.14,.14,-.02,.16,borde)
    k.franja(e,u-.08,ancho+.16,v,al+.1,.03,borde)
   }
   k.franja(e,u,ancho,v,al,.05,tono,'glass')
   if(n===2)k.caja(e,u+ancho/2-(pares?.1:.03),pares?.2:.06,v,al,.02,.1,borde)
  }
 }
}

// Letras de trazo para el rótulo de la fachada: no necesitan textura propia.
const trazos={
 F:[[0,0,0,1],[0,1,.62,1],[0,.54,.5,.54]],I:[[.1,0,.1,1]],
 S:[[0,.08,.6,.08],[.6,.08,.6,.52],[0,.52,.6,.52],[0,.52,0,.94],[0,.94,.6,.94]],
 C:[[0,0,0,1],[0,.94,.6,.94],[0,.06,.6,.06]],A:[[0,0,.33,1],[.33,1,.66,0],[.14,.34,.52,.34]],
 L:[[0,0,0,1],[0,.06,.55,.06]],'Í':[[.1,0,.1,1],[.06,1.12,.24,1.32]]
}
const avance={I:.42,'Í':.42}
function letras(k,e,texto,u0,y,al,v,c){
 // Visto desde afuera, el texto corre en sentido contrario al lado.
 let s=0
 for(const l of texto){
  for(const [x0,y0,x1,y1] of trazos[l]??[]){
   const dx=x1-x0,dy=y1-y0,L=Math.hypot(dx,dy),g=.075,ex=dx/L*g,ey=dy/L*g,nx=-dy/L*g,ny=dx/L*g
   const q=[[x0-ex+nx,y0-ey+ny],[x0-ex-nx,y0-ey-ny],[x1+ex-nx,y1+ey-ny],[x1+ex+nx,y1+ey+ny]]
   k.b.face('solid',q.map(([a,b])=>k.pos(p(e,u0-(s+a)*al,v),y+b*al)),c,[0,0,1,0,1,1,0,1])
  }
  s+=avance[l]??.86
 }
 return s*al
}

// ── Fiscalía ────────────────────────────────────────────────────────────────
// Bloques sobre la plataforma: rectángulos dentro de la huella 2214848004.
export const bloqueNorte=[[-2727.7,6102.6],[-2643.7,6100.4],[-2643,6124.2],[-2727.6,6126.3]]
export const bloqueSur=[[-2699,6204.5],[-2690.6,6190.1],[-2632,6223.2],[-2640,6237]]
const alturaPlataforma=2.9
function remate(k,q,y,c,n){
 for(const e of lados(q)){
  k.franja(e,-.05,e.l+.1,y-1.1,1.5,.12,c,'cement')
  if(n)k.caja(e,0,e.l,y+.3,.12,-.35,.2,placa)
 }
}
function* bunker(k,q,n){
 const y=base(k,q),plaza=y+alturaPlataforma
 // Plataforma con muro de contención; la plazoleta alta queda en su cubierta.
 k.cuerpo(q,y-.5,plaza,concreto,'#b9b3a6','cement')
 yield
 if(n)for(const e of lados(q))if(e.l>4){
  k.caja(e,0,e.l,plaza,.95,-.3,0,concreto,'cement')
 }
 // Bloque principal: cuatro pisos, ventanas verdeazules hundidas entre un marco macizo.
 const alto=16.2,A=bloqueNorte
 k.cuerpo(A,plaza-.1,plaza+alto,concreto,'#e4e3dd','cement')
 remate(k,A,plaza+alto,concreto,n)
 for(const e of lados(A)){
  const corto=e.l<40
  vanos(k,e,plaza,{pisos:4,alto:3.55,paso:corto?2.6:3,ancho:2.1,al:1.55,antepecho:1.25,margen:corto?3.6:4.4},n)
  if(!n)continue
  // Marcos laterales y antepechos salientes.
  for(const u of [0,e.l-3])k.caja(e,u,3,plaza,alto-.9,-.05,.5,concreto,'cement')
  for(let i=1;i<4;i++)k.caja(e,3,e.l-6,plaza+i*3.55+.2,.55,-.05,.22,i===2?placa:concreto,'cement')
  yield
 }
 // Lucernarios de la cubierta.
 const eje0=lados(A).find(e=>e.l>40)
 for(const u of [9,eje0.l-21])k.caja(eje0,u,12,plaza+alto,1.1,-17,-6,'#46575c')
 if(n)for(let u=26;u<eje0.l-26;u+=3.2)k.caja(eje0,u,1.5,plaza+alto,.7,-17,-6,'#f0efe9')
 // Rótulo en el costado que mira a la plaza de la Avenida La Esperanza.
 const oriente=lados(A).find(e=>e.l<40&&e.dz>.9)??lados(A).filter(e=>e.l<40).sort((a,b)=>b.a[0]-a.a[0])[0]
 const yr=plaza+alto-2.35,ancho=letras(k,oriente,'FISCALÍA',11.2,yr,1.35,.6,'#eef0ee')
 k.caja(oriente,8.3-ancho+1,ancho+3.2,yr-.4,.1,.1,.58,'#eef0ee')
 k.caja(oriente,11.7,1.5,yr-.1,1.5,.5,.6,'#eef0ee')
 k.franja(oriente,12.32,.26,yr+.1,1.1,.62,'#26343f')
 for(const d of [.25,.62])k.franja(oriente,12.02,.86,yr+d,.2,.63,'#26343f')
 yield
 // Bloque sur, claro y alargado, con cuatro filas de ventanas cuadradas.
 const S=bloqueSur,hs=11.6
 k.cuerpo(S,plaza-.1,plaza+hs,'#bdbab2','#eceae4','cement')
 remate(k,S,plaza+hs,'#c4c1b9',n)
 for(const e of lados(S)){
  vanos(k,e,plaza,{pisos:3,alto:3.5,paso:3.1,ancho:2,al:1.7,antepecho:1.05,margen:1.6},n)
  yield
 }
 // Pérgola y cuarto alto del extremo norte del bloque.
 const largo=lados(S).filter(e=>e.l>40)[0]
 if(largo){
  const u=largo.dx>0?4:largo.l-14
  k.caja(largo,u,10,plaza+hs,2.8,-13,-4,concreto,'cement')
  k.caja(largo,u-.6,11.2,plaza+hs+3.3,.25,-13.6,-3.4,placa)
 }
 // Pavimento claro y jardineras de la plazoleta alta.
 for(const [x,z] of [[-2694,6148],[-2682,6158],[-2672,6140],[-2690,6136]]){
  const e=eje([x-2.6,z],[x+2.6,z])
  k.caja(e,0,5.2,plaza,.5,-1.2,1.2,placa,'cement')
  if(n)k.caja(e,.2,4.8,plaza+.5,.55,-1,1,verde)
 }
 yield
}
// Portería sobre la plaza: contrafuertes inclinados y marquesina de vidrio verde.
function* acceso(k,q,n){
 const y=base(k,q),e0=lados(q).filter(e=>e.l>8).sort((a,b)=>p(b,b.l/2)[0]-p(a,a.l/2)[0])[0]
 k.cuerpo(q,y-.4,y+8.4,piedra,'#9d9b93','cement')
 yield
 const e=e0,w=e.l,N=Math.max(3,Math.round(w/4)),m=w/N
 k.franja(e,.2,w-.4,y+.15,4.1,.04,oscuro)
 k.franja(e,.4,w-.8,y+4.5,2.7,.05,vidrio,'glass')
 for(let i=0;i<=N;i++)k.caja(e,Math.min(w-.7,Math.max(0,i*m-.35)),.7,y-.4,8.9,-.1,1.1,piedra,'cement')
 k.caja(e,-.4,w+.8,y+4.25,.14,-.1,3.4,'#6f9c93','steel')
 if(n){
  for(let i=0;i<N;i++){
   k.caja(e,i*m+.5,m-1,y+.2,2.6,-.02,.1,metal,'steel')
   k.caja(e,i*m+m/2-.03,.06,y+.2,2.6,.08,.15,'#c5c9c5','steel')
  }
  k.caja(e,-.5,w+1,y+8.4,.35,-.6,.3,placa)
 }
 yield
}
// Edificio de la cúpula: cubierta terracota y volumen cilíndrico al noroccidente.
export const cilindro=[-2761,6137.5,8.6]
function* cupula(k,q,n){
 const y=base(k,q),alto=12.6,[cx,cz,r]=cilindro
 k.cuerpo(q,y-.5,y+alto,concreto,'#b0735a','cement')
 for(const e of lados(q)){
  if(e.l>9)vanos(k,e,y,{pisos:3,alto:3.9,paso:3.2,ancho:2.1,al:1.8,antepecho:1.2},n)
  else if(e.l>3&&n)k.franja(e,.6,e.l-1.2,y+1.2,alto-3,.04,vidrio,'glass')
 }
 yield
 const N=n===2?24:n?16:10,anillo=Array.from({length:N},(_,i)=>{const a=i*2*Math.PI/N;return [cx+r*Math.cos(a),cz+r*Math.sin(a)]})
 const yc=y+14.2
 k.cuerpo(anillo,y-.5,yc,piedra,placa,'cement')
 for(const e of lados(anillo)){
  for(let i=0;i<3;i++)k.franja(e,0,e.l,y+1.6+i*4,1.7,.05,vidrio,'glass')
 }
 // Domo rebajado de paneles.
 for(let j=0;j<3;j++){
  const [r0,r1]=[1-j/3,1-(j+1)/3],[h0,h1]=[r0,r1].map(t=>yc+2.4*(1-t*t))
  for(let i=0;i<N;i++){
   const a=anillo[i],c=anillo[(i+1)%N],f=(q,t)=>[cx+(q[0]-cx)*t,cz+(q[1]-cz)*t]
   k.b.face('solid',[k.pos(f(c,r0),h0),k.pos(f(a,r0),h0),k.pos(f(a,r1),h1),k.pos(f(c,r1),h1)],(i+j)%2?'#8fa0a4':'#9babae',[0,0,0,1,1,1,1,0])
  }
 }
 yield
 const e=lados(q).sort((a,b)=>b.l-a.l)[0]
 if(e.l>25)for(const u of [e.l*.3,e.l*.62])k.caja(e,u-5,10,y+alto,1,-17,-7,'#43545a')
 yield
}
function* torre(k,q,n){
 const y=base(k,q),alto=17
 k.cuerpo(q,y-.5,y+3.4,concreto,placa,'cement')
 const t=[[-2726.2,6186.2],[-2706,6186.2],[-2706,6203.8],[-2726.2,6203.8]]
 k.cuerpo(t,y+3.2,y+alto,'#97958e','#5a5d5c','cement')
 yield
 for(const e of lados(t)){
  vanos(k,e,y+3.4,{pisos:4,alto:3.3,paso:2.6,ancho:2.1,al:1.7,antepecho:.9,margen:1.4},n)
  k.caja(e,-.2,e.l+.4,y+alto,.7,-.3,.3,placa,'cement')
 }
 yield
}
function* anexo(k,q,n){
 const y=base(k,q),alto=15
 k.cuerpo(q,y-.5,y+alto,'#b7b3a9','#d8d5cc','cement')
 yield
 for(const e of lados(q)){
  if(e.l>5)vanos(k,e,y,{pisos:4,alto:3.65,paso:4.2,ancho:3.1,al:1.6,antepecho:1.2},n)
  k.franja(e,0,e.l,y+alto-.7,.85,.08,concreto,'cement')
  if(e.l>40&&n)for(let u=0;u<=e.l-.8;u+=12.6)k.caja(e,u,.8,y-.4,alto+.3,-.1,.5,concreto,'cement')
  yield
 }
}

// ── Embajada ────────────────────────────────────────────────────────────────
const claras={vidrio:'#6e7d79',marco:'#3a3c3b',pares:true}
function* pabellones(k,q,n,tipo){
 const y=base(k,q)
 const [pisos,alto,total,muro,techo]={
  embajada:[3,4.5,14.6,blanco,azotea],patio:[3,3.9,12.4,blanco,'#8f908c'],bodega:[2,4.6,10.2,'#dedcd5','#e9e8e2'],
  galpon:[1,6.4,7.4,'#cfd2cd','#78b3ab'],pabellon:[1,4,4.6,blanco,'#c6c3ba'],garita:[1,3.2,3.7,blanco,'#c6c3ba'],
  servicio:[1,4.4,5.2,blanco,'#4a4b49']}[tipo]
 k.cuerpo(q,y-.5,y+total,muro,techo)
 yield
 for(const e of lados(q)){
  k.franja(e,-.04,e.l+.08,y+total-.35,.5,.1,tipo==='galpon'?'#6aa59d':'#c9c6bc')
  if(e.l<4)continue
  if(tipo==='galpon'){if(n)for(let u=0;u<e.l-.3;u+=6)k.caja(e,u,.3,y-.3,total,-.05,.2,'#aeb3ae','steel')}
  else if(tipo==='bodega')vanos(k,e,y,{pisos,alto,desde:1,paso:5,ancho:2.4,al:1.5,antepecho:1.4,...claras},n)
  else vanos(k,e,y,{pisos,alto,paso:4.6,ancho:2.7,al:total<6?1.3:2,antepecho:1.3,...claras},n)
  yield
 }
 if(tipo==='galpon'&&n){
  const e=lados(q).sort((a,b)=>b.l-a.l)[0]
  for(let u=2;u<e.l-1;u+=3.2)k.caja(e,u,.9,y+total,.12,-12,-2,'#a9d0ca')
 }
 if(tipo==='embajada'){
  // Cuartos de máquinas genéricos, retirados del borde.
  for(const [x,z,w,d] of [[-2150,6072,14,7],[-2190,6120,9,8],[-2075,6112,16,9]]){
   const e=eje([x-w*.43,z-w*.25],[x+w*.43,z+w*.25])
   k.caja(e,0,w,y+total,2.1,-d/2,d/2,'#c2c0b8')
  }
 }
 yield
}

// ── Suelos y mobiliario ─────────────────────────────────────────────────────
export const plazaFiscalia=[[-2602,6101.5],[-2577,6101.5],[-2561,6111],[-2553,6122.5],[-2566,6142],[-2594,6137.6],[-2609,6138.7],[-2609.4,6121]]
const suelos=[
 // Parqueaderos y franja verde entre la reja y el muro, calcados de la aérea.
 ['road','#c2c2c4',[[-2640.5,6154.8],[-2582,6151.5],[-2574.5,6163],[-2617,6214],[-2638.4,6199.8]]],
 ['road','#c2c2c4',[[-2780.6,6198.4],[-2738.7,6194.4],[-2729,6205],[-2703.6,6209],[-2709.6,6221.1],[-2781.3,6214.1]]],
 ['road','#c2c2c4',[[-2136,6014],[-2002.3,6030.8],[-1987.2,6045.5],[-2019.3,6099.4],[-2092.5,6062.4]]],
 ['road','#c2c2c4',[[-2208.3,6189.2],[-2191.9,6188.3],[-2119.9,6248.3],[-2128.8,6256.6],[-2203.6,6209.2]]],
 ['road','#c2c2c4',[[-2063.7,6295.9],[-1986,6163],[-1978,6168.5],[-2050.2,6303.9]]],
 ['grass','#ffffff',[[-2051.3,6310],[-2156.5,6250.6],[-2206,6219.4],[-2264,6153.6],[-2254.2,6152.8],[-2215.3,6198.2],[-2202.7,6212.9],[-2124.4,6263.1],[-2065.2,6301.1]]],
 ['pavers','#c4bdb4',plazaFiscalia]
]
function recorta(q,eje,limite,signo){
 const r=[]
 q.forEach((a,i)=>{
  const b=q[(i+1)%q.length],da=signo*(a[eje]-limite),db=signo*(b[eje]-limite)
  if(da>=0)r.push(a)
  if(da*db<0){const t=da/(da-db);r.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t])}
 })
 return r
}
// El suelo se parte en la cuadrícula de la celda para seguir el relieve.
// Va 20 cm arriba: el pavimento general del juego ya sobresale del relieve.
function* suelo(k,celda,m,c,q,sube,n){
 const [i,j]=celda.split('_').map(Number),x0=i*256-128,z0=j*256-243,paso=n===2?4:n?8:16
 const X=q.map(a=>a[0]),Z=q.map(a=>a[1])
 for(let x=x0;x<x0+256;x+=paso){
  if(x>Math.max(...X)||x+paso<Math.min(...X))continue
  const tira=recorta(recorta(q,0,x,1),0,x+paso,-1)
  if(tira.length<3)continue
  for(let z=z0;z<z0+256;z+=paso){
   if(z>Math.max(...Z)||z+paso<Math.min(...Z))continue
   const r=recorta(recorta(tira,1,z,1),1,z+paso,-1)
   if(r.length>2&&Math.abs(area(r))>.05)k.plano(r,s=>k.h(...s)+sube,c,m)
  }
  yield
 }
}
// Marco de la entrada por la Carrera 45: u a lo largo de la puerta, v<0 hacia la calle.
const puerta=eje([-1954.21,6155.93],[-1940.25,6132.31])
export const materas=[9.6,13.2,16.8,20.4].map(u=>p(puerta,u,-3.2))
export const bolardosEmbajada=[9,11,13,15,17,19,21].map(u=>p(puerta,u,-5.4))
export const dados=[[-2603,6103.6],[-2597,6103.2],[-2591,6103],[-2585,6102.8],[-2579,6102.8]]
export const mastiles=[[-2592,6134.5],[-2588.5,6134.8],[-2585,6135.1]]
const mastilEmbajada=[-2204.5,6113.5]
export const columnasCarpa=[[-1963.6,6141.6],[-1955,6146.6],[-1959.8,6153.6],[-1968.4,6148.6]].map(([x,z],i)=>i<2?[x+1.9,z-3.2]:[x-.2,z+.4])
function bandera(k,q,alto,colores,n){
 const y=k.h(...q)
 k.b.rod('steel','#c8cbca',k.pos(q,y),k.pos(q,y+alto),.07,.05,6)
 if(!n)return
 const e=eje(q,[q[0]+2.4,q[1]+1]),al=1.7
 let v=y+alto-.15
 for(const [f,c] of colores){
  v-=al*f
  k.caja(e,.05,2.6,v,al*f,-.012,.012,c)
 }
}
const colombia=[[.5,'#f2c61d'],[.25,'#20408f'],[.25,'#c22a30']]
const barras=Array.from({length:7},(_,i)=>[1/7,i%2?'#eeeeea':'#b3283a'])
function* mobiliario(k,celda,n){
 const aqui=q=>celdaDe(q)===celda
 if(n)for(const [i,q] of materas.entries())if(aqui(q)){
  const y=k.h(...q),e=eje(q,[q[0]+puerta.dx,q[1]+puerta.dz])
  k.caja(e,-1.5,3,y,.95,-.65,.65,'#b5b3ab','cement')
  // Arbustos podados en bola sobre las materas de concreto.
  const r=i%2?.95:.6,cy=y+.85+r,L=n===2?10:6,M=n===2?6:4
  const s=(j,g)=>{const a=j*2*Math.PI/L,f=-Math.PI/2+g*Math.PI/M;return k.pos([q[0]+r*Math.cos(f)*Math.cos(a),q[1]+r*Math.cos(f)*Math.sin(a)],cy+r*Math.sin(f))}
  for(let j=0;j<L;j++)for(let g=0;g<M;g++)k.b.face('solid',g?[s(j+1,g),s(j,g),s(j,g+1),s(j+1,g+1)]:[s(j,g),s(j,g+1),s(j+1,g+1),s(j+1,g)],g*2<M?verde:'#48693b',[0,0,0,1,1,1,1,0])
 }
 if(n)for(const q of bolardosEmbajada)if(aqui(q)){
  const y=k.h(...q);k.b.rod('solid','#2f5a45',k.pos(q,y),k.pos(q,y+.95),.13,.13,6)
 }
 if(n)for(const q of dados)if(aqui(q)){const y=k.h(...q);k.b.box('cement',concreto,q[0],y+.3-k.h(...q),q[1],.6,.6,.6,.1)}
 for(const q of mastiles)if(aqui(q))bandera(k,q,9,colombia,n)
 if(aqui(mastilEmbajada)){
  bandera(k,mastilEmbajada,15,barras,n)
  if(n){const q=mastilEmbajada,y=k.h(...q)+15-.15-.98,e=eje(q,[q[0]+2.4,q[1]+1]);k.caja(e,.04,1.1,y,.98,-.02,.02,'#26365f')}
 }
 yield
 // Losas claras en damero de la plaza de la Fiscalía.
 if(n&&celda==='-10_24')for(let i=0;i<7;i++)for(let j=0;j<5;j++){
  const x=-2606+i*7.4,z=6105+j*7.4,q=[[x,z],[x+3.4,z],[x+3.4,z+1.8],[x,z+1.8]]
  if(q.every(a=>dentro(a,plazaFiscalia)))k.plano(q,s=>k.h(...s)+.225,(i+j)%2?'#d8d8d4':'#c3c8c9','paving')
 }
 yield
 // Cubierta de lona del control vehicular de la Carrera 45.
 const c=columnasCarpa.reduce((s,q)=>[s[0]+q[0]/4,s[1]+q[1]/4],[0,0])
 if(aqui(c)){
  const y=Math.max(...columnasCarpa.map(q=>k.h(...q)))
  for(const q of columnasCarpa)k.b.rod('steel',metal,k.pos(q,k.h(...q)),k.pos(q,y+4.3),.09,.09,6)
  const alero=columnasCarpa.map(q=>[c[0]+(q[0]-c[0])*1.12,c[1]+(q[1]-c[1])*1.12])
  for(const e of lados(alero)){
   const a=p(e,0),d=p(e,e.l)
   k.franja(e,0,e.l,y+4.1,.4,0,'#2f3a35')
   const f=[k.pos(d,y+4.5),k.pos(a,y+4.5),k.pos(c,y+5.6)]
   k.b.face('solid',f,'#36433d',[0,0,1,0,.5,1]);k.b.face('solid',[...f].reverse(),'#2a332f',[0,0,1,0,.5,1])
  }
 }
}
function dentro([x,z],q){
 let d=false
 for(let i=0,j=q.length-1;i<q.length;j=i++){
  const [a,b]=q[i],[c,e]=q[j]
  if((b>z)!==(e>z)&&x<(c-a)*(z-b)/(e-b)+a)d=!d
 }
 return d
}

export function* dibujar(b,t,n,d,altura,T){
 if(!celdasFiscaliaEmbajada.includes(t.id))return
 const k=util(b,altura,T),formas={bunker,acceso,cupula,torre,anexo}
 for(const [id,,,q] of d[1]){
  const tipo=huellas[t.id]?.[id]
  if(tipo)yield* (formas[tipo]??pabellones)(k,q,n,tipo)
 }
 for(const [m,c,q] of suelos)yield* suelo(k,t.id,m,c,q,n===2?.2:.24,n)
 yield* mobiliario(k,t.id,n)
}

// Colisión de lo añadido fuera de las huellas catastrales.
export function murosInstitucionales(id,rect){
 const pon=(q,w,l=w,a=0)=>{if(celdaDe(q)===id)rect(...q,w,l,a)}
 for(const q of materas)pon(q,3,1.3,Math.atan2(puerta.dz,puerta.dx))
 for(const q of bolardosEmbajada)pon(q,.26)
 for(const q of dados)pon(q,.6,.6,.1)
 for(const q of [...mastiles,mastilEmbajada])pon(q,.2)
 for(const q of columnasCarpa)pon(q,.2)
 const [x,z,r]=cilindro
 for(const a of [0,Math.PI/4])pon([x,z],r*1.6,r*1.6,a)
}
// Despeja los árboles censados que caen sobre lo que ahora está construido.
export function arboladoOnce(id,d){
 if(!celdasFiscaliaEmbajada.includes(id))return
 const libres=[...materas,...mastiles,...columnasCarpa]
 d[3]=d[3].filter(a=>!libres.some(q=>Math.hypot(a[0]-q[0],a[1]-q[1])<2)&&Math.hypot(a[0]-cilindro[0],a[1]-cilindro[1])>cilindro[2]+1)
}
