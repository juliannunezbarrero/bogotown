// Interior de la Terminal 1: recorrido a pie por los tres niveles, escaleras,
// colisiones, geometría y gente. No abre un navegador.
import assert from 'node:assert/strict'
import * as T from '../dist/three.module.min.js'
import * as P from '../dist/elDoradoPlano.js'
import {interiorDorado} from '../dist/elDoradoInterior.js'
import {readFile} from 'node:fs/promises'
import {repartir,modelos,intocable} from '../dist/elDoradoGente.js'
const {abs,hypot,round,floor}=Math
// Todo lo que se alcanza caminando desde la calle por la puerta 6 de Llegadas.
const h=.4,vis=new Map(),cola=[[round(.6/h),round(28/h),P.F1]]
while(cola.length){
 const [i,j,y]=cola.pop(),k=i+','+j+','+round(y*1.5);if(vis.has(k))continue
 const u=i*h,v=j*h,f=P.pisoT1(u,v,y);if(f===null||P.chocaT1(u,v,.29,f))continue
 assert.ok(abs(f-y)<=.62,'escalón de '+(f-y).toFixed(2)+' m en '+[u,v]);vis.set(k,[u,v,f])
 for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]])cola.push([i+a,j+b,f])
}
const nivel=[P.F1,P.F2,P.F3].map(F=>[...vis.values()].filter(q=>abs(q[2]-F)<.02)),area=nivel.map(l=>round(l.length*h*h))
assert.ok(area[0]>4000&&area[1]>9000&&area[2]>700,'superficie alcanzable '+area)
const llega=(n,u,v,d=.6)=>nivel[n-1].some(q=>hypot(q[0]-u,q[1]-v)<d)
// Las 20 puertas del mapa oficial: 11 en Llegadas y 9 en Salidas, numeradas de
// corrido en cada nivel. Se cruzan caminando en ambos sentidos y por todo el vano.
for(const n of [1,2]){
 const l=P.puertas.filter(p=>p.num[n]);assert.deepEqual(l.map(p=>p.num[n]),Array.from({length:n===1?11:9},(_,i)=>i+1))
 for(const p of l){
  const F=n===1?P.F1:P.F2,nombre=`puerta ${p.num[n]}, nivel ${n}`,fuera=n===1?.6:1.4
  assert.ok(llega(n,p.u-p.nu*1.4,p.v-p.nv*1.4),nombre)
  assert.ok(abs(hypot(p.nu,p.nv)-1)<1e-9&&abs(p.nu*p.tu+p.nv*p.tv)<1e-9&&P.enRecinto(p.u-p.nu*2,p.v-p.nv*2)&&!P.enRecinto(p.u+p.nu*.5,p.v+p.nv*.5),nombre+': ejes')
  for(const lado of [-.8,0,.8])for(const sentido of [1,-1]){
   let y=F;for(let d=-2.6;d<=fuera;d+=.05){
    const e=sentido>0?d:fuera-2.6-d,u=p.u+p.nu*e+p.tu*lado,v=p.v+p.nv*e+p.tv*lado,q=P.pisoT1(u,v,y)
    assert.ok(q!==null&&abs(q-F)<.03,`${nombre}: sin piso a ${e.toFixed(2)} m`);assert.ok(!P.chocaT1(u,v,.29,q),`${nombre}: choca a ${e.toFixed(2)} m`);y=q
   }
  }
  // El vano existe también en el muro que ven los carros y la calle.
  if(n===1)assert.ok(!P.tramosFachada.some(([a,b,c,d,k])=>{if(k!==1)return false;const x=c-a,z=d-b,t=Math.max(0,Math.min(1,((p.u-a)*x+(p.v-b)*z)/(x*x+z*z)));return hypot(p.u-a-t*x,p.v-b-t*z)<p.ancho/2-.05}),nombre+': muro en el vano')
 }
}
for(const m of P.mostradores)assert.ok(llega(2,m.u,m.v+m.cara*1.1,1.6),'counter '+m.n+' sin acceso')
// Cada cafetería o restaurante debe poder usarse desde el área transitable.
const puestos=new Set()
for(const [u,v,y] of vis.values()){
 const puesto=P.comidaCerca(u,v,y)
 if(puesto)puestos.add(puesto.local+'|'+y)
}
for(const [,,,,n,,nombre,,tipo] of P.locales){
 if(tipo==='comida'||tipo==='cafe')assert.ok(puestos.has(nombre+'|'+[P.F1,P.F2,P.F3][n-1]),nombre+' piso '+n)
}
// No se cruza a filtros ni a equipaje.
assert.ok(!llega(2,-20,-50,3)&&!llega(2,-72,-30,3)&&!llega(1,100,-60,3)&&!llega(1,-40,20,3),'se cruza un límite')
// Las rampas unen sus dos pisos en ambos sentidos.
for(const r of P.rampas){let y=r.y0;for(let s=-1;s<=r.l+1;s+=.1){const q=P.pisoT1(r.a[0]+r.u*s,r.a[1]+r.v*s,y);assert.ok(q!==null&&abs(q-y)<.25,'rampa cortada en '+s.toFixed(1));y=q}assert.ok(abs(y-r.y1)<.03)}
// Geometría: turnos cortos, datos finitos y luz horneada.
const scene=new T.Scene();scene.add(new T.HemisphereLight(),new T.DirectionalLight())
const camara=new T.PerspectiveCamera(),cristalFachada={visible:true}
let resolver
const espera=new Promise(r=>resolver=r)
const casa=interiorDorado(T,scene,()=>-1.2,{noche:{value:0},cristalFachada,camara,renderizador:{compileAsync:()=>espera}})
// Cargar las mallas y clips reales. Sólo se simula el decodificador de imágenes.
globalThis.self=globalThis
globalThis.createImageBitmap=async()=>({width:128,height:128,close(){}})
const descargar=globalThis.fetch
globalThis.fetch=async url=>url.protocol==='file:'?new Response(await readFile(url)):descargar(url)

