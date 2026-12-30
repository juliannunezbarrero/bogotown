// Coches de bebé por el andén y el parque, empujados por la mamá, el papá o la
// niñera, y alguno quieto junto a una banca con el adulto meciéndolo.
// El coche es "Pram-lowpoly" de canzian (CC BY 4.0, ver source/bebes) con el
// bebé insinuado: cabeza, gorro y cobija. Todos los coches son una sola malla
// instanciada; las ruedas giran en el sombreador. El adulto es una persona
// realista animada por protagonista.js; aquí solo se le ponen las manos en el
// manubrio (dos huesos por brazo, como el arma en tercera persona).
//
// Recorrido: un circuito en forma de estadio sobre el andén. El eje trasero
// del coche sigue la curva (no derrapa) y el adulto la misma curva 0,78 m
// atrás, de frente a su propio avance: los dos giran sin deslizarse de lado.
// Ida por el carril cercano al bordillo y vuelta por el de adentro; las
// vueltas en U caben en andenes de unos 2,3 m o más. Si un peatón viene por
// el mismo carril, el conjunto se corre de lado (o espera) para no cruzarlo.
import {T,scene,camera,mobile} from './render.js'
import {altura} from './relieve.js'
import {bloqueo,fueraCalzada,carrilParalelo} from './espacio.js'
import {hueco94,islote94} from './hundido.js'
import {invasionTM} from './carrilTM.js'
import {sueloDePie} from './personajes.js'
import {protagonista} from './protagonista.js'
import {parquesDatos} from './parquesDatos.js'
import {streetX} from './barrio.js'

const {sin,cos,atan2,hypot,min,max,abs,PI,sqrt}=Math
const paso=t=>t<=0?0:t>=1?1:t*t*(3-2*t)
const hash=(a,b,c=0)=>(Math.imul(Math.round(a*131)^Math.imul(Math.round(b*197),2654435761)^Math.imul(c,40503),2246822519)>>>0)
// Medidas del coche en su marco (avanza a +Z, origen en el piso bajo el puño).
const EJE=.35,FRENTE=.78+.2,MEDIO=.29,ADULTO=.76,PUNO=.96,MANOS=.125
const VEL=.92,CURVA=.68
// Se buscan circuitos una cuadra por delante. Reservar un metro para el
// adulto detrás del eje, el frente del coche y el avance del primer cuadro.
const LIMITE=mobile?2:3,ENTRADA=mobile?43:56,RADIO=ENTRADA+14,SALIDA=RADIO+10
// Personas fijas por puesto (dos en móvil: las que ya carga la calle allí).
const PERSONAS=mobile?['mujer07','hombre17']:['mujer07','hombre17','mujer14']
const TELAS=[0x2b2d33,0x3d4a5c,0x6b6f75,0xb8a68a,0x5a2f3a,0x4f5b45,0xc9a3a6,0x1f3f4a,0x8b8f94]
const COBIJAS=[0xf2ede4,0xbfd8ea,0xf0c8cf,0xe9e3c9,0xd6d6d6,0xc8e0c8]

// Bancas de los parques: [x,z,ángulo]; el frente mira a (-sen a, cos a).
const bancas=[]
for(const piezas of Object.values(parquesDatos))for(const [tipo,x,z,a=0] of piezas)if(tipo==='banca')bancas.push([x,z,a])
for(const [x,z] of [[402,-187.9],[402.2,-183.5],[398.5,-179.5],[408.3,-176.4]])bancas.push([x,z,x>402.1?PI/2:-PI/2])
const cercaDeBanca=(x,z,r)=>bancas.some(b=>abs(b[0]-x)<r&&abs(b[1]-z)<r)
// El núcleo del Chicó (barrio.js) no trae andenes en los sectores: bordillos
// de las carreras 17, 16 y 15 y de las calles 93 y 93B. El andén queda a la
// derecha del sentido de cada línea.
const nucleo=[]
for(const [i,w,lados] of [[0,3.66,[1,-1]],[1,3.53,[1,-1]],[2,5.54,[-1]]])for(const k of lados){
 const a=[streetX(i,8)+k*w,8],b=[streetX(i,-232)+k*w,-232]
 nucleo.push(k>0?[a,b]:[b,a])
}
for(const [z0,m,w] of [[0,.0105,3.72],[-229.24,.004,3.8]]){
 nucleo.push([[131,z0+131*m-w],[-131,z0-131*m-w]],[[-131,z0-131*m+w],[131,z0+131*m+w]])
}

