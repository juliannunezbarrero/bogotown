// Flota troncal: buses que recorren recorridosTM.js de portal a portal.
// Lejos del jugador solo avanza un número por bus. Cerca (560 m) entran a la
// simulación completa: arrimo al andén, puertas, turnos por vagón y choques.
import {cuadro} from './turnos.js'
import {recorridosTM} from './recorridosTM.js'
import {ATRAS,DELANTE,MEDIO,TERCERO,cajas,corredor,desvio,enlazar,posar,servicio,sobrante,sobreEje} from './marchaTM.js'
import {enMapa} from './cobertura.js'
import {cierre,esperaPaso} from './calzadaCerrada.js'

const {abs,atan2,ceil,cos,hypot,max,min,sin,sqrt}=Math
export const rango=400
const calzada=.188,espera=12.5,entrada=560,salida=680,crucero=8.6,pasoLimite=8
// `cada` da un bus por carril cada 280 m; con 0,9 queda en unos 250 m y la espera media en el andén baja de 58 a 44 s.
// Con 0,7 ya se traban los cruces de Polo y el CAN.
const holgura=.9
const limitar=(x,a,b)=>min(b,max(a,x))
// De cada cinco buses, dos son biarticulados. El número va con la letra de un
// operador que tiene ese tipo de bus, y el consecutivo no se repite.
const esBi=turno=>turno%5===0||turno%5===3
export const numeroInterno=(turno,bi)=>{
 const letra=(bi?'BT':'TN')[(turno/5|0)%2]
 return letra+(letra==='T'?1000+turno:letra==='B'?100+turno:String(turno).padStart(3,'0'))
}
const dif=(a,b)=>atan2(sin(a-b),cos(a-b))

