// «Vida bogotana»: llegar a un barrio, surtir, vender tinto en una esquina y hacer cuentas. Se trae al entrar desde
// la pausa. Las reglas están en rebusqueLogica.js; aquí van las personas, el puesto, el reloj y los paneles.
// La caja es propia y se guarda aparte: el modo no toca la plata, las armas ni los encargos del juego.
import {BARRIOS,TIPOS,INSUMOS,PRECIOS,nueva,leer,comprar,precioInsumo,tic,atender,cerrar,siguiente,clima,arriendo,enPuesto,puestoDe} from './rebusqueLogica.js'
import {sueloDePie} from './personajes.js'
import {solidoSuelto} from './espacio.js'
import {pesos} from './arsenal.js'
import {tr,idioma,region} from './idioma.js'
if(idioma==='en')Object.assign((await import('./ingles.js')).default,(await import('./rebusqueTextos.js')).default)

const CLAVE='bogotown.rebusque'
const {sin,cos,hypot,atan2,floor,max,round,PI}=Math
const CLIENTES=['mujer05','hombre12','mujer11','oficina05','hombre04','mujer14','hombre20','mujer68']
const PROVEEDORES={centro:'mujer04',chapinero:'hombre03',kennedy:'mujer07',bolivar:'hombre05'}
const AMARILLO=0xffdb61
const nombreDe=k=>k==='cafe'?tr('Café'):k==='vasos'?tr('Vasos'):k==='agua'?tr('Agua'):tr('Pan')
const pedidoDe=k=>k==='tinto'?tr('un tinto'):k==='pan'?tr('tinto con pan'):tr('un agua')
const tipoDe=k=>k==='paradero'?tr('Paradero: se llena de madrugada y la gente cuida el peso.'):k==='oficinas'?tr('Oficinas: flujo parejo todo el día y pagan bien.'):tr('Parque: en la tarde no cabe un alma.')
const climaDe=k=>k==='frio'?tr('Frío: hoy manda el tinto.'):k==='sol'?tr('Sol picante: van a pedir agua.'):tr('Lluvia: menos gente en la calle y mucho tinto.')
const clientelaDe=c=>c<.85?tr('poca'):c<1.1?tr('normal'):c<1.35?tr('buena'):tr('fiel')
const horaDe=h=>{const m=floor(h*6)%6*10;return tr(h<12?'{h} a. m.':'{h} p. m.',{h:(floor(h)%12||12)+':'+String(m).padStart(2,'0')})}
const gracias=()=>[tr('Uy, quedó como para resucitar.'),tr('Gracias, sumercé. Mañana vuelvo.'),tr('Con este frío, usted me salvó la vida.'),tr('Qué tinto tan bueno, no le cuente a la competencia.'),tr('Vuelvo apenas salga del trancón, o sea el jueves.')]

