import {abreviar,rotular,reservar,distancia,colorMapa,pintarIcono} from './cartografia.js'
import {interiorMapa} from './cobertura.js'
import {bloquesPintados} from './sueloPintado.js'
import {lejana} from './relieve.js'
import {$,lighting,horaLocal} from './render.js'
import {tactil} from './telefono.js'
import {descomprimir} from './chico.js'
import {tr} from './idioma.js'
import {seguirDedo} from './dedo.js'
import {doble,glifo,segun} from './leyendas.js'
const partida=['Balcony 93','Carrera 16',5.45,-140.25,-1.45,.13]
const chico=[
 ['Esquina de la 93','Carrera 16',.45,4.97,-.12,.21],
 ['Terraza de BBC','Calle 93B',-9,-223.89,-.97,.06],
 ['Centro 93','Avenida 15',87.13,-71.52,.91,.12]
]
// Los únicos lugares con punto en el mapa: sitios conocidos en zonas trabajadas a detalle. Los
// demás conservan su enlace directo (?lugar=…) y salen sólo al buscarlos por nombre.
const conPunto=new Set([
 'Aeropuerto El Dorado · Fontibón','Avioneta · El Dorado, aviación general','Avioneta · pista de Guaymaral',
 'Plaza de Bolívar · La Candelaria','Acceso a Monserrate · Santa Fe','Teleférico y funicular de Monserrate','Sendero de Monserrate',
  'Monserrate · estación del teleférico','Santuario de Monserrate · Santa Fe','Santuario de Guadalupe · Santa Fe','Monumento al Silencio · Santa Fe','Museo Nacional · Santa Fe',
 'Plaza de Lourdes · Chapinero','El Campín · Teusaquillo','Parque Simón Bolívar · Teusaquillo',
 'Biblioteca Virgilio Barco','Parque de los Novios · Barrios Unidos','Plaza Fundacional de Suba','Mirador de los Nevados · Suba',
 'Colina Campestre','San Mateo · Soacha','Portal del Norte · Usaquén','20 de Julio · San Cristóbal','Portal del Tunal · Tunjuelito',
 'Chicó','Parque de la 93','Parque El Virrey','Museo del Chicó','Zona T','Centro Comercial Andino',
 'Centro Felicidad','La Tavola · Parque Japón','Gimnasio Moderno','Quinta Camacho','Unilago',
 'Metro · Estación 16','Metro · Héroes','Puente de la calle 100','El Pedregal','Bonaventto','Teleport',
 'Santa Ana','Centro Comercial Santa Ana','Hacienda Santa Bárbara','Plaza de Usaquén','Fundación Santa Fe','Mirador de La Calera','Peaje Los Patios'
])

