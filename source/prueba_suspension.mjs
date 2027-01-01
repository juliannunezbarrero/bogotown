// Los huecos de la calle se sienten al manejar: la carrocería se hunde y rebota, la nariz cae cuando el hueco lo
// coge la rueda de adelante, el carro se ladea hacia la rueda que cayó y pierde algo de velocidad. Mide el modelo
// de suspension.js sin pantalla, a 20, 30, 60 y 120 Hz, y revisa que calleViva.js, cars.js, control.js, pisos.js
// y juego.js sigan enlazados.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {enlazarHuecos,hondoHueco,sentirHuecos,soltarHuecos} from '../dist/suspension.js'
const leer=n=>readFile(new URL('../dist/'+n,import.meta.url),'utf8')
const grados=r=>r*180/Math.PI

// --------------------------------------------------------------------------
// Lo hondo sale del ancho que guarda calleViva.js, y sólo de ahí: el mismo hueco golpea siempre igual.
assert.equal(hondoHueco(.45).toFixed(3),'0.030','el hueco de plato es de 3 cm')
assert.equal(hondoHueco(1.6).toFixed(3),'0.110','el de llanta entera es de 11 cm')
for(let l=.45;l<1.6;l+=.05)assert.ok(hondoHueco(l+.05)>hondoHueco(l),'lo hondo crece con el ancho')
// Fuera del rango que produce calleViva.js no se dispara.
assert.equal(hondoHueco(4),hondoHueco(1.6),'un ancho imposible no hace un cráter')
assert.equal(hondoHueco(.1),hondoHueco(.45),'ni uno diminuto un hoyo negativo')

// --------------------------------------------------------------------------
// Un carro de mentiras, con la vía y los voladizos que deja ubicarAuto. El juego rehace la rasante en cada paso
// (ubicarAuto), así que aquí también se parte de cero antes de cada llamada.
const carro=()=>({a:0,via:.78,ejeF:1.39,ejeR:1.42,obj:{position:{x:0,y:0,z:0},rotation:{x:0,y:0,z:0}}})
// Un solo hueco, quieto, con el radio que usa calleViva.js.
const soloUno=(x,z,l)=>({l,x,z})
function recorrer({dt,v,hueco,metros=14,desdeZ=0,lado=0,ride=false}){
 const c=carro(),p={x:lado,z:desdeZ,a:0,v}
 if(ride)c.ride=true
 enlazarHuecos((X,Z,margen)=>{
  const r=hueco.l*.5+margen,dx=X-hueco.x,dz=Z-hueco.z
  return dx*dx+dz*dz<r*r?hueco:null
 })
 soltarHuecos(c)
 const r={hundido:0,subido:0,cabeceoMin:0,cabeceoMax:0,alabeoMin:0,alabeoMax:0,golpes:0,fuerza:0,frenada:0,quieto:0}
 const v0=v
 // El rumbo 0 mira hacia -z: avanzar es bajar de z, como en control.js.
 for(let t=0,pasos=0;t<metros/Math.max(.1,v0);t+=dt,pasos++){
  p.z-=p.v*dt
  c.obj.position.y=0;c.obj.rotation.x=0;c.obj.rotation.z=0
  const f=sentirHuecos(p,c,dt)
  if(f>0){r.golpes++;r.fuerza=Math.max(r.fuerza,f)}
  r.hundido=Math.min(r.hundido,c.obj.position.y)
  r.subido=Math.max(r.subido,c.obj.position.y)
  r.cabeceoMin=Math.min(r.cabeceoMin,c.obj.rotation.x);r.cabeceoMax=Math.max(r.cabeceoMax,c.obj.rotation.x)
  r.alabeoMin=Math.min(r.alabeoMin,c.obj.rotation.z);r.alabeoMax=Math.max(r.alabeoMax,c.obj.rotation.z)
  // Desde que pasó el último golpe, cuánto lleva en reposo.
  if(r.golpes&&Math.abs(c.obj.position.y)<.0015&&Math.abs(c.obj.rotation.x)<.0004)r.quieto+=dt;else r.quieto=0
 }
 r.frenada=v0-p.v
 return r
}

