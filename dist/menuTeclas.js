// La sección Controles de la pausa: las teclas que se pueden cambiar.
import {ACCIONES,alCambiarTeclas,asignar,etiqueta,hayCambios,restablecer,sePuede} from './teclas.js'
import {tr} from './idioma.js'

export function menuTeclas(teclas){
 const filas=new Map(),aviso=document.createElement('p'),deFabrica=document.createElement('button')
 let esperando=null,tragar=false
 aviso.setAttribute('role','status');aviso.className='avisoTeclas'
 const decir=s=>{aviso.textContent=s}
 const AYUDA=()=>tr('Toca una acción y oprime la tecla que quieras.')
 function pintar(){
  for(const [id,{b,k}] of filas){
   const sigue=esperando===id
   b.classList.toggle('esperando',sigue)
   const t=sigue?tr('Oprime una tecla…'):tr(etiqueta(id))
   if(k.textContent!==t)k.textContent=t
  }
  deFabrica.hidden=!hayCambios()
 }
 function parar(){if(!esperando)return;esperando=null;pintar()}
 for(const a of ACCIONES){
  const b=document.createElement('button'),n=document.createElement('span'),k=document.createElement('kbd')
  b.type='button';n.textContent=tr(a.nombre);b.append(n,k)
  b.onclick=()=>{esperando=esperando===a.id?null:a.id;decir(esperando?tr('Esc para dejarla como estaba.'):AYUDA());pintar()}
  // Salir de la fila con el ratón o Tab también cancela.
  b.onblur=parar
  filas.set(a.id,{b,k});teclas.append(b)
 }
 deFabrica.type='button';deFabrica.className='fabrica';deFabrica.textContent=tr('Volver a las teclas de siempre')
 deFabrica.onclick=()=>{restablecer();decir(tr('Quedaron las teclas de siempre.'))}
 teclas.prepend(aviso);teclas.append(deFabrica);decir(AYUDA())
 alCambiarTeclas(pintar);pintar()
 // Antes que el juego, para que la tecla nueva no lo mueva ni cierre la pausa.
 addEventListener('keydown',e=>{
  if(!esperando)return
  if(e.key==='Tab')return
  e.preventDefault();e.stopImmediatePropagation()
  if(e.repeat)return
  tragar=e.code==='Space'
  const id=esperando
  if(e.code==='Escape'){parar();decir(AYUDA());return}
  if(!sePuede(e.code)){decir(tr('Esa tecla está reservada. Prueba con otra.'));return}
  const nombre=q=>tr(ACCIONES.find(a=>a.id===q).nombre),otra=asignar(id,e.code,e.key)
  esperando=null;pintar()
  decir(otra?tr('{a} quedó en {tecla}, y {b} pasó a {otra}.',{a:nombre(id),tecla:tr(etiqueta(id)),b:nombre(otra.id),otra:tr(etiqueta(otra.id))}):
   tr('{a} quedó en {tecla}.',{a:nombre(id),tecla:tr(etiqueta(id))}))
 },true)
 // Espacio oprime el botón al soltarse: sin esto, asignar Espacio volvería a abrir la espera.
 addEventListener('keyup',e=>{if(tragar)e.preventDefault();tragar=false},true)
}
