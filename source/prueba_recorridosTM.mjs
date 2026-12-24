// node source/prueba_recorridosTM.mjs
// Recorridos troncales: continuidad, servicio en las dos direcciones, bus
// frente a su vagón y carrocería libre de las piezas de estación.
import assert from 'node:assert/strict'
import {recorridosTM,tramosTM,calzadasFaltantes} from '../dist/recorridosTM.js'
import {estacionesTM,contiene} from '../dist/pisoTM.js'
import {corredor,enlazar,posar,cajas,MEDIO} from '../dist/marchaTM.js'
import {enMapa} from '../dist/cobertura.js'

const {abs,atan2,cos,floor,hypot,max,min,sin}=Math
const inicio=performance.now(),red=enlazar(recorridosTM.map(corredor))
const nombre=new Map(estacionesTM.map(e=>[e.id,e.nombre])),porId=new Map(estacionesTM.map(e=>[e.id,e]))
const fallas=[],falla=(...m)=>fallas.push(m.join(' '))

// 1. Continuidad.
assert.ok(red.length>=24&&red.length<=50,'número de recorridos')
let km=0
for(const r of red){
 km+=r.largo/1000
 assert.ok(r.largo>1000,r.nombre)
 assert.ok(r.paradas.length>=1,r.nombre)
 for(let i=1;i<r.puntos.length;i++){
  const [x,z]=r.puntos[i-1],[X,Z]=r.puntos[i],l=hypot(X-x,Z-z)
  if(!(l>.009))falla(r.nombre,'punto repetido',i)
  if(l>520)falla(r.nombre,'salto de',l.toFixed(0),'m en',x,z)
 }
 // Ningún giro que un articulado no pueda hacer: en 12 m de recorrido, menos de 100°.
 for(let d=6;d<r.largo-6;d+=3){
  const p=posar(r,d),giro=abs(atan2(sin(p.a-p.b),cos(p.a-p.b)))
  if(giro>1.35)falla(r.nombre,'giro de',(giro*57.3).toFixed(0)+'° en',p.x.toFixed(0),p.z.toFixed(0))
 }
 const s=red[r.sigue];assert.ok(s,r.nombre+' sin continuación')
 if(!r.continuo){
  const [a,b]=r.puntos.at(-1),[c,d]=s.puntos[0]
  if(enMapa(a,b)||enMapa(c,d))falla(r.nombre,'se corta dentro del mapa en',a,b)
 }
 let previa=-1
 for(const p of r.paradas){if(!(p.d>previa&&p.d<=r.largo+.01))falla(r.nombre,'parada fuera de orden',p.nombre);previa=p.d}
}

// 2. Cada estación abierta se atiende en los dos sentidos.
// SENA solo opera hacia el norte y Las Aguas es terminal de una sola plataforma.
const UN_SENTIDO=new Set([7009,14005])
const sentidos=new Map(),vagones=new Set()
for(const r of red)for(const p of r.paradas){
 if(p.pieza===null)continue
 const e=porId.get(p.id),q=posar(r,p.d)
 if(!sentidos.has(p.id))sentidos.set(p.id,new Set())
 sentidos.get(p.id).add(cos(q.a-e.a)>0?1:-1);vagones.add(p.id+'/'+p.pieza)
}
let sinUso=[]
for(const e of estacionesTM){
 if(!e.abierta||!e.bordes.some(b=>b[0]===2))continue
 const n=sentidos.get(e.id)?.size??0
 if(!n)falla('sin servicio',e.id,e.nombre)
 else if(n<2&&!UN_SENTIDO.has(e.id)&&!e.portal)falla('un solo sentido',e.id,e.nombre)
 for(const p of e.piezas)if(p.tipo===0&&p.bordes.some(b=>b[0]===2)&&!vagones.has(e.id+'/'+p.i))sinUso.push(e.id+'/'+p.i)
}

