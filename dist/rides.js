// Bicicletas y motos de Chicó. Cada modelo agrupa sus piezas estáticas por material.
// Los que tienen "malla" usan un modelo real convertido (source/autos); si el
// archivo falta, se dibuja la versión generada de siempre.
import {T,scene} from './render.js'
import {ubicarAuto} from './cars.js'
import {autoReal,autoListo,placasReales,datosAuto} from './autosReales.js'
import {PEDALEO,mostrarPiloto} from './jinete.js'
const pi=Math.PI
export const rides=[]
const modelos=[
 {nombre:'Urbana paseo',real:'Bicicleta urbana',tipo:'bike',color:0x276c56,carga:false,forma:'urbana',malla:'biciurbana'},
 {nombre:'MTB',real:'Bicicleta de montaña',tipo:'bike',color:0xc14b35,carga:false,forma:'mtb',malla:'bicimtb'},
 {nombre:'Rappi reparto en bicicleta',tipo:'bike',color:0x18201e,carga:true,forma:'rappi',malla:'bicimtb'},
 {nombre:'Motoneta',real:'Honda PCX 160',tipo:'moto',color:0x4b7180,carga:false,forma:'scooter',malla:'nmax'},
 {nombre:'Street 150',real:'Yamaha YBR 125',tipo:'moto',color:0x25384a,carga:false,forma:'street',malla:'boxer'},
 {nombre:'Trail',tipo:'moto',color:0xb47c25,carga:false,forma:'trail',malla:'xr150'},
 {nombre:'Motoneta clásica',real:'Honda Super Cub',tipo:'moto',color:0x902c24,carga:false,forma:'classic',malla:'crypton'},
 {nombre:'Rappi reparto en moto',tipo:'moto',color:0x272a28,carga:true,forma:'rappi',malla:'boxer'},
 {nombre:'Naked 200',real:'Bajaj Pulsar 135',tipo:'moto',color:0x8c1c22,carga:false,forma:'street',malla:'pulsar'},
 {nombre:'Naked 150',real:'Yamaha FZ16',tipo:'moto',color:0x1b4f8f,carga:false,forma:'street',malla:'fz'},
 // Variantes de calle sobre bastidores compatibles con la montura del piloto.
 {nombre:'AKT NKD 125',tipo:'moto',color:0x202630,carga:false,forma:'street',malla:'boxer',kit:'nkd'},
 {nombre:'Yamaha XTZ 150',tipo:'moto',color:0x1642bc,carga:false,forma:'trail',malla:'xr150',kit:'xtz'},
 {nombre:'Bajaj Pulsar NS200',tipo:'moto',color:0xa11f2a,carga:false,forma:'street',malla:'pulsar',kit:'ns'}
]
// Materiales de las mallas reales: uno por pieza y uno por color de pintura.
const reales=new Map()
function acabadoReal(parte){
 let m=reales.get(parte)
 if(!m)reales.set(parte,m=parte==='faro'?new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide})
  :parte==='luna'?new T.MeshStandardMaterial({vertexColors:true,transparent:true,opacity:.55,roughness:.2,metalness:.1,side:T.DoubleSide,depthWrite:false})
  :parte==='placa'?new T.MeshStandardMaterial({color:0xf7b925,roughness:.6})
  :new T.MeshStandardMaterial({vertexColors:true,roughness:parte==='rin'?.8:.62,metalness:.2,side:T.DoubleSide}))
 return m
}
function pinturaReal(color){
 let m=reales.get(color)
 if(!m)reales.set(color,m=new T.MeshStandardMaterial({color,roughness:.42,metalness:.25,side:T.DoubleSide}))
 return m
}
// Las dos ruedas llegan juntas en la pieza "rin". Cada una se separa por su
// lado del origen y se centra en su eje para poder girarla.
const ruedasReales=new Map()
function ruedaReal(clave,signo){
 let rueda=ruedasReales.get(clave+signo)
 if(rueda)return rueda
 const g=autoReal(clave,true).partes.rin,I=g.index.array,usados=new Map(),indices=[]
 const P=g.attributes.position.array,N=g.attributes.normal.array,C=g.attributes.color.array
 for(let i=0;i<I.length;i+=3){
  if((P[I[i]*3+2]+P[I[i+1]*3+2]+P[I[i+2]*3+2])*signo<=0)continue
  for(let j=0;j<3;j++){
   const v=I[i+j]
   if(!usados.has(v))usados.set(v,usados.size)
   indices.push(usados.get(v))
  }
 }
 const n=usados.size,pos=new Float32Array(n*3),nor=new Float32Array(n*3),col=new Float32Array(n*3)
 let y0=Infinity,y1=-Infinity,z0=Infinity,z1=-Infinity
 for(const [v,j] of usados){
  for(let k=0;k<3;k++){pos[j*3+k]=P[v*3+k];nor[j*3+k]=N[v*3+k];col[j*3+k]=C[v*3+k]}
  y0=Math.min(y0,P[v*3+1]);y1=Math.max(y1,P[v*3+1]);z0=Math.min(z0,P[v*3+2]);z1=Math.max(z1,P[v*3+2])
 }
 const cy=(y0+y1)/2,cz=(z0+z1)/2
 for(let j=0;j<n;j++){pos[j*3+1]-=cy;pos[j*3+2]-=cz}
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.BufferAttribute(pos,3));geo.setAttribute('normal',new T.BufferAttribute(nor,3))
 geo.setAttribute('color',new T.BufferAttribute(col,3));geo.setIndex(indices)
 ruedasReales.set(clave+signo,rueda={geo,cy,cz,radio:(y1-y0)/2})
 return rueda
}
// Las bielas y los pedales vienen quietos dentro de la pieza "moldura". Se separan una vez por modelo, por índices y sin
// copiar vértices, para que giren con los pies de la persona. fase: ángulo en que los dejó el modelo; corte: desde qué
// distancia al centro, a derecha e izquierda, es pedal y no biela; plato: hasta dónde llega lo que no gira.
const BIELAS={
 biciurbana:{eje:[.295,.102],largo:.1785,fase:pi,pedales:[.12,.12],corte:[.075,.075],plato:.07,alto:.0085},
 bicimtb:{eje:[.3205,.1238],largo:.1765,fase:-pi/2,pedales:[.163,.119],corte:[.125,.08],plato:.095,alto:.012}
}
const bielasReales=new Map()
function bielaReal(clave){
 if(bielasReales.has(clave))return bielasReales.get(clave)
 const {eje,corte,plato}=BIELAS[clave],g=autoReal(clave,true).partes.moldura,P=g.attributes.position.array,I=g.index.array,n=P.length/3
 // Piezas sueltas: triángulos que comparten vértices en el mismo sitio.
 const grupo=Int32Array.from({length:n},(_,i)=>i),raiz=i=>{while(grupo[i]!==i)i=grupo[i]=grupo[grupo[i]];return i},sitios=new Map()
 for(let i=0;i<n;i++){
  const k=Math.round(P[3*i]*4000)+','+Math.round(P[3*i+1]*4000)+','+Math.round(P[3*i+2]*4000),j=sitios.get(k)
  if(j===undefined)sitios.set(k,i);else grupo[raiz(i)]=raiz(j)
 }
 for(let t=0;t<I.length;t+=3){grupo[raiz(I[t])]=raiz(I[t+1]);grupo[raiz(I[t+1])]=raiz(I[t+2])}
 const lejos=new Float32Array(n),ancho=new Float32Array(n)
 for(let i=0;i<n;i++){
  const r=raiz(i);lejos[r]=Math.max(lejos[r],Math.hypot(P[3*i+1]-eje[0],P[3*i+2]-eje[1]));ancho[r]=Math.max(ancho[r],Math.abs(P[3*i]))
 }
 const partes=[[],[],[],[]] // lo demás, bielas, pedal derecho, pedal izquierdo
 for(let t=0;t<I.length;t+=3){
  const r=raiz(I[t]),x=[0,1,2].map(k=>P[3*I[t+k]]),lado=x[0]>0?0:1
  partes[lejos[r]>.25||ancho[r]<plato?0:x.every(v=>Math.abs(v)>=corte[lado])?2+lado:1].push(I[t],I[t+1],I[t+2])
 }
 const hechas=partes.map(indices=>{
  const q=new T.BufferGeometry();q.attributes=g.attributes;q.setIndex(indices);q.boundingSphere=g.boundingSphere;q.boundingBox=g.boundingBox
  return q
 })
 bielasReales.set(clave,hechas)
 return hechas
}
// Pone los pedales de verdad en `angulo`; sin ángulo, la bicicleta vuelve a quedar como llegó.
function girarBielas(root,clave,angulo){
 const d=root.userData,entera=d.piezas?.find(m=>m.userData.moldura)
 if(!entera)return
 if(angulo==null){
  for(const m of d.bielas??[])m.visible=false
  entera.geometry=autoReal(clave,true).partes.moldura
  return
 }
 const [resto,...sueltas]=bielaReal(clave),{eje:[y,z],largo,fase}=BIELAS[clave]
 // Al cambiar la malla lejana por la cercana las piezas son otras.
 if(d.bielas?.[0]?.parent!==root)d.bielas=sueltas.map(g=>{const m=new T.Mesh(g,entera.material);m.receiveShadow=true;root.add(m);d.piezas.push(m);return m})
 entera.geometry=resto
 const [brazos,...pedales]=d.bielas,giro=angulo-fase,c=Math.cos(giro),s=Math.sin(giro)
 for(const m of d.bielas)m.visible=true
 brazos.rotation.x=-giro;brazos.position.set(0,y-y*c-z*s,z+y*s-z*c)
 pedales.forEach((m,i)=>{const u=i?-1:1;m.position.set(0,u*largo*(Math.cos(angulo)-Math.cos(fase)),-u*largo*(Math.sin(angulo)-Math.sin(fase)))})
}
// Viste el vehículo con la malla real. El nivel lejano ya está en memoria y
// se usa de entrada; al llegar el cercano se cambian las piezas y las ruedas
// pasan a ser mallas propias que giran.
function vestir(root,clave,color,detalle){
 const base=autoReal(clave,detalle)
 if(!base)return false
 for(const m of root.userData.piezas||[])m.parent.remove(m)
 const piezas=root.userData.piezas=[]
 const pon=(geo,material,padre=root)=>{
  const m=new T.Mesh(geo,material);m.receiveShadow=true;padre.add(m);piezas.push(m)
  return m
 }
 for(const [parte,geo] of Object.entries(base.partes))if(parte!=='rin')pon(geo,parte==='chapa'?pinturaReal(color):acabadoReal(parte)).userData.moldura=detalle&&parte==='moldura'
 if(detalle){
  root.userData.wheels.forEach((w,i)=>{
   const {geo,cy,cz,radio}=ruedaReal(clave,i?1:-1)
   w.position.set(0,cy,cz);w.userData.radio=radio;pon(geo,acabadoReal('rin'),w)
  })
  if(base.placas)pon(placasReales(clave,0),acabadoReal('placa'))
 }
 return true
}
function mat(color,roughness=.72){return new T.MeshStandardMaterial({color,roughness,metalness:.18})}
// Todas las piezas generadas comparten metalicidad. Pasar la rugosidad
// por vértice conserva por separado el brillo del casco, ropa y zapatos.
const acabado=new T.MeshStandardMaterial({metalness:.18,vertexColors:true})
acabado.onBeforeCompile=s=>{
 s.vertexShader='attribute float rugosidad; varying float vRugosidad;\n'+s.vertexShader
  .replace('#include <begin_vertex>','#include <begin_vertex>\n vRugosidad=rugosidad;')
 s.fragmentShader='varying float vRugosidad;\n'+s.fragmentShader
  .replace('#include <roughnessmap_fragment>','float roughnessFactor=vRugosidad;')
}
// Un solo dibujo por grupo rígido o animado. Las etiquetas con UV van aparte.
function compactar(parent,pedales=null){
 const partes=(pedales??parent.children).filter(m=>m.parent===parent&&m.isMesh&&!m.material.map)
 if(!partes.length)return
 const n=partes.reduce((s,m)=>s+m.geometry.attributes.position.count,0)
 const g=new T.BufferGeometry(),indices=[]
 const pos=new T.BufferAttribute(new Float32Array(n*3),3)
 const nor=new T.BufferAttribute(new Float32Array(n*3),3)
 const color=new T.BufferAttribute(new Float32Array(n*3),3)
 const aspereza=new T.BufferAttribute(new Float32Array(n),1)
 let i=0,primero,ultimo,finPiernas
 for(const m of partes){
  parent.remove(m)
  const geo=m.geometry,c=m.material.color,cantidad=geo.attributes.position.count
  const hueso=m.userData.tramo
  if(hueso){
   primero??=i*3
   if(!hueso.pos)Object.assign(hueso,{pos,nor,desde:i*3})
   if(m.userData.distal)hueso.mitad=i*3
   hueso.hasta=(i+cantidad)*3
   ultimo=hueso
  }else if(pedales)finPiernas??=indices.length
  if(geo.index)for(const k of geo.index.array)indices.push(i+k)
  else for(let k=0;k<cantidad;k++)indices.push(i+k)
  aspereza.array.fill(m.material.roughness,i,i+cantidad)
  if(!pedales){
   m.updateMatrix()
   geo.applyMatrix4(m.matrix)
   pos.array.set(geo.attributes.position.array,i*3)
   nor.array.set(geo.attributes.normal.array,i*3)
   geo.dispose()
  }
  for(let j=0;j<cantidad;j++)color.setXYZ(i++,c.r,c.g,c.b)
 }
 if(ultimo)Object.assign(ultimo,{primero,ultimo:true,g,finPiernas})
 g.setAttribute('position',pos);g.setAttribute('normal',nor)
 g.setAttribute('color',color);g.setAttribute('rugosidad',aspereza)
 g.setIndex(indices)
 parent.add(new T.Mesh(g,acabado))
 if(!pedales)return
 pos.setUsage(T.DynamicDrawUsage);nor.setUsage(T.DynamicDrawUsage)
 // Las piernas y las bielas sólo giran en el plano YZ. Reutilizar las
 // matrices y los búferes y mantener un volumen válido durante todo el giro.
 g.boundingSphere=new T.Sphere(new T.Vector3(0,.6,0),1.25)
 const normal=new T.Matrix3(),p=pos.array,v=nor.array
 return ()=>{
  let i=0
  for(const m of partes){
   m.updateMatrix()
   const a=m.matrix.elements,b=normal.getNormalMatrix(m.matrix).elements
   const {position:{array:P},normal:{array:N}}=m.geometry.attributes
   for(let j=0;j<P.length;j+=3,i+=3){
    p[i]=P[j]*a[0]+a[12]
    p[i+1]=P[j+1]*a[5]+P[j+2]*a[9]+a[13]
    p[i+2]=P[j+1]*a[6]+P[j+2]*a[10]+a[14]
    const x=N[j]*b[0],y=N[j+1]*b[4]+N[j+2]*b[7],z=N[j+1]*b[5]+N[j+2]*b[8]
    const f=1/(Math.sqrt(x*x+y*y+z*z)||1)
    v[i]=x*f;v[i+1]=y*f;v[i+2]=z*f
   }
  }
  pos.clearUpdateRanges();nor.clearUpdateRanges()
  pos.needsUpdate=nor.needsUpdate=true
 }
}
// Las extremidades siguen dentro de los mismos lotes. Guardar la postura
// de conducción sólo al soltar el manubrio, incluyendo la fase del pedal.
// Cada par de piezas gira en torno a la misma articulación en el plano YZ.
function articular(tramos,r,peso,apoyo,alzar){
 for(const t of tramos){
  const {pos,nor,desde,hasta,mitad,bisagra,ancla,s,pierna}=t
  const p=pos.array,n=nor.array
  if(!t.activo){
   if(!peso)continue
   const a=bisagra.position
   t.base??={p:new Float32Array(hasta-desde),n:new Float32Array(hasta-desde)}
   t.base.p.set(p.subarray(desde,hasta));t.base.n.set(n.subarray(desde,hasta))
   t.base.y=a.y;t.base.z=a.z;t.activo=true
   // La bici real ya tiene bielas. Ocultar el duplicado animado al bajar.
   if(t.finPiernas!=null)t.g.setDrawRange(0,t.finPiernas)
  }
  const b=t.base
  if(!peso){
   p.set(b.p,desde);n.set(b.n,desde);t.activo=false
   if(t.finPiernas!=null)t.g.setDrawRange(0,Infinity)
  }else{
   const [y,z]=ancla,dy=b.y-y,dz=b.z-z
   const libre=s!==r.salida,variacion=libre?.18:-.08
   // Ángulos absolutos de brazo y muslo al caer, encogerse y hacer apoyo.
   const meta=pierna?.22+variacion+.58*apoyo+.82*alzar:
    (libre?.36:.16)+(libre?1.13:.91)*apoyo+1.0*alzar
   const ang=peso*(meta-Math.atan2(-dz,-dy))
   const c=Math.cos(ang),a=Math.sin(ang)
   const Y=y+c*dy-a*dz,Z=z+a*dy+c*dz
   const extremo=t.extremo.position
   const ey=extremo.y-b.y,ez=extremo.z-b.z
   const fin=pierna?-.12-variacion-.8*apoyo-.87*alzar:
    (libre?1.81:.98)+.51*apoyo+.82*alzar
   const giro=peso*(fin-Math.atan2(-ez,-ey))
   const C=Math.cos(giro),A=Math.sin(giro)
   for(let j=desde,k=0;j<hasta;j+=3,k+=3){
    const proximal=j<mitad
    const co=proximal?c:C,si=proximal?a:A
    const h=b.p[k+1]-(proximal?y:b.y),f=b.p[k+2]-(proximal?z:b.z)
    // Recoger el lado de apoyo para que el manubrio no arrastre la mano
    // por debajo del piso cuando la montura ya está sobre el costado.
    p[j]=b.p[k]*(libre?1:1-peso*.50)
    p[j+1]=(proximal?y:Y)+co*h-si*f
    p[j+2]=(proximal?z:Z)+si*h+co*f
    n[j+1]=co*b.n[k+1]-si*b.n[k+2]
    n[j+2]=si*b.n[k+1]+co*b.n[k+2]
   }
  }
  // Una sola ventana de actualización por atributo aunque haya varios
  // miembros en la malla. Evita acumular rangos cuando está fuera de cámara.
  if(t.ultimo){
   for(const atributo of [pos,nor]){
    atributo.clearUpdateRanges()
    atributo.addUpdateRange(t.primero,hasta-t.primero)
    atributo.needsUpdate=true
   }
  }
 }
}
// Centro del puño derecho donde el de la ficha queda por encima del manubrio.
const PUÑOS={crypton:[.25,.875,-.195],nmax:[.265,1,-.145],fz:[.255,1.022,-.232]}
function build(spec,paint,buildId){
 const root=new T.Group(),rider=new T.Group(),wheels=[]
 const moto=spec.tipo==='moto',city=spec.forma==='urbana',classic=spec.forma==='classic'
 const scooter=classic||spec.forma==='scooter',trail=spec.forma==='trail',delivery=spec.carga
 // Con malla real las medidas del conductor salen de la ficha del modelo.
 const ficha=spec.malla&&datosAuto(spec.malla),real=ficha?.ruedas===2?ficha:null,M=real?.montura
 const r=real?real.ejes[1]:moto?(scooter?.25:trail?.343:.305):city?.339:.36,half=real?real.ejes[3]:moto?.655:.54
 const steel=mat(0x464d54),rubber=mat(0x17191e),seat=mat(0x302e31),body=mat(paint)
 const bright=mat(0xbcc4c7,.43),red=mat(0xc92622),lamp=mat(0xffebba),denim=mat(delivery?0x253b58:0x303442)
 const jacket=mat(delivery?0xff412e:[0xe0a54f,0x256575,0,0x954445,0x41536a,0x9c744c,0x54705e][buildId%7])
 const skin=mat([0xaf7150,0x9d6246,0xb97751,0xd99a71,0x73442b,0xbf7d54,0xd69a78,0x884d30][buildId%8])
 const helmet=mat(delivery?0x38393e:classic?0xeadcc3:0x28323b,.37)
 let parent=root
 function mesh(g,m,x=0,y=0,z=0){
  const o=new T.Mesh(g,m);o.position.set(x,y,z);parent.add(o);return o
 }
 function box(m,x,y,z,w,h,d){return mesh(new T.BoxGeometry(w,h,d),m,x,y,z)}
 function oval(m,x,y,z,w,h,d,angle=0){
  const o=mesh(new T.SphereGeometry(1,12,8),m,x,y,z)
  o.scale.set(w,h,d);o.rotation.x=angle;return o
 }
 const up=new T.Vector3(0,1,0)
 function rod(m,a,b,r=.018,end=r){
  const d=new T.Vector3().fromArray(b).sub(new T.Vector3().fromArray(a))
  const o=mesh(new T.CylinderGeometry(end,r,d.length(),8),m)
  o.position.fromArray(a).addScaledVector(d,.5)
  o.quaternion.setFromUnitVectors(up,d.normalize());return o
 }
 function ring(m,x,y,z,r,t,arc=2*pi,offset=0){
  const o=mesh(new T.TorusGeometry(r,t,7,28,arc),m,x,y,z)
  o.rotation.set(offset,pi/2,0,'XYZ');return o
 }
 const rear=[0,r,half],front=[0,r,-half]
 for(const sign of [-1,1]){
  const w=parent=new T.Group();w.position.set(0,r,sign*half);w.userData.radio=r
  const t=moto?(sign>0?.057:.049):city?.018:.026
  if(!real){
  ring(rubber,0,0,0,r-t,t)
  ring(moto?steel:bright,0,0,0,r-2*t,moto?.017:.009)
  if(moto)ring(bright,0,0,0,r-2*t+.012,.005)
  const n=moto&&!trail?6:16
  for(let i=0;i<n;i++){
   const a=i*2*pi/n,b=r-2*t
   rod(moto?steel:bright,[.024*(i%2?1:-1),0,0],[0,Math.sin(a)*b,Math.cos(a)*b],n===6?.023:.0035,n===6?.014:.003)
  }
  rod(steel,[-.069,0,0],[.069,0,0],moto?.056:.024)
  if(!city)ring(bright,.043,0,0,moto?.095:.062,.011)
  }
  compactar(w);wheels.push(w);root.add(w)
 }
 parent=root
 const handleY=real?M.manillar[0]-.035:moto?(trail?1.14:1.04):city?1.07:.974
 const handleZ=real?M.manillar[1]-.04:moto?-.34:city?-.22:-.33
 const saddle=real?M.asiento[0]:moto?(trail?.89:scooter?.775:.815):.91
 // Asiento, puños y pies: a lo largo, media separación de manos y de pies.
 const sz=real?M.asiento[1]:.165,hx=real?M.manillar[2]:.264,px=real?M.pies[2]:.138
 const pivot=[0,saddle,.165],stem=[0,handleY,handleZ],neck=[0,handleY-.15,handleZ-.055],crank=real?[0,M.pies[0],M.pies[1]]:[0,.314,.05]
 // Estas piezas se compactan con el bastidor y sobreviven al cambio de detalle.
 if(spec.kit==='nkd'){
  // Parrilla tubular cromada y defensas de motor.
  for(const s of [-1,1]){
   rod(bright,[s*.135,saddle-.13,.37],[s*.135,saddle+.015,.71],.014)
   rod(bright,[s*.135,saddle+.015,.58],[s*.135,saddle+.015,.89],.012)
   rod(bright,[s*.204,.32,-.12],[s*.204,.58,-.24],.018)
   rod(bright,[s*.204,.58,-.24],[s*.082,.63,-.24],.018)
   rod(bright,[s*.204,.32,-.12],[s*.095,.32,-.12],.018)
  }
  for(let i=0;i<5;i++)rod(bright,[-.135,saddle+.015,.61+i*.07],[.135,saddle+.015,.61+i*.07],.01)
 }else if(spec.kit==='xtz'){
  // Guardamanos, pico alto, cubrecárter y equipaje lateral.
  oval(body,0,.85,-half-.09,.099,.036,.237,.06)
  box(steel,0,.27,-.095,.285,.051,.34).rotation.x=.12
  for(const s of [-1,1]){
   oval(body,s*hx,handleY+.045,handleZ-.044,.12,.052,.035)
   box(rubber,s*.232,saddle-.135,.508,.17,.28,.385)
   box(steel,s*.232,saddle+.005,.508,.181,.038,.4)
   box(bright,s*.232,saddle-.047,.705,.123,.024,.01)
  }
 }else if(spec.kit==='ns'){
  // Quilla y tomas laterales con dos aletas en el depósito.
  for(const s of [-1,1]){
   box(body,s*.132,.31,-.09,.064,.122,.36).rotation.x=.21
   oval(body,s*.161,saddle-.12,-.207,.047,.117,.168,.48)
   for(const h of [.10,.145])box(rubber,s*.205,saddle-h,-.225,.014,.02,.13).rotation.x=.39
  }
  box(helmet,0,handleY+.026,handleZ-.184,.19,.155,.034).rotation.x=-.42
 }
 // Maleta de reparto. Ribetes y dos bandas reflectivas en tres caras.
 function maleta(cy,cz,k=1){
  const coral=mat(0xff4937),strap=mat(0x1d1d25)
  box(coral,0,cy,cz,.479*k,.497*k,.412*k)
  for(const s of [-1,1]){
   box(strap,0,cy+s*.24*k,cz,.49*k,.028*k,.425*k)
   box(bright,0,cy+s*.192*k,cz,.482*k,.025*k,.418*k)
   box(strap,s*.233*k,cy,cz+.203*k,.018*k,.481*k,.015*k)
   box(strap,s*.233*k,cy,cz-.203*k,.018*k,.481*k,.015*k)
  }
  const canvas=document.createElement('canvas');canvas.width=384;canvas.height=256
  const ctx=canvas.getContext('2d');ctx.fillStyle='#ffffff';ctx.textAlign='center'
  ctx.font='italic bold 118px Georgia, serif';ctx.fillText('Rappi',190,111)
  ctx.font='italic bold 77px Arial, sans-serif';ctx.fillText('Turbo',192,212)
  const print=new T.CanvasTexture(canvas); print.colorSpace=T.SRGBColorSpace
  const ink=new T.MeshStandardMaterial({map:print,alphaTest:.28,roughness:.92})
  for(const s of [-1,0,1]){
   const label=mesh(new T.PlaneGeometry(.361*k,.248*k),ink,s*.241*k,cy,cz+(s?0:.208*k))
   label.rotation.y=s*pi/2
  }
 }
 // En la malla real el cajón de Rappi va fijo en la parrilla, a la vista
 // también cuando el vehículo está parqueado.
 if(real&&delivery&&M.parrilla){
  const k=moto?.86:.7
  maleta(M.parrilla[0]+.012+.2485*k,M.parrilla[1]+(moto?.06:0),k)
  // La bici no trae parrilla: una bandeja con dos tirantes al eje trasero.
  if(!moto){
   box(steel,0,M.parrilla[0],M.parrilla[1],.2,.016,.36)
   for(const s of [-1,1])rod(steel,[s*.07,r,half],[s*.085,M.parrilla[0],M.parrilla[1]+.12],.007)
  }
 }
 if(!real){
 for(const s of [-1,1]){
  const x=s*(moto?.088:.055)
  // Horquilla, manillar y puños.
  rod(moto?bright:body,[x,r,-half],[x,neck[1],neck[2]],moto?.021:.014)
  if(!city)rod(steel,[x,r,-half],[x,(r+neck[1])*.5,(-half+neck[2])*.5],moto?.033:.021)
  rod(bright,stem,[s*.24,handleY+.035,handleZ+.04])
  rod(rubber,[s*.205,handleY+.035,handleZ+.04],[s*(moto?.357:.302),handleY+.035,handleZ+.04],.022)
  if(moto){
   rod(steel,[s*.223,handleY+.035,handleZ+.04],[s*.32,handleY+.18,handleZ-.05],.009)
   oval(steel,s*.32,handleY+.18,handleZ-.05,.069,.046,.023)
   oval(bright,s*.32,handleY+.18,handleZ-.04,.06,.039,.019)
  }
 }
 rod(steel,neck,stem,.035)
 rod(steel,[-.098,neck[1],neck[2]],[.098,neck[1],neck[2]],.027)
 if(!moto){
  rod(body,rear,crank,.022);rod(body,crank,neck,.033)
  rod(body,rear,[0,.782,.15],.015);rod(body,crank,[0,.782,.15],.025)
  rod(body,[0,city?.51:.77,city?.086:.15],neck,.023)
  rod(seat,[0,.77,.15],pivot,.019);oval(seat,0,saddle,.165,.094,.035,.132)
  ring(steel,0,.314,.05,.088,.014)
  for(const y of [-1,1])rod(steel,[.047,r+y*.032,half],[.047,.314+y*.085,.05],.006)
  if(city){
   for(const z of [-1,1])ring(body,0,r,z*half,r+.035,.019,pi*.79,pi*.105)
   box(steel,0,.745,.51,.164,.021,.32)
   for(const s of [-1,1])rod(steel,[s*.066,r,half],[s*.067,.745,.634],.009)
   box(seat,0,.857,-.534,.345,.027,.255)
   for(let i=0;i<4;i++){
    const h=.86+.048*i
    for(const s of [-1,1]){
     rod(steel,[-.175,h,-.534+s*.13],[.175,h,-.534+s*.13],.008)
     rod(steel,[s*.175,h,-.664],[s*.175,h,-.404],.008)
     rod(steel,[s*.175,.86,-.534+s*.13],[s*.175,1.01,-.534+s*.13],.007)
    }
   }
  }else{
   rod(delivery?red:bright,[0,.464,-.065],[0,.564,-.142],.036)
   box(red,0,.788,.192,.056,.046,.021)
  }
 }else{
  // Motor con aletas, escape, basculante y suspensión trasera.
  rod(steel,rear,[0,.376,0],.059)
  rod(body,[0,.36,.07],neck,.048)
  for(const s of [-1,1]){
   rod(steel,[s*.085,r,half],[s*.129,saddle-.1,.402],.033)
   rod(bright,[s*.085,r,half],[s*.107,(saddle+r)*.5,.49],.022)
   rod(steel,[s*.12,saddle-.088,.5],[s*.12,.395,.025],.028)
   rod(rubber,[0,.333,.04],[s*.219,.333,.04],.023)
  }
  rod(steel,[-.14,.405,0],[.14,.405,0],.137)
  for(let i=0;i<5;i++)box(i%2?steel:bright,0,.49+i*.029,-.12,.258,.026,.18)
  rod(steel,[.112,.354,-.11],[.156,.241,.24],.031)
  rod(bright,[.156,.241,.24],[.156,.38,.77],.064)
  rod(rubber,[.156,.38,.77],[.156,.385,.785],.044)
  oval(seat,0,saddle-.039,.264,.169,.076,.409,.058)
  oval(body,0,saddle-.135,.37,.156,.107,.31,.09)
  if(scooter){
   box(body,0,.326,-.126,.364,.061,.486)
   oval(body,0,.588,-.392,.202,.332,.092,.203)
   oval(body,0,.521,.382,.192,.193,.384,.15)
   if(classic)for(const side of [-1,1])oval(bright,side*.152,.528,.445,.05,.074,.221,.1)
  }else{
   oval(body,0,saddle-.064,-.153,.183,.147,.272,-.17)
   box(delivery?red:body,0,saddle-.192,.109,.319,.132,.31).rotation.x=.12
   if(trail){
    oval(body,0,.857,-.445,.151,.13,.142,-.24)
    box(helmet,0,1.026,-.492,.238,.224,.025).rotation.x=.32
   }
  }
  const lampY=classic?1.017:trail?.89:.828
  oval(steel,0,lampY,-.488,.134,.128,.103)
  oval(lamp,0,lampY,-.544,.108,classic?.105:.077,.065)
  oval(body,0,2*r+(trail?.136:.042),-half,.082,.036,.235)
  box(red,0,saddle-.121,.674,.189,.066,.052)
  box(mat(0xf7b925),0,saddle-.22,.7,.181,.107,.015).rotation.x=-.2
  if(delivery){
   box(steel,0,.769,.703,.334,.029,.24)
   for(const s of [-1,1])rod(bright,[s*.13,.72,.39],[s*.13,.77,.78],.014)
  }
 }
 }
 // Piloto, con cadera sobre el sillín, inclinación hacia el manillar y
 // brazos articulados. Todas estas piezas desaparecen al estacionar.
 const tramos=[]
 function miembro(s,pierna,y,z,proximal,bisagra,distal,extremo){
  // Retener sólo los pivotes. No conservar materiales ni mallas auxiliares.
  const tramo={s,pierna,ancla:[y,z],bisagra:{position:bisagra.position},extremo:{position:extremo.position}}
  for(const pieza of [proximal,bisagra,distal,extremo])pieza.userData.tramo=tramo
  distal.userData.distal=true
  tramos.push(tramo)
 }
 parent=rider
 const hip=saddle+.082,shoulder=hip+(moto?.405:city?.46:.417)
 // Postura compacta con las manos y los pies sujetos a la montura real.
 const lean=moto?Math.min(.245,Math.max(.135,(sz-handleZ)*.38)):city?.131:.262
 const back=sz-lean,headY=shoulder+(moto?.163:.183),headZ=back-.065
 oval(denim,0,hip,sz,.172,.112,.155)
 oval(jacket,0,(hip+shoulder)/2,sz-lean*.5,.18,moto?.256:.293,.133,-Math.atan2(lean,shoulder-hip))
 oval(jacket,0,shoulder-.045,back,moto?.192:.21,.115,.124)
 rod(skin,[0,shoulder-.04,back],[0,headY-.05,headZ],.068)
 oval(skin,0,headY,headZ,.103,.129,.113)
 oval(helmet,0,headY+.056,headZ+.014,.118,moto?.13:.097,.15)
 if(moto){
  oval(steel,0,headY+.019,headZ-.065,.119,.071,.107)
  oval(helmet,0,headY-.058,headZ-.063,.121,.045,.108)
 }else{
  oval(helmet,0,headY+.063,headZ-.105,.115,.016,.094)
  oval(rubber,0,headY+.008,headZ-.069,.106,.029,.059)
 }
 for(const s of [-1,1]){
  const elbow=[s*(hx-.002),shoulder-.218,back-.084],hand=[s*hx,handleY+.035,handleZ+.04]
  miembro(s,false,shoulder-.033,back,
    rod(jacket,[s*.16,shoulder-.033,back],elbow,.08,.058),oval(jacket,...elbow,.06,.064,.058),
    rod(jacket,elbow,hand,.059,.039),oval(skin,...hand,.047,.044,.057))
  if(moto){
   // Pie sobre el estribo o el piso de la moto y rodilla adelantada.
   const pie=real?[s*(px+.03),crank[1]+.115,crank[2]+.03]:[s*.182,.409,.066]
   const knee=real?[s*(px+.045),(hip+pie[1])/2+.06,(sz+pie[2])/2-.2]:[s*.197,.589,scooter?-.228:-.152]
   miembro(s,true,hip,sz,
     rod(denim,[s*.108,hip,sz],knee,.096,.075),oval(denim,...knee,.076,.077,.076),
     rod(denim,knee,pie,.074,.053),oval(bright,pie[0],pie[1]-.024,pie[2]-.063,.062,.056,.134))
  }
 }
 if(delivery&&!real){
  // Sin malla real la maleta va a la espalda y solo se ve con el piloto.
  const strap=mat(0x1d1d25)
  const cy=hip+.24,cz=moto?.445:.403
  for(const s of [-1,1]){
   rod(strap,[s*.115,shoulder+.034,back-.013],[s*.154,cy+.184,cz-.19],.021)
   rod(strap,[s*.115,shoulder+.034,back-.013],[s*.132,cy-.15,.058],.019)
   rod(strap,[s*.132,cy-.15,.058],[s*.163,cy-.17,cz-.19],.023)
  }
  maleta(cy,cz)
 }
 compactar(rider);compactar(root)
 root.add(rider);rider.visible=false
 root.userData.wheels=wheels
 if(real)vestir(root,spec.malla,paint,false)
 // En bici los pies siguen las bielas. Cada rodilla se determina por la
 // intersección de los dos segmentos en el plano de la pedalada.
 let pedalear
 if(!moto){
  const legs=[]
  parent=rider
  for(const s of [-1,1]){
   const thigh=rod(denim,[0,0,0],[0,1,0],.069,.09)
   const calf=rod(denim,[0,0,0],[0,1,0],.047,.068)
   const knee=oval(denim,0,0,0,.069,.07,.07)
   const shoe=oval(bright,0,0,0,.056,.049,.132)
   // La malla real trae sus propias bielas: las del juego solo se ven al pedalear.
   parent=real?rider:root
   const arm=rod(steel,[0,0,0],[0,1,0],.014)
   const pedal=box(rubber,0,0,0,.106,.026,.083)
   parent=rider
   miembro(s,true,hip,sz,thigh,knee,calf,shoe)
   legs.push({s,thigh,calf,knee,shoe,arm,pedal})
  }
  function link(m,x,y,z,Y,Z){
   m.position.set(x,(y+Y)*.5,(z+Z)*.5)
   m.scale.y=Math.hypot(Y-y,Z-z);m.rotation.x=Math.atan2(Z-z,Y-y)
  }
  const piernas=legs.flatMap(({thigh,calf,knee,shoe})=>[thigh,knee,calf,shoe])
  const sincronizar=compactar(rider,piernas.concat(legs.flatMap(({arm,pedal})=>[arm,pedal])))
  let ultima
  pedalear=angle=>{
   if(ultima===angle)return
   ultima=angle
   const ca=.148*Math.cos(angle),sa=.148*Math.sin(angle)
   for(const {s,thigh,calf,knee,shoe,arm,pedal} of legs){
    const x=s*px,y=crank[1]+ca*s,z=crank[2]-sa*s
    link(arm,s*(px-.046),crank[1],crank[2],y,z);pedal.position.set(x,y,z)
    shoe.position.set(x,y+.06,z+.032)
    const ay=y+.091,az=z+.09,dy=hip-ay,dz=sz-az
    const h=Math.sqrt(Math.max(0,.425**2/(dy*dy+dz*dz)-.25))
    const ky=(hip+ay)*.5+h*dz,kz=(sz+az)*.5-h*dy
    knee.position.set(x,ky,kz)
    link(thigh,x,ky,kz,hip,sz);link(calf,x,ay,az,ky,kz)
   }
   sincronizar()
  }
  pedalear(0)
 }
 root.userData.cadera=hip
 // Anclas para sentar a una persona de verdad (jinete.js), en metros: x a la derecha y el frente hacia −z.
 const puño=PUÑOS[spec.malla]&&real?PUÑOS[spec.malla]:[hx,handleY+.035,handleZ+.04],B=real&&!moto?BIELAS[spec.malla]:null
 root.userData.montura={clave:real?spec.malla:spec.forma+spec.tipo,moto,sillin:[0,saddle,sz],punoDer:puño,punoIzq:[-puño[0],puño[1],puño[2]],ejePuno:[.93,-.03,.36],
  ...moto?{pies:real?[crank[1]+.02,crank[2]]:[.352,.04],pieX:real?px+.015:.182}:B?{biela:B.eje,largoBiela:B.largo,pedalX:B.pedales[0],pedalIzq:B.pedales[1],altoPedal:B.alto}:{biela:[crank[1],crank[2]],largoBiela:.148,pedalX:px,altoPedal:.013},...moto?null:{tronco:city?12:28}}
 if(B)root.userData.girarBielas=angulo=>girarBielas(root,spec.malla,angulo)
 root.userData.articular=(r,peso,apoyo,alzar)=>{
  root.userData.soltura=peso
  // La figura se tiende ella sola (pilotosTrafico.js).
  if(!peso||root.userData.jinete!=='figura')articular(tramos,r,peso,apoyo,alzar)
 }
 Object.assign(root.userData,{ride:true,build:buildId,wheels,rider,pedalear,real:real?spec.malla:null})
 // Su sombra se dibuja en cada cuadro con los demás actores (sombras.js). El
 // mapa de la ciudad sólo se renueva cada 8 m: allí quedaría una copia atrasada.
 root.traverse(o=>{if(o.isMesh){o.castShadow=false;o.receiveShadow=true}})
 // Las consultas explícitas y la primera pose visible siempre se resuelven.
 const propagar=root.updateMatrixWorld
 root.updateMatrixWorld=function(forzar){
  if(forzar||this.visible||this.userData.soloReflejo)propagar.call(this,forzar)
 }
 return root
}
export function createRides(){
 if(rides.length)return rides
 modelos.forEach((spec,i)=>{
  const paint=spec.color,obj=build(spec,paint,i)
  const {real}=obj.userData
  const semibatalla=real?datosAuto(real).ejes[3]:spec.tipo==='bike'?.54:.655
  // Andén oriental de la carrera 16, con la salida hacia la calzada.
  const origen={x:4.7,z:[-127,-129.6,-132.2,-144,-146.8,-149.6,-152.4,-155.2,-158,-160.8,-163.6,-166.4,-169.2][i],a:-1.26}
  const q={ride:true,id:i,spec:i,modelo:real&&spec.real||spec.nombre,pendiente:real,tipo:spec.tipo,carga:spec.carga,dimensiones:{x:.05,z:-semibatalla,w:semibatalla},origen,...origen,obj,color:paint,tomado:false}
  obj.userData.auto=true;pose(q)
  scene.add(obj);rides.push(q)
 })
 return rides
}
export function pose(q){if(q?.ride){
 const dx=q.x-(q.px??q.x),dz=q.z-(q.pz??q.z),distance=Math.hypot(dx,dz)
 const sign=dx*Math.sin(q.a)-dz*Math.cos(q.a)<0?-1:1
 if(!q.vuelco)for(const w of q.obj.userData.wheels)w.rotation.x-=sign*distance/w.userData.radio
 q.px=q.x;q.pz=q.z
 ubicarAuto(q,q.x,q.z,q.a)
 // Antes de instalar pisos.js el andén inicial está a 30,1 cm del MDT.
 if(q.apoyo==null)q.obj.position.y+=.301-.187
 q.inclinacionVial=q.obj.rotation.x
 mostrarPiloto(q)
 // Escondido no hace falta moverle las piernas.
 if(!q.jinete&&!q.horneado)q.obj.userData.pedalear?.(q.obj.userData.wheels[0].rotation.x*PEDALEO)
}}
// Al dejar una montura del tráfico se puede volver a subir mientras siga
// en el sector visible. Fuera de él se reutiliza su modelo en la flota.
export function devolverPiloto(p,i){
 const [q]=rides.splice(i,1)
 Object.assign(q,{delTrafico:false,tomado:true,jinete:false,activo:false,ocultaCapo:false,nivel:0,
  vuelco:null,px:null,pz:null,espera:0,bloqueado:0,marcha:0})
 q.obj.visible=false
 p.movilidad.ligeros.push(q)
}
// Pedir con antelación por el canal compartido con los coches. Sólo una
// sustitución por cuadro, con prioridad para la montura del jugador.
export function updateRides(player){
 let candidata=null,distancia=Infinity,lejana=null,lejos=LEJOS
 const a=(player.a||0)+(player.aim||0),ux=Math.sin(a),uz=-Math.cos(a)
 const marcha=player.seat?player.v||0:0
 const vx=marcha*Math.sin(player.a||0),vz=-marcha*Math.cos(player.a||0)
 function considerar(q,d){
  // A más de LEJOS m la malla cercana (unas 8 piezas, 3 a 7 mil triángulos)
  // vuelve al nivel lejano que trae al cargar (2 o 3 piezas, unos 400).
  // Entrar antes si nos acercamos de frente. La salida deja un margen al frenar.
  if(!q.pendiente&&q.obj.userData.real&&d>lejos){lejana=q;lejos=d}
  if(!q.pendiente||d>148)return
  const x=q.x-player.x,z=q.z-player.z
  const frente=d>0&&x*ux+z*uz>d*.42
  if(d>(frente?148:62)||!autoListo(q.pendiente)||d>=distancia)return
  if(d>42){
   if(!frente)return
   const v=q.marcha||0
   const cierre=(x*vx+z*vz-(v?x*Math.sin(q.a)-z*Math.cos(q.a):0)*v)/d
   if(d>Math.min(74,48+Math.max(0,cierre)*.85))return
  }
  candidata=q;distancia=d
 }
 for(let i=rides.length-1;i>=0;i--){
  const q=rides[i]
  const d=q.tomado?-1:Math.hypot(q.x-player.x,q.z-player.z)
  if(q.delTrafico&&d>=190){devolverPiloto(player,i);continue}
  q.obj.visible=!q.ocultaCapo&&d<190
  mostrarPiloto(q)
  considerar(q,d)
 }
 for(const q of player.movilidad?.ligeros??[])considerar(q,q.activo?Math.hypot(q.x-player.x,q.z-player.z):Infinity)
 for(const q of ajenas)considerar(q,q.obj.visible?Math.hypot(q.x-player.x,q.z-player.z):Infinity)
 if(candidata&&vestir(candidata.obj,candidata.pendiente,candidata.color,true))candidata.pendiente=null
 // Uno por cuadro, el más lejano primero.
 else if(lejana&&vestir(lejana.obj,lejana.obj.userData.real,lejana.color,false))lejana.pendiente=lejana.obj.userData.real
 return !!candidata
}
const LEJOS=80

