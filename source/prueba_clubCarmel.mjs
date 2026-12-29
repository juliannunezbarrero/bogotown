// Club El Carmel en la Calle 153: cerco continuo contra el andén, malla para bolas por dentro, nada
// sobre la calzada y separador en pasto sólo entre las dos calzadas.
//   node source/prueba_clubCarmel.mjs
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import * as T from '../dist/three.module.min.js'
import {altura,cargarPagina} from '../dist/relieve.js'
globalThis.fetch=async ruta=>new Response(await readFile(new URL('../dist/'+String(ruta).split('?')[0],import.meta.url)))
const club=await import('../dist/clubCarmel.js'),cercas=await import('../dist/cerramientos.js')
const sedes=await readFile(new URL('../dist/sedes.js',import.meta.url),'utf8')
const registro=sedes.split('\n').find(l=>l.includes('./clubCarmel.js'));assert.ok(registro,'El módulo no está en sedes.js')
for(const id of club.celdasCarmel)assert.ok(registro.includes(id),'Falta '+id+' en sedes.js')
const m=r=>r.map(([x,z])=>[x/10,z/10])
const aTramo=(x,z,[a,b],[c,e])=>{const u=c-a,v=e-b,t=Math.max(0,Math.min(1,((x-a)*u+(z-b)*v)/(u*u+v*v||1)));return Math.hypot(x-a-u*t,z-b-v*t)}
const lee=async id=>JSON.parse(gunzipSync(await readFile(new URL('../dist/ciudad/urbana/'+id+'.bin',import.meta.url))))
for(let x=-3500;x<=-2650;x+=200)for(let z=-6400;z<=-5850;z+=200)await cargarPagina(x,z)

// Celdas vecinas incluidas: una vía se guarda donde cae su centro.
const vias=[],muros=[],postes=[],datos={}
for(let i=-14;i<=-10;i++)for(let j=-25;j<=-22;j++)for(const v of (await lee(i+'_'+j))[0])if(!(Math.abs(v[6]||0)>=1))vias.push([v[0]/100,m(v[3]),v[2]])
const enVia=(x,z,g=0)=>vias.find(([w,l,n])=>n!=='Vía de servicio'&&l.some((p,i)=>i&&aTramo(x,z,l[i-1],p)<w+g))?.[2]
for(const id of club.celdasCarmel){
 const d=await lee(id)
 for(const q of d[2])q[1]=m(q[1])
 for(const a of d[3]){a[0]/=10;a[1]/=10}
 club.arboladoOnce(id,d);datos[id]=d
 cercas.murosInstitucionales(id,(x,z,w,l,f=0)=>muros.push([x,z,w,l,f]))
 club.murosInstitucionales(id,(x,z,w,l)=>{assert.ok([x,z,w,l].every(Number.isFinite)&&w>0&&l>0);postes.push([x,z])})
}
const choca=(x,z)=>muros.some(([a,b,w,l,f])=>{const u=Math.cos(f),v=Math.sin(f),X=x-a,Z=z-b;return Math.abs(X*u+Z*v)<=w/2+.01&&Math.abs(Z*u-X*v)<=l/2+.01})

// 1. Del andén de la 153 no se entra al club: cada metro, caminando hacia el norte, se topa el cerco.
let cruces=0
for(let x=-3268;x<=-2880;x++){
 const via=vias.filter(v=>v[2]==='Avenida Calle 153').flatMap(([,l])=>l.slice(1).flatMap((p,i)=>{const a=l[i],t=(x-a[0])/(p[0]-a[0]);return t>=0&&t<=1?[a[1]+(p[1]-a[1])*t]:[]}))
 assert.ok(via.length,'Sin calzada en '+x)
 const z0=Math.min(...via);let topa=0
 for(let s=5.2;s<32&&!topa;s+=.1)if(choca(x,z0-s))topa=s
 assert.ok(topa,'Cerco abierto en x='+x)
 assert.ok(topa>7.2,'El cerco invade el andén en x='+x+': a '+topa.toFixed(1)+' m del eje')
 cruces++
}
// 2. Ni postes ni carpa ni cerco sobre una calzada; la malla para bolas queda por dentro del cerco.
assert.ok(postes.length>=20,'Faltan postes: '+postes.length)
for(const p of postes)assert.ok(!enVia(...p,.4),'Poste sobre '+enVia(...p,.4)+' en '+p)
// 3. Geometría en los tres niveles, por turnos cortos y dentro de su sitio.
const caras=[0,0,0];let turno=0,alto=0
for(const id of club.celdasCarmel)for(const n of [0,1,2]){
 let actual=0,previo=0
 const punto=([x,y,z])=>{
  assert.ok([x,y,z].every(Number.isFinite),id);assert.ok(y>-2&&y<17,id+' cota '+y)
  assert.ok(x>-3275&&x<-2880&&z>-6135&&z<-6020,id+' fuera del club: '+[x,z]);alto=Math.max(alto,y)
  assert.ok(!enVia(x,z),'Dibujo sobre '+enVia(x,z)+' en '+[x,z])
 }
 const lote={face(_,p){assert.ok(p.length===3||p.length===4);p.forEach(punto);actual+=p.length-2},box(_,c,x,y,z,w,h,l){assert.ok(w>0&&h>0&&l>0);punto([x,y,z]);actual+=12},
  rod(_,c,a,b){punto(a);punto(b);assert.ok(Math.hypot(...a.map((v,k)=>v-b[k]))>1e-4);actual+=12}}
 for(const _ of club.dibujar(lote,{id},n,datos[id],altura,T)){turno=Math.max(turno,actual-previo);previo=actual}
 caras[n]+=actual
}
assert.ok(alto>14,'La malla para bolas quedó baja: '+alto)
assert.ok(caras[0]<caras[1]&&caras[1]<caras[2],'No se simplifica: '+caras);assert.ok(turno<900,'Turno pesado: '+turno)
// 4. Las losas de asfalto de las canchas ya no están, y nada crece encima de las nuevas.
const enCanchas=([x,z])=>x>-3036&&x<-2950&&z>-6126&&z<-6090
for(const id of ['-12_-23']){
 assert.ok(!datos[id][2].some(([t,r])=>t===4&&enCanchas([0,1].map(k=>r.reduce((s,p)=>s+p[k],0)/r.length))),'Quedó una cancha de asfalto')
 assert.ok(datos[id][3].length>90,'Se perdieron árboles: '+datos[id][3].length)
}
// 5. El separador en pasto no alcanza los andenes de los lados.
for(const [x,z] of [[-3100,-6046.5],[-2950,-6083.7],[-3230,-6015.8]])assert.ok(club.separadorVerde(x,z)>1.5,'Separador sin pasto en '+[x,z])
for(const [x,z] of [[-3100,-6060],[-3100,-6032],[-2950,-6098],[-2950,-6069],[-3400,-5990],[-2700,-6150]])assert.equal(club.separadorVerde(x,z),0,'Pasto fuera del separador en '+[x,z])
console.log(`Club El Carmel · ${cruces} m de cerco sin hueco sobre la 153, ${postes.length} apoyos fuera de la calzada, ${caras.join(' / ')} caras por nivel, turno mayor ${turno}.`)
