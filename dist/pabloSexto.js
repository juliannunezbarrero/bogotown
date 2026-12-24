// Conjunto Pablo VI (Teusaquillo), Calle 53 a Calle 59 entre la Av. Carrera 50 y la Tv. 59A.
// Primera etapa: cuatro supermanzanas de bloques de 5 pisos pintados de un color cada una (A azul,
// B rojo, C verde, D amarillo), cubierta a dos aguas y locales bajo los balcones del segundo piso.
// Segunda etapa: bloques de ladrillo a la vista con escaleras salientes. También el centro comercial
// de la Carrera 53, el templo junto a la cancha, la casa comunal y la fuente de la plaza.
// Plantas y colisiones: los predios de Catastro que ya trae la celda. Nombres de bloque: OSM.
// Prados, parqueaderos y árboles: source/predios/pabloSexto.mjs.
const primera={
 A:[2215986737,2215986738,2215986739,2215986740,2215986741,2215986742,2215597568,2215597569],
 B:[2215597573,2215597574,2215597575,2215597576,2215597577,2215597578,2215597579,2215597580,2215597581,2215597582],
 C:[2215593472,2215593473,2215593474,2215593475,2215593476,2215593477,2215593478,2215593479,2215593480],
 D:[2215982649,2215982650,2215982651,2215982652,2215982653,2215982654,2215986743,2215986744,2215593481,2215597584]
}
const color={A:'#6289ad',B:'#a43c38',C:'#61865a',D:'#eeb02f'},oscuro={A:'#4f7192',B:'#853030',C:'#4e6d49',D:'#cf9524'}
// Bloques con comercio en el primer piso: alrededor de la plaza y sobre las carreras 53 y 54.
const comercio=new Set([2215597577,2215597568,2215597582,2215597584,2215986737,2215986743,2215593478,2215593480,2215593481])
const segunda=new Set([2215593484,2215593485,2215204360,2215204361,2215204363,2215204364,2215204365,2215204366,2215204367,
 2215204368,2215204369,2215204370,2215204371,2215204374,2215204375,2215204376,2215204377,2215204378,2215208448,2215208449,
 2215208455,2215208456,2215208457,2215208458,2215208460,2215208461,2215208462,2215208463,2215208464,2215208465,2215208466,
 2215208467,2215208468,2215208471,2214819328,2214819329,2214819330,2214819331,2214823447,2214823448,2214823449,2214823450,
 2214823451,2214823452,2214823453,2214823454,2214823455,2214823456,2214823457,2214823458,2214823459,2214823460,2214823461,2214823462])
// Cuartos de servicio de la segunda etapa: un piso, aunque Catastro les ponga los del bloque.
const cuartos=new Set([2215204362,2215204372,2215204373,2215208459,2215208469,2215208470])
const carulla=2215597571,davivienda=2215597572,cajaSocial=2215597570,templo=2215597583,comunal=2215208450
const grupo=new Map(Object.entries(primera).flatMap(([g,l])=>l.map(id=>[id,g])))
const propios=new Set([...grupo.keys(),...segunda,...cuartos,carulla,davivienda,cajaSocial,templo,comunal])
export const celdasPabloSexto=['-7_17','-7_18','-8_17','-8_18','-9_17','-9_18','-10_17','-10_18']
export const sustituye=id=>propios.has(id)
// Centro y nombre de cada bloque en OSM: el nombre va pintado en las culatas.
const nombres=[[-2276.3,4450.7,'52'],[-2300.6,4402.5,'51'],[-2304.5,4437.5,'54'],[-2314.6,4530.4,'53'],[-2149.4,4482.5,'B-11'],[-2140.6,4449.8,'B-12'],[-2105.1,4432.4,'B-14'],[-2117.6,4475.6,'B-13'],[-2105.5,4302.1,'C-6'],[-2095.5,4268.2,'C-7'],[-2059,4268.8,'C-1'],[-2025.3,4278.8,'C-2'],[-2019.3,4313.5,'C-3'],[-2023.8,4355.3,'C-4'],[-2035.4,4395.3,'C-5'],[-2053.3,4439.3,'B-15'],[-2016.4,4450.2,'B-16'],[-2086.1,4483.7,'B-20'],[-2048.1,4494.4,'B-19'],[-2006.9,4488.9,'B-17-18'],[-2017.4,4543.3,'B-1'],[-2034.6,4582.3,'B-2'],[-2046.2,4531.2,'B-3'],[-2054.5,4559,'B-4'],[-2075.7,4538.2,'B-5'],[-2084.5,4571.8,'B-6'],[-2144.1,4548.9,'B-8'],[-2116.2,4557.1,'B-7'],[-2134.1,4525.3,'B-9-10'],[-1933,4484.4,'A-6'],[-1895,4496.5,'A-7'],[-1861.8,4514.9,'A-8-9'],[-1831.6,4514.3,'A-10'],[-1839.8,4545.6,'A-11'],[-1886.5,4568.5,'A-13'],[-1845.2,4579.6,'A-12'],[-1901.7,4593.1,'A-15'],[-1866.9,4609.8,'A-14'],[-1922,4535.2,'A-16'],[-1934.1,4573,'A-17'],[-1956,4441.2,'A-2'],[-1964.4,4469.1,'A-1'],[-1924.5,4434.9,'A-3'],[-1890.1,4443.2,'A-4'],[-1858.1,4459.5,'A-5'],[-2274.6,4280.6,'50'],[-2324.1,4236.4,'58'],[-2308.5,4279.7,'59'],[-2291.9,4351.6,'49'],[-2244.5,4366.2,'46'],[-2188.2,4347.2,'41'],[-2211.4,4312.2,'45'],[-2246.6,4299.7,'48'],[-2231.9,4261.1,'47'],[-2186,4281.5,'44'],[-2159.3,4302.8,'40'],[-2164.1,4251.6,'39'],[-2120.7,4258.5,'C-8'],[-2111.4,4229.1,'C-9'],[-2102.3,4196.9,'C-10'],[-2074.4,4204.5,'C-11'],[-2094.7,4169.6,'C-12'],[-2066.5,4177.6,'C-13'],[-2038.5,4196.7,'C-14-15'],[-2024.7,4241.2,'C-17'],[-2015,4209.2,'C-16'],[-1978.2,4180.7,'C-18'],[-1987,4211.1,'C-19'],[-1990.6,4247.5,'C-20'],[-1980.5,4386.8,'D-4'],[-1948.7,4395.7,'D-3'],[-1991.9,4354.6,'D-5'],[-1974.2,4317.3,'D-6'],[-1955,4278.5,'D-7'],[-1941.9,4238.5,'D-8'],[-1939.4,4198.1,'D-23'],[-1853.3,4252.3,'D-13'],[-1861.6,4295,'D-14'],[-1843.8,4327,'D-15-16'],[-1910.5,4290.5,'D-11-12'],[-1902.5,4257.7,'D-9-10'],[-1915.6,4328.4,'D-1'],[-1927.2,4365.8,'D-2'],[-1894.8,4408.7,'D-22'],[-1856.5,4420.3,'D-21'],[-1890.9,4383.3,'D-20'],[-1854.9,4394.1,'D-19'],[-1879.1,4357.9,'D-18'],[-1851.3,4365.3,'D-17'],[-2197.2,4388.8,'42']]

