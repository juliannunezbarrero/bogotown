// La cédula de un jugador: quién es, qué ha ganado y qué tiene en la temporada. Es un solo registro, y cada jugador tiene el suyo
// (un Durable Object por cédula). Aquí va sólo la lógica: guardar y mirar el reloj se le pasan, y así se prueba sin Cloudflare.
//
// Contra las trampas: el navegador es de quien juega y ninguna firma hecha ahí prueba nada. Por eso
//  - no se recibe un saldo sino lo que pasó, numerado; el pago sale de reglas.js y un aviso repetido no se paga dos veces;
//  - cada pago gasta tiempo real: quien mienta gana, cuando mucho, lo de alguien que juega rápido sin parar, y hasta un tope diario;
//  - cada temporada empieza de cero.
//
// La clave nunca llega: el navegador la pasa por PBKDF2 y manda el resultado, del que sólo se guarda la huella.
import {PRECIOS,UNICAS,dia,finTemporada,regla,temporada} from './reglas.js'

// Segundos de juego que se pueden cobrar juntos (lo jugado sin conexión) y en un día.
const JUNTOS=3600,INICIAL=600,DIARIO=3*3600
const INTENTOS=5,ESPERA=30e3,ESPERA_MAX=15*60e3
const COMPRA=/^(arma|pinta|casa):\w{1,24}$/
const EVENTOS=100,DATOS=6000,RAFAGA=30
export const NUMERO=/^[1-9]\d{7}$/
const HEX=/^[0-9a-f]{64}$/,RESCATE=/^[0-9a-hjkmnp-tv-z]{16}$/
// Una lista de un solo texto también pasa por test(): aquí sólo sirven textos.
export const es=(forma,v)=>typeof v==='string'&&forma.test(v)

const hex=b=>[...new Uint8Array(b)].map(n=>n.toString(16).padStart(2,'0')).join('')
const huella=async t=>hex(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t)))
const nuevaFicha=()=>hex(crypto.getRandomValues(new Uint8Array(32)))
// Sin i, l, o ni u, que se confunden al copiarlas a mano.
const nuevoRescate=()=>[...crypto.getRandomValues(new Uint8Array(16))].map(n=>'0123456789abcdefghjkmnpqrstvwxyz'[n&31]).join('')
const limpio=t=>(typeof t==='string'?t:'').replace(/[\u0000-\u001f]/g,'').trim().slice(0,18)||'Jugador'

export class Cuenta{
 constructor(guardada,poner,ahora=()=>Date.now()){this.c=guardada??null;this.poner=()=>poner(this.c);this.ahora=ahora;this.fichas=RAFAGA;this.ultima=ahora()}

 // Empieza la temporada si cambió. Queda el recuerdo de la anterior.
 alDia(){
  const c=this.c,t=temporada(this.ahora())
  if(c.temporada===t)return
  if(c.temporada)c.pasadas=[...c.pasadas,{temporada:c.temporada,plata:c.plata,ganado:c.ganado}].slice(-12)
  Object.assign(c,{temporada:t,plata:0,ganado:0,cosas:[],datos:{},reserva:null})
 }
 estado(){
  const {numero,nombre,temporada:t,plata,cosas,datos,ultimo,pasadas}=this.c
  return {numero,nombre,temporada:t,fin:finTemporada(this.ahora()),plata,cosas,datos,ultimo,pasadas}
 }

 async crear({numero,clave,nombre}){
  if(!es(NUMERO,numero)||!es(HEX,clave))return {estado:400}
  const ficha=nuevaFicha(),rescate=nuevoRescate(),[a,b,d]=await Promise.all([clave,ficha,rescate].map(huella))
  // Después de la espera: dos registros del mismo número no pueden pasar ambos.
  if(this.c)return {estado:409}
  const t=this.ahora()
  this.c={numero,nombre:limpio(nombre),clave:a,ficha:b,rescate:d,creada:t,visto:t,fallos:0,hasta:0,credito:INICIAL,dia:dia(t),usado:0,ultimo:0,temporada:'',pasadas:[]}
  this.alDia();this.poner()
  return {estado:200,ficha,rescate,cuenta:this.estado()}
 }
 // Prueba una clave. El bloqueo se mira después de la espera, para que mil intentos a la vez no se cuelen.
 async probar(clave){
  const h=await huella(clave),c=this.c,t=this.ahora()
  if(!c)return {estado:401}
  if(t<c.hasta)return {estado:429,espera:Math.ceil((c.hasta-t)/1000)}
  if(h===c.clave){c.fallos=0;c.hasta=0;return null}
  c.fallos++
  if(c.fallos>=INTENTOS)c.hasta=t+Math.min(ESPERA_MAX,ESPERA*2**Math.min(9,c.fallos-INTENTOS))
  this.poner()
  return {estado:401}
 }
 // Entrar cambia la ficha: la sesión que estuviera abierta en otro equipo deja de servir.
 async entrar({clave}){
  if(!es(HEX,clave))return {estado:401}
  const ficha=nuevaFicha(),h=await huella(ficha),mal=await this.probar(clave)
  if(mal)return mal
  this.c.ficha=h;this.alDia();this.poner()
  return {estado:200,ficha,cuenta:this.estado()}
 }
 // El código son 80 bits al azar: no se adivina y por eso no se bloquea. Así, quien moleste probando claves ajenas no deja afuera
 // al dueño. El anterior sirve hasta que se use la ficha nueva: si la respuesta se pierde en el camino, todavía hay cómo volver.
 async rescatar({rescate,clave}){
  if(!es(HEX,clave)||!es(RESCATE,rescate))return {estado:401}
  const ficha=nuevaFicha(),otro=nuevoRescate(),[a,b,d,h]=await Promise.all([clave,ficha,otro,rescate].map(huella)),c=this.c
  if(!c||h!==c.rescate&&h!==c.anterior?.rescate)return {estado:401}
  Object.assign(c,{clave:a,ficha:b,rescate:d,anterior:{rescate:h,ficha:b},fallos:0,hasta:0});this.alDia();this.poner()
  return {estado:200,ficha,rescate:otro,cuenta:this.estado()}
 }
 async vigente(ficha){return es(HEX,ficha)&&!!this.c&&await huella(ficha)===this.c.ficha}
 frenar(){
  const t=this.ahora()
  this.fichas=Math.min(RAFAGA,this.fichas+(t-this.ultima)/2000);this.ultima=t
  return this.fichas>=1?!!this.fichas--:false
 }

