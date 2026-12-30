// node source/prueba_bebes.mjs
// Revisa la malla del coche de bebé (dist/cocheBebe.js) y que el juego llame al módulo junto a vida().
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {geometriaCoche,RUEDAS} from '../dist/cocheBebe.js'

const g=geometriaCoche(),{position:p,normal:n,tela,rueda}=g.attributes,nv=p.count,ni=g.index.count,ind=g.index.array
assert.ok(ni/3<5400,'triángulos: '+ni/3)
for(const a of [p,n])assert.ok(a.array.every(Number.isFinite))
for(const i of ind)assert.ok(i<nv)
g.computeBoundingBox()
const {min,max}=g.boundingBox
// Medidas de un coche de bebé real; las ruedas pisan y=0 y el puño queda atrás.
assert.ok(Math.abs(min.y)<.01,'las ruedas pisan el piso: '+min.y)
assert.ok(max.y>1.05&&max.y<1.3,'alto '+max.y)
assert.ok(max.x-min.x<.65,'ancho '+(max.x-min.x))
assert.ok(max.z-min.z>.85&&max.z-min.z<1.2,'largo '+(max.z-min.z))
assert.ok(min.z>-.05,'nada detrás del puño')
// Las ruedas son redondas: en la llanta, el punto más lejano en cada dirección está al mismo radio.
RUEDAS.forEach(([x,y,z,r],k)=>{
 assert.ok(Math.abs(y-r)<.001,'rueda '+k+' apoyada')
 const lejos=new Float64Array(12)
 for(let i=0;i<nv;i++)if(rueda.getX(i)===k+1){
  const a=p.getY(i)-y,b=p.getZ(i)-z,s=Math.floor((Math.atan2(a,b)+Math.PI)/(2*Math.PI)*11.99)
  lejos[s]=Math.max(lejos[s],Math.hypot(a,b))
 }
 for(const d of lejos)assert.ok(Math.abs(d-r)<.004,'rueda '+k+' redonda: '+d)
})
// La capota se ve por fuera del color de la tela: sus caras miran hacia afuera.
let afuera=0,total=0
for(let i=0;i<nv;i++)if(tela.getX(i)===1&&p.getY(i)>.85&&p.getZ(i)>.65){total++;if(n.getY(i)*(p.getY(i)-.76)+n.getZ(i)*(p.getZ(i)-.6)+n.getX(i)*p.getX(i)>0)afuera++}
assert.ok(total>80&&afuera/total>.7,'capota hacia afuera: '+afuera+'/'+total)
assert.deepEqual([...new Set(tela.array)].sort(),[0,1,2],'tela fija, tela del coche y cobija')
assert.deepEqual([...new Set(rueda.array)].sort(),[0,1,2,3,4])

const juego=readFileSync(new URL('../dist/juego.js',import.meta.url),'utf8')
assert.match(juego,/import \{bebes\} from '\.\/bebes\.js'/)
assert.match(juego,/vida\(p,dt,now,entorno\)\n  coches\.actualizar\(dt,p,entorno,!cargaInicial\.hidden\)/)
assert.match(juego,/coches\.actualizar\(0,p,entorno,true\)/)
console.log('bebés: coche de',ni/3,'triángulos,',nv,'vértices')