// ------------------------------------------------------------- Geometría plana
const cruz=([x,z],[a,b],[c,d])=>(a-x)*(d-z)-(b-z)*(c-x)
const area=q=>q.reduce((s,v,i)=>s+cruz(q[0],v,q[(i+1)%q.length]),0)
const media=q=>q.reduce(([x,z],v)=>[x+v[0]/q.length,z+v[1]/q.length],[0,0])
const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])
function eje(a,b){const l=dist(a,b);return {a,l,dx:(b[0]-a[0])/l,dz:(b[1]-a[1])/l}}
// v positivo sale de la fachada cuando el anillo está en sentido positivo.
const p=(e,u,v=0)=>[e.a[0]+e.dx*u+e.dz*v,e.a[1]+e.dz*u-e.dx*v]
const loc=(e,[x,z])=>[(x-e.a[0])*e.dx+(z-e.a[1])*e.dz,(x-e.a[0])*e.dz-(z-e.a[1])*e.dx]
const orienta=q=>area(q)>0?q:[...q].reverse()
const lados=q=>orienta(q).map((a,i,r)=>eje(a,r[(i+1)%r.length])).filter(e=>e.l>.05)
const mayor=q=>lados(q).reduce((a,b)=>b.l>a.l?b:a)
const sector=q=>Math.floor((q[0]+128)/256)+'_'+Math.floor((q[1]+243)/256)
// Rebana la planta a lo largo del eje: en cada tramo [u0,u1], el ancho [min,max] a cada extremo.
function rebanar(q,E){
 const r=q.map(v=>loc(E,v)),us=[]
 for(const u of r.map(v=>v[0]).sort((a,b)=>a-b))if(!us.length||u-us.at(-1)>.35)us.push(u)
 const corte=u=>{
  let lo=Infinity,hi=-Infinity
  for(let i=0;i<r.length;i++){
   const [a,b]=r[i],[c,d]=r[(i+1)%r.length]
   if((a>u)===(c>u))continue
   const v=b+(d-b)*(u-a)/(c-a);lo=Math.min(lo,v);hi=Math.max(hi,v)
  }
  return [lo,hi]
 }
 return us.slice(1).map((u1,i)=>{
  const u0=us[i],w=u1-u0,[lo0,hi0]=corte(u0+w*.25),[lo1,hi1]=corte(u1-w*.25)
  return {u0,u1,w,lo:(lo0+lo1)/2,hi:(hi0+hi1)/2}
 }).filter(s=>Number.isFinite(s.lo)&&Number.isFinite(s.hi))
}
// Planta de la primera etapa: cuerpos de 12,5 m de fondo unidos por escaleras de 3 m, con las dos
// crujías corridas 1,5 m en las puntas y salientes de 1,2 m (locales) bajo los balcones.
export function planta(q){
 const E=mayor(q),cortes=rebanar(q,E),cuerpos=[],escaleras=[]
 let grupo=[],previo
 const cerrar=()=>{
  if(grupo.length){
   const gordos=grupo.filter(s=>s.hi-s.lo>9.3),total=gordos.reduce((s,g)=>s+g.w,0)
   // Línea del muro: la más adentro que se repite. Lo que sobresale es un saliente.
   const linea=(k,signo)=>{let t=0;for(const g of [...gordos].sort((a,b)=>signo*(a[k]-b[k]))){t+=g.w;if(t>total*.12)return g[k]}}
   if(total>8){
    const v1=linea('hi',1),v0=linea('lo',-1),c={v0,v1,vs:(v0+v1)/2,salientes:[]}
    for(const [s,k] of [[grupo[0],0],[grupo.at(-1),1]])if(s.hi-s.lo<=9.3){
     const alto=Math.abs(s.hi-v1)<Math.abs(s.lo-v0)
     c.vs=alto?s.lo:s.hi;(c.puntas??=[])[k]={alto,w:s.w}
    }
    const g0=grupo[0].hi-grupo[0].lo<=9.3?1:0,g1=grupo.at(-1).hi-grupo.at(-1).lo<=9.3?1:0
    c.u0=grupo[g0].u0;c.u1=grupo[grupo.length-1-g1].u1
    for(const s of gordos){
     if(s.hi-v1>.45)c.salientes.push({u0:s.u0,u1:s.u1,v:s.hi,lado:1,escalera:s.w<3.25&&s.w>2.7})
     if(v0-s.lo>.45)c.salientes.push({u0:s.u0,u1:s.u1,v:s.lo,lado:-1,escalera:s.w<3.25&&s.w>2.7})
    }
    cuerpos.push(c)
   }
  }
  grupo=[]
 }
 for(const [i,s] of cortes.entries()){
  const sig=cortes[i+1]
  const salta=(a,b)=>a&&b&&(Math.abs(a.lo-b.lo)>2&&b.hi-b.lo>9.3||Math.abs(a.hi-b.hi)>2&&b.hi-b.lo>9.3)
  if(s.w>2.6&&s.w<3.4&&previo&&sig&&(salta(s,previo)||salta(s,sig))){cerrar();escaleras.push(s);previo=undefined;continue}
  if(previo&&s.hi-s.lo>9.3&&previo.hi-previo.lo>9.3&&Math.abs(s.lo+s.hi-previo.lo-previo.hi)>4)cerrar()
  grupo.push(s);previo=s
 }
 cerrar()
 return {E,cuerpos,escaleras}
}

