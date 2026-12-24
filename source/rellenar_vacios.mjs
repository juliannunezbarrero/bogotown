// Rellena los vacíos del MDT de IDECA que terreno.py convirtió en huecos falsos.
//
// El servicio entrega 0 donde no tiene dato. terreno.py interpolaba entre ese 0
// y el suelo vecino (2568 m) y daba por buena cualquier mezcla mayor que 2300 m:
// en la manzana de la Carrera 13 con Calle 63 (x=255, z=3210), donde IDECA trae
// un vacío de unos 80 m, el suelo del juego caía a -143 m. toma() ya no mezcla,
// pero las páginas publicadas llevan encima los rellenos de los deprimidos, el
// empalme con la ciudad y El Dorado, y rehacerlas desde cero movería todo eso.
//
// Aquí sólo se tocan las muestras a 12 m o menos de un vacío (más allá la página
// coincide con IDECA, máx 1,4 m) con una membrana de Laplace apoyada en las de fuera.
// La lista sale de source/datos/vacios_ideca.json. Es idempotente. Se corre
// antes que los rellenos de deprimidos, la 94 y los puentes.
//
// Uso: node source/rellenar_vacios.mjs [--medir | --consultar]
// --medir informa sin escribir; --consultar rehace la lista desde IDECA.
import {existsSync,readFileSync,writeFileSync} from 'node:fs'
import {join} from 'node:path'
import {RAIZ,CIUDAD,N,ESCALA,leerPaginas,leerMatriz,guardarMatriz,membrana,consultarIdeca} from './paginas_mdt.mjs'
const LISTA=join(RAIZ,'source/datos/vacios_ideca.json'),medir=process.argv.includes('--medir')
// Vacíos revisados uno a uno. El otro que cae en el núcleo (x=566, z=3592, unos
// 20 m) quedó bien relleno en su momento: a menos de 0,3 m del borde. No se toca.
const VACIOS=[{nombre:'Carrera 13 con Calle 63',caja:[170,3140,330,3300]}]
const RADIO=12,RADIO_FONDO=48,PASO=2

if(process.argv.includes('--consultar')){
 const lista=[]
 for(const {nombre,caja:[a,b,c,d]} of VACIOS){
  const p=[];for(let x=a;x<=c;x+=PASO)for(let z=b;z<=d;z+=PASO)p.push([x,z])
  const v=await consultarIdeca(p),vacio=p.filter((_,k)=>Number.isNaN(v[k]))
  if(!vacio.length)throw Error('IDECA ya tiene dato en '+nombre)
  if(vacio.some(([x,z])=>x===a||x===c||z===b||z===d))throw Error('La caja corta el vacío de '+nombre)
  const cerca=(x,z,r)=>vacio.some(q=>Math.hypot(q[0]-x,q[1]-z)<=r),muestras=[],fondo=[]
  for(let i=Math.floor(a/8)-2;i<=c/8+2;i++)for(let j=Math.floor((b+115)/8)-2;j<=(d+115)/8+2;j++)if(cerca(8*i,8*j-115,RADIO))muestras.push([i,j])
  for(let i=Math.floor(a/48)-2;i<=c/48+2;i++)for(let j=Math.floor(b/48)-2;j<=d/48+2;j++)if(cerca(48*i,48*j,RADIO_FONDO))fondo.push([i,j])
  lista.push({nombre,area_m2:vacio.length*PASO*PASO,muestras,fondo})
 }
 writeFileSync(LISTA,'[\n'+lista.map(v=>JSON.stringify(v)).join(',\n')+'\n]\n')
}
if(!existsSync(LISTA))throw Error('Falta '+LISTA+': correr con --consultar')
const lista=JSON.parse(readFileSync(LISTA,'utf8')),paginas=leerPaginas()
const donde=function*(gx,gz){for(const p of paginas){const X=gx-p.u*96+51,Z=gz-p.v*96+51;if(X>=0&&X<N&&Z>=0&&Z<N)yield [p,Z*N+X]}}
const leer=(gx,gz)=>{for(const [p,k] of donde(gx,gz))return p.q[k];throw Error('Sin página '+gx+','+gz)}
const mapa=l=>new Map(l.map(p=>[p.join(','),p]))
for(const {nombre,muestras} of lista){
 let n=0,mayor=0,min=Infinity,max=-Infinity
 const dentro=mapa(muestras)
 for(const [k,v] of membrana(dentro,leer)){
  const [gx,gz]=dentro.get(k),nuevo=Math.round(v),antes=leer(gx,gz)
  if(nuevo!==antes){n++;mayor=Math.max(mayor,Math.abs(nuevo-antes))}
  min=Math.min(min,nuevo);max=Math.max(max,nuevo)
  for(const [p,q] of donde(gx,gz))if(p.q[q]!==nuevo){p.q[q]=nuevo;p.cambio=true}
 }
 console.log(`${nombre}: ${muestras.length} muestras, ${n} cambian, máx ${(mayor/ESCALA).toFixed(2)} m, queda entre ${min/ESCALA} y ${max/ESCALA} m`)
}
for(const p of paginas)if(p.cambio){console.log('página',p.u+'_'+p.v);if(!medir)guardarMatriz(p.ruta,p.q,N,N)}
// El mismo vacío hunde unos 4 m el horizonte de 48 m, en sus dos copias.
for(const [archivo,w,h,i0,j0] of [['relieve.bin',242,417,84,208],['urbana/horizonte.bin',701,1056,400,432]]){
 const q=leerMatriz(join(CIUDAD,archivo),w,h);let n=0,mayor=0
 for(const {fondo} of lista){
  const dentro=mapa(fondo)
  for(const [k,v] of membrana(dentro,(i,j)=>q[(j+j0)*w+i+i0])){
   const [i,j]=dentro.get(k),c=(j+j0)*w+i+i0,nuevo=Math.round(v)
   if(q[c]!==nuevo){n++;mayor=Math.max(mayor,Math.abs(q[c]-nuevo));q[c]=nuevo}
  }
 }
 console.log(archivo,'cambian',n,'máx',mayor/2,'m')
 if(n&&!medir)guardarMatriz(join(CIUDAD,archivo),q,w,h)
}
