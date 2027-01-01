// Ranking del tejo en el juego: pide la semilla de cada serie, manda los diez tiros, guarda el código secreto de este
// navegador y dibuja la pizarra. Si el servicio no contesta, se juega igual y la serie queda sólo en este equipo.
import {tr} from './idioma.js'
const LOCAL=/^(localhost|127\.0\.0\.1)$/.test(globalThis.location?.hostname),SERVIDOR=LOCAL?'http://localhost:8020':'https://tejo.bogo.town'
const CLAVE='bogotown.tejoRanking',CODIGO=/^[0-9a-f]{32}$/,VIGENCIA=50*60000
export function ranking(cancha){
 // codigo: con él el servidor reconoce a este jugador. No se muestra ni se manda a nadie más.
 const yo={codigo:'',apodo:''}
 try{const g=JSON.parse(localStorage.getItem(CLAVE)||'{}');if(CODIGO.test(g.codigo)){yo.codigo=g.codigo;yo.apodo=String(g.apodo||'').slice(0,18)}}catch{}
 const guardar=()=>{try{localStorage.setItem(CLAVE,JSON.stringify(yo))}catch{}}
 let boleta=null,pidiendo=null
 async function pedir(ruta,cuerpo={}){
  const r=await fetch(SERVIDOR+ruta,{method:'POST',body:JSON.stringify(cuerpo),credentials:'omit',referrerPolicy:'origin',signal:AbortSignal.timeout(8000)})
  const q=await r.json().catch(()=>({}));if(!r.ok)throw Object.assign(Error('Ranking '+r.status),{motivo:q.error});return q
 }
 return {
  get apodo(){return yo.apodo},get publicado(){return !!yo.codigo},
  // La serie se pide por adelantado, para que empezar no espere a la red.
  preparar(){
   if(boleta&&performance.now()-boleta.desde<VIGENCIA)return pidiendo
   boleta=null;return pidiendo??=pedir('/serie').then(q=>{boleta={...q,desde:performance.now()}}).catch(()=>{}).finally(()=>{pidiendo=null})
  },
  tomar(){const b=boleta;boleta=null;return b&&performance.now()-b.desde<VIGENCIA?b:null},
  async publicar(serie,tiros,apodo=yo.apodo){
   const codigo=yo.codigo||Array.from(crypto.getRandomValues(new Uint8Array(16)),n=>n.toString(16).padStart(2,'0')).join('')
   const q=await pedir('/marca',{serie:serie.id,codigo,apodo,cancha,tiros});yo.codigo=codigo;yo.apodo=q.apodo;guardar();return q
  },
  tabla:()=>pedir('/tabla',yo.codigo?{codigo:yo.codigo}:{}),
  async borrar(){await pedir('/borrar',{codigo:yo.codigo});yo.codigo=yo.apodo='';guardar()},
  // El código va después del #, que el navegador no le manda a ningún servidor.
  enlacePropio(){const u=new URL(location.href);u.search='?tejo=1';u.hash='puesto='+yo.codigo+'.'+encodeURIComponent(yo.apodo);return u.href},
  // Al abrir ese enlace en otro equipo. Devuelve lo que trae, sin aplicarlo: si aquí ya hay un puesto, decide el jugador.
  recibido(){
   const m=/^#puesto=([0-9a-f]{32})\.(.*)$/.exec(location.hash);if(!m)return null
   history.replaceState(history.state,'',location.pathname+location.search)
   let apodo='';try{apodo=decodeURIComponent(m[2]).slice(0,18)}catch{}
   return m[1]===yo.codigo?null:{codigo:m[1],apodo}
  },
  aceptar(q){Object.assign(yo,q);guardar()}
 }
}
export function enlaceReto(puntos){const u=new URL(location.href);u.hash='';u.search='?tejo=1&reto='+puntos;return u.href}
// Puntos por superar si se llegó con el enlace de un amigo.
export function retoRecibido(){const n=Number(new URLSearchParams(location.search).get('reto'));return Number.isInteger(n)&&n>0&&n<=90?n:0}

// La pizarra colgada en la pared, escrita con tiza. Sólo se vuelve a dibujar cuando cambia.
export function pizarra(T){
 // En celular el juego suelta cada dibujo apenas lo sube: por eso cada vez se hace una textura nueva.
 const c=document.createElement('canvas'),g=c.getContext('2d'),nueva=()=>{const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t}
 const malla=new T.Mesh(new T.PlaneGeometry(2.1,2.1),new T.MeshBasicMaterial({color:0xb9b2a6}));malla.name='Pizarra del ranking'
 function escribir(datos){
  const letra=(t,x,y,n,color,lado='left',ancho=560)=>{g.font='800 '+n+'px "Arial Narrow",Arial';g.textAlign=lado;g.fillStyle=color;g.fillText(t,x,y,ancho)}
  c.width=c.height=620;g.fillStyle='#3a2c22';g.fillRect(0,0,620,620);g.fillStyle='#1f2624';g.fillRect(14,14,592,592);g.globalAlpha=.92
  letra(tr('LOS DUROS DE LA SEMANA'),310,70,44,'#f5cf66','center')
  const filas=datos?.tabla||[]
  if(!filas.length){letra(datos?tr('Nadie ha marcado todavía'):tr('Sin conexión con el ranking'),310,300,34,'#f3efe2','center');if(datos)letra(tr('Sé el primero'),310,350,34,'#8fd0b4','center')}
  filas.forEach((f,i)=>{const y=124+i*46,color=f.yo?'#8fd0b4':i?'#f3efe2':'#f5cf66';letra(String(i+1),74,y,36,color,'right');letra(f.apodo,96,y,36,color,'left',390);letra(String(f.puntos),574,y,36,color,'right')})
  if(datos?.yo?.puesto>10)letra(tr('Tú vas de {n}, con {p}',{n:datos.yo.puesto,p:datos.yo.puntos}),310,592,30,'#8fd0b4','center')
  g.globalAlpha=1;for(let i=0;i<200;i++){g.fillStyle='rgba(240,240,230,.04)';g.fillRect(14+(i*97)%552,14+(i*53)%590,40,2)}
  malla.material.map?.dispose();malla.material.map=nueva()
 }
 escribir(null)
 return {malla,escribir}
}
