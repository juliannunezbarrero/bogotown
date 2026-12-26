// Deja los .bin de dist con la compresión gzip más apretada, sin cambiar lo que contienen.
//   node source/comprimir.mjs dist/autos dist/edificios              las carpetas o archivos que se le pasen
//   node source/comprimir.mjs --revisar dist/autos dist/edificios    no escribe; sale con 1 si alguno quedó crudo o por filas
// Los catálogos de dist/edificios que vengan con las caras por filas (de una rama vieja) pasan a columnas: mismos datos,
// un tercio menos. Las mallas cercanas de dist/autos se aprietan además con source/autos/apretar.mjs (la mitad), y las
// personas de dist/calle con source/personas/apretar.mjs (un 14 % menos). En dist/calle sólo se tocan las personas. Repetirlo no cambia nada; correrlo también después de unir ramas que toquen estos archivos.
// La red no comprime los .bin al servirlos (viajan tal cual están en el disco): tienen que ir comprimidos desde aquí.
// Correrlo después de source/autos/{juntar.py,medio.mjs}, que los escriben crudos, y de source/edificios_foto/compilar.py. Sólo sirve para archivos cuyo lector
// reconozca la firma gzip. Con libdeflate-gzip instalado (brew install libdeflate) quedan un 5 a 13 % más pequeños que con zlib.
import {readFileSync,writeFileSync,readdirSync,statSync,mkdtempSync,rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {gzipSync,gunzipSync} from 'node:zlib'
import {spawnSync} from 'node:child_process'
import {basename,dirname} from 'node:path'
import {apretar,estaApretada,ordenar} from './autos/apretar.mjs'
import {abrirMalla} from '../dist/autosReales.js'
import * as personas from './personas/apretar.mjs'
const args=process.argv.slice(2),revisar=args.includes('--revisar')
const archivos=args.filter(a=>a!=='--revisar').flatMap(a=>statSync(a).isDirectory()?readdirSync(a).map(n=>join(a,n)):[a]).filter(f=>f.endsWith('.bin'))
const esGzip=b=>b[0]===31&&b[1]===139&&b[2]===8
// Por archivos y no por tuberías: con la entrada por tubería el programa a veces se quedaba esperando para siempre.
const taller=mkdtempSync(join(tmpdir(),'comprimir-')),suelto=join(taller,'x');process.on('exit',()=>rmSync(taller,{recursive:true,force:true}))
let apretador=true
const comprimir=crudo=>{
 if(apretador){
  writeFileSync(suelto,crudo)
  const r=spawnSync('libdeflate-gzip',['-12','-f',suelto],{stdio:'ignore',timeout:60000})
  if(r.status===0)return readFileSync(suelto+'.gz')
  if(r.error?.code!=='ENOENT')throw Error('Falló libdeflate-gzip: '+(r.error?.message??r.status))
  apretador=false;console.warn('Sin libdeflate-gzip: comprimo con zlib, un 5 a 13 % más grande.')
 }
 return gzipSync(crudo,{level:9,memLevel:9})
}
// Mismo orden de columnas que lee edificiosFoto.js: 8 datos de toda cara, 7 más de las oblicuas y 3 de la normal.
const porFilas=t=>/^\{"(edificios|fachadas)":/.test(t.toString('latin1',0,16))&&t.includes('"caras":[')
function porColumnas(t){
 const d=JSON.parse(t),E=d.edificios??d.fachadas
 for(const id in E)if(E[id].caras){
  const {caras,...e}=E[id],columnas=Array.from({length:18},()=>[])
  for(const q of caras){
   if(q.length!==(q[0]<6?8:q[0]===6?15:18))throw Error('Cara de largo inesperado en '+id)
   q.forEach((v,j)=>columnas[j].push(v))
  }
  E[id]={...e,columnas}
 }
 // JSON.stringify escribe -0 como 0.
 return Buffer.from(JSON.stringify(d,(_,v)=>Object.is(v,-0)?JSON.rawJSON('-0.0'):v))
}
// Tabla de la malla cercana de un auto, si el archivo es de ésos.
const tablas=new Map()
function tablaAuto(f){
 const d=dirname(f)
 if(!tablas.has(d))tablas.set(d,basename(d)==='autos'?JSON.parse(readFileSync(join(d,'indice.json'))):{})
 return tablas.get(d)[basename(f,'.bin')]?.cerca
}
function persona(b){
 const n=personas.apretar(b)
 if(!personas.abrir(n).equals(b))throw Error('La persona apretada no abre igual')
 return n
}
async function apretada(b,tabla){
 const n=apretar(b,tabla)
 if(!Buffer.from(await abrirMalla(n.buffer.slice(n.byteOffset,n.byteOffset+n.length),tabla)).equals(ordenar(b,tabla)))throw Error('La malla apretada no abre igual')
 return n
}
let antes=0,despues=0,crudos=0,escritos=0
for(const f of archivos){
 const b=readFileSync(f),dentro=esGzip(b)?gunzipSync(b):b,filas=porFilas(dentro),tabla=tablaAuto(f),glb=basename(dirname(f))==='calle'&&dentro.toString('latin1',0,4)==='glTF',suelta=glb||!!tabla&&!estaApretada(dentro)
 if(!glb&&basename(dirname(f))==='calle'&&!personas.estaApretada(dentro))continue
 const crudo=revisar?dentro:filas?porColumnas(dentro):glb?persona(dentro):suelta?await apretada(dentro,tabla):dentro,rehacer=dentro===b||filas||suelta
 if(rehacer)crudos++
 antes+=b.length
 if(revisar)continue
 const n=comprimir(crudo)
 if(!gunzipSync(n).equals(crudo))throw Error('No quedó idéntico: '+f)
 // Los de filas cambian siempre; uno ya comprimido, sólo si baja de verdad: no llenar el historial de cambios sin provecho.
 if(filas||suelta||n.length<(rehacer?b.length:b.length*.99)){writeFileSync(f,n);escritos++;despues+=n.length}else despues+=b.length
}
if(revisar){if(crudos){console.error(crudos+' sin comprimir, sin apretar o por filas: corre  node source/comprimir.mjs '+args.filter(a=>a!=='--revisar').join(' '));process.exit(1)}console.log(archivos.length,'comprimidos')}
else console.log(`${archivos.length} archivos, ${escritos} escritos: ${(antes/1e6).toFixed(2)} → ${(despues/1e6).toFixed(2)} MB`)
