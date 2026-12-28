import {cuadro} from './turnos.js'
import {plan} from './planificador.js'
import {plano94} from './ramales94.js'
import {anden94,mallasCruces94} from './cruces94.js'
import {altura as alturaMDT,cargarPagina} from './relieve.js'

const PAVIMENTO=.185
const PROFUNDIDAD=5.8
// Rasante de las rampas: pendiente constante con acuerdos verticales
// parabólicos arriba (boca) y abajo, en vez de una curva en S cuya
// pendiente máxima era 1,5 veces la media (11 %). Llega al fondo a ~77 m.
const PENDIENTE=.085,ACUERDO_ALTO=10,ACUERDO_BAJO=8
const LARGO_RAMPA=PROFUNDIDAD/PENDIENTE+(ACUERDO_ALTO+ACUERDO_BAJO)/2
function rasante(d){
 if(d<=0)return 0
 if(d<ACUERDO_ALTO)return PENDIENTE*d*d/(2*ACUERDO_ALTO)
 if(d>=LARGO_RAMPA)return PROFUNDIDAD
 const resto=LARGO_RAMPA-d
 if(resto<ACUERDO_BAJO)return PROFUNDIDAD-PENDIENTE*resto*resto/(2*ACUERDO_BAJO)
 return PENDIENTE*(d-ACUERDO_ALTO/2)
}
const CELDA=6
const CELDA_RASANTE=12
const anchura=n=>Math.max(2.38,n*1.58+.44)
const suavizar=t=>t*t*(3-2*t)

function contiene(x,z,segmentos){
 let dentro=false
 for(let i=0;i<segmentos.length;i++){
  const s=segmentos[i]
  if(z>=s.minZ&&z<s.maxZ&&x<s.dx*(z-s.z)/s.dz+s.x)dentro=!dentro
 }
 return dentro
}

function limites(vertices){
 let a=Infinity,b=Infinity,c=-Infinity,d=-Infinity
 for(const [x,z] of vertices){a=Math.min(a,x);b=Math.min(b,z);c=Math.max(c,x);d=Math.max(d,z)}
 return [a,b,c,d]
}

function indexarPoligonos(poligonos){
 const indice=new Map()
 for(const [exterior,...huecos] of poligonos){
  const [a,b,c,d]=limites(exterior)
  // Un punto en un hueco cruza dos anillos. Calculamos la paridad de cada
  // polígono con los segmentos que aún pueden cortar su semirrecta a la derecha.
  const segmentos=[]
  for(const borde of [exterior,...huecos]){
   for(let k=0,j=borde.length-1;k<borde.length;j=k++){
    const [x,z]=borde[k],[X,Z]=borde[j]
    if(z===Z)continue
    segmentos.push({x,z,dx:X-x,dz:Z-z,minX:Math.min(x,X),maxX:Math.max(x,X),
     minZ:Math.min(z,Z),maxZ:Math.max(z,Z)})
   }
  }
  for(let j=Math.floor(b/CELDA);j<=Math.floor(d/CELDA);j++){
   const z=j*CELDA
   const fila=segmentos.filter(s=>s.minZ<z+CELDA&&s.maxZ>z)
   for(let i=Math.floor(a/CELDA);i<=Math.floor(c/CELDA);i++){
    const x=i*CELDA
    const id=i*65536+j
    const lista=indice.get(id)
    if(lista===true)continue
    const posibles=fila.filter(s=>s.maxX>=x)
    if(posibles.some(s=>s.minX<=x+CELDA)){
     if(lista)lista.push(posibles)
     else indice.set(id,[posibles])
    }else if(contiene(x+CELDA/2,z+CELDA/2,posibles))indice.set(id,true)
   }
  }
 }
 return (x,z)=>{
  const lista=indice.get(Math.floor(x/CELDA)*65536+Math.floor(z/CELDA))
  if(lista===true)return true
  if(!lista)return false
  for(const candidatos of lista)if(contiene(x,z,candidatos))return true
  return false
 }
}

const enExcavacion=indexarPoligonos(plano94.bordes)
const enTablero=indexarPoligonos(plano94.bordesTableros)
const recorte=limites(plano94.bordes.flat(2))

export function hueco94(x,z){
 return x>=recorte[0]&&x<=recorte[2]&&z>=recorte[1]&&z<=recorte[3]&&enExcavacion(x,z)
}

const segmentos=plano94.rasantes.flatMap(([n,anillo,puntos],via)=>
 puntos.slice(1).map(([X,Z,D],i)=>{
  const [x,z,d]=puntos[i],dx=X-x,dz=Z-z,l2=dx*dx+dz*dz
  return {x,z,d,D,dx,dz,l2,n,anillo,via}
 }))

