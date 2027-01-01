// Ranking del tejo. Todo entra por POST con JSON, para que el código del jugador nunca quede en una dirección:
//  /serie  → {id,semilla}: una serie nueva, con la semilla del pulso.
//  /marca  {serie,codigo,apodo,cancha,tiros} → {puntos,tabla,yo}: vuelve a simular los diez tiros y cuenta él.
//  /tabla  {codigo?} → {tabla,yo,duros}   ·   /borrar {codigo}
// No guarda la dirección IP: sólo pasa por el freno de abuso, en memoria.
import {contarSerie} from '../../dist/tejoPartido.js'
import {apodoLimpio} from './apodo.js'

const ORIGENES=new Set(['https://bogo.town','https://www.bogo.town']),MAXIMO=4096,HORA=3600000,DIA=24*HORA
const CANCHAS=new Set(['embajada']),CODIGO=/^[0-9a-f]{32}$/,ID=/^[0-9a-f-]{36}$/
// Menos de esto no alcanza para diez lanzamientos.
const MINIMO=20000
// El lunes de la semana, en hora de Bogotá (UTC-5 todo el año).
export function semana(ms){
  const d=new Date(ms-5*HORA);d.setUTCDate(d.getUTCDate()-(d.getUTCDay()+6)%7)
  return d.toISOString().slice(0,10)
}
async function huella(codigo){
  const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(codigo))
  return Array.from(new Uint8Array(b),n=>n.toString(16).padStart(2,'0')).join('')
}
// El tamaño que anuncia la petición puede mentir o faltar: se cuenta al leer.
async function leer(request){
  if(Number(request.headers.get('content-length'))>MAXIMO)return null
  if(!request.body)return ''
  const lector=request.body.getReader(),partes=new Uint8Array(MAXIMO)
  let n=0
  for(;;){
    const {done,value}=await lector.read()
    if(done)return new TextDecoder().decode(partes.subarray(0,n))
    if(n+value.length>MAXIMO){await lector.cancel();return null}
    partes.set(value,n);n+=value.length
  }
}
const quien=async(db,codigo)=>CODIGO.test(codigo)?(await db.prepare('SELECT numero FROM jugadores WHERE huella=?').bind(await huella(codigo)).first())?.numero??null:null

async function tablero(db,jugador,ahora){
  const s=semana(ahora)
  const {results}=await db.prepare('SELECT j.numero,j.apodo,m.puntos FROM marcas m JOIN jugadores j ON j.numero=m.jugador WHERE m.semana=? ORDER BY m.puntos DESC,m.fecha,m.jugador LIMIT 10').bind(s).all()
  const veces={};for(const r of results){const k=r.apodo.toLowerCase();veces[k]=(veces[k]||0)+1}
  const tabla=results.map(r=>({apodo:veces[r.apodo.toLowerCase()]>1?r.apodo+' #'+r.numero:r.apodo,puntos:r.puntos,...(r.numero===jugador?{yo:true}:{})}))
  const duros={}
  for(const c of CANCHAS){
    const r=await db.prepare('SELECT j.apodo,m.puntos FROM marcas m JOIN jugadores j ON j.numero=m.jugador WHERE m.semana=? AND m.cancha=? ORDER BY m.puntos DESC,m.fecha,m.jugador LIMIT 1').bind(s,c).first()
    if(r)duros[c]={apodo:r.apodo,puntos:r.puntos}
  }
  let yo=null
  const mia=jugador===null?null:await db.prepare('SELECT puntos,fecha FROM marcas WHERE semana=? AND jugador=?').bind(s,jugador).first()
  if(mia){
    const ANTES='m.semana=? AND (m.puntos>? OR (m.puntos=? AND (m.fecha<? OR (m.fecha=? AND m.jugador<?))))',v=[s,mia.puntos,mia.puntos,mia.fecha,mia.fecha,jugador]
    const {n}=await db.prepare('SELECT count(*) n FROM marcas m WHERE '+ANTES).bind(...v).first()
    const q=n?await db.prepare('SELECT j.apodo,m.puntos FROM marcas m JOIN jugadores j ON j.numero=m.jugador WHERE '+ANTES+' ORDER BY m.puntos,m.fecha DESC,m.jugador DESC LIMIT 1').bind(...v).first():null
    // En empate manda quien llegó primero: para pasarlo hay que hacer uno más.
    yo={puesto:n+1,puntos:mia.puntos,...(q?{falta:q.puntos-mia.puntos+1,pasar:q.apodo}:{})}
  }
  return {semana:s,tabla,yo,duros}
}