function util(b,h,T){
 const pos=([x,z],y)=>[x,y-h(x,z),z]
 const piso=(q,y=0)=>h(...q)+y
 function plano(q,cota,c,m='solid',s=.25){
  for(const ijk of T.ShapeUtils.triangulateShape(q.map(([x,z])=>new T.Vector2(x,z)),[])){
   const t=ijk.map(i=>q[i])
   if(area(t)>0)t.reverse()
   b.face(m,t.map(r=>pos(r,cota(r))),c,t.flatMap(([x,z])=>[x*s,z*s]))
  }
 }
 function cara(e,q,v,c,m='solid',s=.4){
  const t=area(q)>0?[...q].reverse():q
  b.face(m,t.map(([u,y])=>pos(p(e,u,v),y)),c,t.flatMap(([u,y])=>[u*s,y*s]))
 }
 function franja(e,u,w,y,alto,v,c,m,s){if(w>.015&&alto>.015)cara(e,[[u,y],[u+w,y],[u+w,y+alto],[u,y+alto]],v,c,m,s)}
 function bloque(e,u,v,y,w,d,alto,c,m='solid'){
  const [x,z]=p(e,u,v);b.box(m,c,x,y+alto/2-h(x,z),z,w,alto,d,Math.atan2(e.dz,e.dx))
 }
 function barra(a,c,ya,yb,r,col,s=r,m='solid'){b.rod(m,col,pos(a,ya),pos(c,yb),r,s,5)}
 // Cara con la normal hacia arriba, sea cual sea el orden de los puntos [x,z,y].
 function techo(pts,c,m='cement'){
  const [a,d,f]=pts,ny=(d[1]-a[1])*(f[0]-a[0])-(d[0]-a[0])*(f[1]-a[1]),q=ny<0?[...pts].reverse():pts
  b.face(m,q.map(([x,z,y])=>pos([x,z],y)),c,q.flatMap(([x,z])=>[x*.3,z*.3]))
 }
 // Muro de un lado, desde el suelo hasta una cota que puede variar entre sus extremos.
 function muro(e,y0,y1,c,m='solid',s=.4){
  const f=Math.min(piso(e.a),piso(p(e,e.l)))-.4
  cara(e,[[0,f],[e.l,f],[e.l,y1],[0,y0]],0,c,m,s)
 }
 // Ventana: marco blanco apenas salido y paños de vidrio con su semilla de interior.
 let sem=0
 function ventana(e,u,w,y,alto,n,hojas=2,v=0,marco='#e9e8e2',tono='#5e737a'){
  if(n===2)franja(e,u-.06,w+.12,y-.06,alto+.12,v+.04,marco)
  const N=n===2?hojas:1,a=w/N,r=n===2?.03:0
  for(let i=0;i<N;i++){
   const s=sem++%97,A=u+a*i+r,B=u+a*(i+1)-r,P=[[B,y+r],[A,y+r],[A,y+alto-r],[B,y+alto-r]]
   b.face('glass',P.map(([k,t])=>pos(p(e,k,v+.07),t)),tono,[s,-1024,s+1,-1024,s+1,-1023,s,-1023])
  }
 }
 return {b,pos,piso,plano,cara,franja,bloque,barra,techo,muro,ventana}
}

