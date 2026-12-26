// Teclado en pantalla del mando: escribe en el campo de verdad y se recorre con el mismo foco de los menús.
import {tr} from './idioma.js'
const FILAS=['1234567890','qwertyuiop','asdfghjklñ','zxcvbnmáéí','óúü.,-_¿?!']

export function mandoTeclado(doc){
 const caja=doc.querySelector('#tecladoMando')
 let campo=null,mayus=false
 const tecla=(k,texto,boton)=>'<button type="button" data-k="'+k+'">'+(boton?'<kbd class="solo-mando" data-b="'+boton+'"></kbd> ':'')+texto+'</button>'
 function pintar(){
  caja.innerHTML=FILAS.map(f=>'<div>'+Array.from(f,c=>tecla(c,mayus?c.toUpperCase():c)).join('')+'</div>').join('')+
   '<div>'+tecla('mayus','⇧')+tecla('espacio',tr('Espacio'),'Y')+tecla('borrar',tr('Borrar'),'X')+tecla('aceptar',tr('Aceptar'),'Menu')+tecla('cerrar',tr('Cerrar'),'B')+'</div>'
 }
 function escribir(valor){
  if(campo.maxLength>=0&&valor.length>campo.maxLength)return
  campo.value=valor
  campo.dispatchEvent(new Event('input',{bubbles:true}))
 }
 function abrir(nuevo){
  campo=nuevo;mayus=false;pintar()
  // Al lado contrario del campo, para no taparlo ni a lo que filtra debajo.
  const r=campo.getBoundingClientRect(),v=doc.defaultView
  caja.classList.toggle('derecha',r.left+r.right<v.innerWidth)
  caja.classList.toggle('arriba',r.top>v.innerHeight*.6)
  caja.hidden=false
 }
 function cerrar(){
  if(!campo)return
  const c=campo
  campo=null;caja.hidden=true;c.focus()
 }
 function pulsar(k){
  if(!campo)return
  if(k==='cerrar')cerrar()
  else if(k==='borrar')escribir(campo.value.slice(0,-1))
  else if(k==='espacio')escribir(campo.value+' ')
  else if(k==='mayus'){
   mayus=!mayus
   for(const b of caja.querySelectorAll('button'))if(b.dataset.k.length===1)b.textContent=mayus?b.dataset.k.toUpperCase():b.dataset.k
  }else if(k==='aceptar'){
   // Lo mismo que Enter: envía el formulario y avisa a quien lo espere.
   const c=campo
   cerrar();c.form?.requestSubmit();c.dispatchEvent(new Event('mando-aceptar'))
  }else escribir(campo.value+(mayus?k.toUpperCase():k))
 }
 caja.onclick=e=>{e.stopPropagation();const b=e.target.closest('button');if(b)pulsar(b.dataset.k)}
 return {abrir,cerrar,pulsar,get campo(){return campo}}
}
