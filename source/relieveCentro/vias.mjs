// Calles a ras de las celdas del centro, en metros, para relieve.py: [[semiancho, clase, [[x,z],...]], ...]
//   node source/relieveCentro/vias.mjs
import {readFileSync,existsSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {asignarNiveles} from '../../dist/desniveles.js'
const r=[]
for(let i=-5;i<=9;i++)for(let j=26;j<=41;j++){
 const id=i+'_'+j,f=['urbana/','','norte/'].map(c=>new URL(`../../dist/ciudad/${c}${id}.bin`,import.meta.url)).find(existsSync)
 if(!f)continue
 const vias=JSON.parse(gunzipSync(readFileSync(f)))[0];asignarNiveles(vias,id)
 for(const v of vias)if(!v[6]&&v[3].length>1)r.push([v[0]/100,v[1],v[3].map(p=>[p[0]/10,p[1]/10])])
}
process.stdout.write(JSON.stringify(r))
