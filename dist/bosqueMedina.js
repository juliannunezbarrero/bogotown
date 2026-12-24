// Bosque Medina, arriba de la Séptima, de la 131 a la 134: portería, casas, apartamentos, torres y arboleda.
// Las fichas salen de source/bosqueMedina/datos.py.
// Sólo exteriores por tipo de casa. Las piezas son de barriosLadera.js, para los demás barrios de esta ladera.
import * as datos from './bosqueMedinaDatos.js'
import {barrio} from './barriosLadera.js'
const b=barrio({...datos,pasto:{'3_-18':0x688967,'4_-17':0x688967,'4_-18':0x688967}})
export const {celdas:celdasBosqueMedina,sustituye,arboladoOnce,murosInstitucionales,dibujar}=b
