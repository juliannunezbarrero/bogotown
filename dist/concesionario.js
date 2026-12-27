// Concesionario de alta gama: un vendedor en el andén bajo su letrero. Con E se abre la tienda para comprar motos
// grandes y súper carros con la plata de las misiones. Lo comprado queda guardado y se pide en cualquier local
// (las motos, además, amanecen en el andén de la carrera 16). Sin comprar no se ven ni se pueden tomar (q.oculto).
import {puntoMini} from './personajes.js'
import {arsenal,pesos} from './arsenal.js'
import {tr} from './idioma.js'
import {doble,glifo} from './leyendas.js'

const LOCALES=[
 {nombre:'Sofía',persona:'hombre07',modelo:2,x:5.6,z:-138},          // Chicó, carrera 16
 {nombre:'Andrés',persona:'hombre20',modelo:2,x:103.6,z:1556},       // Unilago
 {nombre:'Julián',persona:'hombre12',modelo:0,x:293.8,z:-3488},      // Calle 127
 {nombre:'Camilo',persona:'hombre03',modelo:2,x:417.8,z:3336},       // Chapinero
 {nombre:'Don Mario',persona:'hombre17',modelo:0,x:-6310.2,z:-4720}  // Suba
]
// Precios altos a propósito: son la meta de muchos encargos.
export const PRECIOS={'Yamaha MT-09':600000,'Kawasaki Z1000':650000,'Yamaha YZF-R1':800000,'BMW S 1000 RR':900000,
 'Ducati Panigale V4':950000,'Suzuki Hayabusa':1000000,'Kawasaki Ninja H2':1200000}
// Por clave de malla (cars.js).
const CARROS={gtr:['Nissan GT-R',1500000],gt3:['Porsche 911 GT3',1800000],p1:['McLaren P1',2500000],
 sf90:['Ferrari SF90 XX',2800000],veneno:['Lamborghini Veneno',3500000],chiron:['Bugatti Chiron',4000000]}
const CLAVE='bogotown.garaje',MORADO=0xff3d7f,COLOR='#ff3d7f'

// Un solo letrero para todos los locales: se ve por las dos caras, sobre dos postes.
function letreros(T,scene,altura){
 const lienzo=document.createElement('canvas');lienzo.width=512;lienzo.height=160
 const g=lienzo.getContext('2d')
 g.fillStyle='#14080d';g.fillRect(0,0,512,160)
 g.strokeStyle=COLOR;g.lineWidth=10;g.strokeRect(8,8,496,144)
 g.textAlign='center';g.fillStyle='#fff';g.font='bold 56px system-ui,sans-serif';g.fillText('CONCESIONARIO',256,76)
 g.fillStyle=COLOR;g.font='bold 34px system-ui,sans-serif';g.fillText('MOTOS · SÚPER CARROS',256,128)
 const textura=new T.CanvasTexture(lienzo);textura.colorSpace=T.SRGBColorSpace
 const cara=new T.MeshBasicMaterial({map:textura}),poste=new T.MeshStandardMaterial({color:0x2a2d31,roughness:.6})
 const tabla=new T.PlaneGeometry(2.6,.82),palo=new T.CylinderGeometry(.05,.05,4,8)
 for(const d of LOCALES){
  const grupo=new T.Group();grupo.position.set(d.x-.9,altura(d.x,d.z),d.z)
  grupo.rotation.y=.8 // en diagonal: se lee desde el andén y desde la calle
  for(const lado of[-1,1]){
   const m=new T.Mesh(tabla,cara);m.position.set(lado*.03,3.6,0);m.rotation.y=lado*Math.PI/2;grupo.add(m)
   const p=new T.Mesh(palo,poste);p.position.set(0,2,lado*1.34);grupo.add(p)
  }
  scene.add(grupo)
 }
}

