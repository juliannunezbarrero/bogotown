// node source/jimenez/construir.mjs → dist/avenidaJimenezDatos.js
// Lotes, pisos, albercas y arboledas de la Avenida Jiménez. Insumos en insumos.json: lotes,
// construcciones y calzadas de Catastro (datos abiertos) y agua de OpenStreetMap (ODbL), en metros del juego.
import {readFileSync,writeFileSync} from 'node:fs'
const {lotes,agua,calzadas}=JSON.parse(readFileSync(new URL('insumos.json',import.meta.url)))
const {hypot,abs,max,min,round,floor,ceil,PI,atan2}=Math
const r1=v=>round(v*10)/10,r2=v=>round(v*100)/100

// Edificios con fachada propia en avenidaJimenez.js. Los pisos se contaron en las fotos.
export const propios={
 '003109020004':['esmeraldas',13],'003109020003':['piedra6',6],'003109020012':['franjas13',13],'003109020001':['esquinaSexta',10],
 '003109024008':['uribe',6],'003109024009':['ladrillo8',8],'003109024007':['acero6',6],'003109024006':['tolete5',6],
 '003109024005':['marte',5],'003109024004':['zaragoza',4],'003109024003':['aviatur',9],'003109024002':['costillas',6],
 '003109024001':['continental',9],
 '003110018005':['narino',6],'003110018006':['costillas6',6],'003110018007':['piedra4',4],'003110019007':['emerald',12],
 '003110024015':['hotel',13],'003110023002':['monserrate',10],'003110023003':['lerner',12],
 // San Victorino.
 '003108008001':['vidrio14',14],'003108015004':['losa9',9],'003108015003':['reja9',9],'003108015002':['kimberly',4],'003108015001':['cinta11',11],
 '003108022006':['gallo',8],'003108022005':['bodega',2],'003108022004':['fabrica7',7],'003108022003':['rojo11',10],'003108009015':['esquina13',13],
 // De la Séptima a la Décima.
 '003109015002':['palacio',3],'003110009001':['pedro',5],'003110010003':['faux',9],
 '003109011010':['agrario',13],'003110005009':['cubillos',10],'003110005008':['piedra5',5],'003110005007':['cortina10',10],'003110005006':['balcones9',9],'003110005005':['ministerio',10],
 '003109010001':['negro9',9],'003109010002':['vertical8',8],'003109010003':['cinta8',8],'003109010004':['piedra8',8],'003109010005':['cinta8',8],
 '003109005001':['ladrillo3',3],'003109005002':['aluminio7',7],'003109005003':['cajas8',8],'003109005004':['cinta6',6],'003109005005':['ladrillo3',3],'003109005006':['ladrillo3',3],'003109005017':['deco7',7],
 '003110001018':['neos',8],'003110001011':['piedra6b',6],'003110001012':['piedra5',4],
 '003110014006':['pasaje',6],'003110014007':['tiempo',7],'003110014005':['tiempo',7],'003110014004':['tiempo',7],
}
// Huella propia donde el lote junta cuerpos de alturas muy distintas: la torre dorada y su base, y la nave de La Veracruz.
const cuerpos=[
 {k:'matiz',clave:'matiz',pisos:8,quita:[2220136022],r:[[1402.3,8626.8],[1400.7,8644.1],[1381.2,8641.7],[1379.8,8640.5],[1379.3,8637.9],[1380.8,8635.7]]},
 {k:'ciego',clave:'ciego',pisos:12,quita:[2220136016],r:[[1338.1,8663.9],[1373.3,8660.2],[1372.6,8677.8],[1340.1,8680.9]]},
 {k:'torre',clave:'dorado',pisos:14,quita:[],r:[[1684.9,8417.7],[1706.4,8419.6],[1705.5,8440],[1698.9,8439.5],[1694.3,8452.3],[1686.2,8451.9]]},
 {k:'base',clave:'doradoBase',pisos:2,quita:[2220619290],r:[[1680.1,8417.3],[1684.9,8417.7],[1686.2,8451.9],[1694.3,8452.3],[1698.6,8450.7],[1697.1,8462.8],[1682.1,8461.8]]},
 {k:'veracruz',clave:'veracruz',pisos:3,quita:[2220619296],r:[[1753.2,8357.1],[1787.5,8359.3],[1786.7,8375.6],[1754,8373.6]]},
 {k:'tercera',clave:'tercera',pisos:3,quita:[2220619271],r:[[1735.1,8337.3],[1779.9,8340.9],[1785.2,8341.4],[1784.9,8346.4],[1779.9,8346],[1779.5,8352.3],[1734.4,8349.7]]},
]
const fuera=new Set(['003109015003','003110034001', // claustro del Rosario: otro módulo
 '003109027001','003103005097','003103005094','003103008002','003110028034','003109024010','003103048001','003103028001'])

