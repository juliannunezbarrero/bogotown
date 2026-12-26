import {plan} from './planificador.js'
import {interiorAutonorte} from './medianaNorte.js'
import {rutas} from './redTM.js'
import {conRecorte,recorteBase,recortesDe} from './recortes.js'
import {calzadasDistritales} from './operacionTM.js'
import {calzadasFaltantes} from './recorridosTM.js'
import {calzadasRas} from './estructurasTM.js'
import {calzadasZonas,fueraDeCalzadas} from './crucesZonas.js'
import {sobreAdoquin} from './avenidaJimenezDatos.js'
import {altura as alturaMDT,cargarPagina} from './relieve.js'
import {pasoDeRuta} from './desniveles.js'

const {ceil,floor,hypot,max,min}=Math
const ladoCelda=112,radioCarga=220,radioRetiro=305,busqueda=1.3
const pasoMascara=.5,rangoMascara=.58
const celda=(n,lado)=>floor(n/lado)
const clave=(i,j)=>i*1024+j
const mezcla=(a,b,t)=>a+(b-a)*t
const distanciaCaja=(x,z,[a,b,c,d])=>hypot(max(a-x,x-c,0),max(b-z,z-d,0))

function direccion(a,b){
 const dx=b[0]-a[0],dz=b[1]-a[1],l=hypot(dx,dz)
 return [dx/l,dz/l,l]
}

function normales(puntos,direcciones){
 return puntos.map((_,i)=>{
  const a=direcciones[max(0,i-1)],b=direcciones[min(i,direcciones.length-1)]
  const u=-a[1]-b[1],v=a[0]+b[0],l=hypot(u,v)
  if(l<.1)return [-b[1],b[0]]
  const escala=1/(l*max(.75,(v*b[0]-u*b[1])/l))
  return [u*escala,v*escala]
 })
}

// Cuadro de una losa y sus cuatro aristas [p,q,r], para recortar el suelo que queda debajo.
function losaDe(a,b,[u,v],[U,V],ancho){
 const puntos=[
  [a[0]-ancho*u,a[1]-ancho*v],[a[0]+ancho*u,a[1]+ancho*v],
  [b[0]+ancho*U,b[1]+ancho*V],[b[0]-ancho*U,b[1]-ancho*V],
 ]
 const xs=puntos.map(p=>p[0]),zs=puntos.map(p=>p[1])
 const [x,z,X,Z]=[min(...xs)-rangoMascara,min(...zs)-rangoMascara,max(...xs)+rangoMascara,max(...zs)+rangoMascara]
 const aristas=puntos.map(([x,z],i)=>{
  const [dx,dz]=direccion(puntos[i],puntos[(i+1)%4])
  return [dz,-dx,dx*z-dz*x]
 })
 return {x,z,X,Z,aristas}
}

// La red entera queda en memoria desde el arranque, y sus 60.000 segmentos eran otros tantos objetos. Cada tramo recto de vía es una
// fila de `piezas`: a, b, sus normales, largo, distancia de ruta, semiancho, escala en cada punta, carriles, partes y marcas. De cada
// segmento sólo se guarda su código (fila y parte); abrir() vuelve a hacer las mismas cuentas al dibujar la losa.
const fila=16,partesMax=4096
function abrir(codigo){
 const j=codigo%partesMax,k=(codigo-j)/partesMax*fila,[a,b,A,B,u,v,U,V,largo,desde,ancho,escalaA,escalaB,carriles,partes,marcas]=piezas.subarray(k,k+fila)
 const t=j/partes,f=(j+1)/partes
 return {p:[mezcla(a,A,t),mezcla(b,B,t)],q:[mezcla(a,A,f),mezcla(b,B,f)],ancho,carriles,s:desde+largo*t,f:desde+largo*f,
  normalA:[mezcla(u,U,t),mezcla(v,V,t)],normalB:[mezcla(u,U,f),mezcla(v,V,f)],lisa:!!(marcas&1),escala:mezcla(escalaA,escalaB,(t+f)/2),faldon:!!(marcas&2)}
}
// Un tramo sin pasos bajos es una sola losa, de punta a punta.
function abrirLosa(codigo,entera){
 if(!entera){const e=abrir(codigo);return losaDe(e.p,e.q,e.normalA,e.normalB,e.ancho)}
 const k=(codigo-codigo%partesMax)/partesMax*fila,d=piezas
 return losaDe([d[k],d[k+1]],[d[k+2],d[k+3]],[d[k+4],d[k+5]],[d[k+6],d[k+7]],d[k+10])
}