// Letras de trazo recto para numerar las culatas: sin lienzo ni material propio.
const arco=(x,y,rx,ry,a,b,n=7)=>Array.from({length:n+1},(_,i)=>{const t=(a+(b-a)*i/n)*Math.PI/180;return [x+rx*Math.cos(t),y+ry*Math.sin(t)]})
const letras={
 '-':[[[.1,.5],[.45,.5]]],'0':[arco(.3,.5,.3,.5,0,360,12)],'1':[[[.1,.8],[.35,1],[.35,0]]],
 '2':[[...arco(.3,.72,.28,.28,170,-30),[0,0],[.6,0]]],'3':[[...arco(.28,.75,.28,.25,160,-90,6),...arco(.28,.26,.3,.26,90,-160,6)]],
 '4':[[[.45,0],[.45,1],[0,.3],[.62,.3]]],'5':[[[.55,1],[.08,1],[.04,.56],...arco(.27,.32,.31,.32,100,-150,7)]],
 '6':[[[.5,1],[.1,.55],...arco(.3,.3,.29,.3,150,510,11)]],'7':[[[0,1],[.6,1],[.2,0]]],
 '8':[arco(.3,.75,.24,.25,0,360,10),arco(.3,.26,.3,.26,0,360,10)],'9':[[...arco(.3,.7,.29,.3,-30,330,11),[.5,.45],[.15,0]]],
 A:[[[0,0],[.35,1],[.7,0]],[[.14,.36],[.56,.36]]],B:[[[0,0],[0,1],[.3,1],...arco(.3,.76,.26,.24,90,-90,5),[0,.52]],[[.3,.52],...arco(.32,.26,.3,.26,90,-90,5),[0,0]]],
 C:[arco(.38,.5,.38,.5,50,310,10)],D:[[[0,0],[0,1],[.2,1],...arco(.2,.5,.45,.5,90,-90,8),[0,0]]],
 a:[arco(.26,.3,.24,.3,0,360,10),[[.5,.62],[.5,0]]],r:[[[.06,.62],[.06,0]],arco(.3,.36,.24,.25,170,60,4)],
 u:[[[.05,.62],[.05,.25],...arco(.27,.24,.22,.24,180,360,6),[.49,.62]]],l:[[[.1,1.05],[.1,0]]]
}
const anchoLetra=t=>t==='l'?.3:t==='r'?.5:t==='-'?.62:t==='C'?.86:.78
const largoTexto=(t,h)=>[...t].reduce((s,c)=>s+anchoLetra(c)*h,0)
// La lectura va de izquierda a derecha visto desde la calle: contra u.
function texto(k,e,t,uc,y,h,v,c,g=h*.13){
 let u=uc+largoTexto(t,h)/2
 for(const l of t){
  for(const linea of letras[l]??[])for(let i=1;i<linea.length;i++){
   const [a,b0]=linea[i-1],[d,f]=linea[i],x0=u-a*h,y0=y+b0*h,x1=u-d*h,y1=y+f*h,m=Math.hypot(x1-x0,y1-y0)||1
   const nx=-(y1-y0)/m*g/2,ny=(x1-x0)/m*g/2
   k.cara(e,[[x0+nx,y0+ny],[x1+nx,y1+ny],[x1-nx,y1-ny],[x0-nx,y0-ny]],v,c)
  }
  u-=anchoLetra(l)*h
 }
}

