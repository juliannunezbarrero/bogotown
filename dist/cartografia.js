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
 ctx.font='400 30px "Londrina Solid",system-ui';ctx.textAlign='center';ctx.textBaseline='middle'
 // En negro con borde claro: las calles son blancas y el borde se pierde en ellas.
 ctx.lineJoin='round';ctx.lineWidth=7;ctx.strokeStyle='#fffdf4';ctx.fillStyle='#0d0d0f'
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
