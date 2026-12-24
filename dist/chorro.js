// Chorro de Quevedo y Calle del Embudo (Carrera 2 con Calle 12B, La Candelaria).
// Trazado de OSM: plazoleta 449279151, Callejón del Embudo 58868731, Carrera 2A
// 710865974 y la Ermita (nodo 5135498923). Las casas que dan a la plazoleta y a
// los callejones se sustituyen por id; conservan su colisión salvo el predio que
// cubría media plazoleta, que se reparte entre la ermita y una casa.
const {abs,ceil,cos,floor,hypot,max,min,PI,sin,sqrt}=Math

const casas={
 '9_34':[
  493165558,1557412408,1897371906,347835705,480069746,33482705,1391069648,1411912134,
  125537731,1759610430,761813130,2020964319,1472766751,63835404,22557273,370783451,
  2134415110,880186592,1837415717,202100771,1137355894,1481525499,369855550,1994754365,
  // Bloques de 3 y 4 pisos que cierran la vista de la plazoleta hacia la Carrera 1A.
  2121325431,851189405,1523168471,1433226387,1919719020,35778725
 ],
 '9_35':[1039201016,571105643,701406610,1375658856,1550533099,1861216136,1028821775,1331039018,1708886020]
}
export const reemplazosChorro=casas
export function sustituye(id,sector){return casas[sector]?.includes(id)??false}

const embudo=[[2334.4,8619.2],[2343.9,8656.5],[2348.7,8674.2],[2356.5,8702.7],[2359.9,8711.4]]
const dosA=[[2333.3,8682.6],[2342.9,8702.0],[2349.8,8713.1],[2362.9,8721.9]]
// Contorno de la plazoleta con la muesca junto a la ermita ya empedrada.
const plaza=[
 [2359.9,8711.4],[2380.4,8710.1],[2384.3,8709.8],[2385.0,8729.6],[2376.9,8729.4],[2376.7,8737.7],
 [2376.4,8748.9],[2371.4,8748.1],[2364.4,8747.2],[2364.4,8742.7],[2364.6,8737.2],[2353.5,8736.8],
 [2353.6,8727.6],[2344.6,8727.6],[2343.6,8716.6],[2349.8,8713.1]
]
// El predio catastral 1039201016 se reparte: ermita, sacristía y una casa baja.
const PREDIO_ERMITA=1039201016
// Ermita: 8,6 m de frente sobre la plazoleta y nave hacia el occidente (ficha IDPC 003104002001).
const naveErmita=[[2353.6,8727.6],[2353.6,8736.9],[2342.6,8736.9],[2342.6,8727.6]]
// Franja entre la boca del Embudo y La Arquería que los datos dejan en losa de concreto.
const traspatio=[[2349.8,8713.1],[2356,8700],[2384.3,8700],[2384.3,8709.8],[2380.4,8710.1],[2359.9,8711.4]]
const casaSur=[[2351.0,8737.2],[2364.5,8737.3],[2364.4,8743.8],[2350.4,8742.7]]
const pila=[2366.5,8723.5]
const bancas=[
 [2383.4,8714.5,0],[2383.4,8719.6,0],[2383.4,8724.7,0],
 [2348.4,8726.6,1],[2370.2,8746.6,1]
]
const arbolesChorro=[[2380.5,8715.5,9,0],[2350.5,8722.5,8,2]]
const arcoEmbudo=[2355.3,8698.3]

// Paleta muestreada de fotos de la guía y de la recuperación cromática del IDPC.
const paredes=['#d9a441','#2f6da8','#a8432f','#4e8c5a','#ea533c','#ed6a65','#7c5596','#f1ece0','#d99db0','#2f8c86','#e6c24a','#8db7cf']
const zocalos=['#6a3b40','#2d4c75','#74302a','#305838','#3c3a36','#5b3b63']
const maderas=['#305838','#4c6d53','#4d657d','#5a3a24','#7a2c27','#3b2a20']
const tejas=['#a85f44','#9c5841','#b06a4c','#965139']
const cal='#efe9db',cantera='#b9ad94',hierro='#2f3532',noche='#2c2d2a'

// Regiones del atlas en píxeles de un lienzo de 1024 (origen arriba a la izquierda).
const ATLAS=1024
const region=(x,y,w,h)=>[x/ATLAS,1-(y+h)/ATLAS,(x+w)/ATLAS,1-y/ATLAS]
const murales=[region(512,0,512,256),region(512,256,512,256),region(0,512,256,256),region(256,512,256,256),region(512,512,256,256),region(768,512,256,256)]
const avisos=Array.from({length:8},(_,i)=>region((i%4)*256,768+floor(i/4)*64,256,64))
const firmas=Array.from({length:8},(_,i)=>region((i%4)*256,896+floor(i/4)*64,256,64))
const textos=['CAFÉ','CHICHERÍA','TIENDA','ARTESANÍAS','EMPANADAS','CANELAZO','BAR','HOSTAL']
const etiquetas=['KUYA','ZUA','TINGUA','MOX','REK','NUBE','ROLO','PAZ']
const ATLAS_KEY='atlasChorro'

function semilla(n){
 let s=(n>>>0)^0x9e3779b9
 return ()=>{s=Math.imul(s^(s>>>15),0x85ebca6b);s=Math.imul(s^(s>>>13),0xc2b2ae35);s^=s>>>16;return (s>>>0)/4294967296}
}
const area=p=>p.reduce((s,[x,z],i)=>s+x*p[(i+1)%p.length][1]-z*p[(i+1)%p.length][0],0)
function arista(a,b){
 const dx=b[0]-a[0],dz=b[1]-a[1],l=hypot(dx,dz)
 return {a,b,l,ux:dx/l,uz:dz/l,nx:dz/l,nz:-dx/l}
}
const plano=(e,u,v=0)=>[e.a[0]+e.ux*u+e.nx*v,e.a[1]+e.uz*u+e.nz*v]
function dentro([x,z],r){
 let c=false
 for(let i=0,j=r.length-1;i<r.length;j=i++){
  const [xi,zi]=r[i],[xj,zj]=r[j]
  if((zi>z)!==(zj>z)&&x<(xj-xi)*(z-zi)/(zj-zi)+xi)c=!c
 }
 return c
}
function distanciaLinea([x,z],l){
 let m=Infinity
 for(let i=1;i<l.length;i++){
  const [ax,az]=l[i-1],dx=l[i][0]-ax,dz=l[i][1]-az
  const t=max(0,min(1,((x-ax)*dx+(z-az)*dz)/(dx*dx+dz*dz)))
  m=min(m,hypot(x-ax-t*dx,z-az-t*dz))
 }
 return m
}
const celdaDe=(x,z)=>floor((x+128)/256)+'_'+floor((z+243)/256)
function limites(id){
 const [i,j]=id.split('_').map(Number)
 return [256*i-128,256*j-243,256*i+128,256*j+13]
}
// Recorta un polígono cualquiera con uno convexo (Sutherland-Hodgman).
function recortar(sujeto,convexo){
 const signo=area(convexo)>0?1:-1
 let salida=sujeto
 for(let i=0;i<convexo.length&&salida.length;i++){
  const A=convexo[i],B=convexo[(i+1)%convexo.length]
  const lado=p=>signo*((B[0]-A[0])*(p[1]-A[1])-(B[1]-A[1])*(p[0]-A[0]))
  const entrada=salida;salida=[]
  for(let k=0;k<entrada.length;k++){
   const P=entrada[k],Q=entrada[(k+1)%entrada.length],a=lado(P),b=lado(Q)
   if(a>=0)salida.push(P)
   if((a>=0)!==(b>=0)){const t=a/(a-b);salida.push([P[0]+(Q[0]-P[0])*t,P[1]+(Q[1]-P[1])*t])}
  }
 }
 return salida
}
const rectangulo=([x0,z0,x1,z1])=>[[x0,z0],[x1,z0],[x1,z1],[x0,z1]]

