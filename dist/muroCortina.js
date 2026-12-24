// Muro cortina dibujado dentro del material de vidrio. Montantes, entrepisos,
// antepechos y la inclinación propia de cada hoja salen de las UV, sin
// geometría: una torre completa cabe en un paño por cara.
// UV: x = 8192 + 1024·estilo + módulos, y = plantas. El color del vértice es
// el de la perfilería. Los demás vidrios nunca pasan de x = 4200.
export const estilos={liso:0,parrilla:1}
export const moduloU=(estilo,u)=>8192+1024*estilo+512+u

// Antes de consultar el entorno: cada hoja queda girada unas milésimas y
// parte la imagen reflejada, como en cualquier fachada real de vidrio.
const cortinaReflejo=`
 bool cortina=vUv.x>8000.;
 vec3 perfilC;
 vec2 mC,wC,fC;
 float hojaC,hojaD,verC,cieloC=0.;
 // Todo va dentro de la condición: las demás ventanas de la ciudad no pagan
 // nada. Un triángulo es entero de muro cortina o no lo es, así que las
 // derivadas siguen definidas.
 if(cortina){
  perfilC=outgoingLight;
  mC=vec2(mod(vUv.x,1024.),vUv.y);wC=max(fwidth(vUv),vec2(.0004));fC=fract(mC);
  vec2 celdaC=floor(mC);
  hojaC=fract(sin(dot(celdaC,vec2(127.1,311.7)))*43758.54);
  hojaD=fract(hojaC*57.31);
  verC=1.-smoothstep(.12,.7,max(wC.x,wC.y));
  vec3 tC=vec3(norm.z,0.,-norm.x);
  vec2 giroC=(vec2(hojaC,hojaD)-.5)*vec2(.008,.007)+(fC-.5)*vec2(.006,.005);
  r=normalize(r+verC*(tC*giroC.x+vec3(0.,giroC.y,0.)));
 }
`
// Los rayos que suben ven el cielo: la búsqueda en la calle, que es la parte
// cara del vidrio, sólo se hace para los que bajan o salen rasantes.
const cortinaEntorno=`
 vec3 env=vec3(0.);
 if(cortina)cieloC=smoothstep(.0,.10,espejo.y);
 if(cieloC<1.)env=reflejarCalle(vW,norm,espejo);
 if(cortina)env=mix(env,moderar(textureLod(cieloCalle,espejo,0.).rgb),cieloC);
`
const cortinaSombra=`
 if(cortina){
  // Integrar sobre la fase local, sin restar valores grandes al ver las
  // juntas de cerca. Limitar la cobertura a la fracción física del píxel.
  #define FRANJA_C(x,a,w) clamp((floor((x)+.5*(w))*(a)+min(fract((x)+.5*(w)),(a))-floor((x)-.5*(w))*(a)-min(fract((x)-.5*(w)),(a)))/(w),0.,1.)
  float rejaC=step(9216.,vUv.x);
  float diaC=1.-.86*timeOfDay;
  float encendida=step(.62,fract(floor(mC.x*.25)*.381966+floor(mC.y)*.73607))*smoothstep(.45,.85,prendidas(timeOfDay))*.34;
  float persianaC=smoothstep(.55,.62,hojaD)*smoothstep(1.-.75*hojaC-.02-.5*wC.y,1.-.75*hojaC+.02+.5*wC.y,fC.y)*verC;
  vec3 fondoC=mix(vec3(.013,.026,.036),vec3(.17,.17,.16),persianaC*mix(.07,.75,rejaC))*diaC;
  fondoC+=encendida*vec3(.62,.44,.24)*(.55+.45*hojaC);
  float capaC=mix(mix(.50,.20,rejaC),.95,pow(1.-clamp(nd,0.,1.),4.));
  vec3 vidrioC=mix(fondoC,env*mix(vec3(.66,.84,.98),vec3(.80,.90,.96),rejaC),capaC);
  if(rejaC<.5){
   // Vidrio continuo: antepecho opaco detrás del cristal y juntas finas.
   vidrioC*=1.-.23*FRANJA_C(fC.y,.24,wC.y);
   vidrioC=mix(vidrioC,perfilC*.75,.62*FRANJA_C(fC.y+.011,.022,wC.y));
   vidrioC*=1.-.55*FRANJA_C(fC.x+.014,.028,wC.x);
   outgoingLight=vidrioC;
  }else{
   // Parrilla de aletas: el antepecho prefabricado, el vidrio retirado y los
   // parteluces, que se cierran unos sobre otros al mirar de lado.
   float antepecho=FRANJA_C(fC.y,.36,wC.y),goteroC=FRANJA_C(fC.y-.36,.05,wC.y);
   float dintelC=FRANJA_C(fC.y+.10,.10,wC.y);
   float vuelo=clamp(.16*abs(along)/max(nd,.12),0.,.62);
   // u crece en sentido contrario a la tangente que mide 'along'.
   bool haciaU=along<0.;
   float aleta=FRANJA_C(fC.x+.05+(haciaU?-vuelo:vuelo),.10,wC.x),costado=FRANJA_C(fC.x+(haciaU?0.:vuelo),vuelo+.001,wC.x);
   vec3 muroC=perfilC*(.62+.10*hojaC*verC);
   vidrioC=mix(vidrioC,vidrioC*.45,dintelC);
   vidrioC=mix(vidrioC,muroC,antepecho);
   vidrioC=mix(vidrioC,perfilC*.95,goteroC);
   vidrioC=mix(vidrioC,perfilC*.44,costado);
   outgoingLight=mix(vidrioC,perfilC,aleta);
  }
 }
`
// El sombreador de vidrio marca con comentarios dónde entra cada parte.
export const conCortina=shader=>shader.replace('//cortina:reflejo',cortinaReflejo).replace('//cortina:entorno',cortinaEntorno).replace('//cortina:sombra',cortinaSombra)
