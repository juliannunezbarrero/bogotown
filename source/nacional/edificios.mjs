// Edificios, canchas y parqueaderos de la Ciudad Universitaria y del Centro Antonio Nariño.
//   node source/nacional/edificios.mjs            (idempotente)
// Lee las huellas de source/nacional/osm.json (OpenStreetMap, ODbL) y de los predios de Catastro
// que ya están en las celdas, y escribe dist/campusNacionalDatos.js, que dibuja dist/campusNacional.js.
// Los estilos, pisos y acabados de la tabla salen de fotos.
import {readFileSync,writeFileSync,existsSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {fileURLToPath} from 'node:url'
const RAIZ=fileURLToPath(new URL('../../',import.meta.url))
const osm=JSON.parse(readFileSync(new URL('osm.json',import.meta.url),'utf8'))
const via=id=>{const v=osm.vias[id];if(!v)throw Error('Falta la vía '+id);return v}
// [predio de Catastro, huella ('c' = la del predio; número = vía de OSM; lista = varias; [[x,z]…] = a mano),
//  estilo, pisos, opciones]. Un predio con varias filas se parte en varios edificios.
// Opciones: n número del edificio, r rótulo, h alto en metros, t techo, d fondo de la vertiente,
// c color de muro, ct color de techo, g rumbo de la cubierta, patios huecos interiores.
const cuadro=(x,z,w,l,g)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>[x+a*w/2*Math.cos(g)-b*l/2*Math.sin(g),z+a*w/2*Math.sin(g)+b*l/2*Math.cos(g)])
const gris='#8d8e89',oscuro='#5f6361',claro='#d9d8d0',barro='#a65f45',verde='#3d4a40'
const tabla=[
 // Costado occidental: Camilo Torres y Uriel Gutiérrez, antiguas residencias; Hemeroteca.
 [2216003072,24410560,'residencia',5,{n:'B3',r:'UNIDAD CAMILO TORRES'}],
 [2215613955,'c','residencia',5],
 [2216003073,24410561,'residencia',5,{n:'B2'}],
 [2216003074,24265938,'residencia',5,{n:'861',r:'URIEL GUTIERREZ'}],
 [2216011264,24265818,'arcos',1,{n:'571',r:'HEMEROTECA NACIONAL',h:9.6}],
 // Norte: portería de la 53, Genética, IPARM, talleres, Biología e Instituto de Ciencias Naturales.
 [2216371738,'c','blanco',1,{n:'905',h:4.4}],
 [2216748545,'c','geneticaB',2,{n:'426',r:'INSTITUTO DE GENETICA',lucera:[-1249,4899,13,13,.62]}],
 [2216748546,191327609,'nave',1,{n:'438',h:4.2}],
 ...[2216748547,2216748548,2216748549,2216748550,2216748551,2216748553,2216748554,2216748555,2216748556,2216748559,2216748560,2216748561,2216748562,2216748563,2216748564].map((p,i)=>[p,'c','aula',1,{c:['#c9b27a','#b9705a','#9fae9a'][i%3]}]),
 [2216748552,'c','nave',1,{h:5.2,t:'dientes',g:1.4}],
 [2216748557,'c','nave',1,{n:'433',r:'IMPRENTA',h:6.2,t:'dientes',g:1.4}],
 [2216748558,'c','nave',1,{n:'437',h:4}],
 [2216748565,'c','blanco',2,{n:'431',r:'IPARM',h:7,ct:'#7f8a66'}],
 [2217117184,24265909,'concreto',3,{n:'425',r:'CIENCIAS NATURALES'}],
 [2217117185,'c','blanco',1],[2217117186,'c','blanco',1],
 [2217117193,24265907,'blanco',2,{n:'421',r:'BIOLOGIA',ct:claro}],
 [2217117194,'c','nave',1,{n:'632',h:4.6}],
 [2217117196,'c','nave',1,{h:3.6}],[2217117197,'c','nave',1,{h:3.6}],
 ...[2217117187,2217117188,2217117189].map(p=>[p,'c','nave',1,{h:3}]),
 // Casetas y cuartos sueltos; las dos de la portería 700 las reemplaza su losa.
 ...[2216007168,2216384000,2216748544,2216752641,2216756738,2216760832,2216760833,2216764928,2217117195,2217481730,2217481732,2217850431].map(p=>[p,'c','nave',1,{h:3}]),
 [2216384002,'c',null],[2216384003,'c',null],
 // Servicio Geológico y antiguo Laboratorio Químico Nacional.
 [2217117190,[190507506,190507507],'concreto',2],
 [2217117191,24265906,'geologico',2,{n:'631',r:'SERVICIO GEOLOGICO'}],
 [2217117192,'c','concreto',1],
 [2217117198,'c','concreto',1],
 [2217481728,'c','concreto',1],[2217481729,'c','concreto',1],
 [2217485824,24265905,'concreto',3,{n:'615',r:'LABORATORIO QUIMICO NACIONAL'}],
 [2217485826,'c','blanco',2],[2217485827,'c','blanco',1],
 [2217485828,24265902,'blanco',3],
 [2217485831,24265900,'blanco',3,{n:'610'}],
 [2217485832,24265899,'ladrillo',2,{n:'608'}],[2217485833,'c','ladrillo',1],
 // Ingeniería y Matemáticas.
 [2217121280,24410565,'observatorio',1,{n:'413',r:'OBSERVATORIO ASTRONOMICO'}],
 [2217121282,183519873,'naveBlanca',2,{n:'412',r:'INGENIERIA QUIMICA',h:7.4,t:'dientes',g:-.95}],
 [2217121283,24265897,'aulas',2,{n:'453',r:'AULAS DE INGENIERIA',t:'aguas',ct:gris}],
 [2217121285,191327783,'blanco',1,{n:'614'}],
 [2217121286,24265881,'taller',2,{n:'411',r:'ENSAYO DE MATERIALES',h:7.6,t:'dientes',g:.62}],
 [2217121286,190139943,'taller',1,{n:'407',h:5.6}],
 [2217121287,131891642,'naveBlanca',2,{n:'409',h:7}],
 [2217121288,24265879,'aulas',3,{n:'406',r:'EXTENSION E INVESTIGACION',ct:gris}],
 [2217121289,24265878,'aulas',3,{n:'404',r:'YU TAKEUCHI',ct:'#9b9d98'}],
 [2217121289,190139945,'blanco',3,{n:'405',ct:claro}],
 [2217125382,'c',null],[2217121290,'c','aula',1,{c:'#b7a98d'}],[2217121281,'c',null],[2217121284,'c',null],
 [2217485829,24265883,'nave',1,{n:'408',r:'HIDRAULICA',h:7.5,t:'dientes',g:.48,ct:'#84837d'}],
 [2217485830,158522750,'blanco',2,{r:'CADE',ct:'#e4e5e0'}],
 [2217125383,175662047,'ingenieria',2,{n:'401',r:'FACULTAD DE INGENIERIA',t:'teja',d:3}],
 [2216756736,190135211,'cyt',5,{n:'454',r:'CIENCIA Y TECNOLOGIA',ct:claro}],
 // Medicina, Ciencias y Farmacia.
 [2217125376,24265846,'quimica',3,{n:'451',r:'QUIMICA',ct:gris}],
 [2217125376,190150027,'blanco',2,{n:'452'}],
 [2217125376,24410566,'blanco',3,{n:'450',r:'FARMACIA',ct:'#9a9a95'}],
 [2217125377,'c',null],
 [2217125378,226186158,'blanco',1,{n:'474'}],
 [2217125379,'medicinaTorre','medicina',5,{n:'471',r:'FACULTAD DE MEDICINA',ct:gris}],
 [2217125379,'medicinaBaja','medicinaBaja',2,{ct:'#9b9d9b',lucera:[-1052,5599,20,14,.6]}],
 [2217125380,'c','blanco',1],
 [2217125381,[190155258,226186150],'blanco',1,{n:'473'}],
 [2216756739,24265896,'crema',1,{n:'476',r:'CIENCIAS',h:5.4,t:'teja',d:3.4}],
 [2216756740,183670013,'crema',1,{n:'477'}],
 [2216756737,'c','blanco',1],
 [2217129472,'c','crema',2,{n:'481',r:'MEDICINA VETERINARIA',h:6.4,t:'teja',d:3.2,patios:[cuadro(-1143,5684,11,12,.77),cuadro(-1127.5,5703,11,15,.77)]}],
 [2217129473,281956476,'concreto',4,{n:'228',r:'ENFERMERIA',ct:'#a9a59b'}],
 [2217129474,24265889,'nave',1,{n:'503',h:6,t:'dientes',g:.72,ct:'#8a857c'}],
 [2217129474,24265890,'blanco',2,{n:'504'}],
 [2217129474,24265891,'veterinaria',1,{n:'502',t:'teja',d:3}],
 [2217129475,24265840,'odontologia',4,{n:'210',r:'ODONTOLOGIA',ct:'#b3ada2'}],
 [2217129476,190156137,'aula',1,{n:'211',c:'#b9705a'}],
 [2216760852,24265893,'veterinaria',1,{n:'505',t:'teja',d:4}],
 [2216760842,24265892,'veterinaria',1,{n:'501',t:'teja',d:2.6}],
 [2216760844,24265894,'veterinaria',1,{n:'506',t:'teja',d:3.4}],
 [2216760846,190155859,'veterinaria',1,{n:'510',t:'teja',d:2.6}],
 [2216760841,226023129,'veterinaria',1,{n:'508',t:'teja',d:2.6}],
 [2216760840,190155854,'blanco',2,{n:'507',r:'CLINICA VETERINARIA',h:6.2}],
 [2216760839,'c','aula',1,{c:'#d0c7b2'}],[2216760843,'c','aula',1,{c:'#d0c7b2'}],[2216760845,'c',null],
 // Derecho, Humanas y las antiguas residencias blancas de 1939.
 [2217129477,24265857,'derecho',2,{n:'201',r:'FACULTAD DE DERECHO',h:7.6,t:'teja',d:4}],
 [2217129478,'c','ladrillo',2,{n:'205',r:'SOCIOLOGIA',h:8,ct:'#b7ab98'}],
 [2217129479,'c',null],
 [2217129480,252078995,'humanas',3,{n:'212',r:'CIENCIAS HUMANAS',ct:claro}],
 [2217129481,190156139,'cafeteria',1,{n:'213',h:3.6}],
 [2217133568,'c','blanco',3,{n:'224',r:'MANUEL ANCIZAR',ct:'#8b8e90'}],
 [2217133569,190156141,'blanco',1,{n:'230'}],
 // Posgrados de Ciencias Humanas (225, predio 2216764936) lo dibuja salmonaPosgrados.js.
 [2217494020,24265864,'residenciaBlanca',4,{n:'217',r:'FRANCISCO DE P. SANTANDER',ct:claro}],
 [2217494021,24265866,'residenciaBlanca',4,{n:'214',r:'ANTONIO NARINO',ct:'#8a8b86'}],
 [2217498160,[24265888],'blanco',2,{n:'229',r:'LENGUAS EXTRANJERAS',ct:claro}],
 [2217498160,226186165,'blanco',2,{n:'231',ct:claro}],
 [2217498162,190156140,'blanco',2,{n:'238',r:'CONTADURIA',t:'teja',d:3}],
 [2217498162,589303809,'blanco',2,{n:'239',r:'FILOSOFIA'}],
 // Plaza Che y alrededores.
 [2217494016,'enfermeria','enfermeria',3,{n:'101',r:'ENFERMERIA',ct:'#c9c5ba'}],
 [2217494016,183679637,'nave',1,{h:6.4,c:'#dcd9cf',ct:oscuro}],
 [2217494017,24265855,'biblioteca',3,{n:'102',r:'BIBLIOTECA CENTRAL'}],
 [2217494018,'c','polideportivo',2,{n:'103',r:'COMEDOR CENTRAL',h:6.6,ct:verde}],
 [2217494019,24265862,'pilastras',1,{n:'207',r:'MUSEO DE ARQUITECTURA',h:7.4,ct:'#b8493b'}],
 [2217489921,24265851,'bellasArtes',2,{n:'301',r:'FACULTAD DE ARTES',t:'teja',d:3.6}],
 [2217489920,1163748706,'piedra',4,{n:'303C',ct:'#555b5e'}],
 [2217489920,1163748705,'piedra',4,{n:'303B',ct:'#555b5e'}],
 [2217489920,'bloqueA','piedra',4,{n:'303A',r:'FACULTAD DE ARTES',ct:'#555b5e'}],
 [2217489924,'c','blanco',1],[2217489925,'c','nave',1,{h:3.4}],[2217489927,'c','blanco',1],[2217489922,'c',null],[2217489929,'c',null],
 [2217489926,24265885,'taller',2,{n:'314',r:'SINDU',h:6.4,ct:gris,patios:[cuadro(-666,5482,14,36,-.45)]}],
 [2217489926,226186156,'nave',1,{n:'309',h:6.4,ct:'#33363a'}],
 [2217489928,24265874,'conservatorio',3,{n:'305',r:'CONSERVATORIO DE MUSICA',ct:claro}],
 [2217485834,24265884,'ladrilloEco',2,{n:'310',r:'CIENCIAS ECONOMICAS',ct:'#c2beb4'}],
 [2217485834,190156516,'ladrilloEco',4,{n:'311',ct:'#b98b72'}],
 [2217842176,24265898,'blanco',2,{n:'606',r:'IICA',ct:'#9c9e9c'}],
 [2217846274,24265872,'museoArte',2,{n:'317',r:'MUSEO DE ARTE',h:6.6,ct:'#a39c8e'}],
 [2217850432,24265886,'capilla',1,{n:'251',h:5}],
 // Agronomía, Zootecnia, ICA e invernaderos.
 [2216388096,24265820,'blanco',2,{n:'561',r:'ZOOTECNIA',h:6,ct:'#a1a19c'}],
 [2216388096,24265822,'blanco',1,{n:'561C'}],[2216388096,24265825,'blanco',1,{n:'561D'}],[2216388096,226186154,'blanco',1,{n:'561A'}],
 [2216388097,226186157,'blanco',2,{n:'561G',r:'UNIBIBLOS',h:6}],
 [2216388098,226186149,'blanco',1],[2216388099,226186153,'nave',1,{h:4,t:'aguas'}],[2216388100,226186148,'blanco',1],
 [2216388101,226023131,'blanco',1],[2216388102,190289317,'nave',1,{h:3.6}],[2216388103,190289316,'nave',1,{h:3.6}],
 [2216392192,226186152,'nave',1,{n:'500B',r:'ARCHIVO HISTORICO',h:6,c:'#d6d3c8',ct:'#34373a'}],
 [2216760834,24265827,'blanco',2,{n:'500',r:'AGRONOMIA',ct:claro}],
 [2216760834,746412972,'blanco',1,{n:'564',h:4.2,ct:claro}],
 [2216760835,24410547,'blanco',2,{n:'500A',r:'INSTITUTO DE CIENCIA Y T. DE ALIMENTOS',h:6.4}],
 [2216760836,175169773,'blanco',1,{n:'500C'}],[2216760837,'c','nave',1,{h:4}],[2216760838,190289312,'nave',1,{n:'500D',h:4.4}],
 [2216760849,'c','blanco',2,{ct:gris}],
 ...[2216760847,2216760848,2216760850,2216760851,2216764929,2216764930,2216764931,2216764933,2216764934,2216764935].map(p=>[p,'c','nave',1,{h:4}]),
 [2216764932,24265832,'concreto',2,{r:'ICA',ct:gris}],
 ...[[24410546,'#4d5052'],[190289315,'#4a5a45'],[24410539,'#77797a'],[24410541,'#8a8078'],[24410544,'#85736a']].map(([v,ct])=>[2216388101,v,'invernadero',1,{ct}]),
 ...[[24410538,'#c5c0b2'],[226023121,'#5c6169'],[226023122,'#6a7362'],[24410540,'#9b7d6e'],[226023123,'#565b61']].map(([v,ct])=>[2216392192,v,'invernadero',1,{ct}]),
 // Deporte: coliseo de membranas y nave de la antigua Concha Acústica. El estadio va aparte.
 [2216752640,[195927806,226023193],'coliseo',1,{h:4.6}],
 [2216384001,24410551,'coliseoGris',2,{n:'761',r:'CONCHA ACUSTICA',h:9,t:'aguas',ct:'#666b6d'}],
 // Centro Urbano Antonio Nariño. Residencias 10 de Mayo (bloques C1 y C2), sobre la Carrera 33.
 [2217510424,'c','cuan',13,{r:'RESIDENCIAS 10 DE MAYO'}],
 ...[2217141814,2217141813,2217141815,2217141816,2217141817,2216777256,2216777258].map(p=>[p,'c','cuan',13]),
 ...[2217145858,2217145859,2217145860,2217145864,2217145865,2217145866].map(p=>[p,'c','cuanBajo',4]),
 ...[[2217145856,2],[2217145857,1],[2217145861,1],[2217145862,2],[2217145863,2],[2216777255,2],[2216777257,2],[2217510425,1],[2217510426,2]].map(([p,n])=>[p,'c','cuanServicio',n]),
]
// Estadio: borde interior de las graderías a cada lado de los dos accesos (norte y sur).
const estadio={predio:2216379904,
 occidente:[[-1457.7,5421.3],[-1467.4,5420.8],[-1477.8,5418.7],[-1486.8,5414.7],[-1494.3,5410],[-1500.6,5404.3],[-1507.7,5396.9],[-1512.7,5391.1],[-1518.5,5380.7],[-1523.6,5368.9],[-1525.8,5358.2],[-1530.3,5334.5],[-1532.2,5322.2],[-1532.5,5312],[-1530.4,5294.2],[-1524.9,5280.2],[-1519.3,5271.3],[-1510.5,5261.4],[-1504.3,5255.5],[-1497.1,5251.1],[-1490,5247.6]],
 oriente:[[-1477,5245.2],[-1466.5,5245],[-1456.5,5246.9],[-1446.8,5250.5],[-1440.7,5255],[-1433.6,5261.1],[-1425.8,5272.1],[-1421.5,5283.6],[-1418.6,5295.6],[-1414.3,5317.3],[-1406.7,5354.3],[-1405.6,5374.2],[-1407.9,5384.4],[-1413.2,5395.6],[-1422.3,5406],[-1432.5,5414.1],[-1443.7,5419.5]],
 tribuna:[[-1402.5,5317.5],[-1396.2,5353.2],[-1386.2,5342.4],[-1395.1,5297.9],[-1406.6,5295.8]],escuela:28640079}