// --------------------------------------------------------------- Primera etapa
const H=2.55,alero=5*H+.15,cumbre=1.35,crema='#d9d4c6',blanco='#e9e7df',eternit='#9d9a90'
const avisos=['#c8323a','#2f6aa8','#e7e3d6','#2f7d55','#e08a2b','#7a3f86']
// Fachada larga por módulos de unos 6,5 m: ventanal con baranda en el segundo piso, cintas en el
// tercero y el quinto y par de ventanas pequeñas en el cuarto; bajante blanca en cada eje.
function fachada(k,e,y,n,{salientes=[],locales=false,tono,semilla=0}){
 const N=Math.max(1,Math.round(e.l/6.5)),w=e.l/N
 if(!n){
  for(const [t,h] of [[1.32,1.5],[2.4,1.1],[4.35,1.15]])k.franja(e,.6,e.l-1.2,y+t*H,h,.05,'#5e737a','glass')
  return
 }
 for(let i=0;i<N;i++){
  const u=i*w,espejo=(i+semilla)%2,x=(a,b)=>espejo?u+w-a-b:u+a
  k.ventana(e,x(.35,w-.7),w-.7,y+H+.35,1.85,n,4)
  k.ventana(e,x(.4,w*.62),w*.62,y+2*H+.95,1.15,n,4)
  k.ventana(e,x(w*.7,1.15),1.15,y+2*H+.95,1.15,n,1)
  k.ventana(e,x(w*.36,w*.4),w*.4,y+3*H+.95,1.05,n,2)
  k.ventana(e,x(.35,w*.44),w*.44,y+4*H+.95,1.2,n,3)
  k.ventana(e,x(w*.52,w*.43),w*.43,y+4*H+.3,1.85,n,3)
  if(n===2)k.franja(e,u+.02,.1,y,alero,.09,blanco)
  // Baranda blanca del quinto piso y del segundo donde no hay saliente.
  const bajo=salientes.some(s=>u+w/2>s.a-1&&u+w/2<s.b+1)
  for(const [a,b,h,ok] of [[w*.52,w*.43,4*H+.2,true],[.5,w*.62,H+.2,!bajo]])if(ok&&n===2)baranda(k,e,x(a,b),b,y+h,.32,n)
  if(!salientes.length||!bajo){
   if(locales)local(k,e,u+.3,w-.6,y,n,.03,avisos[(i*5+semilla)%6])
   else for(const a of [.7,w*.56])k.ventana(e,x(a,w*.32),w*.32,y+.95,1.15,n,2)
  }
 }
}
function baranda(k,e,u,w,y,v,n){
 k.franja(e,u,w,y+.86,.06,v,blanco);k.franja(e,u,w,y,.07,v,blanco)
 for(let a=.05;a<w;a+=.24)k.franja(e,u+a,.03,y+.05,.83,v,blanco)
 for(const a of [0,w]){const l={...e,a:p(e,u+a,0),dx:e.dz,dz:-e.dx};k.franja(l,0,v,y+.86,.06,0,blanco);k.franja(l,0,v,y,.07,0,blanco)}
}
// Local: vitrina, puerta y aviso de color corrido.
function local(k,e,u,w,y,n,v,aviso){
 k.ventana(e,u+.15,w-1.35,y+.55,1.45,n,3,v,'#dcdad2','#54666c')
 k.ventana(e,u+w-1.05,.9,y+.08,1.95,n,1,v,'#8f9290','#3f4d52')
 k.franja(e,u,w,y+2.08,.42,v+.12,aviso)
}
// Edificio de una planta: cuerpos a dos aguas, puntas corridas, salientes y escaleras.
function* bloquePintado(k,id,q,n){
 const g=grupo.get(id),{E,cuerpos,escaleras}=planta(q),y=k.piso(media(q),.12),c=color[g],tienda=comercio.has(id)
 const lado=(u0,v0,u1,v1)=>eje(p(E,u0,v0),p(E,u1,v1))
 const rotulos=nombres.filter(([x,z,t])=>t[0]===g).map(([x,z,t])=>({l:loc(E,[x,z]),t}))
 for(const [j,B] of cuerpos.entries()){
  const {u0,u1,v0,v1,vs}=B,P0=B.puntas?.[0],P1=B.puntas?.[1]
  const alta=[u0-(P0?.alto?P0.w:0),u1+(P1?.alto?P1.w:0)],baja=[u0-(P0&&!P0.alto?P0.w:0),u1+(P1&&!P1.alto?P1.w:0)]
  const cota=y+alero,filo=cota+cumbre
  // Las dos crujías: muro largo, culatas con la pendiente del techo y faldón.
  const largos=[lado(alta[0],v1,alta[1],v1),lado(baja[1],v0,baja[0],v0)]
  const nombre=rotulos.filter(r=>r.l[0]>u0-3&&r.l[0]<u1+3&&r.l[1]>v0-2&&r.l[1]<v1+2).sort((a,b)=>Math.abs(a.l[0]-(u0+u1)/2)-Math.abs(b.l[0]-(u0+u1)/2))[0]?.t
  for(const [s,[a,b0],v] of [[1,alta,v1],[-1,baja,v0]]){
   k.muro(largos[s>0?0:1],cota,cota,c)
   for(const [u,t] of [[a,-1],[b0,1]]){
    const f=s*t>0?lado(u,v,u,vs):lado(u,vs,u,v),dentro=s*t>0
    k.muro(f,dentro?cota:filo,dentro?filo:cota,c)
    if(n&&nombre&&(f.l>(v1-v0)/2+.1||s>0&&f.l>(v1-v0)/2-.1))texto(k,f,nombre,f.l/2,y+3.1,1.25,.05,'#f4f2ea')
   }
   const o=.35
   k.techo([[...p(E,a-.12,v+s*o),cota-.1],[...p(E,b0+.12,v+s*o),cota-.1],[...p(E,b0+.12,vs),filo],[...p(E,a-.12,vs),filo]],eternit)
   k.franja(largos[s>0?0:1],-.1,b0-a+.2,cota-.32,.24,.34,blanco)
  }
  // Franja crema de la crujía que se adelanta en la punta.
  for(const [P,u,t] of [[P0,u0,-1],[P1,u1,1]])if(P){
   const f=(P.alto?1:-1)*t>0?lado(u+t*P.w,vs,u,vs):lado(u,vs,u+t*P.w,vs)
   k.muro(f,filo,filo,crema)
   if(n)for(let i=0;i<5;i++)k.ventana(f,.25,Math.max(.3,f.l-.5),y+i*H+1,1.15,n,1)
  }
  yield
  for(const s of [1,-1]){
   const e=largos[s>0?0:1],[a,b0]=s>0?alta:baja,al=u=>s>0?u-a:b0-u
   const sal=B.salientes.filter(z=>z.lado===s).map(z=>({...z,a:Math.min(al(z.u0),al(z.u1)),b:Math.max(al(z.u0),al(z.u1)),f:Math.abs(z.v-(s>0?v1:v0))}))
   fachada(k,e,y,n,{salientes:sal.filter(z=>!z.escalera),locales:tienda,semilla:id+j*3})
   for(const [i,z] of sal.entries()){
    const alto=z.escalera?alero+.25:2.62,w=z.b-z.a,cara=z.escalera?crema:c
    // Volumen saliente con su huella de Catastro: local o cuarto abajo y balcón encima.
    const A=p(e,z.a),B0=p(e,z.b),f=eje(p(e,z.a,z.f),p(e,z.b,z.f))
    k.muro(f,y+alto,y+alto,cara)
    k.muro(eje(A,p(e,z.a,z.f)),y+alto,y+alto,cara);k.muro(eje(p(e,z.b,z.f),B0),y+alto,y+alto,cara)
    k.techo([[...A,y+alto],[...B0,y+alto],[...p(e,z.b,z.f),y+alto],[...p(e,z.a,z.f),y+alto]],'#b5b1a6')
    if(!n)continue
    if(z.escalera){for(let t=1;t<5;t++)k.ventana(f,.4,w-.8,y+t*H+.5,1.4,n,3);portal(k,f,w/2,y,n)}
    else{
     if(tienda)local(k,f,.15,w-.3,y,n,.02,avisos[(i*7+id+j)%6])
     else k.ventana(f,.5,w-1,y+.9,1.2,n,3)
     if(n===2)baranda(k,f,0,w,y+2.62,.02,n)
    }
   }
   yield
  }
 }
 // Escaleras entre cuerpos: volumen crema hundido, con ventana por piso y puerta.
 for(const s of escaleras){
  const y1=y+alero+.55,esquinas=[[s.u0,s.hi],[s.u1,s.hi],[s.u1,s.lo],[s.u0,s.lo]].map(v=>p(E,...v))
  for(const [i,e] of esquinas.map((a,i)=>eje(a,esquinas[(i+1)%4])).entries()){
   k.muro(e,y1,y1,crema)
   if(n&&i%2===0){for(let t=1;t<5;t++)k.ventana(e,.45,e.l-.9,y+t*H+.4,1.5,n,2);portal(k,e,e.l/2,y,n)}
  }
  k.techo(esquinas.map(q=>[...q,y1]),'#b5b1a6')
 }
 yield
}
function portal(k,e,u,y,n){
 k.ventana(e,u-.85,1.7,y+.05,2.15,n,2,0,'#5a5f5e','#3a474b')
 k.bloque(e,u,.55,y+2.32,2.5,1.1,.12,blanco)
}

