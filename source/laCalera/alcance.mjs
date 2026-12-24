// Desde qué distancia se carga cada celda nueva: la menor que evita verla aparecer. Se mira desde la vía, a pie, con el
// relieve de verdad y 9 m de copas y techos; cuenta lo que ocupe más de 3 grados cuadrados. Desde las calles de abajo sólo asoma la columna 12, la
// cresta, que ya entra a 1 km o más: se informa y no manda. Escribe el alcance en celdas.json, que usa celdas.py.
//   node source/laCalera/alcance.mjs     después de terreno.py; tarda un minuto
import {existsSync,readFileSync,writeFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
const {altura,cargarPagina}=await import('./vacios.mjs'),J=f=>JSON.parse(readFileSync(new URL(f,import.meta.url)))
const {eje}=J('eje.json'),N=new Set(J('celdas.json').celdas);for(let x=300;x<6000;x+=384)for(let z=-3400;z<1500;z+=384)await cargarPagina(x,z).catch(()=>{})
const id=(x,z)=>Math.floor((x+128)/256)+'_'+Math.floor((z+243)/256),borde=(x,z,c)=>{const [i,j]=c.split('_').map(Number);return Math.hypot(Math.max(0,Math.abs(x-i*256)-128),Math.max(0,Math.abs(z-j*256+115)-128))}
// Grados cuadrados de celdas nuevas a la vista, según a qué distancia está el borde de cada celda. +9 m: copas y techos.
function ve(x,z,ojo=1.65){const y=altura(x,z)+ojo,r={};for(let a=0;a<360;a+=1.5){const u=Math.sin(a/57.3),v=-Math.cos(a/57.3);let t=-9;for(let d=10;d<2100;d+=12){const X=x+u*d,Z=z+v*d,h=altura(X,Z),g=(h-y)/d,c=id(X,Z);if(N.has(c)){const s=Math.max(0,(h+9-y)/d-Math.max(t,g))*57.3+Math.max(0,g-t)*57.3;if(s>0){const b=borde(x,z,c);r[c]??=[0,b];r[c][0]+=s*1.5}}t=Math.max(t,g)}}return r}
const pasos=eje.filter((_,k)=>k%15===0).map(p=>p.slice(0,2)),calles=[],D=new URL('../../dist/ciudad/',import.meta.url)
for(let i=5;i<11;i++)for(let j=-11;j<3;j++){const f=new URL(i+'_'+j+'.bin',D);if(!existsSync(f))continue;for(const v of JSON.parse(gunzipSync(readFileSync(f)))[0]){if(v[0]===400&&v[1]===2)continue;const p=v[3][v[3].length>>1];if(!calles.some(q=>Math.hypot(q[0]-p[0]/10,q[1]-p[1]/10)<90))calles.push([p[0]/10,p[1]/10])}}
const de=new Map([...N].map(c=>[c,[0,0]]))
for(const [k,P] of [[0,pasos],[1,calles]])for(const p of P)for(const [c,[g,b]] of Object.entries(ve(...p)))if(g>3&&b<1500)de.get(c)[k]=Math.max(de.get(c)[k],b)
const alcance=Object.fromEntries([...de].map(([c,[a,b]])=>[c,Math.min(1500,Math.max(500,Math.ceil((a+40)/50)*50))]))
console.log('puntos',pasos.length,calles.length);for(const [c,[a,b]] of de)console.log(c,'desde la vía',Math.round(a),'desde las calles',Math.round(b),'→',alcance[c])
const j=J('celdas.json');j.alcance=alcance;if(!process.argv.includes('--medir'))writeFileSync(new URL('celdas.json',import.meta.url),JSON.stringify(j)+'\n')
