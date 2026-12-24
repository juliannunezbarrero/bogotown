// Celdas 8_14 y 8_16 del borde oriental, que faltaban aunque sus vecinas del sur sí estaban: la 8_16, detrás del Politécnico,
// era un hueco encerrado entre la 8_15 y la 8_17; la 8_14 se abría al final de la Calle 60. Ni archivo ni lista en
// dist/urbana.js. Sin ellas no hay suelo, y la malla de los cerros (dist/cerros.js) se descarta a menos de 215 m del ojo.
// Pone el suelo con el relieve de siempre, los tramos de vía que quedaban cortados, la quebrada, los senderos y el bosque.
//   node source/delicias/celda.mjs            idempotente
// Trazados: OpenStreetMap (ODbL), en metros. 8_16: 314204142, 486171827, 314204140, 486171822, 691253116, 86503443 y 751389205.
// 8_14: 217980391 y 509662996; ahí no hay vías ni quebradas y la Calle 60 termina en la 7_14.
// Bosque: eucalipto y pino cerrados, según la aérea de Esri (sólo se miró).
import {readFileSync,writeFileSync,existsSync} from 'node:fs'
import {gzipSync,gunzipSync} from 'node:zlib'
import {Rejilla,azar,leerCelda} from '../parques/comun.mjs'
const RAIZ=new URL('../../',import.meta.url),LADO=256
const dm=r=>r.map(([x,z])=>[Math.round(x*10),Math.round(z*10)])
// Los extremos son los mismos puntos donde cortan las celdas vecinas.
const esquina=[1920.7,3909.4]
const vias16=[
 [238,0,'Transversal 5 Este',[[2005.5,3853],[2002,3870.5],[1998.1,3879.5],[1992.2,3886.3],[1983.9,3891],[1975.6,3893.6],[1966.9,3894.2],[1950.7,3892],[1944.5,3893.3],[1937.2,3897],[1929.4,3902.6],esquina]],
 [238,0,'Transversal 2 Este',[[1920,3981],[1921.2,3978],[1923.9,3970.8],[1927.7,3959.5],[1929.3,3951.1],[1929.1,3943],[1927.8,3935.1],[1925.7,3927.3],esquina]],
 [238,0,'Diagonal 58',[esquina,[1920,3909.7]]]
]
const quebradas16=[
 [[2176,3867],[2158.4,3865.2],[2145.6,3866.3],[2122.7,3868.1],[2112.5,3853]],
 [[1977,3853],[1972.2,3855.8],[1944.1,3857.3],[1935.2,3853]]
]
const senderos16=[
 [[2060.7,3853],[2063.1,3856.1],[2061.7,3861.2],[2057.8,3864.6],[2048.5,3869.3],[2038.9,3876.7],[2034.5,3883],[2032,3893.3],[2036.3,3899.4],[2047.6,3897.6],[2060.8,3896.9],[2068.2,3898.5],[2075.8,3908.6],[2084.1,3920.5],[2099.3,3922.2],[2109.2,3921],[2110.7,3910.6],[2120,3895.3],[2128.2,3890.8]],
 [[1920,3989.5],[1929,3991.3],[1945.1,3968.5],[1950,3952.3],[1951.8,3937.5],[1958.9,3922.3],[1968.5,3913.7],[1989.6,3905.5],[2002,3892.9],[2011.6,3877.6],[2025.3,3862],[2034.6,3853]],
 [[2036.3,3899.4],[2018.5,3920.3]]
]
const senderos14=[
 [[1920,3471.5],[1921.8,3476.5],[1928.4,3493.7],[1930.7,3502.2],[1932.5,3521.6],[1938.6,3539.5],[1947.2,3559.7],[1954.7,3570.3],[1959,3574.2]],
 [[1921.8,3476.5],[1928.2,3458.9],[1931.9,3433.8],[1936.9,3421]],
 [[2176,3519.9],[2167.1,3527.6],[2168.2,3542.2],[2145.2,3551.3],[2140.2,3556.4],[2128.1,3555.4],[2120.2,3564.8],[2103,3553.8],[2084.1,3547.3],[2061.2,3554.8],[2042,3562.2],[2032.4,3558.1],[2013.2,3567.3],[1992.9,3575.7],[1978.2,3574.5],[1964.8,3575.8],[1959,3574.2],[1951.9,3579.1],[1941.4,3582.7],[1936.7,3588.5],[1928.1,3594.3],[1923.6,3589.2],[1920,3581.3]]
]
// cerca() dice dónde el bosque va más tupido: junto a lo transitable, que es lo que se ve desde la calle.
const celdas=[
 {id:'8_16',semilla:816816,vias:vias16,quebradas:quebradas16,senderos:senderos16,cerca:(x,z)=>x<2010&&z<4075||z<3935},
 {id:'8_14',semilla:814814,vias:[],quebradas:[],senderos:senderos14,cerca:x=>x<2020,vecina:'7_14',sendero:2.8}
]
function hacer({id,semilla,vias,quebradas,senderos,cerca,vecina,sendero=1.7}){
 const [i,j]=id.split('_').map(Number),X=i*256-128,Z=j*256-243
 // Suelo libre a 2 m del bosque: lejos de vías, agua, senderos y casas de la vecina que cruzan el borde.
 const R=new Rejilla([id],2);R.g.fill(1)
 const nada=k=>R.g[k]=0
 for(const v of vias)R.banda(v[3],3.4,nada)
 for(const q of quebradas)R.banda(q,3.2,nada)
 for(const s of senderos)R.banda(s,sendero,nada)
 if(vecina)for(const e of leerCelda(vecina)[1]){const r=e[3].map(([x,z])=>[x/10,z/10]);if(r.some(([x])=>x>X-6)){R.poligono([r],nada);R.banda([...r,r[0]],5,nada)}}
 const libre=(x,z)=>{const k=R.en(x,z);return k>=0&&R.g[k]===1}
 const fondo=R.contornos(id,400,2.5).map(r=>[2,r,'ladera'])
 // Dardos agrupados, con el tope por celda y las formas de source/vacios/arbolar.mjs: masas bajas que llegan al piso y,
 // entre ellas, eucaliptos y pinos.
 const TOPE=258,rnd=azar(semilla),arboles=[]
 for(let t=0;t<60000&&arboles.length<TOPE;t++){
  const x=X+2+rnd()*(LADO-4),z=Z+2+rnd()*(LADO-4)
  if(!libre(x,z)||!cerca(x,z)&&rnd()<.62)continue
  const s=cerca(x,z)?10.5:14.5
  if(arboles.some(a=>Math.hypot(a[0]/10-x,a[1]/10-z)<s*(.72+.5*rnd())))continue
  let h,v,perfil
  if(rnd()<.5){h=6.5+4*rnd();v=8;perfil=rnd()<.5?12:23}
  else if(rnd()<.7){h=14+9*rnd();v=4;perfil=2}else{h=12+8*rnd();v=7;perfil=14}
  arboles.push([Math.round(x*10),Math.round(z*10),Math.round(h*2)/2,v,perfil,'ladera'])
 }
 const celda=[vias.map(([a,b,n,r])=>[a,b,n,dm(r),0]),[],[...quebradas.map(r=>[9,dm(r)]),...senderos.map(r=>[6,dm(r)]),...fondo],arboles,[],[]]
 const ruta=new URL('dist/ciudad/urbana/'+id+'.bin',RAIZ),texto=JSON.stringify(celda)
 if(!existsSync(ruta)||gunzipSync(readFileSync(ruta)).toString()!==texto)writeFileSync(ruta,gzipSync(texto,{level:9}))
 console.log(id,'vías',celda[0].length,'zonas',celda[2].length,'árboles',arboles.length)
}
celdas.forEach(hacer)
// La lista de celdas la genera source/urbana/atlas.py; base.py ya las incluye entre los conectores.
const lista=new URL('dist/urbana.js',RAIZ),s=readFileSync(lista,'utf8'),n=s.replace(/"8":\[-12,-12,(?:15,15,17,20|15,20),/,'"8":[-12,-12,14,20,')
if(n!==s)writeFileSync(lista,n)
if(!n.includes('"8":[-12,-12,14,20,'))throw Error('La lista de dist/urbana.js cambió: revisar la columna 8')
