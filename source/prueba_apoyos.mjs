import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import * as T from '../dist/three.module.min.js'
import {chocaPilar} from '../dist/apoyos.js'
import {altura,cargarPagina,cargarRelieve} from '../dist/relieve.js'
import {apoyosViaducto,terraplenesViaducto,viaductos} from '../dist/viaductos.js'
import {pasarelas} from '../dist/pasarelas.js'

globalThis.fetch=async path=>new Response(await readFile(new URL('../dist/'+path,import.meta.url)))
globalThis.requestAnimationFrame=setImmediate
await cargarRelieve()
await Promise.all([
 cargarPagina(-898,-727),cargarPagina(-1197,1107),cargarPagina(-575,106)
])

// Las caras superiores de las cajas son planos horizontales. Se mide su cota
// directamente en los vértices publicados, con tolerancia para Float32.
function cimaCaja(mallas,x,z,ancho,fondo){
 const cerca=(a,b)=>Math.abs(a-b)<.002
 for(const {geometry} of mallas){
  const p=geometry.attributes.position.array
  for(let i=0;i<p.length;i+=12){
   const y=p[i+1]
   if(!cerca(p[i+4],y)||!cerca(p[i+7],y)||!cerca(p[i+10],y))continue
   const xs=[p[i],p[i+3],p[i+6],p[i+9]],zs=[p[i+2],p[i+5],p[i+8],p[i+11]]
   if(cerca(Math.min(...xs),x-ancho)&&cerca(Math.max(...xs),x+ancho)&&
      cerca(Math.min(...zs),z-fondo)&&cerca(Math.max(...zs),z+fondo))return y
  }
 }
}
// El tramo macizo de una rampa que cubre el punto, con la altura de su losa.
function terraplenEn(x,z){
 for(const t of terraplenesViaducto){
  const f=((x-t.x)*t.dx+(z-t.z)*t.dz)/(t.dx*t.dx+t.dz*t.dz);if(f<0||f>1)continue
  const h=t.ha+(t.hb-t.ha)*f
  if(h>=.7&&Math.hypot(x-t.x-t.dx*f,z-t.z-t.dz*f)<=t.A+(t.B-t.A)*f)return {t,f,h}
 }
 return null
}
const aCota=(x,z,radio,y)=>chocaPilar(x,z,radio,y-altura(x,z))

const escenaVial=new T.Scene(),viaducto=viaductos(T,escenaVial,altura)
const x=-897.7810002401939,z=-726.5227021981788
await viaducto.preparar(x,z)
const mallas=escenaVial.children[0].children,capitel=cimaCaja(mallas,x,z,.91,.92)
assert.ok(Number.isFinite(capitel),'El apoyo derecho de Calle 100 tiene capitel')
assert.ok(chocaPilar(x,z,.91),'El fuste corta la cota de la calle')
assert.ok(!chocaPilar(-898.87,-730.382,.91),'El eje bajo el tablero queda libre')
assert.ok(!chocaPilar(-899.959,-734.241,.91),'La máscara deja libre el lado izquierdo')
assert.ok(aCota(x+.86,z,0,capitel-.1),'El capitel sobresale del fuste')
assert.ok(!chocaPilar(x+.86,z,0),'A ras del suelo solo ocupa el fuste')
assert.ok(!aCota(x,z,.91,capitel+.4),'Sobre el tablero no queda un muro')
assert.ok(!aCota(x,z,.91,altura(x,z)-3),'El nivel inferior queda libre')
assert.ok(!chocaPilar(x+.70,z+.814,.1),'La esquina exterior queda libre')
assert.ok(chocaPilar(x+.70,z+.814,.15),'El círculo de mayor radio sí toca la esquina')
assert.ok(chocaPilar(-991.97,-730.924,.38),'El radio alcanza el pilar en la celda adyacente')

const omitidoX=-1196.919097032979,omitidoZ=1106.5626355357613
await viaducto.preparar(omitidoX,omitidoZ)
assert.ok(mallas.length,'La estructura de Calle 80 está montada')
assert.equal(cimaCaja(mallas,omitidoX,omitidoZ,.91,.92),undefined,'El render omite el apoyo corto')
// Aquí la calzada sube en terraplén: con más de 70 cm de alto, lo que detiene es su muro. El apoyo omitido no debe aportar nada:
// ni está en los datos, ni estorba arriba de la losa, ni pasa del borde del muro.
assert.ok(!apoyosViaducto.some(a=>Math.hypot(a.x-omitidoX,a.z-omitidoZ)<2&&chocaPilar(a.x,a.z,.1)&&!terraplenEn(a.x,a.z)),'Tampoco queda un obstáculo en el suelo')
const muro=terraplenEn(omitidoX,omitidoZ)
assert.equal(chocaPilar(omitidoX,omitidoZ,.91),!!muro,'Sin terraplén no hay obstáculo')
if(muro){
 const {t,f,h}=muro,l=Math.hypot(t.dx,t.dz),u=t.dx/l,v=t.dz/l,cx=t.x+t.dx*f,cz=t.z+t.dz*f,lado=Math.sign((omitidoX-cx)*-v+(omitidoZ-cz)*u)||1,fuera=t.A+(t.B-t.A)*f+.91+.05
 assert.ok(!chocaPilar(omitidoX,omitidoZ,.91,h),'Sobre la losa se pasa')
 assert.ok(!chocaPilar(cx-v*lado*fuera,cz+u*lado*fuera,.91),'El obstáculo acaba en el muro')
}

const escenaPeatonal=new T.Scene(),puente=pasarelas(T,escenaPeatonal,altura)
const X=-574.894,Z=105.638,suelo=altura(X,Z)
puente.actualizar(X,Z)
const pasarela=escenaPeatonal.children.filter(m=>m.name==='Pasarela · Diagonal 92')
const cima=cimaCaja(pasarela,X,Z,.49,.47)
assert.ok(Number.isFinite(cima),'La pasarela tiene el apoyo dibujado')
assert.ok(chocaPilar(X+.53,Z,0),'La zapata sobresale en la calle')
assert.ok(!aCota(X+.53,Z,0,suelo+1),'La zapata queda por debajo')
assert.ok(aCota(X+.44,Z,0,cima-.2),'El capitel también sobresale')
assert.ok(!aCota(X,Z,.91,cima+.3),'Sobre la pasarela no queda un muro')
assert.ok(!aCota(X,Z,.91,suelo-2),'Debajo de la zapata hay paso')
assert.ok(!chocaPilar(0,0,.91),'No hay obstáculo lejos de los apoyos')

console.log('Apoyos verificados contra las mallas viales y peatonales con el relieve publicado.')