export function flotaTM(capa,crear,altura,offsetPuente){
 const red=enlazar(recorridosTM.map(corredor)),flota=[],vehiculos=[],disponibles=[],detenidos=[]
 const manuales=new Set(),bodega=[[],[]],puestos=new Map(),centro=[0,0],sonda={x:0,z:0,a:0,b:0}
 // Un puesto es un lugar de parada junto a un vagón. Lo comparten las rutas.
 for(const r of red)for(const p of r.paradas){
  const k=`${p.id}/${p.pieza}/${Math.round(p.x/8)}/${Math.round(p.z/8)}`
  if(!puestos.has(k))puestos.set(k,{estacion:p.id,nombre:p.nombre,pieza:p.pieza,lado:p.lado,bus:null})
  p.puesto=puestos.get(k)
 }
 for(const r of red)r.rotulo=`${r.ruta} ${r.destino}`
 // Los recorridos enlazados forman ciclos. Repartir los buses a intervalos iguales.
 const vistos=new Set()
 for(const inicio of red){
  if(vistos.has(inicio))continue
  const ciclo={largo:0,buses:[],cada:inicio.cada*holgura}
  for(let r=inicio;r&&!vistos.has(r);r=red[r.sigue]){vistos.add(r);r.base=ciclo.largo;r.ciclo=ciclo;ciclo.largo+=r.largo}
  const n=max(1,Math.round(ciclo.largo/ciclo.cada));ciclo.cada=ciclo.largo/n
  let r=inicio
  for(let i=0;i<n;i++){
   const s=(i+.37*(flota.length%5)/5)*ciclo.cada
   while(s>=r.base+r.largo)r=red[r.sigue]
   const q={r,d:s-r.base,indice:0,turno:flota.length,bi:esBi(flota.length),puesto:i,v:0,tope:13.6+i%4*.55,p:0,apertura:0,x:0,z:0,a:0,b:0,offset:0,
    activo:false,disponible:false,modelo:null,ocupa:null,cola:0,terca:0,espera:0,estadia:espera,tm:true,salud:100}
   ciclo.buses.push(q);flota.push(q)
  }
 }
 const claseEn=(r,d)=>{
  let i=0,j=r.acumulada.length-1
  while(j-i>1){const k=(i+j)>>1;if(d<r.acumulada[k])j=k;else i=k}
  return r.tramos.find(t=>t[0]>=j)?.[1]??0
 }
 // Cota de un bus que aparece o que vuelve a estar cerca: se camina su ruta desde 400 m atrás, como si hubiera llegado
 // rodando. Con la clase del tramo no basta: la zanja de la 26 es «superficie» en el recorrido y el bus quedaba en el aire.
 const apoyo={},ejeRuta=[0,0]
 // Arrimado al andén, el bus se corre hasta 4,7 m del eje y puede quedar fuera del tablero o de la rampa, que siguen el
 // eje. Si ahí no hay cota manda la del eje: sin eso perdía la rampa al salir de Comuneros y pasaba bajo la glorieta.
 function cotaRuta(r,d,x,z,a,previo){
  const h=offsetPuente(x,z,a,previo)
  if(h||!desvio(r,d))return h||0
  sobreEje(r,d,ejeRuta)
  return offsetPuente(ejeRuta[0],ejeRuta[1],a,previo)||0
 }
 function cotaEn(r,d){
  const desde=max(0,d-400),n=ceil((d-desde)/1.2)
  let h=claseEn(r,desde)===1?NaN:-Infinity
  for(let i=0;i<=n;i++){
   const s=n?desde+(d-desde)*i/n:d
   posar(r,s,apoyo)
   h=cotaRuta(r,s,apoyo.x,apoyo.z,apoyo.a,h)
  }
  return h
 }
 // Velocidad según la curva, con frenado anticipado. Un recorrido por cuadro.
 function limites(r){
  const n=ceil(r.largo/pasoLimite)+1,v=new Float32Array(n)
  for(let i=0;i<n;i++){
   posar(r,i*pasoLimite,sonda)
   v[i]=limitar(sqrt(1.05*6.7/max(.006,abs(dif(sonda.a,sonda.b)))),3,17)
  }
  for(let i=n-2;i>=0;i--)v[i]=min(v[i],sqrt(v[i+1]**2+2*1.25*pasoLimite))
  return r.limites=v
 }
 function pasarDe(q){
  while(q.d>q.r.largo){q.d-=q.r.largo;q.r=red[q.r.sigue];q.indice=0}
 }
 function soltarPuesto(q){if(q.ocupa){if(q.ocupa.bus===q)q.ocupa.bus=null;q.ocupa=null}}
 function guardar(q){
  if(!q.modelo)return
  if(q.salon===2)q.modelo.interior?.(1)
  const {grupo}=q.modelo
  grupo.visible=false;grupo.removeFromParent()
  bodega[+q.bi].push(q.modelo)
  q.modelo=null;q.obj=undefined
 }
 function rotular(m,rotulo){if(m.rotulo!==rotulo){m.rotulo=rotulo;m.rotular?.(rotulo)}}
 function crearModelo(q){
  if(q.modelo)return
  const {rotulo}=servicio(q),m=bodega[+q.bi].pop()??crear(numeroInterno(q.turno,q.bi),rotulo,q.bi)
  m.rotulo??=rotulo;rotular(m,rotulo);m.grupo.visible=false;m.conductor?.(q.tomado?0:1);q.salon=1
  q.modelo=m;q.obj=m.grupo;q.tomar=tomar;q.devolver=devolver
 }
 function retirar(q){
  q.activo=q.disponible=false;q.p=q.apertura=0;soltarPuesto(q);guardar(q)
 }
 function tomar(q){
  q.tomado=true;q.v=0;q.p=0;q.nivel=q.offset||0;soltarPuesto(q);manuales.add(q)
  q.modelo?.conductor?.(0) // el puesto es del jugador
 }
 function devolver(q){
  manuales.delete(q);q.tomado=false;q.ocultaCapo=false;q.salud=100
  const i=vehiculos.indexOf(q)
  if(i>=0)vehiculos.splice(i,1)
  retirar(q)
 }
 const libre=q=>!vehiculos.some(t=>t!==q&&abs(t.x-q.x)<31&&abs(t.z-q.z)<31&&hypot(t.x-q.x,t.z-q.z)<28.5&&cos(t.a-q.a)>.5)
 // `yaRodando`: al aparecer en un sitio nuevo parte de la flota ya está en su parada.
 function activar(q,yaRodando){
  const d0=q.d
  for(let i=0;i<4;i++){
   if(q.d<0)break
   let indice=q.r.paradas.findIndex(p=>p.d>=q.d-.1);if(indice<0)indice=q.r.paradas.length
   const parada=q.r.paradas[indice],detener=yaRodando&&parada&&parada.d-q.d<170&&!parada.puesto.bus&&q.turno%4<3
   const d=detener?parada.d:q.d
   posar(q.r,d,q)
   if(enMapa(q.x,q.z)&&libre(q)){
    q.d=d;q.indice=indice;q.activo=true;q.v=detener?0:8;q.terca=q.espera=0
    q.offset=cotaEn(q.r,d)
    if(detener){
     q.indice++;q.estadia=espera;q.p=2+(q.turno*37%100)/100*(espera-3)
     q.ocupa=parada.puesto;parada.puesto.bus=q;q.cola=20+sobrante(q)
    }
    vehiculos.push(q)
    return true
   }
   q.d-=32
  }
  q.d=d0
  return false
 }
 let turno=0,anteriorX=Infinity,anteriorZ=Infinity
 function lejanos(p,dt,propio){
  const salto=hypot(p.x-anteriorX,p.z-anteriorZ)>150
  anteriorX=p.x;anteriorZ=p.z
  let hecho=false
  for(let i=vehiculos.length-1;i>=0;i--){
   const q=vehiculos[i]
   if(!q.tomado&&q!==propio&&hypot(q.x-p.x,q.z-p.z)>salida){vehiculos.splice(i,1);retirar(q)}
  }
  for(const q of flota){
   if(q.activo||q.tomado)continue
   // Más despacio si alcanza al de adelante, para no amontonarse.
   const {buses,largo,cada}=q.r.ciclo,t=buses[(q.puesto+1)%buses.length]
   let hueco=t===q?cada:t.r.base+t.d-q.r.base-q.d
   if(hueco<0)hueco+=largo
   q.d+=dt*crucero*limitar(hueco/cada,.55,1.45);pasarDe(q)
  }
  const n=salto?flota.length:min(flota.length,24)
  for(let i=0;i<n;i++){
   const q=flota[turno=(turno+1)%flota.length]
   if(q.activo||q.tomado)continue
   sobreEje(q.r,q.d,centro)
   if(hypot(centro[0]-p.x,centro[1]-p.z)>entrada)continue
   if(!q.r.limites){if(hecho&&!salto)continue;limites(q.r);hecho=true}
   activar(q,salto)
  }
 }

 // Durante avance solo cambia la distancia dentro de la ruta. Las coordenadas
 // quedan fijas hasta la pose. Acotar los vecinos con un barrido por X.
 const porX=[],compararX=(a,b)=>a.x-b.x
 function acotar(){
  porX.length=vehiculos.length
  for(let i=0;i<vehiculos.length;i++)porX[i]=vehiculos[i]
  porX.sort(compararX)
  let desde=0,hasta=0
  for(const q of porX){
   while(q.x-porX[desde].x>52)desde++
   while(hasta<porX.length&&porX[hasta].x-q.x<=52)hasta++
   q.desdeX=desde;q.hastaX=hasta
  }
 }
 const mismoNivel=(q,t)=>abs((q.offset||0)-(t.offset||0))<2.45
 // Otro bus viene por el carril de paso: el que está arrimado espera.
 function pasando(q){
  const u=sin(q.a),v=-cos(q.a)
  for(let k=q.desdeX;k<q.hastaX;k++){
   const t=porX[k],dx=t.x-q.x,dz=t.z-q.z
   if(t===q||t.v<1.5||abs(dz)>52||!mismoNivel(q,t)||cos(t.a-q.a)<.69)continue
   const largo=dx*u+dz*v,ancho=abs(dz*u-dx*v)
   if(largo>-42&&largo<22&&ancho>1.2&&ancho<4.6)return true
  }
  return false
 }
 function avance(q,p,dt,autos,propio){
  if(q.p>0){
   // Donde el recorrido termina de verdad, espera a que el pasajero baje.
   if(q===propio&&!q.r.continuo&&q.indice>=q.r.paradas.length){q.p=max(q.p,3);return}
   const falta=q.p-dt
   if(falta<.45&&q.espera<9&&pasando(q)){q.espera+=dt;q.p=min(q.p,.45);return}
   q.p=max(0,falta)
   return
  }
  const {paradas}=q.r,parada=paradas[q.indice],falta=parada?parada.d-q.d:Infinity
  const lim=q.r.limites??limites(q.r),i=min(lim.length-1,max(0,ceil(q.d/pasoLimite)))
  let espacio=falta,tope=min(q.tope,lim[i]),cruce=Infinity
  if(parada&&falta<75){
   const {puesto}=parada,otro=puesto.bus
   if(otro&&otro!==q&&otro.activo&&!otro.tomado)espacio=min(espacio,max(0,falta-22-sobrante(otro)))
   else if(falta<50&&!q.ocupa){puesto.bus=q;q.ocupa=puesto;q.cola=falta+20+sobrante(q)}
  }
  const u=sin(q.a),v=-cos(q.a)
  const dx=p.x-q.x,dz=p.z-q.z,d=dx*u+dz*v
  const nivel=p.seat?.nivel??p.nivel??0
  if(q!==propio&&d>0&&d<38&&abs(dx*v-dz*u)<(p.seat?2.55:1.69)&&abs((q.offset||0)-nivel)<(p.seat?2.4:.9))
   espacio=min(espacio,max(0,d-(p.seat?14.3:12.2)))
  if(q.disponible)for(const auto of autos){
   if(auto===p.seat||auto.obj?.visible===false||abs((q.offset||0)-(auto.nivel||0))>2.4)continue
   const dx=auto.x-q.x,dz=auto.z-q.z
   if(abs(dx)>34||abs(dz)>34)continue
   const frente=dx*u+dz*v,lateral=dz*u-dx*v
   // Un carro cruzado junto al bus lo espera a él: con el paso ganado, seguir.
   // El pasajero que ya pisa la cebra conserva la prioridad durante el desbloqueo.
   if(q.paso>0&&!auto.afuera&&(abs(lateral)>1.6||q.terco>1))continue
   if(frente>0&&abs(lateral)<2.29+1.17*abs(sin(auto.a-q.a)))espacio=min(espacio,max(0,frente-14.8))
  }
  for(let k=q.desdeX;k<q.hastaX;k++){
   const t=porX[k],dx=t.x-q.x,dz=t.z-q.z
   if(t===q||abs(dz)>52||!mismoNivel(q,t))continue
   const adelante=dx*u+dz*v,ancho=dz*u-dx*v,c=cos(t.a-q.a)
   if(adelante<=0)continue
   const vuelve=t.p<=0&&t.v>.4&&adelante>9?t.corrido||0:0
   // Con el paso ganado solo cuenta quien va delante por el mismo carril, o vuelve a él:
   // la cola de un biarticulado que sale del andén tarda en dejarlo libre.
   if(q.paso>0&&(c<.96||abs(ancho)>(vuelve>.1?2.66+vuelve:1.5)))continue
   // Con 2,71 m entre ejes un bus adelanta al que está arrimado en el andén.
   // Al que ya arrancó y vuelve al carril no se le pasa: se le sigue.
   if(c>.69){if(abs(ancho)<2.66+vuelve)espacio=min(espacio,max(0,adelante-21.2-sobrante(t)))}
   // Cruce entre troncales: cede el de turno mayor, sin trabarse.
   else if(c>-.6&&adelante<34&&abs(ancho)<1.6+10.5*sqrt(1-c*c)&&q.terca<(q.turno>t.turno?9:2.5))cruce=min(cruce,max(0,adelante-15))
  }
  // Ciclovía: espera a que termine de cruzar la gente, si todavía alcanza a frenar.
  if(cierre.pasos&&abs(q.offset||0)<1){const d=esperaPaso(q.x,q.z,u,v,DELANTE+1.6);if(d>=q.v*q.v/6.4-.4)espacio=min(espacio,max(0,d))}
  espacio=min(espacio,cruce)
  if(Number.isFinite(espacio))tope=min(tope,sqrt(max(0,2*1.6*espacio)))
  const v0=q.v
  q.v=min(q.v+dt*1.25,max(tope,q.v-dt*3.4))
  q.terca=q.v<.25&&cruce<1?q.terca+dt:max(0,q.terca-dt*.5)
  // En un cruce donde todos ceden nadie sale. Quien lleva más tiempo quieto,
  // fuera de su parada, se compromete a pasar durante unos segundos. Solo lo
  // hace uno por cruce a la vez: los demás ven su turno ocupado y esperan.
  q.paso=max(0,(q.paso||0)-dt)
  q.quieto=q.v<.35&&falta>1&&q.paso<=0?(q.quieto||0)+dt:0
  if(q.quieto>5+q.turno%5){
   let libre=true
   for(let k=q.desdeX;k<q.hastaX&&libre;k++){const t=porX[k];if(t!==q&&t.paso>0&&abs(t.z-q.z)<44&&mismoNivel(q,t))libre=false}
   if(libre||q.quieto>24){
    // Si ya ganó el paso dos veces y no avanzó, el estorbo tampoco se va a mover.
    q.terco=q.d-(q.dPaso??-99)<4?(q.terco||0)+1:0
    q.dPaso=q.d;q.paso=9;q.quieto=0
   }
  }
  const avanza=min(max(0,espacio),dt*(q.v+v0)*.5)
  q.d+=avanza
  if(q.ocupa&&(q.cola-=avanza)<=0)soltarPuesto(q)
  if(parada&&parada.d-q.d<=.16){
   const cola=vehiculos.some(t=>t!==q&&t.r.paradas[t.indice]?.puesto===parada.puesto&&hypot(t.x-q.x,t.z-q.z)<60)
   q.estadia=cola?8:espera-(q.turno*7+q.indice*3)%6*.6
   q.d=parada.d;q.p=q.estadia;q.v=0;q.espera=0;q.indice++
   // Quien sale de un andén y para en el siguiente a pocos metros conserva uno.
   if(q.ocupa!==parada.puesto){soltarPuesto(q);q.ocupa=parada.puesto}
   parada.puesto.bus=q;q.cola=20+sobrante(q)
  }
  if(q.d>q.r.largo){
   const continuo=q.r.continuo
   pasarDe(q)
   if(!continuo)q.sale=true
  }
 }

 let candidato=null,distancia=Infinity
 function pose(q,p,dt,propio){
  if(!q.tomado){posar(q.r,q.d,q);q.corrido=abs(desvio(q.r,q.d))}
  const {x,z}=q,d2=(p.x-x)**2+(p.z-z)**2
  const cerca=d2<(rango+40)**2
  if(cerca&&!q.disponible&&!q.tomado)q.offset=cotaEn(q.r,q.d)
  q.disponible=cerca
  if(q.disponible||!(q.offset===0))q.offset=q.tomado?offsetPuente(x,z,q.a,q.offset)||0:cotaRuta(q.r,q.d,x,z,q.a,q.offset)
  if(d2>rango*rango){
   if(q.modelo)q.modelo.grupo.visible=false
   else if(d2<(rango+90)**2&&d2<distancia){candidato=q;distancia=d2}
   return
  }
  crearModelo(q)
  // En la terminal cambia el letrero, a la vista de quien espera en el andén.
  const {rotulo}=servicio(q)
  if(!q.tomado)rotular(q.modelo,rotulo)
  const {grupo,animar,interior}=q.modelo
  if(!grupo.parent)capa.add(grupo)
  const fx=x+DELANTE*sin(q.a),fz=z-DELANTE*cos(q.a),bx=x-ATRAS*sin(q.b),bz=z+ATRAS*cos(q.b)
  // Con el bus a más de 0,9 m un eje no puede estar a ras: la rampa quebró más de lo que admite la búsqueda.
  const apoyado=abs(q.offset)>.9?q.offset:0
  const desde=(q.tomado?offsetPuente(bx,bz,q.b,q.offset):cotaRuta(q.r,q.d-ATRAS,bx,bz,q.b,q.offset))||apoyado
  const hasta=(q.tomado?offsetPuente(fx,fz,q.a,q.offset):cotaRuta(q.r,q.d+DELANTE,fx,fz,q.a,q.offset))||apoyado
  const inclinacion=atan2(altura(fx,fz)+hasta-altura(bx,bz)-desde,DELANTE+ATRAS)
  const ex=cos(q.a)*1.12,ez=sin(q.a)*1.12
  const balanceo=q.offset>.5?0:atan2(altura(x+ex,z+ez)-altura(x-ex,z-ez),2.24)
  grupo.position.set(x,altura(x,z)+q.offset+calzada,z)
  grupo.rotation.set(inclinacion,-q.a,balanceo,'YXZ')
  grupo.visible=!q.ocultaCapo
  q.nivel=q.offset
  // Cerradas medio segundo antes de arrancar.
  q.apertura=q.p>0?limitar(min((q.estadia-q.p)/.55,(q.p-.5)/.75),0,1):0
  // Salón completo para quien viaja o está por subir; a los demás, el mínimo.
  const salon=q===propio||q.apertura>.05&&d2<18**2||q.salon===2&&d2<22**2&&q.p>0?2:1
  if(interior&&(salon!==q.salon||q===propio)){
   const s=q.r.paradas[q.indice-(q.p>0?1:0)]
   const texto=salon<2?undefined:q!==propio||!s?rotulo:q.p>0?s.nombre:'Próxima: '+s.nombre
   if(salon!==q.salon||texto!==q.aviso)interior(salon,texto)
   q.salon=salon;q.aviso=texto
  }
  // El último cuerpo toma su propia pendiente: a 13 m del primer eje la vía ya es otra.
  let cabeceo=0
  const giro2=limitar(dif(q.b,q.c??q.b),-.67,.67)
  if(q.bi&&d2<150**2){
   const c=q.c??q.b,px=x-TERCERO*sin(q.b),pz=z+TERCERO*cos(q.b),ux=px-ATRAS*sin(c),uz=pz+ATRAS*cos(c)
   const cota=(q.tomado?offsetPuente(ux,uz,c,q.offset):cotaRuta(q.r,q.d-TERCERO-ATRAS,ux,uz,c,q.offset))||apoyado
   const pivote=altura(x,z)+q.offset-TERCERO*sin(inclinacion)
   cabeceo=limitar(atan2(pivote-altura(ux,uz)-cota,ATRAS)-inclinacion,-.12,.12)
  }
  animar(dt,q.v,limitar(dif(q.a,q.b),-.67,.67),q.apertura,d2<95**2,giro2,cabeceo)
 }
 function actualizar(p,dt,autos=[],propio=null){
  // Al bajar se puede volver a abordar. Devolver el bus a su servicio cuando
  // tanto la parada original como el vehículo queden fuera de vista.
  for(const q of manuales)if(p.seat!==q){
   q.v=0;q.ocultaCapo=false
   if(hypot(q.x-p.x,q.z-p.z)>rango+40){
    sobreEje(q.r,q.d,centro)
    if(hypot(centro[0]-p.x,centro[1]-p.z)>rango+40)devolver(q)
   }
  }
  lejanos(p,dt,propio);acotar()
  for(const q of vehiculos)if(!q.tomado)avance(q,p,dt,autos,propio)
  candidato=null;distancia=Infinity
  disponibles.length=detenidos.length=0
  for(let i=vehiculos.length-1;i>=0;i--){
   const q=vehiculos[i]
   if(q.sale){q.sale=false;if(q!==propio){vehiculos.splice(i,1);retirar(q);continue}}
   pose(q,p,dt,propio)
   if(q.disponible)disponibles.push(q)
   if(q.p>0&&q.ocupa&&!q.tomado){
    const {estacion,pieza,lado,nombre}=q.ocupa
    // `id` distingue la detención: el mismo puesto recibe un bus tras otro.
    detenidos.push({id:q.turno,estacion,nombre,pieza,lado,x:q.x,z:q.z,a:q.a,b:q.b,apertura:q.apertura,abierta:q.apertura>.6,resta:max(0,q.p-1.1),bus:q})
   }
  }
  // Como mucho un modelo nuevo por cuadro, antes de que entre a la vista.
  if(candidato)crearModelo(candidato)
  return !!candidato
 }
 async function preparar(x,z){
  lejanos({x,z},0)
  let hasta=performance.now()+2
  for(const q of [...vehiculos]){
   if(q.modelo||hypot(x-q.x,z-q.z)>rango+8)continue
   crearModelo(q)
   if(performance.now()>=hasta){await cuadro();hasta=performance.now()+2}
  }
 }
 function bloqueo(x,z,r,desnivel=0,excepto=null){
  for(const q of disponibles){
   const dx=x-q.x,dz=z-q.z
   if(q===excepto||!q.disponible||abs(dx)>16+r||abs(dz)>16+r||abs(q.offset-desnivel)>2.45)continue
   for(const [X,Z,a,l] of cajas(q)){
    const dx=x-X,dz=z-Z,u=sin(a),v=cos(a)
    if(abs(dx*u-dz*v)<l+r&&abs(dx*v+dz*u)<MEDIO+.03+r)return true
   }
  }
  return false
 }
 // `detenidos`: buses parados frente a un vagón en este cuadro.
 return {vehiculos,detenidos,flota,red,actualizar,preparar,bloqueo}
}
