// node source/prueba_interiorBus.mjs
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../dist/three.module.min.js'
import {fabricaBus,puertasBus} from '../dist/articulado.js'
import {PISO_BUS,PARED_BUS,RADIO_PIE,carroceriaBus,cuerposBus,puestosBus,obstaculosBus,sillasBus,huella,
 libreBus,pasarCuerpo,vanoBus,conductorBus,timonBus,ALTO_SILLON,TABLERO_BUS} from '../dist/interiorArticulado.js'
import {FILAS,HUESOS,POSE,QUIETA,faseTimon,figurasTM} from '../dist/figurasTM.js'

const {hypot,max,min,abs,cos,sin}=Math
// Piso a ras del andén de estacionTM: +1.258 sobre el terreno, calzada +.188.
assert.ok(abs(PISO_BUS-(1.258-.188))<1e-9)
const sentados=puestosBus.filter(p=>p.sentado),dePie=puestosBus.filter(p=>!p.sentado)
assert.ok(sentados.length>=22&&sentados.length<=28,`${sentados.length} asientos`)
assert.ok(dePie.length>=24&&dePie.length<=28,`${dePie.length} de pie`)

// Dentro del casco y de los límites de su cuerpo.
for(const p of puestosBus){
 const c=cuerposBus[p.cuerpo],b=carroceriaBus[p.cuerpo],r=p.sentado?.2:RADIO_PIE
 assert.ok(p.y===PISO_BUS&&Number.isFinite(p.a))
 assert.ok(abs(p.x)+r<=PARED_BUS+1e-9,JSON.stringify(p))
 assert.ok(p.z-r>=max(c.z0,b.inicio)&&p.z+r<=min(c.z1,b.fin),JSON.stringify(p))
}
// Sin solaparse entre sí ni con los obstáculos.
const cajaCirculo=(o,x,z)=>hypot(x-max(o.x0,min(x,o.x1)),z-max(o.z0,min(z,o.z1)))
for(let i=0;i<puestosBus.length;i++)for(let j=0;j<i;j++){
 const p=puestosBus[i],q=puestosBus[j]
 if(p.cuerpo!==q.cuerpo)continue
 if(p.sentado&&q.sentado){
  const a=huella(p),b=huella(q)
  assert.ok(a.x0>=b.x1-1e-9||b.x0>=a.x1-1e-9||a.z0>=b.z1-1e-9||b.z0>=a.z1-1e-9,`Sillas ${j} y ${i}`)
 }else if(!p.sentado&&!q.sentado)assert.ok(hypot(p.x-q.x,p.z-q.z)>=2*RADIO_PIE,`De pie ${j} y ${i}`)
}
for(const p of dePie)assert.ok(libreBus(p.cuerpo,p.x,p.z,RADIO_PIE),`De pie contra un obstáculo ${JSON.stringify(p)}`)
for(const s of sillasBus){
 const h=huella(s)
 for(const o of obstaculosBus){
  if(o.cuerpo!==s.cuerpo||o.tipo==='silla')continue
  if(o.r!==undefined)assert.ok(cajaCirculo(h,o.x,o.z)>=o.r,`Silla contra baranda ${JSON.stringify([s,o])}`)
  else assert.ok(h.x0>=o.x1-1e-9||o.x0>=h.x1-1e-9||h.z0>=o.z1-1e-9||o.z0>=h.z1-1e-9,`Silla contra ${o.tipo} ${JSON.stringify([s,o])}`)
 }
}
// Todos los de pie quedan al alcance de una baranda, la pared o una silla.
for(const p of dePie){
 const d=min(...obstaculosBus.filter(o=>o.cuerpo===p.cuerpo).map(o=>o.r!==undefined?hypot(o.x-p.x,o.z-p.z):cajaCirculo(o,p.x,p.z)),PARED_BUS-abs(p.x))
 assert.ok(d<.62,`Sin dónde agarrarse ${JSON.stringify(p)}`)
}

