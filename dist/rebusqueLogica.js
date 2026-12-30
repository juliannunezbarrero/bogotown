// Reglas de «Vida bogotana»: el día, la plata, la mercancía, la demanda y el guardado. Sin dibujo ni interfaz
// (rebusque.js), para probarlo en Node (source/prueba_rebusque.mjs). La caja es propia: no toca la plata del juego.
export const SEG_HORA=720/17 // de 5 a. m. a 10 p. m. en unos 12 minutos
export const INSUMOS={cafe:{paquete:10,precio:3000},vasos:{paquete:20,precio:1200},agua:{paquete:6,precio:5400},pan:{paquete:10,precio:4000}}
// Precio suave, justo y alto. «pan» es tinto con pan.
export const PRECIOS=[{tinto:1000,pan:2200,agua:1500},{tinto:1500,pan:2900,agua:2000},{tinto:2000,pan:3600,agua:2600}]
const GASTA={tinto:{cafe:1,vasos:1},pan:{cafe:1,vasos:1,pan:1},agua:{agua:1}}
// Quién pasa por cada clase de esquina: personas por hora en la mañana, al mediodía y en la tarde; cuánto
// compran según el precio, y qué piden.
export const TIPOS={
 paradero:{horas:[10,1.5,5],precio:[1.9,1,.35],pide:{tinto:.4,pan:.45,agua:.15}},
 oficinas:{horas:[3,5,3],precio:[1.15,1,.75],pide:{tinto:.55,pan:.25,agua:.2}},
 parque:{horas:[2,2.5,9],precio:[1.45,1,.55],pide:{tinto:.25,pan:.3,agua:.45}}
}
// Puntos sobre el andén (x, z del juego) y hacia dónde crece la fila (a). La prueba los revisa con las celdas reales.
const P=(x,z,a,nombre,tipo,l=1)=>({x,z,a,nombre,tipo,l})
export const BARRIOS={
 centro:{nombre:'Centro',arriendo:56000,gente:1.05,proveedor:P(1885,8858,-3.09,'Doña Rosalba'),esquinas:[
  P(1790,8798,1.62,'Calle 12 con Carrera 7','paradero'),P(1876,8804,1.67,'Carrera 6 con Calle 12','oficinas'),P(1880,8923,2.79,'Carrera 6 con Calle 11','parque')]},
 chapinero:{nombre:'Chapinero',arriendo:58000,gente:1.1,proveedor:P(345,3285,2.82,'Don Álvaro'),esquinas:[
  P(381.5,3438,-.91,'Carrera 13 con Calle 61','paradero'),P(447,3330.5,1.22,'Calle 62 con Carrera 11','oficinas'),P(366,3349.5,.69,'Calle 62 con Carrera 13','parque')]},
 kennedy:{nombre:'Kennedy',arriendo:54000,gente:1,proveedor:P(-6978,10909,.91,'Doña Yaneth'),esquinas:[
  P(-7054,10908,2.1,'Calle 40D Sur con Transversal 78A','paradero'),P(-6996,10983,.91,'Transversal 77A con Calle 40D Sur','oficinas'),P(-7024,10948,2.5,'Calle 40D Sur con Transversal 78','parque',-1)]},
 bolivar:{nombre:'Ciudad Bolívar',arriendo:52000,gente:.97,proveedor:P(-2438,16943,-1.73,'Don Eusebio'),esquinas:[
  P(-2469.5,16854.5,2.4,'Carrera 17M con Calle 66A Sur','paradero'),P(-2470,16794.5,.54,'Calle 66 Sur con Transversal 17M','oficinas',-1),P(-2394.5,16878.5,2.4,'Calle 67 Sur con Carrera 17K','parque')]}
}
const INICIAL=40000,FIN=22,CIERRA=20,COLA=4,RECARGO=1.4
const limitar=(v,a,b,d)=>Number.isFinite(v)?Math.max(a,Math.min(b,v)):d
// Azar con semilla: el estado vive en la partida (mulberry32).
function azar(e){
 let s=e.azar=e.azar+0x6D2B79F5|0;s=Math.imul(s^s>>>15,1|s);s=s+Math.imul(s^s>>>7,61|s)^s
 return ((s^s>>>14)>>>0)/4294967296
}
export function nueva(semilla,barrio){
 const e={v:1,semilla:semilla>>>0,azar:semilla>>>0,barrio:'centro',dia:1,hora:5,fase:'dia',plata:INICIAL,deuda:0,
  inventario:{cafe:0,vasos:0,agua:0,pan:0},precio:1,esquina:0,napa:false,clientela:1,cola:[],espera:0,ocupado:0,hoy:vacio(),cuentas:null}
 const ids=Object.keys(BARRIOS),sorteo=ids[Math.floor(azar(e)*ids.length)]
 e.barrio=barrio||sorteo
 return e
}
const vacio=()=>({ventas:0,ingresos:0,compras:0,perdidos:0})
// El guardado viene de fuera: se revisa aquí y adentro se confía. null si no sirve.
export function leer(texto){
 let d
 try{d=JSON.parse(texto)}catch{return null}
 if(d?.v!==1||!Object.hasOwn(BARRIOS,d.barrio)||!(d.dia>=1)||!(d.plata>=0))return null
 const e=nueva(d.semilla,d.barrio),n=BARRIOS[d.barrio].esquinas.length
 e.azar=d.azar|0;e.dia=Math.floor(d.dia);e.plata=Math.round(d.plata)
 e.hora=limitar(d.hora,5,FIN,5);e.deuda=Math.round(limitar(d.deuda,0,1e9,0))
 e.fase=d.fase==='cuentas'&&d.cuentas?'cuentas':'dia';e.cuentas=e.fase==='cuentas'?d.cuentas:null
 for(const k in e.inventario)e.inventario[k]=Math.floor(limitar(d.inventario?.[k],0,9999,0))
 e.precio=PRECIOS[d.precio]?d.precio:1
 e.esquina=Number.isInteger(d.esquina)&&d.esquina>=0&&d.esquina<n?d.esquina:0
 e.napa=d.napa===true
 e.clientela=limitar(d.clientela,.6,1.6,1)
 if(Array.isArray(d.cola))e.cola=d.cola.filter(q=>q&&Object.hasOwn(GASTA,q.pide)&&q.espera>0&&q.paciencia>0).slice(0,COLA)
 e.espera=limitar(d.espera,0,1e4,0);e.ocupado=limitar(d.ocupado,0,10,0)
 for(const k in e.hoy)e.hoy[k]=limitar(d.hoy?.[k],0,1e9,0)
 return e
}
export function clima(e){
 if(e.dia===1)return 'frio'
 // Aparte del azar de los clientes: el día tiene el mismo clima se juegue como se juegue.
 const s=Math.imul((e.semilla^Math.imul(e.dia,2654435761))>>>0,2246822519)>>>0
 return ['frio','sol','lluvia'][(s>>>9)%3]
}
export const franja=h=>h<10?0:h<17?1:2
const CLIMA={frio:{gente:1,tinto:1.3,pan:1.3,agua:.35},sol:{gente:1,tinto:.7,pan:.7,agua:2.4},lluvia:{gente:.75,tinto:1.3,pan:1.1,agua:.25}}
// Personas que llegan al puesto por hora de juego.
export function ritmo(tipo,hora,precio,tiempo,clientela){
 if(hora>=CIERRA)return 0
 const t=TIPOS[tipo],base=hora<7?t.horas[0]*.35:t.horas[franja(hora)]
 return base*t.precio[precio]*CLIMA[tiempo].gente*clientela
}
export const arriendo=e=>Math.round(BARRIOS[e.barrio].arriendo*(1+.07*Math.min(e.dia-1,8))/100)*100
const paciencia=e=>Math.max(11,18-e.dia)
// Dónde van el carrito y la fila de una esquina, medidos desde quien atiende y hacia q.a: la fila en diagonal hacia el
// lado q.l (1 derecha, -1 izquierda) y el carrito hacia el otro. La usan el dibujo y la prueba.
export function puestoDe(q){
 const s=Math.sin(q.a),c=Math.cos(q.a),en=(f,d)=>({x:q.x+s*f+c*d*q.l,z:q.z-c*f+s*d*q.l})
 return {carro:en(.65,-.8),fila:[0,1,2].map(i=>en(1.9+.85*i,.75+.4*i))}
}
export const enPuesto=(e,x,z)=>{const q=BARRIOS[e.barrio].esquinas[e.esquina];return Math.hypot(x-q.x,z-q.z)<6}
export const precioInsumo=(e,k)=>Math.round(INSUMOS[k].precio*(e.hora<7?1:RECARGO)/100)*100
// 'pagado', 'fiado' (café o vasos cuando no queda ni plata ni con qué arrancar) o null.
export function comprar(e,k){
 if(!Object.hasOwn(INSUMOS,k)||e.fase!=='dia')return null
 const precio=precioInsumo(e,k),paga=e.plata>=precio
 if(!paga&&!((k==='cafe'||k==='vasos')&&!e.inventario[k]))return null
 if(paga){e.plata-=precio;e.hoy.compras+=precio}else e.deuda+=precio
 e.inventario[k]+=INSUMOS[k].paquete
 return paga?'pagado':'fiado'
}
const fama=(e,d)=>{e.clientela=limitar(e.clientela+d,.6,1.6,1)}
function pedido(e,tipo){
 const pesos=Object.entries(TIPOS[tipo].pide).map(([k,v])=>[k,v*CLIMA[clima(e)][k]])
 let r=azar(e)*pesos.reduce((a,[,v])=>a+v,0)
 for(const [k,v] of pesos)if((r-=v)<0)return k
 return 'tinto'
}
// Avanza el reloj dt segundos. presente: hay alguien atendiendo el puesto. Devuelve cuántos llegaron y se fueron.
export function tic(e,dt,presente){
 const r={llegan:0,idos:0}
 if(e.fase!=='dia')return r
 e.hora=Math.min(FIN,e.hora+dt/SEG_HORA)
 e.ocupado=Math.max(0,e.ocupado-dt)
 for(let i=e.cola.length;i--;){
  const q=e.cola[i];q.espera-=dt
  if(presente&&q.espera>0&&e.hora<CIERRA)continue
  e.cola.splice(i,1)
  if(e.hora<CIERRA){r.idos++;e.hoy.perdidos++;fama(e,presente?-.012:-.006)}
 }
 if(!presente){e.espera=0;return r}
 const tipo=BARRIOS[e.barrio].esquinas[e.esquina].tipo
 const porHora=ritmo(tipo,e.hora,e.precio,clima(e),e.clientela)*BARRIOS[e.barrio].gente
 if(!porHora)return r
 // Llegadas de Poisson: se sortea cuántos turnos faltan y se gastan al ritmo de la hora.
 if(e.espera<=0)e.espera=.25-Math.log(1-azar(e))*.75
 e.espera-=dt*porHora/SEG_HORA
 if(e.espera<=0&&e.cola.length<COLA){
  const p=paciencia(e)
  e.cola.push({pide:pedido(e,tipo),espera:p,paciencia:p});r.llegan++
 }
 return r
}
// Atiende a quien va primero: {venta,pide}, {falta,pide} si no hay con qué, o null si no hay nadie o se está sirviendo.
export function atender(e){
 const q=e.cola[0]
 if(!q||e.ocupado>0||e.fase!=='dia')return null
 e.cola.shift()
 const falta=Object.keys(GASTA[q.pide]).find(k=>e.inventario[k]<GASTA[q.pide][k])
 if(falta){e.hoy.perdidos++;fama(e,-.012);return {falta,pide:q.pide}}
 for(const k in GASTA[q.pide])e.inventario[k]-=GASTA[q.pide][k]
 const venta=PRECIOS[e.precio][q.pide]
 e.plata+=venta;e.hoy.ventas++;e.hoy.ingresos+=venta
 const napa=e.napa&&q.pide==='tinto'&&e.inventario.pan>0
 if(napa)e.inventario.pan--
 // Atender rápido y con ñapa hace clientela; cobrar caro la gasta.
 fama(e,(napa?.03:.001)+(q.espera>q.paciencia/2?.002:0)+(e.precio===0?.001:e.precio===2?-.004:0))
 e.ocupado=q.pide==='pan'||napa?1.6:1.1
 return {venta,pide:q.pide,napa}
}
// Cuentas del día. Lo que no alcance queda debiéndose (con interés) y se nota en la clientela.
export function cerrar(e){
 if(e.fase==='cuentas')return e.cuentas
 const renta=arriendo(e),interes=Math.round(e.deuda*.1),total=renta+e.deuda+interes
 const pagado=Math.min(e.plata,total),falto=total-pagado
 e.cuentas={...e.hoy,dia:e.dia,arriendo:renta,deudaVieja:e.deuda,interes,pagado,falto,panPerdido:e.inventario.pan}
 // La deuda tiene tope (dos arriendos): el casero perdona lo demás y la partida no se vuelve un pozo.
 e.plata-=pagado;e.deuda=Math.min(falto,renta*2);e.inventario.pan=0;e.cola=[]
 // No pagar se sabe en la cuadra.
 if(falto)fama(e,-.1)
 e.fase='cuentas'
 return e.cuentas
}
export function siguiente(e){
 if(e.fase!=='cuentas')return
 e.dia++;e.hora=5;e.fase='dia';e.cuentas=null;e.hoy=vacio();e.espera=e.ocupado=0
 // Si no hay plata ni con qué arrancar, el proveedor fía lo mínimo: la partida no se acaba.
 for(const k of ['cafe','vasos'])if(!e.inventario[k]&&e.plata<precioInsumo(e,k))comprar(e,k)
}