export function rebusque({T,scene,p,altura,say,hud,gente,soltar,ir,libre}){
 const $=s=>document.querySelector(s)
 const probar=new URLSearchParams(location.search).has('pruebas')
 let e=null,activo=false,previo=null,vuelta=0,antes=0,acumulado=0,pintado=0,hora=-1,turno=0,vistas=0

 const estilo=document.createElement('style')
 estilo.textContent=`#rebusque{right:max(22px,env(safe-area-inset-right));top:calc(var(--top) + 64px);width:min(292px,calc(100vw - 24px));pointer-events:auto;
  background:#152021ed;border:1px solid #ffffff2e;border-radius:18px;padding:11px 14px 12px;box-shadow:0 4px 16px #0006;font-size:14px;line-height:1.35;text-align:left;font-variant-numeric:tabular-nums}
  #rebusque header{display:flex;justify-content:space-between;gap:8px;font-weight:700}#rebusque .plata{color:var(--lime)}
  #rebusque .stock{display:flex;justify-content:space-between;gap:6px;margin:6px 0;font-size:12px;color:#c6d2cf}#rebusque .stock b{color:#fff}#rebusque .stock .cero b{color:#ff9d8a}
  #rebusque .que{min-height:38px;display:flex;align-items:center;gap:9px}#rebusque .que svg{flex:none;width:20px;height:20px;color:var(--lime)}
  #rebusque .barra{height:5px;border-radius:3px;background:#ffffff26;overflow:hidden;margin-top:5px}
  #rebusque .barra i{display:block;height:100%;background:#7fe29a;transform-origin:left;transition:transform .12s linear}
  #rebusque .barra i.afan{background:#ff9d8a}
  #rebusque footer{display:flex;gap:8px;margin-top:9px}
  #rebusque button,#rebusquePanel button{min-height:38px;padding:8px 14px;border-radius:20px;background:#33403e;color:#fff;font-weight:600;transition:transform .14s cubic-bezier(.23,1,.32,1)}
  #rebusque button{flex:1;font-size:13px}
  #rebusque button.ya,#rebusquePanel button.si{background:var(--lime);color:#172322}
  #rebusque button:active,#rebusquePanel button:not(:disabled):active{transform:scale(.97)}
  #rebusquePanel{box-sizing:border-box;width:min(460px,calc(100vw - 24px));max-height:min(88dvh,720px);overflow:auto;touch-action:pan-y;overscroll-behavior:contain;
   background:#152021fa;color:#fff;border:1px solid #ffffff2e;border-radius:22px;padding:22px;font-size:15px;line-height:1.45;font-variant-numeric:tabular-nums;
   opacity:1;transform:none;transition:opacity .2s cubic-bezier(.23,1,.32,1),transform .2s cubic-bezier(.23,1,.32,1)}
  @starting-style{#rebusquePanel[open]{opacity:0;transform:scale(.96)}}
  #rebusquePanel::backdrop{background:#0b141999}
  #rebusquePanel h2{margin:0 0 6px;font-size:22px;line-height:1.2;text-wrap:balance}#rebusquePanel p{margin:0 0 12px;color:#d5dedc;text-wrap:pretty}
  #rebusquePanel blockquote{margin:0 0 14px;padding:11px 14px;border-radius:14px;background:#ffffff12}
  #rebusquePanel .fila{display:grid;grid-template-columns:1fr auto;gap:12px;align-items:center;padding:9px 0;border-top:1px solid #ffffff1f}
  #rebusquePanel .fila small,#rebusquePanel label small{display:block;font-size:13px;color:#b9c6c3}
  #rebusquePanel button:disabled{background:#ffffff14;color:#ffffff80;cursor:default}
  #rebusquePanel .acciones{display:flex;flex-direction:column;gap:9px;margin-top:16px}#rebusquePanel .acciones button{min-height:46px}
  #rebusquePanel .acciones.fijas{position:sticky;bottom:-22px;margin:0 -22px -22px;padding:10px 22px 16px;background:#152021}
  #rebusquePanel fieldset{border:0;margin:0 0 14px;padding:0}#rebusquePanel legend{font-weight:700;margin-bottom:6px;padding:0}
  #rebusquePanel label{display:flex;gap:11px;align-items:flex-start;padding:9px 12px;margin-bottom:6px;border-radius:14px;border:1px solid #ffffff26;cursor:pointer}
  #rebusquePanel label:has(:checked){border-color:var(--lime);background:#ffdb611a}
  #rebusquePanel input{accent-color:var(--lime);width:18px;height:18px;margin:2px 0 0;flex:none}
  #rebusquePanel dl{display:grid;grid-template-columns:1fr auto;gap:6px 16px;margin:0 0 12px}#rebusquePanel dt{color:#d5dedc}#rebusquePanel dd{margin:0;text-align:right;font-weight:600}
  #rebusquePanel dl .total{border-top:1px solid #ffffff3d;padding-top:8px;font-weight:700;color:var(--lime)}
  #rebusque :focus-visible,#rebusquePanel :focus-visible{outline:3px solid var(--lime);outline-offset:2px}
  body.rebusque #mision:not(.activa),body.rebusque #plata,body.rebusque #abrirSala{display:none}
  .rebusque-voz{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
  @media(max-width:700px){body.rebusque #toast{top:calc(var(--top) + 350px)}#rebusque{left:12px;right:12px;width:auto;top:calc(var(--top) + 190px);padding:9px 12px;font-size:13px}#rebusque .stock{margin:3px 0}#rebusque footer{margin-top:6px}}
  @media(max-height:480px){#rebusque{top:calc(var(--top) + 52px);width:250px;padding:7px 10px}#rebusque .stock{display:none}#rebusquePanel{max-height:94dvh;padding:14px}}
  @media(prefers-reduced-motion:reduce){#rebusquePanel,#rebusque button,#rebusquePanel button{transition:opacity .2s}@starting-style{#rebusquePanel[open]{transform:none}}}`
 document.head.appendChild(estilo)

 // --- La tarjeta del día: siempre a la vista, sin tapar el juego ---
 const tarjeta=document.createElement('section')
 tarjeta.id='rebusque';tarjeta.hidden=true;tarjeta.setAttribute('aria-label',tr('Vida bogotana'))
 tarjeta.innerHTML=`<header><span class="cuando"></span><span class="plata"></span></header><div class="stock"></div>
  <div class="que"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21V4m-6 6 6-6 6 6"/></svg><div style="flex:1"><div class="texto"></div><div class="barra"><i></i></div></div></div>
  <footer><button type="button" class="puesto">${tr('Mi puesto')}</button><button type="button" class="ya cierre">${tr('Cerrar el día')}</button></footer><div class="rebusque-voz" role="status"></div>`
 for(const k of ['pointerdown','click'])tarjeta.addEventListener(k,ev=>ev.stopPropagation())
 hud.appendChild(tarjeta)
 const en=s=>tarjeta.querySelector(s)
 const cuando=en('.cuando'),plata=en('.plata'),stock=en('.stock'),texto=en('.texto'),flecha=en('svg'),barra=en('.barra'),nivel=en('.barra i'),botonCierre=en('.cierre'),voz=en('.rebusque-voz')
 en('.puesto').onclick=()=>verPuesto()
 botonCierre.onclick=()=>terminarDia()
 const poner=(n,v)=>{if(n.textContent!==v)n.textContent=v}

 // --- El panel: un <dialog>, que ya trae el foco atrapado y Escape ---
 const panel=document.createElement('dialog')
 panel.id='rebusquePanel';panel.hidden=true;panel.setAttribute('aria-labelledby','rebusqueTitulo')
 for(const k of ['pointerdown','click','keyup'])panel.addEventListener(k,ev=>ev.stopPropagation())
 let alCerrar=null
 panel.addEventListener('keydown',ev=>{ev.stopPropagation();if(ev.code==='KeyE'&&!ev.repeat){ev.preventDefault();cerrarPanel()}})
 panel.addEventListener('cancel',ev=>{ev.preventDefault();cerrarPanel()})
 document.body.appendChild(panel)
 function mostrar(html,despues=null){
  alCerrar=despues;panel.innerHTML=html;panel.hidden=false
  if(!panel.open){soltar();panel.showModal()}
  for(const b of panel.querySelectorAll('.salir'))b.onclick=cerrarPanel
  panel.querySelector('button.si,button,input')?.focus({preventScroll:true});panel.scrollTop=0
 }
 function ocultar(){alCerrar=null;if(panel.open)panel.close();panel.hidden=true}
 function cerrarPanel(){const f=alCerrar;ocultar();guardar();f?.();pintar()}
 const titulo=t=>`<h2 id="rebusqueTitulo">${t}</h2>`
 const listo=(t=tr('Listo'),clase='si')=>`<button type="button" class="salir ${clase}">${t}</button>`

 function guardar(){if(e)try{localStorage.setItem(CLAVE,JSON.stringify(e))}catch{}}
 const guardado=()=>{try{return leer(localStorage.getItem(CLAVE))}catch{return null}}
 addEventListener('pagehide',guardar)

 function menu(){
  const g=activo?e:guardado()
  mostrar(titulo(tr('Vida bogotana'))+`<p>${tr('Llegó de otra región con una maleta. Surta, venda tinto, pague el arriendo y vuelva a empezar mañana.')}</p>
   <div class="acciones">${g?`<button type="button" class="si" data-op="seguir">${tr('Seguir: día {n} en {barrio}',{n:g.dia,barrio:BARRIOS[g.barrio].nombre})}</button>`:''}
   ${activo?`<button type="button" data-op="puesto">${tr('Mi puesto')}</button><button type="button" data-op="salir">${tr('Salir del modo')}</button>`:''}
   <button type="button" class="${g?'':'si'}" data-op="empezar">${g?tr('Empezar de nuevo'):tr('Empezar')}</button>${listo(tr('Cerrar'),'')}</div>`)
  const boton=op=>panel.querySelector(`[data-op=${op}]`)
  const con=(op,f)=>{const b=boton(op);if(b)b.onclick=f}
  con('seguir',()=>entrar(g))
  con('puesto',verPuesto)
  con('salir',()=>{ocultar();salir()})
  // Con partida guardada, empezar de nuevo pide un segundo toque.
  con('empezar',ev=>{
   const b=ev.currentTarget
   if(g&&!b.dataset.seguro){b.dataset.seguro=1;b.textContent=tr('Sí, borrar el día {n} y empezar',{n:g.dia});return}
   entrar(nueva(crypto.getRandomValues(new Uint32Array(1))[0]),true)
  })
 }

 // --- Las personas y el puesto ---
 let proveedor=null,fila=[],mostrador=null,puesto=null,quitar=null,ocupaEn=-1
 const barrio=()=>BARRIOS[e.barrio]
 const esquina=()=>barrio().esquinas[e.esquina]
 function colocar(q,x,z,a){
  q.x=x;q.z=z;q.g.position.set(x,sueloDePie(altura,x,z),z);q.g.rotation.y=a
  Object.assign(q,{orientado:true,piso:null,intentos:0,espera:0})
 }
 function crearGente(){
  if(proveedor)return
  const persona=(nombre,modelo,extra)=>gente.crear({nombre,persona:modelo,x:0,z:0,a:0,color:AMARILLO,...extra})
  proveedor=persona(barrio().proveedor.nombre,PROVEEDORES[e.barrio],{activo:()=>activo,alHablar:()=>verSurtido()})
  fila=[0,1,2].map(i=>persona('cliente'+i,CLIENTES[i],{activo:()=>activo&&i<e.cola.length,alHablar:()=>servir()}))
  for(const c of fila)c.marca.scale.multiplyScalar(.55)
  // El puesto mismo atiende E cuando no hay fila: así E no cae en el carro parqueado al lado, que sería robarlo.
  mostrador=persona('puesto',null,{activo:()=>activo&&!e.cola.length&&enPuesto(e,p.x,p.z),alHablar:()=>e.hora<20?verPuesto():terminarDia()})
  mostrador.cargando=true;mostrador.marca.visible=false // sin persona ni rombo
  const lima=new T.MeshLambertMaterial({color:AMARILLO}),oscuro=new T.MeshLambertMaterial({color:0x33403e})
  const caja=new T.BoxGeometry(1,1,1),termo=new T.CylinderGeometry(.11,.11,.36,10)
  puesto=new T.Group()
  const pieza=(g,m,x,y,z,sx=1,sy=1,sz=1)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.scale.set(sx,sy,sz);puesto.add(o)}
  pieza(caja,oscuro,0,.52,0,.86,.62,.46);pieza(caja,lima,0,.87,0,.96,.07,.56)
  pieza(caja,oscuro,-.34,.11,0,.08,.22,.4);pieza(caja,oscuro,.34,.11,0,.08,.22,.4)
  pieza(termo,oscuro,-.24,1.08,0);pieza(termo,lima,.04,1.08,0);pieza(caja,oscuro,.3,.95,0,.22,.1,.3)
  puesto.userData.sinPiso=true;scene.add(puesto)
 }
 function montar(){
  crearGente()
  const b=barrio(),v=b.proveedor,q=esquina()
  proveedor.nombre=v.nombre;proveedor.persona=PROVEEDORES[e.barrio];proveedor.etiqueta=tr('Surtir donde {nombre}',{nombre:v.nombre})
  colocar(proveedor,v.x,v.z,PI-v.a)
  const sitio=puestoDe(q)
  fila.forEach((c,i)=>colocar(c,sitio.fila[i].x,sitio.fila[i].z,-q.a))
  const {x,z}=sitio.carro
  colocar(mostrador,x,z,0)
  puesto.position.set(x,sueloDePie(altura,x,z),z);puesto.rotation.y=-q.a;puesto.visible=true
  quitar?.();quitar=null;ocupaEn=e.esquina
 }
 // El puesto estorba como cualquier otro, pero nunca se arma encima de quien juega.
 function estorbar(){
  if(!quitar&&ocupaEn>=0&&hypot(p.x-puesto.position.x,p.z-puesto.position.z)>1.3)quitar=solidoSuelto(puesto.position.x,puesto.position.z,.9,.5,esquina().a)
 }

 // --- Entrar y salir ---
 const reloj=()=>$('#hora')
 function ponerHora(h){
  const c=reloj(),t=performance.now()
  c.value=h;c.oninput();c.onchange()
  if(probar)globalThis.__rebusqueHora={h,ms:performance.now()-t}
 }
 async function alBarrio(){
  const v=barrio().proveedor
  await ir(v.x+sin(v.a)*2.6,v.z-cos(v.a)*2.6,v.a+PI)
  return hypot(p.x-v.x,p.z-v.z)<30
 }
 async function entrar(partida,estrena=false){
  if(!activo&&!libre()){say(tr('Termina lo que estás haciendo y vuelve a intentarlo'));return}
  ocultar()
  const donde=activo?previo:{x:p.x,z:p.z,a:p.a,hora:Number(reloj().value)}
  const vieja=e
  e=partida;activo=false
  if(!await alBarrio()){e=vieja;activo=!!previo;say(tr('No se pudo llegar al barrio'))
   if(activo){antes=0;vuelta=requestAnimationFrame(cuadro)}
   return}
  previo=donde;activo=true;hora=-1;turno=0;vistas=0
  montar();guardar();tarjeta.hidden=false;document.body.classList.add('rebusque');pintar()
  cancelAnimationFrame(vuelta);antes=0;vuelta=requestAnimationFrame(cuadro)
  if(estrena)llegada();else if(e.fase==='cuentas')verCuentas()
 }
 async function salir(){
  if(!activo)return
  guardar();activo=false;cancelAnimationFrame(vuelta);ocultar()
  tarjeta.hidden=true;document.body.classList.remove('rebusque');puesto.visible=false;quitar?.();quitar=null;ocupaEn=-1
  const q=previo;previo=null
  ponerHora(q.hora)
  await ir(q.x,q.z,q.a)
  say(tr('Saliste de Vida bogotana. Todo quedó como lo dejaste.'))
 }

 function llegada(){
  mostrar(titulo(tr('Le tocó {barrio}',{barrio:barrio().nombre}))+`<p>${tr('Se bajó del bus con una maleta y {plata}. El cuarto se paga cada noche.',{plata:pesos(e.plata)})}</p>
   <blockquote><b>${barrio().proveedor.nombre}:</b> ${tr('Llegó de lejos, ¿no? Aquí el frío es gratis; el tinto se cobra. Surta antes de las 7 y párese donde pase la gente.')}</blockquote>
   <p>${climaDe(clima(e))}</p>
   <div class="acciones"><button type="button" class="si" data-op="surtir">${tr('Surtir')}</button>${listo(tr('Primero miro el barrio'),'')}</div>`)
  panel.querySelector('[data-op=surtir]').onclick=verSurtido
 }

 function verSurtido(){
  if(!activo||e.fase!=='dia')return
  const filas=Object.keys(INSUMOS).map(k=>`<div class="fila"><div><b>${nombreDe(k)}</b><small>${tr('Le quedan {n}',{n:e.inventario[k]})} · ${tr('paquete de {n}',{n:INSUMOS[k].paquete})}</small></div>
   <button type="button" data-k="${k}" aria-label="${tr('Comprar {cosa} por {precio}',{cosa:nombreDe(k),precio:pesos(precioInsumo(e,k))})}" ${e.plata<precioInsumo(e,k)&&!((k==='cafe'||k==='vasos')&&!e.inventario[k])?'disabled':''}>+ ${pesos(precioInsumo(e,k))}</button></div>`).join('')
  mostrar(titulo(tr('Surtir donde {nombre}',{nombre:barrio().proveedor.nombre}))+`<p>${climaDe(clima(e))} ${tr('El pan que sobre se pierde esta noche.')}</p>
   ${e.hora>=7?`<blockquote>${tr('Después de las 7 cobro reventa. A quien madruga le sale más barato.')}</blockquote>`:''}
   <p><b>${tr('Caja: {plata}',{plata:pesos(e.plata)})}</b>${e.deuda?' · '+tr('Debe {plata}',{plata:pesos(e.deuda)}):''}</p>${filas}
   <div class="acciones">${listo(tr('A vender'))}</div>`,null)
  for(const b of panel.querySelectorAll('[data-k]'))b.onclick=()=>{
   const k=b.dataset.k,r=comprar(e,k)
   if(!r)return
   if(r==='fiado')say(tr('Fiado: lo anota en el cuaderno'))
   guardar();pintar();verSurtido();panel.querySelector(`[data-k=${k}]:not(:disabled)`)?.focus()
  }
 }

 function verPuesto(){
  if(!activo||e.fase!=='dia')return
  const esquinas=barrio().esquinas.map((q,i)=>`<label><input type="radio" name="esquina" value="${i}" ${i===e.esquina?'checked':''}><span><b>${q.nombre}</b><small>${tipoDe(q.tipo)} ${tr('A {n} m.',{n:round(hypot(q.x-p.x,q.z-p.z))})}</small></span></label>`).join('')
  const precios=PRECIOS.map((q,i)=>`<label><input type="radio" name="precio" value="${i}" ${i===e.precio?'checked':''}><span><b>${i===0?tr('Suave'):i===1?tr('Justo'):tr('Alto')}</b><small>${tr('Tinto {a} · con pan {b} · agua {c}',{a:pesos(q.tinto),b:pesos(q.pan),c:pesos(q.agua)})}</small></span></label>`).join('')
  mostrar(titulo(tr('Mi puesto'))+`<p>${tr('Clientela: {c}. Pasarse de caro la espanta; atender rápido la trae.',{c:clientelaDe(e.clientela)})}</p>
   <fieldset><legend>${tr('Dónde me paro')}</legend>${esquinas}</fieldset><fieldset><legend>${tr('A cómo vendo')}</legend>${precios}</fieldset>
   <label><input type="checkbox" name="napa" ${e.napa?'checked':''}><span><b>${tr('Dar ñapa')}</b><small>${tr('Un pan de regalo con cada tinto: cuesta pan y trae clientela.')}</small></span></label>
   <div class="acciones fijas">${listo()}</div>`)
  panel.onchange=ev=>{
   const i=ev.target
   if(i.name==='precio')e.precio=+i.value
   if(i.name==='napa')e.napa=i.checked
   if(i.name==='esquina'&&+i.value!==e.esquina){e.esquina=+i.value;e.cola=[];montar()}
   guardar();pintar()
  }
 }

 function servir(){
  if(!activo||panel.open)return
  const r=atender(e)
  if(!r)return
  if(r.falta)say(tr('No hay con qué: se fue sin {cosa}',{cosa:pedidoDe(r.pide)}))
  else if(vistas++%4===0){const l=gracias();say(l[turno++%l.length])}
  else say('+'+pesos(r.venta))
  guardar();pintar()
 }

 function terminarDia(){
  if(!activo||e.hora<20)return
  cerrar(e);guardar();pintar();verCuentas()
 }
 function verCuentas(){
  const c=e.cuentas,ganancia=c.ingresos-c.compras
  const linea=(a,b,clase='')=>`<dt class="${clase}">${a}</dt><dd class="${clase}">${b}</dd>`
  mostrar(titulo(tr('Cuentas del día {n}',{n:c.dia}))+`<dl>${linea(tr('Atendidos'),c.ventas)}${linea(tr('Se fueron sin comprar'),c.perdidos)}${linea(tr('Vendido'),pesos(c.ingresos))}${linea(tr('Surtido'),'−'+pesos(c.compras))}${linea(tr('Arriendo y comida'),'−'+pesos(c.arriendo))}${c.deudaVieja?linea(tr('Deuda de antes, con interés'),'−'+pesos(c.deudaVieja+c.interes)):''}${c.panPerdido?linea(tr('Pan que sobró'),tr('{n} perdidos',{n:c.panPerdido})):''}${linea(tr('El día dejó'),(ganancia<c.arriendo?'−':'')+pesos(Math.abs(ganancia-c.arriendo)),'total')}${linea(tr('En la caja'),pesos(e.plata))}${linea(tr('Clientela'),clientelaDe(e.clientela))}</dl>
   <blockquote>${c.falto?tr('No alcanzó: queda debiendo {plata}. {nombre} dice que mañana es otro día, y que no se demore.',{plata:pesos(e.deuda),nombre:barrio().proveedor.nombre}):ganancia>c.arriendo?tr('¡Eso! Pagó todo y le sobró. La cuadra ya pregunta por su tinto.'):tr('Pagó, raspando. Mire a qué hora se llena cada esquina.')}</blockquote>
   <div class="acciones">${listo(tr('Dormir y madrugar'))}</div>`,()=>{siguiente(e);guardar();hora=-1;e.cola=[];alBarrio().then(()=>{if(activo)say(tr('Día {n}. {clima}',{n:e.dia,clima:climaDe(clima(e))}))})})
 }

 // --- El reloj ---
 const tapado=()=>panel.open||document.hidden||!$('#help').hidden||!$('#barrio').hidden||!$('#loading').hidden
 function cuadro(ahora){
  if(!activo)return
  vuelta=requestAnimationFrame(cuadro)
  const dt=antes?Math.min(1,(ahora-antes)/1000):0
  antes=ahora
  if(tapado()||e.fase!=='dia')return
  // Diez veces por segundo basta para el reloj y la fila, sin crear objetos en cada cuadro.
  acumulado+=dt
  if(acumulado<.1)return
  const paso=acumulado*(probar&&globalThis.__rebusqueRapido||1);acumulado=0
  const r=tic(e,paso,!p.seat&&enPuesto(e,p.x,p.z))
  if(r.idos)say(tr('Alguien se cansó de esperar'))
  // La hora del juego avanza de media en media: rehacer la luz en cada cuadro trancaría.
  const h=floor(e.hora*2)/2
  if(h!==hora){hora=h;ponerHora(h);guardar()}
  if(e.hora>=22)return terminarDia()
  estorbar()
  if(ahora-pintado>120){pintado=ahora;pintar()}
 }

 let dicho=''
 const metros=m=>m<1000?tr('{n} m',{n:round(m)}):tr('{n} km',{n:(m/1000).toLocaleString(region,{maximumFractionDigits:1})})
 function pintar(){
  if(!activo)return
  const q=esquina(),v=barrio().proveedor,pide=e.cola[0]
  const surte=e.hora<20&&(!e.inventario.cafe&&!e.inventario.agua||!e.inventario.vasos&&!e.inventario.agua)
  poner(cuando,tr('Día {n}',{n:e.dia})+' · '+horaDe(e.hora))
  poner(plata,pesos(e.plata))
  const chips=Object.keys(INSUMOS).map(k=>`<span class="${e.inventario[k]?'':'cero'}">${nombreDe(k)} <b>${e.inventario[k]}</b></span>`).join('')
  if(stock.dataset.v!==chips){stock.dataset.v=chips;stock.innerHTML=chips}
  const destino=surte?v:q,d=hypot(destino.x-p.x,destino.z-p.z),lejos=d>=6
  let dice,aviso=''
  if(e.hora>=20)dice=tr('Ya es hora de cerrar el día.')
  else if(surte)dice=lejos?tr('Surta donde {nombre}, a {m}',{nombre:v.nombre,m:metros(d)}):tr('Surta aquí antes de vender.')
  else if(lejos)dice=tr('Su puesto: {lugar}, a {m}',{lugar:q.nombre,m:metros(d)})
  else if(p.seat)dice=tr('Bájese para atender.')
  else if(pide){
   dice=tr('Piden {cosa}',{cosa:pedidoDe(pide.pide)})+(e.cola.length>1?' · '+tr('{n} más en la fila',{n:e.cola.length-1}):'')
   aviso=tr('Piden {cosa}',{cosa:pedidoDe(pide.pide)})
  }else dice=e.hora<7?tr('Antes de las 7 pasa poca gente.'):tr('Esperando a la clientela…')
  poner(texto,dice)
  flecha.style.display=lejos&&e.hora<20?'':'none'
  if(lejos)flecha.style.transform=`rotate(${atan2(destino.x-p.x,p.z-destino.z)-p.a-(p.aim||0)}rad)`
  const conBarra=!!pide&&!lejos&&!surte&&e.hora<20
  barra.hidden=!conBarra
  if(conBarra){const f=max(0,pide.espera/pide.paciencia);nivel.style.transform=`scaleX(${f})`;nivel.className=f<.35?'afan':''}
  botonCierre.hidden=e.hora<20
  if(aviso!==dicho){dicho=aviso;voz.textContent=aviso}
  const rotulo=pide?e.ocupado>0?tr('Sirviendo…'):tr('Atender: {cosa}',{cosa:pedidoDe(pide.pide)}):''
  mostrador.etiqueta=e.hora<20?tr('Mi puesto'):tr('Cerrar el día')
  fila.forEach((c,i)=>{
   c.etiqueta=rotulo
   const k=e.cola[i]
   if(k)c.marca.material.color.setHex(k.espera/k.paciencia<.35?0xff7a62:0x7fe29a)
  })
 }

 if(probar)globalThis.__rebusque={get jugador(){return {x:p.x,z:p.z}},get partida(){return e},get activo(){return activo},get fila(){return fila},get proveedor(){return proveedor},entrar,salir,servir,menu,ir}
 return {menu}
}
