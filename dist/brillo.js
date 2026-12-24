// Respuesta a la luz de los materiales opacos: especular GGX del sol, reflejo
// analítico del cielo, relleno del cielo con dirección y hojas translúcidas.
// Todo sale de uniforms que three ya entrega (sol, hemisferio, bruma): no hay
// texturas ni muestreadores nuevos. La rugosidad es un uniform por material,
// así que los materiales siguen compartiendo programa (claveCodigo).
// ?brilloFisico=0 compila los sombreadores anteriores, para comparar.
// render.js lo apaga también en celulares y en software, que conservan el
// camino anterior, más barato.
export const brillo={activo:new URLSearchParams(globalThis.location?.search).get('brilloFisico')!=='0'}

// [rugosidad, cuánto la cambia el grano del mapa, luminancia media del mapa,
// reflectancia rasante]. La última es el tope de Fresnel: en una superficie
// porosa las microcaras se tapan entre sí y nunca llega a 1. Es lo que evita
// el blanco falso de Blinn-Phong visto de canto.
export const acabados={
 road:[.82,0,1,.24],
 paint:[.60,0,1,.24],
 paving:[.76,.16,.30,.24],
 old:[.80,.14,.24,.20],
 pavers:[.80,.14,.10,.18],
 cement:[.80,.12,.17,.24],
 concretoFoto:[.80,.12,.17,.24],
 travertino:[.55,.10,.17,.34],
 losa93a:[.70,.14,.24,.32],
 adoquin93:[.74,.12,.17,.28],
 adoquinUsaquen:[.74,.12,.17,.28],
 brick:[.84,.10,.06,.20],
 ladrilloFoto:[.84,.10,.06,.20],
 clay:[.84,.10,.09,.20],
 ladrilloVirrey:[.82,.08,.22,.20],
 rojo93:[.78,.10,.17,.22],
 urbano:[.78,0,1,.24],
 solid:[.62,0,1,.30],
 mural15:[.68,0,1,.26],
 banca93:[.58,0,1,.32],
 pielPopular:[.82,0,1,.22],
 perforado15:[.48,0,1,.42],
 trunk:[.90,.08,.12,.16],
 grass:[.80,0,1,.035]
}
const comun=[.78,0,1,.24]

// Las fotos de textura y el color de vértice se multiplican, y varios
// materiales quedaban varias veces más oscuros que el real: concreto 0,06
// (medido al sol va de 0,25 a 0,45), ladrillo 0,03 (0,12 a 0,25). La ganancia
// va en el color del material, que no cambia el programa. La del adoquín además
// le baja el rojo: el de Bogotá es terracota gastado, no naranja.
const ganancias={cement:[3.6,3.6,4.1],brick:[2.7,3.7,4.6],clay:[1.4,1.7,2.0],pavers:[1.7,3.05,3.6]}
export function corregirAlbedo(material,clave){
 if(brillo.activo&&ganancias[clave])material.color.setRGB(...ganancias[clave])
}
// Las copas del atlas reflejaban 0,026 y un follaje real ronda 0,06 a 0,10. Rejas, tierra
// y señales comparten la imagen y conservan su color.
export const hojaClara='if(vMapUv.x<.5||vMapUv.y>.349)diffuseColor.rgb*=vec3(1.95,1.8,1.8);'

