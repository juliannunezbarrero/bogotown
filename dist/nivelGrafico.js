// Hasta dónde llega cada cosa que cuesta dibujar, en un solo sitio. Todos leen R en vivo.
// Son los valores que se escogieron jugando (M1 Max, 23-dic-2026). ?sliders=1 abre el panel de prueba.
const q=new URLSearchParams(globalThis.location?.search)
export const conSliders=q.has('sliders')
const movil=!!globalThis.matchMedia?.('(pointer:coarse)').matches
// Calidad Baja, para computadores modestos. Cambia cosas que se crean al cargar (sombras, suavizado,
// distancias), así que se decide aquí y escogerla o dejarla recarga el juego.
let elegida=null
try{elegida=globalThis.localStorage?.getItem('bogota.calidad')}catch{}
export const baja=!movil&&(q.get('calidad')||elegida)==='baja'
// Android flojo: las tarjetas que se quedan sin gráficos o casi nunca logran entrar (partidas de dic-2026): Adreno 610 y sus hermanas
// menores, PowerVR Rogue y SGX, las demás PowerVR con 4 GB, y las Mali-T y la G31. Llevan menos de todo lo que ocupa memoria de GPU.
export const flojo=(tarjeta,memoria=8)=>/Adreno\D*(?:[34]\d\d|5[01]\d|61[0-2])\b|PowerVR (?:Rogue|SGX)|Mali-(?:T\d|G31\b)/i.test(tarjeta)||/PowerVR/i.test(tarjeta)&&memoria<=4
// index.html ya abrió los gráficos del lienzo: aquí sólo se lee el nombre de la tarjeta.
function tarjeta(){
 try{
  const gl=globalThis.document?.querySelector('#game')?.getContext('webgl2'),d=gl?.getExtension('WEBGL_debug_renderer_info')
  return gl?String(gl.getParameter(d?d.UNMASKED_RENDERER_WEBGL:gl.RENDERER)):''
 }catch{return ''}
}
// ?ligero=1 lo prueba en cualquier equipo y ?ligero=0 lo quita.
export const ligero=q.has('ligero')?q.get('ligero')!=='0':/Android/.test(globalThis.navigator?.userAgent||'')&&flojo(tarjeta(),globalThis.navigator?.deviceMemory)
// El celular y los equipos con poca memoria conservan las distancias de antes: cada cuadra completa ocupa unos 15 MB.
// Fuera del navegador (las pruebas) no hay pantalla que lucir: también las de antes.
const corto=movil||!globalThis.document||(globalThis.navigator?.deviceMemory??8)<8
// Lo único que la regla de abajo mueve: cuántos espejos, hasta dónde son exactos, el vidrio más chico que
// recibe uno (px de una pantalla de 1080) y qué parte de la resolución se dibuja.
const PASOS=movil?[{espejos:ligero?1:3,exacto:250,tamano:43,vista:1}]:baja?[{espejos:3,exacto:110,tamano:80,vista:1}]:[
 ...corto?[]:[{espejos:26,exacto:350,tamano:37,vista:1}],
 {espejos:16,exacto:250,tamano:43,vista:1},
 {espejos:16,exacto:250,tamano:43,vista:.86},
 {espejos:10,exacto:160,tamano:60,vista:.86},
 {espejos:6,exacto:110,tamano:80,vista:.75}]
