// El campo periódico se desplaza en metros del mapa. Proyectar desde la
// cámara o desde un punto de la calle hacia el sol da las mismas UV.
const altura=380, periodo=1820
const campo=`
 uniform sampler2D campoNubes;
 uniform vec4 derivaNubes;
 const float baseNubes=${altura}.;
 const float escalaNubes=1./${periodo}.;
`
const sombra=campo+`
 float pasoSolar(vec3 p){
  vec2 uv=p.xz*escalaNubes+derivaNubes.xy+(baseNubes-p.y)*derivaNubes.zw;
  float densidad=textureLod(campoNubes,uv,0.).r;
  return 1.-.34*smoothstep(.475,.925,densidad);
 }
`
// Sólo se sombrea el cielo visible, después de los opacos. El color y el
// disco solar del cubo permanecen fijos detrás de la capa de cúmulos bajos.
const fondo=campo+`
 uniform samplerCube lejano;
 uniform vec3 sol;
 uniform float tarde,escalaFondo;
 varying vec3 rumbo;
 void main(){
  vec3 r=normalize(rumbo);
  vec3 foto=textureCube(lejano,r).rgb;
  vec2 uv=(cameraPosition.xz+r.xz*((baseNubes-cameraPosition.y)/max(.08,r.y)))*escalaNubes+derivaNubes.xy;
  // Giros enteros para mantener continuidad al completar cada periodo.
  float masa=textureLod(campoNubes,uv,0.).r;
 #ifdef NUBES_LIGERAS
  vec2 medio=texture2D(campoNubes,mat2(10.,-7.,7.,10.)*uv).rg-.5;
  float detalle=.355*medio.x;
 #else
  vec2 medio=textureLod(campoNubes,mat2(3.,2.,-2.,3.)*uv,0.).gb-.5;
  float fino=texture2D(campoNubes,mat2(10.,-7.,7.,10.)*uv).r-.5;
  float borde=texture2D(campoNubes,mat2(27.,31.,-31.,27.)*uv).g-.5;
  float detalle=.36*medio.x+.21*fino+.115*borde;
 #endif
  // Cerca del disco la masa predomina sobre el detalle filtrado, igual
  // que en la penumbra de calle. La fotosfera no cambia de dirección.
  float angulo=clamp(dot(sol,r),0.,1.);
  float halo=1./(1.+45.*(1.-angulo));
  float vapor=masa+detalle*(1.-.42*halo);
  float banco=smoothstep(.53,.905,vapor)*smoothstep(.08,.31,r.y);
  float luz=1.-smoothstep(.65,1.17,vapor+.16*medio.y);
  vec3 gris=mix(vec3(.206,.245,.322),vec3(.102,.098,.129),tarde);
  vec3 blanco=mix(vec3(.81,.84,.87),vec3(.93,.61,.34),tarde);
  vec3 nube=mix(gris,blanco,luz*(.54+.46*angulo))*escalaFondo;
  gl_FragColor=vec4(mix(foto,nube,banco*(.81-.45*halo)),1.);
 }
`

export function prepararNubes(T,textura,ruido,solar,ligero=false){
 const deriva=new T.Vector4()
 const u={campoNubes:{value:ruido},derivaNubes:{value:deriva}}
 const material=new T.ShaderMaterial({
  uniforms:{...u,...solar,lejano:{value:textura}},side:T.BackSide,depthWrite:false,
  vertexShader:`varying vec3 rumbo;
  void main(){
   rumbo=position;
   gl_Position=(projectionMatrix*vec4(mat3(viewMatrix)*position,1.)).xyww;
   // El fondo es 1 en la profundidad corriente y 0 en la invertida (profundidad.js).
   if(projectionMatrix[2][2]>-.5)gl_Position.z=0.;
  }`,
  fragmentShader:(ligero?'#define NUBES_LIGERAS\n':'')+fondo
 })
 const cielo=new T.Mesh(new T.BoxGeometry(2,2,2),material)
 cielo.frustumCulled=false
 cielo.renderOrder=10000
 let ultimo
 function avanzar(ms){
  // El reloj avanza sólo al dibujar. Una pausa larga no adelanta el viento.
  const dt=ultimo===undefined?0:Math.min(100,Math.max(0,ms-ultimo))*.001
  ultimo=ms
  const sol=solar.sol.value
  // Viento hacia el occidente, en m/s. Conservar la fase acotada en GPU.
  deriva.set((deriva.x+7.1*dt/periodo)%1,(deriva.y-3.4*dt/periodo)%1,
   sol.x/(Math.max(.01,sol.y)*periodo),sol.z/(Math.max(.01,sol.y)*periodo))
 }
 function instalar(shader){
  Object.assign(shader.uniforms,u)
  shader.fragmentShader=sombra+shader.fragmentShader.replace('directLight.color*=solCalle;',
   'directLight.color*=solCalle*pasoSolar(vW);')
 }
 return {cielo,avanzar,instalar}
}
