import {efectosVista} from './preferenciasVista.js'
// El rig local de calle/*.bin mira hacia +Z. Su brazo derecho queda en -X.
// El único cambio de referencia se hace en la raíz.
import {modeloPersona,escenaEditable,realistas} from './modelosPersonas.js'
import {mergeGeometries} from './BufferGeometryUtils.js'
import {crearCarrera,apoyoSuela} from './carrera.js'
import {ARMAS} from './arsenal.js'
import {armaReal} from './armasReales.js'
import {jinete,LADEO,PEDALEO} from './jinete.js'

const {sin,cos,PI,min,max,abs,exp,hypot,atan2,acos}=Math
const paso=t=>t<=0?0:t>=1?1:t*t*(3-2*t)
const mezcla=(a,b,t)=>a+(b-a)*t
const pulso=(t,a,b,c,d)=>paso((t-a)/(b-a))*(1-paso((t-c)/(d-c)))

// Persona realista del jugador (archivo de calle/). Con ?personas=viejas
// (lista de realistas vacía) todos vuelven al muñeco casual-man.
export const PERSONA='hombre20'
const claveDe=clave=>realistas.length?clave??PERSONA:0

// Medidas de casual-man, calibradas a mano antes de las personas realistas:
// pivotes del pie al caminar, centro de la huella y esfera envolvente.
const medidasViejas={talon:-.08076,punta:.20292,pasoTalon:-.078,pasoPunta:.2,huellaX:.106,huellaZ:.032,centro:.96,radio:1.35,ojos:.0753,coronilla:.206}

const plantillas=new WeakMap()
function cargar(T,clave){
 if(!plantillas.has(T))plantillas.set(T,new Map())
 const lista=plantillas.get(T)
 if(!lista.has(clave)){
  const carga=modeloPersona(clave).catch(e=>{
   // Una clave que no existe no deja al personaje sin cuerpo.
   if(clave===0)throw e
   console.warn('Persona',clave,e)
   return modeloPersona(0)
  }).then(modelo=>{
   const realista=!!modelo.asset?.extras?.realista
   // La realista trae piel, cara y ropa horneadas: sin recoloreo.
   // Su geometría se copia porque los puños le agregan morph targets.
   const scene=escenaEditable(modelo,!realista)
   const medidas=medir(T,scene,modelo.asset?.extras)
   if(realista)medidas.puño=puñosRealistas(T,scene)
   else{
    vestir(T,scene)
    puños(T,scene)
   }
   scene.traverse(m=>{
    if(!m.isSkinnedMesh)return
    if(realista&&m.material.isMeshStandardMaterial){
     // Usar las influencias del esqueleto como máscara, sin teñir la ropa.
     const piel=new Float32Array(m.geometry.attributes.position.count)
     for(const nombre of ['Head','Neck','Hand_L','Hand_R']){
      const hueso=scene.getObjectByName(nombre)
      if(hueso)for(const i of verticesDe(m,hueso,.3))piel[i]=1
     }
     m.geometry.setAttribute('piel',new T.BufferAttribute(piel,1))
     m.material=m.material.clone()
     m.material.onBeforeCompile=s=>{
      s.uniforms.dispersarPiel=efectosVista.suave
      s.uniforms.luzPerfil=efectosVista.perfil
      s.vertexShader='attribute float piel; varying float zonaPiel;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n zonaPiel=piel;')
      s.fragmentShader='uniform float dispersarPiel,luzPerfil; varying float zonaPiel;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
       #if NUM_DIR_LIGHTS > 0
        float bordePiel=1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.);
        float trasluz=smoothstep(-.25,.84,-dot(normal,directionalLights[0].direction));
        float calidez=smoothstep(.0,.06,diffuseColor.r-diffuseColor.b);
        outgoingLight+=diffuseColor.rgb*vec3(1.,.43,.26)*directionalLights[0].color*
         (.094*trasluz*bordePiel*calidez*zonaPiel*dispersarPiel);
        // Contraluz de tela y cabello, según la dirección real del sol.
        float perfil=pow(bordePiel,3.)*smoothstep(-.18,.68,dot(normal,directionalLights[0].direction));
        outgoingLight+=directionalLights[0].color*(.044*perfil*luzPerfil)*(.32+.68*diffuseColor.rgb);
       #endif
       #include <opaque_fragment>`)
     }
    }
    m.receiveShadow=true
    m.boundingSphere=new T.Sphere(new T.Vector3(0,medidas.centro,0),medidas.radio)
   })
   const clips=['Idle','Walk'].map(nombre=>{
    const a=modelo.animations.find(c=>c.name===nombre)
    return new T.AnimationClip(nombre,a.duration,a.tracks.filter(t=>!/Arm_|Leg_|Foot_/.test(t.name)))
   })
   return {scene,clips,clone:modelo.clone,medidas,poses:new Map()}
  }).catch(e=>{lista.delete(clave);throw e})
  lista.set(clave,carga)
 }
 return lista.get(clave)
}

// Vértices de la malla en reposo que siguen sobre todo a un hueso.
function verticesDe(malla,hueso,peso=.5){
 const {skinIndex:s,skinWeight:w}=malla.geometry.attributes,j=malla.skeleton.bones.indexOf(hueso),lista=[]
 for(let i=0;i<s.count;i++){
  let suma=0
  for(let c=0;c<4;c++)if(s.getComponent(i,c)===j)suma+=w.getComponent(i,c)
  if(suma>=peso)lista.push(i)
 }
 return lista
}

// Medidas en el espacio del objeto en reposo (metros). Las de una persona
// realista salen de sus huesos y de su malla; las del muñeco, de medidasViejas.
function medir(T,g,extras={}){
 g.updateMatrixWorld(true)
 const P=n=>g.getObjectByName(n).getWorldPosition(new T.Vector3())
 const cabeza=P('Head').y,cadera=P('Hips').y,hombro=P('UpperArm_L')
 const brazo=g.getObjectByName('LowerArm_L').position.length()+g.getObjectByName('Hand_L').position.length()
 const m={realista:!!extras.realista,cadera,tobillo:P('Foot_L').y,hombro:hombro.y,brazo}
 if(!m.realista)return Object.assign(m,medidasViejas,{ojos:cabeza+medidasViejas.ojos,coronilla:cabeza+medidasViejas.coronilla})
 // Suela: vértices del pie a menos de 3 cm del piso, respecto al tobillo.
 // En casual-man este cálculo da talón -.0808 y punta .2029, los de carrera.js.
 // perfil: el punto más bajo del zapato cada 5 mm a lo largo, para rodar
 // sobre la punta levantada y el talón redondo (apoyoSuela, carrera.js).
 const malla=g.getObjectByProperty('isSkinnedMesh',true),p=malla.geometry.attributes.position
 const tobillo=P('Foot_L'),caja=new T.Box3(),v=new T.Vector3(),bajos=new Map()
 for(const i of verticesDe(malla,g.getObjectByName('Foot_L'))){
  v.fromBufferAttribute(p,i)
  if(v.y<.03)caja.expandByPoint(v.clone().sub(tobillo))
  v.sub(tobillo)
  const n=Math.round(v.z/.005)
  if(!(bajos.get(n)?.[1]<=v.y))bajos.set(n,[v.z,v.y])
 }
 const coronilla=cabeza+(extras.coronilla??medidasViejas.coronilla)
 Object.assign(m,{talon:caja.min.z,punta:caja.max.z,perfil:[...bajos.values()],
  huellaX:tobillo.x+(caja.min.x+caja.max.x)/2,huellaZ:(caja.min.z+caja.max.z)/2,
  ojos:cabeza+(extras.ojos??medidasViejas.ojos),coronilla})
 // Esfera desde la cadera que cubre la cabeza y el brazo estirado hacia arriba.
 m.centro=cadera;m.radio=max(coronilla-cadera,m.hombro-cadera+brazo)+.15
 return m
}

// Los accesorios rígidos se hornean en una malla por punto de anclaje.
function piezas(T){
 const partes=[]
 function añadir(g,color){
  const rgb=new T.Color(color),n=g.attributes.position.count,a=new Float32Array(n*3)
  for(let i=0;i<n;i++)rgb.toArray(a,i*3)
  g.setAttribute('color',new T.BufferAttribute(a,3))
  partes.push(g)
  return g
 }
 function panel(c,x,y,z,w,h,d,r,angulo=0,inclinacion=0){
  const g=new T.BoxGeometry(w,h,d,6,6,4),{position:p,normal:n}=g.attributes
  const a=new T.Vector3(w/2-r,h/2-r,d/2-r),b=a.clone().negate(),v=a.clone(),u=a.clone()
  for(let i=0;i<p.count;i++){
   v.fromBufferAttribute(p,i);u.copy(v).clamp(b,a);v.sub(u).normalize()
   n.setXYZ(i,v.x,v.y,v.z)
   u.addScaledVector(v,r);p.setXYZ(i,u.x,u.y,u.z)
  }
  return añadir(g.rotateZ(angulo).rotateX(inclinacion).translate(x,y,z),c)
 }
 function malla(nombre,material=new T.MeshStandardMaterial({vertexColors:true,roughness:.78})){
  const m=new T.Mesh(mergeGeometries(partes),material)
  m.name=nombre;m.receiveShadow=true
  return m
 }
 function tubo(c,x,y,z,r,largo,r2=r){
  return añadir(new T.CylinderGeometry(r2,r,largo,14).rotateX(PI/2).translate(x,y,z),c)
 }
 return {panel,añadir,malla,tubo}
}

