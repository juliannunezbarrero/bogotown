// Recorre una vía a velocidad de carro con GPU real y le pone causa a cada
// cuadro largo. No cambia el juego: sirve dist con una sola línea añadida en
// memoria a juego.js (el gancho que mueve al jugador) y mide desde fuera.
//
//   node source/medir_tirones.mjs --salida /tmp/septima.json
//   node source/medir_tirones.mjs --analizar /tmp/septima.json
//
// Opciones: --dist dist  --via 'Avenida Carrera 7|Carrera 7'  --eje z|x
//   --desde -800 --hasta 2800 (cota sobre el eje)  --vel 25 (m/s)
//   --espera 5000 (ms quieto antes de arrancar)  --sondas 0|1  --perfil 0|1
//   --red 0|1 (20 Mbps y 40 ms)  --win 1600,900  --escala 1  --ventana 0|1
//   --pso 1 (primer dibujo de cada pipeline de Metal)  --trazaCat 'gpu,viz' (categorías de --traza)
//   --consulta 'calidad=maxima'  --puntos 'x,z;x,z' (recorrido a mano en vez de --via)
//   --sal 1 (cada sombreador lleva un uniform nuevo por corrida: caché de Metal
//   fría como en la primera visita, sin tocar la caché del Chrome real)
//   --carro 1 (las cuadras se piden y se arman como manejando, no como a pie)
//   --detalle 1 (quién sube cada buffer y textura, y qué malla es cada subida grande)
//   --asignaciones 1 (muestreo de memoria asignada por función durante el recorrido)
//
// Qué mide por cuadro: intervalo entre cuadros, tiempo del hilo dentro del
// cuadro, cuándo terminó la GPU ese cuadro (valla de sincronía), llamadas de
// dibujo y triángulos, bytes y tiempo de subidas de buffers y texturas,
// compilación y enlace de programas, descargas, y con --perfil el reparto de
// CPU por función (muestreo del depurador alineado con el reloj de la página).
import {spawn} from 'node:child_process'
import {createServer} from 'node:http'
import {readFile,readdir,writeFile} from 'node:fs/promises'
import {mkdtempSync,rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {extname,join,resolve} from 'node:path'
import {gunzipSync} from 'node:zlib'

const arg=Object.fromEntries(process.argv.slice(2).join(' ').split(/\s*--/).filter(Boolean).map(s=>{
 const i=s.indexOf(' ');return i<0?[s,'1']:[s.slice(0,i),s.slice(i+1).trim().replace(/^'|'$/g,'')]
}))
const num=(k,d)=>arg[k]===undefined?d:Number(arg[k])
const sleep=ms=>new Promise(r=>setTimeout(r,ms))
const pct=(v,q)=>v.length?v.slice().sort((a,b)=>a-b)[Math.max(0,Math.ceil(q*v.length)-1)]:0
const r1=x=>Math.round(x*10)/10

if(arg.analizar){analizar(JSON.parse(await readFile(arg.analizar,'utf8')));process.exit(0)}

const dist=resolve(arg.dist||'dist'),eje=arg.eje==='x'?0:1
const via=new RegExp('^('+(arg.via||'Avenida Carrera 7|Carrera 7')+')$')
const desde=num('desde',-800),hasta=num('hasta',2800),vel=num('vel',25),espera=num('espera',5000)
const sondas=num('sondas',1),conPerfil=num('perfil',1),detalle=num('detalle',0),asignaciones=num('asignaciones',0)
// --censo 1 reparte llamadas y triángulos de cada pasada por sistema (módulo
// que añadió el objeto). --sin trafico,peatones oculta esos sistemas en todas
// las pasadas (capa 30) sin tocar su lógica: con --libre 1 la diferencia de
// intervalo contra una corrida igual sin --sin es lo que cuesta dibujarlos.
// --escenario giro|carro|arma|camara se queda en el punto inicial y hace eso.
const sin=(arg.sin||'').split(',').map(s=>s.trim()).filter(Boolean)
const escenario=arg.escenario||''
const censo=num('censo',sin.length?1:0)||sin.length>0
// Sistemas: archivos de dist que añaden objetos a la escena. Lo que no está
// aquí se reporta por su archivo.
const SISTEMAS={
 trafico:['cars.js','transito.js','rodantes.js','autosReales.js','parqueados.js','rides.js','policia.js','desgaste.js','enemigos.js','multijugador.js'],
 transmilenio:['transmilenio.js','articulado.js','operacionTM.js','loteTM.js','redTM.js','estacionesTM.js','infraestructuraTM.js','carrilTM.js','refugioTM.js','museoTM.js','estacion69.js','estacionUsaquen.js','portalVial.js'],
 peatones:['vida.js','personajes.js','modelosPersonas.js','protagonista.js','misiones.js'],
 vidaCalle:['perros.js','bebes.js','deportistas.js','vendedores.js','centroVida.js'],
 arbolado:['arborizacion.js','vegetacion.js'],
 fondo:['cerros.js','perfilUrbano.js'],
 mobiliario:['semaforos.js','tramos.js','tableros.js','apoyos.js','separadores.js','pasarelas.js','farolesVirrey.js','obras.js'],
 reflejos:['entorno.js','moviles.js','loteEspejo.js','planos.js','camaraEspejo.js','rayos.js'],
 ciudad:['ciudad.js','barrio.js','edificios.js','frentes.js','frentes85.js','frentesAuto.js','fachadasNorte.js','pisos.js','calles.js','carriles.js','suelos.js','urbana.js','avenida.js','costados.js','desniveles.js','viaductos.js','hundido.js','relieve.js','detalleNorte.js','detalleSur.js','extensionNorte.js','norte.js','corredores.js','cargaVial.js','topografia.js','esquinaSur.js','locales.js','tiendas.js','cafes.js','chico.js'],
 sombraActores:['sombras.js'],
}

// Eje de la vía: mediana de la otra coordenada en tramos de 40 m.
async function trazar(){
 // --puntos 'x,z;x,z;...' fija el recorrido a mano (el núcleo del Chicó no está en las celdas).
 if(arg.puntos)return arg.puntos.split(';').map(q=>q.split(',').map(Number))
 const cubos=new Map()
 // El núcleo está en ciudad/ y el resto de Bogotá en ciudad/norte/.
 const celdas=[]
 for(const carpeta of ['ciudad','ciudad/norte'])for(const f of await readdir(join(dist,carpeta)))if(/^-?\d+_-?\d+\.bin$/.test(f))celdas.push(join(dist,carpeta,f))
 for(const f of celdas){
  const [vias]=JSON.parse(gunzipSync(await readFile(f)))
  for(const v of vias){
   if(!via.test(v[2]))continue
   for(const q of v[3]){
    const u=q[eje]/10,w=q[1-eje]/10,k=Math.round(u/40)
    if(!cubos.has(k))cubos.set(k,[])
    cubos.get(k).push(w)
   }
  }
 }
 const sentido=Math.sign(hasta-desde)||1,ruta=[]
 for(const k of [...cubos.keys()].sort((a,b)=>sentido*(a-b))){
  const u=k*40
  if((u-desde)*sentido<0||(u-hasta)*sentido>0)continue
  const w=cubos.get(k).sort((a,b)=>a-b),m=w[w.length>>1]
  ruta.push(eje?[m,u]:[u,m])
 }
 if(ruta.length<3)throw new Error('La vía no cubre ese tramo')
 // Suavizar el eje para que la cámara no tiemble.
 for(let r=0;r<2;r++)for(let i=1;i<ruta.length-1;i++){
  const c=1-eje
  ruta[i][c]=(ruta[i-1][c]+2*ruta[i][c]+ruta[i+1][c])/4
 }
 return ruta
}

const tipos={'.js':'text/javascript','.mjs':'text/javascript','.json':'application/json','.html':'text/html',
 '.css':'text/css','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml',
 '.wasm':'application/wasm','.mp3':'audio/mpeg','.ogg':'audio/ogg','.glb':'model/gltf-binary','.ico':'image/x-icon'}
async function servir(){
 const juego=(await readFile(join(dist,'juego.js'),'utf8'))
 const marca='function tick(now){'
 if(juego.split(marca).length!==2)throw new Error('No se reconoce el bucle del juego')
 let tocado=juego.replace(marca,marca+'\n if(cargaInicial.hidden)globalThis.__mover?.(p,now)')
 // Tras los imports: el renderer ya existe y aún no se ha dibujado nada.
 const imports=[...tocado.matchAll(/^import .*$/gm)].at(-1)
 const fin=imports.index+imports[0].length
 tocado=tocado.slice(0,fin)+'\nglobalThis.__conRenderer?.(renderer,scene)'+tocado.slice(fin)
 // --carro 1: la ciudad recibe rumbo y velocidad, como manejando. Sin esto el recorrido le parece alguien a pie.
 if(num('carro',0)){
  const de=['p.seat?4.8:3.5','plan.vuelo?3:1.5):0,p,undefined,dt)']
  if(de.some(t=>tocado.split(t).length!==2))throw new Error('No se reconoce la llamada de las cuadras')
  tocado=tocado.replace(de[0],'4.8').replace(de[1],`plan.vuelo?3:1.5):0,{a:p.a,aim:0,v:${vel},seat:{}},undefined,dt)`)
 }
 // Ganchos opcionales: eventos de los sectores y avisos de cuadra sin construir.
 tocado=tocado.replace('sectores(precompilar,recorte94,diagnostico?.evento,','sectores(precompilar,recorte94,diagnostico?.evento||globalThis.__eventoSector,')
  .replace('if(diagnostico&&interiorMapa(p.x,p.z,9))diagnostico.espera()','if(interiorMapa(p.x,p.z,9)){diagnostico?.espera();globalThis.__esperaCuadra?.()}')
 // Con --censo o --sin, render.js avisa a la sonda al crear la escena para
 // marcar el módulo que añade cada objeto. Sin esas opciones no se toca.
 const render=censo?Buffer.from(await readFile(join(dist,'render.js'),'utf8')+'\n;globalThis.__escena?.(scene,T,renderer,camera)\n'):null
 const servidor=createServer(async(req,res)=>{
  try{
   let ruta=decodeURIComponent(new URL(req.url,'http://x').pathname)
   if(ruta.endsWith('/'))ruta+='index.html'
   const archivo=join(dist,ruta)
   if(!archivo.startsWith(dist))throw 0
   let datos=ruta==='/juego.js'?Buffer.from(tocado):render&&ruta==='/render.js'?render:await readFile(archivo)
   // Con --detalle: avisar cada vez que three reevalúa el programa de un material.
   if(detalle&&ruta==='/three.module.min.js'){
    const t=datos.toString(),m='!0===E&&(S=Qe(r,t,i))'
    const w='(E=!0,g.__version=r.version)'
    if(t.split(m).length===2&&t.split(w).length===2)datos=Buffer.from(t.replace(m,'!0===E&&(globalThis.__cambioPrograma?.(r,i,g,v,s,l,a,c,d,m,Ae,u,f,p,_),S=Qe(r,t,i))')
     .replace(w,'(E=!0,globalThis.__versionNueva=1,g.__version=r.version)'))
    else console.error('three: no se reconoce setProgram; sin conteo de reevaluaciones')
   }
   res.writeHead(200,{'Content-Type':tipos[extname(archivo)]||'application/octet-stream','Content-Length':datos.length})
   res.end(datos)
  }catch{res.writeHead(404);res.end()}
 })
 await new Promise(r=>servidor.listen(0,'127.0.0.1',r))
 return servidor
}

// Corre dentro de la página antes que cualquier otro código.
function sonda(RUTA,VEL,ESPERA,SONDAS,SAL,DETALLE,OPC={}){
 const R=window.__reg={cuadros:[],recursos:[],largas:[],enlaces:[],pases:{},lentas:[],fin:false,t0:0,gpu:'',sectores:[],esperas:[],subidas:{},grandes:[]}
 // Sectores: pedido, construcción y visible, con el instante del reloj de la página.
 window.__eventoSector=(fase,id,nivel)=>{R.sectores.push([performance.now(),fase,id,nivel??-1,cur?.s??-1])}
 R.reevaluados={};R.versiones={};R.muestras={}
 let ganchoVersion=false
 window.__cambioPrograma=(r,i,g,v,s,l,a,c,d,m,Ae,u,f,p,_)=>{
  const nueva=globalThis.__versionNueva;globalThis.__versionNueva=0
  // Quién sube la versión de un material (needsUpdate=true) durante el recorrido.
  if(!ganchoVersion){
   ganchoVersion=true
   for(let o=r;o;o=Object.getPrototypeOf(o)){
    const dsc=Object.getOwnPropertyDescriptor(o,'needsUpdate')
    if(!dsc?.set)continue
    Object.defineProperty(o,'needsUpdate',{configurable:true,set(x){if(x===true&&cur.fase===1){const k=(this.name||this.type)+' ← '+firma();R.versiones[k]=(R.versiones[k]||0)+1}dsc.set.call(this,x)}})
    break
   }
  }
  if(cur.fase!==1)return
  const motivo=nueva?'versión del material':g.needsLights&&g.lightsStateVersion!==v.state.version?'luces':g.outputColorSpace!==s?'espacio de color':
   !!i.isInstancedMesh!==!!g.instancing?'instancias':!!i.isSkinnedMesh!==!!g.skinning?'esqueleto':!!i.isBatchedMesh!==!!g.batching?'lote':i.isBatchedMesh&&(g.batchingColor===true&&i.colorTexture===null||g.batchingColor===false&&i.colorTexture!==null)?'color de lote':
   i.isInstancedMesh&&(g.instancingColor===true&&i.instanceColor===null||g.instancingColor===false&&i.instanceColor!==null)?'color de instancias':g.envMap!==l?'envMap':
   r.fog&&g.fog!==a?'niebla':g.numClippingPlanes!==undefined&&(g.numClippingPlanes!==Ae?.numPlanes||g.numIntersection!==Ae?.numIntersection)?'planos de recorte':
   g.toneMapping!==m?'tono':g.vertexAlphas!==c?'alfa de vértices':g.vertexTangents!==d?'tangentes':g.morphTargets!==u||g.morphNormals!==f||g.morphColors!==p||g.morphTargetsCount!==_?'morph':'otro'
  const k=motivo+' · '+(r.name||r.type)+(i.isInstancedMesh?' [instancias]':i.isBatchedMesh?' [lote]':i.isSkinnedMesh?' [esqueleto]':'')
  R.reevaluados[k]=(R.reevaluados[k]||0)+1
  const mu=R.muestras[k]||(R.muestras[k]=[])
  if(mu.length<3){let q=i,ruta=[];for(let n=0;n<3&&q;n++,q=q.parent)if(q.name)ruta.push(q.name);const e=(ruta.join(' < ')||i.type)+(motivo==='luces'?' v'+g.lightsStateVersion+'→'+v.state.version:'');if(!mu.includes(e))mu.push(e)}
 }
 window.__esperaCuadra=()=>{if(cur.fase===1)R.esperas.push([performance.now(),cur.s])}
 // Quién pide cada subida: la primera función fuera de three y las de three encima.
 Error.stackTraceLimit=60
 const firma=()=>{
  const s=new Error().stack.split('\n'),tres=[]
  for(let i=3;i<s.length;i++){
   const m=s[i].match(/at (?:(\S+) \()?(?:.*\/)?([^\/:?]+)(?:\?[^:]*)?:(\d+):\d+\)?$/)
   if(!m)continue
   if(/^three\./.test(m[2])){if(tres.length<3)tres.push(m[1]||'?');continue}
   return `${m[1]||'?'} (${m[2]}:${m[3]})`+(tres.length?' ← '+tres.join('<'):'')
  }
  return '?'+(tres.length?' ← '+tres.join('<'):'')
 }
 let escena=null
 const porIdentificar=[]
 async function identificar(){
  if(!escena)escena=(await import('./render.js')).scene
  const lista=porIdentificar.splice(0)
  const buscar=new Map(lista.map(e=>[e.arr,e]))
  escena.traverse(o=>{
   const g=o.geometry
   if(!g?.attributes)return
   for(const a of [g.index,...Object.values(g.attributes)]){
    const e=a&&buscar.get(a.array)
    if(!e||e.obj)continue
    let q=o,ruta=[];for(let i=0;i<3&&q;i++,q=q.parent)if(q.name)ruta.push(q.name)
    e.obj=`${o.material?.name||o.material?.type||''} ${o.type}${o.userData.soloSubida?' [soloSubida]':''} v=${g.attributes.position?.count} en ${ruta.join(' < ')||o.parent?.type||'?'}${o.parent?.userData?.sectorEstatico?' [sector]':''}`
   }
  })
  for(const e of lista){delete e.arr;if(!e.obj)e.obj=`(no está en la escena de ${escena.children.length} raíces)`}
 }
 const reloj=()=>performance.now()
 let cur={dib:0,tri:0},dentro=false,gl=null
 const programas=[]
 // Censo por sistema: el módulo que añadió cada objeto (primer archivo de la
 // pila que no es three ni render.js) y su sistema. Cada llamada de dibujo se
 // atribuye al objeto que three está dibujando y a la pasada en curso.
 let objActual=null,paseActual='',sistemaDe=null
 if(OPC.censo){
  const internos=/^(three\.|BufferGeometryUtils|GLTFLoader|SkeletonUtils)/
  const porArchivo=new Map()
  for(const [s,l] of Object.entries(OPC.sistemas))for(const f of l)porArchivo.set(f,s)
  const origen=()=>{
   const lim=Error.stackTraceLimit;Error.stackTraceLimit=16
   const pila=new Error().stack;Error.stackTraceLimit=lim
   let alterno=null
   for(const l of pila.split('\n').slice(2)){
    const m=l.match(/\/([\w.-]+\.m?js)(?:\?[^:)\s]*)?:\d+:\d+\)?\s*$/)
    if(!m||internos.test(m[1]))continue
    if(m[1]==='render.js'){alterno??=m[1];continue}
    return m[1]
   }
   return alterno
  }
  const archivoDe=o=>{for(let g=o;g;g=g.parent)if(g.__origen)return g.__origen;return o.isLight?'luces':'(sin origen)'}
  sistemaDe=o=>{
   if(o.__sis!==undefined&&o.__sisPadre===o.parent)return o.__sis
   const f=archivoDe(o)
   o.__sisPadre=o.parent;o.__arch=f
   return o.__sis=porArchivo.get(f)||f
  }
  R.atrib={};R.distancia={};R.radioSombra={};R.alcance={};R.archivos={};R.objetos={}
  window.__escena=(scene,T,renderer,camera)=>{
   const add=T.Object3D.prototype.add
   T.Object3D.prototype.add=function(...l){
    if(l.length&&!l[0].__origen){const f=origen();for(const o of l)if(o&&!o.__origen)o.__origen=f}
    return add.apply(this,l)
   }
   const escenas=new Set([scene])
   const render=renderer.render
   renderer.render=function(s,c){if(s?.isScene&&!escenas.has(s)){escenas.add(s);s.__nombre=s.name||'escena '+escenas.size}return render.apply(this,arguments)}
   const rbd=renderer.renderBufferDirect
   const v=new T.Vector3()
   renderer.renderBufferDirect=function(c,s,geo,mat,o){
    if(cur.fase===1){
     const rt=renderer.getRenderTarget()
     paseActual=s===null?'sombra '+(rt?rt.width+'x'+rt.height:''):
      (c===camera?'cámara · ':'')+(s!==scene?(s.__nombre||'otra escena')+' · ':'')+(rt?(rt.texture?.name||'destino')+' '+rt.width+'x'+rt.height:'lienzo')
     objActual=o
    }
    try{return rbd.apply(this,arguments)}finally{objActual=null}
   }
   window.__camaraPrincipal=camera
   // Ocultar sistemas: capa 30, que ninguna cámara del juego mira.
   if(OPC.sin?.length){
    const fuera=new Set(OPC.sin)
    const ocultar=()=>{for(const s of escenas)s.traverse(o=>{
     if(!(o.isMesh||o.isLine||o.isPoints||o.isSprite))return
     sistemaDe(o)
     if(fuera.has(o.__sis)||fuera.has(o.__arch)||fuera.has(o.__sis+' · '+o.__arch)){if(o.layers.mask!==1<<30){o.__capas=o.layers.mask;o.layers.mask=1<<30}}
     else if(o.__capas!==undefined){o.layers.mask=o.__capas;delete o.__capas}
    })}
    setInterval(ocultar,400)
   }
   // Mismo recorrido de la escena en la corrida de referencia, para comparar parejo.
   else if(OPC.barrer)setInterval(()=>{for(const s of escenas)s.traverse(o=>{if(o.isMesh||o.isLine||o.isPoints||o.isSprite)sistemaDe(o)})},400)
  }
 }
 // Una llamada atribuida: sistema, pasada, distancia a la cámara (vista) o
 // tamaño del objeto (sombras).
 const atribuir=n=>{
  const o=objActual,s=sistemaDe(o),p=R.atrib[paseActual]||(R.atrib[paseActual]={})
  const e=p[s]||(p[s]=[0,0]);e[0]++;e[1]+=n
  const pa=R.archivos[paseActual]||(R.archivos[paseActual]={}),f=s+' · '+o.__arch
  const ea=pa[f]||(pa[f]=[0,0]);ea[0]++;ea[1]+=n
  const cam=window.__camaraPrincipal
  {
   if(o.__clave===undefined){let g=o,r=[];for(let i=0;i<4&&g;i++,g=g.parent)if(g.name)r.push(g.name);o.__clave=s+' · '+(r.join(' < ')||o.type)+(o.isSkinnedMesh?' [esqueleto]':o.isInstancedMesh?' [instancias]':'')}
   const kq=paseActual+'¦'+o.__clave,q=R.objetos[kq]||(R.objetos[kq]=[0,0]);q[0]++;q[1]+=n
  }
  if(paseActual.startsWith('cámara')&&!o.isInstancedMesh&&!o.isBatchedMesh){
   // Distancia de la cámara a la esfera envolvente; las piezas de más de 40 m
   // de radio (sectores, avenidas enteras) van aparte.
   const w=o.matrixWorld.elements,c=cam.matrixWorld.elements,b=o.geometry?.boundingSphere
   const sx=Math.hypot(w[0],w[1],w[2]),r=b?b.radius*sx:0
   const cx=b?w[0]*b.center.x+w[4]*b.center.y+w[8]*b.center.z+w[12]:w[12]
   const cz=b?w[2]*b.center.x+w[6]*b.center.y+w[10]*b.center.z+w[14]:w[14]
   const d=Math.max(0,Math.hypot(cx-c[12],cz-c[14])-r),k=r>40?5:d<15?0:d<40?1:d<80?2:d<160?3:4
   const t=R.distancia[s]||(R.distancia[s]=[0,0,0,0,0,0,0]);t[k]+=n
   // Mallas grandes de un objeto lejano: el alcance de las piezas de más de 3 mil triángulos.
   if(n>3000&&d>40&&r<=40){const a=R.alcance[s+' · '+(o.name||o.geometry?.name||o.type)]||(R.alcance[s+' · '+(o.name||o.geometry?.name||o.type)]=[0,0,0]);a[0]++;a[1]+=n;a[2]=Math.max(a[2],d)}
  }else if(paseActual.startsWith('cámara'))(R.distancia[s]||(R.distancia[s]=[0,0,0,0,0,0,0]))[6]+=n
  if(paseActual.startsWith('sombra')){
   const r=(o.geometry?.boundingSphere?.radius??-1)*Math.max(o.scale.x,o.scale.y,o.scale.z)
   const k=r<0||o.isInstancedMesh||o.isBatchedMesh?5:r<.3?0:r<1?1:r<3?2:r<10?3:4
   const t=R.radioSombra[s]||(R.radioSombra[s]=[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]]);t[k][0]++;t[k][1]+=n
  }
 }
 // Al terminar: a qué material y a qué malla pertenece cada programa enlazado.
 window.__identificar=async()=>{
  const {renderer,scene}=await import('./render.js')
  const porPrograma=new Map(renderer.info.programs.map(q=>[q.program,q])),usos=new Map()
  scene.traverse(o=>{
   for(const m of [].concat(o.material||[],o.customDepthMaterial||[],o.customDistanceMaterial||[])){
    const pr=renderer.properties.get(m)
    for(const q of new Set([pr.currentProgram,...(pr.programs?.values()||[])])){
     if(!q)continue
     const l=usos.get(q)||usos.set(q,new Set()).get(q)
     if(l.size<5){
      let g=o,ruta=[];for(let i=0;i<3&&g;i++,g=g.parent)if(g.name)ruta.push(g.name)
      l.add(`${m.name||m.type}${o.isSkinnedMesh?' [esqueleto]':o.isInstancedMesh?' [instancias]':o.isBatchedMesh?' [lote]':''} en ${ruta.join(' < ')||o.type}`)
     }
    }
   }
  })
  const grupos=new Map(),mats=new Set()
  let mallas=0,visibles=0
  scene.traverse(o=>{
   if(!o.isMesh)return
   mallas++
   let v=true,g=o,raiz=o;for(;g&&g!==scene;g=g.parent){if(!g.visible)v=false;raiz=g}
   if(!v)return
   visibles++
   for(const m of [].concat(o.material||[]))mats.add(m)
   const geo=o.geometry,n=(geo?.index?geo.index.count:geo?.attributes.position?.count||0)/3*(o.isInstancedMesh?o.count:1)
   const k=raiz.name?raiz.name.replace(/-?\d+(_-?\d+)?/g,'#'):(raiz.userData.auto?'auto':raiz.userData.peaton?'peatón':raiz.userData.ride?'vehículo propio':raiz.type)
   const e=grupos.get(k)||grupos.set(k,{mallas:0,tri:0}).get(k);e.mallas++;e.tri+=n
  })
  R.censo={mallas,visibles,materiales:mats.size,programas:renderer.info.programs.length,
   geometrias:renderer.info.memory.geometries,texturas:renderer.info.memory.textures,
   grupos:[...grupos].sort((a,b)=>b[1].tri-a[1].tri).slice(0,24).map(([k,v])=>[k,v.mallas,Math.round(v.tri)])}
  // Por sistema: mallas, triángulos, cuántas proyectan sombra, texturas y su memoria.
  if(sistemaDe){
   const sis=new Map(),texVistas=new Map()
   const fila=s=>sis.get(s)||sis.set(s,{mallas:0,visibles:0,tri:0,sombra:0,triSombra:0,piel:0,inst:0,tex:0,mb:0,geoMb:0,geos:new Set()}).get(s)
   scene.traverse(o=>{
    if(!(o.isMesh||o.isLine||o.isPoints))return
    const s=sistemaDe(o),e=fila(s);e.mallas++
    let v=true;for(let g=o;g;g=g.parent)if(!g.visible)v=false
    if(!v)return
    e.visibles++
    const geo=o.geometry,n=(geo?.index?geo.index.count:geo?.attributes.position?.count||0)/3*(o.isInstancedMesh?o.count:1)
    e.tri+=n;if(o.castShadow){e.sombra++;e.triSombra+=n}
    if(o.isSkinnedMesh)e.piel++;if(o.isInstancedMesh)e.inst++
    if(geo&&!e.geos.has(geo)){e.geos.add(geo);for(const a of Object.values(geo.attributes))e.geoMb+=(a.array?.byteLength||0)/1048576;if(geo.index)e.geoMb+=geo.index.array.byteLength/1048576}
    for(const m of [].concat(o.material||[]))for(const k of ['map','normalMap','roughnessMap','metalnessMap','aoMap','emissiveMap','alphaMap','lightMap','bumpMap','envMap','specularMap']){
     const t=m[k];if(!t||texVistas.has(t))continue
     const im=t.image,w=im?.width||im?.data?.width||0,h=im?.height||im?.data?.height||0
     const b=w*h*4*(t.generateMipmaps!==false?4/3:1)*(t.isCubeTexture?6:1)
     texVistas.set(t,s);e.tex++;e.mb+=b/1048576
    }
   })
   // Matrices recalculadas en cada scene.updateMatrixWorld(): objetos alcanzados
   // cuyo propio matrixAutoUpdate (o el de un ancestro) fuerza recomponer.
   const matrices=new Map()
   const recorrer=(o,forzado,oculto)=>{
    const f=forzado||o.matrixAutoUpdate,x=oculto||!o.visible
    if(o!==scene){const s=sistemaDe(o),e=matrices.get(s)||matrices.set(s,[0,0,0,0]).get(s);e[0]++;if(f)e[1]++;if(o.matrixAutoUpdate)e[2]++;if(f&&x)e[3]++}
    for(const h of o.children)if(h.matrixWorldAutoUpdate||f)recorrer(h,f,x)
   }
   recorrer(scene,false,false)
   R.matrices=[...matrices].sort((a,b)=>b[1][1]-a[1][1])
   R.censoSistemas=[...sis].sort((a,b)=>b[1].tri-a[1].tri).map(([k,v])=>[k,v.mallas,v.visibles,Math.round(v.tri),v.sombra,Math.round(v.triSombra),v.piel,v.inst,v.tex,Math.round(v.mb),Math.round(v.geoMb)])
   R.texturasGrandes=[...texVistas].map(([t,s])=>{const im=t.image,w=im?.width||im?.data?.width||0,h=im?.height||im?.data?.height||0;return [s,t.name||t.source?.data?.src?.replace(/^.*\//,'')||'',w,h]}).sort((a,b)=>b[2]*b[3]-a[2]*a[3]).slice(0,25)
  }
  const pu=renderer.puertaProgramas
  if(pu)R.puerta={saltos:pu.saltos,saltosSombra:pu.saltosSombra,vencidos:pu.vencidos,esperas:pu.esperas.slice(0,400),pipelines:pu.pipelines||0,cercanos:pu.cercanos||0,precalentadosCarga:pu.precalentadosCarga||0,pipelinesSombra:pu.pipelinesSombra||0,saltosPipeline:pu.saltosPipeline||0,esperasPipeline:(pu.esperasPipeline||[]).slice(0,400)}
  programas.forEach(p=>{
   const q=porPrograma.get(p),e=p.__e
   if(!q){e.de='(programa ya liberado)';return}
   e.nombre=q.name;e.de=[...(usos.get(q)||[])].join(' ; ')||'(sin malla en la escena)'
   const k=String(q.cacheKey||'');e.clave=k.length>40?k.slice(0,60):k
  })
 }
 // Qué dibujaba three cuando pidió un programa nuevo: malla, material y pasada.
 let ctx=null,principal=null,rend=null
 window.__conRenderer=(renderer,scene)=>{
  rend=renderer;principal=scene
  const directo=renderer.renderBufferDirect
  renderer.renderBufferDirect=function(cam,sc,geo,mat,obj){
   const previo=ctx;ctx={cam,sc,mat,obj,rt:renderer.getRenderTarget()}
   let r
   try{r=directo.apply(this,arguments)}finally{ctx=previo}
   if(OPC.pso)anotarPSO(renderer,sc,geo,mat,obj)
   return r
  }
  const compilar=renderer.compile
  renderer.compile=function(s,c,t){
   const previo=ctx;ctx={compile:true,raiz:s,sc:t||s,rt:renderer.getRenderTarget()}
   try{return compilar.apply(this,arguments)}finally{ctx=previo}
  }
 }
 // --pso 1: primer dibujo de cada combinación que Metal convierte en un
 // pipeline nuevo (programa, formato del destino, muestras, mezcla, máscara de
 // color, formato de vértices, instancias). En frío, cada una compila en el
 // proceso de la GPU al dibujar.
 const psoVistos=new Set(),firmasGeo=new WeakMap()
 function firmaGeo(g){
  let f=firmasGeo.get(g)
  if(!f){
   f=Object.keys(g.attributes).sort().map(k=>{const a=g.attributes[k];return k+':'+a.itemSize+(a.array?.constructor.name[0]||'')+(a.normalized?'n':'')+(a.isInterleavedBufferAttribute?'@'+a.data.stride+'+'+a.offset:'')}).join(',')+(g.index?'|i'+(g.index.array?.BYTES_PER_ELEMENT||''):'')
   firmasGeo.set(g,f)
  }
  return f
 }
 function anotarPSO(renderer,sc,geo,mat,obj){
  const prog=renderer.properties.get(mat)?.currentProgram
  if(!prog||!geo)return
  const rt=renderer.getRenderTarget(),t=rt?.texture
  const destino=rt?`${t?.type}/${t?.format}/${rt.samples||0}/${rt.depthTexture?.type||(rt.depthBuffer?'d':'-')}${rt.isWebGLCubeRenderTarget?'/cubo':''}`:'lienzo'
  // Metal sólo fija los atributos que el programa lee; el ancho del índice no cuenta.
  const usados=prog.getAttributes?.()||geo.attributes
  const vert=Object.keys(usados).sort().map(n=>{const a=geo.attributes[n];return a?n+a.itemSize+(a.array?.constructor.name[0]||'')+(a.normalized?'n':'')+(a.isInterleavedBufferAttribute?'@'+a.data.stride+'+'+a.offset:''):n+'-'}).join(',')
  const k=`${prog.id}|${destino}|${mat.blending}${mat.transparent?'t':''}${mat.colorWrite===false?'c':''}${mat.premultipliedAlpha?'p':''}|${vert}|${obj.isInstancedMesh?'I':''}${obj.isSkinnedMesh?'S':''}${obj.isBatchedMesh?'B':''}|${obj.isMesh?'m':obj.isLineSegments?'l':obj.isPoints?'p':'o'}`
  if(psoVistos.has(k))return
  psoVistos.add(k)
  R.psoTotal=(R.psoTotal||0)+1
  // Censo: cada pipeline con su programa, clave de material, destino y vértices.
  let ck='';try{ck=String(mat.customProgramCacheKey?.()||'')}catch{}
  if(ck.includes('=>')||ck.includes('{')||ck.length>60)ck=ck.length>60?'(código '+ck.length+')':'(sin clave)'
  ;(R.psos||(R.psos=[])).push([prog.id,prog.name||mat.type,ck,destino,vert,obj.isInstancedMesh?'I':obj.isSkinnedMesh?'S':obj.isBatchedMesh?'B':'',cur.fase===1?Math.round(cur.s||0):-1])
  if(cur.fase!==1)return
  let g=obj,ruta=[],raiz=obj;for(let i=0;g&&g!==principal;g=g.parent,i++){if(i<3&&g.name)ruta.push(g.name);raiz=g}
  const ckey=String(mat.customProgramCacheKey?.()||'').slice(0,24)
  ;(cur.pso||(cur.pso=[])).push(`${prog.name||mat.type}${ckey&&!ckey.includes('=>')&&!ckey.includes('(')?' ['+ckey+']':''} → ${t?.name||destino} · ${ruta.join(' < ')||obj.type}${raiz!==obj&&raiz.name&&!ruta.includes(raiz.name)?' < '+raiz.name:''}${obj.isInstancedMesh?' [inst]':obj.isSkinnedMesh?' [piel]':''} · ${firmaGeo(geo).slice(0,70)}`)
 }
 function pila(){
  const lim=Error.stackTraceLimit;Error.stackTraceLimit=40
  const s=new Error().stack;Error.stackTraceLimit=lim
  return s.split('\n').slice(2).map(l=>l.match(/at (?:\S+\.)?(\S+) \(.*\/([\w]+)\.m?js/)).filter(m=>m&&!m[2].startsWith('three')&&m[1]!=='renderBufferDirect'&&m[1]!=='compile').slice(0,4).map(m=>m[1]+'@'+m[2]).join(' < ')
 }
 function describir(){
  const e={pila:pila()}
  if(!ctx){e.via='fuera de three';return e}
  const rt=ctx.rt
  e.destino=rt?(rt.texture?.name||(rt.isWebGLCubeRenderTarget?'cubo':'')||(rt.width+'x'+rt.height)):'lienzo'
  e.escena=ctx.sc===null?'sombra del sol':ctx.sc===principal?'ciudad':(ctx.sc.name||'escena aparte')
  e.principal=ctx.sc===principal&&!!rt?.depthTexture&&!rt.texture?.name
  if(ctx.compile){e.via='compile';e.malla=ctx.raiz?.name||ctx.raiz?.type;return e}
  e.via='dibujo'
  const o=ctx.obj,m=ctx.mat
  let g=o,raiz=null,ruta=[]
  for(let i=0;g;g=g.parent,i++){if(i<4&&g.name)ruta.push(g.name);if(g.parent===principal)raiz=g}
  e.malla=(ruta.join(' < ')||o.type)+(o.isSkinnedMesh?' [esqueleto]':o.isInstancedMesh?' [instancias]':o.isBatchedMesh?' [lote]':'')
  const ud=raiz?.userData||{}
  e.raiz=raiz?(raiz.name||raiz.type)+' {'+Object.keys(ud).filter(k=>ud[k]&&typeof ud[k]!=='object'&&typeof ud[k]!=='function').slice(0,5).join(',')+'}':'(fuera de la escena principal)'
  // Material que pidió el programa (en sombras, el de profundidad) y el de la malla.
  const propio=[].concat(o.material)[0]
  const desc=x=>x?`${x.type}${x.name?' "'+x.name+'"':''}${x.map?' mapa':''}${x.transparent?' transp':''}${x.side?' cara'+x.side:''}${x.fog===false?' sin-niebla':''}${Object.hasOwn(x,'onBeforeCompile')?' obc:'+(x.customProgramCacheKey?.()||'').toString().slice(0,18):''}`:'?'
  e.material=desc(m)+(m!==propio?' ← de '+desc(propio):'')
  const pr=rend.properties.get(m)
  e.otros=pr?.programs?.size||0
  const simple=!propio?.map&&!propio?.transparent&&!propio?.userData?.espejo&&!propio?.side&&propio?.fog!==false&&!Object.hasOwn(propio||{},'onBeforeCompile')&&!propio?.isShaderMaterial
  const registrable=raiz&&(ud.peaton||ud.ride||ud.auto||ud.calleFija||ud.anticiparMateriales||raiz.isMesh||(raiz.isGroup&&propio?.fog===false&&o.parent===raiz))
  e.razon=!e.principal?'otra pasada (la precarga sólo compila la principal)':!raiz?'fuera de la escena principal':
   !registrable?'raíz no registrada en prepararProgramas':simple?'material simple descartado':
   e.otros?'variante nueva de un material ya compilado':'registrada, pero el dibujo llegó antes'
  try{const v=new o.position.constructor().setFromMatrixPosition(o.matrixWorld),c=new o.position.constructor().setFromMatrixPosition(ctx.cam.matrixWorld);e.dist=Math.round(v.distanceTo(c))}catch{}
  return e
 }
 const sumar=(k,d)=>{cur[k]=(cur[k]||0)+d}
 if(SONDAS){
  const P=WebGL2RenderingContext.prototype
  const medidas={bufferData:'buf',bufferSubData:'buf',texImage2D:'tex',texSubImage2D:'tex',texImage3D:'tex',
   texSubImage3D:'tex',texStorage2D:'tex',texStorage3D:'tex',compressedTexImage2D:'tex',compressedTexSubImage2D:'tex',
   generateMipmap:'tex',copyTexSubImage2D:'tex',compileShader:'prog',linkProgram:'prog',getProgramParameter:'prog',
   getShaderParameter:'prog',getProgramInfoLog:'prog',getShaderInfoLog:'prog',getUniformLocation:'prog',
   getActiveUniform:'prog',getActiveAttrib:'prog',getAttribLocation:'prog',getUniformBlockIndex:'prog',
   getActiveUniformBlockParameter:'prog',getActiveUniforms:'prog',readPixels:'sinc',getBufferSubData:'sinc',
   finish:'sinc',clientWaitSync:'sinc',checkFramebufferStatus:'sinc',getError:'sinc'}
  for(const [k,c] of Object.entries(medidas)){
   const o=P[k]
   if(!o)continue
   P[k]=function(...a){
    const t=reloj(),r=o.apply(this,a),d=reloj()-t
    sumar(dentro?c:c+'Fuera',d);sumar('n'+c,1)
    // Consultas de programa de más de 3 ms: quién las hizo y cuál fue.
    if(c==='prog'&&d>3&&R.lentas.length<200)R.lentas.push({t,d,k:k==='getProgramParameter'?k+'('+a[1]+')':k,dentro,pila:pila()})
    if(k==='bufferData'||k==='bufferSubData'){
     const v=a[k==='bufferData'?1:2],e=v?.BYTES_PER_ELEMENT||1,des=a[3]||0,lon=a[4]
     // bufferData con un tamaño sólo reserva memoria: no transfiere datos.
     const b=typeof v==='number'?0:v?(lon?lon*e:v.byteLength-des*e):0
     sumar('bytes',b)
     if(typeof v==='number')sumar('reservado',v)
     if(DETALLE){
      const f=k+' · '+firma(),r=R.subidas[f]||(R.subidas[f]=[0,0,0,-1,0])
      r[0]++;r[1]+=b;r[4]+=d;if(r[3]!==R.cuadros.length){r[3]=R.cuadros.length;r[2]++}
      if(b>=64*1024||typeof v==='number'&&v>=512*1024){
       const g={t,b:b||v,ms:d,f,i:R.cuadros.length-1,s:cur.s??-1,dentro,arr:typeof v==='number'?null:v}
       R.grandes.push(g)
       if(g.arr){porIdentificar.push(g);if(porIdentificar.length===1)setTimeout(()=>identificar().catch(()=>{}),0)}
       else g.obj='(reserva)'
      }
     }
    }else if(k==='linkProgram'){
     sumar('enlaces',1)
     const e={t,n:a[0].__n||'',len:a[0].__len||0,fase:cur.fase,ms:d,msd:dentro?d:0,ctx:describir()}
     a[0].__e=e;R.enlaces.push(e);programas.push(a[0])
    }else if(c==='prog'&&a[0]?.__e){const e=a[0].__e;e.ms+=d;if(dentro){e.msd+=d;e.f=e.f||{};const kk=k==='getProgramParameter'?k+(a[1]===37297?'(listo)':a[1]===35714?'(enlace)':'('+a[1]+')'):k;e.f[kk]=(e.f[kk]||0)+d}}
    else if(k==='texImage2D'||k==='texSubImage2D'||k==='texStorage2D')sumar('ntexGrandes',1)
    if(DETALLE&&c==='tex'){
     const f=k+' · '+firma(),r=R.subidas[f]||(R.subidas[f]=[0,0,0,-1,0])
     r[0]++;r[4]+=d;if(r[3]!==R.cuadros.length){r[3]=R.cuadros.length;r[2]++}
    }
    return r
   }
  }
  // --cortes 1: trabajos que en ANGLE sobre Metal cierran la pasada abierta o
  // esperan a la GPU. Son conteos: sirven aunque la máquina esté ocupada.
  if(OPC.cortes){
   let dibujos=0,textura=null
   const C=R.cortes={}
   const anotarCorte=(k,ms=0,bytes=0,nota='')=>{
    sumar('c_'+k,1)
    if(cur.fase!==1)return
    const e=C[k]||(C[k]={n:0,ms:0,bytes:0,pilas:{}})
    e.n++;e.ms+=ms;e.bytes+=bytes
    // Saltar las propias sondas: la primera función con archivo.
    const f=nota+new Error().stack.split('\n').slice(2).map(l=>l.match(/at (?:(.+?) \()?.*\/([^\/:?]+\.js)[^:]*:(\d+)/)).filter(Boolean)
     .slice(0,6).map(m=>(m[1]||'?')+' '+m[2]+':'+m[3]).join(' < ')
    e.pilas[f]=(e.pilas[f]||0)+1
   }
   const antes=(k,f)=>{const o=P[k];if(o)P[k]=function(...a){f.call(this,a);return o.apply(this,a)}}
   antes('bindFramebuffer',()=>{dibujos=0})
   for(const k of ['drawElements','drawArrays','drawRangeElements','drawElementsInstanced','drawArraysInstanced'])antes(k,()=>{dibujos++})
   antes('bindTexture',a=>{if(a[0]===3553)textura=a[1]})
   antes('useProgram',a=>{if(a[0])a[0].__usado=true})
   antes('copyBufferSubData',a=>{if(dibujos)anotarCorte(a[1]===34963?'copiaIndices':'copiaVertices',0,a[4])})
   antes('bufferSubData',a=>{
    if(a[0]!==34963||!a[2])return
    const e=a[2].BYTES_PER_ELEMENT||1,b=a[4]?a[4]*e:a[2].byteLength-(a[3]||0)*e
    if(b%4||a[1]%4)anotarCorte('indicesImpares',0,b)
   })
   antes('texSubImage2D',a=>{
    if(!textura)return
    if(textura.__cuadro===cur.t&&dibujos)anotarCorte('texturaRepetida',0,0,(a.length>8?a[4]+'x'+a[5]:'imagen')+' ')
    textura.__cuadro=cur.t
   })
   const consulta=P.getProgramParameter
   P.getProgramParameter=function(p,q){
    if(q!==37297||!p?.__usado)return consulta.call(this,p,q)
    const t=reloj(),r=consulta.call(this,p,q);anotarCorte('programaUsado',reloj()-t);return r
   }
  }
  const fuente=P.shaderSource,unir=P.attachShader
  P.shaderSource=function(sh,src){
   sh.__n=(src.match(/#define SHADER_NAME (\S+)/)||[])[1]||'';if(!sh.__n)sh.__n='?'+src.slice(0,90).replace(/\s+/g,' ');sh.__len=src.length
   // --sal: un uniform propio por corrida que el traductor no puede quitar
   // (vale 0 y no cambia la imagen). El código Metal resultante es nuevo y
   // la caché de programas del sistema no lo conoce: primera visita real.
   if(SAL&&/^#version 300 es/.test(src)){
    const fin=src.lastIndexOf('}'),vertice=/\bgl_Position\b/.test(src),fragmento=/#define gl_FragColor pc_fragColor/.test(src)
    if(fin>0&&(vertice||fragmento)){
     // Declararlo justo antes de main: después de #extension y de los #define.
     const main=src.lastIndexOf('void main(')
     if(main>0&&main<fin)src=src.slice(0,main)+'uniform highp float sal'+SAL+';\n'+src.slice(main,fin)+(vertice?'gl_Position.x+=sal'+SAL+';':'gl_FragColor.a+=sal'+SAL+';')+'\n'+src.slice(fin)
    }
   }
   return fuente.call(this,sh,src)
  }
  P.attachShader=function(pr,sh){
   pr.__n=pr.__n||sh.__n;pr.__len=(pr.__len||0)+(sh.__len||0)
   return unir.call(this,pr,sh)
  }
  // Reparto por pasada: cada destino de dibujo se reconoce por el tamaño de su vista.
  let pase=null
  const vista=P.viewport
  P.viewport=function(x,y,w,h){
   const k=w+'x'+h
   pase=R.pases[k]||(R.pases[k]={dib:0,tri:0,cuadros:0,ultimo:-1})
   return vista.call(this,x,y,w,h)
  }
  const anotar=n=>{
   if(!pase||cur.fase!==1)return
   pase.dib++;pase.tri+=n
   if(pase.ultimo!==cur.t){pase.ultimo=cur.t;pase.cuadros++}
  }
  const contar=(k,i,inst)=>{
   const o=P[k]
   P[k]=function(...a){const n=a[i]*(inst?a[inst]:1)/3;cur.dib++;cur.tri+=n;anotar(n);if(objActual)atribuir(n);return o.apply(this,a)}
  }
  contar('drawElements',1);contar('drawArrays',2);contar('drawRangeElements',3)
  contar('drawElementsInstanced',1,4);contar('drawArraysInstanced',2,3)
  const ext=P.getExtension
  P.getExtension=function(n){
   const e=ext.call(this,n)
   if(e&&n==='WEBGL_multi_draw'&&!e.__sonda){
    e.__sonda=true
    const o=e.multiDrawElementsWEBGL.bind(e)
    e.multiDrawElementsWEBGL=(m,c,co,t,of,oo,n)=>{
     cur.dib++;cur.multi=(cur.multi||0)+n
     let s=0;for(let i=0;i<n;i++)s+=c[co+i]
     cur.tri+=s/3;anotar(s/3);if(objActual)atribuir(s/3)
     return o(m,c,co,t,of,oo,n)
    }
   }
   return e
  }
  const ctx=HTMLCanvasElement.prototype.getContext
  HTMLCanvasElement.prototype.getContext=function(tipo,...a){
   const c=ctx.call(this,tipo,...a)
   if(c&&tipo==='webgl2'&&!gl){
    gl=c
    const d=c.getExtension('WEBGL_debug_renderer_info')
    R.gpu=d?c.getParameter(d.UNMASKED_RENDERER_WEBGL):''
   }
   return c
  }
 }
 // Valla de sincronía: cuándo terminó la GPU los comandos de cada cuadro.
 const vallas=[]
 function sondear(){
  const t=reloj()
  while(vallas.length){
   const v=vallas[0]
   if(gl.getSyncParameter(v.s,gl.SYNC_STATUS)!==gl.SIGNALED)break
   v.c.gpu=t-v.t;gl.deleteSync(v.s);vallas.shift()
  }
 }
 function valla(c){
  if(!gl||gl.isContextLost())return
  vallas.push({s:gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0),c,t:reloj()})
  gl.flush()
  for(const d of [1,2,3,4,6,8,11,15,20,28])setTimeout(sondear,d)
 }
 const raf=window.requestAnimationFrame.bind(window)
 let previo=0,sello=-1
 // Un registro por cuadro presentado aunque lo compartan varios bucles de
 // animación: el del juego puede no ser el primero en correr.
 window.requestAnimationFrame=cb=>raf(t=>{
  const t0=reloj()
  if(t!==sello){
   sello=t
   if(gl&&vallas.length)sondear()
   cur={t:t0,dib:0,tri:0,cola:vallas.length,fase:-1,hilo:0,bucles:0}
   previo=t0;R.cuadros.push(cur)
  }
  const c=cur,antes=c.dib
  c.bucles++;dentro=true
  try{cb(t)}finally{
   dentro=false
   c.hilo+=reloj()-t0;c.fin=reloj()-c.t
   if(performance.memory)c.mem=performance.memory.usedJSHeapSize
   if(gl)c.w=gl.drawingBufferWidth
   if(SONDAS&&c.fase>=0&&c.dib>antes)valla(c)
  }
 })
 new PerformanceObserver(l=>{for(const e of l.getEntries())R.recursos.push({n:e.name.replace(location.origin,''),
  t:e.startTime,d:e.duration,b:e.transferSize||e.encodedBodySize||0,tipo:e.initiatorType})}).observe({type:'resource',buffered:true})
 try{new PerformanceObserver(l=>{for(const e of l.getEntries())R.largas.push({t:e.startTime,d:e.duration})}).observe({type:'longtask'})}catch{}
 window.__marcaSincronia=function __marcaSincronia(){const t=reloj();while(reloj()-t<40);return t}
 // Distancias acumuladas del eje.
 const acum=[0]
 for(let i=1;i<RUTA.length;i++)acum.push(acum[i-1]+Math.hypot(RUTA[i][0]-RUTA[i-1][0],RUTA[i][1]-RUTA[i-1][1]))
 const LARGO=acum.at(-1)
 let tramo=1
 // Escenarios en el sitio: Node marca el inicio (__fase) y manda las teclas.
 // Aquí solo se cuenta el tiempo y, en el giro, se da la vuelta completa en 6 s.
 if(OPC.escenario){
  let a0=null
  window.__mover=p=>{
   if(R.fin)return
   if(!R.t0)R.t0=reloj()
   cur.x=p.x;cur.z=p.z
   if(!window.__fase){cur.fase=0;return}
   const s=(reloj()-window.__fase)/1000
   cur.fase=1;cur.s=s
   if(OPC.escenario==='giro'){a0??=p.a;p.a=a0+2*Math.PI*Math.min(1,Math.max(0,s-1)/6)}
  }
  return
 }
 window.__mover=p=>{
  if(R.fin)return
  if(!R.t0)R.t0=reloj()
  const ms=reloj()-R.t0
  cur.x=p.x;cur.z=p.z
  if(ms<ESPERA){cur.fase=0;return}
  const s=(ms-ESPERA)/1000*VEL
  if(s>=LARGO){R.fin=true;return}
  while(acum[tramo]<s)tramo++
  const a=RUTA[tramo-1],b=RUTA[tramo],u=(s-acum[tramo-1])/(acum[tramo]-acum[tramo-1])
  p.x=a[0]+(b[0]-a[0])*u;p.z=a[1]+(b[1]-a[1])*u
  // Rumbo hacia un punto 60 m adelante para girar con suavidad.
  let k=tramo;while(k<RUTA.length-1&&acum[k]<s+60)k++
  const rumbo=Math.atan2(RUTA[k][0]-p.x,-(RUTA[k][1]-p.z))
  let da=rumbo-p.a;da=Math.atan2(Math.sin(da),Math.cos(da))
  p.a+=da*.08;p.pitch=.06
  cur.fase=1;cur.s=s;cur.x=p.x;cur.z=p.z
 }
}

// Un solo medidor a la vez en la máquina: dos juegos compitiendo por la GPU
// dan cifras que no sirven. El turno se suelta al terminar o si su dueño murió.
const turno=join(tmpdir(),'medir-tirones.turno')
async function tomarTurno(){
 const {mkdirSync,writeFileSync,readFileSync,statSync}=await import('node:fs')
 for(let i=0;;i++){
  try{mkdirSync(turno);writeFileSync(join(turno,'pid'),String(process.pid));return}
  catch{
   // Entre crear la carpeta y escribir el pid hay un instante sin archivo:
   // una carpeta recién creada sin pid tiene dueño vivo, no muerto.
   let vivo=false
   try{process.kill(Number(readFileSync(join(turno,'pid'),'utf8')),0);vivo=true}
   catch(e){
    if(e.code==='ENOENT'){try{vivo=Date.now()-statSync(turno).mtimeMs<10000}catch{vivo=false}}
   }
   if(!vivo){try{rmSync(turno,{recursive:true,force:true})}catch{};continue}
   if(!i)console.error('esperando turno: otro medidor está corriendo')
   await sleep(3000)
  }
 }
}
await tomarTurno()
process.on('exit',()=>{try{rmSync(turno,{recursive:true,force:true})}catch{}})
for(const s of ['SIGINT','SIGTERM'])process.on(s,()=>process.exit(1))
// --punto x,z,rumbo fija el inicio de un escenario sin trazar una vía.
const punto=arg.punto?arg.punto.split(',').map(Number):null
const ruta=punto?[[punto[0],punto[1]],[punto[0],punto[1]],[punto[0]+Math.sin(punto[2]||0),punto[1]-Math.cos(punto[2]||0)]]:await trazar()
const servidor=await servir(),puerto=servidor.address().port
const a0=punto?punto[2]||0:Math.atan2(ruta.at(-1)[0]-ruta[0][0],-(ruta.at(-1)[1]-ruta[0][1]))
const url=`http://127.0.0.1:${puerto}/?${arg.consulta||'calidad=maxima'}&calle=${ruta[0][0].toFixed(1)},${ruta[0][1].toFixed(1)},${a0.toFixed(3)},${punto?.[3]??0.06}`
// Guardián: si la corrida pasa del recorrido (o del escenario) más 3 min,
// el medidor se mata solo y suelta el turno para no bloquear a los demás.
{
 const largoRuta=ruta.reduce((s,q,i)=>i?s+Math.hypot(q[0]-ruta[i-1][0],q[1]-ruta[i-1][1]):0,0)
 const limite=(escenario?15:largoRuta/vel)*1000+espera+num('guardian',180)*1000
 setTimeout(()=>{
  console.error(`GUARDIÁN: la corrida pasó de ${Math.round(limite/1000)} s; se corta y se suelta el turno`)
  process.exit(3)
 },limite).unref()
}
const depurador=20000+Math.floor(Math.random()*20000),perfilChrome=mkdtempSync(tmpdir()+'/tirones-')
const banderas=['--remote-debugging-port='+depurador,'--user-data-dir='+perfilChrome,'--use-angle=metal','--enable-gpu',
 '--ignore-gpu-blocklist','--enable-precise-memory-info','--window-size='+(arg.win||'1600,900'),
 '--force-device-scale-factor='+num('escala',1),'--no-first-run','--no-default-browser-check',
 '--disable-background-timer-throttling','--disable-renderer-backgrounding','--disable-backgrounding-occluded-windows','about:blank']
if(!num('ventana',0))banderas.unshift('--headless=new')
// --libre 1 quita el tope de la pantalla: el intervalo pasa a ser el costo real del cuadro.
if(num('libre',0))banderas.unshift('--disable-gpu-vsync','--disable-frame-rate-limit')
const traza=arg.traza?resolve(arg.traza):null
if(traza)banderas.unshift('--trace-startup='+(arg.trazaCat||'gpu,viz,toplevel'),'--trace-startup-file='+traza,
 '--trace-startup-duration='+Math.ceil(num('trazaSeg',60)),'--trace-startup-record-mode=record-continuously','--trace-startup-format=json')
// --fria 1 usa Chrome for Testing y aparta su caché de Metal: los programas
// se compilan como en la primera visita de un jugador. No toca el Chrome real.
const binario=arg.chrome||(num('fria',0)?process.env.HOME+'/Library/Caches/ms-playwright/chromium-1255/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing'
 :'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome')
if(num('fria',0)){
 const {execFileSync}=await import('node:child_process'),{renameSync,existsSync}=await import('node:fs')
 const cache=execFileSync('getconf',['DARWIN_USER_CACHE_DIR'],{encoding:'utf8'}).trim()
 for(const id of ['com.google.chrome.for.testing.helper','com.google.chrome.for.testing']){
  const m=join(cache,id,'com.apple.metal')
  if(existsSync(m))renameSync(m,join(cache,id,'apartada-'+Date.now()))
 }
}
const chrome=spawn(binario,banderas,{stdio:'ignore'})
process.on('exit',()=>{try{chrome.kill()}catch{}})
let salida
try{
 let info
 for(let i=0;i<60;i++){await sleep(500);try{info=await (await fetch(`http://127.0.0.1:${depurador}/json`)).json();if(info.find(t=>t.type==='page'))break}catch{}}
 // Pestaña propia: la inicial de Chrome for Testing no responde a Page.navigate.
 const pestana=await (await fetch(`http://127.0.0.1:${depurador}/json/new?about:blank`,{method:'PUT'})).json()
 const ws=new WebSocket(pestana.webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r)
 let id=0;const pendientes=new Map(),errores=[]
 ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id&&pendientes.has(m.id)){pendientes.get(m.id)(m);pendientes.delete(m.id)}
  if(m.method==='Runtime.exceptionThrown')errores.push(m.params.exceptionDetails.exception?.description?.slice(0,300))
  if(m.method==='Runtime.consoleAPICalled'&&m.params.type==='error')errores.push(m.params.args.map(a=>a.value||a.description).join(' ').slice(0,300))}
 const enviar=(method,params={})=>new Promise((r,f)=>{
  const i=++id,reloj=setTimeout(()=>f(new Error('Sin respuesta de Chrome: '+method+' '+JSON.stringify(params).slice(0,80))),120000)
  pendientes.set(i,m=>{clearTimeout(reloj);r(m)});ws.send(JSON.stringify({id:i,method,params}))
 })
 const etapa=t=>console.error(new Date().toISOString().slice(11,19),t)
 const ev=async e=>(await enviar('Runtime.evaluate',{expression:e,awaitPromise:true,returnByValue:true})).result?.result?.value
 await enviar('Page.enable');await enviar('Runtime.enable')
 if(num('red',0)){
  await enviar('Network.enable')
  await enviar('Network.emulateNetworkConditions',{offline:false,latency:40,downloadThroughput:20e6/8,uploadThroughput:5e6/8})
 }
 await enviar('Page.addScriptToEvaluateOnNewDocument',{source:`(${sonda})(${JSON.stringify(ruta)},${vel},${espera},${sondas},${num('sal',0)?Date.now()%1e9:0},${detalle},${JSON.stringify({censo,sin,sistemas:SISTEMAS,escenario,pso:num('pso',0),cortes:num('cortes',0)})})`})
 if(asignaciones){await enviar('HeapProfiler.enable');await enviar('HeapProfiler.startSampling',{samplingInterval:16384,includeObjectsCollectedByMajorGC:true,includeObjectsCollectedByMinorGC:true})}
 if(conPerfil){await enviar('Profiler.enable');await enviar('Profiler.setSamplingInterval',{interval:400});await enviar('Profiler.start')}
 const inicioCarga=Date.now()
 await enviar('Page.navigate',{url})
 for(let i=0;i<300;i++){await sleep(500);if(await ev('!!window.__reg?.t0'))break}
 const cargaMs=Date.now()-inicioCarga
 if(!await ev('!!window.__reg?.t0'))throw new Error('El juego no arrancó: '+JSON.stringify(errores.slice(0,5))+' · '+await ev('document.querySelector("#status")?.textContent'))
 const sinc=conPerfil?await ev('__marcaSincronia()'):0
 const largo=ruta.reduce((s,q,i)=>i?s+Math.hypot(q[0]-ruta[i-1][0],q[1]-ruta[i-1][1]):0,0)
 console.error(`cargó en ${r1(cargaMs/1000)} s; recorrido de ${Math.round(largo)} m a ${vel} m/s (${Math.round(largo/vel)} s)`)
 if(escenario)await correrEscenario(escenario,enviar,ev,etapa)
 else for(let i=0;i<(largo/vel+espera/1000+30)*2;i++){await sleep(500);if(await ev('window.__reg.fin'))break}
 await sleep(400)
 etapa('recorrido terminado')
 if(sondas)await ev('window.__identificar().catch(e=>{window.__reg.fallo=String(e)})')
 const reg=JSON.parse(await ev('JSON.stringify(window.__reg)'))
 etapa('registro leído')
 let perfil=null
 if(conPerfil){
  const p=(await enviar('Profiler.stop')).result.profile
  perfil={sinc,nodos:p.nodes.map(n=>({id:n.id,f:n.callFrame.functionName,u:n.callFrame.url.replace(/^.*\//,'').replace(/\?.*$/,''),
   l:n.callFrame.lineNumber,h:n.children||[]})),inicio:p.startTime,muestras:p.samples,deltas:p.timeDeltas}
 }
 let asignado=null,asignadoTotal=0,asignadoMs=0
 if(asignaciones){
  asignadoMs=Date.now()-inicioCarga
  // El muestreo cubre carga y recorrido. Agrupar por función que asigna.
  const h=(await enviar('HeapProfiler.stopSampling')).result.profile,porFuncion=new Map()
  const recorrer=n=>{
   const cf=n.callFrame,k=cf.functionName||cf.url?`${cf.functionName||'(anónima)'} (${cf.url.replace(/^.*\//,'').replace(/\?.*$/,'')}:${cf.lineNumber+1})`:'(raíz)'
   if(n.selfSize){porFuncion.set(k,(porFuncion.get(k)||0)+n.selfSize);asignadoTotal+=n.selfSize}
   for(const c of n.children||[])recorrer(c)
  }
  recorrer(h.head)
  asignado=[...porFuncion].sort((a,b)=>b[1]-a[1]).slice(0,60)
 }
 const lienzo=await ev('(()=>{const c=document.querySelector("canvas");return c?c.width+"x"+c.height:""})()')
 ws.close()
 salida={url:url.replace(/127\.0\.0\.1:\d+/,'local'),dist,vel,espera,sondas,cargaMs,lienzo,errores:[...new Set(errores)].slice(0,8),reg,perfil,asignado,asignadoTotal,asignadoMs,
  opciones:{win:arg.win||'1600,900',escala:num('escala',1),red:num('red',0),ventana:num('ventana',0),libre:num('libre',0),fria:num('fria',0),sal:num('sal',0),pso:num('pso',0)}}
}finally{
 if(traza)for(let i=0;i<120;i++){try{if((await readFile(traza)).length>1000)break}catch{};await sleep(1000)}
 chrome.kill();servidor.close();await sleep(300);try{rmSync(perfilChrome,{recursive:true,force:true})}catch{}}
if(traza)salida.traza=traza
if(arg.salida)await writeFile(arg.salida,JSON.stringify(salida))
analizar(salida)

// Escenarios en el sitio. Las teclas van por el depurador como las de un jugador.
async function correrEscenario(nombre,enviar,ev,etapa){
 const codigos={KeyE:'e',KeyW:'w',KeyC:'c',KeyV:'v',KeyJ:'j',Digit3:'3'}
 const tecla=async(code,tipo)=>enviar('Input.dispatchKeyEvent',{type:tipo,code,key:codigos[code],windowsVirtualKeyCode:codigos[code].toUpperCase().charCodeAt(0)})
 const pulsar=async code=>{await tecla(code,'keyDown');await sleep(70);await tecla(code,'keyUp')}
 const guion={
  giro:[[9000]],
  carro:[[1000,()=>pulsar('KeyE')],[2500,()=>tecla('KeyW','keyDown')],[10500,()=>tecla('KeyW','keyUp')],[12000]],
  arma:[[1000,()=>ev("import('./arsenal.js').then(m=>{m.arsenal.sumar(1e6);return m.arsenal.comprar('ak47')}).then(r=>String(r))").then(r=>etapa('compra: '+r))],
   [2000,()=>pulsar('Digit3')],[3500,()=>tecla('KeyJ','keyDown')],[6500,()=>tecla('KeyJ','keyUp')],
   [7000,()=>pulsar('KeyJ')],[7400,()=>pulsar('KeyJ')],[9000]],
  camara:[[1000,()=>pulsar('KeyC')],[4000,()=>pulsar('KeyC')],[7000,()=>pulsar('KeyV')],[10000,()=>pulsar('KeyV')],[12000]],
 }[nombre]
 if(!guion)throw new Error('Escenario desconocido: '+nombre)
 await sleep(espera)
 await ev('window.__fase=performance.now()')
 const t0=Date.now()
 for(const [t,f] of guion){
  await sleep(Math.max(0,t-(Date.now()-t0)))
  etapa(`${nombre} t=${t} ms`)
  if(f)await f()
 }
 await ev('window.__reg.fin=true')
}

function analizar(d){
 const todos=d.reg.cuadros
 // El intervalo de un cuadro va de su inicio al del siguiente: así el trabajo
 // que lo alarga queda en el mismo cuadro que lo hizo.
 todos.forEach((c,i)=>{c.dt=i+1<todos.length?todos[i+1].t-c.t:c.hilo})
 const cuadros=todos.filter((c,i)=>c.fase===1&&i+1<todos.length)
 const dts=cuadros.map(c=>c.dt),p50=pct(dts,.5)
 const linea=(n,v)=>`${n.padEnd(22)} p50 ${r1(pct(v,.5))}  p95 ${r1(pct(v,.95))}  p99 ${r1(pct(v,.99))}  máx ${r1(Math.max(...v))}`
 console.log(`\n${d.dist}  ·  ${d.reg.gpu}`)
 console.log(`${d.url}  ·  ${d.opciones.win} ×${d.opciones.escala}  ·  lienzo ${d.lienzo||'?'}${d.opciones.libre?'  ·  sin tope de pantalla':''}${d.opciones.fria?'  ·  caché de programas fría':''}${d.opciones.sal?'  ·  sombreadores con sal (caché de Metal fría)':''}${d.opciones.red?'  ·  red lenta':''}${d.sondas?'':'  ·  sin sondas'}`)
 if(d.errores.length)console.log('ERRORES',d.errores)
 console.log(`${cuadros.length} cuadros en ${r1(dts.reduce((a,b)=>a+b,0)/1000)} s  ·  carga inicial ${r1(d.cargaMs/1000)} s`)
 console.log(linea('entre cuadros (ms)',dts))
 console.log(linea('hilo en el cuadro (ms)',cuadros.map(c=>c.hilo)))
 if(d.sondas){
  console.log(linea('GPU tras el cuadro',cuadros.filter(c=>c.gpu!==undefined).map(c=>c.gpu)))
  console.log(linea('llamadas de dibujo',cuadros.map(c=>c.dib+(c.multi||0))))
  console.log(linea('triángulos (miles)',cuadros.map(c=>c.tri/1000)))
 }
 const umbrales=[12.5,16.7,25,33.4,50,100]
 if(d.reg.cortes){
  console.log('CORTES (conteos del recorrido):')
  for(const [k,e] of Object.entries(d.reg.cortes)){
   const con=cuadros.filter(c=>c['c_'+k]).map(c=>c['c_'+k])
   console.log(`  ${k.padEnd(16)} ${e.n} en ${con.length} de ${cuadros.length} cuadros, hasta ${Math.max(0,...con)} por cuadro; ${r1(e.bytes/1024)} KiB, ${r1(e.ms)} ms`)
   for(const [f,n] of Object.entries(e.pilas).sort((a,b)=>b[1]-a[1]).slice(0,5))console.log(`      ${n}  ${f}`)
  }
 }
 console.log('cuadros de más de  '+umbrales.map(u=>`${u} ms: ${dts.filter(x=>x>u).length}`).join('   '))
 const quieto=todos.filter(c=>c.fase===0).map(c=>c.dt)
 if(quieto.length)console.log(linea('quieto antes de salir',quieto))

 // Reparto de CPU por cuadro a partir del perfil.
 const corte=Math.max(p50*1.6,p50+5),largos=cuadros.filter(c=>c.dt>corte)
 const porCuadro=new Map()
 if(d.perfil){
  const P=d.perfil,nodo=new Map(P.nodos.map(n=>[n.id,n]))
  for(const n of P.nodos)for(const h of n.h)nodo.get(h).p=n.id
  let t=P.inicio,des=null
  const tiempos=new Float64Array(P.muestras.length)
  for(let i=0;i<P.muestras.length;i++){t+=P.deltas[i];tiempos[i]=t/1000;if(des===null&&nodo.get(P.muestras[i]).f==='__marcaSincronia')des=t/1000-P.sinc}
  if(des===null){console.log('No se pudo alinear el perfil');return}
  d.desfase=des
  const inicios=todos.map(c=>c.t)
  const etiqueta=n=>n.f?`${n.f} (${n.u}:${n.l+1})`:`(anónima ${n.u}:${n.l+1})`
  for(let i=0;i<P.muestras.length-1;i++){
   const ts=tiempos[i]-des,dur=tiempos[i+1]-tiempos[i]
   let a=0,b=inicios.length-1
   if(ts<inicios[0])continue
   while(a<b){const m=(a+b+1)>>1;if(inicios[m]<=ts)a=m;else b=m-1}
   const c=todos[a],hoja=nodo.get(P.muestras[i])
   let r=porCuadro.get(c)
   if(!r)porCuadro.set(c,r={idle:0,gc:0,nativo:0,js:0,fuera:0,propio:new Map(),incl:new Map(),arch:new Map(),inclFuera:new Map()})
   if(hoja.f==='(idle)'){r.idle+=dur;continue}
   const fuera=ts>c.t+(c.fin||c.hilo)
   if(fuera)r.fuera+=dur
   if(hoja.f==='(garbage collector)')r.gc+=dur
   else if(hoja.f==='(program)')r.nativo+=dur
   else r.js+=dur
   const e=etiqueta(hoja);r.propio.set(e,(r.propio.get(e)||0)+dur)
   const arch=hoja.u||hoja.f;r.arch.set(arch,(r.arch.get(arch)||0)+dur)
   const vistos=new Set()
   for(let n=hoja;n;n=nodo.get(n.p)){
    if(!n.u||n.f==='tick')continue
    const k=etiqueta(n)
    if(!vistos.has(k)){vistos.add(k);r.incl.set(k,(r.incl.get(k)||0)+dur);if(fuera)r.inclFuera.set(k,(r.inclFuera.get(k)||0)+dur)}
   }
  }
 }
 // Causa dominante de cada cuadro largo.
 const causas=new Map(),exceso=new Map(),excesoArch=new Map()
 const normales=cuadros.filter(c=>c.dt<=corte)
 const media=(lista,f)=>lista.reduce((s,c)=>s+f(c),0)/Math.max(1,lista.length)
 const base={hilo:pct(normales.map(c=>c.hilo),.5),gc:media(normales,c=>porCuadro.get(c)?.gc||0),
  idle:pct(normales.map(c=>porCuadro.get(c)?.idle||0),.5)}
 const baseArch=new Map()
 for(const c of normales)for(const [k,v] of porCuadro.get(c)?.arch||[])baseArch.set(k,(baseArch.get(k)||0)+v/normales.length)
 function causa(c){
  const r=porCuadro.get(c),sobra=c.dt-p50
  const partes={
   'subida de buffers':(c.buf||0)+(c.bufFuera||0),'subida de texturas':(c.tex||0)+(c.texFuera||0),
   'compilar o enlazar programas':(c.prog||0)+(c.progFuera||0),'lecturas que esperan a la GPU':(c.sinc||0)+(c.sincFuera||0),
   'recolector de basura':r?r.gc:0,
   'trabajo fuera del cuadro':r?Math.max(0,r.fuera-(c.bufFuera||0)-(c.texFuera||0)-(c.progFuera||0)):0}
  const gl=partes['subida de buffers']+partes['subida de texturas']+partes['compilar o enlazar programas']+partes['lecturas que esperan a la GPU']
  partes['JS del cuadro']=Math.max(0,c.hilo-base.hilo-gl-(r?Math.min(r.gc,c.hilo):0))
  partes['espera (GPU o composición)']=r?Math.max(0,r.idle-base.idle):Math.max(0,sobra-(c.hilo-base.hilo))
  return partes
 }
 for(const c of largos){
  const partes=causa(c),mayor=Object.entries(partes).sort((a,b)=>b[1]-a[1])[0]
  c.causa=mayor[0]
  for(const [k,v] of Object.entries(partes))exceso.set(k,(exceso.get(k)||0)+v)
  causas.set(mayor[0],(causas.get(mayor[0])||0)+1)
  for(const [k,v] of porCuadro.get(c)?.arch||[])excesoArch.set(k,(excesoArch.get(k)||0)+Math.max(0,v-(baseArch.get(k)||0)))
 }
 const sobraTotal=largos.reduce((s,c)=>s+c.dt-p50,0)
 console.log(`\nCUADROS LARGOS: ${largos.length} de ${cuadros.length} pasan de ${r1(corte)} ms; suman ${Math.round(sobraTotal)} ms por encima de la mediana`)
 console.log('Tiempo de más por causa (ms, y cuadros donde manda):')
 for(const [k,v] of [...exceso].sort((a,b)=>b[1]-a[1]))console.log(`  ${k.padEnd(32)} ${String(Math.round(v)).padStart(6)}   ${causas.get(k)||0}`)
 if(d.perfil){
  console.log('Tiempo de más por archivo en los cuadros largos (ms):')
  for(const [k,v] of [...excesoArch].sort((a,b)=>b[1]-a[1]).slice(0,22))console.log(`  ${k.padEnd(34)} ${Math.round(v)}`)
  const incl=new Map()
  for(const c of largos)for(const [k,v] of porCuadro.get(c)?.incl||[])incl.set(k,(incl.get(k)||0)+v)
  const inclBase=new Map()
  for(const c of normales)for(const [k,v] of porCuadro.get(c)?.incl||[])inclBase.set(k,(inclBase.get(k)||0)+v/normales.length)
  console.log('Funciones con más tiempo de más (inclusivo, ms):')
  for(const [k,v] of [...incl].map(([k,v])=>[k,v-(inclBase.get(k)||0)*largos.length]).sort((a,b)=>b[1]-a[1]).slice(0,40))console.log(`  ${String(Math.round(v)).padStart(6)}  ${k}`)
  const fuera=new Map()
  for(const c of cuadros)for(const [k,v] of porCuadro.get(c)?.inclFuera||[])fuera.set(k,(fuera.get(k)||0)+v)
  const totalArch=new Map(),totalPropio=new Map()
  for(const c of cuadros){const r=porCuadro.get(c);if(!r)continue
   for(const [k,v] of r.arch)totalArch.set(k,(totalArch.get(k)||0)+v)
   for(const [k,v] of r.propio)totalPropio.set(k,(totalPropio.get(k)||0)+v)}
  const n=cuadros.length,suma=[...totalArch].reduce((s,[,v])=>s+v,0)
  console.log(`\nHILO PRINCIPAL EN RÉGIMEN: ${r1(suma/n)} ms por cuadro. Por archivo (ms por cuadro y %):`)
  for(const [k,v] of [...totalArch].sort((a,b)=>b[1]-a[1]).slice(0,26))console.log(`  ${(v/n).toFixed(2).padStart(6)}  ${String(Math.round(100*v/suma)).padStart(3)} %  ${k}`)
  console.log('Por función, tiempo propio (ms por cuadro):')
  for(const [k,v] of [...totalPropio].sort((a,b)=>b[1]-a[1]).slice(0,32))console.log(`  ${(v/n).toFixed(3).padStart(7)}  ${k}`)
  console.log('Trabajo fuera del cuadro en todo el recorrido (inclusivo, ms):')
  for(const [k,v] of [...fuera].sort((a,b)=>b[1]-a[1]).slice(0,30))console.log(`  ${String(Math.round(v)).padStart(6)}  ${k}`)
 }
 // Episodios: cuadros largos a menos de 400 ms entre sí.
 const episodios=[]
 for(const c of largos){
  const e=episodios.at(-1)
  if(e&&c.t-e.at(-1).t<400)e.push(c);else episodios.push([c])
 }
 console.log(`\nEPISODIOS (${episodios.length}), los 25 peores:`)
 const peso=e=>e.reduce((s,c)=>s+c.dt-p50,0)
 for(const e of episodios.slice().sort((a,b)=>peso(b)-peso(a)).slice(0,25)){
  const c=e.slice().sort((a,b)=>b.dt-a.dt)[0],r=porCuadro.get(c)
  const rec=d.reg.recursos.filter(x=>x.t+x.d>e[0].t-250&&x.t<e.at(-1).t+e.at(-1).dt).map(x=>x.n.replace(/\?.*$/,'')).slice(0,6)
  const top=r?[...r.incl].sort((a,b)=>b[1]-a[1]).filter(([k])=>!/^\(anónima juego\.js/.test(k)).slice(0,5).map(([k,v])=>`${k.replace(/ \(/,' (')} ${r1(v)}`):[]
  console.log(`  s=${String(Math.round(c.s)).padStart(5)} m  (${Math.round(c.x)},${Math.round(c.z)})  ${e.length} cuadros, +${Math.round(peso(e))} ms; peor ${r1(c.dt)} ms: hilo ${r1(c.hilo)}, GPU ${c.gpu===undefined?'?':r1(c.gpu)}, buf ${r1((c.buf||0)+(c.bufFuera||0))} ms/${Math.round((c.bytes||0)/1024)} KiB, tex ${r1((c.tex||0)+(c.texFuera||0))}, prog ${r1((c.prog||0)+(c.progFuera||0))} (${c.enlaces||0} enlaces), basura ${r?r1(r.gc):'?'}, espera ${r?r1(r.idle):'?'}, fuera ${r?r1(r.fuera):'?'}  → ${c.causa}`)
  if(top.length)console.log('        '+top.join('  |  '))
  const nuevos=todos.filter(x=>x.t>e[0].t-300&&x.t<=e.at(-1).t).flatMap(x=>x.pso||[])
  if(nuevos.length)console.log(`        pipelines nuevos (${nuevos.length}): `+nuevos.slice(0,4).join('  |  '))
  const af=new Map();for(const x of e)for(const [k,v] of porCuadro.get(x)?.inclFuera||[])af.set(k,(af.get(k)||0)+v)
  const tf=[...af].sort((a,b)=>b[1]-a[1]).slice(0,5).filter(([,v])=>v>2).map(([k,v])=>`${k} ${r1(v)}`)
  if(tf.length)console.log('        fuera del cuadro: '+tf.join('  |  '))
  if(rec.length)console.log('        descargas: '+rec.join(', '))
 }
 // Descargas durante el recorrido.
 const t0=cuadros[0]?.t||0,enRuta=d.reg.recursos.filter(x=>x.t>=t0)
 const enCurso=enRuta.map(x=>enRuta.filter(y=>y.t<x.t+x.d&&y.t+y.d>x.t).length)
 console.log(`\nDESCARGAS durante el recorrido: ${enRuta.length} archivos, ${r1(enRuta.reduce((s,x)=>s+x.b,0)/1048576)} MiB; simultáneas máx ${Math.max(0,...enCurso)}; duración p50 ${r1(pct(enRuta.map(x=>x.d),.5))} ms, p99 ${r1(pct(enRuta.map(x=>x.d),.99))} ms`)
 if(d.sondas){
  const s=k=>cuadros.reduce((a,c)=>a+(c[k]||0)+(c[k+'Fuera']||0),0)
  if(d.reg.pases){
   console.log('\nPASADAS por tamaño de vista (llamadas y miles de triángulos por cuadro en que corre; % de cuadros en que corre):')
   for(const [k,v] of Object.entries(d.reg.pases).sort((a,b)=>b[1].tri-a[1].tri).slice(0,14))
    console.log(`  ${k.padEnd(11)} ${String(Math.round(v.dib/Math.max(1,v.cuadros))).padStart(5)} llamadas  ${String(Math.round(v.tri/Math.max(1,v.cuadros)/1000)).padStart(5)}k tris  ${String(Math.round(100*v.cuadros/cuadros.length)).padStart(3)} %   → por cuadro medio: ${Math.round(v.dib/cuadros.length)} llamadas, ${Math.round(v.tri/cuadros.length/1000)}k tris`)
  }
  if(d.reg.atrib){
   const n=cuadros.length,k=v=>String(Math.round(v)).padStart(6)
   const total=new Map()
   for(const [pase,sis] of Object.entries(d.reg.atrib))for(const [s,[dib,tri]] of Object.entries(sis)){
    const e=total.get(s)||total.set(s,{dib:0,tri:0,pases:{}}).get(s);e.dib+=dib;e.tri+=tri;e.pases[pase]=[dib,tri]
   }
   const pases=Object.entries(d.reg.atrib).map(([p,sis])=>[p,Object.values(sis).reduce((a,[x])=>a+x,0),Object.values(sis).reduce((a,[,y])=>a+y,0)]).sort((a,b)=>b[2]-a[2])
   console.log(`\nPASADAS por destino (llamadas y miles de triángulos por cuadro medio):`)
   for(const [p,dib,tri] of pases)console.log(`  ${k(dib/n)} llamadas ${k(tri/n/1000)}k  ${p}`)
   const cols=pases.slice(0,7).map(x=>x[0])
   console.log(`\nSISTEMAS: llamadas | miles de triángulos por cuadro medio, en total y en las pasadas principales:`)
   console.log('  '+'sistema'.padEnd(26)+'   total        '+cols.map((c,i)=>`[${i+1}]`.padStart(14)).join(''))
   cols.forEach((c,i)=>console.log(`     [${i+1}] ${c}`))
   for(const [s,e] of [...total].sort((a,b)=>b[1].tri-a[1].tri).slice(0,40))
    console.log('  '+s.slice(0,26).padEnd(26)+`${k(e.dib/n)} |${k(e.tri/n/1000)}k`+cols.map(c=>{const v=e.pases[c];return v?`${k(v[0]/n)}|${String(Math.round(v[1]/n/1000)).padStart(5)}k`:''.padStart(14)}).join(''))
   if(d.reg.archivos){
    const porArch=new Map()
    for(const [pase,l] of Object.entries(d.reg.archivos))for(const [f,[dib,tri]] of Object.entries(l)){
     const e=porArch.get(f)||porArch.set(f,{dib:0,tri:0,pases:{}}).get(f);e.dib+=dib;e.tri+=tri;e.pases[pase]=[dib,tri]}
    console.log('\nARCHIVOS (sistema · módulo que añadió el objeto), mismas columnas:')
    for(const [s,e] of [...porArch].sort((a,b)=>b[1].tri-a[1].tri).slice(0,40))
     console.log('  '+s.slice(0,40).padEnd(40)+`${k(e.dib/n)} |${k(e.tri/n/1000)}k`+cols.map(c=>{const v=e.pases[c];return v?`${k(v[0]/n)}|${String(Math.round(v[1]/n/1000)).padStart(5)}k`:''.padStart(14)}).join(''))
   }
   if(d.reg.distancia){
    console.log('\nVISTA PRINCIPAL por distancia a la esfera envolvente (miles de triángulos por cuadro medio; 0-15, 15-40, 40-80, 80-160, >160 m, piezas de más de 40 m de radio, en lote o instancias):')
    for(const [s,v] of Object.entries(d.reg.distancia).sort((a,b)=>b[1].reduce((x,y)=>x+y)-a[1].reduce((x,y)=>x+y)).slice(0,25))
     console.log('  '+s.slice(0,26).padEnd(26)+v.map(x=>String(Math.round(x/n/1000)).padStart(7)).join(''))
   }
   if(d.reg.radioSombra){
    console.log('\nSOMBRAS por tamaño del objeto (llamadas | miles de triángulos por cuadro medio; radio <0,3, 0,3-1, 1-3, 3-10, >10 m, instancias o sin radio):')
    for(const [s,v] of Object.entries(d.reg.radioSombra).sort((a,b)=>b[1].reduce((x,y)=>x+y[1],0)-a[1].reduce((x,y)=>x+y[1],0)).slice(0,25))
     console.log('  '+s.slice(0,26).padEnd(26)+v.map(([a,b])=>`${String(Math.round(a/n)).padStart(5)}|${String(Math.round(b/n/1000)).padStart(4)}k`).join(''))
   }
   if(d.reg.objetos){
    for(const pase of cols.slice(0,3)){
     console.log(`\nOBJETOS con más triángulos en «${pase}» (llamadas y miles de triángulos por cuadro medio):`)
     for(const [s,[c,t]] of Object.entries(d.reg.objetos).filter(([s])=>s.startsWith(pase+'¦')||!s.includes('¦')&&pase.startsWith('cámara')).sort((a,b)=>b[1][1]-a[1][1]).slice(0,22))
      console.log(`  ${(c/n).toFixed(1).padStart(6)}  ${String(Math.round(t/n/1000)).padStart(5)}k  ${s.split('¦').at(-1).slice(0,150)}`)
    }
   }
   if(d.reg.alcance){
    console.log('\nPIEZAS DE MÁS DE 3 MIL TRIÁNGULOS dibujadas a más de 40 m (veces por cuadro medio, miles de triángulos por cuadro, distancia máxima):')
    for(const [s,[c,t,m]] of Object.entries(d.reg.alcance).sort((a,b)=>b[1][1]-a[1][1]).slice(0,20))
     console.log(`  ${(c/n).toFixed(1).padStart(6)}  ${String(Math.round(t/n/1000)).padStart(5)}k  ${String(Math.round(m)).padStart(5)} m  ${s}`)
   }
  }
  if(d.reg.censoSistemas){
   console.log('\nESCENA POR SISTEMA al terminar: mallas, visibles, miles de triángulos visibles, con sombra (mallas | miles de tri), con esqueleto, instanciadas, texturas, MiB de texturas, MiB de geometría:')
   for(const [s,m,v,t,so,tso,pi,ins,tx,mb,gmb] of d.reg.censoSistemas.slice(0,30))
    console.log(`  ${s.slice(0,26).padEnd(26)}${String(m).padStart(6)}${String(v).padStart(6)}${String(Math.round(t/1000)).padStart(7)}k${String(so).padStart(6)} |${String(Math.round(tso/1000)).padStart(5)}k${String(pi).padStart(5)}${String(ins).padStart(5)}${String(tx).padStart(5)}${String(mb).padStart(6)}${String(gmb).padStart(6)}`)
   if(d.reg.matrices){
    const t=d.reg.matrices.reduce((a,[,v])=>[a[0]+v[0],a[1]+v[1],a[2]+v[2],a[3]+(v[3]||0)],[0,0,0,0])
    console.log(`MATRICES por cuadro: ${t[0]} objetos alcanzados por updateMatrixWorld, ${t[1]} recalculados (${t[2]} con matrixAutoUpdate propio, ${t[3]} dentro de algo oculto). Por sistema (alcanzados, recalculados, propios, ocultos):`)
    for(const [s,[a,b,c,o]] of d.reg.matrices.slice(0,14))console.log(`  ${s.slice(0,30).padEnd(30)}${String(a).padStart(7)}${String(b).padStart(7)}${String(c).padStart(7)}${String(o??'').padStart(7)}`)
   }
   console.log('TEXTURAS más grandes (sistema, nombre, ancho×alto):')
   for(const [s,nm,w,h] of d.reg.texturasGrandes||[])console.log(`  ${w}×${h}  ${s}  ${nm}`)
  }
  if(d.reg.censo){
   const c=d.reg.censo
   console.log(`\nESCENA al terminar: ${c.visibles} mallas visibles de ${c.mallas}, ${c.materiales} materiales, ${c.programas} programas, ${c.geometrias} geometrías, ${c.texturas} texturas. Triángulos por grupo raíz:`)
   for(const [k,m,t] of c.grupos)console.log(`  ${String(Math.round(t/1000)).padStart(6)}k  ${String(m).padStart(5)} mallas  ${k}`)
  }
  const t1=cuadros[0]?.t||0,pr=(d.reg.enlaces||[]).filter(e=>e.t>=t1)
  const bloq=pr.reduce((a,e)=>a+(e.msd||0),0)
  console.log(`PROGRAMAS enlazados durante el recorrido: ${pr.length} (y ${(d.reg.enlaces||[]).length-pr.length} antes de salir); ${Math.round(bloq)} ms de consultas de programa dentro del cuadro`)
  const razones=new Map()
  for(const e of pr){
   const c=cuadros.findLast(c=>c.t<=e.t),x=e.ctx||{}
   if(x.razon)razones.set(x.razon,(razones.get(x.razon)||0)+1)
   console.log(`  s=${String(Math.round(c?.s||0)).padStart(5)} m  ${String(Math.round(e.ms)).padStart(4)} ms (${Math.round(e.msd||0)} en el cuadro)  ${e.nombre||e.n||''} · ${(e.de||'').slice(0,120)}`)
   if(e.f&&e.msd>=2)console.log('        en el cuadro: '+Object.entries(e.f).sort((a,b)=>b[1]-a[1]).slice(0,4).map(([k,v])=>k+' '+r1(v)).join(', '))
   if(e.ctx)console.log(`        ${x.via}${x.escena?' · '+x.escena+' → '+x.destino:''}${x.malla?' · '+x.malla:''}${x.raiz?' · raíz '+x.raiz:''}${x.material?' · '+x.material:''}${x.dist!==undefined?' · a '+x.dist+' m':''}${x.otros?' · el material ya tenía '+x.otros:''}${x.razon?' → '+x.razon:''}${x.pila?' · '+x.pila:''}`)
  }
  if(razones.size)console.log('  Por razón: '+[...razones].map(([k,v])=>`${v} ${k}`).join(' · '))
  const pu=d.reg.puerta
  const psos=cuadros.reduce((a,c)=>a+(c.pso?.length||0),0)
  if(d.opciones?.pso&&d.reg.psos){
   const P=d.reg.psos,ruta=P.filter(x=>x[6]>=0),familia=k=>k.replace(/-(paso94-1|carrilTM|virrey|excavacion-vial|museo-[\s\S]*)/g,'')
   const prog=new Map();for(const x of P)prog.set(x[0],x)
   const progRuta=new Map();for(const x of ruta)progRuta.set(x[0],x)
   const cuenta=(l,f)=>{const m=new Map();for(const x of l){const k=f(x);m.set(k,(m.get(k)||0)+1)};return [...m].sort((a,b)=>b[1]-a[1])}
   console.log(`\nCENSO DE PIPELINES: ${P.length} en total (${P.length-ruta.length} en la carga, ${ruta.length} en el recorrido), de ${prog.size} programas; en el recorrido tocan ${progRuta.size} programas`)
   console.log('  recorrido por clave de material: '+cuenta(ruta,x=>x[1]+' '+(x[2]||'-')).slice(0,18).map(([k,v])=>`${v} ${k}`).join(' · '))
   console.log('  recorrido por familia (sin sufijos de recorte): '+cuenta(ruta,x=>familia(x[2]||x[1])).slice(0,14).map(([k,v])=>`${v} ${k}`).join(' · '))
   console.log('  recorrido por formato de vértices: '+cuenta(ruta,x=>x[4]+(x[5]?' ['+x[5]+']':'')).slice(0,10).map(([k,v])=>`${v} ${k}`).join(' · '))
   console.log('  recorrido por destino: '+cuenta(ruta,x=>x[3]).map(([k,v])=>`${v} ${k}`).join(' · '))
   const pares=new Set(ruta.map(x=>x[0])),viejos=[...pares].filter(id=>P.some(x=>x[0]===id&&x[6]<0)).length
   console.log(`  de los ${pares.size} programas del recorrido, ${viejos} ya se habían dibujado en la carga (pipelines nuevos por formato o destino) y ${pares.size-viejos} son programas que se estrenan`)
  }
  if(d.opciones?.pso)console.log(`PIPELINES nuevos durante el recorrido: ${psos} en ${cuadros.filter(c=>c.pso).length} cuadros (${d.reg.psoTotal||0} en total con la carga)`)
  const lentas=(d.reg.lentas||[]).filter(x=>x.t>=t1)
  if(lentas.length){console.log(`CONSULTAS DE PROGRAMA de más de 3 ms en el recorrido: ${lentas.length}`)
   for(const x of lentas.slice(0,12)){const c=cuadros.findLast(c=>c.t<=x.t);console.log(`  s=${String(Math.round(c?.s||0)).padStart(5)} m  ${r1(x.d)} ms ${x.dentro?'dentro':'fuera'} del cuadro  ${x.k} · ${x.pila}`)}}
  if(pu?.pipelines||pu?.cercanos)console.log(`PIPELINES preparados antes de mostrarse: ${pu.pipelines}, ${pu.pipelinesSombra||0} de sombra (${pu.saltosPipeline} dibujos aplazados); espera p50 ${r1(pct(pu.esperasPipeline.map(x=>x.ms),.5))} ms, máx ${r1(Math.max(0,...pu.esperasPipeline.map(x=>x.ms)))} ms; la malla más cercana a ${Math.min(Infinity,...pu.esperasPipeline.map(x=>x.dist??Infinity))} m; ${pu.cercanos||0} dibujados sin esperar por estar a menos de 25 m; ${pu.precalentadosCarga||0} mallas precalentadas en la carga`)
  if(pu)console.log(`PUERTA de programas: ${pu.saltos} dibujos aplazados (${pu.saltosSombra} en sombras) por ${pu.esperas.length} programas; espera p50 ${r1(pct(pu.esperas.map(x=>x.ms),.5))} ms, máx ${r1(Math.max(0,...pu.esperas.map(x=>x.ms)))} ms; la malla aplazada más cercana a ${Math.min(Infinity,...pu.esperas.map(x=>x.dist??Infinity))} m; ${pu.vencidos} programas pasaron el plazo y se compilaron en el cuadro`)

  const anchos=[...new Set(cuadros.map(c=>c.w))]
  if(anchos.length>1)console.log(`RESOLUCIÓN: el lienzo cambió ${cuadros.filter((c,i)=>i&&c.w!==cuadros[i-1].w).length} veces durante el recorrido (anchos ${anchos.join(', ')})`)
  if(d.reg.fallo)console.log('No se identificaron los programas:',d.reg.fallo)
  console.log(`SUBIDAS en el recorrido: buffers ${r1(cuadros.reduce((a,c)=>a+(c.bytes||0),0)/1048576)} MiB en ${Math.round(s('buf'))} ms; texturas ${Math.round(s('tex'))} ms; programas ${Math.round(s('prog'))} ms y ${cuadros.reduce((a,c)=>a+(c.enlaces||0),0)} enlaces`)
  const kib=cuadros.map(c=>(c.bytes||0)/1024)
  console.log(`  buffers por cuadro (KiB) p50 ${r1(pct(kib,.5))}  p99 ${r1(pct(kib,.99))}  máx ${r1(Math.max(...kib))}; cuadros con más de 1 MiB: ${kib.filter(x=>x>1024).length}, 2 MiB: ${kib.filter(x=>x>2048).length}, 8 MiB: ${kib.filter(x=>x>8192).length}; llamadas por cuadro p50 ${pct(cuadros.map(c=>c.nbuf||0),.5)}, texturas p50 ${pct(cuadros.map(c=>c.ntex||0),.5)}`)
 }
 // Presupuesto del hilo: sin los cuadros que enlazan programas (otro frente).
 const sinEnlace=cuadros.filter(c=>!c.enlaces&&!((c.prog||0)+(c.progFuera||0)>2)),hilos=sinEnlace.map(c=>c.hilo)
 console.log(`\nHILO sin cuadros que enlazan programas (${sinEnlace.length}): p50 ${r1(pct(hilos,.5))}  p95 ${r1(pct(hilos,.95))}  p99 ${r1(pct(hilos,.99))}  máx ${r1(Math.max(...hilos))}; más de 6 ms: ${hilos.filter(x=>x>6).length}, 8,3 ms: ${hilos.filter(x=>x>8.3).length}, 10 ms: ${hilos.filter(x=>x>10).length}, 12 ms: ${hilos.filter(x=>x>12).length}`)
 // Qué llena los cuadros pesados: tiempo inclusivo por encima de un cuadro típico.
 if(porCuadro.size){
  const pesados=sinEnlace.filter(c=>c.hilo>8.3),tipicos=sinEnlace.filter(c=>c.hilo<=pct(hilos,.5))
  const sumar=(lista,m=new Map())=>{for(const c of lista)for(const [k,v] of porCuadro.get(c)?.incl||[])m.set(k,(m.get(k)||0)+v);return m}
  const a=sumar(pesados),b=sumar(tipicos)
  console.log(`QUÉ LLENA los ${pesados.length} cuadros de más de 8,3 ms de hilo (ms de más sobre un cuadro típico, total; ms en el peor cuadro):`)
  const peor=new Map();for(const c of pesados)for(const [k,v] of porCuadro.get(c)?.incl||[])peor.set(k,Math.max(peor.get(k)||0,v))
  for(const [k,v] of [...a].map(([k,v])=>[k,v-(b.get(k)||0)/Math.max(1,tipicos.length)*pesados.length]).sort((x,y)=>y[1]-x[1]).slice(0,30))
   console.log(`  ${String(Math.round(v)).padStart(6)}  ${String(r1(peor.get(k))).padStart(5)}  ${k}`)
 }
 const mem=cuadros.filter(c=>c.mem).map(c=>c.mem/1048576)
 if(mem.length)console.log(`MEMORIA JS: inicio ${Math.round(mem[0])} MiB, mín ${Math.round(Math.min(...mem))}, máx ${Math.round(Math.max(...mem))}, final ${Math.round(mem.at(-1))}`)
 // Sectores: desde que empieza su construcción hasta que se ve, y avisos de cuadra sin construir.
 const ev=d.reg.sectores||[]
 if(ev.length){
  const t1=cuadros[0]?.t||0,porNivel=new Map(),inicio=new Map(),pedido=new Map(),desdePedido=[]
  for(const [t,fase,id,n] of ev){
   if(fase==='pedido')pedido.set(id,t)
   if(fase==='construcción')inicio.set(id+'/'+n,t)
   if(fase==='visible'&&t>=t1&&inicio.has(id+'/'+n)){
    const l=porNivel.get(n)||porNivel.set(n,[]).get(n)
    l.push(t-inicio.get(id+'/'+n))
    if(pedido.has(id)&&n===2){desdePedido.push(t-pedido.get(id));pedido.delete(id)}
   }
  }
  console.log('SECTORES construidos en el recorrido (de empezar a construir a visible, ms):')
  for(const [n,l] of [...porNivel].sort((a,b)=>b[0]-a[0]))console.log(`  nivel ${n}: ${l.length} sectores  p50 ${Math.round(pct(l,.5))}  p95 ${Math.round(pct(l,.95))}  máx ${Math.round(Math.max(...l))}`)
  if(desdePedido.length)console.log(`  nivel 2 pedido por red → visible: p50 ${Math.round(pct(desdePedido,.5))}  máx ${Math.round(Math.max(...desdePedido))} ms (${desdePedido.length})`)
  const esp=d.reg.esperas||[]
  console.log(`  cuadros con "Cargando la siguiente cuadra": ${esp.length}${esp.length?' en s='+[...new Set(esp.map(e=>Math.round(e[1]/10)*10))].slice(0,12).join(', ')+' m':''}`)
 }
 if(Object.keys(d.reg.subidas||{}).length){
  const n=cuadros.length,filas=Object.entries(d.reg.subidas)
  console.log('\nQUIÉN SUBE (llamadas por cuadro con la función, MiB en total, ms en total, cuadros con la llamada):')
  for(const [f,[k,b,cu,,ms]] of filas.sort((a,b)=>b[1][1]-a[1][1]).slice(0,22))console.log(`  ${String(r1(k/Math.max(1,cu))).padStart(5)}/c ${String(r1(b/1048576)).padStart(8)} MiB ${String(Math.round(ms)).padStart(5)} ms ${String(cu).padStart(6)} c  ${f.slice(0,150)}`)
  console.log('  — por número de cuadros en que aparecen:')
  for(const [f,[k,b,cu,,ms]] of filas.sort((a,b)=>b[1][2]-a[1][2]).slice(0,20))console.log(`  ${String(r1(k/Math.max(1,cu))).padStart(5)}/c ${String(r1(b/1048576)).padStart(8)} MiB ${String(Math.round(ms)).padStart(5)} ms ${String(cu).padStart(6)} c  ${f.slice(0,150)}`)
  const t1=cuadros[0]?.t||0,todasGr=(d.reg.grandes||[]).filter(g=>g.t>=t1),gr=todasGr.filter(g=>g.b>=512*1024)
  console.log(`SUBIDAS DE MÁS DE 512 KiB en el recorrido: ${gr.length}, ${r1(gr.reduce((a,g)=>a+g.b,0)/1048576)} MiB, ${Math.round(gr.reduce((a,g)=>a+g.ms,0))} ms`)
  const reservas=gr.filter(g=>g.obj==='(reserva)')
  console.log(`  (${reservas.length} son reservas sin datos de ${r1(reservas.reduce((a,g)=>a+g.b,0)/1048576)} MiB; abajo sólo las que transfieren)`)
  // Cuadros con más de 2 MiB: qué subidas grandes los forman.
  for(const c of cuadros.filter(c=>(c.bytes||0)>2*1048576)){
   const i=todos.indexOf(c),aqui=todasGr.filter(g=>g.i===i&&g.obj!=='(reserva)').sort((a,b)=>b.b-a.b).slice(0,8)
   console.log(`  cuadro s=${Math.round(c.s)} ${Math.round(c.bytes/1024)} KiB: `+(aqui.map(g=>`${Math.round(g.b/1024)} KiB ${g.f.slice(0,60)} · ${(g.obj||'').slice(0,90)}`).join(' ; ')||'(sólo subidas menores de 64 KiB)'))
  }
  for(const g of gr.filter(g=>g.obj!=='(reserva)').sort((a,b)=>b.b-a.b).slice(0,25))console.log(`  s=${String(Math.round(g.s)).padStart(5)} ${String(Math.round(g.b/1024)).padStart(6)} KiB ${String(r1(g.ms)).padStart(5)} ms ${g.dentro?'':'(fuera) '}${g.f.slice(0,90)} · ${(g.obj||'').slice(0,140)}`)
 }
 if(d.reg.reevaluados&&Object.keys(d.reg.reevaluados).length){
  const f=Object.entries(d.reg.reevaluados).sort((a,b)=>b[1]-a[1]),tot=f.reduce((a,b)=>a+b[1],0)
  console.log(`\nREEVALUACIONES DE PROGRAMA (getParameters) en el recorrido: ${tot}, ${r1(tot/cuadros.length)} por cuadro`)
  for(const [k,v] of f.slice(0,20))console.log(`  ${String(v).padStart(7)}  ${k}   [${(d.reg.muestras?.[k]||[]).join(' | ').slice(0,160)}]`)
  const vs=Object.entries(d.reg.versiones||{}).sort((a,b)=>b[1]-a[1])
  if(vs.length){console.log('  needsUpdate=true de materiales en el recorrido (quién):');for(const [k,v] of vs.slice(0,12))console.log(`  ${String(v).padStart(7)}  ${k.slice(0,170)}`)}
 }
 if(d.asignado){
  console.log(`\nASIGNACIONES por función (MiB muestreados, carga + recorrido): total ${Math.round((d.asignadoTotal||0)/1048576)} MiB en ${r1((d.asignadoMs||0)/1000)} s, ${Math.round((d.asignadoTotal||0)/1048576/((d.asignadoMs||1)/60000))} MiB por minuto`)
  for(const [k,v] of d.asignado.slice(0,30))console.log(`  ${String(r1(v/1048576)).padStart(8)}  ${k}`)
 }
}
