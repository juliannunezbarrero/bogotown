// Medición anónima: en qué equipos corre bien el juego. Al jugador se lo cuenta datos.html.
// Manda un resumen por partida a servidor-datos/: al abrir, al terminar de cargar, cada 5 minutos y al ocultar la
// pestaña, 12 veces como mucho. El número de la partida sale al azar, vive en memoria y nada se guarda en el navegador.
// Si algo falla no se nota: sin avisos, sin esperas y sin errores.
import {idioma} from './idioma.js'
const DESTINO='https://datos.bogo.town/',TOPE=12,CADA=300000
// El lugar conocido más cercano da nombre a la zona. Nunca salen coordenadas. servidor-datos/src/campos.js repite los nombres.
export const ZONAS=[['Chicó',50,-100],['Parque de la 93',450,-185],['Zona T',430,1040],['Usaquén',1232,-2870],['Portal del Norte',-3296,-7903],['Guaymaral',-8898,-12469],
 ['Suba',-6331,-4726],['Colina Campestre',-4244,-5026],['Engativá',-10552,765],['Portal de la 80',-7513,-211],['El Dorado',-9852,2502],['Fontibón',-8778,4941],
 ['Kennedy',-7027,10952],['Bosa',-9541,13292],['Puente Aranda',-3524,8363],['Simón Bolívar',-2645,3963],['El Campín',-968,4381],['Chapinero',400,3342],
 ['Santa Fe',1513,6882],['Monserrate',2964,7738],['La Candelaria',1758,8909],['Los Mártires',-514,7576],['Antonio Nariño',-91,11470],['San Cristóbal',1094,12746],
 ['Rafael Uribe Uribe',-1109,12848],['Tunjuelito',-3012,14939],['Ciudad Bolívar',-2469,16870],['Usme',796,17607]]

// Sólo en el sitio público: ni en local, ni en pruebas, ni con un navegador manejado por un programa, ni si pide no ser medido.
const DESARROLLO=['prueba','pruebas','sliders','diagnostico','medir','rendimiento','vista','alcances','avioneta']
export function permitido(lugar=globalThis.location,nav=globalThis.navigator){
 if(lugar?.hostname!=='bogo.town'||typeof nav?.sendBeacon!=='function'||nav.webdriver||nav.globalPrivacyControl)return false
 const q=new URLSearchParams(lugar.search)
 return !DESARROLLO.some(k=>q.has(k))&&!/headless|bot\b|crawl|spider|lighthouse/i.test(nav.userAgent)
}

