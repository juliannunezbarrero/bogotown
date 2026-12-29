// node source/prueba_menu.mjs
// Gráficos del menú: sin tocar nada queda lo de siempre, lo guardado antes sigue valiendo y cada opción pone lo que
// dice. Corre el trozo real de juego.js con una página de mentira. También, que lo de desarrollo no salga al jugador.
import assert from 'node:assert/strict'
import {copyFileSync,mkdtempSync,readFileSync,rmSync,writeFileSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {pathToFileURL} from 'node:url'
import {ESCALADOS,escaladoValido,calidadInicial,quiereReconstruccion,limiteAhorro} from '../dist/escala.js'
const leer=f=>readFileSync(new URL('../dist/'+f,import.meta.url),'utf8')
const juego=leer('juego.js'),pagina=leer('index.html')
const almacen=(datos={})=>{const m=new Map(Object.entries(datos));return {m,getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,String(v)),removeItem:k=>m.delete(k)}}

// Los pasos de cada equipo: computador, computador con poca memoria (con ?liviana=0) y celular, que también es el de 4 GB o menos.
globalThis.document={}
const pc=await import('../dist/nivelGrafico.js?pc')
Object.defineProperty(globalThis,'navigator',{configurable:true,value:{deviceMemory:4}})
const chico=await import('../dist/nivelGrafico.js?chico')
// telefono.js decide una sola vez, al abrirse: el celular va con su propia copia de los dos.
globalThis.matchMedia=()=>({matches:true})
const aparte=mkdtempSync(join(tmpdir(),'menu-'));writeFileSync(join(aparte,'package.json'),'{"type":"module"}')
for(const f of ['nivelGrafico.js','telefono.js'])copyFileSync(new URL('../dist/'+f,import.meta.url),join(aparte,f))
const celular=await import(pathToFileURL(join(aparte,'nivelGrafico.js')));rmSync(aparte,{recursive:true,force:true})
delete globalThis.document;delete globalThis.matchMedia
assert.deepEqual(pc.FIJAS,{fluida:4,equilibrada:2,alta:0})
assert.deepEqual(chico.FIJAS,{fluida:3,equilibrada:1,alta:0})
assert.deepEqual(celular.FIJAS,{})

const inicio=juego.indexOf('const marcha=ritmo('),fin=juego.indexOf('\nif(diagnostico)diagnostico.configuracion')
assert.ok(inicio>0&&fin>inicio,'no se reconoce el trozo de gráficos de juego.js')
const trozo=juego.slice(inicio,fin)
function abrir({nivel=pc,guardado={},mac=true,url='',bateria=true,admite=true,probar=false}={}){
 const localStorage=almacen(guardado),estado={vista:1,ahorro:false,fija:false,reconstruye:null,escala:null}
 const notas={calidad:{},escalado:{},ahorro:{},ciclovia:{}}
 let radios=['auto','fluida','equilibrada','alta'].map(v=>['calidad',v]).concat(['auto',...Object.keys(ESCALADOS)].map(v=>['escalado',v]),['auto','si','no'].map(v=>['ahorro',v]),['real','siempre','no'].map(v=>['ciclovia',v])).map(([name,value])=>{
  const r={name,value,checked:false,closest:()=>({querySelector:()=>notas[name]}),parentNode:{remove(){radios=radios.filter(q=>q!==r)}}};return r})
 const navigator={platform:mac?'MacIntel':'Win32',...bateria&&{getBattery:()=>Promise.resolve({charging:true,addEventListener(){}})}}
 new Function('ritmo','suavizado','sereno','opciones','localStorage','navigator','document','mobile','probar','larga','FIJAS','calidadGuardada','calidadInicial','quiereReconstruccion',
  'ESCALADOS','escaladoValido','limiteAhorro','fijarResolucion','ahorrarPixeles','adjust','contador','cargaInicial','say','tr','modoCiclovia','ciclo','claveCiclovia',trozo+'\nreturn marcha')(
  f=>nivel.ritmo(f,localStorage),{parte:v=>{estado.vista=v},permitirReconstruccion:v=>{estado.reconstruye=v},elegirEscala:v=>{estado.escala=v},invalidar(){},admiteReconstruccion:admite},{value:[0,0,0]},
  new URLSearchParams(url),localStorage,navigator,{querySelectorAll:s=>radios.filter(r=>s.includes('='+r.name)),
   querySelector:s=>({closest:()=>({remove(){radios=radios.filter(r=>!s.includes('='+r.name))}})})},nivel===celular,probar,false,nivel.FIJAS,nivel.calidadGuardada,
  calidadInicial,quiereReconstruccion,ESCALADOS,escaladoValido,limiteAhorro,v=>{estado.fija=v},v=>{estado.ahorro=v},()=>{},null,{hidden:true},()=>{},t=>t,'real',{modo(){}},'bogotown.ciclovia')
 return {estado,localStorage,notas,opciones:n=>radios.filter(r=>r.name===n).map(r=>r.value),
  marcada:n=>{const m=radios.filter(r=>r.name===n&&r.checked);assert.equal(m.length,1,'siempre hay una opción marcada');return m[0].value},
  // El navegador desmarca las demás del grupo.
  elegir(n,v){for(const r of radios)if(r.name===n)r.checked=r.value===v;radios.find(r=>r.name===n&&r.value===v).onchange()},
  ver:()=>({fija:estado.fija,reconstruye:estado.reconstruye,espejos:nivel.R.espejos,vista:estado.vista})}
}
const deAntes=(guardada,mac)=>{const fija=calidadInicial(null,guardada,mac);return {fija,reconstruye:fija&&quiereReconstruccion(null,guardada)}}