// --- Malla del coche -------------------------------------------------------
async function cargarCoche(){
 const r=await fetch(new URL('./bebes/coche.bin',import.meta.url),{signal:AbortSignal.timeout(10000)})
 if(!r.ok)throw Error('coche.bin '+r.status)
 let b=await r.arrayBuffer()
 if(new Uint8Array(b)[0]===31)b=await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
 const h=new Float32Array(b,0,19),nv=h[0],ni=h[1],q=h[2]
 let o=76
 const al=n=>{const i=o;o+=n+(-n&3);return i}
 const pos=new Int16Array(b,al(nv*6),nv*3),nor=new Int8Array(b,al(nv*3),nv*3)
 const col=new Uint8Array(b,al(nv*4),nv*4),rue=new Uint8Array(b,al(nv),nv),ind=new Uint16Array(b,o,ni)
 const P=new Float32Array(nv*3),C=new Float32Array(nv*3),tela=new Float32Array(nv),rueda=new Float32Array(nv)
 for(let i=0;i<nv;i++){
  for(let k=0;k<3;k++){P[3*i+k]=pos[3*i+k]*q;C[3*i+k]=col[4*i+k]/255}
  tela[i]=col[4*i+3];rueda[i]=rue[i]
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.BufferAttribute(P,3))
 g.setAttribute('normal',new T.BufferAttribute(new Int8Array(nor),3,true))
 g.setAttribute('color',new T.BufferAttribute(C,3))
 g.setAttribute('tela',new T.BufferAttribute(tela,1))
 g.setAttribute('rueda',new T.BufferAttribute(rueda,1))
 g.setIndex(new T.BufferAttribute(new Uint16Array(ind),1))
 const ruedas=[0,1,2,3].map(i=>new T.Vector4(...h.slice(3+4*i,7+4*i)))
 return {g,ruedas}
}
function materialCoche(ruedas){
 const m=new T.MeshStandardMaterial({vertexColors:true,roughness:.74,metalness:.08})
 m.onBeforeCompile=s=>{
  s.uniforms.ruedas={value:ruedas}
  s.vertexShader='attribute float tela;\nattribute float rueda;\nattribute float rodado;\nattribute vec3 cobija;\nuniform vec4 ruedas[4];\n'+s.vertexShader
   .replace('#include <beginnormal_vertex>',`#include <beginnormal_vertex>
   vec4 ejeR=ruedas[int(max(rueda-.5,0.))];
   float giroR=rueda>.5?rodado/ejeR.w:0.,cR=cos(giroR),sR=sin(giroR);
   objectNormal.yz=mat2(cR,sR,-sR,cR)*objectNormal.yz;`)
   .replace('#include <begin_vertex>',`#include <begin_vertex>
   if(rueda>.5)transformed.yz=ejeR.yz+mat2(cR,sR,-sR,cR)*(transformed.yz-ejeR.yz);`)
   .replace('#include <color_vertex>',`vColor=color;
   if(tela>1.5)vColor*=cobija;else if(tela>.5)vColor*=instanceColor;`)
 }
 m.customProgramCacheKey=()=>'bebes-coche-1'
 return m
}
// Sombra de contacto: una elipse suave bajo el adulto y el coche.
function materialMancha(){
 const n=32,d=new Uint8Array(n*n*4)
 for(let i=0;i<n*n;i++){const x=(i%n-15.5)/16,y=((i>>5)-15.5)/16;d[4*i+3]=255*(1-paso(sqrt(x*x+y*y)))}
 const map=new T.DataTexture(d,n,n);map.magFilter=map.minFilter=T.LinearFilter;map.needsUpdate=true
 return new T.MeshBasicMaterial({map,color:0x0d0c10,transparent:true,opacity:.42,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2})
}