const rasantesPorCelda=new Map()
for(const s of segmentos){
 const a=Math.abs(s.dx)+10,b=Math.abs(s.dz)+10
 for(let i=Math.floor((s.x-a)/CELDA_RASANTE);i<=Math.floor((s.x+a)/CELDA_RASANTE);i++){
  for(let j=Math.floor((s.z-b)/CELDA_RASANTE);j<=Math.floor((s.z+b)/CELDA_RASANTE);j++){
   const id=i*65536+j
   const lista=rasantesPorCelda.get(id)
   if(lista)lista.push(s)
   else rasantesPorCelda.set(id,[s])
  }
 }
}
const distancias=new Float64Array(segmentos.length),recorridos=new Float64Array(segmentos.length)
const vacio=[]

const bocas=plano94.rasantes.slice(-plano94.bocas.length).map(([n,,eje])=>{
 const [x,z]=eje.at(-1),[a,b]=eje.at(-2)
 const d=Math.hypot(x-a,z-b)
 return {x,z,u:(x-a)/d,v:(z-b)/d,w:anchura(n)+.47}
})

function proyeccion(s,x,z){
 return Math.max(0,Math.min(1,((x-s.x)*s.dx+(z-s.z)*s.dz)/s.l2))
}

function distancia2(s,x,z,t){
 return (x-s.x-t*s.dx)**2+(z-s.z-t*s.dz)**2
}

function perfil(x,z){
 let cerca=Infinity,n=0,propio=0
 const id=Math.floor(x/CELDA_RASANTE)*65536+Math.floor(z/CELDA_RASANTE)
 for(const s of rasantesPorCelda.get(id)||vacio){
  if(Math.abs(x-s.x)>Math.abs(s.dx)+10||Math.abs(z-s.z)>Math.abs(s.dz)+10)continue
  const t=proyeccion(s,x,z),d=distancia2(s,x,z,t)
  distancias[n]=d;recorridos[n]=s.d+t*(s.D-s.d)
  if(d<cerca){cerca=d;propio=recorridos[n]}
  n++
 }
 let largo=0,peso=0
 const lejos=Math.sqrt(cerca)
 for(let i=0;i<n;i++){
  // Mezcla rasantes que comparten un empalme sin producir un peldaño al cambiar
  // de eje. Un ramal que se separa en V de otro (uno sube a su boca y el otro
  // sigue al fondo) no se mezcla: su recorrido difiere más que la distancia
  // entre ejes. Ahí la cota cambia de golpe y la obra pone un muro (muros94).
  const holgura=1.5+lejos+Math.sqrt(distancias[i])
  const afin=Math.min(1,Math.max(0,1-(Math.abs(recorridos[i]-propio)-holgura)/2))
  const w=Math.max(0,1-(distancias[i]-cerca)/4)*afin
  largo+=recorridos[i]*w*w
  peso+=w*w
 }
 let piso=-rasante(peso?largo/peso:Infinity)
 // Enrasar el ancho completo de la boca. Un ramal paralelo no debe
 // arrastrar su cota hacia abajo al compartir el borde de la aproximación.
 for(const {x:a,z:b,u,v,w} of bocas){
  const dx=x-a,dz=z-b,d=-(dx*u+dz*v)
  if(d<-.6||d>6||Math.abs(dx*v-dz*u)>w)continue
  piso*=suavizar(Math.max(0,d)/6)
 }
 return piso
}

