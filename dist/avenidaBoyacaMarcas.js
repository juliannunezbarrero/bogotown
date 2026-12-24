// Avisos de la Avenida Boyacá que se leen desde la calle, trazados en vector mirando cada letrero (fotos de calle, nov de 2023 a
// may de 2026). Se suman al registro de chapineroTreceMarcas.js: cintas [ancho, color, puntos] en una caja de alto 1.
import {arco,bajas,letras,mover} from './calle63Marcas.js'
import {marcas} from './chapineroTreceMarcas.js'
const BLANCO='#f1f1ee',ORO='#d2a942'
// Letra sobre letra, como los avisos de tira de los hoteles.
const ancho=l=>Math.max(...l.flatMap(([g,,p])=>p.map(q=>q[0]+g/2)))-Math.min(...l.flatMap(([g,,p])=>p.map(q=>q[0]-g/2)))
// Dos piezas centradas en cero, una al lado de la otra.
const juntas=(a,b,aire)=>{const A=ancho(a),B=ancho(b);return [...mover(a,-(B+aire)/2),...mover(b,(A+aire)/2)]}
const tira=(texto,o)=>[...texto].flatMap((c,i)=>c===' '?[]:mover(letras(c,o),0,(texto.length-i)*1.35))
Object.assign(marcas,{
 // Clínica La Colina: emblema azul de dos ganchos y el nombre en dos renglones, a ras por la izquierda.
 clinicacolina:(()=>{const a=bajas('Clinica',{g:.17,aire:.2,color:BLANCO}),b=bajas('La Colina',{g:.17,aire:.2,color:BLANCO}),x=ancho(a)
  return [[.36,'#2f7fd0',arco(-1.2,.62,.72,.72,40,290,10)],[.3,'#2f7fd0',[[-1.2,1.25],[-1.2,.72]]],[.3,'#2f7fd0',[[-.95,.22],[-.5,.22]]],
   ...mover(a,x/2+.1,.85),[.14,BLANCO,[[1.42,1.88],[1.58,2.1]]],...mover(b,ancho(b)/2+.1,-.45)]})(),
 bodytech:letras('BODYTECH',{g:.26,aire:.24,ancho:1.2,color:BLANCO}),
 victory:[...mover(letras('VICTORY',{g:.2,aire:.28,ancho:1.35,color:BLANCO}),0,1.1,1.5),...mover(letras('MOTORCYCLES',{g:.24,aire:.22,color:'#e8952f'}),.3,0,.72)],
 // Suzuki: la S de ganchos rojos y el nombre en blanco.
 suzuki:juntas([[.26,'#d8232e',[[.55,.72],[0,1.02],[-.55,.66],[.5,.32],[0,-.02],[-.55,.28]]]],letras('SUZUKI',{g:.22,aire:.22,ancho:1.1,color:BLANCO}),.5),
 cda:juntas(letras('CDA',{g:.28,aire:.26,ancho:1.15,color:'#e2342f'}),mover(letras('REVISION TECNICO MECANICA',{g:.17,aire:.24,color:'#e2342f'}),0,.2,.62),.9),
 hotelpuente:letras('HOTEL DEL PUENTE BOGOTA',{g:.17,aire:.2,color:ORO}),
 hotelpuentetira:tira('HOTEL DEL PUENTE',{g:.2,aire:.2,color:ORO})
})
