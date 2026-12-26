import {R} from './nivelGrafico.js'
import {sereno} from './luzDelDia.js'
const serenoActivo=()=>sereno.value[2]>0
// Segundos que una fachada tapada conserva su espejo, y los que otra mucho más
// grande tiene que esperar para quitárselo.
const ESPERA=.5,CEDE=.7
// Los paños cuya U empieza aquí no piden espejo. El sombreador del vidrio sólo usa la parte decimal de U y su parte entera
// por .313: con 4.000 el cuarto que se ve por la ventana es el mismo.
const SIN_ESPEJO=-4000
// Cada lote aporta candidatos sólo mientras su geometría está en escena.
// Extracción en el alta del lote. Se conservan sólo los contornos 2D en el plano de la fachada.
export function planos(T,camera,lienzo={width:707,height:1240},cupos=3){
 const lotes=new Map(),A=new T.Vector3(),B=new T.Vector3(),C=new T.Vector3()
 const e1=new T.Vector3(),e2=new T.Vector3(),dir=new T.Vector3()
 const reserva=()=>({normal:new T.Vector3(),constante:0,peso:0,marco:{},falta:0,ultimo:1,debil:0})
 // capa: dónde vive su imagen. Los espejos cambian de turno, no de capa.
 const activos=Array.from({length:cupos},(_,capa)=>({...reserva(),capa})),elegidos=Array(cupos).fill(null)
 const vista=new T.Frustum(),pv=new T.Matrix4()
 const {abs,min,max,round}=Math,rampa=T.MathUtils.smoothstep
 let anterior=0,revision=0
 // Extraer paños durante la generación de la cuadra. La lista preparada
 // permanece fuera de la selección hasta que su malla entra en escena.
 const listos=new WeakMap()
 function* anticipar(mesh){
  if(listos.has(mesh)||lotes.has(mesh))return
  listos.set(mesh,yield* extraer(mesh))
 }
 function agregar(mesh,caja){
  if(lotes.has(mesh))return
  if(!listos.has(mesh))for(const _ of anticipar(mesh)){}
  const datos=listos.get(mesh)
  listos.delete(mesh)
  if(datos){lotes.set(mesh,{mesh,caja,...datos});revision++}
 }
 function* extraer(mesh){
  const datos=mesh.material?.userData
  if(!datos?.espejo||datos.soloEntorno||lotes.has(mesh))return
  const {attributes:{position:p,uv},index}=mesh.geometry
  const indices=index?.array,total=indices?.length??p.count
  const grupos=new Map(),m=mesh.matrixWorld
  for(let k=0;k<total;k+=3){
   if(k&&k%4608===0)yield
   const i=indices?indices[k]:k
   // En urbano la UV distingue medianeras, retornos y cubiertas de
   // ventanales. Los valores bajo -15 corresponden a torres acristaladas.
   if(datos.urbano&&uv){
    const v=uv.getY(i)
    if(v<0?v>=-15:uv.getX(i)%1024>=512)continue
   }
   if(uv&&!datos.urbano&&uv.getX(i)<SIN_ESPEJO/2)continue
   A.fromBufferAttribute(p,i).applyMatrix4(m)
   B.fromBufferAttribute(p,indices?indices[k+1]:k+1).applyMatrix4(m)
   C.fromBufferAttribute(p,indices?indices[k+2]:k+2).applyMatrix4(m)
   const n=e1.subVectors(B,A).cross(e2.subVectors(C,A))
   const a=n.x*n.x+n.z*n.z
   if(a<.014||n.y*n.y>.0009*a)continue
   const area=Math.sqrt(a)
   const x=n.x/area,z=n.z/area,c=-(x*A.x+z*A.z)
   let ta=z*A.x-x*A.z,tb=z*B.x-x*B.z,tc=z*C.x-x*C.z
   // Agrupar hojas contiguas sin extender virtualmente un frente a la cuadra entera.
   // El recorte del espejo empieza a 23 mm. Agrupar caras separadas por
   // decímetros hacía que la cámara viera el propio vidrio delante de ella.
   const id=round(x*1000)+','+round(z*1000)+','+round(c*100)+','+round((ta+tb+tc)/60)
   let g=grupos.get(id)
   if(!g){
    g={x,z,c,l:ta,r:ta,b:A.y,h:A.y,area:0,panos:[],doble:mesh.material.side===T.DoubleSide}
    grupos.set(id,g)
   }else{
    ta=g.z*A.x-g.x*A.z;tb=g.z*B.x-g.x*B.z;tc=g.z*C.x-g.x*C.z
   }
   g.panos.push(ta,A.y,tb,B.y,tc,C.y)
   g.l=min(g.l,ta,tb,tc);g.r=max(g.r,ta,tb,tc)
   g.b=min(g.b,A.y,B.y,C.y);g.h=max(g.h,A.y,B.y,C.y)
   g.area+=area*.5
  }
  const lista=[],frentes=new Map()
  let pasos=0
  for(const g of grupos.values()){
   if(++pasos%256===0)yield
   if(g.r-g.l<.36||g.h-g.b<.36||g.area<.52)continue
   // Extremos de cada paño en el mundo. Son constantes en todas las vistas.
   g.x0=g.z*g.l-g.c*g.x;g.z0=-g.x*g.l-g.c*g.z
   g.x1=g.z*g.r-g.c*g.x;g.z1=-g.x*g.r-g.c*g.z
   g.prioridad=(datos.urbano ? .64 : datos.balcony ? 1.15 : 1)*min(1,g.area/((g.r-g.l)*(g.h-g.b))+.35)
   // Guardar el área real de vidrio (sin los huecos entre plantas).
   // Permite descartar grupos diminutos sin calcular su proyección completa.
   g.areaUtil=min(g.area,(g.r-g.l)*(g.h-g.b))
   // Las dos mitades de una misma ventana pueden caer en grupos de
   // triángulos diferentes. Encuadrar el frente físico completo una vez.
   const clave=round(g.x*1000)+','+round(g.z*1000)+','+round(g.c*100)
   let partes=frentes.get(clave)
   if(!partes){partes=[];frentes.set(clave,partes)}
   partes.push(g)
   lista.push(g)
  }
  const vecinos=[]
  for(const partes of frentes.values()){
   if(++pasos%256===0)yield
   partes.sort((a,b)=>a.l-b.l)
   let f
   for(const g of partes){
    if(!f||g.l>f.r+4){
     f={l:g.l,r:g.r,b:g.b,h:g.h,x:g.x,z:g.z,c:g.c,prioridad:0,area:0}
     vecinos.push(f)
    }
    f.r=max(f.r,g.r);f.b=min(f.b,g.b);f.h=max(f.h,g.h)
    f.prioridad=max(f.prioridad,g.prioridad)
    f.area+=g.areaUtil
    g.f=f
   }
  }
  // Los paneles de un mismo edificio suelen llegar juntos. Conservar su
  // orden (también en empates) y descartar tramos completos fuera de cámara.
  if(!lista.length)return
  const tramos=[]
  if(lista.length>=32)for(let i=0;i<lista.length;i+=16){
   const fin=min(lista.length,i+16),caja=new T.Box3()
   for(let j=i;j<fin;j++){
    const g=lista[j]
    caja.expandByPoint(A.set(g.x0,g.b,g.z0))
    caja.expandByPoint(B.set(g.x1,g.h,g.z1))
   }
   tramos.push(caja.expandByScalar(.001))
   if((i&1023)===1008)yield
  }
  // Guardarlos en columnas: como un objeto por vidrio, con sus decimales sueltos y su propio arreglo de paños, en la
  // Autopista eran 41.000 objetos y 20 MB. Mismos números y mismo orden.
  const medidas=new Float64Array(lista.length*7),desde=new Uint32Array(lista.length+1),frente=lista.map(g=>g.f)
  for(let i=0;i<lista.length;i++)desde[i+1]=desde[i]+lista[i].panos.length
  const panos=new Float32Array(desde[lista.length])
  for(let i=0,k=0;i<lista.length;i++,k+=7){
   const g=lista[i]
   medidas[k]=g.x;medidas[k+1]=g.z;medidas[k+2]=g.c;medidas[k+3]=g.l;medidas[k+4]=g.r;medidas[k+5]=g.b;medidas[k+6]=g.h
   panos.set(g.panos,desde[i])
   if((i&1023)===1023)yield
  }
  return {vidrios:{total:lista.length,doble:lista[0].doble,medidas,desde,panos,frente},vecinos,tramos}
 }
 // El vidrio que se está mirando. Uno solo para todos: no crear objetos en cada cuadro.
 const g={x:.1,z:.1,c:.1,l:.1,r:.1,b:.1,h:.1,x0:.1,z0:.1,x1:.1,z1:.1,doble:false,panos:null,desde:0,hasta:0,f:null}
 function mirar(v,i){
  const m=v.medidas,k=i*7
  g.x=m[k];g.z=m[k+1];g.c=m[k+2];g.l=m[k+3];g.r=m[k+4];g.b=m[k+5];g.h=m[k+6]
  g.doble=v.doble;g.panos=v.panos;g.desde=v.desde[i];g.hasta=v.desde[i+1];g.f=v.frente[i]
 }
 function quitar(mesh){listos.delete(mesh);if(lotes.delete(mesh))revision++}
 // Comprobar el impacto sólo en las cajas que cruza el eje de visión.
 // En la base (tangente, altura) el orden de cada cara es antihorario.
 function impacto({panos,desde,hasta},u,y){
  for(let i=desde;i<hasta;i+=6){
   const a=panos[i]-u,b=panos[i+1]-y,c=panos[i+2]-u,f=panos[i+3]-y
   if(a*f-b*c<-.00001)continue
   const e=panos[i+4]-u,h=panos[i+5]-y
   if(c*h-f*e>=-.00001&&e*b-h*a>=-.00001)return true
  }
  return false
 }
 // Muestreo de visibilidad. Los rayos de la cuadrícula sólo participan
 // dentro del rectángulo proyectado del vidrio. En cada uno gana la
 // superficie más cercana, aunque otra fachada quede centrada detrás.
 // Con 13 x 21 rayos una fachada angosta o medio tapada caía entre dos muestras y soltaba su
 // espejo varias veces por segundo (source/medir_reparto_espejos.mjs).
 // El modo anterior (?reflejo=vivo) y el celular conservan la muestra gruesa.
 const fina=cupos>3&&serenoActivo()
 let corta=fina?26:13,larga=fina?42:21,total=corta*larga,prof=new Float64Array(total),dueno=new Array(total)
 let rx=new Float64Array(total),ry=new Float64Array(total),rz=new Float64Array(total),densidad=1
 // Un vidrio más chico que una celda se escapa entre dos rayos: la cuadrícula se afina con el tamaño mínimo.
 function afinar(){
  const k=fina?min(3,max(1,43/R.tamano)):1
  if(k===densidad)return
  densidad=k;corta=round(26*k);larga=round(42*k);total=corta*larga
  prof=new Float64Array(total);dueno=new Array(total);rx=new Float64Array(total);ry=new Float64Array(total);rz=new Float64Array(total)
 }
 let nx,ny,paso=0
 const visibles=[]
 function preparar(){
  afinar()
  const m=camera.matrixWorld.elements,l=camera.projectionMatrix.elements
  nx=l[0]>l[5]?corta:larga;ny=total/nx
  for(let k=0,j=0;j<ny;j++){
   const y=((j+.5)*2/ny-1)/l[5]
   for(let i=0;i<nx;i++,k++){
    const x=((i+.5)*2/nx-1)/l[0]
    rx[k]=m[0]*x+m[4]*y-m[8]
    ry[k]=m[1]*x+m[5]*y-m[9]
    rz[k]=m[2]*x+m[6]*y-m[10]
   }
  }
  prof.fill(Infinity);dueno.fill(null)
 }
 function proyectar(g,dist,signo,ojo){
  const m=pv.elements
  // Extremos del vidrio en el mundo.
  g.x0=g.z*g.l-g.c*g.x;g.z0=-g.x*g.l-g.c*g.z
  g.x1=g.z*g.r-g.c*g.x;g.z1=-g.x*g.r-g.c*g.z
  let x0=1,x1=-1,y0=1,y1=-1,detras=0
  for(let j=0;j<2;j++){
   const x=j?g.x1:g.x0,z=j?g.z1:g.z0
   const a=m[0]*x+m[8]*z+m[12],b=m[1]*x+m[9]*z+m[13],c=m[3]*x+m[11]*z+m[15]
   for(let i=0;i<2;i++){
    const h=i?g.h:g.b,w=c+m[7]*h
    if(w<.02){detras++;continue}
    const xx=(a+m[4]*h)/w,yy=(b+m[5]*h)/w
    x0=min(x0,xx);x1=max(x1,xx);y0=min(y0,yy);y1=max(y1,yy)
   }
  }
  if(detras===4)return
  if(detras){x0=y0=-1;x1=y1=1}
  if(x1>-1&&x0<1&&y1>-1&&y0<1)g.f.enCuadro=paso
  const iniX=max(0,Math.ceil((x0+1)*nx*.5-.5)),finX=min(nx-1,Math.floor((x1+1)*nx*.5-.5))
  if(iniX>finX)return
  const iniY=max(0,Math.ceil((y0+1)*ny*.5-.5)),finY=min(ny-1,Math.floor((y1+1)*ny*.5-.5))
  for(let j=iniY;j<=finY;j++){
   for(let k=j*nx+iniX,fin=j*nx+finX;k<=fin;k++){
    const frente=-signo*(rx[k]*g.x+rz[k]*g.z)
    if(frente<=.005)continue
    const t=dist/frente
    if(t>=prof[k])continue
    const y=camera.position.y+ry[k]*t
    if(y<g.b||y>g.h)continue
    const u=ojo+(rx[k]*g.z-rz[k]*g.x)*t
    if(u<g.l||u>g.r||!impacto(g,u,y))continue
    prof[k]=t;dueno[k]=g.f
   }
  }
 }
 function coincide(p,f,tol=.012){
  return f&&p.peso>0&&f.signo*(p.normal.x*f.x+p.normal.z*f.z)>.9999995&&
   abs(p.normal.dot(camera.position)+p.constante-f.dist)<tol
 }
 // El mismo pase cubre hojas próximas y retranqueadas. Incluirlas en
 // la ventana de captura aunque el giro cambie cuál está en el centro.
 // La planta baja y los pisos altos suelen usar distintos materiales.
 // Recalcular sólo al elegir el frente y cuando cambien los lotes cargados.
 function encuadre(f,s){
  const lado=s>0?'anverso':'reverso'
  if(f[lado]?.revision===revision)return f[lado]
  let l=f.l,r=f.r,b=f.b,h=f.h
  // Tres metros cubren el hueco lateral de 2 m y el retranqueo de 1,51 m.
  const x0=f.z*l-f.x*f.c,x1=f.z*r-f.x*f.c,z0=-f.x*l-f.z*f.c,z1=-f.x*r-f.z*f.c
  const xmin=min(x0,x1)-3,xmax=max(x0,x1)+3,zmin=min(z0,z1)-3,zmax=max(z0,z1)+3
  for(const {vecinos,caja} of lotes.values()){
   if(caja&&(caja.max.x<xmin||caja.min.x>xmax||caja.max.z<zmin||caja.min.z>zmax||
     caja.max.y<f.b-2||caja.min.y>f.h+2))continue
   for(const q of vecinos){
    if(f===q||q.b>f.h+2||f.b>q.h+2)continue
    const dot=f.x*q.x+f.z*q.z
    if(dot<.99999)continue
    // Convertir la tangente del vecino a las coordenadas del frente.
    const cruz=f.x*q.z-f.z*q.x
    const u0=q.l*dot+q.c*cruz,u1=q.r*dot+q.c*cruz
    if(u0>f.r+2||u1<f.l-2)continue
    const delta=s*(f.c-dot*q.c+cruz*.5*(q.l+q.r))
    // Incluir todo el intervalo de 1,50 m que puntúa el selector, con
    // margen para la precisión de las posiciones en Float32.
    if(delta< -1.51||delta>.30)continue
    l=min(l,u0);r=max(r,u1);b=min(b,q.b);h=max(h,q.h)
   }
  }
  return f[lado]={l:s>0?l:-r,r:s>0?r:-l,b,h,revision}
 }
 // marcha: 0 a pie, 1 desde unos 40 km/h. freno: sólo el reflejo
 // anterior (?reflejo=vivo) apaga el espejo al correr. Quitarlo dejaba los vidrios planos.
 let marcha=0,freno=1
 const aLaVista=f=>f?.paso===paso&&f.n>0
 function actualizar(p,f,dt){
  if(p.peso>0&&!coincide(p,f,.30)){
   if(p.normal.dot(camera.position)+p.constante<.1){p.peso=0;p.f=null}
   else{
    const fin=p===activos[cupos-1]&&!f
    // Lo que sigue a la vista se despide despacio: a pie no se nota y en
    // marcha era un salto de contenido en el vidrio del costado.
    const demora=fin&&(!marcha||!aLaVista(p.f))?(p.f?.paso!==paso||p.f.n<=4?.03:.08):
     marcha>.3&&!aLaVista(p.f)?.06:.115+.45*marcha
    p.peso=max(0,p.peso-dt/demora)
    if(!p.peso)p.f=null
   }
  }else if(f){
   const s=f.signo
   p.normal.set(s*f.x,0,s*f.z)
   p.constante=s*f.c
   p.marco=encuadre(f,s)
   if(p.f!==f){p.falta=p.debil=0;p.ultimo=f.n}
   p.f=f;p.alcance=f.alcance
   // En marcha el espejo entra según lo que el frente ocupa en pantalla, no
   // según el reloj. A más de 60 km/h cede a los rayos, que no cambian.
   const meta=f.peso*freno*(1+(rampa(f.n,4,22)-1)*marcha)
   p.peso+=max(-dt/(.115+.45*marcha),min(dt/(.12+.6*marcha),meta-p.peso))
  }
 }
 // Sólo se reutiliza la proyección del vidrio estático. La selección,
 // las transiciones y las imágenes reflejadas siguen vivas en cada cuadro.
 const mundo=new T.Matrix4(),inversa=new T.Matrix4(),proyeccion=new T.Matrix4(),posicion=new T.Vector3()
 let tamano=0,ultima=-1,ancho,alto,central=null
 function proyectarVista(){
  let repetir=ultima===revision&&tamano===R.tamano&&ancho===lienzo.width&&alto===lienzo.height&&
   posicion.equals(camera.position)&&mundo.equals(camera.matrixWorld)&&
   inversa.equals(camera.matrixWorldInverse)&&proyeccion.equals(camera.projectionMatrix)
  if(repetir){
   for(const lote of lotes.values()){
    const {mesh}=lote
    if(lote.visible!==(mesh.visible&&mesh.parent?.visible!==false)){repetir=false;break}
   }
   if(repetir)return central
  }
  tamano=R.tamano;ultima=revision;ancho=lienzo.width;alto=lienzo.height
  posicion.copy(camera.position);mundo.copy(camera.matrixWorld)
  inversa.copy(camera.matrixWorldInverse);proyeccion.copy(camera.projectionMatrix)
  visibles.length=0
  const p=camera.position,lente=camera.projectionMatrix.elements
  dir.setFromMatrixColumn(camera.matrixWorld,2).negate()
  vista.setFromProjectionMatrix(pv.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
  const escala=lente[0]*lente[5]*.25,pixeles=lienzo.width*lienzo.height
  // Lado en píxeles de una pantalla de 1080: el mismo tamaño aparente en cualquier resolución.
  const parte=R.tamano*R.tamano/(1080*1920),lado=R.tamano/43
  preparar();paso++
  let centro=null,primero=Infinity
  for(const lote of lotes.values()){
   const {mesh,vidrios,caja,tramos}=lote
   lote.visible=mesh.visible&&mesh.parent?.visible!==false
   if(!lote.visible||(caja&&!vista.intersectsBox(caja)))continue
   for(let i=0;i<vidrios.total;i++){
    if(!(i&15)&&tramos.length&&!vista.intersectsBox(tramos[i>>4])){i+=15;continue}
    mirar(vidrios,i)
    const d=g.x*p.x+g.z*p.z+g.c,dist=abs(d)
    if(dist<.16||(!g.doble&&d<0))continue
    const f=g.f,area=f.area*escala,signo=d<0?-1:1
    const ojo=p.x*g.z-p.z*g.x,lateral=max(0,g.l-ojo,ojo-g.r)
    const minimo=dist*dist+lateral*lateral
    if(area*pixeles<4*min(1,lado*lado)*minimo)continue
    const frente=-signo*(g.x*dir.x+g.z*dir.z)
    if(frente>.015){
     const t=dist/frente,y=p.y+t*dir.y
     if(t<primero&&y>=g.b&&y<=g.h){
      const u=ojo+t*(dir.x*g.z-dir.z*g.x)
      if(u>=g.l&&u<=g.r&&impacto(g,u,y)){
       centro=f;primero=t
      }
     }
    }
    if(centro!==f&&area<parte*minimo)continue
    if(f.paso!==paso){f.paso=paso;f.n=0}
    if(area>=parte*minimo)proyectar(g,dist,signo,ojo)
   }
  }
  for(const f of dueno)if(f){f.guardada=false;if(f.n++===0)visibles.push(f)}
  // La que tiene espejo y sigue en cuadro no lo suelta porque un árbol o un bus
  // la tape un instante: conserva el puntaje que traía hasta que venza ESPERA.
  for(const p of activos){
   const f=p.f
   if(!serenoActivo()||!p.peso||f?.enCuadro!==paso||f.n||p.falta>=ESPERA)continue
   f.n=p.ultimo;f.guardada=true;visibles.push(f)
  }
  // Ponderar una vez por frente que ganó al menos un rayo. El central
  // también participa si el vidrio es más estrecho que la cuadrícula.
  for(let i=-1;i<visibles.length;i++){
   const f=i<0?centro:visibles[i]
   if(!f||i<0&&f.n)continue
   const normal=f.x*p.x+f.z*p.z+f.c
   f.signo=normal<0?-1:1;f.dist=abs(normal)
   const u=p.x*f.z-p.z*f.x,du=max(0,f.l-u,u-f.r),dy=max(0,f.b-p.y,p.y-f.h)
   f.alcance=Math.sqrt(normal*normal+du*du+dy*dy)
   // Lejos y muy rápido el vidrio usa el reflejo sereno (optica.js): ahí no hay
   // espejo que pintar. De cerca lo funde el sombreador, por distancia.
   f.peso=rampa(f.area*escala*pixeles*f.dist/(f.alcance**3),4*lado*lado,24*lado*lado)*(serenoActivo()?+(f.alcance<sereno.value[1]):1)
  }
  central=centro
  return centro
 }
 function elegir(ahora=performance.now(),rapidez=0){
  // La misma lógica a cualquier velocidad: con las demoras de marcha, a 110 km/h la
  // fachada ya había pasado cuando entraba su espejo.
  marcha=sereno.value[2]?0:rampa(rapidez,3,12);freno=sereno.value[2]?1:1-rampa(rapidez,17,100/3.6)
  const dt=min(.0334,max(0,(ahora-anterior)*.001));anterior=ahora
  // Cuando sólo quedan el cubo y los rayos, no proyectar ni ordenar
  // fachadas. Esperar al final del fundido para no apagar ningún frente.
  if(!freno&&activos.every(p=>!p.peso))return null
  const centro=proyectarVista()
  for(const p of activos)if(p.f){
   if(!p.f.guardada){p.falta=0;p.ultimo=p.f.n||1}
   // La vista quieta no se vuelve a proyectar: vencer aquí la espera.
   else if((p.falta+=dt)>=ESPERA){p.f.peso=0;p.f.n=0}
  }
  // El rayo central sigue resolviendo hasta una ventana diminuta. Los
  // demás espejos se reparten por superficie visible y continuidad.
  // En marcha, el que cruza el centro cambia a cada rato: no le quita el
  // cupo a una fachada del costado si apenas ocupa pantalla.
  const vigente=f=>activos.some(p=>coincide(p,f))
  // Con espejo se resiste un cambio de un instante, no uno sostenido: si otra
  // fachada ocupa mucho más durante CEDE segundos, el titular pierde la ventaja.
  // La que está al lado del jugador entra de una vez, aunque todas tengan ventaja.
  const valor=f=>f.n*(.82+.18*f.prioridad)*(1+130*(1-rampa(f.alcance,4,10)))/(1+.03*f.alcance)
  if(serenoActivo()){
   let espera=0
   for(const f of visibles)if(f.peso&&!vigente(f))espera=max(espera,valor(f))
   for(const p of activos)p.debil=p.peso&&p.f?.n&&valor(p.f)*3<espera?p.debil+dt:0
  }
  const titular=f=>activos.find(p=>coincide(p,f)).debil>CEDE?3:25
  elegidos[0]=!serenoActivo()&&centro?.peso&&(marcha<.5||centro.n>=9||vigente(centro))?centro:null
  // Con cientos de vidrios chicos a la vista, sólo se sortean los que pueden ganar un espejo.
  let sorteo=visibles
  if(serenoActivo()){
   for(const f of visibles)f.orden=f.peso?valor(f)*(vigente(f)?titular(f):1):0
   sorteo=visibles.filter(f=>f.orden>0).sort((a,b)=>b.orden-a.orden).slice(0,2*R.espejos+12)
  }
  for(let i=elegidos[0]?1:0;i<cupos;i++){
   if(i>=R.espejos){elegidos[i]=null;continue}
   let mejor=0,elegido=null
   for(const f of sorteo){
    if(!f.peso)continue
    const sigue=!serenoActivo()&&vigente(f)
    if(!serenoActivo()&&f.n<(i===0?1:i===1?(sigue?1:3+9*marcha):(sigue?9-6*marcha:18)))continue
    // Con el reflejo sereno, la fachada que tiene espejo lo conserva mientras se vea,
    // y la que está al lado del jugador siempre pasa primero: antes, al alejarse unos
    // pasos, la ventana lo perdía y lo recuperaba según lo que ocupara en pantalla.
    let puntos=serenoActivo()?f.orden:f.n*(.82+.18*f.prioridad)*(sigue?1.65+2.6*marcha:1)/(1+0.01*f.alcance)
    if(i>0&&!serenoActivo())for(const h of visibles){
     if(h===f||elegidos.indexOf(h)>=0&&elegidos.indexOf(h)<i)continue
     const delta=h.dist-f.dist
     if(!serenoActivo()&&delta>.3&&delta<1.50&&f.signo*h.signo*(f.x*h.x+f.z*h.z)>.99999)puntos+=h.n
    }
    // Los castigos sólo bajan el puntaje: si ya perdió, no hace falta seguir.
    for(let j=0;j<i&&puntos>mejor;j++){
     const h=elegidos[j]
     if(!h)continue
     const comun=f.signo*h.signo*(f.x*h.x+f.z*h.z),delta=f.dist-h.dist
     if(f===h||comun>.99999&&delta>-.29&&delta<1.45){puntos=0;break}
     // Evitar gastar todas las cámaras en variantes de un mismo frente.
     if(abs(delta)<3.5)puntos*=1-0.05*rampa(comun,.92,1)
    }
    if(puntos>mejor){mejor=puntos;elegido=f}
   }
   elegidos[i]=elegido
  }
  // Dos hojas casi coplanares (hasta 30 cm) comparten espejo. En marcha, pasar
  // el plano de una a otra corría la imagen de las dos: conservar el actual.
  if(marcha>.1)for(let i=0;i<cupos;i++){
   const f=elegidos[i]
   if(!f||vigente(f))continue
   for(const p of activos)if(p.f!==f&&aLaVista(p.f)&&coincide(p,f,.30)&&p.f.n*3>=f.n&&!elegidos.includes(p.f)){elegidos[i]=p.f;break}
  }
  // Resolver la asignación de todas las cámaras antes de tocar los pesos.
  // Una fachada pasa del centro al lateral sin apagarse en el intercambio.
  const ocupadas=asignar()
  for(let i=0;i<cupos;i++)actualizar(ocupadas[i],elegidos[i],dt)
  return activos[0].peso>0?activos[0]:null
 }
 const destino=Array(cupos).fill(null)
 function asignar(){
  destino.fill(null)
  for(let i=0;i<cupos;i++)if(elegidos[i]){
   for(const p of activos)if(coincide(p,elegidos[i],.30)&&!destino.includes(p)){destino[i]=p;break}
  }
  for(let i=0;i<cupos;i++)if(!destino[i]){
   for(const p of activos)if(!destino.includes(p)&&(!destino[i]||(elegidos[i]?p.peso<destino[i].peso:p.peso>destino[i].peso)))destino[i]=p
  }
  for(let i=0;i<cupos;i++)activos[i]=destino[i]
  return activos
 }
 return {agregar,anticipar,quitar,elegir,todos:()=>activos,segundo:()=>activos[1].peso>0?activos[1]:null,tercero:()=>activos[2].peso>0?activos[2]:null}
}
