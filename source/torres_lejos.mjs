// Geometría real de las torres de 70 m o más para verlas de lejos (dist/ciudad/torres/, dist/torresIndice.js).
//   node source/torres_lejos.mjs capturar <carpeta>   abre el juego en Chrome y guarda la malla media de cada torre
//   node source/torres_lejos.mjs formar <carpeta>     las agrupa en bloques de 2 km
//   ... capturar <carpeta> <predio>...                 sólo esas torres; después: cambiar <carpeta>, que las pone en
//   sus bloques, quita las que ya no van y deja las demás como estaban. faltan <carpeta> dice cuáles son nuevas.
// No entran las que ya tienen lámina de fotos (source/edificios_foto/laminas_lejos.py). La captura es
// reanudable: borrar <carpeta>/<predio>.json repite esa torre.
import {spawn} from 'node:child_process'
import {createServer} from 'node:http'
import {createHash} from 'node:crypto'
import {readFile} from 'node:fs/promises'
import {mkdtempSync,mkdirSync,rmSync,readFileSync,writeFileSync,readdirSync,existsSync} from 'node:fs'
import {gunzipSync,gzipSync} from 'node:zlib'
import {tmpdir} from 'node:os'
import {extname,join,resolve,sep} from 'node:path'
import {torres,inexistentes} from '../dist/torresAltasDatos.js'
import {fileURLToPath} from 'node:url'
const dist=fileURLToPath(new URL('../dist/',import.meta.url)),ALTO=70,BLOQUE=2048
const [orden,carpeta,...solo]=process.argv.slice(2)
if(orden==='capturar')await capturar()
else if(orden==='formar')formar()
else if(orden==='cambiar')cambiar()
else if(orden==='faltan'){const v=new Set(bloquesDeHoy().flatMap(([,l])=>l.map(t=>t.id))),h=new Set(elegidas().map(t=>t.id));console.log('nuevas',[...h].filter(i=>!v.has(i)).join(' '),'| sobran',[...v].filter(i=>!h.has(i)).join(' '))}
else console.log('Uso: capturar <carpeta> | formar <carpeta>')

function elegidas(){
 const porPiso=[3.05,3.14,3.54,3.65,3.54,2.94,4.72,4.21],foto=new Set(),L=new Map()
 for(const f of readdirSync(dist+'edificios/lejos'))if(f.endsWith('.bin')){
  let b=readFileSync(dist+'edificios/lejos/'+f);if(b[0]===31&&b[1]===139)b=gunzipSync(b)
  for(let k=0;k<b.length;k+=80)foto.add(b.readUInt32LE(k))
 }
 const falsas=new Set(inexistentes),relevadas=new Map()
 for(const [id,,,x,z,,,niveles] of torres){
  const p=niveles.at(-1)[1],r=[];for(let k=0;k<p.length;k+=2)r.push([x+p[k],z+p[k+1]])
  relevadas.set(id||'x'+x,[...(relevadas.get(id)||[]),r])
 }
 const dentro=(r,x,z)=>{let d=false;for(let i=0,j=r.length-1;i<r.length;j=i++)if((r[i][1]>z)!==(r[j][1]>z)&&x<(r[j][0]-r[i][0])*(z-r[i][1])/(r[j][1]-r[i][1])+r[i][0])d=!d;return d}
 for(const dir of ['','norte/','urbana/'])for(const f of readdirSync(dist+'ciudad/'+dir)){
  if(!/^-?\d+_-?\d+\.bin$/.test(f))continue
  for(const [n,pisos,perfil,anillo] of JSON.parse(gunzipSync(readFileSync(dist+'ciudad/'+dir+f)))[1]){
   const id=n>>>0,r=anillo.map(p=>[p[0]/10,p[1]/10])
   let extra=relevadas.get(id)
   // Modeladas a mano sin predio propio: van con el que las contiene.
   for(const [k,v] of relevadas)if(typeof k==='string'){const c=[0,1].map(e=>v[0].reduce((s,p)=>s+p[e],0)/v[0].length);if(dentro(r,...c)){extra=[...(extra||[]),...v];relevadas.delete(k);console.log(k,'va con',id)}}
   if(foto.has(id)||falsas.has(id)||!extra&&pisos*porPiso[perfil]<ALTO)continue
   L.set(id,{id,celda:f.slice(0,-4),anillos:[r,...(extra||[])]})
  }
 }
 for(const k of relevadas.keys())if(typeof k==='string')console.log('sin predio',k)
 return [...L.values()]
}