// Siluetas para las tarjetas de la tienda.
const MOTO='<svg viewBox="0 0 120 56" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="5"><circle cx="24" cy="40" r="13"/><circle cx="97" cy="40" r="13"/></g><path fill="currentColor" d="M22 37l20-14 18 1 9-9 17 2 7 8-10 4 16 12-5 3-18-12-10 16H45l-6-10-14 6z"/></svg>'
const CARRO='<svg viewBox="0 0 120 56" aria-hidden="true"><path fill="currentColor" d="M5 39q0-9 13-12l20-3 17-11q14-4 27 2l15 10 14 3q6 3 5 12l-3 3h-9a12 12 0 0 0-23 0H45a12 12 0 0 0-23 0H8z"/><path fill="#0009" d="M46 24l12-8q9-2 19 1l10 8z"/><g fill="currentColor"><circle cx="33.5" cy="43" r="9"/><circle cx="92.5" cy="43" r="9"/></g></svg>'
const TINTES=['#ff3d7f','#ff8a3d','#ffd23c','#46e0b5','#4cc3ff','#a77bff']

// Al venderlo se recibe este pedazo de lo que costó.
const REVENTA=.6
export function concesionario({hud,say,gente,liberar,alComprar,monturas,autos,bloqueo,pose,ubicar,jugador,T,scene,altura,casa}){
 let propias=[]
 try{propias=JSON.parse(localStorage.getItem(CLAVE))||[]}catch{}
 propias=new Set(propias)
 const venta=[...monturas.filter(q=>PRECIOS[q.modelo]).map(q=>({q,nombre:q.modelo,precio:PRECIOS[q.modelo]})),
  ...autos.filter(q=>CARROS[q.venta]).map(q=>({q,nombre:CARROS[q.venta][0],precio:CARROS[q.venta][1],carro:true}))]
 for(const {q,nombre,carro} of venta)if(!carro){q.oculto=!propias.has(nombre);if(q.oculto)q.obj.visible=false}
 letreros(T,scene,altura)
 const guardar=()=>{try{localStorage.setItem(CLAVE,JSON.stringify([...propias]))}catch{}}

 const estilo=document.createElement('style')
 estilo.textContent=`#concesionario{z-index:20;left:50%;top:50%;transform:translate(-50%,-50%);width:min(720px,95vw);max-height:84vh;overflow:auto;pointer-events:auto;touch-action:pan-y;
  background:linear-gradient(160deg,#211433f5,#0f0b20f7 60%);border:1px solid #ffffff24;border-radius:24px;padding:0 20px 20px;box-shadow:0 24px 70px #000c;font-size:14px}
  #concesionario header{position:sticky;top:0;z-index:1;display:flex;align-items:center;gap:12px;margin:0 -20px 12px;padding:15px 20px;background:#1b1130fa;border-bottom:1px solid #ffffff17}
  #concesionario h3{margin:0;flex:1;font-size:20px;font-weight:800;letter-spacing:-.01em}
  #concesionario .plata{font-weight:800;color:#8dff9c;background:#8dff9c1a;padding:5px 12px;border-radius:999px}
  #concesionario p{margin:0 0 8px;opacity:.8}#concesionario p:empty{display:none}
  #concesionario h4{margin:16px 0 9px;font-size:12px;letter-spacing:.14em;text-transform:uppercase;opacity:.65}
  #concesionario .rejilla{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:12px}
  #concesionario .carta{display:flex;flex-direction:column;gap:3px;padding:10px;border-radius:18px;background:#ffffff0c;border:1px solid #ffffff17}
  #concesionario .carta.tuya{border-color:var(--tinte);background:#ffffff14}
  #concesionario .vitrina{position:relative;height:82px;margin-bottom:6px;border-radius:12px;display:grid;place-items:center;color:var(--tinte);
   background:radial-gradient(70% 45% at 50% 88%,#ffffff2b,transparent),linear-gradient(150deg,#ffffff14,#00000055)}
  #concesionario .vitrina svg{width:130px;height:61px;filter:drop-shadow(0 6px 6px #0009)}
  #concesionario .vitrina em{position:absolute;top:6px;right:6px;font-style:normal;font-size:11px;font-weight:800;color:#120c1f;background:var(--tinte);padding:2px 8px;border-radius:999px}
  #concesionario .carta>b{font-size:14px}#concesionario .precio{font-size:19px;font-weight:800;font-variant-numeric:tabular-nums}
  #concesionario .tuya .precio{font-size:12px;font-weight:600;opacity:.7}#concesionario small{font-size:11px;color:#ffb199}
  #concesionario .botones{display:flex;flex-direction:column;gap:6px;margin-top:auto;padding-top:8px}
  #concesionario button{padding:9px 13px;border-radius:12px;background:linear-gradient(135deg,#ff8a3d,#ff3d81);color:#fff;font-weight:800}
  #concesionario button:disabled{background:#ffffff14;color:#fff7;cursor:default}
  #concesionario .salir{background:#ffffff1f}
  @media(max-width:710px){#concesionario{font-size:12px;padding:0 12px 12px}#concesionario header{margin:0 -12px 8px;padding:10px 12px}#concesionario h3{font-size:15px}
   #concesionario .rejilla{grid-template-columns:repeat(auto-fill,minmax(135px,1fr));gap:8px}#concesionario .vitrina{height:58px}#concesionario .vitrina svg{width:96px;height:45px}#concesionario .precio{font-size:15px}}`
 document.head.appendChild(estilo)
 const caja=document.createElement('div')
 caja.id='concesionario';caja.hidden=true
 caja.addEventListener('pointerdown',e=>e.stopPropagation())
 caja.addEventListener('click',e=>e.stopPropagation())
 hud.appendChild(caja)

 let actual=null
 const vendedores=LOCALES.map(d=>gente.crear({...d,color:MORADO,etiqueta:tr('Entrar al concesionario'),alHablar(){abrir(this)}}))
 const panel={get q(){return actual},e:cerrar,raton:true,cerrar(){caja.hidden=true}}
 function abrir(q){actual=q;pintar();caja.hidden=false;gente.abrir(panel);liberar?.()}
 function cerrar(){gente.soltar(panel);panel.cerrar()}
 // Deja el vehículo en un sitio despejado junto al vendedor. false si no hay dónde.
 function colocar({q,carro},x,z,a){
  q.oculto=false;q.obj.visible=true
  if(carro){
   Object.assign(q,{salud:100,desplazado:true,contacto:0,bahia:false,tomado:false,nivel:0,apoyo:0,inclinacionVial:undefined})
   ubicar(q,x,z,a)
  }else{
   Object.assign(q,{x,z,a,px:null,pz:null,nivel:0,vuelco:null,apoyo:0,inclinacionVial:undefined,tomado:false,ocultaCapo:false})
   pose(q)
  }
 }
 function entregar(v){
  const {carro}=v
  for(const r of carro?[6.5,7.5,8.5,10]:[3.5,4,5,6])for(let i=0;i<8;i++){
   const g=i*Math.PI/4,x=actual.x+r*Math.sin(g),z=actual.z+r*Math.cos(g)
   if(bloqueo(x,z,carro?1.6:.9,null,true,0))continue
   colocar(v,x,z,carro?0:-1.26)
   return true
  }
  return false
 }
 const reventa=v=>Math.round(v.precio*REVENTA/1000)*1000
 function vender(nombre){
  const v=venta.find(v=>v.nombre===nombre)
  if(!v||!propias.has(nombre))return false
  if(jugador.seat===v.q){say(tr('Bájate antes de venderlo'));return false}
  propias.delete(nombre);guardar()
  v.q.oculto=true;v.q.obj.visible=false
  arsenal.sumar(reventa(v));say(tr('Vendiste {nombre} · +{plata}',{nombre,plata:pesos(reventa(v))}))
  return true
 }
 function pintar(){
  if(!actual)return
  const plata=arsenal.plata
  const garaje=casa?.(),cupos=garaje?.cupos(),lleno=garaje&&!garaje.hueco()
  const tarjeta=(v,i)=>{
   const {q,nombre,precio,carro}=v,tuya=propias.has(nombre),falta=!tuya&&plata<precio
   return `<article class="carta${tuya?' tuya':''}" style="--tinte:${TINTES[i%TINTES.length]}"><div class="vitrina">${carro?CARRO:MOTO}${tuya?`<em>${tr('Es tuya')}</em>`:''}</div>
    <b>${nombre}</b><span class="precio">${tuya?tr('Guardada en tu garaje'):pesos(precio)}</span>
    ${falta?`<small>${tr('Te faltan {plata}',{plata:pesos(precio-plata)})}</small>`:''}
    <div class="botones"><button data-i="${i}" ${(tuya?jugador.seat===q:falta||lleno)?'disabled':''}>${tuya?tr('Traer'):tr('Comprar')}</button>${tuya?`<button class="salir" data-v="${i}">${tr('Vender')} ${pesos(reventa(v))}</button>`:''}</div></article>`
  }
  const vitrina=(titulo,carros)=>`<h4>${titulo}</h4><div class="rejilla">${venta.map((v,i)=>!!v.carro===carros?tarjeta(v,i):'').join('')}</div>`
  const filas=vitrina(tr('Motos'),false)+vitrina(tr('Súper carros'),true)
  const aviso=!cupos?'':!cupos.total?tr('Necesitas una casa con garaje para comprar: búscala en los puntos azules del mapa.')
   :tr('Garaje: {i} de {n}.',{i:cupos.usados,n:cupos.total})+(lleno?' '+tr('Está lleno: vende uno o compra otra casa.'):'')
  caja.innerHTML=`<header><h3>${tr('Concesionario de {nombre}',{nombre:actual.nombre})}</h3><span class="plata">${pesos(plata)}</span><button class="salir">${doble(tr('Salir (E)'),tr('Salir')+' '+glifo('B'))}</button></header>
   <p>${tr('Motos grandes y súper carros. Se pagan con la plata de las misiones.')}</p><p>${aviso}</p>${filas}`
  caja.querySelector('.salir').onclick=cerrar
  for(const b of caja.querySelectorAll('[data-v]'))b.onclick=()=>{
   const {nombre}=venta[b.dataset.v]
   if(vender(nombre))casa?.()?.quitar(nombre)
   pintar()
  }
  for(const b of caja.querySelectorAll('[data-i]'))b.onclick=()=>{
   const v=venta[b.dataset.i],{q,nombre,precio}=v,tuya=propias.has(nombre)
   if(jugador.seat===q||!tuya&&(arsenal.plata<precio||casa&&!casa()?.hueco()))return pintar()
   if(!entregar(v))return say(tr('No hay espacio libre aquí'))
   if(!tuya){arsenal.pagar(precio);propias.add(nombre);guardar();casa?.()?.alojar(nombre);alComprar?.()}
   say(tr('Ya está afuera: {nombre}',{nombre}));cerrar()
  }
 }
 arsenal.alCambiar(()=>{if(!caja.hidden)pintar()})

 return {
  // Para las casas: lo comprado, sacarlo del garaje y venderlo.
  tuyos:()=>venta.filter(v=>propias.has(v.nombre)).map(v=>({nombre:v.nombre,venta:reventa(v)})),
  sacar(nombre,L){
   const v=venta.find(v=>v.nombre===nombre)
   if(!v||!propias.has(nombre)||jugador.seat===v.q)return false
   colocar(v,L.x,L.z,L.a);return true
  },
  vender,
  mini(map,p,scale){for(const q of vendedores)if(Math.hypot(q.x-p.x,q.z-p.z)<600)puntoMini(map,p,q.x,q.z,scale,COLOR)},
  puntos:()=>vendedores.map(q=>({x:q.x,z:q.z,nombre:tr('Concesionario'),color:COLOR}))
 }
}
