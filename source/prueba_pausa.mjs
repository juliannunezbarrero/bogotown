// node source/prueba_pausa.mjs
// El menú de pausa con los nodos reales de index.html en una página de mentira: qué letrero y qué renglón quedan escogidos,
// qué hace cada tecla, qué dice cada tabla y que ninguna acción deje el juego detenido.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const leer=f=>readFileSync(new URL('../dist/'+f,import.meta.url),'utf8')
const pagina=leer('index.html'),juego=leer('juego.js')

// ---- Lo justo del DOM para recorrer ese trozo de la página ----
const doc={activeElement:null},ventana={}
class Nodo{
 hijos=[];padre=null;attrs={};texto='';oyentes={};style={};scrollTop=0;_checked=false
 constructor(tag){this.tag=tag}
 get id(){return this.attrs.id??''}
 get className(){return this.attrs.class??''} set className(v){this.attrs.class=v}
 get classList(){const lista=()=>this.className.split(/\s+/).filter(Boolean),pon=l=>{this.attrs.class=l.join(' ')}
  return {contains:c=>lista().includes(c),add:c=>{if(!lista().includes(c))pon([...lista(),c])},remove:c=>pon(lista().filter(q=>q!==c)),
   toggle:(c,v=!lista().includes(c))=>v?this.classList.add(c):this.classList.remove(c)}}
 getAttribute(k){return this.attrs[k]??null}
 setAttribute(k,v){this.attrs[k]=String(v)}
 get hidden(){return 'hidden' in this.attrs} set hidden(v){if(v)this.attrs.hidden='';else delete this.attrs.hidden}
 get open(){return 'open' in this.attrs} set open(v){if(v)this.attrs.open='';else delete this.attrs.open}
 set tabIndex(v){this.attrs.tabindex=String(v)} get tabIndex(){return Number(this.attrs.tabindex??0)}
 get dataset(){return Object.fromEntries(Object.entries(this.attrs).filter(([k])=>k.startsWith('data-')).map(([k,v])=>[k.slice(5),v]))}
 get type(){return this.attrs.type} get name(){return this.attrs.name}
 get value(){return this.attrs.value} set value(v){this.attrs.value=String(v)}
 get valueAsNumber(){return Number(this.attrs.value)} set valueAsNumber(v){this.attrs.value=String(v)}
 get min(){return this.attrs.min} get max(){return this.attrs.max} get step(){return this.attrs.step}
 get checked(){return this._checked}
 set checked(v){if(v)for(const r of raiz.todos().filter(r=>r.name&&r.name===this.name))r._checked=false;this._checked=v}
 get textContent(){return this.texto+this.hijos.map(h=>h.textContent).join('')}
 set textContent(v){this.hijos=[];this.texto=String(v)}
 todos(){return this.hijos.flatMap(h=>[h,...h.todos()])}
 cumple(s){
  const [,tag,resto]=/^([a-z0-9]*)(.*)$/.exec(s.trim())
  if(tag&&tag!==this.tag)return false
  const partes=resto.match(/#[\w-]+|\.[\w-]+|\[[^\]]+\]|:checked/g)??[]
  assert.equal(partes.join(''),resto,'selector sin apoyo en la prueba: '+s)
  return partes.every(q=>{
   if(q[0]==='#')return this.id===q.slice(1)
   if(q[0]==='.')return this.classList.contains(q.slice(1))
   if(q===':checked')return this.checked
   const [k,v]=q.slice(1,-1).split('=');return v===undefined?k in this.attrs:this.attrs[k]===v.replace(/"/g,'')
  })
 }
 matches(s){return s.split(',').some(q=>this.cumple(q))}
 querySelectorAll(s){return this.todos().filter(n=>n.matches(s))}
 querySelector(s){return this.querySelectorAll(s)[0]??null}
 closest(s){return this.matches(s)?this:this.padre?.closest(s)??null}
 contains(n){for(;n;n=n.padre)if(n===this)return true;return false}
 addEventListener(t,f){(this.oyentes[t]??=[]).push(f)}
 dispatchEvent(e){return emitir(this,e.type,{},e.bubbles)}
 scrollIntoView(){}
 focus(){assert.ok(visible(this),'foco en algo escondido: '+this.tag+'#'+this.id);doc.activeElement=this;emitir(this,'focusin')}
 click(){
  if(this.type==='radio'&&!this.checked){this.checked=true;emitir(this,'change')}
  if(this.tag==='summary'){const d=this.padre;d.open=!d.open;emitir(d,'toggle',{},false)}
  emitir(this,'click')
 }
}
const visible=n=>{for(;n;n=n.padre)if(n.hidden)return false;return true}
function emitir(n,type,datos={},sube=true){
 const e={type,target:n,preventDefault(){this.defaultPrevented=true},stopPropagation(){this.parado=true},...datos}
 for(let q=n;q;q=sube?q.padre:null){q['on'+type]?.(e);for(const f of q.oyentes[type]??[])f(e);if(e.parado)break}
 return e
}
function armar(html){
 const base=new Nodo('body');let en=base
 for(const [,cierra,tag,attrs,vacia,texto] of html.matchAll(/<(\/?)([a-z][a-z0-9]*)((?:\s+[\w-]+(?:="[^"]*")?)*)\s*(\/?)>|([^<]+)/gi)){
  if(texto!==undefined){if(texto.trim()){const t=new Nodo('#');t.texto=texto.trim();t.padre=en;en.hijos.push(t)}continue}
  if(cierra){assert.equal(en.tag,tag,'etiqueta mal cerrada');en=en.padre;continue}
  const n=new Nodo(tag);n.padre=en;en.hijos.push(n)
  for(const [,k,v] of attrs.matchAll(/([\w-]+)(?:="([^"]*)")?/g))n.attrs[k]=v??''
  if(!vacia&&!['input','img','br','hr'].includes(tag))en=n
 }
 assert.equal(en,base,'quedó una etiqueta abierta');return base
}
const raiz=armar(pagina.slice(pagina.indexOf('<div id="help"'),pagina.indexOf('<div id="loading"')))
const id=k=>{const n=raiz.todos().find(n=>n.id===k);assert.ok(n,'falta #'+k+' en index.html');return n}
Object.assign(doc,{getElementById:id,querySelectorAll:s=>raiz.querySelectorAll(s),querySelector:s=>raiz.querySelector(s),body:raiz})
globalThis.document=doc
globalThis.matchMedia=()=>({matches:false})
globalThis.localStorage={getItem:()=>null,setItem(){}}
globalThis.addEventListener=(t,f,captura)=>{(ventana[t]??=[]).push(f);if(t==='keydown')assert.ok(captura,'va antes que el chat de la sala, que también oye Enter')}
const {menu}=await import('../dist/menu.js')
const {arsenal}=await import('../dist/arsenal.js')

// ---- El juego alrededor ----
const hechos=[],anota=k=>(...q)=>{hechos.push([k,...q])}
const ayuda=id('help'),estado={vida:87.4,sonido:true,volante:false}
let encargo=null,turno=null,sala=null
const libres=[['Primer paseo','Don Hernando',5000,40],['Domicilio: almuerzo','Doña Gloria',12000,310],['Contra el reloj','Valentina',15000,1240],['Vuelta al norte','Catalina',30000,2000]]
 .map(([titulo,nombre,pago,dist],i)=>({titulo,nombre,pago,dist,x:i*10,z:-i}))
const mapa={marca:null,abrir:anota('mapa'),marcar:anota('marcar'),quitar(){hechos.push(['quitar']);mapa.marca=null}}
const pausa=menu({
 pausar(){hechos.push(['pausar']);ayuda.hidden=!ayuda.hidden;if(!ayuda.hidden)pausa.abrir()},
 estado:()=>estado,audio(){hechos.push(['audio']);estado.sonido=!estado.sonido},say:anota('say'),mapa,
 mision:{cartel:()=>encargo,get libres(){return 10},lista:()=>encargo?[]:libres,cancelar:anota('cancelar')},
 camello:{get activo(){return !!turno},cartel:()=>turno,alternar:anota('alternar')},
 red:{get sala(){return sala},abrir:anota('sala')}})
id('close').onclick=()=>{hechos.push(['pausar']);ayuda.hidden=true}
id('reset').onclick=anota('reset')
// Lo que hace juego.js con la hora y con las opciones de gráficos.
let horas=0;id('hora').oninput=()=>{horas++;id('horaTexto').textContent=id('hora').value}
for(const r of raiz.querySelectorAll('[type=radio]'))r.onchange=()=>hechos.push([r.name,r.value])
for(const n of ['calidad','ahorro'])raiz.querySelectorAll('[name='+n+']')[0].checked=true

const abrir=()=>{ayuda.hidden=false;pausa.abrir();hechos.length=0}
const tecla=(code,datos={})=>{const n=doc.activeElement&&visible(doc.activeElement)?doc.activeElement:raiz,e={type:'keydown',code,key:code,target:n,preventDefault(){this.evitada=true},stopPropagation(){this.parada=true},...datos};for(const f of ventana.keydown)f(e);return e}
const letreros=raiz.querySelectorAll('[role=tab]'),puesto=()=>{const q=letreros.filter(s=>s.getAttribute('aria-selected')==='true');assert.equal(q.length,1);return q[0].textContent}
const tablas=raiz.querySelectorAll('[role=tabpanel]'),tabla=()=>{const q=tablas.filter(t=>!t.hidden);assert.equal(q.length,1,'una sola tabla a la vista');return q[0]}
const elegido=()=>{const q=raiz.querySelectorAll('.elegida');assert.equal(q.length,1,'un solo renglón escogido');assert.ok(visible(q[0])&&tabla().contains(q[0]));return q[0]}
const renglones=()=>tabla().querySelectorAll('.renglon').filter(visible),dice=()=>renglones().map(r=>r.textContent)
const ir=nombre=>{for(let i=0;i<5&&puesto()!==nombre;i++)tecla('KeyE');assert.equal(puesto(),nombre)}
const pulsar=k=>{hechos.length=0;const n=typeof k==='string'?id(k):k;assert.ok(visible(n),'no se ve '+n.id);n.click();return hechos.map(h=>h[0])}

// Abrir: siempre en Jugar, con Continuar escogido y con el foco, y los datos de la partida al día.
arsenal.sumar(12500);abrir()
assert.equal(letreros.length,5);assert.equal(tablas.length,5);assert.equal(puesto(),'Jugar')
assert.equal(doc.activeElement,id('close'));assert.equal(elegido(),id('close'))
assert.equal(id('menuPlata').textContent,'$12.500');assert.equal(id('menuVida').textContent,'Vida 87')
assert.equal(id('menuLibres').textContent,'10encargos')
for(const s of letreros){const t=id(s.getAttribute('aria-controls'));assert.equal(t.getAttribute('aria-labelledby'),s.id)}

// Q y E dan la vuelta; cada letrero empieza en su primer renglón.
const vistos=[];for(let i=0;i<5;i++){vistos.push(puesto());assert.equal(elegido(),renglones()[0]);assert.ok(elegido().contains(doc.activeElement));assert.ok(tecla('KeyE').evitada)}
assert.deepEqual(vistos,['Jugar','Mapa','Trabajos','En línea','Ajustes']);assert.equal(puesto(),'Jugar')
tecla('KeyQ');assert.equal(puesto(),'Ajustes');assert.deepEqual(letreros.map(s=>s.tabIndex),[-1,-1,-1,-1,0])
tecla('KeyE',{repeat:true});assert.equal(puesto(),'Ajustes','dejar la tecla hundida no los pasa todos')
letreros[1].click();assert.equal(puesto(),'Mapa');abrir();assert.equal(puesto(),'Jugar')

// Arriba y abajo recorren los renglones y dan la vuelta, sin tocar el valor de ninguno.
const total=renglones().length;assert.equal(total,4)
for(let i=1;i<=total;i++){assert.ok(tecla('ArrowDown').evitada);assert.equal(elegido(),renglones()[i%total]);assert.ok(elegido().contains(doc.activeElement))}
tecla('ArrowUp');assert.equal(elegido(),id('reset'));assert.equal(horas,0)
// Con el foco en un letrero, abajo entra a la tabla y a los lados cambia de letrero.
letreros[0].focus();tecla('ArrowDown');assert.equal(elegido(),id('reset'));letreros[0].focus();tecla('ArrowRight');assert.equal(puesto(),'Mapa');assert.equal(doc.activeElement,letreros[1])
abrir()

// La hora: media hora por toque, avisa como si se arrastrara y la medianoche no es un tope.
tecla('ArrowDown');assert.equal(doc.activeElement,id('hora'))
tecla('ArrowRight');assert.equal(id('hora').valueAsNumber,16.5);assert.equal(horas,1)
tecla('ArrowLeft');tecla('ArrowLeft');assert.equal(id('hora').valueAsNumber,15.5)
id('hora').value=23.5;tecla('ArrowRight');assert.equal(id('hora').valueAsNumber,0);tecla('ArrowLeft');assert.equal(id('hora').valueAsNumber,23.5)
{const [menos,mas]=elegido().querySelectorAll('.paso');mas.click();assert.equal(id('hora').valueAsNumber,0);menos.click();assert.equal(id('hora').valueAsNumber,23.5);assert.equal(doc.activeElement,id('hora'))}

// El idioma recarga la página: las flechas sólo pasan el foco, nunca lo cambian solas.
tecla('ArrowDown');const fichas=elegido().querySelectorAll('[data-idioma]');assert.equal(fichas.length,2)
for(const b of fichas)b.onclick=anota('idioma')
hechos.length=0;assert.equal(doc.activeElement,fichas[0]);tecla('ArrowRight');assert.equal(doc.activeElement,fichas[1]);tecla('ArrowRight');assert.equal(doc.activeElement,fichas[0]);assert.deepEqual(hechos,[])

// Ajustes: la opción puesta cambia de verdad, la nota sigue en su sitio y lo que no aplica al equipo no aparece.
abrir();ir('Ajustes');const calidad=()=>raiz.querySelectorAll('[name=calidad]').find(r=>r.checked).value
assert.equal(doc.activeElement,raiz.querySelectorAll('[name=calidad]')[0]);hechos.length=0
tecla('ArrowRight');assert.equal(calidad(),'fluida');assert.deepEqual(hechos,[['calidad','fluida']]);assert.equal(doc.activeElement.value,'fluida')
tecla('ArrowLeft');tecla('ArrowLeft');assert.equal(calidad(),'alta')
for(const v of ['fluida','equilibrada']){const l=raiz.querySelectorAll('[name=calidad]').find(r=>r.value===v).padre;l.padre.hijos=l.padre.hijos.filter(q=>q!==l)}
tecla('ArrowRight');assert.equal(calidad(),'auto');tecla('ArrowRight');assert.equal(calidad(),'alta')
for(const n of ['calidad','ahorro'])assert.ok(raiz.querySelectorAll('[name='+n+']')[0].closest('fieldset').querySelector('small'))
assert.ok(id('graficos').contains(raiz.querySelectorAll('[name=ahorro]')[0]))
const sonido=id('menuSonido');assert.match(sonido.textContent,/Encendido$/)
assert.deepEqual(pulsar(sonido),['audio']);assert.match(sonido.textContent,/Apagado$/);assert.equal(sonido.getAttribute('aria-pressed'),'false')
sonido.focus();tecla('ArrowRight');assert.match(sonido.textContent,/Encendido$/)

// Mapa: quitar la marca sólo si hay, y se queda en el menú.
abrir();ir('Mapa');assert.equal(renglones().length,1);assert.deepEqual(pulsar('menuMapa'),['pausar','mapa']);assert.ok(ayuda.hidden)
mapa.marca=['Unilago','',0,0];abrir();ir('Mapa');assert.equal(renglones().length,2);assert.match(dice()[1],/Unilago/)
assert.deepEqual(pulsar('menuMarca'),['quitar']);assert.ok(!ayuda.hidden);assert.equal(renglones().length,1);assert.equal(elegido(),id('menuMapa'));assert.equal(doc.activeElement,id('menuMapa'))

// Trabajos a pie: el mapa y los tres encargos más cercanos. Escoger uno lo marca y vuelve al juego.
abrir();ir('Trabajos')
assert.deepEqual(dice(),['Ver en el mapa','Primer paseo$5.00040 m','Domicilio: almuerzo$12.000310 m','Contra el reloj$15.0001,2 km'])
pulsar(renglones()[2]);assert.deepEqual(hechos[0],['pausar']);assert.deepEqual(hechos[1],['marcar',['Doña Gloria','Domicilio: almuerzo',10,-1]]);assert.equal(hechos[2][0],'say');assert.match(hechos[2][1],/Doña Gloria/)
abrir();ir('Trabajos');assert.deepEqual(pulsar('menuPuntos'),['pausar','mapa'])
// Al volante se puede empezar turno.
estado.volante=true;abrir();ir('Trabajos');assert.equal(dice()[0],'Camellar');assert.equal(renglones().length,4)
assert.deepEqual(pulsar('menuCamellar'),['pausar','alternar']);estado.volante=false
// Con encargo o con turno, seguir va primero y dejarlo después.
encargo={grande:'Torre de la 90',nota:'Domicilio: almuerzo',x:0,z:-640,dist:640,segundos:84,pago:12000}
abrir();ir('Trabajos');assert.deepEqual(dice(),['Seguir','Cancelar encargo'])
assert.equal(id('menuEncargo').textContent,'Torre de la 90Domicilio: almuerzo · 640 m · Tiempo 1:24 · Paga $12.000')
assert.deepEqual(pulsar('menuSeguir'),['pausar']);abrir();ir('Trabajos');assert.deepEqual(pulsar('menuDejar'),['pausar','cancelar'])
encargo={grande:'Consigue un carro',nota:'Contra el reloj',segundos:null,pago:15000}
abrir();assert.equal(id('menuEncargo').textContent,'Consigue un carroContra el reloj · Paga $15.000');encargo=null
turno={grande:'Recoge al pasajero',nota:'Taxista',x:0,z:-300,dist:300,segundos:null,ganado:7500}
abrir();ir('Trabajos');assert.deepEqual(dice(),['Seguir','Terminar turno'])
assert.equal(id('menuEncargo').textContent,'Recoge al pasajeroTaxista · 300 m · Turno $7.500')
assert.deepEqual(pulsar('menuDejar'),['pausar','alternar']);turno=null
abrir();ir('Trabajos');assert.ok(id('menuEncargo').hidden)

// En línea.
abrir();ir('En línea');assert.deepEqual(dice(),['Entrar a una sala']);assert.deepEqual(pulsar('menuSala'),['pausar','sala'])
sala={nombre:'parche',personas:3};abrir();ir('En línea');assert.deepEqual(dice(),['Mi sala']);assert.equal(id('menuRed').textContent,'Sala parche · 3 personas')
sala={nombre:'parche',personas:1};abrir();assert.equal(id('menuRed').textContent,'Sala parche · Todavía no hay nadie más');sala=null

// El ratón escoge el renglón por el que pasa. El dedo no, y tampoco mientras se arrastra la hora.
abrir();const pasar=(n,datos)=>emitir(n,'pointermove',{pointerType:'mouse',buttons:0,...datos})
pasar(id('reset'));assert.equal(elegido(),id('reset'));assert.equal(doc.activeElement,id('reset'))
pasar(id('hora'),{buttons:1});assert.equal(elegido(),id('reset'));pasar(id('hora'),{pointerType:'touch'});assert.equal(elegido(),id('reset'))
pasar(id('horaTexto'));assert.equal(doc.activeElement,id('hora'))

// Enter no llega al chat de la sala, que también lo oye, pero sigue activando el botón. Esc y P son de juego.js.
for(const k of ['Enter','NumpadEnter','Space']){const e=tecla(k);assert.ok(e.parada,k);assert.ok(!e.evitada,k)}
for(const k of ['Escape','KeyP','Tab']){const e=tecla(k);assert.ok(!e.parada&&!e.evitada,k)}
for(const m of ['metaKey','ctrlKey','altKey']){const e=tecla('KeyE',{[m]:true});assert.ok(!e.evitada);assert.equal(puesto(),'Jugar')}
// Si el foco se perdió con un clic en lo negro, la siguiente tecla lo devuelve al renglón escogido.
doc.activeElement=raiz;tecla('Enter');assert.equal(doc.activeElement,id('hora'))
ayuda.hidden=true;{const e=tecla('KeyE');assert.ok(!e.evitada&&!e.parada);assert.equal(puesto(),'Jugar')}

// La página: la hoja, lo que quitó este menú y cómo lo abre juego.js.
assert.match(pagina,/<link rel="stylesheet" href="hud\.css"><link rel="stylesheet" href="menu\.css">/)
const cabeza=pagina.slice(0,pagina.indexOf('<body'))
for(const s of ['#panel summary','.wide','#alPie','.opciones','#panel .marca','#close kbd'])assert.ok(!cabeza.includes(s),'sobra '+s+' en index.html')
assert.match(cabeza,/\.idiomas button/,'la pantalla de carga conserva los suyos')
const pause=juego.slice(juego.indexOf('function pause()'),juego.indexOf("$('#menu').onclick"))
assert.match(pause,/if\(paused\)menuPausa\.abrir\(\)/);assert.ok(!pause.includes('details'))
const hoja=leer('menu.css');for(const [,k] of hoja.matchAll(/#([a-zA-Z][\w-]*)/g))if(!/^[0-9a-f]{3,8}$/i.test(k)&&!['hud','cargando'].includes(k))id(k)
console.log('Cinco letreros, renglones, hora, opciones, trabajos, sala, teclas y ratón del menú de pausa.')
