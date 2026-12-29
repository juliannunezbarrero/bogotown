// Cúmulos con volumen. Se integran a baja frecuencia en un mapa hemisférico
// (octaedro) por baldosas, una por cuadro, y el cielo visible sólo lee dos
// mapas ya terminados y los funde. Cada mapa recuerda desde dónde y con qué
// viento se calculó: al leerlo se corrige el avance del viento y de la
// cámara, así las nubes se desplazan de forma continua entre renovaciones.
//
// El canal rojo de campoNubes decide dónde hay nube en metros del mapa. La
// sombra sobre la ciudad lee ese mismo campo, sin otro muestreador.
const base=1020,espesor=560,periodo=4600,umbral=.58
const campo=`
 uniform sampler2D campoNubes;
 uniform vec4 derivaNubes;
 const float baseNubes=${base}.;
 const float escalaNubes=1./${periodo}.;
`
// Compartidos con cerros.js y perfil urbano.
export const uniformesNubes={campoNubes:{value:null},derivaNubes:{value:null}}
export const sombraNubesGLSL=campo+`
 float pasoSolar(vec3 p){
  vec2 uv=p.xz*escalaNubes+derivaNubes.xy+(baseNubes-p.y)*derivaNubes.zw;
  // La segunda lectura, tres veces más ancha, junta las nubes en bancos.
  float densidad=textureLod(campoNubes,uv,0.).r+.5*(textureLod(campoNubes,uv*(1./3.),0.).g-.5);
  return 1.-.74*smoothstep(${(umbral+.01).toFixed(3)},${(umbral+.15).toFixed(3)},densidad);
 }
`
// Octaedro de medio cielo, con más resolución cerca del horizonte, que es
// donde se mira desde la calle.
const octaedro=`
 vec2 aMapa(vec3 d){
  float s=abs(d.x)+abs(d.z)+d.y;
  vec2 p=d.xz/s;
  float l=abs(p.x)+abs(p.y);
  p*=l>1e-4?(1.-pow(max(0.,1.-l),.7))/l:.7;
  return .5+.5*vec2(p.x+p.y,p.x-p.y);
 }
 vec3 deMapa(vec2 uv){
  uv=uv*2.-1.;
  vec2 p=vec2(uv.x+uv.y,uv.x-uv.y)*.5;
  float l=min(1.,abs(p.x)+abs(p.y));
  float m=1.-pow(1.-l,1./.7);
  p*=l>1e-4?m/l:1./.7;
  return normalize(vec3(p.x,1.-m,p.y));
 }
`
// Celdas de Worley repetibles, con tres octavas. 64³ de un solo canal.
const fragmentoRuido=`
 uniform float capa;
 varying vec2 st;
 vec3 azar(vec3 p,float n){
  p=mod(p,n);
  p=fract(p*vec3(.1031,.1030,.0973)+.137*n);p+=dot(p,p.yxz+33.33);
  return fract((p.xxy+p.yxx)*p.zyx);
 }
 float celdas(vec3 p,float n){
  p*=n;vec3 i=floor(p),f=fract(p);float d=1.;
  for(int z=-1;z<=1;z++)for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){
   vec3 o=vec3(x,y,z),q=o+azar(i+o,n)-f;d=min(d,dot(q,q));
  }
  return 1.-sqrt(d);
 }
 void main(){
  vec3 p=vec3(st,capa);
  gl_FragColor=vec4(celdas(p,4.)*.58+celdas(p,9.)*.28+celdas(p,18.)*.14,0.,0.,1.);
 }`
