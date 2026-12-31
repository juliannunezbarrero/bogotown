// En qué gastar la plata, además de la armería:
//  - Comida de los vendedores ambulantes de toda la ciudad (E junto al puesto):
//    cada cosa devuelve un poco de vida.
//  - Taller de latonería y pintura: arregla el último carro que se manejó y,
//    si la policía no está mirando, el carro recién pintado borra las estrellas.
import {puntoMini} from './personajes.js'
import {arsenal,pesos} from './arsenal.js'
import {tr} from './idioma.js'
import {doble,glifo} from './leyendas.js'

// Por tipo de puesto (vendedores.js): qué se compra, precio, vida que da y grasa que suma (salud.js).
export const COMIDAS={
 tinto:{nombre:'un tinto',precio:1500,vida:10},
 frutas:{nombre:'un vaso de fruta',precio:3000,vida:20},
 parrilla:{nombre:'una arepa asada',precio:5000,vida:35,grasa:4},
 arepaHuevo:{nombre:'una arepa de huevo',precio:5000,vida:35,grasa:12},
 empanada:{nombre:'una empanada',precio:2500,vida:18,grasa:10},
 hamburguesa:{nombre:'una hamburguesa',precio:12000,vida:55,grasa:18},
 helados:{nombre:'un helado',precio:2500,vida:15,grasa:2},
 globos:{nombre:'un globo',precio:4000,vida:5},
 chaza:{nombre:'un paquete de papas',precio:2000,vida:12,grasa:2},
 obleas:{nombre:'una oblea',precio:3000,vida:18,grasa:1},
 // Locales del aeropuerto, a precio de aeropuerto.
 cafeDorado:{nombre:'un café y un pandebono',precio:14000,vida:25,grasa:3},
 donaDorado:{nombre:'una dona con tinto',precio:15000,vida:25,grasa:3},
 crepeDorado:{nombre:'una crepe',precio:38000,vida:55,grasa:3},
 hamburguesaDorado:{nombre:'una hamburguesa',precio:36000,vida:55,grasa:18},
 polloDorado:{nombre:'un combo de pollo',precio:34000,vida:55,grasa:16},
 sandwichDorado:{nombre:'un sándwich',precio:26000,vida:45,grasa:4}
}

// Las parrillas de la calle venden varias cosas: E abre la carta y se escoge.
const CARTA=['parrilla','arepaHuevo','empanada','hamburguesa'],ALCANCE=3.6
// comer(c) cobra y avisa; cabe(c) dice si todavía hay espacio (salud.js).
export function parrilla({hud,gente,liberar,p,cabe,comer}){
 const estilo=document.createElement('style')
 estilo.textContent=`#parrilla{left:50%;top:50%;transform:translate(-50%,-50%);width:min(460px,94vw);max-height:84vh;overflow:auto;pointer-events:auto;
  background:#1a0f08ef;border:2px solid #f0a94a;border-radius:18px;padding:16px 18px;box-shadow:0 8px 30px #000a;font-size:14px}
  #parrilla header{display:flex;justify-content:space-between;align-items:baseline;gap:10px;margin-bottom:8px}
  #parrilla h3{margin:0;font-size:18px;color:#ffd08a}#parrilla .plata{font-weight:700;color:var(--lime)}
  #parrilla .fila{display:grid;grid-template-columns:1fr auto auto;gap:10px;align-items:center;padding:8px 0;border-top:1px solid #ffffff14}
  #parrilla .fila b{display:block}#parrilla .fila b::first-letter{text-transform:uppercase}
  #parrilla .fila small{display:block;opacity:.65;font-size:12px}
  #parrilla button{padding:6px 13px;border-radius:16px;background:#f0a94a;color:#2a1600;font-weight:600;min-width:86px}
  #parrilla button:disabled{background:#ffffff1a;color:#fff9;cursor:default}
  #parrilla .salir{background:#ffffff26;color:#fff;min-width:0}
  @media(max-width:710px){#parrilla{font-size:12px;padding:12px}}`
 document.head.appendChild(estilo)
 const caja=document.createElement('div')
 caja.id='parrilla';caja.hidden=true
 caja.addEventListener('pointerdown',e=>e.stopPropagation())
 caja.addEventListener('click',e=>e.stopPropagation())
 hud.appendChild(caja)

 let puesto=null,pintado=-1
 // Sin personaje propio (q nulo): el vendedor es de vendedores.js y la distancia se mira en actualizar.
 const panel={q:null,e:cerrar,raton:true,cerrar(){caja.hidden=true;puesto=null}}
 function abrir(q){puesto=q;pintar();caja.hidden=false;gente.abrir(panel);liberar?.()}
 function cerrar(){gente.soltar(panel);panel.cerrar()}
 const sePuede=c=>cabe(c)&&arsenal.plata>=c.precio
 // Un bit por producto: sólo se repinta cuando cambia lo que se puede comprar.
 function estado(){let n=0;for(let i=0;i<CARTA.length;i++)if(sePuede(COMIDAS[CARTA[i]]))n|=1<<i;return n}
 function pintar(){
  pintado=estado()
  caja.innerHTML=`<header><h3>${tr('Parrilla')}</h3><span class="plata">${pesos(arsenal.plata)}</span><button class="salir">${doble(tr('Salir (E)'),tr('Salir')+' '+glifo('B'))}</button></header>`+
   CARTA.map(k=>{const c=COMIDAS[k];return `<div class="fila"><div><b>${tr(c.nombre)}</b><small>${tr('+{vida} de vida · +{grasa} de grasa',{vida:c.vida,grasa:c.grasa})}</small></div><span>${pesos(c.precio)}</span>
    <button data-op="${k}" ${sePuede(c)?'':'disabled'}>${tr('Comprar')}</button></div>`}).join('')
  caja.querySelector('.salir').onclick=cerrar
  for(const k of CARTA)caja.querySelector(`[data-op=${k}]`).onclick=()=>{if(puesto){comer(COMIDAS[k]);pintar()}}
 }
 arsenal.alCambiar(()=>{if(puesto)pintar()})
 return {
  abrir,
  get abierta(){return !!puesto},
  actualizar(){
   if(!puesto)return
   if(p.seat||Math.hypot(puesto.x-p.x,puesto.z-p.z)>ALCANCE)cerrar()
   else if(estado()!==pintado)pintar()
  }
 }
}

