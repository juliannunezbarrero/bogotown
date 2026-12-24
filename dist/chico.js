import {vidrioGLSL,conectar} from './optica.js'
// Streaming por celdas · Tres niveles. No descarga el GLB maestro ni el inventario completo.
export function crearObrero() {
 const local=async args=>(await import('./geometria.js')).construir(...args);
 let w;
 try{w=new Worker(new URL('./obrero.js',import.meta.url),{type:'module'})}
 catch{return {montar:local,cerrar(){}}}
 let activo=null;
 w.onmessage=({data})=>{const p=activo;activo=null;if(p)data.error?p.reject(Error(data.error)):p.resolve(data.m)};
 w.onerror=e=>{w.terminate();w=null;if(activo)local(activo.args).then(activo.resolve,activo.reject);activo=null};
 return {
   montar:args=>new Promise((resolve,reject)=>{
      if(activo) return reject(Error('El generador ya está ocupado'));
      if(!w)return local(args).then(resolve,reject);activo={resolve,reject,args};w.postMessage(args);
   }),
   cerrar(){w?.terminate();activo?.reject(Error('Cancelado'));activo=null}
 }
}
export async function descomprimir(bytes) {
 const input = new Uint8Array(bytes);
 if (input[0]!==31 || input[1]!==139) return JSON.parse(new TextDecoder().decode(input));
 const stream = new Blob([input]).stream().pipeThrough(new DecompressionStream('gzip'));
 return new Response(stream).json()
}
// Coordenadas de cada paño y variación de brillo entre cristales templados.
// La baranda baja es más transparente que una ventana de piso a techo.
function paneles93(p){
 const v=new Int8Array(p.length)
 for(let j=0;j+11<p.length;j+=12){
  const bajo=Math.abs(p[j+7]-p[j+1])<1.3
  const semilla=(1+((j*31+73)%127))*(bajo?-1:1)
  v.set([-127,-127,semilla,127,-127,semilla,127,127,semilla,-127,127,semilla],j)
 }
 return v
}
function cristal93(material,sonda){
 material.userData.espejo=material.userData.balcony=true
 material.roughness=.115;material.metalness=0
 material.onBeforeCompile=shader=>{
  conectar(shader,sonda)
  shader.vertexShader='attribute vec3 panel93; varying vec3 vPanel93;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vPanel93=panel93;')
  shader.fragmentShader=vidrioGLSL+'varying vec3 vPanel93;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
   // Three entrega normal y vista en la base de la cámara. La sonda usa ejes del mundo.
   vec3 N93=inverseTransformDirection(normal,viewMatrix);
   vec3 V93=inverseTransformDirection(normalize(vViewPosition),viewMatrix);
   float vidrio93=step(0.,vPanel93.z);
   float azar93=abs(vPanel93.z);
   vec2 uv93=vPanel93.xy;
   // Usar la normal del plano para que el rayo cruce el vidrio en el
   // mismo punto que el de la cámara virtual, incluso a ras de fachada.
   vec3 r93=reflect(-V93,N93);
   vec3 calle=reflejarCalle(cameraPosition-V93*length(vViewPosition),N93,r93);
   float cos93=clamp(abs(dot(V93,N93)),0.,1.);
   float borde93=pow(1.-cos93,4.);
   float brillo93=mix(.164,.35+.124*azar93,vidrio93);
   float fresnel93=mix(brillo93,.925,borde93);
   float canto93=smoothstep(.964,.998,max(abs(uv93.x),abs(uv93.y)));
   // El fondo auténtico del modelo (marcos, persianas y cortinas) queda visible por transparencia.
   vec3 tinte93=mix(vec3(.84,.97,1.04),vec3(.775,.93,1.052),vidrio93);
   float alfa93=min(.978,fresnel93+.105+.075*vidrio93+.082*canto93);
   vec3 luz93=calle*tinte93*fresnel93;
   luz93+=min(vec3(.92),outgoingLight)*(.086+.059*vidrio93);
   outgoingLight=luz93*(1.-.29*canto93)/alfa93;
   diffuseColor.a=alfa93;
   #include <opaque_fragment>
  `)
 }
 material.customProgramCacheKey=()=>'vidrio-balcony-93-v3'
}
export function montarThree(THREE,escena,entorno,altura=()=>0,sonda,hojas) {
 const mats=[new THREE.MeshStandardMaterial({vertexColors:true,roughness:.69,side:THREE.DoubleSide}),
   new THREE.MeshStandardMaterial({vertexColors:true,roughness:.14,metalness:.31,transparent:true,depthWrite:false,opacity:.32,side:THREE.DoubleSide})];
 mats[1].forceSinglePass=true;
 if(sonda?.value)cristal93(mats[1],sonda)
 else {mats[1].envMap=entorno;mats[1].envMapIntensity=.55}
 function montar(ficha,nivel,datos){
   const [id,x,y,z,,,,giro]=ficha;
   const raiz=new THREE.Group();raiz.name=id+' · LOD '+nivel;raiz.rotation.y=giro;raiz.position.set(x,y+altura(x,z),z);
   for(const [tipo,{p,n,c,i}] of datos.entries()){
     if(!i.length)continue;
     const geo=new THREE.BufferGeometry();
     geo.setAttribute('position',new THREE.BufferAttribute(p,3));
     geo.setAttribute('normal',new THREE.BufferAttribute(n,3,true));
     geo.setAttribute('color',new THREE.BufferAttribute(c,3,true));
     if(tipo===1&&sonda?.value)geo.setAttribute('panel93',new THREE.BufferAttribute(paneles93(p),3,true))
     if(tipo===2){
       const uv=new Uint8Array(p.length/3*2)
       for(let j=0;j<uv.length;j+=8)uv.set([0,0,255,0,255,255,0,255],j)
       geo.setAttribute('uv',new THREE.BufferAttribute(uv,2,true))
     }
     geo.setIndex(new THREE.BufferAttribute(i,1));
     geo.computeBoundingSphere();
     const mesh = new THREE.Mesh(geo,tipo===2?hojas||mats[0]:mats[tipo]);
     mesh.castShadow=tipo!==1&&nivel===2;mesh.receiveShadow=nivel>0;raiz.add(mesh);
   }
   raiz.userData.calleFija=true;escena.add(raiz);
   return ()=>{escena.remove(raiz); for(const m of raiz.children)m.geometry.dispose()};
 }
 montar.cerrar=()=>mats.forEach(m=>m.dispose());
 return montar
}
// Se puede usar un índice disperso por barrio. Solo se consulta la ventana alrededor del jugador.
// Para la muestra existe una única celda, sin intentos de descargar otras calles.
export function iniciar({base=new URL('./calle/',import.meta.url),celda=128,radio=245,maxBytes=24000000,
   hayCelda=(i,j)=>i===0&&j===0, peticion=fetch, agrupar=false, montar, obrero=crearObrero(), maxRed=4,
   alError=console.warn, alCambiar=()=>{}, maxCache=1500000}={}){
 if(!montar)throw Error('Falta el adaptador de escena');
 const activos=new Map(),pendientes=new Map(),cache=new Map(),errores=new Map();
 let vivo=true, serial=0, bytes=0, memoria=0, carga=0, busy=false, pos=null, prioridades=new Map(), tiempo=0;
 const estadisticas=()=>({bytes,memoria,cache:carga,enVuelo:pendientes.size,ocupado:busy,
  visibles:[...activos].map(([id,a])=>[id,a.nivel])});
 function eliminar(id){
  const a=activos.get(id);if(!a)return;
  memoria-=a.bytes;a.liberar();activos.delete(id);alCambiar(id,-1);
 }
 function guardado(k){
  const a=cache.get(k);if(!a)return null;
  cache.delete(k);cache.set(k,a);return a.json
 }
 function fallo(k,e){
  if(!vivo||e.name==='AbortError')return;
  errores.set(k,Date.now()+5000);alError(k,e);
 }
 function pedir(k){
   const ctrl=new AbortController();pendientes.set(k,ctrl);
   (async()=>{
     try{
       const res=await peticion(new URL(k+'.bin',base),{signal:ctrl.signal});
       if(!res.ok)throw Error('HTTP '+res.status);
       const arr=await res.arrayBuffer();
       bytes+=arr.byteLength;
       if(ctrl.signal.aborted||!vivo)return;
       const json=await descomprimir(arr);
       if(ctrl.signal.aborted||!vivo)return;
       const peso=JSON.stringify(json).length*2;
       cache.set(k,{json,peso});carga+=peso;errores.delete(k);
     }catch(e){fallo(k,e)}
     finally{if(pendientes.get(k)===ctrl)pendientes.delete(k);if(vivo)procesar()}
   })()
 }
 function procesar(){
   if(!pos||!vivo)return;
   const {x,z,dx,dz,vx,vz}=pos;
   const v=Math.hypot(vx,vz), horizonte=Math.min(2.2,52/(v||1));
   const px=x+vx*horizonte,pz=z+vz*horizonte;
   const deseos=new Map(),lista=new Map(),jobs=[];
   const agregar=(s,p)=>deseos.set(s,Math.min(p,deseos.get(s)??Infinity));
   const cerca=Math.floor((x-radio-65)/celda),lejos=Math.floor((x+radio+65)/celda);
   const sur=Math.floor((z-radio-65)/celda),norte=Math.floor((z+radio+65)/celda);
   for(let i=cerca;i<=lejos;i++)for(let j=sur;j<=norte;j++){
    if(!hayCelda(i,j))continue;
    const k=i+'_'+j;
    const d=Math.hypot(Math.max(0,Math.abs(px-(i+.5)*celda)-celda*.5),Math.max(0,Math.abs(pz-(j+.5)*celda)-celda*.5));
    if(d>radio+55)continue;
    agregar(k,d+.1);
    const elementos=guardado(k);if(!elementos)continue;
    for(const ficha of elementos){
      const [id,bx,,bz,w,,depth,giro,detallado]=ficha;
      const dist=(a,b)=>{
        const xx=(a-bx)*Math.cos(giro)-(b-bz)*Math.sin(giro),zz=(a-bx)*Math.sin(giro)+(b-bz)*Math.cos(giro);
        return Math.hypot(Math.max(0,Math.abs(xx)-w/2),Math.max(0,zz-4.3,-zz-depth))
      };
      const real=dist(x,z),adelante=dist(px,pz),actual=activos.get(id)?.nivel??-1;
      const frontal=((bx-x)*dx+(bz-z)*dz)/Math.max(.1,Math.hypot(bx-x,bz-z));
      const pre=Math.min(real,adelante+2);
      if(pre>radio+(actual>=0?30:0))continue;
      const foco=frontal>-.20 || real<14 || adelante+4<real;
      // Histéresis para que un paso atrás o un giro de cámara no provoque parpadeo.
      let objetivo=detallado && pre<=(foco?105:55)+(actual>=1?17:0)?1:0;
      if(objetivo && pre<=(foco?27:12)+(actual===2?9:0))objetivo=2;
      const score=pre+(foco?0:38);
      const m=(agrupar?k:id)+'-m',c=(agrupar?k:id)+'-c';
      if(objetivo>=1)agregar(m,score+2);
      if(objetivo>=2)agregar(c,score+6);
      const item=key=>{const v=guardado(key);return agrupar?v?.[id]:v};
      const mid=objetivo>=1?item(m):null,close=objetivo===2&&mid?item(c):null;
      let nivel=mid?(close?2:1):0;
      if(actual>nivel&&actual<=objetivo)nivel=actual;
      if(actual<0&&!mid)nivel=0;
      const rec={ficha,score,nivel,args:[ficha,mid,close],objetivo};
      lista.set(id,rec);
      if(nivel!==actual && !(errores.get('geo-'+id)>Date.now()))jobs.push(rec)
    }
   }
   prioridades=lista;
   for(const [id,a] of activos)if(!lista.has(id)&&Math.hypot(a.x-x,a.z-z)>radio+40)eliminar(id);
   for(const [k,ctrl] of pendientes)if(!deseos.has(k)){ctrl.abort();pendientes.delete(k)}
   for(const [k] of [...deseos].sort((a,b)=>a[1]-b[1])){
     if(pendientes.size>=maxRed)break;
     if(!cache.has(k)&&!pendientes.has(k)&&!(errores.get(k)>Date.now()))pedir(k);
   }
   for(const [k,item] of cache){
     if(carga<=maxCache)break;
     if(!deseos.has(k)){carga-=item.peso;cache.delete(k)}
   }
   for(const [key,fecha] of errores)if(fecha<Date.now())errores.delete(key);
   if(busy||!jobs.length)return;
   jobs.sort((a,b)=>a.score-b.score);
   const job=jobs.find(q=>{
    const anterior=activos.get(q.ficha[0]);
    return !anterior||!anterior.limitado||q.nivel<anterior.nivel||q.score+10<anterior.limitado
   });
   if(!job)return;
   const {ficha,nivel,args,score}=job,id=ficha[0],version=++serial;
   busy=true;
   obrero.montar(args).then(datos=>{
     if(!vivo||serial!==version)return;
     const futuro=prioridades.get(id);
     if(!futuro||nivel>futuro.objetivo||nivel<(activos.get(id)?.nivel??-1)&&futuro.nivel!==nivel)return;
     const tam=datos.reduce((s,g,k)=>s+g.p.byteLength+g.i.byteLength+g.n.byteLength+g.c.byteLength+(k===2?g.p.length/3*2:0),0);
     const old=activos.get(id);
     const hueco=()=>memoria+tam-(old?.bytes||0);
     if(hueco()>maxBytes){
       const caros=[...activos].filter(([k,a])=>k!==id&&(prioridades.get(k)?.score??Infinity)>score+4&&a.nivel>0)
         .sort((a,b)=>(prioridades.get(b[0])?.score??Infinity)-(prioridades.get(a[0])?.score??Infinity));
       for(const [key,other] of caros){
         if(hueco()<=maxBytes)break;
         other.limitado=prioridades.get(key)?.score??9999;
         const base=other.base;
         if(!base)continue;
         const fin=montar(other.ficha,0,base);other.liberar();memoria-=other.bytes-other.pesoBase;
         other.liberar=fin;other.nivel=0;other.bytes=other.pesoBase;alCambiar(key,0);
       }
     }
     if(hueco()>maxBytes){
       if(old)old.limitado=score||.001;
       errores.set('geo-'+id,Date.now()+1200);return;
     }
     const liberar=montar(ficha,nivel,datos);
     // El modelo viejo sigue visible hasta que su reemplazo está listo.
     if(old){memoria-=old.bytes;old.liberar()}
     memoria+=tam;activos.set(id,{x:ficha[1],z:ficha[3],ficha,nivel,bytes:tam,liberar,
       base:nivel===0?datos:old?.base,pesoBase:nivel===0?tam:old?.pesoBase});
     alCambiar(id,nivel)
   }).catch(e=>fallo('geo-'+id,e)).finally(()=>{busy=false;if(vivo)procesar()});
 }
 function actualizar({x,z,dx=0,dz=-1,vx=0,vz=0},ahora=performance.now()){
   if(!vivo)return;
   if(pos&&ahora-tiempo<100&&Math.hypot(x-pos.x,z-pos.z)<3)return;
   tiempo=ahora;const n=Math.hypot(dx,dz)||1;pos={x,z,dx:dx/n,dz:dz/n,vx,vz};procesar()
 }
 function cerrar(){vivo=false;serial++;for(const p of pendientes.values())p.abort();pendientes.clear();obrero.cerrar();
   for(const k of activos.keys())eliminar(k);cache.clear();carga=0;montar.cerrar?.()}
 // Solo esperar niveles que el encuadre efectivamente pidió.
 function listo(){
  if(!pos||busy||pendientes.size)return false
  for(const [id,r] of prioridades)if(activos.get(id)?.nivel!==r.objetivo)return false
  return true
 }
 return {actualizar,cerrar,estadisticas,listo}
}
