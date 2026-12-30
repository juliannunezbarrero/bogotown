// Destellos cortos y pequeños fragmentos. Se reutilizan las mismas mallas
// en todos los impactos, sin luces dinámicas. Al disparar: fogonazo en la boca, trazadora que viaja hasta el blanco,
// humo y el casquillo que salta. Una sola textura suave de 32 px.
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
 const N=32,suave=new Uint8Array(N*N*4)
 for(let i=0;i<N*N;i++){const x=(i%N-15.5)/16,y=(Math.floor(i/N)-15.5)/16,k=Math.max(0,1-Math.hypot(x,y));suave.set([255,255,255,255*k*k*(3-2*k)],4*i)}
 const map=new T.DataTexture(suave,N,N);map.magFilter=map.minFilter=T.LinearFilter;map.needsUpdate=true
 const luz={map,transparent:true,depthWrite:false,toneMapped:false,blending:T.AdditiveBlending}
 const nuevo=(m,t={})=>{m.visible=false;m.frustumCulled=false;grupo.add(m);return Object.assign(t,{m,t:0,d:0})}
 // Dos láminas cruzadas a lo largo del cañón; el resplandor es un sprite.
 const llama=new T.BufferGeometry(),lp=[],lu=[],li=[]
 for(let k=0;k<3;k++){
  const a=k*Math.PI/3,c=Math.cos(a),s=Math.sin(a),b=lp.length/3
  for(const [w,z,u,v] of [[-.5,-.12,0,.35],[.5,-.12,1,.35],[-.5,1,0,1],[.5,1,1,1]]){lp.push(w*c,w*s,z);lu.push(u,v)}
  li.push(b,b+1,b+2,b+1,b+3,b+2)
 }
 llama.setAttribute('position',new T.Float32BufferAttribute(lp,3));llama.setAttribute('uv',new T.Float32BufferAttribute(lu,2));llama.setIndex(li)
 const fogonazos=Array.from({length:4},()=>{
  const f=nuevo(new T.Mesh(llama,new T.MeshBasicMaterial({...luz,color:0xffb54a,side:T.DoubleSide})))
  f.halo=new T.Sprite(new T.SpriteMaterial({...luz,color:0xffd68a}));f.halo.visible=false;grupo.add(f.halo)
  return f
 })
 const rayo=new T.BoxGeometry(1,1,1).translate(0,0,-.5)
 const trazadoras=Array.from({length:6},()=>nuevo(new T.Mesh(rayo,new T.MeshBasicMaterial({color:0xffdca0,transparent:true,depthWrite:false,toneMapped:false,blending:T.AdditiveBlending})),{dir:new T.Vector3(),de:new T.Vector3()}))
 const humos=Array.from({length:10},()=>nuevo(new T.Sprite(new T.SpriteMaterial({map,transparent:true,depthWrite:false,color:0xb9b4aa})),{v:new T.Vector3()}))
 const vainas=new T.InstancedMesh(new T.CylinderGeometry(.0055,.0055,.021,6),new T.MeshStandardMaterial({color:0xc99a3c,metalness:.75,roughness:.32}),16)
 vainas.instanceMatrix.setUsage(T.DynamicDrawUsage);vainas.frustumCulled=false;vainas.visible=false;vainas.count=0;grupo.add(vainas)
 const caidas=[],giro=new T.Quaternion(),euler=new T.Euler(),lugar=new T.Vector3(),uno=new T.Vector3(1,1,1),frente=new T.Vector3(0,0,1)
 let tf=0,tt=0,th=0
 function humear(x,y,z,vx,vy,vz,r,d,alfa,tono){
  const h=humos[th++%humos.length]
  h.m.position.set(x,y,z);h.v.set(vx,vy,vz);h.t=0;h.d=d;h.r=r;h.alfa=alfa;h.m.material.color.setHex(tono);h.m.material.rotation=th*1.7
  h.m.material.opacity=0;h.m.visible=grupo.visible=true
 }
 function fogonazo(x,y,z,tx,ty,tz,tipo){
  const f=fogonazos[tf++%fogonazos.length],L=Math.hypot(tx-x,ty-y,tz-z)||1,k=(tipo===2?1.3:1)*(.8+(tf*7%5)*.1)
  lugar.set((tx-x)/L,(ty-y)/L,(tz-z)/L)
  f.m.position.set(x,y,z);f.m.quaternion.setFromUnitVectors(frente,lugar);f.m.rotateZ(tf*1.9)
  f.m.scale.set(.1*k,.1*k,.27*k);f.halo.position.set(x,y,z).addScaledVector(lugar,.05);f.halo.scale.setScalar(.2*k)
  f.t=0;f.d=.05;f.m.visible=f.halo.visible=grupo.visible=true;f.m.material.opacity=f.halo.material.opacity=1
  if(L>2){
   const r=trazadoras[tt++%trazadoras.length]
   r.de.set(x,y,z);r.dir.copy(lugar);r.L=L;r.cola=Math.min(6,L*.6);r.t=0;r.d=L/240+.02
   r.m.quaternion.copy(f.m.quaternion);r.m.visible=true;volar(r)
  }
  humear(x+lugar.x*.12,y+lugar.y*.12,z+lugar.z*.12,lugar.x*.5,.28,lugar.z*.5,.1*k,.5,.2,0xb9b4aa)
 }
 function volar(r){
  const punta=Math.min(r.L,r.t*240+1.2),cola=Math.max(0,punta-r.cola)
  r.m.position.copy(r.de).addScaledVector(r.dir,punta);r.m.scale.set(.014,.014,Math.max(.01,punta-cola))
  r.m.material.opacity=.8*(1-r.t/r.d*.5)
 }
 // (u,w): hacia la derecha de quien dispara; `suelo`, dónde rebota.
 function casquillo(x,y,z,u,w,suelo){
  if(caidas.length>=16)caidas.shift()
  const k=1+(tf%4)*.18
  caidas.push({x,y,z,vx:u*1.5*k,vy:1.5+.2*k,vz:w*1.5*k,a:tf,g:19+tf%7,suelo:suelo+.008,t:0})
  grupo.visible=true
 }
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
  impacto(x,y,z,tipo){iniciar(x,y,z,tipo,false);if(tipo)humear(x,y,z,0,.35,0,.2,.55,.34,0xa79d8c)},
  casquillo,
  trazo(x,y,z,tx,ty,tz,tipo){fogonazo(x,y,z,tx,ty,tz,tipo)},
  actualizar(dt){
   if(!grupo.visible)return
   grupo.visible=false
   for(const e of lotes)if(e.m.visible){
    e.t+=dt
    if(e.t>=e.d)e.m.visible=false
    else{grupo.visible=true;paso(e)}
   }
   for(const f of fogonazos)if(f.m.visible){
    f.t+=dt
    if(f.t>=f.d)f.m.visible=f.halo.visible=false
    else{grupo.visible=true;f.m.material.opacity=1-f.t/f.d*.6;f.halo.material.opacity=.8*(1-f.t/f.d)}
   }
   for(const r of trazadoras)if(r.m.visible){r.t+=dt;if(r.t>=r.d)r.m.visible=false;else{grupo.visible=true;volar(r)}}
   for(const h of humos)if(h.m.visible){
    h.t+=dt
    if(h.t>=h.d){h.m.visible=false;continue}
    const k=h.t/h.d
    grupo.visible=true;h.m.position.addScaledVector(h.v,dt*(1-k));h.m.scale.setScalar(h.r*(1+2.6*Math.sqrt(k)));h.m.material.opacity=h.alfa*(1-k)*Math.min(1,k*8)
   }
   if(caidas.length){
    grupo.visible=true
    for(let i=caidas.length-1;i>=0;i--){
     const c=caidas[i];c.t+=dt
     if(c.t>4){caidas.splice(i,1);continue}
     if(c.quieta)continue
     c.vy-=9.8*dt;c.x+=c.vx*dt;c.y+=c.vy*dt;c.z+=c.vz*dt;c.a+=c.g*dt
     if(c.y<c.suelo){c.y=c.suelo;if(c.vy>-.5){c.quieta=true;c.g=0}c.vy*=-.38;c.vx*=.5;c.vz*=.5;c.g*=.5}
    }
    caidas.forEach((c,i)=>vainas.setMatrixAt(i,matriz.compose(lugar.set(c.x,c.y,c.z),giro.setFromEuler(euler.set(c.quieta?Math.PI/2:c.a,c.a*.4,0)),uno)))
    vainas.instanceMatrix.needsUpdate=true
   }
   vainas.count=caidas.length;vainas.visible=caidas.length>0
  },
  limpiar(){grupo.visible=vainas.visible=false;caidas.length=vainas.count=0;for(const l of [fogonazos,trazadoras,humos])for(const e of l){e.m.visible=false;if(e.halo)e.halo.visible=false}
   for(const e of lotes)e.m.visible=false}
 }
}
