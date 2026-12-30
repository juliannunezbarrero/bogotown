import {telefono,mobile as movil} from './telefono.js'
import {soltarImagen} from './soltar.js'
import {insistir} from './turnos.js'
import {inflar} from './inflar.js'
const archivos=['casual-man','casual-woman','business-man','business-woman']
// Personas realistas convertidas por source/personas/convertir.py: archivo,
// clase (0 hombre informal, 1 mujer informal, 2 hombre formal, 3 mujer
// formal) y peso de aparición dentro de su clase (ver GUIA_BOGOTA.md).
// urbano*, urbana* y calle* se derivan de otras con source/personas/barrio.py.
// Sin niños: por la calle pasan carros y balas. Los del aeropuerto se piden por su nombre y nada los toca.
// ?personas=viejas vuelve a los cuatro modelos anteriores.
export const realistas=new URLSearchParams(globalThis.location?.search||'').get('personas')==='viejas'?[]:[
 ['hombre20',0,3],['hombre17',0,3],['hombre07',0,3],['repartidor01',0,2],['obrero01',0,2],['hombre05',0,2],['rappi01',0,2],['hombre12',0,1],['hombre04',0,1],['urbano01',0,1],['urbano02',0,1],['calle01',0,1],
 ['mujer07',1,3],['mujer14',1,3],['mujer04',1,3],['mujer11',1,2],['mujer08',1,1],['enfermera01',1,1],['urbana01',1,1],['calle02',1,1],
 ['oficina06',2,3],['hombre03',2,2],['oficina05',2,1],['vigilante01',2,1],
 ['mujer05',3,3],['oficinaf04',3,3],['mujer09',3,2],['mujer68',3,2],['oficinaf01',3,1]
]
const pendientes=new Map()
const mapaDe=m=>m.scene.getObjectByProperty('isSkinnedMesh',true).material.map

// Conservar la escena original, las texturas y los clips. El parser y el
// ArrayBuffer completo se pueden liberar al terminar la carga.
// tipo es el número de uno de los cuatro modelos anteriores o el nombre de
// archivo de una persona realista.
export function modeloPersona(tipo){
 if(!pendientes.has(tipo)){
  const abrir=()=>typeof tipo==='string'&&tipo.includes('+')?vestir(tipo):cargar(typeof tipo==='string'?tipo:archivos[tipo])
  // La imagen de la persona, para leerle los colores. En celular se soltó al subirla: se abre otra vez.
  const conLamina=m=>Object.assign(m,{lamina:async()=>{const i=mapaDe(m).image;return i.soltada?mapaDe(await abrir()).image:i}})
  const carga=abrir().then(conLamina).catch(e=>{pendientes.delete(tipo);throw e})
  pendientes.set(tipo,carga)
 }
 return pendientes.get(tipo)
}
// Persona realista de una clase, escogida con una semilla estable. Si la
// clase aún no tiene ninguna, se conserva el modelo anterior.
// En móvil solo salen las dos primeras de cada clase: la textura de cada
// persona ocupa unos 5,6 MB de memoria de video y con las 26 serían ~145 MB.
export function personaDe(tipo,semilla=0){
 const lista=realistas.filter(r=>r[1]===tipo).slice(0,movil?2:undefined)
 if(!lista.length)return tipo
 let n=semilla%lista.reduce((t,r)=>t+(r[2]??1),0)
 for(const r of lista)if((n-=r[2]??1)<0)return r[0]
}