// La familia de la tarjeta, nunca el nombre completo.
export function familiaGPU(s){
 s=String(s||'').replace(/\((R|TM)\)/gi,'')
 let m
 if(/swiftshader|llvmpipe|softpipe|basic render/i.test(s))return 'por software'
 if(m=/Apple (M[1-9])\b/.exec(s))return 'Apple '+m[1]
 if(/Apple/.test(s))return 'Apple'
 if(m=/RTX (?:A)?([2-5]0)\d0/.exec(s))return 'NVIDIA RTX '+m[1]
 if(m=/GTX (9|10|16)\d0/.exec(s))return 'NVIDIA GTX '+m[1]
 if(/NVIDIA|GeForce|Quadro/i.test(s))return 'NVIDIA'
 if(m=/Intel.*\b(Iris|UHD|HD|Arc)\b/i.exec(s))return 'Intel '+({iris:'Iris',arc:'Arc'}[m[1].toLowerCase()]||m[1].toUpperCase())
 if(/Intel/i.test(s))return 'Intel'
 if(m=/Radeon.*\bRX ([5679])\d{3}/i.exec(s))return 'AMD RX '+m[1]+'000'
 if(/AMD|Radeon|\bATI\b/i.test(s))return 'AMD'
 if(m=/Adreno\D*([5-8])\d\d/i.exec(s))return 'Adreno '+m[1]+'00'
 if(/Adreno|Qualcomm/i.test(s))return 'Adreno'
 if(/Mali|Immortalis/i.test(s))return 'Mali'
 if(/PowerVR/i.test(s))return 'PowerVR'
 if(/Xclipse/i.test(s))return 'Xclipse'
 return s?'otra':null
}
const entero=(re,s)=>{const m=re.exec(s);return m?+m[1]:null}
export function navegadorDe(ua='',dedos=0){
 const ios=/iPhone|iPad|iPod/.test(ua)||/Macintosh/.test(ua)&&dedos>1
 const sistema=ios?'iOS':/Android/.test(ua)?'Android':/CrOS/.test(ua)?'ChromeOS':/Windows/.test(ua)?'Windows':/Macintosh/.test(ua)?'macOS':/Linux/.test(ua)?'Linux':'otro'
 const [nombre,marca]=/FBA[NV]|Instagram|TikTok|musical_ly|Bytedance|LinkedInApp|; wv\)/.test(ua)?['dentro de otra app']:
  [['Edge','Edg(?:A|iOS)?'],['Opera','OPR'],['Samsung','SamsungBrowser'],['Firefox','(?:Firefox|FxiOS)'],['Chrome','(?:Chrome|CriOS)'],['Safari','Version']].find(([,k])=>new RegExp(k+'/\\d').test(ua))||['otro']
 return {sistema,sistema_version:sistema==='Android'?entero(/Android (\d+)/,ua):ios?entero(/ OS (\d+)_/,ua):null,
  navegador:nombre,navegador_version:marca?entero(new RegExp(marca+'/(\\d+)'),ua):null}
}
const tramo=(v,cortes,nombres)=>v>0?nombres[cortes.findIndex(c=>v<c)]??nombres.at(-1):null
export const megapixeles=v=>tramo(v/1e6,[1,2,3,4,6,9],['menos de 1','1 a 2','2 a 3','3 a 4','4 a 6','6 a 9','9 o más'])
export const nucleos=n=>tramo(n,[3,5,9,13],['1 a 2','3 a 4','5 a 8','9 a 12','13 o más'])
// Sin direcciones, rutas ni correos, y recortado.
export const limpiar=t=>String(t??'').replace(/[\w+.-]+:\/\/\S*|\b(?:blob|data|file|mailto):\S*|\S+@\S+|\S*[/\\]\S*[/\\]\S*/g,'…').replace(/[^\p{L}\p{N}\p{P}\p{S} ]+/gu,' ').replace(/ +/g,' ').trim().slice(0,140)