// --- Circuitos ---------------------------------------------------------------
// Un circuito: base (x,z), dirección d=(u,v), normal n hacia adentro del
// andén, tramo recto [a,b], carril de ida o1 y radio de la vuelta r (vuelta
// por o1+2r). La posición s recorre el circuito en metros.
function punto(c,s,out){
 const L=c.b-c.a,r=c.r,arco=PI*r
 s=((s%c.L)+c.L)%c.L
 let t,o,tu,tn
 if(s<L){t=c.a+s;o=c.o1;tu=1;tn=0}
 else if(s<L+arco){const f=(s-L)/r;t=c.b+r*sin(f);o=c.o1+r-r*cos(f);tu=cos(f);tn=sin(f)}
 else if(s<2*L+arco){t=c.b-(s-L-arco);o=c.o1+2*r;tu=-1;tn=0}
 else{const f=(s-2*L-arco)/r;t=c.a-r*sin(f);o=c.o1+r+r*cos(f);tu=-cos(f);tn=-sin(f)}
 out.x=c.x+c.u*t+c.nx*o;out.z=c.z+c.v*t+c.nz*o
 out.dx=c.u*tu+c.nx*tn;out.dz=c.v*tu+c.nz*tn
 out.curva=s<L||s>=L+arco&&s<2*L+arco?0:1
 return out
}
const pasoOcupado=(x,z,u,v)=>hueco94(x,z)||islote94(x,z)||invasionTM(x,z,.38)||carrilParalelo(x,z,u,v)
// Un punto del coche o del adulto está libre si no toca nada fijo ni carros
// parqueados y queda sobre el andén (no en la calzada).
const consulta={x:Infinity,z:Infinity,listas:[[]],autos:[],cotas:new Float64Array(0)}
function libre(x,z,r){
 return !bloqueo(x,z,r,null,true,0,false,consulta)&&fueraCalzada(x,z,.18)
}
const tmp={},tmp2={}
// Huella del conjunto en la posición s del circuito.
const apoyos=[[-EJE,-MEDIO],[-EJE,MEDIO],[0,-MEDIO],[0,MEDIO],[FRENTE-EJE-.25,-MEDIO],[FRENTE-EJE-.25,MEDIO],[FRENTE-EJE,0]]
function huellaLibre(c,s){
 const R=punto(c,s,tmp),{x,z,dx,dz}=R,nx=-dz,nz=dx
 for(const [f,l] of apoyos)
  if(!libre(x+dx*f+nx*l,z+dz*f+nz*l,.13))return false
 const A=punto(c,s-ADULTO,tmp2)
 return libre(A.x,A.z,.24)
}
// Busca en el tramo [a,b] de una línea el circuito más largo que quepa.
// Primero una máscara de carriles libres (cada 0,5 m a lo largo y 0,25 m a
// lo ancho); de ahí salen todas las combinaciones de ida, vuelta y radio.
const OFF=[.35,.6,.85,1.1,1.35,1.6,1.85,2.1,2.35,2.6,2.85,3.1,3.35]
const PARES=[[3,9],[2,8],[4,10],[2,7],[3,8],[5,11],[4,11],[6,12],[5,12]]
const PRIMERO=min(...PARES.map(([i])=>i))-1
function* trazar(base){
 const {x,z,u,v,nx,nz,a,b}=base,pasos=[]
 for(let t=a,n=0;t<=b+1e-6;t+=.5){
  let m=0
  const X=x+u*t,Z=z+v*t
  if(!pasoOcupado(X+nx*OFF[3],Z+nz*OFF[3],u,v))
   for(let k=PRIMERO;k<OFF.length;k++)if(libre(X+nx*OFF[k],Z+nz*OFF[k],.14))m|=1<<k
  pasos.push(m)
  if(++n%4===0)yield
 }
 for(const [i,j] of PARES){
  const o1=OFF[i],r=(OFF[j]-o1)/2,carriles=7<<i-1|7<<j-1
  let ini=0,mejor=null
  for(let k=0;k<pasos.length;k++){
   if((pasos[k]&carriles)!==carriles){ini=k+1;continue}
   if(k-ini>(mejor?mejor[1]-mejor[0]:0))mejor=[ini,k]
  }
  if(!mejor)continue
  // El adulto va 0,76 m detrás del eje y el frente sale 0,63 m más la vuelta.
  const ca=a+mejor[0]*.5+FRENTE-EJE+r*.35,cb=a+mejor[1]*.5-(FRENTE-EJE)-r*.35
  if(cb-ca<6)continue
  const c={...base,a:ca,b:cb,o1,r,L:2*(cb-ca)+2*PI*r}
  let ok=true
  for(let s=0,n=0;s<c.L&&ok;s+=.5){ok=huellaLibre(c,s);if(++n%6===0)yield}
  if(ok)return c
 }
 return null
}

