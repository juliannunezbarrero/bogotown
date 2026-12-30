// Plaza es la sala de hoy (plaza.js). Sala es la anterior y se conserva para quien tenga abierta una versión vieja del
// juego: hablan distinto y no se mezclan.
// Cada sala es un Durable Object que reenvía los mensajes de un jugador a los demás.
// No guarda nada: el estado vive en los navegadores. Mensajes en JSON con un campo t:
//   entrar {nombre}  ·  pos {...}  ·  tiro {...}  ·  golpe {a,daño}  ·  baja {a}
// El servidor les agrega de: <id del que manda>. golpe y baja van solo al jugador a.
import {DurableObject} from 'cloudflare:workers'
import {CUPO,Mesa,deCasa} from './plaza.js'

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

export default{
  async fetch(request,env){
    const url=new URL(request.url)
    const m=url.pathname.match(/^\/(sala|plaza)\/([\w-]{1,32})$/)
    if(!m)return new Response('Bogotown · salas multijugador',{headers:{'content-type':'text/plain; charset=utf-8'}})
    if(!deCasa(request.headers.get('Origin')))return new Response('Estas salas son de bogo.town',{status:403})
    const salas=m[1]==='plaza'?env.PLAZAS:env.SALAS
    const sala=salas.get(salas.idFromName(m[2].toLowerCase()))
    return sala.fetch(request)
  }
}