// El campo de 128² tiene texeles de 44 m: con lectura bilineal las nubes
// salen facetadas. Se amplía una vez con un filtro cúbico y media precisión.
const fragmentoMasa=`
 uniform sampler2D campoNubes;
 varying vec2 st;
 vec4 pesos(float f){float g=1.-f;return vec4(g*g*g,4.-6.*f*f+3.*f*f*f,4.-6.*g*g+3.*g*g*g,f*f*f)/6.;}
 void main(){
  vec2 p=st*128.-.5,i=floor(p),f=p-i;
  vec4 a=pesos(f.x),b=pesos(f.y);
  vec3 c=vec3(0.);
  for(int y=0;y<4;y++)for(int x=0;x<4;x++)c+=a[x]*b[y]*textureLod(campoNubes,(i+vec2(x-1,y-1)+.5)/128.,0.).rgb;
  gl_FragColor=vec4(c,1.);
 }`
const fragmentoMapa=(pasos,luces)=>campo+octaedro+`
 uniform highp sampler3D ruidoNubes;
 uniform highp sampler2D masaNubes;
 uniform vec3 centro,sol;
 uniform vec2 fase;
 uniform float grano;
 varying vec2 st;
 const float techo=baseNubes+${espesor}.;
 // Positivo dentro de la nube. La masa del campo levanta la cúpula: donde
 // hay más, la nube es más alta. La base queda casi plana. rasgo guarda el
 // relieve fino, que después muerde sólo el borde.
 float rasgo=0.,grieta=.5;
 float cuerpo(vec3 p,float detalle){
  float alto=(p.y-baseNubes)*(1./${espesor}.);
  if(alto<0.||alto>1.)return -1.;
  vec2 uv=p.xz*escalaNubes+fase;
  float ancha=textureLod(masaNubes,uv*(1./3.),0.).g;
  float m=clamp((textureLod(masaNubes,uv,0.).r+.5*(ancha-.5)-${umbral})*(1./.32),-1.,1.);
  // Cúpula: sube pronto desde el borde y se aplana hacia el centro.
  m=m>0.?m*(2.-m):m*1.6;
  float f=m-.06-alto*alto*(1.05+1.9*(1.-ancha));
  if(f<-.34||detalle<.5)return f;
  // Enteros por periodo: el viento da la vuelta sin saltos.
  vec3 q=vec3(uv.x*8.,p.y*(8./${periodo}.),uv.y*8.);
  float ancho=textureLod(ruidoNubes,q,0.).r-.60;
  // Fuera de la masa el ruido sólo quita: no deja piedritas sueltas.
  float dentro=smoothstep(-.05,.35,m);
  f+=(ancho>0.?ancho*dentro:ancho)*(.72+.44*smoothstep(0.,.16,alto))-(1.-smoothstep(0.,.16,alto))*(.12-.9*ancho);
  if(detalle>1.5&&f>-.12){
   // Jirones: el ruido fino se lee torcido por el ancho.
   vec3 g=q.zxy*4.+vec3(1.7,-1.1,1.4)*ancho+.31;
   float fino=textureLod(ruidoNubes,g,0.).r;
   float hilo=textureLod(ruidoNubes,g.yzx*3.+.8*fino,0.).r;
   rasgo=fino*.62+hilo*.38;
   grieta=clamp(.5+1.4*(fino-.60)+.9*ancho,0.,1.);
   f+=((fino-.58)*.62+(hilo-.58)*.22)*dentro;
  }else rasgo=.60;
  return f;
 }
 // El borde se deshace a lo largo de unos 60 a 120 m: rampa larga y ruido
 // que resta más cuanto menos densa es la nube.
 float densidad(float f,float alto){
  float d=smoothstep(-.02,.52,f);
  d=clamp((d-(1.-rasgo)*1.25*(1.-d))/(1.-.42*(1.-d)),0.,1.);
  return d*sqrt(d)*(.22+.78*smoothstep(0.,.20,alto));
 }
 float fase1(float mu,float g){float k=1.+g*g-2.*g*mu;return (1.-g*g)/(12.566371*k*sqrt(k));}
 void main(){
  vec3 r=deMapa(st);
  float baja=max(r.y,.018);
  float t=max(0.,(baseNubes-centro.y)/baja),fin=(techo-centro.y)/baja;
  float limite=34000.;
  if(t>limite){gl_FragColor=vec4(0.);return;}
  fin=min(fin,limite+4000.);
  float mu=dot(r,sol);
  // Tres órdenes de dispersión: cada uno penetra más y pierde dirección.
  vec3 fases=vec3(mix(fase1(mu,.82),fase1(mu,-.18),.42),.55*mix(fase1(mu,.50),fase1(mu,-.1),.5),.42*.0796);
  float grueso=max(30.,(fin-t)/60.),T=1.,S=0.,A=0.;
  // Tramado fijo del mapa: rompe las capas sin que el ruido camine.
  vec3 q=fract(gl_FragCoord.xyx*.1031);q+=dot(q,q.yzx+33.33);
  float azar=fract((q.x+q.y)*q.z+grano);
  float lejos=t,fuera=t;
  bool entrando=true;
  t+=grueso*azar;
  for(int i=0;i<${pasos};i++){
   if(t>fin||T<.012)break;
   vec3 p=vec3(centro.x+r.x*t,centro.y+baja*t,centro.z+r.z*t);
   float f=cuerpo(p,t<9000.?2.:1.);
   float fino=max(9.,t*.0038);
   if(f<=-.02){fuera=t;entrando=true;t+=f<-.40?grueso:max(fino,min(grueso,-f*105.));continue;}
   if(entrando){
    // Afinar el borde de entrada: con pasos largos saldría en capas.
    entrando=false;
    float a=fuera,b=t;
    for(int k=0;k<4;k++){float m=.5*(a+b);if(cuerpo(centro+r*vec3(m,m*baja/max(r.y,1e-4),m),2.)>-.02)b=m;else a=m;}
    t=b+fino*(.45+.1*azar);
    p=vec3(centro.x+r.x*t,centro.y+baja*t,centro.z+r.z*t);
    f=max(-.019,cuerpo(p,2.));
   }
   float alto=clamp((p.y-baseNubes)*(1./${espesor}.),0.,1.),d=densidad(f,alto);
   // El tramo hacia el sol cambia con cada paso, no con cada texel: promedia
   // los escalones sin dejar grano.
   float tau=0.,s=0.,hueco=grieta,vario=11.+9.*fract(float(i)*.618);
   if(d<.004){t+=fino;continue;}
   for(int j=0;j<${luces};j++){
    float ds=vario*pow(1.8,float(j));
    vec3 l=p+sol*(s+.5*ds);s+=ds;
    float g=cuerpo(l,j<4?2.:1.);
    if(g>-.02)tau+=densidad(g,1.)*ds;
   }
   tau*=.030;
   // Lo que tapa el cielo por encima: da volumen también a la sombra.
   float techoN=0.;
   float g1=cuerpo(p+vec3(0.,45.,0.),1.),g2=cuerpo(p+vec3(20.,150.,-15.),1.);
   techoN=(densidad(g1,1.)*70.+densidad(g2,1.)*150.)*.034;
   // Dispersión múltiple por octavas (Wrenninge): cada orden atenúa la mitad
   // o menos y se vuelve más parejo. El polvo oscurece los bordes de cara.
   vec4 orden=exp(-tau*vec4(1.,.42,.15,.045));
   float polvo=mix(1.,1.-.62*exp(-(tau+techoN)*1.6-3.*d),clamp(.75-.5*mu,0.,1.));
   float luz=(dot(orden.xyz,fases)+orden.w*.016)*polvo*(.76+.40*hueco);
   float cielo=((.20+.80*exp(-.42*techoN))*(.42+.58*smoothstep(0.,.8,alto))+.10*(1.-alto))*(.74+.42*hueco);
   float sigma=.045*d,queda=exp(-sigma*fino),toma=T*(1.-queda);
   S+=toma*luz;A+=toma*cielo;
   lejos=mix(lejos,t,toma/(1.-T*queda+1e-4));
   T*=queda;t+=fino;
  }
  // Lo que queda por debajo del corte es opaco: el disco no lo cruza.
  float alfa=min(1.,(1.-T)*(1./.985));
  // El aire borra las nubes del horizonte y las lleva al color del cielo.
  float claro=exp(-lejos*(1./15500.))*smoothstep(.012,.075,r.y);
  gl_FragColor=vec4(sqrt(clamp(S*claro*1.6,0.,1.)),A*claro,0.,alfa*claro);
 }`
