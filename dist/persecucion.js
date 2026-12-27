// Un solo recorrido compartido por las patrullas. La distancia acumulada
// permite seguir curvas a otra velocidad sin buscar rutas en toda la ciudad.
export function rutaPolicial(p,cabeAuto,despejado){
 const radioVision=85,ruta=[]
 let serie=0
 function limpiar(){ruta.length=0;serie++}
 function registrar(){
  if(!p.seat)return
  const {x,z,nivel=0}=p,fin=ruta.at(-1)
  let ds=fin?Math.hypot(x-fin.x,z-fin.z):0
  // Nunca unir dos viajes por una recta a través de edificios.
  if(fin&&(ds>6||Math.abs(nivel-fin.nivel)>2)){limpiar();ds=0}
  if(ruta.length&&ds<1.5)return
  const punto=ruta.length<128?{}:ruta.shift()
  punto.x=x;punto.z=z;punto.nivel=nivel;punto.s=ruta.length?fin.s+ds:0
  ruta.push(punto)
 }
 function pose(s,out){
  let i=0,j=ruta.length-1
  while(j-i>1){
   const k=(i+j)>>1
   if(ruta[k].s<=s)i=k
   else j=k
  }
  const a=ruta[i],b=ruta[j],t=(s-a.s)/(b.s-a.s)
  out.x=a.x+t*(b.x-a.x);out.z=a.z+t*(b.z-a.z)
  out.nivel=a.nivel+t*(b.nivel-a.nivel)
  // Tangente de varios metros para suavizar correcciones de dirección.
  const u=ruta[Math.max(0,i-1)],v=ruta[Math.min(ruta.length-1,j+1)]
  out.a=Math.atan2(v.x-u.x,u.z-v.z)
 }
 function libre(q,o){
  return Math.hypot(o.x-p.x,o.z-p.z)>5.5&&
   !p.movilidad?.invade(q,o.x,o.z,o.a,q===o,o.nivel)&&!cabeAuto(o.x,o.z,o.a,q,o.nivel)
 }
 function salida(fuente,segunda){
  if(ruta.length<2)return null
  const fin=ruta.at(-1).s,q={contorno:fuente.contorno}
  // Sólo despachar por calzada ya recorrida. Si el carril está ocupado
  // se reintenta después, sin colocar el coche encima del tráfico.
  for(let d=segunda?55:32;d<78;d+=4){
   const s=Math.max(ruta[0].s,fin-d)
   if(fin-s<(segunda?42:22))break
   pose(s,q)
   if(Math.hypot(q.x-p.x,q.z-p.z)>=22&&libre(q,q)){
    q.seguimiento={serie,s,apoyo:segunda,meta:fin,v:Math.min(12,Math.abs(p.v)),vision:0,sondeo:0,parado:0}
    return q
   }
   if(s===ruta[0].s)break
  }
  return null
 }
 const muestra={}
 function avanzar(q,dt,estrellas,radio){
  const r=q.seguimiento
  if(r.serie!==serie||r.s<ruta[0].s){r.ve=false;r.v=0;return false}
  const distancia=Math.hypot(q.x-p.x,q.z-p.z)
  r.vision-=dt
  if(r.vision<=0){
   r.vision=.2
   r.ve=distancia<radioVision&&despejado(q)
  }
  // La segunda unidad suele tener a la primera en su línea de visión.
  // Recibe su aviso, pero la radio por sí sola no renueva la búsqueda.
  const contacto=r.ve||radio
  if(contacto)r.meta=ruta.at(-1).s
  // Si se pierde de vista al jugador sólo se conoce la última posición
  // comunicada. Se puede retomar contacto al doblar la misma esquina.
  const v=p.seat&&contacto?Math.abs(p.v):0
  const margen=r.apoyo?17:contacto?7:1
  const hueco=r.meta-r.s-margen
  // Acortar la distancia en rectas con contacto visual. Mantener
  // separación entre unidades y conservar el frenado antes de curvas.
  const presion=r.ve&&!r.apoyo?Math.min(.22,estrellas*.055):0
  let objetivo=Math.min(19+estrellas*1.5,v+(.9+presion)*(hueco-(.5-presion)*v))
  r.sondeo-=dt
  if(r.sondeo<=0){
   r.sondeo=.15
   r.limite=Infinity
   for(let d=2;d<=Math.min(hueco,6+r.v*r.v/16);d+=3){
    pose(r.s+d,muestra)
    if(!libre(q,muestra)){
     r.limite=Math.sqrt(16*Math.max(0,d-3))
     break
    }
    if(Math.cos(muestra.a-q.a)<.82)r.limite=Math.min(r.limite,Math.sqrt(36+12*d))
   }
  }
  objetivo=Math.max(0,Math.min(objetivo,r.limite,Math.sqrt(16*Math.max(0,hueco))))
  r.v=Math.max(r.v-9*dt,Math.min(objetivo,r.v+(4.8+presion*6)*dt))
  // Revalidar el barrido incluso entre sondeos, también en cuadros largos.
  let paso=Math.min(r.v*dt,hueco)
  while(paso>0){
   const ds=Math.min(.65,paso)
   pose(r.s+ds,muestra)
   if(!libre(q,muestra)){r.v=0;break}
   Object.assign(q,muestra)
   paso-=ds;r.s+=ds
  }
  if(hueco<=0)r.v=0
  // Esperar ante un frenazo breve. El comportamiento a pie usa la
  // superficie de la calle, así que no abrir puertas en otro nivel.
  const detener=contacto?distancia<23&&v<1.3&&Math.abs(p.nivel||0)<.4:hueco<5
  r.parado=detener&&Math.abs(q.nivel)<.4&&r.v<.8?r.parado+dt:0
  return r.parado>(contacto?(p.seat?1.4:.35):2)
 }
 return {radioVision,registrar,salida,avanzar,limpiar}
}
