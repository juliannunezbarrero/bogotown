// Recortes del suelo por máscara en planta: el hueco del deprimido de la 94,
// las losas del carril de TransMilenio, el cauce del Virrey y las
// excavaciones viales. Todos descartan el fragmento donde su máscara vale
// más de .5. Antes cada combinación era un programa distinto (y en frío un
// enlace y varios pipelines de Metal al cruzar cada zona). Ahora hay un solo
// programa por material base, con cuatro máscaras como uniforms: las zonas
// sólo cambian texturas y rectángulos.
const RANURAS=4
let vacia=null
function textura(T){
 if(!vacia){
  vacia=new T.DataTexture(new Uint8Array([0]),1,1,T.RedFormat)
  vacia.needsUpdate=true
 }
 return vacia
}
export const recorteBase=m=>m?.userData?.recorteBase||m
export const recortesDe=m=>m?.userData?.recortes||[]
// Un recorte: {tipo, textura, mapa:Vector4(x0,z0,1/ancho,1/alto)}.
// El material resultante es un clon del material base con la lista de
// recortes del original más el nuevo. Cada llamada crea un material: quien
// la usa conserva su propia caché como antes.
export function conRecorte(T,original,recorte){
 const base=recorteBase(original),lista=[...recortesDe(original),recorte]
 if(lista.length>RANURAS)throw Error('Más de '+RANURAS+' recortes en un material')
 const m=base.clone()
 m.userData={...m.userData,recorteBase:base,recortes:lista}
 m.customProgramCacheKey=()=>base.customProgramCacheKey()+'-recortes'
 const vacio=textura(T)
 m.onBeforeCompile=(s,renderer)=>{
  base.onBeforeCompile.call(base,s,renderer)
  instalar(T,s,lista,vacio)
 }
 return m
}
// Variante sin recortes del material base: el mismo programa que usarán las
// zonas. Sirve para enlazarlo durante la carga.
export function anticiparRecortes(T,materiales){
 return materiales.filter(Boolean).map(m=>{
  const base=recorteBase(m),r=base.clone()
  r.userData={...r.userData,recorteBase:base,recortes:[]}
  r.customProgramCacheKey=()=>base.customProgramCacheKey()+'-recortes'
  const vacio=textura(T)
  r.onBeforeCompile=(s,renderer)=>{base.onBeforeCompile.call(base,s,renderer);instalar(T,s,[],vacio)}
  return r
 })
}
function instalar(T,s,lista,vacio){
 let declarar='varying vec2 plantaRecorte;\n',probar=''
 for(let k=0;k<RANURAS;k++){
  const r=lista[k]
  s.uniforms['recorteMascara'+k]={value:r?.textura||vacio}
  s.uniforms['recorteMapa'+k]={value:r?.mapa||new T.Vector4(0,0,0,0)}
  declarar+=`uniform sampler2D recorteMascara${k}; uniform vec4 recorteMapa${k};\n`
  probar+=` if(recorteMapa${k}.z>0.){vec2 u=(plantaRecorte-recorteMapa${k}.xy)*recorteMapa${k}.zw;
  if(all(greaterThanEqual(u,vec2(0.)))&&all(lessThanEqual(u,vec2(1.)))&&texture2D(recorteMascara${k},u).r>.5)discard;}\n`
 }
 s.vertexShader='varying vec2 plantaRecorte;\n'+s.vertexShader.replace('#include <begin_vertex>',
  '#include <begin_vertex>\n plantaRecorte=position.xz;')
 s.fragmentShader=declarar+s.fragmentShader.replace('void main() {','void main() {\n'+probar)
}
// Nombres de los uniforms de máscara, para precargar sus imágenes.
export const mascarasRecorte=Array.from({length:RANURAS},(_,k)=>'recorteMascara'+k)

// Cauces abiertos (canal127.js, canalSanFrancisco.js): máscara local a cuatro
// texeles por metro. Se crea sólo al visitar una celda, se reutiliza en los
// tres niveles y nunca afecta al asfalto. tramos: {celda:[{a,b}]}, con perfiles
// [x,z,normalX,normalZ,...]; medios(perfil) da el corte a cada lado del eje.
const {min,max,floor,ceil}=Math
function crearFranja(T,lista,medios){
 const lado=(p,signo)=>{const w=signo*medios(p)[signo<0?0:1];return [p[0]+w*p[2],p[1]+w*p[3]]}
 const xs=lista.flatMap(t=>[t.a[0],t.b[0]]),zs=lista.flatMap(t=>[t.a[1],t.b[1]])
 const margen=ceil(max(...lista.flatMap(t=>[...medios(t.a),...medios(t.b)])))+1
 const x0=floor(min(...xs))-margen,z0=floor(min(...zs))-margen
 const ancho=ceil(max(...xs))+margen-x0,alto=ceil(max(...zs))+margen-z0
 const W=ancho*4,H=alto*4,datos=new Uint8Array(W*H)
 for(const {a,b} of lista){
  const q=[lado(a,-1),lado(a,1),lado(b,1),lado(b,-1)],cotas=q.map(p=>p[1])
  for(let j=floor(4*(min(...cotas)-z0));j<4*(max(...cotas)-z0);j++){
   const z=z0+(j+.5)*.25
   let izq=Infinity,der=-Infinity
   for(let k=0;k<4;k++){
    const [x,h]=q[k],[X,H]=q[(k+1)%4]
    if((h>z)===(H>z))continue
    const u=x+(X-x)*(z-h)/(H-h)
    izq=min(izq,u);der=max(der,u)
   }
   if(der>izq)datos.fill(255,j*W+ceil((izq-x0)*4-.5),j*W+ceil((der-x0)*4-.5))
  }
 }
 const textura=new T.DataTexture(datos,W,H,T.RedFormat)
 textura.needsUpdate=true
 return {corte:{tipo:'canal127',textura,mapa:new T.Vector4(x0,z0,1/ancho,1/alto)},cache:new WeakMap()}
}
export function cortarFranja(tramos,medios){
 const cortes=new Map()
 return (g,id,T,mats)=>{
  const lista=tramos[id]
  if(!lista?.length)return
  for(const obj of g.children){
   const m=obj.material,base=recorteBase(m)
   if(base!==mats.grass&&base!==mats.paving&&base!==mats.pavers)continue
   if(!cortes.has(id))cortes.set(id,crearFranja(T,lista,medios))
   const {corte,cache}=cortes.get(id)
   if(!cache.has(m))cache.set(m,conRecorte(T,m,corte))
   obj.material=cache.get(m)
  }
 }
}
