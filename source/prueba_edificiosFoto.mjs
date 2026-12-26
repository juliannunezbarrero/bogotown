// node source/prueba_edificiosFoto.mjs
import {createHash} from 'node:crypto'
import assert from 'node:assert/strict'
import {readFile,readdir} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import {sectorUrbano} from '../dist/urbana.js'
import {calles} from '../dist/calles.js'
import {preparar} from './prueba_carga.mjs'
// En la 15 con 115 el lote estaba bien, pero la fachada recta invadía un carril.
// Medir la malla que recibe el juego, incluidas las escaleras y marquesinas.
function comprobarRetiro15(dibujarFoto,datos,vias){
 const tramos=[]
 for(const [ancho,,nombre,r] of vias){
  if(nombre!=='Avenida Carrera 15')continue
  for(let i=1;i<r.length;i++){
   const [x,z]=r[i-1],dx=r[i][0]-x,dz=r[i][1]-z
   if(dx||dz)tramos.push({x,z,dx,dz,r2:dx*dx+dz*dz,radio:ancho/100})
  }
 }
 let libre=Infinity
 const lote={face(_,p){
  for(const [x,,z] of p)for(const t of tramos){
   const a=x*10-t.x,b=z*10-t.z
   const u=Math.max(0,Math.min(1,(a*t.dx+b*t.dz)/t.r2))
   libre=Math.min(libre,Math.hypot(a-u*t.dx,b-u*t.dz)/10-t.radio)
  }
 }}
 for(const paso of dibujarFoto(lote,{datos:{...datos,atlas:false}},550686032,2)){}
 assert.ok(Number.isFinite(libre)&&libre>=2,'Retiro de la calzada en la 15 con 115 (m): '+libre)
}

// En las carreras 9 y 11 y en la calle 26 hay lotes en diagonal y esquinas. Verificar las
// transversales y los vuelos de las ventanas, no sólo la huella del predio.
const revisarCalzada=new Set()
// Sólo las caras con gálibo suficiente pueden pasar sobre el acceso de cada estación.
const marquesinas=new Map([['2218092128','Vía de servicio'],['2219140640','Ingreso a EDS']])
function comprobarCalzadas(dibujarFoto,datos,vias,codigo){
 const puntos=[],altas=new Set(),acceso=marquesinas.get(String(codigo)),sector={datos:{...datos,atlas:false}}
 let x0=Infinity,x1=-Infinity,z0=Infinity,z1=-Infinity
 const lote={face(_,cara){
  const elevada=acceso&&cara.every(p=>p[1]>=4.7)
  for(const [x,,z] of cara){
   if(elevada)altas.add(puntos.length)
   x0=Math.min(x0,x);x1=Math.max(x1,x);z0=Math.min(z0,z);z1=Math.max(z1,z)
   puntos.push(x,z)
  }
 }}
 for(const n of [0,1,2])for(const _ of dibujarFoto(lote,sector,codigo,n)){}
 for(const [cm,,nombre,r,,,nivel] of vias){
  if(nivel)continue
  const radio=cm/100
  for(let i=1;i<r.length;i++){
   const x=r[i-1][0]/10,z=r[i-1][1]/10,u=r[i][0]/10,v=r[i][1]/10
   if(Math.max(x,u)+radio<x0||Math.min(x,u)-radio>x1||
      Math.max(z,v)+radio<z0||Math.min(z,v)-radio>z1)continue
   const dx=u-x,dz=v-z,l2=dx*dx+dz*dz
   if(!l2)continue
   for(let j=0;j<puntos.length;j+=2){
    if(acceso&&nombre===acceso&&altas.has(j))continue
    const a=puntos[j]-x,b=puntos[j+1]-z,t=Math.min(1,Math.max(0,(a*dx+b*dz)/l2))
    if((a-t*dx)**2+(b-t*dz)**2<radio**2)assert.fail(codigo+' invade '+nombre+' en el nivel de la calle')
   }
  }
 }
}

