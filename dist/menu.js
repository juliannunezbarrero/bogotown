// El menú de pausa: cinco letreros colgados del pórtico y, debajo, la tabla de ruta del que está puesto.
// Los nodos viven en index.html y el aspecto en menu.css. Se pone al día al abrir: cerrado no hace nada.
import {arsenal,pesos} from './arsenal.js'
import {cronometro,metros} from './hud.js'
import {tr} from './idioma.js'

export function menu({pausar,estado,audio,say,mapa,mision,camello,red}){
 const $=id=>document.getElementById(id)
 const ayuda=$('help'),letreros=[...$('senales').querySelectorAll('[role=tab]')],tablas=letreros.map(s=>$(s.getAttribute('aria-controls')))
 const encargos=[...$('tablaTrabajos').querySelectorAll('.encargo')]
 let cual=0,elegida=null,cerca=[]

 const renglones=()=>[...tablas[cual].querySelectorAll('.renglon')].filter(r=>!r.hidden)
 // Lo que recibe el foco: el renglón mismo, la hora, la opción puesta o el idioma puesto.
 const mando=r=>r.matches('button,a,summary')?r:r.querySelector('[type=range],:checked,[aria-pressed=true]')
 function resaltar(r){
  if(r===elegida)return
  elegida?.classList.remove('elegida')
  elegida=r;r.classList.add('elegida')
 }
 function escoger(r){resaltar(r);mando(r).focus({preventScroll:true})}
 function poner(i,enLetrero){
  cual=(i+letreros.length)%letreros.length
  letreros.forEach((s,k)=>{const si=k===cual;s.setAttribute('aria-selected',si);s.tabIndex=si?0:-1;tablas[k].hidden=!si})
  $('panel').scrollTop=0
  const primero=renglones()[0]
  if(enLetrero){resaltar(primero);letreros[cual].focus({preventScroll:true})}else escoger(primero)
 }
 function mover(d){
  const lista=renglones(),r=lista[(lista.indexOf(elegida)+d+lista.length)%lista.length]
  escoger(r);r.scrollIntoView({block:'nearest'})
 }
 // Los lados cambian el valor del renglón. En el idioma sólo pasan el foco: escogerlo recarga la página.
 function cambiar(r,d){
  const hora=r.querySelector('[type=range]'),radios=[...r.querySelectorAll('[type=radio]')],fichas=[...r.querySelectorAll('[data-idioma]')]
  const siguiente=(lista,k)=>lista[(k+d+lista.length)%lista.length]
  if(hora){
   hora.valueAsNumber=(hora.valueAsNumber+d*.5+24)%24
   hora.dispatchEvent(new Event('input',{bubbles:true}))
  }else if(radios.length){const q=siguiente(radios,radios.findIndex(q=>q.checked));q.click();q.focus({preventScroll:true})}
  else if(fichas.length)siguiente(fichas,Math.max(0,fichas.indexOf(document.activeElement))).focus({preventScroll:true})
  else if(r===$('menuSonido'))r.click()
 }

 const decir=(id,t)=>{$(id).textContent=t}
 const oir=()=>{const {sonido}=estado();decir('menuOido',tr(sonido?'Encendido':'Apagado'));$('menuSonido').setAttribute('aria-pressed',sonido)}
 function verMarca(){
  $('menuMarca').hidden=!mapa.marca
  if(mapa.marca)decir('menuMarcado',tr(mapa.marca[0]))
 }
 function alDia(){
  const {vida,volante}=estado(),q=mision.cartel(),turno=!q&&camello.activo?camello.cartel():null,va=q||turno,sala=red.sala
  decir('menuPlata',pesos(arsenal.plata));decir('menuVida',tr('Vida {n}',{n:Math.round(vida)}))
  $('menuLibres').querySelector('b').textContent=mision.libres
  $('menuLibres').querySelector('small').textContent=tr(mision.libres===1?'encargo':'encargos')
  oir();verMarca()
  for(const k of ['menuSeguir','menuDejar','menuEncargo'])$(k).hidden=!va
  $('menuCamellar').hidden=!!va||!volante;$('menuPuntos').hidden=!!va||volante
  if(va){
   decir('menuDejar',tr(q?'Cancelar encargo':'Terminar turno'))
   const s=va.segundos,notas=[va.nota]
   if(va.x!=null)notas.push(metros(va.dist))
   if(s!=null)notas.push(s<0?tr('tarde'):tr('Tiempo')+' '+cronometro(s))
   notas.push(q?tr('Paga')+' '+pesos(q.pago):tr('Turno')+' '+pesos(turno.ganado))
   $('menuEncargo').querySelector('b').textContent=va.grande
   $('menuEncargo').querySelector('span').textContent=notas.join(' · ')
  }
  cerca=va?[]:mision.lista().slice(0,encargos.length)
  encargos.forEach((r,i)=>{
   const e=cerca[i];r.hidden=!e
   if(!e)return
   r.querySelector('b').textContent=e.titulo
   r.querySelector('i').textContent=pesos(e.pago);r.querySelector('small').textContent=metros(e.dist)
  })
  decir('menuSala',tr(sala?'Mi sala':'Entrar a una sala'))
  decir('menuRed',!sala?tr('Tú y tus amigos se ven en la ciudad si entran a la misma sala.'):
   tr('Sala {sala}',{sala:sala.nombre})+' · '+(sala.personas>1?tr('{n} personas',{n:sala.personas}):tr('Todavía no hay nadie más')))
 }

 // Lo que sigue en la calle cierra primero la pausa: así el aviso se ve y el juego no queda detenido.
 const enLaCalle=(id,f)=>{$(id).onclick=()=>{pausar();f?.()}}
 enLaCalle('menuMapa',mapa.abrir);enLaCalle('menuPuntos',mapa.abrir)
 enLaCalle('menuSeguir');enLaCalle('menuCamellar',camello.alternar)
 enLaCalle('menuDejar',()=>mision.cartel()?mision.cancelar():camello.alternar())
 enLaCalle('menuSala',red.abrir)
 encargos.forEach((r,i)=>{r.onclick=()=>{
  const {nombre,titulo,x,z}=cerca[i]
  pausar();mapa.marcar([nombre,titulo,x,z])
  say(tr('{nombre} quedó en el mapa',{nombre}))
 }})
 $('menuMarca').onclick=()=>{mapa.quitar();verMarca();escoger(renglones()[0])}
 $('menuSonido').onclick=()=>{audio();oir()}
 $('controles').addEventListener('toggle',()=>{if($('controles').open)$('panel').scrollTop=$('controles').offsetTop})
 letreros.forEach((s,i)=>{s.onclick=()=>poner(i)})
 for(const b of ayuda.querySelectorAll('.paso'))b.onclick=()=>{const r=b.closest('.renglon');escoger(r);cambiar(r,Number(b.dataset.paso))}

 ayuda.addEventListener('focusin',e=>{const r=e.target.closest('.renglon');if(r)resaltar(r)})
 ayuda.addEventListener('pointermove',e=>{
  if(e.pointerType!=='mouse'||e.buttons)return
  const r=e.target.closest('.renglon')
  if(r&&r!==elegida)escoger(r)
 })
 // En captura: Enter también abre el chat de la sala, y aquí sólo debe activar el renglón. Esc y P siguen hasta juego.js.
 addEventListener('keydown',e=>{
  if(ayuda.hidden||e.metaKey||e.ctrlKey||e.altKey)return
  if(!ayuda.contains(document.activeElement))escoger(elegida)
  const letrero=letreros.includes(document.activeElement),lado={ArrowLeft:-1,ArrowRight:1}[e.code],alto={ArrowUp:-1,ArrowDown:1}[e.code]
  if(e.code==='KeyQ'||e.code==='KeyE'){if(!e.repeat)poner(cual+(e.code==='KeyE'?1:-1))}
  else if(alto){if(letrero)escoger(elegida);else mover(alto)}
  else if(lado){if(letrero)poner(cual+lado,true);else cambiar(elegida,lado)}
  else{
   if(['Enter','NumpadEnter','Space'].includes(e.code))e.stopPropagation()
   return
  }
  e.preventDefault()
 },true)

 return {abrir(){$('controles').open=false;alDia();poner(0)}}
}
