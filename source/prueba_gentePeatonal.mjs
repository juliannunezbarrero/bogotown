// node source/prueba_gentePeatonal.mjs
// Gente donde no hay andén: el Eje Ambiental de la Jiménez y las peatonales del centro tienen rutas que vida.js puede
// recorrer sin pisar calzada, carril, agua ni edificio, con los pies en el piso; y los patios de Corabastos, su gente.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {cargarCelda,espacio,vida,invasionTM} from './peatones/comun.mjs'
import {pisos} from './peatones/piso.mjs'
const {hypot,min,max,ceil,floor}=Math
const {carrilEje}=await import('../dist/avenidaJimenezDatos.js'),{paseosPeatonales}=await import('../dist/paseosPeatonalesDatos.js')
assert.equal(vida.limite,16,'tope de peatones');assert.equal(vida.rad,69,'radio de peatones')
const vecinas=[]
for(let i=3;i<=11;i++)for(let j=26;j<=37;j++){const d=await cargarCelda(i,j);if(d)vecinas.push(d)}
const aSeg=(x,z,q)=>{const u=q.u-q.x,v=q.v-q.z,t=max(0,min(1,((x-q.x)*u+(z-q.z)*v)/(u*u+v*v)));return hypot(x-q.x-t*u,z-q.z-t*v)}
const rutasEn=(datos,p)=>vida.aceras(datos,p).filter(q=>q.len&&q.cruce==null&&!q.pasajera)
// --- El Eje Ambiental, de la Sexta a la Tercera: gente a menos de 14 m de todo el recorrido.
const eje=[];for(let i=1;i<carrilEje.length;i++){const [a,b]=carrilEje[i-1],[c,d]=carrilEje[i],n=ceil(hypot(c-a,d-b)/4);for(let k=0;k<n;k++){const p=[a+(c-a)*k/n,b+(d-b)*k/n];if(p[0]>1883&&p[0]<2228)eje.push(p)}}
const servido=datos=>eje.filter(([x,z])=>rutasEn(datos,{x,z}).some(q=>aSeg(x,z,q)<14)).length/eje.length
const sin=servido(vecinas.map(d=>Object.assign([...d],{paseos:d.paseos?.filter(r=>!r.pisos)}))),con=servido(vecinas)
assert.ok(con>.9,'el Eje Ambiental sigue sin gente: '+con.toFixed(2));assert.ok(sin<.35,'la prueba no distingue: '+sin.toFixed(2))
// --- Cada paseo del centro.
let tramos=0,metros=0
const mallas=new Map(),P=await pisos();for(const id of ['8_33','8_34'])mallas.set(id,await P.leer(id))
await P.limpiar()
for(const d of vecinas)for(const r of d.paseos??[]){
 if(!r.pisos)continue
 const [[x,z],[X,Z]]=r;if(x<900||x>2800||z<7000||z>9300)continue
 const l=rutasEn([{4:[],paseos:[r]}],{x:(x+X)/2,z:(z+Z)/2}).filter(q=>q.pisos===r.pisos)
 assert.ok(l.length&&l[0].len>=9,'paseo que nadie puede recorrer '+r);tramos++
 for(const q of l){
  metros+=q.len
  for(let s=0;s<=q.len;s+=.5){
   const a=q.x+(q.u-q.x)*s/q.len,b=q.z+(q.v-q.z)*s/q.len,en=a.toFixed(1)+','+b.toFixed(1)
   assert.ok(espacio.fueraCalzada(a,b,.2),'peatón en la calzada '+en)
   assert.ok(!invasionTM(a,b,.35),'peatón en el carril '+en)
   assert.ok(!espacio.bloqueo(a,b,.34,null,false),'peatón contra un obstáculo '+en)
   const h=vida.pisoDe(q,a,b),piso=mallas.get(floor((a+128)/256)+'_'+floor((b+243)/256))?.(a,b)
   assert.ok(h>-.05&&h<.45)
   if(piso&&!q.pisos.some((v,i)=>i%2&&Math.abs(v-q.desde-s)<1))assert.ok(Math.abs(piso[0]-h)<.06,'pies a '+(h-piso[0]).toFixed(2)+' m del piso '+en)
  }
 }
}
assert.ok(tramos>400,'faltan paseos en el centro: '+tramos)
assert.match(await readFile(new URL('../dist/bebes.js',import.meta.url),'utf8'),/datos\.paseos\.filter\(r=>!r\.pisos\)/,'los niños no van junto al carril')
// --- Corabastos: más gente de madrugada, con tope por celda y nadie dentro de un camión, un arrume o una bodega.
const D=await import('../dist/plazasMercadoDatos.js'),C=await import('../dist/corabastosGente.js'),{patios}=await import('../dist/patioMercadoDatos.js'),{dentro}=await import('../dist/plazasMercado.js')
for(let i=-35;i<=-30;i++)for(let j=37;j<=41;j++)await cargarCelda(i,j)
const carga=[...Object.values(patios).flatMap(p=>p.camiones.filter(([x,z])=>!D.camiones.some(c=>hypot(c[0]-x,c[1]-z)<3)).map(([x,z,a])=>D.rect(x,z,a,1.7,4.3))),...D.camiones.map(([x,z,a])=>D.rect(x,z,a,1.7,4.3))]
const libre=(x,z)=>dentro(D.loteCo,x,z)&&!espacio.bloqueo(x,z,.33,null,false)&&!carga.some(r=>dentro(r,x,z))
const porCelda={}
for(const g of C.gente){
 assert.ok(D.gentePlazas.includes(g),'gente que no sale');const k=floor((g.x+128)/256)+'_'+floor((g.z+243)/256);porCelda[k]=(porCelda[k]??0)+1
 const [a,b,c,d]=g.ruta??[g.x,g.z,g.x,g.z],n=ceil(hypot(c-a,d-b))||1
 for(let i=0;i<=n;i++)assert.ok(libre(a+(c-a)*i/n,b+(d-b)*i/n),'estorbo en el camino de '+[g.x,g.z]+' a '+i+' m')
}
assert.ok(max(...Object.values(porCelda))<=30,'tope por celda '+JSON.stringify(porCelda))
for(const p of [...C.arrumes,...C.bultos])assert.ok(D.arrumes.includes(p)||D.bultos.includes(p),'arrume que no se dibuja')
const patio=[];for(let x=-8560;x<-7850;x+=20)for(let z=9720;z<10300;z+=20)if(dentro(D.loteCo,x,z)&&!espacio.bloqueo(x,z,.5,null,false))patio.push([x,z])
const media=l=>patio.reduce((s,[x,z])=>s+l.filter(g=>hypot(g.x-x,g.z-z)<60).length,0)/patio.length
const dia=media(D.gentePlazas.filter(g=>!g.madrugada)),noche=media(D.gentePlazas)
assert.ok(noche>7&&noche>dia*1.4,'poca gente en los patios: '+dia.toFixed(1)+' de día, '+noche.toFixed(1)+' de madrugada')
console.log({eje:[sin,con].map(v=>+v.toFixed(2)),tramos,metros:Math.round(metros),celdas:Object.keys(paseosPeatonales).length,corabastos:{dia:+dia.toFixed(1),madrugada:+noche.toFixed(1),porCelda:max(...Object.values(porCelda))}})
