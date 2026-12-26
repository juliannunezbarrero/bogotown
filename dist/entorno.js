import {loteEspejo,planosPendientes,dentro} from './loteEspejo.js'
// Mallas locales para las vistas secundarias. Se reutiliza la geometría de la
// calle en memoria. Cada lote se compacta una vez al entrar en el radio cercano.
// Se descartan caras subpíxel y se guardan dos proyecciones de la normal por vértice.
// Los lotes no contienen ningún material que vuelva a leer un espejo.
import {gemelas} from './gemelas.js'
import {R} from './nivelGrafico.js'
import {aireSimpleGLSL,luzAire} from './atmosfera.js'
import {esMovil} from './moviles.js'
import {luzReflejo} from './luzDelDia.js'
import {lejana,uniformsLejana,solLejanoGLSL} from './sombraLejana.js'
import {soltarAlSubir,desplegar} from './soltar.js'
import {cota} from './soloProfundidad.js'
import {brillo} from './brillo.js'

// Color medio, lineal, de las texturas que la copia no lee. El color de vértice
// de estos materiales lleva una ganancia (corregirAlbedo) que cuenta con ella:
// sin la media, el concreto reflejado salía seis veces más claro que el real.
const medias={red_bricks_04:[.126,.050,.019],red_brick:[.277,.138,.086],concrete_wall_004:[.180,.172,.126],
 concrete_pavement_02:[.243,.203,.162],concrete_floor_02:[.201,.169,.115],red_brick_pavers:[.176,.051,.032],
 cesped:[.156,.119,.049],cortezas:[.254,.180,.110]}

