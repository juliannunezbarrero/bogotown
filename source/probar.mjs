// Corre las pruebas source/prueba_*.mjs sin repetir las que no tienen nada nuevo.
//
//   node source/probar.mjs               las que cambiaron, y las que no han pasado
//   node source/probar.mjs --que         sólo dice cuáles correría y por qué
//   node source/probar.mjs --final       lo mismo sin posponer las largas y con prioridad normal: va antes de publicar
//   node source/probar.mjs --todo --si   todas, cambiadas o no, y sin muestras. NO es para publicar: una prueba
//                                        cuyos archivos no cambiaron da lo mismo. Sólo al rehacer el corredor,
//                                        una muestra o la versión de Node.
//   node source/probar.mjs nacional tm   las que tengan ese texto en el nombre
//   node source/probar.mjs --lentas      cuánto tardó cada una la última vez
//   Opciones: --carriles N
//
// Cada prueba deja anotado qué archivos leyó (probar/registrar.mjs) y la huella de cada uno. Si pasó y todos
// siguen iguales, no se repite. Se compara el contenido, no la fecha ni la rama: lo que ya pasó en una copia
// de trabajo vale en las demás del mismo computador. Los resultados viven fuera del repositorio.
//
// Una sola batería a la vez por computador: si otra sesión está corriendo, espera su turno. Empieza por las más
// lentas, usa menos carriles si el equipo está ocupado y corre al final, solas, las que miden velocidad.
import {spawn} from 'node:child_process'
import {createHash} from 'node:crypto'
import fs from 'node:fs'
import {cpus,homedir,loadavg,setPriority,tmpdir} from 'node:os'
import {basename,delimiter,dirname,join,resolve} from 'node:path'
import {fileURLToPath,pathToFileURL} from 'node:url'

const args=process.argv.slice(2),valor=n=>{const i=args.indexOf(n);return i<0?undefined:args.splice(i,2)[1]}
const RAIZ=fs.realpathSync(resolve(valor('--raiz')??fileURLToPath(new URL('../',import.meta.url))))
const CACHE=resolve(valor('--cache')??process.env.PROBAR_CACHE??join(homedir(),'.cache','bogotown','pruebas'))
const fijos=Number(valor('--carriles'))||0,LIMITE=(Number(valor('--limite'))||2400)*1000
const hay=n=>args.includes(n),nombres=args.filter(a=>!a.startsWith('--'))
const raras=args.filter(a=>a.startsWith('--')&&!['--que','--final','--todo','--si','--lentas'].includes(a))
if(raras.length){console.error('No conozco '+raras.join(' '));process.exit(2)}
if(hay('--todo')&&!hay('--si')&&!hay('--que')){
 console.error('--todo no hace falta para publicar: repite pruebas cuyos archivos no cambiaron y ocupa el computador varios minutos.\n'
  +'Antes de publicar:  node source/probar.mjs --final\n'
  +'Si cambiaste el corredor, una muestra o la versión de Node:  node source/probar.mjs --todo --si')
 process.exit(2)
}
const REGISTRAR=pathToFileURL(fileURLToPath(new URL('./probar/registrar.mjs',import.meta.url))).href
// Comprueban milisegundos o tienen un plazo: con el equipo ocupado fallan sin que nada esté mal.
const SOLAS=new Set(['accesos','caminosTM','cierreBavaria','cierreCCI','estacionUsaquen'])
// Las largas sólo corren cuando se toca lo suyo. Si únicamente cambió algo común (ciudad.js, sedes.js...)
// quedan pospuestas para --final, y el resumen lo dice.
// Sólo vale para las que pasan del tope: las cortas de estas familias corren siempre.
const LARGAS=[
 [/^(edificiosFoto|catalogoFoto)$/,/^(dist\/edificios|source\/edificios_foto)/],
 [/^elDorado/,/^dist\/elDorado/],
 [/TM$/,/^dist\/(\w+TM|pasarelas|viajeros)/]
]
const larga=(f,cpu)=>cpu>TOPE?LARGAS.find(([n])=>n.test(nombre(f)))?.[1]:undefined
// Tope por prueba, en procesador: el reloj depende de qué más esté haciendo el equipo. La que se pasa se
// recorta, o entra en LARGAS si de verdad vale lo que cuesta.
const CASOS=4,VERSION=1,TOPE=Number(process.env.PROBAR_TOPE)||10000