// --- Brazos al manubrio --------------------------------------------------------
const arriba=new T.Vector3(0,0,1),mtx=new T.Matrix4()
const vEje=new T.Vector3(),polo=new T.Vector3(),normal=new T.Vector3(),sec=new T.Vector3(),codo=new T.Vector3(),muneca=new T.Vector3(),dir=new T.Vector3()
function brazosDe(raiz){
 return ['L','R'].map((s,i)=>{
  const h=raiz.getObjectByName('UpperArm_'+s),c=raiz.getObjectByName('LowerArm_'+s),mano=raiz.getObjectByName('Hand_'+s)
  const d=mano.position,eje=new T.Vector3(-d.y,d.x,0).normalize(),distal=d.clone().normalize()
  const base=new T.Quaternion().setFromRotationMatrix(mtx.makeBasis(eje,arriba,distal))
  // Palma hacia abajo sobre el puño, dedos hacia adelante y abajo.
  const giro=new T.Quaternion().setFromEuler(new T.Euler(.55,0,(i?-1:1)*PI/2,'YXZ'))
  return {k:i?-1:1,i,h,c,mano,giro,inversa:base.invert(),a:c.position.length(),b:mano.position.length()}
 })
}
// IK de dos huesos (como protagonista.js): destino y orientación de la mano
// en el espacio del padre del húmero.
const invH=new T.Quaternion()
function doblar(l,destino,orientar){
 const {h,c,mano,k,a,b,inversa}=l
 vEje.subVectors(destino,h.position)
 const largo=min(a+b-.004,max(.045,vEje.length()))
 vEje.normalize()
 polo.set(k*.42,-.72,-.55).addScaledVector(vEje,-polo.dot(vEje)).normalize()
 normal.crossVectors(vEje,polo).normalize()
 const avance=(a*a-b*b+largo*largo)/(2*largo)
 codo.copy(h.position).addScaledVector(vEje,avance).addScaledVector(polo,sqrt(max(0,a*a-avance*avance)))
 muneca.copy(h.position).addScaledVector(vEje,largo)
 dir.subVectors(codo,h.position).normalize();sec.crossVectors(dir,normal)
 h.quaternion.setFromRotationMatrix(mtx.makeBasis(normal,sec,dir)).multiply(inversa)
 dir.subVectors(muneca,codo).normalize();sec.crossVectors(dir,normal)
 c.quaternion.setFromRotationMatrix(mtx.makeBasis(normal,sec,dir)).multiply(inversa)
 mano.quaternion.copy(c.quaternion).invert().multiply(orientar)
 c.quaternion.premultiply(invH.copy(h.quaternion).invert())
}