function preparar(){
 const bloques=new Map(),indice=new Map(),bordes=new Map(),sectores=new Map(),visitados=new Set(),piezas=[],ejes=[]
 function registrar(x,z,X,Z,dx,dz,largo,ancho){
  const l=24,seg=ejes.length
  ejes.push(x,z,dx,dz,largo,ancho)
  for(let i=celda(min(x,X)-ancho,l);i<=celda(max(x,X)+ancho,l);i++){
   for(let j=celda(min(z,Z)-ancho,l);j<=celda(max(z,Z)+ancho,l);j++){
    const k=clave(i,j)
    if(!indice.has(k))indice.set(k,[])
    indice.get(k).push(seg)
   }
  }
 }
 function registrarLosa(codigo,entera,a,b,normalA,normalB,ancho){
  const {x,z,X,Z}=losaDe(a,b,normalA,normalB,ancho)
  for(let i=celda(x+128,256);i<=celda(X+128,256);i++){
   for(let j=celda(z+243,256);j<=celda(Z+243,256);j++){
    const k=clave(i,j)
    if(!sectores.has(k))sectores.set(k,[])
    sectores.get(k).push(2*codigo+entera)
   }
  }
 }
 // El tercer dato de calzadasFaltantes marca ensanches y bahías: losa sin pintura.
 // El cuarto, sólo en las zonas, es la escala del semiancho en cada punto: una losa que se ensancha frente al andén.
 const viasNuevas=[...fueraDeCalzadas([...calzadasDistritales,...calzadasFaltantes,...calzadasRas]),...calzadasZonas].map(([puntos,carriles,lisa,escalas],i,todas)=>({
  puntos,lisa,escalas,faldon:i>=todas.length-calzadasZonas.length,tramos:[[puntos.length-1,carriles,'superficie']],
 }))
 // Junto a las estaciones de la Autonorte el carril se corre hacia afuera: ahí
 // no puede quedar la fila de segregadores en medio de la losa ensanchada.
 const anchas=new Map()
 for(const [puntos] of calzadasFaltantes)for(let i=1;i<puntos.length;i++){
  const [x,z]=puntos[i-1],[X,Z]=puntos[i],[dx,dz,largo]=direccion(puntos[i-1],puntos[i]),s={x,z,dx,dz,largo}
  for(let u=celda(min(x,X)-3,24);u<=celda(max(x,X)+3,24);u++)for(let v=celda(min(z,Z)-3,24);v<=celda(max(z,Z)+3,24);v++){
   const k=clave(u,v);if(!anchas.has(k))anchas.set(k,[]);anchas.get(k).push(s)
  }
 }
 const ensanchado=(x,z)=>anchas.get(clave(celda(x,24),celda(z,24)))?.some(s=>distanciaEje(s,x,z)<1.95**2)
 for(const {puntos,tramos,lisa,escalas,faldon} of [...rutas,...viasNuevas]){
  const dirs=puntos.slice(1).map((p,i)=>direccion(puntos[i],p))
  const normalesEje=normales(puntos,dirs).map((n,i)=>escalas?n.map(q=>q*escalas[i]):n)
  let d=0,ini=0
  for(const [fin,carriles,estructura] of tramos){
   for(let i=ini;i<fin;i++){
    const a=puntos[i],b=puntos[i+1],[dx,dz,largo]=dirs[i]
    const desde=d
    d+=largo
    if(estructura!=='superficie')continue
    const extremoA=a.join(','),extremoB=b.join(',')
    const id=extremoA<extremoB?extremoA+'|'+extremoB:extremoB+'|'+extremoA
    if(visitados.has(id))continue
    visitados.add(id)
    const ancho=carriles===2?3.17:1.69
    const [u,v]=normalesEje[i],[U,V]=normalesEje[i+1]
    // La normal de una junta en curva también desplaza el borde a lo
    // largo de la vía. Guardar ese componente para invertir la malla.
    const sesgoA=u*dx+v*dz,sesgoB=U*dx+V*dz
    const partes=ceil(largo/5.2),rumbo=Math.atan2(dx,-dz)
    if(partes>=partesMax)throw Error('Tramo de TransMilenio demasiado largo')
    const tramosBajos=new Set(),pieza=piezas.length/fila*partesMax
    piezas.push(a[0],a[1],b[0],b[1],u,v,U,V,largo,desde,ancho,escalas?escalas[i]:1,escalas?escalas[i+1]:1,carriles,partes,(lisa?1:0)+(faldon?2:0))
    for(let j=0;j<partes;j++){
     const t=(j+.5)/partes
     if(pasoDeRuta(mezcla(a[0],b[0],t),mezcla(a[1],b[1],t),rumbo,true)<-.065)tramosBajos.add(j)
    }
    if(!tramosBajos.size){
     registrar(a[0],a[1],b[0],b[1],dx,dz,largo,ancho*(escalas?(escalas[i]+escalas[i+1])/2:1))
     registrarLosa(pieza,1,a,b,normalesEje[i],normalesEje[i+1],ancho)
    }
    // Cada segmento empieza en la junta donde acaba el anterior.
    let q=null,normalB
    for(let j=0;j<partes;j++){
     if(tramosBajos.has(j)){q=null;continue}
     const t=j/partes,f=(j+1)/partes
     const punto=k=>[mezcla(a[0],b[0],k),mezcla(a[1],b[1],k)]
     const p=q??punto(t),normalA=q?normalB:[mezcla(u,U,t),mezcla(v,V,t)]
     q=punto(f);normalB=[mezcla(u,U,f),mezcla(v,V,f)]
     if(tramosBajos.size){
      registrar(p[0],p[1],q[0],q[1],dx,dz,largo/partes,ancho)
      registrarLosa(pieza+j,0,p,q,normalA,normalB,ancho)
     }
     const ix=celda((p[0]+q[0])*.5,ladoCelda),iz=celda((p[1]+q[1])*.5,ladoCelda)
     const k=clave(ix,iz)
     if(!bloques.has(k))bloques.set(k,{segmentos:[],caja:[Infinity,Infinity,-Infinity,-Infinity]})
     const {segmentos,caja}=bloques.get(k)
     let conBloques=0
     // La malla y el apoyo deben terminar juntos, incluso donde el eje
     // sigue en la Autonorte pero el borde sale hacia una vía transversal.
     // En puntas de retorno, normales() limita el inglete. La losa se
     // estrecha para girar y deja de tener un lateral de ancho constante.
     // Mantener la pintura allí sin atravesar la maniobra con un bloque.
     if(!lisa&&Math.abs(dz)>.85&&interiorAutonorte(p[0],p[1])&&
        normalA[1]*dx-normalA[0]*dz>.999&&normalB[1]*dx-normalB[0]*dz>.999){
      const x=p[0]+ancho*normalA[0],z=p[1]+ancho*normalA[1]
      const X=q[0]+ancho*normalB[0],Z=q[1]+ancho*normalB[1]
      if(interiorAutonorte(x,z)&&interiorAutonorte(X,Z)&&interiorAutonorte((x+X)/2,(z+Z)/2)&&
        !ensanchado(x,z)&&!ensanchado(X,Z)&&!ensanchado((x+X)/2,(z+Z)/2)){
       conBloques=1
       const s=desde+largo*t
       // Índice local de la banda de concreto. Compartir el tramo en
       // las juntas y no ampliar la búsqueda de todos los buses.
       const tramo={x:p[0],z:p[1],dx,dz,largo:desde+largo*f-s,ancho,s,
        sesgoA:mezcla(sesgoA,sesgoB,t),sesgoB:mezcla(sesgoA,sesgoB,f)}
       for(let u=celda(min(x,X)-.32,24);u<=celda(max(x,X)+.32,24);u++)
        for(let v=celda(min(z,Z)-.32,24);v<=celda(max(z,Z)+.32,24);v++){
         const k=clave(u,v)
         if(!bordes.has(k))bordes.set(k,[])
         bordes.get(k).push(tramo)
        }
      }
     }
     segmentos.push(2*(pieza+j)+conBloques)
     caja[0]=min(caja[0],p[0]-4,q[0]-4);caja[1]=min(caja[1],p[1]-4,q[1]-4)
     caja[2]=max(caja[2],p[0]+4,q[0]+4);caja[3]=max(caja[3],p[1]+4,q[1]+4)
    }
   }
   ini=fin
  }
 }
 return {bloques:Array.from(bloques.values(),b=>({segmentos:Uint32Array.from(b.segmentos),caja:b.caja})),indice,bordes,sectores,piezas:Float64Array.from(piezas),ejes:Float64Array.from(ejes)}
}

