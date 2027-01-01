// Discotecas: tres salones a los que se entra por la puerta, con pista, barra y DJ.
//  - En la calle: una portada de neón sobre la fachada, el portero (E para entrar) y la música apagada por la pared.
//  - Adentro: bailar, pedir en la barra (devuelve vida) o pedirle otro tema al DJ.
// Se descargan con la ciudad ya abierta; el salón (interiorDiscoteca.js) y su gente, con la primera entrada.
// El salón vive encima de su puerta, como los de las casas: lo aloja casaInterior.js y nada de la calle lo alcanza.
// Los nombres son inventados. Para sumar otra: una línea aquí, su estilo en interiorDiscoteca.js y su clave en casaInterior.js.
import {puntoMini,reposo,sueloDePie} from './personajes.js'
import {modeloPersona} from './modelosPersonas.js'
import {arsenal,pesos} from './arsenal.js'
import {interiorCasa} from './casaInterior.js'
import {parlante,RITMOS} from './musicaDiscoteca.js'
import {SITIOS} from './discotecasSitios.js'
import {tr} from './idioma.js'
import {doble,glifo} from './leyendas.js'

const {sin,cos,hypot,atan2,min,max,abs,floor,PI}=Math
const VIOLETA=0xc86bff,TONO='#c86bff',VISTA=260,OIDO=42
const CARTA=[
 {id:'agua',nombre:'Agua fría',precio:4000,vida:10},
 {id:'limonada',nombre:'Limonada de coco',precio:12000,vida:30},
 {id:'empanadas',nombre:'Empanadas con ají',precio:9000,vida:35},
 {id:'ronda',nombre:'Ronda para toda la pista',precio:60000,vida:100}
]

