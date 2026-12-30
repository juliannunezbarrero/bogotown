// node source/prueba_armeriasMapa.mjs
// Las armerías salen al buscarlas en el mapa, de la más cercana a la más lejana, y se ven con su ícono.
// Corre el código real de mapa.js y armeria.js, con las vías de verdad y una página de mentira.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {doble,glifo} from '../dist/leyendas.js'
import {abreviar,rotular,reservar,distancia,colorMapa} from '../dist/cartografia.js'
import {interiorMapa} from '../dist/cobertura.js'
const leer=f=>readFileSync(new URL('../dist/'+f,import.meta.url))
const codigo=f=>leer(f).toString().replace(/^import .*$/gm,'').replace(/^export /gm,'')
const nada=()=>{},NOMBRES={es:'Armería',en:'Gun shop'}

async function abrir({idioma='es',x=0,z=0,encargo=false}={}){
 const nodos=new Map(),todos=[],pintadas=[],cuadros=[]
 const lienzo=new Proxy({},{get:(o,k)=>k==='measureText'?()=>({width:10}):k==='arc'?(...q)=>{if(q[2]===10)pintadas.push(q)}:k in o?o[k]:nada})
 const crearEl=()=>{
  const clases=new Set(),hijos=[]
  const el={hidden:false,style:{setProperty:nada},dataset:{},hijos,clientWidth:400,clientHeight:400,scrollHeight:0,value:'',
   classList:{add:c=>clases.add(c),remove:c=>clases.delete(c),toggle:(c,v)=>v?clases.add(c):clases.delete(c),contains:c=>clases.has(c)},
   setAttribute:nada,append:(...h)=>hijos.push(...h),prepend:(...h)=>hijos.unshift(...h),before:nada,after:nada,replaceChildren(){hijos.length=0},
   appendChild:h=>hijos.push(h),addEventListener:nada,getContext:()=>lienzo,focus:nada,blur:nada,scrollIntoView:nada,querySelector:()=>null}
  todos.push(el);return el
 }
 const $=s=>nodos.get(s)??nodos.set(s,crearEl()).get(s),documento={createElement:crearEl,head:crearEl()}
 const tr=(t,v)=>{const s=t==='Armería'?NOMBRES[idioma]:t;return v?s.replace(/\{(\w+)\}/g,(_,k)=>v[k]):s}
 const tienda=new Function('document','arsenal','tr',codigo('armeria.js')+'\nreturn armeria')(documento,{alCambiar:nada},tr)({hud:crearEl(),say:nada,gente:{crear:q=>q}})
 // Las vías pesan: el fondo y las zonas no cambian la búsqueda.
 const traer=async ruta=>{const d=JSON.parse(gunzipSync(leer(ruta.split('?')[0])));d[1]=[];return {ok:true,arrayBuffer:()=>d}}
 const ventana={addEventListener:nada}
 const deps={$,document:documento,window:ventana,ResizeObserver:class{observe(){}},requestAnimationFrame:f=>cuadros.push(f),devicePixelRatio:1,fetch:traer,
  tr,doble,glifo,segun:a=>a,tactil:false,horaLocal:12,lighting:nada,distancia,abreviar,rotular,reservar,colorMapa,interiorMapa,
  bloquesPintados:()=>[],lejana:()=>0,descomprimir:d=>d,seguirDedo:nada,Path2D:class{moveTo(){}lineTo(){}closePath(){}rect(){}}}
 const mapa=new Function(...Object.keys(deps),codigo('mapa.js')+'\nreturn mapa')(...Object.values(deps))
 const p={x,z,a:0},taller={x:x+300,z,nombre:'Taller',color:'#6af0ba'}
 $('#barrio').hidden=true
 const api=mapa(p,nada,nada,[],()=>encargo?[]:[...tienda.puntos(),taller])
 $('#loading').classList.add('visto');$('#mini').onclick()
 const caja=todos.find(e=>e.id==='buscarVia'),lista=$('#paradas')
 for(let i=0;i<2000&&!lista.hijos.some(h=>h.onclick);i++)await new Promise(r=>setTimeout(r,5))
 return {api,p,puntos:tienda.puntos(),
  buscar(q){caja.value=q;caja.oninput();return lista.hijos.filter(h=>h.onclick)},
  nombre:h=>h.hijos[1].textContent,
  marcar(){todos.find(e=>/Marcar|Quitar marca/.test(e.innerHTML??'')).onclick()},
  textoMarcar:()=>todos.find(e=>/Marcar|Quitar marca/.test(e.innerHTML??'')).innerHTML,
  reabrir(){$('#mini').onclick()},
  dibujar(){pintadas.length=0;for(const f of cuadros.splice(0))f();return pintadas.length}}
}

const m=await abrir({x:-7000,z:10900}),total=m.puntos.length
const salen=(q,h=m)=>h.buscar(q).filter(b=>h.nombre(b)===h.puntos[0].nombre)
assert.ok(total>=9)
for(const q of ['armería','armeria','ARMER','armas'])assert.equal(salen(q).length,total,q+': salen todas')
assert.equal(salen('mas').length,0,'un pedazo de la mitad de la palabra no las trae')
assert.equal(m.buscar('').filter(b=>m.nombre(b)==='Armería').length,0,'sin buscar, la lista sigue igual')
assert.equal(m.buscar('taller').filter(b=>m.nombre(b)==='Taller').length,0,'los demás locales no cambian')

// Al elegir y marcar cada una se llega a una vía junto al local, de la más cercana a la más lejana.
const orden=[...m.puntos].sort((a,b)=>Math.hypot(a.x-m.p.x,a.z-m.p.z)-Math.hypot(b.x-m.p.x,b.z-m.p.z))
for(let i=0;i<total;i++){
 salen('armería')[i].onclick();m.marcar()
 const [nombre,calle,x,z]=m.api.marca
 assert.equal(nombre,'Armería');assert.ok(calle,'dice en qué vía queda')
 assert.ok(Math.hypot(x-orden[i].x,z-orden[i].z)<60,'la número '+(i+1)+' queda junto a su local')
 m.reabrir()
}
// Al buscarla otra vez es la misma marca, y se puede quitar.
salen('armería')[total-1].onclick();assert.match(m.textoMarcar(),/Quitar marca/)
m.marcar();assert.equal(m.api.marca,null)

// El ícono es sólo de la armería: el taller sigue con su rombo.
m.buscar('')
assert.equal(m.dibujar(),1,'cerca de una armería se pinta un ícono')

// En inglés sirven los dos nombres. Con un encargo en curso el mapa no muestra locales y la búsqueda tampoco.
const en=await abrir({idioma:'en'})
for(const q of ['gun','armería'])assert.equal(salen(q,en).length,total,q)
const ocupado=await abrir({encargo:true})
assert.equal(ocupado.buscar('armería').filter(b=>ocupado.nombre(b)==='Armería').length,0)
console.log('armerías en el mapa:',total,'se encuentran, se marcan y tienen ícono')