// --------------------------------------------------------------------------
// A cualquier refresco el golpe se siente igual: un cuadro largo no puede saltarse el hueco ni pegar el doble.
const HZ=[20,30,60,120]
const medidas=HZ.map(hz=>recorrer({dt:1/hz,v:8,hueco:soloUno(.78,-6,1)}))
for(const [i,m] of medidas.entries()){
 assert.ok(m.golpes>=1,'a '+HZ[i]+' Hz el hueco ni se siente')
 assert.ok(m.hundido<-.02,'a '+HZ[i]+' Hz la carrocería casi no baja: '+m.hundido.toFixed(3)+' m')
}
const hondos=medidas.map(m=>m.hundido)
const dispersion=Math.max(...hondos)-Math.min(...hondos)
assert.ok(dispersion<.022,'el golpe cambia demasiado con el refresco: '+(dispersion*100).toFixed(1)+' cm entre 20 y 120 Hz')
// Las dos ruedas del mismo lado lo cobran, la de adelante y la de atrás: dos golpes, no uno ni cuatro.
assert.equal(medidas[2].golpes,2,'el hueco lo cobran la rueda de adelante y la de atrás, una vez cada una')

// --------------------------------------------------------------------------
// Topes y reposo: el peor hueco toca el tope de la suspensión —13,5 cm y 3,3°, que es lo más que puede dar— y
// medio segundo después está quieto. Tocar el tope sólo pasa con el hueco más grande pasado de 19 m/s: es la
// suspensión haciendo fondo, no un recorte de todos los días.
const duro=recorrer({dt:1/60,v:19,hueco:soloUno(.78,-6,1.6),metros:40})
assert.ok(duro.hundido>=-.1351,'se pasa del tope de hundimiento: '+duro.hundido.toFixed(3)+' m')
assert.ok(Math.abs(grados(duro.cabeceoMin))<3.35&&Math.abs(grados(duro.alabeoMin))<3.35,'se pasa del tope de giro')
// Los huecos de todos los días no hacen fondo: el de un metro a 8 m/s se queda muy por debajo del tope.
const diario=recorrer({dt:1/60,v:8,hueco:soloUno(.78,-6,1)})
assert.ok(diario.hundido<-.03&&diario.hundido>-.09,'el hueco corriente se siente pero no hace fondo: '+diario.hundido.toFixed(3)+' m')
assert.ok(duro.quieto>.45,'la suspensión no se aquieta: '+duro.quieto.toFixed(2)+' s en reposo al final')
// Rebota: después de hundirse vuelve a subir por encima de la rasante, una vez, no se queda abajo.
assert.ok(duro.subido>.004,'no rebota, sólo se hunde')
assert.ok(duro.subido<-duro.hundido,'el rebote no puede ser más alto que la caída')

// --------------------------------------------------------------------------
// La nariz cae con la rueda de adelante y sube con la de atrás. El eje trasero está a 1,42 m y el delantero a 1,39:
// se mira el primer golpe de cada uno por separado.
const soloFrente=recorrer({dt:1/240,v:3,hueco:soloUno(.78,-6,1),metros:7.5})
assert.ok(soloFrente.cabeceoMin<-.002,'la nariz no cae al caer la rueda de adelante')
assert.ok(soloFrente.alabeoMin<-.002,'no se ladea hacia la rueda derecha, que es la que cayó')
const izquierda=recorrer({dt:1/240,v:3,hueco:soloUno(-.78,-6,1),metros:7.5})
assert.ok(izquierda.alabeoMax>.002,'con el hueco a la izquierda se ladea para el otro lado')
assert.ok(Math.abs(izquierda.alabeoMax-Math.abs(soloFrente.alabeoMin))<.0005,'los dos lados no pesan igual')

