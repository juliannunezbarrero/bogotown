// Jugar tejo: entrar a la cancha, escoger rival y apuesta, apuntar, balancear el brazo y soltar en el punto justo.
// La física y el puntaje están en tejoPartido.js; la cancha y la greda, en tejoCancha.js.
import {interiorCasa} from './casaInterior.js'
import {lanzar,en,brazoEn,destiempo,temblor,greda,BLANCO,JUSTO,VAIVEN,PASO,TIROS,RIVALES,METAS,gestoRival,nuevoPartido,anotar,reponerEnSerie} from './tejoPartido.js'
import {cancha,escena,local,LINEA} from './tejoCancha.js'
import {gente} from './tejoGente.js'
import {cuerpoDe} from './tejoPose.js'
import {ranking,pizarra,enlaceReto,retoRecibido} from './tejoRanking.js'
import {modeloPersona} from './modelosPersonas.js'
import {pesos} from './arsenal.js'
import {doble,glifo,segun} from './leyendas.js'
import {tr} from './idioma.js'
import {tactil} from './telefono.js'
import {seguirDedo} from './dedo.js'
const {sin,cos,min,max,abs,exp,hypot,round,random,atan2,PI}=Math
const CLAVE='bogotown.tejo',QUIETA=!!globalThis.matchMedia?.('(prefers-reduced-motion:reduce)').matches
// Segundos de margen a cada lado que se pintan de verde.
const BIEN=.045
const suave=k=>(k=max(0,min(1,k)),k*k*(3-2*k)),mezcla=(a,b,k)=>a+(b-a)*k
const TITULO={mecha:'¡MECHA!',embocinada:'¡EMBOCINADA!','moñona':'¡MOÑONA!'}

