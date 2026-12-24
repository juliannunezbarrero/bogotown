// vista.mjs <salida.bin> x,z [radio]: vuelca los triángulos que arma el juego alrededor de un punto (celdas, puentes,
// deprimidos y TransMilenio) para que vista.py los dibuje con el procesador. No abre navegador ni usa la GPU.
import {writeFile} from 'node:fs/promises'
globalThis.createImageBitmap??=async()=>({width:2048,height:512,close(){}})
globalThis.OffscreenCanvas??=class{getContext(){return {drawImage(){},getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)})}}}
const {preparar}=await import('../prueba_carga.mjs')
const [,,salida,punto,radio='140']=process.argv,[X,Z]=punto.split(',').map(Number),R=+radio
const {cargar,construirSector,mats,T:TJ}=await preparar(false),{altura}=await cargar('relieve'),{invasionTM}=await cargar('carrilTM')
// El agua de los lagos la crea virrey.js al arrancar: aquí basta un color plano, sin ondas ni reflejo.
mats.estanque??=new TJ.MeshBasicMaterial({side:2})
// Como pisos.js: el andén sabe por dónde van los carriles de TransMilenio.
const cortar=Object.assign(()=>{},{despejar:d=>{d[0].invasionTM=invasionTM}})
// Las láminas y pieles de las casas se crean al armar la primera celda: el nombre se busca de nuevo si falta.
const nombre=new Map(),nombrar=m=>{if(!nombre.has(m))for(const [k,e] of Object.entries(mats))nombre.set(e,k);return nombre.get(m)},nombres=[],V=[],M=[],faltan=[]
function volcar(g,vial){
 g.updateMatrixWorld(true)
 g.traverse(o=>{
  if(!o.isMesh||!o.geometry?.attributes.position)return
  const n=vial?'vial':nombrar(o.material)??'otro';let m=nombres.indexOf(n);if(m<0)m=nombres.push(n)-1
  const {position:p,color:c,uv}=o.geometry.attributes,ix=o.geometry.index,N=ix?ix.count:p.count
  const veces=o.isInstancedMesh?o.count:1
  for(let v=0;v<veces;v++){
   let e=o.matrixWorld.elements
   if(o.isInstancedMesh){const q=o.matrixWorld.clone();o.getMatrixAt(v,q);e=q.premultiply(o.matrixWorld).elements;if(Math.hypot(e[12]-X,e[14]-Z)>R+60)continue}
   for(let k=0;k<N;k+=3){
    const t=[0,1,2].map(j=>ix?ix.getX(k+j):k+j),q=t.map(i=>{const x=p.getX(i),y=p.getY(i),z=p.getZ(i);return [e[0]*x+e[4]*y+e[8]*z+e[12],e[1]*x+e[5]*y+e[9]*z+e[13],e[2]*x+e[6]*y+e[10]*z+e[14]]})
    if(Math.hypot((q[0][0]+q[1][0]+q[2][0])/3-X,(q[0][2]+q[1][2]+q[2][2])/3-Z)>R)continue
    if(!vial&&n==='solid'&&q.every(a=>cauce(a[0],a[2]))&&Math.max(...q.map(a=>a[1]))-altura((q[0][0]+q[1][0])/2,(q[0][2]+q[1][2])/2)<.3)continue
    for(let j=0;j<3;j++)V.push(...q[j],uv?uv.getX(t[j]):0,uv?uv.getY(t[j]):0,c?c.getX(t[j]):1,c?c.getY(t[j]):1,c?c.getZ(t[j]):1)
    M.push(m)
   }
  }
 })
}
// El recorte de pisos.js quita la franja plana del Virrey, que aquí llega como zona de agua.
const {virrey,enCauceVirrey}=await import('../../dist/virrey.js'),cauce=(x,z)=>enCauceVirrey(x,z)&&!(x>69.2&&x<134.7)
const ids=new Set();for(let a=-R;a<=R;a+=Math.min(R,128))for(let b=-R;b<=R;b+=Math.min(R,128))ids.add(Math.floor((X+a+128)/256)+'_'+Math.floor((Z+b+243)/256))
for(const id of ids)try{volcar(await construirSector(id,+(process.env.NIVEL??2),undefined,undefined,cortar),false)}catch(e){faltan.push(id+' '+String(e.message).split('\n')[0].slice(0,190))}
// Puentes y deprimidos: los de verdad, con su relieve.
const T=await import('../../dist/three.module.min.js'),rel=await import('../../dist/relieve.js');await rel.cargarRelieve()
for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)await rel.cargarPagina(X+a*400,Z+b*400).catch(()=>{})
const vias=await import('../../dist/viaductos.js'),des=await import('../../dist/desniveles.js'),alt=(x,z)=>rel.altura(x,z)
for(const f of [vias.viaductos,des.desniveles]){const s=new T.Scene();f(T,s,alt).actualizar(X,Z);volcar(s,true)}
// La quebrada del Virrey con sus puentes, que pisos.js arma por tramos.
if(X>-960&&X<1420&&Z>40&&Z<940){const s=new T.Scene(),v=virrey(T,s,{});await v.preparar(X,Z);for(let i=0;i<12;i++){await new Promise(r=>setTimeout(r,60));v.actualizar(X,Z,0)}volcar(s,true)}
const {pasarelas}=await import('../../dist/pasarelas.js'),{carrilTM}=await import('../../dist/carrilTM.js')
for(const f of [pasarelas,carrilTM])try{const s=new T.Scene(),o=f(T,s,alt,vias.offsetPuente);for(let k=0;k<80;k++)o.actualizar(X,Z);volcar(s,true)}catch(e){faltan.push(f.name+' '+String(e.message).slice(0,190))}
// Subida a Monserrate: sendero, estaciones, cables, riel y coches (dist/subidaMonserrate.js).
let foso=()=>false
if(X>2600&&X<3700&&Z>6500&&Z<7900){const {Batch}=await cargar('render'),m=await cargar('subidaMonserrate'),l=await cargar('monserrateLineas'),e=await cargar('monserrateEstaciones'),r=await cargar('relieve');for(const [x,z] of [[3072,6797],[2816,7100],[2816,7565],[3584,7565]])await r.cargarPagina(x,z);l.preparar(r.altura);foso=m.enFoso
 const n=+(process.env.VIAJE??0);for(let k=0;k<n*10;k++)l.capa.llevar({x:0,z:0},.1,null)
 for(const [x,z,d,f] of m.piezas(r.altura))if(Math.hypot(x-X,z-Z)<Math.max(d,R+60)){const g=new T.Group(),b=new Batch(g,false);f(b);b.finish();volcar(g,true)}

 {const {dibujarMonte,losetas,LOSETA}=await cargar('monserrateMonte'),libre=m.sitioLibre(r.altura);for(const [i,j] of losetas()){const D=Math.hypot((i+.5)*LOSETA-X,(j+.5)*LOSETA-Z);if(D>R+20)continue;const g=new T.Group(),b=new Batch(g,false);dibujarMonte(b,i,j,D<56?2:1,r.altura,libre);b.finish();volcar(g,false)}}
 for(const q of l.lineas)for(const c of q.coches){const g=new T.Group(),b=new Batch(g,false);(q===l.tel?e.dibujarCabina:e.dibujarVagon)(b);if(q===l.fun){e.dibujarPuertasVagon(b,1);e.dibujarPuertasVagon(b,-1)}b.finish();m.ubicar(g,c);volcar(g,true)}}