// Separadores entre ramales que se abren en V o corren juntos a distinta
// cota. Se buscan desde el eje del ramal alto: el primer salto lateral de la
// rasante es el pie del muro. Cada tramo une dos muestras seguidas del mismo
// eje. Cuesta ~0,4 s, así que se calcula por partes al armar la obra, y la
// colisión sólo existe desde entonces (el jugador está a menos de 200 m).
export const muros94=[]
const murosPorCelda=new Map()
let murosListos=false
function* calcularMuros(){
 if(murosListos)return
 // Un armado cancelado a medias vuelve a empezar desde cero.
 muros94.length=0;murosPorCelda.clear()
 const paso=1.2
 let cuenta=0
 const sobre=(c,u,v,signo,t)=>[c[0]-v*t*signo,c[1]+u*t*signo]
 const puntos=[]
 for(const [via,[n,,eje]] of plano94.rasantes.entries()){
  const previos=[null,null]
  for(let k=1;k<eje.length;k++){
   const [x0,z0]=eje[k-1],[x1,z1]=eje[k],l=Math.hypot(x1-x0,z1-z0),u=(x1-x0)/l,v=(z1-z0)/l
   const cuantos=Math.ceil(l/paso)
   for(let j=0;j<cuantos;j++){
    const c=[x0+u*l*j/cuantos,z0+v*l*j/cuantos]
    for(const [lado,signo] of [[0,1],[1,-1]]){
     let hallado=null
     if(hueco94(...c)){
      let antes=perfil(...c)
      for(let t=.2;t<=anchura(n)+1.5;t+=.2){
       const q=sobre(c,u,v,signo,t)
       if(!hueco94(...q))break
       const h=perfil(...q)
       if(Math.abs(h-antes)>.1){
        // Ubicar el salto con precisión de 1 cm: el muro lo tapa entero.
        let a=t-.2,b=t
        for(let i=0;i<5;i++){const m=(a+b)/2;if(Math.abs(perfil(...sobre(c,u,v,signo,m))-antes)>.05)b=m;else a=m}
        const pie=(a+b)/2,frente=sobre(c,u,v,signo,pie+.35)
        const alto=perfil(...sobre(c,u,v,signo,pie-.35)),bajo=hueco94(...frente)?perfil(...frente):h
        if(alto-bajo>.15){hallado={p:sobre(c,u,v,signo,pie),alto,bajo,via,enlaces:0};puntos.push(hallado)}
        break
       }
       antes=h
      }
     }
     // Una muestra fallida no corta el muro si la siguiente sigue cerca.
     const previo=previos[lado]
     if(hallado){
      if(previo&&Math.hypot(hallado.p[0]-previo.p[0],hallado.p[1]-previo.p[1])<3.6){
       muros94.push([previo,hallado]);previo.enlaces++;hallado.enlaces++
      }
      previos[lado]=hallado
     }
    }
    if(++cuenta%40===0)yield
   }
  }
 }
 // Empalmar los extremos sueltos de ejes consecutivos (17 sigue en 12, etc.).
 const sueltos=puntos.filter(q=>q.enlaces===1)
 for(const q of sueltos){
  if(q.enlaces!==1)continue
  let mejor=null,distancia=3
  for(const r of sueltos){
   if(r===q||r.enlaces!==1||Math.abs(r.alto-q.alto)>.6)continue
   const d=Math.hypot(r.p[0]-q.p[0],r.p[1]-q.p[1])
   if(d<distancia&&!muros94.some(([a,b])=>a===q&&b===r||a===r&&b===q)){distancia=d;mejor=r}
  }
  if(mejor){muros94.push([q,mejor]);q.enlaces++;mejor.enlaces++}
 }
 for(const muro of muros94){
  const [{p:a},{p:b}]=muro
  for(let i=Math.floor((Math.min(a[0],b[0])-1)/CELDA);i<=Math.floor((Math.max(a[0],b[0])+1)/CELDA);i++)
   for(let j=Math.floor((Math.min(a[1],b[1])-1)/CELDA);j<=Math.floor((Math.max(a[1],b[1])+1)/CELDA);j++){
    const id=i*65536+j,lista=murosPorCelda.get(id)
    if(lista)lista.push(muro);else murosPorCelda.set(id,[muro])
   }
 }
 murosListos=true
}
export function prepararMuros94(){for(const _ of calcularMuros());}
// Medio espesor del separador más un margen para el cuerpo.
function contraMuro(x,z){
 for(const [{p:a},{p:b}] of murosPorCelda.get(Math.floor(x/CELDA)*65536+Math.floor(z/CELDA))||vacio){
  const dx=b[0]-a[0],dz=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz)))
  if((x-a[0]-t*dx)**2+(z-a[1]-t*dz)**2<.0625)return true
 }
 return false
}

// Islotes entre ramales: huecos del contorno de la excavación a los que no llega ni un tablero
// ni un andén. Desde la calle no hay cómo pasar, así que tampoco debe haber gente.
let islotes
function buscarIslotes(){
 const llega=(x,z)=>hueco94(x,z)&&(enTablero(x,z)||anden94(x,z))
 return plano94.bordes.flatMap(([,...huecos])=>huecos).filter(borde=>!borde.some(([x,z],i)=>{
  const [X,Z]=borde[(i+1)%borde.length],L=Math.hypot(X-x,Z-z),u=(X-x)/L,v=(Z-z)/L
  for(let s=0;s<L;s+=.5)for(const e of [-.3,.3])if(llega(x+s*u+e*v,z+s*v-e*u))return true
  return false
 })).map(borde=>[borde])
}
export function islote94(x,z){
 if(x<recorte[0]||x>recorte[2]||z<recorte[1]||z>recorte[3])return false
 islotes??=indexarPoligonos(buscarIslotes())
 return islotes(x,z)
}

export function offset94(x,z,a,anterior=0){
 if(!hueco94(x,z))return 0
 if(anterior>-.45&&enTablero(x,z))return 0
 return perfil(x,z)
}

export function permite94(x,z,a,anterior=0){
 if(!hueco94(x,z))return anterior>-.65
 if(anterior>-.45&&enTablero(x,z))return true
 if(contraMuro(x,z))return false
 return Math.abs(perfil(x,z)-anterior)<.78
}