function utilidades(b,altura,T){
 const alt=(x,z)=>altura(x,z)
 const punto=([x,z],y)=>[x,y-altura(x,z),z]
 function cara(p,ys,m,c,uv){
  if(!uv)uv=p.flatMap(([x,z],i)=>[(i===1||i===2?hypot(x-p[0][0],z-p[0][1]):0)/2,ys[i]/2])
  b.face(m,p.map((a,i)=>punto(a,ys[i])),c,uv)
 }
 // Rectángulo vertical sobre el plano de una arista, visto desde +n.
 function fachada(e,a,c,y,h,m,color,s=0,uv){
  if(c<=a||h<=0)return
  const p=plano(e,a,s),q=plano(e,c,s)
  cara([q,p,p,q],[y,y,y+h,y+h],m,color,uv)
 }
 // Paño del atlas; el borde izquierdo de la imagen queda a la izquierda del observador.
 function paño(e,a,c,y,h,s,[u0,v0,u1,v1]){
  fachada(e,a,c,y,h,ATLAS_KEY,'#f4f2ee',s,[u0,v0,u1,v0,u1,v1,u0,v1])
 }
 // Polígono vertical en coordenadas (u,y) del plano de una arista.
 // lado=1 mira hacia +n y lado=-1 hacia -n; s es el desplazamiento del plano.
 function muro(e,s,pts,m,c,lado=1){
  let p=pts
  const a=p.reduce((t,[u,y],i)=>t+u*p[(i+1)%p.length][1]-y*p[(i+1)%p.length][0],0)
  if(a*lado>0)p=p.slice().reverse()
  cara(p.map(([u])=>plano(e,u,s)),p.map(([,y])=>y),m,c)
 }
 function triangulos(p,y,m,c,uv){
  const ids=T.ShapeUtils.triangulateShape(p.map(([x,z])=>new T.Vector2(x,z)),[])
  for(const t of ids){
   const tri=t.map(i=>p[i])
   if(area(tri)>0)tri.reverse()
   b.face(m,tri.map(q=>punto(q,y(q))),c,uv?tri.flatMap(uv):tri.flatMap(([x,z])=>[x/2,z/2]))
  }
 }
 function caja(e,u,v,y,w,h,d,m,c){
  const p=[plano(e,u-w/2,v-d/2),plano(e,u+w/2,v-d/2),plano(e,u+w/2,v+d/2),plano(e,u-w/2,v+d/2)]
  if(area(p)<0)p.reverse()
  for(let i=0;i<4;i++){
   const f=arista(p[i],p[(i+1)%4])
   fachada(f,0,f.l,y,h,m,c)
  }
  triangulos(p,()=>y+h,m,c)
 }
 function cilindro(x,z,perfiles,m,c,caras=10){
  const aro=r=>Array.from({length:caras},(_,i)=>[x+cos(i*2*PI/caras)*r,z+sin(i*2*PI/caras)*r])
  for(let j=1;j<perfiles.length;j++){
   const [y,r]=perfiles[j-1],[t,s]=perfiles[j],a=aro(r),d=aro(s)
   for(let i=0;i<caras;i++){
    const k=(i+1)%caras
    if(s<.004)cara([a[k],a[i],d[i]],[y,y,t],m,c)
    else cara([a[k],a[i],d[i],d[k]],[y,y,t,t],m,c)
   }
  }
 }
 return {b,alt,punto,cara,fachada,paño,muro,triangulos,caja,cilindro}
}

// Piso de piedra: cada baldosa de la cuadrícula muestra una vez el mosaico del atlas,
// así la textura se repite sin salirse de su región. El relieve lo sigue vértice a vértice.
// Canto rodado en la franja alta del atlas y adoquín en la siguiente, ambos con periodo de 256 px.
function* empedrar(k,contorno,marco,celda,n,y=.19,color='#e2dccf',adoquin=false){
 const paso=n?1.6:3.2,fila=adoquin?256:0,[u0,v0,u1,v1]=n?region(128,fila,256,256):region(0,fila,512,256)
 const {o,u,v}=marco
 const local=([x,z])=>[(x-o[0])*u[0]+(z-o[1])*u[1],(x-o[0])*v[0]+(z-o[1])*v[1]]
 const mundo=(a,c)=>[o[0]+u[0]*a+v[0]*c,o[1]+u[1]*a+v[1]*c]
 const caja=rectangulo(celda),L=contorno.map(local)
 const a0=floor(min(...L.map(p=>p[0]))/paso),a1=ceil(max(...L.map(p=>p[0]))/paso)
 const c0=floor(min(...L.map(p=>p[1]))/paso),c1=ceil(max(...L.map(p=>p[1]))/paso)
 let cuenta=0
 for(let i=a0;i<a1;i++){
  for(let j=c0;j<c1;j++){
   const A=i*paso,C=j*paso
   const cuadro=[mundo(A,C),mundo(A+paso,C),mundo(A+paso,C+paso),mundo(A,C+paso)]
   let p=recortar(recortar(contorno,cuadro),caja)
   if(p.length<3||abs(area(p))<.004)continue
   p=p.filter((q,i)=>hypot(q[0]-p[(i+1)%p.length][0],q[1]-p[(i+1)%p.length][1])>.002)
   if(p.length<3)continue
   k.triangulos(p,q=>k.alt(...q)+y,'atlasChorro',color,q=>{
    const [a,c]=local(q)
    return [u0+(u1-u0)*(a-A)/paso,v0+(v1-v0)*(c-C)/paso]
   })
   if(++cuenta%40===0)yield
  }
 }
}
// Callejón: tramos rectangulares a lo largo del eje, con la cuneta central más oscura.
// inicio deja libre la calzada y el andén de la calle donde nace el callejón.
function* callejon(k,eje,ancho,celda,n,cuneta,inicio=0){
 for(let i=1;i<eje.length;i++){
  const e=arista(eje[i-1],eje[i]),ext=i<eje.length-1?ancho*.6:ancho,a0=i===1&&inicio?inicio:-ancho*.6
  const marco={o:e.a,u:[e.ux,e.uz],v:[e.nx,e.nz]}
  const r=[plano(e,a0,-ancho),plano(e,e.l+ext,-ancho),plano(e,e.l+ext,ancho),plano(e,a0,ancho)]
  yield* empedrar(k,r,marco,celda,n,.19+.004*(i%2))
  if(cuneta&&n){
   const c=[plano(e,max(0,a0),-.2),plano(e,e.l,-.2),plano(e,e.l,.2),plano(e,max(0,a0),.2)]
   yield* empedrar(k,c,marco,celda,n,.205,'#8e8576')
  }
 }
}

