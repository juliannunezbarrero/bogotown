import {tableros} from '../dist/tableros.js'
import {pasosInferiores} from '../dist/crucesZonas.js'
import {datosPasarelas} from '../dist/pasarelasDatos.js'
import {plano94} from '../dist/ramales94.js'
import {ejesPeatonalesVirrey} from '../dist/virrey.js'
import {ejeMetro} from '../dist/metroDatos.js'
import {ferrocarrilPorSector,senderosCruces} from '../dist/crucesEspecialesDatos.js'
const ejes=[]
for(const t of tableros)ejes.push({tipo:'vehiculo_superior',nombre:t[0],osm_nombre:t[1],bus:t[5],puntos:t[7].map(p=>p.slice(0,2))})
for(const [nombre,rutas] of pasosInferiores)for(const r of rutas)ejes.push({tipo:r[7]?'peatonal_inferior':'vehiculo_inferior',nombre,puntos:r[5].map(p=>p.slice(0,2))})
for(const [nombre,, ,piezas] of datosPasarelas)for(const [tipo,,puntos] of piezas)ejes.push({tipo:'peatonal_'+tipo,nombre,puntos:puntos.map(p=>p.slice(0,2))})
for(const [,,puntos] of plano94.rasantes)ejes.push({tipo:'vehiculo_inferior',nombre:'Calle 94 · deprimido',puntos:puntos.map(p=>p.slice(0,2))})
for(const puntos of ejesPeatonalesVirrey)ejes.push({tipo:'peatonal_footway',nombre:'Canal El Virrey',puntos})
ejes.push({tipo:'ferroviario_superior',nombre:'Metro · Línea 1',puntos:ejeMetro})
for(const vias of Object.values(ferrocarrilPorSector))for(const puntos of vias)ejes.push({tipo:'ferroviario_superficie',nombre:'Ferrocarril de La Sabana',puntos})
for(const [,sendas] of Object.values(senderosCruces))for(const [,eje] of sendas)ejes.push({tipo:'peatonal_superficie',nombre:'Autopista Norte · ciclorruta',puntos:eje.map(p=>p.map(n=>n/10))})
process.stdout.write(JSON.stringify(ejes))
