// Cada sala es un Durable Object que reenvía los mensajes de un jugador a los demás.
// No guarda nada: el estado vive en los navegadores. Mensajes en JSON con un campo t:
//   entrar {nombre}  ·  pos {...}  ·  tiro {...}  ·  golpe {a,daño}  ·  baja {a}
// El servidor les agrega de: <id del que manda>. golpe y baja van solo al jugador a.
import {DurableObject} from 'cloudflare:workers'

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
    const yo=ws.deserializeAttachment()
    const salida=JSON.stringify({t:'sale',de:yo?.id})
    for(const w of this.ctx.getWebSockets())if(w!==ws)try{w.send(salida)}catch{}
    try{ws.close()}catch{}
  }
}

export default{
  async fetch(request,env){
    const url=new URL(request.url)
    const m=url.pathname.match(/^\/sala\/([\w-]{1,32})$/)
    if(!m)return new Response('Bogotown · salas multijugador',{headers:{'content-type':'text/plain; charset=utf-8'}})
    const sala=env.SALAS.get(env.SALAS.idFromName(m[1].toLowerCase()))
    return sala.fetch(request)
  }
}