// El atlas usa la misma proyección local y las mismas vías que la simulación.
const ancho=43200,medioZ=4300,mitad=ancho/2
const ZONAS=['#37454e','#23594c','#20483e','#286b8e','#306457','#39505b']
// Los tipos de la leyenda del mapa grande, en orden, con su nombre en plural.
const TIPOS_MAPA=[['tejo','Tejo'],['arma','Armerías'],['llave','Talleres'],['camiseta','Ropa'],['casa','Casas'],['encargo','Encargos']]
const COSTURA=[2785,2829]
// Píxeles por metro: con cuánto se abre el mapa, a cuánto se acerca al elegir un lugar y desde dónde se dibuja cuadra por cuadra.
const APERTURA=.25,CERCA=.3,CUADRAS=.3
const limitar=(v,a,b)=>Math.min(b,Math.max(a,v))
const normalizar=v=>v.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').trim()
const clave=(x,z)=>Math.floor(x/130)+','+Math.floor(z/130)
const punto=(el,x,y)=>{el.style.left=x+'px';el.style.top=y+'px'}
const crear=(tag,txt,cls)=>{
 const el=document.createElement(tag)
 if(txt!=null)el.textContent=txt
 if(cls)el.className=cls
 return el
}
async function prepararAtlas([vias,zonas,lugares],barrios){
 const unilago=lugares.find(p=>p[0]==='Unilago')
 if(unilago)unilago.splice(1,5,'Avenida Carrera 15',96.39,1536.3,-1.57,.09)
 lugares.push(['Centro Comercial Andino','Calle 82',405.4,1103.65,1.322,.23],['Sigma','Carrera 19',-272,-552,.302,.55],['Cerros Orientales','Calle 100',420,-989,1.57,.094],['Torre 90','Calle 90',-112,289,1.236,.38],['Teleport','Usaquén',922,-2462,.961,.56],['Subida de la 72','Los Rosales',1582,2400.7,1.765,.10])
 lugares.push(['Juegos infantiles','Parque de la 93',518.9,-181.7,.68,-.045],['Costado oriental del parque','Carrera 11A',542.9,-158.6,.62,.17],['Museo El Chicó','Carrera 7',944,-45,Math.PI/2,.05],['Porterías de la 93','Calle 93A',869.54,-142.8,0,.1])
 lugares.push(['Antejardines','Chicó Oriental',846.52,-221.62,2.265,-.05],['Quintessence Museo','Calle 92',1083,133,.33,.61],['Torre de la 94','Carrera 10',723,-361,1.21,.48],['Bicicletas compartidas','Chicó Oriental',934,-202,-.78,.02])
 // Paradas que también se pueden buscar por su nombre comercial.
 lugares.push(...[["DoubleTree","Transversal 21 con Calle 98",-627.3,-721.6,1.2602,0.372],["Parque 96","Transversal 21",-548.7,-505.3,-1.8873,0.383],["Universidad Antonio Nariño","Transversal 21",-569.9,-544.7,0.6115,0.24],["Parque de Navarra","Calle 97",-600.4,-600,-0.6372,0.3],["Nodo 97","Calle 97",-505.6,-631.8,-0.3871,0.44],["Loft 97","Calle 97",-456.5,-648.8,-0.312,0.43],["Nove","Calle 97 con Transversal 19A",-411.8,-663.3,-0.9606,0.39],["Ozum","Transversal 19A",-391.5,-587.9,1.3998,0.34],["Casa Chicó","Transversal 21",-541.8,-455,0.5692,0.38],["Botánika","Calle 97",-622.3,-599.2,-2.9905,0.44],["OXXO","Calle 90",55.1,293.05,3.14,0.078],["GNB","Calle 90",74.2,293.26,3.14,0.117],["Ciclorruta","Calle 100",-502,-876.85,1.26,-0.21],["Davivienda","Carrera 15",102.92,-267.11,1.57,0.124],["Farmatodo","Carrera 13",364.02,-120.47,1.57,0.125],["Andrés Exprés","Chicó",258.1,-231.45,3.14,0.104],["Pet Gourmet","Carrera 15",88,321.2,-1.57,0.09],["Pepe Ganga","Chicó",219.9,-135.9,3.14,0.088],["Torres Ciien","Occidente",-1630,-560,0.7,0.05],["El Pedregal","Calle 100",1161,-1159,1.765,0.31]])
 const red=new Map(),nombres=new Map(),ejes=Array.from({length:4},()=>new Path2D())
 const incluir=interiorMapa
 let pendientes=0
 const puntas=[[],[]]
 for(const [tipo,nombre,path] of vias){
  if(++pendientes%4096===0)await new Promise(resolve=>setTimeout(resolve,0))
  if(path.length<2)continue
  const eje=ejes[limitar(tipo,0,3)],via=nombre||'Vía local'
  for(const q of [path[0],path[path.length-1]])for(let i=0;i<2;i++)if(Math.abs(q[1]-COSTURA[i])<1)puntas[i].push([...q,tipo,nombre])
  eje.moveTo(...path[0])
  for(let i=1;i<path.length;i++){
   const [x,z]=path[i-1],[u,v]=path[i]
   eje.lineTo(u,v)
   const dx=u-x,dz=v-z,long=dx*dx+dz*dz
   if(!long)continue
   const seg={x,z,dx,dz,long,via,tipo}
   const n=Math.ceil(Math.sqrt(long)/75)
   for(let k=0;k<=n;k++){
    const X=x+dx*k/n,Z=z+dz*k/n
    if(!incluir(X,Z))continue
    const key=clave(X,Z)
    if(!red.has(key))red.set(key,new Set())
    red.get(key).add(seg)
   }
   if(!nombre||!incluir(x+dx*.5,z+dz*.5))continue
   if(!nombres.has(via))nombres.set(via,{via,clave:normalizar(via),mejor:seg,tramos:[]})
   const grupo=nombres.get(via)
   grupo.tramos.push(seg)
   if(long>grupo.mejor.long)grupo.mejor=seg
  }
 }
 // Tinta hipsométrica, curvas a intervalos de 50 m y sombra del relieve.
 const topo=document.createElement('canvas')
 topo.width=topo.height=580
 const tc=topo.getContext('2d'),img=tc.createImageData(580,580)
 for(let j=0;j<580;j++)for(let i=0;i<580;i++){
  const x=i*ancho/580-mitad,z=j*ancho/580-mitad+medioZ,a=lejana(x,z)
  if(a<18)continue
  const u=lejana(x+10,z)-a,v=lejana(x,z+10)-a
  const luz=limitar(.45+.045*(u+v),0,1)
  const curva=~~(a/50)!==~~((a+u)/50)||~~(a/50)!==~~((a+v)/50)
  const k=(j*580+i)*4
  img.data[k]=19+54*luz+(curva?45:0)
  img.data[k+1]=55+82*luz+(curva?42:0)
  img.data[k+2]=42+51*luz+(curva?30:0)
  // El relieve se acaba poco después de los cerros: se desvanece antes de que se note.
  img.data[k+3]=Math.min(195,3.4*(a-18))*limitar((7200-x)/2600,0,1)
 }
 tc.putImageData(img,0,0)
 // Donde se juntan los dos archivos de vías queda una franja vacía: cada vía cortada se une con la que le sigue, sólo en el dibujo.
 const uniones=Array.from({length:4},()=>new Path2D())
 for(const [x,z,tipo,nombre] of puntas[0]){
  let mejor=null,d=65
  for(const q of puntas[1]){const e=Math.hypot(q[0]-x,q[1]-z)+(q[3]===nombre?0:8)+(q[2]===tipo?0:6);if(e<d){d=e;mejor=q}}
  if(mejor)for(const c of [ejes,uniones]){c[limitar(tipo,0,3)].moveTo(x,z);c[limitar(tipo,0,3)].lineTo(mejor[0],mejor[1])}
 }
 // Los saltos usan el punto más próximo de la línea, no el nodo más cercano.
 function proyectar(x,z,conjunto=null){
  const segmentos=conjunto||new Set()
  if(!conjunto)for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){
   const c=red.get(clave(x+i*130,z+j*130))
   if(c)for(const s of c)segmentos.add(s)
  }
  let mejor=conjunto?Infinity:130*130,resultado=null
  for(const {x:a,z:b,dx,dz,long,via} of segmentos){
   const t=limitar(((x-a)*dx+(z-b)*dz)/long,0,1)
   const X=a+t*dx,Z=b+t*dz,d=(X-x)**2+(Z-z)**2
   if(d<mejor&&incluir(X,Z)){
    mejor=d
    resultado=[via,'',X,Z,Math.atan2(dx,-dz),.065]
   }
  }
  return resultado
 }
 const calles=[...nombres.values()].sort((a,b)=>b.mejor.tipo-a.mejor.tipo||b.mejor.long-a.mejor.long)
 // Sólo indexar las superficies una vez. A escala de barrio la textura
 // general tiene menos de un píxel por manzana.
 const areas=new Map(),huellas=new WeakMap()
 for(const zona of zonas){
  let x0=Infinity,x1=-Infinity,z0=Infinity,z1=-Infinity
  for(const [x,z] of zona[1]){
   x0=Math.min(x0,x);x1=Math.max(x1,x);z0=Math.min(z0,z);z1=Math.max(z1,z)
  }
  for(let i=Math.floor(x0/768);i<=Math.floor(x1/768);i++)
  for(let j=Math.floor(z0/768);j<=Math.floor(z1/768);j++){
   const k=i*1024+j
   if(!areas.has(k))areas.set(k,[])
   areas.get(k).push(zona)
  }
 }
 function detalle(g,cx,cz,w,h,s,sectores=[]){
  const caminos=Array.from({length:4},()=>new Path2D()),vistos=new Set()
  const X=w/(2*s),Z=h/(2*s)
  if(cz-Z<COSTURA[1]&&cz+Z>COSTURA[0])uniones.forEach((u,i)=>caminos[i].addPath?.(u))
  for(let i=Math.floor((cx-X)/130)-1;i<=Math.floor((cx+X)/130)+1;i++){
   for(let j=Math.floor((cz-Z)/130)-1;j<=Math.floor((cz+Z)/130)+1;j++){
    const grupo=red.get(i+','+j)
    if(!grupo)continue
    for(const seg of grupo){
     if(vistos.has(seg))continue
     vistos.add(seg)
     const {x,z,dx,dz,tipo}=seg,c=caminos[limitar(tipo,0,3)]
     c.moveTo(x,z);c.lineTo(x+dx,z+dz)
    }
   }
  }
  g.save();g.translate(w/2,h/2);g.scale(s,s);g.translate(-cx,-cz)
  g.fillStyle='#182b35';g.fillRect(cx-X-1,cz-Z-1,2*X+2,2*Z+2)
  g.drawImage(topo,-mitad,medioZ-mitad,ancho,ancho)
  const zonasVistas=new Set()
  for(let i=Math.floor((cx-X)/768);i<=Math.floor((cx+X)/768);i++)
  for(let j=Math.floor((cz-Z)/768);j<=Math.floor((cz+Z)/768);j++){
   const grupo=areas.get(i*1024+j)
   if(grupo)for(const a of grupo)zonasVistas.add(a)
  }
  function anillo(r){
   g.beginPath()
   for(const [x,z] of r)g.lineTo(x,z)
   g.closePath();g.fill()
  }
  for(const [tipo,r] of zonasVistas){
   g.fillStyle=ZONAS[tipo]||'#34494a'
   anillo(r)
  }
  // Las huellas ya cargadas del juego no requieren consultar más sectores.
  if(s>.26){
   g.lineWidth=.85/s;g.strokeStyle='#172a32'
   for(const d of sectores){
    let capas=huellas.get(d)
    if(!capas){
     capas=[new Path2D(),new Path2D()]
     for(const [,,alto,r] of d[1]){
      if(!r.length)continue
      const trazo=capas[alto>5?1:0]
      trazo.moveTo(...r[0])
      for(let i=1;i<r.length;i++)trazo.lineTo(...r[i])
      trazo.closePath()
     }
     huellas.set(d,capas)
    }
    for(let i=0;i<2;i++){
     g.fillStyle=i?'#405663':'#30434f'
     g.fill(capas[i]);g.stroke(capas[i])
    }
   }
  }
  g.lineCap=g.lineJoin='round'
  for(let borde=1;borde>=0;borde--)for(let i=0;i<4;i++){
   g.strokeStyle=borde?'#14252e':['#506876','#708996','#91b1ba','#c1d8d6'][i]
   g.lineWidth=Math.max((1+i*.45)/s,[4.2,6.5,8.5,11][i])+borde*1.85/s
   g.stroke(caminos[i])
  }
  g.restore()
  return vistos
 }
 // De lejos: zonas y vías enteras, ya armadas. Las calles de barrio sólo entran cuando se alcanzan a distinguir.
 // El suelo pintado de pasto o tierra (sueloPintado.js) va debajo de las zonas verdes.
 const pasto=new Path2D(),tierra=new Path2D()
 for(const [x,z,c,alto] of bloquesPintados(true))(c===2?tierra:pasto).rect(x,z,16,alto)
 const manchas=new Map()
 for(const [tipo,r] of zonas){
  if(!manchas.has(tipo))manchas.set(tipo,new Path2D())
  const m=manchas.get(tipo);m.moveTo(...r[0]);for(let i=1;i<r.length;i++)m.lineTo(...r[i]);m.lineTo(...r[0])
 }
 function plano(g,cx,cz,w,h,s){
  g.fillStyle='#182b35';g.fillRect(0,0,w,h)
  g.save();g.translate(w/2,h/2);g.scale(s,s);g.translate(-cx,-cz)
  g.globalAlpha=.55;g.imageSmoothingQuality='high';g.drawImage(topo,-mitad,medioZ-mitad,ancho,ancho);g.globalAlpha=1
  g.fillStyle='#23594c';g.fill(pasto);g.fillStyle='#4a4f47';g.fill(tierra)
  for(const [tipo,m] of manchas){g.fillStyle=ZONAS[tipo]||'#34494a';g.fill(m)}
  g.lineCap=g.lineJoin='round'
  const desde=s>.13?0:s>.055?1:2
  for(let i=desde;i<4;i++){
   g.strokeStyle=['#3d5563','#5d7b89','#8fb0ba','#cfe2e0'][i];g.lineWidth=Math.max([.7,1,1.5,2.3][i]/s,[4.2,6.5,8.5,11][i]);g.stroke(ejes[i])
  }
  g.restore()
 }
 return {lugares,calles,proyectar,barrios,detalle,plano}
}