// Casa baja de cal o de color con cubierta de teja a un agua hacia su frente principal.
function* casa(k,anillo,id,pisos,n,abierto,color,opciones={}){
 const p=area(anillo)>0?anillo:anillo.slice().reverse()
 const r=semilla(id),aleatorio=()=>r()
 const bordes=p.map((a,i)=>arista(a,p[(i+1)%p.length])).filter(e=>e.l>.05)
 const cotas=p.map(q=>k.alt(...q))
 const medio=cotas.reduce((s,y)=>s+y,0)/cotas.length,alto=max(...cotas)
 // Alero a ~4,4 m en un piso y ~7,1 m en dos (guía).
 const h=opciones.alto??((pisos>1?6.7:4.0)+aleatorio()*.3)
 const nivel=max(medio+h,alto+h*.74)
 const pared=color??paredes[floor(aleatorio()*paredes.length)]
 const zocalo=zocalos[floor(aleatorio()*zocalos.length)]
 const madera=maderas[floor(aleatorio()*maderas.length)]
 const teja=tejas[floor(aleatorio()*tejas.length)]
 const frentes=bordes.filter(e=>e.l>1.3&&abierto(plano(e,e.l/2,1.4)))
 const principal=(frentes.length?frentes:bordes).reduce((a,e)=>e.l>a.l?e:a)
 const pendiente=.22
 const cubierta=q=>nivel+.32+min(7,max(0,-((q[0]-principal.a[0])*principal.nx+(q[1]-principal.a[1])*principal.nz)))*pendiente
 for(const e of bordes){
  const tramos=ceil(e.l/3)
  for(let i=0;i<tramos;i++){
   const a=plano(e,e.l*i/tramos),d=plano(e,e.l*(i+1)/tramos)
   k.cara([d,a,a,d],[k.alt(...d)-.24,k.alt(...a)-.24,nivel,nivel],'solid',pared)
  }
  // Culata entre el remate del muro y la teja.
  k.cara([e.b,e.a,e.a,e.b],[nivel,nivel,cubierta(e.a),cubierta(e.b)],'solid',pared)
 }
 k.triangulos(p,cubierta,'clay',teja)
 yield
 if(!n)return {nivel,frentes}
 for(const e of frentes){
  if(opciones.arqueria&&e.nz>.6){yield* arqueriaFrente(k,e,nivel,n,aleatorio);continue}
  // Alero volado con tablazón y canecillos.
  const vuelo=opciones.vuelo??.75
  const A=plano(e,-.05),B=plano(e,e.l+.05),A1=plano(e,-.05,vuelo),B1=plano(e,e.l+.05,vuelo)
  const ya=cubierta(e.a)+.03,yb=cubierta(e.b)+.03
  k.cara([A,B,B1,A1],[ya,yb,yb-.24,ya-.24],'clay',teja)
  k.cara([A1,B1,B,A],[ya-.32,yb-.32,yb-.08,ya-.08],'solid','#5d4532')
  if(n===2){
   const vigas=floor(e.l/.72)
   for(let i=0;i<vigas;i++){
    const u=(i+.5)*e.l/vigas,y=ya+(yb-ya)*u/e.l
    k.caja(e,u,vuelo*.45,y-.42,.09,.12,vuelo*.9,'solid','#4b3626')
   }
  }
  const zona=opciones.callejon?1.3:.55
  const fijo=opciones.mural&&hypot(e.a[0]-opciones.mural[0],e.a[1]-opciones.mural[1])<.01
  const muralCompleto=e.l>=3&&e.l<=16&&(fijo||aleatorio()<zona*.55)
  const crujias=max(1,Math.round(e.l/2.9)),paso=e.l/crujias
  const puertaEn=floor(aleatorio()*crujias)
  // Zócalo de color en el primer metro.
  const tramos=ceil(e.l/3)
  for(let i=0;i<tramos;i++){
   const a=e.l*i/tramos,c=e.l*(i+1)/tramos,pa=plano(e,a,.02),pc=plano(e,c,.02)
   k.cara([pc,pa,pa,pc],[k.alt(...pc)-.05,k.alt(...pa)-.05,k.alt(...pa)+.92,k.alt(...pc)+.92],'solid',zocalo)
  }
  if(muralCompleto){
   // El mural arranca sobre el punto más alto del andén para no enterrarse en la cuesta.
   const piso=max(...[0,.25,.5,.75,1].map(t=>k.alt(...plano(e,e.l*t))))
   const techo=nivel-.35,ancho=e.l-.5,altoMural=min(techo-piso-.1,ancho*.9)
   // Entre los murales de proporción más parecida al muro se elige uno por semilla.
   const muroR=(e.l-.5)/max(1,min(nivel-.35-piso-.1,(e.l-.5)*.9))
   const parecidos=murales.map(m=>[m,abs(Math.log((m[2]-m[0])/(m[3]-m[1])/muroR))]).sort((a,b)=>a[1]-b[1]).slice(0,3)
   // Turno compartido por la celda: dos murales vecinos nunca son el mismo.
   const reg=opciones.turno?murales[opciones.turno.i++%murales.length]:parecidos[floor(aleatorio()*parecidos.length)][0]
   // Recortar la región para conservar la proporción de la imagen.
   const [u0,v0,u1,v1]=reg,rw=(u1-u0)*ATLAS,rh=(v1-v0)*ATLAS,muro=ancho/altoMural
   let c=reg
   if(muro>rw/rh){const t=(v1-v0)*(1-(rw/rh)/muro)/2;c=[u0,v0+t,u1,v1-t]}
   else{const t=(u1-u0)*(1-muro/(rw/rh))/2;c=[u0+t,v0,u1-t,v1]}
   if(altoMural>1.2)k.paño(e,.25,e.l-.25,techo-altoMural,altoMural,.035,c)
  }
  for(let i=0;i<crujias;i++){
   const u=(i+.5)*paso,tg=k.alt(...plano(e,u))
   const puerta=i===puertaEn,local=puerta&&!muralCompleto&&e.l>4&&aleatorio()<(opciones.comercio??.55)
   if(muralCompleto&&!puerta)continue
   if(puerta){
    const w=local?1.9:1.15,alto=local?2.45:2.3
    k.fachada(e,u-w/2-.12,u+w/2+.12,tg-.05,alto+.17,'solid',cal,.03)
    k.fachada(e,u-w/2,u+w/2,tg,alto,'solid',madera,.045)
    if(n===2){
     k.fachada(e,u-.03,u+.03,tg,alto,'solid','#2a211a',.05)
     for(const f of [-.25,.25])k.fachada(e,u+f*w-.14,u+f*w+.14,tg+.35,alto*.36,'solid','#3e2c1f',.052)
     k.fachada(e,u-w/2-.05,u+w/2+.05,tg-.05,.1,'solid',cantera,.06)
    }
    if(local&&tg+2.6+.62<nivel-.2){
     const aviso=avisos[floor(aleatorio()*avisos.length)]
     k.paño(e,u-1.25,u+1.25,tg+2.62,.62,.04,aviso)
    }
   }else{
    const w=min(1.05,paso*.42),y=tg+1.02,alto=1.3
    k.fachada(e,u-w/2-.1,u+w/2+.1,y-.08,alto+.16,'solid',madera,.03)
    k.fachada(e,u-w/2,u+w/2,y,alto,'solid',noche,.045)
    if(n===2){
     for(let a=-2;a<=2;a++)k.fachada(e,u+a*w*.22-.017,u+a*w*.22+.017,y-.05,alto+.1,'solid',hierro,.11)
     for(const t of [.33,.66])k.fachada(e,u-w/2-.05,u+w/2+.05,y+alto*t,.04,'solid',hierro,.115)
     k.caja(e,u,.1,y-.14,w+.3,.09,.16,'solid',cantera)
    }
   }
   if(pisos>1&&!muralCompleto){
    const w=min(1.0,paso*.4),y=tg+3.75,alto=1.45
    if(y+alto>nivel-.3)continue
    k.fachada(e,u-w/2-.1,u+w/2+.1,y-.08,alto+.16,'solid',madera,.03)
    k.fachada(e,u-w/2,u+w/2,y,alto,'solid',noche,.045)
    // Postigos abiertos a lado y lado.
    if(paso>w+1.1)for(const s of [-1,1])k.fachada(e,u+s*(w/2+.12)-.24,u+s*(w/2+.12)+.24,y,alto,'solid',madera,.04)
    if(n===2&&opciones.balcones){
     // Balcón de madera pintada.
     k.caja(e,u,.38,y-.2,w+.9,.12,.76,'solid',madera)
     k.fachada(e,u-w/2-.45,u+w/2+.45,y+.82,.07,'solid',madera,.76)
     for(let a=0;a<=8;a++){
      const x=u-w/2-.45+a*(w+.9)/8
      k.fachada(e,x-.025,x+.025,y-.08,.9,'solid',madera,.75)
     }
     for(const s of [-1,1])k.caja(e,u+s*(w/2+.35),.25,y-.55,.08,.35,.5,'solid',madera)
    }
   }
   if(i&&i%4===0)yield
  }
  // Firmas de grafiti sobre el zócalo entre vanos.
  if(!muralCompleto){
   const cuantas=aleatorio()<(opciones.callejon?.95:.35)?1+floor(aleatorio()*(opciones.callejon?3:2)):0
   for(let t=0;t<cuantas;t++){
    const centro=crujias>1?paso*(1+floor(aleatorio()*(crujias-1))):e.l*(.25+.5*aleatorio())
    const ancho=min(opciones.callejon?2:1.5,max(paso-1.25,opciones.callejon?1.1:0),e.l*.45)
    if(ancho<.6)continue
    const tg=k.alt(...plano(e,centro))
    k.paño(e,centro-ancho/2,centro+ancho/2,tg+.3+aleatorio()*.35,ancho*.32,.04,firmas[floor(aleatorio()*firmas.length)])
   }
  }
  yield
 }
 return {nivel,frentes}
}

