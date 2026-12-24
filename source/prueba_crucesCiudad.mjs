// Pasos a desnivel que arma source/cruces/motor.mjs ciudad: un carro o un bus pasa por arriba y por abajo de
// cada cruce, con el auditor, y se miden gálibo, pendiente, ladeo de la calle de abajo, bordillos viejos y agua.
//   node source/prueba_crucesCiudad.mjs
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {existsSync,readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {auditar} from './auditar_desniveles.mjs'
const D=new URL('../dist/',import.meta.url),leer=f=>JSON.parse(readFileSync(new URL('cruces/datos/'+f,import.meta.url))),{abs,hypot,max,min,floor}=Math
const datos=leer('ciudad.json'),conf=leer('ciudad_cruces.json'),osm=JSON.parse(readFileSync(new URL('datos/cruces_osm.json',import.meta.url)))
const zona=await import('../dist/crucesCiudad.js'),{tableros}=await import('../dist/viaductos.js'),{altura,cargarPagina}=await import('../dist/relieve.js')
const {asignarNiveles,bordillosEnSuperficie}=await import('../dist/desniveles.js'),{sectorUrbano}=await import('../dist/urbana.js'),{sectoresNorte}=await import('../dist/extensionNorte.js')
const ejes=new Set([...datos.tableros,...datos.pasos].map(t=>t.eje_vial)),sitios=Object.entries(conf).filter(([e])=>ejes.has(e)).flatMap(([e,l])=>l.filter(q=>!q.omitir).map(q=>({...q,eje:e})))
assert.ok(sitios.length>=5,'faltan cruces')
// Pares de OSM de cada cruce. Los que se dejaron por escrito van en `pendiente`: [arriba, abajo].
const claves=new Map()
for(const q of sitios){
 const s=new Set([...q.sobre,...q.bajo]),fuera=new Set((q.pendiente??[]).map(p=>p.join())),l=osm.cruces.filter(c=>(s.has(c[2])||s.has(c[3]))&&!['obra','peatonal','agua','metro','sótano'].includes(c[4])&&hypot(c[0]-q.x,c[1]-q.z)<420&&!fuera.has(c[2]+','+c[3]))
 for(const c of l)claves.set(c.slice(0,4).join(),q)
}
const salida=await auditar(c=>claves.has(c.slice(0,4).join()))
const malos=salida.filter(r=>r.estado!=='bien')
assert.equal(malos.length,0,malos.length+' pasos dañados:\n'+malos.slice(0,20).map(r=>`${r.x},${r.z} · ${r.arriba} sobre ${r.abajo} (${r.sup}-${r.inf}): ${r.fallas.join(' · ')}`).join('\n'))
assert.equal(salida.length,claves.size,'cruces sin medir')
for(const r of salida)assert.ok(!(r.galibo<4.35),`${r.arriba} sobre ${r.abajo} en ${r.x},${r.z}: ${r.galibo} m libres`)
// Pendiente de cada losa nueva: 11 %, y hasta 13 % en un ramal corto.
const propios=new Set(datos.tableros.map(t=>t.grupo)),losas=tableros.filter(t=>propios.has(t[0].replace(' · carril','')))
assert.ok(losas.length>=datos.tableros.length,'losas de menos')
for(const t of losas){
 const e=t[7];for(let k=0;k<e.length;k+=60)await cargarPagina(e[k][0],e[k][1]);await cargarPagina(...e.at(-1))
 const y=e.map(p=>altura(p[0],p[1])+p[2])
 for(let i=0,j=0;i<e.length;i++){let L=0;j=i;while(j<e.length-1&&L<8){j++;L+=hypot(e[j][0]-e[j-1][0],e[j][1]-e[j-1][1])}if(L<8)break;if(max(e[i][2],e[j][2])<.4)continue;const g=abs(y[j]-y[i])/L;assert.ok(g<(conf._empinadas[t[0]]?.[0]??(t[2]===1?.13:.115)),`${t[0]} · ${t[1]}: ${(100*g).toFixed(0)} % en ${e[i][0].toFixed(0)},${e[i][1].toFixed(0)}`)}
}
// La calle de abajo no queda ladeada: 5 % de lado a lado en 35 m a cada lado del cruce.
let medidos=0,ladeados=[]
const cerca=(e,x,z)=>{let m=[1e9,0];for(let i=1;i<e.length;i++){const [a,b,h=0]=e[i-1],[c,d,H=0]=e[i],u=c-a,v=d-b,t=max(0,min(1,((x-a)*u+(z-b)*v)/(u*u+v*v||1))),q=hypot(x-a-u*t,z-b-v*t);if(q<m[0])m=[q,h+(H-h)*t]}return m}
const celdas=new Map(),celda=id=>{if(!celdas.has(id)){const [i,j]=id.split('_').map(Number),f=new URL('ciudad/'+(sectorUrbano(i,j)?'urbana/':sectoresNorte.has(id)?'norte/':'')+id+'.bin',D);const d=existsSync(f)?JSON.parse(gunzipSync(readFileSync(f))):null;if(d)asignarNiveles(d[0],id);celdas.set(id,d)}return celdas.get(id)}
const bajoLosa=(id,m)=>{const [i,j]=id.split('_').map(Number);return losas.filter(t=>t[7].some(p=>abs(p[0]-i*256)<128+m&&abs(p[1]-j*256+115)<128+m))}
for(const id of Object.keys(zona.niveles)){
 const d=celda(id),L=bajoLosa(id,20);if(!d)continue
 const aRas=d[0].filter(v=>!v[6]||abs(v[6])<2).map(v=>[v[0]/100,v[3].map(p=>[p[0]/10,p[1]/10])])
 for(const [w,p] of aRas)for(let i=1;i<p.length;i++){
  const [x,z]=p[i-1],[X,Z]=p[i],l=hypot(X-x,Z-z);if(l<12)continue
  for(let s=6;s<l;s+=18){const a=x+(X-x)*s/l,b=z+(Z-z)*s/l;if(!L.some(t=>{const [q,h]=cerca(t[7],a,b);return q<35&&h>4}))continue
   const u=-(Z-z)/l*w,v=(X-x)/l*w;await cargarPagina(a,b);medidos++;const g=abs(altura(a+u,b+v)-altura(a-u,b-v))/(2*w);if(g>.05&&!(conf._ladeadas?.puntos??[]).some(([p,q])=>hypot(p-a,q-b)<50))ladeados.push(`${a.toFixed(0)},${b.toFixed(0)}: ${(100*g).toFixed(0)} %`)}
 }
 // Ningún bordillo de la vía vieja atraviesa lo que pasa por debajo.
 for(const b of bordillosEnSuperficie(d[4]??[],id,d[8]))for(let k=1;k<b.length;k++){
  const x=(b[k-1][0]+b[k][0])/20,z=(b[k-1][1]+b[k][1])/20
  if(L.some(t=>{const [q,h]=cerca(t[7],x,z);return q<t[3]&&h>.8})){const q=aRas.find(([w,p])=>cerca(p,x,z)[0]<w-.6);assert.ok(!q,`bordillo atravesado bajo una losa en ${x.toFixed(0)},${z.toFixed(0)}`)}
 }
}
assert.ok(ladeados.length<=medidos*.02,`calles ladeadas bajo un puente: ${ladeados.length} de ${medidos}: ${ladeados.join(' · ')}`)
// Las estaciones que van sobre un puente quedan a ras del bus.
if(zona.estacionesElevadas){
 const {cotaPiso,estacionesTM}=await import('../dist/pisoTM.js')
 for(const id in zona.estacionesElevadas){const e=estacionesTM.find(e=>e.id==id),p=e.piezas[0],x=p.puntos.reduce((s,q)=>s+q[0],0)/p.puntos.length,z=p.puntos.reduce((s,q)=>s+q[1],0)/p.puntos.length;const E=zona.estacionesElevadas[id];for(let k=0;k<E.length;k+=20)await cargarPagina(E[k][0],E[k][1]);await cargarPagina(x,z);const q=E.reduce((a,b)=>hypot(b[0]-x,b[1]-z)<hypot(a[0]-x,a[1]-z)?b:a),losa=q[2],s=cotaPiso(e,p,x,z,altura)-altura(q[0],q[1])-losa;assert.ok(s>1&&s<1.5&&losa>3,`Estación ${e.nombre}: andén a ${s.toFixed(2)} m de la losa`)}
}
// El agua junto a cada losa: plana, 1,5 m o más por debajo de la calzada que la cruza y nunca por encima del terreno de afuera.
const mojado=(id,x,z)=>(celda(id)?.[2]??[]).some(([t,r])=>{const p=r.map(q=>[q[0]/10,q[1]/10]);if(t===9||t===10)return cerca(p,x,z)[0]<(t===9?1.3:3.3);if(t!==3)return false;let s=false;for(let i=0,j=p.length-1;i<p.length;j=i++)if(p[i][1]>z!==p[j][1]>z&&x<(p[j][0]-p[i][0])*(z-p[i][1])/(p[j][1]-p[i][1])+p[i][0])s=!s;return s})
const idDe=(x,z)=>floor((x+128)/256)+'_'+floor((z+243)/256);let laminas=0
for(const o of datos.tableros.filter(t=>t.losa||t.cauce)){
 const t=losas.find(t=>t[0]===o.grupo&&t[1]===o.nombre&&hypot(t[7][0][0]-o.eje[0][0],t[7][0][1]-o.eje[0][1])<260&&cerca(o.eje,t[7][3][0],t[7][3][1])[0]<.6);if(!t)continue
 const e=t[7],m=e[e.length>>1],agua=[]
 for(const p of e)if(mojado(idDe(p[0],p[1]),p[0],p[1])){laminas++;assert.ok(p[2]>1.5,`${o.cruce} bajo ${o.nombre}: agua a ${p[2].toFixed(1)} m de la calzada en ${p[0].toFixed(0)},${p[1].toFixed(0)}`)}
 for(let a=-40;a<=40;a+=8)for(let b=-40;b<=40;b+=8){const x=m[0]+a,z=m[1]+b;if(!mojado(idDe(x,z),x,z))continue;await cargarPagina(x,z);agua.push(altura(x,z))}
 agua.sort((a,b)=>a-b);if(agua.length>4)assert.ok(agua[floor(agua.length*.9)]-agua[floor(agua.length*.1)]<1.1,`${o.cruce} junto a ${o.nombre} en ${m[0].toFixed(0)},${m[1].toFixed(0)}: la lámina sube ${(agua[floor(agua.length*.9)]-agua[floor(agua.length*.1)]).toFixed(1)} m`)
}
// Un puente de un solo vano (`claro`) no tiene pilas en el agua.
{const {apoyosViaducto}=await import('../dist/viaductos.js'),claros=datos.tableros.filter(t=>t.claro);assert.ok(claros.length>=2)
 for(const p of apoyosViaducto){const t=tableros[p.tablero];if(claros.some(c=>c.grupo===t?.[0]&&c.nombre===t[1]&&cerca(c.eje,p.x,p.z)[0]<c.semi+.5))assert.ok(!mojado(idDe(p.x,p.z),p.x,p.z),`pila de ${t[1]} en el agua, en ${p.x.toFixed(0)},${p.z.toFixed(0)}`)}}
// Donde dos losas sobre agua se unen, la baranda de una no cruza la calzada de la otra.
{const L=losas.filter(t=>t[0].startsWith('Puentes sobre agua'));for(const t of L)t[7].forEach((q,k)=>{if(!k||k===t[7].length-1)return;const a=t[7][k-1],b=t[7][k+1],l=hypot(b[0]-a[0],b[1]-a[1]),u=(b[0]-a[0])/l,v=(b[1]-a[1])/l,w=q[3]??t[3]
 for(const [bit,s] of [[1,-1],[2,1]]){const x=q[0]-s*w*v,z=q[1]+s*w*u;if(L.some(p=>p!==t&&p[0]===t[0]&&cerca(p[7],x,z)[0]<(p[3]-.5)))assert.ok((q[4]??0)&bit,`baranda de ${t[1]} sobre ${t[0]} en ${x.toFixed(0)},${z.toFixed(0)}`)}})}
// El corte del suelo (casillas de 25 cm) llega detrás de la cara del muro: si no, sus dientes asoman como una línea suelta.
{const {excavacionesCiudad}=await import('../dist/crucesZonas.js'),M={};for(const [id,[x,z,w,h,t]] of Object.entries(excavacionesCiudad)){const m=new Uint8Array(w*h);for(let k=0;k<t.length;k+=2)m.fill(1,t[k],t[k]+t[k+1]);M[id]=[x,z,w,h,m]}
 const corte=(x,z)=>{const q=M[idDe(x,z)];if(!q)return 0;const i=floor((x-q[0])*4),j=floor((z-q[1])*4);return i>=0&&j>=0&&i<q[2]&&j<q[3]&&q[4][j*q[2]+i]}
 let n=0,mal=0;for(const [,r] of (await import('../dist/crucesCiudad.js')).pasos)for(const [semi,,,ini,fin,e] of r)for(let k=1;k<e.length;k++){if(k>ini&&k<=fin)continue;const [x,z,h]=e[k-1],[X,W,H]=e[k],l=hypot(X-x,W-z);if(Math.min(-h,-H)<.4||l<.01)continue;const u=(X-x)/l,v=(W-z)/l
  for(let d=.1;d<l;d+=.2)for(const s of [-1,1]){n++;if(!corte(x+u*d-v*s*(semi+.02),z+v*d+u*s*(semi+.02)))mal++}}
 assert.ok(mal<n*.003,`el suelo asoma por la cara de los muros en ${mal} de ${n} puntos`)}
// Las ciclorrutas y los andenes sobre el agua: se cruzan a pie y en bicicleta, por su losa y sin caer al cauce.
const {offsetPuente,permitePuente}=await import('../dist/viaductos.js'),{chocaPilar}=await import('../dist/apoyos.js'),{senderoARas,sendas:altas}={...await import('../dist/crucesZonas.js'),...await import('../dist/crucesCiudad.js')}
const conSenda=datos.tableros.filter(t=>t.senda);assert.ok(conSenda.length>=9&&altas.length===conSenda.length,'sendas sobre el agua: '+conSenda.length)
for(const e of altas){
 assert.ok(!senderoARas(e).length,'se dibuja también a ras '+e[0])
 for(const apie of [true,false])for(const ida of [1,-1]){
  const p=ida>0?e:[...e].reverse();let h=0,y0=null
  for(let i=1;i<p.length;i++)for(let k=1;k<=8;k++){
   const x=p[i-1][0]+(p[i][0]-p[i-1][0])*k/8,z=p[i-1][1]+(p[i][1]-p[i-1][1])*k/8,a=Math.atan2(p[i][0]-p[i-1][0],p[i-1][1]-p[i][1])
   await cargarPagina(x,z);assert.ok(permitePuente(x,z,a,h,apie),`senda cortada en ${x.toFixed(0)},${z.toFixed(0)}`)
   h=offsetPuente(x,z,a,h,apie);const y=altura(x,z)+h
   assert.ok(y0===null||abs(y-y0)<.2,`senda con escalón de ${(y-y0).toFixed(2)} m en ${x.toFixed(0)},${z.toFixed(0)}`);y0=y
   assert.ok(!chocaPilar(x,z,.35,h),`algo estorba la senda en ${x.toFixed(0)},${z.toFixed(0)}`)
  }
 }
}
// Peso: unos 70 triángulos por estación. Tope por celda, el de Suba con Boyacá, que lleva ocho losas.
const peso={};for(const t of losas)for(const p of t[7]){const id=floor((p[0]+128)/256)+'_'+floor((p[1]+243)/256);peso[id]=(peso[id]??0)+1}
const pesada=Object.entries(peso).sort((a,b)=>b[1]-a[1])[0];assert.ok(pesada[1]<=440,`celda ${pesada[0]}: ${pesada[1]} estaciones de tablero`)
// Calles que se meten en una zanja o un cauce: sólo las que ya estaban así antes de esta zona, en ladera.
const {hondonadas}=await import('./cruces/hondonadas.mjs'),viejas=conf._hondonadas??[],h=(await hondonadas(undefined,z=>z.startsWith('ciudad'))).filter(([x,z])=>!viejas.some(([a,b])=>hypot(a-x,b-z)<45))
assert.equal(h.length,0,'calles metidas en una zanja: '+JSON.stringify(h.slice(0,6)))
console.log(`Ciudad: ${sitios.length} cruces, ${salida.length} pasos recorridos por arriba y por abajo, ${losas.length} losas, ${medidos} puntos de calle sin ladeo, ${laminas} de agua bajo losas, ${altas.length} sendas; celda más cargada ${pesada.join(', ')} estaciones`)