const {bloques,indice,bordes,sectores,piezas,ejes}=preparar()
function segmento(codigo){
 const e=abrir(floor(codigo/2))
 e.bloques=codigo%2===1
 return e
}
// Losas a ras, para las pruebas.
export const losasTM=()=>bloques.flatMap(b=>Array.from(b.segmentos,segmento))

function distanciaEje(s,x,z){
 const u=x-s.x,v=z-s.z,t=max(0,min(s.largo,u*s.dx+v*s.dz))
 return (u-t*s.dx)**2+(v-t*s.dz)**2
}
// Lo mismo para un eje del índice: x, z, dirección, largo y semiancho seguidos en `ejes`.
function distanciaIndice(k,x,z){
 const u=x-ejes[k],v=z-ejes[k+1],dx=ejes[k+2],dz=ejes[k+3],t=max(0,min(ejes[k+4],u*dx+v*dz))
 return (u-t*dx)**2+(v-t*dz)**2
}

export function enCarrilTM(x,z){
 const cercanos=indice.get(clave(celda(x,24),celda(z,24)))
 return cercanos?.some(k=>distanciaIndice(k,x,z)<busqueda**2)??false
}

export function invasionTM(x,z,radioExtra=0){
 const r=max(0,radioExtra)
 for(let i=celda(x-r,24);i<=celda(x+r,24);i++){
  for(let j=celda(z-r,24);j<=celda(z+r,24);j++){
   const cercanos=indice.get(clave(i,j))
   if(cercanos?.some(k=>distanciaIndice(k,x,z)<(ejes[k+5]+r)**2))return true
  }
 }
 return false
}

