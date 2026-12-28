// Casas populares por programa: el tejido corriente de Bosa y barrios parecidos en vez del generador
// común, que las viste con balcones de vidrio y pórticos de Chicó. Cada casa sale de su huella, sus
// pisos y su ficha de Catastro (fachada, cubierta, conservación, década y comercio); lo que Catastro
// no dice sale de una semilla estable. Las puertas, rejas, garajes, ventanas y avisos son una sola
// lámina para toda la ciudad (source/casas/lamina.py): dos triángulos por pieza. Los muros y techos
// llevan 16 pieles propias con relieve (source/casas/pieles.py), en un solo material.
import {piezas} from './casasPiezas.js'
import {pieles} from './casasPieles.js'
import {celdasCasas,bloqueDe} from './casasIndice.js'
import {porNegocio} from './casasBase.js'
import {barrioDe,sortear,calzadaDe,andenDe,franjasEn} from './casasBarrios.js'
import {conjuntoDe} from './sedes.js'
import {telefono,liviana} from './telefono.js'
import {yaEntro,alEntrar} from './entrada.js'
// Copia de la de soltar.js: este módulo puede llegar tarde a una partida abierta desde antes de publicar, que tiene la vieja.
const devolver=a=>{if(a.buffer.byteLength>=16384)a.buffer.transfer?.(0)}
const {ceil,min,max,floor,round,hypot,abs}=Math
const movil=telefono||liviana
const PISO1=2.72,PISO=2.5,ANDEN=.16,LAMINA='carpinteria',PIEL='pielPopular'
// Al celular le llegan ya a la mitad del lado (source/telefono.py): una cuarta parte de la memoria y sin abrir la entera, que pedía
// 52 MB sólo para la común y la página de Safari no los devuelve. En todos, una vez en la GPU se suelta la copia de JavaScript.
// El computador entra con esas mismas, que bajan en la tercera parte, y cambia a las completas ya jugando.
const chicas=new Set(),PEQUENAS='casas/telefono/',CASAS=clave=>movil?PEQUENAS:chicas.has(clave)?PEQUENAS:'casas/'
const empezarChica=clave=>{movil||yaEntro()?chicas.delete(clave):chicas.add(clave)}
const fichas={},pedidas=new Map()
const laminas=new Map(),texturas=new Map() // por familia; '' es la común
const ceder=()=>globalThis.scheduler?.yield?.()??new Promise(r=>setTimeout(r,0))
// Un archivo que no está o que no se puede abrir no se arregla pidiéndolo otra vez.
const noLlego=(que,{status})=>Object.assign(Error(que+' '+status),{fija:status===404||status===410}),danada=e=>{throw Object.assign(e,{fija:true})}
// Color a la izquierda y relieve a la derecha de cada fila: se juntan en RGBA, una capa por turno
// del navegador para no detener el cuadro.
async function leerPieles(fam,carpeta=CASAS('pieles'+fam),pausa=ceder,signal){
 const clave='pieles'+fam;if(!celdasCasas.has(clave))return null
 const r=await fetch(carpeta+clave+'.webp?v='+celdasCasas.get(clave),{signal});if(!r.ok)throw noLlego('Pieles',r)
 const b=await createImageBitmap(await r.blob(),{colorSpaceConversion:'none'}).catch(danada),LADO=b.width/2,n=b.height/LADO,datos=new Uint8Array(LADO*LADO*4*n)
 const c=typeof OffscreenCanvas==='function'?new OffscreenCanvas(LADO*2,LADO):Object.assign(document.createElement('canvas'),{width:LADO*2,height:LADO}),g=c.getContext('2d',{willReadFrequently:true})
 for(let k=0;k<n;k++){
  g.drawImage(b,0,k*LADO,LADO*2,LADO,0,0,LADO*2,LADO)
  const q=g.getImageData(0,0,LADO*2,LADO).data
  // La primera fila de la textura es v=0: guardar de abajo hacia arriba.
  for(let y=0,o=k*LADO*LADO*4;y<LADO;y++)for(let x=0,i=(LADO-1-y)*LADO*8;x<LADO;x++,i+=4,o+=4){datos[o]=q[i];datos[o+1]=q[i+1];datos[o+2]=q[i+2];datos[o+3]=q[i+LADO*4]}
  // Cada fila leída pesa 2 MiB: la común trae 25 y quedaban esperando al recolector en plena carga.
  devolver(q)
  await pausa()
 }
 b.close();return {datos,lado:LADO,n}
}
const una=(mapa,k,leer)=>{if(!mapa.has(k))mapa.set(k,leer(k).catch(e=>{mapa.delete(k);throw e}));return mapa.get(k)}
async function leerLamina(fam,carpeta=CASAS('lamina'+fam),signal){
 const clave='lamina'+fam;if(!celdasCasas.has(clave))return null
 const r=await fetch(carpeta+'carpinteria'+fam+'.webp?v='+celdasCasas.get(clave),{signal});if(!r.ok)throw noLlego('Carpintería',r)
 return createImageBitmap(await r.blob(),{premultiplyAlpha:'none',colorSpaceConversion:'none'}).catch(danada)
}
const listas={},paquetes=new Map()
// Se piden al preparar la primera celda: quien sólo consulta predios no carga el motor gráfico.
let addMat,calle,escena
const motor=async()=>{({addMat,scene:escena}=await import('./render.js'));({calle}=await import('./casasCalle.js'))}
const primeraLamina=fam=>{empezarChica('lamina'+fam);return leerLamina(fam)},primerasPieles=fam=>{empezarChica('pieles'+fam);return leerPieles(fam)}
const leerFamilia=async k=>{listas[k]={imagen:await una(laminas,k,primeraLamina),capas:await una(texturas,k,primerasPieles)}}
// Para módulos de barrio que arman sus propias casas con estas láminas y pieles (quintaCamacho.js).
export const prepararFamilias=fams=>Promise.all([motor(),...fams.map(leerFamilia)])
export const materialesFamilia=(T,mats)=>material(T,mats)
// Una familia de pieles para quien la use fuera de su barrio: muros de piedra de los cerramientos y de la ladera.
export async function cargarPiel(fam){await motor();const capas=await una(texturas,fam,primerasPieles);listas[fam]??={capas}}
export const ponerPiel=(fam,T,mats)=>{if(listas[fam])materialDe(fam,T,mats)}
export function prepararCelda(id){
 const fam=barrioDe(id)?.familia??''
 if(!pedidas.has(id))pedidas.set(id,Promise.all([una(paquetes,bloqueDe(id),k=>fetch('ciudad/casas/'+k+'.json?v='+celdasCasas.get(id)[0]).then(r=>{if(!r.ok)throw Error('Casas '+k);return r.json()})),motor(),...[...new Set(['','-calle',fam])].map(leerFamilia)])
  .then(([f])=>{fichas[id]=f[id]}).catch(e=>{pedidas.delete(id);console.warn(e)}))
 return pedidas.get(id)
}
// Sin su ficha o sin la lámina, el predio se queda con el generador común.
export function sustituye(id,celda){return !!fichas[celda]?.[id]}
// Para los módulos de barrio que usan estas mismas láminas (santaAna.js).
export const hayLamina=fam=>!!(listas[fam]?.imagen&&listas[fam].capas)
// Cada familia trae, además de lo común, su propia lámina y sus propias pieles: sólo se cargan en sus celdas.
function material(T,mats){for(const fam in listas)materialDe(fam,T,mats)}
// Si se pierden los gráficos ya no hay copia que volver a subir: se leen otra vez los archivos, de a uno. Mientras llegan no se
// sube nada. Lo que falle queda anotado: se reintenta a los 5, 15 y 45 s, luego cada minuto, y de una vez al volver la conexión.
const subidas=[],faltan=new Set()
let leyendo=false,fallas=0,cita,perdidas=0
async function reponer(){
 if(leyendo)return
 leyendo=true;clearTimeout(cita)
 for(const q of faltan)try{
  await q.leer();q.t.needsUpdate=true
  faltan.delete(q);fallas=0
 }catch(e){
  console.warn('Sin láminas de casas',e)
  cita=setTimeout(reponer,min(60000,5000*3**fallas++))
  // Al final de la fila: uno que falle siempre no deja sin turno a los de atrás.
  faltan.delete(q);faltan.add(q)
  break
 }
 leyendo=false
}
globalThis.document?.getElementById?.('game')?.addEventListener('webglcontextrestored',()=>{
 perdidas++
 for(const q of subidas){q.t.onUpdate=null;q.t.version=0;faltan.add(q)}
 fallas=0;reponer()
})
globalThis.addEventListener?.('online',()=>{if(faltan.size){fallas=0;reponer()}})
// Cambiar las que entraron pequeñas por las completas, de a una y por partes: la imagen sube por franjas y las pieles de a cuatro capas
// por cuadro. La pequeña se sigue viendo hasta que la otra está entera. Si falla la red se insiste con las mismas esperas.
// Cada descarga tiene un plazo, más largo en cada intento: una trabada no puede detener a las que van detrás.
let mejoras=Promise.resolve()
const ocioso=()=>new Promise(r=>globalThis.requestIdleCallback?requestIdleCallback(r,{timeout:250}):setTimeout(r,16)),otroCuadro=()=>new Promise(r=>requestAnimationFrame(r))
// Three recalcula los mipmaps de todas las capas en cada tanda y sólo hacen falta con la última: callarlos antes, como en franjas.js.
function sinMipmaps(gl,subir){
 const propia=Object.hasOwn(gl,'generateMipmap'),mipmaps=gl.generateMipmap
 gl.generateMipmap=()=>{}
 try{subir()}finally{if(propia)gl.generateMipmap=mipmaps;else delete gl.generateMipmap}
}
function mejorar(q,intento=0){
 mejoras=mejoras.then(alEntrar).then(async()=>{
  const antes=perdidas,{scene,renderer}=await import('./render.js'),nueva=await q.completa(scene,renderer,()=>{if(perdidas!==antes||faltan.has(q))throw Error('Se perdieron los gráficos')},AbortSignal.timeout(60000*(intento+1)))
  chicas.delete(q.clave)
  const vieja=q.t;q.poner(nueva);vieja.dispose();vieja.onUpdate?.()
 }).catch(e=>{console.warn('Siguen las láminas pequeñas',e);if(!e.fija)setTimeout(()=>mejorar(q,intento+1),min(60000,5000*3**intento))})
}
function materialDe(fam,T,mats){
 const {imagen,capas}=listas[fam]
 if(imagen&&!mats[LAMINA+fam]){
 const lamina=i=>{const t=new T.Texture(i);t.colorSpace=T.SRGBColorSpace;t.flipY=false;t.anisotropy=8;return t}
 const soltar=t=>{t.onUpdate=null;t.image?.close?.()}
 const t=lamina(imagen);t.needsUpdate=true;t.onUpdate=()=>soltar(t)
 const q={t,clave:'lamina'+fam,async leer(){const i=await leerLamina(fam),t=q.t;t.image=i;t.onUpdate=()=>soltar(t)},
  async completa(scene,_,seguir,signal){
   const t=lamina(await leerLamina(fam,'casas/',signal))
   try{
    seguir()
    if(await new Promise(r=>{if(!scene.userData.subirImagen?.(t,r))r(false)}))soltar(t)
    else{t.needsUpdate=true;t.onUpdate=()=>soltar(t)}
    seguir()
   }catch(e){t.dispose();soltar(t);throw e}
   return t
  },
  poner(t){q.t=m.map=t}}
 subidas.push(q)
 const m=materialLamina(T,LAMINA+fam,t)
 if(chicas.has(q.clave))mejorar(q)
 }
 if(!capas||mats[PIEL+fam])return
 const hondos=new Float32Array(32)
 for(const [k,,f='',h=.011] of Object.values(pieles))if(f===fam)hondos[k]=h
 const blanco=new T.DataTexture(new Uint8Array([255,255,255,255]),1,1)
 const arreglo=({datos,lado,n})=>{
  const p=new T.DataArrayTexture(datos,lado,lado,n)
  p.format=T.RGBAFormat;p.type=T.UnsignedByteType;p.colorSpace=T.SRGBColorSpace;p.wrapS=p.wrapT=T.RepeatWrapping;p.minFilter=T.LinearMipmapLinearFilter;p.magFilter=T.LinearFilter
  p.generateMipmaps=true;p.anisotropy=8;return p
 }
 const soltar=p=>{p.onUpdate=null;if(p.image.data)devolver(p.image.data);p.image.data=capas.datos=null}
 const p=arreglo(capas),uniforme={value:p};p.needsUpdate=blanco.needsUpdate=true;p.onUpdate=()=>soltar(p)
 const q={t:p,clave:'pieles'+fam,async leer(){const {datos}=await leerPieles(fam),p=q.t;p.image.data=datos;p.onUpdate=()=>soltar(p)},
  async completa(_,renderer,seguir,signal){
   const nuevas=await leerPieles(fam,'casas/',ocioso,signal),p=arreglo(nuevas),subir=()=>renderer.initTexture(p)
   try{
    for(let k=0;k<nuevas.n;k+=4){
     await otroCuadro();seguir()
     for(let c=k;c<min(nuevas.n,k+4);c++)p.addLayerUpdate(c)
     p.needsUpdate=true
     if(k+4<nuevas.n)sinMipmaps(renderer.getContext(),subir);else subir()
    }
   }catch(e){p.dispose();throw e}finally{soltar(p)}
   return p
  },
  poner(p){q.t=uniforme.value=p}}
 subidas.push(q)
 if(chicas.has(q.clave))mejorar(q)
 // En celular suben de a cuatro capas antes de que se vea la primera casa: de una vez detenían el cuadro 40 ms.
 escena?.userData.subirCapas?.(p)
 materialPiel(T,PIEL+fam,blanco,uniforme,hondos)
}
const materialLamina=(T,clave,map)=>addMat(clave,null,{map,alphaTest:.45,side:T.DoubleSide,specular:0x2a2c2e,shininess:42})
function materialPiel(T,nombre,blanco,uniforme,hondos){
 const m=addMat(nombre,null,{map:blanco,side:T.DoubleSide,specular:0x141414,shininess:10}),antes=m.onBeforeCompile,clave=m.customProgramCacheKey
 // La capa viaja en la parte entera de u (128 por capa); el relieve, en el alfa.
 m.onBeforeCompile=(s,r)=>{
  antes?.call(m,s,r);s.uniforms.pieles=uniforme;s.uniforms.hondos={value:hondos}
  s.fragmentShader='uniform highp sampler2DArray pieles;uniform float hondos[32];\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   vec2 uvPiel=vMapUv;float capaPiel=floor(uvPiel.x/128.);uvPiel.x-=capaPiel*128.+64.;
   vec4 piel=texture(pieles,vec3(uvPiel,capaPiel));diffuseColor.rgb=vColor*piel.rgb;`).replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
   {vec2 aP=dFdx(uvPiel),bP=dFdy(uvPiel);float cercaP=1.-smoothstep(.006,.024,max(length(aP),length(bP)));
   if(cercaP>0.){
    float hondoP=hondos[int(capaPiel+.5)]*cercaP;
    float hx=(texture(pieles,vec3(uvPiel+aP,capaPiel)).a-piel.a)*hondoP,hy=(texture(pieles,vec3(uvPiel+bP,capaPiel)).a-piel.a)*hondoP;
    vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition),R1=cross(sy,normal),R2=cross(normal,sx);float dP=dot(sx,R1);
    normal=normalize(abs(dP)*normal-sign(dP)*(hx*R1+hy*R2));
   }}`)
 }
 m.customProgramCacheKey=()=>'pieles3-'+(clave?.call(m)??'')
 return m
}
// Mallas de muestra con los dos materiales de las casas, sin láminas, para enlazar sus programas durante la carga: casi cualquier
// barrio los estrena a los pocos metros. La clave conserva la familia (render.js la lee hasta el guion) y no queda en mats.
export async function anticipoCasas(T,mats){
 ({addMat}=await import('./render.js'))
 const geo=new T.BufferGeometry(),l=LAMINA+'-muestra',q=PIEL+'-muestra',mapa=()=>new T.Texture()
 const m=[materialLamina(T,l,mapa()),materialPiel(T,q,mapa(),{value:null},new Float32Array(32))]
 delete mats[l];delete mats[q]
 return m.map(m=>new T.Mesh(geo,m))
}
function azarDe(id){let s=Math.imul(id|0,0x9e3779b1)>>>0;return()=>{s=s+0x6d2b79f5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const toma=(r,l)=>l[floor(r()*l.length)]
function peso(r,l){let s=0;for(const [,p] of l)s+=p;s*=r();for(const [v,p] of l)if((s-=p)<0)return v;return l[0][0]}
// El ladrillo, la piedra y los techos traen su color; aquí sólo se varía de una casa a otra.
const tinte=['#ffffff','#f2e6dc','#e6dcd4','#fff1e4','#e9e4e2'],gris='#e4e0d8',placa='#ffffff'
const lonas=['#e8845c','#d9794f','#6f93c2','#b9cddb','#cfd8da','#ffffff','#9db49c','#8b8a88'],pintables=new Set(['panete','pelado','graniplast','pintado','adobe'])
function vestir(B,[fachada,cubierta,estado,decada,comercio],pisos,r,lote=0){
 // Los lotes grandes no son casas: bloque de apartamentos si es alto, bodega si es bajo.
 if(lote>420){
  const c=toma(r,B.claros),sucio=.78+r()*.12,uso=.94+r()*.08,comun={abajo:c,comercio:0,zocalo:null,vuelo:0,uso,sucio,lona:'#ffffff'}
  if(pisos>3){const m=sortear(r(),B.bloques),a=[m,pintables.has(m)?c:toma(r,['#fff1e4','#fbe8d2','#ffffff','#f2e6dc'])];return {...comun,tipo:'bloque',bajo:a,alto:a,muro:a,placa:'gris',techo:'eternit',alerito:false}}
  const m=sortear(r(),B.bodegas),a=[m,m==='pintado'?toma(r,B.pintado):m==='panete'?c:'#ffffff'];return {...comun,tipo:'bodega',bajo:a,alto:a,muro:a,placa:'gris',techo:r()<.5?'zinc':'eternit',alerito:r()<.5}
 }
 const vieja=decada&&decada<1975&&pisos<3,tipo=vieja&&r()<.5?B.viejas:sortear(r(),B.acabados[min(3,max(1,fachada||2))])
 const color=()=>r()<B.parteViva?toma(r,B.vivos):toma(r,B.claros),abajo=color(),propia=()=>toma(r,tinte),fuerte=toma(r,B.pintado)
 const alto=tipo==='obra'?[r()<.6?'bloque':'cemento',propia()]:[tipo,tipo==='pintado'?fuerte:pintables.has(tipo)?(r()<.4?abajo:color()):propia()]
 const bajo=tipo==='obra'?[r()<.5?'cemento':'panete',abajo]:r()<.18?[toma(r,['laja','baldosa','tolete','tableta','mosaico']),propia()]:r()<.34&&pintables.has(tipo)?alto:[r()<.7?'panete':'graniplast',abajo]
 if(bajo[0]==='cemento')bajo[1]=gris
 const techo=cubierta===3||cubierta>=5?'terraza':cubierta===4?'teja':sortear(r(),pisos>1?B.laminas:B.laminas.filter(e=>e[0]!=='terraza'))
 return {tipo,abajo,bajo,alto,comercio,muro:[sortear(r(),B.medianeras),propia()],zocalo:r()<.24?toma(r,['baldosa','laja','tableta','mosaico']):null,placa:sortear(r(),B.placas),
  vuelo:pisos>1&&r()<B.volado.parte?B.volado.min+r()*(B.volado.max-B.volado.min):0,uso:estado===1?.86+r()*.08:.95+r()*.07,techo,lona:r()<.45?toma(r,lonas):'#ffffff',alerito:r()<B.alero,cobertizo:pisos>1&&r()<B.cobertizo,
  recerco:r()<B.recercos.parte?toma(r,B.recercos.colores):null,toldo:toma(r,B.toldos),fuerte,puerta:toma(r,B.puertas),garaje:toma(r,B.garajes),reja:toma(r,B.rejas),ventanal:toma(r,B.ventanales),ventana:toma(r,B.ventanas),
  sucio:estado===1?.62+r()*.16:.76+r()*.16}
}
const L4=[0,0,0,1,1,1,1,0]
// Dos vecinas con el mismo acabado (o el mismo color) se leen como un solo edificio: la segunda se
// vuelve a sortear. El resultado se guarda por celda para que no cambie con la distancia.
const vestidas={}
// Cómo se lee el frente desde la calle: todo ladrillo y toda pintura rojiza son "rojo".
function familia({alto:[m,c]}){
 if(!pintables.has(m))return m==='laja'||m==='mosaico'?'piedra':m==='cemento'?'gris':'rojo'
 const n=parseInt(c.slice(1),16),R=n>>16,G=n>>8&255,B=n&255,a=max(R,G,B),e=min(R,G,B),s=(a-e)/a
 if(s<.12)return 'gris'
 if(a===R)return G-B<(R-B)*.42?'rojo':s<.32?'crema':'amarillo'
 return a===G?'verde':'azul'
}
function vestirCelda(id,predios,vecino){
 const B=barrioDe(id),v=vestidas[id]??=new Map(),todas=Object.values(fichas[id]),mercado=todas.reduce((s,f)=>s+(f[4]?1:0),0)/max(1,todas.length)
 for(const p of predios){
  const f=fichas[id][p[0]];if(!f||v.has(p[0]))continue
  const ring=p[3],N=ring.length,junto=new Set();let lote=0
  for(let i=0,j=N-1;i<N;j=i++)lote+=(ring[j][0]*ring[i][1]-ring[i][0]*ring[j][1])/2
  lote=abs(lote)
  for(let i=0;i<N;i++){
   const [x,z]=ring[i],[X,Z]=ring[(i+1)%N],L=hypot(X-x,Z-z);if(L<1)continue
   const w=vecino((x+X)/2+(Z-z)/L*.35,(z+Z)/2-(X-x)/L*.35,p[0]);if(w&&v.has(w[0]))junto.add(v.get(w[0]))
  }
  let q
  for(let k=0;k<9;k++){const r=azarDe(p[0]+k*7919);q={r,...vestir(B,f,max(1,round(p[1])),r,lote),lote,B};B.vestir?.(q,{r,pisos:max(1,round(p[1])),ficha:f,lote,predio:p});let choca=false;for(const e of junto)if(familia(e)===familia(q))choca=true;if(!choca){q.semilla=p[0]+k*7919;break}}
  q.semilla??=p[0];q.mercado=mercado;v.set(p[0],q)
 }
 return v
}
// Alto del cuerpo sobre el terreno, para no dibujar medianeras que tapa el vecino.
const alero=pisos=>ANDEN+PISO1+(max(1,round(pisos))-1)*PISO
// Calzada, andén y sardinel del barrio. ciudad.js pide aquí cada pieza y, si no hay receta, sigue
// con el asfalto y la losa comunes.
export function pisoBarrio(id,T,mats){
 const B=barrioDe(id);if(!B||!fichas[id])return null
 material(T,mats)
 const uvDe=(m,p)=>{const [k,E]=pieles[m];return p.map((v,i)=>i%2?v/E:k*128+64+v/E)},giro=v=>((v%28.8)+28.8)%28.8
 return {
  conAnden:!!B.andenes,
  // En los barrios de casa con jardín lo que no es andén ni edificio es pasto, no baldosa.
  jardin:!!B.jardin,
  calzada:(nombre,clase)=>calzadaDe(B,nombre,clase),
  // Las carreras y las calles van a cota distinta: donde se cruzan no pelean por el mismo plano.
  cota:u=>abs(u)>.7071?.198:.191,
  pista(b,m,q,s,e,a,d,fase){const f=giro(fase+s),g=f+e-s;b.face(PIEL+(pieles[m][2]??''),q,'#ffffff',uvDe(m,[d,f,d,g,a,g,a,f]))},
  // Lo mismo en la punta redonda de una calle que termina en un camino peatonal.
  punta(b,m,q,{x,z,u,v,sentido:k}){
   const o=x*u+z*v,f=giro(o*k);b.face(PIEL+(pieles[m][2]??''),q,'#ffffff',uvDe(m,q.flatMap(([X,,Z])=>[((Z-z)*u-(X-x)*v)*k,f+(X*u+Z*v-o)*k])))
  },
  anden(b,q,x,z,u,v,s,e,w,Ws=2.57,We=2.57){
   const [m,t]=andenDe(B,x+u*(s+e)/2,z+v*(s+e)/2,u,v),f=giro(x*u+z*v+s),g=f+e-s;b.face(PIEL+(pieles[m][2]??''),q,new T.Color(t,t,t),uvDe(m,[f,Ws,g,We,g,w,f,w]))
  },
  sardinel(b,Q,x,z,u,v,s,e){
   const c=franjasEn(x+u*(s+e)/2,z+v*(s+e)/2);if(!c)return
   const f=giro(x*u+z*v),L=.72;let k=floor((f+s)/L)
   for(let a=s;a<e-.02;k++){
    const g=min(e,(k+1)*L-f),t=new T.Color(c[k%c.length]).multiplyScalar(.74+.22*((k*37%11)/11));if(g-a<.02){a=g+.001;continue}
    b.face('solid',[Q(a,.2,.291),Q(g,.2,.291),Q(g,.012,.31),Q(a,.012,.31)],t);b.face('solid',[Q(a,-.027,.1),Q(a,-.027,.308),Q(g,-.027,.308),Q(g,-.027,.1)],t);b.face('solid',[Q(a,-.027,.308),Q(a,.012,.31),Q(g,.012,.31),Q(g,-.027,.308)],t);a=g
   }
  }
 }
}
// Rejas, muros de antejardín y gradas de cada casa, [x,z,ancho,fondo,giro], tal como quedaron dibujados.
// ciudad.js arma la cuadra antes de registrarla en espacio.js: al pedir los choques ya están.
const cercos=new Map()
export function murosInstitucionales(id,rect){for(const [x,z,w,l,g] of cercos.get(id)??[])rect(x,z,w,l,g,0,false)}
// En la ladera, un edificio largo se nivela con su puerta y la punta de arriba queda bajo tierra: ahí no hay contra qué chocar.
const asomados=new Map()
export const huellasCentro=predio=>asomados.get(predio)
function asomado(ring,altura,tope){
 if(ring.every(([x,z])=>altura(x,z)<tope))return
 const p=[],o=[]
 ring.forEach(([x,z],i)=>{const [X,Z]=ring[(i+1)%ring.length],k=ceil(hypot(X-x,Z-z)/3);for(let j=0;j<k;j++)p.push([x+(X-x)*j/k,z+(Z-z)*j/k])})
 const g=p.map(([x,z])=>tope-altura(x,z))
 p.forEach(([x,z],i)=>{const j=(i+1)%p.length;if(g[i]>=0)o.push([x,z]);if(g[i]>=0!==g[j]>=0){const t=g[i]/(g[i]-g[j]);o.push([x+(p[j][0]-x)*t,z+(p[j][1]-z)*t])}})
 // Los puntos de cada tres metros sólo hacían falta para el corte.
 const q=o.filter(([x,z],i)=>{const [a,b]=o[(i+o.length-1)%o.length],[c,e]=o[(i+1)%o.length];return abs((c-a)*(z-b)-(e-b)*(x-a))>.05})
 return q.length>2?[q]:[]
}
export function* dibujar(b,t,n,d,altura,T,mats){
 const f=fichas[t.id];if(!f||!d)return
 material(T,mats)
 // Lo que ya modela otro módulo de la celda no se vuelve a vestir.
 const otros=(typeof conjuntoDe==='function'?conjuntoDe(t.id)??[]:[]).filter(g=>g.mod.sustituye!==sustituye),ajeno=id=>otros.some(g=>g.mod.sustituye?.(id,t.id,n)||(g.ids?.has?g.ids.has(id):g.ids?.includes?.(id)))
 // La cuadra suma el terreno a cada vértice al final; aquí se trabaja en cota absoluta.
 const lote=Object.create(b)
 // Una cuña es un cuadrado con dos esquinas juntas. El lote saca la luz de los tres primeros puntos: si
 // coinciden o van en línea, la cara sale negra. Aquí se quita la esquina repetida o se empieza por otra.
 const plana=(A,B,C)=>{const a=B[0]-A[0],e=B[1]-A[1],g=B[2]-A[2],h=C[0]-A[0],i=C[1]-A[1],j=C[2]-A[2];return (e*j-g*i)**2+(g*h-a*j)**2+(a*i-e*h)**2<1e-7}
 lote.face=(m,p,c,uv,normales)=>{
  if(!normales&&plana(p[0],p[1],p[2])){
   let ix=p.map((_,i)=>i).filter(i=>{const A=p[i],B=p[(i+1)%p.length];return hypot(A[0]-B[0],A[1]-B[1],A[2]-B[2])>1e-3})
   if(ix.length<3)return
   if(plana(p[ix[0]],p[ix[1]],p[ix[2]])){if(ix.length<4)return;ix=[...ix.slice(1),ix[0]];if(plana(p[ix[0]],p[ix[1]],p[ix[2]]))return}
   if(uv)uv=ix.flatMap(i=>[uv[2*i],uv[2*i+1]]);if(Array.isArray(c))c=ix.map(i=>c[i]);p=ix.map(i=>p[i])
  }
  b.face(m,p.map(([x,y,z])=>[x,y-altura(x,z),z]),c,uv,normales)
 }
 const G=32,rejilla=new Map()
 for(const p of d[1]){
  let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9
  for(const [x,z] of p[3]){x0=min(x0,x);x1=max(x1,x);z0=min(z0,z);z1=max(z1,z)}
  for(let i=floor(x0/G);i<=floor(x1/G);i++)for(let j=floor(z0/G);j<=floor(z1/G);j++){const c=i+'_'+j;(rejilla.get(c)??rejilla.set(c,[]).get(c)).push(p)}
 }
 const vecino=(x,z,id)=>{for(const p of rejilla.get(floor(x/G)+'_'+floor(z/G))??[])if(p[0]!==id&&dentro(p[3],x,z))return p}
 const vestidos=vestirCelda(t.id,d[1],vecino);yield
 const ventas=n===2?[]:null,lisa=barrioDe(t.id)?.mediaLisa
 // ¿Cae en una calzada de la cuadra? Los cercos de conjunto se miden desde el edificio y a veces daban en la vía.
 const enVia=(x,z)=>(d[0]??[]).some(([cm,,,r])=>{for(let i=1;i<r.length;i++){const [a,c]=r[i-1],u=r[i][0]-a,v=r[i][1]-c,t=max(0,min(1,((x-a)*u+(z-c)*v)/(u*u+v*v||1)));if(hypot(x-a-t*u,z-c-t*v)<cm*.01+.2)return true}return false})
 let k=0
 const solidos=[]
 for(const p of d[1]){
  if(!f[p[0]]||ajeno(p[0]))continue
  const q=vestidos.get(p[0]);casa(lote,lisa&&n===1?0:n,p,{...q,solidos,enVia,r:azarDe(q.semilla^0x2f6e2b1)},altura,T,vecino,ventas)
  if(++k%4===0)yield
 }
 cercos.set(t.id,solidos)
 if(ventas?.length)yield* calle(lote,ventas,T,mats,altura,d)
}
function dentro(r,x,z){let s=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,c]=r[i],[e,g]=r[j];if((c>z)!==(g>z)&&x<(e-a)*(z-c)/(g-c)+a)s=!s}return s}
// Las calles de adentro de Chapinero, de la Caracas a la Séptima y de la 53 a la 67.
const deNoche=(x,z)=>x>200&&x<900&&z>2829&&z<4330
const COTAS={ANDEN,PISO1,PISO}
function casa(b,n,[id,pisos0,,ring,frentes0],q,altura,T,vecino,ventas){
 const {r}=q,pisos=max(1,round(pisos0)),N=ring.length,grande=q.tipo==='bloque'||q.tipo==='bodega'
 // El frente del catastro a veces falta (pasajes peatonales) o mira a un patio de atrás. Se mide cuánto
 // aire tiene cada lado: 0 pegado a un vecino, 4 si hay más de 10 m libres, que es la calle.
 const lado=i=>{const [x,z]=ring[i],[X,Z]=ring[(i+1)%N];return hypot(X-x,Z-z)}
 const aire=i=>{const [x,z]=ring[i],[X,Z]=ring[(i+1)%N],L=hypot(X-x,Z-z)||1,u=(X-x)/L,v=(Z-z)/L,a=(x+X)/2,c=(z+Z)/2;let k=0;for(const t of [.35,2.2,6,10]){if(vecino(a+v*t,c-u*t,id))break;k++}return k}
 let frentes=frentes0
 if(grande){frentes=frentes0.slice();for(let i=0;i<N;i++)if(lado(i)>=2.4&&!frentes.includes(i)&&aire(i)>1)frentes.push(i)}
 else if(!frentes0.some(i=>lado(i)>=2.4&&aire(i)>=3)){
  let mejor=-1,nota=max(1.5,...frentes0.map(i=>lado(i)>=2.4?aire(i)+.5:0))
  for(let i=0;i<N;i++){if(lado(i)<2.4||frentes0.includes(i))continue;const k=aire(i)+min(lado(i),30)/61;if(k>nota){nota=k;mejor=i}}
  if(mejor>=0)frentes=[mejor,...frentes0]
 }
 let suma=0,hondo=1e9
 for(const [x,z] of ring){const h=altura(x,z);suma+=h;hondo=min(hondo,h)}
 const col=c=>new T.Color(c).multiplyScalar(q.uso),techo=alero(pisos),H=y=>piso+y
 const bajo=[q.bajo[0],col(q.bajo[1])],alto=[q.alto[0],col(q.alto[1])],muro=[q.muro[0],col(q.muro[1])],canto=q.placa==='color'?['panete',col(q.fuerte)]:q.placa==='gris'?['cemento',col(gris)]:q.placa==='canto'?['canto',col(placa)]:['panete',col(q.placa==='blanca'?'#e6e3da':q.abajo)]
 const enchapado=n===2&&q.zocalo&&q.bajo[0]!==q.zocalo?q.zocalo:null
 const lamina=q.techo!=='terraza',antepecho=lamina?(q.alerito?0:.32):.24
 const esFrente=i=>frentes.includes((i+N)%N)
 let principal=-1,mayor=0
 for(const i of frentes){const [x,z]=ring[i],[X,Z]=ring[(i+1)%N],l=hypot(X-x,Z-z);if(l>mayor){mayor=l;principal=i}}
 // El piso se nivela con el andén del frente principal; en pendiente, cada puerta baja a su andén.
 const [px,pz]=ring[max(0,principal)],[qx,qz]=ring[(max(0,principal)+1)%N],piso=principal<0?suma/N:(altura(px,pz)+altura(qx,qz))/2
 {const h=asomado(ring,altura,piso+techo-.3);h?asomados.set(id,h):asomados.delete(id)}
 const corre=r()*3,plano=(m,p,c,uv)=>{const [k,E,f='']=pieles[m];b.face(PIEL+f,p,c,uv.map((v,i)=>i%2?v/E:k*128+64+v/E))}
 // En la cuesta el vecino de abajo queda más hondo: su techo también, y la medianera baja hasta él.
 const caida=r=>{let h=1e9;for(const [x,z] of r)h=min(h,altura(x,z));return min(0,h-piso)}
 const lejos=n===2?.02:n===1?.05:.14
 for(let i=0;i<N;i++){
  const [x,z]=ring[i],[X,Z]=ring[(i+1)%N],L=hypot(X-x,Z-z);if(L<.05)continue
  const u=(X-x)/L,v=(Z-z)/L,P=(s,y,o=0)=>[x+u*s+v*o,H(y),z+v*s-u*o]
  const cara=(m,c,a,e,l,h,o=0,uv)=>{if(m==='solid'){b.face(m,[P(a,l,o),P(a,h,o),P(e,h,o),P(e,l,o)],c,uv??L4);return}
   // Visto desde la calle s crece hacia la izquierda: u va al revés para que el mundo no quede en espejo.
   const [k,E,f='']=pieles[m],A=k*128+64-a/E+corre,B=k*128+64-e/E+corre;b.face(PIEL+f,[P(a,l,o),P(a,h,o),P(e,h,o),P(e,l,o)],c,[A,l/E,A,h/E,B,h/E,B,l/E])}
  const poner=(nombre,s,y,o,w,h,c='#ffffff')=>{const [a,g,e,k,W,A,f='']=piezas[nombre];w??=W;h??=A;b.face(LAMINA+f,[P(s-w/2,y,o),P(s-w/2,y+h,o),P(s+w/2,y+h,o),P(s+w/2,y,o)],new T.Color(c),[e,1-g,e,1-k,a,1-k,a,1-g]);if(n===2&&deNoche(x,z))prender(nombre,s,y,o,w,h)}
  // Chapinero de noche: sobre parte de las ventanas y de los locales va el vidrio con cuarto que usa la Trece, que prende solo.
  const prender=(nombre,s,y,o,w,h)=>{
   const local=/^(an_lc\d|t1)$/.test(nombre);if(w<1||!local&&!/^(an_v[csi]\d|s[01]|u\d)$/.test(nombre))return
   const k=azarDe(floor((x+u*s)*10)*7919^floor((z+v*s)*10)*31^floor(y*10)*131)();if(k>(local?.7:.45))return
   const a=s-w/2+.07,e=s+w/2-.07,l=y+(local?.36:.07),t=y+h-.07,i=floor(k*997),m=max(1,round(w/3.2)),O=o+.012
   b.face('glass',[P(a,l,O),P(a,t,O),P(e,t,O),P(e,l,O)],new T.Color('#66787e').multiplyScalar(.8+k*.4),[i+m,-1024,i+m,-1023,i,-1023,i,-1024])
   for(const q of w>2.6?[-w/6,w/6]:[0])cara('solid',new T.Color('#4a4d4f'),s+q-.025,s+q+.025,l,t,O+.012)
   if(local)b.face('warm',[P(a+.1,t+.02,O+.02),P(a+.1,t+.06,O+.02),P(e-.1,t+.06,O+.02),P(e-.1,t+.02,O+.02)],new T.Color('#ffffff'),L4)
  }
  // Losa delgada: frente, arriba y abajo.
  const losa=(a,e,y,h,o,c,m='solid')=>{cara(m,c,a,e,y,y+h,o);if(n<2)return;const t=[P(a,y+h,o),P(a,y+h,0),P(e,y+h,0),P(e,y+h,o)],d=[P(a,y,0),P(a,y,o),P(e,y,o),P(e,y,0)],uv=[a,0,a,o,e,o,e,0];if(m==='solid'){b.face(m,t,c,L4);b.face(m,d,c,L4)}else{plano(m,t,c,uv);plano(m,d,c,uv)}}
  const suelo=hondo-piso-.4
  if(!esFrente(i)){
   const w=vecino(x+u*L/2+v*.35,z+v*L/2-u*.35,id),y=w?min(techo,alero(w[1])-.4+caida(w[3])):suelo
   if(y<techo-.05)cara(muro[0],muro[1],0,L,y,techo+antepecho)
   // Costado de esquina que da a la calle: ventanas arriba y alguna abajo, no un muro ciego de media cuadra.
   // Con su propia semilla, para no mover el sorteo del resto de la casa.
   let abierto=false
   if(!w&&!grande&&L>4.2&&!vecino(x+u*L/2+v*2.6,z+v*L/2-u*2.6,id)&&!vecino(x+u*L/2+v*6,z+v*L/2-u*6,id)){
    const e=azarDe(id^(i+1)*7919);abierto=e()<.72||L>9
    if(abierto&&n){
     const m=max(1,round(L/4.6)),g=L/m
     for(let k=0;k<pisos;k++)for(let j=0;j<m;j++){
      const f=e(),s=(j+.5)*g+(e()-.5)*.8,W=min(1.4,g-1.2);if(f>(k?.78:.42)||W<.7)continue
      const y=k?ANDEN+PISO1+(k-1)*PISO+.8:ANDEN+1+min(.2,max(-1.5,altura(x+u*s,z+v*s)-piso))
      poner(k?q.ventana??'s1':q.reja??'v0',s,y,lejos,W,1.2);if(n===2)losa(s-W/2-.06,s+W/2+.06,y-.09,.09,.08,col(gris),'cemento')
     }
    }
   }
   if(n===2&&!w&&!abierto&&L>4.2&&!vecino(x+u*L/2+v*2.6,z+v*L/2-u*2.6,id)&&r()<(q.B.grafiti??.34)){const s=2+r()*(L-4);poner(pintas[floor(r()*pintas.length)],s,.45+min(.2,max(-1.5,altura(x+u*s,z+v*s)-piso)),.02,min(3.4,L-.6))}
   continue
  }
  const vuelo=q.vuelo&&L>2?q.vuelo:0,y1=ANDEN+PISO1
  // Los dos lados de una esquina se prolongan para cerrar el volado.
  const giro=j=>{const [a,c]=ring[(j+N)%N],[e,g]=ring[(j+1+N)%N];return (e-a)*v-(g-c)*u}
  const A=vuelo&&esFrente(i-1)&&giro(i-1)>.3?-vuelo:0,E=vuelo&&esFrente(i+1)&&giro(i+1)<-.3?L+vuelo:L
  if(n<2)cara(bajo[0],bajo[1].clone().multiplyScalar(.9),0,L,suelo,pisos>1?y1:techo+antepecho)
  else{const c=bajo[1],s=c.clone().multiplyScalar(q.sucio),a=c.clone().multiplyScalar(vuelo?.8:.97);cara(bajo[0],[s,c,c,s],0,L,suelo,1.25);cara(bajo[0],[c,a,a,c],0,L,1.25,pisos>1?y1:techo+antepecho)}
  if(pisos>1){
   {const c=alto[1],s=n<2?c:c.clone().multiplyScalar(q.sucio);cara(alto[0],[c,s,s,c],A,E,y1,techo+antepecho,vuelo)}
   if(vuelo&&n){
    plano('cemento',[P(A,y1,0),P(A,y1,vuelo),P(E,y1,vuelo),P(E,y1,0)],col(gris),[A,0,A,vuelo,E,vuelo,E,0])
    const t=techo+antepecho,lado=(s,x,y)=>plano(alto[0],[P(s,y1,x),P(s,t,x),P(s,t,y),P(s,y1,y)],alto[1],[x,y1,x,t,y,t,y,y1])
    if(!A)lado(0,0,vuelo)
    if(E===L)lado(L,vuelo,0)
    if(!lamina)plano('plancha',[P(A,techo,vuelo),P(A,techo,0),P(E,techo,0),P(E,techo,vuelo)],col(gris),[A,vuelo,A,0,E,0,E,vuelo])
   }
   if(n&&q.placa!=='ninguna')for(let k=1;k<=(n===2?pisos-1:1);k++)losa(A,E,ANDEN+PISO1+(k-1)*PISO-.13,.22,vuelo+.045,canto[1],canto[0])
  }
  if(n===2&&antepecho){losa(A,E,techo+antepecho,.08,vuelo+.05,canto[1],canto[0]);cara('cemento',col(gris),E,A,techo,techo+antepecho,vuelo-.12)}
  if(n===2){if(enchapado)cara(enchapado,col('#ffffff'),0,L,suelo,ANDEN+.8,.011);else if(['panete','pelado','graniplast'].includes(q.bajo[0]))cara(q.bajo[0],bajo[1].clone().multiplyScalar(.5),0,L,suelo,ANDEN+.36,.012)}
  // Obra a medias: columnas y vigas de concreto a la vista.
  if(q.tipo==='obra'&&n===2&&pisos>1)for(const s of [A+.13,(A+E)/2,E-.13])if(E-A>5||s!==(A+E)/2)cara('cemento',col(gris),s-.13,s+.13,y1,techo+antepecho,vuelo+.015)
  if(L<(n?1.5:3))continue
  const andenEn=s=>min(.22,max(-1.6,altura(x+u*s,z+v*s)-piso))
  // Franja que choca, de s0 a s1 a lo largo del frente y de o0 a o1 hacia la calle.
  const choca=(s0,s1,o0,o1)=>{const s=(s0+s1)/2,o=(o0+o1)/2;q.solidos.push([x+u*s+v*o,z+v*s-u*o,s1-s0,o1-o0,Math.atan2(v,u)])}
  const local={choca,b,n,T,q,r,i,L,A,E,u,v,P,H,x,z,vuelo,pisos,piso,techo,antepecho,principal:i===principal,altura,cara,poner,losa,plano,col,lejos,andenEn,vecino,id,cotas:COTAS}
  if(n===2&&q.comercio&&i===principal)ventas?.push(local)
  // La receta puede dibujar el frente entero (devuelve true) o agregar piezas encima del común.
  if(q.B.frente?.(local)===true)continue
  if(grande){nave(q,r,n,L,pisos,i===principal,techo,poner,losa,cara,lejos,col,andenEn);continue}
  primero(q,r,n,L,i===principal,poner,losa,lejos,col,andenEn,(s,y,o,uv)=>b.face(LAMINA,[P(s-.3,y,o+.22),P(s-.3,y,o-.22),P(s+.3,y,o-.22),P(s+.3,y,o+.22)],col('#ffffff'),uv),
   (l,y,c)=>{const a=.15,e=l-.15,o=1.05,p=[P(a,y+2.34,.03),P(a,y+2.02,o),P(e,y+2.02,o),P(e,y+2.34,.03)];b.face('solid',[p[1],p[0],p[3],p[2]],col(c),L4);b.face('solid',p,col(c).multiplyScalar(.55),L4);cara('solid',col(c).multiplyScalar(.85),a,e,y+1.84,y+2.02,o)},
   (m,s,y)=>{const [a,g,e,k]=piezas[m],i=vuelo+.1,f=i+.55;if(pisos<2)return;for(const [A,E,d] of [[i,f,-.012],[f,i,.012]])b.face(LAMINA,[P(s+d,y,A),P(s+d,y+1.7,A),P(s+d,y+1.7,E),P(s+d,y,E)],new T.Color('#ffffff'),[e,1-g,e,1-k,a,1-k,a,1-g])},
   // Según el sitio y no al azar: así dos locales vecinos nunca repiten aviso.
   floor(abs((x*u+z*v)*.37)+abs(x*v-z*u)*.05))
  // Plantas altas: ventanal ancho por crujía y a veces una ventana menor.
  const w=E-A,vanos=n?max(1,round(w/3.7)):1,paso=w/vanos,tipoV=q.ventanal,chica=q.ventana,mixta=paso>3.6&&r()<.5&&n===2,cuna=floor(r()*2)
  for(let k=1;k<pisos;k++)for(let j=0;j<vanos;j++){
   const s=A+(j+.5)*paso,y=ANDEN+PISO1+(k-1)*PISO+.72,o=vuelo+lejos,hv=q.tipo==='obra'?1.3:1.5
   const V=(nombre,a,ancho)=>{if(q.recerco&&n)cara('solid',col(q.recerco),a-ancho/2-.12,a+ancho/2+.12,y-.12,y+hv+.12,o-(n===2?.009:.03));poner(nombre,a,y,o,ancho,hv);if(n===2)losa(a-ancho/2-.07,a+ancho/2+.07,y-.09,.09,vuelo+.1,col(gris),'cemento')}
   if(paso<2.3||q.tipo==='obra'&&r()<.6)V(chica,s,min(1.5,paso-.5))
   else if(mixta){const g=(j+cuna)%2?1:-1;V(tipoV,s+g*paso*.14,paso*.56);V(chica,s-g*paso*.33,min(1.05,paso*.24))}
   else V(tipoV,s,n?min(3.6,paso-.62):paso-.9)
  }
 // Cables de teléfono e internet grapados a la fachada, colgando de casa en casa.
  if(n===2&&L>2)for(let c=0;c<2;c++){
   const y=ANDEN+PISO1-.28-c*.13-r()*.1,o=pisos>1?vuelo+.09:.09,h=pisos>1?PISO*.98:0,cae=.1+r()*.16
   for(let j=0;j<4;j++){const g=t=>y+h-cae*4*t*(1-t),t0=j/4,t1=(j+1)/4,x0=A+(E-A)*t0,x1=A+(E-A)*t1;b.face('solid',[P(x0,g(t0),o),P(x0,g(t0)+.022,o),P(x1,g(t1)+.022,o),P(x1,g(t1),o)],col('#1c1d1f'),L4)}
  }
  if(lamina&&q.alerito&&n){
   const m=q.techo,c=col(m==='teja'?'#f2e6dc':q.lona),f=vuelo+.38,y=techo+.06
   plano(m,[P(A-.05,y-.1,f),P(A-.05,y+.16,vuelo-.6),P(E+.05,y+.16,vuelo-.6),P(E+.05,y-.1,f)],c,[A,0,A,1.1,E,1.1,E,0])
   if(n===2){// El borde se ve ondulado: dientes de medio canal.
    const w=m==='teja'?.2:m==='zinc'?.09:.18,k=min(90,floor((E-A)/w));for(let i=0;i<k;i++){const s=A+(i+.5)*(E-A)/k;b.face('solid',[P(s-w*.42,y-.1,f),P(s,y-.1+w*.34,f),P(s+w*.42,y-.1,f)],c.clone().multiply(col(m==='teja'?'#7a4634':'#77756f')),[0,0,.5,1,1,0])}
    plano(m,[P(A-.05,y+.12,vuelo-.6),P(A-.05,y-.13,f),P(E+.05,y-.13,f),P(E+.05,y+.12,vuelo-.6)],c.clone().multiplyScalar(1.5),[A,0,A,1.1,E,1.1,E,0])
   }
  }
  // Cobertizo de la terraza: parales delgados y lámina.
  if(q.cobertizo&&q.techo==='terraza'&&n===2){
   const y=techo+antepecho,f=vuelo-.1,g=E-A,D=min(3,g,q.lote/L*.5)
   // En lotes angostos o torcidos el fondo se saldría hacia el vecino: sin cobertizo.
   if([A+.4,E-.4].every(s=>{const p=P(s,0,.2-D);return dentro(ring,p[0],p[2])})){
   for(const s of [A+.12,(A+E)/2,E-.12])for(const o of [f,f-D]){const w=.035;cara('solid',col('#4a4d50'),s-w,s+w,y,y+(o===f?2.05:2.4),o);b.face('solid',[P(s,y,o-w),P(s,y+(o===f?2.05:2.4),o-w),P(s,y+(o===f?2.05:2.4),o+w),P(s,y,o+w)],col('#4a4d50'),L4)}
   plano('eternit',[P(A,y+2.05,f+.25),P(A,y+2.42,f-D-.2),P(E,y+2.42,f-D-.2),P(E,y+2.05,f+.25)],col(q.lona),[A,0,A,D,E,D,E,0]);plano('eternit',[P(E,y+2.03,f+.25),P(E,y+2.4,f-D-.2),P(A,y+2.4,f-D-.2),P(A,y+2.03,f+.25)],col('#ffffff').multiplyScalar(2.6),[A,0,A,D,E,D,E,0])
   }
  }
  // Terraza con baranda, o varillas y columnas de lo que falta por construir.
  if(q.techo==='terraza'&&n===2){
   if(q.tipo==='obra'||r()<.28){
    for(const s of [A+.2,(A+E)/2,E-.2]){losa(s-.13,s+.13,techo+antepecho,.75,vuelo-.02,col(gris),'cemento');cara('cemento',col(gris),s+.13,s-.13,techo+antepecho,techo+antepecho+.75,vuelo-.3)
     if(n===2)for(const e of [-.08,.08])cara('solid',col('#6b4a38'),s+e-.012,s+e+.012,techo+antepecho+.75,techo+antepecho+1.7,vuelo-.14)}
   }else{const m=max(1,round((E-A)/2.6)),g=(E-A)/m,tb=r()<.5?'b0':'b1';for(let j=0;j<m;j++)poner(tb,A+(j+.5)*g,techo+antepecho+.05,vuelo-.03,g,.82)}
  }
 }
 const completo={b,n,T,q,r,ring,frentes,principal,pisos,piso,techo,altura,col,plano,vecino,id,H,caida,cotas:COTAS}
 if(n)costados(completo)
 if(q.B.casa?.(completo)!==true)cubierta(b,n,ring,q,H,techo,plano,col,T,r,principal)
}
// Primer piso: puerta, ventana con reja, garaje de lámina o local.
const dePuerta=[11,2,12,...['moda','moda','miscelanea','peluqueria','celulares','papeleria'].flatMap(k=>porNegocio[k]??[])],deTienda=[0,6,10,1,...['tienda','tienda','panaderia','fruver','miscelanea'].flatMap(k=>porNegocio[k]??[])],cualquiera=[1,2,3,4,5,6,7,8,9,10,11,12,...Object.values(porNegocio).flat()]
const pintas=Object.keys(piezas).filter(n=>/^b(ca_)?q\d+$/.test(n))
function primero(q,r,n,L,principal,poner,losa,lejos,col,andenEn,tapaDe,toldo,bandera,turno){
 const o=lejos,lista=[],{puerta,garaje,reja}=q
 let libre=L-.3
 const cabe=(nombre,w)=>{if(libre<w+.18)return false;lista.push([nombre,w]);libre-=w+.18;return true}
 const local=()=>peso(r,q.B.locales)
 let pintada=false
 const otra=m=>{if(m!=='c1'&&m!=='c3')return m;if(pintada)return 'c0';pintada=true;return m}
 if(principal||L>4)cabe(puerta,.95)
 let locales=0
 // Casi nadie arrienda el primer piso entero: un local o dos, y al lado el garaje y la puerta de la casa.
 const tope=q.comercio?q.mercado>.55?4:[1,1,1,2,2,4][(q.semilla>>>3)%6]:0
 while(libre>2.2&&locales<tope){cabe(otra(local()),min(2.7,max(2,libre-.2)));locales++}
 if(tope<4){
  if(libre>2.6&&r()<.72)cabe(garaje,min(2.8,libre-.2))
  while(libre>1.25&&lista.length<6){if(libre>3.6&&r()<.3)cabe(garaje,2.7);else cabe(reja,min(1.7,libre-.2))}
 }
 if(!lista.length)return
 if(!n){if(principal){const [m]=lista.reduce((a,e)=>e[1]>a[1]?e:a);poner(m,L/2,ANDEN+andenEn(L/2),o,min(L*.7,4.5),2.1)}return}
 if(r()<.5)lista.reverse()
 const aire=(L-lista.reduce((a,e)=>a+e[1],0))/(lista.length+1)
 let s=aire
 for(const [nombre,w] of lista){
  const c=s+w/2,ven=nombre[0]==='v',y=ANDEN+andenEn(c)
  poner(nombre,c,ven?y+.78:y,o,w,ven?1.38:min(2.32,piezas[nombre][5]))
  if(n===2){
   if(ven){losa(s-.06,s+w+.06,y+.7,.08,.09,col(gris),'cemento');if(r()<.6)poner('m1',c,y+.12,o,.42,.42)}
   else if(nombre[0]==='p'){if(r()<.55){const [a,g,e,k]=piezas.k0,Y=ANDEN+andenEn(c)+.137,o=.75+r()*.5;tapaDe(c,Y,o,[e,1-g,e,1-k,a,1-k,a,1-g])}losa(s-.08,s+w+.08,y-.02,.1,.26,col('#ffffff'),'cemento');if(r()<.7&&aire>.12)poner('m0',s+w+aire/2,y+1.25,o,.4,.34)}
  }
  s+=w+aire
 }
 if(locales&&n){
  // El aviso corresponde a lo que se ve en la vitrina; con la cortina abajo puede ser cualquiera.
  const van=lista.some(e=>e[0]==='t1')?dePuerta:lista.some(e=>e[0]==='t0')?deTienda:q.B.avisos?.length&&turno%5<2?q.B.avisos:cualquiera,e=van[floor(turno*.618034%1*van.length)],m=typeof e==='number'?'a'+e:e,W=min(L-.3,2.8*(L>5?1.25:1));if(q.vuelo)poner(m,L/2,ANDEN+PISO1-.3,q.vuelo+.09,W,.6);else poner(m,L/2,ANDEN+2.24,o+.06,W,.46)
  if(n===2){
   if(r()<.5)toldo(L,ANDEN+andenEn(L/2),q.toldo)
   if(r()<.45)bandera('n'+turno%4,r()<.5?.35:L-.35,ANDEN+2.9)
  }
 }else if(n===2&&r()<.02)poner('a13',L/2,ANDEN+PISO1+.75,(q.vuelo||0)+.04,1.5,.36)
}
// Bloques y bodegas: fachada repetida, sin rejas ni volados.
function nave(q,r,n,L,pisos,principal,techo,poner,losa,cara,lejos,col,andenEn){
 const y0=ANDEN+andenEn(L/2),o=lejos
 if(q.tipo==='bodega'){
  const m=max(1,round(L/9)),g=L/m,alto=min(3.4,techo-ANDEN-.5),tipo=r()<.6?'c4':'c5'
  for(let j=0;j<m;j++){
   const s=(j+.5)*g
   if(principal||r()<.35)poner(tipo,s,y0,o,min(4.2,g-.8),alto)
   else if(n)poner('s2',s,techo-1.25,o,min(3,g-.8),.8)
   if(principal&&n&&g>6.4)poner('p4',s-g/2+.8,y0,o,.95,2.15)
  }
  if(principal&&n&&r()<.4)poner('a'+floor(r()*13),L/2,min(techo-.75,y0+alto+.15),o+.05,min(5,L*.6),.62)
  if(n===2)for(let s=.2;s<L;s+=4.6)cara('cemento',col('#e4e0d8'),s-.14,s+.14,0,techo,.03)
  return
 }
 const m=max(1,round(L/3)),g=L/m,v=toma(r,['s0','s1','s1']),puerta=principal?floor(m/2):-1
 for(let k=0;k<pisos;k++){
  if(n===2&&k)losa(0,L,ANDEN+PISO1+(k-1)*PISO-.1,.2,.03,col('#d8d4cc'),'cemento')
  if(!n){poner('u1',L/2,k?ANDEN+PISO1+(k-1)*PISO+.8:y0+.95,o,L*.86,1.25);continue}
  for(let j=0;j<m;j++){
   if(!k&&j===puerta){poner('p4',(j+.5)*g,y0,o,1.2,2.2);continue}
   poner(k?v:'v0',(j+.5)*g,k?ANDEN+PISO1+(k-1)*PISO+.85:y0+.95,o,min(1.5,g-.7),1.2)
  }
 }
}
// La medianera se decide con un solo punto a mitad del costado. En lados largos el vecino puede ser más
// corto o más bajo en otro tramo: aquí se levanta lo que quedaría abierto.
function costados({q,ring,frentes,techo,plano,col,vecino,id,H,caida,cotas:{ANDEN,PISO1,PISO}}){
 const N=ring.length,tope=techo+(q.techo==='terraza'?.24:q.alerito?0:.32)
 for(let i=0;i<N;i++){
  const [x,z]=ring[i],[X,Z]=ring[(i+1)%N],L=hypot(X-x,Z-z);if(L<2.5||frentes.includes(i))continue
  const u=(X-x)/L,v=(Z-z)/L,en=s=>vecino(x+u*s+v*.35,z+v*s-u*.35,id),alto=w=>w?min(techo,ANDEN+PISO1+max(0,round(w[1])-1)*PISO-.4+caida(w[3])):-1.2,m=en(L/2);if(!m)continue
  const y0=alto(m),y1=y0>=techo-.05?tope:y0+.1,K=max(3,round(L/2)),h=[];for(let k=0;k<K;k++)h.push(alto(en((k+.5)*L/K)))
  for(let k=0;k<K;){
   let e=k;while(e<K&&h[e]===h[k])e++
   if(h[k]<y0-.3){const a=L*k/K,c=L*e/K,P=(s,y)=>[x+u*s,H(y),z+v*s];plano(q.muro[0],[P(a,h[k]),P(a,y1),P(c,y1),P(c,h[k])],col(q.muro[1]),[-a,h[k],-a,y1,-c,y1,-c,h[k]])}
   k=e
  }
 }
}
function cubierta(b,n,ring,q,H,techo,plano,col,T,r,principal){
 const tris=T.ShapeUtils.triangulateShape(ring.map(([x,z])=>new T.Vector2(x,z)),[])
 const c=col(q.techo==='terraza'?gris:q.techo==='teja'?'#f2e6dc':q.lona),m=q.techo==='terraza'?'plancha':q.techo,[ox,oz]=ring[max(0,principal)],[ex,ez]=ring[(max(0,principal)+1)%ring.length],l0=hypot(ex-ox,ez-oz)||1,ux=(ex-ox)/l0,uz=(ez-oz)/l0
 for(const t of tris){
  const p=t.map(i=>[ring[i][0],H(techo),ring[i][1]]),a=(p[1][0]-p[0][0])*(p[2][2]-p[0][2])-(p[1][2]-p[0][2])*(p[2][0]-p[0][0])
  if(a>0)p.reverse()
  plano(m,p,c,p.flatMap(e=>[(e[0]-ox)*ux+(e[2]-oz)*uz,(e[0]-ox)*-uz+(e[2]-oz)*ux]))
 }
 if(n!==2||principal<0)return
 // Tanque y cuarto de la terraza, corridos hacia el fondo para que asomen desde la acera de enfrente.
 let cx=0,cz=0;for(const [x,z] of ring){cx+=x;cz+=z}cx/=ring.length;cz/=ring.length
 if(!dentro(ring,cx,cz))return
 const [x,z]=ring[principal],[X,Z]=ring[(principal+1)%ring.length],ang=Math.atan2(Z-z,X-x),L=hypot(X-x,Z-z)
 if(q.techo==='terraza'&&r()<.55){
  const w=min(3,L*.6),y=H(techo)
  const u=Math.cos(ang),v=Math.sin(ang),K=(a,e,d)=>[cx+u*a-v*d,e,cz+v*a+u*d],W=w/2,D=1.2
  for(const [a,d,e,g,l] of [[-W,D,W,D,w],[W,-D,-W,-D,w],[W,D,W,-D,2.4],[-W,-D,-W,D,2.4]])plano(q.muro[0],[K(a,y,d),K(e,y,g),K(e,y+2.2,g),K(a,y+2.2,d)],col(q.muro[1]),[0,0,l,0,l,2.2,0,2.2])
  const G=W+.2,M=D+.25;plano(r()<.6?'eternit':'zinc',[K(-G,y+2.2,M),K(G,y+2.2,M),K(G,y+2.45,-M),K(-G,y+2.45,-M)],col(q.lona),[0,0,2*G,0,2*G,2*M,0,2*M])
 }
 if(r()<.6){const y=H(techo),f=r()<.6?0x24262a:0x2f62a0,k=1.1;b.rod('solid',f,[cx+k,y+.1,cz],[cx+k,y+1.15,cz],.52,.48,8);b.rod('solid',f,[cx+k,y+1.15,cz],[cx+k,y+1.3,cz],.48,.16,8)}
}
