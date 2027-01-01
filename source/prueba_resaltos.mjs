// Los policías acostados: que estén donde dice OpenStreetMap, que crucen la calzada y no la calle de al lado, y que
// al pisarlos el carro suba en vez de hundirse. El dato lo produce source/bajar_resaltos_osm.mjs y aquí se revisa
// tal como quedó guardado, sin red.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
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

// --- El dibujo está enganchado --------------------------------------------
assert.match(fuente,/que:'resalto'/,'calleViva.js ya no crea los resaltos')
assert.match(fuente,/lomoResalto/,'calleViva.js ya no dibuja el lomo')
assert.match(fuente,/alLlegarResaltos/,'calleViva.js no rehace las cuadras cuando llegan los datos')
const juego=readFileSync(new URL('dist/juego.js',RAIZ),'utf8')
assert.match(juego,/enlazarResaltos\(resaltoEn\)/,'juego.js no enlaza los resaltos')
const sonidos=readFileSync(new URL('dist/sonidos.js',RAIZ),'utf8')
assert.match(sonidos,/function bache\(fuerza,resalto\)/,'sonidos.js no distingue el golpe del resalto')

const informe=FORMAS.map((f,i)=>{const r=cruzar(i,11);return f.nombre+' '+(r.arriba*100).toFixed(1)+' cm/'+r.costo.toFixed(2)+' m/s'})
console.log('Resaltos ·',todos.length,'reales en',Object.keys(datos).length,'celdas ·',JSON.stringify(cuantos))
console.log('  a 40 km/h (levanta/cuesta): '+informe.join(' · '))
