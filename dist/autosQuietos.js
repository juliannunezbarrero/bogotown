// Carros quietos de los parqueaderos: un dibujo por modelo y sector, con la malla
// lejana de autosReales.js. De cerca los releva un carro de verdad (parqueados.js),
// por eso cada instancia queda vinculada a su cupo.
import {autoReal,medioAuto,teñir,tintaInstancia,separarTinta} from './autosReales.js'
import {offsetPuente} from './viaductos.js'
import {vincular} from './cupos.js'
// Sólo se empaquetan los tres acabados de la malla lejana. La malla de tráfico
// permanece intacta.
let plano
const compactos=new WeakMap()
// La malla empacada trae al final de su índice otro juego de unos 280 triángulos sobre los mismos vértices. Cada
// dibujo escoge su tramo, sin otra malla ni otra llamada. MEDIO: metros desde los que el cambio
// ya no se distingue con la lente normal (visto a 2560 de ancho); al apuntar con zoom se corre en proporción.
const MEDIO=110,HOLGURA=1.06,LENTE=1.402
function nivelar(malla,poses){
 const {cerca,medio}=malla.geometry.userData.niveles,rango=malla.geometry.drawRange
 const xz=new Float32Array(poses.flatMap(p=>[p[0],p[1]])),alto=poses[0][3]
 let lejos=null
 function escoger(camara){
  const e=camara.matrixWorld.elements,x=e[12],y=e[13]-alto,z=e[14]
  let d2=Infinity
  for(let i=0;i<xz.length;i+=2)d2=Math.min(d2,(xz[i]-x)**2+(xz[i+1]-z)**2)
  const limite=MEDIO*Math.max(1,camara.projectionMatrix.elements[5]/LENTE)
  // La holgura evita que alterne al ir y venir sobre el límite.
  lejos=d2+y*y>(limite*(lejos===null?1:lejos?1/HOLGURA:HOLGURA))**2
  rango.start=lejos?cerca:0;rango.count=lejos?medio:cerca
 }
 malla.onBeforeRender=(_r,_e,camara)=>escoger(camara)
 malla.onBeforeShadow=(_r,_o,camara)=>escoger(camara)
}
export function compacto(T,partes,medio){
 const {chapa,moldura,luna}=partes
 if(!chapa||!moldura||!luna||Object.keys(partes).length!==3)return null
 if(compactos.has(chapa))return compactos.get(chapa)
 const lista=[chapa,moldura,luna]
 if(!lista.every(g=>g.index&&g.attributes.color?.itemSize===3&&g.attributes.normal))return null
 const propios=lista.reduce((n,g)=>n+g.attributes.position.count,0)
 if(medio?.vertices!==propios)medio=null
 const total=propios+(medio?medio.puntos.length/3:0)
 if(total>65535)return null
 const geo=new T.BufferGeometry(),cerca=lista.reduce((n,g)=>n+g.index.count,0)
 const indices=new Uint16Array(cerca+(medio?.indices.length??0))
 const acabado=new Uint8Array(total),tinte=new T.Color(0xb1c0c7)
 for(const a of ['position','normal','color'])geo.setAttribute(a,new T.BufferAttribute(new Float32Array(total*3),3))
 let base=0,k=0
 for(const [tipo,g] of lista.entries()){
  const fin=base+g.attributes.position.count
  for(const a of ['position','normal','color']){
   const destino=geo.attributes[a],origen=g.attributes[a]
   if(origen.array instanceof Float32Array&&!origen.isInterleavedBufferAttribute)destino.array.set(origen.array,base*3)
   else for(let i=base;i<fin;i++)destino.copyAt(i,origen,i-base)
  }
  if(tipo===2){
   const c=geo.attributes.color
   for(let i=base;i<fin;i++)c.setXYZ(i,c.getX(i)*tinte.r,c.getY(i)*tinte.g,c.getZ(i)*tinte.b)
  }
  acabado.fill(tipo,base,fin)
  for(const i of g.index.array)indices[k++]=base+i
  base=fin
 }
 if(medio){
  // El núcleo oscuro que sólo usa el nivel medio, para que no se vea el fondo entre las láminas.
  for(let i=propios,j=0;i<total;i++,j+=3){
   geo.attributes.position.setXYZ(i,medio.puntos[j]/1000,medio.puntos[j+1]/1000,medio.puntos[j+2]/1000)
   geo.attributes.normal.setXYZ(i,0,1,0);geo.attributes.color.setXYZ(i,.012,.012,.012)
  }
  acabado.fill(2,propios)
  indices.set(medio.indices,cerca)
  geo.userData.niveles={cerca,medio:medio.indices.length}
 }
 geo.setIndex(new T.BufferAttribute(indices,1));geo.setDrawRange(0,cerca)
 geo.setAttribute('acabadoDorado',new T.BufferAttribute(acabado,1))
 compactos.set(chapa,geo)
 return geo
}
function materialCompacto(T){
 // A dos caras, como en cars.js: algunas mallas lejanas traen las ruedas y los bajos
 // con el orden invertido y el carro parecía flotar.
 const m=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide})
 m.onBeforeCompile=shader=>{
  const enlace='varying vec2 vAcabadoDorado;\n'
  shader.vertexShader=separarTinta+'attribute float acabadoDorado;\n'+enlace+shader.vertexShader.replace('#include <color_vertex>',`
   #include <color_vertex>
   ${tintaInstancia}
   if(acabadoDorado>.5)vColor.xyz=color.xyz;
   vAcabadoDorado=acabadoDorado<.5?vec2(.32,.30):acabadoDorado<1.5?vec2(.83,0.):vec2(.23,.44);`)
  shader.fragmentShader=enlace+shader.fragmentShader
   .replace('#include <roughnessmap_fragment>','float roughnessFactor=vAcabadoDorado.x;')
   .replace('#include <metalnessmap_fragment>','float metalnessFactor=vAcabadoDorado.y;')
 }
 return m
}
// autos: [x,z,rumbo,cota,modelo,color,nivel,cupo]. respaldo dibuja el volumen propio
// cuando no hay malla del catálogo.
export function* instanciarAutos(b,T,mats,altura,autos,n,respaldo,nombre='El Dorado'){
 const grupos=new Map()
 for(const auto of autos){
  const [x,z,a,y,clave,c,nivel,cupo]=auto
  const base=y+(nivel?offsetPuente(x,z,a,nivel):0)
  if(!b.g||!autoReal(clave,false)){
   respaldo?.(b,auto,base,altura)
   yield
   continue
  }
  const cerca=n===2&&nivel>0&&!!autoReal(clave,true)
  const id=clave+(cerca?' cerca':'')
  if(!grupos.has(id))grupos.set(id,{clave,cerca,poses:[]})
  grupos.get(id).poses.push([x,z,a,altura(x,z)+base,c,cupo])
 }
 if(!grupos.size)return
 mats.autosDorado??={
  chapa:new T.MeshStandardMaterial({vertexColors:true,roughness:.32,metalness:.30}),
  moldura:new T.MeshStandardMaterial({vertexColors:true,roughness:.83}),
  rin:new T.MeshStandardMaterial({vertexColors:true,roughness:.79}),
  faro:new T.MeshStandardMaterial({vertexColors:true,roughness:.25}),
  luna:new T.MeshStandardMaterial({vertexColors:true,color:0xb1c0c7,roughness:.23,metalness:.44})
 }
 // Mancha de contacto, un solo dibujo para todo el sector: el carro que lo releva
 // también la trae.
 mats.autosDorado.sombra??=new T.MeshBasicMaterial({color:0x000000,transparent:true,opacity:.46,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4})
 plano??=new T.PlaneGeometry(1,1).rotateX(-Math.PI/2)
 const total=[...grupos.values()].reduce((n,g)=>n+g.poses.length,0)
 const manchas=new T.InstancedMesh(plano,mats.autosDorado.sombra,total),medida=new T.Vector3()
 manchas.userData.geometriaCompartida=true;manchas.name=nombre+' · sombra';manchas.renderOrder=1
 let mancha=0
 const matriz=new T.Matrix4(),color=new T.Color()
 for(const {clave,cerca,poses} of grupos.values()){
  const partes=autoReal(clave,cerca).partes
  const unido=!cerca&&compacto(T,partes,medioAuto(clave))
  if(unido)mats.autosDorado.compacto??=materialCompacto(T)
  for(const [parte,geometría] of Object.entries(unido?{compacto:unido}:partes)){
   const material=mats.autosDorado[parte]
   if(!material)continue
   // Cada sector es dueño de las matrices, el tráfico conserva su malla.
   const malla=new T.InstancedMesh(geometría,material,poses.length)
   malla.userData.geometriaCompartida=true
   malla.name=nombre+' · '+clave+' · '+parte
   for(const [i,[x,z,a,y,c,cupo]] of poses.entries()){
    malla.setMatrixAt(i,matriz.makeRotationY(-a).setPosition(x,y,z))
    if(cupo)vincular(cupo,malla,i,matriz)
    if(parte==='chapa'||parte==='compacto'){
     const {ancho,largo,centroZ=0}=autoReal(clave,false)
     matriz.makeRotationY(-a).setPosition(x+centroZ*-Math.sin(a),y+.012,z+centroZ*Math.cos(a)).scale(medida.set(ancho*1.02,1,largo*.98))
     manchas.setMatrixAt(mancha,matriz)
     if(cupo)vincular(cupo,manchas,mancha,matriz)
     mancha++
    }
    if(parte==='chapa'||parte==='compacto')malla.setColorAt(i,teñir(color,c))
   }
   if(geometría.userData.niveles)nivelar(malla,poses)
   b.g.add(malla)
  }
  yield
 }
 b.g.add(manchas)
}
