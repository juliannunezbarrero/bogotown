import {LENTO} from './nivelGrafico.js'
// Trabajar sobre la resolución que de verdad admite la pantalla. El tope
// de píxeles puede ser menor que el DPR incluso en un monitor de escritorio.
// vista3d (opcional): en resolución nativa fija, el escalador no toca el
// lienzo sino la vista 3D (film.js la reescala a la pantalla).
export function resolucion(software,mobile,redimensionar,vista3d=null){
 const maxima=software?.65:mobile?1.14:1.18
 const escalas=[1,.92,.84,.76],escalas3d=[1,.9,.82,.75]
 let nivel=0,lentas=0,rapidas=0,fija=false
 let cuadros=0,tiempo=0,demorados=0,recuperar=5,trasSubida=false
 // Periodo de la pantalla: el más corto sostenido que ya se vio. A 60 Hz
 // los umbrales quedan como antes (22,5 y 18,6 ms); a 120 Hz se escalan.
 let periodo=16.67,cortos=0,sumaCortos=0
 function reiniciar(){
  cuadros=tiempo=demorados=lentas=rapidas=cortos=sumaCortos=0
 }
 function aplicar(n){
  reiniciar()
  if(nivel===n)return
  nivel=n
  if(fija)vista3d?.(escalas3d[n])
  else redimensionar()
 }
 function medir(ms){
  if(fija&&!vista3d||software)return
  if(!(ms>0)||ms>250){reiniciar();return}
  // Una descarga o una compilación aislada no cambia la escala.
  tiempo+=Math.min(ms,50)
  // Con la vista 3D adaptable se apunta al refresco mismo: un cuadro que
  // pierde la sincronía ya se nota, no hace falta llegar a 45 fps.
  const ajustada=fija&&vista3d
  if(ms>periodo*(ajustada?1.25:1.38))demorados++
  if(ms<periodo*.93){cortos++;sumaCortos+=ms}
  cuadros++
  if(tiempo<750||cuadros<20)return
  const media=tiempo/cuadros,fraccion=demorados/cuadros
  // Sólo una mayoría de intervalos cortos revela una pantalla más rápida;
  // un par de cuadros seguidos tras una pausa no cuenta. Tope en 144 Hz.
  if(cortos>=cuadros*.6)periodo=Math.max(6.9,sumaCortos/cortos)
  cuadros=tiempo=demorados=cortos=sumaCortos=0
  // La automática sólo cede por debajo de 25 cuadros por segundo, como el resto (nivelGrafico.js).
  lentas=(ajustada?media>periodo*1.1&&fraccion>.2:media>LENTO&&fraccion>.26)?lentas+1:0
  rapidas=media<periodo*1.116&&fraccion<.07?rapidas+1:0
  if(lentas>=2&&nivel<escalas.length-1){
   // Si el intento de recuperar nitidez no fue sostenible, esperar
   // más antes de repetirlo en lugar de oscilar entre dos resoluciones.
   if(trasSubida)recuperar=Math.min(20,recuperar*2)
   trasSubida=false
   aplicar(nivel+1)
  }else if(rapidas>=recuperar){
   if(trasSubida||!nivel)recuperar=5
   trasSubida=nivel>0
   aplicar(Math.max(0,nivel-1))
  }
 }
 return {
  get valor(){return maxima*escalas[nivel]},
  get vista3d(){return fija&&vista3d?escalas3d[nivel]:1},
  get periodo(){return periodo},
  dpr(tope,nativa=tope){return fija?nativa:Math.min(tope,maxima)*escalas[nivel]},
  fijar(v){
   if(fija===!!v)return
   fija=!!v;trasSubida=false;recuperar=5;nivel=0
   vista3d?.(1)
   reiniciar();redimensionar()
  },
  medir,reiniciar
 }
}

// Mantener la fase entre refrescos, también a 75, 144 o 165 Hz.
// Tras una pausa se empieza de nuevo sin recuperar cuadros perdidos.
export function limiteAhorro(){
 const paso=1000/30
 let proximo=null
 function toca(now){
  if(proximo!==null&&now+.1<proximo)return false
  if(proximo===null||now-proximo>=paso)proximo=now
  proximo+=paso
  return true
 }
 toca.reiniciar=()=>{proximo=null}
 return toca
}

// Los enlaces de prueba no sobrescriben la preferencia del menú.
export function calidadInicial(opcion,guardada,mac){
 if(opcion==='reconstruida')return true
 if(opcion==='maxima'||opcion==='auto')return opcion==='maxima'
 return guardada==='maxima'||guardada==='reconstruida'||guardada!=='auto'&&mac
}

// Tamaño de la vista 3D frente a la pantalla, por lado. Desde 3 Mpx sobran
// píxeles: se dibuja el 45 % y reconstruir.js completa la imagen con varios
// cuadros. Por debajo se notaría. ?escala3d=1 la apaga; =.67 la fuerza.
export const REDUCIDA=.67,pixelesReducidos=3e6
// Escalado elegido en el menú, con las mismas proporciones por lado de DLSS y
// FSR 2. Nativo dibuja todos los píxeles y conserva el suavizado temporal.
export const ESCALADOS={nativo:1,calidad:.67,equilibrado:.58,fluido:.5}
export const escaladoValido=v=>Object.hasOwn(ESCALADOS,v)?v:'auto'
export function reduccion(opcion,pixeles){
 if(opcion!==null&&opcion!==undefined){
  const v=Number(opcion)
  return v>=.5&&v<1?v:1
 }
 return pixeles>=pixelesReducidos?REDUCIDA:1
}
// Una elección explícita de máxima siempre conserva todos los píxeles.
export function quiereReconstruccion(opcion,guardada){
 const modo=['maxima','auto','reconstruida'].includes(opcion)?opcion:guardada
 return modo!=='maxima'&&modo!=='auto'
}
// Antes de crear el lienzo: sólo en calidad máxima llega a esa resolución.
export function reduccionInicial(pixeles){
 const q=new URLSearchParams(globalThis.location?.search)
 let guardada=null
 try{guardada=localStorage.getItem('bogota.resolucion')}catch{}
 if(q.get('reconstruir')==='0'||q.get('post')==='viejo'||q.get('aa')==='espacial')return 1
 // El escalado del menú manda: de él sale la nitidez con que se leen las texturas.
 let escalado=null
 try{escalado=localStorage.getItem('bogota.escalado')}catch{}
 escalado=escaladoValido(q.get('escalado')??escalado)
 if(escalado!=='auto'&&!q.has('escala3d'))return ESCALADOS[escalado]
 if(!q.has('escala3d')&&(!calidadInicial(q.get('calidad'),guardada,navigator.platform.startsWith('Mac'))||
    !quiereReconstruccion(q.get('calidad'),guardada)))return 1
 return reduccion(q.get('escala3d'),pixeles)
}
