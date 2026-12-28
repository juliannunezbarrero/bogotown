// Lo que se mueve en La Clave: losas de luz, bola de espejos, haces y la gente
// que baila. Todo marca el pulso de la canción (musicaSalsoteca.js).
import {bailarin,ESTILOS} from './baile.js'
import {reposo} from './personajes.js'
import {PISTA} from './interiorSalsoteca.js'
import {mobile} from './telefono.js'
const {sin,cos,abs,floor,min,max,hypot,PI}=Math
const BOLA=[6,2.95,5.5],SEPARACION=.7
const ROSA=[1,.1,.38],AMBAR=[1,.52,.08],CIAN=[.06,.62,1],MORADO=[.42,.12,1]
const PALETAS={salsa:[ROSA,AMBAR,MORADO,CIAN],cumbia:[AMBAR,[.1,.85,.4],ROSA,AMBAR]}
// Quién baila, dónde y hacia dónde mira quien lleva. Cada persona descargada se
// repite con otra pareja, así seis modelos llenan la pista (tres en celular).
const PAREJAS=[
 {u:4.45,v:4.05,a:.5,lleva:'hombre17',sigue:'mujer07',fase:0},
 {u:4.45,v:7,a:2.3,lleva:'hombre07',sigue:'mujer14',fase:8},
 {u:7.75,v:3.95,a:-.7,lleva:'oficina06',sigue:'mujer05',fase:16},
 {u:7.85,v:7.15,a:3.9,lleva:'hombre17',sigue:'mujer14',fase:24}
]
const parejas=mobile?PAREJAS.slice(0,2).map(q=>({...q,lleva:'hombre17'})):PAREJAS
// Quietos: el DJ y quienes conversan en la barra. a: rumbo, 0 mira a +v.
const PUBLICO=mobile?[]:[{u:4.75,v:2.35,a:1.2,persona:'mujer05'},{u:7.95,v:2.55,a:-2.4,persona:'oficina06'}]
const PAREJA={persona:'mujer07',u:9.2,v:4.1,a:-1.3} // baila con el jugador; mientras, espera al borde de la pista
export const OBSTACULOS=[...parejas.map(q=>[q.u-.5,q.v-.5,q.u+.5,q.v+.5,1.7]),...PUBLICO.map(q=>[q.u-.2,q.v-.2,q.u+.2,q.v+.2,1.7])]