const amano={
 // La torre de Medicina es la barra larga sobre la vía; lo demás es el cuerpo bajo de laboratorios.
 medicinaTorre:[[-1151,5601],[-1139,5583.5],[-1090,5614.5],[-1027,5657],[-1037.5,5671.5],[-1109,5625]],
 medicinaBaja:[[-1085.5,5615.2],[-1052.5,5568],[-996.5,5606.5],[-1000.7,5618.6],[-1027.5,5655.5]],
 // Base de la torre (vía 24265870) sin el pico que tocaba el retorno del parqueadero.
 enfermeria:[[-818.2,5643.1],[-794.5,5660.1],[-791.6,5655.6],[-788.2,5651],[-784.2,5645.4],[-788,5642.7],[-766.7,5613.6],[-775.5,5607.2],[-777.6,5610.1],[-780.7,5607.9],[-783.5,5611.7],[-788.6,5608.1],[-791.6,5612.1],[-794.2,5610.2],[-811.9,5634.4]],
 // El polígono de OSM es el lote de la obra entregada en mayo de 2026; la barra se retira del borde.
 bloqueA:[[-884,5457],[-873,5441],[-803,5490],[-814,5506]]
}

const dm=v=>Math.round(v*10)
const celdas={},predios={},portador={}
for(let i=-9;i<0;i++)for(let j=18;j<28;j++){
 const f=RAIZ+`dist/ciudad/urbana/${i}_${j}.bin`
 if(!existsSync(f))continue
 for(const p of JSON.parse(gunzipSync(readFileSync(f)))[1])portador[p[0]]=[i+'_'+j,p[3].map(([x,z])=>[x/10,z/10])]
}
const area=p=>p.reduce((s,[x,z],i)=>{const [u,v]=p[(i+1)%p.length];return s+x*v-z*u},0)/2
const len=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])
function limpiar(p){
 let q=p.filter((a,i)=>len(a,p[(i+1)%p.length])>.25)
 q=q.filter((b,i)=>{const a=q.at(i-1),c=q[(i+1)%q.length];return Math.abs((b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]))/(len(a,c)||1)>.12||len(a,c)<.5})
 return area(q)>0?q:q.reverse()
}
// Un patio se une al contorno por una ranura de ida y vuelta; así basta un solo anillo.
function abrir(p,patio){
 patio=area(patio)>0?patio.slice().reverse():patio
 let m=[1e9]
 p.forEach((a,i)=>patio.forEach((b,j)=>{const d=len(a,b);if(d<m[0])m=[d,i,j]}))
 const [,i,j]=m
 return [...p.slice(0,i+1),...patio.slice(j),...patio.slice(0,j+1),...p.slice(i)]
}
// Vertientes: contorno simplificado y su paralela interior a inglete. Si se cruza, se acerca.
function vertientes(p,d){
 let q=p,cambio=true
 while(cambio&&q.length>4){
  cambio=false
  for(let i=0;i<q.length;i++)if(len(q[i],q[(i+1)%q.length])<1.6){
   const j=(i+1)%q.length,m=[(q[i][0]+q[j][0])/2,(q[i][1]+q[j][1])/2]
   q=q.filter((_,k)=>k!==j).map(a=>a===q[i]?m:a);cambio=true;break
  }
 }
 q=limpiar(q)
 for(;d>.7;d*=.85){
  const n=q.length,e=q.map((a,i)=>{const b=q[(i+1)%n],l=len(a,b);return [(b[0]-a[0])/l,(b[1]-a[1])/l]})
  const r=q.map((a,i)=>{const u=e.at(i-1),v=e[i],x=-(u[1]+v[1]),z=u[0]+v[0],k=2/Math.max(.35,x*x+z*z);return [a[0]+x*k*d,a[1]+z*k*d]})
  if(q.every((a,i)=>{const j=(i+1)%n;return (r[j][0]-r[i][0])*e[i][0]+(r[j][1]-r[i][1])*e[i][1]>.3})&&area(r)>0&&!cruza(r))return [q,r,Math.round(d*100)/100]
 }
 return null
}
function cruza(p){
 const s=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]),n=p.length
 for(let i=0;i<n;i++)for(let j=i+2;j<n;j++){
  if(!i&&j===n-1)continue
  const [a,b,c,d]=[p[i],p[(i+1)%n],p[j],p[(j+1)%n]]
  if(s(a,b,c)*s(a,b,d)<0&&s(c,d,a)*s(c,d,b)<0)return true
 }
}
const plano=p=>p.flatMap(q=>q.map(dm))
const avisos=[]
for(const [predio,fuente,estilo,pisos,o={}] of tabla){
 const dato=portador[predio]
 if(!dato){avisos.push('sin predio '+predio);continue}
 const [id,catastro]=dato
 predios[predio]=id
 if(!estilo)continue
 const lista=typeof fuente==='string'?[fuente==='c'?catastro:amano[fuente]]:[fuente].flat().map(i=>via(i)[1].slice(0,-1))
 lista.forEach((p,k)=>{
  p=limpiar(p)
  const puertas=osm.entradas.map(([t,x,z])=>{
   let m=[1.2]
   for(let i=0;i<p.length;i++){
    const a=p[i],b=p[(i+1)%p.length],l=len(a,b),u=((x-a[0])*(b[0]-a[0])+(z-a[1])*(b[1]-a[1]))/l
    const s=Math.max(0,Math.min(l,u)),d=Math.hypot(x-a[0]-s*(b[0]-a[0])/l,z-a[1]-s*(b[1]-a[1])/l)
    if(d<m[0]&&l>3.2)m=[d,i,Math.max(1.6,Math.min(l-1.6,s)),t==='main'?1:0]
   }
   return m
  }).filter(m=>m.length>1).sort((a,b)=>b[3]-a[3]).slice(0,4).map(([,i,s])=>[i,dm(s)])
  const {patios,d,...resto}=o,parte={p:predio,e:estilo,q:pisos,...resto}
  if(k){delete parte.n;delete parte.r}
  if(patios){for(const h of patios)p=abrir(p,h)}
  parte.a=plano(p)
  if(puertas.length&&!patios)parte.u=puertas
  if(resto.t==='teja'){
   const v=patios?null:vertientes(p,d)
   if(v){parte.v=[plano(v[0]),plano(v[1]),v[2]]}
   else{delete parte.t;parte.ct??=barro;if(!patios)avisos.push('sin vertientes '+(o.n??predio))}
  }
  ;(celdas[id]??={edificios:[]}).edificios.push(parte)
 })
}
{
 const [id]=portador[estadio.predio];predios[estadio.predio]=id
 celdas[id]??={edificios:[]}
 celdas[id].estadio={p:estadio.predio,occidente:plano(estadio.occidente),oriente:plano(estadio.oriente),tribuna:plano(limpiar(estadio.tribuna))}
 celdas[id].edificios.push({p:estadio.predio,e:'residenciaBlanca',q:2,n:'701',r:'CINE Y TELEVISION',a:plano(limpiar(via(estadio.escuela)[1].slice(0,-1))),t:'aguas',ct:'#8f4b3d',g:Math.atan2(-39,-30)+Math.PI/2})
}
// Canchas y parqueaderos: rectángulo de OSM, en la celda de su centro.
const celdaDe=(x,z)=>Math.floor((x+128)/256)+'_'+Math.floor((z+243)/256)
const media=p=>p.reduce(([a,b],[x,z])=>[a+x/p.length,b+z/p.length],[0,0])
const recta4=id=>{const p=limpiar(via(id)[1].slice(0,-1));return p}
const poner=(clave,centro,v)=>((celdas[celdaDe(...centro)]??={edificios:[]})[clave]??=[]).push(v)
for(const [tipo,ids] of Object.entries({
 futbol:[24410552,24410553,24410554,24410555,211846731,211846732,211847396,211847397],
 arcilla:[183679656,226023191,226023192],
 colegio:[131739314,190507509,191327612,191327615,195927804],
 dura:[]
}))for(const id of ids){const p=recta4(id);if(p.length!==4)throw Error('cancha '+id+' con '+p.length+' lados');poner('canchas',media(p),[tipo,p.map(q=>q.map(v=>Math.round(v*10)/10))])}
// Dos canchas de arcilla del óvalo de ingeniería y la del costado del parque Humboldt, medidas en la aérea.
for(const c of [cuadro(-1185,5256,17,34,-.62),cuadro(-1146,5265,17,34,1.1),cuadro(-1317,5491,16,33,-.46)])poner('canchas',media(c),['arcilla',c.map(q=>q.map(v=>Math.round(v*10)/10))])
// Campo del estadio, dentro de la pista.
poner('canchas',[-1467.5,5335],['futbol',cuadro(-1467.5,5335,64,100,-.175).map(q=>q.map(v=>Math.round(v*10)/10))])
// Pavimento y bahías (eje de cada doble fila). Se numeran por celda.
for(const [q,ejes] of [
 [recta4(24265917),[[[-770,5648],[-736,5598]],[[-752,5661],[-712,5603]],[[-735,5673],[-700,5622]]]],
 [recta4(204870485),[[[-889,5411],[-874,5390]]]],
 [recta4(191327605),[[[-1150,4962],[-1146,4920]]]]
]){
 const c=media(q)
 poner('pisos',c,q.map(a=>a.map(v=>Math.round(v*10)/10)))
 for(const e of ejes)poner('bahias',c,e)
}