const carbon=0x202831,goma=0x101820,sol=0xffbf26

const grafito=0x353e45,acero=0x586570,negro=0x171c21
const modelosEquipo=new WeakMap()

function modeloEquipo(T,largo){
 const base=new T.Group(),metal=piezas(T),mate=piezas(T)
 const m=metal.panel,p=mate.panel
 if(largo){
  m(grafito,0,.051,.065,.077,.077,.26,.011)
  m(acero,0,.088,.083,.062,.029,.239,.007)
  m(grafito,0,.054,.258,.062,.059,.157,.009)
  m(acero,0,.073,.375,.039,.034,.096,.006)
  m(grafito,0,.073,.43,.048,.042,.033,.008)
  p(negro,0,.073,.448,.026,.023,.005,.002)
  p(carbon,0,.016,.247,.068,.032,.115,.012)
  m(grafito,0,.042,-.162,.051,.049,.194,.01,0,-.12)
  m(acero,0,.014,-.204,.052,.032,.116,.008,0,.52)
  p(negro,0,.004,-.257,.073,.096,.036,.014,0,-.04)
  p(carbon,0,-.042,-.02,.053,.108,.056,.012,0,.24)
  p(goma,0,-.091,-.034,.056,.014,.061,.005,0,.24)
  for(const lado of [-1,1]){
   m(acero,lado*.039,.055,.082,.008,.021,.094,.003)
   p(negro,lado*.032,.052,.253,.007,.016,.073,.003)
   for(let i=0;i<3;i++)m(acero,lado*.036,.047,.222+.025*i,.007,.013,.008,.002)
  }
 }else{
  m(grafito,0,.058,.054,.06,.05,.221,.01)
  m(acero,0,.077,.053,.051,.025,.195,.008)
  p(carbon,0,.026,.041,.055,.039,.176,.008)
  p(negro,0,-.039,-.025,.048,.122,.058,.012,0,.19)
  m(grafito,0,-.095,-.037,.052,.014,.064,.006,0,.19)
  m(grafito,0,.052,.166,.054,.045,.014,.007)
  p(negro,0,.053,.175,.027,.024,.006,.003)
  m(grafito,0,.094,.133,.022,.012,.019,.004)
  p(negro,0,.095,-.026,.031,.013,.016,.004)
  for(const lado of [-1,1]){
   p(goma,lado*.024,-.051,-.033,.007,.057,.049,.003,0,.19)
   m(acero,lado*.030,.053,.089,.006,.011,.063,.002)
   for(let i=0;i<4;i++)p(negro,lado*.029,.06,-.035+.011*i,.005,.026,.006,.002,0,.29)
  }
 }
 base.name=largo?'galil':'glock17'
 base.add(metal.malla('Acabado metálico',new T.MeshStandardMaterial({vertexColors:true,metalness:.53,roughness:.43})),
  mate.malla('Superficies mates'))
 return base
}

// Un modelo por arma del catálogo (ARMAS[1..10]). El cañón apunta a +Z y la
// empuñadura queda cerca de (0,-.04,-.025), como en los dos modelos originales,
// para que las manos y la animación sigan calzando.
const madera=0x7a4424,maderaClara=0x9a5a2e,plata=0xa7afb6,baquelita=0x7e3418,oliva=0x4a5240
function modeloArma(T,id){
 if(id==='glock17')return modeloEquipo(T,false)
 if(id==='galil')return modeloEquipo(T,true)
 const base=new T.Group(),metal=piezas(T),mate=piezas(T)
 const m=metal.panel,p=mate.panel,tm=metal.tubo,tp=mate.tubo
 switch(id){
  case 'model10': // revólver con tambor y cachas de madera
   m(acero,0,.072,.04,.03,.042,.075,.006)
   tm(acero,0,.084,.14,.011,.13)
   m(acero,0,.071,.13,.015,.017,.115,.004)
   tm(acero,0,.062,.045,.031,.05)
   m(acero,0,.1,-.008,.012,.02,.022,.004)
   p(negro,0,.014,.018,.008,.014,.052,.003)
   p(madera,0,-.036,-.03,.04,.115,.052,.014,0,.28)
   break
  case 'beretta92': // corredera abierta arriba, cañón a la vista
   m(negro,0,.07,.06,.034,.028,.238,.006)
   tm(acero,0,.087,.1,.01,.15)
   m(negro,0,.087,-.02,.03,.012,.07,.004)
   p(carbon,0,.04,.05,.032,.03,.19,.006)
   p(negro,0,.012,.03,.008,.03,.062,.003)
   p(negro,0,-.04,-.03,.046,.125,.06,.012,0,.17)
   m(acero,0,.1,.165,.006,.01,.01,.002)
   break
  case 'uzi': // cajón cuadrado, proveedor dentro de la empuñadura
   m(grafito,0,.065,.06,.05,.065,.25,.008)
   tm(acero,0,.066,.215,.012,.06)
   m(acero,0,.104,.12,.02,.012,.02,.004)
   m(acero,0,.04,-.07,.034,.01,.12,.003)
   p(carbon,0,.03,.12,.046,.02,.1,.006)
   p(negro,0,-.065,0,.04,.18,.05,.01,0,.05)
   break
  case 'deagle': // corredera plateada maciza
   m(plata,0,.074,.06,.04,.05,.27,.008)
   m(acero,0,.104,.07,.012,.008,.2,.002)
   m(plata,0,.038,.05,.034,.03,.2,.006)
   p(negro,0,.008,.04,.008,.032,.07,.003)
   p(negro,0,-.045,-.03,.05,.13,.062,.012,0,.2)
   break
  case 'r870': // escopeta de corredera con madera
   m(negro,0,.055,.05,.045,.065,.2,.008)
   tm(grafito,0,.082,.4,.014,.5)
   tm(grafito,0,.05,.33,.013,.38)
   p(madera,0,.046,.3,.042,.042,.14,.014)
   m(acero,0,.098,.645,.006,.008,.008,.002)
   p(negro,0,.008,.02,.008,.03,.06,.003)
   p(madera,0,-.03,-.06,.04,.09,.05,.012,0,.32)
   p(madera,0,.03,-.21,.045,.085,.26,.014,0,-.08)
   p(negro,0,.015,-.345,.048,.11,.02,.006)
   break
  case 'mp5': // cajón tubular, proveedor curvo y culata retráctil
   tm(negro,0,.07,.08,.03,.25)
   m(grafito,0,.102,.06,.02,.012,.18,.003)
   p(carbon,0,.055,.24,.05,.05,.13,.015)
   tm(acero,0,.07,.34,.011,.08)
   p(negro,0,-.03,.12,.03,.11,.035,.006,0,-.25)
   p(negro,0,-.025,-.02,.04,.1,.05,.01,0,.2)
   for(const lado of [-1,1])m(acero,lado*.02,.06,-.15,.008,.008,.2,.002)
   p(negro,0,.045,-.255,.05,.09,.02,.006)
   break
  case 'ak47': // madera, tubo de gases y proveedor curvo de baquelita
   m(grafito,0,.06,.06,.045,.06,.25,.006)
   m(acero,0,.093,.05,.04,.012,.2,.004)
   p(madera,0,.05,.25,.05,.05,.14,.014)
   p(madera,0,.096,.25,.03,.025,.12,.008)
   tm(grafito,0,.07,.42,.01,.22)
   m(grafito,0,.09,.49,.01,.035,.015,.003)
   p(baquelita,0,-.015,.13,.03,.07,.05,.006,0,-.2)
   p(baquelita,0,-.07,.15,.03,.06,.05,.006,0,-.45)
   p(baquelita,0,-.115,.185,.03,.05,.05,.006,0,-.7)
   p(madera,0,-.025,-.02,.035,.1,.045,.01,0,.25)
   p(madera,0,.03,-.2,.045,.075,.26,.014,0,-.1)
   break
  case 'r700': // cerrojo, cañón largo y mira telescópica
   p(oliva,0,.035,.12,.05,.055,.42,.016)
   p(oliva,0,.02,-.2,.05,.1,.22,.016,0,-.05)
   p(oliva,0,-.02,-.03,.04,.08,.05,.012,0,.3)
   tm(acero,0,.07,.04,.02,.16)
   tm(acero,0,.072,.42,.011,.6,.008)
   m(acero,.032,.07,-.015,.03,.008,.008,.003)
   tm(negro,0,.128,.08,.017,.3)
   tm(negro,0,.128,.255,.025,.06,.026)
   tm(negro,0,.128,-.08,.022,.045)
   for(const z of [.0,.15])m(negro,0,.1,z,.015,.03,.015,.003)
   break
 }
 base.name=id
 base.add(metal.malla('Acabado metálico',new T.MeshStandardMaterial({vertexColors:true,metalness:.55,roughness:.42})),
  mate.malla('Superficies mates'))
 return base
}

