// Módulo sin DOM ni Three. Se ejecuta en un trabajador efímero y
// también funciona en el hilo de la página cuando el navegador lo bloquea.
function decodificar(info,src){
 let cursor=0,d=src instanceof Uint8Array?src:new Uint8Array(src)
 const buf=new ArrayBuffer(Math.max(...info.map(([,,off,n,l])=>off+n*12+l*2)))
 for(const [,,off,n,l] of info){
  const values=new Int16Array(buf,off,n*6),indices=new Uint16Array(buf,off+n*12,l)
  for(let k=0;k<4;k++){
   const num=k===3?l:n
   let last=0
   for(let i=0;i<num;i++){
    last=(last+d[cursor+i]+256*d[cursor+i+num])&65535
    if(k<3)values[i*6+k]=last
    else indices[i]=last
   }
   cursor+=num*2
  }
  for(let k=3;k<6;k++)for(let i=0;i<n;i++)values[6*i+k]=Math.round((d[cursor++]<<24>>24)*32766/127)
 }
 if(cursor!==d.length)throw Error('Longitud incorrecta del modelo')
 return buf
}
function copiarPieza(src,idx,pos,normal,index,cursor,base,x,y,z){
 for(let j=0,i=3*base;j<src.length;j+=6,i+=3){
  pos[i]=src[j]/10000-x;pos[i+1]=src[j+1]/10000-y;pos[i+2]=src[j+2]/10000-z
  normal[i]=src[j+3]/32766;normal[i+1]=src[j+4]/32766;normal[i+2]=src[j+5]/32766
 }
 for(let j=0;j<idx.length;j++)index[cursor++]=base+idx[j]
}

function material(nombre){
 if(nombre.startsWith('rim')||['metal','trim','brakes','chrome'].includes(nombre))return 'alloy'
 if(nombre==='grills')return 'tire'
 if(['body','lights','leds','glass','lights_red','yellow_trim','brake','tire'].includes(nombre))return nombre
 return 'rough'
}
export function ensamblar(info,paquete){
 const [firma,n,l]=new Uint32Array(paquete,0,3)
 const offset=12+36*n+2*l
 if(firma!==0x32455043||offset>=paquete.byteLength)throw Error('Paquete de cupé incompatible')
 const data=decodificar(info,new Uint8Array(paquete,offset))
 // Compartir materiales y pivote de las dos ruedas de cada eje.
 const grupos=new Map()
 for(const parte of info){
  const [nombre,rueda,,vertices,indices]=parte
  const eje=rueda?rueda[6]:null,mat=material(nombre),clave=eje+':'+mat
  if(!grupos.has(clave))grupos.set(clave,{eje,mat,total:0,cantidad:0,partes:[]})
  const grupo=grupos.get(clave)
  grupo.total+=vertices;grupo.cantidad+=indices;grupo.partes.push(parte)
 }
 const piezas=[]
 for(const {eje,mat,total,cantidad,partes} of grupos.values()){
  const pos=new Float32Array(3*total),normal=new Float32Array(3*total)
  const index=total>65535?new Uint32Array(cantidad):new Uint16Array(cantidad)
  const y=eje?.358:0,z=eje?(eje==='r'?1.4963:-1.1553):0
  let base=0,cursor=0
  for(const [,,off,n,l] of partes){
   const src=new Int16Array(data,off,n*6),idx=new Uint16Array(data,off+n*12,l)
   copiarPieza(src,idx,pos,normal,index,cursor,base,0,y,z)
   cursor+=l;base+=n
  }
  piezas.push({eje,mat,y,z,pos,normal,index})
 }
 return {perfil:paquete.slice(0,offset),piezas}
}

if(typeof WorkerGlobalScope!=='undefined'&&self instanceof WorkerGlobalScope){
 self.onmessage=({data})=>{
  const modelo=ensamblar(data.info,data.paquete)
  const buffers=[modelo.perfil]
  for(const p of modelo.piezas)buffers.push(p.pos.buffer,p.normal.buffer,p.index.buffer)
  self.postMessage(modelo,buffers)
 }
}

export async function prepararCupe(info,paquete){
 if(typeof Worker!=='undefined'){
  let hilo,plazo
  try{
   hilo=new Worker(import.meta.url,{type:'module',name:'Cupé'})
   return await new Promise((resolve,reject)=>{
    plazo=setTimeout(()=>reject(Error('Tiempo de preparación agotado')),8000)
    hilo.onmessage=e=>resolve(e.data)
    hilo.onerror=e=>{e.preventDefault();reject(Error(e.message))}
    hilo.onmessageerror=reject
    // Mantener el original para poder reintentar sin otra descarga.
    hilo.postMessage({info,paquete})
   })
  }catch(e){console.warn('Preparación local del cupé',e)}
  finally{clearTimeout(plazo);hilo?.terminate()}
 }
 return ensamblar(info,paquete)
}
