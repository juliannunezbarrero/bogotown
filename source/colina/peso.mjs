// Triángulos por celda y por nivel [lejos, media, cerca]. node source/colina/peso.mjs [celda ...] [--partes]
globalThis.createImageBitmap??=async()=>({width:2048,height:512,close(){}})
globalThis.OffscreenCanvas??=class{getContext(){return {drawImage(){},getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)})}}}
const {preparar}=await import('../prueba_carga.mjs'),{construirSector,mats}=await preparar(false)
const a=process.argv.slice(2),partes=a.includes('--partes'),c=a.filter(q=>!q.startsWith('--'))
const celdas=c.length?c:[-16,-15,-14,-13,-12].flatMap(i=>[-17,-16,-15].map(j=>i+'_'+j)),o={}
for(const id of celdas){o[id]=[];for(const n of [0,1,2]){let t=0,m=0;const q={};(await construirSector(id,n)).traverse(e=>{if(!e.isMesh)return;m++;const k=(e.geometry.index?.count??e.geometry.attributes.position.count)/3*(e.isInstancedMesh?e.count:1);t+=k;const z=Object.keys(mats).find(x=>mats[x]===e.material)??'otro';q[z]=(q[z]??0)+k});o[id].push(Math.round(t));if(partes)console.log(id,n,m,'mallas',Object.entries(q).sort((a,b)=>b[1]-a[1]).map(([k,v])=>k+':'+Math.round(v)).join(' '))}}
console.log(JSON.stringify(o));process.exit(0)
