// Metro en operación: mueve los trenes, los dibuja cerca, lleva a quien va adentro, abre y cierra puertas, maneja los ascensores
// de las estaciones, las casetas de activación y el mando manual con la tapa del pupitre. Lo monta pisos.js al acercarse a la
// Línea 1; juego.js le pide la acción de la tecla E y le pasa la tracción cuando se maneja.
// Los pisos son una capa de pisosCerro.js: andenes, pasarelas, escaleras, edificios de acceso y el salón de los trenes.
import * as motor from './render.js'
import {tr} from './idioma.js'
import {altura} from './relieve.js'
import {pisoTM} from './pisoTM.js'
import {pisosCerro,ESCALON} from './pisosCerro.js'
import {metroActivo,activarMetro,prepararOperacion} from './metro.js'
import * as L from './metroLinea.js'
import {salones,MAX_SALONES} from './figurasTM.js'
const {abs,atan2,cos,floor,hypot,max,min,round,sin,PI}=Math
const {mobile}=motor

L.preparar()
// Los de la línea y, al final, las composiciones quietas del patio taller.
const trenes=[...L.crearTrenes(),...L.crearEstacionados()]
// Con la línea en obra solo cuentan los trenes del patio: están ahí de todos modos.
const enJuego=t=>metroActivo()||t.modo==='estacionado'
const W=L.ANCHO/2,MEDIO=L.PASO/2,FRENTE=L.LARGO_COCHE/2-1.1,PUESTO=FRENTE+.02
// Altura del logo del metro sobre el punto de activación (se pasa por debajo).
const ALTO_LOGO=3.2
const VER=mobile?900:1500,VER_CASETA=mobile?600:900
// Hasta aquí cada tren va con todo el detalle (salón, pasajeros, hojas de las puertas, tapa); más allá, el modelo lejano de
// metroTren.js: un material por coche y sin sombras. Con un tren cada 90 s hay varios a la vista a la vez.
const DETALLE=mobile?140:220
// Poses de los coches de cada tren, del cuadro en curso.
const poses=trenes.map(()=>Array.from({length:L.COCHES},()=>({})))
const centros=trenes.map(()=>({x:0,z:0}))
function posar(){
 for(const [i,t] of trenes.entries()){
  for(let k=0;k<L.COCHES;k++)L.poseCoche(t,k,poses[i][k])
  const a=poses[i][0],b=poses[i][L.COCHES-1];centros[i].x=(a.x+b.x)/2;centros[i].z=(a.z+b.z)/2
 }
}
posar()
const local=(o,x,z)=>{const dx=x-o.x,dz=z-o.z;return [dx*o.fx+dz*o.fz,dx*o.rx+dz*o.rz]}
const abiertas=t=>t.puertas>.8
const quietoEnPatio=t=>t.modo==='estacionado'||L.enPatioTaller(t)&&t.v===0
// Hasta dónde se camina en cada coche: hasta el pupitre en las cabinas (adelante en el 0, atrás en el último), que están
// abiertas al salón.
function salon(k,x,z,r=0){
 const x0=k===L.COCHES-1?-PUESTO:-MEDIO,x1=k===0?PUESTO:MEDIO
 if(abs(z)>W-.12-r)return false
 if(x<x0+r||x>x1-r)return false
 return true
}
// El umbral de una puerta abierta, del lado del andén (siempre a la derecha de la marcha).
const umbral=(x,z)=>z>W-.14&&z<W+.5&&L.PUERTAS.some(d=>abs(x-d)<L.VANO-.08)
const cercaTren=(i,x,z)=>hypot(centros[i].x-x,centros[i].z-z)<L.LARGO_TREN/2+8

