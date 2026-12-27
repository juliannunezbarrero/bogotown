import {efectosVista} from './preferenciasVista.js'
import {plan} from './planificador.js'
import {ejeVirrey as eje} from './cauces.js'
import {altura,cargarPagina} from './relieve.js'
import {conRecorte,recorteBase,recortesDe} from './recortes.js'
import {occidental,oriental,arcosVirrey} from './plazasVirrey.js'

const {abs,ceil,cos,floor,max,min,sin}=Math
const mezcla=(a,b,t)=>a+(b-a)*t
const suave=x=>{const t=max(0,min(1,x));return t*t*(3-2*t)}
const inicio=eje[0][0],fin=eje.at(-1)[0]
const sur=441,norte=542
const cerca=(x,z,r=0)=>x>inicio-r&&x<fin+r&&z>sur-r&&z<norte+r
// Medio ancho entre coronas, medido en la ortofoto de 2025: el canal se angosta aguas arriba.
const anchos=[[-563,3.7],[60,3.7],[135,2.9],[180,2.8],[300,2.5],[450,2.1],[620,1.9],[1000,1.75],[1157,1.9]]
function medioAncho(x){
 let i=1
 while(i<anchos.length-1&&x>anchos[i][0])i++
 const [a,w]=anchos[i-1],[b,W]=anchos[i]
 return mezcla(w,W,(x-a)/(b-a))
}
export function perfil(x){
 let i=1
 while(i<eje.length-1&&x>eje[i][0])i++
 const [a,z]=eje[i-1],[b,Z]=eje[i]
 // El cauce se angosta al entrar bajo las dos plazas de la 15.
 const boca=x<95?.38*suave(1-abs(x-occidental)/12):.05*suave(1-abs(x-oriental)/12)
 const w=medioAncho(x)*(1+.07*sin(x*.018)+.05*sin(x*.046))*suave(min(x-inicio,fin-x)/6)*(1-boca)
 return [mezcla(z,Z,(x-a)/(b-a)),w]
}
export function enCauceVirrey(x,z,r=0){
 if(!cerca(x,z,r))return false
 const [a,w]=perfil(x)
 return w>0&&abs(z-a)<w+r
}
export function sendaVirrey(tipo,puntos){
 return tipo===9&&puntos.length>1&&puntos.every(([x,z])=>{
  if(x<inicio-.1||x>fin+.1||z<sur||z>norte)return false
  return abs(z-perfil(x)[0])<.24
 })
}

// Intersecciones de los senderos y calles georreferenciados con el eje.
const cruces=[[-549.55,529.70,1.251,5.18,1],[-520.48,521.15,-1.870,5.18,1],[-502.12,515.73,-1.92,5.25,1],
 [-494.50,513.54,1.251,1.31],[-303.48,490.05,-1.285,1.24],[-102.06,488.69,1.909,1.20],
 // Paso angosto que no está en OpenStreetMap. Se ve en la ortofoto distrital de 2025.
 [4.6,487.11,1.5,.62],
 [83.35,468.89,-1.604,1.38],[95.22,468.53,-1.604,5.18,1],[102.43,468.31,-1.557,1.42],
 [180.38,467.53,1.863,1.18],[344.88,464.93,-.992,1.19],[632.63,455.69,1.567,1.1],
 [635.18,455.56,1.578,3.60,1],[647.41,454.86,-1.584,1.42],[650.71,454.67,1.557,2.38,1],
 [654.48,454.45,-1.588,1.12],[911.97,453.63,-.785,1.25],[1007.34,452.75,1.640,1.09],
 [1011.60,452.92,-1.467,3.60,1]].map(([x,z,a,ancho,vial=0])=>{
  const u=cos(a),v=sin(a),largo=5.8/abs(v)
  return {x,z,u,v,ancho,vial,largo}
 })