// Anticipar sólo los bytes del siguiente peatón mientras se monta el actual.
// No decodificar varias mallas ni imágenes en el mismo turno. Una sola plaza
// adicional (~300 KB), compartida con misiones y avatares.
let siguiente
async function descargar(archivo,priority,esperas){
 // Sólo se insiste si falló la red: un corte corto tumbaba la carga entera.
 const r=await insistir(async()=>{
  const r=await fetch(new URL('./calle/gente/'+archivo+'.bin',import.meta.url),{priority})
  return r.ok?{datos:await r.arrayBuffer()}:{estado:r.status}
 },esperas)
 if(!r.datos)throw Error(archivo+' '+r.estado)
 return r.datos
}
export function anticiparPersona(tipo){
 if(typeof tipo!=='string'||pendientes.has(tipo)||siguiente)return
 // Un solo intento: si falla, insiste cargar() cuando de verdad haga falta.
 const reserva={archivo:tipo,bytes:descargar(tipo,'low',[]).catch(()=>null)}
 siguiente=reserva
 reserva.bytes.then(()=>{
  if(siguiente===reserva)reserva.reloj=setTimeout(()=>{if(siguiente===reserva)siguiente=null},5000)
 })
}
// Las personas viajan apretadas, en calle/gente (source/personas/apretar.mjs). Las de siempre siguen en calle/ para las partidas
// abiertas desde antes de publicar, que no saben abrir éstas. Cómo van: índices, posiciones, normales y láminas como diferencias entre enteros,
// por columnas. Aquí se rehace el mismo GLB, byte por byte. Uno sin la firma se usa tal cual.
export const firmaPersona=0x31524550 // «PER1»
// Orden en que aparecen los vértices en los triángulos y, para cada uno, de cuál conocido sale: otra esquina de su triángulo o el anterior.
export function recorrer(indices,nv){
 const orden=new Uint16Array(nv),de=new Uint16Array(nv),visto=new Uint8Array(nv);let n=0
 for(let t=0;t<indices.length;t+=3)for(let e=0;e<3;e++){
  const x=indices[t+e];if(visto[x])continue
  let r=n?orden[n-1]:x
  for(let q=0;q<3;q++){const y=indices[t+q];if(visto[y])r=y}
  orden[n]=x;de[n++]=r;visto[x]=1
 }
 for(let x=0;x<nv;x++)if(!visto[x]){orden[n]=x;de[n]=n?orden[n-1]:x;n++}
 return {orden,de}
}
export function abrirPersona(datos){
 if(datos.byteLength<12)return datos
 const v=new DataView(datos)
 if(v.getUint32(0,true)!==firmaPersona)return datos
 const b=new Uint8Array(datos),largo=v.getUint32(4,true),nh=v.getUint32(8,true),mallas=JSON.parse(new TextDecoder().decode(b.subarray(12,12+nh)))
 const salida=new ArrayBuffer(largo),s=new Uint8Array(salida),w=new DataView(salida)
 const tapado=mallas.flatMap(([i,ni,nv,campos])=>[[i,2*ni],...campos.map(([d,k])=>[d,4*k*nv])]).sort((x,y)=>x[0]-y[0])
 let i=12+nh,j=0
 for(const [d,n] of [...tapado,[largo,0]]){s.set(b.subarray(i,i+d-j),j);i+=d-j;j=d+n}
 for(const [di,ni,nv,campos] of mallas){
  const indices=new Uint16Array(ni)
  for(let k=0,x=0;k<ni;k++){const z=b[i+k]|b[i+ni+k]<<8;x=x+(z>>>1^-(z&1))&65535;indices[k]=x;w.setUint16(di+2*k,x,true)}
  i+=2*ni
  const {orden,de}=recorrer(indices,nv),q=new Int32Array(nv)
  for(const [d,k,paso,ceros] of campos){
   const n=nv*k
   for(let e=0,m=i;e<k;e++)for(let c=0;c<nv;c++,m++){
    const z=b[m]|b[m+n]<<8|b[m+2*n]<<16,x=orden[c],y=(c?q[de[c]]:0)+(z>>>1^-(z&1))
    q[x]=y;w.setFloat32(d+4*(x*k+e),y/paso,true)
   }
   let x=0;for(const c of ceros)w.setFloat32(d+4*(x+=c),-0,true)
   i+=3*n
  }
 }
 if(i!==b.length)throw Error('Persona incompleta')
 return salida
}
async function cargar(archivo){
 const reserva=siguiente?.archivo===archivo?siguiente:null
 if(reserva){clearTimeout(reserva.reloj);siguiente=null}
 const [{GLTFLoader},{clone},bytes]=await Promise.all([
  import('./GLTFLoader.js'),import('./SkeletonUtils.js'),reserva?reserva.bytes:descargar(archivo,'auto')
 ])
 let datos=bytes??await descargar(archivo,'auto')
 if(new Uint8Array(datos)[0]===31){
  datos=await inflar(datos)
 }
 const abierto=abrirPersona(datos),{scene,animations,asset}=await new GLTFLoader().parseAsync(abierto,'')
 // El cargador ya copió lo que usa.
 for(const b of new Set([datos,abierto]))b.transfer?.(0)
 if(telefono)scene.traverse(o=>{if(o.material?.map)o.material.map.onUpdate=soltarImagen})
 return {scene,animations,asset,clone}
}

// SkeletonUtils aísla los huesos y conserva las referencias de cada malla.
// Copiar las geometrías únicamente al preparar una variante que las deforma.
export function escenaEditable(modelo,copiarMateriales=false){
 const g=modelo.clone(modelo.scene)
 g.traverse(m=>{
  if(!m.isSkinnedMesh)return
  m.geometry=m.geometry.clone()
  if(copiarMateriales)m.material=m.material.clone()
 })
 return g
}