// ---------- Capa de pisos ----------
const SUELTO={f:0,freno:false}
// La tapa gira sobre la bisagra de adelante y queda colgando frente al pupitre, bajo el parabrisas: no tapa la vía.
const TAPA_ABIERTA=2.2
const ultimaPos={x:0,z:0}
// Alto libre sobre un piso a cota y (hasta la losa de encima), o Infinity al aire libre.
function techoSobre(x,z,y){let t=Infinity;L.losasEn(x,z,v=>{if(v>y+.6&&v-y<t)t=v-y});return t===Infinity?t:t-.35}
let subida=null,palancaPos=0,vista='cabina',ultimaCota=null,bordo=null,teleporte=null,manejando=false,tapa=0,mando={f:0,freno:false},plantado=null,pitos=0,festejos=0
const pie={q:null,tren:null}
function apoyo(x,z,y,tope=.45){
 let m=tope+1e-6,h=null;pie.q=null;pie.tren=null
 const probar=(v,q,t)=>{const g=abs(v-y);if(g<m){m=g;h=v;pie.q=q;pie.tren=t}}
 const soloTren=bordo&&!abiertas(bordo.t)
 for(const [i,t] of trenes.entries()){
  if(soloTren&&bordo.t!==t||!enJuego(t)||!cercaTren(i,x,z))continue
  const propio=bordo?.t===t
  if(!propio&&!abiertas(t))continue
  for(let k=0;k<L.COCHES;k++){
   const o=poses[i][k],[a,b]=local(o,x,z)
   if(abs(a)>MEDIO+.5)continue
   if(salon(k,a,b)||abiertas(t)&&umbral(a,b))probar(o.y+L.PISO+a*o.m,null,t)
  }
 }
 if(!soloTren&&metroActivo())L.losasEn(x,z,(v,q)=>probar(v,q,null))
 return h
}
const RUEDA=Array.from({length:8},(_,i)=>[cos(i*PI/4),sin(i*PI/4)])
const enCaja=(x,z)=>x>-13300&&x<1500&&z>1000&&z<11900
const capa={
 x0:-13300,x1:1500,z0:1000,z1:11900,solo:true,
 piso(x,z,y){
  // Recién subido desde el suelo del patio el piso del coche queda más de un metro arriba: se toma de una vez.
  if(subida&&performance.now()<subida.hasta&&hypot(x-subida.x,z-subida.z)<1.5)return subida.y
  return apoyo(x,z,y)
 },
 choca(x,z,r,y){
  if(bordo)return RUEDA.some(([a,b])=>apoyo(x+a*r*.8,z+b*r*.8,y,.62)===null)
  if(!metroActivo())return false
  if(L.chocaMuro(x,z,r,y))return true
  const en=apoyo(x,z,y)
  if(en===null)return false
  // Sobre una losa: no se sale por donde no hay piso, salvo a un escalón de la calle (puertas y entradas) o del andén de una
  // estación TM (el pie de las escaleras que bajan de las pasarelas).
  return RUEDA.some(([a,b])=>{
   const X=x+a*r*.8,Z=z+b*r*.8
   if(apoyo(X,Z,en,.62)!==null)return false
   const g=altura(X,Z),tm=pisoTM(X,Z,en-g,altura,ESCALON)
   return abs(g+(tm||.2)-en)>ESCALON
  })
 },
 // La cámara no pasa los muros de los edificios de acceso ni las losas de encima (pisos.js la acerca al personaje); a bordo, no
 // sale del coche.
 camara(x,z,r,ojos){
  if(!bordo)return ojos!=null&&(L.chocaMuro(x,z,r,ojos)||techoSobre(x,z,ojos-1.64)<1.9)
  const i=trenes.indexOf(bordo.t)
  for(let k=0;k<L.COCHES;k++){const [a,b]=local(poses[i][k],x,z);if(abs(a)<MEDIO+.3&&abs(b)<W-.15-r)return false}
  return true
 },
 techo(){return bordo?2.25:ultimaCota==null?Infinity:techoSobre(ultimaPos.x,ultimaPos.z,ultimaCota)},
 abordo(){return bordo?bordo.y:null},
 llevar(p,dt,cota){
  const activo=metroActivo()
  if(!activo&&manejando)soltar()
  dt=min(dt,.1)
  // Quién va adentro, antes de mover nada.
  bordo=null;plantado=null;ultimaCota=cota;ultimaPos.x=p.x;ultimaPos.z=p.z
  if(cota!==null&&cota!==undefined){
   for(const [i,t] of trenes.entries()){
    if(!enJuego(t)||!cercaTren(i,p.x,p.z))continue
    for(let k=0;k<L.COCHES&&!bordo;k++){
     const o=poses[i][k],[a,b]=local(o,p.x,p.z)
     if(salon(k,a,b,-.05)&&abs(o.y+L.PISO+a*o.m-cota)<.6)bordo={t,i,k,x:a,z:b,y:o.y+L.PISO+a*o.m}
    }
    if(bordo){subida=null;break}
   }
   if(!bordo&&activo)plantado=L.estacionEn(p.x,p.z)
  }
  if(manejando&&(!bordo||!bordo.t.dirigido))soltar()
  // Marcha de todos los trenes.
  if(activo)for(const t of trenes){
   const ev=L.marchar(t,dt,t.dirigido?(tapa>TAPA_ABIERTA-.15?mando:SUELTO):null)
   if(ev.includes('vuelta')&&bordo?.t===t){bordo.k=L.COCHES-1-bordo.k;bordo.x=-bordo.x;bordo.z=-bordo.z}
   if(bordo?.t===t)for(const e of ev)avisar(e,t)
  }
  if(bordo&&!manejando&&activo)vigilarLlegada(bordo.t)
  posar()
  tapa+=(manejando?TAPA_ABIERTA-tapa:-tapa)*min(1,dt*2.4)
  palancaPos+=((manejando?(mando.freno?-1:mando.f):0)-palancaPos)*min(1,dt*6)
  if(teleporte){
   // Desde el piso del patio (sin losa debajo) la cota es la del suelo.
   const {x,z,y}=teleporte,r=[x-p.x,y-(cota??altura(p.x,p.z)),z-p.z];teleporte=null;bordo=null
   p.x=x;p.z=z;return r
  }
  if(!bordo)return null
  if(manejando){bordo.k=0;bordo.x=PUESTO-.32;bordo.z=0}
  const o=poses[bordo.i][bordo.k],X=o.x+o.fx*bordo.x+o.rx*bordo.z,Z=o.z+o.fz*bordo.x+o.rz*bordo.z,h=o.y+L.PISO+bordo.x*o.m
  const r=[X-p.x,h-cota,Z-p.z];p.x=X;p.z=Z;bordo.y=h
  return r
 },
 letrero(p){
  if(bordo?.t.modo==='estacionado')return tr('Metro Línea 1')+' · '+tr('Tren estacionado en el patio taller El Corzo')
  if(!metroActivo())return null
  if(bordo){
   const t=bordo.t,aqui=L.paradaActual(t),prox=L.proximaParada(t),km=round(t.v*3.6)
   let txt=tr('Metro Línea 1')+' · '
   if(manejando&&tapa<TAPA_ABIERTA-.15)return txt+tr('Retirando la tapa del pupitre…')
   if(L.enPatioTaller(t))txt+=t.patio.dir>0&&t.patio.espera<=0?tr('Rumbo al patio taller El Corzo'):t.patio.dir>0?tr('Patio taller El Corzo')+(abiertas(t)?' · '+tr('Puertas abiertas'):''):tr('Saliendo del patio hacia Gibraltar')
   else if(aqui)txt+=tr('Estación {nombre}',{nombre:aqui.e.nombre})+(abiertas(t)?' · '+tr('Puertas abiertas'):'')
   else txt+=prox?.e?tr('Próxima estación: {nombre}',{nombre:prox.e.nombre}):tr('Cambio de vía')
   txt+=' · '+tr('{n} km/h',{n:km})
   if(manejando)txt+=' · '+tr('Mando manual')+(t.atp?' · ATP':'')
   return txt
  }
  const e=plantado
  if(!e||ultimaCota==null)return null
  const q=L.nivelEn(e,p.x,p.z,ultimaCota)
  const nombre=tr('Estación {nombre}',{nombre:e.nombre})
  if(!q)return 'Metro · '+nombre
  if(q.anden&&!q.acceso){
   const m=q.anden,eta=llegada(e,m)
   return 'Metro · '+nombre+' · '+tr('Nivel 3')+' · '+tr(m>0?'Andén hacia Calle 72':'Andén hacia Gibraltar')+(eta==null?'':' · '+(eta<20?tr('Tren llegando'):tr('Próximo tren en {t}',{t:reloj(eta)})))
  }
  const nivel=q.puente||q.superior?tr('Nivel 3 · Pasarela al andén'):q.escalera||q.electrica?tr(q.lado?'Escaleras al andén':'Escaleras'):
   q.sotano?tr('Sótano · Cicloparqueaderos'):q.cruce?tr('Nivel 2 · Pasarela al otro costado'):q.nivel===1?tr('Nivel 1 · Calle'):q.acceso?.mezz?tr('Nivel 2 · Mezzanine'):tr('Nivel 2 · Vestíbulo')
  return 'Metro · '+nombre+' · '+nivel+(e.conexion&&q.nivel===1?' · '+tr('Conexión con TransMilenio {nombre}',{nombre:e.conexion}):'')
 }
}
pisosCerro.push(capa)

