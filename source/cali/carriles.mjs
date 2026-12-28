// Lo que separador.py no puede leer de las celdas: carriles de TransMilenio a ras, tableros y zanjas junto a la Avenida Ciudad de Cali.
// Lo corre separador.py; imprime JSON: {tm:[[puntos,semiancho]], losas:[[puntos,semiancho]], zanjas:[[x,z]]}.
import {readFileSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
const R=fileURLToPath(new URL('../../dist/',import.meta.url)),E=JSON.parse(readFileSync(new URL('eje.json',import.meta.url)))
globalThis.fetch=async u=>new Response(readFileSync(R+String(u).split('?')[0]))
const [{rutas},{calzadasDistritales},{calzadasFaltantes},{calzadasRas},{calzadasZonas,fueraDeCalzadas},{tableros},{excavado}]=await Promise.all(['redTM','operacionTM','recorridosTM','estructurasTM','crucesZonas','viaductos','desniveles'].map(n=>import(R+n+'.js')))
const G=new Map();for(const p of E){const k=Math.floor(p[0]/60)+'_'+Math.floor(p[1]/60);G.has(k)?G.get(k).push(p):G.set(k,[p])}
const alEje=(x,z)=>{let m=1e9;const i=Math.floor(x/60),j=Math.floor(z/60);for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)for(const p of G.get(i+a+'_'+(j+b))??[])m=Math.min(m,Math.hypot(p[0]-x,p[1]-z));return m}
const cerca=p=>alEje(p[0],p[1])<50,partir=(p,w,o)=>{let l=[];for(let i=1;i<p.length;i++){if(cerca(p[i-1])||cerca(p[i])){if(!l.length)l.push(p[i-1].slice(0,2));l.push(p[i].slice(0,2))}else if(l.length){o.push([l,w]);l=[]}}if(l.length)o.push([l,w])}
const tm=[],losas=[],zanjas=[]
for(const {puntos,tramos} of rutas){let ini=0;for(const [fin,carriles,tipo] of tramos){if(tipo==='superficie')partir(puntos.slice(ini,fin+1),carriles===2?3.17:1.69,tm);ini=fin}}
for(const [puntos,carriles,,escalas] of [...fueraDeCalzadas([...calzadasDistritales,...calzadasFaltantes,...calzadasRas]),...calzadasZonas])partir(puntos,(carriles===2?3.17:1.69)*Math.max(1,...(escalas??[1])),tm)
for(const t of tableros){const p=t.find(q=>Array.isArray(q)&&Array.isArray(q[0]));if(p)partir(p,(typeof t[3]==='number'?t[3]:5),losas)}
const vistos=new Set();for(const [X,Z] of E)for(let a=-34;a<=34;a+=2)for(let b=-34;b<=34;b+=2){const x=Math.round((X+a)/2)*2,z=Math.round((Z+b)/2)*2,k=x*1e6+z;if(vistos.has(k))continue;vistos.add(k);if(excavado(x,z,.5))zanjas.push([x,z])}
console.log(JSON.stringify({tm,losas,zanjas}))