const area=r=>r.reduce((s,[x,z],i)=>s+x*r[(i+1)%r.length][1]-z*r[(i+1)%r.length][0],0)/2
const centro=r=>r.reduce(([x,z],[u,v])=>[x+u/r.length,z+v/r.length],[0,0])
export function dentro(x,z,r){
 let c=false
 for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[e,f]=r[j];if((b>z)!==(f>z)&&x<(e-a)*(z-b)/(f-b)+a)c=!c}
 return c
}
function simple(r){
 r=r.filter((p,i)=>hypot(p[0]-r[(i+1)%r.length][0],p[1]-r[(i+1)%r.length][1])>.15)
 for(let i=0;i<r.length&&r.length>4;){
  const a=r[(i+r.length-1)%r.length],p=r[i],b=r[(i+1)%r.length],l=hypot(b[0]-a[0],b[1]-a[1])
  if(l&&abs((p[0]-a[0])*(b[1]-a[1])-(p[1]-a[1])*(b[0]-a[0]))/l<.11)r.splice(i,1);else i++
 }
 return area(r)>0?r:r.reverse()
}
function pisosDe(l){
 const total=abs(area(l.anillo)),n=Object.entries(l.pisos).map(([k,a])=>[+k,a]).filter(([k])=>k).sort((a,b)=>b[0]-a[0])
 let s=0
 for(const [k,a] of n){s+=a;if(s>total*.3)return k}
 return s>total*.2?n.at(-1)[0]:0
}
const celdaDe=(x,z)=>floor((x+128)/256)+'_'+floor((z+243)/256)
const preparados=[]
let serie=4100000000
for(const [k,l] of Object.entries(lotes).sort(([a],[b])=>a<b?-1:1)){
 serie++
 if(fuera.has(k)||l.ajeno&&!propios[k])continue
 const r=simple(l.anillo.map(p=>[...p])),propio=propios[k],pisos=propio?.[1]??pisosDe(l)
 if(abs(area(r))<25||!pisos)continue
 // Al occidente de la Décima las huellas del mapa ya son buenas: sólo entran los edificios propios.
 const [x,z]=centro(r)
 if(!propio&&(abs(area(r))>2400||x<1890||!l.quita.length&&l.dist>30))continue
 preparados.push({k,r,pisos,clave:propio?.[0],quita:l.quita.map(q=>q[0]),id:l.quita[0]?.[0]??serie,x,z,uso:pisos>4?1:l.quita[0]?1:2})
}
for(const c of cuerpos){const r=simple(c.r.map(p=>[...p])),[x,z]=centro(r);preparados.push({...c,r,x,z,uso:1,id:c.quita[0]??++serie})}
// La huella cóncava del palacio tiene el centro por fuera del lote: su predio se nombra a mano.
for(const l of preparados)if(l.k==='003109015002'){l.quita=[2220619289];l.id=2220619289}
const lista={}
for(const l of preparados){
 const medianeras=[]
 l.r.forEach((a,i)=>{
  const b=l.r[(i+1)%l.r.length],q=hypot(b[0]-a[0],b[1]-a[1]),x=(a[0]+b[0])/2+(b[1]-a[1])/q*.8,z=(a[1]+b[1])/2-(b[0]-a[0])/q*.8
  if(preparados.some(o=>o!==l&&o.pisos>=l.pisos-1&&dentro(x,z,o.r)))medianeras.push(i)
 })
 const fila=[l.id,l.quita,l.pisos,l.uso,l.r,medianeras];if(l.clave)fila.push(l.clave)
 ;(lista[celdaDe(l.x,l.z)]??=[]).push(fila)
}