const reloj=s=>floor(s/60)+':'+String(floor(s%60)).padStart(2,'0')
// Segundos hasta que el próximo tren de ese sentido abra las puertas en la estación, con la velocidad comercial.
function llegada(e,m){
 const p=L.paradaDe(e,m);if(!p)return null
 let mejor=Infinity
 for(const t of trenes){
  if(t.parada===p&&t.v===0)return 0
  const d=L.modU(p.u-t.u);mejor=min(mejor,d/12+(t.v===0&&t.espera>0?t.espera:0))
 }
 return mejor===Infinity?null:mejor
}

// ---------- Avisos a bordo ----------
// Los consume sonidos.js (voz) y se muestran en la barra. {tipo:'proxima'|'estacion'|'ultima'|'puertas', nombre}
export const avisos=[]
const avisar=(e,t)=>{
 if(e==='sale'){const p=L.proximaParada(t);if(p?.e)avisos.push({tipo:'proxima',nombre:p.e.nombre,i:p.e.i,cuando:performance.now()});t.anunciado=false}
 else if(e==='llega'&&t.parada?.e){
  const ultima=t.parada.e.i===(t.parada.sentido>0?L.estaciones.length-1:0)
  avisos.push({tipo:ultima?'ultima':'estacion',nombre:t.parada.e.nombre,i:t.parada.e.i,cuando:performance.now()})
 }
 if(avisos.length>6)avisos.shift()
}
// A 300 m de la parada: "Próxima estación…" otra vez, antes de frenar.
function vigilarLlegada(t){
 if(t.anunciado||t.v<3||L.enPatioTaller(t))return
 const p=L.proximaParada(t);if(!p?.e)return
 const d=L.modU(p.u-t.u)
 if(d<320){t.anunciado=true;avisos.push({tipo:'llegando',nombre:p.e.nombre,i:p.e.i,cuando:performance.now()})}
}

