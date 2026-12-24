// node source/prueba_enlaces.mjs
// Enlaza todos los módulos del juego sin ejecutarlos. Una importación que ya no existe
// deja el juego en «No se pudo cargar la cuadra» y node --check no la ve.
import {spawnSync} from 'node:child_process'
import {readFileSync,readdirSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import {join,dirname,resolve} from 'node:path'
import vm from 'node:vm'
const yo=fileURLToPath(import.meta.url),dist=resolve(process.argv[2]??join(dirname(yo),'../dist'))
if(!vm.SourceTextModule){
 const r=spawnSync(process.execPath,['--experimental-vm-modules','--no-warnings',yo,dist],{stdio:'inherit'})
 process.exit(r.status??1)
}
const mapa=JSON.parse(/<script type="importmap">([\s\S]*?)<\/script>/.exec(readFileSync(join(dist,'index.html'),'utf8'))[1]).imports
const texto=new Map(),fallas=[]
const leer=f=>{if(!texto.has(f))texto.set(f,readFileSync(f,'utf8'));return texto.get(f)}
async function probar(raiz){
 const mods=new Map(),context=vm.createContext({})
 const toma=f=>{if(!mods.has(f))mods.set(f,new vm.SourceTextModule(leer(f),{identifier:f,context,importModuleDynamically(){}}));return mods.get(f)}
 const m=toma(raiz)
 await m.link((s,r)=>toma(resolve(mapa[s]?dist:dirname(r.identifier),(mapa[s]??s).split('?')[0])))
 return [...mods.keys()]
}
// Las raíces son juego.js y lo que sólo se pide en marcha.
const vistos=new Set()
for(const f of ['juego.js',...readdirSync(dist).filter(f=>f.endsWith('.js')&&!f.endsWith('.min.js')).sort()]){
 const r=join(dist,f);if(vistos.has(r))continue
 try{for(const q of await probar(r))vistos.add(q)}catch(e){vistos.add(r);fallas.push(f+': '+e.message)}
}
if(fallas.length){console.error('Importaciones rotas:\n '+fallas.join('\n '));process.exit(1)}
console.log(`${vistos.size} módulos enlazan.`)
