import {region} from './idioma.js'
// Nombres abreviados compartidos por el atlas y el plano del HUD.
export function abreviar(via){
 return via.replace(/^Avenida Carrera /,'Cra. ').replace(/^Avenida Calle /,'Cl. ')
  .replace(/^Carrera /,'Cra. ').replace(/^Calle /,'Cl. ').replace(/^Avenida /,'Av. ')
  .replace(/^Transversal /,'Tv. ').replace(/^Diagonal /,'Dg. ')
}
export const rotulable=via=>via&&!/^(Vía local|Conector|Sin nombre|Acceso|Sendero|Vía de servicio)$/i.test(via)
export const colorMapa=c=>c==='#ffdb61'?'#64f5e0':c

// Al renovar el fondo, recortar los ejes a los 600 px de reserva. Durante
// la marcha sólo se proyecta el centro del jugador sobre estos pocos tramos.
export function ejesMini(vias,x,z,s){
 const ejes=[],radio=300/s
 for(const [nombre,puntos] of vias){
  if(!rotulable(nombre))continue
  const texto=abreviar(nombre)
  if(texto.length>18)continue
  for(let i=1;i<puntos.length;i++){
   const [a,b]=puntos[i-1],[u,v]=puntos[i]
   if(Math.min(a,u)>x+radio||Math.max(a,u)<x-radio||Math.min(b,v)>z+radio||Math.max(b,v)<z-radio)continue
   const dx=u-a,dz=v-b,l=Math.hypot(dx,dz)
   if(l*s<20)continue
   ejes.push({texto,a,b,ux:dx/l,uz:dz/l,l,angulo:Math.atan2(dz,dx)})
  }
 }
 return ejes.sort((a,b)=>b.l-a.l)
}

export function nombresMini(ctx,ejes,p,s,rumbo){
 if(!ejes.length)return []
 const etiquetas=[]
 ctx.save()
 ctx.font='700 24px system-ui';ctx.textAlign='center';ctx.textBaseline='middle'
 ctx.lineJoin='round';ctx.lineWidth=6;ctx.strokeStyle='#15272ff5';ctx.fillStyle='#f6f9fa'
 const c=Math.cos(rumbo),d=Math.sin(rumbo)
 for(const e of ejes){
  const {a,b,ux,uz,l,angulo,texto}=e
  if(etiquetas.some(t=>t.texto===texto))continue
  const t=(p.x-a)*ux+(p.z-b)*uz
  const lateral=((p.x-a)*uz-(p.z-b)*ux)*s
  if(Math.abs(lateral)>165)continue
  const r=e.r??=ctx.measureText(texto).width/2+5
  if(r>100)continue
  // Separar el rótulo de la punta de la flecha, incluso en una intersección.
  const paso=Math.abs(lateral)<42?(r+43)/s:0
  for(const lado of [1,-1]){
   const k=Math.max(0,Math.min(l,t+lado*paso))
   const x=(a+ux*k-p.x)*s,z=(b+uz*k-p.z)*s
   if(Math.hypot(x,z)<46||Math.hypot(Math.abs(k-t)*s+r,Math.abs(lateral)+16)>205)continue
   if(paso&&Math.abs(k-t)*s<r+32)continue
   if(etiquetas.some(q=>Math.hypot(x-q.x,z-q.z)<r+q.r+6))continue
   const inverso=ux*c+uz*d<0
   ctx.save();ctx.translate(220+x,220+z);ctx.rotate(angulo+(inverso?Math.PI:0))
   ctx.strokeText(texto,0,0);ctx.fillText(texto,0,0);ctx.restore()
   etiquetas.push({x,z,r,texto,ux,uz,inverso})
   break
  }
  if(etiquetas.length===4)break
 }
 ctx.restore()
 return etiquetas
}

// Reservar la caja de cada nombre antes de dibujarlo. Los segmentos de la
// ventana tienen prioridad sobre el tramo más largo de la vía en la ciudad.
export function rotular(ctx,tramos,proyectar,w,h,s,ocupados){
 const nombres=new Set(),opciones=[]
 for(const {x,z,dx,dz,long,via,tipo} of tramos){
  if(!rotulable(via)||long*s*s<36)continue
  const [X,Y]=proyectar(x+dx/2,z+dz/2)
  if(X<0||Y<0||X>w||Y>h)continue
  const a=Math.atan2(dz,dx)
  const peso=tipo*100+Math.min(120,Math.sqrt(long)*s)-Math.hypot(X-w/2,Y-h/2)*.12
  opciones.push({via,X,Y,a,peso,tipo})
 }
 opciones.sort((a,b)=>b.peso-a.peso)
 ctx.save();ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineJoin='round'
 for(const {via,X,Y,a,tipo} of opciones){
  if(nombres.has(via))continue
  const texto=abreviar(via)
  ctx.font=tipo>1?'700 12px system-ui':'600 11px system-ui'
  const r=ctx.measureText(texto).width/2+5
  const b=Math.abs(Math.cos(a)),c=Math.abs(Math.sin(a))
  const rx=b*r+c*9,ry=c*r+b*9
  if(!reservar(ocupados,X,Y,rx,ry,w,h))continue
  nombres.add(via)
  ctx.save();ctx.translate(X,Y);ctx.rotate(Math.cos(a)<0?a+Math.PI:a)
  ctx.lineWidth=3.4;ctx.strokeStyle='#14242d';ctx.strokeText(texto,0,0)
  ctx.fillStyle=tipo>1?'#f5fcff':'#d6e6ee';ctx.fillText(texto,0,0);ctx.restore()
  if(nombres.size>=w*h/7700)break
 }
 ctx.restore()
}

