// Andenes del puente de la Carrera 50 sobre la Calle 26.
//
//   node source/andenes_puente50.mjs   (después de rasante_tableros.mjs)
//
// OSM trae los andenes a 4 y 6 m del eje de cada losa, o sea encima de los
// carriles, y sin las rampas. Aquí van pegados al borde exterior, siguen la
// cota de la losa de punta a punta y bajan a la 26 por sus escaleras.
// Reescribe la fila "Carrera 50 · Centro Administrativo" de calle26Vial.js.
import {readFile,writeFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
const dist=new URL('../dist/',import.meta.url)
globalThis.fetch=async p=>new Response(await readFile(new URL(String(p).split('?')[0],dist)))
const {altura,cargarPagina,cargarRelieve}=await import('../dist/relieve.js')
const {tableros}=await import('../dist/viaductos.js')
await cargarRelieve()
for(const [x,z] of [[-2190,5700],[-2240,5790],[-2300,5900]])await cargarPagina(x,z)
const {hypot,max,min,round}=Math,mm=v=>round(v*100)/100,mil=v=>round(v*1000)/1000
const losas=tableros.filter(t=>t[0]==='Carrera 50 · Calle 26')
if(losas.length!==2)throw Error('Faltan las losas de la Carrera 50')
// Cada andén termina donde empieza la calzada de un ramal.
const vias=[]
for(const id of ['-9_22','-9_23','-9_24','-8_23','-8_22','-10_23'])for(const v of JSON.parse(gunzipSync(await readFile(new URL('ciudad/urbana/'+id+'.bin',dist))))[0])
 // Los tramos de cuatro carriles son los que cubre la losa.
 if(v[0]!==676)for(let i=1;i<v[3].length;i++)vias.push([v[0]/100,...v[3][i-1].map(q=>q/10),...v[3][i].map(q=>q/10)])
const libre=(x,z,r)=>vias.every(([w,a,b,c,d])=>{const u=c-a,v=d-b,t=max(0,min(1,((x-a)*u+(z-b)*v)/(u*u+v*v||1)));return hypot(x-a-u*t,z-b-v*t)>w+r})
// Las dos losas llevan el exterior a la derecha del sentido de marcha.
const ancho=2.4,aparte=6.2+.6+ancho/2,acceso=.32
const bordes=losas.map(({7:eje})=>eje.map(([x,z,h],i)=>{
 const a=eje[max(0,i-1)],b=eje[min(eje.length-1,i+1)],L=hypot(b[0]-a[0],b[1]-a[1])
 const u=(b[0]-a[0])/L,v=(b[1]-a[1])/L,X=x-v*aparte,Z=z+u*aparte
 return {X,Z,y:altura(x,z)+h+.24,h}
})).map(b=>{
 const bien=q=>q.h>4.6||libre(q.X,q.Z,ancho/2),mitad=b.length>>1
 let i=mitad,j=mitad
 while(i>0&&bien(b[i-1]))i--
 while(j<b.length-1&&bien(b[j+1]))j++
 return b.slice(i,j+1)
})
const cima=max(...bordes.flat().map(b=>b.y))+.02
const centro=bordes[0][bordes[0].length>>1]
const referencias=[[mm(centro.X),mm(centro.Z),mil(cima-altura(mm(centro.X),mm(centro.Z)))]]
const alto=altura(referencias[0][0],referencias[0][1])+referencias[0][2]
const punto=(x,z,y)=>{x=mm(x);z=mm(z);const s=altura(x,z)+acceso;return [x,z,mil(max(0,min(1,(y-s)/(alto-s))))]}
const piezas=bordes.map(b=>{
 const puntos=b.map(q=>punto(q.X,q.Z,q.y))
 puntos[0][2]=puntos.at(-1)[2]=0
 // En voladizo de la losa: sin pilas propias.
 return ['footway',ancho,puntos,[]]
})
// Escaleras hacia el andén sur de la 26, hacia afuera de cada losa.
const escalera=(b,destino)=>{
 const q=b.reduce((m,e)=>hypot(e.X-destino[0],e.Z-destino[1])<hypot(m.X-destino[0],m.Z-destino[1])?e:m)
 const n=12,fin=punto(q.X,q.Z,q.y),puntos=[]
 for(let i=0;i<=n;i++){
  const t=i/n,x=destino[0]+(q.X-destino[0])*t,z=destino[1]+(q.Z-destino[1])*t
  const y0=altura(...destino)+acceso
  puntos.push(i===n?fin:punto(x,z,y0+(q.y-y0)*min(1,t*1.12)))
 }
 puntos[0][2]=0
 return ['steps',2.35,puntos,[]]
}
piezas.push(escalera(bordes[0],[-2307.17,5836.61]),escalera(bordes[1],[-2236.5,5864.5]))
const f=new URL('calle26Vial.js',dist),texto=await readFile(f,'utf8')
const i=texto.indexOf(' ["Carrera 50 · Centro Administrativo"'),j=texto.indexOf(' ["Gobernación"')
if(i<0||j<0)throw Error('Falta la fila de la Carrera 50')
const J=v=>JSON.stringify(v)
await writeFile(f,texto.slice(0,i)+' ["Carrera 50 · Centro Administrativo",false,'+J(referencias)+',[\n'+piezas.map(p=>'  '+J(p)+',\n').join('')+' ]],\n'+texto.slice(j))
for(const [k,t] of losas.entries())console.log(t[1],'cota',t[7].map(([x,z,h])=>(altura(x,z)+h).toFixed(1)).join(' '))
console.log('andenes a',mil(cima))