// Talleres: en el andén, junto a la calzada.
const TALLERES=[
 {nombre:'Don Pacho',modelo:0,persona:'obrero01',x:103.9,z:-120},             // Chicó, carrera 15
 {nombre:'Tuercas',modelo:0,persona:'hombre04',x:103.6,z:1548.9},              // Unilago
 {nombre:'Don Hernán',modelo:0,persona:'hombre12',x:293.8,z:-3494.3},          // Calle 127
 {nombre:'El Flaco Mora',modelo:0,persona:'hombre17',x:417.8,z:3342.4},        // Chapinero
 {nombre:'Don Chucho',modelo:0,persona:'obrero01',x:1783.7,z:8915.5},          // La Candelaria
 {nombre:'El Mono Latas',modelo:0,persona:'hombre05',x:-90.9,z:11455.6},       // Restrepo
 {nombre:'Don Fabio',modelo:0,persona:'hombre03',x:-7031.9,z:10934.9},         // Kennedy
 {nombre:'Guayas',modelo:0,persona:'hombre20',x:-6310.2,z:-4726.3},            // Suba
 {nombre:'Don Wilson',modelo:0,persona:'obrero01',x:-8761.5,z:4924}            // Fontibón
]
const ARREGLO=15000,PINTURA=20000,CERCA=45,VERDE=0x39d98a

