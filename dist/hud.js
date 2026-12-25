// El tablero de la partida: el pórtico con sus letreros, la estrella de la paga, el aro de vida
// alrededor del mapa, las borlas de la velocidad y los avisos que flotan sobre la calle.
// Los nodos viven en index.html y el aspecto en hud.css. En pantalla táctil o angosta
// siguen los paneles de siempre y aquí sólo se mueve la flecha del destino.
import {pesos} from './arsenal.js'
import {region,tr} from './idioma.js'

// Colores del mapa pequeño. El plano grande conserva los suyos.
export const TONOS={fondo:'#2a2350',borde:'#1d1840',manzana:'#43397a',alta:'#544a92',parque:'#2fb35b',agua:'#5cc9f5',orilla:'#1d1840',calle:'#fffdf4',avenida:'#fffdf4'}

const LETRA='Londrina Solid',BORLAS=12,PASO=34,LARGO=18
const texto=(n,t)=>{if(n.textContent!==t)n.textContent=t}
const ver=(n,v)=>{if(n.hidden===v)n.hidden=!v}
const letrero=(n,c)=>{if(n.className!==c)n.className=c}
const clase=(n,c,v)=>{if(n.classList.contains(c)!==v)n.classList.toggle(c,v)}
export const metros=d=>d<1000?Math.round(d)+' m':(d/1000).toLocaleString(region,{minimumFractionDigits:1,maximumFractionDigits:1})+' km'
export const cronometro=segundos=>{const s=Math.ceil(segundos);return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')}

// La misma cuenta de --u en hud.css: cuánto mide en pantalla un píxel del diseño.
export const unidad=(ancho,alto)=>Math.max(.54,Math.min(1.15,.32+.34*Math.min(ancho/1440,alto/900)))

export function tablero({T,camera,p,altura,say,mision,camello}){
 const $=id=>document.getElementById(id)
 const rumbo=$('rumbo'),cuenta=$('cuenta'),estrella=$('estrella'),meta=$('meta'),dock=$('dock'),aro=$('aro'),velocidad=$('speed'),vivas=$('borlasVivas'),calle=$('road')
 const flecha=rumbo.querySelector('svg'),grande=rumbo.querySelector('b'),nota=rumbo.querySelector('small')
 const resta=cuenta.querySelector('b'),cifra=estrella.querySelector('b'),pie=estrella.querySelector('small'),lejos=meta.querySelector('b')
 const arcos=[$('arcoVida'),$('arcoChaleco'),$('arcoAuto')],llenos=[-1,-1,-1]
 const angosto=matchMedia('(pointer:coarse),(max-width:730px)')
 const v=new T.Vector3()
 let ancho,alto,u,modo='',carro=null
 // Destino del letrero y su altura: se fijan con el resto de la interfaz y cada cuadro sólo se proyectan.
 let conDestino=false,flota=false,dx=0,dy=0,dz=0
 let giro=NaN,metaX=NaN,metaY=NaN,dockX=NaN,dockY=NaN,borlas=-1
 const medir=()=>{ancho=innerWidth;alto=innerHeight;u=unidad(ancho,alto)}
 medir();addEventListener('resize',medir)
 // Las letras del mapa se pintan en un lienzo, que no las pide solo.
 for(const peso of [400,900])document.fonts?.load(peso+' 24px "'+LETRA+'"').catch(()=>{})

 rumbo.onclick=e=>{
  e.stopPropagation()
  if(modo==='mision')mision.cancelar()
  else if(modo==='trabajo')camello.alternar()
  else say(tr('Busca los puntos morados del mapa y habla con la persona.'))
 }
 estrella.onclick=e=>{e.stopPropagation();say(tr('Busca los puntos morados del mapa y habla con la persona.'))}

 function destino(q){
  conDestino=!!q&&q.x!=null
  if(!conDestino)return
  if(q.x!==dx||q.z!==dz){dx=q.x;dz=q.z;dy=altura(dx,dz)+5}
 }
 function dirigir(color,q,abajo){
  letrero(rumbo,'cartel '+color+(conDestino?' flechado':''))
  texto(grande,q);texto(nota,abajo)
  clase(grande,'largo',q.length>LARGO)
 }
 function reloj(segundos){
  const hay=segundos!=null
  ver(cuenta,hay)
  if(!hay)return
  const s=Math.ceil(segundos)
  texto(resta,s<0?tr('tarde'):cronometro(s))
  letrero(cuenta,'cartel '+(s<=15?'rojo':'amarillo'))
 }
 function premio(valor,abajo,paga){
  letrero(estrella,paga?'paga':'')
  texto(cifra,valor);texto(pie,abajo)
  clase(cifra,'largo',valor.length>7)
 }
 function arco(i,valor){
  if(valor==null)return
  const n=Math.max(0,Math.min(100,Math.round(valor)))
  if(n===llenos[i])return
  llenos[i]=n
  // Con la punta redonda, un arco vacío seguiría pintando un punto.
  arcos[i].setAttribute('stroke-dasharray',n?n+' 200':'0 200')
  arcos[i].setAttribute('opacity',n?1:0)
 }

 function actualizar({libre=true,vehiculo=null,km=0,vida,chaleco,auto}={}){
  carro=vehiculo
  const encargo=libre?mision.cartel():null,turno=libre&&!encargo?camello.cartel():null
  const cerca=libre&&!encargo&&!turno?mision.cercana():null
  const q=encargo||turno||cerca,pagando=!!encargo||!!turno&&!turno.aviso
  modo=encargo?'mision':turno?'trabajo':''
  destino(q);flota=conDestino&&pagando
  ver(rumbo,!!q)
  if(cerca)dirigir('amarillo',metros(cerca.dist),cerca.titulo)
  else if(q)dirigir(encargo?'verde':'azul',q.grande,conDestino?q.nota+' · '+metros(q.dist):q.nota)
  reloj(pagando?q.segundos:null)
  ver(estrella,libre&&(pagando||mision.libres>0))
  if(encargo)premio(pesos(encargo.pago),tr('Paga'),true)
  else if(pagando)premio(pesos(turno.ganado),tr('Turno'),true)
  else premio(String(mision.libres),mision.libres===1?tr('encargo'):tr('encargos'),false)
  if(flota)texto(lejos,metros(q.dist))
  clase(document.body,'encargo',pagando)
  clase(calle,'largo',calle.textContent.length>LARGO)
  arco(0,vida);arco(1,chaleco);arco(2,auto)
  clase(aro,'baja',vida<=30)
  clase(velocidad,'varado',auto===0)
  const n=Math.max(0,Math.min(BORLAS,Math.round(km/10)))
  if(n!==borlas){borlas=n;vivas.setAttribute('width',String(n*PASO))}
 }

 // Deja en `v` la posición en la pantalla, de -1 a 1. false si queda detrás de la cámara.
 function proyectar(x,y,z){
  v.set(x,y,z).applyMatrix4(camera.matrixWorldInverse)
  if(v.z>-.1)return false
  v.applyMatrix4(camera.projectionMatrix)
  return v.x>-1&&v.x<1
 }
 // Va después de dibujar: las matrices de la cámara son las del cuadro que se ve.
 function cuadro(){
  if(conDestino){
   const g=Math.round((Math.atan2(dx-p.x,p.z-dz)-p.a-p.aim)*100)/100
   if(g!==giro){giro=g;flecha.style.transform='rotate('+g+'rad)'}
  }
  const a=flota&&proyectar(dx,dy,dz)
  ver(meta,a)
  if(a){
   // Debajo de los letreros y encima del mapa y de la velocidad.
   const x=Math.round((v.x+1)*ancho/2),y=Math.round(Math.max(356*u,Math.min(alto*.62,(1-v.y)*alto/2)))
   if(x!==metaX||y!==metaY){metaX=x;metaY=y;meta.style.transform='translate('+x+'px,'+y+'px)'}
  }
  const b=!!carro&&!angosto.matches&&proyectar(carro.x,(carro.obj?.position.y??altura(carro.x,carro.z))+1.2,carro.z)
  clase(dock,'anclado',b)
  if(b){
   const x=Math.round(Math.max(24*u,Math.min(ancho-520*u,(v.x+1)*ancho/2))),y=Math.round(Math.max(310*u,Math.min(alto-240*u,(1-v.y)*alto/2)))
   if(x!==dockX||y!==dockY){dockX=x;dockY=y;dock.style.transform='translate('+x+'px,'+y+'px)'}
  }else if(dockX===dockX){dockX=dockY=NaN;dock.style.transform=''}
 }
 return {actualizar,cuadro}
}