import {plan} from './planificador.js'
// Los arreglos a medio crecer se sueltan ya: por cada cuadra eran varios MiB
// que se quedaban ocupados hasta que pasara el recolector.
const soltarArreglo=a=>{a.buffer.transfer?.(0)}
// Fuera de prepararLote: una función nacida allá deja vivo todo lo de allá mientras exista la copia.
const aliasColor={get(){return this._colorsTexture}}
export function entorno(T,scene,copia,camera,mats,planos,ligero,multiple=false,rayos=null,enlazar=null){
 const solCiudad=scene.children.find(o=>o.isDirectionalLight&&o.castShadow)?.shadow
 const reloj=scene.userData?.reloj
 const u={
  faseSolar:{value:reloj?.fase||new T.Vector2(0,1)},
  planoExcluido:{value:new T.Vector4(0,0,0,1)},
  profundidad:{value:null},vistaSol:{value:new T.Matrix4()},haySol:{value:0},
  tarde:{value:0},hoja:{value:mats.oak.map},rama:{value:mats.ash.map},copa:{value:null},
  reja:{value:null},placa:{value:null},cieloLejano:{value:mats.env},
  ladrillo:{value:mats.brick.map},asfalto:{value:mats.road.map},baldosa:{value:mats.paving.map},
  haciaSol:{value:new T.Vector3()},solRef:luzReflejo.solRef,cieloRef:luzReflejo.cieloRef,sueloRef:luzReflejo.sueloRef
 }
 Object.assign(u,luzAire,{brumaEspejo:{value:1}})
 // La sombra de las torres más allá del mapa cercano, la misma de la calle.
 const conLejana=!ligero&&lejana.instalada
 if(conLejana)Object.assign(u,{mapaLejano:uniformsLejana.mapaLejano,matrizLejana:uniformsLejana.matrizLejana,ajusteLejano:uniformsLejana.ajusteLejano})
 // Media propia entre la de la textura que sí pone la copia según el tipo.
 const uno=[1,1,1],entre=(a,b)=>a.map((v,i)=>v/b[i])
 const aporte=new Map([
  [mats.clay,entre(medias.red_brick,medias.red_bricks_04)],[mats.cement,medias.concrete_wall_004],
  [mats.trunk,medias.cortezas],[mats.grass,medias.cesped],
  [mats.old,entre(medias.concrete_floor_02,medias.concrete_pavement_02)],
  [mats.pavers,entre(medias.red_brick_pavers,medias.concrete_pavement_02)]
 ])
 aporte.delete(undefined)
 const acabado=new T.ShaderMaterial({uniforms:u,side:T.DoubleSide,
  vertexShader:`
  attribute vec3 tono,detalle;
  attribute vec2 sol;
  uniform vec2 faseSolar;
  uniform vec3 solRef,cieloRef,sueloRef;
  uniform mat4 vistaSol;
  varying vec3 rgb,directa,coord,proyeccion;
  varying vec3 rayoSecundario;
  void main(){
   rayoSecundario=position-cameraPosition;
   coord=detalle;
   proyeccion=(vistaSol*vec4(position,1.)).xyz;
   // sol.y es la componente vertical de la normal.
   rgb=tono*mix(sueloRef,cieloRef,.5+.5*sol.y);
   directa=tono*max(0.,dot(sol,faseSolar))*solRef;
   gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }`,
  fragmentShader:aireSimpleGLSL+`
  uniform float brumaEspejo;
  uniform sampler2D hoja,rama,copa,ladrillo,asfalto,baldosa,reja,placa;
  uniform float tarde;
  #include <packing>
  uniform sampler2D profundidad;
  uniform vec4 planoExcluido;
  uniform samplerCube cieloLejano;
  varying vec3 rayoSecundario;
  uniform vec3 haciaSol;
  uniform float haySol;
  varying vec3 rgb,directa,coord,proyeccion;
  // Aprovechar el mapa de sombra estático de la ciudad, sin repetir el
  // pase de profundidad por cada una de las seis direcciones del entorno.
  ${conLejana?solLejanoGLSL:''}
  float visibilidad(){
   float lejos=.86;
   ${conLejana?'if(ajusteLejano.x>.5)lejos=mix(.04,1.,solLejano(rayoSecundario+cameraPosition+haciaSol));':''}
   vec3 q=proyeccion;
   vec2 uv=abs(q.xy-.5);
   float borde=max(uv.x,uv.y);
   if(haySol<.5||borde>=.49||q.z<=.0||q.z>=1.)return lejos;
   float fondo=${cota('texture2D(profundidad,q.xy)')};
   float sombra=smoothstep(.00012,.00044,q.z-fondo);
   return mix(1.-sombra*.96,lejos,smoothstep(.355,.49,borde));
  }
  void main(){
   int tipo=int(coord.z+.5);
   vec2 st=coord.xy;
   // La fachada reflejada también devuelve parte del cielo. Esta segunda
   // reflexión usa el cielo ya residente para no realimentar el propio espejo.
   vec3 normalPanel=cross(dFdx(rayoSecundario),dFdy(rayoSecundario));
   vec2 huella=fwidth(st);
   vec3 c=rgb+directa*visibilidad();
   if(tipo>=1&&tipo<=3){
    vec4 hojas=tipo==1?texture2D(hoja,st):tipo==2?texture2D(rama,st):texture2D(copa,st);
    if(hojas.a<.33)discard;
    c*=hojas.rgb*${brillo.activo?'(tipo==3?vec3(2.,1.85,1.85):vec3(1.23))':'1.23'};
   }else if(tipo==4)c*=textureLod(ladrillo,st,2.).rgb;
   else if(tipo==5)c*=textureLod(asfalto,st,3.).rgb;
   else if(tipo==6)c*=textureLod(baldosa,st,2.5).rgb;
   else if(tipo==7){
    vec2 q=fract(st);
    float k=fract(dot(floor(st),vec2(.319,.473)));
    // Sin filtrar, las ventanas lejanas hormigueaban en el cubo y
    // de ahí en cada vidrio. Al no resolverse quedan en su media.
    vec2 b=abs(q-.5),w=.5*max(huella,vec2(.001));
    float lejano=smoothstep(.3,.9,max(huella.x,huella.y));
    vec2 v=1.-smoothstep(vec2(.37,.31)-w,vec2(.37,.31)+w,b);
    float vano=mix(v.x*v.y,.459,lejano),prendida=mix(step(.76,k),.24,lejano);
    k=mix(k,.5,lejano);
    vec3 vidrio=vec3(.032,.059,.076)+k*vec3(.12,.14,.16);
    c=mix(c,mix(vidrio,c,.115)+tarde*(1.-smoothstep(.04,.28,haciaSol.y/.9))*prendida*vec3(.39,.23,.076),vano);
   }else if(tipo==8||tipo==11){
    vec3 N=normalPanel*inversesqrt(max(1.e-18,dot(normalPanel,normalPanel)));
    // Un paño paralelo unos centímetros por delante del espejo no debe
    // tapar su propia imagen. Conservar montantes, marcos y paredes opacas.
    if(tipo==8&&abs(dot(N,planoExcluido.xyz))>.995 &&
       dot(planoExcluido,vec4(rayoSecundario+cameraPosition,1.))<.50)discard;
    vec3 I=normalize(rayoSecundario),R=reflect(I,N);
    float angulo=1.-min(1.,abs(dot(N,I)));
    vec3 cielo=min(textureLod(cieloLejano,R,1.15).rgb,vec3(4.));
    vec3 tinte=mix(vec3(.61,.78,.91),vec3(.39,.34,.52),tarde);
    float luz=smoothstep(-.01,.32,R.y);
    c=vec3(.025,.042,.062)+.27*c+(luz*(.39+.46*angulo*angulo))*cielo*tinte;
   }
   else if(tipo==9||tipo==10){
    vec4 recorte=tipo==9?texture2D(reja,st):texture2D(placa,st);
    if(recorte.a<(tipo==9?.214:.37))discard;
    c*=recorte.rgb;
   }
   // El alfa del destino opaco guarda la distancia radial en metros.
   // 1 se reserva para el cielo. No hace falta otro destino de profundidad.
   float metros=length(rayoSecundario);
   if(brumaEspejo>.5)c=aireSimple(c,metros);
   gl_FragColor=vec4(c,metros/(metros+16.));
  }`
 })
 // Three guarda la variante activa en el material. Intercalar celdas
 // simples y lotes no debe recalcular las claves en cada cara del cubo.
 const agrupado=multiple?new T.ShaderMaterial({uniforms:u,side:T.DoubleSide,
  vertexShader:acabado.vertexShader,fragmentShader:acabado.fragmentShader}):null
 const frente=reloj?.oeste||new T.Vector3(-1,0,0),poniente=reloj?.cenit||new T.Vector3(0,1,0)
 const a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3(),e=new T.Vector3(),h=new T.Vector3()
 const normal=new T.Vector3(),centro=new T.Vector3(),identidad=new T.Matrix4()
 const cerca=ligero?58:86,celda=multiple?18:36,lotes=new Map(),sujetos=new Set(),fijos=new Set()
 // Hasta dónde puede dibujar un espejo. Las cuadras a más de 150 m sólo se copian
 // cuando una fachada lejana las pide: adelantarlas todas frenaría la llegada de la calle.
 const alcance=ligero?100:1000,anticipado=ligero?100:135
 let radioActivo=cerca,cuadro=0
 function clase(m){
  if(m===mats.oak)return 1
  if(m===mats.ash)return 2
  if(m===mats.follaje)return 3
  if(m===mats.brick||m===mats.clay)return 4
  if(m===mats.road)return 5
  if(m===mats.paving||m===mats.old||m===mats.pavers||m===mats.ladrilloVirrey)return 6
  if(m===mats.urbano)return 7
  if(m.userData.espejo)return m.userData.soloEntorno?11:8
  if(m===mats.hierro21)return 9
  if(m===mats.placas21)return 10
  return 0
 }
 // Un frente entero puede ocupar una sola celda y acabar
 // dibujado seis veces. Acotar tramos consecutivos del índice original sin
 // cambiar el orden, la distancia de dibujo ni duplicar los vértices.
 const familiasSimples=new Map(),recortables=new Set()
 const vista=new T.Frustum(),vp=new T.Matrix4(),previo=copia.onBeforeRender
 if(ligero||multiple)copia.onBeforeRender=function(renderer,escena,lente,destino){
  previo.call(this,renderer,escena,lente,destino)
  vista.setFromProjectionMatrix(vp.multiplyMatrices(lente.projectionMatrix,lente.matrixWorldInverse))
  for(const familia of familiasSimples.values())familia.preparar(lente,vista,vp)
  // Hacer el mismo recorte antes de construir la lista de dibujo. Un lote
  // vacío no necesita ordenar, enlazar atributos ni cargar uniformes.
  for(const m of recortables){
   m._multiDrawCount=0
   m.visible=m.userData.cantidad>0&&m.layers.test(lente.layers)&&
    vista.intersectsSphere(m.boundingSphere)&&recortarLote(m)
  }
 }
 function acotar(g,desde=0){
  const tramos=[],idx=g.index.array,p=g.attributes.position
  // Antes de agrupar con Three, la posición abre el buffer entrelazado.
  const datos=p.data.array,salto=p.data.stride,paso=96*3
  for(let i=0;i<idx.length;i+=paso){
   const fin=Math.min(idx.length,i+paso),caja=new T.Box3()
   let xl=Infinity,xh=-Infinity,yl=Infinity,yh=-Infinity,zl=Infinity,zh=-Infinity
   for(let j=i;j<fin;j++){
    const k=idx[j]*salto,x=datos[k],y=datos[k+1],z=datos[k+2]
    xl=Math.min(xl,x);xh=Math.max(xh,x)
    yl=Math.min(yl,y);yh=Math.max(yh,y)
    zl=Math.min(zl,z);zh=Math.max(zh,z)
   }
   caja.min.set(xl,yl,zl);caja.max.set(xh,yh,zh)
   tramos.push({inicio:desde+i,fin:desde+fin,caja:caja.expandByScalar(.035)})
  }
  return tramos
 }
 function recortarSimple(){
  // Sin multi_draw conservamos una llamada por objeto, quitando sólo
  // el prefijo y el sufijo que quedan fuera de la cámara de este pase.
  const tramos=this.userData.tramos
  let i=0,j=tramos.length-1
  while(i<=j&&!vista.intersectsBox(tramos[i].caja))i++
  while(j>i&&!vista.intersectsBox(tramos[j].caja))j--
  if(i>j)this.geometry.setDrawRange(0,0)
  else this.geometry.setDrawRange(tramos[i].inicio,tramos[j].fin-tramos[i].inicio)
 }
 function sinCambios(){}
 function recortarLote(m){
  // El shader de este lote lee posiciones del mundo. No usa gl_DrawID,
  // matrices de instancia ni textura de indirección. Sólo hacen falta los
  // intervalos, fusionados en orden de aparición cuando son contiguos.
  const bytes=m.geometry.index.array.BYTES_PER_ELEMENT
  const inicios=m._multiDrawStarts,cuentas=m._multiDrawCounts
  let n=0,ultimo=-1
  const {activas,cantidad}=m.userData
  for(let i=0;i<cantidad;i++){
   const celda=activas[i]
   if(!vista.intersectsSphere(celda.esfera))continue
   const mascara=celda.caja?planosPendientes(celda.caja,vista.planes):63
   if(mascara<0)continue
   if(!mascara){
    // La celda completa ya forma un intervalo consecutivo en el búfer.
    const inicio=celda.tramos[0].inicio,fin=celda.tramos.at(-1).fin
    if(ultimo===inicio)cuentas[n-1]+=fin-inicio
    else{inicios[n]=inicio*bytes;cuentas[n++]=fin-inicio}
    ultimo=fin
    continue
   }
   for(const t of celda.tramos){
    if(!dentro(t.caja,vista.planes,mascara))continue
    if(ultimo===t.inicio)cuentas[n-1]+=t.fin-t.inicio
    else{inicios[n]=t.inicio*bytes;cuentas[n++]=t.fin-t.inicio}
    ultimo=t.fin
   }
  }
  m._multiDrawCount=n
  return n>0
 }
 // El alcance de un espejo depende del tamaño que ocupa en pantalla, no
 // del radio de las copias del cubo. Registrar sólo el vidrio de cada grupo
 // ya cargado, tras asentar el relieve y actualizar su matriz de mundo.
 const pendientes=new Set(),fachadas=new Map(),limites=new WeakMap()
 let vidrios=null
 function* anticiparVidrios(raiz){
  const hojas=[]
  raiz.traverse(o=>{
   const m=o.material
   if(o.isMesh&&!o.isInstancedMesh&&!o.isSkinnedMesh&&m?.userData?.espejo&&!m.userData.soloEntorno&&m.visible)hojas.push(o)
  })
  for(const o of hojas){yield* planos.anticipar(o);yield}
 }
 function registrar(raiz){
  const hojas=[]
  raiz.traverse(o=>{
   const m=o.material,g=o.geometry
   if(!o.isMesh||o.isInstancedMesh||o.isSkinnedMesh||!g.attributes.position||
      !m?.userData?.espejo||m.userData.soloEntorno||!m.visible)return
   if(!g.boundingBox)g.computeBoundingBox()
   // Usar los límites de la malla de vidrio. El suelo suele extender la
   // caja de toda la tesela 256 m, aunque las ventanas cubran sólo un lado.
   planos.agregar(o,g.boundingBox.clone().applyMatrix4(o.matrixWorld))
   hojas.push(o)
  })
  if(hojas.length)fachadas.set(raiz,hojas)
 }
 function liberarPlanos(o){
  const hojas=fachadas.get(o)
  if(!hojas)return
  for(const m of hojas)planos.quitar(m)
  fachadas.delete(o)
 }
 // BatchedMesh copia a atributos separados al agregar la geometría.
 // Desentrelazar una vez por vértice para que Three copie en bloque, en
 // vez de leer y escribir cada componente a través de los dos atributos.
 // Sólo se presta memoria durante la llamada síncrona a addGeometry.
 function agregarCelda(mesh,g,temporal,reserva){
  const {array:a,count:n}=g.attributes.position
  const p=reserva.subarray(0,3*n),t=reserva.subarray(3*n,6*n)
  const d=reserva.subarray(6*n,9*n),s=reserva.subarray(9*n,11*n)
  for(let i=0,j=0,k=0;i<n*11;i+=11,j+=3,k+=2){
   p[j]=a[i];p[j+1]=a[i+1];p[j+2]=a[i+2]
   t[j]=a[i+3];t[j+1]=a[i+4];t[j+2]=a[i+5]
   d[j]=a[i+6];d[j+1]=a[i+7];d[j+2]=a[i+8]
   s[k]=a[i+9];s[k+1]=a[i+10]
  }
  temporal.setAttribute('position',new T.BufferAttribute(p,3))
  temporal.setAttribute('tono',new T.BufferAttribute(t,3))
  temporal.setAttribute('detalle',new T.BufferAttribute(d,3))
  temporal.setAttribute('sol',new T.BufferAttribute(s,2))
  temporal.setIndex(g.index)
  temporal.boundingSphere=g.boundingSphere
  return mesh.addGeometry(temporal)
 }
 // Misma esfera que computeBoundingSphere sobre el atributo intercalado.
 // Recorrer los datos contiguos sin reconstruir un Vector3 por vértice.
 function esferaCelda(d,n){
  let l=Infinity,b=Infinity,f=Infinity,r=-Infinity,h=-Infinity,t=-Infinity
  for(let i=0;i<n;i+=11){
   const x=d[i],y=d[i+1],z=d[i+2]
   l=Math.min(l,x);b=Math.min(b,y);f=Math.min(f,z)
   r=Math.max(r,x);h=Math.max(h,y);t=Math.max(t,z)
  }
  const c=new T.Vector3((l+r)*.5,(b+h)*.5,(f+t)*.5)
  let radio=0
  for(let i=0;i<n;i+=11){
   const x=d[i]-c.x,y=d[i+1]-c.y,z=d[i+2]-c.z
   radio=Math.max(radio,x*x+y*y+z*z)
  }
  return new T.Sphere(c,Math.sqrt(radio))
 }
 // Cada tesela se dibuja con una sola llamada, incluso con varios materiales.
 function* prepararLote(grupo){
  const bloques=new Map(),cuenta=[0,0]
  let usados=0
  // Conservar los índices de la malla. Un vértice puede caer en más de una
  // celda, por lo que el índice local sólo vale para la última celda que lo usó.
  let tabla=new Uint32Array(2048),propia=new Uint32Array(2048)
  // En multi_draw cada celda necesita sus cajas y atributos de vértices.
  // Ceder también por número de celdas en fachadas muy fragmentadas.
  const carasPorPaso=multiple?768:2048,indicesPorPaso=multiple?4096:8192
  const umbral=ligero?.009:.0025
  // Normal y color de una cuadra pueden estar plegados (soltar.js): se abren sólo mientras se lee la malla.
  const desplegado=a=>{
   const f=a?.isInterleavedBufferAttribute?a.data:a
   if(!f?.plegado)return a
   const arr=desplegar(f)
   return f===a?new T.BufferAttribute(arr,a.itemSize,a.normalized):new T.InterleavedBufferAttribute(new T.InterleavedBuffer(arr,f.stride),a.itemSize,a.offset,a.normalized)
  }
  function* leer(o){
   if(!o.isMesh||o.isInstancedMesh||o.isSkinnedMesh)return
   const g=o.geometry,m=o.material
   if(!g.index||!g.attributes.position||!m?.color||!m.visible||m.isShadowMaterial||m.userData?.sinReflejo)return
   const tipo=clase(m),mat=o.matrixWorld,[fr,fg,fb]=aporte.get(m)??uno
   const base={r:m.color.r*fr,g:m.color.g*fg,b:m.color.b*fb}
   const {position:p,uv}=g.attributes,n=desplegado(g.attributes.normal),color=desplegado(g.attributes.color)
   if(!n||!color||(!tipo&&(m.transparent||m.alphaTest>0)))return
   const idx=g.index.array
   const local=mat.equals(identidad)
   // La ciudad entrega atributos Float32 separados. Evitar decodificar
   // cada componente en esa ruta, conservando los formatos de otros modelos.
   const plano=(a,k)=>a?.array instanceof Float32Array&&!a.isInterleavedBufferAttribute&&!a.normalized&&a.itemSize===k?a.array:null
   const xyz=plano(p,3),normales=plano(n,3),rgb=plano(color,3),textura=plano(uv,2)
   // Camino rápido para los atributos compactos de Batch (Int8/Int16 en normales y Uint16 en color).
   const normalesEmp=!normales&&(n.array instanceof Int8Array||n.array instanceof Int16Array)&&!n.isInterleavedBufferAttribute&&n.normalized&&n.itemSize===4?n.array:null
   const rgb16=!rgb&&color.isInterleavedBufferAttribute&&color.data.array instanceof Uint16Array&&color.data.stride===4&&color.offset===0&&color.normalized&&color.itemSize===3?color.data.array:null
   const br=base.r/65535,bg=base.g/65535,bb=base.b/65535
   if(p.count>tabla.length){
    soltarArreglo(tabla);soltarArreglo(propia)
    tabla=new Uint32Array(p.count)
    propia=new Uint32Array(p.count)
   }else propia.fill(0,0,p.count)
   const suelo=tipo===5||tipo===6||m===mats.grass||m===mats.paint
   const corte=tipo>=1&&tipo<=3?.04:(tipo===8||tipo===11)?.0009:umbral
   // Las caras suelen tener la misma normal en sus cuatro vértices.
   // Compartir la proyección de luz, sin redondear antes de escribirla.
   let nx=NaN,ny,nz,luzX,luzY
   function vertice(dest,v,i){
    if(propia[i]===dest.id)return tabla[i]
    const j3=3*i
    if(normales||normalesEmp){
     const s=normales?j3:4*i,arr=normales||normalesEmp
     const x=arr[s],y=arr[s+1],z=arr[s+2]
     if(nx!==x||ny!==y||nz!==z){
      normal.set(nx=x,ny=y,nz=z)
      if(local)normal.normalize()
      else normal.transformDirection(mat)
      luzX=normal.dot(frente);luzY=normal.dot(poniente)
     }
    }else{
     normal.fromBufferAttribute(n,i)
     if(local)normal.normalize()
     else normal.transformDirection(mat)
     luzX=normal.dot(frente);luzY=normal.dot(poniente)
    }
    const x=textura?textura[i*2]:uv?uv.getX(i):0,y=textura?textura[i*2+1]:uv?uv.getY(i):0
    if(dest.n===dest.d.length){
     const nueva=new Float32Array(dest.n*2);nueva.set(dest.d);soltarArreglo(dest.d);dest.d=nueva
    }
    const t=dest.d,j=dest.n;dest.n+=11
    t[j]=v.x;t[j+1]=v.y;t[j+2]=v.z
    if(rgb){t[j+3]=base.r*rgb[j3];t[j+4]=base.g*rgb[j3+1];t[j+5]=base.b*rgb[j3+2]}
    else if(rgb16){const j4=4*i;t[j+3]=br*rgb16[j4];t[j+4]=bg*rgb16[j4+1];t[j+5]=bb*rgb16[j4+2]}
    else{t[j+3]=base.r*color.getX(i);t[j+4]=base.g*color.getY(i);t[j+5]=base.b*color.getZ(i)}
    t[j+6]=x;t[j+7]=y;t[j+8]=tipo===7&&y<0&&y>=-15?0:tipo
    t[j+9]=luzX;t[j+10]=luzY
    propia[i]=dest.id
    return tabla[i]=j/11
   }
   const detalles=g.index.detallesFoto
   let ultimoId,ultimoBloque,tramo=0
   for(let i=0;i<idx.length;i+=3){
    if(detalles&&i===detalles[tramo]){
     i=detalles[tramo+1]-3
     tramo+=2
     continue
    }
    if(usados>=carasPorPaso){usados=0;yield}
    usados++
    const ia=idx[i],ib=idx[i+1],ic=idx[i+2]
    if(xyz){a.fromArray(xyz,ia*3);b.fromArray(xyz,ib*3);c.fromArray(xyz,ic*3)}
    else{a.fromBufferAttribute(p,ia);b.fromBufferAttribute(p,ib);c.fromBufferAttribute(p,ic)}
    if(!local){a.applyMatrix4(mat);b.applyMatrix4(mat);c.applyMatrix4(mat)}
    if(e.subVectors(b,a).cross(h.subVectors(c,a)).lengthSq()<corte)continue
    const x=Math.round((a.x+b.x+c.x)/(celda*3)),z=Math.round((a.z+b.z+c.z)/(celda*3))
    const planta=multiple&&!suelo?Math.round((a.y+b.y+c.y)/45):0
    const id=((x*2048+z)*1024+planta)*2+Number(suelo)
    let bloque=id===ultimoId?ultimoBloque:bloques.get(id)
    if(!bloque){
     bloque={id:bloques.size+1,d:new Float32Array(11*64),n:0,indices:new Uint32Array(96),ni:0,suelo}
     bloques.set(id,bloque);cuenta[+suelo]++
    }
    ultimoId=id;ultimoBloque=bloque
    if(bloque.ni===bloque.indices.length){
     const dobles=new Uint32Array(bloque.ni*2);dobles.set(bloque.indices);soltarArreglo(bloque.indices);bloque.indices=dobles
    }
    const j=bloque.ni,out=bloque.indices
    out[j]=vertice(bloque,a,ia)
    out[j+1]=vertice(bloque,b,ib)
    out[j+2]=vertice(bloque,c,ic)
    bloque.ni+=3
   }
  }
  if(grupo===fijos)for(const o of fijos)yield* leer(o)
  else{
   const hojas=[]
   grupo.traverseVisible(o=>{if(o.isMesh)hojas.push(o)})
   for(const o of hojas)yield* leer(o)
  }
  yield
  usados=0
  const mallas=[],familias=[[],[]],simples=[],envios=[],sueltos=[]
  for(const bloque of bloques.values()){
   const {d,n,suelo,indices,ni}=bloque
   // Los lotes grandes copian la vista intermedia al consolidarse. Los
   // pequeños conservan sus propios buffers después de ceder los originales.
   const agrupar=(multiple||ligero)&&cuenta[+suelo]>=4
   const g=new T.BufferGeometry(),v=new T.InterleavedBuffer(agrupar?d.subarray(0,n):d.slice(0,n),11)
   for(const [k,i,l] of [['position',0,3],['tono',3,3],['detalle',6,3],['sol',9,2]])
    g.setAttribute(k,new T.InterleavedBufferAttribute(v,l,i))
   const Tipo=n/11<65535?Uint16Array:Uint32Array
   const idx=indices.subarray(0,ni)
   g.setIndex(new T.BufferAttribute(agrupar?idx:new Tipo(idx),1))
   if(rayos&&!suelo)envios.push(bloque)
   else sueltos.push(d,indices)
   g.boundingSphere=esferaCelda(d,n)
   familias[+suelo].push(g)
   usados+=ni
   if(usados>=indicesPorPaso){usados=0;yield}
  }
  bloques.clear()
  yield
  // Las celdas comparten atributos y material. WEBGL_multi_draw permite
  // dibujar las que caen dentro de cada cara del cubo en una sola llamada.
  for(const [capa,geometrias] of familias.entries()){
   if(!geometrias.length)continue
   function montar(mesh){
    mesh.matrixAutoUpdate=mesh.matrixWorldAutoUpdate=false
    mesh.layers.set(capa)
    mallas.push(mesh)
   }
   if(ligero&&!multiple&&geometrias.length>=4){
    const familia=yield* loteEspejo(T,geometrias,acotar,acabado,cerca)
    simples.push(familia)
    montar(familia.malla)
    continue
   }
   if(!multiple||geometrias.length<4){
    for(const g of geometrias){
     const mesh=new T.Mesh(g,acabado)
     if(ligero){
      mesh.userData.tramos=acotar(g)
      mesh.onBeforeRender=recortarSimple
     }
     montar(mesh)
    }
    continue
   }
   let nv=0,ni=0,maximo=0
   for(const g of geometrias){
    const n=g.attributes.position.count
    nv+=n;ni+=g.index.count
    maximo=Math.max(maximo,n)
   }
   yield
   const mesh=new T.BatchedMesh(geometrias.length,nv,ni,agrupado)
   mesh.sortObjects=false
   const temporal=new T.BufferGeometry(),reserva=new Float32Array(maximo*11)
   const celdas=mesh.userData.celdas=[]
   const recortable=mesh._multiDrawStarts&&mesh._multiDrawCounts&&'_multiDrawCount' in mesh
   mesh.userData.cercanas=[]
   mesh.userData.activas=[]
   mesh.userData.cantidad=0
   usados=0
   for(const g of geometrias){
    const k=agregarCelda(mesh,g,temporal,reserva),id=mesh.addInstance(k)
    const {center,radius}=g.boundingSphere
    const celda={id,center,radius,limite:(cerca+radius)**2,maximo:(alcance+radius)**2,d2:0,visible:true}
    if(recortable){
     celda.esfera=g.boundingSphere
     celda.tramos=acotar(g,mesh.getGeometryRangeAt(k).indexStart)
     if(celda.tramos.length>1){
      celda.caja=new T.Box3()
      for(const t of celda.tramos)celda.caja.union(t.caja)
     }
    }
    celdas.push(celda)
    usados+=g.index.count
    if(usados>=indicesPorPaso||celdas.length%48===0){usados=0;yield}
   }
   // La versión local de Three usa estos tres campos para multi_draw.
   // Si se reemplaza por otra, mantener la ruta estándar como respaldo.
   if(recortable){
    const n=mesh.userData.celdas.reduce((s,c)=>s+c.tramos.length,0)
    mesh._multiDrawStarts=new Int32Array(n)
    mesh._multiDrawCounts=new Int32Array(n)
    mesh.onBeforeRender=sinCambios
    mesh.frustumCulled=false // se comprueba en la copia antes de cada pasada
   }
   // Three r178 crea la clave con _colorsTexture y la contrasta con
   // colorTexture. Sin el alias, null !== undefined invalida cada dibujo
   // (también en los lotes que no se recortan).
   if(!('colorTexture' in mesh)&&'_colorsTexture' in mesh)Object.defineProperty(mesh,'colorTexture',aliasColor)
   mesh.computeBoundingSphere()
   montar(mesh)
  }
  // Todas las mallas tienen ya su propia copia. Lo de `envios` se cede al hilo de los rayos.
  for(const a of sueltos)soltarArreglo(a)
  soltarArreglo(tabla);soltarArreglo(propia)
  // La copia se dibuja por primera vez en la pasada del espejo, a menudo
  // con varios MiB de una vez. Sus atributos suben por tramos en la cola
  // de fondo, sin retrasar la cuadra; la copia entra al espejo al estar lista.
  // Nadie vuelve a leerla: no queda otra copia en JavaScript. Si se pierden los gráficos se rehace desde la escena (restaurar).
  for(const m of mallas){soltarAlSubir(T,m.geometry);scene.userData.encolarSubida?.(null,m.geometry)}
  return {mallas,simples,envios}
 }
 // Preparar la nueva copia dentro del presupuesto de generación de la
 // tesela. Nada se incorpora al espejo ni al BVH hasta que la ciudad
 // publique el grupo. Una generación cancelada no deja datos activos.
 // Cada lote en espera puede ser dueño de búferes WebGL aunque no se
 // haya dibujado. Mantenerlos enumerables hasta activarlos o desecharlos.
 const preparados=new Map()
 let anticipo=null
 function* prepararEspejo(g,origen=camera.position){
  if(g.parent||!g.visible||preparados.has(g))return
  g.updateMatrixWorld()
  if(planos.anticipar)for(const o of g.children){
   const m=o.material
   if(o.isMesh&&m?.visible&&m.userData?.espejo&&!m.userData.soloEntorno){
    yield* planos.anticipar(o)
    yield
   }
  }
  const caja=new T.Box3().setFromObject(g)
  limites.set(g,caja)
  if(caja.distanceToPoint(origen)>anticipado+16)return
  preparados.set(g,yield* prepararLote(g))
  return true
 }
 const anterior=scene.userData.prepararEspejo
 // La ciudad puede cancelar una tarea antes de scene.add (sin childremoved).
 prepararEspejo.cancelar=descartarPreparado
 scene.userData.prepararEspejo=prepararEspejo
 // Los atributos de una copia preparada ya están en la GPU (o no hay cola).
 function copiaLista(grupo){
  const lista=scene.userData.subidaLista,lote=preparados.get(grupo)
  return !lista||!lote||lote.mallas.every(m=>lista(m.geometry))
 }
 function compactar(grupo,soloPlano=false){
  let lote=preparados.get(grupo)
  if(!lote){
   // Escena inicial, salto de mapa o grupo externo a la ciudad.
   const tarea=grupo===fijos&&anticipo?anticipo:enCurso.get(grupo)??prepararLote(grupo)
   enCurso.delete(grupo)
   let paso
   const terminar=()=>{do{paso=tarea.next()}while(!paso.done)}
   if(scene.userData.subidaSinTope)scene.userData.subidaSinTope(terminar)
   else terminar()
   if(grupo===fijos)anticipo=null
   lote=paso.value
  }
  preparados.delete(grupo)
  const {mallas,simples,envios}=lote,estructuras=[]
  for(const familia of simples)familiasSimples.set(familia.malla,familia)
  for(const mesh of mallas){
   if(mesh.onBeforeRender===sinCambios)recortables.add(mesh)
   copia.add(mesh)
  }
  for(const {d,n,indices,ni} of envios)estructuras.push(rayos.alta(d,n,indices,ni,true))
  return {mallas,soloPlano,estructuras}
 }
 // Una celda cargada hace varias cuadras puede entrar por primera vez en
 // el alcance de un espejo sin cambiar de nivel de detalle. Consumir su
 // generador por turnos, compartiendo un presupuesto entre todos los paños.
 const enCurso=new Map()
 let salto=true,hasta=0,prevX=Infinity,prevZ=Infinity
 function activar(o,soloPlano=false){
  // Todas las copias se preparan por turnos (antes sólo las calles fijas:
  // un conjunto con módulo propio costaba 8 ms en un solo cuadro). Al menos
  // un paso por llamada, para que un radio mayor del espejo también avance.
  // En celular la cuadra ya soltó sus copias (ciudad.js): si no se preparó para los espejos al armarse, de aquí saldría vacía.
  // Entra al reflejo cuando ciudad.js la rehace, avisada por `sinEspejo`.
  if(o.userData.sinCopias&&!preparados.has(o))return
  if(!salto&&!preparados.has(o)){
   let pasos=enCurso.get(o)
   if(!pasos){pasos=prepararLote(o);enCurso.set(o,pasos)}
   do{
    const paso=pasos.next()
    if(paso.value!==undefined&&paso.value===scene.userData.pausaSubida)break
    if(paso.done){
     preparados.set(o,paso.value)
     enCurso.delete(o)
     break
    }
   }while(performance.now()<hasta)
   if(!preparados.has(o))return
  }
  if(!salto&&!copiaLista(o))return
  lotes.set(o,compactar(o,soloPlano))
 }
 function descartarPreparado(o){
  const lote=preparados.get(o)
  if(!lote)return
  preparados.delete(o)
  // Los lotes en espera aún no están en familiasSimples ni en el BVH.
  for(const familia of lote.simples)familia.liberar()
  for(const m of lote.mallas){
   if(m.isBatchedMesh)m.dispose()
   else if(!lote.simples.some(f=>f.malla===m))m.geometry.dispose()
  }
 }
 function retirar(o){
  if(enCurso.has(o)){enCurso.get(o).return();enCurso.delete(o)}
  if(o===fijos&&anticipo){anticipo.return();anticipo=null}
  descartarPreparado(o)
  const grupo=lotes.get(o)
  if(!grupo)return
  if(grupo.estructuras)rayos?.baja(grupo.estructuras)
  for(const m of grupo.mallas){
   copia.remove(m)
   const familia=familiasSimples.get(m)
   if(familia){familia.liberar();familiasSimples.delete(m)}
   else if(m.isBatchedMesh){recortables.delete(m);m.dispose()}
   else m.geometry.dispose()
  }
  lotes.delete(o)
 }
 const lejanas=gemelas(T,copia,u,acabado.fragmentShader,frente,poniente,clase,aporte,enlazar)
 function incluir(o){
  if(!ligero&&lejanas.incluir(o))return
  if(o.userData.soloSubida||esMovil(o)||o.isLight||o.isInstancedMesh)return
  if(o.isMesh){
   if(o.material?.userData?.espejo&&!o.material.userData.soloEntorno)pendientes.add(o)
   if(o.geometry.attributes.color){retirar(fijos);fijos.add(o)}
  }else if(o.isGroup){
   sujetos.add(o)
   pendientes.add(o)
  }
 }
 // Las altas y bajas anidadas de una copia reutilizan el evento de
 // Three. Conservar el hijo original para los demás oyentes de la calle.
 const alta=e=>{const child=e.child;try{incluir(child)}finally{e.child=child}}
 const baja=e=>{
  const child=e.child
  try{
   if(lejanas.retirar(child))return
   pendientes.delete(child);liberarPlanos(child)
   sujetos.delete(child);limites.delete(child)
   if(fijos.delete(child))retirar(fijos)
   retirar(child)
  }finally{e.child=child}
 }
 scene.children.forEach(incluir)
 scene.addEventListener('childadded',alta);scene.addEventListener('childremoved',baja)
 function actualizar(hour){
  lejanas.actualizar();u.brumaEspejo.value=R.bruma
  u.copa.value=mats.follaje?.map||mats.ash.map
  u.reja.value=mats.hierro21?.map||mats.ash.map
  u.placa.value=mats.placas21?.map||mats.ash.map
  u.haySol.value=solCiudad?.map&&solCiudad.intensity!==0&&hour===u.tarde.value?1:0
  if(u.haySol.value){
   u.profundidad.value=solCiudad.map.texture
   u.vistaSol.value.copy(solCiudad.matrix)
  }
  u.tarde.value=hour
  if(reloj?.rumbo)u.haciaSol.value.copy(reloj.rumbo).multiplyScalar(.9)
  const p=camera.position
  // La ciudad añade una tesela terminada por turno. Sólo procesar las
  // altas pendientes, nunca volver a extraer paños al entrar o salir del cubo.
  // Un grupo por cuadro. Extraer los paños de vidrio de un conjunto puede
  // costar varios ms: adelantarlo por turnos y registrar al terminar.
  for(const o of pendientes)if(o.visible){
   if(planos.anticipar){
    if(vidrios?.o!==o){vidrios?.pasos.return();vidrios={o,pasos:anticiparVidrios(o)}}
    const t0=performance.now(),fin=t0+plan.turno(1,.3)
    let listo=false
    do{if(vidrios.pasos.next().done){listo=true;break}}while(performance.now()<fin)
    plan.gastar(performance.now()-t0)
    if(!listo)break
    vidrios=null
   }
   registrar(o);pendientes.delete(o);break
  }
  const dx=Math.abs(p.x),dz=Math.abs(p.z+115)
  // Un viaje desde el mapa debe presentar el destino completo en el
  // primer cuadro, igual que la entrada inicial.
  salto=Math.hypot(p.x-prevX,p.z-prevZ)>30
  const margen=Math.max(dx-276,dz-315)
  const avance=Math.max(Math.abs(prevX)-276,Math.abs(prevZ+115)-315)-margen
  prevX=p.x;prevZ=p.z
  if(dx>458||dz>475){
   if(anticipo||lotes.has(fijos)||preparados.has(fijos))retirar(fijos)
  }else if(fijos.size&&!lotes.has(fijos)){
   const dentro=margen<0
   // Mantener los 80 m habituales a pie. Aprovechar la franja exterior
   // sólo al aproximarse rápido. Al alejarse se pausa el generador.
   // Ni siquiera al cruzar se vacía de golpe salvo un viaje desde el mapa.
   const anticipar=margen<80||(!salto&&avance>.12)
   if(anticipar&&!(dentro&&salto)&&!preparados.has(fijos)){
    anticipo??=prepararLote(fijos)
    const t0=performance.now(),fin=t0+plan.turno(dentro?1.65:1,.3)
    do{
     const paso=anticipo.next()
     if(paso.value!==undefined&&paso.value===scene.userData.pausaSubida)break
     if(paso.done){
      preparados.set(fijos,paso.value);anticipo=null
      // Los lotes del núcleo ya están completos antes de entrar en su
      // radio. Adelantar sus atributos sin partir el dibujo del espejo.
      if(!dentro)for(const m of paso.value.mallas)
       if(m.isBatchedMesh)scene.userData.anticiparEspejo?.(m)
      break
     }
    }while(performance.now()<fin)
    plan.gastar(performance.now()-t0)
   }
   if(dentro&&(salto||preparados.has(fijos)&&copiaLista(fijos)))lotes.set(fijos,compactar(fijos))
  }
  // Las copias de las fachadas comparten el presupuesto común del cuadro.
  const t1=performance.now()
  hasta=t1+plan.turno(1.65,.3)
  for(const o of sujetos){
   if(!o.visible)continue
   let caja=limites.get(o)
   if(!caja){caja=new T.Box3().setFromObject(o);limites.set(o,caja)}
   const distancia=caja.distanceToPoint(p)
   // Pedirla con margen: en carro una cuadra conserva su nivel hasta 240 m, pero su copia se suelta a los 120.
   if(distancia<cerca+37&&o.userData.sinCopias&&!lotes.has(o)&&!preparados.has(o))o.userData.sinEspejo=true
   if(distancia<cerca+12){
    const lote=lotes.get(o)
    if(!lote)activar(o)
    else lote.soloPlano=false
   }
   // A pie se sueltan antes: la copia de una cuadra pesa casi lo que ella.
   if(distancia>Math.max(cerca+60,(ligero||mats.enVuelo?.value>0?alcance:Math.max(500,R.hasta))+20))retirar(o)
   else if(distancia>=cerca+12&&enCurso.has(o))activar(o,true)
  }
  plan.gastar(performance.now()-t1)
  cuadro++
  ubicar(cerca)
 }
 function ubicar(radio){
  const p=camera.position
  // Una fachada distante puede devolver objetos más allá del cubo.
  // Reutilizar la misma copia para todos los espejos. El margen de 8 m
  // queda dentro de la distancia de descarga en los dos perfiles.
  // Las copias que ya empezaron por un radio mayor siguen avanzando en cada
  // llamada; antes sólo daban un paso cuando el radio crecía.
  for(const o of sujetos){
   if(!o.visible||lotes.has(o)||!(radio>radioActivo||enCurso.has(o)))continue
   const caja=limites.get(o)
   if(caja&&caja.distanceToPoint(p)<radio+8)activar(o,true)
  }
  radioActivo=radio
  for(const [o,grupo] of lotes){
   const activo=o.visible!==false&&(!grupo.soloPlano||radio>cerca)
   for(const m of grupo.mallas){
    const familia=familiasSimples.get(m)
    if(familia){familia.ubicar(p,activo,radio);continue}
    if(m.isBatchedMesh){
     const datos=m.userData,{celdas,cercanas,activas}=datos
     // La distancia a la cámara principal es la misma para las seis
     // caras y todos los vidrios del cuadro. Una nueva alta en mitad
     // de un pase también tiene que calcularla antes de dibujar.
     if(activo&&datos.cuadro!==cuadro){
      datos.cuadro=cuadro
      let n=0
      for(const celda of celdas){
       celda.d2=p.distanceToSquared(celda.center)
       if(celda.d2<celda.maximo)cercanas[n++]=celda
       else if(celda.visible){
        celda.visible=false
        m.setVisibleAt(celda.id,false)
       }
      }
      datos.n=n
     }
     let cantidad=0
     if(activo)for(let i=0;i<datos.n;i++){
      const celda=cercanas[i]
      const visible=celda.d2<(radio===cerca?celda.limite:(radio+celda.radius)**2)
      if(visible!==celda.visible){
       celda.visible=visible
       m.setVisibleAt(celda.id,visible)
      }
      if(visible)activas[cantidad++]=celda
     }
     datos.cantidad=cantidad
     m.visible=cantidad>0
     continue
    }
    const s=m.geometry.boundingSphere
    if(!s)continue
    centro.copy(s.center).sub(p)
    m.visible=activo&&centro.lengthSq()<(radio+s.radius)**2
   }
  }
 }
 actualizar.excluirVidrio=(n,c,radio=cerca)=>{
  const v=u.planoExcluido.value
  if(n)v.set(n.x,n.y,n.z,c)
  else v.set(0,0,0,1)
  const elegido=n?Math.min(alcance,Math.max(cerca,radio)):cerca
  if(elegido!==radioActivo)ubicar(elegido)
 }
 // Gráficos recuperados: las copias ya no tienen con qué volver a subir. Se rehacen como al llegar de un viaje.
 actualizar.restaurar=()=>{
  for(const o of [...enCurso.keys(),...preparados.keys(),...lotes.keys()])retirar(o)
  retirar(fijos)
  prevX=prevZ=Infinity
 }
 actualizar.dispose=()=>{
  scene.removeEventListener('childadded',alta);scene.removeEventListener('childremoved',baja)
  for(const o of enCurso.keys())retirar(o)
  for(const o of preparados.keys())descartarPreparado(o)
  for(const o of lotes.keys())retirar(o)
  for(const o of fachadas.keys())liberarPlanos(o)
  retirar(fijos)
  pendientes.clear();sujetos.clear();fijos.clear()
  if(scene.userData.prepararEspejo===prepararEspejo){
   if(anterior)scene.userData.prepararEspejo=anterior
   else delete scene.userData.prepararEspejo
  }
  if(ligero||multiple)copia.onBeforeRender=previo
  agrupado?.dispose();acabado.dispose()
 }
 return actualizar
}