function modelos(T){
 if(!modelosEquipo.has(T))modelosEquipo.set(T,ARMAS.slice(1).map(a=>modeloArma(T,a.id)))
 return modelosEquipo.get(T).map(m=>m.clone())
}
// Mallas reales (source/armas), solo donde el arma se ve de cerca: en primera
// persona y en la mano del protagonista. Los agentes y los otros jugadores
// siguen con el modelo generado, que en casi todas pesa menos de la mitad. La
// malla se pide la primera vez que se muestra y reemplaza las dos geometrías
// de esa copia; las copias que la usan comparten geometría. Si el archivo
// falta, queda el generado.
const vestidas=new WeakSet()
function ponerArma(T,copia,i,alLlegar){
 const id=i>0&&ARMAS[i]?.id
 if(!id||vestidas.has(copia))return
 vestidas.add(copia)
 armaReal(id).then(real=>{
  if(!real)return
  for(const [k,malla] of copia.children.slice(0,2).entries()){
   const parte=real.partes[k?'mate':'metal']
   malla.visible=!!parte
   if(!parte)continue
   malla.geometry=parte
   // Las mallas convertidas pueden traer caras sueltas al revés: a dos caras
   // no dejan huecos, como en los carros. El material del generado no cambia.
   malla.material=malla.material.clone();malla.material.side=T.DoubleSide
  }
  copia.userData.boca=real.meta.boca
  copia.userData.apoyo=real.meta.apoyo
  alLlegar?.(real.meta)
 })
}

// apoyo: [y, z] de la cara de abajo del guardamano, donde va la mano de apoyo
// de un arma larga. Las mallas reales traen el suyo; el generado está en [0, .214].
function manosVista(T,largo,{piel=0xba856a,dorso=0xc58f74,manga=0x293a48,apoyo=[0,.214]}={}){
 const piezasManos=piezas(T),{panel,añadir}=piezasManos,dy=apoyo[0],dz=apoyo[1]-.214
 function tramo(color,desde,hasta,r1,r2){
  const inicio=new T.Vector3(...desde),fin=new T.Vector3(...hasta),eje=fin.clone().sub(inicio)
  const q=new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),eje.clone().normalize())
  añadir(new T.CylinderGeometry(r2,r1,eje.length(),12).applyQuaternion(q).translate(...inicio.lerp(fin,.5)),color)
 }
 tramo(piel,[-.02,-.059,-.043],[-.107,-.225,-.24],.025,.042)
 tramo(manga,[-.101,-.213,-.229],[-.163,-.366,-.285],.044,.063)
 panel(dorso,-.027,-.05,-.037,.052,.063,.076,.023,.08,.14)
 for(let i=0;i<3;i++)panel(piel,.018,-.036-.015*i,-.007-.003*i,.026,.019,.054,.008,.07)
 panel(dorso,-.025,-.017,.007,.026,.03,.069,.011,-.25,.28)
 if(largo){
  // La mano sigue al guardamano; el codo se corre la mitad.
  tramo(piel,[.048,-.047+dy,.176+dz],[.18,-.214+dy/2,-.027+dz/2],.027,.044)
  tramo(manga,[.168,-.2+dy/2,-.012+dz/2],[.213,-.36+dy/2,-.112+dz/2],.043,.057)
  panel(dorso,.035,-.035+dy,.214+dz,.06,.051,.097,.024,-.27,.18)
  for(let i=0;i<3;i++)panel(piel,.032,.001+dy,.216+.018*i+dz,.034,.035,.021,.009,-.33)
  panel(dorso,.059,.002+dy,.204+dz,.024,.061,.026,.011,.24,.23)
 }
 return piezasManos.malla('Manos')
}

// Color medio de la piel de la mano y de la manga (húmero) de una persona
// realista, leído de su textura, para las manos de la vista en primera persona.
async function coloresPersona(T,clave){
 const modelo=await modeloPersona(clave)
 if(!modelo.asset?.extras?.realista)return null
 const malla=modelo.scene.getObjectByProperty('isSkinnedMesh',true),imagen=await modelo.lamina()
 // Para el promedio basta una miniatura. Evitar leer 4 MiB de la GPU.
 const w=128,h=128,lienzo=new OffscreenCanvas(w,h).getContext('2d')
 lienzo.drawImage(imagen,0,0,w,h)
 const pixeles=lienzo.getImageData(0,0,w,h).data,uv=malla.geometry.attributes.uv
 const medio=(hueso,brillo=1)=>{
  const lista=verticesDe(malla,modelo.scene.getObjectByName(hueso),.9),suma=[0,0,0]
  for(const i of lista){
   const x=min(w-1,Math.floor((uv.getX(i)%1+1)%1*w)),y=min(h-1,Math.floor((uv.getY(i)%1+1)%1*h)),k=(y*w+x)*4
   for(let c=0;c<3;c++)suma[c]+=pixeles[k+c]
  }
  const [r,g,b]=suma.map(v=>min(1,v/lista.length/255*brillo))
  return new T.Color().setRGB(r,g,b,T.SRGBColorSpace).getHex()
 }
 return {piel:medio('Hand_R'),dorso:medio('Hand_R',1.06),manga:medio('UpperArm_R')}
}

export function vistaEquipo(T,scene,camera,persona){
 const base=new T.Group(),equipo=modelos(T),estilo=equipo.map(()=>({}))
 base.name='Equipo en primera persona';base.visible=false
 for(const [i,m] of equipo.entries()){
  m.add(manosVista(T,ARMAS[i+1].clase===2))
  m.traverse(o=>{if(o.isMesh)o.receiveShadow=false})
 }
 // Rehace las manos de un arma cuando cambia su estilo: colores o apoyo.
 function rehacer(i,cambio){
  const m=equipo[i],manos=m.getObjectByName('Manos'),nuevas=manosVista(T,ARMAS[i+1].clase===2,Object.assign(estilo[i],cambio))
  nuevas.receiveShadow=false;m.remove(manos);m.add(nuevas)
  manos.geometry.dispose();manos.material.dispose()
 }
 // Con la persona del jugador, la piel y la manga de las manos salen de su textura.
 let vestida
 function vestir(clave){
  vestida=clave
  coloresPersona(T,claveDe(clave)).then(colores=>{
   if(colores&&vestida===clave)for(const i of equipo.keys())rehacer(i,colores)
  }).catch(()=>{})
 }
 vestir(persona)
 if(!camera.parent)scene.add(camera)
 camera.add(base)
 base.add(...equipo)
 let tiempo=0,mira=0,marcha=0,activo=0
 return Object.assign(mover,{vestir})
 function mover({visible,arma,modelo=arma,ataque=-1,apuntar=false,agachado=0,velocidad=0,dt=1/60}){
  base.visible=!!visible&&(arma===1||arma===2)
  if(!base.visible){activo=0;return}
  dt=min(.1,dt)
  tiempo+=dt*(5+max(0,velocidad)*1.8)
  const largo=arma===2
  if(activo!==modelo){
   for(const [i,m] of equipo.entries())m.visible=i+1===modelo
   activo=modelo;mira=0
   // Con la malla real la mano de apoyo se acomoda a su guardamano.
   if(equipo[modelo-1])ponerArma(T,equipo[modelo-1],modelo,ficha=>{if(largo&&ficha.apoyo)rehacer(modelo-1,{apoyo:ficha.apoyo})})
  }
  mira+=(Number(apuntar)-mira)*(1-exp(-dt*19))
  marcha+=(paso(velocidad/4.8)-marcha)*(1-exp(-dt*12))
  const retroceso=pulso(ataque,.18,.29,.34,.79)*(largo?1:.62)*(1-.26*agachado)
  const balanceo=marcha*(1-.69*mira)*(1-.38*agachado)
  const lateral=min(.31,(largo?.27:.25)*camera.aspect)
  base.position.set(mezcla(lateral,largo?.069:.045,mira)+.015*balanceo*sin(tiempo),
   mezcla(largo?-.285:-.27,largo?-.152:-.125,mira)+.005*sin(tiempo*.31)+.019*balanceo*cos(tiempo*2),
   (largo?-.535:-.46)-.018*balanceo*sin(tiempo)+.062*retroceso)
  base.rotation.set(mezcla(.19,.025,mira)-.15*retroceso,PI-mezcla(.31,.032,mira),
   mezcla(-.16,-.025,mira)+.04*balanceo*sin(tiempo),'YXZ')
 }
}

