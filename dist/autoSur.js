import {volumen,emitirModelo,rectangulosFrente} from './frentes85.js'

// Huella asociada espacialmente al frente de Compensar Plan Complementario,
// visto desde la Autopista Norte en las fotos de calle de febrero de 2026.
const COMPENSAR=748633953
const blanco=0xe8e7e2, blancoSombra=0xc9c9c4, ladrillo=0x8a4938
const gris=0x55595a, reja=0x23282a, vidrio=0x40525a, metal=0x899092

function materialRotulo(T,mats){
 if(mats.rotuloAutoSur||typeof document==='undefined'||!T?.CanvasTexture)return
 const canvas=document.createElement('canvas')
 canvas.width=1024;canvas.height=256
 const g=canvas.getContext('2d')
 g.fillStyle='#f4f3ee';g.fillRect(0,0,1024,256)
 g.fillStyle='#ed6d24';g.fillRect(0,0,80,256)
 g.fillStyle='#e76620';g.fillRect(80,236,944,20)
 g.fillStyle='#263238';g.textAlign='center';g.textBaseline='middle'
 g.font='bold 89px Arial';g.fillText('compensar salud',548,77)
 g.font='bold 60px Arial';g.fillText('Plan Complementario',548,176)
 const map=new T.CanvasTexture(canvas)
 map.colorSpace=T.SRGBColorSpace
 mats.rotuloAutoSur=new T.MeshPhongMaterial({map,alphaTest:.08,specular:0x111111})
}

const porton=L=>[L*.55,Math.min(L-.6,L*.55+2.15)]
function* postes(L){
 for(let k=.45;k<L-.2;k+=2.16)if(k<=L*.53||k>=L*.55+2.15)yield k
}
export function obstaculosAutoSur(rectangulo,id,r){
 if(id!==COMPENSAR)return
 for(const i of [2,10]){
  const {w,caja}=rectangulosFrente(rectangulo,r,i)
  const [a,e]=porton(w)
  caja(-.07,a+.07,.48,.655)
  caja(e-.07,w+.07,.48,.655)
  for(const k of postes(w))caja(k-.07,k+.07,2.63,2.77)
 }
}
function frenteCompensar(b,nivel,ring,indice){
 const a=ring[indice],q=ring[(indice+1)%ring.length]
 const dx=q[0]-a[0],dz=q[1]-a[1],L=Math.hypot(dx,dz)
 if(L<3)return
 const u=dx/L,v=dz/L
 // El anillo catastral es antihorario: el lado positivo local apunta fuera
 // del lote. El local y la reja quedan próximos al lindero observado.
 const f=volumen(b,nivel,a[0],a[1],u,v,L,0)
 const {caja,placa,p}=f
 const H=6.6
 // Zócalo mineral y dintel corrido sobre el comercio.
 placa(0,L,.18,.48,-.045,blancoSombra)
 placa(0,L,3.05,3.31,-.025,blancoSombra)
 // Paño acristalado al fondo de la persiana y bandas horizontales metálicas.
 placa(.38,L-.38,.66,2.72,-.035,vidrio,'glass')
 for(let y=.91;y<2.55;y+=.18)placa(.32,L-.32,y,y+.055,.03,metal)
 // Paneles verticales en ladrillo entre el volumen blanco del primer piso.
 const n=Math.max(3,Math.round(L/1.65))
 for(let i=0;i<=n;i++){
  const s=L*i/n
  caja(s-.045,s+.045,3.42,H-.3,-.025,-.2,i%3===0?ladrillo:blancoSombra)
 }
 // Dos ventanas altas y antepechos discretos en el segundo nivel.
 const bay=L/3
 for(let i=0;i<3;i++){
  const s=bay*i+.22,e=bay*(i+1)-.22
  if(e-s<.55)continue
  placa(s,e,4.02,5.96,-.035,vidrio,'glass')
  placa(s,e,3.82,4.02,.018,gris)
  placa(s,e,5.96,6.12,.018,blancoSombra)
 }
 // Borde en ladrillo y demarcación del paso hacia el portón.
 caja(.01,L-.01,.09,.157,2.76,.05,0xbecddd,'paving')
 caja(.01,L-.01,.13,.168,2.99,2.76,0xb15e47)
 for(const k of postes(L)){
  caja(k-.07,k+.07,.15,.92,2.77,2.63,gris)
  placa(k-.07,k+.07,.71,.78,2.78,0xe4a83a)
 }
 // Marca rectangular centrada en la franja blanca sobre las persianas.
 if(L>5){
  const s=L*.08,e=L*.92,y=2.32,h=1.33
  caja(s,e,y,y+h,.21,.014,blancoSombra)
  b.face('rotuloAutoSur',[p(s,y+.035,.232),p(s,y+h-.035,.232),p(e,y+h-.035,.232),p(e,y+.035,.232)],0xffffff,
   [1,0,1,1,0,1,0,0])
 }
 // Reja negra baja, con portón desplazado del centro como acceso vehicular.
 if(nivel===2){
  const D=.62,alto=1.64,[puerta0,puerta1]=porton(L)
  caja(0,L,.14,.22,D-.04,D-.13,gris)
  caja(0,puerta0,alto-.1,alto,D,D-.12,reja)
  caja(puerta1,L,alto-.1,alto,D,D-.12,reja)
  for(let s=.16;s<L;s+=.38){
   if(s>puerta0-.08&&s<puerta1+.08)continue
   caja(s-.025,s+.025,.2,alto,D,D-.13,reja)
  }
  for(let s of [0,puerta0,puerta1,L])caja(s-.07,s+.07,.14,1.82,D+.035,D-.14,gris)
  caja(puerta0,puerta1,1.51,1.59,D+.015,D-.11,metal)
 }
}

