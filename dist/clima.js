// La misma intensidad alimenta el aire, el pavimento y los neumáticos.
const intensidades={seco:0,llovizna:.42,aguacero:1}
let inicial
if(typeof window!=='undefined')try{inicial=localStorage.getItem('bogotown.clima')}catch{}
export const clima={value:0}
export function cambiarClima(modo){
 if(!Object.hasOwn(intensidades,modo))modo='seco'
 clima.value=intensidades[modo]
 return modo
}
export const climaInicial=cambiarClima(new URLSearchParams(globalThis.location?.search).get('clima')||inicial)

// Un solo lote de segmentos. Las gotas caen en coordenadas de mundo y
// reaparecen por la cara opuesta del volumen al avanzar la cámara.
export function precipitacion(T,scene,movil){
 let gotas
 const n=movil?1800:5500
 const tiempo={value:0},nivel={value:0}
 function montar(){
  const geo=new T.BufferGeometry(),p=new Float32Array(n*6),punta=new Float32Array(n*2)
  for(let i=0;i<n;i++){
   for(let j=0;j<3;j++)p[i*6+j]=p[i*6+j+3]=Math.random()
   punta[2*i+1]=1
  }
  geo.setAttribute('position',new T.BufferAttribute(p,3))
  geo.setAttribute('punta',new T.BufferAttribute(punta,1))
  const mat=new T.ShaderMaterial({
   transparent:true,depthWrite:false,uniforms:{tiempo,nivel,intensidad:clima},
   vertexShader:`
    attribute float punta;
    uniform float tiempo,intensidad;
    varying float alfa;
    void main(){
     vec3 caja=vec3(30.,20.,30.);
     vec3 viento=vec3(1.5,-12.-4.*position.x,.75);
     vec3 d=mod(position*caja+tiempo*viento-cameraPosition+.5*caja,caja)-.5*caja;
     float r=length(d);
     alfa=(.12+.23*intensidad)*smoothstep(.7,2.,r)*(1.-smoothstep(7.,13.,r))*(1.-.8*punta);
     d+=viento*punta*(.009+.013*intensidad);
     gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*d,1.);
    }`,
   fragmentShader:`
    uniform float nivel;
    varying float alfa;
    void main(){gl_FragColor=vec4(vec3(.72,.84,1.)*nivel,alfa);}`
  })
  gotas=new T.LineSegments(geo,mat)
  gotas.frustumCulled=false
  gotas.renderOrder=2
  scene.add(gotas)
 }
 return (dt,cubierto,claridad)=>{
  const activa=clima.value>0&&!cubierto
  if(!gotas&&activa)montar()
  if(!gotas)return
  gotas.visible=activa
  if(!activa)return
  tiempo.value+=dt
  nivel.value=.19+.96*claridad
  gotas.geometry.setDrawRange(0,2*Math.round(n*clima.value))
 }
}
