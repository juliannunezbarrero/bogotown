// Destellos cortos y pequeños fragmentos. Se reutilizan las mismas mallas
// en todos los impactos, sin luces dinámicas ni nuevas texturas.
export function efectos(T,escena){
 const grupo=new T.Group()
 grupo.name='Impactos';grupo.visible=false;escena.add(grupo)
 const geometria=new T.OctahedronGeometry(1)
 const matriz=new T.Matrix4(),color=new T.Color()
 const lotes=Array.from({length:6},()=>{
  const m=new T.InstancedMesh(geometria,new T.MeshBasicMaterial({transparent:true,depthWrite:false,toneMapped:false}),13)
  m.instanceMatrix.setUsage(T.DynamicDrawUsage);m.frustumCulled=false;m.visible=false
  grupo.add(m)
  return {m,t:0,d:0}
 })
 let turno=0
 function iniciar(x,y,z,tipo,luz){
  const e=lotes[turno++%lotes.length],m=e.m
  m.position.set(x,y,z);m.visible=grupo.visible=true
  e.t=0;e.luz=luz;e.d=luz?.055:tipo===0?.21:.29
  e.tipo=tipo;e.semilla=turno*2.4
  m.count=luz?3:tipo?13:7
  for(let i=0;i<m.count;i++)m.setColorAt(i,color.setHex(luz?i?0xffb44c:0xfff1b2:tipo&&i%4===0?0xffd380:i%2?0xc5b79c:0xe9e1ce))
  m.instanceColor.needsUpdate=true
  paso(e)
 }
 function paso({m,t,d,luz,tipo,semilla}){
  const f=t/d
  m.material.opacity=(luz?.85:.88)*(1-f*f)
  for(let i=0;i<m.count;i++){
   const a=semilla+i*2.4,l=(luz?.035:(tipo?.39:.22)*f)*(.28+(i*7%11)/13)
   const r=(luz?.051:i%4?.021:.014)*(1-.63*f)
   matriz.makeScale(r,r*(luz?1.21:1.43),r)
   matriz.setPosition(Math.sin(a)*l,luz?i*.018:((i%5)*.12-.04)*f-.26*f*f,Math.cos(a)*l)
   m.setMatrixAt(i,matriz)
  }
  m.instanceMatrix.needsUpdate=true
 }
 return {
  impacto(x,y,z,tipo){iniciar(x,y,z,tipo,false)},
  trazo(x,y,z,tx,ty,tz,tipo){iniciar(x,y,z,tipo,true)},
  actualizar(dt){
   if(!grupo.visible)return
   grupo.visible=false
   for(const e of lotes)if(e.m.visible){
    e.t+=dt
    if(e.t>=e.d)e.m.visible=false
    else{grupo.visible=true;paso(e)}
   }
  },
  limpiar(){grupo.visible=false;for(const e of lotes)e.m.visible=false}
 }
}
