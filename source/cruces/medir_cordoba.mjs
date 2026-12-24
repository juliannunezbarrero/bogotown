// Mide el suelo junto al canal Córdoba (franja_cordoba.json) para comparar antes y después de relieve_ideca.mjs.
//   node source/cruces/medir_cordoba.mjs salida.json          guarda la medida
//   node source/cruces/medir_cordoba.mjs despues.json antes.json   y además compara
import {readFileSync,writeFileSync,existsSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {preparar} from '../prueba_carga.mjs'
const {cargar}=await preparar(false),{altura,cargarPagina,cargarRelieve}=await cargar('relieve')
await cargarRelieve();for(let x=-3900;x<=-2100;x+=300)for(let z=-4600;z<=-2500;z+=300)await cargarPagina(x,z)
const caja=([x,z])=>x>-3280&&x<-2720&&z>-3980&&z<-3120,vias={},casas={},agua=[]
for(let i=-14;i<=-10;i++)for(let j=-16;j<=-12;j++){
 const f=['urbana/','','norte/'].map(d=>new URL(`../../dist/ciudad/${d}${i}_${j}.bin`,import.meta.url)).find(u=>existsSync(u));if(!f)continue
 const d=JSON.parse(gunzipSync(readFileSync(f)))
 for(const [ancho,,nombre,r] of d[0])for(let k=1;k<r.length;k++){
  const [a,b]=[r[k-1],r[k]].map(p=>p.map(v=>v/10)),l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(l<1)continue
  const u=(b[0]-a[0])/l,v=(b[1]-a[1])/l,w=ancho/100
  for(let s=2;s<l;s+=4){
   const p=[a[0]+u*s,a[1]+v*s];if(!caja(p))continue
   const lado=Math.abs(altura(p[0]-v*w,p[1]+u*w)-altura(p[0]+v*w,p[1]-u*w))/(2*w),y=altura(...p),q=e=>altura(p[0]+u*e,p[1]+v*e)
   vias[`${p[0].toFixed(1)},${p[1].toFixed(1)}`]={nombre,lado,hondo:Math.min(q(-14),q(14))-y,largo:Math.abs(q(4)-q(-4))/8,y}
  }
 }
 for(const [id,,,r] of d[1]){const h=r.map(([x,z])=>altura(x/10,z/10)),c=r[0].map(v=>v/10);if(caja(c))casas[id]={c,desnivel:Math.max(...h)-Math.min(...h),y:h.reduce((a,b)=>a+b)/h.length}}
}
writeFileSync(process.argv[2],JSON.stringify({vias,casas}))
const resumen=t=>{const v=Object.values(t.vias),c=Object.values(t.casas),cu=(q,f)=>q.filter(f).length
 return {muestras:v.length,'lado>5%':cu(v,q=>q.lado>.05),'hondo>0,8m':cu(v,q=>q.hondo>.8),'largo>8%':cu(v,q=>q.largo>.08),predios:c.length,'base con >1,5 m':cu(c,q=>q.desnivel>1.5),'peor base':+Math.max(...c.map(q=>q.desnivel)).toFixed(2)}}
console.log(resumen({vias,casas}))
if(process.argv[3]){
 const a=JSON.parse(readFileSync(process.argv[3]));console.log('antes',resumen(a))
 const malas=Object.entries(vias).filter(([,q])=>q.lado>.05||q.hondo>.8).map(([k,q])=>[k,q.nombre,+(q.lado*100).toFixed(1),+(a.vias[k].lado*100).toFixed(1),+q.hondo.toFixed(2),+a.vias[k].hondo.toFixed(2)])
 console.log('vías con más de 5 % de lado u hondonada: punto, nombre, lado ahora, antes, hondo ahora, antes');for(const m of malas)console.log(...m)
 for(const [k,q] of Object.entries(casas))if(q.desnivel>1.2)console.log('predio',k,q.c.join(),'desnivel',q.desnivel.toFixed(2),'antes',a.casas[k].desnivel.toFixed(2))
}
process.exit(0)