const funciones=`
uniform vec4 acabado;
float rugosidadB=.8,rasanteB=.24;
// Smith GGX con la visibilidad aproximada de Hammon: una sola división.
float lobuloB(float nl,float nv,float nh,float rugosidad){
 float a=rugosidad*rugosidad,a2=a*a,d=nh*nh*(a2-1.)+1.;
 return RECIPROCAL_PI*a2/(d*d)*.5/max(1.e-4,mix(2.*nl*nv,nl+nv,a));
}
vec3 especularSol(vec3 l,vec3 v,vec3 n,float nl){
 float nv=max(.03,dot(n,v));
 vec3 h=normalize(l+v);
 float f=1.-clamp(dot(v,h),0.,1.),f2=f*f;
 float f0=min(.02,rasanteB*.09);
 return vec3((f0+(rasanteB-f0)*f2*f2*f)*lobuloB(nl,nv,clamp(dot(n,h),0.,1.),rugosidadB));
}
`
// Color que llega por el rayo reflejado. La bruma es el horizonte y el
// hemisferio, el cenit. Las fachadas tapan el horizonte: la luz precalculada
// dice hacia dónde están y qué luz devuelven; sin ella, un cañón medio.
const reflejoCielo=`
#if NUM_HEMI_LIGHTS > 0 && NUM_DIR_LIGHTS > 0
vec3 cieloB(vec3 r,vec3 sol,vec3 colorSol,float rugosidad){
 float alto=dot(r,viewMatrix[1].xyz),ancho=.06+.42*rugosidad*rugosidad;
 vec3 cenit=hemisphereLights[0].skyColor*RECIPROCAL_PI;
 #ifdef USE_FOG
 vec3 borde=fogColor*.86;
 #else
 vec3 borde=cenit*1.4;
 #endif
 float haciaSol=max(0.,dot(r,sol));haciaSol*=haciaSol;haciaSol*=haciaSol;
 vec3 cielo=mix(borde,cenit*1.15,sqrt(clamp(alto,0.,1.)))+colorSol*(.045*haciaSol);
 vec3 suelo=hemisphereLights[0].groundColor*RECIPROCAL_PI*.8;
 vec3 pared=suelo;
 float tapado=.36;
 #ifdef ENTORNO_GI
  vec2 rumboR=vec2(dot(r,viewMatrix[0].xyz),dot(r,viewMatrix[2].xyz));
  float muro=clamp(entornoGI.z*.62+dot(rumboR,entornoGI.xy)*.85,0.,.94);
  tapado=mix(tapado,muro,entornoGI.w);
  pared=max(pared*.6,reboteGI*.30);
 #endif
 cielo=mix(cielo,pared,tapado*(1.-smoothstep(.05,.45+ancho,alto)));
 return mix(suelo,cielo,smoothstep(-ancho,ancho,alto));
}
#endif
`
// Aproximación analítica de Lazarov y Karis para la integral del BRDF.
const indirecta=`
 #if NUM_HEMI_LIGHTS > 0 && NUM_DIR_LIGHTS > 0
 {
  // De lejos el reflejo no se distingue del color: se funde y deja de calcularse.
  float cercaB=1.-smoothstep(19600.,40000.,dot(geometryPosition,geometryPosition));
  if(cercaB>0.){
  float nvB=max(.0,dot(geometryNormal,geometryViewDir));
  // Mirada de canto, la rugosidad fina deja de verse y la superficie se alisa.
  float rB=rugosidadB*mix(.78,1.,smoothstep(.0,.42,nvB));
  vec4 kB=rB*vec4(-1.,-.0275,-.572,.022)+vec4(1.,.0425,1.04,-.04);
  float aB=min(kB.x*kB.x,exp2(-9.28*nvB))*kB.x+kB.y;
  float fB=min(.02,rasanteB*.09)*(-1.04*aB+kB.z)+min(1.,rasanteB*2.)*max(0.,1.04*aB+kB.w);
  vec3 reflejoB=reflect(-geometryViewDir,geometryNormal);
  reflectedLight.indirectSpecular+=(cercaB*fB)*cieloB(reflejoB,directionalLights[0].direction,directionalLights[0].color,rB);
  }
 }
 #endif
`
// El grano ya leído decide el acabado: juntas, mugre y poros oscuros son más
// ásperos y reflejan menos que la cara expuesta.
// Una ranura, el hueco de una rejilla o un marco negro casi no devuelven cielo.
const hueco=' rasanteB*=.25+.75*min(1.,dot(diffuseColor.rgb,vec3(.2126,.7152,.0722))*22.);\n'
const parejo=' rugosidadB=acabado.x;rasanteB=acabado.w;\n'
const porGrano=parejo+`
 #ifdef USE_MAP
 {
  float granoB=clamp(dot(sampledDiffuseColor.rgb,vec3(.2126,.7152,.0722))/acabado.z,.3,1.7);
  rugosidadB=clamp(rugosidadB-acabado.y*(granoB-1.),.35,.96);
  rasanteB*=.45+.55*min(1.,granoB);
 }
 #endif
`
const hoja=`
 // Hoja translúcida. La luz envuelve el volumen de la copa y, a contraluz, la
 // que atraviesa la lámina sale más verde y amarilla que la reflejada. El mapa
 // de sombras no distingue la propia copa: una parte pasa entre las hojas.
 {
  float contra=max(0.,-dot(geometryViewDir,directLight.direction));
  float envuelta=max(0.,(dot(geometryNormal,directLight.direction)+.4)*.7143);
  reflectedLight.directDiffuse+=max(0.,.9*envuelta*envuelta-dotNL)*directLight.color*BRDF_Lambert(material.diffuseColor);
  vec3 lamina=material.diffuseColor*vec3(1.32,1.25,.45);
  float pasoHoja=.20*(1.-dotNL)+1.05*contra*contra*contra;
  // Más allá del mapa solar la copa no se da sombra a sí misma.
  pasoHoja*=1.-.5*smoothstep(900.,3600.,dot(geometryPosition,geometryPosition));
  reflectedLight.directDiffuse+=pasoHoja*mix(directLight.color,directionalLights[0].color,.12)*RECIPROCAL_PI*lamina;
 }
`
// Dentro de la copa llega menos cielo que en su contorno, y menos abajo que
// arriba. Cada tarjeta grande del atlas pasa por el centro del volumen, así
// que la distancia al centro de su recuadro mide la profundidad en la copa.
const copa=clave=>`
 {
  float cieloCopa=mix(.50,1.12,smoothstep(-.75,.85,dot(normal,viewMatrix[1].xyz)));
  ${clave==='follaje'?`if(vMapUv.x<.5||vMapUv.y>.5){
   vec2 centroCopa=fract(vMapUv*2.)-.5;
   float dentro=1.-smoothstep(.02,.20,dot(centroCopa,centroCopa));
   cieloCopa*=1.-.46*dentro;
   reflectedLight.directDiffuse*=1.-.40*dentro;
  }`:''}
  reflectedLight.indirectDiffuse*=cieloCopa;
 }
`
const cesped=`
 // Césped a contraluz: las puntas transmiten la luz.
 {
  float contra=max(0.,-dot(geometryViewDir,directLight.direction));
  float canto=1.-clamp(dot(geometryNormal,geometryViewDir),0.,1.);
  reflectedLight.directDiffuse+=(1.15*contra*contra*canto*canto)*directLight.color*RECIPROCAL_PI*material.diffuseColor*vec3(1.35,1.15,.45);
 }
`
// Destello del sol en un vidrio: el disco, ensanchado por las ondas del
// cristal, y el velo tenue del polvo. Se multiplica por el sol ya sombreado.
export const destelloGLSL=`
float destelloVidrio(vec3 r,vec3 sol){
 float s=max(0.,dot(r,sol)),v=s*s;v*=v;v*=v;v*=v;v*=v;
 return 3.2*pow(s,1500.)+.05*v;
}
`
const directa=/reflectedLight\.directSpecular \+=[^;]+;/