// Cuerpo de la espadaña con vanos de medio punto en sus cuatro caras.
function cuerpoTorre(k,e,u,v,y,lado,alto,vanos,n){
 k.caja(e,u,v,y,lado,alto,lado,'solid',cal)
 k.caja(e,u,v,y+alto-.04,lado+.28,.2,lado+.28,'solid','#e9e3d3')
 if(!n||!vanos)return
 const c=[plano(e,u-lado/2,v-lado/2),plano(e,u+lado/2,v-lado/2),plano(e,u+lado/2,v+lado/2),plano(e,u-lado/2,v+lado/2)]
 const r=area(c)>0?c:c.slice().reverse()
 for(let i=0;i<4;i++){
  const f=arista(r[i],r[(i+1)%4])
  for(let j=0;j<vanos;j++){
   const m=f.l*(j+.5)/vanos,w=min(.56,f.l/vanos*.48),hv=alto*.5,yv=y+alto*.2
   k.fachada(f,m-w/2,m+w/2,yv,hv,'solid','#2a2622',.012)
   for(let s=0;s<6;s++){
    const q=-1+(s+.5)/3,t=sqrt(1-q*q)
    k.fachada(f,m+q*w/2-w/12,m+q*w/2+w/12,yv+hv,w/2*t,'solid','#2a2622',.012)
   }
   if(n===2)k.fachada(f,m-w*.18,m+w*.18,yv+hv*.45,hv*.4,'solid','#4a3c28',.016)
  }
 }
}
function* ermita(k,n){
 const e=arista(naveErmita[0],naveErmita[1]),W=e.l,D=11,u=W/2-.55
 const y0=k.alt(...plano(e,u,.4))+.14,muroH=3.4,cum=2.2,mitad=W/2
 const c=[plano(e,0,0),plano(e,W,0),plano(e,W,-D),plano(e,0,-D)]
 const anillo=area(c)>0?c:c.slice().reverse()
 for(let i=0;i<4;i++){
  const f=arista(anillo[i],anillo[(i+1)%4]),tramos=ceil(f.l/3)
  for(let j=0;j<tramos;j++){
   const a=plano(f,f.l*j/tramos),d=plano(f,f.l*(j+1)/tramos)
   k.cara([d,a,a,d],[k.alt(...d)-.3,k.alt(...a)-.3,y0+muroH,y0+muroH],'solid',cal)
   if(n)k.cara([plano(f,f.l*(j+1)/tramos,.02),plano(f,f.l*j/tramos,.02),plano(f,f.l*j/tramos,.02),plano(f,f.l*(j+1)/tramos,.02)],
    [k.alt(...d)-.05,k.alt(...a)-.05,max(y0,k.alt(...a))+.7,max(y0,k.alt(...d))+.7],'solid','#9a948a')
  }
 }
 // Hastiales de la fachada y del testero.
 k.muro(e,0,[[0,y0+muroH],[W,y0+muroH],[mitad,y0+muroH+cum]],'solid',cal)
 k.muro(e,-D,[[0,y0+muroH],[W,y0+muroH],[mitad,y0+muroH+cum]],'solid',cal,-1)
 // Cubierta a dos aguas con alero a las dos vertientes.
 const ye=y0+muroH-.2,yc=y0+muroH+cum+.08
 for(const [a,b] of [[-.6,mitad],[W+.6,mitad]]){
  const p=[plano(e,a,.5),plano(e,b,.5),plano(e,b,-D-.45),plano(e,a,-D-.45)],ys=[ye,yc,yc,ye]
  if(area(p)>0){p.reverse();ys.reverse()}
  k.cara(p,ys,'clay','#a65a3a')
  const q=p.slice().reverse(),zs=ys.slice().reverse().map(y=>y-.12)
  k.cara(q,zs,'solid','#6b5240')
 }
 yield
 // Espadaña escalonada en la esquina suroriental: base, dos vanos, un vano y remate con pináculos y veleta.
 const tu=W-1.15,tv=-1.15,base=min(...[0,.6,1].map(t=>k.alt(...plano(e,W-2.3*t,0))))-.3
 let y=y0+muroH+.95
 cuerpoTorre(k,e,tu,tv,base,2.3,y-base,0,n)
 cuerpoTorre(k,e,tu,tv,y,2.0,1.95,2,n)
 y+=1.95
 cuerpoTorre(k,e,tu,tv,y,1.6,1.55,1,n)
 y+=1.55
 k.caja(e,tu,tv,y,1.15,.32,1.15,'solid','#e9e3d3')
 k.caja(e,tu,tv,y+.32,.55,.22,.55,'solid','#e9e3d3')
 if(n)for(const [a,b] of [[-1,-1],[1,-1],[1,1],[-1,1]]){
  const [x,z]=plano(e,tu+a*.68,tv+b*.68)
  k.cilindro(x,z,[[y,.13],[y+.22,.1],[y+.26,.08],[y+.38,.09],[y+.48,.001]],'solid',cal,6)
 }
 const eje=plano(e,tu,tv)
 k.b.rod('solid',hierro,k.punto(eje,y+.5),k.punto(eje,y+1.75),.03,.03,4)
 k.b.rod('solid',hierro,k.punto(plano(e,tu-.42,tv),y+1.3),k.punto(plano(e,tu+.42,tv),y+1.3),.022,.022,4)
 if(n){
  // Portada de cantera, puerta de dos hojas con remate de medio punto y óculo.
  const yp=k.alt(...plano(e,u,.3))+.1
  k.fachada(e,u-1.15,u+1.15,yp-.1,3.1,'cement',cantera,.04)
  k.fachada(e,u-.78,u+.78,yp,2.4,'solid','#3b2a20',.07)
  for(let i=0;i<8;i++){
   const q=-1+(i+.5)/4,t=sqrt(1-q*q)
   k.fachada(e,u+q*.78-.1,u+q*.78+.1,yp+2.4,.78*t,'solid','#3b2a20',.07)
  }
  if(n===2){
   k.fachada(e,u-.025,u+.025,yp,3.1,'solid','#21170f',.075)
   for(let i=0;i<3;i++)for(const s of [-.38,.38])k.fachada(e,u+s-.17,u+s+.17,yp+.3+i*.72,.5,'solid','#2e2118',.073)
  }
  // Óculo en el hastial.
  k.fachada(e,mitad-.38,mitad+.38,y0+muroH+.35,.76,'cement',cantera,.05)
  k.fachada(e,mitad-.27,mitad+.27,y0+muroH+.46,.54,'solid','#3b4442',.07)
  // Gradas del atrio delante de la puerta.
  for(let i=0;i<2;i++)k.caja(e,u,.55+.35*(1-i),k.alt(...plano(e,u,1.2))-.25+i*.15,2.9-i*.4,.4,1.0-.5*i,'cement','#a69c88')
  // Ventanas de los costados.
  for(const f of [arista(plano(e,0,-D),plano(e,0,0)),arista(plano(e,W,0),plano(e,W,-D))]){
   for(const t of [.3,.65]){
    const w=.65,uu=f.l*t
    k.fachada(f,uu-w/2,uu+w/2,y0+1.75,1.05,'solid','#3d4544',.04)
    k.fachada(f,uu-w/2-.1,uu+w/2+.1,y0+1.65,.1,'solid',cantera,.06)
   }
  }
 }
 yield
}