// --------------------------------------------------------------- Segunda etapa
// Ladrillo naranja a la vista: la planta de Catastro completa, con sus escaleras salientes,
// cintas de ventana con marco oscuro y culata con franja crema de ventanas pareadas.
const ladrillo='#fff0e6',H2=2.6,alero2=5*H2+.35,marco='#2d2b29'
function* bloqueLadrillo(k,q,n){
 const E=mayor(q),y=k.piso(media(q),.12),ls=lados(q),cota=y+alero2,cortes=rebanar(q,E)
 const fino=cortes.filter(s=>s.w>.8&&s.hi-s.lo>7),vm=fino.reduce((t,s)=>t+(s.lo+s.hi)/2*s.w,0)/fino.reduce((t,s)=>t+s.w,0)
 // Ancho que comparten todas las rebanadas: el techo a dos aguas; lo que sale va plano.
 const medio=Math.max(2.6,Math.min(...fino.map(s=>Math.min(s.hi-vm,vm-s.lo)))),alto=v=>cota+1.15*Math.max(0,1-Math.abs(v-vm)/medio)
 for(const [i,e] of ls.entries()){
  const largo=Math.abs(e.dx*E.dx+e.dz*E.dz)>.8,a=loc(E,e.a)[1],b0=loc(E,p(e,e.l))[1]
  if(!largo&&(a-vm)*(b0-vm)<0){
   const u=e.l*(vm-a)/(b0-a),f=Math.min(k.piso(e.a),k.piso(p(e,e.l)))-.4
   // Dos piezas: las caras del motor tienen como mucho cuatro vértices.
   k.cara(e,[[0,f],[u,f],[u,alto(vm)],[0,alto(a)]],0,ladrillo,'clay',.66)
   k.cara(e,[[u,f],[e.l,f],[e.l,alto(b0)],[u,alto(vm)]],0,ladrillo,'clay',.66)
   if(n)culata(k,e,y,n)
  }else k.muro(e,alto(a),alto(b0),ladrillo,'clay',.66)
  if(!n||!largo)continue
  const antes=ls[(i+ls.length-1)%ls.length].l,luego=ls[(i+1)%ls.length].l
  if(e.l>2.4&&e.l<4.9&&antes>1.6&&luego>1.6&&antes<5&&luego<5){
   // Torre de escalera: ventanal por piso con losa blanca y entrada bajo marquesina.
   for(let t=1;t<5;t++){k.ventana(e,.35,e.l-.7,y+t*H2+.35,1.75,n,3,0,marco);if(n===2)k.franja(e,.2,e.l-.4,y+t*H2+.02,.2,.05,blanco)}
   portal(k,e,e.l/2,y,n)
  }else if(e.l>2.2){
   const N=Math.max(1,Math.round(e.l/5.6)),w=e.l/N
   for(let m=0;m<N;m++)for(let t=0;t<5;t++){
    const u=m*w,z=y+t*H2
    k.ventana(e,u+w*.1,w*.5,z+1.1,1.05,n,3,0,marco)
    if(w>3.4)k.ventana(e,u+w*.74,w*.15,z+.55,1.65,n,1,0,marco)
   }
  }else if(e.l>1.3)for(let t=0;t<5;t++)k.ventana(e,e.l/2-.4,.8,y+t*H2+.9,1.3,n,1,0,marco)
  if(i%4===3)yield
 }
 for(const s of cortes){
  const v=[s.lo,Math.max(s.lo,vm-medio),vm,Math.min(s.hi,vm+medio),s.hi]
  for(let i=1;i<5;i++)if(v[i]-v[i-1]>.05)k.techo([[s.u0,v[i-1]],[s.u1,v[i-1]],[s.u1,v[i]],[s.u0,v[i]]].map(([u,w])=>[...p(E,u,w),alto(w)]),eternit)
 }
 const m=nombres.map(([x,z,t])=>({t,l:loc(E,[x,z])})).find(r=>+r.t&&Math.abs(r.l[1]-vm)<6&&r.l[0]>cortes[0].u0&&r.l[0]<cortes.at(-1).u1)
 if(n&&m)for(const e of ls)if(e.l>7&&Math.abs(e.dx*E.dx+e.dz*E.dz)<.4)texto(k,e,m.t,e.l*.16,y+7,1,.06,'#3a2b24',.1)
 yield
}
function culata(k,e,y,n){
 if(e.l<6)return
 k.franja(e,e.l/2-1.35,2.7,y+H2,4*H2+.1,.03,'#b9a682')
 for(let t=1;t<5;t++)for(const s of [-1.2,.15])k.ventana(e,e.l/2+s,1.05,y+t*H2+.75,1.35,n,1,.03,marco)
}