// 3. El costado queda a 5–35 cm del andén y el centro frente a su vagón.
let luces=[],paradas=0
for(const r of red)for(const p of r.paradas){
 if(p.pieza===null)continue
 paradas++
 const q=posar(r,p.d),pieza=porId.get(p.id).piezas[p.pieza]
 assert.ok(hypot(q.x-p.x,q.z-p.z)<.05,'x,z de la parada '+p.nombre)
 // Costado del andén en tres puntos: nariz, articulación y cola.
 let mejor=null
 for(const [t,X,Z,U,V] of pieza.bordes){
  if(t!==2)continue
  const L=hypot(U-X,V-Z),u=(U-X)/L,v=(V-Z)/L,l=[]
  for(const [s,a] of [[10.5,q.a],[0,q.a],[-7,q.b]]){
   const x=q.x+s*sin(a)+p.lado*MEDIO*cos(a),z=q.z-s*cos(a)+p.lado*MEDIO*sin(a)
   l.push(abs((x-X)*v-(z-Z)*u))
  }
  const s=(q.x-X)*u+(q.z-Z)*v,fuera=max(0,-s,s-L)
  // Una plataforma puede tener dos bordes en la misma línea: vale el de enfrente.
  if(!mejor||max(...l)+fuera<max(...mejor.l)+mejor.fuera)mejor={l,s,L,fuera}
 }
 if(!mejor){falla(r.nombre,'parada sin borde de abordaje',p.nombre);continue}
 luces.push(...mejor.l)
 if(min(...mejor.l)<.05||max(...mejor.l)>.35)falla(r.ruta,p.nombre,p.pieza,'a',mejor.l.map(v=>v.toFixed(2)).join('/'),'m del andén')
 if(mejor.s<9.5||mejor.s>mejor.L-9.5)falla(r.ruta,p.nombre,p.pieza,'no queda frente al vagón',mejor.s.toFixed(1),'de',mejor.L.toFixed(1))
}

// 4. La carrocería no toca ninguna pieza en todo el recorrido.
const celda=24,rejilla=new Map(),clave=(i,j)=>i*8192+j
for(const e of estacionesTM)for(const p of e.piezas){
 const [a,b,c,d]=p.caja
 for(let i=floor((a-12)/celda);i<=floor((c+12)/celda);i++)for(let j=floor((b-12)/celda);j<=floor((d+12)/celda);j++){
  const k=clave(i,j);if(!rejilla.has(k))rejilla.set(k,[]);rejilla.get(k).push([e,p])
 }
}
function invade(puntos,[x,z,a,l],m){
 const u=sin(a),v=-cos(a),w=MEDIO+m;l+=m
 if(contiene(puntos,x,z))return true
 for(let i=0,j=puntos.length-1;i<puntos.length;j=i++){
  const [A,B]=puntos[j],[C,D]=puntos[i]
  const p=(A-x)*u+(B-z)*v,q=(B-z)*u-(A-x)*v,P=(C-x)*u+(D-z)*v,Q=(D-z)*u-(C-x)*v
  let t0=0,t1=1
  for(const [o,d,k] of [[p,P-p,l],[q,Q-q,w]]){
   if(abs(d)<1e-9){if(abs(o)>k){t0=2;break}continue}
   const r=(-k-o)/d,s=(k-o)/d;t0=max(t0,min(r,s));t1=min(t1,max(r,s))
  }
  if(t0<=t1)return true
 }
 return false
}
const golpes=new Map();let poses=0
for(const r of red){
 let k=0
 for(let d=0;d<r.largo;d+=1){
  while(k<r.paradas.length&&r.paradas[k].d<d-50)k++
  const i=r.acumulada
  // Lejos de toda estación no hay nada que comprobar.
  const p=posar(r,d),lista=rejilla.get(clave(floor(p.x/celda),floor(p.z/celda)))
  if(!lista)continue
  poses++
  for(const [e,q] of lista){
   const propia=r.paradas[k]&&abs(r.paradas[k].d-d)<50&&r.paradas[k].id===e.id
   if(cajas(p).some(c=>invade(q.puntos,c,propia?-.005:.06))){
    const c=e.id+'/'+q.i,g=golpes.get(c)??{n:0,r:r.ruta,d,x:p.x,z:p.z,nombre:e.nombre};g.n++;golpes.set(c,g)
   }
  }
 }
}
for(const [k,g] of golpes)falla('la carrocería toca',k,g.nombre,g.n,'poses',g.r,'d='+g.d,g.x.toFixed(1),g.z.toFixed(1))

for(const [ps,c] of calzadasFaltantes)assert.ok(ps.length>1&&(c===1||c===2))
const clase=[0,0,0,0]
for(const t of tramosTM)for(let i=1;i<t.puntos.length;i++)clase[t.clase]+=hypot(t.puntos[i][0]-t.puntos[i-1][0],t.puntos[i][1]-t.puntos[i-1][1])/1000
luces.sort((a,b)=>a-b)
console.log(red.length,'recorridos',km.toFixed(0),'km;',paradas,'paradas en',sentidos.size,'estaciones y',vagones.size,'andenes; vía única',clase.map(v=>v.toFixed(1)).join(' + '),'km (superficie, puente, túnel, mixta)')
console.log('luz al andén',luces[0]?.toFixed(3),luces[luces.length>>1]?.toFixed(3),luces.at(-1)?.toFixed(3),'· vagones sin ruta',sinUso.length,sinUso.join(' '),'·',poses,'poses en',((performance.now()-inicio)/1000).toFixed(1),'s')
if(fallas.length){console.error(fallas.length,'fallas');for(const f of fallas.slice(0,60))console.error(' ',f);process.exit(1)}
console.log('Recorridos verificados')