// Pasillo de .55 m, con el bus lleno: se inunda el piso con un círculo de
// .275 desde la primera puerta. Debe llegar a las otras cuatro y al fondo.
const R=.275,h=.025
const cabe=(cuerpo,x,z)=>libreBus(cuerpo,x,z,R)&&!dePie.some(p=>p.cuerpo===cuerpo&&hypot(p.x-x,p.z-z)<R+RADIO_PIE)
for(const giro of [0,.4,-.4,.67]){
 const clave=(c,i,k)=>c+','+i+','+k,visto=new Set(),cola=[]
 const poner=(c,i,k)=>{const q=clave(c,i,k);if(!visto.has(q)&&cabe(c,i*h,k*h)){visto.add(q);cola.push([c,i,k])}}
 const z0=carroceriaBus[0].puertas[0]
 poner(0,Math.round(-.88/h),Math.round(z0/h))
 assert.ok(cola.length,'La primera puerta no deja entrar')
 for(let n=0;n<cola.length;n++){
  const [c,i,k]=cola[n]
  for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]])poner(c,i+a,k+b)
  if(abs(k*h)<.05){const t=pasarCuerpo(c,i*h,k*h,giro);poner(t.cuerpo,Math.round(t.x/h),Math.round(t.z/h))}
 }
 for(const [c,{puertas}] of carroceriaBus.entries())for(const z of puertas)
  assert.ok(visto.has(clave(c,Math.round(-.88/h),Math.round(z/h))),`Puerta ${z} aislada con giro ${giro}`)
 const alcance=(c,f)=>[...visto].filter(q=>+q[0]===c).map(q=>+q.split(',')[2]*h).reduce((a,b)=>f(a,b))
 assert.ok(alcance(0,min)<-8.4,'No se llega al frente');assert.ok(alcance(1,max)>6,'No se llega al fondo')
}
// Ida y vuelta por la articulación, y vanos en el orden de puertasBus.
for(const giro of [0,.3,-.67]){
 const a=pasarCuerpo(0,.3,.2,giro),b=pasarCuerpo(1,a.x,a.z,giro)
 assert.ok(abs(b.x-.3)<1e-12&&abs(b.z-.2)<1e-12&&b.cuerpo===0)
}
assert.deepEqual([[0,-6.69],[0,-4.35],[0,-1.76],[1,2.98],[1,5.78],[0,-5.5]].map(([c,z])=>vanoBus(c,z)),[0,1,2,3,4,-1])
assert.deepEqual(puertasBus,carroceriaBus.flatMap(c=>c.puertas))

