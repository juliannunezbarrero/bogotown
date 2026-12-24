// El corredor (probar.mjs) sobre un repositorio de juguete: qué repite, qué salta y qué no se atreve a saltar.
import assert from 'node:assert/strict'
import {spawn,spawnSync} from 'node:child_process'
import {mkdirSync,mkdtempSync,readFileSync,rmSync,utimesSync,writeFileSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {fileURLToPath} from 'node:url'
const raiz=mkdtempSync(join(tmpdir(),'prueba-probar-')),cache=join(raiz,'cache'),corredor=fileURLToPath(new URL('probar.mjs',import.meta.url))
let tope='10000'
const pon=(n,t)=>{const f=join(raiz,n);writeFileSync(f,t);const h=Date.now()/1000-60;utimesSync(f,h,h)}
const corre=(...a)=>{const r=spawnSync(process.execPath,[corredor,'--raiz',raiz,'--cache',cache,'--carriles','2',...a],{encoding:'utf8',env:{...process.env,PROBAR_TOPE:tope}});return {salida:r.status,texto:r.stdout+r.stderr}}
const faltan=()=>corre('--que').texto.trim().split('\n').slice(0,-1).map(l=>l.trim().split(/\s+/)).map(p=>p.find(q=>/^[a-z]+[A-Z]?\w*$/.test(q)&&q!=='s')).sort().join(' ')
try{
 for(const d of ['source','dist','dist/celdas'])mkdirSync(join(raiz,d))
 pon('package.json','{"type":"module"}')
 pon('dist/uno.js','export const uno=1');pon('dist/dos.js','export const dos=2');pon('dist/zona.js','export const zona=3')
 pon('dist/dato.txt','a');pon('dist/celdas/1.bin','x');pon('dist/hilo.js',"import {readFileSync} from 'node:fs';readFileSync(new URL('./dos.js',import.meta.url));postMessage?.(1)")
 pon('source/prueba_importa.mjs',"import {uno} from '../dist/uno.js';if(uno!==1)throw Error('uno')")
 pon('source/prueba_lee.mjs',"import {readFile} from 'node:fs/promises';await readFile(new URL('../dist/dato.txt',import.meta.url))")
 pon('source/prueba_lista.mjs',"import {readdirSync} from 'node:fs';readdirSync(new URL('../dist/celdas/',import.meta.url))")
 pon('source/prueba_busca.mjs',"import {existsSync} from 'node:fs';existsSync(new URL('../dist/nuevo.js',import.meta.url))")
 // Como el arnés de carga: copia varios módulos y sólo usa uno.
 pon('source/prueba_copia.mjs',`import {copyFile,mkdtemp,rm} from 'node:fs/promises';import {tmpdir} from 'node:os';import {join} from 'node:path';import {pathToFileURL} from 'node:url'
 const t=await mkdtemp(join(tmpdir(),'juguete-'));for(const n of ['uno','zona'])await copyFile(new URL('../dist/'+n+'.js',import.meta.url),join(t,n+'.mjs'))
 await import(pathToFileURL(join(t,'uno.mjs')));await rm(t,{recursive:true})`)
 pon('source/prueba_hilo.mjs',"import {Worker} from 'node:worker_threads';await new Promise((f,m)=>new Worker(`import {readFileSync} from 'node:fs';readFileSync(new URL('../dist/dos.js','${import.meta.url}'))`,{eval:true}).on('exit',c=>c?m(c):f()))")
 pon('source/prueba_programa.mjs',"import {execFileSync} from 'node:child_process';execFileSync('true')")
 const todas='busca copia hilo importa lee lista programa'
 assert.equal(faltan(),todas)
 let r=corre();assert.equal(r.salida,0,r.texto)
 assert.equal(faltan(),'programa','lo que abre un programa ajeno se repite siempre')
 const cambia=(n,t,espero)=>{const antes=readFileSync(join(raiz,n),'utf8');pon(n,t);assert.equal(faltan(),espero,'al cambiar '+n);pon(n,antes);assert.equal(faltan(),'programa','al devolver '+n)}
 cambia('dist/uno.js','export const uno=1;','copia importa programa')
 cambia('dist/zona.js','export const zona=4','programa')
 cambia('dist/dos.js','export const dos=3','hilo programa')
 cambia('dist/dato.txt','b','lee programa')
 cambia('dist/celdas/1.bin','y','programa')
 cambia('source/prueba_lee.mjs','','lee programa')
 pon('dist/nuevo.js','');pon('dist/celdas/2.bin','');assert.equal(faltan(),'busca lista programa')
 // Una que falla: sale con error, muestra el motivo, y se vuelve a correr aunque nadie toque nada.
 pon('dist/uno.js','export const uno=5')
 r=corre();assert.equal(r.salida,1);assert.match(r.texto,/1 fallan: importa/);assert.match(r.texto,/Error: uno/)
 assert.equal(faltan(),'importa programa')
 pon('dist/uno.js','export const uno=1')
 // Falla acompañada y pasa sola: se dice.
 pon('source/prueba_nerviosa.mjs',"import {existsSync,writeFileSync} from 'node:fs';const f=process.env.PROBAR_RAIZ+'/marca';if(!existsSync(f)){writeFileSync(f,'');throw Error('ahora no')}")
 r=corre('nerviosa');assert.equal(r.salida,0,r.texto);assert.match(r.texto,/pasaron solas: nerviosa/)
 // Un turno abandonado no bloquea.
 writeFileSync(join(cache,'turno.json'),'{"pid":999999,"raiz":"/otra"}')
 r=corre('importa');assert.equal(r.salida,0,r.texto)
 // Una larga corre cuando cambia lo suyo; si cambia algo común queda pospuesta, y se dice.
 pon('dist/elDoradoX.js','export const x=1')
 pon('source/prueba_elDoradoAcceso.mjs',"import {x} from '../dist/elDoradoX.js';import {uno} from '../dist/uno.js'")
 assert.equal(corre('elDorado').salida,0)
 pon('dist/uno.js','export const uno=1;;');assert.match(corre('--que').texto,/elDoradoAcceso +cambió/,'corta: corre siempre')
 tope='1';r=corre('--que')
 assert.match(r.texto,/Pospuestas.*elDoradoAcceso/);assert.doesNotMatch(r.texto,/elDoradoAcceso +cambió/)
 assert.match(corre('--que','--final').texto,/elDoradoAcceso +cambió/,'antes de publicar no se pospone nada')
 pon('dist/elDoradoX.js','export const x=2');assert.match(corre('--que').texto,/elDoradoAcceso +cambió/)
 tope='10000'
 pon('dist/uno.js','export const uno=1')
 // Dos sesiones a la vez: la segunda espera a que termine la primera.
 pon('source/prueba_turno.mjs',"import {mkdirSync,rmdirSync} from 'node:fs';const d=process.env.PROBAR_RAIZ+'/ocupado';mkdirSync(d);await new Promise(r=>setTimeout(r,250));rmdirSync(d)")
 const dos=await Promise.all([1,2].map(()=>new Promise(f=>{let t='';const h=spawn(process.execPath,[corredor,'--raiz',raiz,'--cache',cache,'turno']);h.stdout.on('data',d=>t+=d);h.on('close',c=>f([c,t]))})))
 for(const [c,t] of dos){assert.equal(c,0,t);assert.doesNotMatch(t,/pasaron solas/)}
 assert.ok(dos.some(([,t])=>/Espero turno/.test(t)))
 assert.equal(corre('noexiste').salida,2)
 r=corre('--todo');assert.equal(r.salida,2,'--todo pide confirmación');assert.match(r.texto,/--final/);assert.doesNotMatch(r.texto,/por correr/)
 console.log('El corredor repite sólo lo que cambió.')
}finally{rmSync(raiz,{recursive:true,force:true})}
