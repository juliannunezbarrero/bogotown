// Monomotor de ala alta. Metros: la nariz apunta a -z, +x es la derecha y el
// origen queda en el suelo, entre las ruedas principales. La malla y las
// láminas salen de source/avioneta/generar.mjs; aquí solo se cargan y se mueven.
import {reflejar} from './metal.js'
import {tableroVivo} from './instrumentosAvioneta.js'
const {sin,abs,min,max,hypot,sqrt,PI}=Math
// La escribe generar.mjs: cambia con los archivos y renueva la caché.
const HUELLA='edad3d5df9'
const LAMINAS=['casco','ala','cabina'],LEJOS=70
const paso=(a,b,x)=>{const t=min(1,max(0,(x-a)/(b-a)));return t*t*(3-2*t)}
const lineal=Float32Array.from({length:256},(_,i)=>{const c=i/255;return c<=.04045?c/12.92:((c+.055)/1.055)**2.4})
const ceder=()=>new Promise(r=>setTimeout(r))

// Convertir las tablas compactas a los atributos de three, por turnos cortos.
export async function decodificar(datos,turno=3){
 const v=new DataView(datos)
 if(v.getUint32(0)!==0x41564e31)throw Error('modelo de avioneta desconocido')
 const largo=v.getUint32(4,true),cab=JSON.parse(new TextDecoder().decode(new Uint8Array(datos,8,largo))),base=8+largo
 let t=performance.now()
 const abrir=async({v:n,i,en})=>{
  if(performance.now()-t>turno){await ceder();t=performance.now()}
  let o=base+en;const tabla=(C,k)=>{const a=new C(datos,o,k);o+=(a.byteLength+3)&~3;return a}
  const p=tabla(Int16Array,n*3),uv=tabla(Uint16Array,n*2),indice=tabla(n>65535?Uint32Array:Uint16Array,i),q=tabla(Int8Array,n*3),c=tabla(Uint8Array,n*3)
  const pos=new Float32Array(n*3),nor=new Float32Array(n*3),col=new Float32Array(n*3),e=1/cab.escala
  for(let k=0;k<n*3;k++){pos[k]=p[k]*e;nor[k]=q[k]/127;col[k]=lineal[c[k]]}
  return {pos,nor,col,uv,indice}
 }
 const todas=async o=>{const r={};for(const k in o)r[k]=await abrir(o[k]);return r}
 for(const n in cab.nodos)cab.nodos[n].mallas=await todas(cab.nodos[n].mallas)
 cab.lejos=await todas(cab.lejos);cab.silueta=await abrir(cab.silueta)
 return cab
}
async function traer(archivo,tipo){
 const control=new AbortController(),limite=setTimeout(()=>control.abort(),12000)
 try{
  const r=await fetch(new URL('./avioneta/'+archivo+'?v='+HUELLA,import.meta.url),{signal:control.signal})
  if(!r.ok)throw Error(archivo)
  return await r[tipo]()
 }finally{clearTimeout(limite)}
}
async function malla(){
 const datos=await traer('modelo.bin','arrayBuffer'),b=new Uint8Array(datos,0,2)
 if(b[0]!==31||b[1]!==139)return decodificar(datos)
 return decodificar(await new Response(new Blob([datos]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer())
}
let recursos=null
async function pedir(){
 const [m,...laminas]=await Promise.all([malla(),...LAMINAS.map(async n=>createImageBitmap(await traer(n+'.webp','blob'),{imageOrientation:'flipY',premultiplyAlpha:'none',colorSpaceConversion:'none'}))])
 recursos={malla:m,laminas:Object.fromEntries(LAMINAS.map((n,i)=>[n,laminas[i]]))}
}
// Importar este módulo ya trae el modelo: quien lo pide lo recibe armado.
// Si la red falla se vuela un cuerpo sencillo y se reintenta.
if(typeof createImageBitmap==='function')await pedir().catch(e=>console.warn('avioneta',e))
export const usarRecursos=r=>{recursos=r}

function cuerpoSencillo(T){
 const pos=[],ind=[]
 const caja=(x,y,z,a,b,c)=>{const g=new T.BoxGeometry(a,b,c).translate(x,y,z),n=pos.length/3;pos.push(...g.attributes.position.array);for(const k of g.index.array)ind.push(k+n);g.dispose()}
 caja(0,1.15,-.6,1.04,1,4.1);caja(0,1.3,2.9,.40,.50,3.4);caja(0,2.06,4.4,.1,1.3,.8);caja(0,1.46,4.2,3.3,.09,.9)
 for(const l of [-1,1]){caja(l*1.3,2.14,.05,2.6,.15,1.5);caja(l*4,2.23,0,2.8,.13,1.2);caja(l*1.27,.2,.15,.13,.4,.4)}
 caja(0,.2,-1.72,.12,.4,.4)
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(ind);g.computeVertexNormals();return g
}

export function modeloAvioneta(T,mats){
 const g=new T.Group(),cerca=new T.Group(),lejos=new T.Group(),lod=new T.LOD(),piloto=new T.Group()
 lod.addLevel(cerca,0);lod.addLevel(lejos,LEJOS,.06);g.add(lod);cerca.add(piloto)
 const entorno=k=>mats?.env?{envMap:mats.env,combine:T.MixOperation,reflectivity:k}:{}
 const phong=(o,k,barniz=false)=>{
  const m=new T.MeshPhongMaterial({vertexColors:true,...(k?entorno(k):{}),...o})
  return k&&mats?.env?reflejar(m,mats.sonda,barniz,true):m
 }
 const lamina=n=>{
  const t=new T.Texture(recursos.laminas[n]);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;t.flipY=false;t.needsUpdate=true;return t
 }
 let vivo=null,mapa=null
 const material={
  pintura:()=>phong({map:lamina('casco'),specular:0x505050,shininess:130},.045,true),
  ala:()=>phong({map:lamina('ala'),specular:0x505050,shininess:130},.045,true),
  metal:()=>phong({specular:0xaaaaaa,shininess:90},.32),
  mate:()=>phong({map:lamina('cabina'),specular:0x161616,shininess:22}),
  vidrio:()=>phong({vertexColors:false,color:0x2b3f49,transparent:true,opacity:.30,depthWrite:false,specular:0xffffff,shininess:260},.20),
  luz:()=>new T.MeshBasicMaterial({vertexColors:true}),
  // El tablero se ve de frente: sin mipmaps, para no rehacerlos en cada lectura.
  tablero:()=>{
   vivo=tableroVivo();mapa=new T.CanvasTexture(vivo.lienzo);mapa.colorSpace=T.SRGBColorSpace;mapa.generateMipmaps=false;mapa.minFilter=T.LinearFilter
   return new T.MeshBasicMaterial({map:mapa,color:0xd2d2d2})
  }
 }
 material.destello=material.baliza=material.luz
 const hechos=new Map(),conMaterial=k=>{const f=material[k];if(!hechos.has(f))hechos.set(f,f());return hechos.get(f)}
 function poner({pos,nor,col,uv,indice},k,padre){
  const geo=new T.BufferGeometry(),m=conMaterial(k)
  geo.setAttribute('position',new T.BufferAttribute(pos,3));geo.setAttribute('normal',new T.BufferAttribute(nor,3))
  if(m.vertexColors)geo.setAttribute('color',new T.BufferAttribute(col,3))
  if(m.map)geo.setAttribute('uv',new T.BufferAttribute(uv,2,true))
  geo.setIndex(new T.BufferAttribute(indice,1))
  const o=new T.Mesh(geo,m);o.name=k;if(k==='vidrio')o.renderOrder=11;o.receiveShadow=!!m.isMeshPhongMaterial;padre.add(o);return o
 }
 // Hélice: palas, cono y el disco borroso que las reemplaza al acelerar.
 const helice=new T.Group(),palas=new T.Group();helice.add(palas);g.add(helice)
 const discoMapa=(()=>{
  const n=256,q=document.createElement('canvas');q.width=q.height=n
  const c=q.getContext('2d'),h=n/2,s=c.createRadialGradient(h,h,n*.08,h,h,h-1)
  for(const [a,b] of [[0,'30,32,36,.55'],[.5,'34,36,40,.24'],[.88,'40,42,46,.17'],[.9,'240,180,20,.13'],[.985,'240,180,20,.10'],[1,'240,180,20,0']])s.addColorStop(a,'rgba('+b+')')
  c.fillStyle=s;c.beginPath();c.arc(h,h,h-1,0,7);c.fill()
  // Sectores más densos: el parpadeo de las palas.
  c.globalCompositeOperation='destination-out'
  for(let k=0;k<64;k++){const a=k/64*2*PI;c.fillStyle='rgba(0,0,0,'+(.42*abs(sin(a))).toFixed(3)+')';c.beginPath();c.moveTo(h,h);c.arc(h,h,h,a,a+2*PI/64+.01);c.fill()}
  const t=new T.CanvasTexture(q);t.colorSpace=T.SRGBColorSpace;return t
 })()
 const discoMat=new T.MeshBasicMaterial({map:discoMapa,transparent:true,opacity:0,depthWrite:false,side:T.DoubleSide})
 const disco=new T.Mesh(new T.CircleGeometry(.96,48),discoMat);disco.renderOrder=12;disco.visible=false;helice.add(disco)
 helice.position.set(0,1.16,-2.735)

 // Mientras llega el modelo, un cuerpo sencillo da la figura y la sombra.
 const silueta=new T.Mesh(cuerpoSencillo(T),new T.MeshPhongMaterial({color:0xd9dcd9}))
 silueta.matrixWorld=g.matrixWorld
 let provisional=null
 const nodo={},eje={},luces={}
 let brazos=null
 function montar(){
  const {nodos,lejos:mallasLejos,silueta:s,piloto:medidas}=recursos.malla
  for(const n in nodos){
   const q=nodos[n],o=nodo[n]=new T.Group();o.name=n
   if(q.pivote)o.position.fromArray(q.pivote)
   if(q.eje)eje[n]=new T.Vector3().fromArray(q.eje).normalize()
   const suelto=/^(piloto|brazo|antebrazo|manos)/.test(n)
   if(n==='palas'||n==='cono'){o.position.z-=helice.position.z;o.position.y=0;(n==='palas'?palas:helice).add(o)}
   else (q.padre?nodo[q.padre]:suelto?piloto:cerca).add(o)
   for(const k in q.mallas){
    const m=poner(q.mallas[k],k,o)
    // Las luces se ven igual de lejos.
    if(['luz','destello','baliza'].includes(k)){g.add(m);luces[k]=m}
   }
  }
  // Los dos niveles comparten materiales: al llegar no se compila ninguno pesado.
  for(const k in mallasLejos)poner(mallasLejos[k],k,lejos)
  silueta.geometry.dispose()
  silueta.geometry=new T.BufferGeometry();silueta.geometry.setAttribute('position',new T.BufferAttribute(s.pos,3));silueta.geometry.setAttribute('normal',new T.BufferAttribute(s.nor,3));silueta.geometry.setIndex(new T.BufferAttribute(s.indice,1))
  if(provisional){g.remove(provisional);provisional=null}
  for(const n of ['gas','brujula','yugoI','yugoD','pedalI','pedalD'])nodo[n].userData.reposo=nodo[n].position.clone()
  brazos=[['I',-1],['D',1]].map(([n,l])=>({l,arriba:nodo['brazo'+n],abajo:nodo['antebrazo'+n],hombro:new T.Vector3(medidas.x+l*medidas.hombro[0],medidas.hombro[1],medidas.hombro[2]),
   muneca:new T.Vector3(l*medidas.muneca[0],medidas.muneca[1],medidas.muneca[2]),polo:new T.Vector3(l*medidas.polo[0],medidas.polo[1],medidas.polo[2])}))
  Object.assign(brazos,{a:medidas.brazo,b:medidas.antebrazo})
  vivo.pintar({vel:0,alt:8366,suelo:0,vario:0,rumbo:0,cabeceo:0,alabeo:0,gas:0});mapa.needsUpdate=true
 }
 if(recursos)montar()
 else{
  provisional=new T.Mesh(silueta.geometry,silueta.material);g.add(provisional)
  let faltan=6
  const otra=()=>{const t=setTimeout(()=>(recursos?Promise.resolve():pedir()).then(montar).catch(()=>{if(--faltan)otra()}),5000);t.unref?.()}
  otra()
 }
 // Codo de dos tramos: del hombro fijo a la muñeca, que sigue al mando.
 const u=new T.Vector3(),v=new T.Vector3(),w=new T.Vector3(),codo=new T.Vector3(),meta=new T.Vector3(),base=new T.Matrix4(),Z=new T.Vector3(0,0,1)
 const tramo=(o,desde,hasta)=>{u.subVectors(hasta,desde).normalize();v.crossVectors(u,Z).normalize();w.crossVectors(v,u);o.position.copy(desde);o.quaternion.setFromRotationMatrix(base.makeBasis(v,u,w))}
 function acomodarBrazos(){
  const {a,b}=brazos
  for(const q of brazos){
   meta.copy(q.muneca).applyQuaternion(nodo.manos.quaternion).add(nodo.manos.position)
   u.subVectors(meta,q.hombro);const l=min(u.length(),(a+b)*.999),k=(a*a-b*b+l*l)/(2*l)
   u.normalize();v.copy(q.polo).addScaledVector(u,-q.polo.dot(u)).normalize()
   codo.copy(q.hombro).addScaledVector(u,k).addScaledVector(v,sqrt(max(0,a*a-k*k)))
   tramo(q.arriba,q.hombro,codo);tramo(q.abajo,codo,meta)
   // Con el mando a fondo faltan un par de centímetros: los da el antebrazo.
   q.abajo.scale.y=max(1,codo.distanceTo(meta)/b)
  }
 }
 let giro=0,reloj=0,rodado=0
 const s={al:0,el:0,ti:0},girar=(n,a)=>nodo[n].quaternion.setFromAxisAngle(eje[n],a)
 // mandos en -1..1; vueltas en rad/s; v sobre el suelo, sólo rodando.
 function animar(dt,mandos,vueltas,v,enTierra){
  const k=1-Math.exp(-dt*9)
  s.al+=(mandos.alabeo-s.al)*k;s.el+=(mandos.cabeceo-s.el)*k;s.ti+=(mandos.timon-s.ti)*k
  // Vista desde la silla, la hélice gira hacia la derecha.
  giro=(giro+vueltas*dt)%(2*PI);helice.rotation.z=-giro
  const borroso=paso(14,60,vueltas)
  discoMat.opacity=borroso;disco.visible=borroso>.01;palas.visible=borroso<.98
  if(enTierra)rodado+=v*dt
  reloj=(reloj+dt)%1.3
  if(!brazos)return
  // Mando a la derecha: sube el alerón derecho y baja el izquierdo.
  girar('aleronI',.32*s.al);girar('aleronD',-.32*s.al);girar('elevador',-.40*s.el);girar('timon',.42*s.ti)
  girar('nariz',enTierra?-.40*s.ti:0);girar('ruedas',-rodado/.20);girar('ruedaN',-rodado/.175)
  // Tirar del yugo lo acerca al piloto; las manos van con él.
  for(const n of ['yugoI','yugoD']){nodo[n].rotation.z=-s.al;nodo[n].position.z=nodo[n].userData.reposo.z+.055*s.el}
  nodo.pedalI.position.z=.045*s.ti;nodo.pedalD.position.z=-.045*s.ti
  if(piloto.visible){nodo.manos.position.copy(nodo.yugoI.position);nodo.manos.quaternion.copy(nodo.yugoI.quaternion);acomodarBrazos()}
  luces.destello.visible=reloj<.06||reloj>.16&&reloj<.22
  luces.baliza.visible=reloj>.65&&reloj<.85
 }
 function pintarCabina(d){
  if(!brazos)return
  vivo.pintar(d);mapa.needsUpdate=true
  nodo.gas.position.copy(nodo.gas.userData.reposo).addScaledVector(eje.gas,.014-.030*d.gas)
  nodo.brujula.rotation.y=d.rumbo*PI/180
 }
 return {g,animar,piloto,pintarCabina,silueta}
}
