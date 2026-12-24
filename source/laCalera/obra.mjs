// Qué va a cada lado de la vía a La Calera, cada 4 m: berma, cuneta, defensa, muro, postes y señales. Lo decide el relieve ya puesto y lo que hay al
// lado (calles que llegan y casas de Catastro), como se ve en fotos de calle (enero de 2026). Escribe dist/laCaleraDatos.js. Idempotente.
//   node source/laCalera/obra.mjs      después de celdas.py
import {readFileSync,writeFileSync,existsSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
const RAIZ=new URL('../../',import.meta.url),{hypot,max,min,abs,round,floor,atan2}=Math
globalThis.fetch=async r=>new Response(readFileSync(new URL(String(r).split('?')[0],new URL('dist/',RAIZ))))
const {altura,cargarRelieve,cargarPagina}=await import('../../dist/relieve.js');await cargarRelieve()
import {MIRADOR} from '../../dist/laCaleraSitios.js'
const {eje}=JSON.parse(readFileSync(new URL('eje.json',import.meta.url)))
for(const [x,z] of eje)for(const a of [-40,40])for(const b of [-40,40])await cargarPagina(x+a,z+b).catch(()=>{})
const n=eje.length,URBANO=175 // estación de 4 m donde acaba el andén de calle (700 m)
const celda=(x,z)=>floor((x+128)/256)+'_'+floor((z+243)/256),abrir=c=>{for(const k of ['urbana/','','norte/']){const f=new URL('dist/ciudad/'+k+c+'.bin',RAIZ);if(existsSync(f))return JSON.parse(gunzipSync(readFileSync(f)))}}
const celdas=[...new Set(eje.flatMap(([x,z])=>[[x-30,z-30],[x+30,z-30],[x-30,z+30],[x+30,z+30]].map(p=>celda(...p))))],vias=[],casas=[]
for(const c of celdas){const d=abrir(c);if(!d)continue;for(const v of d[0])if(!(v[1]===2&&v[0]===400))vias.push([v[0]/100,v[3].map(p=>[p[0]/10,p[1]/10])]);for(const e of d[1])casas.push(e[3].map(p=>[p[0]/10,p[1]/10]))}
const seg=(x,z,a,b)=>{const u=b[0]-a[0],v=b[1]-a[1],t=max(0,min(1,((x-a[0])*u+(z-a[1])*v)/(u*u+v*v||1)));return hypot(x-a[0]-u*t,z-a[1]-v*t)}
const dentro=(r,x,z)=>{let s=false;for(let i=0,j=r.length-1;i<r.length;j=i++)if((r[i][1]>z)!==(r[j][1]>z)&&x<(r[j][0]-r[i][0])*(z-r[i][1])/(r[j][1]-r[i][1])+r[i][0])s=!s;return s}
const aCasa=(x,z)=>{let d=40;for(const r of casas){if(hypot(r[0][0]-x,r[0][1]-z)>60)continue;if(dentro(r,x,z))return 0;r.forEach((p,k)=>d=min(d,seg(x,z,p,r[(k+1)%r.length])))}return d}
const T=eje.map((_,k)=>{const a=eje[max(0,k-1)],b=eje[min(n-1,k+1)],l=hypot(b[0]-a[0],b[1]-a[1]);return [(b[0]-a[0])/l,(b[1]-a[1])/l]})
// Punto a `o` metros a la derecha del que sube.
const P=(k,o)=>[eje[k][0]-T[k][1]*o,eje[k][1]+T[k][0]*o]
const tapar=(a,m)=>{for(let k=0;k<n;k++)if(!a[k]){let j=k;while(j<n&&!a[j])j++;if(k&&j<n&&j-k<=m)for(let i=k;i<j;i++)a[i]=1;k=j}},quitar=(a,m)=>{for(let k=0;k<n;k++)if(a[k]){let j=k;while(j<n&&a[j])j++;if(j-k<m)for(let i=k;i<j;i++)a[i]=0;k=j}}
const lados=[-1,1].map(g=>{
 const paso=[],drop=[],sube=[],casa=[],mirador=[]
 for(let k=0;k<n;k++){
  paso[k]=k<URBANO||k>=n-3||vias.some(([w,l])=>l.some((b,i)=>i&&[4.2,5.6,7].some(o=>{const p=P(k,g*o);return seg(...p,l[i-1],b)<w+1.1})))?1:0
  const y=altura(...P(k,g*4.6));drop[k]=y-altura(...P(k,g*14));sube[k]=altura(...P(k,g*10.5))-y;casa[k]=min(aCasa(...P(k,g*6)),aCasa(...P(k,g*9)));mirador[k]=g<0&&k*4>=MIRADOR[0]-2&&k*4<=MIRADOR[1]+2
 }
 const defensa=drop.map((d,k)=>+(d>2&&casa[k]>4&&!paso[k])),muro=sube.map((d,k)=>+(d>2.7&&casa[k]>3.5&&!paso[k]))
 tapar(defensa,4);tapar(muro,3);for(let k=0;k<n;k++)if(paso[k]||casa[k]<3||mirador[k])defensa[k]=muro[k]=0
 quitar(defensa,5);quitar(muro,5)
 return {borde:paso.map((q,k)=>q||mirador[k]?0:sube[k]>.8?2:casa[k]<5?3:1),defensa,muro:muro.map((q,k)=>q?min(3.4,max(1.2,sube[k]*.8)):0),paso,casa}
})
// Alto del muro sin dientes.
for(const l of lados){const m=l.muro.slice();for(let k=0;k<n;k++)if(m[k]){let s=0,c=0;for(let j=k-3;j<=k+3;j++)if(m[j]){s+=m[j];c++}l.muro[k]=s/c}
 // Las puntas mueren contra el talud.
 for(let k=1;k<n-1;k++)if(m[k]){if(!m[k-1]||!m[k+1])l.muro[k]=.4;else if(!m[k-2]||!m[k+2])l.muro[k]*=.65}}
// Curvas de menos de 48 m de radio: delineadores por fuera y aviso 55 m antes en cada sentido.
const giro=eje.map((_,k)=>{const a=T[max(0,k-3)],b=T[min(n-1,k+3)];return atan2(a[0]*b[1]-a[1]*b[0],a[0]*b[0]+a[1]*b[1])/24}),senales=[],libre=(k,g,o)=>k>URBANO&&k<n-4&&!lados[(g+1)/2].paso[k]&&aCasa(...P(k,g*o))>1.2
const en=(k,g)=>g*(lados[(g+1)/2].defensa[k]?6.3:lados[(g+1)/2].muro[k]?5.75:6.2)
for(let k=URBANO;k<n;k++)if(abs(giro[k])>1/48){let j=k;while(j<n&&abs(giro[j])>1/60&&giro[j]*giro[k]>0)j++;const s=giro[k]>0?1:-1 // gira a la derecha: por fuera queda la izquierda
 if((j-k)*4>14){for(let i=k;i<j;i+=3)if(libre(i,-s,6.3))senales.push([i,en(i,-s),0,s])
  for(const [d,g,v] of [[k-14,1,1],[j+13,-1,-1]])for(const e of [0,2,-2,4,-4,6])if(d+e>URBANO&&d+e<n-4&&libre(d+e,g,6.4)){senales.push([d+e,en(d+e,g),1,s*v,v]);break}}
 k=j}
// 30 km/h cada 700 m por sentido; prohibido adelantar no lleva: lo dice la doble línea.
for(let k=URBANO+12;k<n-20;k+=175)for(const g of [1,-1])for(const e of [0,2,-2,4,-4])if(libre(k+e,g,6.4)&&!senales.some(q=>q[1]*g>0&&abs(q[0]-k-e)<4)){senales.push([k+e,en(k+e,g),2,1,g]);break}
// Postes de concreto con luminaria cada 40 m, del lado del monte si se puede; el cable salta de uno a otro.
const postes=[];for(let k=URBANO+4;k<n-3;k+=10){let q;for(const e of [0,1,-1,2,-2,3])for(const g of [1,-1]){const o=g*(lados[(g+1)/2].muro[k+e]?5.7:6.7),v=lados[(g+1)/2];if(q||k+e>=n||v.paso[k+e]||aCasa(...P(k+e,o))<.9||senales.some(s=>s[1]*g>0&&s[0]===k+e))continue;if(postes.length&&postes.at(-1)[1]*g<0&&e<3&&!v.muro[k+e]&&lados[(1-g)/2].paso[k+e]===0&&aCasa(...P(k+e,-o))>.9)continue;q=[k+e,round(o*10)/10]}if(q)postes.push(q)}
const tira=a=>a.join(''),r=v=>round(v*10)/10
writeFileSync(new URL('dist/laCaleraDatos.js',RAIZ),`// Generado por source/laCalera/obra.mjs. Eje cada 4 m en decímetros, de la Carrera 6 al Alto de Patios; por lado (izquierdo y derecho del que sube):
// borde (0 nada, 1 berma con bordillo, 2 berma con cuneta, 3 plataforma frente a casas), defensa y muro en decímetros (base 36).
export const eje=${JSON.stringify(eje.flatMap(p=>[round(p[0]*10),round(p[1]*10)]))}
export const lados=${JSON.stringify(lados.map(l=>[tira(l.borde),tira(l.defensa),l.muro.map(v=>round(v*10).toString(36)).join('')]))}
// Señales [estación, lado en metros, tipo (0 delineador, 1 curva, 2 velocidad), a dónde gira, sentido]; postes [estación, lado].
export const senales=${JSON.stringify(senales.map(q=>[q[0],r(q[1]),...q.slice(2)]))}
export const postes=${JSON.stringify(postes)}
`)
const m=f=>lados.map(l=>f(l).filter(Boolean).length*4)
console.log('metros por lado: defensa',m(l=>l.defensa),'muro',m(l=>l.muro),'cuneta',m(l=>l.borde.map(b=>b===2)),'casas',m(l=>l.borde.map(b=>b===3)),'pasos',m(l=>l.paso.slice(URBANO)),'señales',[0,1,2].map(t=>senales.filter(s=>s[2]===t).length),'postes',postes.length)
