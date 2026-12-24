// Pasa la revisión de una tanda a aprobadas.json y pendientes.json. Después se corre pintar.mjs.
//   node source/vacios/aprobar.mjs <revision.json> <fuente>     (fuente: quién miró y cuándo)
// revision.json: [{id, decision, que_es, verde, notas, sitio, recorte?, recorte_2?, recorte_sugerido?}].
// decision 'pasto' aprueba la mancha entera; 'parcial', sólo su recorte (y recorte_2...), y lo que queda
// se anota en pendientes; 'pavimento' y 'pendiente' van sólo a pendientes, con su recorte_sugerido.
// x, z y area salen de clasificacion.json. Repetirlo reemplaza las mismas ids, sin duplicar.
import {readFileSync,writeFileSync} from 'node:fs'
const [archivo,fuente]=process.argv.slice(2)
if(!archivo||!fuente)throw Error('uso: aprobar.mjs <revision.json> <fuente>')
const datos=new URL('./datos/',import.meta.url),leer=f=>JSON.parse(readFileSync(f,'utf8'))
const escribir=(f,l)=>writeFileSync(new URL(f,datos),'[\n'+l.map(o=>' '+JSON.stringify(o)).join(',\n')+'\n]\n')
const poner=(l,o)=>{const k=l.findIndex(a=>a.id===o.id);k<0?l.push(o):l[k]=o}
const quitar=(l,id)=>{const k=l.findIndex(a=>a.id===id);if(k>=0)l.splice(k,1)}
const catalogo=new Map(leer(new URL('clasificacion.json',datos)).map(m=>[m.id,m]))
const aprobadas=leer(new URL('aprobadas.json',datos)),pendientes=leer(new URL('pendientes.json',datos)),cuenta={}
for(const r of leer(archivo)){
 const m=catalogo.get(r.id)
 if(!m)throw Error('la mancha '+r.id+' no está en el catálogo')
 if(!['pasto','parcial','pavimento','pendiente'].includes(r.decision))throw Error('decisión desconocida en '+r.id+': '+r.decision)
 const centro={x:m.x,z:m.z,area:m.area}
 cuenta[r.decision]=(cuenta[r.decision]||0)+1
 if(r.decision==='pasto'||r.decision==='parcial'){
  const partes=Object.keys(r).filter(k=>/^recorte(_\d+)?$/.test(k)).sort().map(k=>r[k])
  if(!partes.length===(r.decision==='parcial'))throw Error('recorte y decisión no cuadran en '+r.id)
  const o={id:r.id,cobertura:'pasto',motivo:`${r.que_es} (${fuente})`,...centro}
  if(partes.length)o.recorte=partes.length>1?partes:partes[0]
  poner(aprobadas,o)
 }else quitar(aprobadas,r.id)
 if(r.decision==='pasto'){quitar(pendientes,r.id);continue}
 const {id,decision,que_es,verde,notas,sitio}=r,o={id,decision,que_es,verde,notas,sitio,...centro,fuente}
 if(r.recorte_sugerido)o.recorte_sugerido=r.recorte_sugerido
 poner(pendientes,o)
}
escribir('aprobadas.json',aprobadas);escribir('pendientes.json',pendientes)
console.log(cuenta,'| aprobadas',aprobadas.length,'| pendientes',pendientes.length)