// ------------------------------------- Centro comercial, templo y casa comunal
const caja=(q,k,y,c,m,cubierta,s)=>{for(const e of lados(q))k.muro(e,y,y,c,m,s);k.plano(q,()=>y,cubierta,'cement',.3)}
function* mercado(k,q,n){
 // Carulla: tres niveles de pañete marrón, ventanal del segundo bajo alero verde y persianas arriba.
 const y=k.piso(media(q),.12),alto=11.2
 caja(q,k,y+alto,'#6b4a45','solid','#77746a')
 for(const e of lados(q)){
  if(e.l<14||!n)continue
  k.franja(e,.2,e.l-.4,y,.9,.03,'#d8d4c9')
  for(let u=1.2;u<e.l-4;u+=5.4)k.franja(e,u,4.4,y+9.3,.75,.05,'#33292a')
  if(e.dz<-.5||e.dz>.5&&e.dx<0||Math.abs(e.dx)<.5){
   const N=Math.round((e.l-2)/3.2),w=(e.l-2)/N
   for(let i=0;i<N;i++){k.ventana(e,1+i*w+.12,w-.24,y+5.4,2.3,n,1,.02,'#4a4c45');k.ventana(e,1+i*w+.15,w-.3,y+.1,2.7,n,2,.02,'#3a3532','#46545a')}
   k.bloque(e,e.l/2,.35,y+7.85,e.l-1,.8,.6,'#62b28a')
   k.bloque(e,e.l/2,.6,y+2.95,e.l-1,1.2,.14,'#3f3a38')
   const u=e.l*.5
   if(e.l>30){texto(k,e,'Carulla',u,y+3.75,1.15,.09,'#8fce3c',.17);for(const d of [3.3,5.1])k.franja(e,u-2.9,5.8,y+d+.05,.07,.08,'#8fce3c')}
  }
 }
 yield
}
function* oficinas(k,q,n){
 // Edificio blanco de cuatro pisos (banco y gimnasio): cintas de vidrio y franja roja sobre los locales.
 const y=k.piso(media(q),.12),alto=11.6
 caja(q,k,y+alto,'#e6e4dc','solid','#ecece8')
 for(const e of lados(q)){
  if(e.l<8||!n)continue
  const N=Math.max(1,Math.round(e.l/5.5)),w=e.l/N
  for(let i=0;i<N;i++){
   for(let t=1;t<4;t++)k.ventana(e,i*w+.35,w-.7,y+t*2.85+.95,1.35,n,4,.01,'#c9c7bf')
   k.ventana(e,i*w+.25,w-.5,y+.15,2.2,n,3,.01,'#3c3f40','#45545a')
  }
  k.bloque(e,e.l/2,.3,y+2.55,e.l-.3,.6,.62,'#c9252d')
 }
 yield
}
function* iglesia(k,q,n){
 // Parroquia junto a la cancha: salón de ladrillo con cubierta verde de poca pendiente y claraboya.
 const E=mayor(q),y=k.piso(media(q),.12),alto=6.2,r=q.map(v=>loc(E,v)),us=r.map(v=>v[0]),vs=r.map(v=>v[1])
 const u0=Math.min(...us),u1=Math.max(...us),v0=Math.min(...vs),v1=Math.max(...vs),uc=u0+(u1-u0)*.8,vm=(v0+v1)/2
 for(const e of lados(q)){
  k.muro(e,y+alto,y+alto,ladrillo,'clay',.66)
  if(n&&e.l>8)for(let u=1.4;u<e.l-1.6;u+=3.1)k.ventana(e,u,.9,y+1.1,4,n,1,0,'#cfcabd','#6d6a50')
 }
 k.plano(q,()=>y+alto,'#c4c1b8','cement')
 for(const [a,b0] of [[v0,vm],[v1,vm]])k.techo([[...p(E,u0,a),y+alto+.05],[...p(E,uc,a),y+alto+.05],[...p(E,uc,b0),y+alto+1.9],[...p(E,u0,b0),y+alto+1.9]],'#4f7f63','solid')
 for(const [u,s] of [[u0,1],[uc,-1]]){const e=s>0?eje(p(E,u,v0),p(E,u,v1)):eje(p(E,u,v1),p(E,u,v0));k.cara(e,[[0,y+alto],[e.l,y+alto],[e.l/2,y+alto+1.9]],0,'#dcd8cc')}
 if(n){
  k.bloque(E,(u0+uc)/2,vm,y+alto+1.55,9,3,.55,'#e8e9e6')
  const c=p(E,u0+.5,vm);k.barra(c,c,y+alto+1.7,y+alto+5.2,.08,'#e9e6dc');k.bloque(E,u0+.5,vm,y+alto+4.1,.14,1.5,.14,'#e9e6dc')
 }
 yield
}
function* salon(k,q,n){
 // Casa comunal: cubierta verde azulada a cuatro aguas alrededor de una linterna central.
 const y=k.piso(media(q),.12),c=media(q),r=orienta(q),dentro=r.map(v=>[c[0]+(v[0]-c[0])*.42,c[1]+(v[1]-c[1])*.42])
 for(const e of lados(q)){k.muro(e,y+3.4,y+3.4,ladrillo,'clay',.66);if(n)for(let u=1.2;u<e.l-2.4;u+=3.4)k.ventana(e,u,2.4,y+1,1.7,n,2,0,marco)}
 for(let i=0;i<r.length;i++){const j=(i+1)%r.length;k.techo([[...r[i],y+3.4],[...r[j],y+3.4],[...dentro[j],y+5.3],[...dentro[i],y+5.3]],i%2?'#3f7f84':'#4a8c90','solid')}
 for(const e of lados(dentro)){k.cara(e,[[0,y+5.2],[e.l,y+5.2],[e.l,y+6],[0,y+6]],0,'#d8d6cc');if(n)k.ventana(e,.3,e.l-.6,y+5.35,.5,n,3)}
 k.plano(dentro,()=>y+6,'#8d8a83','cement')
 yield
}
function* cuarto(k,q,n){
 const y=k.piso(media(q),.12)
 for(const e of lados(q))k.muro(e,y+2.7,y+2.7,ladrillo,'clay',.66)
 k.plano(q,()=>y+2.7,'#a5a198','cement')
 if(n)k.ventana(mayor(q),1,1,y+.05,2.1,n,1,0,'#4b4f4e','#4b5254')
 yield
}

