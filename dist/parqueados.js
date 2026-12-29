import {cierre} from './calzadaCerrada.js'
import {R} from './nivelGrafico.js'
import {cars, traffic, ubicarAuto, revestirAuto} from './cars.js'
import {registrarLote, vedados, cuposCerca, ocuparCupo, dejarCupo, reponer, reponerTodo} from './cupos.js'
import {parqueaderos as patio93} from './parqueo93.js'
import {bloqueo, calleCercana, carrilParalelo} from './espacio.js'
import {streetX} from './barrio.js'
import {vado16} from './dieciseis.js'
import {vado17} from './sur17.js'
import {invasionTM} from './carrilTM.js'
import {offsetPuente} from './viaductos.js'
import {hueco94} from './hundido.js'

const {abs, atan2, cos, floor, hypot, max, min, PI, sin} = Math
const paso = 16, clave = (i,j) => i*1024+j, celda = (x,z) => clave(floor(x/paso),floor(z/paso))
const ejeNucleo = (x,z) => x > -97 && x < 102 && z > -235 && z < 6
const principal = /^(?:avenida|autopista|troncal|conector|vía de servicio)\b|\b(?:puente|glorieta|viaducto)\b/i
const apartados = [-1.58,0,1.58]
const manuales = [
  [366,0,'Carrera 17',[[streetX(0,-220),-220],[streetX(0,-11),-11]],1,0],
  [353,0,'Carrera 16',[[streetX(1,-220),-220],[streetX(1,-11),-11]],1,1]
]

for(const lote of patio93)registrarLote(lote)

export function permiteParqueoEnDosSentidos(cm,clase,nombre) {
  return clase===0 && cm>=350 && cm<455 && !principal.test(nombre)
}

function azar(x,z,semilla) {
  let n = Math.imul(x,374761393) + Math.imul(z,668265263) + Math.imul(semilla,1274126177) | 0
  n = Math.imul(n ^ n >>> 13,1274126177)
  return ((n ^ n >>> 16) >>> 0) / 4294967296
}

// Las vías bajo nivel (pasos inferiores) no tienen cupos: se ubican a ras del relieve.
function ladosDe([cm,clase,nombre,,unico,manual,nivel]) {
  const w = cm*.01
  return clase > 1 || principal.test(nombre) || clase === 1 && !unico || nivel < 0 ? [] :
    manual !== undefined ? [manual === 0 ? 1 : -1] :
    unico ? w >= 4.55 || clase===1 && w>=3.41 ? [1] : w >= 3.41 ? [1,-1] : [] :
    w >= 5.55 ? [1,-1] : permiteParqueoEnDosSentidos(cm,clase,nombre) ? [1] : []
}

// El cupo i de un tramo: lo que se corre dentro de su puesto, o NaN si se queda vacío.
const fase = (bloque,fila) => azar(bloque,fila,7)*5.6
function holguraDe(bloque,fila,i,lado,clase,manual) {
  const relleno = azar(bloque,fila,i*2+lado)
  const densidad = manual!==undefined ? .82 : clase===1 ? (lado===1?.57:.25) : (lado===1?.87:.55)
  // Juntas holgadas entre grupos para dejar claros frente a accesos.
  return relleno>densidad || i%8===4 && relleno>.26 ? NaN : (relleno-.5)*.74
}

// Centros de los cupos ocupados de la calle a menos de r metros, sin descontar cruces ni obstáculos: dice qué
// orilla suelen tapar los carros. No depende de dónde esté el jugador (calleViva.js).
export function estacionados(datos,px,pz,r) {
  const lista = []
  for (const [vias] of datos) for (const via of vias) {
    const puntos = via[3], w = via[0]*.01
    let lados
    for (let i=1; i<puntos.length; i++) {
      const [x,z] = puntos[i-1], [X,Z] = puntos[i], m = r+w
      if (min(x,X)>px+m || max(x,X)<px-m || min(z,Z)>pz+m || max(z,Z)<pz-m) continue
      const l = hypot(X-x,Z-z)
      if (l<12 || !(lados??=ladosDe(via)).length) continue
      const u = (X-x)/l, v = (Z-z)/l, bloque = floor(x/25), fila = floor(z/25), f = fase(bloque,fila), s = (px-x)*u+(pz-z)*v
      for (let k=max(0,floor((s-r-4.5-f)/6.9)), d=4.5+f+k*6.9; d<=min(l-4.5,s+r); k++,d+=6.9) for (const lado of lados) {
        const h = holguraDe(bloque,fila,k,lado,via[1],undefined)
        if (h!==h) continue
        const o = lado*(w-1.06)
        lista.push([x+u*(d+h)-v*o, z+v*(d+h)+u*o, atan2(u,-v)])
      }
    }
  }
  return lista
}

