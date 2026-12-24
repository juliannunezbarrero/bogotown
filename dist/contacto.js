export function contactoGLSL(mobile){
 const muestras=mobile?5:9
 return `
 float sombra(vec3 v,vec3 n,float r){
  float d2=dot(v,v);
  // Los cambios bruscos de profundidad no deben teñir el fondo.
  float peso=max(0.,1.-d2*r);
  return max(0.,dot(n,v)*inversesqrt(d2+.000028)-.071)*peso*peso;
 }
 float oclusionBruta(vec3 p,float phase,out vec2 curvatura){
  vec3 hu=view(st+vec2(stepUV.x,0.))-p,hd=p-view(st-vec2(stepUV.x,0.));
  vec3 vu=view(st+vec2(0.,stepUV.y))-p,vd=p-view(st-vec2(0.,stepUV.y));
  bool up=abs(vu.z)<abs(vd.z),right=abs(hu.z)<abs(hd.z);
  // Una rampa cambia de cota pero conserva la pendiente. Medir el
  // cambio de pendiente en cada eje para no cruzar siluetas o bordillos.
  curvatura=abs(vec2(hu.z-hd.z,vu.z-vd.z));
  vec3 normal=cross(up?vu:vd,right?hu:hd);
  vec3 n=normal*inversesqrt(max(1.e-26,dot(normal,normal)));
  // Con las dos muestras libres de la normal detectamos las uniones cortas.
  float contacto=sombra(up?-vd:vu,n,14.)+sombra(right?-hd:hu,n,14.);
  float o=0.;
  // El hash de film avanza unas .556 y .309 vueltas por píxel. Hacer
  // que los vecinos de cada bloque exploren direcciones complementarias.
  phase=fract(phase+dot(mod(gl_FragCoord.xy,2.),vec2(-.055,.44)));
  vec2 rot=vec2(cos(phase*6.28),sin(phase*6.28));
  float px=2.*frustum.y*stepUV.y*p.z;
  // Las primeras muestras resuelven ranuras y suelas. Las últimas cubren
  // el encuentro de un muro con el andén, sin añadir lecturas de profundidad.
  float radio=clamp(1.16/px,2.,68.);
  for(int i=0;i<${muestras};i++){
   float k=(float(i)+.55)/${muestras}.;
   // La posición reconstruida se centra en el texel de profundidad muestreado.
   vec2 duv=floor(.5+rot*(1.15+radio*k*k))*stepUV;
   vec2 tc=clamp(st+duv,stepUV*.5,1.-stepUV*.5);
   o+=sombra(view(tc)-p,n,.365);
   rot=mat2(-.7374,.67549,-.67549,-.7374)*rot;
  }
  float sombraTotal=o*(3.4/${muestras}.)+contacto*.295;
  return min(.74,sombraTotal);
 }
 float occlusion(vec3 p,float phase){
  vec2 curvatura=vec2(0.);
  float a=0.;
  if(p.z<58.)a=oclusionBruta(p,phase,curvatura);

  vec2 peso=clamp(1.5-curvatura*(270./p.z),0.,1.);
  // Alternar el signo convierte la diferencia entre fragmentos en la
  // suma de sus oclusiones. Restar dos veces el centro deja vecino-centro
  // independientemente de la orientación del eje Y. Las derivadas deben
  // evaluarse fuera de la rama de distancia. Sólo se filtra la sombra.
  float tablero=a*(1.-2.*mod(gl_FragCoord.x+gl_FragCoord.y,2.));
  vec2 delta=abs(vec2(dFdx(tablero),dFdy(tablero)))-2.*a;
  a=clamp(a+.295*dot(delta,peso),0.,.74);
  return 1.-a*(1.-smoothstep(30.,58.,p.z));
 }
`
}

// Sombra de contacto de los carros: lo que la carrocería le tapa al cielo. Al sol basta la mancha
// angosta, porque manda la sombra dura. Bajo un puente, en un túnel o a la sombra de un edificio
// el mapa del sol ya no dibuja nada y ésta es la única: ahí se ensancha y se oscurece.
// Va pegada a cada carro, así que no depende del alcance del mapa de actores (sombras.js).
const tipo=[2.92,5.93],ensanche=[1.61,1.25]
export function planoContacto(T){
 const g=new T.PlaneGeometry(tipo[0]*ensanche[0],tipo[1]*ensanche[1]),uv=g.attributes.uv
 // La mancha original conserva su tamaño en el centro del plano.
 for(let i=0;i<uv.count;i++)uv.setXY(i,.5+(uv.getX(i)-.5)*ensanche[0],.5+(uv.getY(i)-.5)*ensanche[1])
 return g
}
export function sombraContacto(T,mapa){
 const m=new T.ShadowMaterial({color:0,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1})
 m.userData.contacto=true
 m.customProgramCacheKey=()=>'contactoAuto'
 m.onBeforeCompile=s=>{
  s.uniforms.manchaAuto={value:mapa}
  s.vertexShader='varying vec2 vMancha;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vMancha=uv;')
  // Cuatro lecturas del mapa del sol en lugar de las 17 de getShadowMask: sólo decide la fuerza.
  s.fragmentShader='uniform sampler2D manchaAuto;\nvarying vec2 vMancha;\n'+s.fragmentShader.replace('void main() {',`
  float enSombra(){
   #if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
    vec3 q=vDirectionalShadowCoord[0].xyz/vDirectionalShadowCoord[0].w;
    vec2 b=abs(q.xy*2.-1.);
    float dentro=1.-smoothstep(.84,1.,max(b.x,b.y));
    if(dentro<=0.||q.z>1.)return 0.;
    q.z+=directionalLightShadows[0].shadowBias;
    vec2 e=1.5/directionalLightShadows[0].shadowMapSize;
    float luz=texture2DCompare(directionalShadowMap[0],q.xy+e,q.z)+texture2DCompare(directionalShadowMap[0],q.xy-e,q.z)
     +texture2DCompare(directionalShadowMap[0],q.xy+vec2(e.x,-e.y),q.z)+texture2DCompare(directionalShadowMap[0],q.xy+vec2(-e.x,e.y),q.z);
    return (1.-.25*luz)*dentro;
   #else
    return 0.;
   #endif
  }
  void main() {`).replace('#include <tonemapping_fragment>',`
   // Cielo que tapa un costado de 1,4 m de alto a d metros, y casi todo debajo del piso del carro.
   float d=length(max(abs(vMancha-.5)*vec2(${tipo.map(v=>v.toFixed(2)).join()})-vec2(.93,2.24),vec2(0.)));
   float cielo=(.56*(1.-d/sqrt(d*d+2.))+.32*(1.-smoothstep(0.,.3,d)))*(1.-smoothstep(.5,1.4,d));
   float mancha=texture2D(manchaAuto,vMancha).a;
   gl_FragColor.a=mix(mancha,max(mancha,cielo),enSombra());
   #include <tonemapping_fragment>`)
 }
 return m
}