const RUTAS={
  async '/serie'(db,_,ahora){
    const id=crypto.randomUUID(),semilla=crypto.getRandomValues(new Uint32Array(1))[0]>>>1
    await db.prepare('INSERT INTO series (id,semilla,creada) VALUES (?,?,?)').bind(id,semilla,ahora).run()
    return [200,{id,semilla}]
  },
  async '/marca'(db,q,ahora){
    if(!CODIGO.test(q.codigo)||!ID.test(q.serie)||!CANCHAS.has(q.cancha))return [400]
    const apodo=apodoLimpio(q.apodo)
    if(!apodo)return [422,{error:'apodo'}]
    const serie=await db.prepare('SELECT semilla,creada FROM series WHERE id=?').bind(q.serie).first()
    if(!serie||ahora-serie.creada>HORA||ahora-serie.creada<MINIMO)return [409,{error:'serie'}]
    const puntos=contarSerie(q.tiros,serie.semilla)
    if(puntos===null)return [400]
    // Se gasta al final: un apodo rechazado no bota la serie. Si llega dos veces a la vez, sólo una la encuentra.
    if(!await db.prepare('DELETE FROM series WHERE id=? RETURNING id').bind(q.serie).first())return [409,{error:'serie'}]
    const {numero}=await db.prepare('INSERT INTO jugadores (huella,apodo) VALUES (?,?) ON CONFLICT (huella) DO UPDATE SET apodo=excluded.apodo RETURNING numero').bind(await huella(q.codigo),apodo).first()
    if(puntos)await db.prepare(`INSERT INTO marcas (semana,jugador,cancha,puntos,tiros,fecha) VALUES (?,?,?,?,?,?)
      ON CONFLICT (semana,jugador) DO UPDATE SET cancha=excluded.cancha,puntos=excluded.puntos,tiros=excluded.tiros,fecha=excluded.fecha WHERE excluded.puntos>marcas.puntos`)
      .bind(semana(ahora),numero,q.cancha,puntos,JSON.stringify(q.tiros),ahora).run()
    return [200,{puntos,apodo,...await tablero(db,numero,ahora)}]
  },
  async '/tabla'(db,q,ahora){return [200,await tablero(db,await quien(db,q.codigo),ahora)]},
  async '/borrar'(db,q){
    const numero=await quien(db,q.codigo)
    if(numero!==null){
      await db.prepare('DELETE FROM marcas WHERE jugador=?').bind(numero).run()
      await db.prepare('DELETE FROM jugadores WHERE numero=?').bind(numero).run()
    }
    return [200,{}]
  }
}

export default{
  // LOCAL sólo lo pone source/ranking_local.mjs: deja entrar al juego servido en este computador.
  async fetch(request,env){
    const origen=request.headers.get('origin')||'',vale=ORIGENES.has(origen)||env.LOCAL&&/^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(origen)
    const responder=(estado,cuerpo)=>new Response(cuerpo?JSON.stringify(cuerpo):null,{status:estado,headers:{'cache-control':'no-store',vary:'origin',...(cuerpo?{'content-type':'application/json'}:{}),...(vale?{'access-control-allow-origin':origen}:{})}})
    const ruta=new URL(request.url).pathname
    if(!Object.hasOwn(RUTAS,ruta))return responder(404)
    if(request.method!=='POST')return responder(405)
    if(!vale)return responder(403)
    try{
      if(env.FRENO&&!(await env.FRENO.limit({key:request.headers.get('cf-connecting-ip')||'sin'})).success)return responder(429)
      const texto=await leer(request)
      if(texto===null)return responder(413)
      let datos;try{datos=JSON.parse(texto||'{}')}catch{return responder(400)}
      if(!datos||typeof datos!=='object'||Array.isArray(datos))return responder(400)
      return responder(...await RUTAS[ruta](env.TEJO,datos,env.AHORA?.()??Date.now()))
    }catch{return responder(503)}
  },
  // Cada madrugada se borra lo que cumplió ocho semanas, quien se quedó sin marcas y las series que nadie terminó.
  async scheduled(evento,env){
    const ahora=env.AHORA?.()??Date.now()
    await env.TEJO.prepare('DELETE FROM marcas WHERE semana<?').bind(semana(ahora-56*DIA)).run()
    await env.TEJO.prepare('DELETE FROM jugadores WHERE numero NOT IN (SELECT jugador FROM marcas)').run()
    await env.TEJO.prepare('DELETE FROM series WHERE creada<?').bind(ahora-DIA).run()
  }
}