const t0=performance.now();let turno=0,previo=t0,turnos=0
for(const _ of casa.construir()){const t=performance.now();turno=Math.max(turno,t-previo);previo=t;turnos++}
const ms=performance.now()-t0,mallas=casa.grupo.children.filter(o=>o.isMesh&&!o.isInstancedMesh);let tri=0
for(const o of mallas){
 const g=o.geometry;tri+=g.index.count/3
 for(const a of ['position','normal','color'])assert.ok(g.attributes[a].array.every(Number.isFinite),o.name+' '+a)
 let m=0;for(const i of g.index.array)if(i>m)m=i;assert.ok(m<g.attributes.position.count)
}
assert.ok(tri>40000&&tri<420000,'triángulos '+tri);// Las mallas finas sólo se dibujan cerca; las demás van siempre.
const gruesas=mallas.filter(o=>!o.userData.fino);assert.ok(gruesas.length<150,'mallas '+gruesas.length)
// Escaleras: nada corta el paso ni la cabeza de quien sube. Se mira el volumen de
// una persona de 1,95 m a lo largo de cada recorrido, embarques incluidos.
{
 const trozos=[]
 for(const o of mallas)if(!/rotulo/.test(o.name)){const g=o.geometry,p=g.attributes.position.array,x=g.index.array;for(let i=0;i<x.length;i+=3)trozos.push([0,1,2].map(k=>[...p.subarray(x[i+k]*3,x[i+k]*3+3)]))}
 for(const [n,r] of P.rampas.entries()){
  const local=trozos.map(t=>t.map(([u,y,v])=>[(u-r.a[0])*r.u+(v-r.a[1])*r.v,y,-(u-r.a[0])*r.v+(v-r.a[1])*r.u])).filter(t=>Math.min(...t.map(q=>q[0]))<r.l+1.6&&Math.max(...t.map(q=>q[0]))>-1.6&&Math.min(...t.map(q=>q[2]))<.45&&Math.max(...t.map(q=>q[2]))>-.45)
  const choques=new Set()
  for(let s=-1.45;s<=r.l+1.45;s+=.05)for(const d of [-.42,-.21,.013,.2,.42]){
   const pie=r.sube?P.cotaBanda(r,s):r.y0+(r.y1-r.y0)*Math.max(0,Math.min(1,s/r.l))+.2
   for(const [A,B,C] of local){
    // Cota del triángulo en la vertical (s,d), si la pisa.
    const D=(B[0]-A[0])*(C[2]-A[2])-(C[0]-A[0])*(B[2]-A[2]);if(abs(D)<1e-9)continue
    const a=((s-A[0])*(C[2]-A[2])-(C[0]-A[0])*(d-A[2]))/D,b=((B[0]-A[0])*(d-A[2])-(s-A[0])*(B[2]-A[2]))/D
    if(a<0||b<0||a+b>1)continue
    const y=A[1]+a*(B[1]-A[1])+b*(C[1]-A[1]);if(y>pie+.03&&y<pie+1.95)choques.add(s.toFixed(1)+' m, a '+(y-pie).toFixed(2))
   }
  }
  assert.equal(choques.size,0,`rampa ${n}: algo cruza el recorrido en ${[...choques].slice(0,6)}`)
 }
}
// Gente: con piso debajo y sin meterse en los muebles.
const {gente,rutas}=repartir(),{gente:otra}=repartir();assert.equal(gente.length,otra.length);assert.ok(gente.length>200,'personas '+gente.length)
for(const q of gente)if(!q.ruta)assert.ok([q.u,q.v,q.a].every(Number.isFinite))
let malos=0,total=0
for(const r of rutas)for(let i=1;i<r.p.length;i++){
 const A=r.p[i-1],B=r.p[i],l=hypot(B[0]-A[0],B[1]-A[1]),y0=A[2]??r.y,y1=B[2]??r.y
 // B[3]: cruza un torniquete, una puerta o el tabique de equipaje; B[4]: va sobre una escalera.
 if(abs(y1-y0)>.5||B[3]||B[4])continue
 for(let s=.3;s<l;s+=.5){const u=A[0]+(B[0]-A[0])*s/l,v=A[1]+(B[1]-A[1])*s/l;total++;if(P.chocaT1(u,v,.12,y0)){malos++;if(process.argv[2])console.log('choca',u.toFixed(1),v.toFixed(1),y0)}}
}
assert.equal(malos,0,`caminantes sobre obstáculos: ${malos} de ${total}`)
const aqui={x:P.aMundo(-20,35)[0],z:P.aMundo(-20,35)[1],nivelInterior:6.38}
assert.ok(!casa.listo&&cristalFachada.visible)
casa.completar()
assert.ok(!casa.listo&&cristalFachada.visible)
resolver()
await casa.gente.carga
const modelosListos=casa.grupo.children.filter(o=>o.geometry?.attributes.pose)
assert.equal(new Set(modelosListos.map(o=>o.name)).size,modelos.length)
for(let i=0;i<120;i++)casa.actualizar(aqui,.016,camara)
assert.ok(casa.listo&&casa.grupo.visible&&!cristalFachada.visible)
assert.ok(casa.gente.dibujadas>0)
for(const o of modelosListos){
 assert.ok(o.instanceMatrix.array.every(Number.isFinite),o.name)
 assert.ok(o.geometry.attributes.pose.array.every(Number.isFinite),o.name)
}
cristalFachada.visible=true
const [xf,zf]=P.aMundo(410,0)
casa.actualizar({x:xf,z:zf},.016,camara)
assert.ok(casa.grupo.visible&&!cristalFachada.visible&&casa.gente.dibujadas===0)
assert.ok(modelosListos.every(o=>!o.count))
casa.actualizar({x:0,z:0},.016,camara)
assert.ok(!casa.grupo.visible&&cristalFachada.visible)
casa.actualizar(aqui,.016,camara)
assert.ok(casa.grupo.visible&&!cristalFachada.visible&&casa.gente.dibujadas>0)
// La escalera eléctrica avanza hacia su salida.
for(const r of P.rampas.filter(r=>r.sube)){const [x,z]=P.aMundo(r.a[0]+r.u*5,r.a[1]+r.v*5),a=casa.arrastre(x,z,r.y0+(r.y1-r.y0)*5/r.l),[u,v]=P.aLocal(x+a[0],z+a[1]);assert.ok(((u-r.a[0])*r.u+(v-r.a[1])*r.v-5)*r.sube>.4)}
// Ascensores: la cabina recorre sus paradas con el pasajero y la puerta sólo abre en el piso.
for(const e of P.ascensores){
 const [x,z]=P.aMundo(e.u,e.v),borde=[e.u+e.n[0]*P.SEMI,e.v+e.n[1]*P.SEMI];let y=e.y
 for(let viaje=0;viaje<e.paradas.length*2-2;viaje++){
  const orden=casa.ascensor(x,z,y);assert.ok(orden,'sin orden en '+y);orden.usar();let s=0
  while((e.y!==e.meta||e.abre<1)&&s<900){
   casa.actualizar({x,z,nivelInterior:y+1.2},1/30,camara);s++
   assert.ok(casa.contiene(x,z),'la cabina no sale del recinto al cambiar de piso')
   const q=casa.piso(x,z,y);assert.ok(q!==null&&abs(q-y)<.08,'el piso salta en la cabina');y=q
   if(e.y!==e.meta&&e.abre<.6)assert.ok(P.chocaT1(...borde,.29,y),'puerta abierta en marcha')
  }
  assert.ok(s<400&&e.paradas.includes(y),'cabina detenida en '+y);assert.ok(!P.chocaT1(...borde,.29,y),'puerta cerrada al llegar')
  assert.ok(casa.campana()&&!casa.campana())
  // Salir caminando, centímetro a centímetro.
  for(let d=0;d<2.4;d+=.03){
   const [X,Z]=P.aMundo(e.u+e.n[0]*d,e.v+e.n[1]*d),q=casa.piso(X,Z,y)
   assert.ok(q!==null&&abs(q-y)<.05,`sin piso a ${d.toFixed(2)} m al salir en ${y}`);assert.ok(!P.chocaT1(...P.aLocal(X,Z),.29,y),`choca a ${d.toFixed(2)} m en ${y}`)
  }
 }
}
// Las reacciones usan modelos cargados. El mismo impacto sólo se cuenta una vez.
const persona=casa.gente.gente.find(q=>!q.camina&&!q.cola&&q.anim!=='sentado'&&!intocable(q))
const [xp,zp]=P.aMundo(persona.u,persona.v)
assert.ok(casa.alarma(xp,zp,persona.y)&&persona.susto>0)
const tocar=()=>casa.tocar(xp,persona.y+1,zp,xp+.1,persona.y+1,zp)
const golpe=tocar()
assert.equal(golpe.golpe(30),'peaton')
assert.equal(golpe.golpe(30),undefined)
assert.equal(tocar().golpe(80),'bajaPeaton')
assert.ok(persona.caido!==undefined)
// A los niños, y a quien los lleva, ningún disparo ni golpe los alcanza.
const cuidados=casa.gente.gente.filter(intocable)
assert.ok(cuidados.some(q=>/^nin[oa]/.test(modelos[q.modelo]))&&cuidados.some(q=>q.hijo||q.anim==='hombros'))
for(const q of cuidados){
 const resto=casa.gente.gente.filter(o=>o!==q).map(o=>[o,o.caido]);for(const [o] of resto)o.caido=0
 const [x,z]=P.aMundo(q.u,q.v);assert.equal(casa.tocar(x,q.y+1,z,x+.1,q.y+1,z),null)
 for(const [o,antes] of resto)o.caido=antes
}
console.log({area,personas:gente.length,triangulos:tri,mallas:mallas.length,turnos,ascensores:P.ascensores.length,ms:round(ms),turnoMax:+turno.toFixed(1),malos})