// Donde el suelo está abierto por un deprimido, a medio metro.
const L=Math.ceil(R)*4,hueco=new Uint8Array(L*L)
for(let j=0;j<L;j++)for(let i=0;i<L;i++)if(des.excavado(X-L/4+(i+.5)/2,Z-L/4+(j+.5)/2)||cauce(X-L/4+(i+.5)/2,Z-L/4+(j+.5)/2))hueco[j*L+i]=1
for(let j=0;j<L;j++)for(let i=0;i<L;i++)if(des.excavado(X-L/4+(i+.5)/2,Z-L/4+(j+.5)/2)||foso(X-L/4+(i+.5)/2,Z-L/4+(j+.5)/2))hueco[j*L+i]=1
if(faltan.length)console.error('Sin armar:',faltan.join(' | '))
const cab=Buffer.from(JSON.stringify({nombres,dobles:nombres.map(n=>n==='vial'||n==='otro'||mats[n]?.side===2),n:M.length,suelo:altura(X,Z),L,x0:X-L/4,z0:Z-L/4})),t=Buffer.alloc(4);t.writeUInt32LE(cab.length)
await writeFile(salida,Buffer.concat([t,cab,Buffer.from(Float32Array.from(V).buffer),Buffer.from(Int32Array.from(M).buffer),Buffer.from(hueco)]));console.log(M.length,'triángulos',nombres.length,'materiales');process.exit(0)