const nombre=f=>basename(f).slice(7,-4)
const pruebas=fs.readdirSync(join(RAIZ,'source')).filter(n=>/^prueba_.+\.mjs$/.test(n)).sort().map(n=>'source/'+n)
 .filter(f=>!nombres.length||nombres.some(n=>nombre(f).toLowerCase().includes(n.toLowerCase())))
if(!pruebas.length){console.error('Ninguna prueba se llama así');process.exit(2)}

// --- Huellas -------------------------------------------------------------------------------
const memoria=new Map(),contenido=new Map(),resumen=t=>createHash('sha256').update(t).digest('hex').slice(0,20)
function huella(clave){
 if(memoria.has(clave))return memoria.get(clave)
 const tipo=clave[0],r=join(RAIZ,clave.slice(2))
 let h
 try{
  if(tipo==='e')h=fs.existsSync(r)?'está':'falta'
  else if(tipo==='d'||tipo==='r')h=resumen(fs.readdirSync(r,{recursive:tipo==='r'}).map(String).sort().join('\n'))
  else{
   const s=fs.statSync(r),sello=s.mtimeMs+'/'+s.size,q=contenido.get(r)
   if(s.isDirectory())h='carpeta'
   else if(q?.sello===sello)h=q.h
   else contenido.set(r,{sello,h:h=resumen(fs.readFileSync(r))})
  }
 }catch{h='falta'}
 memoria.set(clave,h)
 return h
}
const archivo=f=>join(CACHE,nombre(f)+'.json')
function leerFicha(f){
 try{const d=JSON.parse(fs.readFileSync(archivo(f)));if(d.version===VERSION)return d}catch{}
 return {version:VERSION,ms:0,paso:false,casos:[]}
}
function guardarFicha(f,ficha){
 const t=archivo(f)+'.'+process.pid
 fs.writeFileSync(t,JSON.stringify(ficha));fs.renameSync(t,archivo(f))
}
// Por qué hay que correrla; vacío si alguna corrida buena leyó justo lo que hay ahora.
const pospuestas=[]
function motivo(ficha,f){
 if(!ficha.casos.length)return ficha.libre?'lee cosas que no se pueden seguir ('+ficha.libre+')':ficha.ms?'no pasó la última vez':'no se ha corrido'
 let mejor
 for(const c of ficha.casos){
  if(c.node!==process.version)continue
  const cambios=Object.keys(c.leyo).filter(k=>huella(k)!==c.leyo[k])
  if(!cambios.length)return ''
  if(!mejor||cambios.length<mejor.length)mejor=cambios
 }
 const suyo=larga(f,ficha.cpu||ficha.ms)
 // En Windows las rutas leídas vienen con «\» y las reglas de LARGAS, como todo el resto, se escriben con «/»:
 // sin igualarlas, /^dist\/elDorado/ no reconoce lo suyo y la prueba larga se pospone cuando debía correr.
 const ruta=k=>k.slice(2).replaceAll('\\','/')
 if(suyo&&mejor&&!hay('--todo')&&!hay('--final')&&!nombres.length&&!mejor.some(k=>suyo.test(ruta(k))||ruta(k)===f)){pospuestas.push(nombre(f));return ''}
 return mejor?'cambió '+ruta(mejor[0])+(mejor.length>1?' y '+(mejor.length-1)+' más':''):'otra versión de node'
}

// --- Turno del computador ------------------------------------------------------------------
const CANDADO=join(CACHE,'turno.json'),vive=pid=>{try{process.kill(pid,0);return true}catch(e){return e.code==='EPERM'}}
let mio=false
function tomar(){
 const t=CANDADO+'.'+process.pid
 fs.writeFileSync(t,JSON.stringify({pid:process.pid,raiz:RAIZ}))
 try{fs.linkSync(t,CANDADO);return mio=true}catch(e){if(e.code!=='EEXIST')throw e;return false}finally{fs.unlinkSync(t)}
}
const dueno=()=>{try{return JSON.parse(fs.readFileSync(CANDADO))}catch{return null}}
function soltar(){if(mio&&dueno()?.pid===process.pid)fs.unlinkSync(CANDADO);mio=false}
async function turno(){
 let avisado=0
 while(!tomar()){
  const d=dueno()
  if(d&&!vive(d.pid)){
   // Quedó de una corrida interrumpida. Quien logre apartarlo sigue; si apartó uno vivo, lo devuelve.
   const viejo=CANDADO+'.viejo.'+process.pid
   try{
    fs.renameSync(CANDADO,viejo)
    const q=JSON.parse(fs.readFileSync(viejo))
    if(vive(q.pid))try{fs.linkSync(viejo,CANDADO)}catch{}
    fs.unlinkSync(viejo)
   }catch{}
   continue
  }
  if(d&&avisado!==d.pid){avisado=d.pid;console.log('Espero turno: hay otra batería en '+d.raiz)}
  await new Promise(r=>setTimeout(r,2000))
 }
}

