// node source/chapineroTrece/interiores.mjs — edificios de más de seis pisos de las calles de adentro, que el generador
// común dejaba sin locales. Familia por predio según el uso y los pisos del catastro; lo que el catastro no dice (color,
// ladrillo o pañete, balcón o ventana corrida) sale de una semilla estable. Escribe dist/chapineroTreceInterior.js.
import {readFileSync,writeFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {vistos,ajenos} from '../../dist/chapineroTreceDatos.js'
import {fichasChapinero} from '../../dist/fichasChapinero.js'
import {fileURLToPath} from 'node:url'
const {hypot,max,min}=Math,base=fileURLToPath(new URL('../../',import.meta.url))
// Predios que modela otra rama del backlog o que ya tienen módulo: los anota excluidos.json con su dueño.
const fuera=new Set([...ajenos,...Object.values(fichasChapinero).flat().map(f=>f[0]),...Object.values(vistos).flatMap(l=>Object.keys(l).map(Number)),...Object.keys(JSON.parse(readFileSync(base+'source/chapineroTrece/excluidos.json','utf8'))).map(Number)])
const comercial=/^(Avenida )?(Calle (53|57|59|60|61|62|63|64|65|66|67)|Carrera (9|9A|11|13A|14A|7)|Calle 58)$/
const seg=(x,z,[a,c],[e,g])=>{const u=e-a,v=g-c,t=max(0,min(1,((x-a)*u+(z-c)*v)/(u*u+v*v||1)));return hypot(x-a-u*t,z-c-v*t)}
const azar=(id,k)=>{let h=Math.imul(id|0,0x9e3779b1)^Math.imul(k+7,0x85ebca6b);h=Math.imul(h^h>>>15,0x2c1b3c6d);return ((h^h>>>13)>>>0)/4294967296}
const toma=(l,r)=>l[Math.floor(r*l.length)],salida={};let n=0,locales=0
for(let i=1;i<=3;i++)for(let j=12;j<=17;j++){
 const c=i+'_'+j,d=JSON.parse(gunzipSync(readFileSync(`${base}dist/ciudad/urbana/${c}.bin`))),vias=d[0].map(v=>[v[2]??'',v[3].map(p=>p.map(q=>q/10))])
 for(const [id,p,uso,r0,fr=[]] of d[1]){
  if(p<7||p>24||uso>3||fuera.has(id))continue
  const r=r0.map(q=>q.map(e=>e/10)),x=r.reduce((s,q)=>s+q[0],0)/r.length,z=r.reduce((s,q)=>s+q[1],0)/r.length
  if(x<200||x>860||z<2895||z>4300||!fr.length)continue
  let area=0;r.forEach(([a,b],k)=>{const [e,f]=r[(k+1)%r.length];area+=a*f-e*b});if(Math.abs(area/2)<70)continue
  const tienda=fr.some(k=>{const a=r[k],b=r[(k+1)%r.length],m=[(a[0]+b[0])/2,(a[1]+b[1])/2];return vias.some(([t,l])=>comercial.test(t)&&l.some((q,h)=>h&&seg(...m,l[h-1],q)<17))})
  const v=azar(id,1),w=azar(id,2),ladrillo=uso===2?v<.25:v<.62
  const color=ladrillo?toma(['#a9502f','#b0603c','#9a4a34','#b5714c','#a8573a'],w):toma(uso===2?['#cfc8b4','#b9b2a0','#d8d6cd','#a7a69e','#c9bda0']:['#e2ddd0','#d6cdb8','#cbbfa4','#dcdcd6','#c8b79a'],w)
  const ras=uso===2?toma(['L'+(ladrillo?'cfcabb':color.slice(1)),'L'+color.slice(1)+' N8a8478','V6d6f70'],azar(id,3)):toma(['Icfcabf','Icfcabf Vdad6cc','Lcfcabb','Bcfcabf','Icfcabf'],azar(id,3))
  ;(salida[c]??={})[id]=[p,uso===2?2:0,ladrillo?'l':'p',color,ras,[],tienda?{}:{res:1}];n++;locales+=tienda?1:0
 }
}
writeFileSync(base+'dist/chapineroTreceInterior.js','// Lo escribe source/chapineroTrece/interiores.mjs: no editar aquí. Mismo formato que chapineroTreceDatos.js.\nexport const interiores='+JSON.stringify(salida).replace(/\},"(\d_\d\d)"/g,'},\n"$1"')+'\n')
console.log(n,'edificios,',locales,'con locales abajo',Object.entries(salida).map(([c,l])=>c+':'+Object.keys(l).length).join(' '))