// ------------------------------------------------ Plaza, porterías y cancha
// Fuente de la plaza (OSM: Pileta Paulo VI): pileta redonda oscura sobre terraza de ladrillo.
const fuente=[-1984.2,4425.9],giroPlaza=eje([-1969.9,4417.8],[-2023.4,4402.5])
const enPlaza=(u,v)=>p({...giroPlaza,a:fuente},u,v)
const materas=[[17,0,7,3.2],[17,9,6,3.2],[26,4,5,3],[27,13,6,3],[35,-4,5,3]]
const bancas=[[10,-3],[10,3.6],[22,-3],[31,8]]
// Casetas de vigilancia con talanquera levantada: punto sobre la calle, rumbo y medio ancho.
const porterias=[[-1922.7,4400.6,-.27,.963,2.2,1],[-1963.1,4491.5,-.962,.273,3.6,1],[-2003.8,4520.5,.962,.273,3.6,1],[-2007.8,4268.3,.962,.273,3.6,1],[-2291,4493.6,-.983,.184,3.6,-1]]
export const casetas=porterias.map(([x,z,dx,dz,w,s])=>{const e={a:[x,z],l:1,dx,dz};return {e,s,w,c:p(e,0,s*(w+1.7))}})
const cancha=[[-2095.1,4317.7],[-2032,4336.1],[-2054.9,4412.9],[-2118,4394.5]]
function* plaza(k,n){
 const y=k.piso(fuente,.16),O=(r,m=16,f=0)=>Array.from({length:m},(_,i)=>enPlaza(r*Math.cos((i+f)*2*Math.PI/m),r*Math.sin((i+f)*2*Math.PI/m)))
 const anillo=(r,h,c,m,mat='solid',f=0)=>{const q=orienta(O(r,m,f));for(const e of lados(q))k.franja(e,0,e.l,y-.3,h+.3,0,c,mat,.6);k.plano(q,()=>y+h,c,mat)}
 anillo(6.6,.32,'#ffffff',8,'pavers',.5);anillo(4.1,.75,'#4a4745',n?16:8)
 k.plano(O(3.6),()=>y+.77,'#3e5c62','glass');anillo(.9,1.25,'#55514e',8)
 yield
 for(const [u,v,w,d] of materas){
  const e={...giroPlaza,a:enPlaza(u,v)},f=k.piso(e.a,.1)
  k.bloque(e,0,0,f,w,d,.5,'#b26a4e');k.bloque(e,0,0,f+.45,w-.4,d-.4,.35,'#4f7040')
 }
 if(n)for(const [u,v] of bancas){const e={...giroPlaza,a:enPlaza(u,v)},f=k.piso(e.a,.16);k.bloque(e,0,0,f+.38,.5,1.9,.08,'#6b4a35');for(const s of [-.7,.7])k.bloque(e,0,s,f,.4,.12,.38,'#3a3d3c')}
 yield
}
function porteria(k,{e,s,w,c},n){
 const y=k.piso(c,.1),f={...e,a:c}
 k.bloque(f,0,0,y,1.8,1.8,2.4,'#b26a4e');k.bloque(f,0,0,y+2.4,2.3,2.3,.14,'#4b4f4e')
 if(!n)return
 for(const v of [-.92,.92])k.bloque(f,0,v,y+1.05,1.3,.04,.95,'#54666c','glass')
 const b0=p(e,1.6,s*(w+.45)),z=k.piso(b0,.1)
 k.bloque({...e,a:b0},0,0,z,.3,.3,1,'#e0b22a');k.barra(b0,p(e,1.6,s*(w-.35)),z+.95,z+4.4,.05,'#e9e6dc')
}
function* futbol(k,n){
 const e=eje(cancha[0],cancha[3]),W=dist(cancha[0],cancha[1]),L=e.l,cota=q=>k.piso(q,.19)
 const raya=(u,v,w,d)=>k.plano([p(e,u,v),p(e,u+w,v),p(e,u+w,v+d),p(e,u,v+d)],cota,'#dfe3d6')
 const s=loc(e,cancha[1])[1]>0?1:-1,V=v=>s*v
 if(n===2)for(const [u,v,w,d] of [[3,3,L-6,.12],[3,W-3.1,L-6,.12],[3,3,.12,W-6],[L-3.1,3,.12,W-6],[L/2,3,.12,W-6]])raya(u,s>0?v:-v-d,w,d)
 for(const u of [3,L-3])for(const v of [W/2-3.6,W/2+3.6]){
  const q=p(e,u,V(v)),y=k.piso(q);k.barra(q,q,y,y+2.44,.06,'#eceae2')
  if(v<W/2){const r=p(e,u,V(W/2+3.6));k.barra(q,r,y+2.44,k.piso(r)+2.44,.06,'#eceae2')}
 }
 yield
}

export function murosInstitucionales(id,rect){
 const pon=(c,w,d,a)=>{if(sector(c)===id)rect(c[0],c[1],w,d,a)},g=Math.atan2(giroPlaza.dz,giroPlaza.dx)
 pon(fuente,8.2,8.2,g)
 for(const [u,v,w,d] of materas)pon(enPlaza(u,v),w,d,g)
 for(const {e,c} of casetas)pon(c,1.8,1.8,Math.atan2(e.dz,e.dx))
}
// Copas que caerían sobre la fuente o las casetas, árboles de las materas y cancha de pasto.
export function arboladoOnce(id,d){
 if(!celdasPabloSexto.includes(id))return
 const E=eje(cancha[0],cancha[1]),F=eje(cancha[0],cancha[3])
 for(const z of d[2])if(z[0]===4){const m=media(z[1]),u=loc(E,m)[0],v=loc(F,m)[0];if(u>0&&u<E.l&&v>0&&v<F.l)z[0]=1}
 d[3]=d[3].filter(([x,z])=>dist([x,z],fuente)>8&&!casetas.some(({c})=>dist([x,z],c)<2.5))
 for(const [u,v] of materas){
  const q=enPlaza(u,v)
  if(sector(q)===id&&!d[3].some(r=>dist(r,q)<4))d[3].push([...q,6.5,1])
 }
}
export function* dibujar(b,t,n,d,altura,T){
 if(!celdasPabloSexto.includes(t.id))return
 const k=util(b,altura,T)
 for(const [id,,,anillo] of d[1]){
  if(!propios.has(id))continue
  const q=orienta(anillo)
  if(grupo.has(id))yield* bloquePintado(k,id,q,n)
  else if(segunda.has(id))yield* bloqueLadrillo(k,q,n)
  else yield* (id===carulla||id===cajaSocial?mercado:id===davivienda?oficinas:id===templo?iglesia:id===comunal?salon:cuarto)(k,q,n)
 }
 if(t.id==='-8_18')yield* plaza(k,n)
 if(t.id===sector(media(cancha)))yield* futbol(k,n)
 for(const c of casetas)if(sector(c.c)===t.id)porteria(k,c,n)
 yield
}
export const pabloSexto={grupo,segunda,cuartos,propios}