// Cambia el lóbulo de Phong del material. `tipo`: '', 'hoja' o 'cesped'.
// `rugosidad` es el GLSL que fija rugosidadB y rasanteB antes de la luz.
export function darBrillo(shader,chunks,clave,tipo='',rugosidad){
 const acabado=acabados[clave.split('-')[0]]??comun
 rugosidad??=acabado[1]>0?porGrano:parejo
 if(tipo!=='hoja')shader.uniforms.acabado={value:acabado}
 const lobulo=tipo==='hoja'?hoja:`if(irradiance.r>0.)reflectedLight.directSpecular+=irradiance*especularSol(directLight.direction,geometryViewDir,geometryNormal,dotNL);${tipo==='cesped'?cesped:''}`
 shader.fragmentShader=shader.fragmentShader
  .replace('#include <lights_phong_pars_fragment>',(tipo==='hoja'?'':funciones+reflejoCielo)+chunks.lights_phong_pars_fragment.replace(directa,lobulo))
 if(tipo==='hoja'){
  if(clave!=='briznas')shader.fragmentShader=shader.fragmentShader.replace('#include <aomap_fragment>',copa(clave)+'#include <aomap_fragment>')
 }else shader.fragmentShader=shader.fragmentShader
  .replace('#include <lights_phong_fragment>','#include <lights_phong_fragment>\n'+rugosidad+(tipo==='cesped'?'':hueco))
  .replace('#include <aomap_fragment>',indirecta+'#include <aomap_fragment>')
}

// Asfalto: la brea y las carpetas nuevas brillan; el árido gastado, los
// baches y las fisuras no. tramaVia y campoSuelo ya están calculados.
export const rugosidadAsfalto=`
 rugosidadB=clamp(acabado.x+.05*tramaVia.edad-.10*desgasteAsfalto(campoSuelo)
  -.24*tramaVia.sello-.08*tramaVia.mancha+.05*tramaVia.arreglo+.18*max(tramaVia.bache,tramaVia.fisura),.42,.95);
 rasanteB=acabado.w*(1.-.7*max(tramaVia.bache,tramaVia.fisura))*(1.+.8*tramaVia.sello)
  *(.35+.65*clamp(dot(sampledDiffuseColor.rgb,vec3(.2126,.7152,.0722))*11.,.2,1.6));
`

// El hemisferio de three sólo distingue arriba de abajo. Aquí el cielo tiene
// además un lado: hacia el sol es más claro y cálido, y al otro es más azul y
// tenue. Vale para todos los materiales de la escena, también personas y
// carros, sin luces ni uniforms nuevos y sin cambiar las claves de programa.
export function orientarCielo(chunks){
 const antes=chunks.lights_pars_begin
 const firma=/irradiance = mix\( hemiLight\.groundColor, hemiLight\.skyColor, hemiDiffuseWeight \);/
 if(!firma.test(antes)||antes.includes('ladoCielo'))return false
 chunks.lights_pars_begin=antes.replace(firma,m=>m+`
 #if NUM_DIR_LIGHTS > 0
  vec3 ladoCielo=directionalLights[0].direction;
  float haciaCielo=dot(normal,ladoCielo)-dotNL*dot(ladoCielo,hemiLight.direction);
  irradiance*=mix(vec3(1.),haciaCielo>0.?vec3(1.30,1.20,1.08):vec3(.70,.80,.95),abs(haciaCielo));
  irradiance+=directionalLights[0].color*(.022*max(0.,haciaCielo));
 #endif
 `)
 return true
}
