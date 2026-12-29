// Sombra de los articulados. El mapa de la ciudad solo se rehace cada 8 m de
// recorrido de la cámara: allí un bus en marcha dejaba la sombra atrás. A menos
// de 23 m entra al mapa de los objetos móviles (sombras.js). Más lejos, un solo
// dibujo proyecta las cajas de todos los buses sobre su calzada.
// Aparte, una mancha de contacto bajo cada cuerpo: es lo único que asienta el bus
// de noche, bajo un puente o en la sombra de los edificios.
import {R,alcanceSombra} from './nivelGrafico.js'
import {TERCERO} from './marchaTM.js'
const {cos,sin}=Math
// El de dos cuerpos termina donde termina el último del otro.
const TRES=[[-10.6,0],[0,7.74],[0,7.08]],DOS=[TRES[0],TRES[2]]
const cuerposDe=q=>q.bi===false?DOS:TRES,ALTO=3.3,MEDIO=1.27,MAXIMO=96

export function sombrasBus(T,scene,capa,vehiculos,moviles){
 // Cinco caras por cuerpo. Las que miran al sol se proyectan sin encimarse.
 const pos=[],cara=[],indice=[]
 const poner=(n,q)=>{const k=pos.length/3;for(const p of q){pos.push(...p);cara.push(...n)}indice.push(k,k+1,k+2,k,k+2,k+3)}
 const M=MEDIO,H=ALTO
 // z va de 0 a 1 y cada ejemplar lo estira a su largo.
 poner([0,1,0],[[-M,H,0],[-M,H,1],[M,H,1],[M,H,0]])
 for(const s of [-1,1])poner([s,0,0],[[s*M,0,0],[s*M,0,1],[s*M,H,1],[s*M,H,0]])
 for(const z of [0,1])poner([0,0,z?1:-1],[[-M,0,z],[M,0,z],[M,H,z],[-M,H,z]])
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 g.setAttribute('normal',new T.Float32BufferAttribute(pos.map((_,i)=>i%3===1?1:0),3))
 g.setAttribute('cara',new T.Float32BufferAttribute(cara,3));g.setIndex(indice)
 const u={alcance:alcanceSombra,sol:{value:new T.Vector3(.4,.8,.3)}}
 const material=new T.ShadowMaterial({color:0x100e14,transparent:true,depthWrite:false,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2})
 material.onBeforeCompile=s=>{
  s.uniforms.solBus=u.sol;s.uniforms.alcanceActor=u.alcance
  s.vertexShader='uniform vec3 solBus;\nattribute vec3 cara;\nvarying vec2 vLejos;\n'+s.vertexShader.replace('#include <begin_vertex>',`
   vec3 X=normalize(instanceMatrix[0].xyz),Y=normalize(instanceMatrix[1].xyz),Z=normalize(instanceMatrix[2].xyz);
   vec3 d=vec3(dot(solBus,X),max(.16,dot(solBus,Y)),dot(solBus,Z));
   float largo=length(instanceMatrix[2].xyz);
   vec3 transformed=vec3(position.xy,position.z*largo);
   transformed-=d*(transformed.y/d.y);
   transformed.y=.035;
   if(dot(cara,d)<=0.)transformed=vec3(0.);
   transformed.z/=largo;
   vLejos=(instanceMatrix*vec4(transformed,1.)).xz-cameraPosition.xz;`)
  // Se apaga donde el mapa de objetos móviles ya la dibuja, y dentro de la
  // sombra de los edificios.
  s.fragmentShader='uniform vec2 alcanceActor;varying vec2 vLejos;\n'+s.fragmentShader.replace('#include <tonemapping_fragment>',
   'gl_FragColor.a=.56*(1.-gl_FragColor.a)*smoothstep(alcanceActor.x,alcanceActor.y,dot(vLejos,vLejos));\n#include <tonemapping_fragment>')
 }
 const malla=new T.InstancedMesh(g,material,MAXIMO)
 malla.name='Sombra de articulados';malla.count=0;malla.frustumCulled=false;malla.receiveShadow=true;malla.renderOrder=1
 malla.instanceMatrix.setUsage(T.DynamicDrawUsage);malla.userData.sinPiso=true
 capa.add(malla)
 // Lo que el piso del bus le tapa al cielo: plena debajo y desvanecida 40 cm por
 // cada borde. Entre dos cuerpos los bordes se cruzan y suman lo mismo.
 const borde=.4,xs=[-M-borde,-M+borde,M-borde,M+borde],zs=[-.05,.05,.95,1.05],mp=[],mc=[],mi=[]
 for(const [j,Z] of zs.entries())for(const [i,X] of xs.entries()){
  mp.push(X,.03,Z);mc.push(0,0,0,i%3&&j%3?1:0)
  if(i<3&&j<3){const k=j*4+i;mi.push(k,k+4,k+5,k,k+5,k+1)}
 }
 const gm=new T.BufferGeometry()
 gm.setAttribute('position',new T.Float32BufferAttribute(mp,3));gm.setAttribute('color',new T.Float32BufferAttribute(mc,4));gm.setIndex(mi)
 const mancha=new T.InstancedMesh(gm,new T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.52,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),MAXIMO)
 mancha.name='Contacto de articulados';mancha.count=0;mancha.frustumCulled=false;mancha.renderOrder=1
 mancha.instanceMatrix.setUsage(T.DynamicDrawUsage);mancha.userData.sinPiso=true
 capa.add(mancha)
 const escala=new T.Matrix4(),m=new T.Matrix4(),visibles=[]
 function actualizar(x,z){
  visibles.length=0
  const sol=scene.userData?.reloj?.rumbo
  if(sol)u.sol.value.copy(sol)
  let n=0,k=0
  for(const q of vehiculos){
   const c=q.modelo
   if(!c?.grupo.visible||!c.cuerpos)continue
   visibles.push(q)
   const d2=(q.x-x)**2+(q.z-z)**2,sol=n+3<=MAXIMO&&d2>=8**2,piso=k+3<=MAXIMO&&d2<220**2
   if(!sol&&!piso)continue
   c.grupo.updateMatrixWorld()
   for(const [i,[a,b]] of cuerposDe(q).entries()){
    escala.makeScale(1,1,b-a);escala.setPosition(0,0,a)
    m.multiplyMatrices(c.cuerpos[i].matrixWorld,escala)
    if(sol)malla.setMatrixAt(n++,m)
    if(piso)mancha.setMatrixAt(k++,m)
   }
  }
  mancha.count=k;mancha.visible=k>0
  if(k){
   mancha.instanceMatrix.clearUpdateRanges();mancha.instanceMatrix.addUpdateRange(0,k*16)
   mancha.instanceMatrix.needsUpdate=true
  }
  malla.count=n;malla.visible=n>0
  if(n){
   malla.instanceMatrix.clearUpdateRanges();malla.instanceMatrix.addUpdateRange(0,n*16)
   malla.instanceMatrix.needsUpdate=true
  }
 }
 // Siluetas en el mapa de objetos móviles, con la pose de este mismo cuadro.
 const datos=new WeakMap();let puestas=new Set(),ahora=new Set()
 moviles?.seguir((camara)=>{
  ahora.clear()
  for(const q of visibles)for(const [i,[a,b]] of cuerposDe(q).entries()){
   const c=q.modelo?.cuerpos[i];if(!c)continue
   let d=datos.get(c)
   if(!d)datos.set(c,d=[{position:new T.Vector3(),userData:{}},{auto:true,malla:c,radio:12}])
   const k=(a+b)/2,h=[q.a,q.b,q.c??q.b][i],atras=i===2?TERCERO:0
   d[0].position.set(q.x-atras*sin(q.b)-k*sin(h),q.modelo.grupo.position.y+1.6,q.z+atras*cos(q.b)+k*cos(h))
   const d2=(d[0].position.x-camara.x)**2+(d[0].position.z-camara.z)**2
   if(d2>Math.max(1600,(R.sombraAutos+17)**2))continue
   moviles.incluir(d[0],d[1],d2);ahora.add(d[1])
  }
  for(const a of puestas)if(!ahora.has(a)&&a.sol)a.sol.visible=false
  const anterior=puestas;puestas=ahora;ahora=anterior
 })
 return {actualizar,malla}
}