export function pista({T,g,scene}){
 const grupo=new T.Group();g.add(grupo)
 const color=new T.Color(),m=new T.Matrix4(),q=new T.Quaternion(),pos=new T.Vector3(),esc=new T.Vector3(),frente=new T.Vector3(0,0,1),n=new T.Vector3()
 const N=PISTA.losas,paso=(PISTA.u1-PISTA.u0)/N
 // --- Losas ---
 const plano=new T.PlaneGeometry(1,1),losas=new T.InstancedMesh(plano,new T.MeshBasicMaterial(),N*N)
 q.setFromAxisAngle(new T.Vector3(1,0,0),-PI/2);esc.set(paso-.035,paso-.035,1)
 for(let i=0;i<N*N;i++){losas.setMatrixAt(i,m.compose(pos.set(PISTA.u0+(i%N+.5)*paso,.003,PISTA.v0+(floor(i/N)+.5)*paso),q,esc));losas.setColorAt(i,color.setRGB(.1,.05,.1))}
 losas.frustumCulled=false;grupo.add(losas)
 // --- Bola de espejos: caras planas con brillos distintos, que titilan al girar ---
 const esfera=new T.SphereGeometry(.3,20,14).toNonIndexed(),tonos=new Float32Array(esfera.attributes.position.count*3)
 for(let i=0;i<tonos.length;i+=18){const k=.12+1.5*((sin(i*12.9898)*43758.5453%1+1)%1)**3;for(let j=0;j<18&&i+j<tonos.length;j+=3){tonos[i+j]=k;tonos[i+j+1]=k*.92;tonos[i+j+2]=k*1.05}}
 esfera.setAttribute('color',new T.BufferAttribute(tonos,3))
 const bola=new T.Mesh(esfera,new T.MeshBasicMaterial({vertexColors:true}));bola.position.set(...BOLA);grupo.add(bola)
 const cable=new T.Mesh(new T.CylinderGeometry(.012,.012,.36,5),new T.MeshBasicMaterial({color:0x222226}));cable.position.set(BOLA[0],3.42,BOLA[2]);grupo.add(cable)
 // --- Puntos de luz: rayos de la bola hasta los muros, el piso y el techo ---
 const suma={transparent:true,depthWrite:false,blending:T.AdditiveBlending,fog:false},PUNTOS=mobile?48:110
 const puntos=new T.InstancedMesh(new T.CircleGeometry(.07,10),new T.MeshBasicMaterial({...suma,color:0xffffff}),PUNTOS),rayos=[]
 for(let i=0;i<PUNTOS;i++){const y=.75-1.6*(i+.5)/PUNTOS,r=Math.sqrt(1-min(.99,y*y)),a=i*2.39996;rayos.push([r*cos(a),y,r*sin(a)]);puntos.setColorAt(i,color.setRGB(...[ROSA,CIAN,AMBAR,[.8,.8,.9]][i%4]).multiplyScalar(.5))}
 puntos.frustumCulled=false;puntos.renderOrder=2;grupo.add(puntos)
 const CAJA=[11.94,3.57,10.34]
 function girarPuntos(a){
  const s=sin(a),c=cos(a)
  for(let i=0;i<PUNTOS;i++){
   const r=rayos[i],x=r[0]*c-r[2]*s,z=r[0]*s+r[2]*c,d=[x,r[1],z];let t=Infinity,eje=0
   for(let e=0;e<3;e++){const f=((d[e]>0?CAJA[e]:.02)-BOLA[e])/(d[e]||1e-6);if(f>0&&f<t){t=f;eje=e}}
   pos.set(BOLA[0]+x*t,BOLA[1]+r[1]*t,BOLA[2]+z*t)
   n.set(0,0,0).setComponent(eje,d[eje]>0?-1:1)
   const k=.6+t*.13;puntos.setMatrixAt(i,m.compose(pos,q.setFromUnitVectors(frente,n),esc.set(k,k,1)))
  }
  puntos.instanceMatrix.needsUpdate=true
 }
 // --- Haces: conos que se apagan hacia el piso ---
 const cono=new T.CylinderGeometry(.05,.6,3.3,24,5,true).translate(0,-1.65,0),brillo=new Float32Array(cono.attributes.position.count*3)
 for(let i=0;i<brillo.length;i+=3)brillo.fill(.2*(1+cono.attributes.position.getY(i/3)/3.3)**1.6,i,i+3)
 cono.setAttribute('color',new T.BufferAttribute(brillo,3))
 // De canto se ve menos luz: así no parecen de cartulina.
 const bordes=s=>{
  s.vertexShader='varying float vCanto;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\n vCanto=abs(dot(normalize(normalMatrix*normal),normalize(mvPosition.xyz)));')
  s.fragmentShader='varying float vCanto;\n'+s.fragmentShader.replace('#include <opaque_fragment>','outgoingLight*=vCanto*vCanto;\n#include <opaque_fragment>')
 }
 const haces=[[3,3.5],[9,3.5],[3,7.5],[9,7.5]].map(([u,v],i)=>{const o=new T.Mesh(cono,new T.MeshBasicMaterial({...suma,vertexColors:true,side:T.DoubleSide}));o.material.onBeforeCompile=bordes;o.position.set(u,3.15,v);o.renderOrder=4;o.userData.i=i;grupo.add(o);return o})
 // La gente no recibe las lámparas del local, que van en los vértices: se le
 // cambia la luz del cielo por la de la pista mientras se está adentro.
 const cielo=scene.children.find(o=>o.isHemisphereLight),luz={intensidad:0,c:new T.Color(),s:new T.Color(),puesta:NaN}
 function alumbrar(p,golpe){
  if(!cielo)return
  if(cielo.intensity!==luz.puesta){luz.intensidad=cielo.intensity;luz.c.copy(cielo.color);luz.s.copy(cielo.groundColor)}
  const [a,b]=[p[0],p[2]];luz.puesta=cielo.intensity=1.15+.25*golpe
  cielo.color.setRGB(.95,.62+.1*golpe,.6);cielo.groundColor.setRGB(.2+.5*a[0],.12+.4*b[1],.25+.5*b[2])
 }
 function apagar(){if(cielo&&cielo.intensity===luz.puesta){cielo.intensity=luz.intensidad;cielo.color.copy(luz.c);cielo.groundColor.copy(luz.s)}luz.puesta=NaN}

 // --- La gente ---
 const gente=[];let carga=null,compañera=null,tiempo=0
 async function sumar(clave,u,v,a){
  const {modeloPersona}=await import('./modelosPersonas.js'),modelo=await modeloPersona(clave)
  const raiz=new T.Group(),c=modelo.clone(modelo.scene),bola=new T.Sphere(new T.Vector3(0,1,0),1.4)
  c.traverse(o=>{if(o.isMesh){o.castShadow=false;if(o.isSkinnedMesh)o.boundingSphere=bola}})
  raiz.add(c);raiz.position.set(u,0,v);raiz.rotation.y=a;grupo.add(raiz)
  return {raiz,c,modelo,baila:bailarin(T,c)}
 }
 function quieto(f,semilla){
  let s=semilla;const r=()=>(s=s*16807%2147483647)/2147483647,mix=new T.AnimationMixer(f.c),clip=f.modelo.animations.find(a=>a.name==='Idle')
  if(clip)mix.clipAction(clip).play()
  f.vida=reposo(T,f.raiz,f.c,mix,r)
 }
 function cargar(){
  return carga??=(async()=>{
   const listo=(que,f)=>que.then(f).catch(e=>console.warn('Gente de la salsoteca',e))
   await Promise.all([
    listo(sumar(mobile?'hombre17':'hombre07',.5,5.3,PI/2),f=>gente.push({tipo:'dj',f})),
    listo(sumar(PAREJA.persona,PAREJA.u,PAREJA.v,PAREJA.a),f=>{quieto(f,77);compañera=f}),
    ...parejas.map(q=>listo(Promise.all([sumar(q.lleva,q.u,q.v,q.a),sumar(q.sigue,q.u,q.v,q.a+PI)]),([a,b])=>gente.push({tipo:'pareja',q,a,b}))),
    ...PUBLICO.map((q,i)=>listo(sumar(q.persona,q.u,q.v,q.a),f=>{quieto(f,i*991+13);gente.push({tipo:'publico',f})}))
   ])
  })()
 }
 // Un punto de la pareja (x,z desde el centro, en los ejes de quien lleva) para
 // una figura puesta en z y girada: donde debe quedar su mano.
 function mano(l,x,y,z,zf,giro){const dz=z-zf,c=cos(giro),s=sin(giro);l.meta.set(x*c-dz*s,y,x*s+dz*c)}
 // Pareja tomada de las manos, con una vuelta de quien sigue cada cuatro pasos.
 function pareja(a,b,pulso,estilo,energia,vuelta){
  const D=SEPARACION/2,{ciclo}=ESTILOS[estilo],s=vuelta<0?0:min(1,max(0,vuelta)),sube=sin(PI*s),giro=PI+2*PI*(s*s*(3-2*s)),m=.03*sin(PI*pulso),z=a.avance
  mano(a.brazos[0],.3-.24*sube,1.13+.8*sube+m,z,-D,0);mano(b.brazos[1],.3-.24*sube,1.13+.8*sube+m,z,D,giro)
  if(sube>.02){a.brazos[1].meta.set(-.27,1.05,.24);b.brazos[0].meta.set(.25,1.05,.22)}
  else{mano(a.brazos[1],-.3,1.13-m,z,-D,0);mano(b.brazos[0],-.3,1.13-m,z,D,giro)}
  a.posar(pulso,estilo,energia);b.posar(pulso+ciclo/2,estilo,energia)
  return giro
 }
 const colocar=(f,u,v,a,z,giro)=>{f.raiz.position.set(u+z*sin(a),0,v+z*cos(a));f.raiz.rotation.y=a+giro}

 return {
  grupo,cargar,apagar,
  // Esqueleto del jugador, para ponerlo a bailar.
  cuerpo(figura){const b=bailarin(T,figura);return b&&Object.assign(b,{figura})},
  get lista(){return gente.length},
  // dueto: null, o {baila,u,v,energia,vuelta} mientras el jugador baila.
  actualizar(dt,pulso,estilo,dueto=null,animo=0){
   tiempo+=dt
   const paleta=PALETAS[estilo],f=pulso%1,golpe=Math.exp(-4*f),compas=floor(pulso/4),dibujo=floor(pulso/16)%4,k=estilo==='salsa'?floor(pulso/2):floor(pulso)
   for(let i=0;i<N*N;i++){
    const x=i%N,y=floor(i/N),d=max(abs(x-3.5),abs(y-3.5))
    const c=dibujo===0?(x+y+k)%2:dibujo===1?floor(d-k)&3:dibujo===2?(x+k)&3:(x*3+y*5+k*7)%4
    const p=paleta[(c+compas)&3],n=(c&1?.16:.62)*(.55+.6*golpe)+.35*animo*golpe
    losas.setColorAt(i,color.setRGB(p[0]*n,p[1]*n,p[2]*n))
   }
   losas.instanceColor.needsUpdate=true
   bola.rotation.y=tiempo*.5;girarPuntos(tiempo*.22)
   for(const o of haces){const i=o.userData.i,p=paleta[(i+compas)&3];o.rotation.set((i<2?-1:1)*(.38+.26*sin(tiempo*.9+i*1.7)),0,(i%2?-1:1)*(.45+.3*sin(tiempo*.7+i*2.1)));o.material.color.setRGB(...p).multiplyScalar(.5+.5*golpe)}
   alumbrar(paleta,golpe)
   for(const o of gente){
    if(o.tipo==='publico')o.f.vida(dt,tiempo,null,null)
    else if(o.tipo==='dj'){
     const b=o.f.baila;if(!b)continue
     b.brazos[0].meta.set(.5,1.17+.02*golpe,.42);b.brazos[1].meta.set(-.42+.05*sin(pulso*PI/2),1.16,.44)
     if(animo>.6)b.brazos[0].meta.set(.3,1.95+.08*golpe,.15)
     b.posar(pulso,estilo,.35,.09)
    }else{
     const {q,a,b}=o;if(!a.baila||!b.baila)continue
     const largo=ESTILOS[estilo].ciclo*4,v=((pulso+q.fase)%largo-largo+ESTILOS[estilo].ciclo)/(ESTILOS[estilo].ciclo-1)
     const giro=pareja(a.baila,b.baila,pulso,estilo,1,v),r=q.a+.25*sin(pulso*PI/32+q.fase)
     colocar(a,q.u,q.v,r,-SEPARACION/2,0);colocar(b,q.u,q.v,r,SEPARACION/2,giro)
    }
   }
   if(!compañera)return
   if(dueto&&compañera.baila){
    const giro=pareja(dueto.baila,compañera.baila,pulso,estilo,dueto.energia,dueto.vuelta)
    colocar(compañera,dueto.u,dueto.v,0,SEPARACION,giro)
   }else{compañera.raiz.position.set(PAREJA.u,0,PAREJA.v);if(abs(compañera.raiz.rotation.y-PAREJA.a)>2)compañera.raiz.rotation.y=PAREJA.a;compañera.vida?.(dt,tiempo,null,null)}
  }
 }
}
