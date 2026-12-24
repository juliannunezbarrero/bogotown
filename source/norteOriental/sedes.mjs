// Lleva a dist/sedes.js las celdas de los módulos del norte oriental, según lo que cada uno toca.
//   node source/norteOriental/sedes.mjs
import {readFileSync,writeFileSync} from 'node:fs'
const F=new URL('../../dist/sedes.js',import.meta.url);let s=readFileSync(F,'utf8')
const A=await import('../../dist/norteOriental.js'),C=await import('../../dist/norteOrientalCementerios.js'),V=await import('../../dist/norteOrientalServicios.js'),U=await import('../../dist/norteOrientalCampus.js')
for(const [n,celdas] of [['norteOriental',A.celdasOriental],['norteOrientalCementerios',C.celdasCementerios],['norteOrientalServicios',V.celdasServicios],['norteOrientalCampus',U.celdasCampus]]){
 const linea=" [enCeldas('"+[...celdas].sort().join(' ')+"'),()=>import('./"+n+".js'),'dibujar'],",r=new RegExp(" \\[enCeldas\\('[^']*'\\),\\(\\)=>import\\('\\./"+n+"\\.js'\\),'dibujar'\\],")
 if(r.test(s))s=s.replace(r,linea);else s=s.replace(/( \[enCeldas\('[^']*'\),\(\)=>import\('\.\/norteOriental\.js'\),'dibujar'\],)/,'$1\n'+linea)
}
writeFileSync(F,s)
