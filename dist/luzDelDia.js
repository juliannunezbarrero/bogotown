import {R} from './nivelGrafico.js'
// Una sola tabla para el sol, el cielo que rellena las sombras y la bruma.
// render.js la aplica; ningún otro módulo decide intensidades. Unidades
// lineales de escena, antes de la exposición. `tarde` va de 0 al mediodía
// a 1 a las 5 p. m., el mismo valor que leen los materiales.
const mezclar=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t)
// Aguacero: 0 despejado y 1 lloviendo (lluvia.js). ?clima=lluvia empieza así.
export const clima={lluvia:new URLSearchParams(globalThis.location?.search).get('clima')==='lluvia'?1:0}
// Encapotado, el sol casi no llega y el cielo alumbra parejo y gris: se borran las sombras duras y lo lejano se cierra.
function encapotar(luz,k){
 const gris=[.74,.8,.86],noche=1-luz.claridad
 return {...luz,lluvia:k,sol:luz.sol*(1-.93*k),colorSol:mezclar(luz.colorSol,gris,k),
  cielo:luz.cielo*(1+.7*k),colorCielo:mezclar(luz.colorCielo,gris,.85*k),colorSuelo:mezclar(luz.colorSuelo,[.3,.31,.32],.7*k),
  bruma:mezclar(luz.bruma,gris.map(v=>v*(.62-.5*noche)),k),densidad:luz.densidad*(1+2.4*k)}
}
const hex=n=>[n>>16&255,n>>8&255,n&255].map(c=>{c/=255;return c<.04045?c/12.92:((c+.055)/1.055)**2.4})

// El sol cruza el horizonte a las 6 y las 18. La claridad residual cae
// durante la media hora siguiente. Mantener la misma luz de día por defecto.
export function luzDelDia(tarde,alturaSol=1){
 const t=Math.min(1,Math.max(0,-alturaSol/.12)),noche=t*t*(3-2*t)
 const luz={tarde,claridad:1-noche,
  // Al aire libre el sol alumbra unas 6 a 8 veces más que el cielo.
  sol:8.84-2.64*tarde,
  colorSol:mezclar(hex(0xffefd9),hex(0xffa760),tarde),
  cielo:(1.24-.24*tarde)*(1-.48*noche),
  colorCielo:mezclar(hex(0xc9e2ff),hex(0xb6cdf6),tarde),
  colorSuelo:mezclar(hex(0xb8a38d),hex(0xa07b6b),tarde),
  bruma:mezclar(mezclar(hex(0xc4d2dc),hex(0xb09da4),tarde),hex(0x313e55),noche),
  densidad:.000171+.000064*tarde}
 return clima.lluvia?encapotar(luz,clima.lluvia):luz
}

// La misma luz para todo lo que se ve en un vidrio: espejos de fachada, cubo en
// vivo y rayos. Radiancia que devuelve un blanco mate (ya dividida entre pi).
// Son uniforms compartidos por referencia; render.js los pone al cambiar la hora.
export const luzReflejo={solRef:{value:[0,0,0]},cieloRef:{value:[0,0,0]},sueloRef:{value:[0,0,0]},
 // Los destinos de 8 bits recortan en 1; los rayos recortan igual.
 topeRef:{value:1}}
// Reflejo sereno de las fachadas (optica.js): desde dónde empieza y termina de
// reemplazar al espejo cercano, en metros; cuánto lo adelanta la marcha; y qué parte de la
// luz devuelve el vidrio. En el celular el espejo se acaba antes (reflejos.js). ?vidrio=0.5 la baja más en toda
// la ciudad; ?reflejo=vivo vuelve al anterior, para comparar.
const opciones=new URLSearchParams(globalThis.location?.search)
export const sereno={value:opciones.get('reflejo')==='vivo'?[1e6,2e6,0,1]:[R.exacto,R.exacto*1.8,1,Math.min(1,Math.max(.05,Number(opciones.get('vidrio'))||.78))]}
export function iluminarReflejos(luz){
 const k=1/Math.PI,sol=luz.colorSol.map(v=>v*luz.sol*k)
 luzReflejo.solRef.value=sol
 // El rebote de la calle al sol levanta las sombras un 3 % de la luz directa.
 luzReflejo.cieloRef.value=luz.colorCielo.map((v,i)=>v*luz.cielo*k+.03*sol[i])
 luzReflejo.sueloRef.value=luz.colorSuelo.map((v,i)=>v*luz.cielo*k+.03*sol[i])
}
iluminarReflejos(luzDelDia(0))