function vestir(T,g){
 const c=new T.Color(),v=new T.Vector3(),normal=new T.Vector3()
 g.traverse(m=>{
  if(!m.isSkinnedMesh)return
  m.receiveShadow=true
  m.boundingSphere=new T.Sphere(new T.Vector3(0,.96,0),1.35)
  const material=m.material,nombre=material.name
  const {position:p,normal:n}=m.geometry.attributes
  if(nombre==='Hair_Black'){
   material.color.setHex(0x40302a);material.roughness=.68
   for(let i=0;i<p.count;i++){
    v.fromBufferAttribute(p,i)
    const alto=paso((v.y-1.682)/.1)
    v.x+=alto*(.012+.004*sin(47*v.z))
    v.y+=alto*(.019+.005*sin(132*v.x+27*v.z)+.003*sin(112*v.z))
    v.z-=.009*alto
    p.setXYZ(i,v.x,v.y,v.z)
   }
   m.geometry.computeVertexNormals()
   return
  }
  if(nombre==='Face_Casual_Man'){
   material.color.setHex(0xffeee4)
   return
  }
  if(!['Tee_Navy','Denim','Skin_3','Sneaker_White'].includes(nombre))return
  if(nombre==='Tee_Navy')material.color.setHex(0xffffff)
  const rgb=new Float32Array(p.count*3)
  for(let i=0;i<p.count;i++){
   v.fromBufferAttribute(p,i)
   const {x,y,z}=v,a=abs(x)
   c.setHex(0xffffff)
   if(nombre==='Tee_Navy'){
    const manga=i>=950,h=manga?-.8086-a*.643+y*.766:y-.998
    c.setHex(h<.025?0x17212d:manga?0x283846:0x324655)
    const curva=y+.018*sin(x*23+z*8)
    const arruga=manga?.002*cos(h*106):.004*sin(curva*74)*exp(-70*(curva-1.1)**2)
    v.addScaledVector(normal.fromBufferAttribute(n,i),arruga+.003)
    c.multiplyScalar(.94+arruga*29-.34*paso((y-1.38)/.13))
    if(manga&&h>.025&&h<.045)c.setHex(0x95b3b0)
    if(!manga&&z<-.075)c.multiplyScalar(.78+.22*paso((a-.086)/.073))
   }else if(nombre==='Denim'){
    const rodilla=y-.48+.15*(a-.09)
    const arruga=.003*(sin(rodilla*94)*exp(-120*rodilla**2)+cos(y*98)*exp(-170*(y-.18)**2))
    v.addScaledVector(normal.fromBufferAttribute(n,i),arruga)
    c.setHex(0xc0baba).multiplyScalar(.8+arruga*33+.15*paso((a-.04)/.09))
   }else if(nombre==='Sneaker_White'){
    // Suela, contrafuerte y panel lateral del calzado.
    if(y<.033)c.setHex(0x767d80)
    else if(z<-.047)c.setHex(y>.077?sol:carbon)
    else if(a>.124&&y>.052&&z<.093)c.setHex(0x425162)
   }else if(y<1.34&&a>.245){
    c.multiplyScalar(.8+.2*paso((a-.26)/.08))
   }
   p.setXYZ(i,v.x,v.y,v.z);c.toArray(rgb,i*3)
  }
  material.vertexColors=true
  m.geometry.setAttribute('color',new T.BufferAttribute(rgb,3))
  if(nombre!=='Skin_3')m.geometry.computeVertexNormals()
 })
}

// Comprimir los dedos desde el nudillo sin deformar el reloj ni la muñeca.
// Dos objetivos de morph relativos, uno por mano, animados con la guardia.
function puños(T,g){
 const piel=g.getObjectByProperty('isSkinnedMesh',true),geo=piel.geometry
 const {position:p}=geo.attributes
 const v=new T.Vector3(),eje=new T.Vector3(0,0,1)
 geo.morphAttributes.position=[1,-1].map((k,i)=>{
  const mano=g.getObjectByName(i?'Hand_R':'Hand_L').getWorldPosition(new T.Vector3())
  const offset=new Float32Array(p.count*3)
  for(let j=i?1043:576,fin=j+166;j<fin;j++){
   v.fromBufferAttribute(p,j).sub(mano).applyAxisAngle(eje,-.698*k)
   const largo=-v.y
   const giro=paso((largo-.061)/.106)
   v.x-=k*(.013*paso(largo/.09)+.037*sin(giro*2.2))
   v.y+=.103*giro;v.z*=1-.21*giro
   v.applyAxisAngle(eje,.698*k).add(mano)
   offset[j*3]=v.x-p.getX(j);offset[j*3+1]=v.y-p.getY(j);offset[j*3+2]=v.z-p.getZ(j)
  }
  return new T.BufferAttribute(offset,3)
 })
 geo.morphTargetsRelative=true
 piel.updateMorphTargets()
}

// La persona realista no tiene huesos de dedos. Su puño es un morph target
// por mano: desde los nudillos (57% del largo de la mano) los dedos se
// enrollan ~130° hacia la palma sobre un cilindro. En el marco del antebrazo
// (distal = -y) la palma queda hacia -k·x, como en puños(). Devuelve dónde
// queda el eje del puño: a lo largo de la mano y hacia la palma, en metros.
// Sin vértices de mano no hay puño y las manos quedan relajadas.
function puñosRealistas(T,g){
 const piel=g.getObjectByProperty('isSkinnedMesh',true),geo=piel.geometry,{position:p}=geo.attributes
 const v=new T.Vector3(),q=new T.Quaternion(),inv=new T.Quaternion(),abajo=new T.Vector3(0,-1,0)
 const puño={nudillo:0,palma:0},huesos=['Hand_L','Hand_R'].map(n=>g.getObjectByName(n))
 const listas=huesos.map(h=>verticesDe(piel,h))
 if(listas.some(l=>l.length<20))return null
 geo.morphAttributes.position=[1,-1].map((k,i)=>{
  const hueso=huesos[i],mano=hueso.getWorldPosition(new T.Vector3())
  q.setFromUnitVectors(hueso.position.clone().normalize(),abajo);inv.copy(q).invert()
  const lista=listas[i],offset=new Float32Array(p.count*3)
  const local=lista.map(j=>v.fromBufferAttribute(p,j).sub(mano).applyQuaternion(q).toArray())
  const largo=max(...local.map(a=>-a[1])),nudillo=.57*largo,radio=(largo-nudillo)/2.3
  // Eje del doblez a un radio del centro de los dedos, del lado de la palma.
  const nudillos=local.filter(a=>abs(-a[1]-nudillo)<.01)
  const eje=nudillos.reduce((t,a)=>t+a[0]*k,0)/max(1,nudillos.length)-radio
  puño.nudillo+=nudillo/2;puño.palma-=eje/2
  for(const [n,j] of lista.entries()){
   const [x,y,z]=local[n],s=-y-nudillo
   if(s<=0)continue
   const h=x*k-eje,t=s/radio
   v.set(k*(eje+h*cos(t)),-(nudillo+h*sin(t)),z).applyQuaternion(inv).add(mano)
   offset[j*3]=v.x-p.getX(j);offset[j*3+1]=v.y-p.getY(j);offset[j*3+2]=v.z-p.getZ(j)
  }
  return new T.BufferAttribute(offset,3)
 })
 geo.morphTargetsRelative=true
 piel.updateMorphTargets()
 return puño
}

function sombra(T,raiz){
 const datos=new Uint8Array(64*64*4)
 for(let i=0;i<4096;i++){
  const r=((i%64-31.5)**2+((i>>6)-31.5)**2)/1024
  datos[i*4+3]=Math.round(255*(1-paso(Math.sqrt(r))))
 }
 const map=new T.DataTexture(datos,64,64)
 map.magFilter=T.LinearFilter;map.needsUpdate=true
 const geo=new T.BufferGeometry(),p=new T.BufferAttribute(new Float32Array(36),3)
 const color=new T.BufferAttribute(new Float32Array(12),1)
 geo.setAttribute('position',p);geo.setAttribute('fuerza',color)
 geo.setAttribute('normal',new T.BufferAttribute(new Float32Array(36).map((_,i)=>i%3===1?1:0),3))
 geo.setAttribute('uv',new T.Float32BufferAttribute([0,0,0,1,1,1,1,0,0,0,0,1,1,1,1,0,0,0,0,1,1,1,1,0],2))
 geo.setIndex([0,1,2,0,2,3,4,5,6,4,6,7,8,9,10,8,10,11])
 // Donde no llega el sol el contacto es la única sombra: pesa más, como en vida.js.
 const material=new T.ShadowMaterial({color:0,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2})
 material.onBeforeCompile=s=>{
  s.uniforms.huella={value:map}
  s.vertexShader='attribute float fuerza;\nvarying vec3 vHuella;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vHuella=vec3(uv,fuerza);')
  s.fragmentShader='uniform sampler2D huella;\nvarying vec3 vHuella;\n'+s.fragmentShader.replace('#include <tonemapping_fragment>',
   'gl_FragColor.a=min(.92,texture2D(huella,vHuella.xy).a*vHuella.z*(1.+1.2*gl_FragColor.a));\n#include <tonemapping_fragment>')
 }
 const m=new T.Mesh(geo,material);m.receiveShadow=true
 m.name='Contacto';m.frustumCulled=false;raiz.add(m)
 return (i,x,y,z,w,d,a)=>{
  for(let q=0;q<4;q++){
   p.setXYZ(4*i+q,x+(q>1?w:-w),.013-y,z+(q===0||q===3?-d:d))
   color.setX(4*i+q,a)
  }
  if(i===2)p.needsUpdate=color.needsUpdate=true
 }
}