// Quien no toca nada, y quien ya había escogido algo con el botón de antes: lo mismo, sin escribirle nada nuevo.
for(const mac of [true,false])for(const [guardada,marcada] of [[undefined,'auto'],['auto','auto'],['reconstruida','auto'],['maxima','alta']]){
 const g=guardada?{'bogota.resolucion':guardada}:{},a=abrir({mac,guardado:g})
 assert.deepEqual(a.ver(),{...deAntes(guardada??null,mac),espejos:26,vista:1},'guardada '+guardada+', mac '+mac)
 assert.equal(a.marcada('calidad'),marcada);assert.equal(a.marcada('ahorro'),'auto')
 assert.deepEqual(Object.fromEntries(a.localStorage.m),g)
}
for(const v of ['si','no']){const a=abrir({guardado:{'bogota.ahorro':v}});assert.equal(a.marcada('ahorro'),v);assert.equal(a.estado.ahorro,v==='si')}
// El paso que ya había bajado la regla se conserva, también para quien tenía la resolución nativa.
{const a=abrir({guardado:{'bogota.paso':'3','bogota.resolucion':'maxima'}});assert.equal(pc.R.espejos,10);assert.equal(a.estado.fija,true);pc.R.espejos=26}

// Lo que pone cada opción, y que siga puesto al volver a abrir.
const VALORES={fluida:{fija:true,reconstruye:true,espejos:6,vista:.75},equilibrada:{fija:true,reconstruye:true,espejos:16,vista:.86},alta:{fija:true,reconstruye:false,espejos:26,vista:1}}
for(const [v,espera] of Object.entries(VALORES)){
 const a=abrir({mac:false});a.elegir('calidad',v)
 assert.deepEqual(a.ver(),espera,v)
 const b=abrir({mac:false,guardado:Object.fromEntries(a.localStorage.m)})
 assert.deepEqual(b.ver(),espera,v+' al volver');assert.equal(b.marcada('calidad'),v)
 assert.equal(a.localStorage.getItem('bogota.paso'),null,'no se confunde con lo que decide la regla')
 b.elegir('calidad','auto')
 assert.deepEqual(b.ver(),{fija:false,reconstruye:false,espejos:26,vista:1},'automática vuelve a lo de siempre')
 assert.equal(b.localStorage.getItem('bogota.resolucion'),null)
}
// Sin historial para reconstruir, nativa sería más pesada: queda la automática.
{const a=abrir({admite:false});a.elegir('calidad','fluida');assert.equal(a.estado.fija,false);a.elegir('calidad','auto');assert.equal(a.estado.fija,true)}
// Escalado: cada modo pone su proporción sobre la resolución de la pantalla, se recuerda y convive con la calidad.
for(const [v,k] of Object.entries(ESCALADOS)){
 const a=abrir({mac:false});assert.equal(a.marcada('escalado'),'auto');assert.equal(a.estado.escala,null)
 a.elegir('escalado',v);assert.equal(a.estado.escala,k);assert.equal(a.estado.fija,true);assert.ok(a.notas.escalado.textContent)
 a.elegir('calidad','alta');assert.equal(a.estado.escala,k,'cambiar la calidad no borra el escalado')
 const b=abrir({mac:false,guardado:{'bogota.escalado':v}});assert.equal(b.marcada('escalado'),v);assert.equal(b.estado.escala,k);assert.equal(b.estado.fija,true)
 b.elegir('escalado','auto');assert.equal(b.estado.escala,null);assert.equal(b.estado.fija,false);assert.equal(b.localStorage.getItem('bogota.escalado'),null)
}
assert.equal(abrir({guardado:{'bogota.escalado':'otra'}}).marcada('escalado'),'auto')
assert.equal(abrir({url:'escalado=fluido'}).estado.escala,.5)
{const a=abrir({admite:false,guardado:{'bogota.escalado':'calidad'}});assert.deepEqual(a.opciones('escalado'),[],'sin historial no se ofrece');assert.equal(a.estado.escala,null)}
// Un enlace y las pruebas mandan sobre lo guardado.
{const g={'bogota.calidad':'fluida','bogota.resolucion':'reconstruida'}
 assert.equal(abrir({guardado:g,url:'calidad=maxima'}).ver().espejos,26);assert.equal(abrir({guardado:g,probar:true}).ver().espejos,26)}
