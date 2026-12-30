// node source/prueba_centrado.mjs
import {cierre,tocaSolido,esperaPaso} from '../dist/calzadaCerrada.js'
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import {numeroCarriles} from '../dist/demarcacion.js'
import {viasTransito94} from '../dist/sentidos94.js'

const fuente=(await readFile(new URL('../dist/transito.js',import.meta.url),'utf8'))
 .replace(/^import .*$/gm,'').replace(/^export /gm,'')
const deps={cierre,tocaSolido,esperaPaso,traffic:[],cars:[],numeroCarriles,viasTransito94,enCarrilTM:()=>false,ambulancias:[],offsetPuente:()=>0,darTurnos(){},acabarTurno(){},reiniciarTurnos(){},permiteParqueoEnDosSentidos:()=>false,prefiereCiclorruta:()=>false,rutaCiclo:()=>false,muestraCiclo:()=>false}
const {construir,ruta,desde,posicion,segundoCarril,extender,recortar,indiceTramo}=new Function(...Object.keys(deps),fuente+
 ';return {construir,ruta,desde:(x,z)=>nodos.get(claveNodo(x,z)).salidas[0],posicion,segundoCarril,extender,recortar,indiceTramo}')(...Object.values(deps))
const cerca=(a,b,tol=1e-7)=>assert.ok(Math.abs(a-b)<tol,a+' ≠ '+b)
function recorrido(tramos,tipo=1,unico=1,segunda=false,inversa=false,angulo=0){
 const punto=d=>[500+d*Math.sin(angulo),-d*Math.cos(angulo)]
 construir([[tramos.map(([ancho,a,b])=>[ancho,tipo,'Avenida de prueba',[punto(a),punto(b)],unico])]])
 const s=desde(...punto(inversa?tramos.at(-1)[2]:0)),r=ruta(s,0,1)
 if(segunda){segundoCarril(r,s);assert.ok(r.finCarril)}
 return r
}
// Semianchos del mapa en cm. El centro debe quedar a media franja
// de cada línea, incluidos el sentido inverso y una avenida diagonal.
let casos=0
for(const [cm,n] of [[360,2],[518,3],[554,3],[676,4],[834,5],[992,6]])
 for(const tipo of [1,2,3])for(const angulo of [0,.79])for(const [unico,segunda,inversa] of [[1,false,false],[1,true,false],[0,false,false],[0,false,true]]){
  const w=cm/100
  assert.equal(numeroCarriles(w,tipo),n)
  const r=recorrido([[cm,0,240]],tipo,unico,segunda,inversa,angulo)
  const [x,z,a]=posicion(r,120)
  const lateral=(x-500)*Math.cos(angulo)+z*Math.sin(angulo)
  const franja=(lateral+w)/(2*w/n)
  cerca(franja-Math.floor(franja),.5)
  if(!unico)assert.ok(inversa?lateral<0:lateral>0)
  cerca(Math.cos(a-angulo),inversa?-1:1)
  casos++
 }
// Los puentes de un sentido: cada carro en su carril, también al subir y al bajar, y nunca sobre la línea.
for(const [cm,n] of [[350,2],[360,2],[480,3],[518,3],[620,4],[676,4]])for(const segunda of [false,true]){
 const via=(a,b,nivel)=>[cm,2,'Puente de prueba',[[500,-a],[500,-b]],1,undefined,nivel]
 construir([[[via(0,80,0),via(80,240,2),via(240,400,0)]]])
 const s=desde(500,0),r=ruta(s,0,1);if(segunda){segundoCarril(r,s);assert.ok(r.finCarril>300)}
 for(const d of [40,80,120,160,200,240,280]){
  r.i=indiceTramo(r,d);const lateral=posicion(r,d)[0]-500,w=cm/100,franja=(lateral+w)/(2*w/n)
  cerca(franja-Math.floor(franja),.5);assert.ok(Math.abs(lateral)+.95<w,'cabe junto a la baranda')
 }
 casos++
}
let salto=0,giro=0
for(const [cm,otro,principal,destino,paso,siguiente] of [[360,518,-1.8,0,3.6,10.36/3],[518,676,0,-1.69,10.36/3,3.38]]){
 for(const segunda of [false,true]){
  const via=[[cm,0,70],...Array.from({length:40},(_,i)=>[i<20?cm:otro,70+i,71+i]),[otro,110,180],[cm,180,340]]
  const r=recorrido(via,1,1,segunda)
  for(const d of [55,120,220])cerca(posicion(r,d)[0]-500,d===120?destino+segunda*siguiente:principal+segunda*paso)
  let previo
  for(let f=0;f<960;f++){
   const d=55+f*11/60
   r.i=indiceTramo(r,d)
   if(r.i>10)recortar(r,d)
   const [x,z,a]=posicion(r,d)
   cerca(z,-d)
   const pendiente=(posicion(r,d+.001)[0]-posicion(r,d-.001)[0])/.002
   cerca(a,Math.atan(pendiente),.00001)
   if(previo){
    salto=Math.max(salto,Math.abs(x-previo.x))
    giro=Math.max(giro,Math.abs(a-previo.a))
   }
   previo={x,a}
  }
 }
}
assert.ok(salto<.016&&giro<.002)
// Al prolongar lo ya cargado, el segundo carril debe continuar.
const larga=recorrido([[518,0,450],[518,450,680]],2,1,true)
larga.d=399
extender(larga,150)
cerca(posicion(larga,449)[0],500+10.36/3)
assert.equal(larga.finCarril,680)
console.log({casos,saltoCmPorCuadro:salto*100,giroGradosPorCuadro:giro*180/Math.PI})

// Bifurcaciones reales de la malla vial. Medir en metros sobre la
// normal de entrada para detectar saltos, aun en la calle 100 en curva.
for(const [id,nombre,x,z] of [['-1_-3','Avenida Calle 100',-1984,-9675],
 ['-1_-10','Avenida Carrera 15',-1952,-27501],['2_-9','Avenida Carrera 11',6343,-23680],
 ['-2_1','Diagonal 92',-6046,594],['-4_-4','Avenida Carrera 45',-10867,-10623]]){
 const [vias]=JSON.parse(gunzipSync(await readFile(new URL('../dist/ciudad/'+id+'.bin',import.meta.url))))
 const red=[]
 for(const [cm,tipo,n,p,u] of vias){
  if(n!==nombre||!u)continue
  for(let i=1;i<p.length;i++){
   const a=p[i-1],b=p[i]
   if(cm===360&&b[0]===x&&b[1]===z||cm===518&&a[0]===x&&a[1]===z)
    red.push([cm,tipo,n,[a,b].map(([X,Z])=>[X/10,Z/10]),u])
  }
 }
 red.sort((a,b)=>a[0]-b[0])
 assert.deepEqual(red.map(v=>v[0]),[360,518])
 construir([[red]])
 const s=desde(...red[0][3][0]),r=ruta(s,0,1)
 assert.equal(r.pasos.length,2)
 let maximo=0,anterior
 for(let f=-120;f<=120;f++){
  const [X,Z]=posicion(r,s.l+f*11/60)
  const o=(Z-z/10)*s.u-(X-x/10)*s.v
  if(f===-120)cerca(o,-1.8)
  if(anterior!==undefined)maximo=Math.max(maximo,Math.abs(o-anterior))
  anterior=o
 }
 assert.ok(maximo<.045,nombre+' salto '+maximo)
 console.log(nombre,(maximo*100).toFixed(2),'cm/cuadro')
}