let s='// Generado por source/nacional/edificios.mjs. No editar a mano.\n// Huellas: © colaboradores de OpenStreetMap (ODbL) y Catastro de Bogotá (CC BY 4.0). Anillos en decímetros.\n'
s+='export const predios={'+Object.entries(predios).map(([p,c])=>p+':"'+c+'"').join(',')+'}\nexport const celdas={\n'
s+=Object.keys(celdas).sort().map(k=>JSON.stringify(k)+':{\n'+Object.entries(celdas[k]).filter(([k,v])=>k==='edificios'||!Array.isArray(v)||v.length).map(([n,v])=>n+':'+(n==='edificios'?'[\n'+v.map(e=>JSON.stringify(e)).join(',\n')+'\n]':JSON.stringify(v))).join(',\n')+'\n}').join(',\n')+'\n}\n'
const ruta=RAIZ+'dist/campusNacionalDatos.js',antes=existsSync(ruta)&&readFileSync(ruta,'utf8')===s
if(!antes)writeFileSync(ruta,s)
console.log(Object.values(celdas).reduce((n,c)=>n+c.edificios.length,0),'edificios,',Object.keys(predios).length,'predios,',Object.keys(celdas).length,'celdas,',s.length,'bytes',antes?'sin cambios':'escrito')
for(const a of avisos)console.log('AVISO',a)
