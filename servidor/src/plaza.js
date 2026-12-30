// Sala grande. En vez de reenviar cada posición a cada jugador (con 50 serían 24.500 mensajes por segundo), junta las
// que van llegando y manda a cada uno un solo paquete, diez veces por segundo como mucho. No usa relojes: el paquete
// sale con el mensaje que llega, así la sala puede dormir cuando nadie se mueve. No guarda nada en disco.
// Del navegador llegan, con un campo t:
//   entrar {nombre}  ·  p {d:[x,z,n,h,a,v,s,m,ap,pi,sa]}  ·  f {ve,b,v}  ·  tiro · puno · golpe {a,daño,p} · baja {a} · cae · chat · partida
// y salen: hola {id,jugadores}  ·  l {j:[[id,...d],...]}  ·  los demás con de:<id del que manda>  ·  sale {de}
export const CUPO=50,LARGO=1024
// Las salas son para quien juega en bogo.town, y para quien prueba el juego en su computador o en su red. El navegador dice en Origin de
// qué página viene la conexión y la página no lo puede cambiar. Un programa sí: contra eso está el freno de abajo.
export const deCasa=origen=>/^https?:\/\/(bogo\.town|localhost|127\.0\.0\.1|\[::1\]|192\.168\.\d+\.\d+)(:\d+)?$/.test(origen||'')
const CADA=95,CERCA=450,LEJOS=10,DATOS=11
// Freno por jugador: una ráfaga de 120 mensajes y 60 por segundo sostenidos. Un jugador normal manda unos 12, y con
// ametralladora, 35. A quien siga pasándose se le cierra la conexión.
const RAFAGA=120,RITMO=60,PACIENCIA=400
// Chat, partidas y caídas: ocho seguidas y luego una por segundo. Un golpe sólo vale a menos de ALCANCE metros.
const POCAS=8,LENTAS=new Set(['chat','partida','cae']),ALCANCE=200
const REENVIAR=new Set(['tiro','puno','golpe','baja','cae','chat','partida'])

