// Agua de OSM contra la del juego (zonas 3, 9 y 10): hectáreas cubiertas y los cuerpos con más faltante.
//   node source/urbana/comparar_agua.mjs [archivo de áreas con TODO=1 de bajar_cobertura.mjs]
// Los lagos que dibuja un módulo (Simón Bolívar, Los Novios, Los Lagartos) y los humedales cubiertos de
// vegetación salen como faltantes a propósito: la razón de cada uno está en coberturas.json.
import {areas} from './coberturas.mjs'
import {readFileSync,existsSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {aGeo} from '../vacios/aerea.mjs'
const C=new Map(),lee=(i,j)=>{const k=i+'_'+j;if(!C.has(k)){let d=null;for(const p of ['urbana/','','norte/']){const f=new URL('../../dist/ciudad/'+p+k+'.bin',import.meta.url);if(existsSync(f)){d=JSON.parse(gunzipSync(readFileSync(f)));break}}C.set(k,d&&d[2].filter(z=>[3,9,10].includes(z[0])))}return C.get(k)}
const den=(r,x,z)=>{let d=false;for(let a=0,b=r.length-1;a<r.length;b=a++){const[x1,z1]=r[a],[x2,z2]=r[b];if((z1>z)!==(z2>z)&&x<(z-z1)*(x2-x1)/(z2-z1)+x1)d=!d}return d}
const R=[];let n=0
for(const {id,t,P} of areas(process.argv[2])){if(t.natural!=='water'&&t.waterway!=='riverbank'&&!['reservoir','basin'].includes(t.landuse))continue;n++
 let tot=0,ok=0,fuera=0,sx=0,sz=0
 for(const [e,...h] of P){let a=1e9,b=1e9,c=-1e9,d=-1e9;for(const[x,z]of e){a=Math.min(a,x);b=Math.min(b,z);c=Math.max(c,x);d=Math.max(d,z)}
  const s=Math.max(3,Math.sqrt((c-a)*(d-b)/4000))
  for(let x=a+s/2;x<c;x+=s)for(let z=b+s/2;z<d;z+=s){if(!den(e,x,z)||h.some(q=>den(q,x,z)))continue
   const w=s*s,L=lee(Math.floor((x+128)/256),Math.floor((z+243)/256));if(!L){fuera+=w;continue}
   tot+=w;sx+=x*w;sz+=z*w
   if(L.some(([k,r])=>k===3?den(r,x*10,z*10):r.some((p,i)=>{if(!i)return false;const[u,v]=r[i-1],dx=p[0]-u,dz=p[1]-v,q=Math.max(0,Math.min(1,((x*10-u)*dx+(z*10-v)*dz)/(dx*dx+dz*dz||1)));return Math.hypot(x*10-u-dx*q,z*10-v-dz*q)<(k===9?20:40)})))ok+=w}}
 if(tot>50)R.push({id,n:t.name||t.water||t.waterway||'',tot,ok,fuera,x:sx/tot,z:sz/tot})}
const S=k=>(R.reduce((s,r)=>s+r[k],0)/1e4).toFixed(1)
console.log('cuerpos OSM',n,'en mapa',R.length,'| ha en mapa',S('tot'),'con agua en el juego',S('ok'),'| fuera del mapa',S('fuera'),'| cuerpos con <50 %:',R.filter(r=>r.ok/r.tot<.5).length)
for(const r of R.sort((a,b)=>(b.tot-b.ok)-(a.tot-a.ok)).slice(0,30)){const g=aGeo(r.x,r.z);console.log(r.id,r.n.slice(0,34).padEnd(34),(r.tot/1e4).toFixed(2),'ha, cubierto',(100*r.ok/r.tot).toFixed(0)+'%',g[1].toFixed(5)+','+g[0].toFixed(5))}
