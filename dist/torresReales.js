// Las torres de 70 m o más conservan de lejos la misma geometría y los mismos materiales de su cuadra
// (source/torres_lejos.mjs). Se relevan con ella igual que las cajas del perfil (cerros.js). Cada bloque
// de 2 km es una malla por material; ocultar una torre es vaciar su tramo de índices.
import {torresIndice} from './torresIndice.js'
import {binario} from './relieve.js'
// Materiales que cada torre crea al llegar a su cuadra.
const colpatria=(T,mats)=>import('./internacional.js').then(m=>m.materialesColpatria(mats))
const propios={vidrioColpatria:colpatria,ledColpatria:colpatria,panelColpatria:colpatria,
 rotulosInternacional:(T,mats)=>import('./internacional.js').then(m=>m.atlasRotulos(T,mats)),
 cristalBacata:(T,mats)=>import('./bacata.js').then(m=>m.materiales(T,mats))}
const BLOQUE=2048,ALCANCE=6000
export function torresReales({T,scene,mats,registrar,olvidar}){
 const montados=new Map();let ocupado=false,cx=1e9,cz=1e9,cola=[]
 const distancia=([i,j],x,z)=>Math.hypot(Math.max(0,Math.abs(x-(i+.5)*BLOQUE)-BLOQUE/2),Math.max(0,Math.abs(z-(j+.5)*BLOQUE)-BLOQUE/2))
 async function montar(b){
  const [i,j,v]=b
  ocupado=true;montados.set(b,null)
  try{
   const crudo=await binario('torres/'+i+'_'+j,v)
   if(!montados.has(b))return
   const fin=4+new DataView(crudo).getUint32(0,true),cab=JSON.parse(new TextDecoder().decode(new Uint8Array(crudo,4,fin-4)))
   for(const [m] of cab)if(!mats[m])await propios[m]?.(T,mats)
   if(!montados.has(b))return
   const mallas=[],tramos=new Map()
   for(const [m,n,caras,p,h,c,w,ix,lista] of cab){
    if(!mats[m])continue
    const g=new T.BufferGeometry(),color=new Float32Array(n*3),de=new Uint8Array(crudo,fin+c,n*4),entero=new Uint32Array(crudo,fin+ix,caras)
    for(let k=0;k<n;k++)for(let e=0;e<3;e++)color[k*3+e]=(de[k*4+e]/255)**2
    g.setAttribute('position',new T.BufferAttribute(new Float32Array(crudo,fin+p,n*3),3))
    g.setAttribute('normal',new T.BufferAttribute(new Int8Array(crudo,fin+h,n*4),4,true))
    g.setAttribute('color',new T.BufferAttribute(color,3))
    g.setAttribute('uv',new T.BufferAttribute(new Float32Array(crudo,fin+w,n*2),2))
    g.setIndex(new T.BufferAttribute(new Uint32Array(caras),1).setUsage(T.DynamicDrawUsage))
    g.computeBoundingSphere();g.computeBoundingBox()
    const malla=new T.Mesh(g,mats[m]);malla.name='Torres reales';malla.receiveShadow=true
    // Fuera de los espejos: un bloque de 2 km rehacía la copia de la calle al llegar (entorno.js).
    malla.userData.soloSubida=true
    malla.position.set(i*BLOQUE,0,j*BLOQUE);malla.updateMatrix();malla.matrixAutoUpdate=false
    mallas.push(malla)
    for(const [id,desde,cuantos] of lista){if(!tramos.has(id))tramos.set(id,[]);tramos.get(id).push([g.index,entero,desde,cuantos])}
   }
   const ids=[...tramos.keys()],cambio=new Float32Array(ids.length).fill(.001)
   const l={ids,cambio,mallas,marcar(k){
    for(const [indice,entero,desde,cuantos] of tramos.get(ids[k])){
     if(cambio[k]>0)indice.array.set(entero.subarray(desde,desde+cuantos),desde);else indice.array.fill(0,desde,desde+cuantos)
     indice.addUpdateRange(desde,cuantos);indice.needsUpdate=true
    }
   },soltar(){for(const m of mallas){scene.remove(m);m.geometry.dispose()}}}
   montados.set(b,l);registrar(l);ids.forEach((_,k)=>l.marcar(k))
   for(const m of mallas)scene.add(m)
  }catch(e){montados.delete(b);b.fallas=(b.fallas||0)+1;console.warn('Torres',i,j,e)}
  finally{ocupado=false}
 }
 return {montados,actualizar(x,z,activo){
  if(Math.abs(x-cx)+Math.abs(z-cz)>125||!activo){
   cx=activo?x:1e9;cz=z
   for(const [b,l] of montados)if(!activo||distancia(b,x,z)>ALCANCE+600){montados.delete(b);if(l){olvidar(l);l.soltar()}}
   cola=activo?torresIndice.filter(b=>!montados.has(b)&&!(b.fallas>2)&&distancia(b,x,z)<ALCANCE).sort((a,b)=>distancia(a,x,z)-distancia(b,x,z)):[]
  }
  if(!ocupado&&cola.length)montar(cola.shift())
 }}
}
