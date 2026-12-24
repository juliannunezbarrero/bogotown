import assert from 'node:assert/strict'
import {sectorUrbano} from '../dist/urbana.js'
// Imágenes de mentira, como en prueba_alhambra: sin ellas el registro se llena de avisos que tapan la falla de verdad.
globalThis.createImageBitmap??=async()=>({width:2048,height:512,close(){}})
globalThis.OffscreenCanvas??=class{getContext(){return {drawImage(){},getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)})}}}
import {copyFile, mkdtemp, readFile, readdir, rm, writeFile} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {pathToFileURL} from 'node:url'

const base = new URL('../dist/', import.meta.url)
const tmp = await mkdtemp(join(tmpdir(), 'chico-pisos-'))
const importar = nombre => import(pathToFileURL(join(tmp, `${nombre}.js`)))
const render = `
 import * as T from './three.module.min.js'
 export {T}
 export const scene = new T.Scene(),camera=new T.OrthographicCamera(-1000,1000,1000,-1000,-2000,2000), renderer = {shadowMap:{}}, mobile = true
 export class Batch {}
 export const mats = {}, PI = Math.PI, clamp = T.MathUtils.clamp, hour = 0
 export const V = (...p) => new T.Vector3(...p)
 export const col = c => new T.Color(c), tone = (c,v) => col(c).multiplyScalar(v)
 export const rnd = Math.random, rand = (a,b) => a+(b-a)*rnd(), pick = a => a[0]
 export const addMat = () => {}, semillaArbolado = () => {}
`
try {
  await Promise.all((await readdir(base)).filter(n => n.endsWith('.js') && n !== 'render.js').map(n => copyFile(new URL(n, base), join(tmp, n))))
  await Promise.all([writeFile(join(tmp, 'package.json'), '{"type":"module"}'), writeFile(join(tmp, 'render.js'), render)])
  globalThis.fetch = async path => new Response(await readFile(new URL(path, base)))
  const [gfx, control, espacio, autos, relieve, pasos, hundido, {plano94}, {datosPasarelas}, {descomprimir}] = await Promise.all(
    ['render','control','espacio','cars','relieve','pisos','hundido','ramales94','pasarelasDatos','chico'].map(importar))
  await Promise.all([relieve.cargarRelieve(), relieve.cargarPagina(-768,-115), relieve.cargarPagina(-768,-883), relieve.cargarPagina(0,-883)])
  async function registrarSector(id) {
    const [vias, predios, zonas, arboles] = await descomprimir(await readFile(new URL(`ciudad/${id}.bin`, base)))
    for (const puntos of [...vias.map(v => v[3]), ...predios.map(p => p[3]), ...zonas.map(z => z[1]), arboles]) {
      for (const punto of puntos) { punto[0] /= 10; punto[1] /= 10 }
    }
    espacio.registrar(id, [vias, predios, zonas, arboles])
  }
  for (let i = -4; i <= 0; i++) for (let j = -3; j <= 2; j++) await registrarSector(`${i}_${j}`)
  await registrarSector('3_11')
  await registrarSector('-11_3')
  const fijo = (x,z) => espacio.bloqueo(x,z,.28,null,false)
  assert.ok(fijo(873.45,2688.2), 'Isla central de la estación de la 69')
  assert.equal(fijo(873.7,2683.2), 0, 'Paso entre islas de la estación')
  assert.equal(fijo(-2915,642), 0, 'Calzada oriental del cruce 68 con 80')
  assert.equal(fijo(-2945,642), 2, 'Margen del mapa')
  assert.equal(fijo(-2915,766), 0, 'El sector cargado continúa al sur del cruce')
  const p = control.actor
  const piso = pasos.infraestructura(gfx.T, gfx.scene, p, true)
  // El juego consulta estos métodos antes de descargar la terminal.
  assert.equal(piso.terminal.campana(),false)
  assert.equal(piso.terminal.tocar(0,1,0,0,1,2),null)
  assert.equal(piso.terminal.alarma(0,0,0),false)
  assert.equal(piso.terminal.ascensor(0,0,0),null)
  const carro = {obj: new gfx.T.Group(), id:0}
  const juego = await readFile(new URL('juego.js', base), 'utf8')
  const inicio = sitio => {
    const entrada = juego.match(new RegExp(`\\['${sitio}',\\[([^\\]]+)\\]`))
    assert.ok(entrada, sitio)
    return entrada[1].split(',').map(Number)
  }
  function comenzar([x,z,a,pitch], inferior = false) {
    Object.assign(p, {x,z,a,pitch,seat:null,v:0,steer:0})
    piso.instalar(inferior)
  }
  function recorrer(puntos, auto) {
    let minimo = piso.offset, maximo = piso.offset
    for (const [x,z] of puntos) {
      let distancia = Math.hypot(x-p.x,z-p.z)
      const pasos = Math.ceil(distancia/.025) + 10   // 2,7 cm por paso a 1,7 m/s
      for (let i=0; i<pasos && distancia>.02; i++) {
        p.a = Math.atan2(x-p.x,p.z-z)
        // El recorrido fija rumbo y velocidad sobre el eje. El juego aplica
        // los controles, la detección de obstáculos y el ajuste de altura.
        if (auto) p.v = Math.min(2, distancia/.016)
        const hit = control.step(Math.min(.016,distancia/1.7),1,0,false,false,piso)
        assert.ok(!hit, `Obstáculo hacia (${x}, ${z}) desde (${p.x}, ${p.z}) a ${piso.offset} m`)
        minimo = Math.min(minimo,piso.offset)
        maximo = Math.max(maximo,piso.offset)
        distancia = Math.hypot(x-p.x,z-p.z)
      }
      assert.ok(distancia<=.02, `Bloqueo hacia (${x}, ${z}) desde (${p.x}, ${p.z}) a ${piso.offset} m`)
    }
    return {minimo,maximo,final:piso.offset}
  }

  const ramal = (x,z) => plano94.rasantes.find(([, , puntos]) => puntos[0][0]===x && puntos[0][1]===z)[2]
  const entrada = [...ramal(-521.69,-252.58)].reverse()
  const union = plano94.rasantes.find(([, , puntos]) => puntos.at(-1)[0]===-456.85)[2]
  const salida = plano94.rasantes.find(([, , puntos]) => puntos.at(-1)[0]===-274.427)[2]
  const circuito = [
    ...entrada, ...plano94.rasantes.find(([, , puntos]) => puntos.at(-1)[0]===-504.32)[2].slice(1),
    ...union.slice(1), ...ramal(-458.65,-288.53).slice(-2), ...ramal(-451,-255.2).slice(1),
    ...ramal(-403.28,-241.81).slice(1,-1), ...ramal(-377.98,-291.81).slice(1),
    ...ramal(-339.54,-311.5).slice(1), ...salida.slice(1), [-270,-325.8]
  ]
  const cruce = circuito.findIndex(([x]) => x===-439.81)
  assert.ok(cruce>=0)
  const bajo = inicio('paso94'), alto = inicio('diagonal92')
  assert.deepEqual(bajo.slice(0,2),alto.slice(0,2))
  const autoSuperior = {obj:new gfx.T.Group(),id:0}
  autos.ubicarAuto(autoSuperior,...alto.slice(0,3))
  assert.equal(autoSuperior.nivel,0)
  autos.cars.push(autoSuperior)
  const ingreso = inicio('deprimido94')
  comenzar(ingreso)
  assert.equal(piso.offset,0)
  const pie = recorrer(circuito.slice(0,cruce+1),false)
  assert.equal(pie.final,-5.8)
  assert.ok(Math.abs(recorrer(circuito.slice(cruce+1),false).final)<.02)

  comenzar(ingreso)
  autos.cars.push(carro)
  autos.ubicarAuto(carro,5.45,-140.90,0)
  assert.equal(espacio.estacionar(p),carro)
  assert.ok(Math.cos(carro.a-p.a)>.95,'El auto apunta hacia la boca de entrada')
  assert.equal(control.enter(piso),'')
  assert.equal(p.seat,carro)
  const conduccion = recorrer(circuito.slice(0,cruce+1),true)
  assert.equal(conduccion.final,-5.8)
  assert.equal(piso.nivelCamara(p.x,p.z),-5.8)
  p.v=0
  assert.equal(control.enter(piso),'')
  assert.equal(p.seat,null)
  piso.bajar(carro)
  assert.equal(piso.offset,-5.8)
  assert.equal(control.enter(piso),'')
  assert.equal(p.seat,carro)
  assert.ok(Math.abs(recorrer(circuito.slice(cruce+1),true).final)<.02)
  autos.cars.length=0

  comenzar(bajo,true)
  assert.equal(piso.offset,-5.8)
  comenzar(alto)
  assert.equal(piso.offset,0)
  assert.ok(!hundido.permite94(-386,-255,p.a,piso.offset),'El borde superior impide caer al anillo inferior')

  const [px,pz,rumbo] = inicio('pasarela')
  const puente = datosPasarelas.find(([nombre,,,[primera]]) => nombre==='Diagonal 92' && primera[2][0][0]===px)[3][0][2]
  assert.deepEqual(puente[0].slice(0,2),[px,pz])
  const [x,z] = puente[1]
  assert.ok(Math.cos(Math.atan2(x-px,pz-z)-rumbo)>.99,'El inicio apunta hacia la subida')
  comenzar(inicio('pasarela'))
  const peatonal = recorrer(puente.slice(1),false)
  assert.ok(peatonal.maximo>5.5 && peatonal.final<.35)

  // Desde el tablero de la Diagonal 92 se puede saltar la baranda.
  // Soltar Espacio no baja al peatón instantáneamente a la calzada.
  const {movimiento}=await importar('salto')
  comenzar(inicio('pasarela'))
  recorrer(puente.slice(1,25),false)
  assert.ok(piso.offset>5)
  const marcha=movimiento(p,relieve.altura,piso)
  const volar=(f=1)=>control.step(.012,f,0,false,true,piso,marcha)
  const pies=()=>relieve.altura(p.x,p.z)+piso.offset+piso.apoyo()+marcha.salto
  p.a=.255
  volar(0)
  marcha.pedir()
  let anterior=pies(),libre=false
  for(let i=0;i<190;i++){
    volar(i<90?1:0)
    const actual=pies()
    assert.ok(Math.abs(anterior-actual)<.25,'Salto de altura al cambiar de nivel')
    if(piso.offset<.4&&marcha.salto>4)libre=true
    anterior=actual
  }
  assert.ok(libre,'Debe abandonar la baranda y seguir en el aire')
  assert.ok(piso.offset<.4&&!marcha.enVuelo&&marcha.salto===0)
  console.log('Salto y caída desde la pasarela de la Diagonal 92')
  const rumboVirrey=-1.604, ux=Math.cos(rumboVirrey), uz=Math.sin(rumboVirrey)
  const xVirrey=83.35, zVirrey=468.89
  comenzar([xVirrey-6*ux,zVirrey-6*uz,0,0])
  const cruceVirrey=recorrer([[xVirrey+6*ux,zVirrey+6*uz]],false)
  assert.ok(Math.abs(cruceVirrey.final)<.02)
  console.log('Cruce inferior ida completa a pie y en auto:', pie.final, conduccion.final)
  console.log('Pasarela peatonal: altura máxima', peatonal.maximo.toFixed(2))
  console.log('Cruce peatonal del Virrey al occidente de la Carrera 15')
  // Usar controles, colisiones y cota de cámara desde ambas bocas,
  // con los obstáculos y las calzadas reales de las celdas afectadas.
  const {pasosInferiores}=await importar('desnivelesDatos')
  const {asignarNiveles,excavado}=await importar('desniveles')
  const cargadas=new Set()
  const {tableros,permitePuente}=await importar('viaductos')
  const superiores=tableros.filter(t=>t[1]==='Avenida Calle 100'&&t[7].some(([x,z])=>Math.abs(x-58)<5))
  assert.equal(superiores.length,2)
  const recorridos=pasosInferiores.flatMap(([nombre,rutas])=>rutas.filter(t=>!t[2]&&!t[6]).map(t=>[nombre,t[5],false,t[7]]))
  const regresosPeatonales=recorridos.filter(([, , ,peatonal])=>peatonal).map(([nombre,eje])=>[nombre,[...eje].reverse(),false,true])
  recorridos.push(...regresosPeatonales)
  for(const [nombre,rutas] of pasosInferiores)for(const [,,,,,eje,cerrado] of rutas){
    if(!cerrado)continue
    for(const lado of [eje,[...eje].reverse()]){
      const [[x,z],[X,Z]]=lado
      comenzar([x,z,Math.atan2(X-x,z-Z),0])
      const [bocaX,bocaZ]=lado.find(p=>p[2]<-.32)
      assert.ok(piso.libre(bocaX,bocaZ,.31),nombre+' debe impedir el paso por el cierre')
    }
  }
  for(const t of superiores)recorridos.push([t[1],t[7],true])
  for(const [nombre,eje,elevado,peatonal] of recorridos){
    for(const [x,z] of eje){
      const i=Math.round(x/256), j=Math.round((z+115)/256), id=i+'_'+j
      if(cargadas.has(id))continue
      cargadas.add(id)
      await relieve.cargarPagina(x,z)
      const d=await descomprimir(await readFile(new URL('ciudad/'+(sectorUrbano(i,j)?'urbana/':'')+id+'.bin',base)))
      asignarNiveles(d[0],id)
      d[0]=d[0].filter(v=>v[6]!==3)
      for(const puntos of [...d[0].map(v=>v[3]), ...d[1].map(v=>v[3]), ...d[2].map(v=>v[1]), d[3]]){
        for(const punto of puntos){punto[0]/=10;punto[1]/=10}
      }
      d[3]=d[3].filter(([x,z])=>!excavado(x,z))
      espacio.registrar(id,d)
    }
    const [[x,z],[X,Z]]=eje, a=Math.atan2(X-x,z-Z)
    for(const conducir of peatonal?[false]:[false,true]){
      comenzar([x,z,a,0])
      if(conducir){
        const vehiculo={obj:new gfx.T.Group(),id:0}
        autos.ubicarAuto(vehiculo,x,z,a)
        p.seat=vehiculo
      }
      const res=recorrer(eje.slice(1),conducir)
      assert.ok((elevado?res.maximo>4.4:res.minimo<(peatonal?-2.42:-4.6)) && Math.abs(res.final)<.02,nombre)
    }
    console.log(nombre,peatonal?'a pie desde':'a pie y en carro desde',x,z)
  }
  // Entrar por el borde abierto, bajar al descanso y volver, con los
  // obstáculos reales de cada celda. Evitar saltos por los lados del foso.
  const {prepararSede}=await importar('sedes')
  const {descensos,nivelMuseo}=await importar('museoTM')
  async function abrirSectorUrbano(id,x,z){
    await prepararSede(id)
    await relieve.cargarPagina(x,z)
    const d=await descomprimir(await readFile(new URL('ciudad/urbana/'+id+'.bin',base)))
    for(const puntos of [...d[0].map(v=>v[3]),...d[1].map(v=>v[3]),...d[2].map(v=>v[1]),d[3]]){
      for(const punto of puntos){punto[0]/=10;punto[1]/=10}
    }
    espacio.registrar(id,d)
  }
  for(const {id,x,z,ux,uz,ancho,largo} of descensos){
    await abrirSectorUrbano(id,x,z)
    const posicion=(s,v=0)=>[x+s*ux+v*uz,z+s*uz-v*ux]
    for(const v of [0,-2.55,2.55]){
      const inicio=posicion(-1,v)
      Object.assign(p,{x:inicio[0],z:inicio[1],seat:null,a:Math.atan2(ux,-uz)})
      piso.instalar()
      const fin=Math.floor((largo-.6)*20)
      for(let i=0;i<=2*(fin+20);i++){
        const s=(fin-Math.abs(i-fin-20))/20
        const [a,b]=posicion(s,v)
        assert(!piso.libre(a,b,.29),id+' obstrucción en '+s+' / '+v)
        p.x=a;p.z=b;piso.actualizarPiso()
        assert.equal(piso.offset,nivelMuseo(a,b)??0)
        if(Math.abs(s-largo+1)<.01){
          assert(piso.offset< -3.6&&piso.enMuseo)
          assert(piso.libre(...posicion(s,ancho/2+.2),.29))
          assert(piso.libre(...posicion(largo+.1,v),.29))
          assert(!piso.permiteAuto(a,b,p.a,{nivel:0}))
        }
      }
      assert(!piso.enMuseo)
    }
    console.log(id,'Museo Nacional, ida y regreso en los tres carriles de acceso')
  }
  const {recorridoPortal}=await importar('suba')
  for(const i of [-30,-31])await abrirSectorUrbano(i+'_-18',i*256,-4723)
  for(const ruta of [recorridoPortal,[...recorridoPortal].reverse()]){
    comenzar([...ruta[0],0,0])
    const {maximo,final}=recorrer(ruta.slice(1),false)
    assert(maximo>5&&final<.53,'Rampa del Portal de Suba')
    const [,a,b]=ruta
    comenzar([(a[0]+b[0])/2,(a[1]+b[1])/2,0,0])
    // Bajo el tablero ahora está el andén real del portal, no la calle.
    assert(piso.offset===0||piso.estacion?.id===3000&&piso.offset<1.6,'Conservar el paso por debajo')
  }
  console.log('Portal de Suba, dos sentidos y paso a ras')
  // Rodadura sobre el eje y cerca de los dos bordes. La carga de una
  // estación no debe depender del MDT que queda bajo una rueda lateral.
  const prueba={obj:new gfx.T.Group(),id:0}
  p.seat=prueba
  let muestras=0,balanceo=0,salto=0
  const receptores=tableros.filter(t=>!t[5]&&/Calle (80|170|183)$/.test(t[0]))
  const sobreTablero=(u,v)=>receptores.some(t=>t[7].some(([x,z],i,e)=>{
    if(!i)return false
    const [a,b]=e[i-1],dx=x-a,dz=z-b,q=Math.max(0,Math.min(1,((u-a)*dx+(v-b)*dz)/(dx*dx+dz*dz)))
    return Math.hypot(u-a-q*dx,v-b-q*dz)<(e[i][3]??t[3])
  }))
  // Balanceo, en grados, que da la pendiente de cada losa que pasa por (u,v) a menos de 35 cm de `losa`, para un auto con rumbo a.
  // `cruce` dice si alguna de ellas corta a la propia a más de 25°. Todo sale de los ejes, sin nombres.
  const balanceos=async(propia,u,v,a,losa)=>{
    const r=[];let mia
    for(const t of tableros){
      const e=t[7];let m=null
      for(let i=1;i<e.length;i++){
        const [x,z]=e[i-1],[X,Z]=e[i],L=Math.hypot(X-x,Z-z)||1,q=Math.max(0,Math.min(1,((u-x)*(X-x)+(v-z)*(Z-z))/L/L)),d=Math.hypot(u-x-q*(X-x),v-z-q*(Z-z))
        if(d<(e[i][3]??t[3])&&(!m||d<m.d))m={d,i,q,L}
      }
      if(!m)continue
      const p=e[m.i-1],q=e[m.i];await relieve.cargarPagina(p[0],p[1]);await relieve.cargarPagina(q[0],q[1])
      const y=relieve.altura(p[0],p[1])+p[2],g=(relieve.altura(q[0],q[1])+q[2]-y)/m.L
      if(Math.abs(y+g*m.L*m.q-losa)>.35)continue
      const tx=(q[0]-p[0])/m.L,tz=(q[1]-p[1])/m.L,peralte=(p[5]??0)*(1-m.q)+(q[5]??0)*m.q
      const w={rumbo:Math.atan2(tx,-tz),bal:Math.abs(Math.atan((g*tx-peralte*tz)*Math.cos(a)+(g*tz+peralte*tx)*Math.sin(a)))*180/Math.PI}
      if(e===propia)mia=w
      r.push(w)
    }
    return {valores:r.map(q=>q.bal),cruce:!!mia&&r.some(q=>Math.abs(Math.sin(q.rumbo-mia.rumbo))>Math.sin(25*Math.PI/180))}
  }
  let diagonales=0,fuera=0
  for(const [grupo,,,ancho,,,,eje] of tableros){
    await Promise.all(eje.map(([x,z])=>relieve.cargarPagina(x,z)))
    for(let i=1;i<eje.length;i++){
      const [x,z,h]=eje[i-1],[X,Z,H]=eje[i]
      if(Math.min(h,H)<=1.3)continue
      const dx=X-x,dz=Z-z,l=Math.hypot(dx,dz),a=Math.atan2(dx,-dz)
      const y=relieve.altura(x,z)+h,Y=relieve.altura(X,Z)+H
      for(const lado of [-1,0,1]){
        // El ancho de esta estación, no el mayor de toda la losa: el relleno entre los carriles de TransMilenio se angosta.
        const lateral=lado*Math.max(.35,Math.min(3,Math.min(eje[i-1][3]??ancho,eje[i][3]??ancho)-1.25))
        let anterior
        for(let j=1,n=Math.ceil(l/.25);j<=n;j++){
          const u=x+dx*j/n-lateral*dz/l,v=z+dz*j/n+lateral*dx/l
          const losa=y+(Y-y)*j/n,nivel=losa-relieve.altura(u,v)
          if(nivel<=1)continue
          // Montada sobre su tablero, la oreja cede: el auto pisa la losa de éste.
          if(grupo==='Orejas'&&sobreTablero(u,v))continue
          // Tan cerca del borde que el juego no deja estar ahí.
          if(lado&&!permitePuente(u,v,a,nivel)){fuera++;continue}
          Object.assign(prueba,{nx:u,nz:v,nivel})
          autos.ubicarAuto(prueba,u,v,a)
          const {position,rotation}=prueba.obj
          assert.ok(Math.abs(position.y-losa-.187)<(grupo==='Avenida Calle 100'?.05:.22),grupo+' '+[u,v])
          const inclina=Math.abs(rotation.z)*180/Math.PI
          if(inclina<2)balanceo=Math.max(balanceo,inclina)
          else{
            // Sólo se vale donde dos losas se cortan en ángulo, y sólo lo que da la pendiente vista en diagonal.
            const {valores,cruce}=await balanceos(eje,u,v,a,losa)
            assert.ok(cruce&&inclina<4&&valores.some(q=>Math.abs(q-inclina)<=.5),`balanceo de ${inclina.toFixed(1)}° en ${grupo} ${u.toFixed(1)},${v.toFixed(1)}; por pendiente ${valores.map(q=>q.toFixed(1))}, ${cruce?'':'sin '}cruce`)
            diagonales++
          }
          if(anterior!=null)salto=Math.max(salto,Math.abs(anterior-rotation.x)*180/Math.PI)
          anterior=rotation.x
          muestras++
        }
      }
    }
  }
  assert.ok(muestras>50000&&balanceo<2&&salto<2)
  assert.ok(fuera<muestras*.002,'demasiados puntos fuera de su losa: '+fuera)
  console.log({tableros:tableros.length,muestras,balanceo,salto,diagonales,fuera})
  {
  const {obstacles}=await importar('barrio')
  const {seguimiento}=await importar('seguimiento')
  const {superficiesSalto}=await importar('salto')
  const red=gfx.scene.userData.saltos=superficiesSalto()
  const caja=red.lote()
  const real=(x,z,dir)=>{comenzar([x,z,dir,0]);p.height=1.955;p.bob=0; marcha.reiniciar();volar(0)}
  const avanzar=(steps,f=1,run=false)=>{for(let i=0;i<steps;i++)control.step(.012,f,0,false,run,piso,marcha)}
  const metros=()=>+(pies()-relieve.altura(p.x,p.z)).toFixed(3)
  const xR=-7.7,zR=-52
  caja('solid',xR,1.05,zR,.30,1.78,15,0)
  for(let k=-7.5;k<7.5;k+=.45)obstacles.push([xR,zR+k,.15,true])
  real(-6.9,zR,-Math.PI/2);marcha.pedir()
  // El apoyo doble incorpora al personaje en 0,305 s. Comprobar el
  // contacto físico y su estabilidad, independientemente del cuadro.
  avanzar(30)
  assert.ok(marcha.gesto?.trepar&&marcha.trepando)
  avanzar(20)
  assert.ok(metros()>=1.93&&metros()<2.01&&marcha.enVuelo,'Corona la reja sin quedar de pie')
  avanzar(25,0)
  assert.ok(p.x<xR-.29&&marcha.enVuelo&&marcha.vertical<0,'Cruza y empieza a caer sin otro impulso')
  avanzar(65,0)
  assert.ok(p.x<xR-.45&&p.x>xR-.65&&!marcha.enVuelo&&marcha.salto===0,'Aterriza justo al otro lado')
  const cam=new gfx.T.PerspectiveCamera(60,1.78,.05,700)
  const alt=(x,z)=>relieve.altura(x,z)+piso.nivelCamara(x,z)
  const seg=seguimiento(gfx.T,cam,piso.bloqueaCamara,alt)
  for(const x of [-8.19,-8.36,-8.8]){
   real(x,zR,-Math.PI/2)
   seg.reiniciar()
   const ojos=pies()+1.64
   for(let i=-15;i<24;i++){
    p.pitch=i<0?.6:0
    const ok=seg.colocar(1/60,p,{suelo:pies(),salto:0,vertical:0,velocidad:0,apuntar:false})
    const cy=cam.position.y+alt(cam.position.x,cam.position.z)
    const cruce=ojos+(cy-ojos)*(xR-x)/(cam.position.x-x)-relieve.altura(xR,zR)
    assert.ok(!ok||cam.position.x<=xR||cruce>=1.94,'La cámara no pasa por dentro de la reja')
   }
  }
  // Mismas dimensiones y radios de barrio.js. Las cajas y los círculos
  // se instalan aquí porque el render de la prueba de pisos es simulado.
  for(const [xb,zb] of [[101.48,-122.18],[83.36,-38.25],[101.48,-165.7],[102.23,-22.22],[82.94,-129.45]]){
   const {bancaFija}=await importar("barrio")
   bancaFija({apoyoSalto:caja,box:(m,c,...a)=>caja(m,...a,0)},xb,zb,xb<95?-1:1)
   for(const zz of [zb,zb+.58]){
    real(xb-1,zz,Math.PI/2)
    marcha.pedir();avanzar(54,1,true)
    assert.ok(p.x>xb+1,'Salto completo por asiento y soportes '+xb+' '+zz)
   }
  }
  }
} finally {
  await rm(tmp, {recursive:true,force:true})
}