// La Arquería del costado norte: pilastras escalonadas, vanos altos y ventanas con marco blanco.
function* arqueriaFrente(k,e,nivel,n,aleatorio){
 const coral='#e8776a',claro='#f2ece0',vanos=max(1,Math.round(e.l/3.2)),paso=e.l/vanos
 for(let i=0;i<=vanos;i++){
  const u=i*paso,tg=min(k.alt(...plano(e,max(0,u-.45))),k.alt(...plano(e,min(e.l,u+.45))))-.2
  k.caja(e,u,.18,tg,.6,nivel-tg-.05,.36,'cement',coral)
  if(n)k.caja(e,u,.3,tg,.95,nivel-tg-.75,.14,'cement','#df6c60')
 }
 k.caja(e,e.l/2,.2,nivel-.5,e.l+.5,.55,.5,'cement',coral)
 k.caja(e,e.l/2,.2,nivel+.05,e.l+.5,.4,.36,'cement','#e9837a')
 if(!n)return
 for(let i=0;i<vanos;i++){
  const u=(i+.5)*paso,tg=k.alt(...plano(e,u)),w=paso-1.35
  if(w<.8)continue
  k.fachada(e,u-w/2-.14,u+w/2+.14,tg-.02,3.25,'solid',claro,.025)
  // Dentro de los vanos se ven murales distintos de los de las fachadas vecinas.
  if(aleatorio()<.4)k.paño(e,u-w/2,u+w/2,tg,3.05,.04,murales[3+floor(aleatorio()*3)])
  else k.fachada(e,u-w/2,u+w/2,tg,3.05,'solid','#3b3531',.04)
  const y=tg+4.05,alto=min(1.6,nivel-1.1-y)
  if(alto>.6){
   k.fachada(e,u-w*.42-.12,u+w*.42+.12,y-.12,alto+.24,'solid',claro,.025)
   k.fachada(e,u-w*.42,u+w*.42,y,alto,'solid','#383c3b',.04)
  }
  k.fachada(e,i*paso+.3,(i+1)*paso-.3,tg+3.55,.2,'solid','#d9675c',.05)
  yield
 }
}

function* fuente(k,n){
 // Pila de piedra: taza circular baja y surtidor de dos platos en el centro.
 const [x,z]=pila,caras=n===2?18:12
 const aro=r=>Array.from({length:caras},(_,i)=>[x+cos(i*2*PI/caras)*r,z+sin(i*2*PI/caras)*r])
 const top=max(...aro(1.8).map(q=>k.alt(...q)))+.05
 const piedra='#8f877b',clara='#aaa192'
 const ext=aro(1.8),int=aro(1.52),orden=area(ext)>0
 for(let i=0;i<caras;i++){
  const j=(i+1)%caras
  let [p,q]=orden?[ext[i],ext[j]]:[ext[j],ext[i]]
  k.cara([q,p,p,q],[k.alt(...q)-.25,k.alt(...p)-.25,top+.5,top+.5],'cement',piedra)
  ;[p,q]=orden?[int[j],int[i]]:[int[i],int[j]]
  k.cara([q,p,p,q],[top+.1,top+.1,top+.5,top+.5],'cement','#7d766b')
  const borde=[ext[i],ext[j],int[j],int[i]]
  k.cara(area(borde)>0?borde.reverse():borde,[top+.5,top+.5,top+.5,top+.5],'cement',clara)
 }
 k.triangulos(int,()=>top+.36,'solid','#4f6d6a')
 k.cilindro(x,z,[[top+.3,.3],[top+.45,.22],[top+1.1,.17],[top+1.18,.3],[top+1.3,.75],[top+1.4,.78],[top+1.42,.001]],'cement',clara,n===2?14:8)
 k.cilindro(x,z,[[top+1.36,.68],[top+1.37,.001]],'solid','#4f6d6a',10)
 k.cilindro(x,z,[[top+1.4,.11],[top+1.75,.09],[top+1.8,.16],[top+1.88,.36],[top+1.94,.001]],'cement',clara,8)
 k.cilindro(x,z,[[top+1.94,.07],[top+2.15,.05],[top+2.2,.09],[top+2.3,.001]],'cement',clara,6)
 yield
}

function* banca(k,[x,z,giro]){
 const e=giro?arista([x-1,z],[x+1,z]):arista([x,z-1],[x,z+1])
 const cotas=[0,1,2].map(u=>k.alt(...plano(e,u))),y=min(...cotas)-.15,tope=max(...cotas)+.46
 k.caja(e,1,0,y,2.1,tope-y,.55,'cement','#a59b89')
 k.caja(e,1,0,tope-.06,2.2,.08,.62,'cement','#b8ae9b')
 yield
}

function* arco(k,n){
 const [cx,cz]=arcoEmbudo
 // El arco cruza el callejón en perpendicular a su eje.
 const d=arista(embudo[2],embudo[3]),ax=d.nx,az=d.nz
 const e=arista([cx-ax*1.6,cz-az*1.6],[cx+ax*1.6,cz+az*1.6]),u=e.l/2
 const t=max(k.alt(...e.a),k.alt(...e.b),k.alt(cx,cz))
 const pila=2.55,r=1.18,y=t+pila
 for(const s of [-1,1])k.caja(e,u+s*(r+.21),0,min(k.alt(...e.a),k.alt(...e.b))-.3,.42,pila+.3+(t-min(k.alt(...e.a),k.alt(...e.b))),.62,'cement',cal)
 // Con la cabeza cuadrada (tope=y+R) sus esquinas caen justo a 45°, en el borde de una dovela.
 const pasos=n===2?8:4,R=r+.42,tope=y+R
 const borde=th=>{
  const cx2=cos(th),sy=sin(th),k1=abs(cx2)>1e-6?R/abs(cx2):Infinity,k2=sy>1e-6?(tope-y)/sy:Infinity,m=min(k1,k2)
  return [u+cx2*m,y+sy*m]
 }
 for(let i=0;i<pasos;i++){
  const a=PI*i/pasos,b=PI*(i+1)/pasos
  const p=[[u+cos(a)*r,y+sin(a)*r],[u+cos(b)*r,y+sin(b)*r]]
  const q=[borde(b),borde(a)]
  for(const lado of [1,-1])k.muro(e,.31*lado,[p[0],p[1],...q],'solid',cal,lado)
  const A=plano(e,p[0][0],.31),B=plano(e,p[1][0],.31),A1=plano(e,p[0][0],-.31),B1=plano(e,p[1][0],-.31)
  k.cara([A,A1,B1,B],[p[0][1],p[0][1],p[1][1],p[1][1]],'solid','#d9d1bf')
  k.cara([B,B1,A1,A],[p[1][1],p[1][1],p[0][1],p[0][1]],'solid','#d9d1bf')
 }
 k.caja(e,u,0,tope,2*R+.2,.18,.72,'cement',cantera)
 yield
}