function preparar(datos) {
  const indice = new Map(), señales = new Map(), segmentos = []
  function registrar(via) {
    // Por posición, como en transito.js: entre corchetes falla a veces en iPhone.
    const cm = via[0], clase = via[1], nombre = via[2], puntos = via[3], unico = via[4], manual = via[5], nivel = via[6], w = cm*.01
    const lados = ladosDe(via)
    for (let i=1; i<puntos.length; i++) {
      const [x,z] = puntos[i-1], [X,Z] = puntos[i], l = hypot(X-x,Z-z)
      if (l < .2) continue
      const u = (X-x)/l, v = (Z-z)/l, a = atan2(u,-v)
      const s = {x,z,X,Z,u,v,l,a,w,via,manual,lados}
      if (lados.length && l >= 12) segmentos.push(s)
      const margen = w + 5.5
      for (let ix=floor((min(x,X)-margen)/paso); ix<=floor((max(x,X)+margen)/paso); ix++) {
        for (let iz=floor((min(z,Z)-margen)/paso); iz<=floor((max(z,Z)+margen)/paso); iz++) {
          const k=clave(ix,iz)
          if (!indice.has(k)) indice.set(k,[])
          indice.get(k).push(s)
        }
      }
    }
  }
  for (const [vias,,,,,avisos=[]] of datos) {
    for (const v of vias) registrar(v)
    for (const [tipo,x,z] of avisos) {
      if (tipo !== 2) continue
      for (let i=floor((x-11)/paso);i<=floor((x+11)/paso);i++) {
        for (let j=floor((z-11)/paso);j<=floor((z+11)/paso);j++) {
          const k=clave(i,j)
          if (!señales.has(k)) señales.set(k,[])
          señales.get(k).push([x,z])
        }
      }
    }
  }
  if (datos.length) for (const v of manuales) registrar(v)
  return {indice,señales,segmentos}
}

function juntoACruce(red,s,x,z) {
  const k = celda(x,z)
  if (red.señales.get(k)?.some(([X,Z])=>(X-x)**2+(Z-z)**2 < 11**2)) return true
  for (const n of red.indice.get(k) || []) {
    if (n === s || (s.manual !== undefined && s.via[2] === n.via[2])) continue
    const dx=x-n.x, dz=z-n.z
    const d=max(0,min(n.l,dx*n.u+dz*n.v))
    const paralelo=abs(s.u*n.u+s.v*n.v)
    if (paralelo>.94 && s.via[2]===n.via[2] && n.via[2]!=='Vía local' &&
        abs((s.x-n.x)*n.v-(s.z-n.z)*n.u)<.85) continue
    const margen=n.w + (paralelo>.92 ? 1.35 : 5.1)
    if ((dx-n.u*d)**2+(dz-n.v*d)**2 < margen*margen) return true
  }
  return false
}

function opciones(red,p,radio,dx,dz) {
  const lista = [], limite = radio + 4
  for (const s of red.segmentos) {
    const {x,z,X,Z,u,v,l,w,a,manual} = s
    if (min(x,X)>p.x+limite || max(x,X)<p.x-limite || min(z,Z)>p.z+limite || max(z,Z)<p.z-limite) continue
    const bloque = floor(x/25), fila = floor(z/25)
    const inicio = fase(bloque,fila)
    const distancia = (p.x-x)*u+(p.z-z)*v
    const primero = max(0, floor((distancia-radio-4.5-inicio)/6.9))
    for (let i=primero, d=4.5+inicio+primero*6.9; d<=min(l-4.5,distancia+radio+5); i++,d+=6.9) {
      const centroX = x+u*d, centroZ=z+v*d
      if (manual===undefined && ejeNucleo(centroX,centroZ)) continue
      for (const lado of s.lados) {
        const holgura = holguraDe(bloque,fila,i,lado,s.via[1],manual)
        if (holgura!==holgura) continue
        const desviacion=lado*(w-1.06)
        const X=centroX-v*desviacion+u*holgura, Z=centroZ+u*desviacion+v*holgura
        const d2=(X-p.x)**2+(Z-p.z)**2
        if (d2<3.7**2 || d2>radio**2 || cierre.dentro?.(X,Z) || vedados.some(q=>(X-q[0])**2+(Z-q[1])**2<q[2]**2) || juntoACruce(red,s,X,Z)) continue
        if (manual!==undefined) {
          const vado=manual===1?vado16:vado17, costado=Math.sign(X-centroX)
          if (vado(costado,Z-3) || vado(costado,Z) || vado(costado,Z+3)) continue
        }
        const ida = s.via[4] || lado===1 ? a : a+PI
        const id=Math.round(X*10)*65536+Math.round(Z*10)
        lista.push({id,x:X,z:Z,a:ida,u,v,d2,orden:(X-p.x-dx)**2+(Z-p.z-dz)**2})
      }
    }
  }
  return lista.sort((a,b)=>a.orden-b.orden || a.id-b.id)
}