const peatonales=cruces.filter(p=>!p.vial)
export const ejesPeatonalesVirrey=peatonales.map(({x,z,u,v,largo})=>[
 [x-u*largo,z-v*largo],[x+u*largo,z+v*largo]
])
const rejilla=new Map(),pasoCruces=36
for(const p of cruces)for(let i=floor((p.x-14)/pasoCruces);i<=floor((p.x+14)/pasoCruces);i++){
 if(!rejilla.has(i))rejilla.set(i,[])
 rejilla.get(i).push(p)
}
function encaje(p,x,z,r){
 const dx=x-p.x,dz=z-p.z,s=dx*p.u+dz*p.v
 return abs(s)<=p.largo+r&&abs(dz*p.u-dx*p.v)<=p.ancho+(p.vial?0:.04)-r
}
// La quebrada sigue bajo las dos plazas, entre los antepechos de plazasVirrey.js.
const cubierta=(x,r=0)=>x>=occidental+r&&x<=oriental-r
export function bloqueaVirrey(x,z,r,auto=false){
 if(!auto&&cubierta(x,r))return false
 if(!enCauceVirrey(x,z,r))return false
 for(const p of rejilla.get(floor(x/pasoCruces))||[]){
  if((!auto||p.vial)&&encaje(p,x,z,r))return false
 }
 return true
}
function cotaPuente(f,a,b){
 return mezcla(a,b,f)+.17+.13*sin(Math.PI*f)
}
function extremosPuente({x,z,u,v,largo}){
 return [altura(x-u*largo,z-v*largo),altura(x+u*largo,z+v*largo)]
}
export function apoyoVirrey(x,z){
 if(!cerca(x,z,8)||cubierta(x))return 0
 for(const p of rejilla.get(floor(x/pasoCruces))||[]){
  if(p.vial||!encaje(p,x,z,0))continue
  const s=(x-p.x)*p.u+(z-p.z)*p.v
  const r=suave((p.largo-abs(s))/.94)
  const [a,b]=extremosPuente(p)
  return (cotaPuente((1+s/p.largo)*.5,a,b)-altura(x,z)-.315)*r
 }
 return 0
}

export function recortarVirrey(T,mats){
 const suelos=['paving','pavers','grass','old','ladrilloVirrey'].map(n=>mats[n]).filter(Boolean)
 const variantes=new Map()
 let textura
 function preparar(){
  const nx=ceil(fin-inicio),nz=(norte-sur)*2,datos=new Uint8Array(nx*nz)
  for(let i=0;i<nx;i++){
   const x=inicio+(i+.5)*(fin-inicio)/nx
   if(cubierta(x))continue
   const [z,w]=perfil(x)
   const j0=max(0,floor((z-w-sur-1)*2)),j1=min(nz,ceil((z+w-sur+1)*2))
   for(let j=j0;j<j1;j++){
    const d=w-abs(sur+(j+.5)*.5-z)
    datos[j*nx+i]=Math.round(255*max(0,min(1,.5+d)))
   }
  }
  textura=new T.DataTexture(datos,nx,nz,T.RedFormat)
  textura.magFilter=textura.minFilter=T.LinearFilter
  textura.needsUpdate=true
 }
 function variante(original){
  if(!textura)preparar()
  return conRecorte(T,original,{tipo:'virrey',textura,mapa:new T.Vector4(inicio,sur,1/(fin-inicio),1/(norte-sur))})
 }
 return (g,i,j)=>{
  if(i< -2||i>5||j<2||j>3)return
  const locales=new Map()
  for(const o of g.children){
   const m=o.material
   if(!m?.customProgramCacheKey)continue
   const r=recortesDe(m)
   if(suelos.includes(m)){
    if(!variantes.has(m))variantes.set(m,variante(m))
    o.material=variantes.get(m)
   }else if(suelos.includes(recorteBase(m))&&r.length===1&&r[0].tipo==='carrilTM'){
    if(!locales.has(m))locales.set(m,variante(m))
    o.material=locales.get(m)
   }
  }
  if(locales.size){
   const liberar=g.userData.liberarCorteTM
   g.userData.liberarCorteTM=()=>{liberar?.();for(const m of locales.values())m.dispose()}
  }
 }
}