// Motos y bicicletas de los demás jugadores en línea: siempre con su piloto y sin poder tomarlas.
const ajenas=[]
export function monturaAjena(id){
 const spec=modelos[id];if(!spec)return null
 const obj=build(spec,spec.color,id),real=obj.userData.real,mitad=real?datosAuto(real).ejes[3]:spec.tipo==='bike'?.54:.655
 const q={ride:true,ajena:true,tipo:spec.tipo,pendiente:real,color:spec.color,tomado:true,obj,dimensiones:{x:.05,z:-mitad,w:mitad},x:0,z:0,a:0,nivel:0,marcha:0}
 obj.visible=false;scene.add(obj);ajenas.push(q)
 return q
}
export function quitarMonturaAjena(q){const i=ajenas.indexOf(q);if(i>=0)ajenas.splice(i,1);scene.remove(q.obj)}

// La gente de verdad sobre esas monturas se pide ya entrado al juego. Si la red falla, se insiste cada 20 s.
let gente=null,pidiendo=false,espera=0
export function pintarPilotos(ligeros,camara,dt,telefono){
 if(gente){gente.pintar(camara,dt);return}
 if(pidiendo||(espera-=dt)>0)return
 pidiendo=true
 import('./pilotosTrafico.js').then(m=>m.pilotosTrafico({T,scene,ligeros,telefono})).then(r=>{gente=r},e=>{console.warn('Pilotos del tráfico',e);espera=20}).finally(()=>{pidiendo=false})
}

// Pilotos independientes. Comparten los acabados, nunca los huesos o
// la posición de las bicicletas y motos que puede tomar el jugador.
export function pilotos(mobile){
 // La primera parte también se usa en móvil. Alternar los tres tipos de
 // bicicleta y dejar los modelos de reparto en ambos grupos.
 const flota=[7,0,10,3,1,12,11,2,6,9,7,4,8]
 return flota.slice(0,mobile?8:13).map((id,i)=>{
  const spec=modelos[id],obj=build(spec,spec.color,id)
  const real=obj.userData.real,mitad=real?datosAuto(real).ejes[3]:spec.tipo==='bike'?.54:.655
  const q={ride:true,spec:id,tipo:spec.tipo,pendiente:real,color:spec.color,tomado:true,obj,dimensiones:{x:.05,z:-mitad,w:mitad},
   activo:false,marcha:0,nivel:0,turno:i,espera:0,modelo:real&&spec.real||spec.nombre,carga:spec.carga}
  obj.visible=false;obj.userData.auto=true;scene.add(obj)
  return q
 })
}