// Mismo patrón que la malla. La huella del neumático suaviza el bisel
// transversal, sin subir el carril entero ni los tableros elevados.
const pasoBloque=2.6,largoBloque=2.02,bisel=.13
const perfilBloque=[[0,bisel,.19,.334],[bisel,largoBloque-bisel,.334,.334],[largoBloque-bisel,largoBloque,.334,.19]]
export function realceTM(x,z,huella=0){
 const tramos=bordes.get(clave(celda(x,24),celda(z,24)))
 if(!tramos)return 0
 let apoyo=0
 for(const e of tramos){
  const u=x-e.x,v=z-e.z,w=v*e.dx-u*e.dz-e.ancho
  if(w<-.122-huella||w>.055+huella)continue
  const offset=w+e.ancho
  const t=(u*e.dx+v*e.dz-offset*e.sesgoA)/(1+offset*(e.sesgoB-e.sesgoA)/e.largo)
  if(!(t>=-.0006&&t<=e.largo+.0006))continue
  const fase=(e.s+t)%pasoBloque
  if(fase>=largoBloque)continue
  const lateral=min(1,(w+.122+huella)/(.046+huella),(.055+huella-w)/(.047+huella))
  apoyo=max(apoyo,.147*lateral*min(1,fase/bisel,(largoBloque-fase)/bisel))
  if(apoyo>=.147)return apoyo
 }
 return apoyo
}