async function capturar(){
 mkdirSync(carpeta,{recursive:true})
 const todas=elegidas();console.log('torres',todas.length)
 const pendientes=()=>todas.filter(t=>(!solo.length||solo.includes(String(t.id)))&&!existsSync(join(carpeta,t.id+'.json')))
 // Copias servidas, no guardadas: la escena a mano y todas las cuadras en su nivel medio.
 const cambiar=(f,a,b)=>{const s=readFileSync(dist+f,'utf8');if(s.split(a).length!==2)throw Error('No se reconoce '+f);return Buffer.from(s.replace(a,b))}
 const servidos={
  '/juego.js':cambiar('juego.js','function tick(now){','globalThis.__g={p,scene,viajar,altura}\nfunction tick(now){'),
  '/render.js':cambiar('render.js','export const mats={}','export const mats=globalThis.__mats={}'),
  '/ciudad.js':cambiar('ciudad.js','let prioridad=atras?5:3','n=1;let prioridad=atras?5:3')
 }
 // Cada malla recuerda su lote: los pasos a desnivel y las calles propias cambian el material por una copia.
 {const s=servidos['/render.js'].toString(),a='new T.Mesh(g,(this.materiales??mats)[o.m])';if(s.split(a).length!==2)throw Error('No se reconoce el lote');servidos['/render.js']=Buffer.from(s.replace(a,a+';mesh.userData.lote=o.m'))}
 servidos['/ciudad.js']=Buffer.from(servidos['/ciudad.js'].toString().replace('const n=dv<(old===2','let n=dv<(old===2'))
 const tipos={'.js':'text/javascript','.json':'application/json','.html':'text/html','.css':'text/css','.webp':'image/webp','.wasm':'application/wasm'}
 const servidor=createServer(async(q,r)=>{try{let u=decodeURIComponent(new URL(q.url,'http://x').pathname);if(u.endsWith('/'))u+='index.html'
  const archivo=resolve(dist,'.'+u);if(!archivo.startsWith(resolve(dist)+sep)){r.writeHead(404);r.end();return}
  const d=servidos[u]??await readFile(archivo);r.writeHead(200,{'content-type':tipos[extname(u)]||'application/octet-stream'});r.end(d)}catch{r.writeHead(404);r.end()}}).listen(0,'127.0.0.1')
 await new Promise(r=>servidor.once('listening',r))
 const sleep=ms=>new Promise(r=>setTimeout(r,ms)),perfil=mkdtempSync(tmpdir()+'/torres-')
 const chrome=spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',['--headless=new','--remote-debugging-port=0','--user-data-dir='+perfil,'--use-angle=metal','--enable-gpu','--ignore-gpu-blocklist','--mute-audio','--window-size=640,360','--no-first-run','about:blank'],{stdio:'ignore'})
 try{
  let info;for(let i=0;i<120;i++){await sleep(500);try{const port=+readFileSync(perfil+'/DevToolsActivePort','utf8').split('\n')[0];info=await(await fetch(`http://127.0.0.1:${port}/json`)).json();if(info.find(t=>t.type==='page'))break}catch{}}
  const ws=new WebSocket(info.find(t=>t.type==='page').webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r)
  let n=0;const espera=new Map();ws.onmessage=e=>{const m=JSON.parse(e.data);espera.get(m.id)?.(m);espera.delete(m.id)}
  const send=(method,params={})=>new Promise(r=>{const i=++n;espera.set(i,r);ws.send(JSON.stringify({id:i,method,params}))})
  const ev=async e=>{const r=(await send('Runtime.evaluate',{expression:e,awaitPromise:true,returnByValue:true})).result;if(r?.exceptionDetails)console.log(JSON.stringify(r.exceptionDetails).slice(0,500));return r?.result?.value}
  await send('Page.enable');await send('Page.navigate',{url:`http://127.0.0.1:${servidor.address().port}/`})
  for(let i=0;i<180;i++){await sleep(1000);if(await ev(`document.querySelector('#loading')?.hidden===true&&!!globalThis.__g`))break}
  await ev(`globalThis.__cuadras=()=>__g.scene.children.filter(o=>/^Sector/.test(o.name)).map(o=>o.name.split(' ')[1]);globalThis.__torre=${enPagina}`)
  for(let t;t=pendientes().find(t=>!t.fallida);){
   const [cx,cz]=[0,1].map(e=>t.anillos.at(-1).reduce((s,p)=>s+p[e],0)/t.anillos.at(-1).length)
   let ok=false
   for(const [i,j] of [[70,60],[-70,-60],[0,90],[90,0],[-90,0],[0,-90],[140,120],[-140,120]]){await ev(`__g.viajar(${cx+i},${cz+j},0,0,'x')`);if(ok=await ev(`Math.hypot(__g.p.x-(${cx}),__g.p.z-(${cz}))<240`))break}
   if(!ok){t.fallida=true;console.log('sin llegar a',t.id);continue}
   // Hasta que no entren cuadras nuevas en 4 s.
   for(let i=0,igual=0,antes='';i<45&&igual<4;i++){await sleep(1000);const s=await ev('__cuadras().sort().join()');igual=s===antes&&s.split(',').includes(t.celda)?igual+1:0;antes=s}
   const hay=new Set(await ev('__cuadras()'))
   for(const u of pendientes()){
    const c=u.anillos.at(-1)[0]
    if(!hay.has(u.celda)||Math.hypot(c[0]-cx,c[1]-cz)>420)continue
    const r=await ev(`__torre(${JSON.stringify(u.anillos)})`)
    if(r?.tris>8)writeFileSync(join(carpeta,u.id+'.json'),JSON.stringify({id:u.id,...r}))
    else u.fallida=true
    console.log(u.id,r?.tris,r?.alto?.toFixed(0),Object.entries(r?.partes||{}).map(([m,p])=>m+':'+p.i.length/3).join(' '))
   }
   if(!existsSync(join(carpeta,t.id+'.json')))t.fallida=true
  }
  console.log('faltan',pendientes().map(t=>t.id).join(' '))
  ws.close()
 }finally{chrome.kill();servidor.close();await sleep(500);try{rmSync(perfil,{recursive:true,force:true})}catch{}}
}