function nombreVia(v){
 return v.trim().replace(/^((ak|kr|cra|cr|carrera)|ac|cll?|calle)\.?\s*(?=\d)/,(_,a,b)=>b?'carrera ':'calle ')
}
function ejesCruce(valor){
 const partes=valor.split(/\s*(?:#|&|\bcon\b|\band\b|\bx\b)\s*/)
 if(partes.length!==2||!partes[0]||!partes[1])return
 const claves=partes.map(nombreVia)
 for(let i=0;i<2;i++)if(/^\d/.test(claves[i])){
  const calle=claves[1-i].includes('carrera')||(!claves[1-i].includes('calle')&&i===1)
  claves[i]=(calle?'calle ':'carrera ')+claves[i]
 }
 return claves
}
// Una búsqueda nueva reconstruye el cruce aunque se trate de la misma esquina.
function marcaDelCruce(d,marca){
 return d?.[1]==='Cruce'&&marca?.[1]==='Cruce'&&
  Math.hypot(d[2]-marca[2],d[3]-marca[3])<.01?marca:d
}
function cruce(valor,calles,px,pz,lugares=[]){
 const claves=ejesCruce(valor)
 if(!claves)return
 const [a,b]=claves.map(k=>calles.filter(c=>c.clave===k||c.clave==='avenida '+k))
 let cerca=Infinity,resultado
 for(const A of a)for(const B of b)for(const u of A.tramos)for(const v of B.tramos){
  const dx=v.x-u.x,dz=v.z-u.z,d=u.dx*v.dz-u.dz*v.dx
  if(!d)continue
  const t=(dx*v.dz-dz*v.dx)/d,k=(dx*u.dz-dz*u.dx)/d
  if(t<0||t>1||k<0||k>1)continue
  const x=u.x+t*u.dx,z=u.z+t*u.dz,dist=(x-px)**2+(z-pz)**2
  if(dist<cerca&&interiorMapa(x,z)){
   cerca=dist
   resultado=[abreviar(A.via)+' con '+abreviar(B.via),'Cruce',x,z,Math.atan2(u.dx,-u.dz),.065]
  }
 }
 // Una calle peatonal puede faltar en la red vehicular. Conservar la
 // parada verificada si su dirección contiene explícitamente el cruce.
 if(!resultado)for(const lugar of lugares){
  const ejes=ejesCruce(normalizar(lugar[1]))
  if(ejes&&claves[0]!==claves[1]&&claves.every(k=>ejes.includes(k)))return lugar
 }
 return resultado
}

// Los datos del mapa quedan en español y se comparan así; esto es sólo lo que se
// lee. En un cruce se traduce la unión, porque las vías conservan su nombre.
function traducir(t){
 const s=tr(t),[a,b]=t.split(' con ')
 return s===t&&b?tr('{a} con {b}',{a,b}):s
}
const nombreDe=d=>traducir(d[0]),zonaDe=d=>traducir(d[1])
// En inglés una vía genérica («Vía de servicio») aparece también por su traducción.
const viaTraducida=(via,q)=>{const s=tr(via);return s!==via&&normalizar(s).includes(q)}

export function mapa(p,cambiar,viajar,paradas=[],extras=()=>[],sectores=()=>[],enEncargo=()=>false){
 const modal=$('#barrio'),foto=$('#vistaMapa'),list=$('#paradas'),aqui=$('#aqui')
 const panel=$('#atlas'),itinerario=$('#itinerario'),luz=$('#luz'),cerrar=$('#cerrarMapa'),pie=$('#columna .pie')
 modal.setAttribute('aria-label',tr('Mapa de Bogotá'))
 const tabs=crear('div',null,'escalas')
 const ciudad=crear('button',tr('Mapa')),detalle=crear('button',tr('Foto de Chicó'))
 tabs.setAttribute('role','group');tabs.setAttribute('aria-label',tr('Escala del mapa'))
 const hombro=b=>{const k=crear('kbd',null,'solo-mando');k.dataset.b=b;return k}
 tabs.append(hombro('LB'),ciudad,detalle,hombro('RB'));panel.prepend(tabs)
 const busqueda=crear('input')
 busqueda.type='search';busqueda.id='buscarVia';busqueda.placeholder=tr('Buscar lugar o vía');busqueda.autocomplete='off'
 busqueda.setAttribute('aria-label',tr('Buscar lugar o vía'))
 list.before(busqueda)
 const leyenda=crear('div',null,'leyendaAtlas'),abrirLista=crear('button',null,'abrirDestinos')
 leyenda.setAttribute('role','group');leyenda.setAttribute('aria-label',tr('Lugares en el mapa'))
 list.before(leyenda,abrirLista)
 const barra=crear('div',null,'accionesAtlas'),inicio=crear('button',tr('Volver al inicio'))
 luz.before(barra);barra.append(inicio,luz)
 const canvas=crear('canvas'),g=canvas.getContext('2d'),pines=crear('div',null,'puntosAtlas')
 const capa=crear('canvas'),BORDE=.16
 const texto=crear('div',null,'estadoAtlas'),tooltip=crear('div',null,'viaAtlas')
 const escala=crear('span'),flecha=crear('span','N','norteAtlas')
 escala.className='metrosAtlas';texto.setAttribute('role','status')
 canvas.setAttribute('aria-label',tr('Elige una vía en el mapa'))
 tooltip.hidden=texto.hidden=true
 foto.prepend(canvas);foto.append(pines,texto,tooltip,escala,flecha)
 const barraMapa=crear('div',null,'barraMapa'),controles=crear('div',null,'controlesAtlas')
 const guia=crear('span',tr('Elige una vía o una parada'))
 const mas=crear('button','+'),menos=crear('button','−'),centrar=crear('button','◎')
 for(const [b,etiqueta] of [[mas,tr('Acercar')],[menos,tr('Alejar')],[centrar,tr('Centrar en mi posición')]]){
  b.title=etiqueta;b.setAttribute('aria-label',etiqueta)
 }
 controles.append(menos,mas,centrar);barraMapa.append(guia,controles)
 foto.after(barraMapa)
 aqui.title=tr('Tu posición')
 let modo='ciudad',atlas=null,cargando=false,fallo=false,viajando=false
 let zoom=1,cx=0,cz=medioZ,arrastre=null,pendiente=0,elementos=[],destacada=-1
 const local=()=>modo==='chico'
 const mensaje=t=>{texto.hidden=!t;texto.textContent=t||''}
 const centrarVista=()=>{
  const limite=mitad-mitad/zoom,alto=Math.max(0,mitad-mitad/zoom*(foto.clientHeight/foto.clientWidth||1))
  cx=limitar(cx,-limite,limite);cz=medioZ+limitar(cz-medioZ,-alto,alto)
 }
 const zoomDe=s=>limitar(s*ancho/(foto.clientWidth||580),1,160)
 // Pone un punto en la mitad de lo que se ve del mapa, sin contar lo que tapa la columna o la hoja de lugares.
 function enfocar(x,z){
  const w=foto.clientWidth,h=foto.clientHeight,s=w*zoom/ancho,lado=itinerario.offsetWidth||0,hoja=itinerario.offsetHeight||0
  const abajo=lado>w*.7
  cx=x+(abajo?0:lado/2/s||0);cz=z+(abajo?Math.min(hoja,h*.6)/2/s||0:0);centrarVista()
 }
 const ficha=crear('div',null,'fichaAtlas'),titulo=crear('b'),dist=crear('small')
 const viajarYa=crear('button',tr('Viajar')),marcar=crear('button',tr('Marcar')),quitar=crear('button','×')
 const info=crear('div')
 quitar.setAttribute('aria-label',tr('Cerrar selección'));viajarYa.className='viajar'
 info.append(titulo,dist);ficha.hidden=true
 // Con un encargo en curso, la misma ficha pregunta antes de viajar.
 const duda=crear('div',null,'duda'),irIgual=crear('button'),quedarme=crear('button')
 duda.setAttribute('role','group');duda.setAttribute('aria-label',tr('Si viajas, se cancela tu encargo'))
 irIgual.innerHTML=glifo('A')+' '+tr('Viajar');quedarme.innerHTML=glifo('B')+' '+tr('Quedarme')
 duda.append(irIgual,quedarme);duda.hidden=true
 ficha.append(info,marcar,viajarYa,duda,quitar)
 busqueda.after(ficha)
 const verMarca=crear('button','','verMarca')
 verMarca.hidden=true;barraMapa.before(verMarca)
 const llegadas=new Map(),lugares=new Map()
 let elegido=null,marca=null,pulsables=[],ventana=[],ultimoMetro=-1
 const miniTexto=$('#mini span'),rotuloMini=doble(tr(tactil?'Mapa':'Mapa · G'),tr('Mapa')+' '+glifo('↑'))
 miniTexto.innerHTML=rotuloMini
 function preguntar(si){
  duda.hidden=!si;marcar.hidden=viajarYa.hidden=quitar.hidden=si
  ficha.classList.toggle('preguntando',si)
 }
 function seleccionarPunto(d,centrar=false){
  preguntar(false)
  d=marcaDelCruce(d,marca)
  elegido=d;tooltip.hidden=true;ficha.hidden=!d
  if(d){
   titulo.textContent=titulo.title=nombreDe(d)
   dist.textContent=tr('{distancia} en línea recta',{distancia:distancia(Math.hypot(d[2]-p.x,d[3]-p.z))})
   marcar.innerHTML=glifo('X')+' '+(d===marca?tr('Quitar marca'):tr('Marcar'));viajarYa.innerHTML=glifo('Y')+' '+tr('Viajar')
   if(centrar&&!local()){zoom=Math.max(zoom,zoomDe(CERCA));enfocar(d[2],d[3])}
   if(panel.scrollHeight>panel.clientHeight)ficha.scrollIntoView({block:'nearest'})
  }
  verMarca.hidden=!marca||!!elegido
  refrescar()
 }
 function fijar(d){
  marca=d;ultimoMetro=-1
  miniTexto.innerHTML=rotuloMini
  verMarca.textContent=d?'◎  '+nombreDe(d):''
  seleccionarPunto(null)
 }
 marcar.onclick=()=>{
  if(elegido===marca)fijar(null)
  else if(elegido){fijar(elegido);alternar()}
 }
 verMarca.onclick=()=>{if(local())seleccionar('ciudad');seleccionarPunto(marca,true)}
 quitar.onclick=()=>seleccionarPunto(null)
 viajarYa.onclick=()=>ir(elegido)
 irIgual.onclick=()=>ir(elegido,true)
 quedarme.onclick=()=>{
  seleccionarPunto(elegido)
  if(segun(true,false))viajarYa.focus({preventScroll:true})
 }
 function indicar(ctx,s){
  const x=marca[2]-p.x,z=marca[3]-p.z,d=Math.hypot(x,z)
  if(d<7){fijar(null);return}
  if(ultimoMetro!==Math.round(d)){
   ultimoMetro=Math.round(d)
   miniTexto.textContent='◆ '+distancia(d)
  }
  const a=Math.atan2(z,x),r=Math.min(176,d*s)
  ctx.save();ctx.translate(220,220);ctx.rotate(a);ctx.translate(r,0)
  ctx.fillStyle='#62ffdf';ctx.strokeStyle='#092a32';ctx.lineWidth=5
  ctx.beginPath();ctx.moveTo(20,0);ctx.lineTo(-12,-16);ctx.lineTo(r===176?-6:-24,0);ctx.lineTo(-12,16)
  ctx.closePath();ctx.fill();ctx.stroke();ctx.restore()
 }
 function dibujar(){
  pendiente=0
  if(modal.hidden)return
  const w=foto.clientWidth,h=foto.clientHeight
  if(!w||!h)return
  const dpr=Math.min(devicePixelRatio||1,2)
  if(canvas.width!==Math.round(w*dpr)||canvas.height!==Math.round(h*dpr)){
   canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr)
  }
  g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,w,h)
  const s=w*zoom/ancho,proyectar=local()?((x,z)=>[(x+124)*w/256,(z+267)*h/308]):((x,z)=>[w/2+(x-cx)*s,h/2+(z-cz)*s])
  let tramos=[]
  if(!local()&&atlas){
   // El plano se pinta una vez, con borde de sobra, y al arrastrar sólo se corre. Mientras se acerca o se aleja, se estira el que hay.
   const estira=capa.width&&capa.w===w&&capa.h===h&&performance.now()-capa.zoom<90,sobra=capa.s===s&&capa.w===w&&capa.h===h&&Math.abs(cx-capa.cx)*s<=w*BORDE&&Math.abs(cz-capa.cz)*s<=h*BORDE
   if(!estira&&!sobra){
    const W=w*(1+2*BORDE),H=h*(1+2*BORDE),c=capa.getContext('2d',{alpha:false})
    capa.width=Math.round(W*dpr);capa.height=Math.round(H*dpr);c.setTransform(dpr,0,0,dpr,0,0)
    Object.assign(capa,{s,w,h,cx,cz,tramos:s>=CUADRAS?atlas.detalle(c,cx,cz,W,H,s,ventana):atlas.plano(c,cx,cz,W,H,s)||[]})
   }else if(estira&&!sobra){clearTimeout(capa.luego);capa.luego=setTimeout(refrescar,100)}
   const k=s/capa.s,W=w*(1+2*BORDE)*k,H=h*(1+2*BORDE)*k
   if(k<1){g.fillStyle='#182b35';g.fillRect(0,0,w,h)}
   g.drawImage(capa,w/2+(capa.cx-cx)*s-W/2,h/2+(capa.cz-cz)*s-H/2,W,H);tramos=capa.tramos
   const m=[10,20,50,100,200,500,1000,2000,5000,10000].find(n=>n*s>=36)||10000
   escala.style.width=(m*s)+'px';escala.textContent=distancia(m)
  }
  const [px,py]=proyectar(p.x,p.z)
  aqui.hidden=px<0||py<0||px>w||py>h
  punto(aqui,limitar(px,9,w-9),limitar(py,9,h-9))
  aqui.style.setProperty('--rumbo',(p.a+(p.aim||0))+'rad')
  const ocupados=aqui.hidden?[]:[[px,py,7,7]]
  if(!local())ocupados.push([22,24,15,21],[50,h-18,48,14])
  pulsables=[]
  const registrar=(x,y,d,r,lugar)=>pulsables.push({x,y,d,r,lugar})
  for(const d of new Set([elegido,marca])){
   if(!d)continue
   const sitio=lugares.get(d),[x,y]=sitio?proyectar(sitio.x,sitio.z):proyectar(d[2],d[3])
   if(x<0||y<0||x>w||y>h)continue
   if(sitio?.icono){
    // El lugar elegido conserva su ícono, más grande y con aro.
    g.fillStyle=d===marca?'#64fada':'#fff';g.beginPath();g.arc(x,y,19,0,Math.PI*2);g.fill();pintarIcono(g,sitio.icono,x,y,colorMapa(sitio.color),15)
    ocupados.push([x,y,19,19]);registrar(x,y,d,19);continue
   }
   g.save();g.translate(x,y);g.rotate(Math.PI/4)
   g.fillStyle=d===marca?'#64fada':'#fff';g.strokeStyle='#103334';g.lineWidth=2.5
   g.fillRect(-8,-8,16,16);g.strokeRect(-8,-8,16,16);g.restore()
   ocupados.push([x,y,14,14]);registrar(x,y,d,14)
  }
  g.textAlign='center';g.textBaseline='middle';g.lineJoin='round'
  function rotulo(nombre,x,y,color,tam=11){
   g.font='650 '+tam+'px system-ui'
   if(!reservar(ocupados,x,y,g.measureText(nombre).width/2+3,8,w,h))return false
   g.lineWidth=3.5;g.strokeStyle='#14252d';g.strokeText(nombre,x,y);g.fillStyle=color;g.fillText(nombre,x,y)
   return true
  }
  // Texto que se pinta siempre, aunque pise otro rótulo (puntos clave de la misión).
  function rotuloFijo(nombre,x,y,color){
   g.font='700 12px system-ui'
   const m=g.measureText(nombre).width/2+4
   x=limitar(x,m,w-m);y=limitar(y,10,h-10)
   g.lineWidth=4;g.strokeStyle='#0d1d25';g.strokeText(nombre,x,y);g.fillStyle=color;g.fillText(nombre,x,y)
   ocupados.push([x,y,m,8])
  }
  for(const lugar of extras()){
   const {x:ex,z:ez,nombre,color='#b05cff',clave,icono}=lugar
   const rotulado=tr(nombre)
   const [x,y]=proyectar(ex,ez),tono=colorMapa(color)
   if(clave){
    // La historia y el objetivo de la misión nunca se ocultan: más grandes, con borde
    // blanco y, si quedan fuera del plano, como flecha en el borde con la distancia.
    const fuera=x<16||y<16||x>w-16||y>h-16,u=limitar(x,16,w-16),v=limitar(y,16,h-16)
    g.save();g.translate(u,v);g.fillStyle=tono;g.strokeStyle='#fff';g.lineWidth=2.5
    if(fuera){
     g.rotate(Math.atan2(y-v,x-u));g.beginPath();g.moveTo(11,0);g.lineTo(-8,-9);g.lineTo(-8,9);g.closePath()
    }else{g.rotate(Math.PI/4);g.beginPath();g.rect(-7,-7,14,14)}
    g.fill();g.stroke();g.restore()
    ocupados.push([u,v,11,11])
    rotuloFijo(fuera?rotulado+' · '+distancia(Math.hypot(ex-p.x,ez-p.z)):rotulado,u,v+(v<40?24:-22),tono)
    if(!fuera&&!local()&&atlas)registrar(x,y,null,14,lugar)
    continue
   }
   if(!reservar(ocupados,x,y,icono?11:8,icono?11:8,w,h))continue
   if(icono)pintarIcono(g,icono,x,y,tono)
   else{
    g.save();g.translate(x,y);g.rotate(Math.PI/4)
    g.fillStyle=tono;g.strokeStyle='#0d1d25';g.lineWidth=2
    g.fillRect(-5,-5,10,10);g.strokeRect(-5,-5,10,10);g.restore()
   }
   if(local()||s>=.25)rotulo(rotulado,x,y-23,'#f2f8fa')
   if(!local()&&atlas)registrar(x,y,null,14,lugar)
  }
  for(const {pin,destino} of elementos){
   const [x,y]=proyectar(destino[2],destino[3])
   const oculto=destino===elegido||!reservar(ocupados,x,y,12,12,w,h)
   if(pin.hidden!==oculto)pin.hidden=oculto
   if(!pin.hidden){
    punto(pin,x,y)
    if(!local()&&s>=.28)rotulo(nombreDe(destino).split(' · ')[0],x,y-26,'#8ef5df')
   }
  }
  if(local()||!atlas)return
  if(s<.6)for(const [nombre,,x,z] of atlas.barrios){
   const [u,v]=proyectar(x,z)
   if(u>0&&v>0&&u<w&&v<h&&s>=.1)rotulo(nombre.toUpperCase(),u,v,'#a9cfd1',10)
  }
  if(s>=CUADRAS)rotular(g,tramos,proyectar,w,h,s,ocupados)
  else for(const {via,mejor} of atlas.calles){
   if(ocupados.length>w*h/8100+8||mejor.tipo<2)break
   const [x,y]=proyectar(mejor.x+mejor.dx/2,mejor.z+mejor.dz/2)
   if(x>0&&y>0&&x<w&&y<h)rotulo(tr(via),x,y,'#e0e9e4')
  }
 }
 function refrescar(){if(!pendiente)pendiente=requestAnimationFrame(dibujar)}
 function alternar(){
  const abrir=modal.hidden
  // Viajar antes de haber entrado la primera vez dejaba la ciudad a medio armar: el juego nunca avisaba que ya estaba listo.
  if(abrir&&$('#loading')?.classList?.contains('visto')===false)return
  modal.hidden=!abrir;cambiar(abrir);sitio=null
  if(abrir){
   panel.scrollTop=0;arrastre=null;ventana=sectores();tooltip.hidden=true;abrirDestinos(false)
   seleccionar(modo);zoom=zoomDe(APERTURA);enfocar(p.x,p.z);cerrar.focus({preventScroll:true})
  }else{
   if(!duda.hidden)seleccionarPunto(null)
   arrastre=null;ventana=[];capa.width=capa.height=capa.s=0;dedos.clear();$('#mini').blur()
  }
 }
 async function ir(destino,seguro=false){
  if(viajando||!destino)return
  if(!seguro&&enEncargo()){
   seleccionarPunto(destino);preguntar(true)
   dist.textContent=nombreDe(destino)+' · '+dist.textContent
   titulo.textContent=tr('Si viajas, se cancela tu encargo')
   // Enter y Espacio caen en la opción segura; con mando el foco lo lleva mando().
   if(segun(true,false))quedarme.focus({preventScroll:true})
   if(panel.scrollHeight>panel.clientHeight)ficha.scrollIntoView({block:'nearest'})
   return
  }
  const [,,x,z,a,pitch,tablero]=destino
  viajando=true
  if(!modal.hidden)alternar()
  try{await viajar(x,z,a,pitch,nombreDe(destino),false,tablero)}
  finally{viajando=false}
 }
 function destacar(i){
  for(const e of [elementos[destacada],elementos[i]]){
   if(!e)continue
   const activa=e.i===i
   e.pin?.classList.toggle('foco',activa)
   e.op.classList.toggle('actual',activa)
  }
  destacada=i
  const punto=elementos[i]?.pin
  if(punto&&!punto.hidden)mostrarVia(parseFloat(punto.style.left),parseFloat(punto.style.top),elementos[i].destino)
  else tooltip.hidden=true
 }
 // A un local se llega por la vía más cercana o por su entrada [vía,x,z,a,pitch]. Se guarda para que al buscarlo otra vez sea la misma marca.
 function llegada({nombre,x,z,entrada,icono,color}){
  const k=nombre+','+x+','+z
  if(!llegadas.has(k)){
   const calle=entrada?null:atlas.proyectar(x,z)
   if(!entrada&&!calle)return null
   llegadas.set(k,entrada?[nombre,...entrada]:[nombre,calle[0],...calle.slice(2)])
   if(icono)lugares.set(llegadas.get(k),{x,z,icono,color})
  }
  return llegadas.get(k)
 }
 // ---- Leyenda: qué hay en el mapa. Cada toque lleva al siguiente lugar de ese tipo, del más cercano al más lejano ----
 const tipoDe=l=>l.icono||(!l.color||l.color==='#b05cff'?'encargo':'')
 let renglones=[],turnos=new Map(),destinos=false
 function abrirDestinos(si){
  destinos=si;abrirLista.setAttribute('aria-expanded',String(si));panel.classList.toggle('conDestinos',si)
  abrirLista.textContent=tr('Destinos')+(si?' −':' +')
 }
 abrirLista.onclick=()=>abrirDestinos(!destinos)
 function siguiente(tipo){
  if(!atlas)return
  const sitios=extras().filter(l=>tipoDe(l)===tipo&&!l.clave).sort((a,b)=>Math.hypot(a.x-p.x,a.z-p.z)-Math.hypot(b.x-p.x,b.z-p.z))
  const i=(turnos.get(tipo)??-1)+1,d=sitios.length&&llegada(sitios[i%sitios.length])
  turnos.set(tipo,i)
  if(d)seleccionarPunto(d,true)
 }
 function pintarLeyenda(){
  const hay=new Map();for(const l of extras())if(!l.clave){const t=tipoDe(l);if(t){if(!hay.has(t))hay.set(t,{n:0,color:l.color||'#b05cff'});hay.get(t).n++}}
  leyenda.replaceChildren();turnos.clear()
  renglones=TIPOS_MAPA.filter(([t])=>hay.has(t)).map(([t,nombre])=>{
   const {n,color}=hay.get(t),b=crear('button'),c=crear('canvas'),q=c.getContext('2d')
   c.width=c.height=52
   if(t==='encargo'){q.translate(26,26);q.rotate(Math.PI/4);q.fillStyle=color;q.fillRect(-11,-11,22,22)}else pintarIcono(q,t,26,26,colorMapa(color),22)
   b.append(c,crear('b',tr(nombre)),crear('small',String(n)));b.title=tr('Ir al más cercano')
   b.onclick=()=>siguiente(t);leyenda.append(b);return b
  })
  leyenda.hidden=!renglones.length
 }
 function filtrar(){
  const q=nombreVia(normalizar(busqueda.value))
  const coincidencias=[]
  const datos=local()?chico:((q?atlas?.lugares:atlas?.visibles)||[])
  datos.forEach((d,i)=>{
   if(!q||normalizar(d[0]+' '+d[1]).includes(q)||normalizar(nombreDe(d)+' '+zonaDe(d)).includes(q))coincidencias.push([d,i])
  })
  if(q&&!local()&&atlas){
   const sitios=extras().filter(l=>l.buscar&&(' '+normalizar(l.nombre+' '+l.buscar)).includes(' '+q))
   sitios.sort((a,b)=>Math.hypot(a.x-p.x,a.z-p.z)-Math.hypot(b.x-p.x,b.z-p.z))
   coincidencias.unshift(...sitios.map(l=>[llegada(l),-1]).filter(([d])=>d))
   const esquina=cruce(q,atlas.calles,p.x,p.z,datos)
   if(esquina&&!coincidencias.some(([d])=>d===esquina))coincidencias.unshift([esquina,-1])
   const barrios=atlas.barrios.filter(d=>normalizar(d[0]).includes(q))
   barrios.sort((a,b)=>Number(normalizar(b[0])===q)-Number(normalizar(a[0])===q))
   for(const d of barrios.slice(0,24))coincidencias.push([d,-1])
   const vias=atlas.calles.filter(c=>c.clave.includes(q)||viaTraducida(c.via,q))
   const exacta=c=>c.clave===q||c.clave==='avenida '+q
   vias.sort((a,b)=>Number(exacta(b))-Number(exacta(a))||Number(b.clave.startsWith(q))-Number(a.clave.startsWith(q)))
   for(const c of vias.slice(0,18)){
    const d=atlas.proyectar(p.x,p.z,c.tramos)
    if(d){d[1]='Vía';if(exacta(c))coincidencias.unshift([d,-1]);else coincidencias.push([d,-1])}
   }
  }
  panel.classList.toggle('buscando',!!q);if(!q&&!local())pintarLeyenda()
  tooltip.hidden=true;list.replaceChildren();pines.replaceChildren();list.scrollTop=0;destacada=-1
  elementos=coincidencias.map(([destino,idx],i)=>{
   const nombre=nombreDe(destino),via=zonaDe(destino),num=idx===-1?'↗':String(idx+1)
   const op=crear('button')
   op.append(crear('span',num),crear('b',nombre),crear('small',via));op.title=nombre+' · '+via
   op.onclick=()=>seleccionarPunto(destino,true)
   list.append(op)
   const pin=crear('button',local()?num:'','pin')
   pin.title=nombre;pin.setAttribute('aria-label',tr('Ver {nombre}',{nombre}))
   pin.onclick=op.onclick;pines.append(pin)
   for(const e of [pin,op]){
    e.onfocus=()=>destacar(i);e.onblur=()=>destacar(-1)
    // Con mando, un ratón quieto bajo la lista que se desplaza no le quita el sitio al foco.
    e.onpointerenter=()=>{if(segun(true,false))destacar(i)}
    e.onpointerleave=()=>{if(segun(true,false))destacar(-1)}
   }
   return {pin,op,i,destino,idx}
  })
  if(!elementos.length)list.append(crear('p',q?tr('Sin coincidencias.'):fallo?tr('No se pudo cargar la red vial.'):tr('Cargando el mapa…'),'sinParadas'))
  if(fallo&&!local()){
   const reintento=crear('button',tr('Reintentar'))
   reintento.onclick=cargar;list.append(reintento)
  }
  refrescar()
 }
 async function cargar(){
  if(cargando||atlas)return
  fallo=false;cargando=true;mensaje(tr('Cargando vías…'))
  try{
   const [datos,norte,urbana]=await Promise.all(['atlas','atlasNorte','urbana/atlas'].map(async ruta=>{
    const r=await fetch('ciudad/'+ruta+'.bin'+(ruta==='urbana/atlas'?'?atlas=c165b47ffc':''))
    if(!r.ok)throw Error(ruta+' HTTP '+r.status)
    return descomprimir(await r.arrayBuffer())
   }))
   for(const parte of [norte,urbana])for(let i=0;i<2;i++){
    for(const entrada of parte[i])datos[i].push(entrada)
   }
   atlas=await prepararAtlas(datos,urbana[2])
   const nuevas=new Set(paradas.map(([nombre])=>normalizar(nombre)))
   const todos=[...paradas,...atlas.lugares.filter(([nombre])=>!nuevas.has(normalizar(nombre)))]
   // Los visibles van primero para que su número no cambie al buscar.
   atlas.visibles=todos.filter(([nombre])=>conPunto.has(nombre))
   atlas.lugares=[...atlas.visibles,...todos.filter(([nombre])=>!conPunto.has(nombre))]
  }catch(e){fallo=true;console.warn('Atlas',e)}
  finally{
   cargando=false
   if(!modal.hidden&&!local()){mensaje(fallo?tr('Mapa no disponible'):'');filtrar()}
  }
 }
 function seleccionar(tipo){
  seleccionarPunto(null)
  modo=tipo
  panel.dataset.escala=modo;tooltip.hidden=true
  ciudad.setAttribute('aria-pressed',!local());detalle.setAttribute('aria-pressed',local())
  foto.style.backgroundImage=local()?'url(ortofoto.webp)':''
  guia.innerHTML=local()?tr('Selecciona una parada'):doble(tr('Arrastra o toca una vía'),tr('Elige una vía o una parada'))
  controles.hidden=escala.hidden=flecha.hidden=local()
  busqueda.value='';busqueda.placeholder=local()?tr('Buscar parada'):tr('Lugar, vía o cruce (11 con 82)')
  pie.innerHTML=local()?tr('Foto aérea: SDP / IDECA'):'© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> · Catastro Bogotá'
  mensaje(local()||atlas?'':tr('Cargando vías…'))
  if(!local()&&!atlas)cargar()
  filtrar()
 }
 const relativo=e=>{
  const r=foto.getBoundingClientRect()
  return [e.clientX-r.left,e.clientY-r.top]
 }
 function aplicarZoom(val,x=foto.clientWidth/2,y=foto.clientHeight/2){
  const sig=limitar(val,1,160),ratio=ancho*(1/zoom-1/sig)/foto.clientWidth
  cx+=(x-foto.clientWidth/2)*ratio;cz+=(y-foto.clientHeight/2)*ratio
  zoom=sig;capa.zoom=performance.now();centrarVista();tooltip.hidden=true;refrescar()
 }
 function buscarVia(x,y){
  const factor=ancho/(foto.clientWidth*zoom)
  const cerca=pulsables.find(q=>Math.hypot(x-q.x,y-q.y)<q.r)
  if(cerca){
   if(cerca.d)return cerca.d
   const d=llegada(cerca.lugar);if(d)return d
  }
  return atlas.proyectar(cx+(x-foto.clientWidth/2)*factor,cz+(y-foto.clientHeight/2)*factor)
 }
 function mostrarVia(x,y,destino){
  tooltip.textContent=destino?nombreDe(destino):tr('Elige una vía más cercana')
  tooltip.hidden=false
  punto(tooltip,limitar(x,100,foto.clientWidth-100),y>48?y-39:y+16)
 }
 const dedos=new Map()
 let pinza=null
 function gesto(){
  const [[x,y],[u,v]]=dedos.values()
  return {x:(x+u)/2,y:(y+v)/2,d:Math.max(1,Math.hypot(x-u,y-v))}
 }
 canvas.onpointerdown=e=>{
  if(local()||!atlas||e.button!==0||dedos.size>=2)return
  const [x,y]=relativo(e)
  dedos.set(e.pointerId,[x,y])
  seguirDedo(canvas,e.pointerId)
  if(dedos.size===2){pinza=gesto();arrastre=null}
  else arrastre={x,y,cx,cz,id:e.pointerId,mov:false}
 }
 canvas.onpointermove=e=>{
  if(local()||!atlas)return
  const [x,y]=relativo(e)
  if(dedos.has(e.pointerId))dedos.set(e.pointerId,[x,y])
  if(dedos.size===2){
   const nuevo=gesto(),factor=ancho/(foto.clientWidth*zoom)
   cx-=(nuevo.x-pinza.x)*factor;cz-=(nuevo.y-pinza.y)*factor
   aplicarZoom(zoom*nuevo.d/pinza.d,nuevo.x,nuevo.y);pinza=nuevo
  }else if(arrastre?.id===e.pointerId){
   const dx=x-arrastre.x,dy=y-arrastre.y
   if(Math.hypot(dx,dy)>5)arrastre.mov=true
   if(!arrastre.mov)return
   const factor=ancho/(foto.clientWidth*zoom)
   cx=arrastre.cx-dx*factor;cz=arrastre.cz-dy*factor;centrarVista();refrescar()
   tooltip.hidden=true
  }else if(e.pointerType==='mouse')mostrarVia(x,y,buscarVia(x,y))
 }
 function soltar(e){
  if(!dedos.delete(e.pointerId))return
  if(arrastre?.id===e.pointerId&&!arrastre.mov&&e.type==='pointerup'){
   const [x,y]=relativo(e),destino=buscarVia(x,y)
   if(destino)seleccionarPunto(destino);else mostrarVia(x,y,null)
  }
  arrastre=pinza=null
  if(dedos.size){
   const [[id,[x,y]]]=dedos
   arrastre={x,y,cx,cz,id,mov:true}
  }
 }
 canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=soltar
 canvas.onpointerleave=()=>{tooltip.hidden=true}
 canvas.ondblclick=e=>{seleccionarPunto(null);aplicarZoom(zoom*2,...relativo(e))}
 canvas.addEventListener('wheel',e=>{
  if(local()||!atlas)return
  e.preventDefault()
  const delta=e.deltaY*(e.deltaMode?16:1)*(e.ctrlKey?5:1)
  aplicarZoom(zoom*Math.exp(limitar(-delta*.003,-.55,.55)),...relativo(e))
 },{passive:false})
 mas.onclick=()=>aplicarZoom(zoom*2);menos.onclick=()=>aplicarZoom(zoom/2)
 centrar.onclick=()=>{seleccionarPunto(null);zoom=Math.max(zoom,zoomDe(APERTURA));enfocar(p.x,p.z)}
 ciudad.onclick=()=>seleccionar('ciudad');detalle.onclick=()=>seleccionar('chico')
 inicio.onclick=()=>ir(partida)
 busqueda.oninput=()=>{seleccionarPunto(null);filtrar()}
 busqueda.onkeydown=e=>{
  if(e.key==='Enter'&&elementos.length){e.preventDefault();elementos[Math.max(0,destacada)].op.click();viajarYa.focus({preventScroll:true})}
  else if(['ArrowUp','ArrowDown'].includes(e.key)&&elementos.length){
   e.preventDefault()
   const i=((destacada<0&&e.key==='ArrowUp'?0:destacada)+(e.key==='ArrowDown'?1:-1)+elementos.length)%elementos.length
   destacar(i);elementos[i].op.scrollIntoView({block:'nearest'})
  }
 }
 $('#mini').onclick=cerrar.onclick=alternar
 // ---- Mando: un cursor propio sobre el mapa y un solo sitio activo a la vez ----
 const cursor=crear('span',null,'cursorAtlas solo-mando')
 foto.append(cursor)
 // Lo que se recorre a los lados; «marca» sólo cuando hay una puesta.
 const ANILLO=['lista','inicio','luz','marca'],anillo=()=>ANILLO.filter(s=>s!=='marca'||!verMarca.hidden).concat(!local()&&!busqueda.value&&renglones.length?['leyenda']:[])
 let mx=0,my=0,sitio=null,fila=0,renglon=0,visto=''
 function alCursor(x,z){
  const w=foto.clientWidth,h=foto.clientHeight,s=w*zoom/ancho
  mx=limitar(local()?(x+124)*w/256:w/2+(x-cx)*s,0,w);my=limitar(local()?(z+267)*h/308:h/2+(z-cz)*s,0,h)
 }
 function activar(nuevo){
  sitio=nuevo;visto=''
  cursor.hidden=local();cursor.classList.toggle('inactivo',sitio!=='cursor')
  inicio.classList.toggle('foco-mando',sitio==='inicio');luz.classList.toggle('foco-mando',sitio==='luz')
  verMarca.classList.toggle('foco-mando',sitio==='marca');busqueda.classList.toggle('foco-mando',sitio==='busqueda')
  if(sitio==='busqueda')busqueda.focus({preventScroll:true});else busqueda.blur()
  renglones.forEach((b,i)=>b.classList.toggle('foco-mando',sitio==='leyenda'&&i===renglon))
  if(sitio!=='lista'){destacar(-1);return}
  if(!local())abrirDestinos(true)
  tooltip.hidden=true
  if(!elementos.length)return
  fila=limitar(fila,0,elementos.length-1)
  const {op}=elementos[fila]
  op.focus({preventScroll:true});destacar(fila);op.scrollIntoView({block:'nearest'})
 }
 busqueda.addEventListener('mando-aceptar',()=>{fila=0;if(elementos.length)activar('lista')})
 // Una vez por cuadro con el mapa abierto. Devuelve qué leyenda corresponde.
 function mando(dt,e){
  if(modal.hidden)return
  if(sitio===null){fila=0;alCursor(p.x,p.z);activar(local()?'lista':'cursor')}
  if(e.menu){alternar();return}
  if(!duda.hidden){
   if(e.a){irIgual.onclick();return}
   if(e.b)quedarme.onclick()
   return duda.hidden?(local()?'foto':'mapa')+'Sel':'duda'
  }
  if(e.b){
   if(!elegido){alternar();return}
   seleccionarPunto(null)
  }
  if(e.lb&&local()||e.rb&&!local()){
   seleccionar(local()?'ciudad':'chico')
   fila=0;alCursor(p.x,p.z);activar(local()?'lista':'cursor')
  }
  // Marcar y viajar piden una selección: nunca de un solo toque.
  if(elegido&&e.x){marcar.onclick();return}
  if(elegido&&e.y){viajarYa.onclick();return}
  const w=foto.clientWidth,h=foto.clientHeight,f=ancho/(w*zoom)
  if(!local()){
   if(e.l3){centrar.onclick();alCursor(p.x,p.z);activar('cursor')}
   if(e.lx||e.ly){
    if(sitio!=='cursor')activar('cursor')
    const paso=w*.8*dt,u=mx+e.lx*paso,v=my+e.ly*paso,X=cx,Z=cz
    // Cerca del borde el mapa se corre por debajo, nunca más que lo que avanzó el cursor.
    const sobra=(n,d,largo)=>d<0?Math.max(d*paso,Math.min(0,n-largo*.15)):d>0?Math.min(d*paso,Math.max(0,n-largo*.85)):0
    cx+=sobra(u,e.lx,w)*f;cz+=sobra(v,e.ly,h)*f;centrarVista()
    mx=limitar(u-(cx-X)/f,0,w);my=limitar(v-(cz-Z)/f,0,h)
    refrescar()
   }
   if(e.rx||e.ry){cx+=e.rx*w*dt*f;cz+=e.ry*w*dt*f;centrarVista();refrescar()}
   if(e.zoom)aplicarZoom(zoom*Math.exp(e.zoom*1.8*dt),mx,my)
  }
  if(e.dy){
   // El buscador va encima del primer destino.
   const n=elementos.length
   if(sitio==='leyenda'){renglon=(renglon+e.dy+renglones.length)%renglones.length;activar('leyenda')}
   else if(sitio==='busqueda'){if(n){fila=e.dy>0?0:n-1;activar('lista')}}
   else if(!n||sitio==='lista'&&fila===0&&e.dy<0)activar('busqueda')
   else{if(sitio==='lista')fila=(fila+e.dy+n)%n;activar('lista')}
  }
  if(e.dx){
   const orden=anillo(),largo=orden.length
   activar(sitio==='cursor'?orden.includes('leyenda')?'leyenda':'lista':orden[(Math.max(0,orden.indexOf(sitio))+e.dx+largo)%largo])
  }
  if(e.a){
   if(sitio==='busqueda')e.escribir(busqueda)
   else if(sitio==='inicio')inicio.onclick()
   else if(sitio==='luz')luz.onclick()
   else if(sitio==='marca')verMarca.onclick()
   else if(sitio==='leyenda')renglones[renglon].onclick()
   else if(sitio==='lista'){
    if(elementos[fila]){
     elementos[fila].op.onclick();alCursor(elegido[2],elegido[3])
     if(!local())activar('cursor')
    }else if(fallo)cargar()
   }else if(atlas){
    const d=buscarVia(mx,my)
    if(d)seleccionarPunto(d);else mostrarVia(mx,my,null)
    visto=mx+' '+my+' '+cx+' '+cz+' '+zoom
   }else if(fallo)cargar()
  }
  if(!local()){
   punto(cursor,mx,my)
   // El nombre bajo el cursor sólo se busca cuando algo se movió.
   const ahora=sitio==='cursor'&&atlas?mx+' '+my+' '+cx+' '+cz+' '+zoom:''
   if(ahora&&ahora!==visto){visto=ahora;mostrarVia(mx,my,buscarVia(mx,my))}
  }
  return (local()?'foto':'mapa')+(elegido?'Sel':'')
 }
 const mostrarHora=()=>{luz.textContent=horaLocal>=16?tr('Ver de día'):tr('Ver al atardecer')}
 mostrarHora()
 luz.onclick=()=>{lighting(horaLocal>=16?12:17);mostrarHora()}
 modal.onclick=e=>{if(e.target===modal)alternar()}
 new ResizeObserver(refrescar).observe(foto)
 window.addEventListener('keydown',e=>{
  // Con el teclado en pantalla abierto, la tecla es para el campo: la recoge mando.js.
  if(e.metaKey||e.ctrlKey||e.altKey||e.target.closest?.('#tecladoMando,#menuTejo input'))return
  const escribiendo=!modal.hidden&&e.target===busqueda
  if(escribiendo&&e.code!=='Escape'&&e.key!=='Tab'){
   if(e.code==='KeyP')e.stopImmediatePropagation()
   return
  }
  if((e.code==='KeyG'&&$('#help').hidden)||(!modal.hidden&&['Escape','KeyP'].includes(e.code))){
   e.preventDefault();e.stopImmediatePropagation()
   if(!e.repeat)e.code==='Escape'&&!duda.hidden?quedarme.onclick():alternar()
  }else if(!modal.hidden&&!local()&&['+','=','-','ArrowDown','ArrowUp','ArrowRight','ArrowLeft','Home','/'].includes(e.key)){
   e.preventDefault();e.stopImmediatePropagation()
   if(e.key==='/')busqueda.focus()
   else if(e.key==='Home')centrar.click()
   else if(e.key.length===1)aplicarZoom(zoom*(e.key==='-'?.7:1.4))
   else{
    const paso=ancho/(zoom*6)
    cx+=paso*((e.key==='ArrowRight')-(e.key==='ArrowLeft'))
    cz+=paso*((e.key==='ArrowDown')-(e.key==='ArrowUp'))
    centrarVista();tooltip.hidden=true;refrescar()
   }
  }else if(!modal.hidden&&e.code.startsWith('Digit')&&Number(e.key)&&!e.repeat){
   e.stopImmediatePropagation();elementos.find(r=>r.idx===Number(e.key)-1)?.op.click()
  }else if(!modal.hidden&&e.key==='Tab'){
   const controles=Array.from(panel.querySelectorAll('button,input')).filter(el=>el.getClientRects().length)
   const primer=controles[0],ultimo=controles.at(-1)
   if(e.target===ultimo&&!e.shiftKey||e.target===primer&&e.shiftKey){e.preventDefault();(e.shiftKey?ultimo:primer).focus()}
  }
 },true)
 return {get marca(){return marca},indicar,mando}
}