// Albercas: eje de aguas abajo hacia aguas arriba, y ancho. OSM las trae de la Décima a la Novena y de la Quinta al
// Parque Germania. Entre la Séptima y la Quinta salen de las fotos de 2025: corren por el andén sur, a 7,5 m del carril.
const albercas=[],pozos=[]
for(const [,p] of agua){
 let m=[0]
 for(const a of p)for(const b of p){const l=hypot(a[0]-b[0],a[1]-b[1]);if(l>m[0])m=[l,a,b]}
 const c=centro(p.slice(0,-1))
 if(m[0]<8){pozos.push([r2(c[0]),r2(c[1]),r2(m[0]/2)]);continue}
 let u=[(m[2][0]-m[1][0])/m[0],(m[2][1]-m[1][1])/m[0]]
 // Los rectángulos de cuatro puntos dan la diagonal: usar el lado largo.
 if(p.length===5){const l=hypot(p[2][0]-p[1][0],p[2][1]-p[1][1]);u=[(p[2][0]-p[1][0])/l,(p[2][1]-p[1][1])/l]}
 if(u[0]<0)u=[-u[0],-u[1]]
 const s=p.map(q=>(q[0]-c[0])*u[0]+(q[1]-c[1])*u[1]),w=p.map(q=>(q[0]-c[0])*-u[1]+(q[1]-c[1])*u[0])
 const A=min(...s),B=max(...s),m0=(max(...w)+min(...w))/2,W=max(...w)-min(...w)
 albercas.push([r2(c[0]+A*u[0]-m0*u[1]),r2(c[1]+A*u[1]+m0*u[0]),r2(c[0]+B*u[0]-m0*u[1]),r2(c[1]+B*u[1]+m0*u[0]),r2(min(max(W,2.6),3))])
}
// Eje del carril de TransMilenio, de occidente a oriente.
export const carril=[[1445,8580],[1483.7,8557.7],[1500.4,8546],[1521.2,8531.5],[1543.2,8517.3],[1562,8505.9],[1582.2,8496.2],[1601.1,8489.8],
 [1622.9,8485.7],[1657.8,8482.1],[1700,8488],[1760,8494],[1820,8499],[1880,8502.5],[1907,8503.5],[1916.5,8502.2],[1953,8491.4],[1977.4,8484.5],[2016.4,8473.9],
 [2056.2,8463],[2066.8,8458.9],[2077.3,8451.9],[2088.3,8441.7],[2099.7,8429.5],[2111.1,8416.5],[2120.1,8407.1],[2129.9,8399.5],[2139.8,8392.9],[2169.9,8374.6],
 [2196.1,8360],[2220.8,8342.8],[2251.7,8316.2],[2277.1,8278.8],[2300.4,8232],[2311.6,8205.4],[2319,8180.2],[2320.9,8153.6],[2320.4,8125.6]]
const largo=(a,b)=>hypot(b[0]-a[0],b[1]-a[1])
function sobre(cadena,x,d){ // punto a la derecha del eje (sur), a d metros, en la abscisa x del juego
 let i=1;while(i<cadena.length-1&&cadena[i][0]<x)i++
 const a=cadena[i-1],b=cadena[i],l=largo(a,b),t=(x-a[0])/(b[0]-a[0]),u=[(b[0]-a[0])/l,(b[1]-a[1])/l]
 return [r2(a[0]+t*(b[0]-a[0])-u[1]*d),r2(a[1]+t*(b[1]-a[1])+u[0]*d)]
}
for(const [x0,x1,d,D] of [[1922,1934,7.4,7.4],[1936.5,1950,7.4,7.4],[1984,1998,7.2,7.5],[2000.5,2014,7.5,7.5],[2016.5,2030,7.5,7.5],[2032.5,2046,7.5,7.5],[2048.5,2056,7.5,7.6],
 [2057.6,2064,7.7,7.9],[2065.6,2073,8,7.8],[2074.4,2083,7.6,6.9],[2084.4,2092.5,6.7,5.9],[2094,2102,5.8,5.8],[2103.6,2111.5,6.2,8]]){
 const a=sobre(carril,x0,d),b=sobre(carril,x1,D);albercas.push([...a,...b,2.1])
}
// De la Novena a la Octava: cuatro albercas con sus pozos (plano 31.03 y fotos de calle de 2012), a 9 m del carril.
for(const [x0,x1] of [[1564,1580.6],[1586.4,1604],[1609.8,1627.6],[1633.4,1651]])albercas.push([...sobre(carril,x0,9),...sobre(carril,x1,9),2.6])
for(const x of [1583.5,1606.9,1630.5])pozos.push([...sobre(carril,x,9),1.5])
pozos.push([1489.9,8564.9,1.5],[1513.6,8549.4,1.5])
albercas.sort((a,b)=>a[0]-b[0])