// Portada: una sola malla y una sola lámina por discoteca. Cajas en metros: x a lo largo de la fachada, z hacia la calle.
function portada(T,s,neon){
 const {ancho:W,alto:H,fondo:F,luces:[a,b,c]}=s,l=document.createElement('canvas');l.width=1024;l.height=640
 const g=l.getContext('2d'),py=560/H,px=1024/W
 g.fillStyle='#0c0a11';g.fillRect(0,0,1024,640)
 for(let x=0;x<1024;x+=64){g.fillStyle=x%128?'#100d17':'#15111d';g.fillRect(x,0,62,560)}
 // Puerta encendida
 const ancho=1.9*px,alto=2.15*py,x0=512-ancho/2,y0=560-alto,q=g.createLinearGradient(0,y0,0,560);q.addColorStop(0,a);q.addColorStop(1,'#1a0a24');g.fillStyle=q;g.fillRect(x0,y0,ancho,alto)
 g.fillStyle='#07050b';g.fillRect(x0+ancho/2-3,y0,6,alto);for(const k of [-1,1]){g.fillStyle='#d8b56a';g.fillRect(512+k*18-4,560-alto*.55,8,alto*.18)}
 const marco=(x,y,w,h,color,n)=>{g.save();g.strokeStyle=color;g.shadowColor=color;g.lineWidth=n;g.shadowBlur=26;g.strokeRect(x,y,w,h);g.strokeRect(x,y,w,h);g.restore()}
 marco(x0-12,y0-12,ancho+24,alto+30,b,8);marco(18,18,988,560,c,8)
 neon(g,s.nombre,512,20+(y0-20)*.44,880,min(130,(y0-20)*.56),a)
 g.textAlign='center';g.fillStyle='#f6e9ff';g.font='700 25px Arial';g.fillText(s.lema,512,y0-32)
 for(const k of [-1,1]){const x=512+k*(ancho/2+(1024-ancho)/4-6);for(let i=0;i<7;i++){const h=40+150*abs(sin(i*1.7+k));g.fillStyle=[a,b,c][i%3];g.fillRect(x-84+i*25,520-h,15,h)}}
 // Muestras lisas para los costados, los postes y el cordón
 for(const [i,t] of ['#0c0a11','#c9a04e','#8c1631'].entries()){g.fillStyle=t;g.fillRect(i*100,590,100,50)}
 const map=new T.CanvasTexture(l);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 const p=[],uv=[],id=[]
 const cara=(P,t)=>{const n=p.length/3;P.forEach(v=>p.push(...v));uv.push(...t);id.push(n,n+1,n+2,n,n+2,n+3)}
 const liso=i=>{const u=(i*100+50)/1024,v=25/640;return [u,v,u,v,u,v,u,v]}
 const caja=(x0,y0,z0,x1,y1,z1,i,frente)=>{
  cara([[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]],frente??liso(i));cara([[x1,y0,z1],[x1,y0,z0],[x1,y1,z0],[x1,y1,z1]],liso(i))
  cara([[x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0]],liso(i));cara([[x0,y1,z1],[x1,y1,z1],[x1,y1,z0],[x0,y1,z0]],liso(i));cara([[x1,y0,z0],[x0,y0,z0],[x0,y1,z0],[x1,y1,z0]],liso(i))
 }
 // El zócalo baja 40 cm por si el andén cae.
 caja(-W/2,0,-.3,W/2,H,F,0,[0,80/640,1,80/640,1,1,0,1]);caja(-W/2,-.4,-.3,W/2,0,F-.005,0)
 for(const k of [-1,1]){const x=k*1.35;for(const z of [F+.25,F+1.45]){caja(x-.03,0,z-.03,x+.03,.95,z+.03,1);caja(x-.13,-.06,z-.13,x+.13,.03,z+.13,1)}
  for(let i=0;i<4;i++){const z=F+.25+i*.3,y=.8-[.02,.1,.1,.02][i];caja(x-.02,y-.03,z,x+.02,y+.03,z+.3,2)}}
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(p,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(id);geo.computeVertexNormals();geo.computeBoundingSphere();geo.computeBoundingBox()
 const m=new T.Mesh(geo,new T.MeshBasicMaterial({map}));m.name='Portada · '+s.nombre;m.userData.sinPiso=true
 return m
}

// mundo: lo mismo que reciben las casas. contexto(): AudioContext si el juego puede sonar.
export function discotecas({hud,say,gente,liberar,p,curar,vida,alPagar,contexto,movil,mundo}){
 const {T,scene,altura,camera,renderer,jugador,mats}=mundo
 const calma=!!globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches
 const estilo=document.createElement('style')
 estilo.textContent=`#barra{left:50%;top:50%;transform:translate(-50%,-50%);width:min(460px,94vw);max-height:84vh;overflow:auto;pointer-events:auto;
  background:#150a1eef;border:2px solid ${TONO};border-radius:18px;padding:16px 18px;box-shadow:0 8px 30px #000a;font-size:14px}
  #barra header{display:flex;justify-content:space-between;align-items:baseline;gap:10px;margin-bottom:8px}
  #barra h3{margin:0;font-size:18px;color:#ecd0ff}#barra .plata{font-weight:700;color:var(--lime)}
  #barra .fila{display:grid;grid-template-columns:1fr auto auto;gap:10px;align-items:center;padding:7px 0;border-top:1px solid #ffffff14}
  #barra .fila small{display:block;opacity:.7;font-size:12px}
  #barra button{padding:6px 13px;border-radius:16px;background:${TONO};color:#210533;font-weight:600;min-width:78px}
  #barra button:disabled{background:#ffffff1a;color:#fff9;cursor:default}
  #barra .salir{background:#ffffff26;color:#fff;min-width:0}
  #telon{position:fixed;inset:0;background:#07040b;opacity:0;pointer-events:none;transition:opacity .3s ease;z-index:30;display:grid;place-items:center;color:#ecd0ff;font:600 15px system-ui;letter-spacing:.04em}
  @media(max-width:710px){#barra{font-size:12px;padding:12px}}`
 document.head.appendChild(estilo)
 const caja=document.createElement('div');caja.id='barra';caja.hidden=true
 caja.addEventListener('pointerdown',e=>e.stopPropagation());caja.addEventListener('click',e=>e.stopPropagation());hud.appendChild(caja)
 const telon=document.createElement('div');telon.id='telon';document.body.appendChild(telon)
 const fundir=(v,texto='')=>{telon.textContent=texto;telon.style.opacity=v;return new Promise(r=>setTimeout(r,v?330:60))}

 const musica=parlante(contexto),sistema=interiorCasa({...mundo,p}),temas={}
 const sitios=SITIOS.map(s=>{
  const [nx,nz]=s.normal,frente=s.fondo,q={...s,g:null,armando:false,d:Infinity}
  // Puerta: donde se sale, en el andén y mirando a la calle. Portero: a un lado del cordón.
  q.puerta={x:s.x+nx*(frente+s.salida),z:s.z+nz*(frente+s.salida),a:atan2(nx,-nz)}
  q.portero=gente.crear({nombre:s.portero,modelo:2,persona:'oficina05',x:s.x+nx*(frente+.75)+nz*2.3,z:s.z+nz*(frente+.75)-nx*2.3,a:atan2(nx,nz),color:VIOLETA,
   etiqueta:tr('Entrar a {lugar}',{lugar:s.nombre}),alHablar(){entrar(q)}})
  return q
 })
 // dentro: la discoteca en la que se está. turno: sólo la última entrada o salida puede mover al jugador.
 let dentro=null,cambiando=false,turno=0,bailando=false,giro=0,bx=0,bz=0,reloj=0,brazos=null,kit=null,cerca=null
 const meneo={x:0,y:0,ry:0},shows=new Map()
 async function terminar(t){if(t!==turno)return;await fundir(0);if(t===turno)cambiando=false}
 function cancelar(){cerrar();parar();if(!cambiando)return;turno++;cambiando=false;fundir(0)}
 async function entrar(q){
  const no=mundo.puede?.()
  if(no){say(no);return}
  if(cambiando||dentro||p.seat)return
  const t=++turno;cambiando=true;liberar?.()
  try{
   await fundir(1,tr('Entrando a {lugar}…',{lugar:q.nombre}))
   if(t!==turno)return
   const c=await sistema.cargar(q.id)
   if(!shows.has(q.id)){
    kit??=await import('./interiorDiscoteca.js')
    const show=await kit.espectaculo({T,g:c.g,plano:c.plano,personas:{modeloPersona,reposo},movil,calma})
    shows.set(q.id,show);c.g.updateMatrixWorld(true)
    if(renderer?.extensions?.has('KHR_parallel_shader_compile'))await renderer.compileAsync(c.g,camera,scene)
   }
   if(t!==turno||p.seat)return
   const otro=mundo.puede?.();if(otro){say(otro);return}
   sistema.entrar(c);dentro=q
   say(q.nombre+' · '+tr('Baila, pide algo en la barra o habla con el DJ'))
  }catch(e){if(t===turno){console.warn('Discoteca',e);say(tr('No se pudo abrir la discoteca. Inténtalo otra vez.'))}}
  finally{await terminar(t)}
 }
 async function salir(){
  if(cambiando||!dentro)return
  const t=++turno,q=dentro;cambiando=true;cerrar();parar()
  try{
   await fundir(1)
   if(t!==turno||!sistema.adentro)return
   sistema.salir(q.puerta.x,q.puerta.z,q.puerta.a);dentro=null;say(tr(q.lugar))
  }finally{await terminar(t)}
 }
 // ---- Bailar: cámara alrededor del jugador y su figura al compás ----
 function bailar(){bailando=true;giro=0;bx=p.x;bz=p.z;brazos=null;jugador.retratar(camara)}
 function parar(){if(!bailando)return;bailando=false;jugador.retratar(null)}
 function camara(cam){
  const O=sistema.adentro?.sitio;if(!O)return
  const a=p.a+.5+giro*(calma?.08:.22),x=p.x+2.7*sin(a),z=p.z-2.7*cos(a),y=piso()
  cam.position.set(max(O.x+.3,min(O.x+sistema.adentro.ancho-.3,x)),y+1.75,max(O.z+.3,min(O.z+sistema.adentro.fondo-.3,z)))
  cam.lookAt(p.x,y+1.12,p.z);cam.position.y-=altura(cam.position.x,cam.position.z)
 }
 const piso=()=>mundo.piso.alojado?.y??altura(p.x,p.z)
 // ---- Barra ----
 function abrir(){pintar();caja.hidden=false;liberar?.()}
 function cerrar(){caja.hidden=true}
 function pintar(){
  const plata=arsenal.plata
  caja.innerHTML=`<header><h3>${tr('La barra')}</h3><span class="plata">${pesos(plata)}</span><button class="salir">${doble(tr('Cerrar (E)'),tr('Cerrar')+' '+glifo('B'))}</button></header>`+
   CARTA.map(q=>`<div class="fila"><div><b>${tr(q.nombre)}</b><small>${q.id==='ronda'?tr('Vida llena y la pista celebra'):tr('+{n} de vida',{n:q.vida})}</small></div><span>${pesos(q.precio)}</span><button data-pide="${q.id}" ${plata<q.precio?'disabled':''}>${tr('Pedir')}</button></div>`).join('')
  caja.querySelector('.salir').onclick=cerrar
  for(const b of caja.querySelectorAll('[data-pide]'))b.onclick=()=>pedir(CARTA.find(q=>q.id===b.dataset.pide))
 }
 function pedir(q){
  if(q.id!=='ronda'&&vida()>=100){say(tr('Estás lleno: no te cabe nada más'));return}
  if(!arsenal.pagar(q.precio))return pintar()
  curar(q.vida);alPagar?.()
  if(q.id==='ronda'){shows.get(dentro.id)?.animar(20);cerrar();say(tr('¡Ronda para todos! La pista celebra contigo'))}
  else{say(tr('{cosa} · +{n} de vida',{cosa:tr(q.nombre),n:q.vida}));pintar()}
 }
 arsenal.alCambiar(()=>{if(!caja.hidden)pintar()})
 // E adentro: siempre se queda con la tecla, como en las casas.
 function usar(){
  if(cambiando)return true
  if(!sistema.adentro)return false
  if(!caja.hidden){cerrar();return true}
  if(bailando){parar();return true}
  const q=sistema.cercano()
  if(q?.id==='puerta')salir()
  else if(q?.id==='bar')abrir()
  else if(q?.id==='pista')bailar()
  else if(q?.id==='dj'){temas[dentro.id]=((temas[dentro.id]??0)+1)%RITMOS[dentro.genero].temas.length;say(tr('El DJ cambió el tema'))}
  return true
 }
 function armar(q){
  if(q.armando)return
  q.armando=true
  import('./interiorDiscoteca.js').then(m=>{
   kit=m;q.g=portada(T,q,m.neon);q.g.position.set(q.x,sueloDePie(altura,q.x+q.normal[0]*(q.fondo+.6),q.z+q.normal[1]*(q.fondo+.6)),q.z);q.g.rotation.y=atan2(q.normal[0],q.normal[1]);scene.add(q.g)
  }).catch(e=>{q.armando=false;console.warn('Portada',e)})
 }
 function calle(){
  cerca=null
  for(const q of sitios){
   q.d=hypot(p.x-q.x,p.z-q.z)
   if(q.d<VISTA){if(!q.g)armar(q);else{q.g.visible=true
    // El relieve fino puede llegar después que la portada.
    q.g.position.y=sueloDePie(altura,q.x+q.normal[0]*(q.fondo+.6),q.z+q.normal[1]*(q.fondo+.6))}}
   else if(q.g)q.g.visible=false
   if(q.d<OIDO)cerca=q
  }
 }
 return {
  actualizar(dt){
   if((reloj-=dt)<=0){reloj=.4;calle()}
   sistema.actualizar(dt)
   // Un viaje, una caída o la R sacan al jugador sin pasar por la puerta.
   if(dentro&&!sistema.adentro&&!cambiando){dentro=null;cerrar();parar()}
   const q=dentro??cerca
   if(q){const k=dentro?.5:p.seat?.1:.24,d=dentro?0:hypot(p.x-q.x,p.z-q.z);musica.actualizar(q.genero,temas[q.id]??0,k*max(0,1-d/OIDO)**1.5,!!dentro)}
   else if(musica.suena)musica.actualizar('',0,0,false)
   if(!dentro)return
   giro+=dt
   const pulso=musica.pulso(dentro.genero)??giro*RITMOS[dentro.genero].pulso/60
   shows.get(dentro.id)?.actualizar(dt,pulso,.55+.75*(mats.noche?.value??0))
   if(!caja.hidden&&sistema.cercano()?.id!=='bar')cerrar()
   if(!bailando)return
   if(hypot(p.x-bx,p.z-bz)>.12){parar();return}
   const f=jugador.figura;if(!f)return
   if(!brazos?.length)brazos=kit.brazosDe(T,f)
   const b=pulso*(dentro.genero==='salsa'?.5:1);kit.menear(meneo,b,1.1)
   // accion.js devuelve la figura a su sitio en cada cuadro.
   f.rotation.y+=meneo.ry*1.4;f.position.x+=meneo.x*cos(p.a);f.position.z+=meneo.x*sin(p.a);f.position.y+=.05*abs(sin(b*PI))
   kit.mover(brazos,floor(pulso/16)%2?1:dentro.genero==='salsa'?2:0,b)
  },
  usar,cancelar,
  etiqueta(){
   if(!sistema.adentro)return null
   if(!caja.hidden)return tr('Cerrar')
   if(bailando)return tr('Dejar de bailar')
   const q=sistema.cercano();return q?tr(q.etiqueta):null
  },
  get adentro(){return !!sistema.adentro},
  get lugar(){return dentro?dentro.nombre:''},
  get ocupado(){return !caja.hidden||cambiando},
  get bailando(){return bailando},
  mini(map,p,scale){for(const q of sitios)if(q.d<600)puntoMini(map,p,q.portero.x,q.portero.z,scale,TONO)},
  puntos:()=>sitios.map(q=>({x:q.portero.x,z:q.portero.z,nombre:tr('Discoteca {nombre}',{nombre:q.nombre}),color:TONO})),
  // Para pruebas
  sitios,entrar,sistema
 }
}
