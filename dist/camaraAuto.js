const {sin,cos,exp,max,min}=Math
const PASO=.2,MARGEN=.55,CERCA=.6,RADIO=.12,HOLGURA=.9,ALTURA_BAJO_TOLDOS=2.3

export function crearCamaraAuto(bloquea){
 let alcance=Infinity,encierro=0
 // Último punto libre del brazo, desde el carro hacia atrás.
 function libre(x,z,a,largo){
  const u=sin(a),v=cos(a)
  for(let r=CERCA;r<largo;r+=PASO)if(bloquea(x-r*u,z+r*v,RADIO))return max(CERCA,r-MARGEN)
  return largo
 }
 // Se acerca de inmediato para no entrar en la pared y se aleja despacio.
 function distancia(dt,x,z,a,largo){
  const meta=libre(x,z,a,largo)
  alcance=meta<alcance?meta:alcance+(meta-alcance)*(1-exp(-4*dt))
  return min(alcance,largo)
 }
 // Junto a una fachada baja por debajo de toldos y balcones.
 function alto(dt,x,z,y){
  encierro+=((bloquea(x,z,HOLGURA)?1:0)-encierro)*(1-exp(-6*dt))
  return y+(min(y,ALTURA_BAJO_TOLDOS)-y)*encierro
 }
 return {distancia,alto}
}