// Doble hilera de palma de cera y falso pimiento a lado y lado del agua (plano 31.05 y 31.06 del IDPC y fotos de 2025).
const enCalzada=(x,z,m)=>calzadas.some(r=>[[0,0],[m,0],[-m,0],[0,m],[0,-m]].some(([a,b])=>dentro(x+a,z+b,r)))
const arboles={}
const viejas=albercas.filter(a=>a[4]>2.2)
let n=0
for(const [x,z,X,Z] of viejas){
 const l=hypot(X-x,Z-z),u=[(X-x)/l,(Z-z)/l],N=max(2,round(l/6.4))
 for(let i=0;i<N;i++)for(const s of [-1,1]){
  const t=(i+.5)*l/N,o=s*(x>1550&&x<1660?3.7:4.9),p=[r1(x+u[0]*t-u[1]*o),r1(z+u[1]*t+u[0]*o)];n++
  if(enCalzada(...p,.9))continue
  const palma=(i+(s>0))%2===0,h=palma?9+n*7%5:4.6+n*5%4*.55
  ;(arboles[celdaDe(...p)]??=[]).push(palma?[...p,h,6,16]:[...p,r1(h),4,21])
 }
}
const js=v=>JSON.stringify(v)
writeFileSync(new URL('../../dist/avenidaJimenezDatos.js',import.meta.url),`// Generado por source/jimenez/construir.mjs. Metros del juego.
// Lotes por celda: id, predios que reemplaza, pisos, uso, anillo, medianeras y, si tiene fachada propia, su clave.
export const lotesJimenez={
${Object.entries(lista).map(([k,v])=>` '${k}':[\n${v.map(f=>'  '+js(f)).join(',\n')}\n ]`).join(',\n')}
}
// Albercas del Eje Ambiental, de aguas abajo a aguas arriba: x, z, x, z y ancho. Pozos redondos: x, z y radio.
export const albercas=${js(albercas)}
export const pozos=${js(pozos)}
// Eje del carril de TransMilenio sobre el adoquín, de la Décima a Las Aguas.
export const carrilEje=${js(carril)}
export const arbolesEje=${js(arboles)}
// Calzada de adoquín bajo el carril: la consultan carrilTM.js y ejeAmbiental.js.
// Entre la Octava y la Sexta A el carril se abre en dos y toda la plaza es de adoquín.
const ramales=[carrilEje,[[1657.8,8482.1],[1700.9,8483.6],[1762.5,8488.9],[1822.3,8493.4],[1882.1,8496.9],[1903.4,8500.3]],[[1660,8488],[1676.5,8494],[1697,8499],[1736.2,8501],[1778.3,8503],[1857.9,8506.5],[1895.7,8508.2]]]
export function sobreAdoquin(x,z){
 if(x<1446||x>2330||z<8120||z>8590)return false
 return ramales.some(r=>r.some((a,i)=>{
  if(!i)return false
  const b=r[i-1],u=a[0]-b[0],v=a[1]-b[1],t=Math.max(0,Math.min(1,((x-b[0])*u+(z-b[1])*v)/(u*u+v*v)))
  return Math.hypot(x-b[0]-t*u,z-b[1]-t*v)<8.5
 }))
}
`)
console.log('lotes',preparados.length,'propios',preparados.filter(l=>l.clave).length,'albercas',albercas.length,'pozos',pozos.length,'árboles',Object.values(arboles).flat().length)
