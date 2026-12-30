// Renueva la caché del navegador sólo para las celdas que cambiaron desde la última versión publicada.
//   node source/versionar_celdas.mjs [commit base, por omisión el primero del repo] [--revisar]
// --revisar no escribe: lista lo que cambiaría y sale con 1.
// Compara con git los .bin de celdas (también los que aún no tienen commit) y escribe la lista en
// dist/ciudad.js, entre las marcas CELDAS4. Si dos ramas chocan ahí, se resuelve corriéndolo otra vez.
import {readFileSync,writeFileSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
import {fileURLToPath} from 'node:url'
const RAIZ=fileURLToPath(new URL('../',import.meta.url)),base=process.argv.slice(2).find(a=>a!=='--revisar')||execFileSync('git',['rev-list','--max-parents=0','HEAD'],{cwd:fileURLToPath(new URL('../',import.meta.url)),encoding:'utf8'}).trim().split('\n').at(-1)
const revisar=process.argv.includes('--revisar'),viejos=[]
const escribir=(ruta,texto)=>{viejos.push(ruta.replace(RAIZ,''));if(!revisar)writeFileSync(ruta,texto)}
const filas=new Map(),puestas=/CELDAS4 inicio[^\n]*\n[^`]*`([^`]*)`/.exec(readFileSync(RAIZ+'dist/ciudad.js','utf8'))?.[1]||''
for(const f of puestas.split('\n')){const [i,z]=f.split(':');if(z)filas.set(+i,z.split(',').map(Number))}
for(const f of execFileSync('git',['diff','--name-only',base,'--','dist/ciudad'],{cwd:RAIZ,encoding:'utf8',maxBuffer:1<<26}).split('\n')){
 const m=/^dist\/ciudad\/(?:urbana\/|norte\/)?(-?\d+)_(-?\d+)\.bin$/.exec(f)
 if(m){if(!filas.has(+m[1]))filas.set(+m[1],[]);filas.get(+m[1]).push(+m[2])}
}
// Una columna por entrada: 'i:z,z,z'.
const lineas=[];let n=0
for(const i of [...filas.keys()].sort((a,b)=>a-b)){const z=[...new Set(filas.get(i))].sort((a,b)=>a-b);n+=z.length;lineas.push(i+':'+z.join(','))}
const ruta=RAIZ+'dist/ciudad.js',s=readFileSync(ruta,'utf8'),marca=/( \/\/ CELDAS4 inicio[^\n]*\n)[\s\S]*?( \/\/ CELDAS4 fin)/
if(!marca.test(s))throw Error('Faltan las marcas CELDAS4 en dist/ciudad.js')
const nuevo=s.replace(marca,(_,a,b)=>a+' const celdas4=new Set(`'+lineas.join('\n')+'`.split(\'\\n\').flatMap(f=>{const [i,z]=f.split(\':\');return z?z.split(\',\').map(j=>i+\'_\'+j):[]}))\n'+b)
if(nuevo!==s)escribir(ruta,nuevo)
console.log('celdas con caché nueva',n)

// Los cambios de agua y zonas también afectan al atlas del minimapa.
const mapa=RAIZ+'dist/mapa.js',antes=readFileSync(mapa,'utf8')
const {createHash}=await import('node:crypto')
const sello=createHash('sha256').update(readFileSync(RAIZ+'dist/ciudad/urbana/atlas.bin')).digest('hex').slice(0,10)
const marcaAtlas=/\?atlas=[a-f0-9]{10}/
if(!marcaAtlas.test(antes))throw Error('Falta la versión del atlas urbano')
const despues=antes.replace(marcaAtlas,'?atlas='+sello)
if(despues!==antes)escribir(mapa,despues)
const red=RAIZ+'dist/rutas.js',traza=readFileSync(red,'utf8'),marcaRed=/\?rutas=[a-f0-9]{10}/
if(!marcaRed.test(traza))throw Error('Falta la versión de la red de rutas')
const nuevaRed=traza.replace(marcaRed,'?rutas='+createHash('sha256').update(readFileSync(RAIZ+'dist/ciudad/rutas.bin')).digest('hex').slice(0,10))
if(nuevaRed!==traza)escribir(red,nuevaRed)

// Una celda ya publicada como ?arbolado=4 puede cambiar otra vez. A partir
// de V8.0.46 usar el contenido para distinguir también esas revisiones.
const listadas=(modulo,nombre,carpeta)=>Object.keys(JSON.parse(new RegExp('const '+nombre+'=(\\{[^}]*\\})').exec(readFileSync(RAIZ+'dist/'+modulo+'.js','utf8'))[1])).map(k=>'dist/ciudad/'+carpeta+k+'.bin')
const cambios=[...listadas('ciudad','versionesUrbanas','urbana/'),...listadas('relieve','versionesTerreno',''),
 ...execFileSync('git',['diff','--diff-filter=AM','--name-only',base,'--','dist/ciudad'],{cwd:RAIZ,encoding:'utf8'}).split('\n')]
const terreno={},urbanas={}
for(const archivo of new Set(cambios)){
 const m=/^dist\/ciudad\/(siluetasMedias|mdt\/-?\d+_-?\d+|urbana\/(?:mdt\/)?(?:-?\d+_-?\d+|horizonte|perfil))\.bin$/.exec(archivo)
 if(!m)continue
 const hash=createHash('sha256').update(readFileSync(RAIZ+archivo)).digest('hex').slice(0,10)
 if(/^urbana\/-?\d/.test(m[1]))urbanas[m[1].slice(7)]=hash
 else terreno[m[1]]=hash
}
for(const [archivo,nombre,valores] of [['ciudad','versionesUrbanas',urbanas],['relieve','versionesTerreno',terreno]]){
 const path=RAIZ+'dist/'+archivo+'.js',original=readFileSync(path,'utf8')
 const patron=new RegExp('const '+nombre+'=\\{[^}]*\\}')
 if(!patron.test(original))throw Error('Falta '+nombre)
 const modificado=original.replace(patron,'const '+nombre+'='+JSON.stringify(valores))
 if(modificado!==original)escribir(path,modificado)
}

// La geometría y las coordenadas UV sólo son válidas junto a su WebP.
const rutaFotos=RAIZ+'dist/edificiosFoto.js',fotos=readFileSync(rutaFotos,'utf8')
const {gunzipSync}=await import('node:zlib')
const versionesFoto={}
for(const id of JSON.parse(fotos.match(/export const celdasFoto=new Set\((".*?")\.split/)[1]).split(' ')){
 const nombre=RAIZ+'dist/edificios/'+id
 const bin=readFileSync(nombre+'.bin'),hash=createHash('sha256').update(bin)
 if(JSON.parse(gunzipSync(bin)).atlas)hash.update(readFileSync(nombre+'.webp'))
 versionesFoto[id]=hash.digest('hex').slice(0,10)
}
const nuevas=fotos.replace(/const versionesFoto=\{[^}]*\}/,'const versionesFoto='+JSON.stringify(versionesFoto))
if(nuevas!==fotos)escribir(rutaFotos,nuevas)
if(revisar&&viejos.length){console.log('sin actualizar:',viejos.join(' '));process.exitCode=1}
