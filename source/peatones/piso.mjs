// El piso dibujado de una celda, con la malla real de ciudad.js: a qué altura sobre el terreno queda lo que se pisa y de
// qué material es. `sobre(x,z)` da [altura, material] del plano horizontal más alto por debajo de una persona.
import {preparar} from '../prueba_carga.mjs'
const {floor,min,max}=Math
export async function pisos(){
 const {cargar,construirSector,limpiar,mats}=await preparar(false),{altura}=await cargar('relieve')
 // Las casas también leen píxeles de sus láminas.
 const {createElement}=globalThis.document,pixeles=(x,y,w,h)=>({data:new Uint8ClampedArray(4*w*h)})
 globalThis.document={createElement(...a){const c=createElement(...a),ctx=new Proxy(c.getContext(),{get:(o,k)=>k==='getImageData'?pixeles:o[k]});c.getContext=()=>ctx;return c}}
 const nombre=m=>Object.entries(mats).find(([,q])=>q===m)?.[0]??m.name??'?'
 async function leer(id){
  // Las pieles de las casas no se leen sin navegador y no cambian el piso.
  const aviso=console.warn;console.warn=()=>{}
  let g;try{g=await construirSector(id,2)}finally{console.warn=aviso}
  const rejas=new Map()
  for(const o of g.children){
   const p=o.geometry.attributes.position,ix=o.geometry.index?.array;if(!p||!ix)continue
   const m=nombre(o.material)
   for(let k=0;k<ix.length;k+=3){
    const [a,b,c]=[ix[k],ix[k+1],ix[k+2]],ax=p.getX(a),az=p.getZ(a),bx=p.getX(b),bz=p.getZ(b),cx=p.getX(c),cz=p.getZ(c)
    const det=(bx-ax)*(cz-az)-(cx-ax)*(bz-az);if(Math.abs(det)<1e-4)continue
    const t=[m,ax,p.getY(a),az,bx,p.getY(b),bz,cx,p.getY(c),cz,det]
    for(let i=floor(min(ax,bx,cx)/2);i<=floor(max(ax,bx,cx)/2);i++)for(let j=floor(min(az,bz,cz)/2);j<=floor(max(az,bz,cz)/2);j++){
     const q=i*65536+j;let l=rejas.get(q);if(!l)rejas.set(q,l=[]);l.push(t)
    }
   }
  }
  for(const o of g.children)o.geometry.dispose()
  return (x,z,techo=.6)=>{
   const h=altura(x,z);let y=-1e9,m=null
   for(const [n,ax,ay,az,bx,by,bz,cx,cy,cz,det] of rejas.get(floor(x/2)*65536+floor(z/2))??[]){
    const u=((x-ax)*(cz-az)-(cx-ax)*(z-az))/det,v=((bx-ax)*(z-az)-(x-ax)*(bz-az))/det
    if(u<0||v<0||u+v>1)continue
    const q=ay+u*(by-ay)+v*(cy-ay)-h;if(q>y&&q<techo){y=q;m=n}
   }
   return m?[y,m]:null
  }
 }
 return {leer,limpiar}
}
