// Aguacero bogotano: gotas alrededor de la cámara, piso mojado y su ruido. El cielo y la luz los cambia luzDelDia.js.
// Las gotas son una sola malla que la GPU mueve: por cuadro sólo se escriben tres números.
import {sombrillas} from './sombrillas.js'
const ANCHO=22,ALTO=13,CAIDA=[-1.5,-13,.9]
export const vuelta=(v,l)=>((v%l)+l)%l
export function lluvia({T,scene,contexto,pisos,movil}){
 let malla,ruido,secos,activa=false,gente=[]
 const abiertas=sombrillas(T,scene)
 const u={avance:{value:new T.Vector3()},cerca:{value:.7},brillo:{value:1}}
 function crear(){
  const n=movil?1500:5200,sitio=new Float32Array(n*6),punta=new Float32Array(n*2)
  let s=7;const azar=()=>(s=s*16807%2147483647)/2147483647
  for(let i=0;i<n;i++){
   const x=azar()*ANCHO,y=azar()*ALTO,z=azar()*ANCHO
   sitio.set([x,y,z,x,y,z],i*6);punta[i*2+1]=.6+.5*azar()
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.BufferAttribute(sitio,3));g.setAttribute('punta',new T.BufferAttribute(punta,1))
  malla=new T.LineSegments(g,new T.ShaderMaterial({uniforms:u,transparent:true,depthWrite:false,
   vertexShader:`attribute float punta;uniform vec3 avance;uniform float cerca;varying float ver;
   void main(){
    vec3 caja=vec3(${ANCHO}.,${ALTO}.,${ANCHO}.),p=mod(position+avance-cameraPosition,caja)-.5*caja;
    float d=length(p);
    // Ni pegadas al ojo (o dentro del carro) ni cortadas en el borde de la caja.
    ver=smoothstep(cerca,cerca+1.2,d)*(1.-smoothstep(7.5,10.5,length(p.xz)))*(1.-.75*step(.01,punta));
    gl_Position=projectionMatrix*viewMatrix*vec4(p+cameraPosition-vec3(${CAIDA.map(v=>(v/24).toFixed(4)).join(',')})*punta,1.);
   }`,
   fragmentShader:'varying float ver;uniform float brillo;void main(){gl_FragColor=vec4(vec3(.62,.68,.74)*brillo,.5*ver);}'}))
  malla.name='Lluvia';malla.frustumCulled=false;malla.renderOrder=20;malla.visible=false
  scene.add(malla)
 }
 function sonar(){
  const c=contexto()
  if(!c||ruido)return
  const b=c.createBuffer(1,c.sampleRate*3,c.sampleRate),d=b.getChannelData(0)
  for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1
  const f=c.createBufferSource(),paso=c.createBiquadFilter(),vol=c.createGain()
  f.buffer=b;f.loop=true;paso.type='bandpass';paso.frequency.value=1500;paso.Q.value=.35;vol.gain.value=0
  f.connect(paso).connect(vol).connect(c.destination);f.start()
  ruido={vol,c}
 }
 // Mojado, el piso se oscurece y brilla más. Se guarda lo seco para devolverlo.
 function mojar(si){
  secos??=pisos.filter(Boolean).map(m=>({m,color:m.color?.clone(),aspero:m.roughness}))
  for(const {m,color,aspero} of secos){
   if(color)m.color.copy(color).multiplyScalar(si?.62:1)
   if(aspero!==undefined)m.roughness=si?aspero*.5:aspero
  }
 }
 return {
  get activa(){return activa},
  poner(si){
   if(si===activa)return
   activa=si
   if(si&&!malla)crear()
   if(malla)malla.visible=si
   mojar(si)
   if(!si)abiertas.quitar(gente)
   if(!si&&ruido)ruido.vol.gain.setTargetAtTime(0,ruido.c.currentTime,.4)
  },
  // techo: en un carro cerrado o bajo tierra. ahora va en segundos.
  actualizar(ahora,adentro,cubierto,claridad,peatones=gente){
   if(!activa)return
   abiertas.actualizar(gente=peatones)
   malla.visible=!cubierto
   u.avance.value.set(vuelta(CAIDA[0]*ahora,ANCHO),vuelta(CAIDA[1]*ahora,ALTO),vuelta(CAIDA[2]*ahora,ANCHO))
   u.cerca.value=adentro?3.2:.7
   u.brillo.value=.12+.88*claridad
   if(!ruido)sonar()
   ruido?.vol.gain.setTargetAtTime(cubierto?.008:adentro?.022:.05,ruido.c.currentTime,.25)
  }
 }
}