// Instancias creadas (las herramientas de prueba las revisan).
export const lista=[]
export function bebes(){
 const grupo=new T.Group();grupo.name='Bebés'
 grupo.userData.anticiparMateriales=true
 let malla=null,manchas=null,carga=null
 const puestos=[]
 for(let i=0;i<LIMITE;i++)puestos.push({av:null,brazos:null,cuerpo:null,rig:null,persona:PERSONAS[i%PERSONAS.length],
  estado:{x:0,y:0,z:0,a:0,visible:true,velocidad:0,salto:0,vertical:0}})
 const matriz=new T.Matrix4(),q=new T.Quaternion(),qInv=new T.Quaternion(),orientar=new T.Quaternion(),e=new T.Euler(),pos=new T.Vector3(),esc=new T.Vector3(1,1,1)
 const color=new T.Color(),oculto={visible:false}
 function preparar(){
  carga??=cargarCoche().then(({g,ruedas})=>{
   g.setAttribute('rodado',new T.InstancedBufferAttribute(new Float32Array(LIMITE),1).setUsage(T.DynamicDrawUsage))
   g.setAttribute('cobija',new T.InstancedBufferAttribute(new Float32Array(3*LIMITE),3))
   malla=new T.InstancedMesh(g,materialCoche(ruedas),LIMITE)
   malla.instanceMatrix.setUsage(T.DynamicDrawUsage)
   malla.setColorAt(0,color.set(0xffffff))
   malla.castShadow=malla.receiveShadow=true;malla.frustumCulled=false;malla.count=0
   malla.name='Coches de bebé'
   const plano=new T.PlaneGeometry(1,1).rotateX(-PI/2)
   manchas=new T.InstancedMesh(plano,materialMancha(),2*LIMITE)
   manchas.instanceMatrix.setUsage(T.DynamicDrawUsage);manchas.frustumCulled=false;manchas.count=0
   manchas.renderOrder=1
   grupo.add(malla,manchas)
   scene.add(grupo)
  }).catch(e=>{console.warn('Bebés',e);setTimeout(()=>{carga=null},10000)})
  return carga
 }

 // Candidatos: circuitos de andén y de parque, y coches quietos junto a bancas.
 // Cada circuito guarda las celdas de 2 m que ocupa para no cruzarse con otro.
 const porLinea=new WeakMap(),lineas=new Map(),candidatos=[]
 let trabajo=null,proxima=0,centroX=Infinity,centroZ=Infinity,entornoPrevio=null,tiempo=0
 const celda=(x,z)=>(Math.floor(x/2)+4096)*8192+Math.floor(z/2)+4096
 function ocupar(c){
  const propias=new Set(),cerca=new Set()
  const marcar=(x,z)=>{
   propias.add(celda(x,z))
   for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)cerca.add(celda(x+2*i,z+2*j))
  }
  if(c.quieto)marcar(c.x+c.u*.4,c.z+c.v*.4)
  else for(let s=0;s<c.L;s+=1.5){punto(c,s,tmp);marcar(tmp.x,tmp.z)}
  c.celdas=propias;c.cerca=cerca
 }
 const choca=(c,d)=>{for(const k of c.celdas)if(d.cerca.has(k))return true;return false}
 // Las líneas largas se parten en tramos de hasta 45 m (como vida.js) y se
 // revisan primero los más cercanos al jugador.
 function* tramos(lista,px,pz,vistas,prob,extra){
  const cola=[]
  let lote=0
  for(const r of lista){
   if(++lote%16===0)yield
   let tramos=porLinea.get(r)
   if(!tramos){
    tramos=[]
    for(let i=1;i<r.length;i++){
     const [x,z]=r[i-1],[X,Z]=r[i],L=hypot(X-x,Z-z)
     if(L<14)continue
     const u=(X-x)/L,v=(Z-z)/L,n=Math.ceil(L/45)
     const clave=[x,z,X,Z].map(a=>a.toFixed(2)).join(',')+','
     for(let h=0;h<n;h++){
      const a=h*L/n+(h?0:1.64),b=(h+1)*L/n-(h<n-1?0:1.64)
      const mx=x+u*(a+b)/2,mz=z+v*(a+b)/2
      tramos.push({mx,mz,radio:(b-a)/2,clave:clave+h,base:{x,z,u,v,nx:-v,nz:u,a,b,semilla:hash(mx,mz,3)}})
     }
    }
    porLinea.set(r,tramos)
   }
   for(const t of tramos){
    const {mx,mz,radio,clave,base}=t
    // Evitar búsquedas de bancas y pruebas de huella en el resto del sector.
    if(abs(mx-px)>RADIO+extra+30+radio||abs(mz-pz)>RADIO+extra+30+radio)continue
    vistas.add(clave)
    if(lineas.has(clave))continue
    // Medir hasta el segmento, no hasta su círculo envolvente. Así no
    // se trazan andenes paralelos hasta 22 m más allá del radio previsto.
    const tCerca=max(-radio,min(radio,(px-mx)*base.u+(pz-mz)*base.v))
    const d=hypot(mx+base.u*tCerca-px,mz+base.v*tCerca-pz)
    if(d>=RADIO+extra+15)continue
    if(hash(mx,mz,7)%1000/1000>(cercaDeBanca(mx,mz,90)?prob[0]:prob[1])){lineas.set(clave,null);continue}
    cola.push([d,clave,base])
   }
  }
  cola.sort((p,q)=>p[0]-q[0])
  for(const [,clave,base] of cola){
   const c=yield* trazar(base)
   if(c)ocupar(c)
   lineas.set(clave,c)
   yield
  }
 }
 function* revisar(entorno,px,pz,extra){
  const vistas=new Set()
  // Andenes del sector (y senderos de parque): tramos de 14 m o más.
  // Por las peatonales de paseosPeatonales.js no van: varias rozan el carril del bus.
  for(const datos of entorno)yield* tramos(datos.paseos?datos[4].concat(datos.paseos.filter(r=>!r.pisos)):datos[4],px,pz,vistas,[.6,.4],extra)
  if(abs(px)<260&&abs(pz+115)<280)yield* tramos(nucleo,px,pz,vistas,[.8,.8],extra)
  // Frente a las bancas suele pasar un sendero.
  for(const [x,z,a] of bancas){
   if((x-px)**2+(z-pz)**2>(RADIO+extra+22)**2)continue
   const clave='b'+x+','+z
   vistas.add(clave)
   if(lineas.has(clave))continue
   const u=cos(a),v=sin(a),nx=-sin(a),nz=cos(a),h=hash(x,z,11)%1000/1000
   let c=null
   if(h<.5){
    c=yield* trazar({x:x+nx*.55-u*10,z:z+nz*.55-v*10,u,v,nx,nz,a:0,b:20,semilla:hash(x,z,5)})
   }else if(h<.85){
    // Quieto junto a la banca: el coche paralelo a ella, un metro al frente.
    const G={x:x+nx*1.2-u*.55,z:z+nz*1.2-v*.55}
    const ok=libre(G.x,G.z,.2)&&libre(G.x+u*.9,G.z+v*.9,.3)&&libre(G.x-u*.5,G.z-v*.5,.24)
    if(ok)c={quieto:true,x:G.x,z:G.z,u,v,semilla:hash(x,z,5)}
   }
   if(c)ocupar(c)
   lineas.set(clave,c)
   yield
  }
  candidatos.length=0
  for(const [clave,c] of lineas){
   if(!vistas.has(clave)){if(!c?.activo)lineas.delete(clave);continue}
   if(c)candidatos.push(c)
  }
 }
 // Cada circuito avanza aunque nadie lo vea: su posición "virtual" sale del
 // reloj, así que al acercarse el conjunto aparece donde le corresponde.
 const virtual=c=>c.quieto?c:punto(c,c.s0+tiempo*VEL,tmp)

 // Peatones de vida.js visibles cerca (se leen de la escena cada 0,3 s).
 const peatones=[]
 let leerPeatones=0
 function buscarPeatones(px,pz){
  peatones.length=0
  for(const o of scene.children)if(o.userData.peaton&&o.visible){
   const x=o.position.x,z=o.position.z
   if(abs(x-px)<RADIO+10&&abs(z-pz)<RADIO+10)peatones.push(x,z)
  }
 }
 // Corrimiento lateral para no cruzarse con un peatón: el menor que deje
 // 0,75 m con todos los que vienen en los próximos 6 m y quede libre.
 const opciones=[0,-.42,.42,-.8,.8]
 function esquivar(c,ax,az,dx,dz){
  const nx=-dz,nz=dx
  let conflicto=false,cerca=Infinity
  for(let i=0;i<peatones.length;i+=2){
   // l: lateral del peatón respecto al conjunto; más c.lat, respecto al circuito.
   const rx=peatones[i]-ax,rz=peatones[i+1]-az,f=rx*dx+rz*dz,l=rx*nx+rz*nz
   if(f>-1.6&&f<6.5&&abs(l)<1.6){conflicto=true;if(abs(l)<.75&&f>0)cerca=min(cerca,f)}
  }
  if(!conflicto){c.latObj=0;c.parar=false;return}
  let mejor=null,costo=Infinity
  for(const o of opciones){
   let ok=true
   for(let i=0;i<peatones.length&&ok;i+=2){
    const rx=peatones[i]-ax,rz=peatones[i+1]-az,f=rx*dx+rz*dz,l=rx*nx+rz*nz+c.lat
    if(f>-1.6&&f<6.5&&abs(l-o)<.75)ok=false
   }
   if(!ok)continue
   const d=o-c.lat
   if(d&&!(libre(ax+nx*d+dx*1.2,az+nz*d+dz*1.2,.3)&&libre(ax+nx*d+dx*2,az+nz*d+dz*2,.3)&&libre(ax+nx*d,az+nz*d,.24)))continue
   const k=abs(o-c.lat)+.5*abs(o)
   if(k<costo){costo=k;mejor=o}
  }
  c.latObj=mejor??c.lat
  // Sin espacio para correrse: espera quieto a que el peatón pase.
  c.parar=mejor==null&&cerca<3.2
 }

 const R={},A={}
 function poner(puesto,i,dt){
  const c=puesto.rig,av=puesto.av
  let gx,gz,gdx,gdz,ax,az,adx,adz,vel=0,meceo=0
  if(c.quieto){
   meceo=.045*sin(tiempo*1.9+c.semilla%7)
   gdx=c.u;gdz=c.v;gx=c.x+gdx*meceo;gz=c.z+gdz*meceo
   ax=c.x-c.u*.4;az=c.z-c.v*.4;adx=c.u;adz=c.v
   c.rodado=meceo
  }else{
   // Más despacio en las vueltas; el adulto pasa la curva antes que el coche.
   punto(c,c.s+1.2,tmp);punto(c,c.s-ADULTO+.6,tmp2)
   const lento=max(tmp.curva,tmp2.curva)
   const meta=c.parar?0:(lento?CURVA:VEL)*(.94+(c.semilla%13)*.01)
   c.vel+=(meta-c.vel)*min(1,dt*(meta<c.vel?3:1.5))
   vel=c.vel;c.s+=vel*dt;c.rodado+=vel*dt
   // El corrimiento lateral avanza a lo sumo 0,4 m/s.
   const dl=max(-.4*dt,min(.4*dt,c.latObj-c.lat));c.lat+=dl
   const lv=dt>0?dl/dt:0
   punto(c,c.s,R);punto(c,c.s-ADULTO,A)
   gdx=R.dx;gdz=R.dz;gx=R.x-gdx*EJE-gdz*c.lat;gz=R.z-gdz*EJE+gdx*c.lat
   ax=A.x-A.dz*c.lat;az=A.z+A.dx*c.lat
   // Al correrse, los dos miran hacia donde avanzan (sin deslizar los pies).
   adx=A.dx*vel-A.dz*lv;adz=A.dz*vel+A.dx*lv
   if(abs(lv)>.01&&vel>.05){const k=Math.atan2(lv,vel),cs=cos(k),sn=sin(k);[gdx,gdz]=[gdx*cs-gdz*sn,gdz*cs+gdx*sn]}
   else if(vel<=.05){adx=A.dx;adz=A.dz}
  }
  // Coche: origen en el piso bajo el puño, cabeceo según el relieve.
  const y=sueloDePie(altura,gx,gz),yf=sueloDePie(altura,gx+gdx*.78,gz+gdz*.78)
  const yaw=atan2(gdx,gdz),cabeceo=-Math.atan((yf-y)/.78)
  q.setFromEuler(e.set(cabeceo,yaw,0,'YXZ'))
  pos.set(gx,y,gz);malla.setMatrixAt(i,matriz.compose(pos,q,esc))
  malla.geometry.attributes.rodado.array[i]=c.rodado
  // Manchas: una bajo el coche y otra bajo el adulto.
  q.setFromEuler(e.set(0,yaw,0))
  pos.set(gx+gdx*.5,y+.014,gz+gdz*.5);manchas.setMatrixAt(2*i,matriz.compose(pos,q,esc.set(.95,1,1.45)))
  const ya=sueloDePie(altura,ax,az)
  pos.set(ax,ya+.014,az);manchas.setMatrixAt(2*i+1,matriz.compose(pos,q,esc.set(.7,1,.7)))
  esc.set(1,1,1)
  // Adulto: camina con protagonista.js y luego se le ponen las manos.
  const est=puesto.estado
  est.x=ax;est.y=ya;est.z=az;est.a=atan2(adx,-adz);est.velocidad=vel
  av.actualizar(dt,est)
  q.setFromEuler(e.set(cabeceo,yaw,0,'YXZ'))
  // Quieto, solo la mano derecha mece el coche; la otra cuelga.
  for(const l of puesto.brazos){
   if(c.quieto&&!l.i)continue
   const padre=l.h.parent
   pos.set(l.k*MANOS,PUNO+.035,-.065).applyQuaternion(q).add(muneca.set(gx,y,gz))
   padre.worldToLocal(pos)
   padre.getWorldQuaternion(qInv).invert()
   orientar.copy(qInv).multiply(q).multiply(l.giro).multiply(l.inversa)
   doblar(l,pos,orientar)
   if(puesto.cuerpo?.morphTargetInfluences)puesto.cuerpo.morphTargetInfluences[l.i]=.8
  }
 }

 // Un adulto que termina de cargar no hereda el sitio pedido antes de
 // descargarlo. La siguiente selección usará la posición actual del jugador.
 function cargarAdulto(pu){
  if(pu.av)return
  pu.av=protagonista(T,scene,{persona:pu.persona,sinEquipo:true})
  pu.av.listo.then(()=>{
   pu.brazos=brazosDe(pu.av.raiz)
   pu.cuerpo=pu.av.raiz.getObjectByProperty('isSkinnedMesh',true)
   const contacto=pu.av.raiz.getObjectByName('Contacto');if(contacto)contacto.visible=false
   proxima=0
  }).catch(e=>{
   console.warn('Persona con coche',e)
   scene.remove(pu.av.raiz)
   pu.av=pu.brazos=pu.cuerpo=null
   pu.reintento=tiempo+10
  })
 }
 function soltar(pu){
  const c=pu.rig
  c.activo=false;if(!c.quieto)c.s0=c.s-tiempo*VEL
  pu.rig=null
 }
 let anteriorX,anteriorZ
 const mirada=new T.Vector3()
 // De noche no hay coches de bebé en la calle.
 function guardar(){for(const pu of puestos)if(pu.rig)soltar(pu)}
 function asignar(px,pz,inicio,extra){
  const dx=px-(anteriorX??px),dz=pz-(anteriorZ??pz),avance=hypot(dx,dz)
  anteriorX=px;anteriorZ=pz
  const andando=!inicio&&avance>.1
  const ux=andando?dx/avance:0,uz=andando?dz/avance:0
  const cam=camera.position
  camera.getWorldDirection(mirada)
  const libres=[],atras=[]
  for(const pu of puestos){
   const c=pu.rig
   if(c){
    const {x,z}=pu.estado,d=hypot(x-px,z-pz)
    // El cambio de sector o una lista en construcción no quitan un
    // coche en pantalla. Reciclar a espaldas de la cámara solo si hay
    // relevo en el sentido de la marcha, incluso en tercera persona.
    if(d>Math.max(SALIDA+extra,c.retirar||0))soltar(pu)
    else if(andando&&d>30&&(x-px)*ux+(z-pz)*uz< -15&&
     (x-cam.x)*mirada.x+(z-cam.z)*mirada.z< -15)atras.push(pu)
   }
   if(!pu.rig&&tiempo>=(pu.reintento??0))libres.push(pu)
  }
  if(!libres.length&&!atras.length)return
  libres.sort((a,b)=>Number(!!b.brazos)-Number(!!a.brazos))
  const orden=[]
  for(const c of candidatos){
   if(c.activo)continue
   if(!c.quieto)c.s0??=(c.semilla%1000)/1000*c.L
   const {x,z}=virtual(c),d=hypot(x-px,z-pz)
   if(d>RADIO+extra||!inicio&&(d<ENTRADA+extra||hypot(x-cam.x,z-cam.z)<ENTRADA+extra))continue
   // Dar preferencia a los que vamos a encontrar, incluso al caminar
   // de lado. Con la pantalla de carga aún puesta se puebla el centro.
   const frente=(x-px)*ux+(z-pz)*uz
   if(andando&&frente<0)continue
   orden.push([d-frente,c])
  }
  orden.sort((a,b)=>a[0]-b[0])
  for(const [,c] of orden){
   if(puestos.some(pu=>pu.rig&&(choca(pu.rig,c)||choca(c,pu.rig))))continue
   const pu=libres.shift()??atras.shift()
   if(!pu)break
   if(!pu.brazos){cargarAdulto(pu);continue}
   if(pu.rig)soltar(pu)
   c.activo=true;c.retirar=SALIDA+extra;pu.rig=c
   if(!c.quieto){
    c.s=c.s0+tiempo*VEL;c.vel=VEL;c.rodado??=0;c.lat=c.latObj=0;c.parar=false
   }
  }
 }

 function actualizar(dt,p,entorno,inicio=false){
  if(!entorno)return
  dt=min(dt,.1);tiempo+=dt
  preparar()
  if(!malla)return
  // El tráfico ya avanzó. Invalidar también al reanudar una ruta a medias.
  consulta.x=Infinity;consulta.preparada=false
  const extra=p.seat?min(mobile?22:36,abs(p.v||0)*1.3):0
  // Revisar candidatos al cambiar de sector o al caminar 10 m.
  if(!trabajo&&(entorno!==entornoPrevio||hypot(p.x-centroX,p.z-centroZ)>10)){
   entornoPrevio=entorno;centroX=p.x;centroZ=p.z
   trabajo=revisar(entorno,p.x,p.z,extra)
  }
  if(trabajo){
   const fin=performance.now()+(inicio?1.5:.4)
   while(performance.now()<fin)if(trabajo.next().done){trabajo=null;proxima=0;break}
  }
  // En la precarga sin avance de reloj basta montar una vez cada alta.
  if(!dt&&tiempo<proxima)return
  // Dos veces por segundo y al terminar la carga de un adulto o circuito.
  if(tiempo>=proxima){proxima=tiempo+(extra>12?.2:.5);p.gente<.6?guardar():asignar(p.x,p.z,inicio,extra)}
  if(tiempo>leerPeatones){
   leerPeatones=tiempo+.3;buscarPeatones(p.x,p.z)
   for(const pu of puestos){
    const c=pu.rig
    if(c&&!c.quieto&&pu.brazos){punto(c,c.s-ADULTO,A);esquivar(c,A.x-A.dz*c.lat,A.z+A.dx*c.lat,A.dx,A.dz)}
   }
  }
  // Los coches de bebé no están en el camino de un vehículo: se quitan antes de que llegue.
  if(p.seat)for(const pu of puestos)if(pu.rig&&hypot(pu.estado.x-p.x,pu.estado.z-p.z)<9+abs(p.v||0))soltar(pu)
  let n=0
  for(const pu of puestos){
   if(!pu.rig||!pu.brazos){if(pu.av)pu.av.actualizar(0,oculto);continue}
   const c=pu.rig
   color.set(TELAS[c.semilla%TELAS.length]);malla.setColorAt(n,color)
   color.set(COBIJAS[(c.semilla>>>4)%COBIJAS.length])
   malla.geometry.attributes.cobija.setXYZ(n,color.r,color.g,color.b)
   poner(pu,n,dt)
   if(!c.quieto){c.px=pu.estado.x;c.pz=pu.estado.z}
   n++
  }
  malla.count=n;manchas.count=2*n
  if(!n)return
  malla.instanceMatrix.needsUpdate=manchas.instanceMatrix.needsUpdate=true
  if(malla.instanceColor)malla.instanceColor.needsUpdate=true
  malla.geometry.attributes.rodado.needsUpdate=malla.geometry.attributes.cobija.needsUpdate=true
 }
 const yo={preparar,actualizar,grupo,puestos,get candidatos(){return candidatos}}
 lista.push(yo)
 return yo
}