// Corre dentro de la página. Triángulos de las cuadras montadas que pertenecen a la torre.
function enPagina(anillos){
 const nombres=new Map();for(const k in Object.getOwnPropertyDescriptors(__mats)){const d=Object.getOwnPropertyDescriptor(__mats,k);if(d.value?.isMaterial)nombres.set(d.value,k)}
 const cerca=(r,x,z,m)=>{let d=false,mejor=1e9;for(let i=0,j=r.length-1;i<r.length;j=i++){const a=r[i],b=r[j];if((a[1]>z)!==(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])d=!d
  const u=b[0]-a[0],v=b[1]-a[1],l=u*u+v*v||1,t=Math.max(0,Math.min(1,((x-a[0])*u+(z-a[1])*v)/l));mejor=Math.min(mejor,Math.hypot(x-a[0]-t*u,z-a[1]-t*v))}return d||mejor<m}
 const xs=anillos.flat().map(p=>p[0]),zs=anillos.flat().map(p=>p[1]),caja=[Math.min(...xs)-14,Math.max(...xs)+14,Math.min(...zs)-14,Math.max(...zs)+14]
 const partes={};let tris=0,alto=0
 for(const s of __g.scene.children)if(/^Sector/.test(s.name))for(const o of s.children){
  if(!o.isMesh||o.isInstancedMesh)continue
  const g=o.geometry,p=g.attributes.position,c=g.attributes.color,h=g.attributes.normal,w=g.attributes.uv,ix=g.index
  const b=g.boundingBox;if(!ix||!c||b&&(b.max.x<caja[0]||b.min.x>caja[1]||b.max.z<caja[2]||b.min.z>caja[3]))continue
  let m=nombres.get(o.material)??(__mats[o.userData.lote]?o.userData.lote:undefined);if(!m)for(const [k,v] of nombres)if(k.map&&k.map===o.material.map){m=v;break}
  let mapa,q
  for(let i=0;i<ix.count;i+=3){
   const v=[ix.getX(i),ix.getX(i+1),ix.getX(i+2)],x=(p.getX(v[0])+p.getX(v[1])+p.getX(v[2]))/3,z=(p.getZ(v[0])+p.getZ(v[1])+p.getZ(v[2]))/3
   if(x<caja[0]||x>caja[1]||z<caja[2]||z>caja[3])continue
   const suelo=__g.altura(x,z),sube=Math.max(p.getY(v[0]),p.getY(v[1]),p.getY(v[2]))-suelo
   if(sube<7||!anillos.some(r=>cerca(r,x,z,sube>40?12:1.2)))continue
   if(!m){partes['?'+(o.material.name||o.material.uuid.slice(0,6))]??={i:[],v:[]};partes['?'+(o.material.name||o.material.uuid.slice(0,6))].i.push(0,0,0);continue}
   if(!mapa){mapa=new Map();q=partes[m]??={v:[],i:[]}}
   for(const k of v){
    let n=mapa.get(k)
    if(n===undefined){mapa.set(k,n=q.v.length/11);q.v.push(p.getX(k),p.getY(k),p.getZ(k),h.getX(k),h.getY(k),h.getZ(k),c.getX(k),c.getY(k),c.getZ(k),w?w.getX(k):0,w?w.getY(k):0)}
    q.i.push(n)
   }
   tris++;alto=Math.max(alto,sube)
  }
 }
 return {tris,alto,partes}
}