// ---------- Mando manual ----------
function soltar(){
 if(!manejando)return
 manejando=false
 const t=trenes.find(q=>q.dirigido);if(t)L.soltarMando(t)
}

// ---------- Montaje ----------
// Puertas de andén: vidrio hasta VIDRIO_ANDEN (un poco más alto que el tren, que sobresale 2,8 m del andén y 3,1 m con los equipos del techo), con marcos de acero en la orilla de cada andén. Las hojas frente a las puertas del tren se
// deslizan a los lados cuando hay un tren detenido con las puertas abiertas; el resto del tiempo cierran el andén.
const VIDRIO_ANDEN=3.2
const VANOS_ANDEN=(()=>{const r=[];for(let k=0;k<L.COCHES;k++){const c=(k+.5)*L.PASO-L.LARGO_TREN/2;for(const d of L.PUERTAS)r.push(c+d)}return r})()
function armarPuertasAnden(T,motor,e){
 const M=e.M,y=e.yA,P=(s,l,h)=>{const [x,z]=M.xz(s,l);return [x,y(s)+h,z]},vid=motor.mats.vidrioMetro?'vidrioMetro':'solid'
 const montar=f=>{const g=new T.Group(),b=new motor.Batch(g,false);f(b);b.finish();for(const o of g.children){o.matrixAutoUpdate=true;o.renderOrder=1}return g}
 const panel=(b,s0,s1,l,h0,h1,c,m='solid')=>b.face(m,[P(s0,l,h0),P(s1,l,h0),P(s1,l,h1),P(s0,l,h1)],c)
 const fijo=montar(b=>{for(const m of [-1,1]){
  const l=m*(L.BORDE+.08)
  let a=-e.medio
  const cierra=(u,v)=>{if(v-u<.05)return;const H=VIDRIO_ANDEN;panel(b,u,v,l,.05,H,'#6f8f99',vid);panel(b,u,v,l,H,H+.12,'#5d6467');panel(b,u,v,l,0,.06,'#5d6467')}
  for(const c of VANOS_ANDEN){cierra(a,c-.85);a=c+.85;for(const k of [-.85,.85]){panel(b,c+k-.06,c+k+.06,l,0,VIDRIO_ANDEN+.12,'#3c4447');panel(b,c+k-.06,c+k+.06,l+m*.12,0,VIDRIO_ANDEN+.12,'#3c4447')}}
  cierra(a,e.medio)
 }})
 const hojas=[-1,1].map(m=>[-1,1].map(h=>montar(b=>{const l=m*(L.BORDE+.05)
  for(const c of VANOS_ANDEN){const s0=h<0?c-.8:c,s1=h<0?c:c+.8
   const H=VIDRIO_ANDEN-.02;panel(b,s0,s1,l,.08,H,'#7c9ba4',vid);panel(b,s0,s1,l,H,H+.07,'#9aa1a3');panel(b,s0,s1,l,.02,.08,'#9aa1a3')
   panel(b,h<0?s1-.05:s0,h<0?s1:s0+.05,l,.02,VIDRIO_ANDEN+.05,'#d8202c')}})))
 return {e,fijo,hojas,g:[fijo,...hojas.flat()]}
}
// Pasajeros: los mismos de los buses de TransMilenio (pasajerosTM.js, ocupantesBus), solo adultos. Cada coche cercano es un
// «vehículo» con sus puestos en el marco del bus: x a la izquierda de la marcha, z hacia adelante, y los pies en el piso.
// Sentados de espaldas a la ventana, mirando al pasillo.
// Fracción de la ocupación de un bus: de 4 a 11 personas por coche según la hora; se ve gente sin llenarlo (cada una se dibuja).
const CUPO_COCHE=.4
const PUESTOS_COCHE=(()=>{
 const r=[],tope=FRENTE-1.3,cortes=[-tope,...L.PUERTAS.flatMap(d=>[d-L.VANO-.2,d+L.VANO+.2]),tope]
 for(let i=0;i+1<cortes.length;i+=2)for(let x=cortes[i]+.35;x<cortes[i+1]-.2;x+=.62)for(const m of [-1,1])
  r.push({cuerpo:0,x:-m*(W-.45),y:L.PISO,z:x,a:m>0?PI/2:-PI/2,sentado:true})
 for(const d of L.PUERTAS)for(const k of [-1,1])r.push({cuerpo:0,x:k*.42,y:L.PISO,z:d+k*(L.VANO+.35),a:k>0?PI:0,sentado:false})
 return r
})()
// El jugador a bordo: su figura (protagonista.js) recibe la misma luz que el salón. Se alumbran una sola vez los materiales que aún
// no lo estén (cambiar de ropa trae materiales nuevos); `salones.jugador` la prende y la apaga.
function alumbrarFigura(raiz){
 raiz?.traverse(o=>{
  if(!o.isMesh)return
  for(const m of Array.isArray(o.material)?o.material:[o.material]){
   if(!m||m.userData.luzSalon)continue
   m.userData.luzSalon=true
   const antes=m.onBeforeCompile,clave=m.customProgramCacheKey
   m.onBeforeCompile=(s,r)=>{
    antes?.call(m,s,r)
    s.uniforms.luzSalonJugador=salones.jugador
    s.fragmentShader='uniform float luzSalonJugador;\n'+s.fragmentShader.replace('#include <emissivemap_fragment>',
     '#include <emissivemap_fragment>\n totalEmissiveRadiance+=luzSalonJugador*.7*diffuseColor.rgb*vec3(.97,.96,.92);')
   }
   m.customProgramCacheKey=()=>clave.call(m)+'|salon'
   m.needsUpdate=true
  }
 })
}
export function metro(T,scene,altura,{estatica=false}={}){
 // Un vehículo de pasajeros por coche de cada tren (se llenan al acercarse y se sueltan al alejarse).
 const vagones=trenes.map(()=>Array.from({length:L.COCHES},()=>({x:0,y:0,z:0,a:0,tomado:true,disponible:true,puestos:PUESTOS_COCHE,cupo:CUPO_COCHE})))
 const cercanos=[]
 let modelo=null,modeloTren=null,pedido=null,giroMarca=0
 const puertasAnden=new Map()
 const coches=trenes.map(()=>null),casetas=[]
 function armarModelo(){
  pedido??=import('./metroTren.js').then(m=>{modeloTren=m;modelo=m.armar(T,motor.mats)}).catch(e=>{pedido=null;console.warn('Trenes del metro',e)})
 }
// Pantallas del coche (en la cornisa del techo): un solo lienzo para el tren del jugador, fondo azul y letras blancas con la
 // próxima estación y el recorrido en líneas y puntos. Se repinta solo cuando cambia lo que muestra.
 const pantalla={mat:null,geo:null,ctx:null,tex:null,clave:''}
 function armarPantalla(){
  if(pantalla.mat)return
  const c=document.createElement('canvas');c.width=1024;c.height=308
  pantalla.ctx=c.getContext('2d');pantalla.tex=new T.CanvasTexture(c);pantalla.tex.colorSpace=T.SRGBColorSpace;pantalla.tex.anisotropy=4
  // En el teléfono los lienzos se vacían al subir; este se vuelve a pintar en cada estación.
  pantalla.tex.userData.repinta=true
  pantalla.mat=new T.MeshBasicMaterial({map:pantalla.tex,toneMapped:false,fog:false})
  const pos=[],uv=[],idx=[]
  for(const [x,m] of modeloTren.PANTALLAS){const q=modeloTren.esquinasPantalla(x,m),k=pos.length/3
   for(const p of q)pos.push(...p);uv.push(0,0,1,0,1,1,0,1);idx.push(k,k+1,k+2,k,k+2,k+3,k,k+2,k+1,k,k+3,k+2)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx)
  pantalla.geo=g
 }
 function pintarPantalla(t){
  const aqui=L.paradaActual(t),prox=L.proximaParada(t),patio=L.enPatioTaller(t)
  const sentido=(aqui??prox)?.sentido??1,e=(aqui??prox)?.e
  const clave=[patio?'p':'',aqui?'a':'',e?.i,sentido].join('|')
  if(clave===pantalla.clave)return
  pantalla.clave=clave
  const x=pantalla.ctx,Wc=1024,Hc=308
  x.fillStyle='#0d3f8f';x.fillRect(0,0,Wc,Hc)
  x.fillStyle='#ffffff';x.textBaseline='alphabetic'
  const fin=sentido>0?L.estaciones.at(-1):L.estaciones[0]
  x.font='600 34px system-ui,sans-serif';x.globalAlpha=.8
  x.fillText(patio?'Línea 1':aqui?'Estación':'Próxima estación',40,62)
  x.textAlign='right';x.fillText('Hacia '+fin.nombre,Wc-40,62);x.textAlign='left';x.globalAlpha=1
  x.font='700 76px system-ui,sans-serif'
  x.fillText(patio?'Patio taller El Corzo':e?.nombre??'',40,150,Wc-80)
  // Recorrido: de izquierda a derecha en el sentido de la marcha; las estaciones pasadas más tenues y la actual o la próxima
  // con un anillo.
  const n=L.estaciones.length,x0=60,x1=Wc-60,y=232,paso=(x1-x0)/(n-1)
  const orden=L.estaciones.map((_,k)=>sentido>0?k:n-1-k),pos=e?orden.indexOf(e.i):-1
  x.lineCap='round'
  x.strokeStyle='rgba(255,255,255,.35)';x.lineWidth=8;x.beginPath();x.moveTo(x0,y);x.lineTo(x1,y);x.stroke()
  if(pos>0){x.strokeStyle='#ffffff';x.beginPath();x.moveTo(x0,y);x.lineTo(x0+paso*(aqui?pos:pos-.5),y);x.stroke()}
  for(let k=0;k<n;k++){const cx=x0+paso*k
   x.fillStyle=k<pos||(k===pos&&aqui)?'#ffffff':'rgba(255,255,255,.55)';x.beginPath();x.arc(cx,y,k===pos?0:9,0,2*PI);x.fill()
   if(k===pos){x.fillStyle='#ffffff';x.beginPath();x.arc(cx,y,17,0,2*PI);x.fill();x.fillStyle='#0d3f8f';x.beginPath();x.arc(cx,y,8,0,2*PI);x.fill()}}
  x.font='600 22px system-ui,sans-serif';x.fillStyle='#ffffff';x.globalAlpha=.85
  x.fillText(L.estaciones[orden[0]].nombre,x0-20,y+52);x.textAlign='right';x.fillText(fin.nombre,x1+20,y+52);x.textAlign='left';x.globalAlpha=1
  pantalla.tex.needsUpdate=true
 }
 function cochesDe(i){
  if(coches[i])return coches[i]
  return coches[i]=Array.from({length:L.COCHES},(_,k)=>{
   const g=(k===0||k===L.COCHES-1?modelo.cabina:modelo.medio).clone()
   g.name='Metro · tren '+(i+1)+' · coche '+(k+1)
   // Hojas de las puertas: [lado][hoja]. Se abren las del andén, a la derecha de la marcha.
   const hojas=modelo.hojas.map(l=>l.map(h=>{const c=h.clone();g.add(c);return c}))
   let tapa=null
   let palanca=null
   if(k===0||k===L.COCHES-1){tapa=modelo.tapa.clone();tapa.position.set(FRENTE+.75,L.PISO+1,0);g.add(tapa);palanca=modelo.palanca.clone();palanca.position.set(FRENTE+.475,L.PISO+1,.225);g.add(palanca)}
   armarPantalla();const pant=new T.Mesh(pantalla.geo,pantalla.mat);pant.name='Metro · pantallas';pant.visible=false;g.add(pant)
   scene.add(g)
   return {g,hojas,tapa,palanca,pant}
  })
 }
 // Coches lejanos: todos van en una malla con instancias por pieza (cabina y medio), así la tarjeta gráfica los dibuja
 // en una o dos llamadas en vez de una por coche; el procesador solo escribe la pose de cada uno.
 let flota=null
 const poseLejos=new T.Object3D(),matLejos=new T.Matrix4()
 function flotaLejos(){
  if(flota)return flota
  flota={cabina:[],medio:[],todas:[]}
  for(const [k,src,cap] of [['cabina',modelo.cabinaLejos,trenes.length*2],['medio',modelo.medioLejos,trenes.length*(L.COCHES-2)]])
   for(const o of src.children){o.updateMatrix();const im=new T.InstancedMesh(o.geometry,o.material,cap);im.name='Metro · coches lejanos';im.frustumCulled=false;im.castShadow=im.receiveShadow=false;im.count=0;im.userData.base=o.matrix.clone();scene.add(im);flota[k].push(im);flota.todas.push(im)}
  return flota
 }
 function actualizar(p,dt=0,hora=.5){
  const activo=metroActivo()
  if(!modelo){armarModelo();return}
  // Casetas: en las estaciones y en el patio, con la línea en obra o en operación.
  // Puntos de activación: solo el logo del metro flotando; parado debajo aparece el menú para cambiar el modo de la línea.
  if(!casetas.length)for(const c of L.casetas){const g=new T.Group();g.name='Metro · activación '+c.nombre;g.visible=false;const mk=modelo.marcador.clone();mk.position.y=ALTO_LOGO;g.add(mk);scene.add(g);casetas.push({c,g,mk})}
  giroMarca+=dt*1.6
  for(const {c,g,mk} of casetas){
   const d=hypot(c.x-p.x,c.z-p.z);g.visible=d<VER_CASETA
   // Cerca de una caseta se baja de una vez el dibujo de las estaciones: al activar la línea ya está listo.
   if(d<80&&!activo)prepararOperacion()
   // El logo crece con la distancia para que se distinga desde lejos; de cerca queda a la altura de una señal, encima de uno.
   mk.rotation.y=giroMarca;mk.scale.setScalar(min(7,max(1,d/45)));mk.position.y=ALTO_LOGO+min(6,max(0,d/45-1))*1.2
   if(g.visible){if(c.e)L.asegurar(c.e);g.position.set(c.x,c.y??altura(c.x,c.z),c.z);g.rotation.y=c.giro}
  }
  // Puertas de andén de las estaciones cercanas, abiertas al ritmo de las del tren detenido.
  for(const e of L.estaciones){
   const cerca=activo&&hypot(e.M.x-p.x,e.M.z-p.z)<(mobile?260:420)
   let q=puertasAnden.get(e)
   if(!cerca){if(q)for(const g of q.g)g.visible=false;continue}
   if(!q){L.asegurar(e);q=armarPuertasAnden(T,motor,e);for(const g of q.g)scene.add(g);puertasAnden.set(e,q)}
   for(const g of q.g)g.visible=true
   for(const [k,m] of [-1,1].entries()){
    let ab=0
    for(const t of trenes)if(t.parada?.e===e&&t.parada.sentido===m&&t.v===0)ab=max(ab,t.puertas)
    for(const [j,h] of [-1,1].entries())q.hojas[k][j].position.set(e.M.Dx*h*.78*ab,0,e.M.Dz*h*.78*ab)
   }
  }
  const fl=flotaLejos()
  for(const im of fl.todas)im.count=0
  for(const [i,t] of trenes.entries()){
   const lejos=hypot(centros[i].x-p.x,centros[i].z-p.z)
   const ver=enJuego(t)&&lejos<VER
   const detalle=ver&&(lejos<DETALLE||bordo?.t===t)
   if(coches[i]&&!detalle)for(const c of coches[i])c.g.visible=false
   if(!ver)continue
   if(!detalle){
    for(let k=0;k<L.COCHES;k++){const o=poses[i][k],atras=k===L.COCHES-1
     poseLejos.position.set(o.x,o.y,o.z);poseLejos.rotation.set(0,o.giro+(atras?PI:0),Math.atan(atras?-o.m:o.m),'YZX');poseLejos.updateMatrix()
     for(const im of fl[k===0||atras?'cabina':'medio']){matLejos.multiplyMatrices(poseLejos.matrix,im.userData.base);im.setMatrixAt(im.count++,matLejos)}}
    continue
   }
   const lista=cochesDe(i)
   for(let k=0;k<L.COCHES;k++){
    const o=poses[i][k],{g,hojas,tapa:t2,palanca,pant}=lista[k],atras=k===L.COCHES-1
    pant.visible=bordo?.t===t&&metroActivo()
    g.visible=true;g.position.set(o.x,o.y,o.z);g.rotation.set(0,o.giro+(atras?PI:0),Math.atan(atras?-o.m:o.m),'YZX')
    // El último coche va volteado: su derecha es la izquierda del tren.
    const lado=atras?0:1,ab=t.puertas*(L.VANO-.06)
    for(const [m,par] of hojas.entries())for(const [h,hoja] of par.entries())hoja.position.x=m===lado?(h?1:-1)*ab:0
    if(t2)t2.rotation.z=t.dirigido&&k===0?tapa:0
    if(palanca)palanca.rotation.z=t.dirigido&&k===0?-.55*palancaPos:0
   }
  }
  for(const im of fl.todas)if(im.count)im.instanceMatrix.needsUpdate=true
  if(bordo&&pantalla.mat&&metroActivo())pintarPantalla(bordo.t)
  // Coches cercanos, ya puestos en su sitio de este cuadro: pisos.js los suma a los buses de ocupantesBus (pasajerosTM.js).
  cercanos.length=0
  if(activo&&!estatica){
   for(const [i,t] of trenes.entries()){
    if(t.modo==='estacionado'||hypot(centros[i].x-p.x,centros[i].z-p.z)>L.LARGO_TREN/2+60)continue
    for(let k=0;k<L.COCHES;k++){const o=poses[i][k],v=vagones[i][k];v.x=o.x;v.y=o.y;v.z=o.z;v.a=atan2(-o.fx,o.fz);cercanos.push(v)}
   }
  }
  // Los mismos coches, como cajas alumbradas para los pasajeros (salones de figurasTM.js): el salón tiene luz propia y ellos también.
  let n=0
  for(const [i,t] of trenes.entries()){
   if(n>=MAX_SALONES||!activo||estatica||t.modo==='estacionado'||hypot(centros[i].x-p.x,centros[i].z-p.z)>L.LARGO_TREN/2+60)continue
   for(let k=0;k<L.COCHES&&n<MAX_SALONES;k++,n++){
    const o=poses[i][k],c=salones.cajas.value,j=n*8
    c[j]=o.x;c[j+1]=o.y+L.PISO+1.2;c[j+2]=o.z;c[j+3]=L.LARGO_COCHE/2+(k===0||k===L.COCHES-1?1:.3)
    c[j+4]=o.fx;c[j+5]=o.fz;c[j+6]=L.ANCHO/2;c[j+7]=1.6
   }
  }
  salones.cuantas.value=n
  // El jugador en un coche del metro alumbrado: su figura también (la primera vez se le alistan los materiales).
  const enSalon=!!bordo
  if(enSalon&&!salones.jugador.value)alumbrarFigura(scene.getObjectByName('Protagonista'))
  salones.jugador.value=enSalon?1:0
 }
 return {actualizar,
  // Coches del metro cerca del jugador, como vehículos con puestos para la gente a bordo.
  get pasajeros(){return cercanos},
  get manejando(){return manejando},
  // Dos vistas al manejar: desde el puesto (primera persona) o el tren desde atrás y arriba. Devuelve la nueva.
  cambiarVista(){vista=vista==='cabina'?'tren':'cabina';return vista},
  get vista(){return vista},
  // Cámara de la vista del tren: [x,y,z, punto mirado], o null si no aplica.
  camaraTren(){
   if(!manejando||vista!=='tren'||!bordo)return null
   // Baja y cerca: cabe bajo la cubierta de las estaciones y deja ver la cabina y la vía adelante.
   const o=poses[bordo.i][0],d=17,h=5.3
   return [o.x-o.fx*d,o.y+h,o.z-o.fz*d,o.x+o.fx*30,o.y+2.4,o.z+o.fz*30]
  },
  // Las casetas cercanas en el minimapa.
  mini(map,p,scale,punto){for(const c of L.casetas)if(hypot(c.x-p.x,c.z-p.z)<900)punto(map,p,c.x,c.z,scale,'#e0303d')},
  get abordo(){return !!bordo},
  // Sonidos que pide el jugador: el pito del tren (tecla B, manejando) y la felicitación al terminar la obra. sonidosMetro.js
  // los cuenta y suena uno por cada aumento.
  get pitos(){return pitos},
  get festejos(){return festejos},
  pitar(){if(manejando)pitos++},
  get bordo(){return bordo},
  // Tracción del jugador mientras maneja: f de -1 (freno) a 1, y el freno de emergencia.
  mando(f,freno){mando.f=f;mando.freno=!!freno},
  avisos,
  // La acción de la tecla E: {texto, usar()}; usar devuelve el mensaje que se muestra, si hay.
  accion(p,cota){
   if(p.seat)return null
   const c=L.casetaEn(p.x,p.z)
   if(c&&!bordo){
    const activo=metroActivo()
    return {texto:activo?tr('Metro · dejar la Línea 1 en obra'):tr('Metro · activar la Línea 1'),
     usar(){soltar();activarMetro(!activo);if(!activo)festejos++;return activo?tr('La Línea 1 vuelve a estar en obra'):tr('Línea 1 en operación · los trenes ya corren entre Gibraltar y Calle 72')}}
   }
   // En el patio, junto a un coche de un tren quieto (estacionado, o el que vino a parquearse), se sube o se baja por la puerta.
   if(bordo&&!manejando&&quietoEnPatio(bordo.t)){
    const o=poses[bordo.i][bordo.k],m=bordo.z<0?-1:1,X=o.x+o.fx*bordo.x+o.rx*m*(W+1.1),Z=o.z+o.fz*bordo.x+o.rz*m*(W+1.1)
    return {texto:tr('Bajar del tren'),usar(){teleporte={x:X,z:Z,y:altura(X,Z)};return tr('Patio taller El Corzo')}}
   }
   if(!bordo){
    const suelo=cota??altura(p.x,p.z)
    for(const [i,t] of trenes.entries()){
     if(!enJuego(t)||!quietoEnPatio(t)||!cercaTren(i,p.x,p.z))continue
     for(let k=0;k<L.COCHES;k++){
      const o=poses[i][k],[a,b]=local(o,p.x,p.z),piso=o.y+L.PISO
      if(abs(a)>L.LARGO_COCHE/2-1.2||abs(b)<W-.1||abs(b)>W+2.6||suelo>piso-.4)continue
      const m=b<0?-1:1,X=o.x+o.fx*a+o.rx*m*(W-.7),Z=o.z+o.fz*a+o.rz*m*(W-.7)
      return {texto:tr('Subir al tren'),usar(){teleporte={x:X,z:Z,y:piso};subida={x:X,z:Z,y:piso,hasta:performance.now()+1500};return tr('A bordo')}}
     }
    }
   }
   if(!metroActivo())return null
   if(bordo){
    if(manejando&&L.puedeAbrir(bordo.t))return {texto:tr('Abrir las puertas'),usar(){L.abrirPuertasManual(bordo.t);return tr('Puertas abiertas · W las cierra y arranca')}}
    if(manejando)return {texto:tr('Dejar el mando del tren'),usar(){soltar();return tr('El tren vuelve a la conducción automática')}}
    if(bordo.k===0&&bordo.x>FRENTE-2.2&&abs(bordo.z)<1)return {texto:tr('Tomar el mando manual'),usar(){
     const t=bordo.t;for(const q of trenes)if(q.dirigido&&q!==t)L.soltarMando(q)
     L.tomarMando(t);manejando=true;vista='cabina'
     const o=poses[bordo.i][0];p.a=atan2(o.fx,-o.fz);p.aim=0
     return tr('Retirando la tapa del pupitre · W acelera, S frena, espacio freno de emergencia, B pita, E abre las puertas')}}
    return null
   }
   if(cota==null)return null
   const s=L.ascensorEn(p.x,p.z,cota)
   if(s){
    const {a,e,i}=s,j=(i+1)%a.paradas.length,q=a.paradas[j],[x,z]=e.M.xz(q.s,q.l)
    return {texto:tr('Ascensor · ir a {nivel}',{nivel:tr(q.nombre)}),usar(){teleporte={x,z,y:q.y};return tr('{estacion} · {nivel}',{estacion:e.nombre,nivel:tr(q.nombre)})}}
   }
   return null
  }
 }
}
export {trenes,capa}
