// node source/auditar_semaforos.mjs [--csv=/ruta/informe.csv]
// Barrido del inventario del juego, sin red ni capturas. Ejecuta la colocación
// real hasta los postes. Omite el resto del mobiliario y los accesos de garajes
// generados por las fachadas, que se prueban aparte en sectores completos.
import {readFileSync,readdirSync,writeFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {preparar} from './prueba_carga.mjs'
import {sectorUrbano} from '../dist/urbana.js'
import {sectoresNorte} from '../dist/extensionNorte.js'
import {sobraSemaforo} from '../dist/semaforosDatos.js'
import {control63} from '../dist/glorieta63.js'
import assert from 'node:assert/strict'
const base=new URL('../dist/',import.meta.url)
const codigo=readFileSync(new URL('arborizacion.js',base),'utf8')
const corte=' if(nodos.length)yield'
assert.ok(codigo.includes(corte))
const arborizacion=codigo.replace(corte,' return')+'\nexport {equipar}'
const {cargar,limpiar,T}=await preparar(true,null,{arborizacion})
const {abrir}=await cargar('ciudad'),{equipar}=await cargar('arborizacion')
const {crearMovilidad,fase}=await cargar('movilidad'),{senales}=await cargar('semaforos')
const inventario=new Set(),locales=new Map(),asociados=new Map()
const filas=['sector,x,z,estado,x_poste,z_poste,latitud,longitud']
const balance={sectores:0,registros:0,unicos:0,postes:0,vehiculares:0,peatonales:0,sinPoste:0,accesos:0,inversos:0,sobreCalzada:0,pruebas:0}
const scene=new T.Scene(),m=crearMovilidad([],[]),dibujar=senales(T,scene,()=>0,m)
const lentes=scene.children.at(-1)
function comprobar(g,p){
 scene.add(g)
 m.avanzar(p,0);dibujar(p)
 const caras=g.userData.semaforos
 if(!caras?.length){scene.remove(g);return}
 const porLinea=new Map()
 for(let i=0;i<caras.length;i+=7)if(caras[i+4]<2){
  const linea=caras.lineas?.get(i)
  if(!porLinea.has(linea))porLinea.set(linea,i/7)
 }
 const accesos=(m.accesos??[]).filter(a=>a.cruce)
 balance.accesos+=accesos.length
 if(m.accesos)assert.equal(accesos.length,porLinea.size)
 // Verificar un ciclo completo de cada color con las lentes instanciadas.
 // Se aísla cada acceso para que una segunda luz aguas abajo no tape el fallo.
 for(let t=0;t<48;t++){
  m.avanzar(p,1);dibujar(p)
  let j=0
  for(const k of porLinea.values()){
   const a=accesos[j++]
   if(!a)continue
   const estado=fase(m.reloj,a.cruce,a.principal)
   assert.equal(lentes.geometry.attributes.celda.array[k*3+estado],0)
   const q={x:a.x-4*a.u,z:a.z-4*a.v,a:Math.atan2(a.u,-a.v),marcha:0}
   m.accesos.length=1;m.accesos[0]=a
   const limite=m.regular(q)
   assert.equal(limite===Infinity,estado===2)
   balance.pruebas++
  }
  if(accesos.length){m.accesos.length=0;m.accesos.push(...accesos)}
 }
 scene.remove(g)
}
try{
 for(const dir of ['','norte/','urbana/']){
  const carpeta=new URL('ciudad/'+dir,base)
  for(const archivo of readdirSync(carpeta).sort()){
   if(!/^-?\d+_-?\d+\.bin$/.test(archivo))continue
   const id=archivo.slice(0,-4),[i,j]=id.split('_').map(Number)
   if(dir!==(sectorUrbano(i,j)?'urbana/':sectoresNorte.has(id)?'norte/':''))continue
   const raw=JSON.parse(gunzipSync(readFileSync(new URL(archivo,carpeta))))
   balance.sectores++
   if(!raw[5].some(([t])=>t===1))continue
   raw[5]=raw[5].filter(([t,x,z])=>t!==1||!sobraSemaforo(x/10,z/10)||control63([x/10,z/10]))
   for(const [tipo,x,z] of raw[5])if(tipo===1){
    balance.registros++
    inventario.add(x/10+','+z/10)
   }
   const d=abrir(raw,id),g=new T.Group(),postes=[]
   const b={g,rod(_,color,a){if(color===0xe3af32&&a[1]===.1)postes.push(a)},face(){},box(){}}
   for(const [tipo,x,z] of d[5])if(tipo===1){
    let cerca=false,superficie=false
    for(const [cm,,,r,,tunel,nivel] of d[0])for(let k=1;k<r.length;k++){
     const [A,B]=r[k-1],[C,D]=r[k],L=Math.hypot(C-A,D-B)
     if(L<.05)continue
     const U=(C-A)/L,V=(D-B)/L,t=Math.min(L,Math.max(0,(x-A)*U+(z-B)*V))
     if(Math.hypot(x-A-U*t,z-B-V*t)>cm/100+2)continue
     cerca=true
     if(!tunel&&!nivel)superficie=true
    }
    locales.set(x+','+z,superficie?'sin ubicación libre':cerca?'desnivel':'sin vía próxima')
   }
   for(const _ of equipar(b,d,1)){}
   const caras=g.userData.semaforos??[]
   let k=0
   for(let a=0;a<caras.length;a+=7){
    if(caras[a+4]===2){balance.peatonales++;continue}
    balance.vehiculares++
    if(caras[a+4]!==1)continue
    const [x,,z]=postes[k++],u=caras[a+5],v=caras[a+6]
    const {origen}=caras.lineas.get(a)
    const clave=origen.join(',')
    assert.ok(!asociados.has(clave),'Dos postes para el registro '+clave)
    asociados.set(clave,[id,x,z])
    let sobre=false,inverso=false,correcto=false
    for(const [cm,,,r,unico,tunel,nivel] of d[0]){
     if(tunel||nivel)continue
     for(let l=1;l<r.length;l++){
      const [A,B]=r[l-1],[C,D]=r[l],L=Math.hypot(C-A,D-B)
      if(L<.05)continue
      const U=(C-A)/L,V=(D-B)/L,t=Math.min(L,Math.max(0,(x-A)*U+(z-B)*V))
      const borde=Math.hypot(x-A-t*U,z-B-t*V)-cm/100
      if(borde<-.01)sobre=true
      if(borde>3.6||Math.abs(u*U+v*V)<.8)continue
      if(unico&&u*U+v*V<0)inverso=true
      else correcto=true
     }
    }
    if(sobre)balance.sobreCalzada++
    if(inverso&&!correcto)balance.inversos++
   }
   assert.equal(k,postes.length)
   balance.postes+=k
   comprobar(g,{x:i*256,z:j*256-115})
  }
 }
 balance.unicos=inventario.size
 for(const clave of inventario){
  const [x,z]=clave.split(',').map(Number)
  const punto=asociados.get(clave)
  if(!punto)balance.sinPoste++
  // Inversa de la transformación de source/osm.py.
  const d=.889**2+.4579**2
  const lat=4.6771797-(.4579*x+.889*z)/(110585*d)
  const lon=-74.0526848+(.889*x-.4579*z)/(110954*d)
  filas.push([punto?.[0]??Math.round(x/256)+'_'+Math.round((z+115)/256),x,z,punto?'asociado':locales.get(clave)??'sin registro en celda propia',punto?.[1]?.toFixed(2),punto?.[2]?.toFixed(2),lat.toFixed(7),lon.toFixed(7)].join(','))
 }
 console.log(balance)
 assert.equal(balance.sobreCalzada,0)
 assert.equal(balance.inversos,0)
 assert.equal(balance.postes,balance.accesos)
 assert.equal(balance.postes+balance.sinPoste,balance.unicos)
 const csv=process.argv.find(s=>s.startsWith('--csv='))
 if(csv)writeFileSync(csv.slice(6),filas.join('\n')+'\n')
}finally{await limpiar()}