function texturaRecorte(T,losas,i,j){
 const minX=i*256-128,minZ=j*256-243
 const x0=max(minX,floor(min(...losas.map(s=>s.x))/pasoMascara)*pasoMascara)
 const z0=max(minZ,floor(min(...losas.map(s=>s.z))/pasoMascara)*pasoMascara)
 const x1=min(minX+256,ceil(max(...losas.map(s=>s.X))/pasoMascara)*pasoMascara)
 const z1=min(minZ+256,ceil(max(...losas.map(s=>s.Z))/pasoMascara)*pasoMascara)
 const nx=(x1-x0)/pasoMascara,nz=(z1-z0)/pasoMascara
 if(nx<=0||nz<=0)return null
 const datos=new Uint8Array(nx*nz)
 for(const {x,z,X,Z,aristas} of losas){
  const a=max(0,floor((x-x0)/pasoMascara)),b=max(0,floor((z-z0)/pasoMascara))
  const c=min(nx,ceil((X-x0)/pasoMascara)),d=min(nz,ceil((Z-z0)/pasoMascara))
  // La componente vertical de cada arista es común a todos los texeles
  // de la fila. Conservar el orden de las sumas para mantener la máscara.
  const [[p0,q0,r0],[p1,q1,r1],[p2,q2,r2],[p3,q3,r3]]=aristas
  for(let j=b;j<d;j++){
   const v=z0+(j+.5)*pasoMascara
   const s0=q0*v,s1=q1*v,s2=q2*v,s3=q3*v
   for(let i=a,k=j*nx+a;i<c;i++,k++){
    const u=x0+(i+.5)*pasoMascara
    const distancia=min(rangoMascara,p0*u+s0+r0,p1*u+s1+r1,p2*u+s2+r2,p3*u+s3+r3)
    datos[k]=max(datos[k],Math.round(127.5+127.5*distancia/rangoMascara))
   }
  }
 }
 const textura=new T.DataTexture(datos,nx,nz,T.RedFormat)
 textura.magFilter=textura.minFilter=T.LinearFilter
 textura.needsUpdate=true
 const mapa=new T.Vector4(x0,z0,1/(x1-x0),1/(z1-z0))
 return {textura,mapa}
}

export function recortarSueloTM(T,mats){
 const suelos=['paving','old','pavers'].map(n=>mats[n]).filter(Boolean)
 return (g,i,j)=>{
  const codigos=sectores.get(clave(i,j))
  if(!codigos||g.userData.liberarCorteTM)return
  const objetos=g.children.filter(o=>{
   if(!o.material)return false
   const m=o.material
   return suelos.includes(m)||suelos.includes(recorteBase(m))&&recortesDe(m).length===1&&recortesDe(m)[0].tipo==='paso94'
  })
  if(!objetos.length)return
  const recorte=texturaRecorte(T,codigos.map(c=>abrirLosa(floor(c/2),c%2)),i,j)
  if(!recorte)return
  const {textura,mapa}=recorte,variantes=new Map()
  for(const o of objetos){
   const original=o.material
   let m=variantes.get(original)
   if(!m){
    m=conRecorte(T,original,{tipo:'carrilTM',textura,mapa})
    variantes.set(original,m)
   }
   o.material=m
  }
  g.userData.liberarCorteTM=()=>{
   textura.dispose()
   for(const m of variantes.values())m.dispose()
  }
 }
}

