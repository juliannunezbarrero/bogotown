// Puntos 38 y 41, sitios que faltaban: lo que se dibuja a ras de piso es lo mismo que choca, nada pisa la calzada y el
// peso queda en su tope.   node source/prueba_restantes3841.mjs
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import * as T from '../dist/three.module.min.js'
import {altura,cargarPagina} from '../dist/relieve.js'
const dist=new URL('../dist/',import.meta.url),{hypot,min,max,cos,sin}=Math
globalThis.fetch=async p=>new Response(await readFile(new URL(String(p),dist)))
const sedes=String(await readFile(new URL('sedes.js',dist))),foto=String(await readFile(new URL('edificiosFoto.js',dist)))
// predios: los que reemplaza. tope: triángulos lejos, medio y cerca. libre: puntos por donde se entra a pie.
// bordes: cuánto puede separarse un muro bajo dibujado de lo que choca. asoma: altura mínima que cuenta como muro. rejas: cercos que se dibujan por barrotes.
const sitios=[
 {nombre:'San José Infantil',modulo:'clinicasPrivadas',celda:'-8_10',predios:[1317396426,1401222656,1624564952,2002581204,1176228434,1823952262,1979863336,290046299,1016884533],tope:[400,660,11000],
  solo:async m=>(await import('../dist/clinicaSanJoseInfantil.js')).sanJoseInfantil,libre:[[-2039.2,2572],[-1897.2,2431.6],[-1935,2440]],bordes:2.2},
 {nombre:'Méderi Barrios Unidos',modulo:'clinicasPrivadas',celda:'-8_11',predios:[1223771041,458804885],tope:[400,700,9000],
  solo:async()=>(await import('../dist/clinicaBarriosUnidos.js')).barriosUnidos,libre:[],bordes:2.2},
 {nombre:'Edificio El Museo',modulo:'salmona',dibujo:'dibujar',celda:'6_27',predios:[2220357158],tope:[480,720,8000],libre:[],bordes:1,rejas:[[[1602.4,6779.1],[1596.4,6779.1]]]},
 {nombre:'Alto de los Pinos',modulo:'salmona',dibujo:'dibujar',celda:'5_4',predios:[503599801],tope:[260,530,9000],libre:[[1366,974],[1372,973],[1392,966]],bordes:1.2,asoma:.85},
 {nombre:'Posgrados de Ciencias Humanas',modulo:'salmona',dibujo:'dibujar',celda:'-5_24',predios:[2216764936],tope:[540,1620,13500],libre:[[-1136.6,5936.4],[-1147.4,5945.7]],bordes:1,asoma:1}
]
// Con LISTA=1 enumera los desajustes en vez de parar en el primero.
const exige=(ok,m)=>process.env.LISTA?ok||console.log('- '+m):assert(ok,m)
const memoria=new Map()
async function abrir(id){
 if(memoria.has(id))return memoria.get(id)
 let d=null
 for(const c of ['urbana/','norte/',''])try{d=JSON.parse(gunzipSync(await readFile(new URL('ciudad/'+c+id+'.bin',dist))));break}catch(e){if(e.code!=='ENOENT')throw e}
 if(d){for(const p of [...d[0],...d[1]])p[3]=p[3].map(q=>[q[0]/10,q[1]/10]);const [i,j]=id.split('_').map(Number);await cargarPagina(i*256,j*256-115)}
 memoria.set(id,d);return d
}
const dentro=(p,x,z)=>{let d=false;for(let i=0,j=p.length-1;i<p.length;j=i++)if(p[i][1]>z!==p[j][1]>z&&x<(p[j][0]-p[i][0])*(z-p[i][1])/(p[j][1]-p[i][1])+p[i][0])d=!d;return d}
const aSeg=([x,z],a,b)=>{const u=b[0]-a[0],w=b[1]-a[1],t=max(0,min(1,((x-a[0])*u+(z-a[1])*w)/(u*u+w*w||1)));return hypot(x-a[0]-u*t,z-a[1]-w*t)}
const aBorde=(p,q)=>p.reduce((m,a,i)=>min(m,aSeg(q,a,p[(i+1)%p.length])),1e9)
for(const s of sitios){
 const M=await import('../dist/'+s.modulo+'.js'),[i,j]=s.celda.split('_').map(Number),anillos=new Map(),vias=[]
 for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){const d=await abrir((i+a)+'_'+(j+b));if(!d)continue;for(const p of d[1])anillos.set(p[0],p[3]);for(const v of d[0])if(v[1]>0&&!/servicio/.test(v[2])&&!(Math.abs(v[6]||0)>=1))for(let k=1;k<v[3].length;k++)vias.push([v[3][k-1],v[3][k],v[0]/100])}
 await M.prepararCelda?.(s.celda)
 const renglon=sedes.split('\n').find(l=>l.includes("import('./"+s.modulo+".js')"));assert(new RegExp("[' ]"+s.celda+"[' ]").test(renglon),s.nombre+' sin conectar en sedes.js')
 for(const p of s.predios){assert(anillos.has(p),'predio ausente '+p);assert(M.sustituye(p,[...memoria].find(([,d])=>d?.[1].some(q=>q[0]===p))[0]),'sigue el edificio genérico '+p)}
 const solo=await s.solo?.(M)
 // Si el predio tiene modelo de fotos, tiene que estar excluido: si no, quedarían dos superpuestos.
 {let f='';try{f=String(gunzipSync(await readFile(new URL('edificios/'+s.celda+'.bin',dist))))}catch(e){if(e.code!=='ENOENT')throw e}
  for(const p of s.predios)assert(!f.includes('"'+p+'":')||foto.split('\n').some(l=>/(Propias|aMano)=new Set/.test(l)&&l.includes(p)),'dos modelos en '+p)}
 // Choque: la huella propia, o el anillo de Catastro; y las piezas sueltas con su giro, igual que las arma el juego.
 const solidos=s.predios.flatMap(p=>M.huellasCentro?.(p,anillos.get(p))??[anillos.get(p)]),piezas=[]
 ;(solo?(id,r)=>solo.muros.forEach(m=>r(...m)):M.murosInstitucionales)?.(s.celda,(x,z,w,l,a=0)=>{const c=cos(a),e=sin(a);piezas.push([[-w,-l],[w,-l],[w,l],[-w,l]].map(([u,v])=>[x+(u*c-v*e)/2,z+(u*e+v*c)/2]))})
 const choca=[...solidos,...piezas],cuenta=[]
 for(const n of [0,1,2]){
  let t=0;const muros=[...s.rejas??[]],b={face(m,p){t+=p.length-2;assert(p.length<5&&p.flat().every(Number.isFinite),s.nombre)
    if(n<2||p.length<4||m==='pavers'||m==='grass'||m==='road')return
    const y=p.map(q=>q[1]);if(min(...y)>.9||max(...y)<(s.asoma??1.6))return
    const [a,c]=[...p].sort((u,v)=>u[1]-v[1]);if(hypot(c[0]-a[0],c[2]-a[2])>.4)muros.push([[a[0],a[2]],[c[0],c[2]]])
   },rod(){t+=14},box(){t+=12}}
  const pasos=solo?solo.dibujar({b,T,n,altura,base:altura(...solo.centro)}):M[s.dibujo](b,{id:s.celda},n,null,altura,T,{})
  for(const _ of pasos);cuenta.push(t);assert(t<=s.tope[n],`${s.nombre} pesa ${t} en n=${n}, tope ${s.tope[n]}`)
  if(n<2)continue
  for(const [a,c] of muros)for(const f of [.1,.5,.9]){
   const q=[a[0]+(c[0]-a[0])*f,a[1]+(c[1]-a[1])*f]
   exige(choca.some(p=>dentro(p,...q)||aBorde(p,q)<s.bordes),`${s.nombre}: muro dibujado que no choca en ${q.map(v=>v.toFixed(1))}`)
   for(const [u,v,w] of vias)exige(aSeg(q,u,v)>w+.5,`${s.nombre}: sobre la calzada en ${q.map(v=>v.toFixed(1))}`)
  }
  // Y al revés: cada costado que choca tiene un muro a la vista.
  for(const p of solidos)for(let k=0;k<p.length;k++){
   const a=p[k],c=p[(k+1)%p.length];if(hypot(c[0]-a[0],c[1]-a[1])<4)continue
   const q=[(a[0]+c[0])/2,(a[1]+c[1])/2],L=hypot(c[0]-a[0],c[1]-a[1]),N=[(c[1]-a[1])/L*.7,(a[0]-c[0])/L*.7]
   // Un borde con edificio a los dos lados no se ve.
   if([1,-1].every(e=>solidos.some(o=>dentro(o,q[0]+N[0]*e,q[1]+N[1]*e))))continue
   exige(muros.some(([u,v])=>aSeg(q,u,v)<s.bordes+.3),`${s.nombre}: choca con algo que no se ve en ${q.map(v=>v.toFixed(1))}`)
  }
 }
 for(const q of s.libre??[])exige(choca.every(p=>!dentro(p,...q)&&aBorde(p,q)>.45),`${s.nombre}: entrada tapada en ${q}`)
 console.log(s.nombre,cuenta.join(' / ')+' triángulos lejos, medio y cerca')
}
