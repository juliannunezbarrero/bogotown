import {tr} from './idioma.js'
import {distancia} from './cartografia.js'

// El grafo vive en un obrero que sólo se inicia al pedir la primera ruta.
export function navegador(p,radar,metros){
 const linea=radar.querySelector('path'),fin=radar.querySelector('circle')
 let obrero,id=0,espera=false,fallo=false,puntos=[],desde=0,X=NaN,Z=NaN,ultimo=0
 let pieX=0,pieZ=0,conduciendo=false,sinRuta=false
 function pedir(x,z){
  if(fallo||espera)return
  if(!obrero)try{
   obrero=new Worker(new URL('./redVial.js?v=3',import.meta.url),{type:'module'})
   obrero.onmessage=({data})=>{
    espera=false
    if(data.id!==id)return
    puntos=data.puntos;desde=0;sinRuta=!puntos.length
   }
   obrero.onerror=()=>{fallo=true;espera=false;obrero.terminate()}
  }catch{fallo=true;return}
  espera=true;ultimo=performance.now()
  obrero.postMessage({id:++id,x:p.x,z:p.z,X:x,Z:z,rumbo:conduciendo&&p.v>1?p.a:undefined})
 }
 function guiar(q,marca,rumbo,zoom){
  const x=q?.x??marca?.[2],z=q?.z??marca?.[3]
  const activo=Number.isFinite(x)&&Number.isFinite(z)
  radar.toggleAttribute('hidden',!activo);metros.hidden=!activo
  if(!activo){if(Number.isFinite(X)){id++;X=NaN;puntos=[]}return}
  const d=Math.hypot(x-p.x,z-p.z),ahora=performance.now()
  const motor=!!p.seat&&!p.seat.avion
  if(!Number.isFinite(X)||motor!==conduciendo||Math.hypot(X-x,Z-z)>(motor?7:15)){
   conduciendo=motor;sinRuta=false
   X=x;Z=z;puntos=[];id++;ultimo=-Infinity
  }
  if(d<(motor?5:28)){if(puntos.length){id++;puntos=[]}sinRuta=false}
  else if(!puntos.length&&ahora-ultimo>4000)pedir(x,z)
  let ruta=puntos.length>1
  if(ruta){
   let mejor=Infinity
   const limite=Math.min(puntos.length-1,desde+12)
   for(let i=desde;i<limite;i++){
    const [a,b]=puntos[i],[u,v]=puntos[i+1],dx=u-a,dz=v-b
    const t=Math.min(1,Math.max(0,((p.x-a)*dx+(p.z-b)*dz)/(dx*dx+dz*dz||1)))
    const r=Math.hypot(a+t*dx-p.x,b+t*dz-p.z)
    if(r<mejor){mejor=r;pieX=a+t*dx;pieZ=b+t*dz;desde=i}
    // No saltar al final de una vuelta por la cercanía de una calle paralela.
    if(Math.hypot(u-p.x,v-p.z)>20)break
   }
   const [x0,z0]=puntos[desde],[x1,z1]=puntos[desde+1]
   const alReves=motor&&p.v>2&&((x1-x0)*Math.sin(p.a)-(z1-z0)*Math.cos(p.a))<-.45*Math.hypot(x1-x0,z1-z0)
   if((mejor>14||alReves)&&ahora-ultimo>1300)pedir(x,z)
   if(mejor>95)ruta=false
  }
  const escala=(p.seat?2.09:3.5)*zoom*1.56,c=Math.cos(rumbo),s=Math.sin(rumbo)
  let largo=0,anteriorX=p.x,anteriorZ=p.z,camino='M220 140',cortado=false,u=220,v=140
  let giro='',metrosGiro=0
  for(let i=ruta?desde:-1;i<(ruta?puntos.length:0);i++){
   const a=i===-1?x:i===desde?pieX:puntos[i][0],b=i===-1?z:i===desde?pieZ:puntos[i][1]
   const dx=a-anteriorX,dz=b-anteriorZ,tramo=Math.hypot(dx,dz)
   largo+=tramo
   if(!giro&&ruta&&i>desde&&i<puntos.length-1&&tramo>3){
    const ex=puntos[i+1][0]-a,ez=puntos[i+1][1]-b
    const angulo=Math.atan2(dx*ez-dz*ex,dx*ex+dz*ez)
    if(Math.abs(angulo)>.68&&largo<160){giro=angulo>0?'↱':'↰';metrosGiro=largo}
   }
   if(!cortado){
    const xx=a-p.x,zz=b-p.z,h=(xx*c+zz*s)*escala,j=(zz*c-xx*s)*escala
    const k=1/Math.max(.1,1-.000831*j),du=220+h*k-u,dv=140+.682*j*k-v
    const t=Math.min(1,du>0?(425-u)/du:du<0?(15-u)/du:1,dv>0?(265-v)/dv:dv<0?(15-v)/dv:1)
    u+=du*t;v+=dv*t;cortado=t<1
    camino+='L'+Math.round(u)+' '+Math.round(v)
   }
   anteriorX=a;anteriorZ=b
  }
  // Al salir de la red, mostrar sólo el destino. Una recta de orientación
  // no debe sugerir un contraflujo o un cruce de manzana en carro.
  linea.setAttribute('d',motor&&!ruta?'':camino)
  radar.classList.toggle('porCalles',ruta)
  fin.setAttribute('cx',u);fin.setAttribute('cy',v)
  const texto=motor&&!ruta&&(fallo||sinRuta)?tr('Sin ruta vial'):(giro?giro+' '+Math.round(metrosGiro)+' m  ·  ':'')+distancia(largo)
  if(metros.textContent!==texto)metros.textContent=texto
 }
 function dibujar(g,proyectar){
  if(!puntos.length)return
  g.save();g.beginPath();g.moveTo(...proyectar(p.x,p.z));g.lineTo(...proyectar(pieX,pieZ))
  for(let i=desde+1;i<puntos.length;i++)g.lineTo(...proyectar(...puntos[i]))
  g.lineCap=g.lineJoin='round'
  g.strokeStyle='#381935';g.lineWidth=6;g.stroke()
  g.strokeStyle='#ff8fcb';g.lineWidth=3;g.stroke()
  g.restore()
 }
 function limites(){
  if(desde>=puntos.length-1)return null
  let x0=p.x,x1=p.x,z0=p.z,z1=p.z
  for(let i=desde+1;i<puntos.length;i++){
   const [x,z]=puntos[i]
   x0=Math.min(x,x0);x1=Math.max(x,x1);z0=Math.min(z,z0);z1=Math.max(z,z1)
  }
  return {x0,x1,z0,z1}
 }
 return {guiar,dibujar,limites}
}
