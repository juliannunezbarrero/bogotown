// Gente que espera el bus en los paraderos del SITP: en fila junto al poste o bajo la caseta, mirando por dónde viene.
// arborizacion.js anota en userData.paraderos lo que de verdad armó; aquí nadie se inventa un sitio. Son las mismas
// personas en reposo de vendedores.js y sólo existen cerca del jugador. No suben: los buses zonales aún no paran allí.
import {scene,mobile,horaLocal} from './render.js'
import {bloqueo,calleCercana} from './espacio.js'
import {sueloDePie} from './personajes.js'
import {persona,vestir,soltar,animar,porVestir} from './vendedores.js'
const {atan2,hypot,abs,min,max,round}=Math
const TOPE=mobile?3:8,RADIO=mobile?34:52,CADA=.5
const GENTE=mobile?['hombre20','hombre17','mujer07','mujer14']:
 ['mujer07','hombre17','oficinaf04','hombre20','mujer14','oficina06','hombre07','mujer05','obrero01','mujer04','hombre03','mujer09','hombre05']
const azar=(x,z,k)=>{let h=Math.imul(round(x*10)^0x9e3779b1,0x85ebca6b)^Math.imul(round(z*10)+k*7919,0xc2b2ae35);h^=h>>>15;h=Math.imul(h,0x27d4eb2f);return (h^h>>>13)>>>0}
// Cuántos esperan según la hora, como parte del cupo: llenos a la entrada y a la salida del trabajo, casi nadie de madrugada.
const HORAS=[[0,0],[4,0],[5,.5],[6,1],[8,1],[10,.45],[12,.55],[15,.45],[17,1],[19,1],[21,.35],[23,0],[24,0]]
export function esperaDe(h){
 if(!(h>=0&&h<24))h=12
 const i=HORAS.findIndex(f=>h<f[0]),a=HORAS[i-1],b=HORAS[i]
 return a[1]+(b[1]-a[1])*(h-a[0])/(b[0]-a[0])
}
// Puestos [a lo largo, hacia adentro del andén] desde el poste. El bus llega por -s: la fila crece hacia allá.
// Con caseta, delante de la banca y dentro de sus apoyos; sin ella, en fila detrás del poste.
const BAJO=[[-1.35,-.74],[-2.1,-.8],[-3.45,-.72],[-2.8,-.78],[-4.75,-.6]],FILA=[[-.75,.05],[-1.5,.12],[-2.3,.02],[-3.05,.1],[.8,.3]]
export function puestosDe([x,z,nx,nz,fondo,caseta]){
 const u=nz,v=-nx,cupo=caseta?5:3+azar(x,z,9)%2
 return (caseta?BAJO:FILA).slice(0,cupo).map(([s,d],k)=>{
  const r=azar(x,z,k),o=fondo+d+(r%7-3)*.02,S=s+((r>>>4)%7-3)*.035
  // Casi todos miran la calle y un poco hacia el bus que viene; alguno, de lleno hacia allá.
  const g=(r>>>8)%4===0?1.25:.25+(r>>>10)%5*.1
  const X=x+S*u+o*nx,Z=z+S*v+o*nz
  return {x:X,z:Z,x0:X,z0:Z,a:atan2(-nx,-nz)+g*giroBus(nx,nz),mirar:atan2(-u,-v),orden:k,semilla:r,quien:(azar(x,z,3)+k)%GENTE.length}
 })
}
// Sentido de giro, del frente (hacia la calzada) al lado por donde llega el bus.
const giroBus=(nx,nz)=>{const d=atan2(-nz,nx)-atan2(-nx,-nz);return Math.sin(d)<0?-1:1}
// Los que caminan van y vienen por una línea fija (vida.js) y no esquivan: nadie se para sobre ella.
function estorba(x,z,caminantes){
 for(const c of caminantes){
  if(!c.len||c.cruce!=null||c.conductor)continue
  const u=c.u-c.x,v=c.v-c.z,t=max(0,min(1,((x-c.x)*u+(z-c.z)*v)/(u*u+v*v||1)))
  if((x-c.x-u*t)**2+(z-c.z-v*t)**2<.58**2)return true
 }
 return false
}
// Cuánto puede correrse cada uno hacia adentro del andén. Bajo la caseta manda el vidrio del fondo.
const CORRER=[0,.35,-.35,.7,1.05,1.4],CORRER_BAJO=[0,.2,-.3,-.55]
// Acomoda a o donde quepa de pie: ni en la calzada, ni contra un poste o una mata. null: aún carga.
function acomodar(o,[,,nx,nz,,caseta],caminantes){
 for(const c of caseta?CORRER_BAJO:CORRER){
  const x=o.x0+c*nx,z=o.z0+c*nz,b=bloqueo(x,z,.24,null,false)
  if(b===2)return null
  if(b||calleCercana(x,z)[0]<.3||estorba(x,z,caminantes))continue
  o.x=x;o.z=z;return true
 }
 return false
}
export function esperaSitp({altura}){
 let reloj=0,lista=[]
 const presentes=new Map()
 function repasar(p){
  const parte=esperaDe(horaLocal),cerca=[],vistos=new Set()
  for(const g of scene.children){
   const l=g.userData.paraderos
   if(l&&g.visible)for(const q of l){
    if(abs(q[0]-p.x)>RADIO+6||abs(q[1]-p.z)>RADIO+6)continue
    const base=round(q[0]*10)+','+round(q[1]*10)
    if(vistos.has(base))continue
    vistos.add(base)
    const puestos=q.puestos??=puestosDe(q),hay=puestos.length*min(1,parte*(.7+azar(q[0],q[1],5)%60/100))
    for(const o of puestos){
     const clave=base+','+o.orden,ya=presentes.get(clave),d=hypot(o.x-p.x,o.z-p.z)
     if(o.orden+.5>hay||d>RADIO+(ya?6:0))continue
     // Nadie se materializa pegado al jugador.
     if(!ya&&(d<1||!acomodar(o,q,p.movilidad?.peatones??[])))continue
     cerca.push([d-(ya?6:0),clave,o])
    }
   }
  }
  cerca.sort((a,b)=>a[0]-b[0]);cerca.length=min(cerca.length,TOPE)
  const quedan=new Set(cerca.map(c=>c[1]))
  for(const [k,q] of presentes)if(!quedan.has(k)){soltar(q);presentes.delete(k)}
  for(const [,k,o] of cerca)if(!presentes.has(k)){
   const q=persona(GENTE[o.quien],o.semilla,o.x,sueloDePie(altura,o.x,o.z),o.z,o.a)
   q.mirar=o.mirar;q.bajar=0;q.cliente=true;q.alcance=RADIO
   presentes.set(k,q)
  }
  lista=[...presentes.values()]
 }
 return {
  actualizar(dt,p,now){
   if((reloj-=dt)<=0){reloj=CADA;repasar(p)}
   for(const q of lista){if(porVestir(q,now))vestir(q);animar(q,dt,now/1000,p)}
  },
  alarmar(x,z){
   let oido=false
   for(const q of lista){
    if(!q.cuerpo||hypot(q.g.position.x-x,q.g.position.z-z)>38)continue
    if(!(q.g.userData.alarma>=2.6))q.g.userData.alarma=3
    oido=true
   }
   return oido
  },
  gente:()=>lista
 }
}
