// Lo que separador.py no puede leer de las celdas: carriles de TransMilenio a ras, tableros y zanjas junto a la Calle 80.
// Lo corre separador.py; imprime JSON: {tm:[[puntos,semiancho]], losas:[[puntos,semiancho]], zanjas:[[x,z]], eje:[[x,z]]}.
import {readFileSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
const R=fileURLToPath(new URL('../../dist/',import.meta.url))
globalThis.fetch=async u=>new Response(readFileSync(R+String(u).split('?')[0]))
const [{rutas},{calzadasDistritales},{calzadasFaltantes},{calzadasRas},{calzadasZonas,fueraDeCalzadas},{tableros},{excavado},{alEje}]=await Promise.all(['redTM','operacionTM','recorridosTM','estructurasTM','crucesZonas','viaductos','desniveles','calle80Frentes'].map(n=>import(R+n+'.js')))
const cerca=p=>p[0]<-250&&p[0]>-9700&&alEje(p[0],p[1])[0]<45,partir=(p,w,o)=>{let l=[];for(let i=1;i<p.length;i++){if(cerca(p[i-1])||cerca(p[i])){if(!l.length)l.push(p[i-1].slice(0,2));l.push(p[i].slice(0,2))}else if(l.length){o.push([l,w]);l=[]}}if(l.length)o.push([l,w])}
const tm=[],losas=[],zanjas=[]
for(const {puntos,tramos} of rutas){let ini=0;for(const [fin,carriles,tipo] of tramos){if(tipo==='superficie')partir(puntos.slice(ini,fin+1),carriles===2?3.17:1.69,tm);ini=fin}}
for(const [puntos,carriles,,escalas] of [...fueraDeCalzadas([...calzadasDistritales,...calzadasFaltantes,...calzadasRas]),...calzadasZonas])partir(puntos,(carriles===2?3.17:1.69)*Math.max(1,...(escalas??[1])),tm)
for(const t of tableros){const p=t.find(q=>Array.isArray(q)&&Array.isArray(q[0]));if(p)partir(p,(typeof t[3]==='number'?t[3]:5),losas)}
for(let x=-9700;x<-250;x+=2)for(let z=-1300;z<1600;z+=2){if(alEje(x,z)[0]>32)continue;if(excavado(x,z,.5))zanjas.push([x,z])}
console.log(JSON.stringify({tm,losas,zanjas}))