// El paso en que se queda cada calidad del menú. Automática no está: la mueve la regla. El celular tiene un solo paso.
export const FIJAS=movil?{}:{fluida:PASOS.length-1,equilibrada:PASOS.findIndex(p=>p.vista<1),alta:0,baja:0}
// Lo que muestra el menú: lo elegido o, para quien venía del botón de resolución, lo que más se le parece.
export const calidadGuardada=(elegida,resolucion)=>elegida==='alta'||elegida in FIJAS?elegida:resolucion==='maxima'?'alta':'auto'
export const R={...PASOS[0],
 // Cuánto alcanza a verse en un espejo a pie y volando (0: lo que pida cada fachada).
 // turnos: los espejos que no están al lado se repintan cada 2 a 4 cuadros (reflejos.js).
 hasta:350,vuelo:1000,nitidez:100,turnos:1,marcar:0,
 // Lo que entra al reflejo sin copiarse (gemelas.js) y la bruma de lo lejano.
 cerros:1,ciudad:1,puentes:1,semaforos:1,arboles:1,bruma:1,
 // Cuadras a pie y en carro: cargadas, con los edificios de verdad y con todo el detalle.
 // El Android flojo arma el detalle fino sólo a 25 m. Sin él desaparecían las escaleras y el pasto; con él siguen siendo unos 290 MB
 // de GPU y no 620, medido simulando un Adreno 610 frente al Andino.
 cargar:movil?406:corto?530:1500,medio:corto?214:1500,fino:ligero?25:movil?88:corto?120:400,armado:1,
 // Carros: modelo completo (42: la regla de siempre) y presencia en los vidrios. Sombra de sol de carros, buses y gente.
 autos:corto?42:120,autosVidrio:corto?42:44,sombraAutos:corto?23:119,
 // Parqueados en la calle, y árboles con volumen antes de pasar a lámina.
 parqueados:164,copas:movil?366:476}
// En celular, menos carros parqueados: es memoria de la gráfica.
if(movil)R.parqueados=60
// Baja usa las distancias del celular.
if(baja)Object.assign(R,{baja:1,cargar:406,medio:214,fino:88,autos:42,autosVidrio:42,sombraAutos:23,parqueados:60})
// ?alcances=cargar:800,fino:200 prueba otros valores sin panel (source/medir_tirones.mjs --consulta).
for(const par of (q.get('alcances')||'').split(',')){const [k,v]=par.split(':');if(k in R&&Number.isFinite(+v))R[k]=+v}
export const radioCopas={value:R.copas}
// Dónde empieza y termina de apagarse la sombra de los móviles, al cuadrado: lo leen los sombreadores.
export const alcanceSombra={value:[361,529]}
// Los espejos se compilan y reservan al cargar.
export const topeEspejos=conSliders?48:Math.max(6,PASOS[0].espejos)
// Por debajo de 25 cuadros por segundo sostenidos se baja un paso; por encima de 45 un buen rato, se vuelve a subir.
export const LENTO=40,HOLGADO=22
const VENTANA=3000,CLAVE='bogota.paso'
export function ritmo(aplicar,guardar=globalThis.localStorage){
 let paso=0,libre=0,fijo=false,bajadas=0,cuadros=0,tiempo=0,malas=0,buenas=0,pedir=5,subio=false
 const limpiar=()=>{cuadros=tiempo=0}
 function poner(n){
  paso=n;malas=buenas=0;limpiar()
  Object.assign(R,PASOS[n]);aplicar?.(PASOS[n])
  if(fijo)return
  libre=n
  try{guardar?.setItem(CLAVE,n)}catch{}
 }
 let previo=0;try{previo=Math.min(PASOS.length-1,Math.max(0,Number(guardar?.getItem(CLAVE))|0))}catch{}
 if(previo&&!conSliders)poner(previo)
 return {get paso(){return paso},get bajadas(){return bajadas},
  // Calidad escogida en el menú: el paso no se mueve. Sin número vuelve a mandar la regla, desde donde iba.
  fijar(n){
   if(conSliders||n==null&&!fijo)return
   fijo=n!=null;poner(fijo?n:libre)
  },
  // ms entre dos cuadros de juego; 0 o una pausa larga (carga, viaje, pestaña oculta) descarta la ventana.
  cuadro(ms){
   if(conSliders||fijo||PASOS.length<2)return
   if(!(ms>0&&ms<400)){limpiar();malas=0;return}
   cuadros++;tiempo+=ms
   if(tiempo<VENTANA)return
   const media=tiempo/cuadros;limpiar()
   malas=media>LENTO?malas+1:0;buenas=media<HOLGADO?buenas+1:0
   if(malas>=2&&paso<PASOS.length-1){
    // Si lo que subió no aguantó, esperar el doble antes de volver a intentarlo.
    if(subio)pedir=Math.min(40,pedir*2)
    subio=false;bajadas++;poner(paso+1)
   }else if(buenas>=pedir&&paso){subio=true;poner(paso-1)}
  }}
}