// --------------------------------------------------------------------------
// Straddle: un hueco angosto en la mitad del carril pasa entre las ruedas y no se siente.
const entreRuedas=recorrer({dt:1/120,v:8,hueco:soloUno(0,-6,.5),lado:0})
assert.equal(entreRuedas.golpes,0,'un hueco angosto por el centro del carro no debería tocar ninguna rueda')
assert.equal(entreRuedas.hundido,0,'y por lo tanto no mueve la carrocería')

// --------------------------------------------------------------------------
// Cuesta velocidad, poca y nunca al revés: un hueco malo a fondo quita menos de 1,2 m/s y no echa el carro para atrás.
const caro=recorrer({dt:1/60,v:19,hueco:soloUno(.78,-6,1.6)})
const barato=recorrer({dt:1/60,v:19,hueco:soloUno(.78,-6,.5)})
assert.ok(caro.frenada>barato.frenada,'el hueco grande tiene que costar más que el chico')
assert.ok(caro.frenada<1.2,'frena demasiado: '+caro.frenada.toFixed(2)+' m/s')
assert.ok(barato.frenada<.45,'el hueco de plato frena demasiado: '+barato.frenada.toFixed(2)+' m/s')
const quieto=recorrer({dt:1/60,v:.3,hueco:soloUno(.78,-.6,1.6),metros:1.5})
assert.ok(quieto.frenada<=.3,'casi parado, el hueco no puede dejar el carro andando hacia atrás')

// --------------------------------------------------------------------------
// Rápido pega más duro que despacio: la rueda se estrella contra el canto de salida en vez de bajar y subir.
const lento=recorrer({dt:1/120,v:2,hueco:soloUno(.78,-6,1.2),metros:20})
const rapido=recorrer({dt:1/120,v:18,hueco:soloUno(.78,-6,1.2),metros:20})
assert.ok(rapido.fuerza>lento.fuerza*2,'a 18 m/s tiene que pegar mucho más que a 2 m/s')

// --------------------------------------------------------------------------
// Sin nadie enlazado la calle es lisa: así miden lo mismo de antes ladera_carro.mjs y auditar_gradas.mjs.
enlazarHuecos(null)
const liso=carro(),pl={x:0,z:0,a:0,v:12}
soltarHuecos(liso)
for(let i=0;i<120;i++){pl.z-=pl.v/60;liso.obj.position.y=0;assert.equal(sentirHuecos(pl,liso,1/60),0)}
assert.equal(liso.obj.position.y,0,'sin huecos enlazados la carrocería no se mueve')
assert.equal(pl.v,12,'ni pierde velocidad')

// --------------------------------------------------------------------------
// El articulado y el intermunicipal no los mueve un hueco.
enlazarHuecos(()=>({l:1.6,x:0,z:0}))
for(const pesado of [{tm:true},{bus:{}}]){
 const c={...carro(),...pesado},p={x:0,z:0,a:0,v:14}
 soltarHuecos(c);sentirHuecos(p,c,1/60)
 assert.equal(c.obj.position.y,0,'un hueco no puede sacudir un bus')
 assert.equal(p.v,14)
}
// En dos ruedas se siente más, y sale de la geometría y no de un factor puesto a mano: la moto va en fila, sus
// dos lados son el mismo punto —sin cuidado cada eje cobraba dos veces— y con 1,24 m entre ejes las dos ruedas
// caen casi a la vez, así que los impulsos se suman.
// El mismo hueco bajo la rueda que lo pisa: en la moto, por el eje; en el carro, bajo las de la derecha.
const enFila=recorrer({dt:1/120,v:10,hueco:soloUno(0,-6,1),ride:true})
const enCuatro=recorrer({dt:1/120,v:10,hueco:soloUno(.78,-6,1)})
assert.equal(enFila.golpes,2,'la moto tiene que cobrar el hueco dos veces, una por rueda, no cuatro')
assert.equal(enCuatro.golpes,2,'el carro lo cobra con las dos ruedas de un lado')
const razon=enFila.hundido/enCuatro.hundido
assert.ok(razon>1.2&&razon<1.6,'la moto se hunde '+razon.toFixed(2)+' veces lo del carro; se espera cerca de 1,35')

