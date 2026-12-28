// Ladrillo, asfalto, concreto y maderas en ASTC, sólo en el celular. Una webp de 1024 baja liviana, pero abierta ocupa 5,6 MB en la
// gráfica; en ASTC se dibuja sin abrirla y ocupa entre 0,2 y 0,6. Las trece juntas pasan de 63 MB a unos 4.
// Los archivos salen de source/texturas_celular.mjs. Un celular que no entienda ASTC sigue con las webp.
import {telefono} from './telefono.js'
import {inflar} from './inflar.js'
import {insistir} from './turnos.js'
const LISTA='red_brick red_bricks_04 red_bricks_04N concrete_wall_004 concrete_pavement_02 concrete_pavement_02N concrete_floor_02 red_brick_pavers asphalt_02 asphalt_02N cortezas wooden_lounge lebombo'
export const comprimidas=renderer=>new Set(telefono&&renderer.extensions.has('WEBGL_compressed_texture_astc')?LISTA.split(' '):[])
// Un KTX trae las medidas, el formato como número de WebGL (el mismo que usa Three) y todos los mipmaps.
export function leerKTX(b){
 const v=new DataView(b),n=i=>v.getUint32(i,true)
 if(b.byteLength<64||n(0)!==0x58544bab||n(12)!==0x04030201)throw Error('Textura dañada')
 const formato=n(28),width=n(36),height=n(40),mipmaps=[]
 let i=64+n(60)
 for(let k=0;k<n(56);k++){
  const largo=n(i)
  if(i+4+largo>b.byteLength)throw Error('Textura incompleta')
  mipmaps.push({data:new Uint8Array(b,i+4,largo),width:Math.max(1,width>>k),height:Math.max(1,height>>k)})
  i+=4+largo+3&~3
 }
 return {formato,width,height,mipmaps}
}
export async function abrirComprimida(T,k,pedir=fetch){
 let veces=0
 const b=await insistir(async()=>{
  const r=await pedir(`texturas/celular/${k}.bin?v=1${veces++?'&intento='+veces:''}`)
  if(!r.ok)throw Error(k+' '+r.status)
  return inflar(await r.arrayBuffer())
 },[1000])
 const {formato,width,height,mipmaps}=leerKTX(b),t=new T.CompressedTexture(mipmaps,width,height,formato)
 t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter
 // Ya en la gráfica no se guarda otra copia: si se pierden los gráficos, el celular vuelve a cargar (graficos.js).
 t.onUpdate=()=>{t.onUpdate=null;t.mipmaps=[];b.transfer?.(0)}
 t.needsUpdate=true
 return t
}
