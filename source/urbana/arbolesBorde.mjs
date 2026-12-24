// Árboles y bosques de las celdas del borde occidental, sacados de la imagen aérea.
//   node source/urbana/arbolesBorde.mjs
// Corre source/parques/cobertura.mjs (Esri World Imagery, sólo se mira) por bloques de celdas y guarda en
// datos/borde_arboles.json lo derivado: por celda, árboles [x, z, altura, variante] y contornos de bosque,
// en decímetros. Lo que caiga en vía, edificio o agua lo descarta ampliar.py.
// Los bloques ya hechos se conservan: borra el archivo para repetirlos.
import {readFileSync,writeFileSync,existsSync,unlinkSync} from 'node:fs'
import {spawnSync} from 'node:child_process'
import {RAIZ,Rejilla,leerCobertura,celdaDe,azar} from '../parques/comun.mjs'
const D=RAIZ+'source/urbana/datos/',salida=D+'borde_arboles.json'
const celdas=JSON.parse(readFileSync(D+'borde_celdas.json','utf8')),hecho=existsSync(salida)?JSON.parse(readFileSync(salida,'utf8')):{}
const bloques={}
for(const [i,j] of celdas)if(!hecho[i+'_'+j])(bloques[Math.floor(i/4)+'_'+Math.floor(j/4)]??=[]).push(i+'_'+j)
const guardar=()=>writeFileSync(salida,'{\n'+Object.keys(hecho).sort().map(k=>JSON.stringify(k)+':'+JSON.stringify(hecho[k])).join(',\n')+'\n}\n')
for(const ids of Object.values(bloques)){
 const sitio='borde_tmp',r=spawnSync(process.execPath,[RAIZ+'source/parques/cobertura.mjs',sitio,ids.join(',')],{encoding:'utf8'})
 if(r.status){console.log('FALLA',ids.join(' '),r.stderr.slice(-300));continue}
 console.log(ids.length,r.stdout.trim().slice(0,80))
 const cob=leerCobertura(sitio),R=new Rejilla(ids,1),copas=R.nueva(),bosque=R.nueva()
 unlinkSync(RAIZ+'source/parques/datos/cobertura_'+sitio+'.json')
 for(let k=0;k<copas.g.length;k++)copas.g[k]=bosque.g[k]=cob.clase[k]===2?1:0
 copas.abrir(1);bosque.cerrar(3).abrir(4)
 for(const id of ids)hecho[id]={arboles:[],bosque:bosque.contornos(id,700,2.2)}
 // De la copa más ancha a la más estrecha, separadas según su radio.
 const dist=copas.distancia(),orden=[],indice=new Map()
 for(let k=0;k<dist.length;k++)if(dist[k]>=2.5)orden.push(k)
 orden.sort((a,b)=>dist[b]-dist[a]||a-b)
 for(const k of orden){
  const [x,z]=R.centro(k),r=Math.min(5.5,Math.max(2.4,dist[k]*.9)),c=hecho[celdaDe(x,z)]
  if(!c||!ids.includes(celdaDe(x,z))||c.arboles.length>=300)continue
  const u=Math.floor(x/16),v=Math.floor(z/16);let libre=true
  for(let a=-1;a<=1&&libre;a++)for(let b=-1;b<=1&&libre;b++)for(const q of indice.get((u+a)+','+(v+b))??[])
   if(Math.hypot(q[0]-x,q[1]-z)<(q[2]+r)*1.05){libre=false;break}
  if(!libre)continue
  const q=u+','+v;if(!indice.has(q))indice.set(q,[]);indice.get(q).push([x,z,r])
  const rnd=azar(Math.round(x*10)*73856093^Math.round(z*10)*19349663)
  c.arboles.push([Math.round(x*10),Math.round(z*10),Math.max(5,Math.min(13,Math.round(r*2.3+rnd()*2-1))),Math.floor(rnd()*3)])
 }
 guardar()
}
console.log(Object.keys(hecho).length,'celdas',Object.values(hecho).reduce((s,c)=>s+c.arboles.length,0),'árboles',Object.values(hecho).reduce((s,c)=>s+c.bosque.length,0),'bosques')
