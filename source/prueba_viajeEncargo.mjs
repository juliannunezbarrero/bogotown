// node source/prueba_viajeEncargo.mjs
// Viajar por el mapa con un encargo en curso pregunta antes. Corre el código real de mapa.js con una página de mentira.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {doble,glifo} from '../dist/leyendas.js'
const leer=f=>readFileSync(new URL('../dist/'+f,import.meta.url),'utf8')
const nada=()=>{},PREGUNTA='Si viajas, se cancela tu encargo'
const fuente=leer('mapa.js').replace(/^import .*$/gm,'').replace(/^export /gm,'')

function abrir({encargo=true,conMando=false}={}){
 const nodos=new Map(),todos=[],viajes=[],estado={encargo,foco:null}
 const lienzo=new Proxy({},{get:(o,k)=>k==='measureText'?()=>({width:10}):k in o?o[k]:nada})
 const crearEl=()=>{
  const clases=new Set(),hijos=[]
  const el={hidden:false,style:{setProperty:nada},dataset:{},hijos,clientWidth:400,clientHeight:400,scrollHeight:0,value:'',
   classList:{add:c=>clases.add(c),remove:c=>clases.delete(c),toggle:(c,v)=>v?clases.add(c):clases.delete(c),contains:c=>clases.has(c)},
   setAttribute:nada,append:(...h)=>hijos.push(...h),prepend:(...h)=>hijos.unshift(...h),before:nada,after:nada,replaceChildren(){hijos.length=0},
   addEventListener:nada,getContext:()=>lienzo,focus(){estado.foco=el},blur:nada,click(){el.onclick()},scrollIntoView:nada,querySelector:()=>null}
  todos.push(el);return el
 }
 const $=s=>nodos.get(s)??nodos.set(s,crearEl()).get(s)
 let tecla
 const mapa=new Function('$','document','window','ResizeObserver','requestAnimationFrame','devicePixelRatio','fetch','console','tr','doble','glifo','segun','tactil','horaLocal','lighting','distancia',
  fuente+'\nreturn mapa')($,{createElement:crearEl},{addEventListener:(t,f)=>{if(t==='keydown')tecla=f}},class{observe(){}},nada,1,()=>Promise.reject(Error('sin red')),{warn:nada},
  t=>t,doble,glifo,(a,b)=>conMando?b:a,false,12,nada,d=>Math.round(d)+' m')
 $('#barrio').hidden=true
 const api=mapa({x:0,z:0,a:0},nada,async(...q)=>{viajes.push(q)},[],undefined,undefined,()=>estado.encargo)
 const texto=el=>(el.innerHTML??el.textContent??'').replace(/<[^>]*>/g,'').trim()
 const ficha=todos.find(e=>e.className==='fichaAtlas'),duda=todos.find(e=>e.className==='duda')
 const boton=(t,en=ficha.hijos)=>en.find(b=>texto(b)===t)
 const m={estado,viajes,$,ficha,
  viajar:()=>boton('Viajar').onclick(),irIgual:()=>boton('Viajar',duda.hijos).onclick(),quedarme:()=>boton('Quedarme',duda.hijos).onclick(),
  suelto:t=>todos.find(b=>texto(b)===t),abierto:()=>!$('#barrio').hidden,elegir:i=>$('#paradas').hijos[i].onclick(),
  titulo:()=>texto(ficha.hijos[0].hijos[0]),
  // La ficha muestra la pregunta o los botones de siempre, nunca los dos.
  pregunta(){
   const si=!duda.hidden
   for(const t of ['Viajar','Marcar','×'])assert.equal(boton(t).hidden,si,t)
   if(!ficha.hidden)assert.equal(m.titulo()===PREGUNTA,si)
   return si
  },
  tecla:(code,mas)=>tecla({code,key:code,target:{},preventDefault:nada,stopImmediatePropagation:nada,...mas}),
  mando:c=>api.mando(.1,{lx:0,ly:0,rx:0,ry:0,zoom:0,dx:0,dy:0,escribir:nada,...c})}
 $('#loading').classList.add('visto');$('#mini').onclick();m.suelto('Foto de Chicó').onclick();m.elegir(0)
 assert.equal(m.titulo(),'Esquina de la 93')
 return m
}

