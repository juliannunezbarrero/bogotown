// Los ciclistas y motociclistas del tráfico son gente de verdad: adultos con su ropa, casco cerrado en moto y casco en parte de las
// bicicletas. Todos salen de una sola tabla de puntos y una lámina (calle/trafico.bin, source/personas/ciclovia.mjs trafico), como la
// gente de la ciclovía, con las poses de cicloviaPoses.js: un material y a lo sumo dos llamadas, la de cerca y la de lejos.
// El piloto simple de rides.js queda mientras esto llega, y sigue mandando en las caídas: la figura toma su lugar y su giro.
import {abrir,ANCHO,POR_FILA,COMUN,tablaPuntos,laminaGris,indiceTiras} from './cicloviaGente.js'
import {esqueleto,ciclista,motorista,tendido,tirado,agachado,caminante,alturaDePie,alturaAgachado,PASOS,HUESOS} from './cicloviaPoses.js'
import {LADEO,PEDALEO,mostrarPiloto} from './jinete.js'
const {floor,max,min,PI}=Math,VUELTA=24,ESTRENO=8,paso=t=>t*t*(3-2*t)
const CASCO=[0x1b1c20,0x1b1c20,0xeeeeea,0xb3222b,0x1f4f9c,0x7d8288,0xd8c22c],ROPA=[0x3c4e73,0x23262c,0x7b3440,0x4b4f57,0x4f6b56,0x9a9fa4]
async function descargar(){
 const r=await fetch(new URL('./calle/trafico.bin',import.meta.url),{priority:'low'})
 if(!r.ok)throw Error('trafico.bin '+r.status)
 const d=await r.arrayBuffer()
 return new Uint8Array(d)[0]===31?new Response(new Blob([d]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer():d
}
// Esto llega ya jugando: un pedazo de 2 ms por cuadro, para no quitarle ninguno.
const cuadro=()=>new Promise(r=>globalThis.requestAnimationFrame?requestAnimationFrame(()=>setTimeout(r,0)):setTimeout(r,0))
const uso=q=>q.carga?q.tipo==='bike'?'repartoBici':'reparto':q.tipo

export async function pilotosTrafico({T,scene,ligeros,telefono=false,traer=descargar}){
 const q=abrir(await traer()),raiz=new T.Group(),CUPO=ligeros.length+2
 raiz.name='Pilotos del tráfico';raiz.userData.figuraSol=raiz.userData.anticiparMateriales=true
 const puntos=await tablaPuntos(T,q,q.puestos.length/2,cuadro),luz=await laminaGris(T,q.luz,telefono,[]);await cuadro()
 const tinta=await laminaGris(T,q.tinta,telefono,[])
 // Una secuencia por persona y montura en que puede salir: andando, detenida y lo que hace al caer (CAIDA).
 const filas=[],figuras=q.figuras.map(f=>({...f,sec:{},alturas:null}));let reloj=performance.now()
 for(const f of figuras){
  const e=esqueleto(f.rep,f.agarre);f.alturas=[alturaDePie(e),alturaAgachado(e)]
  for(const l of ligeros){
   const b=l.obj.userData.montura;if(!f.usos.includes(uso(l))||b.clave in f.sec)continue
   f.sec[b.clave]=filas.length
   const poses=b.moto?[()=>motorista(e,b),()=>motorista(e,b,{quieto:true})]:Array.from({length:2*VUELTA},(_,i)=>()=>ciclista(e,b,1,i%VUELTA/VUELTA,i<VUELTA?{}:{de:'espera'}))
   for(const hacer of [...poses,()=>tendido(e,b),()=>tirado(e,b),()=>agachado(e,b),...Array.from({length:PASOS},(_,i)=>()=>caminante(e,b,i/PASOS))]){
    const m=new Float32Array(HUESOS*12);hacer().guardar(m,0);filas.push(m)
    if(performance.now()-reloj>2){await cuadro();reloj=performance.now()}
   }
  }
 }
 const alto=Math.ceil(filas.length/POR_FILA),medias=new Uint16Array(HUESOS*3*POR_FILA*alto*4)
 filas.forEach((m,i)=>{const o=(floor(i/POR_FILA)*HUESOS*3*POR_FILA+i%POR_FILA*HUESOS*3)*4;for(let k=0;k<m.length;k++)medias[o+k]=T.DataUtils.toHalfFloat(m[k])})
 const poses=new T.DataTexture(medias,HUESOS*3*POR_FILA,alto,T.RGBAFormat,T.HalfFloatType);poses.needsUpdate=true
 if(telefono)for(const t of [puntos,poses])t.onUpdate=()=>{t.onUpdate=null;t.source.data={width:t.image.width,height:t.image.height,data:null}}
 const uniformes={puntosC:{value:puntos},posesC:{value:poses},luzC:{value:luz},tintaC:{value:tinta},escalaC:{value:new T.Vector4(...q.centro,q.escala)}}
 // El segundo hueso 31 marca el casco, que lleva su propio tinte y brilla.
 const sombreado=s=>{
  Object.assign(s.uniforms,uniformes)
  s.vertexShader=COMUN(ANCHO)+`uniform vec4 escalaC;attribute vec4 gestoC,tinteC;varying vec2 uvC;flat varying vec4 telaC;
`+s.vertexShader.replace('void main() {',`void main() {
 int iC=gl_VertexID+int(gestoC.w+.5);uvec4 a=puntoC(iC,0),b=puntoC(iC,1);ivec2 fC=ivec2(gestoC.xy+.5);
 vec2 wC=vec2(float(b.w&255u),float(b.w>>8u))/255.;bool cascoC=((b.z>>5u)&31u)==31u;
 mat3x4 poseC=huesoC(float(b.z&31u),fC,gestoC.z)*(cascoC?1.:wC.x);
 if(!cascoC){
  if(wC.y>0.)poseC+=huesoC(float((b.z>>5u)&31u),fC,gestoC.z)*wC.y;
  if(wC.x+wC.y<.996)poseC+=huesoC(float((b.z>>10u)&31u),fC,gestoC.z)*(1.-wC.x-wC.y);
 }
 uvC=vec2(b.xy)/65535.;telaC=vec4(colorC(cascoC?tinteC.z:(b.z&32768u)>0u?tinteC.y:tinteC.x),cascoC?1.:0.);`)
   .replace('#include <beginnormal_vertex>','vec3 objectNormal=vec4(normalC(a.w),0.)*poseC;')
   .replace('#include <begin_vertex>','vec3 transformed=vec4(vec3(a.xyz)/65535.*escalaC.w-escalaC.xyz,1.)*poseC;')
  s.fragmentShader='uniform sampler2D luzC,tintaC;varying vec2 uvC;flat varying vec4 telaC;\n'+s.fragmentShader
   .replace('void main() {','void main() {\nvec2 mC=uvC*.5;if(texture2D(tintaC,mC+.5).r<.42)discard;')
   .replace('#include <map_fragment>',`{
 float y=texture2D(luzC,uvC).r,co=texture2D(tintaC,mC).r-.50196,cg=texture2D(tintaC,mC+vec2(.5,0.)).r-.50196,m=texture2D(tintaC,mC+vec2(0.,.5)).r;
 float t=y-cg;vec3 c=clamp(mix(vec3(t+co,y+cg,t-co),telaC.rgb*y*2.,m),0.,1.);
 diffuseColor.rgb=mix(c/12.92,pow((c+.055)/1.055,vec3(2.4)),step(.04045,c));
}`).replace('#include <roughnessmap_fragment>','float roughnessFactor=telaC.a>.5?.32:roughness;')
 }
 const material=new T.MeshStandardMaterial({roughness:.8,metalness:0}),silueta=new T.MeshDepthMaterial({side:T.DoubleSide,colorWrite:false})
 material.name='trafico-piloto'
 for(const [m,k] of [[material,''],[silueta,'-silueta']]){m.onBeforeCompile=sombreado;m.customProgramCacheKey=()=>'trafico-piloto'+k}
 const vacio=new T.BufferAttribute(new Float32Array(3),3)
 const mallas=q.largo.map((largo,i)=>{
  const g=new T.BufferGeometry();g.setIndex(indiceTiras(T,largo,q.tira));g.setAttribute('position',vacio);g.setAttribute('normal',vacio)
  for(const a of ['gestoC','tinteC'])g.setAttribute(a,new T.InstancedBufferAttribute(new Float32Array(CUPO*4),4).setUsage(T.DynamicDrawUsage))
  const o=new T.InstancedMesh(g,material,CUPO);o.name=i?'Pilotos lejos':'Pilotos cerca';o.receiveShadow=true;o.userData.silueta=silueta
  o.boundingSphere=new T.Sphere(new T.Vector3(0,1,0),500);o.frustumCulled=false;o.raycast=()=>{}
  o.instanceMatrix.setUsage(T.DynamicDrawUsage);o.count=0;o.visible=false;raiz.add(o)
  return o
 })
 // Lo de cada montura: quién va, con qué colores y en qué anda.
 const estados=new Map(),matriz=new T.Matrix4(),CERCA=(telefono?11:18)**2
 let cuadros=0,semilla=ligeros.length
 function subir(l,s){
  // Quien menos se esté viendo en ese momento, para que no se repitan.
  const lista=figuras.filter(f=>f.usos.includes(uso(l))),veces=f=>{let n=0;for(const o of estados.values())if(o!==s&&o.activo&&o.f===f)n++;return n}
  semilla=(semilla*16807+11)%2147483647
  const desde=semilla%lista.length;let mejor=null,m=Infinity
  for(let i=0;i<lista.length;i++){const f=lista[(desde+i)%lista.length],n=veces(f);if(n<m){m=n;mejor=f}}
  const de=(colores,k)=>colores[(semilla>>k)%colores.length]
  Object.assign(s,{f:mejor,activo:true,cerca:false,parado:(l.marcha||0)>.35?0:1,arriba:de(mejor.tintes?.arriba??ROPA,4),abajo:de(mejor.tintes?.abajo??ROPA,9),casco:mejor.usos[0]==='reparto'?0x1b1c20:de(CASCO,14)})
 }
 function soltar(l,s){
  s.activo=false
  if(l.horneado){l.horneado=false;mostrarPiloto(l);l.obj.userData.girarBielas?.()}
 }
 function pintar(camara,dt){
  cuadros++
  const c=camara.position,oy=c.y-1.7
  raiz.position.set(c.x,oy,c.z)
  for(const m of mallas)m.count=0
  for(const [l,s] of estados)if(s.activo&&(!l.activo||!ligeros.includes(l)))soltar(l,s)
  if(cuadros>ESTRENO)for(const l of ligeros){
   if(!l.activo)continue
   let s=estados.get(l);if(!s)estados.set(l,s={activo:false})
   if(!s.activo)subir(l,s)
   if(!s.f)continue
   const d=l.obj.userData,b=d.montura,base=s.f.sec[b.clave]
   if(!l.horneado){l.horneado=true;mostrarPiloto(l)}
   if(!l.obj.visible)continue
   const {obj}=l,dx=obj.position.x-c.x,dz=obj.position.z-c.z,d2=dx*dx+dz*dz,giro=d.wheels[0].rotation.x*PEDALEO
   s.parado=l.vuelco?0:max(0,min(1,s.parado+((l.marcha||0)>.35?-5:4)*dt))
   const k=paso(s.parado),suelto=l.vuelco?d.soltura||0:0
   if(!l.vuelco){
    // El ladeo va sobre el giro con que quedó al ubicarla, que no se repite en cada cuadro.
    if(obj.rotation.z!==l.ladeada)l.derecha=obj.rotation.z
    obj.rotation.z=l.derecha+k*LADEO[b.moto?'moto':'bici'];l.ladeada=obj.rotation.z
   }
   if(d2<900){d.girarBielas?.(giro);s.bielas=true}else if(s.bielas){d.girarBielas?.();s.bielas=false}
   s.cerca=d2<CERCA*(s.cerca?1.3:1)
   // Dos cuadros y cuánto hay del uno al otro. Al parar o caer, del más cercano a la pose nueva.
   const t=b.moto?0:(giro/(2*PI)%1+1)%1*VUELTA,i=floor(t)%VUELTA,j=(i+1)%VUELTA,n=b.moto?1:VUELTA
   let A=base+i,B=base+(b.moto?0:j),mezcla=t-floor(t)
   if(k>0||suelto>0){const cual=b.moto?0:mezcla>.5?j:i;A=base+cual;B=suelto>0?base+2*n:base+n+cual;mezcla=suelto>0?suelto:k;if(k===1&&!suelto){A=B}}
   // Fuera de la montura manda rodantes.js: qué pose y cuánto de la siguiente. −1 es sentado.
   const g=l.vuelco?.gesto
   if(g){const de=x=>x<0?base+(b.moto?0:i):base+2*n+x;A=de(g.de);B=de(g.a);mezcla=g.k;l.vuelco.alturas=s.f.alturas}
   obj.updateMatrix();matriz.copy(obj.matrix)
   if(l.vuelco){d.rider.updateMatrix();matriz.multiply(d.rider.matrix)}
   const e=matriz.elements;e[12]-=c.x;e[13]-=oy;e[14]-=c.z
   const o=mallas[s.cerca?0:1],h=o.count++,{gestoC,tinteC}=o.geometry.attributes
   o.setMatrixAt(h,matriz);gestoC.setXYZW(h,A,B,mezcla,s.f.base[s.cerca?0:1]);tinteC.setXYZW(h,s.arriba,s.abajo,s.casco,0)
  }
  // Va con la cámara: la sombra del sol, que se dibuja antes, necesita ya su lugar de este cuadro.
  raiz.updateMatrixWorld(true)
  for(const m of mallas){
   m.visible=m.count>0;if(!m.count)continue
   m.instanceMatrix.needsUpdate=m.geometry.attributes.gestoC.needsUpdate=m.geometry.attributes.tinteC.needsUpdate=true
  }
 }
 // Entra completa a la escena: así prepararProgramas.js compila su material antes de que se vea.
 scene.add(raiz)
 return {raiz,mallas,figuras,filas,estados,pintar}
}
