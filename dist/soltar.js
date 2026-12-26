// En celular la memoria manda: iOS cobra a la página lo que tiene en JavaScript más lo que tiene en la GPU, y la cierra al pasar
// de su tope. Lo que ya subió a la GPU no se guarda otra vez. Si se pierden los gráficos, el celular vuelve a cargar
// (graficos.js), porque ya no quedan copias para rehacerlos. En computador sólo se suelta lo que se puede rehacer: soltarAlSubir.
// Los lienzos de los letreros se pintan una vez. Tras subirlos se deja de sostenerlos: si alguien piensa volver a pintar uno,
// lo tiene agarrado y sigue vivo; si no, el navegador lo recoge.
export function soltarLienzo(t){
 const fuente=t?.source,c=fuente?.data
 if(!c||!(globalThis.HTMLCanvasElement&&c instanceof HTMLCanvasElement||globalThis.OffscreenCanvas&&c instanceof OffscreenCanvas))return
 const hilo=new WeakRef(c),medidas={width:c.width,height:c.height}
 Object.defineProperty(fuente,'data',{configurable:true,enumerable:true,get:()=>hilo.deref()??medidas,
  set(v){Object.defineProperty(fuente,'data',{configurable:true,enumerable:true,writable:true,value:v})}})
}
export function soltarLienzos(T){
 // Three llama a onUpdate al terminar de subir. Sumarse sin quitarle el lugar a quien ya lo use.
 Object.defineProperty(T.Texture.prototype,'onUpdate',{configurable:true,
  get(){const f=this._alSubir;return f||this.isCanvasTexture?t=>{f?.(t);if(t===this)soltarLienzo(t)}:null},
  set(f){this._alSubir=f}})
}
// Cada vértice de una cuadra ocupaba 44 bytes. La normal cabe en 4 (8 en lo que refleja) y el color en 8: quedan 32 o 36.
// Se hace por turnos, con la malla ya apoyada en el terreno y copiada para los espejos.
export function* empacar(T,o,paso=4096){
 const {normal,color}=o.geometry.attributes,refleja=!!(o.material?.envMap||o.material?.userData?.espejo)
 if(normal?.array instanceof Float32Array&&normal.itemSize===3&&!normal.isInterleavedBufferAttribute&&normal.count*3===normal.array.length){
  const a=normal.array,n=normal.count,tope=refleja?32767:127,b=new (refleja?Int16Array:Int8Array)(n*4)
  for(let i=0;i<n;i++){
   const j=i*3,k=i*4,x=a[j],y=a[j+1],z=a[j+2],l=Math.hypot(x,y,z)||1
   b[k]=Math.round(x/l*tope);b[k+1]=Math.round(y/l*tope);b[k+2]=Math.round(z/l*tope)
   if(i%paso===paso-1)yield
  }
  o.geometry.setAttribute('normal',new T.BufferAttribute(b,4,true))
 }
 if(color?.array instanceof Float32Array&&color.itemSize===3&&!color.isInterleavedBufferAttribute&&color.count*3===color.array.length){
  const a=color.array,n=color.count
  let cabe=true
  for(let i=0;i<a.length&&cabe;i++)cabe=a[i]>=0&&a[i]<=1
  yield
  if(cabe){
   const b=new Uint16Array(n*4)
   for(let i=0;i<n;i++){
    const j=i*3,k=i*4
    b[k]=Math.round(a[j]*65535);b[k+1]=Math.round(a[j+1]*65535);b[k+2]=Math.round(a[j+2]*65535)
    if(i%paso===paso-1)yield
   }
   // Tres datos por vértice con paso de cuatro: así sigue siendo un color sin transparencia.
   o.geometry.setAttribute('color',new T.InterleavedBufferAttribute(new T.InterleavedBuffer(b,4),3,0,true))
  }
 }
}
function vaciar(){this.array=new this.array.constructor(0)}
// Devuelve ya la memoria de un arreglo que nadie más tiene, sin esperar al recolector: los de trabajo se juntaban por cientos
// de MiB y hacían el pico. Donde no exista `transfer`, lo recoge el navegador cuando pueda.
export function devolver(arreglo){
 if(arreglo.buffer.byteLength>=16384)arreglo.buffer.transfer?.(0)
}
// Para mallas que nadie vuelve a leer y que se rehacen si se pierden los gráficos. `sinCopia` le dice a subidas.js que suelte
// el arreglo apenas termine de subirlo por tramos, sin esperar al primer dibujo; los pequeños los suelta Three al subirlos.
export function soltarAlSubir(T,g){
 for(const a of [g.index,...Object.values(g.attributes)]){
  const fuente=a?.isInterleavedBufferAttribute?a.data:a
  if(!fuente||fuente.sinCopia||fuente.usage!==T.StaticDrawUsage)continue
  fuente.sinCopia=true
  fuente.onUpload(soltarArreglo)
 }
}
export function soltarArreglo(){
 const a=this.array
 if(a.length){this.array=new a.constructor(0);devolver(a)}
}
// En una cuadra la normal y el color se repiten de un vértice al siguiente. Ya en la GPU, JavaScript los guarda plegados: cada
// valor una vez y cuántos vértices seguidos lo llevan. Al desplegar sale el mismo arreglo, bit a bit. Soltarlos del todo no
// sirve: traerlos de la GPU para una copia de los espejos detiene el cuadro más de 11 ms, y al perder los gráficos no habría
// con qué volver a subirlos.
export function plegar(f){
 const a=f.array,n=f.count,w=(f.stride??f.itemSize)*a.BYTES_PER_ELEMENT/4
 if(!Number.isInteger(w)||a.byteOffset%4||a.byteLength!==n*w*4)return false
 const u=new Uint32Array(a.buffer,a.byteOffset,n*w),veces=new Uint8Array(n)
 let t=0
 for(let i=0;i<n;){
  const tope=Math.min(n,i+255)
  let j=i+1
  tramo:for(;j<tope;j++)for(let k=0;k<w;k++)if(u[j*w+k]!==u[i*w+k])break tramo
  veces[t++]=j-i;i=j
 }
 if(t*(4*w+1)>.7*a.byteLength)return false
 const valores=new Uint32Array(t*w)
 for(let s=0,i=0;s<t;i+=veces[s++])for(let k=0;k<w;k++)valores[s*w+k]=u[i*w+k]
 f.plegado={valores,veces:veces.slice(0,t),Tipo:a.constructor}
 return true
}
export function desplegar(f){
 const {valores,veces,Tipo}=f.plegado,w=valores.length/veces.length,b=new ArrayBuffer(f.count*w*4),u=new Uint32Array(b)
 for(let s=0,i=0;s<veces.length;s++)for(let v=veces[s];v>0;v--)for(let k=0;k<w;k++)u[i++]=valores[s*w+k]
 return new Tipo(b)
}
// Si Three lo vuelve a pedir (se recuperaron los gráficos), se despliega en ese momento y no se guarda.
export function desplegarAlPedir(f){
 let hilo
 f.alPedir=true
 Object.defineProperty(f,'array',{configurable:true,enumerable:true,
  get(){let a=hilo?.deref();if(!a)hilo=new WeakRef(a=desplegar(f));return a},
  set(a){f.plegado=null;f.alPedir=false;Object.defineProperty(f,'array',{configurable:true,enumerable:true,writable:true,value:a})}})
}
// Normal y color de una malla de cuadra, cuando ya los leyó la copia de los espejos: subidas.js los pliega al terminar de subir.
export function plegarAlSubir(T,o){
 const {normal,color}=o.geometry.attributes
 for(const a of [normal,color]){
  const f=a?.isInterleavedBufferAttribute?a.data:a
  if(f?.usage===T.StaticDrawUsage)f.sePliega=true
 }
}
// Una cuadra que ya salió de la escena: nadie vuelve a leer lo que armó su Batch. El recolector tardaba medio minuto en pasar.
export function devolverMalla(g){
 for(const a of [g.index,...Object.values(g.attributes)]){
  const f=a?.isInterleavedBufferAttribute?a.data:a
  // Si alguien lo recorre por turnos, que lo recoja el navegador. Al plegado no se le pide `array`: lo abriría entero.
  if(!f||f.lectores)continue
  for(const l of Object.values(f.plegado??{}))if(ArrayBuffer.isView(l))devolver(l)
  if(!f.alPedir&&!f.subido&&f.array.length)soltarArreglo.call(f)
 }
}
// planos.js mide los vidrios más tarde: de ésos se conservan posición, lámina e índice.
export function soltarMalla(T,o){
 const g=o.geometry,vidrio=!!o.material?.userData?.espejo
 for(const [k,a] of [...Object.entries(g.attributes),['index',g.index]]){
  if(!a||vidrio&&k!=='normal'&&k!=='color')continue
  const fuente=a.isInterleavedBufferAttribute?a.data:a
  if(fuente.usage===T.StaticDrawUsage)fuente.onUpload(vaciar)
 }
}