// bolsa: {plata,pagar(n),sumar(n)}, la plata del juego.
// ir(x,z,a,nombre): viaja a la calle de la cancha si se está lejos.
export function tejo({T,mundo,p,hud,say,ruidos,liberar,ir,bolsa}){
 const {camera,jugador,altura}=mundo,view=mundo.renderer.domElement
 const estilo=document.createElement('style')
 estilo.textContent=`#tejo{left:50%;top:max(14px,env(safe-area-inset-top));transform:translateX(-50%);display:grid;justify-items:center;gap:8px;text-align:center;pointer-events:none;text-shadow:0 1px 6px #000a;max-width:94vw}
  #tejo .marcador{background:#0d1d25d9;border-radius:14px;padding:7px 16px;font-size:15px;font-weight:650}#tejo .marcador b{color:var(--lime)}
  #tejo .jugada{font-size:clamp(30px,7vw,68px);font-weight:900;letter-spacing:.01em;line-height:1;color:#ffdb61;margin-top:5vh;transition:transform .22s cubic-bezier(.2,1.7,.4,1),opacity .22s;transform:scale(.5);opacity:0}
  #tejo .jugada.ya{transform:none;opacity:1}#tejo .jugada.fina{font-size:clamp(20px,3.4vw,30px);font-weight:700;color:#fff}
  #tejo small{font-size:14px;opacity:.9;min-height:18px}
  #ayudaTejo{left:50%;bottom:max(92px,calc(env(safe-area-inset-bottom) + 92px));transform:translateX(-50%);background:#0d1d25d9;border-radius:14px;padding:8px 16px;font-size:14px;width:max-content;max-width:90vw;text-align:center;pointer-events:none}
  #menuTejo{left:50%;top:50%;transform:translate(-50%,-50%);width:min(440px,94vw);max-height:86vh;overflow:auto;pointer-events:auto;background:#14171af2;border:2px solid #e8b21f;border-radius:18px;padding:16px 18px;box-shadow:0 8px 30px #000a;font-size:14px;z-index:5}
  #menuTejo header{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:10px}#menuTejo h3{margin:0;font-size:20px;color:#ffd65c}#menuTejo .plata{font-weight:700;color:var(--lime);margin-left:auto}
  #menuTejo p{margin:0 0 10px;opacity:.85}#menuTejo .fila{display:grid;grid-template-columns:1fr auto;gap:10px;align-items:center;padding:10px 0;border-top:1px solid #ffffff1c}
  #menuTejo small{display:block;opacity:.75;font-size:12.5px;margin-top:2px}
  #menuTejo button{padding:9px 16px;border-radius:18px;background:#ffffff24;color:#fff;font-weight:650;min-height:38px}#menuTejo button.jugar{background:#ffdb61;color:#1b1c1d;min-width:96px}#menuTejo button:disabled{background:#ffffff14;color:#fff9;cursor:default}
  #menuTejo .metas{display:flex;gap:6px;margin-bottom:10px}#menuTejo .metas button{flex:1}#menuTejo .metas .si{box-shadow:inset 0 0 0 2px #ffdb61;color:#ffdb61}
  #menuTejo .tanteo{font-size:46px;font-weight:900;text-align:center;line-height:1.1}#menuTejo .cuenta{text-align:center;font-weight:700}#menuTejo .cuenta.gana{color:#7dffa0}#menuTejo .acciones{display:flex;gap:8px;flex-wrap:wrap;margin-top:14px}#menuTejo .acciones button{flex:1}
  #menuTejo ol{list-style:none;margin:0 0 10px;padding:0}#menuTejo li{display:grid;grid-template-columns:28px 1fr auto;gap:8px;padding:6px 8px;border-radius:8px;font-variant-numeric:tabular-nums}#menuTejo li>*{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#menuTejo li b{color:var(--lime)}#menuTejo li.yo{background:#ffdb6126;color:#ffdb61}
  #menuTejo form{display:flex;gap:8px;margin:0 0 8px}#menuTejo input{flex:1;min-width:0;height:42px;padding:0 12px;border-radius:12px;border:1px solid #ffffff40;background:#ffffff14;color:#fff;font:inherit;font-size:16px}#menuTejo .nota{font-size:12.5px;opacity:.75;text-align:center}
  #tejo .marcador i{font-style:normal;color:#ffdb61}#tejo .marcador span{opacity:.75}
  #barraTejo{left:50%;bottom:max(142px,calc(env(safe-area-inset-bottom) + 142px));transform:translateX(-50%);width:min(380px,74vw);text-align:center;pointer-events:none;font-weight:750;font-size:17px;text-shadow:0 1px 6px #000c}
  #barraTejo .via{position:relative;height:20px;margin-top:8px;border-radius:10px;background:#0d1d25e6;box-shadow:0 0 0 2px #ffffff40;overflow:hidden}
  #barraTejo .via i{position:absolute;top:0;bottom:0}#barraTejo .casi{background:#ffdb6199}#barraTejo .justo{background:#45e06f}
  #barraTejo .raya{position:absolute;top:0;bottom:0;left:0;width:100%;will-change:transform}#barraTejo .raya:before{content:"";position:absolute;left:-3px;top:0;bottom:0;width:6px;border-radius:3px;background:#fff;box-shadow:0 0 6px #000}
  #barraTejo.ya{color:#7dffa0}
  #soltarTejo{right:max(22px,env(safe-area-inset-right));bottom:max(22px,env(safe-area-inset-bottom));width:112px;height:112px;border-radius:50%;background:#ffdb61;color:#1b1c1d;font-weight:800;font-size:15px;pointer-events:auto;touch-action:none;user-select:none;-webkit-user-select:none}
  #soltarTejo.held{transform:scale(.93);background:#fff}
  body.jugandoTejo :is(#toast,#accion73,#mision,#trabajo,#abrirSala,#vida,#hint),body.jugandoTejo #mini,body.jugandoTejo #pad,body.jugandoTejo #speed{display:none!important}
  #tejo .marcador,#tejo .jugada:not(.fina){white-space:nowrap}@media(max-width:730px){#menuTejo.fin{top:auto;bottom:max(18px,env(safe-area-inset-bottom));transform:translateX(-50%)}#menuTejo h3{font-size:18px}#tejo{top:max(84px,calc(env(safe-area-inset-top) + 76px))}#tejo .jugada{margin-top:1vh}#ayudaTejo{bottom:auto;top:max(136px,calc(env(safe-area-inset-top) + 128px))}#barraTejo{bottom:max(226px,calc(env(safe-area-inset-bottom) + 226px))}body.jugandoTejo #plata{display:none}}
  @media(prefers-reduced-motion:reduce){#tejo .jugada{transition:none}}`
 document.head.append(estilo)
 const nodo=(tag,id)=>{const e=document.createElement(tag);e.id=id;e.hidden=true;hud.append(e);return e}
 const caja=nodo('div','tejo'),ayuda=nodo('div','ayudaTejo'),boton=nodo('button','soltarTejo'),barra=nodo('div','barraTejo'),menu=nodo('div','menuTejo')
 for(const e of ['pointerdown','click'])menu.addEventListener(e,q=>q.stopPropagation())
 // Mientras se escribe el apodo, las teclas no llegan al juego.
 for(const e of ['keydown','keyup'])menu.addEventListener(e,q=>{if(q.target.tagName==='INPUT')q.stopPropagation()})
 caja.innerHTML='<div class="marcador"></div><div class="jugada" role="status"></div><small></small>'
 const [marcador,rotulo,nota]=caja.children
 // Barra del impulso: la raya cruza una vez por vaivén y lo verde es el momento de soltar.
 const pct=s=>(100*s/VAIVEN).toFixed(2)+'%',zona=(k,d)=>`<i class="${k}" style="left:${pct(JUSTO-d)};width:${pct(2*d)}"></i>`
 barra.innerHTML='<span></span><div class="via">'+zona('casi',.11)+zona('justo',BIEN)+'<div class="raya"></div></div>'
 const aviso=barra.firstChild,raya=barra.querySelector('.raya')
 let avisado=''
 function medir(f,texto,ya=false){raya.style.transform=`translateX(${(100*f/VAIVEN).toFixed(2)}%)`;if(avisado!==texto+ya){avisado=texto+ya;aviso.textContent=texto;barra.classList.toggle('ya',ya)}}
 boton.textContent=tr('Mantén y suelta')
 const fundido=()=>document.getElementById('fundido')
 const fundir=(v,texto='')=>{const f=fundido();if(f){f.textContent=texto;f.style.opacity=v}return new Promise(r=>setTimeout(r,v?330:60))}

 let sistema=null,cosas=null,publico=null,interior=null,antes=null,cambiando=false,turno=0
 // modo: null (caminando), 'apunta', 'rival' (se alista y lanza el otro), 'vuelo', 'queda', 'cambio' (se turnan la línea) o 'final'.
 let modo=null,reloj=0,tiro=null,t=0,siguiente=0,mirada=0,impacto=0,balanceo=-1,brazo=0,sacudon=0,fov0=71,pedido=false
 let x=0,z=0,n=0,puntos=0,mechas=[true,true,true,true],mejor=0,semilla=(random()*2**31)|0
 // Lo que se guarda: mejor serie, victorias por rival, rachas, moñonas y si ya se cobró el premio de la primera vez.
 const marcas={mejor:0,victorias:{},racha:0,mejorRacha:0,monas:0,premio:false}
 try{Object.assign(marcas,JSON.parse(localStorage.getItem(CLAVE)||'{}'))}catch{}
 mejor=marcas.mejor
 const guardar=()=>{try{localStorage.setItem(CLAVE,JSON.stringify(marcas))}catch{}}
 // Ranking: boleta trae la semilla de la serie que se juega; tiros, lo que se manda. resultado: lo que contestó el servidor.
 const puestos=ranking('embajada'),reto=retoRecibido()
 let boleta=null,tiros=[],datos=null,resultado=null,envio=null,ultima=0,marca=false,traspaso=null,seguro=false,muro=null,pedida=0
 // Partido: contrario es uno de RIVALES; quien tiene la línea es 0 (jugador) o 1 (rival).
 let P=null,contrario=null,meta=METAS[0],quien=0,panel=null,esperando=false,rapido=false,gesto=null,amenaza=-9,abre=0,jugadas=[0,0],cobro='',fiesta=0
 // Dónde espera quien no lanza, en metros desde la línea.
 const ESPERA={x:2.15,z:.9},CAMINATA=1.35,ALISTA=1.1,aqui={x:0,z:0,a:0},alla={x:0,z:0,a:0}
 const mano=new T.Vector3(),q=[0,0,0],ojo=new T.Vector3(),mira=new T.Vector3(),sale=[0,0,0],giro=new T.Quaternion(),vira=new T.Quaternion(),Y=new T.Vector3(0,1,0),ang=new T.Euler()

 async function entrar(){
  if(cambiando||sistema?.adentro||p.seat)return
  const no=mundo.puede?.();if(no){say(no);return}
  const S=cancha.sitio
  if(hypot(p.x-S.x,p.z-S.z)>120)await ir(CALLE.x,CALLE.z,CALLE.a,cancha.nombre)
  const vez=++turno;cambiando=true
  try{
   await fundir(1,tr('Entrando a la cancha…'))
   sistema??=interiorCasa({...mundo,p})
   interior=await sistema.cargar('tejo')
   if(vez!==turno||p.seat)return
   if(!cosas){
    cosas=escena(T,interior.g)
    muro=pizarra(T);muro.malla.position.set(.035,1.75,12.1);muro.malla.rotation.y=PI/2;interior.g.add(muro.malla)
    interior.g.updateMatrixWorld(true);cosas.situar();cosas.marca.visible=cosas.punto.visible=false
    // Compilar antes de mostrar: la primera mecha no puede dar un tirón.
    await mundo.renderer.compileAsync?.(interior.g,camera,mundo.scene)
    if(vez!==turno)return
   }
   antes={x:p.x,z:p.z,a:p.a}
   // La gente llega de a una, ya con el jugador adentro.
   publico??=gente(T,interior.g,g=>mundo.renderer.compileAsync?.(g,camera,mundo.scene));void publico.cargar()
   sistema.entrar(interior);void refrescarTabla();void puestos.preparar()
   traspaso=puestos.recibido()
   if(traspaso){if(puestos.publicado)abrirMenu('traspaso');else{puestos.aceptar(traspaso);traspaso=null;void refrescarTabla();say(tr('Tu puesto ya está en este equipo'))}}
   else say(reto?tr('Te retaron: supera {n} puntos en una serie',{n:reto}):tr(cancha.nombre)+' · '+tr('acércate a la línea amarilla'))
  }catch(e){console.warn('Cancha de tejo',e);say(tr('No se pudo abrir la cancha'))}
  finally{if(vez===turno){cambiando=false;await fundir(0)}}
 }
 async function salir(){
  if(cambiando||!sistema?.adentro)return
  const vez=++turno;cambiando=true
  try{await fundir(1);if(vez!==turno||!sistema.adentro)return;parar();sistema.salir(antes.x,antes.z,antes.a)}
  finally{if(vez===turno){cambiando=false;await fundir(0)}}
 }
 // --- Menú: rival, apuesta y partido ---
 function abrirMenu(cual='elegir'){panel=cual;seguro=false;menu.classList.remove('fin');pintar();menu.hidden=false;liberar?.();void puestos.preparar()}
 function cerrarMenu(){panel=null;menu.hidden=true}
 const falta=r=>bolsa.plata<r.apuesta
 const premioDe=r=>r.apuesta?tr('Apuesta {plata} · ganas {doble}',{plata:pesos(r.apuesta),doble:pesos(r.apuesta*2)}):marcas.premio?tr('Gratis'):tr('Gratis · ganas {plata} la primera vez',{plata:pesos(r.premio)})
 // La tabla se pide al entrar y al abrirla, como mucho cada 20 segundos.
 async function refrescarTabla(){
  if(datos&&performance.now()-pedida<20000)return
  try{datos=await puestos.tabla();pedida=performance.now()}catch{datos=null}
  muro?.escribir(datos);if(panel==='tabla')pintar()
 }
 const limpio=t=>{const e=document.createElement('i');e.textContent=t;return e.innerHTML}
 const lista=q=>q.tabla.length?'<ol>'+q.tabla.map((f,i)=>`<li class="${f.yo?'yo':''}"><span>${i+1}</span><span>${limpio(f.apodo)}</span><b>${f.puntos}</b></li>`).join('')+(q.yo?.puesto>10?`<li class="yo"><span>${q.yo.puesto}</span><span>${limpio(puestos.apodo)}</span><b>${q.yo.puntos}</b></li>`:'')+'</ol>':`<p>${tr('Nadie ha marcado esta semana. Sé el primero.')}</p>`
 const copiar=(texto,hecho)=>navigator.clipboard?.writeText(texto).then(()=>say(hecho),()=>say(texto))??say(texto)
 async function publicar(apodo){
  const b=boleta;if(!b||envio==='enviando')return
  envio='enviando';pintar()
  let q=null,como='listo'
  try{q=datos=await puestos.publicar(b,tiros,apodo);pedida=performance.now();muro?.escribir(datos)}catch(e){como=e.motivo==='apodo'?'apodo':'fallo'}
  // Si ya empezó otra serie, esta respuesta no es la suya.
  if(b!==boleta)return
  resultado=q;envio=como
  if(panel==='serie'){pintar();menu.querySelector('input')?.focus()}
 }
 // Lo que se dice de la serie que acaba de terminar.
 function puestoDe(){
  if(envio==='enviando')return `<p class="cuenta">${tr('Contando tus tiros…')}</p>`
  if(envio==='listo'){const y=resultado.yo
   return `<p class="cuenta gana">${y?tr('Vas de {n} esta semana',{n:y.puesto})+(y.puntos>resultado.puntos?' · '+tr('con tu serie de {n}',{n:y.puntos}):''):tr('Con 0 puntos no se entra al ranking')}</p>${y?.falta?`<p class="cuenta">${y.falta===1?tr('Te falta 1 punto para pasar a {nombre}',{nombre:limpio(y.pasar)}):tr('Te faltan {n} puntos para pasar a {nombre}',{n:y.falta,nombre:limpio(y.pasar)})}</p>`:''}${lista(resultado)}`}
  if(!boleta)return `<p class="nota">${tr('Sin conexión con el ranking: esta serie queda solo en tu equipo')}</p>`
  if(!ultima)return `<p class="nota">${tr('Con 0 puntos no se entra al ranking')}</p>`
  if(envio==='fallo')return `<p class="nota">${tr('No se pudo publicar')}</p><div class="acciones"><button class="reintentar">${tr('Intentar otra vez')}</button></div>`
  return `<form><input maxlength="18" autocomplete="nickname" enterkeyhint="send" aria-label="${tr('Tu apodo')}" placeholder="${tr('Tu apodo')}"><button class="jugar">${tr('Publicar')}</button></form><p class="nota">${envio==='apodo'?tr('Ese apodo no sirve: de 2 a 18 letras o números, sin groserías'):tr('Sin correo ni cuenta. Tu apodo se ve en la pizarra de todos.')}</p>`
 }
 function pintar(){
  const salir=`<button class="salir">${tactil?tr('Salir'):doble(tr('Salir (E)'),tr('Salir')+' '+glifo('B'))}</button>`,plata=`<span class="plata">${pesos(bolsa.plata)}</span>`
  if(panel==='serie'){
   const gano=reto&&ultima>reto
   menu.innerHTML=`<header><h3>${marca?tr('¡Tu mejor serie!'):tr('Fin de la serie')}</h3></header><div class="tanteo">${resultado?.puntos??ultima}</div>
    ${reto?`<p class="cuenta${gano?' gana':''}">${gano?tr('¡Superaste el reto de {n}!',{n:reto}):tr('El reto era pasar de {n}',{n:reto})}</p>`:''}${puestoDe()}
    <div class="acciones"><button class="otra${boleta&&ultima&&!envio||envio==='apodo'?'':' jugar'}">${tr('Otra serie')}</button>${ultima?`<button class="retar">${tr('Retar a un amigo')}</button>`:''}${salir}</div>`
   menu.querySelector('.otra').onclick=()=>void empezar(null)
   const f=menu.querySelector('form'),i=menu.querySelector('input')
   if(f){let n='';try{n=localStorage.getItem('bogotown.nombre')||''}catch{};i.value=puestos.apodo||n;f.onsubmit=e=>{e.preventDefault();void publicar(i.value)}}
   const otra=menu.querySelector('.reintentar');if(otra)otra.onclick=()=>void publicar()
   const r=menu.querySelector('.retar');if(r)r.onclick=()=>copiar(enlaceReto(resultado?.puntos??ultima),tr('Reto copiado: pégaselo a tu amigo'))
  }else if(panel==='tabla'){
   menu.innerHTML=`<header><h3>${tr('Los duros de la semana')}</h3>${salir}</header>${datos?lista(datos):`<p>${tr('Sin conexión con el ranking')}</p>`}<p class="nota">${tr('Cuenta tu mejor serie. Arranca de cero cada lunes.')}</p>
    <div class="acciones"><button class="volver">${tr('Volver')}</button>${puestos.publicado?`<button class="llevar">${tr('Llevar mi puesto a otro equipo')}</button><button class="borrar">${seguro?tr('¿Seguro? Toca otra vez'):tr('Borrar mi puesto')}</button>`:''}</div>`
   menu.querySelector('.volver').onclick=()=>abrirMenu()
   if(puestos.publicado){
    menu.querySelector('.llevar').onclick=()=>copiar(puestos.enlacePropio(),tr('Enlace copiado. Es privado: quien lo abra juega con tu puesto'))
    menu.querySelector('.borrar').onclick=async()=>{
     if(!seguro){seguro=true;pintar();return}
     try{await puestos.borrar();pedida=0;say(tr('Tu puesto se borró'))}catch{say(tr('No se pudo borrar. Intenta otra vez'))}
     seguro=false;await refrescarTabla();if(panel==='tabla')pintar()
    }
   }
  }else if(panel==='traspaso'){
   menu.innerHTML=`<header><h3>${tr('¿Cambiar de puesto?')}</h3></header><p>${tr('Este equipo ya juega como {nombre}. El enlace trae el puesto de {otro}.',{nombre:limpio(puestos.apodo),otro:limpio(traspaso.apodo)})}</p>
    <div class="acciones"><button class="cambiar">${tr('Usar el del enlace')}</button><button class="jugar salir">${tr('Dejar el mío')}</button></div>`
   menu.querySelector('.cambiar').onclick=()=>{puestos.aceptar(traspaso);cerrarMenu();pedida=0;void refrescarTabla();say(tr('Tu puesto ya está en este equipo'))}
  }else if(panel==='final'){
   const gana=P.ganador===0,sin=falta(contrario)
   menu.innerHTML=`<header><h3>${gana?tr('¡Ganaste!'):tr('Ganó {nombre}',{nombre:contrario.nombre})}</h3>${plata}</header>
    <div class="tanteo">${P.puntos[0]} – ${P.puntos[1]}</div><p class="cuenta${gana&&cobro?' gana':''}">${cobro}</p>
    <p class="cuenta">${jugadas[0]?tr('Tu mejor jugada: {jugada}',{jugada:tr(TITULO[jugadas[1]])}):tr('Esta vez no reventaste ninguna')}${marcas.racha>1?' · '+tr('{n} victorias seguidas',{n:marcas.racha}):''}</p>
    <div class="acciones"><button class="jugar revancha" ${sin?'disabled':''}>${sin?tr('Te faltan {plata}',{plata:pesos(contrario.apuesta-bolsa.plata)}):tr('Revancha')+(contrario.apuesta?' · '+pesos(contrario.apuesta):'')}</button><button class="otro">${tr('Cambiar rival')}</button>${salir}</div>`
   menu.querySelector('.revancha').onclick=()=>void empezar(contrario)
   menu.querySelector('.otro').onclick=()=>{parar();abrirMenu()}
  }else{
   const filas=RIVALES.map(r=>{const v=marcas.victorias[r.id]||0
    return `<div class="fila"><div><b>${r.nombre}</b> · ${tr(r.nivel)}<small>${premioDe(r)}${v?' · '+tr('Le has ganado {n}',{n:v}):''}</small></div><button class="jugar" data-rival="${r.id}" ${falta(r)?'disabled':''}>${falta(r)?tr('Te faltan {plata}',{plata:pesos(r.apuesta-bolsa.plata)}):tr('Jugar')}</button></div>`}).join('')
   const solo=`<div class="fila"><div><b>${tr('Serie para el ranking')}</b><small>${reto?tr('Te retaron: pasa de {n} puntos',{n:reto}):tr('{n} tiros, tú solo',{n:TIROS})}${mejor?' · '+tr('Tu mejor serie: {n}',{n:mejor}):''}</small></div><button class="jugar solo">${tr('Lanzar')}</button></div>`
   menu.innerHTML=`<header><h3>${tr('¿Contra quién juegas?')}</h3>${plata}${salir}</header>
    <div class="metas">${METAS.map((m,i)=>`<button data-meta="${m}" class="${m===meta?'si':''}" aria-pressed="${m===meta}">${i?tr('Oficial, a {n}',{n:m}):tr('Corto, a {n}',{n:m})}</button>`).join('')}</div>${reto?solo:''}${filas}
${reto?'':solo}
    <div class="acciones"><button class="duros">${tr('Ver los duros de la semana')}</button></div>`
   for(const b of menu.querySelectorAll('[data-meta]'))b.onclick=()=>{meta=+b.dataset.meta;pintar();menu.querySelector('.metas .si').focus()}
   for(const b of menu.querySelectorAll('[data-rival]'))b.onclick=()=>void empezar(RIVALES.find(r=>r.id===b.dataset.rival))
   menu.querySelector('.solo').onclick=()=>void empezar(null)
   menu.querySelector('.duros').onclick=()=>{abrirMenu('tabla');void refrescarTabla()}
  }
  menu.querySelector('.salir').onclick=()=>{if(modo)parar();cerrarMenu()}
 }

 // --- El rival ---
 const cuerpos=new Map()
 let rival=null
 async function traer(r){
  if(!cuerpos.has(r.id)){
   const M=await modeloPersona(r.modelo),c=M.clone(M.scene),g=new T.Group()
   c.traverse(o=>{if(o.isMesh){o.castShadow=false;o.boundingSphere=new T.Sphere(new T.Vector3(0,.9,0),1.5)}})
   g.name=r.nombre;g.add(c);const cuerpo=cuerpoDe(T,c);if(!cuerpo)throw Error('Rival sin huesos')
   await mundo.renderer.compileAsync?.(g,camera,mundo.scene)
   cuerpos.set(r.id,{g,cuerpo});g.visible=false;cosas.grupo.add(g)
  }
  return cuerpos.get(r.id)
 }
 async function empezar(r){
  if(esperando)return
  const vez=turno;esperando=true
  let otro=null
  try{if(r)otro=await traer(r)}catch(e){console.warn('Rival de tejo',e);say(tr('No llegó el rival. Intenta otra vez'));return}finally{esperando=false}
  // Mientras llegaba pudieron salirse de la cancha o cerrar el menú.
  if(vez!==turno||!sistema?.adentro||!panel)return
  // La apuesta se paga al empezar: quien se sale, la pierde.
  if(r?.apuesta&&!bolsa.pagar(r.apuesta)){pintar();return}
  cerrarMenu();if(!modo)fov0=camera.fov
  if(rival)rival.g.visible=false
  const revancha=P&&contrario===r;contrario=r;rival=otro
  // El primer partido lo abre el jugador; en la revancha se turnan.
  abre=revancha?1-abre:0;P=r?nuevoPartido(meta,abre):null
  if(!P){boleta=puestos.tomar();tiros=[];resultado=envio=null}
  quien=P?P.turno:0;jugadas=[0,null];cobro='';amenaza=-9;fiesta=0
  modo='apunta';n=puntos=0;x=z=0;reloj=0;balanceo=-1;tiro=null;mirada=0
  cosas.lisa();cosas.despejar();reponer();cosas.tejo.visible=false
  document.body.classList.add('jugandoTejo');caja.hidden=false
  if(rival)rival.g.visible=true
  Object.assign(quien?alla:aqui,{x:0,z:0,a:0});Object.assign(quien?aqui:alla,{x:ESPERA.x,z:ESPERA.z,a:0})
  jugador.retratar(camara);turnar()
 }
 // Empieza el turno de quien ya está en la línea.
 function turnar(){
  modo=quien?'rival':'apunta';reloj=0;balanceo=-1;rapido=false;gesto=null
  if(quien){gesto=gestoRival(contrario,++semilla);propio?.soltar();propio=null}
  barra.hidden=!!quien;boton.hidden=!tactil||!!quien;guiar()
  anunciar('');marcar()
 }
 // La línea de ayuda. Mientras dura el aviso de retirarse, se queda el aviso.
 function guiar(){
  if(vivo-amenaza<4)return
  ayuda.hidden=!(modo==='rival'||modo==='apunta'&&n<3)
  ayuda.textContent=quien?tr('Le toca a {nombre}',{nombre:contrario.nombre})+' · '+(tactil?tr('toca para acelerar'):segun(tr('clic para acelerar'),tr('RT para acelerar'))):tactil?tr('Arrastra el dedo para apuntar.'):segun(tr('Mueve el ratón para apuntar.'),tr('Mueve la palanca derecha para apuntar.'))
 }
 function pasarA(q){if(!P||q===quien){quien=q;turnar();return}modo='cambio';reloj=0;quien=q;barra.hidden=boton.hidden=true;guiar();cosas.marca.visible=cosas.punto.visible=false;anunciar('');marcar()}
 function acabar(){
  const gana=P.ganador===0;modo='final';reloj=0
  if(gana){
   const premio=contrario.apuesta?contrario.apuesta*2:marcas.premio?0:contrario.premio
   if(!contrario.apuesta)marcas.premio=true
   if(premio){bolsa.sumar(premio);ruidos.compra?.();cobro=tr('Te llevas {plata}',{plata:pesos(premio)})}
   marcas.victorias[contrario.id]=(marcas.victorias[contrario.id]||0)+1;marcas.racha++;marcas.mejorRacha=max(marcas.mejorRacha,marcas.racha);publico?.celebrar(1.5)
  }else{marcas.racha=0;if(contrario.apuesta)cobro=tr('Perdiste {plata}',{plata:pesos(contrario.apuesta)})}
  guardar();anunciar('');caja.hidden=ayuda.hidden=barra.hidden=boton.hidden=true;cosas.marca.visible=cosas.punto.visible=cosas.tejo.visible=false
  panel='final';menu.classList.add('fin');pintar();menu.hidden=false;liberar?.()
 }
 function cerrarSerie(){
  modo='final';reloj=0;anunciar('');caja.hidden=ayuda.hidden=barra.hidden=boton.hidden=true;cosas.marca.visible=cosas.punto.visible=cosas.tejo.visible=false
  panel='serie';menu.classList.add('fin');pintar();menu.hidden=false;liberar?.();void puestos.preparar()
  if(ultima&&boleta&&puestos.publicado)void publicar()
 }
 // E a mitad de partido: la primera vez avisa lo que se pierde.
 function retirarse(){
  if(P&&P.ganador===null&&vivo-amenaza>4){
   amenaza=vivo;ayuda.hidden=false;const b=tactil?tr('Toca otra vez para salir'):tr('Oprime otra vez para salir')
   ayuda.textContent=(contrario.apuesta?tr('Si te sales pierdes {plata}',{plata:pesos(contrario.apuesta)}):tr('Si te sales pierdes el partido'))+' · '+b;return
  }
  if(P&&P.ganador===null){marcas.racha=0;guardar()}
  parar();cerrarMenu()
 }
 function parar(){
  if(!modo)return
  modo=null;P=null;quien=0;if(rival)rival.g.visible=false;fiesta=0;balanceo=-1;document.body.classList.remove('jugandoTejo');caja.hidden=ayuda.hidden=boton.hidden=barra.hidden=true;propio?.soltar();propio=null
  cosas.marca.visible=cosas.punto.visible=cosas.tejo.visible=false
  camera.fov=fov0;camera.updateProjectionMatrix();jugador.retratar(null)
 }
 function reponer(){mechas=[true,true,true,true];cosas.reponer()}
 function marcar(){
  if(!P){marcador.innerHTML=tr('Tiro {i} de {n}',{i:min(n+1,TIROS),n:TIROS})+' · <b>'+tr('{n} puntos',{n:puntos})+'</b>'+(mejor?' · '+tr('Tu mejor serie: {n}',{n:mejor}):'');return}
  const de=(q,nombre)=>(quien===q?'<i>▸</i> ':'')+nombre+' <b>'+P.puntos[q]+'</b>'
  marcador.innerHTML=de(0,tr('Tú'))+' · '+de(1,contrario.nombre)+' <span>· '+tr('a {n}',{n:P.meta})+'</span>'
 }
 function anunciar(texto,fina=false,abajo=''){rotulo.textContent=texto;rotulo.classList.toggle('fina',fina);rotulo.classList.toggle('ya',!!texto);nota.textContent=abajo}

 // --- El lanzamiento ---
 function tomar(){if(modo==='apunta'&&balanceo<0)balanceo=0;else if(modo==='queda'&&reloj>.5)pedido=true;if(quien&&modo!=='apunta')rapido=true}
 function soltar(){
  if(modo!=='apunta'||balanceo<0)return
  const e=destiempo(balanceo),firme=temblor(balanceo)
  if(e===null){balanceo=-1;nota.textContent=tr('Muy pronto: espera a que la raya llegue a lo verde');return}
  const [ax,az]=puntería()
  if(!P)tiros.push([ax,az,e,firme])
  tiro=lanzar({x:ax,z:az,tiempo:e,pulso:firme,semilla:!P&&boleta?boleta.semilla+n+1:++semilla},mechas);tiro.e=e
  medir(JUSTO+e,abs(e)<BIEN?tr('¡Justo!'):e<0?tr('Muy temprano'):tr('Muy tarde'),abs(e)<BIEN)
  volar()
 }
 function volar(){
  impacto=tiro.eventos[0]?.paso*PASO||1.6
  modo='vuelo';t=siguiente=0;balanceo=-1;guiar();anunciar('');cosas.marca.visible=cosas.punto.visible=false
  ruidos.tejo?.('lanza')
 }
 // El pulso mueve el punto de mira; con cada vaivén de más, peor.
 const punta=[0,0]
 function puntería(){
  const k=.011*temblor(max(0,balanceo)),s=vivo
  punta[0]=x+k*(sin(s*1.9)+.6*sin(s*4.3+1));punta[1]=z+k*(sin(s*1.5+2)+.6*sin(s*3.7))
  return punta
 }
 let vivo=0
 function mover(dx,dy,dedo){
  if(!modo)return false
  if(modo==='apunta'){const k=dedo?.0022:.00085;x=max(-.42,min(.42,x+dx*k));z=max(-.42,min(.42,z-dy*k))}
  return true
 }
 function evento(e){
  const fuerte=e.tipo==='mecha'
  if(fuerte){
   cosas.quitar(e.cual);cosas.reventar(e.x,e.y,e.z,1);ruidos.tejo?.('mecha');sacudon=1;if(!quien)globalThis.navigator?.vibrate?.(tactil?[50,30,90]:0)
  }else{
   ruidos.tejo?.(e.tipo==='hueco'?'aro':e.tipo)
   if(e.tipo==='greda'){cosas.reventar(e.x,e.y,e.z,0);const R=tiro.recorrido,i=R.length-3;cosas.hundir(e.x,e.z,R[i],R[i+2])}
   sacudon=max(sacudon,.18)
  }
 }
 function terminar(){
  modo='queda';reloj=0;barra.hidden=true;if(tiro.jugada)publico?.celebrar(tiro.jugada==='mecha'?1:1.5);pedido=false;mechas=tiro.mechas.slice();puntos+=tiro.puntos;n++
  const e=tiro.e,cm=tiro.distancia===null?0:round(tiro.distancia*100)
  const pulso=abs(e)<BIEN?tr('La soltaste en el punto'):e<0?tr('La soltaste temprano'):tr('La soltaste tarde')
  const jugada=tiro.jugada?tr(TITULO[tiro.jugada])+' +'+tiro.puntos:tiro.invalido==='tablero'?tr('Pegó en el tablero'):tiro.distancia===null?tr('Se fue por fuera'):cm<1?tr('Pegada al bocín'):tr('A {n} cm del bocín',{n:cm})
  if(tiro.jugada&&!quien){
   if(tiro.jugada==='moñona'){marcas.monas++;guardar()}
   if(tiro.puntos>jugadas[0])jugadas=[tiro.puntos,tiro.jugada]
  }
  if(P){
   const r=anotar(P,tiro),mano=!r.cerrada?'':r.punto===0?tr('La mano es tuya: +1'):r.punto===1?tr('Mano para {nombre}: +1',{nombre:contrario.nombre}):''
   cierra=r.cerrada;anunciar(jugada,!tiro.jugada,[quien?contrario.nombre:pulso,mano].filter(Boolean).join(' · '));marcar();return
  }
  anunciar(jugada,!tiro.jugada,pulso)
  if(n>=TIROS){
   marca=puntos>mejor;ultima=puntos
   if(marca){mejor=marcas.mejor=puntos;guardar()}
   nota.textContent=pulso+' · '+(marca?tr('Serie de {n} puntos: tu mejor marca',{n:puntos}):tr('Serie de {n} puntos',{n:puntos}))
  }
  marcar()
 }
 let cierra=false
 function otro(){
  cosas.clavar(cosas.tejo);cosas.tejo.visible=false
  if(P){
   if(P.ganador!==null){acabar();return}
   // Mano nueva: se recogen los tejos y se ponen las cuatro mechas.
   if(cierra){cosas.despejar();reponer()}
   pasarA(P.turno);return
  }
  // Solo: las mechas se reponen cuando queda una.
  if(n>=TIROS){cerrarSerie();return}
  if(reponerEnSerie(mechas)!==mechas)reponer()
  turnar()
 }

 // --- Cámara ---
 function camara(cam){
  const g=interior.g.position,ancho=min(1,cam.aspect/1.3),k=mirada
  // Atrás y a la derecha, para ver el brazo que lanza y la caja a la vez; en el vuelo se acerca a la caja por un lado, para no taparla con el jugador.
  local(mezcla(.52+.7*ancho,.62,k),mezcla(1.78,1.42,k),mezcla(-3.6,BLANCO-2.35,k),ojo)
  local(0,mezcla(-.8,.3,k),BLANCO,mira)
  if(sacudon>.01&&!QUIETA){ojo.x+=sin(vivo*71)*.016*sacudon;ojo.y+=sin(vivo*83+1)*.016*sacudon}
  cam.position.copy(ojo).add(g);mira.add(g);cam.lookAt(mira)
  cam.position.y-=altura(cam.position.x,cam.position.z)
  const fov=mezcla(28+26*(1-ancho),34,suave(k))
  if(cam.fov!==fov){cam.fov=fov;cam.updateProjectionMatrix()}
 }
 let propio=null
 // Pone en postura a quien tiene la línea y deja en mano el punto de su mano derecha.
 function posar(dt){
  let c=rival?.cuerpo
  if(!quien){if(jugador.figura&&propio?.figura!==jugador.figura)propio=cuerpoDe(T,jugador.figura);c=propio}
  if(!c)return
  c.lanzar(dt,balanceo>=0?brazoEn(balanceo):modo==='vuelo'?-1.75*(1-suave((t-.25)/.8)):0,balanceo>=0,vivo,modo==='queda'?.35:1)
  c.mano(mano);cosas.grupo.worldToLocal(mano);brazo=c.brazo
 }
 function ubicar(){
  if(!rival?.g.visible)return
  local(alla.x,0,alla.z,rival.g.position);rival.g.rotation.y=PI-alla.a
 }
 // Se turnan la línea: cada uno camina por su lado para no chocar.
 function caminar(){
  const k=min(1,reloj/CAMINATA),s=suave(k)
  for(const q of [0,1]){
   const o=q?alla:aqui,llega=q===quien,f=llega?1-s:s,lado=llega?-.75:.55,X=ESPERA.x*f,Z=ESPERA.z*f+lado*sin(PI*f)
   const dx=X-o.x,dz=Z-o.z;if(hypot(dx,dz)>1e-4)o.a=atan2(dx,dz)
   o.x=X;o.z=Z;if(k>=1)o.a=0
  }
  if(!propio&&jugador.figura)propio=cuerpoDe(T,jugador.figura)
  propio?.andar(reloj*9.5);rival?.cuerpo.andar(reloj*9.5+1)
  if(k>=1){propio?.soltar();propio=null;turnar()}
 }
 function actualizar(dt){
  if(!sistema)return
  sistema.actualizar(dt)
  if(!sistema.adentro){if(modo)parar();return}
  vivo+=dt;cosas.actualizar(dt);publico?.atender(modo==='vuelo'||balanceo>=0);publico?.actualizar(dt);sacudon*=exp(-dt*6)
  // El fogonazo alumbra todo el galpón.
  if(cosas.destello)interior.lista.uniformes.dia.value.y+=cosas.destello*2.6
  if(!modo)return
  // Mientras tira el rival se puede acelerar.
  if(quien&&rapido)dt*=3
  reloj+=dt
  if(amenaza>0&&vivo-amenaza>=4){amenaza=-9;guiar()}
  if(modo==='cambio')caminar()
  local(aqui.x,0,aqui.z,ojo);Object.assign(p,{x:interior.g.position.x+ojo.x,z:interior.g.position.z+ojo.z,a:aqui.a,pitch:0,v:0})
  ubicar()
  if(rival&&!quien&&modo!=='cambio'&&modo!=='final')rival.cuerpo.esperar(vivo,0,modo==='vuelo'?0:.25)
  if(modo==='cambio'||modo==='final'){
   mirada*=exp(-dt*7)
   if(modo==='final'){
    // Celebra quien ganó.
    fiesta+=((reloj<5?1:0)-fiesta)*(1-exp(-dt*5));const gana=P?P.ganador===0:ultima>0
    if(!propio&&jugador.figura)propio=cuerpoDe(T,jugador.figura)
    propio?.esperar(vivo,gana?fiesta:0,-.2);if(P)rival.cuerpo.esperar(vivo+1,gana?0:fiesta,.3)
   }
   return
  }
  const T0=cosas.tejo
  if(modo==='rival'){
   mirada*=exp(-dt*7);if(mirada<.002)mirada=0
   if(reloj>ALISTA)balanceo=reloj-ALISTA
   posar(dt);T0.visible=true;T0.position.set(mano.x,mano.y-.07,mano.z);T0.rotation.set(-brazo,0,0)
   if(balanceo>=JUSTO+gesto.tiempo){tiro=lanzar(gesto,mechas);tiro.e=gesto.tiempo;volar()}
   return
  }
  if(modo==='apunta'){
   mirada*=exp(-dt*7);if(mirada<.002)mirada=0
   if(balanceo>=0)balanceo+=dt
   posar(dt)
   T0.visible=true;T0.position.set(mano.x,mano.y-.07,mano.z);T0.rotation.set(-brazo,0,0)
   const [ax,az]=puntería(),Z=BLANCO+az
   local(ax,greda(max(BLANCO-.5,min(BLANCO+.5,Z)))+.03,Z,cosas.punto.position);cosas.punto.visible=true
   cosas.marca.position.copy(cosas.punto.position);cosas.marca.visible=true;cosas.marca.scale.setScalar(.1)
   if(balanceo>=0){const f=balanceo%VAIVEN,ya=abs(f-JUSTO)<BIEN;medir(f,tr('Suelta en lo verde'),ya);cosas.marca.material.color.setHex(ya?0x7dffa0:0xffffff)}
   else{medir(0,tactil?tr('Mantén el botón'):segun(tr('Mantén clic o Espacio'),tr('Mantén RT')));cosas.marca.material.color.setHex(0xffffff)}
   return
  }
  if(modo==='vuelo'){
   // Cámara lenta al final, solo si va a pasar algo.
   const lenta=tiro.jugada&&!QUIETA&&t>impacto-.17&&t<impacto+.05
   t+=dt*(lenta?.2:1);posar(dt)
   en(tiro,t,q);local(q[0],q[1],q[2],T0.position)
   // Sale de la mano de verdad: la diferencia con el recorrido se borra en el primer trecho.
   if(t<=dt*1.01||siguiente===-1){sale[0]=mano.x-T0.position.x;sale[1]=mano.y-.07-T0.position.y;sale[2]=mano.z-T0.position.z}
   const k=1-suave(t/.35);T0.position.x+=sale[0]*k;T0.position.y+=sale[1]*k;T0.position.z+=sale[2]*k
   const aire=min(t,impacto);ang.set(-.35+.5*(aire/impacto)+.09*sin(aire*17),0,.08*cos(aire*17));giro.setFromEuler(ang);vira.setFromAxisAngle(Y,aire*9);T0.quaternion.copy(giro).multiply(vira)
   mirada=suave((t-.12)/(impacto*.86))
   while(siguiente<tiro.eventos.length&&t>=tiro.eventos[siguiente].paso*PASO)evento(tiro.eventos[siguiente++])
   if(t>=impacto){
    // Clavado: la nariz entra en la greda. En el bocín queda parado.
    const fin=suave((t-impacto)/.07),dentro=tiro.jugada==='embocinada'||tiro.jugada==='moñona'
    ang.set(mezcla(.15,dentro?-.75:tiro.distancia===null?0:-.16,fin),0,mezcla(0,.12*sin(semilla),fin));giro.setFromEuler(ang);T0.quaternion.copy(giro).multiply(vira)
   }
   if(t>=(tiro.pasos-1)*PASO+.05)terminar()
   return
  }
  posar(dt)
  // Tras una jugada la cámara vuelve a la línea y se ve celebrar a la gente.
  if(tiro.jugada&&reloj>1&&!QUIETA)mirada*=exp(-dt*5)
  if(reloj>(!P&&n>=TIROS?4.5:tiro.jugada?3.4:P&&cierra?2.4:1.9)||pedido)otro()
 }

 // --- Entradas ---
 view.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'){if(quien||modo==='queda')tomar()}else if(e.button===0)tomar()})
 addEventListener('pointerup',e=>{if(e.pointerType==='mouse'&&e.button===0)soltar()})
 addEventListener('keydown',e=>{if(e.code==='Space'&&modo&&!e.repeat)tomar()})
 addEventListener('keyup',e=>{if(e.code==='Space')soltar()})
 addEventListener('blur',()=>{if(modo==='apunta')balanceo=-1})
 boton.onpointerdown=e=>{e.preventDefault();seguirDedo(boton,e.pointerId,boton.onlostpointercapture);boton.classList.add('held');tomar()}
 boton.onlostpointercapture=()=>{boton.classList.remove('held');soltar()}
 let hundido=false
 return {
  entrar,salir,mover,actualizar,
  // Mando: el gatillo derecho toma impulso y al soltarlo lanza.
  gatillo(si){if(!modo)return false;if(si!==hundido){hundido=si;si?tomar():soltar()}return true},
  usar(){
   if(cambiando)return true
   if(!sistema?.adentro)return false
   if(panel){if(modo)parar();cerrarMenu();return true}
   if(modo){retirarse();return true}
   const q=sistema.cercano()
   if(q?.id==='lanzar')abrirMenu()
   else if(q?.id==='puerta')void salir()
   return true
  },
  etiqueta(){if(!sistema?.adentro)return null;if(panel)return null;if(modo)return P?tr('Retirarse'):tr('Dejar de lanzar');const q=sistema.cercano();return q?tr(q.etiqueta):null},
  cancelar(){if(cambiando){turno++;cambiando=false;void fundir(0)}else turno++;if(P&&P.ganador===null){marcas.racha=0;guardar()}parar();cerrarMenu()},
  get adentro(){return !!sistema?.adentro},
  get ocupado(){return !!modo||cambiando||!!panel},
  // Con el menú abierto el ratón queda libre.
  get menu(){return !!panel},
  get lugar(){return tr(cancha.nombre)+' · '+cancha.piso},
  // Para las pruebas.
  get estado(){return {modo,quien,panel,P,marcas,n,puntos,personas:publico?.cuantas,balanceo,mechas,tiro,x,z}}
 }
}
// En la carrera 24, frente a la cancha.
export const CALLE={x:-644,z:1640,a:0}