export function medicion(w=globalThis){
 let activo=false,id='',envio=0,enviados=-1,cerrado=false,cargo=0,carga=0,juego=null,equipo={},webgl='bien',errores=0,error=null,enLinea=0
 // Medio milisegundo por casilla hasta 250: de ahí salen la mediana y el percentil 95 sin guardar cada cuadro.
 const casillas=new Uint32Array(500),zonaMs=new Float64Array(ZONAS.length),zonaN=new Uint32Array(ZONAS.length)
 let antes=0,cuadros=0,jugado=0,cortes=0,tandaMs=0,tandaN=0
 const percentil=q=>{let n=Math.ceil(cuadros*q);for(let i=0;i<casillas.length;i++)if((n-=casillas[i])<=0)return (i+.5)/2;return 250}
 const decimal=v=>Math.round(v*10)/10
 // La zona con menos cuadros por segundo de las que llevan al menos 15 segundos.
 function peorZona(){
  let peor=-1
  for(let i=0;i<ZONAS.length;i++)if(zonaMs[i]>=15000&&(peor<0||zonaMs[i]/zonaN[i]>zonaMs[peor]/zonaN[peor]))peor=i
  return peor<0?{}:{zona:ZONAS[peor][0],zona_fps:decimal(1000*zonaN[peor]/zonaMs[peor])}
 }
 function resumen(cierre){
  const {ancho=0,alto=0,...ajustes}=juego?.()||{}
  return {id,envio,...equipo,...ajustes,dibujo:megapixeles(ancho*alto),cargo,carga_ms:Math.round(cargo?carga:w.performance.now()),jugado_s:Math.round(jugado/1000),
   ...cuadros>60?{fps:decimal(1000/percentil(.5)),ms_p95:decimal(percentil(.95)),cortes,...peorZona()}:{},webgl,errores:Math.min(errores,9999),error,en_linea:enLinea,cierre}
 }
 function enviar(cierre=0){
  if(!activo||envio>=TOPE)return
  try{envio++;enviados=cuadros;cerrado=!!cierre;w.navigator.sendBeacon(DESTINO,JSON.stringify(resumen(cierre)))}catch{}
 }
 function anotar(mensaje,archivo,linea){
  errores++
  if(error===null)error=limpiar((archivo?String(archivo).split(/[?#]/)[0].split('/').pop()+':'+(linea|0)+' · ':'')+limpiar(mensaje))
 }
 // Ocultar la pestaña puede ser lo último que se alcance a saber de la partida.
 function salir(){antes=0;if(cuadros!==enviados||!cerrado)enviar(1)}
 return {
  arrancar(){
   if(activo||!permitido(w.location,w.navigator))return
   try{
    const d=w.document,n=w.navigator,gl=d.querySelector('#game')?.getContext('webgl2'),info=gl?.getExtension('WEBGL_debug_renderer_info')
    const pantalla=w.screen||{},grueso=!!w.matchMedia?.('(pointer:coarse)').matches
    if(!gl)webgl='no hay'
    id=w.crypto.randomUUID()
    equipo={version:d.documentElement.dataset.version,idioma,tipo:!grueso?'computador':Math.min(pantalla.width,pantalla.height)<600?'celular':'tableta',
     ...navegadorDe(n.userAgent,n.maxTouchPoints),gpu:gl?familiaGPU(gl.getParameter(info?info.UNMASKED_RENDERER_WEBGL:gl.RENDERER)):null,
     memoria:n.deviceMemory??null,nucleos:nucleos(n.hardwareConcurrency),pantalla:megapixeles(pantalla.width*pantalla.height*(w.devicePixelRatio||1)**2)}
    activo=true
    d.querySelector('#game')?.addEventListener('webglcontextlost',()=>{webgl='perdido'})
    w.addEventListener('error',e=>anotar(e.message,e.filename,e.lineno))
    w.addEventListener('unhandledrejection',e=>anotar(e.reason?.message??e.reason))
    d.addEventListener('visibilitychange',()=>{if(d.hidden)salir();else antes=0})
    w.addEventListener('pagehide',salir)
    // Los dos últimos envíos se guardan para el cierre.
    w.setInterval(()=>{if(!d.hidden&&cuadros!==enviados&&envio<TOPE-2)enviar()},CADA)
    enviar()
   }catch{activo=false}
  },
  // leer() devuelve los ajustes del momento; sólo se llama al enviar.
  cargado(leer){if(!activo)return;juego=leer;cargo=1;carga=w.performance.now();enviar()},
  // No llegó a abrir: el motivo sale con el aviso de cierre.
  fallo(e){if(activo){anotar(e?.message??e);enviar()}},
  enLinea(){enLinea=1},
  // En cada cuadro de juego; pausa() en los que no cuentan. No crea objetos.
  cuadro(ahora,x,z){
   if(!activo)return
   const ms=ahora-antes,primero=!antes
   antes=ahora
   if(primero||!(ms>0)||ms>10000)return
   casillas[Math.min(499,ms*2|0)]++;cuadros++;jugado+=ms;tandaMs+=ms;tandaN++
   if(ms>=100)cortes++
   if(tandaMs<3000)return
   let cerca=0,mejor=Infinity
   for(let i=0;i<ZONAS.length;i++){const q=ZONAS[i],d=(q[1]-x)*(q[1]-x)+(q[2]-z)*(q[2]-z);if(d<mejor){mejor=d;cerca=i}}
   zonaMs[cerca]+=tandaMs;zonaN[cerca]+=tandaN;tandaMs=tandaN=0
  },
  // La tanda a medias se tira: puede seguir en otro barrio.
  pausa(){antes=tandaMs=tandaN=0}
 }
}
export const uso=medicion()
