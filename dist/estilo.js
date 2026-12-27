import {tr} from './idioma.js'
import {ropero,personaDe} from './ropero.js'
import {protagonista} from './protagonista.js'

// Accesorios en el espacio local del hueso de la cabeza.
export function estilista(T,jugador,panel){
 const clave='bogotown.aspecto',opciones={cabello:['Original','Rizos','Cresta'],barba:['Natural','Bigote','Perilla','Barba completa'],tono:['Negro','Castaño','Canoso']}
 let datos={}
 try{datos=JSON.parse(localStorage.getItem(clave))||{}}catch{}
 const esfera=new T.SphereGeometry(1,10,8)
 const material=new T.MeshStandardMaterial({roughness:.96})
 const pelo=new T.InstancedMesh(esfera,material,160)
 pelo.frustumCulled=false
 let figura,visor,turno=0
 function ajustar(){
  const t=new T.Object3D()
  let i=0
  function rizo(x,y,z,w,h,d){
   t.position.set(x,y,z);t.scale.set(w,h,d);t.updateMatrix()
   pelo.setMatrixAt(i++,t.matrix)
  }
  material.color.set([0x201b19,0x593823,0x827e78][datos.tono])
  if(datos.cabello===1)for(let j=0;j<95;j++){
   const a=j*2.4,y=j/95,r=Math.sqrt(1-y*y)
   rizo(.084*r*Math.sin(a),.149+.073*y,.096*r*Math.cos(a)-.01,.026,.021+.005*Math.cos(j),.025)
  }
  if(datos.cabello===2)for(let j=-9;j<=9;j++){
   rizo(0,.217-j*j*.00068,j*.011-.008,.024,.038,.02)
  }
  if(datos.barba)for(let j=-6;j<=6;j++)rizo(j*.005,.047-.0002*j*j,.102-.00032*j*j,.008,.006,.008)
  if(datos.barba>=2)rizo(0,.013,.089,.028,.021,.016)
  if(datos.barba===3)for(let j=-20;j<=20;j++){
   const a=j*.073
   rizo(.067*Math.sin(a),.019+.052*a*a/2,.085*Math.cos(a)+.006,.014,.026,.012)
  }
  pelo.count=i;pelo.instanceMatrix.needsUpdate=true;pelo.visible=i>0
 }
 function selector(titulo,items,valor,cambiar){
  const label=document.createElement('label'),s=document.createElement('select')
  label.append(tr(titulo),s);panel.append(label)
  for(const [id,n] of items)s.add(new Option(tr(n),id))
  s.value=valor;s.onchange=()=>{cambiar(s.value);mostrar()}
  return s
 }
 const lienzo=document.createElement('canvas');panel.append(lienzo)
 const ropa=selector('Ropa',[],ropero.puesta,id=>ropero.poner(id))
 for(const [k,n] of Object.entries(opciones)){
  if(!Number.isInteger(datos[k])||!n[datos[k]])datos[k]=0
  selector({cabello:'Cabello',barba:'Vello facial',tono:'Color de pelo'}[k],n.entries(),datos[k],v=>{
   datos[k]=Number(v);ajustar()
   try{localStorage.setItem(clave,JSON.stringify(datos))}catch{}
  })
 }
 ajustar()
 let cuerpo=false
 lienzo.onclick=()=>{cuerpo=!cuerpo;mostrar()}
 async function mostrar(){
  const id=++turno
  if(!panel.parentElement.open)return
  const escena=new T.Scene(),cam=new T.PerspectiveCamera(30,1, .01,10)
  const modelo=protagonista(T,escena,{persona:personaDe(ropero.puesta),sinEquipo:true})
  await modelo.listo
  if(turno!==id)return
  visor??=new T.WebGLRenderer({canvas:lienzo,alpha:true,antialias:true})
  visor.setSize(360,360,false)
  modelo.actualizar(.016,{x:0,y:0,z:0,a:Math.PI-.34,visible:true})
  const copia=pelo.clone()
  modelo.raiz.getObjectByName('Head')?.add(copia)
  const luz=new T.DirectionalLight(0xffead6,2.1);luz.position.set(2,4,3)
  escena.add(luz,new T.HemisphereLight(0xfffaff,0xa7aabb,1.7))
  cam.position.set(0,cuerpo?.91:1.58,cuerpo?3.65:.89)
  visor.render(escena,cam);copia.dispose()
 }
 panel.parentElement.addEventListener('toggle',()=>{
  ropa.replaceChildren(...ropero.propias().map(q=>new Option(tr(q.nombre),q.id)))
  ropa.value=ropero.puesta;mostrar()
 })
 function actualizar(){
  if(figura===jugador.figura)return
  const cabeza=jugador.figura?.getObjectByName('Head')
  if(cabeza){cabeza.add(pelo);figura=jugador.figura}
 }
 return actualizar
}