// --- Correr --------------------------------------------------------------------------------
const hijos=new Set()
function correr(f){
 // El plazo es sólo para las colgadas: con el equipo ocupado una prueba buena tarda el triple.
 const registro=fs.mkdtempSync(join(tmpdir(),'probar-')),inicio=performance.now(),hora=Date.now()
 return new Promise(fin=>{
  const opciones=[process.env.NODE_OPTIONS,'--import='+REGISTRAR].filter(Boolean).join(' ')
  const hijo=spawn(process.execPath,[f],{cwd:RAIZ,stdio:['ignore','pipe','pipe'],
   // Las que llaman a `node` usan éste mismo, no el primero que haya en el sistema.
   env:{UV_OFFLINE:'1',...process.env,PATH:dirname(process.execPath)+delimiter+process.env.PATH,...(hay('--todo')?{PROBAR_A_FONDO:'1'}:{}),NODE_OPTIONS:opciones,PROBAR_REGISTRO:registro,PROBAR_RAIZ:RAIZ}})
  hijos.add(hijo)
  // Antes de publicar hay alguien esperando: prioridad normal.
  if(!hay('--final'))try{setPriority(hijo.pid,10)}catch{}
  let texto='',vencida=false
  const junta=d=>{texto=(texto+d).slice(-60000)}
  hijo.stdout.on('data',junta);hijo.stderr.on('data',junta)
  const reloj=setTimeout(()=>{vencida=true;hijo.kill('SIGKILL')},LIMITE)
  hijo.on('close',codigo=>{
   clearTimeout(reloj);hijos.delete(hijo)
   const lineas=new Set();let cpu=0
   for(const n of fs.readdirSync(registro))for(const l of fs.readFileSync(join(registro,n),'utf8').split('\n'))if(l[0]==='t')cpu+=Number(l.slice(2));else if(l)lineas.add(l)
   fs.rmSync(registro,{recursive:true,force:true})
   fin({f,codigo,texto:vencida?texto+'\nPasó de '+LIMITE/1000+' s':texto,hora,cpu,ms:Math.round(performance.now()-inicio),lineas:[...lineas]})
  })
 })
}
// Alguien lo guardó mientras corría: no se sabe cuál de las dos versiones leyó.
const tocado=(clave,hora)=>{try{return clave[0]==='f'&&fs.statSync(join(RAIZ,clave.slice(2))).mtimeMs>=hora}catch{return false}}
function anotar({f,codigo,ms,cpu,hora,lineas}){
 const ficha=leerFicha(f),bien=codigo===0
 ficha.ms=ms;ficha.cpu=cpu;ficha.paso=bien;delete ficha.libre
 const ajena=lineas.find(l=>l[0]==='x'),hubo=lineas.some(l=>l[0]==='h')
 if(!bien)ficha.casos=[]
 else if(ajena||!lineas.length){ficha.casos=[];ficha.libre=ajena?ajena.slice(2):'sin registro'}
 else{
  const leyo={'f package.json':huella('f package.json')}
  // Si hubo otro proceso o un Worker, pudo leer las copias sin que se vea: cuentan todas.
  for(const l of lineas)if('fedr'.includes(l[0]))leyo[l]=huella(l);else if(l[0]==='c'&&hubo)leyo['f'+l.slice(1)]=huella('f'+l.slice(1))
  const igual=JSON.stringify(leyo)
  if(Object.keys(leyo).some(k=>tocado(k,hora))){guardarFicha(f,ficha);return}
  ficha.casos=[{node:process.version,leyo},...ficha.casos.filter(c=>JSON.stringify(c.leyo)!==igual)].slice(0,CASOS)
 }
 guardarFicha(f,ficha)
}
const seg=ms=>ms<9950?(ms/1000).toFixed(1)+' s':ms<100000?Math.round(ms/1000)+' s':(ms/60000).toFixed(1)+' min'

