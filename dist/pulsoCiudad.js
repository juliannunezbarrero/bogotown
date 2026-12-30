// Cuánta gente y cuántos carros hay según la hora. De 6 a. m. a 8 p. m., todos; después la ciudad se va vaciando y en la
// madrugada queda uno de cada siete u ocho. Las estaciones de TransMilenio tienen su propia curva (pasosTM.js).
const HORAS=[
 [0,.16,.24],[1,.12,.18],[4,.12,.18],[5,.45,.5],[6,1,1],[20,1,1],[21,.7,.75],[22,.42,.52],[23,.25,.36],[24,.16,.24]]
// Antes de fijar la hora horaLocal es negativa: se toma el día completo.
export function pulsoDe(h){
 if(!(h>=0&&h<24))return {gente:1,autos:1}
 const i=HORAS.findIndex(f=>h<f[0]),a=HORAS[i-1],b=HORAS[i],t=(h-a[0])/(b[0]-a[0])
 return {gente:a[1]+(b[1]-a[1])*t,autos:a[2]+(b[2]-a[2])*t}
}
// El carro i duerme siempre a las mismas horas, y los que quedan se reparten entre todas las rutas. transito.js y cars.js
// guardan a quien duerme donde nadie lo ve; las ambulancias trabajan toda la noche.
export function dormirAutos(lista,parte){
 let despiertos=0
 for(let i=0;i<lista.length;i++){
  const q=lista[i]
  q.duerme=!q.ambulancia&&i*.6180339887%1>=parte
  if(!q.duerme)despiertos++
 }
 return despiertos
}
