// Resumen de la medición anónima (dist/uso.js, servidor-datos/): en qué equipos corre bien el juego.
//   node source/uso.mjs [--dias 30] [--version V8.0.66] [--local]
// --local lee la base de prueba de wrangler dev. Las cifras son medianas entre partidas: la mitad va mejor y la mitad, peor.
import {spawnSync} from 'node:child_process'
import {fileURLToPath} from 'node:url'
const args=process.argv.slice(2),valor=(k,d)=>{const i=args.indexOf('--'+k);return i<0?d:args[i+1]}
const dias=Number(valor('dias',30)),version=valor('version','')
if(!Number.isInteger(dias)||dias<1||version&&!/^V[\d.]+$/.test(version)){console.error('Uso: node source/uso.mjs [--dias 30] [--version V8.0.66] [--local]');process.exit(2)}
const TOPE=50000
const sql=`SELECT dia,tipo,gpu,calidad,limitado,bajadas,cargo,carga_ms,jugado_s,fps,ms_p95,cortes,zona,zona_fps,webgl,errores,error,en_linea,cierre FROM sesiones WHERE dia>date('now','-5 hours','-${dias} days')${version?` AND version='${version}'`:''} ORDER BY dia DESC LIMIT ${TOPE}`
const r=spawnSync('npx',['--yes','wrangler@4.177.0','d1','execute','bogotown-datos',args.includes('--local')?'--local':'--remote','--json','--command',sql],
 {cwd:fileURLToPath(new URL('../servidor-datos/',import.meta.url)),encoding:'utf8',maxBuffer:1<<28})
let filas
try{filas=JSON.parse(r.stdout.slice(r.stdout.indexOf('[')))[0].results}catch{console.error('No se pudo leer la base.\n'+(r.stderr||r.stdout||r.error));process.exit(1)}
if(!filas.length){console.log('Todavía no hay partidas en estos '+dias+' días.');process.exit(0)}

const mediana=v=>{const o=v.filter(Number.isFinite).sort((a,b)=>a-b);return o.length?o[o.length>>1]:NaN}
const n1=v=>Number.isFinite(v)?v.toFixed(1).replace('.',','):'–',por=(a,b)=>b?Math.round(100*a/b)+' %':'–'
const grupos=(v,clave)=>[...Map.groupBy(v,clave)].sort((a,b)=>b[1].length-a[1].length)
function tabla(titulo,cabeza,cuerpo){
 console.log('\n'+titulo)
 if(!cuerpo.length)return console.log('  (sin datos)')
 const t=[cabeza,...cuerpo].map(f=>f.map(String)),ancho=cabeza.map((_,i)=>Math.max(...t.map(f=>f[i].length)))
 for(const f of t)console.log('  '+f.map((c,i)=>i?c.padStart(ancho[i]):c.padEnd(ancho[i])).join('  '))
}
// A 30 cuadros por el ahorro de batería no se sabe cuánto daba el equipo.
const medidas=v=>v.filter(q=>q.fps!==null&&!q.limitado)
const FLUIDEZ=['partidas','medidas','cuadros/s','p95 ms','a menos de 25'],fluidez=v=>{const m=medidas(v);return [v.length,m.length,n1(mediana(m.map(q=>q.fps))),n1(mediana(m.map(q=>q.ms_p95))),por(m.filter(q=>q.fps<25).length,m.length)]}
const sinCargar=v=>v.filter(q=>!q.cargo),abiertas=filas.filter(q=>q.cargo)

console.log(`${filas.length}${filas.length===TOPE?' (tope: hay más)':''} partidas en ${dias} días${version?' de '+version:''} · no terminan de cargar ${por(sinCargar(filas).length,filas.length)} · carga ${n1(mediana(abiertas.map(q=>q.carga_ms))/1000)} s · juegan ${n1(mediana(abiertas.map(q=>q.jugado_s))/60)} min · en línea ${por(filas.filter(q=>q.en_linea).length,filas.length)}`)
tabla('Por día',['día',...FLUIDEZ,'sin cargar'],[...Map.groupBy(filas,q=>q.dia)].map(([d,v])=>[d,...fluidez(v),por(sinCargar(v).length,v.length)]))
tabla('Por equipo',['equipo',...FLUIDEZ],grupos(filas,q=>q.tipo??'?').map(([k,v])=>[k,...fluidez(v)]))
tabla('Por tarjeta gráfica',['tarjeta',...FLUIDEZ,'bajó de paso'],grupos(filas,q=>(q.gpu??'?')+' · '+(q.tipo??'?')).slice(0,25).map(([k,v])=>[k,...fluidez(v),por(v.filter(q=>q.bajadas).length,v.length)]))
tabla('Calidad escogida',['calidad',...FLUIDEZ],grupos(abiertas,q=>q.calidad??'?').map(([k,v])=>[k,...fluidez(v)]))
tabla('No terminan de cargar',['equipo','partidas','sin cargar','esperaron s','con error'],grupos(filas,q=>q.tipo??'?').map(([k,v])=>{const s=sinCargar(v);return [k,v.length,por(s.length,v.length),n1(mediana(s.map(q=>q.carga_ms))/1000),s.filter(q=>q.errores).length]}))
tabla('Primer error de la partida',['error','partidas'],grupos(filas.filter(q=>q.error),q=>q.error).slice(0,15).map(([k,v])=>[k,v.length]))
tabla('Zonas donde peor corre',['zona','partidas','cuadros/s'],grupos(filas.filter(q=>q.zona&&!q.limitado),q=>q.zona).map(([k,v])=>[k,v.length,mediana(v.map(q=>q.zona_fps))]).sort((a,b)=>a[2]-b[2]).slice(0,15).map(([a,b,c])=>[a,b,n1(c)]))
console.log(`\nWebGL perdido: ${filas.filter(q=>q.webgl==='perdido').length} · sin WebGL 2: ${filas.filter(q=>q.webgl==='no hay').length} · sin aviso de cierre (se cerró de golpe o sigue abierta): ${por(abiertas.filter(q=>!q.cierre).length,abiertas.length)}`)