// Banderines de lado a lado del Embudo, atados a las fachadas reales.
function* banderines(k,id,n,ocupado){
 const [x0,z0,x1,z1]=limites(id),colores=['#d8402f','#f1c232','#2f74b5','#46a04a','#e46ca0','#f08a2c','#7a4fa3','#ffffff']
 let s=6,indice=0
 for(let i=1;i<embudo.length;i++){
  const e=arista(embudo[i-1],embudo[i])
  for(;s<e.l;s+=7.5,indice++){
   const [cx,cz]=plano(e,s)
   if(cx<x0||cx>=x1||cz<z0||cz>=z1||n<2&&indice%2)continue
   const lados=[1,-1].map(signo=>{
    for(let t=.6;t<5;t+=.1)if(ocupado(plano(e,s,signo*t)))return t-.05
    return null
   })
   if(lados.some(t=>t===null))continue
   const A=plano(e,s,lados[0]),B=plano(e,s,-lados[1])
   const y=k.alt(cx,cz)+3.15+(indice%3)*.35,caida=.32
   const puntos=6,cuerda=[]
   for(let j=0;j<=puntos;j++){
    const t=j/puntos,q=[A[0]+(B[0]-A[0])*t,A[1]+(B[1]-A[1])*t]
    cuerda.push([q,y-caida*4*t*(1-t)])
   }
   for(let j=1;j<cuerda.length;j++)k.b.rod('solid','#3a3631',k.punto(...cuerda[j-1]),k.punto(...cuerda[j]),.012,.012,3)
   const L=hypot(B[0]-A[0],B[1]-A[1]),f=arista(A,B),cuantos=floor(L/.42)
   for(let j=1;j<cuantos;j++){
    const t=j/cuantos,u=L*t,yy=y-caida*4*t*(1-t),c=colores[(j+indice*3)%colores.length]
    const p=plano(f,u-.15),q=plano(f,u+.15),m=plano(f,u)
    k.cara([q,p,m],[yy,yy,yy-.42],'solid',c)
    k.cara([p,q,m],[yy,yy,yy-.42],'solid',c)
   }
   yield
  }
  s-=e.l
 }
}