function brazosEquipo(T,lados,{puño},real){
 const [izq,der]=lados,equipo=modelos(T),montura=new T.Group()
 montura.name='Equipo en tercera persona';montura.visible=false
 montura.add(...equipo);der.mano.add(montura)
 const arriba=new T.Vector3(0,0,1),matriz=new T.Matrix4(),euler=new T.Euler()
 const orientacion=new T.Quaternion(),manoIzq=new T.Quaternion(),manoDer=new T.Quaternion()
 const giroIzq=new T.Quaternion().setFromAxisAngle(arriba,-.68)
 const eje=new T.Vector3(),codo=new T.Vector3(),normal=new T.Vector3(),secundario=new T.Vector3()
 const direccion=new T.Vector3(),polo=new T.Vector3(),muñeca=new T.Vector3()
 const destinoDer=new T.Vector3(),destinoIzq=new T.Vector3(),origenApoyo=new T.Vector3()
 const baseBrazo=lados.map(({k,c,mano,eje})=>{
  const distal=mano.position.clone().normalize()
  const base=new T.Quaternion().setFromRotationMatrix(matriz.makeBasis(eje,arriba,distal))
  return {distal,base,inversa:base.clone().invert(),a:c.position.length(),b:mano.position.length()}
 })
 // Las posiciones de la mano se calibraron con el brazo de casual-man (55.9 cm).
 const escala=(baseBrazo[1].a+baseBrazo[1].b)/.55943
 montura.quaternion.copy(baseBrazo[1].base)
 montura.position.copy(baseBrazo[1].distal).multiplyScalar(.055).addScaledVector(der.eje,.022)
 const offsetIzq=baseBrazo[0].distal.clone().multiplyScalar(.058).addScaledVector(izq.eje,-.012)
 const corrimiento=new T.Vector3(),desplazado=new T.Vector3()
 if(puño){
  // Con dedos que se cierran de verdad, la empuñadura ((0,-.04,-.025) en el
  // arma) va en el eje del puño, 1.5 cm hacia el meñique. La palma derecha
  // mira a +eje y la izquierda a -eje. El arma queda donde estaba: es la
  // muñeca la que retrocede (corrimiento).
  corrimiento.copy(montura.position).negate()
  montura.position.copy(baseBrazo[1].distal).multiplyScalar(puño.nudillo+.025)
   .addScaledVector(der.eje,puño.palma).addScaledVector(arriba,.025)
  corrimiento.add(montura.position)
  offsetIzq.copy(baseBrazo[0].distal).multiplyScalar(puño.nudillo).addScaledVector(izq.eje,-puño.palma)
 }
 function doblar(l,destino,orientar,apoyar=false){
  const {h,c,mano,k}=l,{a,b,inversa}=baseBrazo[l.i]
  eje.subVectors(destino,h.position)
  const largo=min(a+b-.004,max(.045,eje.length()))
  eje.normalize()
  if(apoyar)polo.set(k*.72,-.26,-.63)
  else polo.set(k*.61,-.76,-.14)
  polo.addScaledVector(eje,-polo.dot(eje)).normalize()
  normal.crossVectors(eje,polo).normalize()
  const avance=(a*a-b*b+largo*largo)/(2*largo)
  codo.copy(h.position).addScaledVector(eje,avance).addScaledVector(polo,Math.sqrt(max(0,a*a-avance*avance)))
  muñeca.copy(h.position).addScaledVector(eje,largo)
  direccion.subVectors(codo,h.position).normalize()
  secundario.crossVectors(direccion,normal)
  h.quaternion.setFromRotationMatrix(matriz.makeBasis(normal,secundario,direccion)).multiply(inversa)
  direccion.subVectors(muñeca,codo).normalize()
  secundario.crossVectors(direccion,normal)
  c.quaternion.setFromRotationMatrix(matriz.makeBasis(normal,secundario,direccion)).multiply(inversa)
  mano.quaternion.copy(c.quaternion).invert().multiply(orientar)
  c.quaternion.premultiply(objetivoInv.copy(h.quaternion).invert())
 }
 const objetivoInv=new T.Quaternion()
 // Resolver el mismo brazo de dos segmentos contra una muñeca fija
 // en el borde. Las palmas miran hacia abajo y los codos se abren.
 const previoH=new T.Quaternion(),previoC=new T.Quaternion(),previoM=new T.Quaternion()
 function palma(l,pose,inv){
  const {h,c,mano,k}=l
  const fuerza=pose.agarre
  previoH.copy(h.quaternion);previoC.copy(c.quaternion);previoM.copy(mano.quaternion)
  const lateral=k*(pose.alta?.235:.29)
  destinoDer.set(pose.x+lateral*pose.cos,pose.y+.055,pose.z-.052+lateral*pose.sin)
   .sub(pose.pecho).applyQuaternion(inv)
  manoDer.setFromAxisAngle(arriba,k*PI/2).multiply(baseBrazo[l.i].inversa).premultiply(inv)
  doblar(l,destinoDer,manoDer,true)
  h.quaternion.slerp(previoH,1-fuerza)
  c.quaternion.slerp(previoC,1-fuerza)
  mano.quaternion.slerp(previoM,1-fuerza)
 }
 return (arma,mira,pitch,fase,ritmo,correr,aire,angulo,inv,modelo=arma,pose,bajo)=>{
  if(pose?.agarre>0){
   montura.visible=false
   for(const l of lados)if(pose.alta||l.k===pose.lado)palma(l,pose,inv)
   return
  }
  montura.visible=arma===1||arma===2
  if(!montura.visible)return
  const largo=arma===2,retroceso=pulso(fase,.2,.36,.43,.79)*(largo?1:.73)*(1-.26*bajo)
  for(const [i,m] of equipo.entries())m.visible=i+1===modelo
  if(real&&equipo[modelo-1])ponerArma(T,equipo[modelo-1],modelo)
  const balanceo=paso(ritmo/2)*(1-.88*mira)*(1-.4*bajo)
  const bajar=mezcla(largo?.29:.61,-pitch,mira)+.19*correr*(1-mira)-.13*retroceso
  const cruzar=mezcla(largo?.68:.19,largo?.06:.025,mira)
  euler.set(bajar,cruzar,mezcla(largo?-.11:-.08,.01,mira)+.035*balanceo*sin(angulo),'YXZ')
  orientacion.setFromEuler(euler).premultiply(inv)
  destinoDer.set(mezcla(largo?-.028:-.071,largo?0:.032,mira)+.014*balanceo*sin(angulo),
   mezcla(largo?-.23:-.33,.035+.11*bajo+.24*sin(pitch),mira)+.019*balanceo*cos(angulo*2)+.04*aire,
   mezcla(largo?.28:.18,largo?.322:.55,mira)+.031*balanceo*cos(angulo)-.054*retroceso)
   .multiplyScalar(escala).applyQuaternion(inv).add(der.h.position)
  manoDer.copy(orientacion).multiply(baseBrazo[1].inversa)
  destinoDer.sub(desplazado.copy(corrimiento).applyQuaternion(manoDer))
  doblar(der,destinoDer,manoDer)
  if(largo){
   const apoyo=equipo[modelo-1]?.userData.apoyo
   origenApoyo.set(.051,-.031+(apoyo?.[0]??0),.193+((apoyo?.[1]??.214)-.214)).applyQuaternion(orientacion)
   destinoIzq.copy(montura.position).applyQuaternion(manoDer).add(destinoDer).add(origenApoyo)
   manoIzq.copy(orientacion).multiply(giroIzq).multiply(baseBrazo[0].inversa)
   destinoIzq.sub(origenApoyo.copy(offsetIzq).applyQuaternion(manoIzq))
   doblar(izq,destinoIzq,manoIzq)
  }else if(mira>.05){
   // La mano libre pasa del braceo al costado de la empuñadura.
   const apoyo=paso((mira-.05)/.88)
   previoH.copy(izq.h.quaternion);previoC.copy(izq.c.quaternion);previoM.copy(izq.mano.quaternion)
   origenApoyo.set(.043,-.037,-.022).applyQuaternion(orientacion)
   destinoIzq.copy(montura.position).applyQuaternion(manoDer).add(destinoDer).add(origenApoyo)
   manoIzq.copy(orientacion).multiply(giroIzq).multiply(baseBrazo[0].inversa)
   destinoIzq.sub(origenApoyo.copy(offsetIzq).applyQuaternion(manoIzq))
   doblar(izq,destinoIzq,manoIzq)
   izq.h.quaternion.slerp(previoH,1-apoyo)
   izq.c.quaternion.slerp(previoC,1-apoyo)
   izq.mano.quaternion.slerp(previoM,1-apoyo)
  }
 }
}

