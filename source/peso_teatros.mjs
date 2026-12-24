// node source/peso_teatros.mjs [celda...]: triángulos por celda y nivel, con todo lo que arma el juego.
globalThis.createImageBitmap??=async()=>({width:2048,height:512,close(){}})
globalThis.OffscreenCanvas??=class{getContext(){return {drawImage(){},getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)})}}}
const {preparar}=await import('./prueba_carga.mjs')
const {construirSector}=await preparar(false)
const celdas=process.argv.slice(2)
for(const id of celdas.length?celdas:['7_36','8_36','9_35','10_33']){
 const r=[]
 for(const n of [0,1,2]){
  let t=0,m=0
  try{(await construirSector(id,n)).traverse(o=>{if(o.isMesh&&o.geometry?.attributes.position){m++;t+=(o.geometry.index?.count??o.geometry.attributes.position.count)/3*(o.isInstancedMesh?o.count:1)}})}catch(e){t=String(e.message).slice(0,60)}
  r.push(Math.round(t)||t,m)
 }
 console.log(id,'triángulos/mallas lejos',r[0],r[1],'medio',r[2],r[3],'cerca',r[4],r[5])
}
process.exit(0)