// Luz media de asphalt_02.webp: el tono de vértice se divide por ella para que la losa quede de su
// color y la foto sólo ponga el grano.
const mediaVia=[.113,.112,.099]
function malla(T,bloque,altura,material){
 const vertices=[],indices=[],colores=[],uvs=[],color=new T.Color(),[mr,mg,mb]=material.map?mediaVia:[1,1,1]
 function franja(e,t0,t1,u,v,h,tono,h1=h,h2=h1,h3=h){
  const [A,B,C,D]=e.cotas
  color.setHex(tono)
  const b=vertices.length/3
  for(const [t,w,alto] of [[t0,u,h],[t0,v,h1],[t1,v,h2],[t1,u,h3]]){
   const x=mezcla(e.p[0],e.q[0],t)+w*mezcla(e.normalA[0],e.normalB[0],t)
   const z=mezcla(e.p[1],e.q[1],t)+w*mezcla(e.normalA[1],e.normalB[1],t)
   const f=(w+e.ancho)/(2*e.ancho)
   // Las juntas y marcas usan los mismos triángulos que la losa.
   const y=t<=f?A+(B-A)*(f-t)+(C-A)*t:A+(C-A)*f+(D-A)*(t-f)
   vertices.push(x,y+alto,z)
   colores.push(color.r/mr,color.g/mg,color.b/mb);uvs.push(x/6.3,z/6.3)
  }
  indices.push(b,b+1,b+2,b,b+2,b+3)
 }
 for(const codigo of bloque.segmentos){
  const e=segmento(codigo)
  const w=e.ancho,d=e.f-e.s,r=1/e.escala
  const cota=(p,n,u)=>altura(p[0]+u*n[0],p[1]+u*n[1])
  const losa=floor((e.s+e.f)/9.6)
  e.cotas=[cota(e.p,e.normalA,-w),cota(e.p,e.normalA,w),cota(e.q,e.normalB,w),cota(e.q,e.normalB,-w)]
  // En el Eje Ambiental el bus rueda sobre adoquín rojo (avenidaJimenezDatos.js).
  const adoquin=sobreAdoquin(e.p[0],e.p[1])
  franja(e,0,1,-w,w,.186,(adoquin?[0x7a4436,0x7d4637,0x784235,0x7c4538]:[0x646263,0x676565,0x666364,0x646163])[(losa+4)%4])
  if(e.faldon){
   // Canto de la losa. El suelo de al lado puede ir 15 cm más abajo y por debajo de la losa está recortado:
   // sin canto se veía el fondo como una raya blanca a pedazos.
   franja(e,0,1,w,w,.186,0x8f8b84,-.06,-.06,.186)
   franja(e,0,1,-w,-w,-.06,0x8f8b84,.186,.186,-.06)
  }
  if(e.lisa)continue
  franja(e,0,1,-w+.12*r,-w+.23*r,.194,0xc3bdb1)
  // En la Autonorte el costado derecho de la troncal linda con el
  // tráfico mixto. Delimitar sólo los tramos longitudinales de superficie.
  const norte=e.bloques
  franja(e,0,1,w-.23*r,w-.12*r,.194,norte?0xead095:0xc3bdb1)
  if(norte){
   // Segregadores de concreto con costados inclinados y extremos
   // rebajados. La fase es la distancia de ruta, incluso al cambiar de lote.
   for(let i=floor(e.s/pasoBloque)*pasoBloque;i<e.f;i+=pasoBloque){
    const tono=Math.round(i/pasoBloque)%3?0xc79445:0xb78b51
    for(const [a,b,y,Y] of perfilBloque){
     const s=max(i+a,e.s),f=min(i+b,e.f)
     if(f-s<.001)continue
     const u=(s-e.s)/d,v=(f-e.s)/d
     const A=mezcla(y,Y,(s-i-a)/(b-a)),B=mezcla(y,Y,(f-i-a)/(b-a))
     franja(e,u,v,w-.122,w-.076,.182,0x79634a,A,B,.182)
     franja(e,u,v,w-.076,w+.008,A,a===0?0xf4dda0:tono,A,B,B)
     franja(e,u,v,w+.008,w+.055,A,0x8b6c45,.182,.182,B)
    }
   }
  }
  if(!adoquin)for(let i=floor(e.s/4.8)*4.8;i<e.f;i+=4.8){
   const t0=max(0,(i-e.s)/d),t1=min(1,(i+.042-e.s)/d)
   if(t1>t0)franja(e,t0,t1,-w+.23*r,w-.23*r,.191,0x4b4847)
  }
  if(e.carriles===2)for(let i=floor(e.s/7.5)*7.5;i<e.f;i+=7.5){
   const t0=max(0,(i-e.s)/d),t1=min(1,(i+2.7-e.s)/d)
   if(t1>t0)franja(e,t0,t1,-.045,.045,.194,0xb8b3a9)
  }
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
 geo.setAttribute('color',new T.Float32BufferAttribute(colores,3))
 geo.setAttribute('uv',new T.Float32BufferAttribute(uvs,2))
 geo.setIndex(indices)
 geo.computeVertexNormals()
 geo.computeBoundingSphere()
 const mesh=new T.Mesh(geo,material)
 mesh.receiveShadow=true
 mesh.matrixAutoUpdate=false
 return mesh
}

export function carrilTM(T,scene,altura,_offsetPuente,via){
 // Los tableros se dibujan en viaductos.js. Aquí solo entran tramos en superficie.
 const conjunto=new T.Group(),activos=new Map(),pendientes=new Set()
 // El mismo programa de la calle, así recibe la sombra de carros, buses y gente. Con un material
 // propio la troncal entera, y la Caracas bajo el metro con ella, quedaba sin esas sombras.
 const desfase={polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1}
 const material=via?.isMaterial?Object.assign(via.clone(),desfase,{onBeforeCompile:via.onBeforeCompile,customProgramCacheKey:via.customProgramCacheKey})
  :new T.MeshLambertMaterial({vertexColors:true,...desfase})
 conjunto.name='Calzada exclusiva TransMilenio'
 scene.add(conjunto)
 let anteriorX=Infinity,anteriorZ=Infinity
 function levantar(bloque){
  const mesh=malla(T,bloque,altura,material)
  conjunto.add(mesh)
  activos.set(bloque,mesh)
 }
 function actualizar(x,z){
  if(hypot(x-anteriorX,z-anteriorZ)<20)return
  anteriorX=x;anteriorZ=z
  for(const bloque of bloques){
   const d=distanciaCaja(x,z,bloque.caja),mesh=activos.get(bloque)
   if(mesh&&d>radioRetiro+plan.lejos){
    conjunto.remove(mesh)
    mesh.geometry.dispose()
    activos.delete(bloque)
   }else if(!mesh&&d<radioCarga+plan.lejos&&!pendientes.has(bloque)){
    if(altura!==alturaMDT){
     levantar(bloque)
     continue
    }
    const [a,b,c,h]=bloque.caja
    pendientes.add(bloque)
    Promise.allSettled([cargarPagina(a,b),cargarPagina(c,b),cargarPagina(a,h),cargarPagina(c,h)]).then(()=>{
     pendientes.delete(bloque)
     if(distanciaCaja(anteriorX,anteriorZ,bloque.caja)<radioRetiro+plan.lejos)levantar(bloque)
    })
   }
  }
 }
 return {actualizar}
}
