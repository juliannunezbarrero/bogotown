// Canal Córdoba y Carrera 54: cauce hundido y sin paso, baranda continua, ciclorruta, andenes y puente libres,
// nada sobre la calzada y tres niveles de detalle.
//   node source/prueba_canalCordoba.mjs
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import * as T from '../dist/three.module.min.js'
import {altura,cargarPagina} from '../dist/relieve.js'
globalThis.fetch=async ruta=>new Response(await readFile(new URL('../dist/'+String(ruta).split('?')[0],import.meta.url)))
const canal=await import('../dist/canalCordoba.js'),{tramos}=await import('../dist/canalCordobaDatos.js')
const {via54:F,puente163:G,celdasCanalCordoba:celdas}=canal
const sedes=await readFile(new URL('../dist/sedes.js',import.meta.url),'utf8')
const registro=sedes.split('\n').find(l=>l.includes('./canalCordoba.js'));assert.ok(registro,'El módulo no está en sedes.js')
for(const id of celdas)assert.ok(registro.includes(id),'Falta '+id+' en sedes.js')
const {hypot,min,max,cos,sin,floor}=Math
const aTramo=(x,z,[a,b],[c,e])=>{const u=c-a,v=e-b,t=max(0,min(1,((x-a)*u+(z-b)*v)/(u*u+v*v||1)));return hypot(x-a-u*t,z-b-v*t)}
const dentro=(x,z,r)=>{let d=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[c,e]=r[j];if((b>z)!==(e>z)&&x<(c-a)*(z-b)/(e-b)+a)d=!d}return d}
for(let x=-3750;x<=-3150;x+=100)for(let z=-7150;z<=-5900;z+=100)await cargarPagina(x,z)

const vias=[],muros=[],datos={},antes={}
for(const id of celdas){
 const d=JSON.parse(gunzipSync(await readFile(new URL('../dist/ciudad/urbana/'+id+'.bin',import.meta.url))))
 for(const v of d[0]){v[3]=v[3].map(([x,z])=>[x/10,z/10]);if(!(Math.abs(v[6]||0)>=1))vias.push([v[0]/100,v[3],v[2]])}
 for(const q of d[2])q[1]=q[1].map(([x,z])=>[x/10,z/10])
 for(const a of d[3]){a[0]/=10;a[1]/=10}
 antes[id]=d[4].map(r=>r.map(p=>[...p]))
 canal.arboladoOnce(id,d);datos[id]=d
 canal.murosInstitucionales(id,(...q)=>{assert.ok(q.every(Number.isFinite)&&q[2]>0&&q[3]>0,id+' muro '+q);muros.push(q)})
}
const choca=([x,z],g=.02)=>muros.some(([a,b,w,l,f])=>{const u=cos(f),v=sin(f),X=x-a,Z=z-b;return Math.abs(X*u+Z*v)<=w/2+g&&Math.abs(Z*u-X*v)<=l/2+g})
const enVia=(x,z,g=0)=>vias.find(([w,l])=>l.some((p,i)=>i&&aTramo(x,z,l[i-1],p)<w+g))?.[2]

