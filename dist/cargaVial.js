import {cuadro} from './turnos.js'
import {plan} from './planificador.js'
import {altura as terreno,cargarPagina} from './relieve.js'

export function cargaVial(grupo,obras,altura,construir,radioRetiro,pasoMovimiento){
 const activos=new Map(),pendientes=new Map(),porTurnos=altura===terreno
 const {hypot,max,round}=Math
 let anteriorX=Infinity,anteriorZ=Infinity,orden=[]
 function publicar(q,m){
  pendientes.delete(q);grupo.add(m);activos.set(q,m)
 }
 function encolar(q,d){
  const tarea={d,pasos:construir(q),malla:null,listo:!porTurnos,relieve:null}
  pendientes.set(q,tarea)
  if(!porTurnos)return
  const [x,z,X,Z]=q.caja,paginas=[]
  for(let i=round((x-16)/768);i<=round((X+16)/768);i++)
   for(let j=round((z+99)/768);j<=round((Z+131)/768);j++)paginas.push(cargarPagina(i*768,j*768-115))
  tarea.relieve=Promise.allSettled(paginas).then(()=>{tarea.listo=true})
 }
 function programar(x,z){
  anteriorX=x;anteriorZ=z
  for(const q of obras){
   const [a,b,c,e]=q.caja,d=hypot(max(a-x,0,x-c),max(b-z,0,z-e)),m=activos.get(q)
   if(d>radioRetiro+plan.lejos&&m){
    grupo.remove(m);m.geometry.dispose();activos.delete(q)
   }else if(!m){
    const tarea=pendientes.get(q)
    if(d>radioRetiro+plan.lejos&&tarea){tarea.pasos?.return();tarea.malla?.geometry.dispose();pendientes.delete(q)}
    else if(tarea){
     tarea.d=d
     if(d<330+plan.lejos&&tarea.malla)publicar(q,tarea.malla)
    }else if(d<(porTurnos?420:330)+plan.lejos)encolar(q,d)
   }
  }
  orden=[...pendientes.entries()].sort(([,a],[,b])=>a.d-b.d)
 }
 function avanzar(hasta,soloActivos){
  for(const [q,tarea] of orden){
   if(soloActivos&&tarea.d>=330)return true
   if(!tarea.pasos||!tarea.listo)continue
   do{
    const paso=tarea.pasos.next()
    if(paso.done){
     tarea.pasos=null;tarea.malla=paso.value
     if(tarea.d<330+plan.lejos)publicar(q,tarea.malla)
     break
    }
   }while(performance.now()<hasta)
   if(performance.now()>=hasta)return false
  }
  return true
 }
 function actualizar(x,z){
  if(hypot(x-anteriorX,z-anteriorZ)>=pasoMovimiento)programar(x,z)
  if(orden.length&&avanzar(porTurnos?performance.now()+1.35:Infinity,false)&&orden.every(([,t])=>!t.pasos))orden=[]
 }
 async function preparar(x,z){
  programar(x,z)
  await Promise.all(orden.filter(([,t])=>t.d<330).map(([,t])=>t.relieve))
  while(!avanzar(performance.now()+2.5,true))await cuadro()
 }
 return {actualizar,preparar}
}

// La misma acumulación Float32 por triángulo y normalización que usa Three.
// Separar en turnos las copias, las normales y el cálculo de la esfera.
export function* geometriaVial(T,vertices,colores,caras){
 const g=new T.BufferGeometry(),p=new Float32Array(vertices.length),c=new Float32Array(colores.length)
 const Tipo=p.length/3>65535?Uint32Array:Uint16Array,idx=new Tipo(caras.length),n=new Float32Array(p.length)
 const {min,max,sqrt}=Math,paso=6144,caja=new T.Box3(),punto=new T.Vector3()
 for(let j=0;j<p.length;j+=paso){
  const fin=min(j+paso,p.length)
  for(let i=j;i<fin;i+=3){
   p[i]=vertices[i];p[i+1]=vertices[i+1];p[i+2]=vertices[i+2]
   c[i]=colores[i];c[i+1]=colores[i+1];c[i+2]=colores[i+2]
   caja.expandByPoint(punto.fromArray(p,i))
  }
  if(p.length>=paso)yield
 }
 vertices.length=colores.length=0
 for(let j=0;j<caras.length;j+=paso){
  const fin=min(j+paso,caras.length)
  for(let i=j;i<fin;i+=3){
   idx[i]=caras[i];idx[i+1]=caras[i+1];idx[i+2]=caras[i+2]
   const a=idx[i]*3,b=idx[i+1]*3,d=idx[i+2]*3
   const x=p[d]-p[b],y=p[d+1]-p[b+1],z=p[d+2]-p[b+2]
   const u=p[a]-p[b],v=p[a+1]-p[b+1],w=p[a+2]-p[b+2]
   const X=y*w-z*v,Y=z*u-x*w,Z=x*v-y*u
   n[a]+=X;n[a+1]+=Y;n[a+2]+=Z
   n[b]+=X;n[b+1]+=Y;n[b+2]+=Z
   n[d]+=X;n[d+1]+=Y;n[d+2]+=Z
  }
  if(caras.length>=paso)yield
 }
 caras.length=0
 const esfera=g.boundingSphere=new T.Sphere(),centro=caja.getCenter(esfera.center)
 let radio2=0
 for(let j=0;j<p.length;j+=paso){
  const fin=min(j+paso,p.length)
  for(let i=j;i<fin;i+=3){
   const x=n[i],y=n[i+1],z=n[i+2],l=1/(sqrt(x*x+y*y+z*z)||1)
   n[i]=x*l;n[i+1]=y*l;n[i+2]=z*l
   radio2=max(radio2,punto.fromArray(p,i).distanceToSquared(centro))
  }
  if(p.length>=paso)yield
 }
 esfera.radius=sqrt(radio2)
 g.setAttribute('position',new T.BufferAttribute(p,3))
 g.setAttribute('color',new T.BufferAttribute(c,3))
 g.setAttribute('normal',new T.BufferAttribute(n,3))
 g.setIndex(new T.BufferAttribute(idx,1))
 return g
}