// Las mallas no comparten vértices. Calcular una normal por triángulo,
// redondeada antes de normalizar como en Three, y acotar el primer dibujo.
function* malla(T,lote,mat,nombre){
 const geo=new T.BufferGeometry(),p=new Float32Array(lote.xyz.length)
 const uv=new Float32Array(lote.uv.length),normales=new Float32Array(p.length)
 const bloque=512*9,caja=new T.Box3(),q=new T.Vector3(),n=new T.Vector3()
 for(let j=0;j<p.length;j+=bloque){
  const fin=Math.min(p.length,j+bloque)
  for(let i=j;i<fin;i+=3){
   p[i]=lote.xyz[i];p[i+1]=lote.xyz[i+1];p[i+2]=lote.xyz[i+2]
   caja.expandByPoint(q.fromArray(p,i))
  }
  for(let i=j/3*2;i<fin/3*2;i++)uv[i]=lote.uv[i]
  for(let i=j;i<fin;i+=9){
   const x=p[i+6]-p[i+3],y=p[i+7]-p[i+4],z=p[i+8]-p[i+5]
   const u=p[i]-p[i+3],v=p[i+1]-p[i+4],w=p[i+2]-p[i+5]
   n.set(Math.fround(y*w-z*v),Math.fround(z*u-x*w),Math.fround(x*v-y*u)).normalize()
   n.toArray(normales,i);n.toArray(normales,i+3);n.toArray(normales,i+6)
  }
  if(p.length>=bloque)yield
 }
 lote.xyz.length=lote.uv.length=0
 const esfera=new T.Sphere()
 caja.getCenter(esfera.center)
 let radio2=0
 for(let j=0;j<p.length;j+=bloque){
  const fin=Math.min(p.length,j+bloque)
  for(let i=j;i<fin;i+=3)radio2=Math.max(radio2,esfera.center.distanceToSquared(q.fromArray(p,i)))
  if(p.length>=bloque)yield
 }
 esfera.radius=Math.sqrt(radio2)
 geo.boundingBox=caja;geo.boundingSphere=esfera
 geo.setAttribute('position',new T.BufferAttribute(p,3))
 geo.setAttribute('uv',new T.BufferAttribute(uv,2))
 geo.setAttribute('normal',new T.BufferAttribute(normales,3))
 const obj=new T.Mesh(geo,mat)
 obj.name=nombre
 obj.receiveShadow=true
 return obj
}

function lotes(){
 const datos=new Map()
 const producto=(a,b,c)=>(b[0]-a[0])*(c[2]-a[2])-(b[2]-a[2])*(c[0]-a[0])
 function tri(k,a,b,c,orientar=false,uv){
  const area=producto(a,b,c)
  if(orientar&&Math.abs(area)<.000006)return
  const ax=b[0]-a[0],ay=b[1]-a[1],az=b[2]-a[2]
  const bx=c[0]-a[0],by=c[1]-a[1],bz=c[2]-a[2]
  if(Math.hypot(ay*bz-az*by,az*bx-ax*bz,area)<.000006)return
  if(orientar&&area>0)[b,c]=[c,b]
  let lote=datos.get(k)
  if(!lote){lote={xyz:[],uv:[]};datos.set(k,lote)}
  lote.xyz.push(a[0],a[1],a[2],b[0],b[1],b[2],c[0],c[1],c[2])
  if(uv)lote.uv.push(uv[0][0],uv[0][1],uv[1][0],uv[1][1],uv[2][0],uv[2][1])
  else lote.uv.push(a[0]/6.3,a[2]/6.3,b[0]/6.3,b[2]/6.3,c[0]/6.3,c[2]/6.3)
 }
 function cara(k,a,b,c,d,uv){
  tri(k,a,b,c,false,uv&&[uv[0],uv[1],uv[2]])
  tri(k,a,c,d,false,uv&&[uv[0],uv[2],uv[3]])
 }
 return {datos,tri,cara}
}

const largo=(a,b)=>Math.hypot(b[0]-a[0],b[1]-a[1])
const medio=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2]
const normal=(a,b)=>{const n=largo(a,b);return n?[(b[1]-a[1])/n,(a[0]-b[0])/n]:[0,0]}
const mover=(a,n,w)=>[a[0]+n[0]*w,a[1]+n[1]*w]
const xyz=(p,h)=>[p[0],h,p[1]]
const separador=(n,j,w)=>(2*j/n-1)*w

function* superficie(triangulos,trozo,tipo,altura){
 const pendientes=[]
 let caras=0
 for(const triangulo of triangulos){
  pendientes.push(triangulo)
  while(pendientes.length){
   const [a,b,c]=pendientes.pop()
   const ab=largo(a,b),bc=largo(b,c),ca=largo(c,a)
   const lado=Math.max(ab,bc,ca)
   const x=(a[0]+b[0]+c[0])/3,z=(a[1]+b[1]+c[1])/3
   // Junto a un separador el salto de cota queda en una franja de 12 cm,
   // oculta bajo el muro, en vez de un talud de un triángulo entero.
   const ha=altura(a),hb=altura(b),hc=altura(c)
   const salto=lado>.12&&Math.max(ha,hb,hc)-Math.min(ha,hb,hc)>.3
   if(!salto&&(lado<=1.25||lado<=3.5&&!bocas.some(p=>(p.x-x)**2+(p.z-z)**2<64))){
    trozo.tri(tipo,xyz(a,altura(a)),xyz(b,altura(b)),xyz(c,altura(c)),true)
    if(++caras%96===0)yield
   }else if(ab>=bc&&ab>=ca){
    const m=medio(a,b)
    pendientes.push([m,b,c],[a,m,c])
   }else if(bc>=ca){
    const m=medio(b,c)
    pendientes.push([a,m,c],[a,b,m])
   }else{
    const m=medio(c,a)
    pendientes.push([m,b,c],[a,b,m])
   }
  }
 }
}

