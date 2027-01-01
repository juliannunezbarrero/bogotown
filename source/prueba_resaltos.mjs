// Los policías acostados: que estén donde dice OpenStreetMap, que crucen la calzada y no la calle de al lado, y que
// al pisarlos el carro suba en vez de hundirse. El dato lo produce source/bajar_resaltos_osm.mjs y aquí se revisa
// tal como quedó guardado, sin red.
import assert from 'node:assert/strict'
import {readFileSync,readdirSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {FORMAS} from '../dist/resaltos.js'
const {hypot,abs,round,min,max}=Math
const RAIZ=new URL('../',import.meta.url)
const datos=JSON.parse(gunzipSync(readFileSync(new URL('dist/calle/resaltos.json.gz',RAIZ))))

// --- El archivo ------------------------------------------------------------
const todos=[]
for(const [id,lista] of Object.entries(datos)){
 assert.match(id,/^-?\d+_-?\d+$/,'celda con nombre raro: '+id)
 for(const r of lista){
  assert.equal(r.length,6,'un resalto lleva [x,z,u,v,ancho,forma]')
  const [x,z,u,v,w,t]=r
  assert.ok(Number.isInteger(x)&&Number.isInteger(z),'las coordenadas van en decímetros enteros')
  assert.ok(t>=0&&t<FORMAS.length,'forma desconocida: '+t)
  assert.ok(abs(hypot(u/1000,v/1000)-1)<.02,'la dirección de la calle no es unitaria')
  // Calzadas de barrio: ni un andén ni una autopista.
  assert.ok(w/10>=2&&w/10<=11,'ancho de calzada fuera de lo razonable: '+w/10)
  // Cada uno en la celda que dice su nombre.
  assert.equal(round(x/10/256)+'_'+round((z/10+115)/256),id,'resalto guardado en otra celda')
  todos.push({x:x/10,z:z/10,u:u/1000,v:v/1000,w:w/10,forma:t})
 }
}
assert.ok(todos.length>600,'se esperaban cientos de resaltos reales, hay '+todos.length)
const cuantos={}
for(const q of todos)cuantos[FORMAS[q.forma].nombre]=(cuantos[FORMAS[q.forma].nombre]||0)+1
// Los cuatro tipos tienen que estar representados: si uno desaparece, el filtro del descargador se rompió.
for(const f of FORMAS)assert.ok(cuantos[f.nombre]>0,'no quedó ningún '+f.nombre)

// --- Las formas ------------------------------------------------------------
for(const f of FORMAS){
 assert.ok(f.alto>=.04&&f.alto<=.13,f.nombre+': un resalto de '+f.alto+' m no es de este mundo')
 assert.ok(f.largo>=.5&&f.largo<=5,f.nombre+': largo irreal')
}
// El pompeyano es el más largo y el mini_bumps el más corto: de eso depende que uno sea cómodo y el otro no.
assert.equal(FORMAS.indexOf(FORMAS.reduce((a,b)=>a.largo>b.largo?a:b)),1,'el pompeyano debería ser el más largo')
assert.equal(FORMAS.indexOf(FORMAS.reduce((a,b)=>a.largo<b.largo?a:b)),0,'mini_bumps debería ser el más corto')

// --- No se pisan entre ellos ni se salen de la calle -----------------------
let juntos=0
for(let i=0;i<todos.length;i++)for(let j=i+1;j<todos.length;j++){
 if(hypot(todos[i].x-todos[j].x,todos[i].z-todos[j].z)<1.2)juntos++
}
assert.ok(juntos<=2,'hay '+juntos+' resaltos encimados')

// --- resaltoEn: el golpe sólo donde hay lomo -------------------------------
// Se arma el buscador con el mismo código de calleViva.js, sin cargar el juego entero.
const fuente=readFileSync(new URL('dist/calleViva.js',RAIZ),'utf8')
const corte=fuente.slice(fuente.indexOf('export function resaltoEn'),fuente.indexOf('export function calleViva'))
assert.ok(corte.includes('FORMAS[q.forma].largo'),'resaltoEn ya no mide a lo largo de la marcha')
const resaltoEn=new Function('resaltos','FORMAS','abs',corte.replace('export function','return function')+'\n')
 (todos,FORMAS,abs)

const q=todos.find(r=>r.forma===3)??todos[0],f=FORMAS[q.forma]
const nx=-q.v,nz=q.u
assert.ok(resaltoEn(q.x,q.z),'no se encuentra el resalto en su propio centro')
// Justo antes de subirse, todavía no golpea; pasado el lomo, tampoco.
const fuera=f.largo*.5+.6
assert.equal(resaltoEn(q.x+q.u*fuera,q.z+q.v*fuera),null,'golpea '+fuera.toFixed(2)+' m antes de llegar')
assert.equal(resaltoEn(q.x-q.u*fuera,q.z-q.v*fuera),null,'sigue golpeando después de pasarlo')
// Cruza la calzada: en la orilla todavía está, y en el andén de al lado ya no.
assert.ok(resaltoEn(q.x-nx*(q.w*.4),q.z-nz*(q.w*.4)),'no llega a la orilla de la calzada')
assert.equal(resaltoEn(q.x-nx*(q.w*.5+2),q.z-nz*(q.w*.5+2)),null,'se sale de la calle')
// El margen del paso largo lo estira a lo largo, no a lo ancho.
assert.ok(resaltoEn(q.x+q.u*fuera,q.z+q.v*fuera,1),'el margen no estira el alcance')

// --- El golpe: sube, no hunde ---------------------------------------------
const {sentirHuecos,soltarHuecos,enlazarResaltos,enlazarHuecos}=await import('../dist/suspension.js')
const carro=()=>({obj:{position:{y:0},rotation:{x:0,z:0}},via:.78,ejeF:1.39,ejeR:1.42,a:0})
function cruzar(forma,velocidad){
 const r={x:0,z:0,u:0,v:-1,w:8,forma}
 enlazarHuecos(null);enlazarResaltos((x,z,m=0)=>abs(z-r.z)<FORMAS[forma].largo*.5+m&&abs(x-r.x)<r.w*.5+.3?r:null)
 const c=carro();soltarHuecos(c)
 // Se arranca a un segundo y medio del resalto, sea cual sea la velocidad, y se sigue hasta dejarlo bien atrás:
 // si se empieza siempre a la misma distancia, el carro lento no llega y la prueba miente.
 const p={x:0,z:velocidad*1.5+6,a:0,v:velocidad,seat:c}
 let arriba=0,abajo=0;const antes=p.v
 for(let k=0;k<600&&p.z>-12;k++){
  p.z-=p.v/60
  // ubicarAuto rehace la rasante en cada paso: sin reponerla aquí, lo que suma la suspensión se iría acumulando
  // cuadro a cuadro y el carro acabaría por los aires.
  c.obj.position.y=0;c.obj.rotation.x=c.obj.rotation.z=0
  sentirHuecos(p,c,1/60)
  arriba=max(arriba,c.obj.position.y);abajo=min(abajo,c.obj.position.y)
 }
 return {arriba,abajo,costo:antes-p.v}
}
const duro=cruzar(3,11),suave=cruzar(3,2.2)
assert.ok(duro.arriba>.02,'cruzar un resalto a 40 km/h apenas levanta el carro: '+duro.arriba.toFixed(3)+' m')
assert.ok(duro.arriba>abs(duro.abajo),'el resalto hunde más de lo que levanta: está al revés')
assert.ok(duro.arriba>suave.arriba*1.5,'da igual cruzarlo rápido que despacio')
assert.ok(duro.costo>suave.costo,'cruzarlo rápido tendría que costar más velocidad')
// Frena, pero cruzarlo no es chocarse: un resalto no puede quitarle al carro la mitad de lo que lleva.
assert.ok(duro.costo>0&&duro.costo<11*.5,'lo que frena un resalto se fue de madre: '+duro.costo.toFixed(2))
// El pompeyano es el más llevadero de todos a la misma velocidad: para eso lo diseñaron así.
const pompeyano=cruzar(1,11),corto=cruzar(3,11)
assert.ok(pompeyano.costo<corto.costo,'el pompeyano debería frenar menos que el resalto corto')
// Nunca devuelve el carro.
for(const f2 of [0,1,2,3])assert.ok(cruzar(f2,30).costo<30,'un resalto no puede parar el carro en seco')

// --- Sin enlazar, la calle es lisa ----------------------------------------
enlazarResaltos(null);enlazarHuecos(null)
{
 const c=carro();soltarHuecos(c)
 const p={x:0,z:0,a:0,v:11,seat:c}
 for(let k=0;k<60;k++){p.z-=p.v/60;sentirHuecos(p,c,1/60)}
 assert.equal(c.obj.position.y,0,'sin nada enlazado el carro no debería moverse')
 assert.equal(p.v,11,'sin nada enlazado no debería perder velocidad')
}

// --- El perfil del lomo ----------------------------------------------------
// Se saca de calleViva.js igual que resaltoEn: así se mide el dibujo de verdad y no una copia que se desactualiza.
const perfil=new Function('sin','PI','min','max',
 fuente.slice(fuente.indexOf('function perfilResalto'),fuente.indexOf('// El lomo, cruzado'))
 .replace('function perfilResalto','return function perfilResalto'))(Math.sin,Math.PI,min,max)
for(let f=0;f<FORMAS.length;f++){
 assert.ok(abs(perfil(f,0))<1e-9,FORMAS[f].nombre+': no arranca a ras del asfalto')
 assert.ok(abs(perfil(f,1))<1e-9,FORMAS[f].nombre+': no vuelve a ras del asfalto')
 assert.ok(abs(perfil(f,.5)-1)<1e-9,FORMAS[f].nombre+': la cresta no llega arriba del todo')
 // Siempre por encima del suelo y nunca por encima de su propia altura.
 for(let k=0;k<=40;k++){const y=perfil(f,k/40);assert.ok(y>=-1e-9&&y<=1+1e-9,FORMAS[f].nombre+': el perfil se sale de madre en '+k/40)}
 // Simétrico: da igual por qué lado se cruce.
 for(let k=0;k<=20;k++)assert.ok(abs(perfil(f,k/40)-perfil(f,1-k/40))<1e-9,FORMAS[f].nombre+': no es simétrico')
}
// El pompeyano tiene meseta: sube, se queda arriba un buen trecho y baja. Los demás tienen una cresta sola.
assert.ok(perfil(1,.3)===1&&perfil(1,.7)===1,'el pompeyano debería ir plano por arriba')
assert.ok(perfil(2,.3)<1&&perfil(3,.3)<1,'el resalto de cresta no debería tener meseta')
// El corto aplana la cresta: a un cuarto del recorrido ya va más arriba que la loma tendida.
assert.ok(perfil(3,.25)>perfil(2,.25),'el resalto corto debería subir más de golpe que el tendido')

// --- Cabe en un bloque de la malla ----------------------------------------
const [,L,A]=fuente.match(/const LARGO_R=(\d+),ANCHO_R=(\d+)/).map(Number)
assert.ok((L+1)*(A+1)<=36,'el lomo no cabe en los 36 vértices de un bloque: usa '+(L+1)*(A+1))
assert.ok(L*A*2<=48,'el lomo se pasa de los 48 triángulos de un bloque: usa '+L*A*2)
assert.ok(L>=4,'con menos de cuatro tramos el perfil del pompeyano se pierde')

// --- evaluar() lo deja colocarse -------------------------------------------
// Esto es lo que faltaba la primera vez: el dato cargaba y el lomo se dibujaba bien, pero evaluar() no tenía rama
// para el resalto y caía al final, en enAnden(), que es para cosas del andén. Un resalto va en mitad de la calzada,
// así que siempre contestaba «aquí no cabe» y no se colocaba ni uno en toda la ciudad. Sin esta prueba, el agujero
// sólo se veía abriendo el juego.
const rama=fuente.slice(fuente.indexOf("if(q.que==='resalto'){"),fuente.indexOf("if(q.que==='zanja'){"))
assert.ok(rama.length>80,'evaluar() ya no tiene rama para el resalto')
assert.ok(rama.includes('return 1'),'la rama del resalto nunca llega a decir que sí')
assert.ok(fuente.indexOf("if(q.que==='resalto'){")<fuente.indexOf('return enAnden(q,q.x,q.z,entorno)'),
 'la rama del resalto quedó después del enAnden que lo rechazaba')
// Y se ejecuta: sobre calzada dice 1, sobre andén dice 2.
const evaluarResalto=new Function('calleCercana','FORMAS',
 'return function(q){'+rama+' return "no contestó"}')
const enMitadDeLaCalle=evaluarResalto(()=>[-3.1],FORMAS)
const sobreElAnden=evaluarResalto(()=>[0.4],FORMAS)
const muestra={que:'resalto',x:0,z:0,u:0,v:-1,w:8,forma:3}
assert.equal(enMitadDeLaCalle(muestra),1,'en mitad de la calzada el resalto debería colocarse')
assert.equal(sobreElAnden(muestra),2,'sobre el andén el resalto no debería colocarse')
// Mide a lo ancho del resalto, no sólo en su centro: media calzada fuera y ya no va.
const medioFuera=evaluarResalto(p=>[p>0?0.4:-3.1],FORMAS)
assert.equal(medioFuera({...muestra,u:1,v:0}),2,'no comprueba los extremos del resalto')

// --- Los sembrados: los que el mapa no tiene -------------------------------
// El mismo hash del juego, que es lo que hace que un resalto sembrado caiga siempre en el mismo sitio.
const hash=new Function('round',
 fuente.slice(fuente.indexOf('const hash=(x,z,k=0)'),fuente.indexOf('function azar'))
 .replace('const hash=(','return ((')+')')(round)
// Todas las celdas de la ciudad, en los tres directorios en que están repartidas.
const celdasDeLaCiudad=[]
for(const sub of ['','norte','urbana']){
 const dir=new URL('dist/ciudad/'+(sub&&sub+'/'),RAIZ)
 let nombres=[]
 try{nombres=readdirSync(dir)}catch(e){continue}
 for(const n of nombres)if(n.endsWith('.bin'))celdasDeLaCiudad.push(new URL(n,dir))
}
assert.ok(celdasDeLaCiudad.length>1000,'no se encontraron las celdas de la ciudad')

// OSM trae uno por cada 6,7 km de calle local y en un barrio de Bogotá hay uno cada cuadra o dos, así que el 95 %
// de los resaltos de la ciudad no está en ningún mapa. Se siembran por regla, como ya se hacía con los huecos y
// las bolsas. Lo que hay que vigilar aquí es la dosis: una tasa mal puesta llena la ciudad o la deja vacía, y eso
// no se ve en ninguna otra prueba.
const tablaUsos=fuente.slice(fuente.indexOf('const usos={'),fuente.indexOf('const deReceta'))
for(const uso of ['comercio','carga','barrio','ladera','media','alto','comun'])
 assert.ok(new RegExp(uso+':\{[^}]*resaltos:').test(tablaUsos),'el uso '+uso+' no dice cuántos resaltos lleva')
const tasas=Object.fromEntries([...tablaUsos.matchAll(/(\w+):\{[^}]*resaltos:([\d.]+)/g)].map(m=>[m[1],+m[2]]))
assert.ok(tasas.barrio>tasas.comercio,'el barrio tendría que llevar más resaltos que la zona comercial')
assert.ok(tasas.barrio>tasas.carga,'la zona de carga tendría que llevar menos resaltos que el barrio')
for(const [k,v] of Object.entries(tasas))assert.ok(v>0&&v<1,'la tasa de '+k+' no es una probabilidad: '+v)

const siembra=fuente.slice(fuente.indexOf('const reparto=clase==='),fuente.indexOf('for(const r of bordes)'))
assert.ok(siembra.length>200,'no se encontró el trozo que siembra los resaltos')
// La calle de barrio no siempre es clase 0 —la Carrera 19D de San Francisco es clase 1— pero la clase 1 también
// lleva la Avenida Calle 68 y la 72, y el ancho no las distingue: las dos figuran con 3,6 m. Entrar ahí sin las
// tres condiciones a la vez pondría policías acostados en la 68, así que se vigilan las tres.
assert.ok(!/if\(w>=3\.5\)andar/.test(siembra),'se siembra en cualquier clase de vía')
assert.ok(/clase===1&&\(uso===usos\.barrio\|\|uso===usos\.ladera\)/.test(siembra),
 'se entra en clase 1 sin exigir que la celda sea de vivienda')
assert.ok(/!AVENIDA\.test\(nombre/.test(siembra),'se entra en clase 1 sin descartar los nombres de vía de paso')
assert.ok(/uso\.resaltos\*\(reparto\?\.\d+:1\)/.test(siembra),'la vía de reparto no lleva tasa propia')
// Y que AVENIDA de verdad ataje lo que tiene que atajar.
const AVENIDA=new RegExp(fuente.match(/const AVENIDA=\/([^/]+)\/i/)[1],'i')
for(const via of ['Avenida Calle 68','Avenida Calle 72','Avenida Carrera 70','Avenida Calle 94','Calle 100','Calle 113','Autopista Norte'])
 assert.ok(AVENIDA.test(via),'AVENIDA deja pasar '+via+', que es vía de paso')
for(const via of ['Carrera 19D','Carrera 68A','Transversal 78','Diagonal 51A Sur','Calle 46 Sur'])
 assert.ok(!AVENIDA.test(via),'AVENIDA ataja '+via+', que es calle de barrio')
assert.ok(/for\(const q of reales\)if\(hypot/.test(siembra),'un sembrado puede caer encima de uno real')
assert.ok(/for\(const q of sembrados\)if\(hypot/.test(siembra),'dos sembrados pueden caer pegados')
assert.ok(siembra.includes('inferido:1'),'el sembrado no queda marcado como inferido')
// Al real no se le exige separarse de las esquinas, porque está donde está. Al inventado sí.
assert.ok(/q\.inferido&&!lejosDeCruce/.test(fuente),'al resalto sembrado no se le exige separarse de los cruces')

// La dosis, medida sobre la cartografía de verdad: se repite aquí el mismo andar() y el mismo sale() del juego.
// El paso y la separación se leen del código, no se copian: si alguien los cambia allí, esta medida tiene que
// moverse con ellos. Escribirlos a mano aquí dejaría la prueba midiendo algo que el juego ya no hace.
const pasoSiembra=Number(siembra.match(/andar\(r,(\d+(?:\.\d+)?),/)[1])
const separacion=Number(siembra.match(/of sembrados\)if\(hypot\([^)]*\)<(\d+(?:\.\d+)?)\)/)[1])
assert.ok(pasoSiembra>=40&&pasoSiembra<=260,'el paso de siembra quedó en '+pasoSiembra+' m, que no es una cuadra')
assert.ok(separacion>=15&&separacion<=60,'la separación mínima entre resaltos quedó en '+separacion+' m')
const andar=new Function('hash','hypot',
 fuente.slice(fuente.indexOf('const andar=('),fuente.indexOf('export function sitios'))
 .replace('const andar=(','return ((')+')')(hash,hypot)
const sale=(x,z,k,p)=>hash(x,z,k)%10007<p*10007
let metros=0,puestos=0,celdas=0
for(const [i,archivo] of celdasDeLaCiudad.entries()){
 if(i%9)continue                                     // una de cada nueve: basta para la dosis y no tarda
 let v
 try{v=JSON.parse(gunzipSync(readFileSync(archivo)))[0]||[]}catch(e){continue}
 celdas++
 const puestosAqui=[]
 for(const [cm,clase,,pl] of v){
  if(clase||cm*.01<3.5||!pl||pl.length<2)continue
  for(let k=1;k<pl.length;k++)metros+=hypot(pl[k][0]-pl[k-1][0],pl[k][1]-pl[k-1][1])/10
  andar(pl.map(p=>[p[0]/10,p[1]/10]),pasoSiembra,13,(x,z)=>{
   if(!sale(x,z,13,tasas.barrio))return
   for(const q of puestosAqui)if(hypot(q[0]-x,q[1]-z)<separacion)return
   puestosAqui.push([x,z]);puestos++
  })
 }
}
const cada=metros/puestos
// En un barrio de Bogotá hay uno cada cuadra o dos: entre 100 y 300 m. Fuera de ahí, la tasa está mal puesta.
assert.ok(cada>100&&cada<300,'en zona de barrio saldría un resalto cada '+cada.toFixed(0)+' m de calle local')
console.log('Sembrados · en barrio, uno cada '+cada.toFixed(0)+' m de calle local ('+celdas+' celdas de muestra)')

// --- La lista a mano entra por la misma puerta -----------------------------
const bajador=readFileSync(new URL('source/bajar_resaltos_osm.mjs',RAIZ),'utf8')
assert.ok(bajador.includes("from './resaltos_a_mano.mjs'"),'el descargador no lee la lista a mano')
assert.ok(/\[\.\.\.deOSM,\.\.\.deMano\]/.test(bajador),'la lista a mano no pasa por el mismo filtro que OSM')
const {aMano}=await import('../source/resaltos_a_mano.mjs')
assert.ok(Array.isArray(aMano),'la lista a mano no es una lista')
for(const [lat,lon,clase,donde] of aMano){
 assert.ok(lat>4.4&&lat<4.9,'un resalto a mano cae fuera de Bogotá por latitud: '+donde)
 assert.ok(lon>-74.3&&lon<-73.9,'un resalto a mano cae fuera de Bogotá por longitud: '+donde)
 assert.ok(['mini_bumps','table','hump','bump','yes'].includes(clase),'tipo desconocido en la lista a mano: '+clase)
 assert.ok(donde&&donde.length>3,'un resalto a mano no dice dónde es')
}

// --- El lomo es suelo, no un empujón ---------------------------------------
// Lo primero que se hizo fue sacudir la carrocería al pasar por encima, y estaba mal: el carro atravesaba el lomo
// y recibía el empujón después, así que la llanta se hundía en el amarillo y el tráfico pasaba como si nada.
// Ahora alturaResalto() devuelve rasante y ubicarAuto() apoya las cuatro ruedas encima. Eso hace que lo sienta
// cualquier vehículo, no sólo el del jugador, y que el carro cabecee al subir un eje y al subir el otro.
const cuerpo=fuente.slice(fuente.indexOf('export function alturaResalto'),fuente.indexOf('export function resaltoEn'))
assert.ok(cuerpo.includes('perfilResalto'),'alturaResalto no usa el mismo perfil que se dibuja')
const alturaDe=new Function('FORMAS','perfilResalto','resaltos','min','max','abs',
 'let cajaX0=-1e9,cajaX1=1e9,cajaZ0=-1e9,cajaZ1=1e9;'+cuerpo.replace('export function','return function'))
for(const forma of [0,1,2,3]){
 const q={x:0,z:0,u:0,v:-1,ancho:8,w:8,forma}
 const h=alturaDe(FORMAS,perfil,[q],Math.min,Math.max,Math.abs)
 const f=FORMAS[forma]
 assert.equal(h(0,f.largo),0,f.nombre+': levanta suelo fuera del lomo')
 assert.equal(h(0,0),f.alto,f.nombre+': la cresta no llega a su alto')
 assert.equal(h(9,0),0,f.nombre+': levanta fuera de la calzada, a lo ancho')
 // Sube y baja: nada de escalones.
 let previo=0
 for(let t=-f.largo/2+.01;t<=0;t+=f.largo/12){const y=h(0,-t);assert.ok(y>=previo-1e-9,f.nombre+': el lomo baja mientras sube');previo=y}
 // A lo ancho es parejo, que es lo que lo hace cruzable por cualquier carril.
 assert.equal(h(3,0),h(-3,0),f.nombre+': no levanta igual en los dos carriles')
}
// Y la caja que lo rodea no puede dejar fuera nada de lo que sí levanta.
const conCaja=new Function('FORMAS','perfilResalto','resaltos','min','max','abs',
 'let cajaX0,cajaX1,cajaZ0,cajaZ1;'+
 fuente.slice(fuente.indexOf('function encerrarResaltos'),fuente.indexOf('// Cuánto levanta el suelo el resalto'))+
 cuerpo.replace('export function alturaResalto','function alturaResalto')+
 ';encerrarResaltos();return alturaResalto')
const q8={x:0,z:0,u:0,v:-1,ancho:8,w:8,forma:2}
const conC=conCaja(FORMAS,perfil,[q8],Math.min,Math.max,Math.abs)
assert.equal(conC(0,0),FORMAS[2].alto,'la caja deja fuera la cresta del resalto')
assert.equal(conC(3.9,0),FORMAS[2].alto*perfil(2,.5),'la caja recorta el resalto a lo ancho')
assert.equal(conC(50,50),0,'la caja no está descartando lo que queda lejos')

// --- El ancho se mide, no se cree -----------------------------------------
// OSM da el ancho de la vía en el mapa y en una calzada de tres carriles se queda corto: tapaba dos.
const ramaAncho=fuente.slice(fuente.indexOf("if(q.que==='resalto'){"),fuente.indexOf("if(q.que==='zanja'){"))
assert.ok(ramaAncho.includes('q.ancho='),'evaluar() ya no fija el ancho del resalto')
const mideAncho=new Function('calleCercana','FORMAS',
 'return function(q){'+ramaAncho+' return "no contestó"}')
// Calzada de 10 m, el resalto traía 5,2 de OSM: tiene que acabar cruzando casi toda.
// El resalto va en x, así que la calzada se mide a lo ancho en z: 10 m entre sardineles.
const calzada10=mideAncho((x,z)=>[Math.abs(z)<5?-1:1],FORMAS)
const ancho={que:'resalto',x:0,z:0,u:1,v:0,w:5.2,forma:3}
assert.equal(calzada10(ancho),1,'el resalto de una calzada de 10 m no se colocó')
assert.ok(ancho.ancho>7.5,'en una calzada de 10 m el resalto sólo cruza '+ancho.ancho+' m')
assert.ok(ancho.ancho<10,'el resalto llega hasta el sardinel: tiene que dejar un palmo')

// --- El dibujo está enganchado --------------------------------------------
assert.match(fuente,/que:'resalto'/,'calleViva.js ya no crea los resaltos')
assert.match(fuente,/lomoResalto/,'calleViva.js ya no dibuja el lomo')
assert.match(fuente,/alLlegarResaltos/,'calleViva.js no rehace las cuadras cuando llegan los datos')
const juego=readFileSync(new URL('dist/juego.js',RAIZ),'utf8')
assert.match(juego,/enlazarResaltos\(resaltoEn\)/,'juego.js no enlaza los resaltos')
const sonidos=readFileSync(new URL('dist/sonidos.js',RAIZ),'utf8')
assert.match(sonidos,/function bache\(fuerza,resalto\)/,'sonidos.js no distingue el golpe del resalto')

// --- Lo pisan todos los vehículos, no sólo el del jugador ------------------
const autos=readFileSync(new URL('dist/cars.js',RAIZ),'utf8')
assert.ok(/export function enlazarRasanteResalto/.test(autos),'cars.js no deja enlazar la rasante del resalto')
const ubicar=autos.slice(autos.indexOf('export function ubicarAuto'),autos.indexOf('function fijarPiezas'))
assert.ok(/sobreResalto\(/.test(ubicar),'ubicarAuto no apoya las ruedas sobre el resalto')
// Las cuatro, no una: si sólo subiera un lado, el carro se iría de medio lado al cruzarlo.
assert.equal((ubicar.match(/sobreResalto\(/g)||[]).length,4,'ubicarAuto no sube las cuatro ruedas por igual')
 for(const rueda of ['fd','fi','rd','ri'])
  assert.ok(ubicar.includes(rueda+'+=sobreResalto('),'la rueda '+rueda+' no se sube al resalto')
// rides.js monta la moto con el mismo ubicarAuto: si eso cambiara, la moto dejaría de sentirlo.
assert.ok(/ubicarAuto\(q,q\.x,q\.z,q\.a\)/.test(readFileSync(new URL('dist/rides.js',RAIZ),'utf8')),'la moto ya no se apoya con ubicarAuto')
assert.ok(/enlazarRasanteResalto\(alturaResalto\)/.test(juego),'juego.js no enlaza la rasante del resalto')
assert.ok(juego.includes("resaltoEn,alturaResalto} from './calleViva.js'"),'juego.js no importa alturaResalto')

const informe=FORMAS.map((f,i)=>{const r=cruzar(i,11);return f.nombre+' '+(f.alto*100).toFixed(0)+'+'+(r.arriba*100).toFixed(1)+' cm/'+r.costo.toFixed(2)+' m/s'})
console.log('Resaltos ·',todos.length,'reales en',Object.keys(datos).length,'celdas ·',JSON.stringify(cuantos))
console.log('  a 40 km/h (lomo+rebote/cuesta): '+informe.join(' · '))