function sombraCauce([x,,z]){
 if(cubierta(x))return 1
 let sombra=0
 for(const p of rejilla.get(floor(x/pasoCruces))||[]){
  const dx=x-p.x,dz=z-p.z
  const ancho=abs(dz*p.u-dx*p.v),largo=abs(dx*p.u+dz*p.v)
  const huella=(1-suave((ancho-p.ancho*.77)/1.75))*(1-suave((largo-p.largo+.55)/1.1))
  sombra=max(sombra,huella)
 }
 return sombra
}

function lote(T){
 const pos=[],col=[],uv=[],idx=[],color=new T.Color()
 function cara(a,b,c,d,tono,cauce=null){
  const i=pos.length/3
  for(const [k,p] of [a,b,c,d].entries()){
   pos.push(...p)
   color.setHex(Array.isArray(tono)?tono[k]:tono)
   col.push(color.r,color.g,color.b)
   uv.push(cauce?sombraCauce(p):0,cauce?.[k]??5)
  }
  idx.push(i,i+1,i+2,i,i+2,i+3)
 }
 function malla(material,nombre){
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  g.setAttribute('color',new T.Float32BufferAttribute(col,3))
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  g.setIndex(idx);g.computeVertexNormals()
  const m=new T.Mesh(g,material)
  m.name=nombre;m.receiveShadow=true
  return m
 }
 return {cara,malla}
}

// Dos pendientes por texel. Una suma periódica de ondas cortas y largas
// da una textura continua al repetirla, sin trabajo de CPU por fotograma.
const texturasAgua=new WeakMap()
function sumarOnda(pendientes,onda,n,u,v,offset,dx,dz){
 const mascara=n-1
 for(let z=0,i=0;z<n;z++){
  let fase=z*v+offset
  for(let x=0;x<n;x++,fase+=u){
   const h=onda[fase&mascara]
   pendientes[i++]+=h*dx
   pendientes[i++]+=h*dz
  }
 }
}
function oleaje(T){
 if(texturasAgua.has(T))return texturasAgua.get(T)
 const n=128,onda=new Float32Array(n),pendientes=new Float32Array(n*n*2)
 for(let k=0;k<n;k++)onda[k]=sin(2*Math.PI*k/n)
 // Frecuencias enteras en el plano de la superficie. Dar más peso a las
 // crestas que cruzan el flujo y variar la orientación de las más finas.
 for(let k=0;k<48;k++){
  const frecuencia=2.4*2**(k/12),angulo=1.12*sin(k*2.4+.24)
  const u=Math.round(frecuencia*cos(angulo)),v=Math.round(frecuencia*sin(angulo))
  const peso=(1-.35*k/48)/Math.hypot(u,v)
  sumarOnda(pendientes,onda,n,u,v,k*k*23+k*17,u*peso,v*peso)
 }
 const rg=new Uint8ClampedArray(pendientes.length)
 for(let i=0;i<rg.length;i++)rg[i]=127.5+pendientes[i]*14
 const mapa=new T.DataTexture(new Uint8Array(rg.buffer),n,n,T.RGFormat)
 mapa.name='Pendientes del agua'
 mapa.wrapS=mapa.wrapT=T.RepeatWrapping
 mapa.generateMipmaps=true
 mapa.minFilter=T.LinearMipmapLinearFilter
 mapa.magFilter=T.LinearFilter
 mapa.needsUpdate=true
 texturasAgua.set(T,mapa)
 return mapa
}

