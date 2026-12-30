// Heridas: salpicadura en el punto del disparo, gotas detrás de quien huye herido y charco bajo quien cae. Dos mallas
// instanciadas que se reutilizan siempre; sin heridos no se dibuja nada. Sólo adultos: a los niños no se les puede dar.
const {sin,cos,min,hypot}=Math
const GOTAS=48,MANCHAS=48
export function sangre(T,scene){
 const M=new T.Matrix4(),G=new T.Euler(),C=new T.Quaternion(),P=new T.Vector3(),S=new T.Vector3()
 const crear=(geo,mat,n,nombre)=>{
  const m=new T.InstancedMesh(geo,mat,n)
  m.instanceMatrix.setUsage(T.DynamicDrawUsage);m.frustumCulled=false;m.visible=false;m.name=nombre;m.count=0
  scene.add(m);return m
 }
 const aire=crear(new T.OctahedronGeometry(1),new T.MeshLambertMaterial({color:0x7a0d0b}),GOTAS,'Sangre')
 const suelo=crear(new T.CircleGeometry(1,11).rotateX(-Math.PI/2),
  new T.MeshLambertMaterial({color:0x4a0807,transparent:true,opacity:.86,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-3}),MANCHAS,'Manchas de sangre')
 suelo.renderOrder=1
 // La nube roja del impacto: lo que se alcanza a ver desde lejos.
 const N=32,px=new Uint8Array(N*N*4)
 for(let i=0;i<N*N;i++){const X=(i%N-15.5)/16,Y=(Math.floor(i/N)-15.5)/16,k=Math.max(0,1-hypot(X,Y)*(1+.28*sin(Math.atan2(Y,X)*7)));px.set([255,255,255,255*min(1,k*1.7)],4*i)}
 const map=new T.DataTexture(px,N,N);map.magFilter=map.minFilter=T.LinearFilter;map.needsUpdate=true
 const nubes=Array.from({length:4},()=>{
  const m=new T.Sprite(new T.SpriteMaterial({map,color:0x6e0c0a,transparent:true,depthWrite:false}));m.visible=false;m.name='Nube de sangre';scene.add(m)
  return {m,t:0,r:0}
 })
 let turno=0
 const gotas=[],manchas=[]
 let semilla=0
 const azar=()=>{semilla=(semilla*16807+11)%2147483647;return semilla/2147483647}
 // (u,w): hacia dónde iba la bala.
 function brote(x,y,z,u=0,w=0,n=10){
  for(let i=0;i<n;i++){
   if(gotas.length>=GOTAS)gotas.shift()
   const a=azar()*6.283,v=.5+azar()*1.5
   gotas.push({x,y,z,vx:u*(.6+azar()*1.8)+v*.5*cos(a),vy:.3+azar()*1.7,vz:w*(.6+azar()*1.8)+v*.5*sin(a),r:.011+azar()*.02,t:0})
  }
  const h=nubes[turno++%nubes.length]
  h.t=0;h.r=n>12?.5:.34;h.u=u;h.w=w;h.m.position.set(x+u*.08,y,z+w*.08);h.m.material.rotation=turno*1.9;h.m.visible=true
 }
 function mancha(x,y,z,r,crece=0){
  if(manchas.length>=MANCHAS)manchas.shift()
  manchas.push({x,y,z,r,a:azar()*6.283,e:.65+azar()*.35,t:crece?0:1,crece})
  pintar()
 }
 function pintar(){
  manchas.forEach((q,i)=>{
   const r=q.r*(q.crece?.25+.75*q.t:1)
   suelo.setMatrixAt(i,M.compose(P.set(q.x,q.y,q.z),C.setFromEuler(G.set(0,q.a,0)),S.set(r,1,r*q.e)))
  })
  suelo.count=manchas.length;suelo.visible=manchas.length>0;suelo.instanceMatrix.needsUpdate=true
 }
 function rastro(q,x,y,z,caido){
  const h=q.herida??={x,z,n:0,charco:false}
  if(caido){if(!h.charco){h.charco=true;mancha(x,y+.012,z,.5,6)}return}
  if(h.n<18&&hypot(x-h.x,z-h.z)>.9+.12*h.n){h.x=x;h.z=z;h.n++;mancha(x+.1*sin(h.n*2.4),y+.012,z+.1*cos(h.n*2.4),.045+azar()*.05)}
 }
 return {brote,mancha,manchas,gotas,
  actualizar(dt,p,armados=[]){
   for(const e of armados){
    if(e.activo&&e.vida<e.vidaMax&&e.suelo!=null){
     // Tendido, el pecho queda a un metro de los pies.
     const c=!e.vida&&e.tumbo?.th>.8?e.tumbo:null,g=c?e.a+c.giro+(c.lado>0?Math.PI:0):0,d=c?.95:0
     rastro(e,e.x+d*sin(g),e.suelo,e.z-d*cos(g),!e.vida&&e.caida>=1&&(!!c||e.tumbo?.max<.8))
    }
    else e.herida=null
   }
   for(const q of p.movilidad?.peatones??[])if(q.g){
    if(q.salud>=0&&q.salud<100)rastro(q,q.g.position.x,q.g.position.y,q.g.position.z,q.reaccion?.caida&&q.reaccion.t>.6)
    else q.herida=null
   }
   for(const q of p.movilidad?.ligeros??[]){
    if(q.activo&&q.salud<100&&q.vuelco?.caida){if(q.vuelco.muerto&&q.vuelco.t>.8)rastro(q,q.vuelco.px,q.obj.position.y,q.vuelco.pz,true)}
    else if(!(q.salud<100))q.herida=null
   }
   if(gotas.length){
    for(let i=gotas.length-1;i>=0;i--){
     const g=gotas[i];g.t+=dt;g.vy-=9.8*dt;g.x+=g.vx*dt;g.y+=g.vy*dt;g.z+=g.vz*dt
     if(g.t>.55)gotas.splice(i,1)
    }
    gotas.forEach((g,i)=>aire.setMatrixAt(i,M.makeScale(g.r,g.r*1.5,g.r).setPosition(g.x,g.y,g.z)))
    aire.count=gotas.length;aire.instanceMatrix.needsUpdate=true
   }
   aire.visible=gotas.length>0
   for(const h of nubes)if(h.m.visible){
    h.t+=dt/.32
    if(h.t>=1){h.m.visible=false;continue}
    h.m.position.x+=h.u*dt*.9;h.m.position.z+=h.w*dt*.9;h.m.position.y-=.25*dt
    h.m.scale.setScalar(h.r*(.4+.75*Math.sqrt(h.t)));h.m.material.opacity=.85*(1-h.t)
   }
   let crecio=false
   for(const q of manchas)if(q.crece&&q.t<1){q.t=min(1,q.t+dt/q.crece);crecio=true}
   // Lo que quedó lejos se borra: nadie lo ve y libera la malla.
   const antes=manchas.length
   for(let i=antes-1;i>=0;i--)if(hypot(manchas[i].x-p.x,manchas[i].z-p.z)>90)manchas.splice(i,1)
   if(crecio||manchas.length!==antes)pintar()
  },
  limpiar(){for(const h of nubes)h.m.visible=false;gotas.length=manchas.length=0;aire.visible=suelo.visible=false;aire.count=suelo.count=0}
 }
}