// Presupuesto de dibujo y cambio de nivel.
{
 const crear=fabricaBus(T),bus=crear(6006,'Caracas'),otro=crear(6015,'Suba')
 const contar=()=>{let mallas=0,triangulos=0;bus.grupo.traverseVisible(o=>{if(o.isMesh){mallas++;triangulos+=o.geometry.index.count/3*(o.count??1)}});return {mallas,triangulos}}
 const cascos=b=>[b.grupo.children[3],b.grupo.children[0].children[0]]
 // El segundo fuelle y el último cuerpo cierran la lista fija del cuerpo del medio.
 const caras=l=>l.reduce((s,m)=>s+m.geometry.index.count/3,0)
 bus.animar(0,0,0,0,true)
 const uno=contar(),mezclado=caras(cascos(bus)),fijas=bus.grupo.children.length
 assert.equal(bus.interior(2,'Próxima parada: Virrey'),2)
 const dos=contar(),desnudo=caras(cascos(bus)),minimo=mezclado-desnudo
 const extra=[...bus.grupo.children.slice(fijas),...bus.grupo.children[0].children.slice(6+carroceriaBus[1].ejes.length)]
 const completo=caras(extra)
 assert.ok(minimo>200&&minimo<=2500,`${minimo} triángulos en el mínimo`)
 assert.equal(extra.length,3);assert.equal(dos.mallas-uno.mallas,3)
 assert.ok(completo<=18000,`${completo} triángulos en el completo`)
 // Geometría y material compartidos por la flota; atributos del casco, también.
 otro.interior(2)
 assert.equal(cascos(otro)[0].geometry,cascos(bus)[0].geometry)
 assert.equal(extra[0].geometry,otro.grupo.children[fijas].geometry)
 assert.equal(extra[0].material,extra[2].material)
 // Nada del casco desnudo mira hacia adentro dentro del salón, salvo el techo.
 for(const [i,malla] of cascos(bus).entries()){
  const {position:p,normal:n}=malla.geometry.attributes,q=malla.geometry.index.array,c=cuerposBus[i]
  const z0=i?.75:-8.9,z1=i?6.7:-.75
  for(let t=0;t<q.length;t+=3){
   const [x,y,z]=['getX','getY','getZ'].map(f=>(p[f](q[t])+p[f](q[t+1])+p[f](q[t+2]))/3)
   const dentro=abs(x)<1.15&&y>PISO_BUS+.02&&y<3.05&&z>z0&&z<z1
   assert.ok(!dentro,`Cara del casco dentro del salón: ${[x,y,z,n.getX(q[t])]}`)
  }
 }
 // Lejos no queda rastro del salón, y al volver reaparece.
 bus.animar(0,0,0,0,false);const lejos=contar();assert.ok(lejos.mallas<=15&&lejos.triangulos<5000)
 bus.animar(0,0,0,0,true);assert.deepEqual(contar(),dos)
 bus.interior(1);assert.deepEqual(contar(),uno)
 for(const m of extra)assert.ok(m.geometry.attributes.position.array.every(Number.isFinite)&&m.geometry.attributes.uv.array.every(Number.isFinite))
 console.log({minimo,completo,busCerca:uno,busConSalon:dos,busLejos:lejos})
}
// Conductor: con las mallas de verdad y la pose horneada, las manos quedan en el
// aro con el timón centrado y girado, la cadera en el sillón y nada entra en el
// tablero ni en el respaldo. Se hace aquí la misma cuenta del sombreador.
{
 const calle=new URL('../dist/calle/',import.meta.url),bytes=n=>{const b=readFileSync(new URL(n,calle));return b[0]===0x1f&&b[1]===0x8b?gunzipSync(b):b}
 async function cargar(clave){
  const d=bytes(clave+'.bin'),n=d.readUInt32LE(12),j=JSON.parse(d.subarray(20,20+n)),bin=d.subarray(28+n)
  const leer=i=>{
   const a=j.accessors[i],v=j.bufferViews[a.bufferView],o=bin.byteOffset+(v.byteOffset||0)+(a.byteOffset||0)
   const C={5126:Float32Array,5123:Uint16Array,5125:Uint32Array,5121:Uint8Array}[a.componentType],k={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT4:16}[a.type]
   return new T.BufferAttribute(new C(bin.buffer.slice(o,o+a.count*k*C.BYTES_PER_ELEMENT)),k,a.normalized)
  }
  const p=j.meshes.find(m=>m.primitives[0].attributes.JOINTS_0).primitives[0],g=new T.BufferGeometry(),{joints,inverseBindMatrices}=j.skins[0]
  for(const [a,b] of [['POSITION','position'],['NORMAL','normal'],['TEXCOORD_0','uv'],['JOINTS_0','skinIndex'],['WEIGHTS_0','skinWeight']])g.setAttribute(b,leer(p.attributes[a]))
  g.setIndex(leer(p.indices))
  const nodos=j.nodes.map((n,i)=>{const o=joints.includes(i)?new T.Bone():new T.Group();o.name=n.name;if(n.translation)o.position.fromArray(n.translation);return o})
  j.nodes.forEach((n,i)=>n.children?.forEach(c=>nodos[i].add(nodos[c])))
  const scene=new T.Group();for(const i of j.scenes[0].nodes)scene.add(nodos[i])
  const m=new T.SkinnedMesh(g,new T.MeshStandardMaterial({map:new T.Texture()})),inv=leer(inverseBindMatrices).array
  m.skeleton=new T.Skeleton(joints.map(i=>nodos[i]),joints.map((_,i)=>new T.Matrix4().fromArray(inv,i*16)));scene.add(m)
  return {scene,animations:[]}
 }
 const f=figurasTM(T,new T.Scene(),{movil:false,cargar,indice:async(k,n)=>Uint8Array.from(bytes(k+'.'+n+'.bin')).buffer})
 for(let i=0;i<9000&&!f.construir(50);i++)await new Promise(r=>setTimeout(r,0))
 assert.ok(f.completo&&f.mallas.length===8,'El conductor no agrega llamadas')
 const lote=f.mallas.find(m=>m.isBatchedMesh),A=lote.geometry.attributes,s={uniforms:{},vertexShader:'',fragmentShader:''};lote.material.onBeforeCompile(s)
 const {data,width}=s.uniforms.tmHuesos.value.image,C=conductorBus,V=timonBus,co=cos(V.cabeceo),se=sin(V.cabeceo),peor={mano:0,hundida:0,cadera:0,tablero:9}
 for(const [i,m] of f.modelos.entries())for(const giro of [-.5,0,.5]){
  const base=(i*FILAS+POSE.conduciendo*QUIETA+Math.round(faseTimon(giro)*QUIETA))*width*4,{vertexStart:v0,vertexCount:n}=lote._geometryInfo[m.enLote]
  const mano={L:[],R:[]};let cadera=9,frente=9,atras=-99
  for(let v=v0;v<v0+n;v++){
   if(A.rasgo.getW(v))continue
   const p=[A.position.getX(v),A.position.getY(v),A.position.getZ(v)],q=[0,0,0];let hueso=0,mayor=0
   for(let c=0;c<4;c++){
    const w=A.skinWeight.getComponent(v,c),h=A.skinIndex.getComponent(v,c);if(!w)continue
    if(w>mayor){mayor=w;hueso=h}
    for(let k=0;k<3;k++){const b=base+h*12+k*4;q[k]+=w*(data[b]*p[0]+data[b+1]*p[1]+data[b+2]*p[2]+data[b+3])}
   }
   // Del sistema de la persona, que mira a +z, al del bus, que mira a -z.
   const x=C.x-q[0],y=C.y+q[1],z=C.z-q[2],dy=y-V.y,dz=z-V.z,fuera=hypot(hypot(x-V.x,dy*co-dz*se)-V.r,dy*se+dz*co)-V.tubo
   frente=min(frente,z);if(hueso===HUESOS.indexOf('Hips')){cadera=min(cadera,y);atras=max(atras,z)}
   const lado=hueso===7||hueso===17||hueso===18?'L':hueso===10||hueso>18?'R':null
   if(lado)mano[lado].push(fuera)
   else assert.ok(fuera>0,`${f.todas[i]}: el aro atraviesa ${HUESOS[hueso]}`)
  }
  for(const l of ['L','R']){
   // La mitad de la mano más cercana al aro, toda a menos de 6 cm y sin hundirse.
   const d=mano[l].sort((a,b)=>a-b);assert.ok(d.length>300)
   assert.ok(d[0]<.006&&d[d.length>>1]<.06,`${f.todas[i]}: mano ${l} a ${d[0].toFixed(3)} y ${d[d.length>>1].toFixed(3)} m del aro`)
   assert.ok(d[0]>-.012,`${f.todas[i]}: mano ${l} hundida ${d[0].toFixed(3)}`)
   peor.mano=max(peor.mano,d[d.length>>1]);peor.hundida=min(peor.hundida,d[0])
  }
  const hueco=cadera-(C.y+ALTO_SILLON);assert.ok(abs(hueco)<.03,`${f.todas[i]}: cadera a ${hueco.toFixed(3)} del sillón`)
  assert.ok(frente>TABLERO_BUS+.01,`${f.todas[i]}: entra en el tablero, z ${frente.toFixed(3)}`)
  assert.ok(atras<C.z+.17,`${f.todas[i]}: atrás ${(atras-C.z).toFixed(3)}`);peor.cadera=max(peor.cadera,abs(hueco));peor.tablero=min(peor.tablero,frente-TABLERO_BUS)
 }
 console.log('conductor',f.todas.length,'modelos',Object.fromEntries(Object.entries(peor).map(([k,v])=>[k,+v.toFixed(3)])))
}
console.log({sentados:sentados.length,dePie:dePie.length,obstaculos:obstaculosBus.length})