export function materialAgua(T,reloj,tipo=0,sonda=null){
 const lago=tipo===2,quebrada=tipo===0
 // No hay volumen ni caras interiores. Basta una pasada de doble cara.
 const m=new T.MeshPhongMaterial({color:lago?0x344e48:0x32483b,shininess:105,specular:0x505652,
  opacity:lago?.87:.8,transparent:true,depthWrite:false,side:T.DoubleSide})
 m.forceSinglePass=true
 const mapa=oleaje(T),entorno=sonda?.value?.isCubeTexture?sonda:null
 m.customProgramCacheKey=()=>'agua-superficial-'+tipo+(entorno?'-entorno':'')
 m.onBeforeCompile=s=>{
  s.uniforms.corrienteVirrey=reloj
  s.uniforms.causticasAgua=efectosVista.causticas
  s.uniforms.ondasAgua={value:mapa}
  // Es la misma sonda de los vidrios. Su valor cambia con el cielo y
  // las capturas existentes, sin añadir cámaras ni renderizar reflejos.
  if(entorno)s.uniforms.entornoAgua=entorno
  s.vertexShader='varying vec2 uvRio; varying vec3 mundoRio;\n'+s.vertexShader.replace('#include <begin_vertex>',
   `#include <begin_vertex>
   mundoRio=(modelMatrix*vec4(position,1.)).xyz;
   // En estanques, distinguir los hilos de rebose por su normal sin
   // material ni lote adicional. La lámina horizontal no usa UV.
   uvRio=${lago?'vec2(1.-smoothstep(.74,.94,abs(normal.y)),0.)':'uv'};`)
  s.fragmentShader=`
   uniform float corrienteVirrey;
   uniform float causticasAgua;
   uniform sampler2D ondasAgua;
   ${entorno?'uniform samplerCube entornoAgua;':''}
   varying vec2 uvRio;
   varying vec3 mundoRio;
  `+s.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   float t=corrienteVirrey;
   vec2 p=mundoRio.xz;
   float orilla=${lago?'0.':'smoothstep(.56,1.,abs(uvRio.y))'};
   float sombra=${quebrada?'clamp(uvRio.x,0.,1.)':'0.'};
   // Una capa sigue la corriente y otra atraviesa la primera con el viento.
   // Las velocidades completan ciclos enteros al reiniciarse el reloj.
   vec2 flujo=${quebrada?'vec2(-p.x,uvRio.y*2.4)':lago?'mat2(.8,.6,-.6,.8)*p':'vec2(uvRio.x,uvRio.y*2.)'};
   ${lago?`
   // Ráfagas de viento sobre superficies extensas. El nivel de 32 × 32
   // de la misma textura desvía las crestas antes de que se repitan.
   vec2 viento=textureLod(ondasAgua,p*(1./173.)-t*vec2(1.,-1.)/1800.,2.).rg-.5;
   flujo+=viento*2.8;`:''}
   float avance=flujo.x-t*${lago?'.16':'.72'};
   vec2 largo=texture2D(ondasAgua,vec2(avance,flujo.y)*${lago?'.0625':'.125'}).rg-.5;
   vec2 corto=texture2D(ondasAgua,mat2(.8,-.6,.6,.8)*p*.52+t*vec2(.045,-.025)).rg-.5;
   vec2 pendiente=(largo*${lago?'(.255+.19*viento.x)':'.365'}+corto.yx*.185)*(1.-.37*orilla);
   vec3 nAgua=normalize(vec3(pendiente.x,1.,pendiente.y));
   vec3 vistaAgua=normalize(cameraPosition-mundoRio);
   float rasante=1.-clamp(dot(nAgua,vistaAgua),0.,1.);
   float f2=rasante*rasante;
   float fresnel=.073+.81*f2*f2*rasante;
   float luzAgua=(1.-.50*orilla)*(1.-.72*sombra);
   diffuseColor.rgb*=luzAgua*(.97+.28*largo.y+.21*corto.x);
   // Concentración aparente de la luz en el lecho. Las dos ondas deforman
   // la red de cáusticas y su huella en pantalla evita aliasing a distancia.
   vec2 fondoRio=flujo*5.2+largo*2.4+corto.yx*1.35;
   float pliegueRio=sin(fondoRio.x+sin(fondoRio.y))+sin(fondoRio.y+sin(fondoRio.x*.73));
   float focoRio=1.-smoothstep(.015,.19,abs(pliegueRio));
   float cercaRio=1.-smoothstep(.18,1.25,length(fwidth(fondoRio)));
   diffuseColor.rgb+=vec3(.067,.106,.081)*focoRio*cercaRio*luzAgua*causticasAgua*(1.-rasante);
   ${lago?`
   diffuseColor.rgb+=vec3(.21,.26,.28)*uvRio.x*(1.+corto.x);
   fresnel*=1.-.68*uvRio.x;`:`
   // Turbulencia discontinua junto a los taludes. Con los mipmaps
   // ambas pendientes tienden a cero y las motas desaparecen a distancia.
   float espuma=smoothstep(.30,.56,corto.y+.56*largo.x+.09*orilla);
   float borde=smoothstep(.89,.99,abs(uvRio.y)+largo.y*.095);
   diffuseColor.rgb+=vec3(.26,.29,.26)*(espuma*(.065+.55*orilla)+.19*borde)*luzAgua;`}
   diffuseColor.a+=fresnel*(1.-diffuseColor.a);
  `).replace('#include <normal_fragment_maps>',`
   #include <normal_fragment_maps>
   normal=mat3(viewMatrix)*nAgua;
  `).replace('#include <specularmap_fragment>',`
   #include <specularmap_fragment>
   specularStrength*=luzAgua;
  `).replace('#include <opaque_fragment>',`
   vec3 rAgua=reflect(-vistaAgua,nAgua);
   rAgua.y=max(.008,rAgua.y);
   vec3 reflejoAgua=${entorno?'textureLod(entornoAgua,rAgua,.78+.95*rasante).rgb':'vec3(.37,.52,.62)'};
   outgoingLight=mix(outgoingLight,reflejoAgua*luzAgua,fresnel);
   #include <opaque_fragment>
  `)
 }
 return m
}

function seccion(x){
 const [z,w]=perfil(x)
 const y=(altura(x,z-w-1)+altura(x,z+w+1))*.5
 const nivel=(2*y+altura(x-5,z)+altura(x+5,z))*.25-1.02-.15*sin(x*.012)
 const ribera=(s)=>{
  const base=altura(x,z+s*(w+.55))+.143
  const borde=max(base-.13,nivel+.57)
  return [[x,nivel-.26,z+s*w*.29],[x,nivel+.15,z+s*w*.68],
   [x,mezcla(nivel,borde,.73),z+s*w*.88],[x,borde,z+s*w],[x,base,z+s*(w+.55)]]
 }
 return {x,z,w,nivel,bordes:[ribera(-1),ribera(1)]}
}

// Losa de concreto con dos hiladas de ladrillo en cada junta y baranda verde de dos
// tubos sobre parales, como en las fotos de 2012, 2017 y 2025. No lleva barrotes.
function puente(b,p){
 const {x,z,u,v,ancho,largo}=p
 const [bajo,alto]=extremosPuente(p)
 const punto=(s,d,h=0)=>[x+s*u-d*v,cotaPuente((1+s/largo)*.5,bajo,alto)+h,z+s*v+d*u]
 function viga(a,c,d,D,h,H,tono){
  const A=punto(a,d,h),B=punto(a,D,h),C=punto(c,D,h),E=punto(c,d,h)
  const F=punto(a,d,H),G=punto(a,D,H),J=punto(c,D,H),K=punto(c,d,H)
  b.cara(F,G,J,K,tono);b.cara(A,E,C,B,tono)
  b.cara(A,F,K,E,tono);b.cara(B,C,J,G,tono)
  b.cara(A,B,G,F,tono);b.cara(E,K,J,C,tono)
 }
 const n=ceil(2*largo/2.35),l=2*largo/n,verde=0x2b5247,angosto=ancho<.8
 for(let i=0;i<n;i++){
  const a=-largo+i*l,c=a+l
  // Cuatro tramos por paño para que la losa siga la comba sin escalones.
  for(let k=0;k<4;k++)viga(a+l*k/4,a+l*(k+1)/4,-ancho,ancho,-.20,0,angosto?0xa07565:i%3===1?0xb0afa1:0xbab8ab)
  if(i&&!angosto)for(const s of [-.11,.11])viga(a+s-.1,a+s+.1,-ancho+.09,ancho-.09,-.001,.004,s>0?0x9a6251:0x8c584a)
  for(const s of [-1,1]){
   const d=s*(ancho-.055)
   for(const h of [.51,.97])for(let k=0;k<4;k++)viga(a+l*k/4,a+l*(k+1)/4,d-.024,d+.024,h,h+.048,verde)
   viga(a-.034,a+.034,d-.034,d+.034,0,1.03,verde)
   if(i===n-1)viga(c-.034,c+.034,d-.034,d+.034,0,1.03,verde)
  }
 }
 for(const s of [-1,1]){
  const a=(largo-1.4)*s
  viga(a-.23,a+.23,-ancho-.08,ancho+.08,-1.16,-.16,0x89887a)
 }
}
function arco(b,[x,z,a]){
 const u=cos(a),v=sin(a),y=altura(x,z)+.12,r=.024
 const p=(t,k,h)=>{const s=(.34+k)*cos(t),e=(.34+k)*1.9*sin(t);return [x+s*u-h*v,y+e,z+s*v+h*u]}
 for(let i=0;i<8;i++){
  const t=Math.PI*i/8,q=Math.PI*(i+1)/8
  for(const [k,h,K,H] of [[r,-r,r,r],[r,r,-r,r],[-r,r,-r,-r],[-r,-r,r,-r]])
   b.cara(p(t,k,h),p(q,k,h),p(q,K,H),p(t,K,H),0x2b5247)
 }
}

function construir(T,a,b,materiales){
 const solido=lote(T),agua=lote(T),grupo=new T.Group()
 const n=ceil((b-a)/3.25),muestras=new Set(Array.from({length:n+1},(_,i)=>mezcla(a,b,i/n)))
 for(const [x] of eje)if(x>a&&x<b)muestras.add(x)
 // Las estaciones alrededor de los puentes dan una transición corta a
 // la sombra sin consultar texturas ni añadir una pasada de iluminación.
 for(const {x,v,ancho} of cruces){
  for(const d of [0,-ancho*abs(v),ancho*abs(v)])if(x+d>a&&x+d<b)muestras.add(x+d)
 }
 const estaciones=[...muestras].sort((u,v)=>u-v).map(seccion)
 // Taludes en ladrillo, con pasto en la corona.
 const tonos=[0x4a4b42,0x755b50,0x8a6c60,0x80695a,0x70865b]
 for(let i=1;i<estaciones.length;i++){
  const A=estaciones[i-1],B=estaciones[i]
  // El agua es translúcida. Unir los pies de ambos taludes para que
  // se vea grava en lugar del cielo a través del centro del canal.
  solido.cara(A.bordes[0][0],A.bordes[1][0],B.bordes[1][0],B.bordes[0][0],
   0x625d4f,[-.26,-.26,-.26,-.26])
  for(const k of [0,1]){
   const C=A.bordes[k],D=B.bordes[k]
   for(let j=1;j<tonos.length;j++){
    const t=tonos[j-1],u=tonos[j],c=[t,u,u,t],d=[u,t,t,u]
    const s=C[j-1][1]-A.nivel,h=C[j][1]-A.nivel,S=D[j-1][1]-B.nivel,H=D[j][1]-B.nivel
    if(k)solido.cara(C[j-1],C[j],D[j],D[j-1],c,[s,h,H,S])
    else solido.cara(C[j],C[j-1],D[j-1],D[j],d,[h,s,S,H])
   }
  }
  const punto=(q,w)=>[q.x,q.nivel,q.z+q.w*.64*w]
  agua.cara(punto(A,-1),punto(A,1),punto(B,1),punto(B,-1),0xffffff,[-1,1,1,-1])
 }
 for(const p of peatonales)if(p.x>=a&&p.x<b&&!cubierta(p.x))puente(solido,p)
 for(const q of arcosVirrey)if(q[0]>=a&&q[0]<b)arco(solido,q)
 // Intradós bajo los pavimentos de las dos plazas. La corriente continúa.
 for(let x=occidental;x<oriental;x+=2){
  if(x<a||x>=b)continue
  const punto=(s,k)=>{const z=perfil(s)[0]+k*5;return [s,altura(s,z)+.10,z]}
  const e=min(x+2,oriental)
  solido.cara(punto(x,-1),punto(x,1),punto(e,1),punto(e,-1),0x686b67)
 }
 grupo.add(solido.malla(materiales.suelo,'Orillas y puentes del Virrey'),agua.malla(materiales.agua,'Quebrada del Virrey'))
 return grupo
}

export function virrey(T,scene,mats={}){
 const reloj={value:0},activos=new Map(),bloque=148
 // Los sectores cercanos comparten el reloj y dos materiales, sin
 // añadir otro recorrido de escena, partículas o texturas de simulación.
 mats.corriente=materialAgua(T,reloj,1,mats.sonda)
 mats.estanque=materialAgua(T,reloj,2,mats.sonda)
 // La piscina deja ver el revestimiento. Reutiliza el mismo programa,
 // reloj y mapa que los lagos, solo cambian color y transparencia.
 mats.piscina=materialAgua(T,reloj,2,mats.sonda)
 mats.piscina.color.setHex(0x367f90)
 mats.piscina.opacity=.43
 const suelo=new T.MeshLambertMaterial({vertexColors:true})
 suelo.customProgramCacheKey=()=>'mamposteria-virrey'
 suelo.onBeforeCompile=s=>{
  const variables='varying vec3 muroVirrey; varying vec2 orillaVirrey;\n'
  s.vertexShader=variables+s.vertexShader.replace('#include <begin_vertex>',
   '#include <begin_vertex>\n muroVirrey=position; orillaVirrey=uv;')
  s.fragmentShader=variables+s.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   vec2 uvPiedra=vec2(muroVirrey.x+muroVirrey.z*.77,muroVirrey.y);
   vec2 hilada=uvPiedra*vec2(1.6,3.4);
   hilada.x+=.5*mod(floor(hilada.y),2.)+.058*sin(uvPiedra.y*23.);
   hilada.y+=.062*sin(uvPiedra.x*13.6)+.024*sin(uvPiedra.x*31.);
   vec2 junta=min(fract(hilada),1.-fract(hilada));
   float grano=sin(uvPiedra.x*59.7+sin(uvPiedra.y*117.))*sin(uvPiedra.y*97.+muroVirrey.z*67.);
   float luz=.77+.32*fract(sin(dot(floor(hilada),vec2(19.7,27.3)))*1783.);
   vec3 n=normalize(cross(dFdx(muroVirrey),dFdy(muroVirrey)));
   float muro=smoothstep(.42,.82,1.-abs(n.y));
   float agua=orillaVirrey.y-.047*sin(uvPiedra.x*2.6)-.023*sin(uvPiedra.x*12.1);
   float mojado=1.-smoothstep(.04,.31,agua);
   float borde=(1.-smoothstep(.013,.063,abs(agua-.052)))*(.64+grano*.25);
   float mortero=1.-smoothstep(.01,.047,min(junta.x,junta.y));
   diffuseColor.rgb*=1.+.061*grano+muro*(luz-1.-.17*mortero);
   diffuseColor.rgb*=mix(vec3(1.),vec3(.59,.68,.49),mojado)*(1.-.21*borde)*(1.-.42*orillaVirrey.x);
  `)
 }
 const materiales={suelo,agua:materialAgua(T,reloj,0,mats.sonda)}
 let ultimoX=Infinity,ultimoZ=Infinity
 let preparando=null
 function actualizar(x,z,dt){
  reloj.value=(reloj.value+dt)%1800
  if(abs(x-ultimoX)+abs(z-ultimoZ)>=16)programar(x,z)
  // Los datos del MDT llegan juntos con la ciudad. El tramo más cercano
  // se dibuja primero y los demás reparten la geometría entre cuadros.
  let siguiente,distancia=Infinity
  for(const tramo of activos.values()){
   if(!tramo.listo||tramo.grupo)continue
   const d=abs(x-tramo.c)
   if(d<distancia){siguiente=tramo;distancia=d}
  }
  if(siguiente){
   siguiente.grupo=construir(T,siguiente.a,siguiente.b,materiales)
   scene.add(siguiente.grupo)
  }
 }
 function preparar(x,z){
  // Espera únicamente el primer tramo cercano y materializa esa malla antes
  // del primer cuadro tras una carga/teletransporte. El resto sigue incremental.
  if(preparando&&Math.hypot(x-preparando.x,z-preparando.z)<1)return preparando.promise
  programar(x,z)
  let tramoIndex,tramo,distancia=Infinity
  for(const [i,q] of activos){const d=Math.hypot(x-q.c,z-perfil(q.c)[0]);if(d<distancia){tramoIndex=i;tramo=q;distancia=d}}
  if(!tramo||distancia>408)return Promise.resolve()
  const promise=Promise.all([tramo.a,tramo.c,tramo.b].map(px=>cargarPagina(px,perfil(px)[0]))).then(()=>{
   tramo.listo=true
   if(!tramo.grupo&&activos.get(tramoIndex)===tramo){tramo.grupo=construir(T,tramo.a,tramo.b,materiales);scene.add(tramo.grupo)}
  }).catch(()=>{if(activos.get(tramoIndex)===tramo)activos.delete(tramoIndex);ultimoX=Infinity}).finally(()=>{if(preparando?.promise===promise)preparando=null})
  preparando={x,z,promise};return promise
 }
 function programar(x,z){
  ultimoX=x;ultimoZ=z
  const deseados=new Set()
  const lejos=plan.lejos
  if(cerca(x,z,360+lejos)){
   for(let i=max(0,floor((x-inicio-330-lejos)/bloque));i<=min(ceil((fin-inicio)/bloque)-1,floor((x-inicio+330+lejos)/bloque));i++){
    const a=inicio+i*bloque,b=min(a+bloque,fin),c=(a+b)*.5
    if(Math.hypot(x-c,z-perfil(c)[0])>408+lejos)continue
    deseados.add(i)
    if(activos.has(i))continue
    const tramo={a,b,c,grupo:null,listo:false}
    activos.set(i,tramo)
    Promise.all([a,c,b].map(x=>cargarPagina(x,perfil(x)[0]))).then(()=>{tramo.listo=true},()=>{
     if(activos.get(i)===tramo){activos.delete(i);ultimoX=Infinity}
    })
   }
  }
  for(const [i,tramo] of activos){
   if(deseados.has(i))continue
   if(tramo.grupo){scene.remove(tramo.grupo);for(const m of tramo.grupo.children)m.geometry.dispose()}
   activos.delete(i)
  }
 }
 return {actualizar,preparar,anticipar:[suelo,materiales.agua]}
}