export class Mesa{
 constructor(ahora=()=>Date.now()){this.ahora=ahora;this.gente=new Map();this.ultimo=0;this.vuelta=0}
 // Al despertar de una siesta se perdió la memoria: el id y el nombre vienen pegados a la conexión.
 recordar(ws){
  let j=this.gente.get(ws)
  if(!j){
   const {id,nombre='',f=null}=ws.deserializeAttachment()||{}
   this.gente.set(ws,j={ws,id,nombre,d:null,f,pocas:POCAS,golpeo:null,nuevo:false,fichas:RAFAGA,visto:this.ahora(),sobra:0})
  }
  return j
 }
 sumar(ws,todos){
  const usados=new Set(todos.filter(w=>w!==ws).map(w=>this.recordar(w).id))
  let id;do id=Math.random().toString(36).slice(2,7);while(id.length<5||usados.has(id))
  ws.serializeAttachment({id,nombre:''})
  this.recordar(ws)
  ws.send(JSON.stringify({t:'hola',v:2,id,cupo:CUPO,jugadores:todos.filter(w=>w!==ws).map(w=>this.recordar(w)).filter(j=>j.nombre).map(j=>({id:j.id,nombre:j.nombre,d:j.d,f:j.f}))}))
 }
 // false: hay que cerrar esta conexión.
 frenar(j){
  const t=this.ahora()
  j.fichas=Math.min(RAFAGA,j.fichas+(t-j.visto)*RITMO/1000);j.pocas=Math.min(POCAS,j.pocas+(t-j.visto)/1000);j.visto=t
  if(j.fichas>=1){j.fichas--;j.sobra=Math.max(0,j.sobra-.5);return true}
  j.sobra++
  return j.sobra<=PACIENCIA?null:false
 }
 mandar(j,texto){try{j.ws.send(texto)}catch{}}
 recibir(ws,texto,todos){
  const j=this.recordar(ws),paso=this.frenar(j)
  if(!paso)return paso
  if(typeof texto!=='string'||texto.length>LARGO)return true
  let m;try{m=JSON.parse(texto)}catch{return true}
  if(!m||typeof m!=='object')return true
  if(m.t==='p'){
   if(!j.nombre||!Array.isArray(m.d)||m.d.length!==DATOS||!m.d.every(Number.isFinite))return true
   j.d=m.d;j.nuevo=true
   if(this.ahora()-this.ultimo>=CADA)this.repartir(todos)
   return true
  }
  if(m.t==='entrar'){
   const estaba=!!j.nombre
   j.nombre=(typeof m.nombre==='string'?m.nombre:'').replace(/[\u0000-\u001f]/g,'').trim().slice(0,18)||'Jugador'
   ws.serializeAttachment({id:j.id,nombre:j.nombre,f:j.f})
   if(!estaba)this.avisar(j,JSON.stringify({t:'entrar',de:j.id,nombre:j.nombre}),todos)
   return true
  }
  if(!j.nombre)return true
  if(m.t==='f'){
   j.f={ve:typeof m.ve==='string'?m.ve.slice(0,40):'',b:Number.isSafeInteger(m.b)&&m.b>=0?m.b:0,v:Number.isInteger(m.v)&&m.v>=0&&m.v<=100?m.v:100}
   ws.serializeAttachment({id:j.id,nombre:j.nombre,f:j.f})
   this.avisar(j,JSON.stringify({t:'f',de:j.id,...j.f}),todos)
   return true
  }
  if(!REENVIAR.has(m.t))return true
  if(LENTAS.has(m.t)){if(j.pocas<1)return true;j.pocas--}
  m.de=j.id
  const salida=JSON.stringify(m),solo=m.t==='golpe'||m.t==='baja'
  for(const w of todos){
   const o=this.recordar(w)
   if(o===j||solo&&o.id!==m.a)continue
   // La baja sólo la concede quien acaba de recibir un golpe de ese jugador.
   if(m.t==='golpe'){if(!j.d||!o.d||!this.cerca(j,o,ALCANCE))continue;o.golpeo=j.id}
   if(m.t==='baja'){if(j.golpeo!==o.id)continue;j.golpeo=null}
   if((m.t==='tiro'||m.t==='puno')&&!this.cerca(j,o))continue
   this.mandar(o,salida)
  }
  return true
 }
 cerca(a,b,d=CERCA){return !a.d||!b.d||Math.hypot(a.d[0]-b.d[0],a.d[1]-b.d[1])<d}
 avisar(j,texto,todos){for(const w of todos)if(w!==j.ws)this.mandar(this.recordar(w),texto)}
 // De los que están lejos se manda una de cada diez: alcanza para el mapa y la lista.
 repartir(todos){
  this.ultimo=this.ahora();this.vuelta++
  const movidos=[]
  for(const w of todos){const j=this.recordar(w);if(j.nuevo||j.debe){movidos.push([j,JSON.stringify([j.id,...j.d])]);j.debe=true}}
  const lejos=this.vuelta%LEJOS===0
  for(const w of todos){
   const o=this.recordar(w),partes=[]
   for(const [j,texto] of movidos)if(j!==o&&(lejos||j.nuevo&&this.cerca(j,o)))partes.push(texto)
   if(partes.length)this.mandar(o,'{"t":"l","j":['+partes.join(',')+']}')
  }
  for(const [j] of movidos){j.nuevo=false;if(lejos)j.debe=false}
 }
 // Con la sala llena, el puesto de quien no se presentó en 15 s o lleva dos minutos callado (celular bloqueado, red caída).
 mudo(todos){
  const t=this.ahora()
  return todos.map(w=>this.recordar(w)).filter(j=>t-j.visto>(j.nombre?120e3:15e3)).sort((a,b)=>a.visto-b.visto)[0]?.ws
 }
 salir(ws,todos){
  const j=this.gente.get(ws)??this.recordar(ws)
  this.gente.delete(ws)
  if(j.nombre)this.avisar(j,JSON.stringify({t:'sale',de:j.id}),todos.filter(w=>w!==ws))
 }
}