// --------------------------------------------------------------------------
// Lo que tiene que seguir enlazado, que es lo que se rompe al mover código de sitio.
const [calle,autos,control,pisos,juego,sonidos]=await Promise.all(
 ['calleViva.js','cars.js','control.js','pisos.js','juego.js','sonidos.js'].map(leer))
assert.match(calle,/export function huecoEn\(x,z,margen=0\)/,'calleViva.js ya no publica dónde hay un hueco')
assert.match(calle,/huecos\.length=0[\s\S]{0,200}for\(const q of quedan\)[\s\S]{0,160}q\.que==='hueco'\)huecos\.push\(q\)/,'la lista de huecos no se rehace con lo dibujado')

// --------------------------------------------------------------------------
// El propio huecoEn de calleViva.js, sacado del archivo: es el que decide si la rueda le pega o pasa por el lado.
// Cargar el módulo entero pediría pantalla y la ciudad armada, así que se le pone una lista a mano.
const fuente=calle.match(/export function huecoEn\(x,z,margen=0\)\{[\s\S]*?\n\}/)?.[0]
assert.ok(fuente,'no se pudo sacar huecoEn de calleViva.js')
const conLista=lista=>Function('huecos','return '+fuente.replace('export function','function'))(lista)
const uno2={que:'hueco',l:1,x:5,z:-3},otro={que:'hueco',l:.6,x:9,z:-3}
const buscar=conLista([uno2,otro])
assert.equal(buscar(5,-3),uno2,'no encuentra el hueco en su propio centro')
assert.equal(buscar(5.4,-3),uno2,'no lo encuentra justo dentro del borde')
assert.equal(buscar(5.6,-3),null,'lo encuentra 10 cm por fuera del borde')
assert.equal(buscar(5.6,-3,.2),uno2,'el margen del paso no ensancha el hueco')
assert.equal(buscar(9,-3),otro,'no busca más allá del primero de la lista')
assert.equal(buscar(7,-3),null,'encuentra hueco entre los dos, donde no hay')
assert.equal(conLista([])(5,-3),null,'sin huecos dibujados tiene que devolver nada')
assert.match(autos,/c\.via=via;c\.ejeF=f;c\.ejeR=r/,'ubicarAuto ya no deja dónde pisa cada rueda')
assert.match(control,/import \{sentirHuecos,soltarHuecos\} from '\.\/suspension\.js'/)
assert.match(control,/p\.bache=Math\.max\(p\.bache\|\|0,sentirHuecos\(p,c,dt\)\)/,'control.js ya no aplica el golpe')
// El golpe va después de guardar la inclinación vial: si se adelanta, realimenta la gravedad.
assert.ok(control.indexOf('c.inclinacionVial=c.obj.rotation.x')<control.indexOf('sentirHuecos(p,c,dt)'),
 'el golpe del hueco quedó antes de guardar la inclinación vial y se le mete a la gravedad')
assert.match(pisos,/get apoyoAuto\(\)\{return \(p\.seat\?\.apoyo\|\|0\)\+\(p\.seat\?\.golpe\|\|0\)\}/,'la cámara ya no baja con la carrocería')
assert.match(juego,/enlazarHuecos\(huecoEn\)/,'juego.js ya no enlaza los huecos')
assert.match(juego,/ruidos\.bache\(p\.bache\b/,'el golpe ya no suena')
assert.match(sonidos,/function bache\(fuerza\b/,'falta el sonido del golpe')
assert.match(sonidos,/,choque,bache,pito,/,'el sonido del golpe no está publicado')
// control.js no puede importar nada con pantalla: ladera_carro.mjs y auditar_gradas.mjs lo corren en Node pelado.
const suspension=await leer('suspension.js')
assert.doesNotMatch(suspension,/^import /m,'suspension.js no puede importar nada: control.js corre sin pantalla')

console.log('Los huecos se sienten · '+HZ.length+' refrescos, hundimiento de '
 +(-medidas[2].hundido*100).toFixed(1)+' cm a 8 m/s y '+(-duro.hundido*100).toFixed(1)+' cm en el peor caso')