 // eventos: [[número, motivo, plata], …]. Se contesta hasta cuál se atendió; el navegador vuelve a mandar los demás.
 async guardar({ficha,temporada:suya,eventos,datos}){
  if(!await this.vigente(ficha))return {estado:401}
  if(!this.frenar())return {estado:429,espera:5}
  const c=this.c,t=this.ahora(),lista=Array.isArray(eventos)?eventos.slice(0,EVENTOS):[]
  if(c.anterior?.ficha===c.ficha)c.anterior=null
  this.alDia()
  c.credito=Math.min(JUNTOS,c.credito+Math.max(0,t-c.visto)/1000);c.visto=t
  if(c.dia!==dia(t)){c.dia=dia(t);c.usado=0}
  // Lo ganado en una temporada que ya cerró no pasa a la nueva. Quien siguió jugando sin enterarse marca con 1 lo que ya es de esta.
  const otra=suya!==c.temporada
  // tope: la plata que ya no se paga hoy. El juego la presenta como el impuesto de la DIAN.
  let espera=false,tope=0
  for(const e of lista){
   if(!Array.isArray(e))continue
   const [i,motivo,n,despues]=e,vieja=otra&&despues!==1
   if(typeof motivo!=='string'||!Number.isSafeInteger(i)||!Number.isSafeInteger(n)||i<=c.ultimo||i>c.ultimo+1e6)continue
   if(!vieja&&n>0){
    const r=regla(motivo)
    if(r&&c.usado+r.seg>DIARIO)tope+=Math.min(n,r.max)
    // Todavía no ha pasado el tiempo que eso toma: espera al próximo envío, no se pierde.
    else if(r&&r.seg>c.credito){espera=true;break}
    else if(r){const pago=Math.min(n,r.max);c.credito-=r.seg;c.usado+=r.seg;c.plata+=pago;c.ganado+=pago}
   }else if(!vieja&&n<0){
    // Algo que el juego ya vende y este servidor todavía no conoce se cobra a como diga el juego: que nadie pierda lo que compró.
    const cosa=COMPRA.test(motivo),precio=Object.hasOwn(PRECIOS,motivo)?PRECIOS[motivo]:-n
    if(!cosa)c.plata=Math.max(0,c.plata+n)
    else if(!c.cosas.includes(motivo)&&c.plata>=precio&&c.cosas.length<200){c.plata-=precio;c.cosas.push(motivo)}
   }
   c.ultimo=i
  }
  if(!otra&&datos&&typeof datos==='object'&&!Array.isArray(datos)&&JSON.stringify(datos).length<=DATOS)c.datos=datos
  this.poner()
  return {estado:200,espera,tope,cuenta:this.estado()}
 }

 // Comprar algo único. La plata se aparta antes de pedirlo en el catastro y vuelve si ya tiene dueño. Si se corta en la mitad,
 // la reserva queda guardada y se termina la próxima vez: pedir dos veces lo mismo da la misma respuesta.
 reservar(cosa,catalogo=UNICAS){
  const c=this.c
  this.alDia()
  if(c.reserva)return {estado:409}
  if(!Object.hasOwn(catalogo,cosa)||c.cosas.includes(cosa))return {estado:404}
  if(c.plata<catalogo[cosa])return {estado:402}
  c.plata-=catalogo[cosa];c.reserva={cosa,precio:catalogo[cosa],temporada:c.temporada};this.poner()
  return null
 }
 // r es la reserva por la que se preguntó. Una respuesta que llega tarde no cierra la siguiente.
 cerrarReserva(r,dueño){
  const c=this.c
  if(r&&c.reserva===r){
   if(dueño.numero===c.numero)c.cosas.push(r.cosa);else c.plata+=r.precio
   c.reserva=null;this.poner()
  }
  return !!r&&c.cosas.includes(r.cosa)
 }
}

// El catastro: de quién es cada cosa única. Hay uno solo por temporada para toda la ciudad, y atiende de a uno,
// así que dos jugadores nunca quedan con lo mismo aunque estén en salas distintas.
export class Registro{
 constructor(kv){this.kv=kv}
 tomar(cosa,numero,nombre){
  const d=this.kv.get('cosa:'+cosa)
  if(d)return d
  const nuevo={numero,nombre}
  this.kv.put('cosa:'+cosa,nuevo)
  return nuevo
 }
 quien(cosas){return Object.fromEntries(cosas.map(c=>[c,this.kv.get('cosa:'+c)?.nombre??null]))}
}
