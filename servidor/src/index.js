// Plaza es la sala de hoy (plaza.js). Sala es la anterior y se conserva para quien tenga abierta una versión vieja del
// juego: hablan distinto y no se mezclan.
// Cada sala es un Durable Object que reenvía los mensajes de un jugador a los demás.
// Las salas no guardan nada: el estado vive en los navegadores. Lo que sí se guarda es la cédula de quien la saque (cedula.js).
// Mensajes en JSON con un campo t:
//   entrar {nombre}  ·  pos {...}  ·  tiro {...}  ·  golpe {a,daño}  ·  baja {a}
// El servidor les agrega de: <id del que manda>. golpe y baja van solo al jugador a.
import {DurableObject} from 'cloudflare:workers'
import {CUPO,Mesa,deCasa} from './plaza.js'
import {Cuenta,NUMERO,Registro,es} from './cedula.js'
import {UNICAS,finTemporada} from './reglas.js'

const MAX=4096,MAX_JUGADORES=16

export class Sala extends DurableObject{
  async fetch(request){
    if(request.headers.get('Upgrade')!=='websocket')return new Response('Se espera WebSocket',{status:426})
    if(this.ctx.getWebSockets().length>=MAX_JUGADORES)return new Response('Sala llena',{status:403})
    const [cliente,servidor]=Object.values(new WebSocketPair())
    const id=crypto.randomUUID().slice(0,8)
    this.ctx.acceptWebSocket(servidor)
    servidor.serializeAttachment({id,nombre:''})
    const jugadores=this.ctx.getWebSockets().filter(w=>w!==servidor).map(w=>w.deserializeAttachment()).filter(j=>j?.nombre)
    servidor.send(JSON.stringify({t:'hola',id,jugadores}))
    return new Response(null,{status:101,webSocket:cliente})
  }
  webSocketMessage(ws,texto){
    // Un jugador normal manda unos 12 mensajes por segundo. A quien pase de 100 durante cinco segundos se le cierra.
    const t=Date.now(),c=(this.cuentas??=new Map()),q=c.get(ws)
    if(!q||t-q.desde>5000)c.set(ws,{desde:t,n:1})
    else if(++q.n>500){c.delete(ws);try{ws.close(1008,'Demasiados mensajes')}catch{};return}
    if(typeof texto!=='string'||texto.length>MAX)return
    let m;try{m=JSON.parse(texto)}catch{return}
    if(!m||typeof m.t!=='string')return
    const yo=ws.deserializeAttachment()
    if(m.t==='entrar'){
      yo.nombre=String(m.nombre||'Jugador').slice(0,18)
      ws.serializeAttachment(yo)
    }
    m.de=yo.id
    if(m.t==='entrar')m.nombre=yo.nombre
    const salida=JSON.stringify(m)
    for(const w of this.ctx.getWebSockets()){
      if(w===ws)continue
      if((m.t==='golpe'||m.t==='baja')&&w.deserializeAttachment()?.id!==m.a)continue
      try{w.send(salida)}catch{}
    }
  }
  webSocketClose(ws){this.salir(ws)}
  webSocketError(ws){this.salir(ws)}
  salir(ws){
    this.cuentas?.delete(ws)
    const yo=ws.deserializeAttachment()
    const salida=JSON.stringify({t:'sale',de:yo?.id})
    for(const w of this.ctx.getWebSockets())if(w!==ws)try{w.send(salida)}catch{}
    try{ws.close()}catch{}
  }
}

export class Plaza extends DurableObject{
  constructor(ctx,env){super(ctx,env);this.mesa=new Mesa()}
  async fetch(request){
    if(request.headers.get('Upgrade')!=='websocket')return new Response('Se espera WebSocket',{status:426})
    if(this.ctx.getWebSockets().length>=CUPO){
      const mudo=this.mesa.mudo(this.ctx.getWebSockets())
      if(!mudo)return new Response('Sala llena',{status:403})
      this.salir(mudo)
    }
    const [cliente,servidor]=Object.values(new WebSocketPair())
    this.ctx.acceptWebSocket(servidor)
    this.mesa.sumar(servidor,this.ctx.getWebSockets())
    return new Response(null,{status:101,webSocket:cliente})
  }
  webSocketMessage(ws,texto){
    if(this.mesa.recibir(ws,texto,this.ctx.getWebSockets())===false)try{ws.close(1008,'Demasiados mensajes')}catch{}
  }
  webSocketClose(ws){this.salir(ws)}
  webSocketError(ws){this.salir(ws)}
  salir(ws){
    this.mesa.salir(ws,this.ctx.getWebSockets())
    try{ws.close()}catch{}
  }
}

