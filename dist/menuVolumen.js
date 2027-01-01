// La sección Sonido de la pausa: el volumen de cada canal.
import {CANALES,canalMudo,nivelDe,ponerVolumen,silenciarCanal} from './volumen.js'
import {tr} from './idioma.js'

export function menuVolumen(volumenes){
 const NOMBRES={efectos:'Efectos',ambiente:'Ambiente de la ciudad',musica:'Música'}
 for(const c of CANALES){
  const fila=document.createElement('div'),l=document.createElement('label'),r=document.createElement('input'),b=document.createElement('button')
  fila.className='canal';l.htmlFor=r.id='vol-'+c;l.textContent=tr(NOMBRES[c])
  Object.assign(r,{type:'range',min:0,max:100,step:5})
  b.type='button'
  const ver=()=>{
   const mudo=canalMudo(c)
   r.value=mudo?0:Math.round(nivelDe(c)*100)
   r.setAttribute('aria-valuetext',mudo?tr('Silenciado'):r.value+' %')
   b.textContent=mudo?tr('Silenciado'):r.value+' %'
   b.setAttribute('aria-pressed',mudo);b.setAttribute('aria-label',tr(mudo?'Activar':'Silenciar')+': '+tr(NOMBRES[c]))
  }
  r.oninput=()=>{ponerVolumen(c,r.value/100);ver()}
  b.onclick=()=>{silenciarCanal(c);ver()}
  fila.append(l,r,b);volumenes.append(fila);ver()
 }
}
