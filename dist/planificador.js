import {R} from './nivelGrafico.js'
// Un solo presupuesto por cuadro para el trabajo que puede esperar (construir
// cuadras, preparar el espejo, subir atributos). Conoce el refresco real de la
// pantalla y lo que ya gastó el cuadro, de modo que la suma de todas las colas
// no pase de ~6 ms de hilo a 120 Hz ni de ~10 ms a 60 Hz. El dibujo y la
// simulación no se recortan: el planificador sólo reparte lo que sobra.
const reloj=()=>performance.now()
const hz=Number(new URLSearchParams(globalThis.location?.search||'').get('hz'))||0
// El intervalo más corto entre cuadros de los últimos ~2 s: el refresco de la
// pantalla aunque el juego pierda cuadros (perderlos no debe dar más tiempo).
const ventana=new Float32Array(128)
let indice=0,previo=0,intervalo=1000/60,inicio=0,diferido=0,fijo=5,activo=false,n=0

export const plan={
 // Al empezar el cuadro del juego, con la marca de requestAnimationFrame.
 empezar(t){
  const d=t-previo;previo=t
  if(d>2.5&&d<100){
   ventana[indice++&127]=d
   if(!(indice&15)){
    let m=Infinity
    for(let i=0;i<Math.min(indice,128);i++)m=Math.min(m,ventana[i])
    // Cuantizar al refresco típico: 120, 90, 75 o 60 Hz.
    intervalo=m<9.6?1000/120:m<12?1000/90:m<14.5?1000/75:1000/60
   }
  }
  inicio=reloj();diferido=0;activo=true;n++
 },
 // Al terminar el cuadro: lo que costó sin el trabajo diferido.
 terminar(){
  if(!activo)return
  activo=false
  const f=reloj()-inicio-diferido
  // Subir rápido y bajar despacio: un cuadro caro anuncia otros parecidos.
  fijo+=(f-fijo)*(f>fijo?.3:.04)
 },
 // Desde el aire hay que armar unas dos cuadras por segundo: juego.js lo avisa.
 vuelo:false,
 // Metros de más para puentes, deprimidos y canales. A pie los tapan las fachadas; desde el aire, donde
 // la cuadra ya llegó y la obra no, por el hueco del suelo se veía el cielo.
 get lejos(){return Math.max(plan.vuelo?690:0,R.cargar-530)},
 // ms de hilo que puede ocupar el cuadro completo.
 get objetivo(){
  const ms=hz?1000/hz:intervalo
  return Math.min(10,Math.max(6,.72*ms))
 },
 get intervalo(){return hz?1000/hz:intervalo},
 // Lo que queda para el trabajo diferible en este cuadro.
 // Fuera de un cuadro del juego (carga, viaje, pruebas) no se acumula gasto:
 // antes `diferido` crecía sin límite y dejaba todas las colas en su mínimo.
 libre(){return plan.objetivo-fijo-(activo?diferido:0)},
 // Turno para una cola: entre `minimo` (avance garantizado) y `maximo`.
 turno(maximo,minimo=0){return Math.max(minimo,Math.min(maximo,plan.libre()))},
 gastar(ms){if(activo)diferido+=ms},
 // Mide y descuenta el trabajo de una función diferible.
 medir(fn){const t=reloj();try{return fn()}finally{if(activo)diferido+=reloj()-t}},
 get fijo(){return fijo},
 // Dentro de un cuadro del juego (no en la carga ni en un viaje) y cuál.
 get activo(){return activo},
 // El juego está corriendo cuadros (no en la carga, una pausa ni un viaje).
 get enJuego(){return reloj()-inicio<100},
 get cuadro(){return n}
}
