// Losas de TransMilenio alrededor de la obra, para que obra.py no ponga nada encima: node source/calle13/losas_tm.mjs
import {writeFileSync} from 'node:fs'
import {rutas} from '../../dist/redTM.js'
import {calzadasDistritales} from '../../dist/operacionTM.js'
import {calzadasFaltantes} from '../../dist/recorridosTM.js'
import {calzadasRas} from '../../dist/estructurasTM.js'
import {calzadasZonas,fueraDeCalzadas} from '../../dist/crucesZonas.js'
const cerca=([x,z])=>x>-3300&&x<-2300&&z>7300&&z<8000,r=[]
const todas=[...fueraDeCalzadas([...calzadasDistritales,...calzadasFaltantes,...calzadasRas]),...calzadasZonas].map(([p,c])=>[p,c===2?3.17:1.69])
for(const {puntos,tramos} of rutas){let i=0;for(const [fin,c] of tramos){todas.push([puntos.slice(i,fin+1),c===2?3.17:1.69]);i=fin}}
for(const [p,w] of todas)for(let i=1;i<p.length;i++)if(cerca(p[i])||cerca(p[i-1]))r.push([...p[i-1].slice(0,2),...p[i].slice(0,2),w].map(v=>+v.toFixed(2)))
writeFileSync(new URL('losas_tm.json',import.meta.url),JSON.stringify(r)+'\n');console.log(r.length,'tramos de losa')