function cerrarHuella(b,ring){
 const H=6.6
 for(let i=0;i<ring.length;i++){
  const a=ring[i],q=ring[(i+1)%ring.length]
  const dx=q[0]-a[0],dz=q[1]-a[1],L=Math.hypot(dx,dz)
  if(L<.1)continue
  const f=volumen(b,1,a[0],a[1],dx/L,dz/L,L,0)
  // Caja en cada arista: incluye los laterales y el muro posterior, también
  // en las caras sin vista directa. Las dos caras marcadas como frente usan
  // el acabado blanco claro de Compensar.
  f.caja(0,L,-.28,H,[2,10].includes(i)?-.14:0,-.27,[2,10].includes(i)?blanco:blancoSombra)
 }
 // Triangulación por orejas para cubrir también la cubierta de la huella
 // irregular sin crear un abanico que cruce sus entrantes.
 const cross=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
 const dentro=(p,a,b,c)=>{
  const ab=cross(a,b,p),bc=cross(b,c,p),ca=cross(c,a,p)
  return ab>=-1e-7&&bc>=-1e-7&&ca>=-1e-7
 }
 const pendientes=ring.map((_,i)=>i)
 let intentos=0
 while(pendientes.length>3&&intentos++<ring.length*ring.length){
  let recortada=false
  for(let j=0;j<pendientes.length;j++){
   const ia=pendientes[(j+pendientes.length-1)%pendientes.length]
   const ib=pendientes[j],ic=pendientes[(j+1)%pendientes.length]
   const a=ring[ia],c=ring[ib],d=ring[ic]
   if(cross(a,c,d)<=1e-7)continue
   if(pendientes.some(k=>k!==ia&&k!==ib&&k!==ic&&dentro(ring[k],a,c,d)))continue
   b.face('solid',[[a[0],H,a[1]],[d[0],H,d[1]],[c[0],H,c[1]]],0x777a76)
   pendientes.splice(j,1);recortada=true;break
  }
  if(!recortada)break
 }
 if(pendientes.length===3){
  const [a,c,d]=pendientes.map(i=>ring[i])
  b.face('solid',[[a[0],H,a[1]],[d[0],H,d[1]],[c[0],H,c[1]]],0x777a76)
 }
}

/** Modelo singular del frente bajo de Compensar Plan Complementario.
 * Los demás predios de la ruta siguen en el perfil común de fachadas. */
export function autoSur(T,mats,b,id,nivel,ring,diferir=false){
 if(id!==COMPENSAR||!Array.isArray(ring)||ring.length<4)return false
 const points=ring.map(p=>[Number(p[0]),Number(p[1])])
 if(points.some(p=>!p.every(Number.isFinite)))return false
 materialRotulo(T,mats)
 function* pasos(){
  cerrarHuella(b,points)
  for(const i of [2,10]){
   yield
   frenteCompensar(b,nivel,points,i)
  }
 }
 return emitirModelo(pasos(),diferir)
}