// Lectura de los mapas. Las dos luces se guardan aparte del color para no
// recalcular al teñir, y premultiplicadas para filtrar sin halos.
// Radio en la esfera de direcciones. Compartido por el cielo, las ventanas
// y el cielo de reserva para mantener el diámetro aparente de 1,20 grados.
export const radioSolar=.0105
const leer=octaedro+`
 uniform sampler2D mapaA,mapaB;
 uniform vec4 marcoA,marcoB;
 uniform float relevo;
 uniform vec3 sol,luzDisco,solNube,cieloNube;
 vec4 mapaNubes(sampler2D mapa,vec4 marco,vec3 r){
  // Punto del rayo a media nube, visto desde donde se calculó el mapa.
  float alto=max(80.,${base+170}.-cameraPosition.y);
  vec3 d=vec3(cameraPosition.xz-marco.xy+r.xz*(alto/max(r.y,.004)),marco.z).xzy;
  return textureLod(mapa,aMapa(normalize(d)),0.);
 }
 // alSol: qué parte del disco deja pasar la nube.
 vec3 conNubes(vec3 fondo,vec3 r,float hay,float cerca,out float alSol){
  alSol=1.;
  if(hay<=0.)return fondo;
  vec4 a=mapaNubes(mapaA,marcoA,r),b=mapaNubes(mapaB,marcoB,r);
  a.r*=a.r;b.r*=b.r;
  // Delante del sol la nube se adelgaza: se ve arder a través de ella.
  vec4 n=mix(a,b,relevo)*hay*mix(.22,1.,smoothstep(.015,.13,cerca));
  // El aire aclara las nubes lejanas pero no las hace transparentes al sol.
  float paso=1.-n.a;
  alSol=paso*paso;
  return fondo*paso+solNube*n.r*(1./1.6)+cieloNube*n.g;
 }
 vec3 cubrir(vec3 fondo,vec3 disco,vec3 r,float hay,float cuerda){
  float alSol;
  vec3 c=conNubes(fondo,r,hay,cuerda,alSol);
  return c+disco*alSol;
 }
`
const fondo=leer+`
 uniform samplerCube lejano;
 varying vec3 rumbo;
 void main(){
  vec3 r=normalize(rumbo);
  vec3 cielo=textureLod(lejano,r,0.).rgb;
  // Con el lente ancho del juego el disco real apenas ocupa cuatro píxeles.
  float cuerda=length(r-sol),ancho=fwidth(cuerda);
  vec3 disco=luzDisco*((1.-smoothstep(${radioSolar}-ancho,${radioSolar}+ancho,cuerda))+.055/(1.+2200.*cuerda*cuerda));
  float alSol;
  vec3 c=conNubes(cielo,r,smoothstep(.004,.02,r.y),cuerda,alSol);
  // Alrededor del sol el cielo no llega a blanco: así el disco se recorta.
  float l=max(c.r,max(c.g,c.b)),junto=1.-smoothstep(.02,.42,cuerda);
  c*=mix(1.,min(1.,.52/max(l,.001)),junto);
  gl_FragColor=vec4(c+disco*alSol,1.);
 }
`
const plano='varying vec2 st;\nvoid main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}'