// Un solo material y una sola textura de 1024 px para todo el frente.
function crearAtlas(T,mats){
 if(!mats||mats[ATLAS_KEY]||typeof document==='undefined')return
 const lienzo=document.createElement('canvas')
 lienzo.width=lienzo.height=ATLAS
 const g=lienzo.getContext('2d')
 const r=semilla(1832)
 const recorte=(x,y,w,h,f)=>{g.save();g.beginPath();g.rect(x,y,w,h);g.clip();f(x,y,w,h);g.restore()}
 // Piedra de canto rodado con junta de tierra. Periodo de 256 px.
 recorte(0,0,512,256,()=>{
  g.fillStyle='#5d564b';g.fillRect(0,0,512,256)
  const tonos=['#77705f','#857d6b','#8e8673','#6d665a','#958b77','#7d7462','#686155','#9a907c','#81796a']
  // Cantos rodados casi tocándose; una segunda pasada rellena las juntas grandes.
  const piedras=[],m=13,c=256/m
  for(let i=0;i<m;i++)for(let j=0;j<m;j++)piedras.push([(i+.5+(r()-.5)*.3)*c,(j+.5+(r()-.5)*.3)*c,c*(.5+r()*.1),c*(.42+r()*.1),r()*PI,tonos[floor(r()*tonos.length)]])
  for(let i=0;i<m;i++)for(let j=0;j<m;j++)if(r()<.6)piedras.push([(i+1)*c,(j+1)*c,c*(.22+r()*.08),c*(.2+r()*.06),r()*PI,tonos[floor(r()*tonos.length)]])
  for(const [x,y,a,b,t,col] of piedras)for(const ox of [-256,0,256,512])for(const oy of [-256,0,256,512]){
   if(x+ox<-20||x+ox>532||y+oy<-20||y+oy>276)continue
   g.fillStyle=col;g.beginPath();g.ellipse(x+ox,y+oy,a,b,t,0,2*PI);g.fill()
   g.fillStyle='rgba(30,26,20,.22)';g.beginPath();g.ellipse(x+ox+a*.12,y+oy+b*.18,a*.9,b*.8,t,0,2*PI);g.fill()
   g.fillStyle=col;g.beginPath();g.ellipse(x+ox-a*.06,y+oy-b*.08,a*.82,b*.74,t,0,2*PI);g.fill()
   g.fillStyle='rgba(255,248,230,.08)';g.beginPath();g.ellipse(x+ox-a*.25,y+oy-b*.3,a*.45,b*.35,t,0,2*PI);g.fill()
  }
 })
 // Adoquín gris de la plazoleta (20 x 10 cm a trabe), periodo de 256 px.
 recorte(0,256,512,256,()=>{
  g.fillStyle='#5b554c';g.fillRect(0,256,512,256)
  const tonos=['#8c8274','#958b7c','#857b6d','#9a9182','#81786b','#908676','#a0978a']
  for(let f=0;f<16;f++)for(let c=-1;c<17;c++){
   const x=c*32+(f%2)*16,y=256+f*16
   g.fillStyle=tonos[(c*7+f*13+((c*f)>>>0)%5)%tonos.length];g.fillRect(x+1,y+1,30,14)
   g.fillStyle='rgba(255,250,240,.10)';g.fillRect(x+1,y+1,30,2)
   g.fillStyle='rgba(20,18,14,.16)';g.fillRect(x+1,y+13,30,2)
  }
  for(let i=0;i<900;i++){g.fillStyle=r()<.5?'rgba(0,0,0,.07)':'rgba(255,255,255,.06)';g.fillRect(r()*512,256+r()*256,2,2)}
 })
 // Murales: formas, colores y letras propias.
 recorte(512,0,512,256,(x,y,w,h)=>{
  const cielo=g.createLinearGradient(0,y,0,y+h);cielo.addColorStop(0,'#f6a04d');cielo.addColorStop(1,'#e2557a')
  g.fillStyle=cielo;g.fillRect(x,y,w,h)
  g.fillStyle='#ffd34a';g.beginPath();g.arc(x+380,y+92,46,0,2*PI);g.fill()
  g.strokeStyle='#ffd34a';g.lineWidth=6
  for(let i=0;i<14;i++){const a=i*PI/7;g.beginPath();g.moveTo(x+380+cos(a)*58,y+92+sin(a)*58);g.lineTo(x+380+cos(a)*80,y+92+sin(a)*80);g.stroke()}
  g.fillStyle='#24593d';g.beginPath();g.moveTo(x,y+h);g.lineTo(x,y+170);g.lineTo(x+90,y+120);g.lineTo(x+170,y+160);g.lineTo(x+260,y+95);g.lineTo(x+340,y+150);g.lineTo(x+430,y+130);g.lineTo(x+w,y+175);g.lineTo(x+w,y+h);g.fill()
  g.fillStyle='#2bb3a6';g.beginPath();g.moveTo(x+120,y+80);g.lineTo(x+200,y+60);g.lineTo(x+230,y+95);g.lineTo(x+170,y+120);g.fill()
  g.fillStyle='#167a8c';g.beginPath();g.moveTo(x+200,y+60);g.lineTo(x+260,y+20);g.lineTo(x+240,y+80);g.fill()
  g.fillStyle='#e8f06a';g.beginPath();g.moveTo(x+120,y+80);g.lineTo(x+60,y+70);g.lineTo(x+122,y+86);g.fill()
  g.fillStyle='#1a1a1a';g.beginPath();g.arc(x+140,y+86,4,0,2*PI);g.fill()
  for(let i=0;i<9;i++){g.fillStyle=['#ff4f6d','#ffe14d','#ffffff'][i%3];g.beginPath();g.arc(x+30+i*55,y+225-(i%2)*14,11,0,2*PI);g.fill()}
 })
 recorte(512,256,512,256,(x,y,w,h)=>{
  g.fillStyle='#21233a';g.fillRect(x,y,w,h)
  for(let i=0;i<40;i++){g.fillStyle=['#ff3d81','#3de0ff','#ffe03d'][i%3];g.globalAlpha=.55;g.beginPath();g.arc(x+r()*w,y+r()*h,3+r()*10,0,2*PI);g.fill()}
  g.globalAlpha=1
  g.font='bold 132px "Arial Black", Impact, sans-serif';g.textAlign='center';g.textBaseline='middle'
  const grad=g.createLinearGradient(0,y+60,0,y+200);grad.addColorStop(0,'#ffe14d');grad.addColorStop(.5,'#ff7a2f');grad.addColorStop(1,'#ff2f6e')
  g.lineJoin='round';g.lineWidth=22;g.strokeStyle='#0d0d14';g.strokeText('CANDELA',x+w/2,y+h/2+6,w*.56)
  g.fillStyle=grad;g.fillText('CANDELA',x+w/2,y+h/2+6,w*.56)
  g.lineWidth=4;g.strokeStyle='#ffffff';g.strokeText('CANDELA',x+w/2-3,y+h/2+2,w*.56)
  g.fillStyle='#3de0ff';for(let i=0;i<12;i++){const px=x+40+i*40;g.fillRect(px,y+h/2+50,5,20+r()*40)}
 })
 recorte(0,512,256,256,(x,y,w,h)=>{
  g.fillStyle='#2a8c8a';g.fillRect(x,y,w,h)
  g.fillStyle='#1b1712';g.beginPath();g.ellipse(x+128,y+120,96,118,0,0,2*PI);g.fill()
  g.fillStyle='#b5734e';g.beginPath();g.ellipse(x+128,y+140,62,84,0,0,2*PI);g.fill()
  for(const [dx,c] of [[-60,'#ff5a5f'],[60,'#ffd23f'],[-75,'#ffffff'],[72,'#ff5a5f']]){g.fillStyle=c;g.beginPath();g.arc(x+128+dx,y+60+abs(dx)*.3,14,0,2*PI);g.fill()}
  g.fillStyle='#1b1712';for(const s of [-1,1]){g.beginPath();g.ellipse(x+128+s*24,y+128,12,6,0,0,2*PI);g.fill()}
  g.strokeStyle='#7a2c27';g.lineWidth=5;g.beginPath();g.arc(x+128,y+175,18,.2,PI-.2);g.stroke()
  g.fillStyle='#ffd23f';for(let i=0;i<6;i++)g.fillRect(x+70+i*20,y+228,12,12)
 })
 recorte(256,512,256,256,(x,y,w,h)=>{
  g.fillStyle='#8c2a22';g.fillRect(x,y,w,h)
  g.strokeStyle='#f2b134';g.lineWidth=12;g.lineCap='round'
  g.beginPath();for(let t=0;t<14;t+=.1){const rr=6+t*7;g.lineTo(x+128+cos(t*1.6)*rr,y+120+sin(t*1.6)*rr)};g.stroke()
  g.fillStyle='#f2b134';for(const s of [-1,1]){g.fillRect(x+128+s*70-12,y+200,24,40);g.fillRect(x+128+s*90-20,y+30,40,18)}
  g.strokeStyle='#f6e7c1';g.lineWidth=6;g.strokeRect(x+10,y+10,w-20,h-20)
 })
 recorte(512,512,256,256,(x,y,w,h)=>{
  const c=['#e6c24a','#3f78ad','#c24b3c','#5f985a','#e07f3a','#7c5596','#f1ece0','#2f8c86']
  for(let i=0;i<8;i++)for(let j=0;j<8;j++){
   g.fillStyle=c[floor(r()*c.length)];g.beginPath()
   if((i+j)%2){g.moveTo(x+i*32,y+j*32);g.lineTo(x+i*32+32,y+j*32);g.lineTo(x+i*32,y+j*32+32)}
   else{g.moveTo(x+i*32+32,y+j*32+32);g.lineTo(x+i*32+32,y+j*32);g.lineTo(x+i*32,y+j*32+32)}
   g.fill();g.fillStyle=c[floor(r()*c.length)];g.beginPath();g.moveTo(x+i*32+32,y+j*32+32);g.lineTo(x+i*32+32,y+j*32);g.lineTo(x+i*32,y+j*32+32);g.fill()
  }
 })
 recorte(768,512,256,256,(x,y,w,h)=>{
  g.fillStyle='#f0d9a0';g.fillRect(x,y,w,h)
  g.fillStyle='#e07f3a';g.beginPath();g.ellipse(x+128,y+140,90,80,0,0,2*PI);g.fill()
  for(const s of [-1,1]){g.beginPath();g.moveTo(x+128+s*80,y+40);g.lineTo(x+128+s*30,y+90);g.lineTo(x+128+s*85,y+110);g.fill()}
  g.fillStyle='#3b2416';for(let i=0;i<14;i++){g.beginPath();g.arc(x+60+r()*136,y+90+r()*110,6+r()*6,0,2*PI);g.fill()}
  g.fillStyle='#f6f2e4';for(const s of [-1,1]){g.beginPath();g.ellipse(x+128+s*32,y+128,18,13,0,0,2*PI);g.fill()}
  g.fillStyle='#2e7d4f';for(const s of [-1,1]){g.beginPath();g.arc(x+128+s*32,y+128,8,0,2*PI);g.fill()}
  g.fillStyle='#7a2c27';g.beginPath();g.moveTo(x+116,y+160);g.lineTo(x+140,y+160);g.lineTo(x+128,y+175);g.fill()
 })
 // Avisos pintados a mano.
 const fondos=['#f1ece0','#2f5b39','#7a2c27','#e6c24a','#2b4a76','#f0d9a0','#3c3a36','#d99db0']
 textos.forEach((texto,i)=>recorte((i%4)*256,768+floor(i/4)*64,256,64,(x,y,w,h)=>{
  const fondo=fondos[i],oscuro=['#f1ece0','#e6c24a','#f0d9a0','#d99db0'].includes(fondo)
  g.fillStyle=fondo;g.fillRect(x,y,w,h)
  g.strokeStyle=oscuro?'#7a2c27':'#f1ece0';g.lineWidth=3;g.strokeRect(x+5,y+5,w-10,h-10)
  g.fillStyle=oscuro?'#2b2117':'#f6efd8';g.font='bold 34px Georgia, "Times New Roman", serif';g.textAlign='center';g.textBaseline='middle'
  g.fillText(texto,x+w/2,y+h/2+2,w-26)
 }))
 // Firmas de grafiti sobre fondo transparente.
 etiquetas.forEach((texto,i)=>recorte((i%4)*256,896+floor(i/4)*64,256,64,(x,y,w,h)=>{
  g.clearRect(x,y,w,h)
  g.save();g.translate(x+w/2,y+h/2);g.rotate((r()-.5)*.25)
  g.font=`bold ${40+floor(r()*10)}px "Marker Felt", "Comic Sans MS", sans-serif`;g.textAlign='center';g.textBaseline='middle'
  g.lineJoin='round';g.lineWidth=7;g.strokeStyle=['#111111','#ffffff','#1d2a6b'][i%3];g.strokeText(texto,0,0)
  g.fillStyle=['#ff3d81','#3de0ff','#ffe14d','#7cff6b','#ff7a2f','#c88cff','#ffffff','#ff4f4f'][i];g.fillText(texto,0,0)
  g.restore()
 }))
 const mapa=new T.CanvasTexture(lienzo)
 mapa.colorSpace=T.SRGBColorSpace
 mapa.anisotropy=4
 mapa.generateMipmaps=true
 mapa.minFilter=T.LinearMipmapLinearFilter
 const material=mats.paint.clone()
 material.onBeforeCompile=mats.solid.onBeforeCompile
 material.customProgramCacheKey=()=>ATLAS_KEY
 material.map=mapa
 material.alphaTest=.5
 material.name='Atlas del Chorro'
 // Murales y piso no proyectan sombra propia: son paños pegados a muros y suelo.
 material.userData.sueloSeptima=true
 mats[ATLAS_KEY]=material
}

