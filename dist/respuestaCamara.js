// Compensación en pasos de exposición. El encuadre y el sol son continuos
// aunque se oculte el disco tras hojas, sin muestrear ni leer el framebuffer.
export function fotometro(){
 let anterior,ev
 return function medir(hora,inclinacion,frente,ms){
  const sol=Math.max(0,Math.min(1,(frente-.52)/.48))
  const objetivo=Math.log2(1.12+.36*hora)-.17*sol*sol-.16*inclinacion
  const dt=ms-anterior
  anterior=ms
  // Al salir de la pausa no arrastrar el valor de otra vista. El iris
  // cierra algo más deprisa de lo que abre al volver a mirar a la calle.
  if(!(dt>=0&&dt<1000))ev=objetivo
  else ev+=(objetivo-ev)*(1-Math.exp(-dt/(objetivo<ev?230:410)))
  return 2**ev
 }
}

// Curva racional en RGB lineal, con pie y contraste de cine: equivale a elevar
// a 1,32 alrededor del gris medio antes del hombro, sin pagar una potencia. El mismo ajuste de grises se usa para
// acotar el histórico. Una mezcla de canales antes de comprimir atenúa
// dominantes extremas del sol y el cristal. Recuperar después el croma
// de los medios tonos mantiene los verdes y el rojo de las señales.
export const respuestaCamara=`
 uniform float exposicion;
 vec3 graded(vec3 c){
  c=clamp(c,0.,32.);
  return c*(c+.0250)/(c*(1.0186*c+.1615)+.0604);
 }
 vec3 revelar(vec3 c){
  float l=dot(c,luma);
  c=graded(mix(vec3(l),c,.94)*exposicion);
  // El refuerzo se anula en los extremos para evitar recortar primarios.
  c+=.68*c*(1.-c)*(c-dot(c,luma));
  c*=mix(vec3(.970,.994,1.018),vec3(1.020,1.006,.952),smoothstep(.06,.87,l));
  return c+vec3(.0021,.0025,.0034);
 }`