fs.mkdirSync(CACHE,{recursive:true})
if(hay('--lentas')){
 // Las fichas viejas no traen procesador: ahí vale el reloj.
 const l=pruebas.map(f=>{const q=leerFicha(f);return [nombre(f),q.cpu||q.ms]}).filter(q=>q[1]).sort((a,b)=>b[1]-a[1]),total=l.reduce((a,q)=>a+q[1],0)
 let suma=0
 for(const [n,ms] of l.slice(0,30)){suma+=ms;console.log(seg(ms).padStart(8),(100*suma/total).toFixed(0).padStart(4)+' %',n)}
 console.log(l.length+' con tiempo de '+pruebas.length+', '+seg(total)+' de procesador en total')
 process.exit(0)
}
const elegir=()=>pruebas.map(f=>{const ficha=leerFicha(f);return {f,ms:ficha.ms,por:hay('--todo')||nombres.length?motivo(ficha,f)||'la pediste':motivo(ficha,f)}}).filter(q=>q.por)
const aviso=()=>pospuestas.length?'\nPospuestas, sólo cambió algo común (van con --final, antes de publicar): '+pospuestas.join(', '):''
if(hay('--que')){
 const l=elegir()
 for(const {f,ms,por} of l)console.log((ms?seg(ms):'?').padStart(8),nombre(f).padEnd(26),por)
 console.log(l.length+' por correr de '+pruebas.length+aviso())
 process.exit(0)
}
for(const [s,c] of [['SIGINT',130],['SIGTERM',143],['SIGHUP',129]])process.on(s,()=>{for(const h of hijos)h.kill('SIGTERM');soltar();process.exit(c)})
process.on('exit',soltar)
await turno()
const cola=elegir(),ocupado=loadavg()[0],nucleos=cpus().length
// Cada prueba corre con prioridad baja y sólo toma lo que los demás programas dejan, así que varios carriles no
// los frenan. Con el equipo lleno, un solo carril casi no avanzaba: dos pruebas en 75 s. Quedan dos núcleos libres.
const carriles=fijos||Math.max(Math.min(6,nucleos),Math.min(nucleos-2,Math.round(nucleos-ocupado)))
console.log(cola.length+' por correr, '+(pruebas.length-cola.length-pospuestas.length)+' al día · '+carriles+(carriles>1?' carriles':' carril')+' · carga '+ocupado.toFixed(0)+' de '+nucleos)
const t0=performance.now(),malas=[],inestables=[]
let hechas=0
async function una(f,repite){
 const r=await correr(f)
 memoria.clear()
 anotar(r)
 hechas+=!repite
 return r
}
const orden=(a,b)=>(b.ms||1e9)-(a.ms||1e9),juntas=cola.filter(q=>!SOLAS.has(nombre(q.f))).sort(orden),solas=cola.filter(q=>SOLAS.has(nombre(q.f)))
await Promise.all(Array.from({length:carriles},async()=>{
 for(let q;q=juntas.shift();){
  const r=await una(q.f)
  if(r.codigo!==0)malas.push(r)
  if(r.codigo!==0||hechas%25===0)console.log(`${hechas}/${cola.length} · ${seg(performance.now()-t0)}${r.codigo?' · falló '+nombre(q.f):''}`)
 }
}))
for(const {f} of solas){const r=await una(f);if(r.codigo!==0)malas.push(r)}
// Lo que falló acompañado se repite solo, una vez. Si ahora pasa se dice, no se calla.
if(malas.length<9)for(const r of malas.splice(0)){
 const s=await una(r.f,true)
 if(s.codigo===0)inestables.push(nombre(r.f));else malas.push(s)
}
for(const {f,texto,codigo} of malas)console.log(`\n── ${f} (salida ${codigo})\n`+texto.trimEnd().split('\n').slice(-25).join('\n'))
console.log(`\n${malas.length?malas.length+' fallan: '+malas.map(r=>nombre(r.f)).join(', '):'Todo pasa'} · ${cola.length} corridas, ${pruebas.length-cola.length-pospuestas.length} al día · ${seg(performance.now()-t0)}`+aviso())
const pasadas=cola.map(q=>[nombre(q.f),leerFicha(q.f).cpu??0]).filter(([n,c])=>c>TOPE&&!LARGAS.some(([q])=>q.test(n))).sort((a,b)=>b[1]-a[1])
if(pasadas.length&&!hay('--todo'))console.log('Pasan de '+TOPE/1000+' s de procesador, hay que recortarlas: '+pasadas.map(([n,c])=>n+' '+seg(c)).join(', '))
if(inestables.length)console.log('Fallaron la primera vez y pasaron solas: '+inestables.join(', '))
process.exit(malas.length?1:0)