// Los datos del callejón y de la plazoleta llegan como franjas de losa gris
// trazadas sobre el contorno del área. Se retiran: el piso lo pone este módulo.
export function arboladoOnce(id,d){
 if(id!=='9_34'&&id!=='9_35')return
 const propia=r=>r.every(q=>distanciaLinea(q,embudo)<1.5||distanciaLinea(q,dosA)<1.5||
  q[0]>2342.5&&q[0]<2386&&q[1]>8708&&q[1]<8750&&(dentro(q,plaza)||distanciaLinea(q,[...plaza,plaza[0]])<1))
 d[2]=d[2].filter(([t,r])=>!((t===6||t===8)&&propia(r)))
 for(const a of arbolesChorro)if(celdaDe(a[0],a[1])===id&&!d[3].some(([x,z])=>hypot(x-a[0],z-a[1])<1))d[3].push([...a])
}

function rectas(e,u,v,w,d){
 return [plano(e,u-w/2,v-d/2),plano(e,u+w/2,v-d/2),plano(e,u+w/2,v+d/2),plano(e,u-w/2,v+d/2)]
}
// Colisión: el predio partido se reemplaza por la ermita, su sacristía y la casa del sur.
// sedes.js consulta las huellas con este nombre.
export function huellasNacional(predio){
 if(predio===PREDIO_ERMITA)return [naveErmita,casaSur]
}
export function murosInstitucionales(id,rect){
 if(id!=='9_34'&&id!=='9_35')return
 if(celdaDe(...pila)===id)rect(pila[0],pila[1],3.6,3.6,PI/8)
 for(const [x,z,giro] of bancas)if(celdaDe(x,z)===id)rect(x,z,giro?.6:2.2,giro?2.2:.6,giro?PI/2:0)
 if(celdaDe(...arcoEmbudo)===id){
  const d=arista(embudo[2],embudo[3])
  for(const s of [-1,1])rect(arcoEmbudo[0]+d.nx*s*1.39,arcoEmbudo[1]+d.nz*s*1.39,.42,.62,Math.atan2(d.nz,d.nx))
 }
}

export function* dibujar(b,t,n,d,altura,T,mats){
 const lista=casas[t.id]
 if(!lista)return
 crearAtlas(T,mats)
 const k=utilidades(b,altura,T),celda=limites(t.id)
 const fichas=new Map(d[1].map(p=>[p[0],p]))
 const huellas=[...d[1].filter(p=>p[0]!==PREDIO_ERMITA).map(p=>p[3]),naveErmita,casaSur]
 const cajas=huellas.map(r=>[min(...r.map(q=>q[0])),min(...r.map(q=>q[1])),max(...r.map(q=>q[0])),max(...r.map(q=>q[1]))])
 const ocupado=q=>huellas.some((r,i)=>{const c=cajas[i];return q[0]>=c[0]&&q[0]<=c[2]&&q[1]>=c[1]&&q[1]<=c[3]&&dentro(q,r)})
 const abierto=q=>!ocupado(q)
 // Colores: dos casas que se tocan nunca repiten pared.
 const elegidos=new Map()
 const orden=lista.filter(id=>fichas.has(id)&&id!==PREDIO_ERMITA).sort((a,b)=>a-b)
 for(const id of orden){
  const r=fichas.get(id)[3],c0=[min(...r.map(q=>q[0]))-1,min(...r.map(q=>q[1]))-1,max(...r.map(q=>q[0]))+1,max(...r.map(q=>q[1]))+1]
  const vecinos=new Set()
  for(const [otro,color] of elegidos){
   const s=fichas.get(otro)[3]
   if(s.some(q=>q[0]>=c0[0]&&q[0]<=c0[2]&&q[1]>=c0[1]&&q[1]<=c0[3]))vecinos.add(color)
  }
  let i=semilla(id)()*paredes.length|0
  for(let j=0;j<paredes.length&&vecinos.has(paredes[i]);j++)i=(i+1)%paredes.length
  elegidos.set(id,paredes[i])
 }
 const turno={i:t.id==='9_35'?3:0}
 const muralPlaza=new Set([1331039018,761813130])
 // La Arquería cierra el costado norte de la plazoleta.
 const arqueria=new Set([369855550,1481525499,1137355894])
 for(const id of orden){
  const p=fichas.get(id),anillo=p[3]
  const callejo=anillo.some(q=>distanciaLinea(q,embudo)<4.5||distanciaLinea(q,dosA)<3.5)
  const pisos=min(2,max(1,p[1]))
  let opciones={turno,callejon:callejo,comercio:callejo?.45:.7,balcones:pisos>1&&semilla(id+7)()<.22}
  if(arqueria.has(id))opciones={...opciones,arqueria:true,alto:7.2,comercio:0}
  if(muralPlaza.has(id)){
   const q=area(anillo)>0?anillo:anillo.slice().reverse()
   const bordes=q.map((a,i)=>arista(a,q[(i+1)%q.length])).filter(e=>e.l>3&&abierto(plano(e,e.l/2,1.4)))
   opciones.mural=bordes.reduce((a,e)=>!a||e.l>a.l?e:a,null)?.a
  }
  yield* casa(k,anillo,id,arqueria.has(id)?2:pisos,n,abierto,arqueria.has(id)?'#e8776a':elegidos.get(id),opciones)
 }
 if(t.id==='9_35'){
  yield* ermita(k,n)
  yield* casa(k,casaSur,7702,1,n,abierto,'#e6c24a',{comercio:1})
  yield* fuente(k,n)
  for(const a of bancas)if(celdaDe(a[0],a[1])===t.id)yield* banca(k,a)
 }else{
  for(const a of bancas)if(celdaDe(a[0],a[1])===t.id)yield* banca(k,a)
  yield* arco(k,n)
 }
 // Piso de la plazoleta y de los dos callejones.
 yield* empedrar(k,plaza,{o:[0,0],u:[1,0],v:[0,1]},celda,n,.19,'#ece8df',true)
 yield* empedrar(k,traspatio,{o:[0,0],u:[1,0],v:[0,1]},celda,n,.19,'#ece8df',true)
 yield* callejon(k,embudo,3.8,celda,n,true,4.8)
 yield* callejon(k,dosA,2.2,celda,n,false)
 if(n)yield* banderines(k,t.id,n,ocupado)
 yield
}
