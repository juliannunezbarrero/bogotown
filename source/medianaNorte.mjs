// Ejecutar desde la raíz tras cambiar la red. Usar los dos ejes exteriores
// evita que la franja dependa de qué calzadas llegaron a cargar en cada celda.
import {sectorUrbano} from '../dist/urbana.js'
import {sectoresNorte} from '../dist/extensionNorte.js'
import {readFileSync,writeFileSync,existsSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'

const cortes=new Map()
for(let j=-61;j<=6;j++){
 const centro=Math.round((.32*(256*j-115)-705)/256)
 for(let i=centro-1;i<=centro+1;i++){
  const id=i+'_'+j,ruta='dist/ciudad/'+(sectorUrbano(i,j)?'urbana/':sectoresNorte.has(id)?'norte/':'')+id+'.bin'
  if(!existsSync(ruta))continue
  const [vias]=JSON.parse(gunzipSync(readFileSync(ruta)))
  for(const [,,nombre,r] of vias){
   if(!/^Avenida Carrera (20|45)$/.test(nombre))continue
   for(let k=1;k<r.length;k++){
    const [a,b]=r[k-1],[c,d]=r[k]
    for(let z=Math.ceil(Math.min(b,d)/10);z<Math.max(b,d)/10;z++){
     const x=(a+(c-a)*(10*z-b)/(d-b))/10
     const par=cortes.get(z)??[Infinity,-Infinity]
     cortes.set(z,[Math.min(x,par[0]),Math.max(x,par[1])])
    }
   }
  }
 }
}
const datos=[]
for(let z=-15528;z<=1358;z++){
 let [o,e]=cortes.get(z)??cortes.get(z+1)
 // La calzada occidental termina unos metros antes del borde del mapa.
 if(z< -15505)o=-5753.1+(z+15505.5)*.22
 // En la bifurcación de la 92 la rampa hacia la NQS hereda el nombre
 // de la avenida. Seguir la troncal hasta reencontrar la paralela.
 if(z>=0&&z<=400){
  o=.32*z-747
  e=Math.min(e,.32*z-655)
 }
 datos.push([z,o,e])
}
// Eliminar discontinuidades de un metro entre recortes de celdas.
for(let i=1;i<datos.length-1;i++)for(let k=1;k<=2;k++){
 const a=datos[i-1][k],b=datos[i+1][k],x=datos[i][k]
 if(Math.abs(a-b)<2&&Math.abs(x-a)>4)datos[i][k]=(a+b)/2
}
const perfil=[]
function simplificar(i,j){
 let error=.45,corte
 for(let n=i+1;n<j;n++)for(let k=1;k<=2;k++){
  const d=Math.abs(datos[n][k]-datos[i][k]-(datos[j][k]-datos[i][k])*(n-i)/(j-i))
  if(d>error){error=d;corte=n}
 }
 if(corte){simplificar(i,corte);simplificar(corte,j)}
 else perfil.push(datos[i])
}
simplificar(0,datos.length-1)
perfil.push(datos.at(-1))
const archivo='dist/medianaNorte.js'
const lineas=perfil.map((p,i)=>(i%4?'':'\n ')+JSON.stringify(p.map(x=>Math.round(x*10)/10))).join(',')
writeFileSync(archivo,readFileSync(archivo,'utf8').replace(/const perfil=\[[^;]*;/,'const perfil=['+lineas+'\n];'))
console.log(perfil.length,'secciones')