export function prepararNubes(T,textura,ruido,solar,ligero=false,renderer=null,sinPuerta=(_,f)=>f()){
 const deriva=new T.Vector4()
 uniformesNubes.campoNubes.value=ruido;uniformesNubes.derivaNubes.value=deriva
 const u={campoNubes:uniformesNubes.campoNubes,derivaNubes:uniformesNubes.derivaNubes}
 const lado=ligero?512:1280,columnas=8,filas=ligero?32:16,total=columnas*filas
 const mapas=renderer?[0,1,2].map(i=>{
  const rt=new T.WebGLRenderTarget(lado,lado,{type:T.UnsignedByteType,depthBuffer:false,generateMipmaps:false,minFilter:T.LinearFilter,magFilter:T.LinearFilter})
  rt.texture.name='Nubes '+i
  return {rt,marco:new T.Vector4(),viento:new T.Vector2()}
 }):[]
 const uniformes={mapaA:{value:null},mapaB:{value:null},marcoA:{value:new T.Vector4()},marcoB:{value:new T.Vector4()},relevo:{value:1},
  sol:solar.sol,luzDisco:{value:new T.Vector3()},solNube:{value:new T.Vector3()},cieloNube:{value:new T.Vector3()}}
 const material=new T.ShaderMaterial({
  uniforms:{...u,...uniformes,lejano:{value:textura}},side:T.BackSide,depthWrite:false,
  vertexShader:`varying vec3 rumbo;
  void main(){
   rumbo=position;
   gl_Position=(projectionMatrix*vec4(mat3(viewMatrix)*position,1.)).xyww;
   // El fondo es 1 en la profundidad corriente y 0 en la invertida (profundidad.js).
   if(projectionMatrix[2][2]>-.5)gl_Position.z=0.;
  }`,fragmentShader:fondo})
 const cielo=new T.Mesh(new T.BoxGeometry(2,2,2),material)
 cielo.frustumCulled=false
 cielo.renderOrder=10000
 const camara={x:0,y:2,z:300}
 cielo.onBeforeRender=(_,__,c)=>{const e=c.matrixWorld.elements;camara.x=e[12];camara.y=e[13];camara.z=e[14]}
 // Viento acumulado en metros, sin acotar; la fase acotada va a la GPU.
 const viento=new T.Vector2()
 // Fase inicial con sol sobre Chicó y El Virrey a casi todas las horas.
 const inicio=new T.Vector2(1.62,2.38)
 let ultimo,turno=0,baldosa=0,vuelta=0,pintor=null
 const antes=new T.Vector2(NaN,NaN)
 // La masa y las 64 capas de ruido dependen de la textura, no de la hora
 // ni de la cámara. Se pierden con el contexto, como los demás destinos.
 let versionRuido=-1
 renderer?.domElement?.addEventListener?.('webglcontextlost',()=>{versionRuido=-1})
 function fijarDeriva(){
  const s=solar.sol.value
  deriva.set((inicio.x+viento.x/periodo)%3,(inicio.y+viento.y/periodo)%3,s.x/(Math.max(.01,s.y)*periodo),s.z/(Math.max(.01,s.y)*periodo))
 }
 function preparar(){
  const escena=new T.Scene(),ojo=new T.OrthographicCamera(-1,1,1,-1,0,2),geo=new T.PlaneGeometry(2,2)
  escena.matrixAutoUpdate=ojo.matrixAutoUpdate=false
  const bruto=new T.ShaderMaterial({vertexShader:plano,fragmentShader:fragmentoRuido,uniforms:{capa:{value:0}},depthTest:false,depthWrite:false})
  const n=64,volumen=new T.WebGL3DRenderTarget(n,n,n,{format:T.RedFormat,type:T.UnsignedByteType,depthBuffer:false,generateMipmaps:false})
  Object.assign(volumen.texture,{minFilter:T.LinearFilter,magFilter:T.LinearFilter,wrapS:T.RepeatWrapping,wrapT:T.RepeatWrapping,wrapR:T.RepeatWrapping,name:'Relieve de nubes'})
  const masa=new T.WebGLRenderTarget(512,512,{format:T.RGBAFormat,type:T.HalfFloatType,depthBuffer:false,generateMipmaps:false,
   minFilter:T.LinearFilter,magFilter:T.LinearFilter,wrapS:T.RepeatWrapping,wrapT:T.RepeatWrapping})
  masa.texture.name='Masa de nubes'
  const ampliar=new T.ShaderMaterial({vertexShader:plano,fragmentShader:fragmentoMasa,uniforms:{campoNubes:u.campoNubes},depthTest:false,depthWrite:false})
  const mapa=new T.ShaderMaterial({vertexShader:plano,fragmentShader:fragmentoMapa(ligero?64:150,ligero?4:7),depthTest:false,depthWrite:false,
   uniforms:{...u,ruidoNubes:{value:volumen.texture},masaNubes:{value:masa.texture},sol:solar.sol,centro:{value:new T.Vector3()},fase:{value:new T.Vector2()},grano:{value:0}}})
  const cuadro=new T.Mesh(geo,mapa);cuadro.frustumCulled=false
  escena.add(cuadro)
  function dibujar(rt,capa,m){
   cuadro.material=m
   renderer.setRenderTarget(rt,capa)
   renderer.render(escena,ojo)
  }
  function hornearRuido(){
   dibujar(masa,0,ampliar)
   for(let i=0;i<n;i++){bruto.uniforms.capa.value=(i+.5)/n;dibujar(volumen,i,bruto)}
  }
  return {mapa,dibujar,hornearRuido}
 }
 // Los tres mapas se turnan: A sale, B entra y C se está calculando.
 function empezar(m){
  const c=pintor.mapa.uniforms
  m.marco.set(camara.x,camara.z,base+170-camara.y,0);m.viento.copy(viento)
  c.centro.value.set(camara.x,camara.y,camara.z)
  c.fase.value.set((inicio.x+viento.x/periodo)%3,(inicio.y+viento.y/periodo)%3)
  c.grano.value=.5*(vuelta++%2)
 }
 function pintar(m,desde,hasta){
  const rt=m.rt,previo=renderer.getRenderTarget(),cara=renderer.getActiveCubeFace(),nivel=renderer.getActiveMipmapLevel(),limpiar=renderer.autoClear
  renderer.autoClear=false
  try{
   if(desde===0&&hasta===total){
    // Un mapa entero le cuesta 1 s a un Adreno 610, y su controlador reinicia la tarjeta si un solo envío pasa de 2 s:
    // los dos de rehacer() la dejaban sin gráficos al cargar. En franjas, cada una en su envío, salen los mismos píxeles.
    const franjas=16,gl=renderer.getContext()
    rt.scissorTest=true
    for(let i=0;i<franjas;i++){
     rt.scissor.set(0,i*lado/franjas,lado,lado/franjas)
     pintor.dibujar(rt,0,pintor.mapa)
     gl.flush()
    }
   }else for(let i=desde;i<hasta;i++){
    rt.scissorTest=true
    rt.scissor.set(i%columnas*lado/columnas,Math.floor(i/columnas)*lado/filas,lado/columnas,lado/filas)
    pintor.dibujar(rt,0,pintor.mapa)
   }
  }finally{renderer.autoClear=limpiar;renderer.setRenderTarget(previo,cara,nivel)}
 }
 function publicar(){
  const [a,b]=mapas
  uniformes.mapaA.value=a.rt.texture;uniformes.mapaB.value=b.rt.texture
  for(const [m,k] of [[a,'marcoA'],[b,'marcoB']]){
   // Centro del mapa, llevado por el viento desde que se calculó.
   uniformes[k].value.set(m.marco.x-(viento.x-m.viento.x),m.marco.y-(viento.y-m.viento.y),m.marco.z,0)
  }
  uniformes.relevo.value=baldosa/total
 }
 function rehacer(){
  if(!renderer)return
  fijarDeriva()
  sinPuerta(renderer,()=>{
   if(!pintor)pintor=preparar()
   if(versionRuido!==ruido.version){
    const previo=renderer.getRenderTarget(),cara=renderer.getActiveCubeFace(),nivel=renderer.getActiveMipmapLevel()
    try{
     pintor.hornearRuido()
     versionRuido=ruido.version
    }finally{renderer.setRenderTarget(previo,cara,nivel)}
   }
   for(const m of [mapas[0],mapas[1]]){empezar(m);pintar(m,0,total)}
   empezar(mapas[2])
  })
  baldosa=0
  publicar()
 }
 function avanzar(ms){
  // El reloj avanza sólo al dibujar. Una pausa larga no adelanta el viento.
  const dt=ultimo===undefined?0:Math.min(100,Math.max(0,ms-ultimo))*.001
  ultimo=ms
  // Viento hacia el occidente, en m/s.
  viento.x+=7.1*dt;viento.y-=3.4*dt
  fijarDeriva()
  if(!pintor)return
  // Un viaje cambia de cielo: calcularlo de una vez. Ir rápido no lo es: a
  // 100 km/h con el juego a 30 cuadros el mapa quedaba a más de 420 m y se
  // rehacía entero en un cuadro cada pocos segundos.
  const m=mapas[1].marco,atraso=Math.hypot(camara.x-m.x,camara.z-m.y)
  const paso=Math.hypot(camara.x-antes.x,camara.z-antes.y)
  antes.set(camara.x,camara.z)
  if(!(paso<=90)&&atraso>420||atraso>1200){rehacer();return}
  // Una baldosa cada dos cuadros: el mapa entero se renueva en unos 4 s y el
  // relevo es gradual. En el cuadro libre cielo.js atiende los vidrios.
  if(turno++&1){publicar();return}
  const siguiente=Math.min(total,baldosa+(atraso>240?2:1))
  sinPuerta(renderer,()=>pintar(mapas[2],baldosa,siguiente))
  baldosa=siguiente
  if(baldosa===total){mapas.push(mapas.shift());baldosa=0;empezar(mapas[2])}
  publicar()
 }
 // alumbra: 1 con el sol afuera, 0 de noche. Queda el resplandor de la ciudad.
 function iluminar(luz,alumbra=1){
  const c=new T.Vector3(...luz.colorSol)
  uniformes.luzDisco.value.copy(c).multiplyScalar(24*alumbra*(1-(luz.lluvia??0))/Math.max(c.x,c.y,c.z))
  uniformes.solNube.value.copy(c).lerp(new T.Vector3(1,1,1),.22).multiplyScalar(luz.sol*2.7*alumbra)
  uniformes.cieloNube.value.fromArray(luz.colorCielo).multiplyScalar(luz.cielo*(.60-.28*(luz.lluvia??0))).add(new T.Vector3(...luz.colorSol).multiplyScalar(luz.sol*.012)).multiplyScalar(.07+.93*alumbra)
 }
 function instalar(shader){
  Object.assign(shader.uniforms,u)
  shader.fragmentShader=sombraNubesGLSL+shader.fragmentShader.replace('directLight.color*=solCalle;',
   'directLight.color*=solCalle>0.?solCalle*pasoSolar(vW):0.;')
 }
 // Las capturas de una vez se hacen con la cámara en el origen.
 const fijo={value:new T.Vector3()}
 return {cielo,avanzar,instalar,iluminar,rehacer(){fijo.value.set(camara.x,camara.y,camara.z);rehacer()},
  mirarDesde(){fijo.value.set(camara.x,camara.y,camara.z)},
  uniformes:{...uniformes,ojoFijo:fijo},cubrirGLSL:'uniform vec3 ojoFijo;\n'+leer.replaceAll('cameraPosition','ojoFijo')}
}