function animaciones(T,{scene,clips,clone,medidas:m,poses},raiz,armasReales,sinEquipo){
 const g=clone(scene)
 // Sin morph targets de puño (otra malla) las manos quedan relajadas.
 const cerrar=g.getObjectByProperty('isSkinnedMesh',true).morphTargetInfluences??[]
 const hueso=n=>g.getObjectByName(n)
 const cadera=hueso('Hips'),espalda=hueso('Spine'),torso=hueso('Chest'),cabeza=hueso('Head')
 const montado=jinete(T,g,m,poses),huella=sombra(T,raiz),contacto=raiz.getObjectByName('Contacto')
 const mix=new T.AnimationMixer(g)
 const [idle,walk]=clips.map(c=>mix.clipAction(c).play())
 const lados=['L','R'].map((s,i)=>{
  const k=i?-1:1
  const muslo=hueso('UpperLeg_'+s),tibia=hueso('LowerLeg_'+s),pie=hueso('Foot_'+s)
  const a=tibia.position,b=pie.position,mano=hueso('Hand_'+s),d=mano.position
  // Eje del codo: perpendicular al antebrazo en el plano frontal de la pose A
  // ((.766,±.643,0) con el antebrazo a 50° bajo la horizontal).
  return {k,i,muslo,tibia,pie,A:hypot(a.y,a.z),B:hypot(b.y,b.z),alfa:atan2(a.z,-a.y),beta:atan2(b.z,-b.y),
   h:hueso('UpperArm_'+s),c:hueso('LowerArm_'+s),mano,eje:new T.Vector3(-d.y,d.x,0).normalize()}
 })
 const equipo=sinEquipo?null:brazosEquipo(T,lados,m,armasReales),carrera=crearCarrera(T,cadera,lados,m)
 const v=new T.Vector3(),inv=new T.Quaternion(),objetivo=new T.Quaternion(),euler=new T.Euler()
 const reposo=[cadera,espalda,torso,cabeza].map(b=>({b,q:b.quaternion.clone()}))
 const origen=cadera.position.clone(),alturaCadera=origen.y,tobillo=carrera.suela
 // Al caminar el pie rueda sobre la suela medida o, en casual-man, sobre los
 // pivotes calibrados.
 const contactoPaso=apoyoSuela(m.perfil??[[m.pasoTalon,-tobillo],[m.pasoPunta,-tobillo]])
 const pose={pecho:new T.Vector3()}
 let rumboPrevio,velPrevia=0,curva=0,impulso=0
 let cuello=0,apoyoGiro=-1,tiempoGiro=0,cruzar=0,avancePie=1
 for(const l of lados){l.pivote=0;l.alzar=0}
 let compresion=0,rebote=0,arrastreBrazo=0,guiaSalto=0,enAire=false
 let tiempo=0,mira=0,aire=0,trepa=0,descenso=0,aterrizaje=0,alturaPrevia=-1
 raiz.add(g)
 let sobre=false
 function apear(){sobre=false;contacto.visible=true;montado.bajar()}
 function montar(b,vuelta,parado){
  if(!montado)return false
  if(!sobre){sobre=true;contacto.visible=false;equipo?.(0);cerrar.fill?.(1)}
  montado.montar(b,vuelta,parado)
  return true
 }
 return {montar,animar(dt,{x:X,y:Y,z:Z,a,obstaculo,puerta,impactoSuelo,agachado=0,mirada=0,lateral=0,frontal=1,velocidad=0,salto=0,trepando=false,vertical=0,ataque=-1,arma=0,modelo=arma,apuntar=false,pitch=0,combo=0,desde}){
  if(sobre)apear()
  tiempo+=dt
  mira+=((apuntar?1:0)-mira)*(1-exp(-dt*20))
  // Al tocar tierra las piernas absorben primero el impulso y luego
  // recuperan la extensión. No modificar la altura física del jugador.
  const impacto=impactoSuelo??(salto<=0?-descenso:0)
  if(impacto>.5)rebote=min(5.6,impacto*.69)
  descenso=vertical
  const pasosFisica=max(1,Math.ceil(dt*120)),hFisica=dt/pasosFisica
  for(let j=0;j<pasosFisica;j++){
   rebote+=(-324*compresion-25*rebote)*hFisica
   compresion=max(0,min(.143,compresion+hFisica*rebote))
  }
  aterrizaje=compresion/.095
  aire+=((salto>.005?1:0)-aire)*(1-exp(-dt*19))
  trepa+=((trepando?1:0)-trepa)*(1-exp(-dt*21))
  // La fase de apoyo depende de la distancia que falta para cruzar
  // la arista. El jugador puede detenerse arriba o seguir de largo.
  const o=ataque<0&&!apuntar?obstaculo:null
  const alta=o?.trepar,lado=o?.lado??1
  let peso=0,rodilla=0
  pose.agarre=0
  if(o){
   const dx=o.x-X,dz=o.z-Z,u=sin(a),w=-cos(a)
   pose.x=w*dx-u*dz;pose.z=u*dx+w*dz;pose.y=o.y-Y
   pose.cos=u*o.u+w*o.w;pose.sin=u*o.w-w*o.u
   pose.alta=alta;pose.lado=lado
   const fin=(1-paso(o.salida/.27))*paso((o.distancia+.53)/(alta?.47:.61))
   peso=paso(o.t/.15)*paso((.89-o.distancia)/.46)*fin*paso((pose.cos-.38)/.42)
   rodilla=alta?paso((o.fase-.22)/.61):0
   pose.agarre=peso*paso((o.distancia+.15)/.36)*paso((o.t-.035)/.09)
  }
  // Mantener la pierna que iba delante hasta aterrizar. Extender
  // los tobillos al aproximarse al suelo en lugar de pedalear en el aire.
  const ajuste=1-exp(-dt*13)
  cruzar+=(lateral-cruzar)*ajuste
  avancePie+=(frontal-avancePie)*ajuste
  const zancada=carrera.avanzar(dt,velocidad,aire,cruzar,avancePie,desde)
  if(!enAire&&salto>.005)guiaSalto=carrera.pies[0].z>=carrera.pies[1].z?0:1
  enAire=salto>.005
  const preparar=paso(-vertical/3)*paso(1-salto/.53)
  const {andar,correr,ciclo,fase,ritmo,intensidad}=zancada,ang=fase*2*PI
  const bajo=puerta?0:agachado*(1-aire)*(1-peso)
  const pesoCarrera=correr*(1-aire)*(1-peso)*(1-bajo)
  for(const {b,q} of reposo)b.quaternion.copy(q)
  cadera.position.copy(origen)
  walk.weight=andar*(1-pesoCarrera);idle.weight=1-walk.weight
  walk.timeScale=0;walk.time=fase*walk.getClip().duration
  mix.update(dt)
  for(const {b,q} of reposo)q.copy(b.quaternion)
  origen.copy(cadera.position)
  cadera.position.x+=zancada.x*pesoCarrera;cadera.position.z+=zancada.z*pesoCarrera
  cadera.rotateX(zancada.pitch*pesoCarrera);cadera.rotateY(zancada.yaw*pesoCarrera);cadera.rotateZ(zancada.roll*pesoCarrera)
  const golpe=arma?pulso(ataque,0,.25,.28,.78):pulso(ataque,.11,.39,.44,.88)
  const guardia=max(arma?0:mira,pulso(ataque,0,.18,.6,1))
  const apuntado=arma?max(mira,guardia,golpe):0
  const giro=arma?(arma===1?-.05:.24)*apuntado:(combo?-1:1)*(.62*golpe-.14*guardia)
  // Tronco total (pelvis + espalda) de ~5° trotando a ~8° a 5.25 m/s.
  const inclinar=mezcla(.28*bajo+.04*andar+mezcla(.075,.12,intensidad)*pesoCarrera+.13*aire+.36*trepa+.16*aterrizaje+.11*golpe,
   alta?.72+.13*rodilla:.77,peso)
  if(peso){
   cadera.rotateX(peso*(alta?.21+.27*rodilla:.39))
   cadera.rotateZ(peso*(alta?-.09*rodilla:-.53*lado))
   cadera.rotateY(peso*(alta?-.16*rodilla:.57*lado))
  }
  const contragiro=-1.83*zancada.yaw*pesoCarrera
  espalda.rotateX(inclinar*.58);torso.rotateX(inclinar*.42)
  espalda.rotateY(giro*.48+contragiro*.45);torso.rotateY(giro*.52+contragiro*.55)
  torso.rotateZ(.043*(andar-pesoCarrera)*sin(ang+.4)-1.42*zancada.roll*pesoCarrera+.07*giro)
  cabeza.rotateY(-giro*.73-.53*contragiro+.056*sin(tiempo*1.6)*(1-andar))
  cabeza.rotateZ(-.092*apuntado)
  cabeza.rotateX(-inclinar*.78-.97*zancada.pitch*pesoCarrera-.62*pitch*apuntado)

  // El pecho sigue la aceleración y se inclina hacia el interior de la
  // curva. La mirada anticipa el giro sin mover la raíz ni los pies de IK.
  const delta=a-(rumboPrevio??a),segundos=max(.001,dt)
  const viraje=atan2(sin(delta),cos(delta))
  const natural=(1-aire)*(1-peso)*(1-trepa)*(1-max(apuntado,guardia,golpe))
  const objetivoCurva=abs(viraje)>1.2?0:max(-1,min(1,viraje/segundos*.26))
  curva+=(objetivoCurva-curva)*(1-exp(-dt*9))
  impulso+=(max(-1,min(1,(velocidad-velPrevia)/segundos*.1))-impulso)*(1-exp(-dt*11))
  rumboPrevio=a;velPrevia=velocidad
  arrastreBrazo+=(impulso-arrastreBrazo)*(1-exp(-dt*7))
  const ladeo=natural*curva*min(1,velocidad/4.5)
  // Al girar en el sitio conservar el rumbo de la suela apoyada y
  // recolocar sólo un pie por vez. El paso se acorta al retomar la marcha.
  const quietud=(1-andar)*natural*(puerta?0:1)
  if(quietud<.08||abs(viraje)>1.2){
   apoyoGiro=-1
   for(const l of lados){l.pivote=0;l.alzar=0}
  }else{
   for(const l of lados)l.pivote=max(-.65,min(.65,l.pivote+viraje))
   if(apoyoGiro<0){
    const a=abs(lados[0].pivote),b=abs(lados[1].pivote)
    if(max(a,b)>.21){
     apoyoGiro=abs(a-b)<.02?(viraje>0?1:0):a>b?0:1
     tiempoGiro=0
    }
   }
   if(apoyoGiro>=0){
    const l=lados[apoyoGiro],antes=tiempoGiro
    tiempoGiro=min(1,antes+dt*(5.2+2*abs(curva)))
    l.alzar=sin(PI*tiempoGiro)**2
    l.pivote*=(1-paso(tiempoGiro))/max(.00001,1-paso(antes))
    if(tiempoGiro===1)apoyoGiro=-1
   }
  }
  // Descansar el peso sobre un pie sin mover las plantas ni el punto físico.
  const descanso=quietud
  const balanceo=descanso*(.66*sin(.81*tiempo)+.34*sin(1.13*tiempo+.34))
  const carga=quietud*(lados[1].alzar-lados[0].alzar)+.73*balanceo
  cadera.position.x+=.021*carga
  cadera.rotateZ(-.026*carga)
  cuello+=(mirada-cuello)*(1-exp(-dt*10))
  const mirar=cuello*natural*(puerta?0:1)
  torso.rotateY(-.23*mirar);cabeza.rotateY(-.64*mirar)
  const pulsoAire=tiempo*1.57+.29*sin(tiempo*.67)
  const respirar=(.019*sin(pulsoAire)+.004*sin(pulsoAire*2))*(1-andar)*natural
  cabeza.rotateX(.034*descanso*Math.cos(tiempo*1.17)+.013*balanceo)
  espalda.rotateY(.046*balanceo)
  const empuje=natural*impulso*.17
  const frenar=max(0,-impulso)*natural
  cadera.position.z-=.035*frenar
  torso.rotateZ(.035*carga)
  cabeza.rotateZ(-.025*carga)
  espalda.rotateZ(.118*ladeo);torso.rotateZ(.078*ladeo)
  // La pelvis sigue la zancada y los hombros giran en sentido contrario.
  const hombros=.061*natural*pesoCarrera*intensidad*sin(ang+.26)
  torso.rotateY(hombros);cabeza.rotateY(-.78*hombros)
  espalda.rotateX(.62*empuje+respirar);torso.rotateX(.38*empuje-.38*respirar)
  torso.rotateY(-.095*curva*natural)
  cabeza.rotateY(-.16*curva*natural)
  cabeza.rotateX(-.71*empuje-.62*respirar)
  cabeza.rotateZ(-.12*ladeo)

  const apoyo=.492
  // Parado, la pierna está casi recta: los 4 mm que baja el clip Idle
  // doblaban la rodilla 13°. Se conserva un tercio del vaivén.
  const quieto=alturaCadera+.3*(origen.y-alturaCadera)
  let y=mezcla(mezcla(quieto,origen.y-.015,andar),zancada.y,pesoCarrera)-.087*aterrizaje-.038*frenar
  // Flexionar las rodillas sin desplazar la planta. El peso va atrás y
  // el tronco compensa la flexión al llevar el arma al hombro.
  y=mezcla(y,alturaCadera-.011,aire)-bajo*(.33+.012*andar*cos(2*ang))
  cadera.position.z-=.092*bajo
  inv.copy(cadera.quaternion).invert()
  huella(0,0,salto,0,.48+.1*salto,.4+.12*salto,.34/(1+2*salto))
  for(const l of lados){
   const p=(fase+.75+l.i*.5)%1,vuelo=paso((p-apoyo)/(1-apoyo)),pieCarrera=carrera.pies[l.i]
   const talon=1-paso(min(p,1-p)/.11)
   const punta=pulso(p,apoyo-.14,apoyo+.05,apoyo+.102,apoyo+.36)
   const r=(punta*.53-talon*.15)*andar*(1-.65*bajo)
   const [pivote,suela]=contactoPaso(r)
   // El talón apoya ~28 cm delante de la cadera y la pierna de atrás se
   // extiende hasta ~15°: antes, con el apoyo más adelantado, la cadera
   // bajaba 7 cm en el doble apoyo y las rodillas iban dobladas.
   const recorrido=(apoyo*.4-p+vuelo)*ciclo*andar
   const z=.092*bajo+l.k*.086*bajo+recorrido*avancePie-l.k*m.huellaX*sin(l.pivote)*quietud
   const subir=(.069-.024*bajo)*sin(PI*vuelo)*(1.39-.87*vuelo)*andar+.054*l.alzar*quietud
   l.lateral=l.k*.059*bajo+max(-.20,min(.20,-recorrido*cruzar))
   const altura=pivote*sin(r)-suela*cos(r)+subir
   v.copy(l.muslo.position).applyQuaternion(cadera.quaternion)
   l.z=z+pivote*(1-cos(r))-suela*sin(r)-v.z
   l.y=altura-v.y;l.r=r
   const limite=l.y+Math.sqrt(max(0,(l.A+l.B-.001)**2-l.z*l.z))
   y=min(y,mezcla(mezcla(limite,carrera.alcance(l),pesoCarrera),alturaCadera+.154,aire))
   huella(l.i+1,mezcla(l.k*m.huellaX,pieCarrera.x,pesoCarrera),salto,mezcla(z-.092*bajo,pieCarrera.z,pesoCarrera)+m.huellaZ,
    .156,.27,.61*(1-aire)*exp(-13*mezcla(subir+abs(r)*.07,pieCarrera.subir+abs(pieCarrera.r)*.07,pesoCarrera)))
  }
  // La cadera sube a lo sumo 1.2 m/s: al soltar el pie de atrás en un
  // arranque el límite de alcance saltaba 5 cm en un cuadro. Bajar no se
  // limita para que el pie apoyado siga en el piso.
  if(alturaPrevia>0&&dt>0)y=min(y,alturaPrevia+1.2*dt)
  alturaPrevia=y
  if(peso){
   // Apoyar primero el pecho, subir la pelvis y finalmente extender
   // las piernas. La raíz física permanece sobre la trayectoria de salto.
   const alto=alta?-.095+.365*paso(o.fase/.88):.33
   const avance=alta?.34-.07*rodilla:.29+.32*(pose.z-.34)
   y=mezcla(y,max(.19,min(alturaCadera,pose.y+alto)),peso)
   cadera.position.z+=peso*max(-.26,min(.095,pose.z-avance))
   cadera.position.x-=peso*(alta?.025:.155*lado)
  }
  cadera.position.y=y
  for(const l of lados){
   const {i,k,A,B}=l,d=y-l.y,L=hypot(d,l.z),a=atan2(l.z,d)
   const u=l.alfa-a-acos(max(-1,min(1,(A*A+L*L-B*B)/(2*A*L))))
   const w=l.beta-a+acos(max(-1,min(1,(B*B+L*L-A*A)/(2*B*L))))
   const levantar=paso((vertical+4)/8),lider=i===guiaSalto
   const musloAire=mezcla(lider?-.69-.51*levantar:.14-.27*levantar,lider?-.39:-.1,preparar)
   l.muslo.rotation.set(mezcla(u,musloAire,aire),0,k*(.027+.088*aire)+l.lateral,'ZXY')
   l.muslo.quaternion.premultiply(inv)
   l.tibia.rotation.x=mezcla(w-u,mezcla(lider?1.05:1.34,lider?.54:.65,preparar),aire)
   l.pie.rotation.set(mezcla(l.r-w,.32-.24*preparar,aire),k*.069+l.pivote*quietud,-k*.027-l.lateral)
   carrera.resolver(l,pesoCarrera)
   if(peso){
    // En el paso lateral, ambas piernas van al lado opuesto a la
    // mano de apoyo. En la trepa se monta una rodilla antes de la otra.
    const guia=k!==lado
    const recoger=alta?(guia?max(.32,rodilla):paso((o.fase-.77)/.23)):1
    const muslo=alta?mezcla(-.18,guia?-1.27:-1.97,recoger):guia?-1.98:-1.63
    const abrir=alta?k*(.11+.38*recoger):-lado*(guia?.95:.68)
    objetivo.setFromEuler(euler.set(muslo,0,abrir,'XZY')).premultiply(inv)
    l.muslo.quaternion.slerp(objetivo,peso)
    l.tibia.rotation.x=mezcla(l.tibia.rotation.x,alta?mezcla(.74,2.38,recoger):guia?1.61:2.4,peso)
    l.pie.rotation.x=mezcla(l.pie.rotation.x,alta?.18:.17,peso)
   }
  }
  // El giro del tórax se compensa en los brazos cuando la acción se dirige
  // hacia delante. El equipo largo conserva su segundo punto de apoyo.
  inv.copy(cadera.quaternion).multiply(espalda.quaternion).multiply(torso.quaternion).invert()
  for(const {k,i,h,c,mano,eje} of lados){
   const swing=k*sin(ang+.04)*andar
   const atacar=arma?i*apuntado:(combo?i:1-i)*golpe
   const cubrir=arma?apuntado*.51:guardia
   const retroceso=arma?pulso(ataque,.24,.4,.435,.77):0
   const bombeo=carrera.pies[i].brazo
   // Braceo sagital al correr: el húmero va de ~15° delante y 28° atrás
   // trotando a ~25° y 40° a 5.25 m/s, codo cerca de 90°.
   let brazo=mezcla(.074+.36*swing,-.05+mezcla(.37,.56,intensidad)*bombeo,correr)
   let flex=mezcla(.31+.12*andar-.12*swing+.062*cos(tiempo*1.61+k),mezcla(1.47,1.53,intensidad)-.3*bombeo+.1*sin(ang-.24+i*PI),correr)
   brazo+=natural*(.22*arrastreBrazo-.085*impulso-.055*k*curva-.17*aterrizaje)
   flex+=.085*abs(ladeo)+.22*aterrizaje*natural
   brazo+=natural*pesoCarrera*(.09*impulso*bombeo-.11*k*ladeo)
   brazo=mezcla(brazo,.03+(i===guiaSalto?1:-1)*(.76-.49*preparar),aire)
   flex=mezcla(flex,1.25-.46*preparar,aire)
   brazo=mezcla(brazo,-1.03,trepa);flex=mezcla(flex,.53,trepa)
   brazo-=.24*bajo;flex+=.57*bajo
   brazo=mezcla(brazo,.19-.3*golpe-(arma?0:mira*(i?.47:.68)),cubrir)
   flex=mezcla(flex,1.94,cubrir)
   h.rotation.set(brazo,-k*(.03+.29*cubrir+.125*correr),k*(-.61+.062*correr+.31*aire+.13*cubrir),'XZY')
   euler.set(-PI/2+.088-(arma?pitch:0)+.12*retroceso,0,-k*(arma?.72:.883),'XZY')
   objetivo.setFromEuler(euler).premultiply(inv)
   h.quaternion.slerp(objetivo,atacar)
   c.quaternion.setFromAxisAngle(eje,-mezcla(flex,.15+.42*retroceso,atacar))
   mano.rotation.set(.046*k*cos(ang),-k*(.15+.19*cubrir),-.025*k)
   cerrar[i]=max(.24+.4*correr,cubrir,atacar,arma&&i?1:arma===2?.72:arma?.77*apuntado:0)
  }
  if(pose.agarre>0){
   pose.pecho.copy(torso.position).applyQuaternion(espalda.quaternion).add(espalda.position)
    .applyQuaternion(cadera.quaternion).add(cadera.position)
   for(const l of lados)if(alta||l.k===lado)cerrar[l.i]*=1-pose.agarre
  }
  equipo?.(arma,apuntado,pitch,ataque,ritmo,correr,aire,ang,inv,modelo,pose,bajo)
  if(puerta){
   const {flexion:k,alcance:r,lado,tropiezo:t}=puerta
   cadera.position.y-=.43*k+.085*r+.18*t
   cadera.rotateY(lado*.24*(puerta.pierna||0))
   cabeza.rotateX(.21*r+.1*k)
   espalda.rotateX(.21*k+.31*r+.38*t)
   torso.rotateY(-lado*.36*r);cabeza.rotateY(lado*.24*r)
   torso.rotateZ(lado*(.18*r+.22*t))
   for(const l of lados){
    const cerca=l.k===lado
    const levantar=(puerta.pierna||0)*(cerca?-.14:.46)
    l.muslo.rotation.x=mezcla(l.muslo.rotation.x,-1.42,k)-levantar-r*(cerca?.18:.26)-t*(cerca?.68:.28)
    l.tibia.rotation.x=mezcla(l.tibia.rotation.x,1.48,k)+levantar*1.22+r*(cerca?.33:.47)+.64*t
    l.h.rotateX(-r*(cerca?1.22:.52)-.74*k-.36*t)
    l.h.rotateZ(l.k*(.28*r+.66*t))
    l.c.rotateX(-.39*r-.38*k)
   }
  }
  return fase
 }}
}