// En el celular sólo lo que cambia algo; y sin aviso de batería, Automático no existe.
{const a=abrir({nivel:celular,mac:false,bateria:false})
 assert.deepEqual(a.opciones('calidad'),['auto','alta']);assert.deepEqual(a.opciones('ahorro'),['si','no']);assert.equal(a.marcada('ahorro'),'no')
 assert.deepEqual(a.ver(),{fija:false,reconstruye:false,espejos:3,vista:1})
 a.elegir('calidad','alta');assert.equal(a.estado.fija,true);assert.ok(a.notas.calidad.textContent)}
{const a=abrir();a.elegir('ahorro','si');assert.equal(a.estado.ahorro,true);a.elegir('ahorro','no');assert.equal(a.estado.ahorro,false)}

// Con una calidad fija la regla no mueve nada; al soltarla sigue desde donde iba y cuenta las bajadas.
{
 const g=almacen(),m=pc.ritmo(null,g),lento=s=>{m.cuadro(0);for(let t=0;t<s*1000;t+=45)m.cuadro(45)}
 lento(6.5);assert.equal(m.paso,1);assert.equal(m.bajadas,1)
 m.fijar(0);lento(60);assert.equal(m.paso,0);assert.equal(m.bajadas,1);assert.equal(g.getItem('bogota.paso'),'1')
 m.fijar();assert.equal(m.paso,1);lento(6.5);assert.equal(m.paso,2)
}

// Lo que ve el jugador.
const cuerpo=pagina.slice(pagina.indexOf('<body')),version=/<html[^>]* data-version="(V[\d.]+)"/.exec(pagina)[1]
assert.ok(pagina.includes('<title>Bogotown: el juego de Bogotá en 3D</title>'))
assert.ok(!cuerpo.includes(version),'el número de versión no va a la vista')
for(const s of ['sitios73','id="credit"','Suavizado','Luz indirecta','rendimiento','Ortoimagen'])assert.ok(!cuerpo.includes(s),s+' no va en la página')
assert.match(cuerpo,/id="cota" hidden/)
const carga=cuerpo.slice(cuerpo.indexOf('id="loading"'))
assert.match(carga,/openstreetmap\.org\/copyright/,'la atribución de OpenStreetMap va en la carga')
assert.match(carga,/autos\/creditos\.html/)
assert.match(leer('mapa.js'),/© <a href="https:\/\/www\.openstreetmap\.org\/copyright"/)
assert.match(leer('datos.html'),/autos\/creditos\.html/)
assert.match(juego,/if\(!pruebas\)return\n if\(e\.code==='KeyI'\)rendimiento\(\)\n if\(e\.code==='KeyT'\)alternarFiltro\(\)\n if\(e\.code==='KeyL'\)alternarLuz\(\)/)
console.log('Predeterminados intactos, preferencias de antes, cuatro calidades, batería, celular y pantalla limpia verificados.')