export function reservar(cajas,x,y,rx,ry,w,h){
 if(x<rx+5||y<ry+5||x+rx>w-5||y+ry>h-5)return false
 if(cajas.some(([u,v,a,b])=>Math.abs(x-u)<rx+a+4&&Math.abs(y-v)<ry+b+5))return false
 cajas.push([x,y,rx,ry])
 return true
}

export function distancia(d){
 return d<1000?Math.round(d)+' m':(d/1000).toFixed(1).replace('.',region==='es-CO'?',':'.')+' km'
}

// Íconos de los lugares donde se puede hacer algo, en el mapa grande y en el minimapa.
// Para otro tipo de lugar: un glifo aquí y su lista de puntos con {icono:'…'}.

const pieza=(g,...q)=>{g.beginPath();q.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fill()}
const disco=(g,x,y,r)=>{g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill()}
// Cada glifo cabe en un círculo de radio 10 con centro en 0,0. g ya trae el color; hueco es el color del fondo.
const GLIFOS={
 // El bocín con sus cuatro mechas rosadas, como en el aviso de la cancha.
 tejo(g){
  g.lineWidth=2.2;g.beginPath();g.arc(0,0,3.5,0,Math.PI*2);g.stroke();g.fillStyle='#c2185b'
  for(const [x,y] of [[0,-1],[1,0],[0,1],[-1,0]])pieza(g,[x*9,y*9],[x*4.6-y*3,y*4.6+x*3],[x*4.6+y*3,y*4.6-x*3])
 },
 arma(g){
  g.fillRect(-6.5,-4.2,13,3.9);pieza(g,[-5.8,-.5],[-1.6,-.5],[-2.9,5.6],[-7,5.6])
  g.lineWidth=1.4;g.beginPath();g.arc(-.5,-.2,2.5,0,Math.PI);g.stroke()
 },
 llave(g,hueco){
  g.save();g.rotate(Math.PI/4);g.fillRect(-1.6,-3,3.2,8);disco(g,0,5.2,2.6);disco(g,0,-4,3.9)
  g.fillStyle=hueco;g.fillRect(-1.4,-8.4,2.8,4.6);g.restore()
 },
 camiseta(g){pieza(g,[-2.6,-5.6],[-7,-3.2],[-5.4,.3],[-3.6,-.6],[-3.6,5.8],[3.6,5.8],[3.6,-.6],[5.4,.3],[7,-3.2],[2.6,-5.6],[0,-3.6])},
 casa(g,hueco){pieza(g,[0,-6.6],[-7,-.4],[-4.7,-.4],[-4.7,5.4],[4.7,5.4],[4.7,-.4],[7,-.4]);g.fillStyle=hueco;g.fillRect(-1.4,1.4,2.8,4)}
}
// Sobre un fondo claro el glifo va oscuro.
const claro=c=>{const n=parseInt(c.slice(1),16);return .299*(n>>16)+.587*(n>>8&255)+.114*(n&255)>150}

export function pintarIcono(g,tipo,x,y,color,radio=11,giro=0){
 const tono=claro(color)?'#14191b':'#fff'
 g.save();g.translate(x,y);g.rotate(giro);g.scale(radio/10,radio/10)
 g.fillStyle=color;g.strokeStyle='#0d1d25';g.lineWidth=2;g.beginPath();g.arc(0,0,10,0,Math.PI*2);g.fill();g.stroke()
 g.fillStyle=g.strokeStyle=tono;GLIFOS[tipo](g,color);g.restore()
}

// El minimapa gira con el jugador y los íconos quedan derechos. rumbo: cuánto giró al pintarlo.
let rumbo=0,pintados=0
export const empezarIconos=a=>{rumbo=a;pintados=0}
// Hay íconos a la vista y el giro ya se les nota.
export const iconosTorcidos=a=>pintados>0&&Math.abs(Math.atan2(Math.sin(a-rumbo),Math.cos(a-rumbo)))>.1
const ALCANCE=600
export function iconoMini(map,p,x,z,scale,color,tipo){
 if(Math.hypot(x-p.x,z-p.z)>ALCANCE)return
 const dx=(x-p.x)*scale,dz=(z-p.z)*scale
 map.save();map.setTransform(1,0,0,1,0,0)
 // Fuera del círculo, la misma flecha de siempre (puntoMini, en personajes.js).
 if(Math.hypot(dx,dz)>=185){
  map.translate(220,220);map.rotate(Math.atan2(dz,dx));map.translate(190,0)
  map.fillStyle=colorMapa(color);map.lineWidth=4;map.strokeStyle='#1c282b'
  map.beginPath();map.moveTo(14,0);map.lineTo(-9,-11);map.lineTo(-9,11);map.closePath();map.fill();map.stroke();map.restore();return
 }
 pintados++
 pintarIcono(map,tipo,220+dx,220+dz,colorMapa(color),26,rumbo);map.restore()
}