export function taller({hud,say,gente,liberar,auto,reparar,ley,alPagar}){
 const estilo=document.createElement('style')
 estilo.textContent=`#taller{left:50%;top:50%;transform:translate(-50%,-50%);width:min(520px,94vw);pointer-events:auto;
  background:#0a1712ef;border:2px solid #39d98a;border-radius:18px;padding:16px 18px;box-shadow:0 8px 30px #000a;font-size:14px}
  #taller header{display:flex;justify-content:space-between;align-items:baseline;gap:10px;margin-bottom:8px}
  #taller h3{margin:0;font-size:18px;color:#8ff0c0}#taller .plata{font-weight:700;color:var(--lime)}
  #taller p{margin:0 0 10px;opacity:.85}
  #taller .fila{display:grid;grid-template-columns:1fr auto auto;gap:10px;align-items:center;padding:8px 0;border-top:1px solid #ffffff14}
  #taller .fila small{display:block;opacity:.65;font-size:12px}
  #taller button{padding:6px 13px;border-radius:16px;background:#39d98a;color:#06251a;font-weight:600;min-width:86px}
  #taller button:disabled{background:#ffffff1a;color:#fff9;cursor:default}
  #taller .salir{background:#ffffff26;color:#fff;min-width:0}
  @media(max-width:710px){#taller{font-size:12px;padding:12px}}`
 document.head.appendChild(estilo)
 const caja=document.createElement('div')
 caja.id='taller';caja.hidden=true
 caja.addEventListener('pointerdown',e=>e.stopPropagation())
 caja.addEventListener('click',e=>e.stopPropagation())
 hud.appendChild(caja)

 let actual=null,oferta=null
 const mecanicos=TALLERES.map(d=>gente.crear({...d,color:VERDE,etiqueta:tr('Entrar al taller'),alHablar(){abrir(this)}}))
 const panel={get q(){return actual},e:cerrar,raton:true,cerrar(){caja.hidden=true;actual=oferta=null}}
 function abrir(q){actual=q;pintar();caja.hidden=false;gente.abrir(panel);liberar?.()}
 function cerrar(){gente.soltar(panel);panel.cerrar()}
 // El carro tiene que estar parqueado cerca del taller.
 function carro(){
  const c=auto()
  return c&&!c.ride&&!c.reincorporar&&actual&&Math.hypot(c.x-actual.x,c.z-actual.z)<CERCA?c:null
 }
 const salud=c=>c?Math.round(c.salud??100):null
 function vigente(o){
  return o===oferta&&o.c===carro()&&o.estado===salud(o.c)&&
   o.estrellas===ley.estrellas&&o.visto===ley.visto
 }
 function pintar(){
  if(!actual)return
  const c=carro(),plata=arsenal.plata,estado=salud(c)
  const estrellas=ley.estrellas,visto=ley.visto
  const cotizacion=oferta={c,estado,estrellas,visto}
  const notaAuto=!c?tr('Trae el carro: parquéalo a menos de {n} m y vuelve.',{n:CERCA}):estado>=100?tr('Tu carro está como nuevo.'):tr('Tu carro está al {n} %.',{n:estado})
  const notaLey=!estrellas?tr('Nadie te está buscando.'):!c?tr('Sin carro no hay nada que pintar.'):visto?tr('Aquí no, que me cierran el taller. Piérdelos primero.'):estrellas===1?tr('Te buscan con 1 estrella.'):tr('Te buscan con {n} estrellas.',{n:estrellas})
  const precioPintura=PINTURA*Math.max(1,estrellas)
  caja.innerHTML=`<header><h3>${tr('Taller de {nombre}',{nombre:actual.nombre})}</h3><span class="plata">${pesos(plata)}</span><button class="salir">${doble(tr('Salir (E)'),tr('Salir')+' '+glifo('B'))}</button></header>
   <p>${tr('Latonería, pintura y cero preguntas.')}</p>
   <div class="fila"><div><b>${tr('Arreglar el carro')}</b><small>${notaAuto}</small></div><span>${pesos(ARREGLO)}</span>
    <button data-op="arreglo" ${!c||estado>=100||plata<ARREGLO?'disabled':''}>${tr('Arreglar')}</button></div>
   <div class="fila"><div><b>${tr('Pintarlo de otro color')}</b><small>${notaLey}</small></div><span>${pesos(precioPintura)}</span>
    <button data-op="pintura" ${!c?.pintura?.color||!estrellas||visto||plata<precioPintura?'disabled':''}>${tr('Pintar')}</button></div>`
  caja.querySelector('.salir').onclick=cerrar
  caja.querySelector('[data-op=arreglo]').onclick=()=>{
   if(!vigente(cotizacion)||!c||estado>=100||!arsenal.pagar(ARREGLO))return pintar()
   reparar(c);alPagar?.();say(tr('Carro arreglado: quedó como nuevo'));pintar()
  }
  caja.querySelector('[data-op=pintura]').onclick=()=>{
   if(!vigente(cotizacion)||!estrellas||visto||!c?.pintura?.color||!arsenal.pagar(precioPintura))return pintar()
   // El material es propio del carro. Los lotes lejanos leen este mismo color.
   const color=c.pintura.color
   const nuevo=color.r>color.b?0x265a9b:0xba3928
   if(c.repintar)c.repintar(nuevo)
   else color.setHex(nuevo)
   alPagar?.();ley.limpiar(tr('Carro recién pintado: la policía ya no te reconoce'));pintar()
  }
 }
 arsenal.alCambiar(()=>{if(!caja.hidden)pintar()})

 return {
  actualizar(){if(oferta&&!vigente(oferta))pintar()},
  mini(map,p,scale){for(const q of mecanicos)if(Math.hypot(q.x-p.x,q.z-p.z)<600)puntoMini(map,p,q.x,q.z,scale,'#39d98a')},
  puntos:()=>mecanicos.map(q=>({x:q.x,z:q.z,nombre:tr('Taller'),color:'#39d98a'}))
 }
}