// Una por jugador: su número es su nombre. Sin registrar no escribe nada, así que probar números al azar no deja rastro.
export class Cedula extends DurableObject{
  constructor(ctx,env){super(ctx,env);this.cuenta=new Cuenta(ctx.storage.kv.get('cuenta'),c=>ctx.storage.kv.put('cuenta',c))}
  async atender(accion,m){
    if(accion==='tomar')return this.tomar(m)
    const r=await this.cuenta[accion](m)
    // Una compra que se cortó en la mitad se termina aquí.
    if(r.estado===200&&this.cuenta.c.reserva)await this.terminar().then(()=>{r.cuenta=this.cuenta.estado()},()=>{})
    return r
  }
  async tomar({ficha,cosa}){
    const q=this.cuenta
    if(!await q.vigente(ficha))return {estado:401}
    const mal=q.reservar(cosa)
    if(mal)return mal
    const mia=await this.terminar()
    return {estado:mia?200:409,cuenta:q.estado()}
  }
  async terminar(){
    const {numero,nombre,reserva}=this.cuenta.c
    const catastro=this.env.CATASTROS.get(this.env.CATASTROS.idFromName(reserva.temporada))
    return this.cuenta.cerrarReserva(reserva,await catastro.tomar(reserva.cosa,numero,nombre))
  }
}

// Uno por temporada. Se borra solo dos meses después de que termina.
export class Catastro extends DurableObject{
  constructor(ctx,env){super(ctx,env);this.registro=new Registro(ctx.storage.kv)}
  async tomar(cosa,numero,nombre){
    if(await this.ctx.storage.getAlarm()===null)await this.ctx.storage.setAlarm(finTemporada(Date.now())+60*864e5)
    return this.registro.tomar(cosa,numero,nombre)
  }
  quien(cosas){return this.registro.quien(cosas)}
  async alarm(){await this.ctx.storage.deleteAll()}
}

const ACCIONES=new Set(['crear','entrar','rescatar','guardar','tomar']),CON_CLAVE=new Set(['crear','entrar','rescatar']),CUERPO=20000
async function cedula(request,env,accion){
  const origen=request.headers.get('Origin')
  const responder=({estado,...m})=>new Response(JSON.stringify(m),{status:estado,headers:{'content-type':'application/json','access-control-allow-origin':origen,vary:'Origin','cache-control':'no-store'}})
  if(request.method!=='POST'||!ACCIONES.has(accion))return responder({estado:404})
  if(Number(request.headers.get('content-length')||Infinity)>CUERPO)return responder({estado:413})
  // Adivinar claves o registrar por montones desde una misma conexión.
  if(CON_CLAVE.has(accion)&&env.FRENO&&!(await env.FRENO.limit({key:request.headers.get('cf-connecting-ip')||'sin'})).success)return responder({estado:429,espera:60})
  let m;try{m=JSON.parse(await request.text())}catch{return responder({estado:400})}
  if(!m||typeof m!=='object'||!es(NUMERO,m.numero))return responder({estado:accion==='crear'?400:401})
  if(accion==='tomar'&&!Object.hasOwn(UNICAS,m.cosa))return responder({estado:404})
  try{return responder(await env.CEDULAS.get(env.CEDULAS.idFromName(m.numero)).atender(accion,m))}
  catch(e){console.error(e);return responder({estado:503})}
}

export default{
  async fetch(request,env){
    const url=new URL(request.url)
    const accion=url.pathname.match(/^\/cedula\/([a-z]{1,16})$/)?.[1]
    const m=url.pathname.match(/^\/(sala|plaza)\/([\w-]{1,32})$/)
    if(!m&&!accion)return new Response('Bogotown · salas multijugador',{headers:{'content-type':'text/plain; charset=utf-8'}})
    if(!deCasa(request.headers.get('Origin')))return new Response('Estas salas son de bogo.town',{status:403})
    if(accion)return cedula(request,env,accion)
    const salas=m[1]==='plaza'?env.PLAZAS:env.SALAS
    const sala=salas.get(salas.idFromName(m[2].toLowerCase()))
    return sala.fetch(request)
  }
}
