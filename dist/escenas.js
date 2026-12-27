import {tr} from './idioma.js'

// Plano de conversación en el lugar real del encuentro. El menú normal
// de la misión conserva las decisiones de aceptar, aplazar o saltar.
export function escenas({p,altura,actor,stop,puedeSonar,hud}){
 let toma=null
 const credito=document.createElement('div')
 credito.id='emisora';credito.hidden=true;hud.appendChild(credito)
 let fin
 function cerrar(){
  if(!toma)return
  toma.audio.pause();toma.q.marca.visible=true
  toma=null;actor().retratar(null);hud.classList.remove('rodando')
 }
 function linea(i){
  const t=toma
  t.i=i;t.t=0
  const n=t.m.capitulo
  t.cuadro.querySelector('b').textContent=tr('Frecuencia Sur')+'  /  0'+n+'   •   '+(i?tr('Tú'):t.q.nombre)
  t.cuadro.querySelector('p').textContent=tr(i?t.m.respuesta:t.m.frase)
  t.audio.src='voces/'+(i?'mensajero':'radio')+n+'.wav'
  t.audio.volume=.94;t.audio.muted=!puedeSonar()
  t.audio.play().catch(()=>{if(toma===t&&i===t.i)t.sinAudio=true})
 }
 function camara(cam){
  const {q,i,t}=toma
  const dx=q.x-p.x,dz=q.z-p.z,d=Math.hypot(dx,dz)||1
  const u=dx/d,v=dz/d,k=Math.min(1,t/7)
  const lado=(i?1.3:1.65)-.27*k,frente=(i?.9:-.96)+.22*k
  const x=i?p.x:q.x,z=i?p.z:q.z,h=i?actor().estado.y:q.g.position.y
  cam.position.set(x+v*lado+u*frente,h+1.49+.16*k,z-u*lado+v*frente)
  cam.lookAt(x,h+1.34,z)
  cam.position.y-=altura(cam.position.x,cam.position.z)
 }
 function sincronizar(){
  if(!toma)return
  const a=toma.audio
  a.muted=!puedeSonar()
  if(a.muted)a.pause()
  else if(!a.ended&&a.paused){a.currentTime=toma.t;a.play().catch(()=>{})}
 }
 return {cerrar,sincronizar,get activa(){return !!toma},
  abrir(m,q,cuadro){
   cerrar();stop()
   const a=actor()
   a.tecla('Digit1')
   p.a=Math.atan2(q.x-p.x,p.z-q.z)
   toma={m,q,cuadro,audio:new Audio()}
   q.marca.visible=false;hud.classList.add('rodando')
   a.retratar(camara);linea(0)
  },
  paso(dt){
   if(!toma)return
   const t=toma;t.t+=dt
   if(!t.audio.ended&&t.t<(t.audio.duration||8.1)+.5)return
   if(!t.i)linea(1)
   else{
    t.cuadro.querySelector('p').textContent=tr(t.m.frase)
    t.cuadro.querySelector('b').textContent=t.q.nombre
    cerrar()
   }
  },
  epilogo(n){
   credito.textContent=tr('Frecuencia Sur')+'   /   '+tr(['','La cinta está intacta. Busca a Lina junto al parque.','Copias recuperadas. Mateo te espera en el Virrey.','La emisora vuelve al aire. Por primera vez, todo el barrio escucha la grabación.'][n])
   credito.hidden=false;clearTimeout(fin);fin=setTimeout(()=>credito.hidden=true,6800)
  }
 }
}
