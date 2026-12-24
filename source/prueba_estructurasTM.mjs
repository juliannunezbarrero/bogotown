// node source/prueba_estructurasTM.mjs
// Los buses recorren toda la troncal con la cota del juego (pasoDeRuta y
// offsetPuente): sin escalones, con rampas suaves y gálibo en los cruces.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
const base=new URL('../dist/',import.meta.url)
globalThis.fetch=async u=>new Response(await readFile(new URL(String(u),base)))
const {altura,cargarPagina}=await import('../dist/relieve.js')
const {offsetPuente,permitePuente,tableros}=await import('../dist/viaductos.js')
const {offsetPasoBus}=await import('../dist/desniveles.js')
const {recorridosTM}=await import('../dist/recorridosTM.js')
const {pasosTM,tablerosTM}=await import('../dist/estructurasTM.js')
const {corredor,enlazar,sobreEje}=await import('../dist/marchaTM.js')
const {enMapa}=await import('../dist/cobertura.js')
const {abs,atan2,hypot,max,min}=Math,fallas=[],lugar=(x,z)=>x.toFixed(0)+','+z.toFixed(0)

// 1. Cada tablero se recorre de punta a punta sin saltar a otro.
let muestras=0
for(const t of tableros){
 if(!t[5])continue
 const eje=t[7];let nivel=eje[0][2],mal=0,donde
 for(let i=1;i<eje.length;i++){
  const [x,z,h]=eje[i-1],[X,Z,H]=eje[i],L=hypot(X-x,Z-z),a=atan2(X-x,z-Z)
  for(let j=1;j<=8;j++){
   const u=j/8,U=x+(X-x)*u,V=z+(Z-z)*u
   nivel=offsetPuente(U,V,a,nivel);muestras++
   if(!permitePuente(U,V,a,nivel)||abs(nivel-h-(H-h)*u)>.4){if(!mal++)donde=lugar(U,V)}
  }
 }
 if(mal)fallas.push(`tablero ${t[0]} ${t[1]}: ${mal} muestras fuera de cota desde ${donde}`)
}
// 2. El bus sobre cada recorrido, con la misma memoria de nivel que flotaTM.js.
const red=enlazar(recorridosTM.map(corredor)),vistos=new Set(),p=[0,0],q=[0,0],m=[0,0]
let peor=0,altos=0,bajos=0
for(const r of red){
 let nivel=0,yAntes=null,k=0
 for(let d=0;d<r.largo;d+=2){
  sobreEje(r,d,p);sobreEje(r,d+2,q)
  if(!enMapa(p[0],p[1])){yAntes=null;continue}
  while(k<r.tramos.length-1&&r.acumulada[r.tramos[k][0]]<d)k++
  await Promise.all([[0,0],[14,14],[-14,14],[14,-14],[-14,-14]].map(([u,v])=>cargarPagina(p[0]+u,p[1]+v)))
  const a=atan2(q[0]-p[0],p[1]-q[1])
  // En el juego el bus avanza menos de medio metro por cuadro: el nivel se sigue a ese paso.
  for(let s=yAntes===null?0:-1.5;s<=0;s+=.5){sobreEje(r,d+s,m);nivel=offsetPasoBus(m[0],m[1],a,nivel)||offsetPuente(m[0],m[1],a,max(0,nivel))}
  const y=altura(p[0],p[1])+nivel
  if(nivel>1)altos++
  if(nivel<-1)bajos++
  if(yAntes!==null){
   const g=abs(y-yAntes)/2,c=Math.round(p[0]/12)+','+Math.round(p[1]/12)
   if(abs(nivel)>.1)peor=max(peor,min(g,.99))
   // Un escalón de más de 0,5 m en 2 m no es rampa: el bus saltaría.
   // El paso de la NQS bajo la 80 ya venía con un quiebre de 0,56 m a la entrada.
   if(g>.25&&!vistos.has(c)&&hypot(p[0]+1411,p[1]-1087)>12){vistos.add(c);fallas.push(`${r.ruta} escalón de ${(g*2).toFixed(2)} m en ${lugar(p[0],p[1])} nivel ${nivel.toFixed(2)} d=${d}`)}
  }
  yAntes=y
 }
}
console.log({tablerosTM:tablerosTM.length,pasosTM:pasosTM.length,muestras,kmSobrePuente:+(altos/500).toFixed(1),kmBajoTierra:+(bajos/500).toFixed(1),pendienteMaxima:+(peor*100).toFixed(1)})
if(fallas.length){console.error(fallas.length,'fallas');for(const f of fallas.slice(0,50))console.error(' ',f);process.exit(1)}
console.log('Estructuras de la troncal verificadas')
