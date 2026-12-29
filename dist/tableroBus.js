// Tablero del pasajero: a bordo, la ruta y las paradas que siguen; en el vagón, los buses que vienen.
import {tr} from './idioma.js'
const estilo=`#viajeTM{margin-top:52px;width:max-content;max-width:min(330px,60vw);background:#0e1b20d9;border:1px solid #ffffff33;border-radius:13px;padding:9px 14px 10px 11px;font-size:14px;line-height:1.3}
#viajeTM b{display:flex;align-items:center;gap:8px;font-weight:650;margin-bottom:6px}
#viajeTM i{font-style:normal;background:#d8202c;border-radius:5px;padding:2px 7px;letter-spacing:.02em}
#viajeTM ol{list-style:none;margin:0;padding:0 0 0 5px}
#viajeTM li{position:relative;padding:2px 0 2px 17px;color:#d5dfe1}
#viajeTM li:before{content:'';position:absolute;left:0;top:7px;width:8px;height:8px;border-radius:50%;background:#fff}
#viajeTM li:not(:last-child):after{content:'';position:absolute;left:3px;top:15px;width:2px;height:calc(100% - 8px);background:#d8202c}
#viajeTM li:first-child{color:#fff;font-weight:650}#viajeTM li:first-child:before{background:#ffdd69}
#viajeTM small{display:block;color:#b9c6c9;font-size:12px;padding:3px 0 0 22px}
#viajeTM li.baja{color:#ffdd69;font-weight:650}#viajeTM small.baja{color:#ffdd69;padding:0 0 4px 49px}
#viajeTM p{display:flex;align-items:center;gap:8px;margin:0;padding:2px 0;color:#d5dfe1}#viajeTM p i{min-width:41px;box-sizing:border-box;text-align:center;font-weight:650;color:#fff}#viajeTM p span{flex:1}#viajeTM p em{font-style:normal;font-weight:650;color:#ffdd69;white-space:nowrap}
@media(max-width:710px){#viajeTM p:nth-of-type(n+4){display:none}#viajeTM{font-size:12px;padding:7px 11px}#viajeTM li:nth-child(2):after,#viajeTM li:nth-child(n+3),#viajeTM small{display:none}}`
export function tableroTM(lugar){
 const caja=document.createElement('div');let previa=null
 caja.id='viajeTM';caja.hidden=true;lugar.append(caja)
 const hoja=document.createElement('style');hoja.textContent=estilo;document.head.append(hoja)
 const nodo=(tipo,texto)=>{const n=document.createElement(tipo);n.textContent=texto;return n}
 // Un minuto es de reloj, no de la hora del juego: es lo que de verdad se espera.
 function llegadas(l){
  const filas=l.map(q=>[q.ruta,q.destino,q.falta<20?tr('Llegando'):tr('{n} min',{n:Math.max(1,Math.round(q.falta/60))}),q.baja?tr('Bájate en {parada} · a {n} m',{parada:q.baja.nombre,n:Math.round(q.baja.metros/50)*50}):'']),clave=filas.join('|')
  if(clave===previa)return
  previa=clave;caja.hidden=false
  caja.replaceChildren(nodo('b',tr('Próximos buses')),...filas.flatMap(([ruta,destino,falta,baja])=>{
   const f=nodo('p','');f.append(nodo('i',ruta),nodo('span',destino),nodo('em',falta))
   if(!baja)return [f]
   const n=nodo('small',baja);n.className='baja';return [f,n]
  }))
 }
 return {
  // Se dibuja solo cuando cambia la parada: `itinerario` conserva la misma hoja.
  mostrar(h){
   if(h?.proximos)return llegadas(h.proximos)
   if(h===previa)return
   previa=h;caja.hidden=!h
   if(!h)return
   const cabeza=document.createElement('b'),lista=document.createElement('ol')
   if(h.ruta)cabeza.append(nodo('i',h.ruta))
   cabeza.append(h.destino)
   const aqui=h.baja?h.baja.i-h.i:-1
   h.paradas.forEach((s,k)=>{const n=nodo('li',k===aqui?tr('{parada} · bájate aquí',{parada:s}):s);if(k===aqui)n.className='baja';lista.append(n)})
   const resto=h.faltan-h.paradas.length+(h.en?1:0)
   caja.replaceChildren(cabeza,lista)
   if(aqui>=h.paradas.length){const n=nodo('small',tr('Bájate en {parada} · a {n} m',{parada:h.baja.nombre,n:Math.round(h.baja.metros/50)*50}));n.className='baja';caja.append(n)}
   if(resto>0)caja.append(nodo('small',resto===1?tr('y 1 parada más'):tr('y {n} paradas más',{n:resto})))
  },
  titulo:h=>!h?'TransMilenio':!h.paradas.length?tr('Última parada'):h.en?h.paradas[0]:tr('Próxima: {parada}',{parada:h.paradas[0]})
 }
}
