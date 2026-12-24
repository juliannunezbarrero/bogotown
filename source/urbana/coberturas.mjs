// La misma decisión que clasificar() de sectores.py, para los guiones de Node.
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {aJuego} from '../vacios/aerea.mjs'
const D=new URL('./',import.meta.url)
export const {areas:porId,campus,reglas}=JSON.parse(readFileSync(new URL('coberturas.json',D),'utf8'))
const cumple=(t,si)=>Object.entries(si).some(([k,v])=>v.includes(t[k]))
// Tipo de zona de un área (0 = no se pinta).
export function clasificar(t,id){
 if(porId[id])return porId[id][0]
 for(const r of reglas)if(cumple(t,r.si))return r.tipo
 return 0
}
// Áreas de OSM en metros del juego: {id, t, P}, con P = polígonos [exterior, ...huecos].
export function areas(ruta=new URL('datos/cobertura_osm.json.gz',D)){
 return JSON.parse(gunzipSync(readFileSync(ruta))).areas.map(([id,t,P])=>({id,t,P:P.map(p=>p.map(r=>r.map(([lo,la])=>aJuego(lo,la))))}))
}
