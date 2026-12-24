// Triángulos por celda y nivel del módulo de Salmona. Con una ruta de dist mide otro módulo: medir_salmona.mjs [dist] [modulo]
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
const dist=process.argv[2]?new URL('file://'+process.argv[2]+'/'):new URL('../dist/',import.meta.url),modulo=process.argv[3]??'salmona'
globalThis.fetch=async p=>new Response(await readFile(new URL(String(p),dist)))
const T=await import(new URL('three.module.min.js',dist)),{altura,cargarPagina}=await import(new URL('relieve.js',dist)),m=await import(new URL(modulo+'.js',dist))
for(const id of (process.argv[4]??'7_28 7_37 7_38 8_37 8_38 6_28 -3_3 -4_3 -3_2 -4_2').split(' ')){
 let d;for(const c of ['urbana/','norte/',''])try{d=JSON.parse(gunzipSync(await readFile(new URL('ciudad/'+c+id+'.bin',dist))));break}catch{}
 if(!d)continue
 for(const p of d[1])for(const q of p[3]){q[0]/=10;q[1]/=10;await cargarPagina(...q)}
 const fila=[]
 for(const n of [0,1,2]){let c=0,t=performance.now();for(const _ of m.dibujar({face(a,p){c+=p.length-2},box(){c+=12},rod(){c+=14}},{id},n,d,altura,T,{}));fila.push(c+' tri '+(performance.now()-t).toFixed(0)+' ms')}
 console.log(id,fila.join(' · '))
}