function libre({x,z,a,u,v,privado},p) {
  if (abs(p.x-x)<3.8 && abs(p.z-z)<3.8) return false
  for (const lista of [cars,traffic]) for (const q of lista) {
    if (!q.obj.visible && q!==p.seat || abs(q.nivel||0)>2.4) continue
    const dx=q.x-x,dz=q.z-z
    if (abs(dx)>5.3 || abs(dz)>5.3) continue
    const f=abs(dx*u+dz*v), t=abs(dx*v-dz*u)
    const paralelo=abs(cos(q.a-a)), cruzado=abs(sin(q.a-a))
    if (f<2.36+2.27*paralelo+.99*cruzado && t<1.07+.99*paralelo+2.27*cruzado) return false
  }
  for (const d of apartados) {
    const X=x+d*u,Z=z+d*v
    if (hueco94(X,Z) || offsetPuente(X,Z,a,NaN)>.13 || invasionTM(X,Z,1.3) ||
        carrilParalelo(X,Z,u,v) || bloqueo(X,Z,1,null,false) || (!privado && calleCercana(X,Z)[0]>-.91)) return false
  }
  return true
}

// Reparte una sola reserva de carros completos entre la calle y los parqueaderos.
// En los que ya dibujan sus carros quietos (cupo.modelo) el más próximo se releva
// por uno de verdad del mismo modelo, color y placa, y al alejarse vuelve a ser barato.
export function parqueados(crear,mobile) {
  const pool = crear(mobile ? 50 : 76)
  const ocupados = new Map(), posiciones = new Map(), enCupo = new Map()
  const radioFijo = mobile ? 126 : 164
  let radio = radioFijo, retencion = radio + 25
  const relevo = mobile ? 26 : 42, topeRelevo = mobile ? 16 : 40
  // Del patio del Terminal, donde caben decenas de buses a la vista, se relevan menos.
  const topeEscaso = mobile ? 3 : 5
  // y sólo los de al lado: más allá de unos 25 m basta la malla liviana del que está quieto.
  const alcance = c => c.escaso ? 22 : relevo
  const cercanos = []
  let revision = 0, datos = [], red = preparar([]), espera = 0, anteriorX = Infinity, anteriorZ = Infinity

  // Nadie lo ha tocado: puede volver a ser un carro quieto.
  const intacto=q=>!q.garaje&&!q.desplazado&&!q.guiado&&!q.tomado&&(q.salud??100)===100
  function quitar(q) {
    const c=enCupo.get(q)
    if(c){
      enCupo.delete(q);dejarCupo(c,intacto(q))
      c.robado=!!c.vacio&&c.ocupado
    }
    ocupados.delete(posiciones.get(q))
    posiciones.delete(q)
    q.garaje=null
    q.obj.visible=false
    q.x=q.z=1e5
    q.salud=100
    q.nivelRuta=0;q.subterraneo=undefined
    q.nivel=q.vxGolpe=q.vzGolpe=q.contacto=q.apoyo=q.marcha=0
    q.desplazado=q.guiado=q.tomado=q.reincorporar=false
    q.inclinacionVial=undefined
  }
  function ocupar(q,s) {
    posiciones.set(q,s.id)
    ocupados.set(s.id,q)
    q.salud=100
    if(s.lote){enCupo.set(q,s);ocuparCupo(s,q)}
    if(s.modelo){
      if(!q.propio)q.propio=[q.real,q.pintura.color.getHex(),q.num,!!q.taxi]
      revestirAuto(q,s.modelo,s.color,s.placa,s.taxi,s.publico)
    }
    // El que hizo de bus o de ambulancia vuelve a ser carro antes de parquear en la calle.
    else if(q.bus||q.real==='ambulancia'&&q.propio)revestirAuto(q,...q.propio)
    const d=s.centrado?q.centroZ||0:0
    ubicarAuto(q,s.x+d*sin(s.a),s.z-d*cos(s.a),s.a)
    q.obj.visible=true
  }
  // Preferir el que ya estuvo en el cupo, luego otro del mismo modelo y por
  // último uno que no tenga armadas las piezas de cerca.
  function relevar(libres,c) {
    let mejor=-1,puntos=-1
    for(let i=0;i<libres.length;i++){
      const q=libres[i]
      if(!q.real)continue
      const v=q===c.previo?4:q.real===c.modelo&&!!q.taxi===c.taxi?3:!q.detalles?2:1
      if(v>puntos){puntos=v;mejor=i}
    }
    return mejor<0?null:libres.splice(mejor,1)[0]
  }
  function relevos(p,libres,fx,fz) {
    // Más cerca de la vista, antes. Lo que está al alcance de la mano va primero.
    cuposCerca(p.x,p.z,relevo+9,cercanos)
    const lista=[]
    for(const c of cercanos){
      if(!c.modelo||c.lejano||c.vacio||c.auto&&(!c.ocupado||!intacto(c.auto)||c.auto===p.seat))continue
      const x=c.x-p.x,z=c.z-p.z,d=hypot(x,z)
      if(d>alcance(c)+(c.auto?8:0))continue
      c.orden=(d<11||x*fx+z*fz>.3*d?d:d*1.5)-(c.auto?6:0)
      lista.push(c)
    }
    lista.sort((a,b)=>a.orden-b.orden)
    const pendientes=[]
    let cuenta=0,escasos=0
    for(const c of lista){
      if(cuenta<topeRelevo&&(!c.escaso||escasos<topeEscaso)){
        cuenta++
        if(c.escaso)escasos++
        if(!c.auto)pendientes.push(c)
      }else if(c.auto){
        const q=c.auto
        quitar(q);libres.push(q)
      }
    }
    // Si la calle se quedó con toda la reserva, ceder los que nadie mira.
    if(libres.length<pendientes.length)for(const q of pool){
      if(libres.length>=pendientes.length)break
      if(q===p.seat||!posiciones.has(q)||enCupo.get(q)?.modelo||!intacto(q))continue
      const x=q.x-p.x,z=q.z-p.z
      if(x*x+z*z<60**2||x*fx+z*fz>0)continue
      quitar(q);libres.push(q)
    }
    for(const c of pendientes){
      const q=relevar(libres,c)
      if(!q)break
      ocupar(q,c)
    }
  }

  // Con la reserva agotada, el puesto de una ambulancia toma el carro de la calle más
  // apartado de la vista: si no, quien llega cuando el puesto estaba tapado no la vería nunca.
  function cederLejano(p,libres,fx,fz,adelanto) {
    // El puesto que se tiene encima no se llena a la vista: quitar otro carro por él sería moverlo en balde.
    const encima=c=>adelanto>12&&(c.x-p.x)*fx+(c.z-p.z)*fz>0&&hypot(c.x-p.x,c.z-p.z)<52+adelanto*.62
    if(!cuposCerca(p.x,p.z,radio,cercanos).some(c=>c.lejano&&!c.vacio&&!c.auto&&!encima(c)&&libre(c,p)))return
    let mejor=null,puntos=60
    for(const q of pool){
      if(q===p.seat||enCupo.has(q)||!posiciones.has(q)||!intacto(q))continue
      const x=q.x-p.x,z=q.z-p.z,d=hypot(x,z),v=x*fx+z*fz>0?d*.6:d
      if(v>puntos){puntos=v;mejor=q}
    }
    if(mejor){quitar(mejor);libres.push(mejor)}
  }

  function actualizar(p,dt,vecinas) {
    if (!mobile && radio !== R.parqueados) {
      // Más lejos caben más carros: la reserva crece con el área y no vuelve a bajar.
      radio = R.parqueados; retencion = radio + 25; espera = 0
      crear(min(420, Math.round(76*max(1,(radio/radioFijo)**2))))
    }
    espera -= dt
    const cambio = datos.length!==vecinas.length || vecinas.some((v,i)=>datos[i]!==v)
    const avance = (p.x-anteriorX)**2+(p.z-anteriorZ)**2
    if (!cambio && espera>0 && avance<22**2 && revision===cierre.revision) return
    revision=cierre.revision
    if (cambio) {
      datos = vecinas.slice()
      red = preparar(datos)
    }
    const inicio=!Number.isFinite(anteriorX)||avance>radio**2
    const v=p.seat?p.v||0:0, adelanto=min(65,abs(v)*2.4)
    const ux=sin(p.a||0)*Math.sign(v),uz=-cos(p.a||0)*Math.sign(v)
    const vista=(p.a||0)+(p.aim||0),fx=sin(vista),fz=-cos(vista)
    anteriorX=p.x; anteriorZ=p.z; espera=.43
    reponer(p)
    const libres = []
    for (const q of pool) {
      // El viaje o tránsito devuelve el carro cuando acaba. No reasignarlo en marcha.
      if (p.seat===q||q.guiado) continue
      if (posiciones.has(q)) {
        const distancia2=(q.x-p.x)**2+(q.z-p.z)**2,c=enCupo.get(q),relevado=c?.modelo&&!c.lejano&&c.ocupado&&intacto(q)
        // Al abrir la ciclovía se van los que estaban parqueados en esa calzada.
        if (cierre.dentro?.(q.x,q.z)&&intacto(q)) {quitar(q);libres.push(q);continue}
        const maximo=!intacto(q) ? 240 : relevado ? alcance(c)+9 : retencion
        // Liberar antes los cupos que ya quedaron fuera de cámara y
        // detrás del carro. Conservar los que el jugador ha movido.
        const x=q.x-p.x,z=q.z-p.z
        const atras=adelanto>22&&intacto(q)&&x*ux+z*uz< -78&&x*fx+z*fz< -25
        if (!atras&&distancia2<maximo**2) continue
        quitar(q)
      }
      libres.push(q)
    }
    if (!datos.length) return
    relevos(p,libres,fx,fz)
    if (!libres.length) cederLejano(p,libres,fx,fz,adelanto)
    if (!libres.length) return
    let puestos=0
    // Los parqueaderos sin carros quietos propios se llenan desde lejos.
    // Conservar coches ocupados, desplazados y visibles al pasar de la calle.
    const plazas=[]
    for(const c of cuposCerca(p.x,p.z,radio,cercanos)){
      if(c.modelo&&!c.lejano||c.vacio||c.auto)continue
      c.d2=(c.x-p.x)**2+(c.z-p.z)**2
      plazas.push(c)
    }
    if(plazas.length)plazas.sort((a,b)=>b.lejano-a.lejano||a.d2-b.d2)
    const calles=opciones(red,p,radio,ux*adelanto,uz*adelanto)
    const candidatos=plazas.length?plazas.concat(calles):calles
    for (const s of candidatos) {
      // Evitar llenar en primer plano un puesto que el tráfico acaba de liberar.
      if(!inicio&&adelanto>12&&s.d2<(52+adelanto*.62)**2&&
        (s.x-p.x)*fx+(s.z-p.z)*fz>0)continue
      if (ocupados.has(s.id) || !libre(s,p)) continue
      // Las plazas privadas requieren una malla real del catálogo.
      if(s.privado&&!libres[puestos].real){
        let i=puestos+1
        while(i<libres.length&&!libres[i].real)i++
        if(i===libres.length)continue
        const generico=libres[puestos]
        libres[puestos]=libres[i];libres[i]=generico
      }
      ocupar(libres[puestos++],s)
      if (puestos===libres.length) break
    }
  }

  function limpiar() {
    for (const q of pool) quitar(q)
    reponerTodo()
    datos=[]
    red=preparar([])
    espera=0
    anteriorX=anteriorZ=Infinity
  }

  // Para los que entran y salen (parqueaderos.js).
  // partir: el carro deja su cupo y sigue siendo de la reserva mientras viaja.
  function partir(q) {
    const c=enCupo.get(q)
    if(c){enCupo.delete(q);dejarCupo(c,false)}
    ocupados.delete(posiciones.get(q))
    posiciones.set(q,'viaje')
  }
  // El que llega a un cupo que tenía carro quieto se viste como ese, para que al
  // alejarse el relevo no se note.
  const disponible=q=>q.real&&!q.taxi&&!q.bus&&q.real!=='ambulancia'&&!posiciones.has(q)
  function prestar(c) {
    const libres=pool.filter(disponible)
    const q=c.modelo?relevar(libres,c):libres.find(q=>q.detalles)||libres[0]
    if(!q)return null
    if(c.modelo&&!revestirAuto(q,c.modelo,c.color,c.placa,c.taxi,c.publico))return null
    posiciones.set(q,'viaje');q.salud=100
    return q
  }
  function llegar(q,c) {
    posiciones.set(q,c.id);ocupados.set(c.id,q)
    enCupo.set(q,c);ocuparCupo(c,q)
  }
  return {actualizar,limpiar,partir,prestar,llegar,quitar,hayReserva:()=>pool.some(disponible)}
}