function* pasos(eje,maximo,visitar){
 let previo=eje[0],s=0,usados=0
 for(const siguiente of eje.slice(1)){
  const longitud=largo(previo,siguiente)
  const n=Math.ceil(longitud/maximo),normalLocal=normal(previo,siguiente)
  for(let j=0;j<n;j++){
   const punto=t=>[previo[0]+t*(siguiente[0]-previo[0]),previo[1]+t*(siguiente[1]-previo[1])]
   visitar(punto(j/n),punto((j+1)/n),normalLocal,s+j*longitud/n,longitud/n)
   if(++usados%8===0)yield
  }
  previo=siguiente
  s+=longitud
 }
}

function* levantar(T,grupo,altura,materiales){
 yield* calcularMuros()
 const l=lotes()
 const cota=p=>altura(...p)+PAVIMENTO
 const fondo=p=>cota(p)+perfil(...p)
 yield* superficie(plano94.pavimento,l,'asfalto',fondo)
 yield* superficie(plano94.cunetas,l,'cuneta',p=>fondo(p)+Math.min(.07,-perfil(...p)*.5))
 yield* superficie(plano94.pavimentoTableros,l,'asfalto',cota)

 function muro(tipo,a,b,h0,h1,s,paso){
  l.cara(tipo,xyz(a,h0(a)),xyz(b,h0(b)),xyz(b,h1(b)),xyz(a,h1(a)),
   [[s/5,h0(a)/4],[(s+paso)/5,h0(b)/4],[(s+paso)/5,h1(b)/4],[s/5,h1(a)/4]])
 }
 function banda(tipo,a,b,n,ancho,rev,altura){
  const A=mover(a,n,rev-ancho/2),B=mover(b,n,rev-ancho/2)
  const C=mover(b,n,rev+ancho/2),D=mover(a,n,rev+ancho/2)
  l.tri(tipo,xyz(A,altura(A)),xyz(B,altura(B)),xyz(C,altura(C)),true)
  l.tri(tipo,xyz(A,altura(A)),xyz(C,altura(C)),xyz(D,altura(D)),true)
 }
 function flecha(p,normal,tangente,escala,altura){
  const q=(s,d)=>mover(mover(p,tangente,s*escala),normal,d)
  const a=q(-1.65,-.145),b=q(-1.65,.145),c=q(.27,.145),d=q(.27,-.145)
  const punta=q(1.65,0),alaI=q(.27,-.66),alaD=q(.27,.66)
  if(![a,b,c,d,punta,alaI,alaD].every(p=>hueco94(...p)))return
  for(const [A,B,C] of [[a,b,c],[a,c,d],[alaI,alaD,punta]]){
   l.tri('flechas',xyz(A,altura(A)),xyz(B,altura(B)),xyz(C,altura(C)),true)
  }
 }
 function baranda(a,b,n,h,poste){
  muro('metal',mover(a,n,.04),mover(b,n,.04),p=>h(p)-.045,p=>h(p)+.045,0,largo(a,b))
  banda('metal',a,b,n,.09,0,p=>h(p)+.045)
  muro('metal',a,b,p=>h(p)-.44,p=>h(p)-.39,0,largo(a,b))
  if(poste){
   const q=medio(a,b)
   const P=mover(q,n,.055),Q=mover(q,n,-.055)
   muro('metal',P,Q,p=>h(p)-1,p=>h(p)+.03,0,.11)
   // Poste cruciforme y platina, legibles también de frente.
   const v=normal(P,Q),A=mover(q,v,-.05),B=mover(q,v,.05)
   muro('metal',A,B,p=>h(p)-1,p=>h(p)+.03,0,.10)
   banda('zocalo',mover(q,v,-.10),mover(q,v,.10),n,.19,0,p=>h(p)-.945)
   muro('zocalo',mover(A,n,-.06),mover(B,n,-.06),p=>h(p)-1,p=>h(p)-.94,0,.10)
  }
 }

 // Cortar la coronación en el contorno de la losa, incluso cuando un
 // tramo cruza de lado a lado el límite. El muro sigue cerrando la
 // excavación por debajo, sin sobresalir por la capa de rodadura.
 function contencion(a,b,n,s,d){
  const m=medio(a,b),prof=perfil(...m)
  if(prof>-.05)return
  const exterior=hueco94(...mover(m,n,.2))?[-n[0],-n[1]]:n
  const cubierto=p=>enTablero(...p)||enTablero(...mover(p,exterior,.31))
  const tablero=cubierto(m)
  if(d>.08&&(cubierto(a)!==tablero||cubierto(b)!==tablero)){
   contencion(a,m,n,s,d/2)
   contencion(m,b,n,s+d/2,d/2)
   return
  }
  const bajoAnden=anden94(...mover(m,exterior,.26))&&anden94(...mover(m,exterior,-.26))
  const alto=p=>tablero?cota(p)-.035:bajoAnden?altura(...p)+.27:cota(p)+Math.min(.29,-perfil(...p)*.22)
  muro('hormigon',a,b,p=>fondo(p)+.04,alto,s,d)
  // La máscara del terreno tiene píxeles de 20 cm. Un solape de asfalto
  // bajo la junta tapa las rendijas entre la máscara y el borde vectorial.
  if(tablero)banda('asfalto',a,b,exterior,.44,0,p=>cota(p)-.032)
  else if(!bajoAnden){
   banda('albardilla',a,b,exterior,.31,.15,alto)
   if(prof<-.61){
    const h=p=>alto(p)+1
    baranda(mover(a,exterior,.14),mover(b,exterior,.14),exterior,h,s%3.4<d)
   }
  }
  // Orientar los detalles hacia el carril. La cota sigue la pendiente
  // de cada rampa incluso bajo una losa o entre dos tramos curvos.
  if(prof< -1.45&&d>.36){
   const v=normal(exterior,[0,0])
   function placa(tipo,dist,w,base,tope){
    const q=mover(m,exterior,-dist)
    muro(tipo,mover(q,v,-w/2),mover(q,v,w/2),p=>fondo(p)+base,p=>fondo(p)+tope,0,w)
   }
   if(s%5.1<d)placa('zocalo',.011,.033,.35,Math.min(-prof-.16,alto(m)-fondo(m)-.15))
   if(s%10.2<d){
    placa('zocalo',.032,.215,.63,1.06)
    placa('reflector94',.046,.146,.69,.98)
    placa('luminaria',.055,.146,.93,.98)
   }
   if((s+4)%13<d){
    const q=mover(m,exterior,-.195)
    const ranura=(k,i,w,ancho,y)=>banda(k,mover(q,v,i-w/2),mover(q,v,i+w/2),exterior,ancho,0,p=>fondo(p)+y)
    ranura('zocalo',0,.68,.29,.084)
    for(let j=-3;j<=3;j++)ranura('metal',j*.09,.028,.28,.093)
   }
  }
  if(prof<-.33){
   muro('zocalo',mover(a,exterior,-.014),mover(b,exterior,-.014),p=>fondo(p)+.08,p=>fondo(p)+.35,s,d)
  }
 }
 for(const poligono of plano94.bordes)for(const borde of poligono)yield* pasos(borde,1.7,contencion)

 // Separadores de hormigón entre ramales a distinta cota: del piso bajo hasta
 // 0,85 m sobre el piso alto, 40 cm de espesor y albardilla.
 let s=0
 for(const [A,B] of muros94){
  const a=A.p,b=B.p,d=largo(a,b),n=normal(a,b)
  const pie=(q,m)=>cota(q)+m.bajo-.05,tope=(q,m)=>cota(q)+m.alto+.85
  for(const lado of [-.2,.2]){
   const P=mover(a,n,lado),Q=mover(b,n,lado)
   l.cara('hormigon',xyz(P,pie(P,A)),xyz(Q,pie(Q,B)),xyz(Q,tope(Q,B)),xyz(P,tope(P,A)),
    [[s/5,0],[(s+d)/5,0],[(s+d)/5,(A.alto-A.bajo+.9)/4],[s/5,(A.alto-A.bajo+.9)/4]])
  }
  // Testeros en ambos extremos de cada tramo: cierran la punta del separador.
  for(const [q,m] of [[a,A],[b,B]]){
   const P=mover(q,n,-.2),Q=mover(q,n,.2)
   l.cara('hormigon',xyz(P,pie(P,m)),xyz(Q,pie(Q,m)),xyz(Q,tope(Q,m)),xyz(P,tope(P,m)),[[0,0],[.06,0],[.06,.2],[0,.2]])
  }
  const P=mover(a,n,-.22),Q=mover(b,n,-.22),R=mover(b,n,.22),U=mover(a,n,.22)
  l.cara('albardilla',xyz(P,tope(P,A)+.01),xyz(Q,tope(Q,B)+.01),xyz(R,tope(R,B)+.01),xyz(U,tope(U,A)+.01))
  s+=d
  if(s%40<d)yield
 }

 for(const [i,[n,anillo,eje,sentido]] of plano94.rasantes.entries()){
  const w=anchura(n),pintura=p=>fondo(p)+.028
  const linea=eje.reduce((s,p,j)=>j?s+largo(eje[j-1],p):s,0)
  const portal=i>=plano94.rasantes.length-plano94.bocas.length
  const apunta=(x,z,t)=>t.via!==i&&!(anillo&&t.anillo)
    &&distancia2(t,x,z,proyeccion(t,x,z))<(anchura(t.n)+.4)**2
  const cantidad=Math.max(1,Math.round(linea/19)),intervalo=linea/cantidad
  let proxima=intervalo/2
  yield* pasos(eje,1.35,(a,b,v,s,d)=>{
   const p=medio(a,b),empalme=segmentos.some(t=>apunta(...p,t))
   // El separador entre carriles siempre es blanco. Los dos bordes se
   // interrumpen donde hay un empalme para dejar libre la incorporación.
   if(!empalme||anillo){
    if(n>1&&s%6.3<3.15){
     for(let j=1;j<n;j++)banda('blanca',a,b,v,.12,separador(n,j,w),pintura)
    }
    if(!empalme){
     banda('blanca',a,b,v,.11,w-.3,pintura)
     banda('blanca',a,b,v,.11,-w+.3,pintura)
    }
   }
   if(proxima>=s+d)return
   const rumbo=[-v[1],v[0]],q=mover(a,rumbo,proxima-s)
   proxima+=intervalo
   if(!portal&&segmentos.some(t=>apunta(...q,t)))return
   const adelante=[sentido*rumbo[0],sentido*rumbo[1]]
   const escala=Math.min(1,intervalo/5)
   for(let j=0;j<n;j++)flecha(mover(q,v,separador(n,j+.5,w)),v,adelante,escala,p=>fondo(p)+.045)
  })
 }

 // Las losas contiguas comparten una sola malla, incluso donde el
 // ramal se separa de Diagonal 92 sobre la calzada inferior.
 const inferior=p=>cota(p)-.56
 for(const [a,b,c] of plano94.pavimentoTableros){
  const prod=(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
  l.tri('soffito',xyz(a,inferior(a)),xyz(prod>0?b:c,inferior(prod>0?b:c)),xyz(prod>0?c:b,inferior(prod>0?c:b)))
 }
 const ejesTableros=plano94.puentes.flatMap(([eje,n])=>eje.slice(1).map(([x,z],i)=>{
  const [a,b]=eje[i],dx=x-a,dz=z-b
  return {x:a,z:b,dx,dz,l2:dx*dx+dz*dz,w:anchura(n)}
 }))
 for(const poligono of plano94.bordesTableros)for(const borde of poligono){
  yield* pasos(borde,1.7,(a,b,n,s,d)=>{
   muro('hormigon',a,b,inferior,cota,s,d)
   const [x,z]=medio(a,b)
   if(!hueco94(x,z)||!ejesTableros.some(t=>
    Math.abs(t.dx*n[1]-t.dz*n[0])>.8*Math.sqrt(t.l2)
    &&Math.abs(Math.sqrt(distancia2(t,x,z,proyeccion(t,x,z)))-t.w)<.25))return
   const lado=enTablero(...mover([x,z],n,.2))?1:-1
   const A=mover(a,n,lado*.19),B=mover(b,n,lado*.19)
   if(anden94(...mover([x,z],n,.46))&&anden94(...mover([x,z],n,-.46)))return
   const h=p=>cota(p)+1.13
   banda('albardilla',A,B,n,.36,0,p=>cota(p)+.17)
   baranda(A,B,n,h,s%3.4<d)
  })
 }
 for(const [eje,carriles] of plano94.puentes){
  const w=anchura(carriles)
  const pintura=p=>cota(p)+.028
  yield* pasos(eje,1.35,(a,b,n,s,d)=>{
   const m=medio(a,b)
   if(s%8<d&&carriles===3&&hueco94(...m)&&perfil(...m)<-4){
    for(const lado of [-1,1]){
     // Luz lineal en el intradós, orientada con el tablero.
     const A=mover(a,n,lado*3.72),B=mover(b,n,lado*3.72)
     const A1=mover(A,n,-.085),B1=mover(B,n,-.085)
     const A2=mover(A,n,.085),B2=mover(B,n,.085)
     l.cara('luminaria',xyz(A1,inferior(A1)-.045),xyz(A2,inferior(A2)-.045),
      xyz(B2,inferior(B2)-.045),xyz(B1,inferior(B1)-.045))
    }
   }
   if(s%6.3<3.15){
    for(let j=1;j<carriles;j++)banda('blanca',a,b,n,.12,separador(carriles,j,w),pintura)
   }
  })
 }

 for(const [nombre,lote] of l.datos){
  yield
  const objeto=yield* malla(T,lote,materiales[nombre],nombre)
  objeto.castShadow=['hormigon','albardilla','metal','soffito'].includes(nombre)
  grupo.add(objeto)
 }
 l.datos.clear()
 yield* mallasCruces94(T,grupo,altura,materiales,(x,z)=>hueco94(x,z)&&perfil(x,z)<-.72&&!enTablero(x,z))
}

function recursos(T,mats){
 const asfalto=mats.road?.map,hormigon=mats.cement?.map
 const mat=(color,map=null,double=false)=>{
  const m=new T.MeshStandardMaterial({color,map,roughness:.86,side:double?T.DoubleSide:T.FrontSide})
  // La misma transición en la calzada, los muros y la cara inferior.
  const sol=mats.sonda?.sombras
  if(sol)m.onBeforeCompile=s=>sol.instalar(s,'pasoVial')
  return m
 }
 return {
  asfalto:mat(asfalto?0xbcbcbf:0x414346,asfalto),
  cuneta:mat(0x747372),hormigon:mat(hormigon?0xd1c9b8:0x8f8b80,hormigon,true),
  albardilla:mat(0xa8aba7),metal:mat(0x7f8587,null,true),
  blanca:mat(0xe3dfce),flechas:mat(0xf3eedf),zocalo:mat(0x474946,null,true),
  soffito:mat(0x777570),reflector94:mat(0xffbb39,null,true),
  anden94:mat(mats.pavers?.map?0xb1a5a2:0x9a7f73,mats.pavers?.map),
  cantoPeaton94:mat(0x77716b,null,true),barandaPeaton94:mat(0x747977,null,true),
  vado94:mat(mats.paving?.map?0xa9a4a0:0x9d9690,mats.paving?.map),
  pavimentoCruce94:mat(asfalto?0xbcbcbf:0x414346,asfalto),
  refugio94:mat(0xae9a82),tactil94:mat(0xbb9348),relieveTactil94:mat(0xc5a258),cebra94:mat(0xdad4c1),
  luminaria:new T.MeshStandardMaterial({color:0xe5e1cd,emissive:0xffedce,emissiveIntensity:.55,side:T.DoubleSide}),
 }
}

export function hundido(T,scene,altura,mats={}){
 const grupo=new T.Group()
 grupo.name='Deprimido de la Calle 94'
 grupo.userData.anticiparMateriales=true
 const usaMDT=altura===alturaMDT
 const cerca=(x,z,margen=0)=>x>=-950-margen&&x<=192+margen&&z>=-1000-margen&&z<=256+margen
 const iguales=(a,b)=>b&&a.every((h,i)=>Math.abs(h-b[i])<.015)
 let materiales=null,ultimo=null,tarea=null,paginas=null,relieveListo=!usaMDT,relieveCompleto=false
 function pedirRelieve(){
  if(!usaMDT||paginas)return paginas
  const [x,z,X,Z]=recorte,pedidos=[]
  // Cargar también las páginas vecinas que pueden cruzar los acabados
  // al rebasar el borde de la excavación. Evita reconstruir al activarlas.
  for(let i=Math.round((x-12)/768);i<=Math.round((X+12)/768);i++)
   for(let j=Math.round((z+103)/768);j<=Math.round((Z+127)/768);j++)pedidos.push(cargarPagina(i*768,j*768-115))
  paginas=Promise.allSettled(pedidos).then(resultados=>{
   relieveCompleto=resultados.every(r=>r.status==='fulfilled');relieveListo=true
  })
  return paginas
 }
 function cancelar(){
  tarea.pasos.return()
  for(const mesh of tarea.borrador.children)mesh.geometry.dispose()
  tarea=null
 }
 function avanzar(hasta){
  if(!relieveListo||relieveCompleto&&ultimo)return
  const alturas=relieveCompleto&&tarea?tarea.alturas:plano94.bocas.map(p=>altura(...p))
  if(tarea&&!iguales(alturas,tarea.alturas))cancelar()
  if(iguales(alturas,ultimo))return
  if(!tarea){
   materiales??=recursos(T,mats)
   const borrador=new T.Group()
   tarea={borrador,alturas,pasos:levantar(T,borrador,altura,materiales)}
  }
  do{
   if(!tarea.pasos.next().done)continue
   // La geometría vigente permanece visible hasta que el reemplazo esté completo.
   for(const o of [...grupo.children]){grupo.remove(o);o.geometry.dispose()}
   grupo.add(...tarea.borrador.children)
   // Se arma a 200 m y se muestra al llegar: sus ~8 MiB suben antes, por tramos.
   for(const o of grupo.children)if(o.isMesh)scene.userData.encolarSubida?.(grupo,o.geometry)
   if(!grupo.parent)scene.add(grupo)
   ultimo=tarea.alturas;tarea=null
   return
  }while(performance.now()<hasta)
 }
 function actualizar(x,z){
  grupo.visible=cerca(x,z,plan.lejos)
  if(cerca(x,z,(usaMDT?200:0)+plan.lejos)){
   pedirRelieve()
   avanzar(usaMDT?performance.now()+1.4:Infinity)
  }
 }
 async function preparar(x,z){
  if(!cerca(x,z,usaMDT?200:12))return
  await pedirRelieve()
  do{
   avanzar(performance.now()+3.5)
   if(tarea)await cuadro()
  }while(tarea)
  grupo.visible=cerca(x,z)
 }
 return {actualizar,preparar}
}