// Comprobar contra las fichas para detectar también un rótulo que nunca llegó al binario.
const perfiles=new Map(),planosPorPredio=new Map()
let logosSeptima=0
for(const corredor of ['carrera15-norte','carrera7','carrera11','calle94','calle92','calle85','calle72','calle116','calle127','autopista-norte-sur','autopista-sur-norte','carrera11-norte','carrera9','calle26-centro','calle26-norte','calle26-sur','carrera7-norte','zona-t','parque-93','bonaventto-pasadena','torres','calle100','carrera68','esperanza']){
 const raiz=new URL('./edificios_foto/'+corredor+'/',import.meta.url)
 for(const nombre of await readdir(raiz)){
  if(!nombre.endsWith('.json'))continue
  const id=nombre.slice(0,-5),{logos}=JSON.parse(await readFile(new URL(nombre,raiz),'utf8'))
  if(corredor==='carrera9'||corredor==='carrera11-norte'||corredor==='torres'||corredor==='carrera7-norte'||corredor==='zona-t'||corredor==='carrera68'||corredor==='esperanza'||corredor==='calle100'||corredor==='bonaventto-pasadena'||corredor==='parque-93'||corredor.startsWith('calle26-'))revisarCalzada.add(id)
  const oblicuos=logos.filter(g=>g.perfil)
  if(oblicuos.length)perfiles.set(id,oblicuos)
  if(corredor!=='carrera15-norte'){
   if(corredor==='carrera7')logosSeptima+=logos.length
   planosPorPredio.set(id,logos.filter(g=>!g.perfil))
  }
 }
}
const {cargar,construirSector,mats,limpiar}=await preparar()
const anterior=globalThis.Image
// calle116.js dibuja un rótulo con Path2D, que Node no trae.
globalThis.Path2D??=class{}
try{
 const mod=await cargar('edificiosFoto')
 const {addMat}=await cargar('render')
 addMat('concretoFoto','concrete_wall_004')
 addMat('ladrilloFoto','red_bricks_04')
 // Para probar la distribución, pasar el directorio dist extraído del tar.
 const local=globalThis.fetch
 const fetchLocal=async url=>{
  const archivo=url.split('?')[0]
  if(process.argv[2]&&/^edificios\/-?\d+_-?\d+\.bin$/.test(archivo))
   return new Response(await readFile(process.argv[2]+'/'+archivo))
  return local(url)
 }
 // Armar las 591 cuadras completas, con su suelo y sus árboles, costaba más de la mitad de
 // la batería, y eso lo revisan otras pruebas. Se arma una muestra; en las demás se dibujan
 // sólo sus edificios. `probar.mjs --todo` las arma todas.
 const completas=new Set([...mod.celdasFoto].filter((id,i)=>process.env.PROBAR_A_FONDO||i%24===0||['0_1','0_4','1_4','0_-8'].includes(id)))
 let vertices=0
 const soloFotos={face(m,p){
  assert.ok(mats[m]?.isMaterial||m.startsWith('letreros_'),'Material '+m)
  for(const v of p)if(!Number.isFinite(v[0]+v[1]+v[2]))assert.fail('Vértice inválido en '+m)
  vertices+=p.length
 }}
 let llamadas=0,decodificar,imagenes=0,ruta,imagen
 const ids=new Set(),sinFoto=[]
 // La Gobernación ya no usa su modelo de fotos (salitreA.js): sin perfiles que revisar.
 for(const m of [perfiles,planosPorPredio,revisarCalzada])m.delete('2214843905')
 globalThis.Image=class{
  set src(url){
   this.ruta=url
   if(url.startsWith('edificios/')){imagenes++;imagen=this}
  }
  get src(){return this.ruta}
  decode(){return this===imagen?new Promise(r=>{decodificar=r}):Promise.resolve()}
 }
 globalThis.fetch=async url=>{llamadas++;return new Response('',{status:404})}
 assert.equal(await mod.prepararFotos('0_1'),false)
 assert.equal(mod.separarFotos('0_1',[]),null)
 globalThis.fetch=url=>{llamadas++;ruta=url;return fetchLocal(url)}
 for(const id of mod.celdasFoto){
  const previas=llamadas
  assert.deepEqual(await Promise.all([mod.prepararFotos(id),mod.prepararFotos(id)]),[true,true])
  assert.equal(llamadas,previas+1)
  const [i,j]=id.split('_').map(Number)
  const carpeta=sectorUrbano(i,j)?'urbana/':Math.max(Math.abs(i),Math.abs(j))>11?'norte/':''
  const d=JSON.parse(gunzipSync(await readFile(new URL('../dist/ciudad/'+carpeta+id+'.bin',import.meta.url))))
  const original=d[1].length,f=mod.separarFotos(id,d)
  if(!f){ // todos sus predios se rehicieron a mano
   const propios=d[1].filter(p=>mod.rehechos.has(p[0])).length;assert.ok(propios>0,id+' sin ningún edificio de foto');sinFoto.push(id);continue
  }
  if(id==='0_-8')comprobarRetiro15(mod.dibujarFoto,f.datos,d[0])
  assert.equal(d[1].length,original)
  assert.equal(f.sinAvisos[1].length,original)
  assert.equal(f.quitar(f.sinAvisos)[1].length+f.predios.length,original)
  if(completas.has(id))await calles.preparar(id)
  const calle=completas.has(id)?calles.modelo(id):null
  if(id==='0_4'||id==='1_4')assert.ok(calle)
  const [x,z]=f.predios[0][3][0]
  let caras=0,apoyos=0
  const filtro=f.fueraDe({face(){caras++},apoyoSalto(){apoyos++}})
  for(const [a,h] of [[x,2],[x,.2],[x+1e5,2]]){
   filtro.face('solid',[[a,h,z],[a+.1,h,z],[a,h,z+.1]])
   if(h>1)filtro.apoyoSalto('solid',a,h,z,1,1,1,0)
  }
  assert.equal(caras,2)
  assert.equal(apoyos,1)
  // Se dibujan a mano: dos floristerías del Virrey (surVirrey.js), la Gobernación (salitreA.js), la Clínica Colombia, la Reina Sofía, el Teatro Patria y Posgrados.
  const aMano=new Set(['1427858084','239001915','2214843905','2212722177','2212722181','1247504717','2025506603','1325069044','2216764936'])
  for(const k of mod.rehechos)aMano.add(String(k)) // casas y bloques que un barrio dibuja a mano
  for(const k of aMano){revisarCalzada.delete(k);planosPorPredio.delete(k)}
  assert.equal(f.predios.length,Object.keys(f.datos.edificios).filter(k=>!aMano.has(k)).length)
  for(const [codigo] of f.predios){
   assert.ok(!ids.has(codigo));ids.add(codigo)
   if(revisarCalzada.delete(String(codigo)))comprobarCalzadas(mod.dibujarFoto,f.datos,d[0],codigo)
   const planos=planosPorPredio.get(String(codigo))
   if(planos){
    const caras={izq:0,der:1,frente:4,fondo:5}
    const candidatas=f.datos.edificios[codigo].logos.filter(q=>q[0]!==8)
    for(const g of planos){
     const limites=[Math.min(g.a0,g.a1),Math.max(g.a0,g.a1),Math.min(g.y0,g.y1),Math.max(g.y0,g.y1)].map(v=>Math.round(v*100))
     const i=candidatas.findIndex(q=>q[0]===caras[g.cara]&&limites.every((v,j)=>v===q[j+1]))
     assert.ok(i>=0,'Falta SVG en '+codigo+' '+g.cara+' '+limites)
     candidatas.splice(i,1)
    }
    planosPorPredio.delete(String(codigo))
   }
   const rotulos=perfiles.get(String(codigo))??[]
   const tramos=f.datos.edificios[codigo].logos.filter(q=>q[0]===8)
   let i=0
   for(const {perfil,y0,y1} of rotulos){
    for(let j=1;j<perfil.length;j++){
     const q=tramos[i++]
     assert.ok(q,codigo)
     for(const [k,p] of [[1,perfil[j-1]],[3,perfil[j]]]){
      assert.ok(Math.hypot(q[k]/100-p[0],q[k+1]/100-p[1])<.035,codigo)
     }
     assert.deepEqual(q.slice(5,7),[Math.round(y0*100),Math.round(y1*100)])
     assert.ok(q[8]>q[7]&&q[10]>q[9],codigo)
     if(j>1)assert.equal(q[7],tramos[i-2][8],codigo)
    }
   }
   assert.equal(i,tramos.length,codigo)
   perfiles.delete(String(codigo))
   for(const q of f.datos.edificios[codigo].logos)assert.ok(q.slice(-4).every(u=>u>=0&&u<=1))
  }
  const atlas=Object.values(f.datos.edificios).some(e=>e.logos.length>0)
  assert.equal(f.datos.atlas,atlas,id)
  const bin=await readFile(new URL('../dist/edificios/'+id+'.bin',import.meta.url))
  const hash=createHash('sha256').update(bin)
  if(atlas)hash.update(await readFile(new URL('../dist/edificios/'+id+'.webp',import.meta.url)))
  const sello='?v='+hash.digest('hex').slice(0,10)
  assert.equal(ruta,'edificios/'+id+'.bin'+sello)
  if(!completas.has(id)){
   const sector={datos:{...f.datos,atlas:false}}
   for(const [codigo] of f.predios){
    const previos=vertices
    for(const _ of mod.dibujarFoto(soloFotos,sector,codigo,2)){}
    assert.ok(vertices>previos,codigo+' no dibuja nada')
   }
   continue
  }
  const antes=imagenes
  for(const n of [0,1,2]){
   const g=await construirSector(id,n,null,null,null,mod,calle)
   g.userData.liberarCalle?.()
   for(const o of g.children){
    assert.ok(o.material?.isMaterial&&Number.isFinite(o.geometry.boundingSphere.radius),id)
    o.geometry.dispose()
   }
   assert.equal(imagenes,antes+(atlas?n:0),id)
   if(!atlas){assert.equal(mats['letreros_'+id],undefined);continue}
   if(n>0){
    assert.equal(imagen.src,'edificios/'+id+'.webp'+sello)
    const key='letreros_'+id
    assert.equal(mats[key].userData.usuariosFoto,1)
    const mapa=mats[key].map,version=mapa.version
    if(id==='0_1')g.userData.liberarLetrerosFoto()
    decodificar();await new Promise(setImmediate)
    assert.equal(mapa.version,version+Number(id!=='0_1'))
    g.userData.liberarLetrerosFoto?.()
    assert.equal(mats[key],undefined)
   }
  }
 }
 // Con ImageBitmap la lámina se pide aparte, no se voltea y se suelta al subirla.
 {
  const id='0_4',key='letreros_'+id,d=JSON.parse(gunzipSync(await readFile(new URL('../dist/ciudad/'+id+'.bin',import.meta.url))))
  let cerradas=0,soltar
  await calles.preparar(id);mod.separarFotos(id,d)
  globalThis.createImageBitmap=(_,o)=>{assert.equal(o.premultiplyAlpha,'none');return new Promise(r=>{soltar=()=>r({width:o.resizeWidth??2032,height:o.resizeHeight??976,close(){cerradas++}})})}
  async function iniciada(){
   const limite=performance.now()+5000
   while(!soltar&&performance.now()<limite)await new Promise(setImmediate)
   assert.ok(soltar,'Se esperaba la decodificación del atlas')
  }
  async function espera(){
   await iniciada()
   soltar();soltar=null
   await new Promise(setImmediate)
  }
  try{
   // El atlas de 2032×976 se usa primero a media distancia y luego de cerca.
   // Ningún relevo debe dejar el frente en blanco ni volver a descargar la lámina.
   let descargas=0
   const pedir=globalThis.fetch
   globalThis.fetch=url=>{if(url.startsWith('edificios/0_4.webp'))descargas++;return pedir(url)}
   const medio=await construirSector(id,1,null,null,null,mod,calles.modelo(id))
   const mapa=mats[key].map
   await espera()
   assert.deepEqual([mapa.image.width,mapa.image.height],[512,246])
   mapa.onUpdate()
   const cerca=await construirSector(id,2,null,null,null,mod,calles.modelo(id))
   assert.equal(mats[key].map,mapa)
   assert.equal(mapa.image.width,512)
   await espera()
   assert.equal(mapa.image.width,2032)
   cerca.userData.liberarLetrerosFoto()
   assert.equal(mapa.image.width,2032)
   await espera()
   assert.equal(mapa.image.width,512)
   assert.equal(descargas,1)
   globalThis.fetch=pedir
   medio.userData.liberarLetrerosFoto()
   assert.equal(cerradas,3)
   for(const sector of [medio,cerca]){
    sector.userData.liberarCalle?.()
    for(const o of sector.children)o.geometry.dispose()
   }
   cerradas=0
   const g=await construirSector(id,2,null,null,null,mod,calles.modelo(id)),original=mats[key].map
   assert.equal(original.flipY,false)
   await espera()
   assert.equal(original.version,1);assert.equal(original.image.width,2032);assert.equal(cerradas,0)
   original.onUpdate();assert.equal(cerradas,1)
   // Contexto recuperado: se vuelve a pedir y a subir.
   mats[key].userData.repintarFoto();assert.equal(original.version,0)
   await espera();assert.equal(original.version,1)
   // Sector retirado antes de terminar: la imagen se cierra sin subirse.
   mats[key].userData.repintarFoto();await iniciada();g.userData.liberarLetrerosFoto()
   await espera();assert.equal(cerradas,3);assert.equal(original.version,0)
   g.userData.liberarCalle?.();for(const o of g.children)o.geometry.dispose()
   // Con subida por franjas la lámina nueva releva a la que se ve sólo cuando ya está completa.
   const {scene}=await cargar('render');let terminar=null,nueva=null
   scene.userData.subirImagen=(t,listo)=>{if(t.image.width<1024)return false;nueva=t;terminar=listo;return true}
   try{
    cerradas=0
    const lejos=await construirSector(id,1,null,null,null,mod,calles.modelo(id)),chica=mats[key].map
    await espera();assert.equal(chica.image.width,512);chica.onUpdate()
    const junto=await construirSector(id,2,null,null,null,mod,calles.modelo(id))
    await espera();assert.equal(nueva.image.width,2032)
    assert.equal(mats[key].map,chica,'La anterior se sigue viendo mientras sube la nueva')
    assert.deepEqual([nueva.flipY,nueva.anisotropy,nueva.colorSpace],[chica.flipY,chica.anisotropy,chica.colorSpace])
    // Volver a pedir lo mismo no empieza de nuevo.
    const primera=nueva;await mats[key].userData.actualizarFoto();assert.equal(nueva,primera);assert.equal(soltar,null)
    let sueltas=0;chica.addEventListener('dispose',()=>sueltas++)
    terminar(true);assert.equal(mats[key].map,nueva);assert.equal(sueltas,1);assert.equal(cerradas,2,'La imagen abierta se suelta al terminar')
    // La cuadra se va a mitad de la subida: se sueltan las dos.
    junto.userData.liberarLetrerosFoto();await espera();assert.equal(mats[key].map.image.width,512);mats[key].map.onUpdate()
    const otra=await construirSector(id,2,null,null,null,mod,calles.modelo(id));await espera()
    let botada=0;nueva.addEventListener('dispose',()=>botada++);cerradas=0
    for(const q of [lejos,otra]){q.userData.liberarLetrerosFoto();q.userData.liberarCalle?.();for(const o of q.children)o.geometry.dispose()}
    assert.equal(botada,1);assert.equal(cerradas,1);assert.equal(mats[key],undefined)
    for(const o of junto.children)o.geometry.dispose();junto.userData.liberarCalle?.()
   }finally{delete scene.userData.subirImagen}
  }finally{delete globalThis.createImageBitmap}
 }
 assert.equal(perfiles.size,0)
 assert.equal(planosPorPredio.size,0)
 assert.equal(logosSeptima,208)
 assert.equal(revisarCalzada.size,0)
 assert.equal(ids.size,5420)
 assert.equal(mod.celdasFoto.size,593)
 console.log('5420 predios de 593 sectores, '+completas.size+' armados completos a tres distancias, carga opcional y liberación de letreros verificadas')
}finally{
 if(anterior===undefined)delete globalThis.Image
 else globalThis.Image=anterior
 await limpiar()
}