// Las torres guardadas, en el mismo formato de la captura: [bloque, torres].
function bloquesDeHoy(){
 return readdirSync(dist+'ciudad/torres').filter(f=>f.endsWith('.bin')).sort().map(f=>{
  const b=f.slice(0,-4),[i,j]=b.split('_').map(Number),z=gunzipSync(readFileSync(dist+'ciudad/torres/'+f)),largo=z.readUInt32LE(0),T=new Map(),D=Buffer.from(z.subarray(4+largo))
  const de=(C,k,n)=>new C(D.buffer.slice(D.byteOffset+k,D.byteOffset+k+n*C.BYTES_PER_ELEMENT))
  for(const [m,N,K,p,n,c,u,x,tramos] of JSON.parse(z.subarray(4,4+largo))){
   const pos=de(Float32Array,p,N*3),nor=de(Int8Array,n,N*4),col=de(Uint8Array,c,N*4),uv=de(Float32Array,u,N*2),ix=de(Uint32Array,x,K)
   for(const [id,desde,cuantos] of tramos){
    const mapa=new Map(),q={v:[],i:[]}
    for(let k=desde;k<desde+cuantos;k++){const e=ix[k];let w=mapa.get(e)
     if(w===undefined){mapa.set(e,w=mapa.size);q.v.push(pos[e*3]+i*BLOQUE,pos[e*3+1],pos[e*3+2]+j*BLOQUE,nor[e*4]/127,nor[e*4+1]/127,nor[e*4+2]/127,(col[e*4]/255)**2,(col[e*4+1]/255)**2,(col[e*4+2]/255)**2,uv[e*2],uv[e*2+1])}
     q.i.push(w)}
    if(!T.has(id))T.set(id,{id,partes:{}});T.get(id).partes[m]=q
   }
  }
  return [b,[...T.values()]]
 })
}
function cambiar(){
 const nuevas=new Map(readdirSync(carpeta).filter(f=>f.endsWith('.json')).map(f=>{const t=JSON.parse(readFileSync(join(carpeta,f)));return [t.id,t]})),van=new Set(elegidas().map(t=>t.id))
 const bloques=new Map(bloquesDeHoy()),tocados=new Set(),suyo=new Map([...bloques].flatMap(([b,l])=>l.map(t=>[t.id,b])))
 // Las pieles de las casas y la carpintería sólo existen de cerca: de lejos ese pedazo va de color liso.
 for(const t of nuevas.values())for(const m of Object.keys(t.partes))if(/^(pielPopular|carpinteria)/.test(m)){const q=t.partes.solid??={v:[],i:[]},base=q.v.length/11;for(const v of t.partes[m].v)q.v.push(v);for(const k of t.partes[m].i)q.i.push(k+base);delete t.partes[m]}
 for(const [b,l] of bloques){const q=l.filter(t=>van.has(t.id)&&!nuevas.has(t.id));if(q.length<l.length){bloques.set(b,q);tocados.add(b)}}
 for(const t of nuevas.values()){const p=Object.entries(t.partes).find(([m,p])=>m[0]!=='?'&&p.v.length)?.[1];if(!p||t.alto<40)continue
  const b=suyo.get(t.id)??Math.floor(p.v[0]/BLOQUE)+'_'+Math.floor(p.v[2]/BLOQUE);if(!bloques.has(b))bloques.set(b,[]);bloques.get(b).push(t);tocados.add(b)}
 escribir(bloques,tocados)
}
function formar(){
 const bloques=new Map(),salida=dist+'ciudad/torres/'
 rmSync(salida,{recursive:true,force:true});mkdirSync(salida,{recursive:true})
 for(const f of readdirSync(carpeta).sort()){
  if(!f.endsWith('.json'))continue
  const t=JSON.parse(readFileSync(join(carpeta,f))),p=Object.values(t.partes).find(p=>p.v.length)
  if(!p||t.alto<40)continue
  const b=Math.floor(p.v[0]/BLOQUE)+'_'+Math.floor(p.v[2]/BLOQUE)
  if(!bloques.has(b))bloques.set(b,[]);bloques.get(b).push(t)
 }
 escribir(bloques)
}
function escribir(bloques,tocados){
 const salida=dist+'ciudad/torres/',indice=[];let tris=0,total=0
 for(const [b,lista] of [...bloques].sort()){
  if(tocados&&!tocados.has(b)){const z=readFileSync(salida+b+'.bin'),[i,j]=b.split('_').map(Number);total+=z.length;indice.push([i,j,createHash('sha256').update(z).digest('hex').slice(0,10)]);continue}
  if(!lista.length){rmSync(salida+b+'.bin',{force:true});continue}
  for(const t of lista)for(const p of Object.values(t.partes))tris+=p.i.length/3
  // Por material: vértices de 24 bytes (posición y uv exactas, normal y color en bytes) e índices.
  const [i,j]=b.split('_').map(Number),X=i*BLOQUE,Z=j*BLOQUE,mats={}
  for(const t of lista)for(const [m,p] of Object.entries(t.partes)){
   if(m[0]==='?')continue
   const q=mats[m]??={v:[],i:[],t:[]},base=q.v.length/11,desde=q.i.length
   for(const v of p.v)q.v.push(v);for(const k of p.i)q.i.push(k+base)
   q.t.push([t.id,desde,p.i.length])
  }
  const cab=[],trozos=[];let n=0
  const poner=a=>{const d=Buffer.from(a.buffer,a.byteOffset,a.byteLength),k=n;trozos.push(d);n+=d.length;if(n&3){const r=4-(n&3);trozos.push(Buffer.alloc(r));n+=r}return k}
  for(const [m,q] of Object.entries(mats)){
   const N=q.v.length/11,pos=new Float32Array(N*3),nor=new Int8Array(N*4),col=new Uint8Array(N*4),uv=new Float32Array(N*2)
   for(let k=0;k<N;k++){
    const v=q.v.slice(k*11,k*11+11)
    pos.set([v[0]-X,v[1],v[2]-Z],k*3);nor.set(v.slice(3,6).map(a=>Math.round(a*127)),k*4)
    // Raíz cuadrada: los colores son lineales y los oscuros necesitan los pasos.
    col.set(v.slice(6,9).map(a=>Math.min(255,Math.round(Math.sqrt(Math.max(0,a))*255))),k*4);uv.set(v.slice(9),k*2)
   }
   cab.push([m,N,q.i.length,poner(pos),poner(nor),poner(col),poner(uv),poner(new Uint32Array(q.i)),q.t])
  }
  const texto=Buffer.from(JSON.stringify(cab)),largo=Buffer.alloc(4),relleno=Buffer.alloc((4-(texto.length&3))&3,32);largo.writeUInt32LE(texto.length+relleno.length)
  const z=gzipSync(Buffer.concat([largo,texto,relleno,...trozos]),{level:9});total+=z.length
  writeFileSync(salida+b+'.bin',z);indice.push([i,j,createHash('sha256').update(z).digest('hex').slice(0,10)])
 }
 writeFileSync(dist+'torresIndice.js','// Generado por source/torres_lejos.mjs. Bloques de 2048 m con torres: [i, j, versión].\nexport const torresIndice='+JSON.stringify(indice)+'\n')
 console.log({bloques:indice.length,torres:[...bloques.values()].flat().length,tris,kB:Math.round(total/1024)})
}
