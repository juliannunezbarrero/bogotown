// Triángulos que arma el juego por celda, de cerca, a media distancia y de lejos.
//   node source/colegios/pesos.mjs guardar celda ...  |  comparar [celda ...]
// guardar escribe source/colegios/pesos_antes.json (correrlo antes de cambiar nada); comparar imprime la tabla y sale con error
// si una celda pasa de +20 % de cerca o de +3 % a media distancia o de lejos (TOPE=1.05 lo afloja a +5 %).
import {readFileSync,writeFileSync} from 'node:fs'
// Como en source/vista/vista.mjs: sin navegador, las láminas de casas son de mentira.
globalThis.createImageBitmap??=async()=>({width:2048,height:512,close(){}})
globalThis.OffscreenCanvas??=class{getContext(){return {drawImage(){},getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)})}}}
const {preparar}=await import('../prueba_carga.mjs'),{construirSector}=await preparar(false)
const [,,modo,...pedidas]=process.argv,F=new URL(process.env.PESOS??'./pesos_antes.json',import.meta.url)
let antes={};try{antes=JSON.parse(readFileSync(F))}catch{}
const ids=pedidas.length?pedidas:Object.keys(antes),pasadas=[]
const cuenta=g=>{let n=0;g.traverse(o=>{if(o.isMesh&&o.geometry?.attributes.position)n+=(o.geometry.index?.count??o.geometry.attributes.position.count)/3*(o.isInstancedMesh?o.count:1)});return Math.round(n)}
for(const id of ids){
 const t=[];for(const n of [2,1,0])try{t.push(cuenta(await construirSector(id,n,undefined,undefined,()=>{})))}catch(e){t.push(null);console.error(id,n,String(e.message).split('\n')[0])}
 if(modo==='guardar')antes[id]=t
 else{
  if(antes[id]?.some((a,i)=>t[i]>a*(i?+(process.env.TOPE??1.03):1.2)))pasadas.push(id)
  console.log(id,t.map((v,i)=>{const a=antes[id]?.[i];return `${a} → ${v} (${a?((v-a)/a*100).toFixed(1):'?'} %)`}).join(' | '))
 }
}
if(modo==='guardar'){writeFileSync(F,JSON.stringify(antes)+'\n');console.log(antes)}
if(pasadas.length)console.error('Pasan del tope:',pasadas.join(' '))
process.exit(pasadas.length?1:0)
