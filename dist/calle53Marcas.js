// Avisos de la Calle 53 que se leen desde la calle, trazados en vector mirando cada letrero (fotos de calle, feb de 2025).
// Mismo formato y registro de chapineroTreceMarcas.js: cintas [ancho, color, puntos] en una caja de alto 1.
import {bajas,letras} from './calle63Marcas.js'
import {marcas,deFicha} from './chapineroTreceMarcas.js'
const {cos,sin,PI}=Math,BLANCO='#f4f3ee',ROJO='#d8262c'
const arco=(x,y,rx,ry,a,b,n=8)=>Array.from({length:n+1},(_,i)=>{const t=(a+(b-a)*i/n)*PI/180;return [x+rx*cos(t),y+ry*sin(t)]})
const mover=(l,x,y=0,e=1)=>l.map(([g,c,p])=>[g*e,c,p.map(([a,b])=>[a*e+x,b*e+y])])
const inclinar=(l,k)=>l.map(([g,c,p])=>[g,c,p.map(([a,b])=>[a+b*k,b])])
const lado=l=>Math.min(...l.flatMap(([,,p])=>p.map(q=>q[0])))
// Un emblema a la izquierda de su palabra.
const con=(emblema,l,aire=.75)=>[...mover(emblema,lado(l)-aire),...l]
Object.assign(marcas,{
 // Davivienda: la casita roja y el nombre en rojo sobre lámina gris.
 davivienda53:con([[.14,ROJO,[[-.5,.52],[0,.98],[.5,.52]]],[.42,ROJO,[[-.34,.22],[.34,.22]]]],letras('DAVIVIENDA',{g:.2,aire:.27,color:ROJO}),.85),
 bbva:letras('BBVA',{g:.2,aire:.18,ancho:1.1,color:BLANCO}),
 // AV Villas: blanco sobre rojo, con su rombo partido.
 avvillas:con([[.2,BLANCO,[[-.42,.5],[0,.92],[.42,.5]]],[.2,BLANCO,[[-.42,.36],[0,-.06],[.42,.36]]]],letras('AV VILLAS',{g:.19,aire:.2,color:BLANCO}),.8),
 // UNAD: letra blanca gruesa y el arco amarillo de la U.
 unad:[...letras('UNAD',{g:.24,aire:.22,color:BLANCO}),[.14,'#f2a71e',arco(-1.32,1.2,.55,.32,200,340,6)]],
 chopinar:letras('CHOPINAR',{g:.2,aire:.24,color:BLANCO,remates:.12}),
 calimio:inclinar(bajas('Calimio',{g:.24,aire:.14,color:BLANCO}),.18),
 areio:letras('AREIO',{g:.22,aire:.16,ancho:1.05,color:'#dcdcda'}),
 tellenzi:inclinar(bajas('Tellenzi',{g:.1,aire:.12,color:'#26282b'}),.3),
 academia:letras('ACADEMIA DE BAILE',{g:.16,aire:.2,color:BLANCO}),
 // Mantra Club: letra verde separada; al lado, el sol de piedra.
 mantra:[...mover(letras('MANTRA',{g:.17,aire:.62,color:'#a8cc2a'}),0,.62),...mover(letras('CLUB',{g:.15,aire:.6,color:'#a8cc2a'}),0,-.12,.5)],
 sol:[[.12,'#a8cc2a',arco(0,.5,.46,.46,0,360,14)],[.09,'#a8cc2a',arco(0,.5,.28,.28,0,360,10)],[.1,'#a8cc2a',[[-.13,.56],[-.05,.56]]],[.1,'#a8cc2a',[[.05,.56],[.13,.56]]],[.07,'#a8cc2a',[[-.1,.36],[.1,.36]]],...[0,1,2,3,4,5,6,7].map(k=>{const t=k*PI/4;return [.09,'#a8cc2a',[[.31*cos(t),.5+.31*sin(t)],[.42*cos(t),.5+.42*sin(t)]]]})],
 moy:letras('MOY',{g:.24,aire:.2,color:BLANCO}),
 estilos:inclinar(bajas('Marcas y Estilos',{g:.13,aire:.13,color:BLANCO}),.2),
 romulo:letras('ROMULO',{g:.2,aire:.2,color:BLANCO,remates:.09})
})
Object.assign(deFicha,{'Marcas y Estilos':'estilos',Romulo:'romulo',Moy:'moy'})
export {marcas}
