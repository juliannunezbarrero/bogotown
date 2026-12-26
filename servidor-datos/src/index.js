// Recibe la medición del juego (dist/uso.js) y la guarda en D1: una fila por partida, que cada envío
// de la misma partida pone al día. Sólo recibe: no hay ninguna ruta para leer. Se consulta con source/uso.mjs.
// No guarda la dirección IP ni el agente de usuario completo. La IP sólo pasa por el freno de abuso, en memoria.
import {CAMPOS,validar} from './campos.js'

const ORIGENES=new Set(['https://bogo.town','https://www.bogo.town']),MAXIMO=8192
const columnas=Object.keys(CAMPOS)
// envio va de 1 a 12 y sólo entra si es mayor que el guardado: ese es el tope por partida, y un aviso atrasado no pisa al nuevo.
const GUARDAR=`INSERT INTO sesiones (dia,hora,creada,ultimo_aviso,pais,${columnas}) VALUES (date('now','-5 hours'),CAST(strftime('%H','now','-5 hours') AS INTEGER),unixepoch(),unixepoch(),?,${columnas.map(()=>'?')})
 ON CONFLICT (id) DO UPDATE SET ${columnas.filter(c=>c!=='id').map(c=>c+'=excluded.'+c)},ultimo_aviso=excluded.ultimo_aviso WHERE excluded.envio>sesiones.envio`

const responder=estado=>new Response(null,{status:estado})

// El tamaño que anuncia la petición puede mentir o faltar: se cuenta al leer.
async function leer(request){
  if(Number(request.headers.get('content-length'))>MAXIMO||!request.body)return null
  const lector=request.body.getReader(),partes=new Uint8Array(MAXIMO)
  let n=0
  for(;;){
    const {done,value}=await lector.read()
    if(done)return new TextDecoder().decode(partes.subarray(0,n))
    if(n+value.length>MAXIMO){await lector.cancel();return null}
    partes.set(value,n);n+=value.length
  }
}

export default{
  async fetch(request,env){
    if(new URL(request.url).pathname!=='/')return responder(404)
    if(request.method!=='POST')return responder(405)
    if(!ORIGENES.has(request.headers.get('origin')))return responder(403)
    try{
      if(env.FRENO&&!(await env.FRENO.limit({key:request.headers.get('cf-connecting-ip')||'sin'})).success)return responder(429)
      const texto=await leer(request)
      if(texto===null)return responder(413)
      let datos;try{datos=JSON.parse(texto)}catch{return responder(400)}
      const fila=validar(datos)
      if(!fila)return responder(400)
      const pais=/^[A-Z][A-Z0-9]$/.test(request.cf?.country)?request.cf.country:null
      await env.DATOS.prepare(GUARDAR).bind(pais,...fila).run()
      return responder(204)
    }catch{return responder(503)}
  },
  // Cada madrugada se borra lo que ya cumplió 13 meses.
  async scheduled(evento,env){
    await env.DATOS.prepare(`DELETE FROM sesiones WHERE dia<date('now','-5 hours','-13 months')`).run()
  }
}