// Persona compuesta 'cabeza+cuerpo': la cabeza y el cuello de una persona sobre
// el cuerpo de otra. Todas comparten el esqueleto de 17 huesos, así que la
// ropa cambia sin que cambie la cara. Sale una sola malla con un solo atlas
// (el cuerpo en la mitad izquierda, la cabeza en la derecha) para que el resto
// del juego la trate como a cualquier otra persona realista. La piel del
// cuerpo prestado (manos y escote) se lleva al tono de la cabeza.
// Evitar que el primer cambio de ropa monopolice un cuadro completo.
const ceder=()=>globalThis.scheduler?.yield?.()??new Promise(r=>setTimeout(r,0))
async function vestir(clave){
 const [claveCabeza,claveCuerpo]=clave.split('+')
 const [T,A,B]=await Promise.all([import('./three.module.min.js'),modeloPersona(claveCabeza),modeloPersona(claveCuerpo)])
 const malla=m=>m.scene.getObjectByProperty('isSkinnedMesh',true)
 const a=malla(A),b=malla(B)
 A.scene.updateMatrixWorld(true);B.scene.updateMatrixWorld(true)
 const nombres=m=>m.skeleton.bones.map(h=>h.name)
 const na=nombres(a),nb=nombres(b)
 const peso=(m,nom,i,cuales)=>{
  const {skinIndex:si,skinWeight:sw}=m.geometry.attributes
  let p=0
  for(let k=0;k<4;k++)if(cuales.includes(nom[si.getComponent(i,k)]))p+=sw.getComponent(i,k)
  return p
 }
 const CABEZA=['Head','Neck'],MANOS=['Hand_L','Hand_R']
 // Qué triángulos aporta cada uno: de A, cabeza y cuello; de B, todo menos su cabeza
 // (su cuello queda debajo para que no se abra una ranura en la unión).
 const escoger=(m,nom,cuales,dentro)=>{
  const marca=new Uint8Array(m.geometry.attributes.position.count)
  for(let i=0;i<marca.length;i++)marca[i]=peso(m,nom,i,cuales)>.5?1:0
  const idx=m.geometry.index.array,tri=[]
  for(let t=0;t<idx.length;t+=3){
   const n=marca[idx[t]]+marca[idx[t+1]]+marca[idx[t+2]]
   if(dentro?n===3:n<3)tri.push(idx[t],idx[t+1],idx[t+2])
  }
  return tri
 }
 const triA=escoger(a,na,CABEZA,true),triB=escoger(b,nb,['Head'],false)
 await ceder()
 // La cabeza se cuelga del cuello del cuerpo nuevo.
 const cuello=m=>m.skeleton.bones.find(h=>h.name==='Neck').getWorldPosition(new T.Vector3())
 const paso=cuello(b).sub(cuello(a))
 const aB=new T.Matrix4().copy(b.matrixWorld).invert().multiply(new T.Matrix4().makeTranslation(paso.x,paso.y,paso.z)).multiply(a.matrixWorld)
 const giro=new T.Matrix3().setFromMatrix4(aB)
 const pos=[],nor=[],uv=[],hueso=[],pesos=[],indice=[]
 async function volcar(m,nom,tri,u0,matriz,normal){
  const indices=nom.map(n=>nb.indexOf(n))
  let pasos=0
  const g=m.geometry.attributes,mapa=new Map(),v=new T.Vector3()
  for(const i of tri){
   if(++pasos%16384===0)await ceder()
   let j=mapa.get(i)
   if(j===undefined){
    j=pos.length/3;mapa.set(i,j)
    v.fromBufferAttribute(g.position,i);if(matriz)v.applyMatrix4(matriz);pos.push(v.x,v.y,v.z)
    v.fromBufferAttribute(g.normal,i);if(normal)v.applyMatrix3(normal).normalize();nor.push(v.x,v.y,v.z)
    uv.push(u0+g.uv.getX(i)*.5,g.uv.getY(i))
    for(let k=0;k<4;k++){
     // Los huesos se buscan por nombre en el esqueleto del cuerpo.
     const h=indices[g.skinIndex.getComponent(i,k)]??-1
     hueso.push(Math.max(0,h));pesos.push(h<0?0:g.skinWeight.getComponent(i,k))
    }
   }
   indice.push(j)
  }
 }
 await volcar(b,nb,triB,0)
 await volcar(a,na,triA,.5,aB,giro)
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 geo.setAttribute('normal',new T.Float32BufferAttribute(nor,3))
 geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 geo.setAttribute('skinIndex',new T.Uint16BufferAttribute(hueso,4))
 geo.setAttribute('skinWeight',new T.Float32BufferAttribute(pesos,4))
 geo.setIndex(indice)
 geo.computeBoundingBox();geo.computeBoundingSphere()

 await ceder()
 // Atlas doble, con la piel del cuerpo corregida.
 const ma=a.material.map.image,mb=b.material.map.image,S=Math.max(ma.width,ma.height,mb.width,mb.height)
 const lienzo=document.createElement('canvas');lienzo.width=2*S;lienzo.height=S
 const c=lienzo.getContext('2d',{willReadFrequently:true})
 // Cada una se dibuja apenas llega: en celular se puede soltar mientras se espera la otra.
 c.drawImage(await B.lamina(),0,0,S,S);c.drawImage(await A.lamina(),S,0,S,S)
 const piel=(m,nom,x0)=>{
  const g=m.geometry.attributes,datos=c.getImageData(x0,0,S,S).data,suma=[0,0,0];let n=0
  for(let i=0;i<g.position.count;i++){
   if(peso(m,nom,i,['Hand_R','Hand_L'])<.9)continue
   const x=Math.min(S-1,Math.floor(g.uv.getX(i)*S)),y=Math.min(S-1,Math.floor(g.uv.getY(i)*S)),k=(y*S+x)*4
   suma[0]+=datos[k];suma[1]+=datos[k+1];suma[2]+=datos[k+2];n++
  }
  return n?suma.map(v=>Math.max(1,v/n)):null
 }
 const pielA=piel(a,na,S),pielB=piel(b,nb,0)
 if(pielA&&pielB){
  const razon=pielA.map((v,i)=>v/pielB[i])
  if(razon.some(r=>Math.abs(r-1)>.04)){
   // Máscara: 255 en las manos (todo es piel) y 128 en cuello y escote (solo lo que parece piel).
   const mascara=document.createElement('canvas');mascara.width=mascara.height=S
   const k=mascara.getContext('2d',{willReadFrequently:true}),g=b.geometry.attributes,idx=b.geometry.index.array
   const alto=cuello(b).y-.14,v=new T.Vector3()
   const mano=new Float32Array(g.position.count),arriba=new Uint8Array(g.position.count)
   for(let i=0;i<mano.length;i++){
    mano[i]=peso(b,nb,i,MANOS)
    arriba[i]=v.fromBufferAttribute(g.position,i).applyMatrix4(b.matrixWorld).y>alto?1:0
   }
   const pintar=(t,tono)=>{
    k.fillStyle=k.strokeStyle=tono;k.lineWidth=2;k.beginPath()
    for(let q=0;q<3;q++){const i=idx[t+q];k[q?'lineTo':'moveTo'](g.uv.getX(i)*S,g.uv.getY(i)*S)}
    k.closePath();k.fill();k.stroke()
   }
   for(let t=0;t<idx.length;t+=3){
    if(t&&t%12288===0)await ceder()
    if(arriba[idx[t]]||arriba[idx[t+1]]||arriba[idx[t+2]]||mano[idx[t]]+mano[idx[t+1]]+mano[idx[t+2]]>.6)pintar(t,'#808080')
   }
   for(let t=0;t<idx.length;t+=3){
    if(t&&t%12288===0)await ceder()
    if(mano[idx[t]]>.7&&mano[idx[t+1]]>.7&&mano[idx[t+2]]>.7)pintar(t,'#ffffff')
   }
   await ceder()
   const zona=k.getImageData(0,0,S,S).data,imagen=c.getImageData(0,0,S,S),d=imagen.data
   const rg=pielB[0]/pielB[1],bg=pielB[2]/pielB[1],luz=pielB[0]+pielB[1]+pielB[2]
   for(let i=0;i<d.length;i+=4){
    const z=zona[i]
    if(!z)continue
    if(z<200){
     const G=Math.max(1,d[i+1]),l=d[i]+d[i+1]+d[i+2]
     if(Math.abs(d[i]/G-rg)>.2||Math.abs(d[i+2]/G-bg)>.2||l<luz*.3||l>luz*1.9)continue
    }
    d[i]=Math.min(255,d[i]*razon[0]);d[i+1]=Math.min(255,d[i+1]*razon[1]);d[i+2]=Math.min(255,d[i+2]*razon[2])
   }
   c.putImageData(imagen,0,0)
  }
 }
 const original=b.material.map,mapa=new T.CanvasTexture(lienzo)
 mapa.flipY=original.flipY;mapa.colorSpace=original.colorSpace;mapa.anisotropy=original.anisotropy
 mapa.wrapS=original.wrapS;mapa.wrapT=original.wrapT;mapa.minFilter=original.minFilter;mapa.magFilter=original.magFilter
 mapa.needsUpdate=true
 const material=b.material.clone();material.map=mapa
 // La escena del cuerpo, con la malla y el material nuevos.
 const scene=B.clone(B.scene)
 const nueva=scene.getObjectByProperty('isSkinnedMesh',true)
 nueva.geometry=geo;nueva.material=material
 // Ojos y coronilla son de la cabeza.
 const extras={...B.asset.extras,ojos:A.asset.extras?.ojos,coronilla:A.asset.extras?.coronilla}
 return {scene,animations:B.animations,asset:{...B.asset,extras},clone:B.clone}
}