// Un personaje a pie con las animaciones del jugador. persona es la clave de
// una persona realista de calle/ (PERSONA si se omite; policías 'policia01').
// medidas se llena al cargar: alturas en metros sobre la suela (cadera,
// tobillo, hombro, ojos, coronilla) y largo del brazo.
// armasReales: el avatar del jugador lleva la malla real del arma.
export function protagonista(T,scene,{persona,armasReales,sinEquipo=false}={}){
 const raiz=new T.Group(),medidas={},mediaVuelta=new T.Quaternion(0,1,0,0)
 raiz.name='Protagonista';raiz.visible=false
 raiz.userData.figuraSol=raiz.userData.reflejado=true
 // Las consultas explícitas y la primera pose visible siempre se resuelven.
 const propagar=raiz.updateMatrixWorld
 raiz.updateMatrixWorld=function(forzar){
  if(forzar||this.visible||this.userData.soloReflejo)propagar.call(this,forzar)
 }
 scene.add(raiz)
 let cuerpo,ultimo,parado=1,montura=null
 const listo=cargar(T,claveDe(persona)).then(modelo=>{
  Object.assign(medidas,modelo.medidas)
  cuerpo=animaciones(T,modelo,raiz,armasReales,sinEquipo)
  if(ultimo)actualizar(0,ultimo)
 })
 function actualizar(dt,estado){
  ultimo=estado
  raiz.visible=!!cuerpo&&estado.visible!==false
  if(!raiz.visible)return
  if(montura){montura=null;raiz.rotation.set(0,0,0)}
  raiz.position.set(estado.x,estado.y,estado.z)
  raiz.rotation.y=PI-estado.a
  return cuerpo.animar(min(.1,dt),estado)
 }
 // Sentado en una bicicleta o una moto de rides.js, ya puesta en su sitio. Dice si se encarga de dibujar al piloto.
 function montar(dt,q,v){
  const b=q.obj.userData.montura,andando=abs(v)>.35
  if(!cuerpo||!b)return false
  if(montura!==q){montura=q;parado=andando?0:1}
  parado=max(0,min(1,parado+(andando?-5:4)*dt))
  const k=paso(parado)
  const giro=q.obj.userData.wheels[0].rotation.x*PEDALEO
  if(!cuerpo.montar(b,giro/(2*PI),k))return false
  q.obj.userData.girarBielas?.(giro)
  // El ladeo va sobre el giro con que quedó al ubicarla, que no siempre se repite en cada cuadro.
  if(q.obj.rotation.z!==q.ladeada)q.derecha=q.obj.rotation.z
  q.obj.rotation.z=q.derecha+k*LADEO[b.moto?'moto':'bici'];q.ladeada=q.obj.rotation.z
  raiz.position.copy(q.obj.position)
  raiz.quaternion.copy(q.obj.quaternion).multiply(mediaVuelta)
  raiz.visible=!q.ocultaCapo
  return true
 }
 return {actualizar,montar,listo,raiz,medidas}
}