// 1. El cauce: continuo, hondo y cerrado al paso desde la 153 hasta el puente del norte.
const filas=Object.values(tramos).flat().sort((a,b)=>a.fase-b.fase);let abierto=0
for(const [i,f] of filas.entries()){
 if(i){const a=filas[i-1].perfiles.at(-1),b=f.perfiles[0];assert.ok(hypot(a[0]-b[0],a[1]-b[1])<.03,'Cauce cortado en '+b.slice(0,2))}
 for(const p of f.perfiles){const h=altura(p[0],p[1])-p[6];assert.ok(h>2.2&&h<4.8,'Hondura '+h.toFixed(2)+' en '+p.slice(0,2))}
 if(f.abierto)for(let k=1;k<f.perfiles.length;k++){
  const [a,b]=[f.perfiles[k-1],f.perfiles[k]],m=[(a[0]+b[0])/2,(a[1]+b[1])/2];abierto+=hypot(a[0]-b[0],a[1]-b[1])
  assert.ok(!enVia(...m,1),'Cauce abierto bajo '+enVia(...m,1))
  const enTablero=m[1]<-6737&&m[1]>-6765
  if(!enTablero)assert.ok(choca(m),'Se puede entrar al cauce en '+m)
 }
}
assert.ok(abierto>1000,'Canal corto: '+abierto)
// 2. Baranda sin huecos entre las dos esquinas; la calzada, la ciclorruta y los andenes quedan libres.
let baranda=0
for(let s=22;s<790;s++){
 const fin=F(s,8.42);if(fin[1]<-6728)break
 assert.ok([-.12,0,.12].some(o=>choca(F(s,8.42+o))),'Baranda abierta en '+fin);baranda++
 for(const o of [-5.2,-1.8,1.8,3.4,4.4,5.3,7])assert.ok(!choca(F(s,o)),'Estorbo a '+o+' m del eje en '+F(s,o))
}
assert.ok(baranda>740,'Baranda corta: '+baranda)
for(let a=-8;a<=11;a+=.5)for(const h of [-8.8,-5,-2,1.3,6,8,11])assert.ok(!choca(G(a,h)),'Puente tapado en a='+a+' h='+h)
for(let a=-7;a<=10;a+=.5)for(const h of [-7.55,2.8,4.35,12.72])assert.ok(choca(G(a,h)),'Borde del puente abierto en a='+a+' h='+h)
// 3. El sardinel oriental se corre lo que ocupa la ciclorruta y ningún otro cambia.
let corridos=0
for(const id of celdas)for(const [i,r] of antes[id].entries())for(const [k,p] of r.entries()){
 const q=datos[id][4][i][k],l=hypot(p[0]-q[0],p[1]-q[1])/10;if(!l)continue
 corridos++;assert.ok(l>1.9&&l<2.4&&q[0]>p[0],'Sardinel corrido '+l.toFixed(2)+' m en '+p)
}
assert.ok(corridos>=9,'Sardineles corridos: '+corridos)
// 4. Árboles: ninguno en el agua, la ciclorruta, el andén ni el tablero; y los cipreses forman hilera.
let cipreses=0
for(const id of celdas)for(const [x,z,,t,taxon] of datos[id][3]){
 for(const f of filas)for(let k=1;k<f.perfiles.length;k++){const p=f.perfiles[k];assert.ok(aTramo(x,z,f.perfiles[k-1],p)>min(p[4],p[5])-.4,'Árbol en el cauce: '+[x,z])}
 for(let s=20;s<788;s+=2)for(const o of [0,4.5,7])if(hypot(...F(s,o).map((v,i)=>v-[x,z][i]))<1.3)assert.fail('Árbol sobre la 54 en '+[x,z])
 assert.ok(!dentro(x,z,[G(-9,2.6),G(12,2.6),G(12,13.4),G(-9,13.4)]),'Árbol en el puente')
 if(t===7&&taxon===13)cipreses++
}
assert.ok(cipreses>140,'Cipreses: '+cipreses)
// 5. Agua a ras: sólo quedan los tramos de afuera.
for(const id of celdas)for(const [t,r,uso] of datos[id][2])if((t===3||t===9)&&uso!=='canal')for(const [x,z] of r)
 assert.ok(!filas.some(f=>f.abierto&&f.perfiles.slice(1,-1).some(p=>hypot(p[0]-x,p[1]-z)<3)),'Agua a ras sobre el cauce en '+[x,z])
// 6. Dibujo en los tres niveles, por turnos cortos y sin piezas altas sobre una calzada.
const caras=[0,0,0];let turno=0
for(const id of celdas)for(const n of [0,1,2]){
 let actual=0,previo=0
 const punto=(p)=>{assert.ok(p.every(Number.isFinite),id);assert.ok(p[1]>-5&&p[1]<15,id+' cota '+p);assert.ok(p[0]>-3730&&p[0]<-3255&&p[2]>-7060&&p[2]<-5985,id+' lejos: '+p)}
 const pie=(x,y,z)=>{if(y>.45&&y<4.5)assert.ok(!enVia(x,z,-.05),'Pieza sobre '+enVia(x,z,-.05)+' en '+[x,y,z])}
 const lote={
  face(m,p,c,uv){assert.ok(p.length===3||p.length===4);assert.ok(!uv||uv.every(Number.isFinite),id+' uv');p.forEach(q=>{punto(q);if(m!=='follaje')pie(...q)});actual+=p.length-2},
  box(_,c,x,y,z,w,h,l){assert.ok(w>0&&h>0&&l>0);punto([x,y,z]);pie(x,y,z);actual+=12},
  rod(_,c,a,b,r,R,k=5){for(const p of [a,b]){punto(p);pie(...p)}assert.ok(hypot(...a.map((v,i)=>v-b[i]))>1e-4);actual+=2*k}}
 for(const _ of canal.dibujar(lote,{id},n,datos[id],altura,T,{corriente:{}})){turno=max(turno,actual-previo);previo=actual}
 turno=max(turno,actual-previo);caras[n]+=actual
}
assert.ok(caras[0]<caras[1]&&caras[1]<caras[2],'No se simplifica: '+caras);assert.ok(turno<1500,'Turno pesado: '+turno)
console.log(`Canal Córdoba · ${abierto.toFixed(0)} m de cauce hundido, ${baranda} m de baranda, ${cipreses} cipreses, ${caras.join(' / ')} caras por nivel, turno mayor ${turno}.`)
