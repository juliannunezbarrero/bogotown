// Deja al día todo lo que se calcula a partir del mapa. Correrlo antes de cada PR y después de unir ramas.
//
//   node source/al_dia.mjs               rehace sólo lo que quedó viejo, en orden
//   node source/al_dia.mjs --revisar     no escribe nada; sale con 1 y dice qué falta (prueba_al_dia.mjs)
//   node source/al_dia.mjs --forzar [id] rehace todo, o sólo ese paso
//
// source/al_dia.json guarda, por paso, la huella de sus entradas y de sus salidas. Un paso está viejo si
// cambió cualquiera de las dos: alguien movió el mapa, o al unir ramas quedó la salida de la otra.
// Los choques en al_dia.json, index.html y las salidas de abajo no se resuelven a mano: se toma cualquiera
// de los dos lados y se corre este guion.
//
// Los guiones que cambian las celdas (completar_zonas, ampliar, arbolar, predios/*) no van aquí: son
// decisiones de edición. Los pasos con Python usan uv (o python3 con shapely, numpy y scipy).
import {fileURLToPath} from 'node:url'
import {execFileSync,spawnSync} from 'node:child_process'
import {createHash} from 'node:crypto'
import {existsSync,readFileSync,readdirSync,writeFileSync} from 'node:fs'
const RAIZ=fileURLToPath(new URL('../',import.meta.url)),REGISTRO=RAIZ+'source/al_dia.json'
const revisar=process.argv.includes('--revisar'),f=process.argv.indexOf('--forzar'),forzar=f<0?null:process.argv[f+1]||'todo'
const carpeta=(dir,patron)=>existsSync(RAIZ+dir)?readdirSync(RAIZ+dir).filter(n=>patron.test(n)).sort().map(n=>dir+'/'+n):[]
const CELDA=/^-?\d+_-?\d+\.bin$/
const centro=()=>carpeta('dist/ciudad',CELDA),norte=()=>carpeta('dist/ciudad/norte',CELDA),urbanas=()=>carpeta('dist/ciudad/urbana',CELDA)
const celdas=()=>[...centro(),...norte(),...urbanas()]
const GEO='shapely,numpy,scipy',py=(...a)=>['uv','run','-q','--with',GEO,'python',...a]
// Quienes dibujan torres y edificios con volumen propio.
const MODELOS=['edificios','torres','autoNorte','autoSur','autoCentro','noroccidente','clinicaCountry','obraQuince','frentes85','andino','unilago','santafe','hacienda','bonnaventto','alrededorPortal','campinBarrio','fontibonSitios'].map(n=>'dist/'+n+'.js')
// El orden importa: cada paso puede leer lo que dejó el anterior.
const PASOS=[
 {id:'pasto',que:'Pasto y tierra pintados',corre:[['node','source/vacios/pintar.mjs']],
  de:()=>[...celdas(),'dist/urbana.js','source/vacios/datos/aprobadas.json','source/vacios/datos/conservadas.json','source/vacios/datos/clasificacion.json','source/vacios/pintar.mjs','source/vacios/raster.mjs'],
  deja:()=>['dist/sueloPintado.js']},
 {id:'cerramientos',que:'Rejas, muros y porterías',corre:[['node','source/predios/cerramientos.mjs']],
  de:()=>[...carpeta('source/predios/cerramientos',/^[^_].*\.json$/),'source/predios/cerramientos.mjs'],
  deja:()=>['dist/cerramientosDatos.js','dist/cerramientosIndice.js']},
 {id:'mapa',que:'Vías y zonas del mapa del juego',corre:[py('source/urbana/atlas_mapa.py')],
  de:()=>[...celdas(),'dist/viasTroncal.js','source/urbana/atlas_mapa.py'],
  deja:()=>['dist/ciudad/urbana/atlas.bin']},
 {id:'reales',que:'Volumen y color de lo modelado, visto de lejos',corre:[['node','source/lejania/reales.mjs']],
  de:()=>[...celdas(),...carpeta('dist/edificios',/\.bin$/),...MODELOS,'dist/casasLadera.js','source/lejania/reales.mjs'],
  deja:()=>['source/lejania/reales.json','dist/ciudad/lejos/colores.bin','dist/lejosColores.js']},
 {id:'siluetas',que:'Siluetas de torres',corre:[py('source/siluetas.py'),py('source/urbana/perfil.py','.')],
  de:()=>[...celdas(),'source/lejania/reales.json','source/lejania/cajas.py','source/siluetas.py','source/urbana/perfil.py'],
  deja:()=>['dist/ciudad/siluetas.bin','dist/ciudad/siluetasMedias.bin','dist/ciudad/urbana/perfil.bin','dist/perfilUrbano.js']},
 {id:'lejania',que:'Ciudad vista desde los cerros',corre:[py('source/lejania/volumenes.py'),['node','source/lejania/suelo.mjs']],
  de:()=>[...celdas(),'dist/ciudad/siluetas.bin','dist/ciudad/siluetasMedias.bin','dist/ciudad/urbana/perfil.bin','dist/sueloPintado.js','dist/urbana.js','dist/guaymaralDatos.js',
   'dist/casasLadera.js','source/lejania/volumenes.py','source/lejania/suelo.mjs','source/vacios/raster.mjs'],
  deja:()=>['dist/lejosIndice.js','source/lejania/bloques.json',...carpeta('dist/ciudad/lejos',/^(?!colores)/)]},
 {id:'mariposa',que:'La Mariposa vista de lejos',corre:[['node','source/lejania/mariposa.mjs']],
  de:()=>['dist/casasLadera.js','source/lejania/mariposa.mjs',...celdas()],deja:()=>['dist/mariposaDatos.js']},
 {id:'arbolesVecinos',que:'Árboles bajo techos de la cuadra vecina',corre:[['node','source/arboles_vecinos.mjs']],
  de:()=>[...celdas(),'source/arboles_vecinos.mjs'],deja:()=>['dist/arbolesVecinos.js']},
 {id:'arboles',que:'Copas lejanas',corre:[['node','source/lejania/arboles.mjs']],
  de:()=>[...celdas(),'dist/arborizacion.js','dist/arbolesLibres.js','dist/arbolesVecinos.js','dist/canchasDatos.js','dist/viaductos.js','dist/tableros.js','source/lejania/arboles.mjs'],
  deja:()=>['dist/arbolesIndice.js',...carpeta('dist/ciudad/arboles',/./)]},
 {id:'telefono',que:'Imágenes para celular',corre:[['uv','run','-q','--with','pillow','python','source/telefono.py']],
  de:()=>[...carpeta('dist/casas',/\.webp$/),...carpeta('dist/edificios',/\.webp$/),'source/telefono.py'],
  deja:()=>[...carpeta('dist/casas/telefono',/./),...carpeta('dist/edificios/telefono',/./)]}
]
// Sellos de caché: baratos, siempre al final y en este orden.
const python=(()=>{
 for(const [cmd,args] of [['python3',[]],['python',[]],['py',['-3']]]){
  if(spawnSync(cmd,[...args,'--version'],{encoding:'utf8'}).status===0)return [cmd,...args]
 }
 return ['python3']
})()
const SELLOS=[['node','source/versionar_celdas.mjs'],[...python,'source/versionar_modulos.py']]
const memoria=new Map()
function huella(rutas){
 const h=createHash('sha256')
 for(const r of rutas){
  if(!memoria.has(r)){
   if(!existsSync(RAIZ+r))memoria.set(r,'falta')
   else{
    const b=readFileSync(RAIZ+r)
    // En Windows el árbol de trabajo trae CRLF; la huella tiene que coincidir con la de Linux.
    memoria.set(r,createHash('sha256').update(/\.(js|mjs|py|json|html|css|txt|svg|md)$/i.test(r)?Buffer.from(b.toString('utf8').replace(/\r\n/g,'\n')):b).digest('hex'))
   }
  }
  h.update(r+' '+memoria.get(r)+'\n')
 }
 return h.digest('hex').slice(0,16)
}
const registro=existsSync(REGISTRO)?(()=>{try{return JSON.parse(readFileSync(REGISTRO,'utf8'))}catch{return {}}})():{}
const guardar=()=>writeFileSync(REGISTRO,'{\n'+PASOS.filter(p=>registro[p.id]).map(p=>JSON.stringify(p.id)+':'+JSON.stringify(registro[p.id])).join(',\n')+'\n}\n')
let usarPythonLocal
function correr([programa,...args]){
 if(programa==='uv'&&args.includes(GEO)){
  // Reutilizar el entorno instalado evita descargas al regenerar el mapa.
  usarPythonLocal??=spawnSync(python[0],[...python.slice(1),'-c','from shapely import Polygon; import numpy, scipy']).status===0
  if(usarPythonLocal){programa=python[0];args=[...python.slice(1),...args.slice(args.indexOf('python')+1)]}
 }
 execFileSync(programa,args,{cwd:RAIZ,stdio:['ignore','ignore','inherit']})
}
const viejos=[]
for(const p of PASOS){
 const r=registro[p.id],entra=huella(p.de()),motivo=!r?'nunca se registró':r.de!==entra?'cambiaron sus datos':r.deja!==huella(p.deja())?'su salida no es la registrada':null
 if(!motivo&&forzar!=='todo'&&forzar!==p.id){if(!revisar)console.log('al día   ',p.que);continue}
 viejos.push(p.que+': '+(motivo||'forzado'))
 if(revisar)continue
 const inicio=Date.now()
 console.log('rehaciendo',p.que,'·',motivo||'forzado')
 const antes=huella(p.deja())
 try{for(const c of p.corre)correr(c)}
 catch(e){console.error(`\nFalló «${p.que}» (${e.message.split('\n')[0]}). No se registró: arréglalo y vuelve a correr source/al_dia.mjs.`);process.exit(1)}
 memoria.clear()
 // La huella de entrada es la de antes de correr: si algo cambió mientras tanto, la próxima vez se rehace.
 registro[p.id]={de:entra,deja:huella(p.deja())};guardar()
 console.log('  listo en',((Date.now()-inicio)/1000).toFixed(0)+' s',registro[p.id].deja===antes?'· el resultado no cambió':'· resultado nuevo')
}
for(const [programa,...args] of SELLOS){
 const r=spawnSync(programa,[...args,...(revisar?['--revisar']:[])],{cwd:RAIZ,encoding:'utf8'})
 if(r.status!==0){
  const salida=[r.stdout,r.stderr].filter(Boolean).join('\n').trim()
  const motivo=r.error?.message||salida.match(/sin actualizar: .*/)?.[0]||salida||r.signal||'falló el proceso'
  if(revisar)viejos.push('Versiones de caché ('+args[0]+'): '+motivo)
  else{console.error(motivo);process.exit(1)}
 }
}
if(revisar&&viejos.length){
 console.log('Quedó viejo:\n'+viejos.map(v=>'  - '+v).join('\n')+'\nCorre  node source/al_dia.mjs  y agrega los cambios al PR.')
 process.exit(1)
}
console.log(revisar?'Todo al día.':viejos.length?'Listo. Revisa git status y agrega los cambios al PR.':'Todo estaba al día.')