// Sin encargo: directo, sin un toque de más.
for(const conMando of [false,true]){
 const m=abrir({encargo:false,conMando})
 if(conMando){m.mando({});m.mando({y:1})}else m.viajar()
 assert.equal(m.viajes.length,1);assert.equal(m.viajes[0][4],'Esquina de la 93');assert.equal(m.abierto(),false);assert.equal(m.pregunta(),false)
}
// Hasta que se entra la primera vez el mapa no abre: viajar en plena carga dejaba la ciudad sin terminar.
{
 const m=abrir({encargo:false}),carga=m.$('#loading');m.$('#mini').onclick();assert.equal(m.abierto(),false)
 carga.classList.contains=()=>false;m.$('#help').hidden=true;m.$('#mini').onclick();assert.equal(m.abierto(),false,'cargando');m.tecla('KeyG');assert.equal(m.abierto(),false,'cargando')
 carga.classList.contains=c=>c==='visto'
 // La G que se escribe en el chat, en un nombre o en una clave no abre el mapa.
 m.tecla('KeyG',{target:{closest:q=>/\binput\b/.test(q)?{}:null}});assert.equal(m.abierto(),false,'escribiendo')
 m.tecla('KeyG');assert.equal(m.abierto(),true)
}
{const m=abrir({encargo:false});m.suelto('Volver al inicio').onclick();assert.equal(m.viajes[0][4],'Balcony 93')}

// Con encargo: pregunta, con el foco en la opción segura.
{
 const m=abrir();m.viajar()
 assert.equal(m.pregunta(),true);assert.equal(m.viajes.length,0);assert.equal(m.abierto(),true)
 assert.match(m.estado.foco.innerHTML,/Quedarme/)
 // Quedarme: nada cambia y el destino sigue elegido.
 m.quedarme();assert.equal(m.pregunta(),false);assert.equal(m.titulo(),'Esquina de la 93');assert.equal(m.abierto(),true);assert.equal(m.viajes.length,0)
 // Escape con la pregunta también es quedarse; sin ella, cierra el mapa.
 m.viajar();m.tecla('Escape');assert.equal(m.pregunta(),false);assert.equal(m.abierto(),true)
 m.viajar();m.irIgual();m.irIgual()
 assert.equal(m.viajes.length,1,'viaja una sola vez');assert.equal(m.viajes[0][4],'Esquina de la 93');assert.equal(m.abierto(),false)
}

// Otro destino, soltar la selección, cambiar de vista o cerrar el mapa: la pregunta se va.
for(const [que,hacer,sigue] of [
 ['otro destino',m=>m.elegir(1),true],['tecla de otro destino',m=>m.tecla('Digit2',{key:'2'}),true],
 ['cambiar de vista',m=>m.suelto('Mapa').onclick(),true],['cerrar',m=>m.$('#cerrarMapa').onclick(),false],['tecla G',m=>{m.$('#help').hidden=true;m.tecla('KeyG')},false]
]){
 const m=abrir();m.viajar();assert.equal(m.pregunta(),true);hacer(m)
 assert.equal(m.pregunta(),false,que);assert.equal(m.abierto(),sigue,que);assert.equal(m.viajes.length,0,que)
 if(!sigue){m.$('#mini').onclick();assert.equal(m.pregunta(),false,que+' y abrir')}
}

// «Volver al inicio» también viaja: pregunta por ese destino, aunque ya se preguntara por otro.
{
 const m=abrir(),inicio=m.suelto('Volver al inicio')
 m.viajar();inicio.onclick();inicio.onclick()
 assert.equal(m.pregunta(),true);assert.equal(m.viajes.length,0)
 m.irIgual();assert.deepEqual(m.viajes.map(v=>v[4]),['Balcony 93'])
}

// Mando: Y pregunta, B se queda y A viaja; nada más responde mientras tanto.
{
 const m=abrir({conMando:true});m.mando({})
 assert.equal(m.mando({}),'fotoSel');m.mando({y:1});assert.equal(m.pregunta(),true)
 for(const c of [{y:1},{x:1},{dy:1},{rb:1}])assert.equal(m.mando(c),'duda')
 assert.equal(m.pregunta(),true);assert.equal(m.viajes.length,0)
 assert.equal(m.mando({b:1}),'fotoSel');assert.equal(m.pregunta(),false);assert.equal(m.abierto(),true)
 m.mando({y:1});m.mando({menu:1});assert.equal(m.abierto(),false);assert.equal(m.pregunta(),false);assert.equal(m.viajes.length,0)
 m.$('#mini').onclick();m.elegir(0);m.mando({});m.mando({y:1});m.mando({a:1})
 assert.equal(m.viajes.length,1);assert.equal(m.abierto(),false)
}

// En el juego: cuentan la misión y el turno, y sólo pregunta el mapa.
{
 const j=leer('juego.js'),i=j.indexOf('async function viajar(')
 assert.match(j,/const enEncargo=\(\)=>mision\.activa\|\|camello\.activo\n/)
 assert.match(j,/const navegacion=mapa\([\s\S]*?,enEncargo\)\n/)
 assert(!j.slice(i,j.indexOf('\n}\n',i)).includes('enEncargo'),'morir, la casa y los enlaces no preguntan')
 assert.match(leer('mando.js'),/cual==='duda'/)
}
console.log('Viajar con un encargo: pregunta, quedarse, viajar, cambiar, cerrar y mando')
