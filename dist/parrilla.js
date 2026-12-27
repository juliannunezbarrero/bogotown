// Ejes de la red vial del GPS. Los índices marcan los controles obligatorios.
// La distancia recorrida distingue las dos pasadas por el mismo cruce.
const parque=[[393,-139.2],[517,-138.7],[544.4,-138.5],[544.8,-212],[544.9,-228.8],[389,-229.9],[362.3,-230.3],[359.2,-159],[358.3,-139.2],[393,-139.2]]
const quince=[[100.1,1460],[101.5,1419.9],[107,1293],[110.9,1209.3],[113.3,1109.1],[109.1,949.5],[104.3,829.4],[99.7,597],[94.9,432.1]]
export function parrilla(circuito,T,scene,altura,donante,trafico=[]){
 const puntos=circuito?parque.concat(parque.slice(1)):quince
 const indices=circuito?[0,1,3,5,7,9,10,12,14,16,18]:[0,5,8]
 const tramos=[],metros=[0]
 let largo=0
 for(let i=1;i<puntos.length;i++){
  const [x,z]=puntos[i-1],dx=puntos[i][0]-x,dz=puntos[i][1]-z,d=Math.hypot(dx,dz)
  tramos.push({x,z,u:dx/d,v:dz/d,d,s:largo})
  largo+=d;metros.push(largo)
 }
 function muestra(s){
  const t=tramos.find(t=>s<t.s+t.d)||tramos.at(-1)
  return {x:t.x+t.u*(s-t.s),z:t.z+t.v*(s-t.s)}
 }
 function coche(color){
  const g=new T.Group(),base=donante?.()
  for(const m of base?.detalles||[]){
   const pieza=m.clone(false)
   pieza.visible=pieza.matrixWorldAutoUpdate=true
   if(m.name==='chapa'){
    const mat=pieza.material=m.material.clone()
    mat.onBeforeCompile=m.material.onBeforeCompile
    mat.customProgramCacheKey=m.material.customProgramCacheKey
    mat.color.setHex(color)
   }
   g.add(pieza)
  }
  if(base?.sombra)g.add(base.sombra.clone(false))
  scene.add(g)
  return g
 }
 const rivales=[0xff6032,0x12cce5,0xbe6aff].map((color,i)=>({
  g:coche(color),color:'#'+color.toString(16),s:-5-i*5,v:5,ritmo:[15.4,13.8,12.4][i],carril:i%2?1.42:-1.42
 }))
 let puesto=1,ultimo=0
 function actualizar(p,dt,control){
  // Proyectar sólo sobre el sector actual para impedir atajos de vuelta.
  let mejor=Infinity,jugador=metros[indices[control]]
  for(let i=indices[control];i<indices[control+1];i++){
   const t=tramos[i],x=p.x-t.x,z=p.z-t.z
   const d=Math.max(0,Math.min(t.d,x*t.u+z*t.v)),error=Math.hypot(x-d*t.u,z-d*t.v)
   if(error<mejor){jugador=t.s+d;mejor=error}
  }
  ultimo=Math.max(ultimo,jugador);puesto=1
  for(const r of rivales){
   const tramo=tramos.findIndex(t=>t.s+t.d>r.s),curva=tramos[tramo]
   const falta=curva?curva.s+curva.d-r.s:Infinity
   const siguiente=curva&&tramos[tramo+1]
   const doblar=siguiente&&curva.u*siguiente.u+curva.v*siguiente.v<.8
   let meta=Math.min(r.ritmo,doblar?Math.sqrt(27+12*falta):Infinity)
   const delante=rivales.find(o=>o!==r&&o.s>r.s&&o.s-r.s<10&&Math.abs(r.carril-o.carril)<2)
   const alcanzar=curva&&jugador>r.s&&jugador-r.s<13
   // Sondear el carril por delante a 6 Hz. Anticipar el cambio de
   // carril ante un vehículo lento y dejar que pase el tráfico cruzado.
   r.sondeo=(r.sondeo||0)-dt
   if(curva&&r.sondeo<=0){
    r.sondeo=.16;r.obstaculo=null
    let cerca=6+r.v
    for(const q of trafico){
     if(q===p.seat||q.obj?.visible===false||q.inactivo||Math.abs(q.nivel||0)>2)continue
     const x=q.x-curva.x,z=q.z-curva.z
     const d=x*curva.u+z*curva.v+curva.s-r.s,lado=z*curva.u-x*curva.v
     if(d<=0||d>falta+2||d>cerca||Math.abs(lado-r.carril)>2.1)continue
     cerca=d
     r.obstaculo={lado,d}
    }
   }
   if(delante||alcanzar||r.obstaculo){
    const lado=delante?delante.carril:alcanzar?(p.x-curva.x)*(-curva.v)+(p.z-curva.z)*curva.u:r.obstaculo.lado
    if(r.obstaculo)meta=Math.min(meta,Math.max(3,r.obstaculo.d*.76))
    r.carril+=((lado<0?1.45:-1.45)-r.carril)*(1-Math.exp(-dt*3))
    if(delante)meta=Math.min(meta,delante.v)
   }
   r.v+=Math.max(-7*dt,Math.min(4.2*dt,meta-r.v))
   r.s=Math.min(largo,r.s+dt*r.v)
   if(r.s>jugador||r.s===largo)puesto++
   const a=muestra(r.s-3),b=muestra(r.s+3),c=muestra(r.s)
   const ang=Math.atan2(b.x-a.x,a.z-b.z)
   r.x=(a.x+b.x+2*c.x)/4+Math.cos(ang)*r.carril
   r.z=(a.z+b.z+2*c.z)/4+Math.sin(ang)*r.carril
   r.g.visible=r.s<largo&&Math.hypot(p.x-r.x,p.z-r.z)<160
   if(r.g.visible){
    r.g.position.set(r.x,altura(r.x,r.z)+.187,r.z)
    r.g.rotation.y=-ang
   }
  }
 }
 function retirar(){
  for(const r of rivales){
   scene.remove(r.g)
   for(const m of r.g.children)if(m.name==='chapa')m.material.dispose()
  }
 }
 return {rivales,actualizar,retirar,get puesto(){return puesto},vuelta:()=>circuito&&ultimo>=metros[9]?2:1}
}
